import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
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
  items: { name: string; quantity: number; unitPrice: number; customization?: { designChoice?: string; text?: string; magnetType?: string; size?: string } }[];
  createdAt: string;
};

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");
  const authApi = useApi();
  const { t } = useLang();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    authApi<{ order: Order }>(`/orders/${id}`)
      .then((data) => setOrder(data.order))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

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

  const isCancelled = status === "cancelled";

  return (
    <div className="container py-12 max-w-2xl">
      <SEO title={t(tr.orderConfirmation.confirmedTitle)} noIndex={true} />

      {isCancelled ? (
        <>
          <h1 className="serif text-5xl">{t(tr.orderConfirmation.cancelledTitle)}</h1>
          <p className="text-muted mt-3">{t(tr.orderConfirmation.cancelledSub)}</p>
          <Link to="/checkout" className="btn btn-primary mt-6 inline-block">
            {t(tr.orderConfirmation.tryAgain)}
          </Link>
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

      <div className="flex gap-3 mt-8">
        <Link to="/shop" className="btn">{t(tr.orderConfirmation.continueShopping)}</Link>
        <Link to="/account" className="btn">{t(tr.orderConfirmation.myOrders)}</Link>
      </div>
    </div>
  );
}
