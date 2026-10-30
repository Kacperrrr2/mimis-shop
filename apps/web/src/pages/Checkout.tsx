import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/react";
import { useCart } from "../context/CartContext";
import { useApi } from "../lib/api";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

type OrderResponse = {
  orderId: string;
  orderNumber: string;
  checkoutUrl: string;
};

export default function Checkout() {
  const { items, total } = useCart();
  const { isSignedIn, user } = useUser();
  const navigate = useNavigate();
  const authApi = useApi();
  const { t } = useLang();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const shipping = total >= 150 ? 0 : 12.99;
  const orderTotal = total + shipping;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!isSignedIn) {
      navigate("/account");
      return;
    }

    if (items.length === 0) {
      setError(t(tr.checkout.errorEmpty));
      return;
    }

    const f = new FormData(e.currentTarget);
    setLoading(true);
    setError("");

    try {
      const pendingOrderKey = `mimi-pending-order:${user!.id}`;
      const pendingOrderId = localStorage.getItem(pendingOrderKey);
      if (pendingOrderId) {
        try {
          const retry = await authApi<{ checkoutUrl: string }>(`/orders/${pendingOrderId}/checkout`, { method: "POST" });
          window.location.href = retry.checkoutUrl;
          return;
        } catch (retryError: any) {
          if (retryError.message !== "This order cannot be paid again") throw retryError;
          localStorage.removeItem(pendingOrderKey);
        }
      }

      const checkoutRequestKey = `mimi-checkout-request:${user!.id}`;
      const checkoutRequestId = localStorage.getItem(checkoutRequestKey) ?? crypto.randomUUID();
      localStorage.setItem(checkoutRequestKey, checkoutRequestId);

      const result = await authApi<OrderResponse>("/orders", {
        method: "POST",
        body: JSON.stringify({
          checkoutRequestId,
          items: items.map((i) => ({ productId: i.productId ?? i.id.split("-")[0], quantity: i.quantity, customization: i.customization })),
          customer: {
            email: f.get("email") as string,
            name: `${f.get("firstName")} ${f.get("lastName")}`,
          },
          shippingAddress: {
            firstName: f.get("firstName") as string,
            lastName: f.get("lastName") as string,
            street: f.get("street") as string,
            postalCode: f.get("postalCode") as string,
            city: f.get("city") as string,
            country: "Poland",
          },
          customerNotes: f.get("notes") as string,
        }),
      });

      localStorage.setItem(pendingOrderKey, result.orderId);
      localStorage.removeItem(checkoutRequestKey);
      window.location.href = result.checkoutUrl;
    } catch (err: any) {
      if (err.orderId) {
        localStorage.setItem(`mimi-pending-order:${user!.id}`, err.orderId);
        localStorage.removeItem(`mimi-checkout-request:${user!.id}`);
      }
      setError(err.message || t(tr.checkout.errorGeneric));
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container py-12 max-w-3xl">
        <h1 className="serif text-5xl">{t(tr.checkout.heading)}</h1>
        <p className="text-muted mt-4">{t(tr.checkout.emptyCart)}</p>
        <a href="/shop" className="btn btn-primary mt-6 inline-block">
          {t(tr.checkout.backToShop)}
        </a>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-3xl">
      <SEO title={t(tr.checkout.heading)} url="/checkout" noIndex={true} />
      <h1 className="serif text-5xl">{t(tr.checkout.heading)}</h1>

      {!isSignedIn && (
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 text-sm">
          <a href="/account" className="underline font-medium">
            {t(tr.checkout.signIn)}
          </a>{" "}
          {t(tr.checkout.signInPrompt)}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-4">{t(tr.checkout.shippingDetails)}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              required
              name="firstName"
              className="border p-3 bg-white"
              placeholder={t(tr.checkout.firstName)}
              defaultValue={user?.firstName ?? ""}
            />
            <input
              required
              name="lastName"
              className="border p-3 bg-white"
              placeholder={t(tr.checkout.lastName)}
              defaultValue={user?.lastName ?? ""}
            />
            <input
              required
              type="email"
              name="email"
              className="border p-3 bg-white md:col-span-2"
              placeholder={t(tr.checkout.email)}
              defaultValue={user?.primaryEmailAddress?.emailAddress ?? ""}
            />
            <input
              required
              name="street"
              className="border p-3 bg-white md:col-span-2"
              placeholder={t(tr.checkout.street)}
            />
            <input
              required
              name="postalCode"
              className="border p-3 bg-white"
              placeholder={t(tr.checkout.postalCode)}
            />
            <input
              required
              name="city"
              className="border p-3 bg-white"
              placeholder={t(tr.checkout.city)}
            />
            <textarea
              name="notes"
              className="border p-3 bg-white md:col-span-2"
              placeholder={t(tr.checkout.notes)}
              rows={2}
            />
          </div>
        </section>

        <section className="card p-6 mt-8">
          <h2 className="text-lg font-semibold mb-4">{t(tr.checkout.orderSummary)}</h2>

          <ul className="divide-y divide-stone-100 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between py-2">
                <span>
                  {item.name}{" "}
                  <span className="text-muted">× {item.quantity}</span>
                  {item.customization?.designChoice && <span className="block text-xs text-muted">{item.customization.designChoice}</span>}
                  {item.customization?.magnetType && <span className="block text-xs text-muted">{item.customization.magnetType === "business" ? t(tr.product.businessMagnet) : t(tr.product.memoryMagnet)} · {item.customization.size}</span>}
                  {item.customization?.text && <span className="block text-xs text-muted">“{item.customization.text}”</span>}
                  {Object.entries(item.customization ?? {}).filter(([key]) => !["designChoice", "designUrl", "text", "magnetType", "size"].includes(key)).map(([key, value]) => <span key={key} className="block text-xs text-muted">{key}: {value}</span>)}
                </span>
                <span>{(item.price * item.quantity).toFixed(2)} PLN</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-stone-200 space-y-1 text-sm">
            <div className="flex justify-between text-muted">
              <span>{t(tr.checkout.subtotal)}</span>
              <span>{total.toFixed(2)} PLN</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>{t(tr.checkout.shipping)}</span>
              <span>{shipping === 0 ? t(tr.checkout.shippingFree) : `${shipping.toFixed(2)} PLN`}</span>
            </div>
            <div className="flex justify-between text-xl font-semibold pt-2">
              <span>{t(tr.checkout.total)}</span>
              <span>{orderTotal.toFixed(2)} PLN</span>
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          {items.some((item) => !/magnet/i.test(item.name)) && (
            <p className="mt-4 text-sm text-stone-600 bg-amber-50 border border-amber-200 px-4 py-3">
              {t(tr.checkout.leadTimeNotice)}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full mt-6 disabled:opacity-50"
          >
            {loading ? t(tr.checkout.creating) : t(tr.checkout.continueToPayment)}
          </button>

          <p className="text-xs text-muted text-center mt-3">
            {t(tr.checkout.stripeNote)}
          </p>
        </section>
      </form>
    </div>
  );
}
