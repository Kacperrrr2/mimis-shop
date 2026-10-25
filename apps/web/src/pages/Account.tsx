import { SignIn, SignUp, UserProfile, useUser } from "@clerk/react";
import { useEffect, useState } from "react";
import { Navigate, useLocation, useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useApi } from "../lib/api";
import { fetchOrders } from "../lib/mockApi";
import SEO from "../components/SEO";
import OrderMessage from "../components/OrderMessage";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

type Order = {
  _id: string;
  orderNumber?: string;
  items: { name: string; quantity: number; unitPrice?: number; price?: number }[];
  total?: number;
  currency?: string;
  orderStatus?: string;
  paymentStatus?: string;
  refundStatus?: string;
  refundReference?: string;
  createdAt: string;
};

const STATUS_COLOURS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function Account() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const requestedReturnTo = searchParams.get("returnTo") ?? "";
  // Only accept known admin routes, keeping redirects within this app.
  const returnTo = /^\/admin(?:\/(?:orders|products))?\/?(?:[?#].*)?$/.test(requestedReturnTo)
    ? requestedReturnTo
    : undefined;
  const isOrdersPath = location.pathname === "/orders";
  const [accountView, setAccountView] = useState<"orders" | "settings">(
    isOrdersPath || location.hash === "#orders" ? "orders" : "settings"
  );

  // Clerk's UserProfile uses hashes for tabs such as #security and #password,
  // and clears the hash for Profile. Keep the settings view selected throughout.
  useEffect(() => {
    if (location.pathname === "/orders" || location.hash === "#orders") setAccountView("orders");
    else if (location.pathname === "/account" && !location.hash) setAccountView("settings");
    else if (location.hash) setAccountView("settings");
  }, [location.pathname, location.hash]);
  const showSettings = accountView === "settings";
  const { isSignedIn, user, isLoaded } = useUser();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
  const [cancelErrors, setCancelErrors] = useState<Record<string, string>>({});
  const { t } = useLang();
  const authApi = useApi();
  const queryClient = useQueryClient();

  async function deleteAccount() {
    const confirmed = window.confirm("Delete your account permanently? This cannot be undone.");
    if (!confirmed) return;
    try {
      await authApi("/auth/me", { method: "DELETE" });
      await user?.delete();
      window.location.href = "/";
    } catch (error) {
      window.alert(error instanceof Error ? error.message : "Unable to delete your account.");
    }
  }

  const ordersQuery = useQuery<{ items: Order[]; page: number }>({
    queryKey: ["orders", user?.id],
    queryFn: USE_MOCK
      ? () => fetchOrders()
      : () => authApi<{ items: Order[]; page: number }>("/orders/me"),
    enabled: !!isSignedIn,
  });

  async function cancelOrder(order: Order) {
    if (!window.confirm(t(tr.orderConfirmation.cancelConfirm))) return;
    setCancellingOrderId(order._id);
    setCancelErrors((current) => ({ ...current, [order._id]: "" }));
    try {
      await authApi(`/orders/${order._id}/cancel`, { method: "POST" });
      await queryClient.invalidateQueries({ queryKey: ["orders", user?.id] });
    } catch (error) {
      setCancelErrors((current) => ({
        ...current,
        [order._id]: error instanceof Error ? error.message : t(tr.orderConfirmation.cancelError),
      }));
    } finally {
      setCancellingOrderId(null);
    }
  }

  if (!isLoaded) {
    return (
      <div className="container py-12 max-w-2xl">
        <p className="text-muted">{t(tr.account.loading)}</p>
      </div>
    );
  }

  if (isSignedIn) {
    if (returnTo) return <Navigate to={returnTo} replace />;
    return (
      <div className="container py-12 max-w-2xl">
        <SEO title={t(tr.account.heading)} url="/account" noIndex={true} />
        <div className="flex items-center justify-between">
          <div>
            <h1 className="serif text-5xl">{t(tr.account.heading)}</h1>
            <p className="text-muted mt-1">{user.primaryEmailAddress?.emailAddress}</p>
          </div>
        </div>

        {!showSettings && <section id="orders" className="mt-10">
          <h2 className="text-lg font-semibold mb-4">{t(tr.account.orderHistory)}</h2>

          {ordersQuery.isLoading && (
            <p className="text-muted">{t(tr.account.loadingOrders)}</p>
          )}

          {!ordersQuery.isLoading && !ordersQuery.isError && ordersQuery.data?.items?.length === 0 && (
            <p className="text-muted">{t(tr.account.noOrders)}</p>
          )}

          {ordersQuery.isError && (
            <div className="text-red-600">
              <p>{t(tr.account.ordersError)}</p>
              <p className="text-xs mt-1">{ordersQuery.error instanceof Error ? ordersQuery.error.message : "Request failed"}</p>
              <button type="button" className="btn mt-3 border-red-300 text-red-700" onClick={() => ordersQuery.refetch()}>
                Try again
              </button>
            </div>
          )}

          {!!ordersQuery.data?.items?.length && <div className="grid gap-4">
            {ordersQuery.data.items.map((order) => (
              <div key={order._id} className="border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <span className="text-xs text-muted uppercase tracking-widest">
                      {t(tr.account.order)}
                    </span>
                    <p className="font-mono text-sm mt-0.5">{order.orderNumber || order._id}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded capitalize ${
                      STATUS_COLOURS[order.orderStatus ?? ""] ?? "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {order.orderStatus ?? "new"}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-stone-100 text-sm">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex justify-between py-1.5">
                      <span>
                        {item.name}{" "}
                        <span className="text-muted">× {item.quantity}</span>
                      </span>
                      <span>{((item.unitPrice ?? item.price ?? 0) * item.quantity).toFixed(2)} {order.currency ?? "PLN"}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between mt-3 pt-3 border-t border-stone-200 font-semibold text-sm">
                  <span>{t(tr.account.total)}</span>
                  <span>{(Number.isFinite(order.total) ? order.total! : order.items.reduce((sum, item) => sum + (item.unitPrice ?? item.price ?? 0) * item.quantity, 0)).toFixed(2)} {order.currency ?? "PLN"}</span>
                </div>

                <p className="text-xs text-muted mt-2">
                  {new Date(order.createdAt).toLocaleDateString("pl-PL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                {order.orderStatus === "cancelled" && <p className="text-sm mt-3 font-medium">{t(tr.orderConfirmation.orderCancelled)}</p>}
                {order.refundStatus === "processing" && <p className="text-sm mt-2">{t(tr.orderConfirmation.refundProcessing)}</p>}
                {order.refundStatus === "succeeded" || order.paymentStatus === "refunded"
                  ? <p className="text-sm mt-2">{t(tr.orderConfirmation.refundSucceeded)}</p>
                  : null}
                {!USE_MOCK && (() => {
                  const withinWindow = Date.now() - new Date(order.createdAt).getTime() <= 24 * 60 * 60 * 1000;
                  const retryRefund = order.orderStatus === "cancelled" && (order.refundStatus === "failed" || (order.refundStatus === "processing" && !order.refundReference));
                  const canCancel = retryRefund || (withinWindow && !["shipped", "delivered", "cancelled"].includes(order.orderStatus ?? ""));
                  return <>
                    {canCancel && <div className="mt-4 border-t border-stone-100 pt-3">
                      <p className="text-xs text-muted">{t(tr.orderConfirmation.cancellationInfo)}</p>
                      <button type="button" className="btn mt-3 disabled:opacity-50" disabled={cancellingOrderId === order._id} onClick={() => void cancelOrder(order)}>
                        {cancellingOrderId === order._id
                          ? t(tr.orderConfirmation.cancelling)
                          : t(retryRefund ? tr.orderConfirmation.retryRefund : tr.orderConfirmation.cancelOrder)}
                      </button>
                    </div>}
                    {cancelErrors[order._id] && <p className="text-sm text-red-700 mt-3">{cancelErrors[order._id]}</p>}
                  </>;
                })()}
                {!USE_MOCK && <OrderMessage orderId={order._id} orderNumber={order.orderNumber || order._id} />}
              </div>
            ))}
          </div>}
        </section>}

        {showSettings && <section id="settings" className="mt-10">
          <p className="text-sm text-muted mb-5">Update your email address, phone number, password, and other sign-in details.</p>
          <UserProfile routing="hash" />
          <div className="mt-8 border-t border-red-200 pt-6">
            <h3 className="font-semibold text-red-700">Delete account</h3>
            <p className="text-sm text-muted mt-2">This permanently removes your profile and saved cart. Completed orders are retained as transaction records.</p>
            <button type="button" className="btn mt-4 border-red-300 text-red-700 hover:bg-red-50" onClick={deleteAccount}>
              Delete my account
            </button>
          </div>
        </section>}
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-lg">
      <SEO title={t(tr.account.heading)} url="/account" noIndex={true} />
      <h1 className="serif text-5xl mb-7">{t(tr.account.heading)}</h1>

      <div className="flex gap-2 mb-6">
        <button
          className={`btn ${mode === "login" ? "btn-primary" : ""}`}
          onClick={() => setMode("login")}
        >
          {t(tr.account.login)}
        </button>
        <button
          className={`btn ${mode === "register" ? "btn-primary" : ""}`}
          onClick={() => setMode("register")}
        >
          {t(tr.account.register)}
        </button>
      </div>

      {mode === "login" ? (
        <SignIn routing="hash" forceRedirectUrl={returnTo} signUpForceRedirectUrl={returnTo} />
      ) : (
        <SignUp routing="hash" forceRedirectUrl={returnTo} signInForceRedirectUrl={returnTo} />
      )}
    </div>
  );
}
