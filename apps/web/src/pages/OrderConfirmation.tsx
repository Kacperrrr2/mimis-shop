import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { useUser } from "@clerk/react";
import { useCart } from "../context/CartContext";
import { useApi } from "../lib/api";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

type Order = {
  _id: string;
  orderNumber: string;
  total: number;
  paymentStatus: string;
  orderStatus: string;
  refundStatus?: string;
  refundReference?: string;
  items: { name: string; quantity: number; unitPrice: number; customization?: { designChoice?: string; text?: string; magnetType?: string; size?: string } }[];
  createdAt: string;
};

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  const authApi = useApi();
  const { t } = useLang();
  const { user } = useUser();
  const { clear } = useCart();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retrying, setRetrying] = useState(false);
  const [retryError, setRetryError] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (!id) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let attempts = 0;
    const loadOrder = async () => {
      try {
        const data = await authApi<{ order: Order }>(`/orders/${id}`);
        if (!active) return;
        setOrder(data.order);
        setLoading(false);
        if (data.order.paymentStatus === "paid") {
          if (status === "success") {
            clear();
            if (user?.id) localStorage.removeItem(`mimi-pending-order:${user.id}`);
          }
        }
        if ((data.order.paymentStatus !== "paid" || data.order.refundStatus === "processing") && attempts < 8) {
          attempts += 1;
          timer = setTimeout(loadOrder, 2500);
        }
      } catch (e: any) {
        if (active) { setError(e.message); setLoading(false); }
      }
    };
    void loadOrder();
    return () => { active = false; if (timer) clearTimeout(timer); };
  }, [id, status, user?.id, refreshCount]);

  async function retryPayment() {
    if (!id) return;
    setRetrying(true);
    setRetryError("");
    try {
      if (user?.id) localStorage.setItem(`mimi-pending-order:${user.id}`, id);
      const result = await authApi<{ checkoutUrl: string }>(`/orders/${id}/checkout`, { method: "POST" });
      window.location.href = result.checkoutUrl;
    } catch (e: any) {
      setRetryError(e.message || t(tr.orderConfirmation.tryAgainError));
      setRetrying(false);
    }
  }

  async function cancelOrder() {
    if (!id || !window.confirm(t(tr.orderConfirmation.cancelConfirm))) return;
    setCancelling(true);
    setCancelError("");
    try {
      const result = await authApi<{ refunded: boolean; refundStatus: string | null }>(`/orders/${id}/cancel`, { method: "POST" });
      setOrder((current) => current ? {
        ...current,
        orderStatus: "cancelled",
        paymentStatus: result.refunded ? "refunded" : current.paymentStatus === "paid" ? "paid" : "cancelled",
        refundStatus: result.refundStatus ?? undefined,
      } : current);
      if (result.refundStatus === "processing") setRefreshCount((count) => count + 1);
      if (user?.id) localStorage.removeItem(`mimi-pending-order:${user.id}`);
    } catch (e: any) {
      setCancelError(e.message || t(tr.orderConfirmation.cancelError));
    } finally {
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <div className="container py-12 max-w-2xl">
        <p className="text-muted">{t(tr.orderConfirmation.loading)}</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container py-12 max-w-2xl">
        <p className="text-red-600">{t(tr.orderConfirmation.loadError)} {error}</p>
        <Link to="/shop" className="btn mt-4 inline-block">{t(tr.orderConfirmation.backToShop)}</Link>
      </div>
    );
  }

  const canRetry = ["pending", "failed", "expired"].includes(order.paymentStatus);
  const isCancelled = status === "cancelled" && order.paymentStatus !== "paid";
  // eslint-disable-next-line react-hooks/purity
  const cancellationWindowOpen = Date.now() - new Date(order.createdAt).getTime() <= 24 * 60 * 60 * 1000;
  const canRetryRefund = order.orderStatus === "cancelled" && (order.refundStatus === "failed" || (order.refundStatus === "processing" && !order.refundReference));
  const canCancelOrder = canRetryRefund || (cancellationWindowOpen && !["shipped", "delivered", "cancelled"].includes(order.orderStatus));

  return (
    <div className="container py-12 max-w-2xl">
      <SEO title={t(tr.orderConfirmation.confirmedTitle)} noIndex={true} />

      {isCancelled ? (
        <>
          <h1 className="serif text-5xl">{t(tr.orderConfirmation.cancelledTitle)}</h1>
          <p className="text-muted mt-3">{t(tr.orderConfirmation.cancelledSub)}</p>
          {canRetry && <button onClick={retryPayment} disabled={retrying} className="btn btn-primary mt-6 disabled:opacity-50">
            {retrying ? t(tr.orderConfirmation.retrying) : t(tr.orderConfirmation.tryAgain)}
          </button>}
          {retryError && <p className="text-sm text-red-600 mt-3">{retryError}</p>}
        </>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <span className="text-3xl">✓</span>
            <h1 className="serif text-5xl">{t(tr.orderConfirmation.confirmedTitle)}</h1>
          </div>
          <p className="text-muted mt-3">
            {t(tr.orderConfirmation.confirmedSub)}{" "}
            <span className="font-mono font-semibold">{order.orderNumber}</span>{" "}
            {t(tr.orderConfirmation.confirmedSub2)}{" "}
            {order.paymentStatus === "paid"
              ? t(tr.orderConfirmation.paymentSuccess)
              : t(tr.orderConfirmation.paymentPending)}
          </p>
        </>
      )}

      {!isCancelled && canRetry && <div className="mt-6">
        {order.paymentStatus === "failed" && <p className="text-red-700">{t(tr.orderConfirmation.paymentFailed)}</p>}
        <button onClick={retryPayment} disabled={retrying} className="btn btn-primary mt-3 disabled:opacity-50">
          {retrying ? t(tr.orderConfirmation.retrying) : t(tr.orderConfirmation.tryAgain)}
        </button>
        {retryError && <p className="text-sm text-red-600 mt-3">{retryError}</p>}
      </div>}

      <div className="card p-6 mt-8">
        <h2 className="font-semibold mb-4">{t(tr.orderConfirmation.orderDetails)}</h2>
        <ul className="divide-y divide-stone-100 text-sm">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between py-2">
              <span>
                {item.name} <span className="text-muted">× {item.quantity}</span>
                {item.customization?.magnetType && <span className="block text-xs text-muted">{item.customization.magnetType === "business" ? t(tr.product.businessMagnet) : t(tr.product.memoryMagnet)} · {item.customization.size}</span>}
                {item.customization?.text && <span className="block text-xs text-muted">“{item.customization.text}”</span>}
              </span>
              <span>{(item.unitPrice * item.quantity).toFixed(2)} PLN</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between mt-4 pt-4 border-t border-stone-200 font-semibold">
          <span>{t(tr.orderConfirmation.total)}</span>
          <span>{order.total.toFixed(2)} PLN</span>
        </div>
      </div>

      <section className="mt-6 border border-stone-200 bg-stone-50 p-5 text-sm">
        <h2 className="font-semibold">{t(tr.orderConfirmation.cancellationInfoTitle)}</h2>
        <p className="mt-2 text-muted">{t(tr.orderConfirmation.cancellationInfo)}</p>
        {order.orderStatus === "cancelled" && <p className="mt-3 font-medium">{t(tr.orderConfirmation.orderCancelled)}</p>}
        {order.refundStatus === "processing" && <p className="mt-2">{t(tr.orderConfirmation.refundProcessing)}</p>}
        {order.refundStatus === "succeeded" || order.paymentStatus === "refunded"
          ? <p className="mt-2">{t(tr.orderConfirmation.refundSucceeded)}</p>
          : null}
        {canCancelOrder && <button onClick={cancelOrder} disabled={cancelling} className="btn mt-4 disabled:opacity-50">
          {cancelling ? t(tr.orderConfirmation.cancelling) : t(canRetryRefund ? tr.orderConfirmation.retryRefund : tr.orderConfirmation.cancelOrder)}
        </button>}
        {order.orderStatus !== "cancelled" && !cancellationWindowOpen && <p className="mt-3 text-muted">{t(tr.orderConfirmation.cancellationWindowEnded)}</p>}
        {cancelError && <p className="mt-3 text-red-700">{cancelError}</p>}
      </section>

      <div className="flex gap-3 mt-8">
        <Link to="/shop" className="btn">{t(tr.orderConfirmation.continueShopping)}</Link>
        <Link to="/account" className="btn">{t(tr.orderConfirmation.myOrders)}</Link>
      </div>
    </div>
  );
}
