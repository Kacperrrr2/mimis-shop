import { SignIn, SignUp, useUser, useClerk } from "@clerk/react";
import { useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useApi } from "../lib/api";
import { fetchOrders } from "../lib/mockApi";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

type Order = {
  _id: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: string;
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
  const requestedReturnTo = searchParams.get("returnTo") ?? "";
  // Only accept known admin routes, keeping redirects within this app.
  const returnTo = /^\/admin(?:\/(?:orders|products))?\/?(?:[?#].*)?$/.test(requestedReturnTo)
    ? requestedReturnTo
    : undefined;
  const { isSignedIn, user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [mode, setMode] = useState<"login" | "register">("login");
  const { t } = useLang();
  const authApi = useApi();

  const ordersQuery = useQuery({
    queryKey: ["orders"],
    queryFn: USE_MOCK
      ? () => fetchOrders()
      : () => authApi<{ items: Order[]; page: number }>("/orders/me"),
    enabled: !!isSignedIn,
  });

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
          <button className="btn" onClick={() => signOut()}>
            {t(tr.account.logOut)}
          </button>
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-4">{t(tr.account.orderHistory)}</h2>

          {ordersQuery.isLoading && (
            <p className="text-muted">{t(tr.account.loadingOrders)}</p>
          )}

          {ordersQuery.data?.items.length === 0 && (
            <p className="text-muted">{t(tr.account.noOrders)}</p>
          )}

          <div className="grid gap-4">
            {ordersQuery.data?.items.map((order) => (
              <div key={order._id} className="border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <span className="text-xs text-muted uppercase tracking-widest">
                      {t(tr.account.order)}
                    </span>
                    <p className="font-mono text-sm mt-0.5">{order._id}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded capitalize ${
                      STATUS_COLOURS[order.status] ?? "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-stone-100 text-sm">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex justify-between py-1.5">
                      <span>
                        {item.name}{" "}
                        <span className="text-muted">× {item.quantity}</span>
                      </span>
                      <span>{(item.price * item.quantity).toFixed(2)} PLN</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between mt-3 pt-3 border-t border-stone-200 font-semibold text-sm">
                  <span>{t(tr.account.total)}</span>
                  <span>{order.total.toFixed(2)} PLN</span>
                </div>

                <p className="text-xs text-muted mt-2">
                  {new Date(order.createdAt).toLocaleDateString("pl-PL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            ))}
          </div>
        </section>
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
