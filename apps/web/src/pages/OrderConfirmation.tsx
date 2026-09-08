import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { useApi } from "../lib/api";
import SEO from "../components/SEO";

type Order = {
  _id: string;
  orderNumber: string;
  total: number;
  paymentStatus: string;
  orderStatus: string;
  items: { name: string; quantity: number; unitPrice: number }[];
  createdAt: string;
};

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status"); // "success" | "cancelled"
  const authApi = useApi();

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
        <p className="text-muted">Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container py-12 max-w-2xl">
        <p className="text-red-600">Could not load order. {error}</p>
        <Link to="/shop" className="btn mt-4 inline-block">Back to shop</Link>
      </div>
    );
  }

  const isCancelled = status === "cancelled";

  return (
    <div className="container py-12 max-w-2xl">
      <SEO title="Order Confirmed" noIndex={true} />

      {isCancelled ? (
        <>
          <h1 className="serif text-5xl">Payment cancelled</h1>
          <p className="text-muted mt-3">
            Your order was not charged. You can try again or contact us if you need help.
          </p>
          <Link to="/checkout" className="btn btn-primary mt-6 inline-block">
            Try again
          </Link>
        </>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <span className="text-3xl">✓</span>
            <h1 className="serif text-5xl">Order confirmed</h1>
          </div>
          <p className="text-muted mt-3">
            Thank you! Your order <span className="font-mono font-semibold">{order.orderNumber}</span> has been received.
            {order.paymentStatus === "paid"
              ? " Payment was successful."
              : " We're waiting for payment confirmation."}
          </p>
        </>
      )}

      {/* Order details */}
      <div className="card p-6 mt-8">
        <h2 className="font-semibold mb-4">Order details</h2>
        <ul className="divide-y divide-stone-100 text-sm">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between py-2">
              <span>
                {item.name} <span className="text-muted">× {item.quantity}</span>
              </span>
              <span>{(item.unitPrice * item.quantity).toFixed(2)} PLN</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between mt-4 pt-4 border-t border-stone-200 font-semibold">
          <span>Total</span>
          <span>{order.total.toFixed(2)} PLN</span>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <Link to="/shop" className="btn">Continue shopping</Link>
        <Link to="/account" className="btn">My orders</Link>
      </div>
    </div>
  );
}
