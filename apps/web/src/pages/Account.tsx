import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import {
  authLogin,
  authRegister,
  authLogout,
  fetchMe,
  fetchOrders,
} from "../lib/mockApi";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

type User = { name: string; email: string; role?: string };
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
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(null);
  const [msg, setMsg] = useState("");

  // Fetch orders only when logged in
  const ordersQuery = useQuery({
    queryKey: ["orders"],
    queryFn: USE_MOCK
      ? () => fetchOrders()
      : () => api<{ items: Order[]; page: number }>("/orders/me"),
    enabled: !!user,
  });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries()) as Record<string, string>;
    setMsg("");

    try {
      let data: any;
      if (USE_MOCK) {
        data =
          mode === "login"
            ? await authLogin({ email: body.email, password: body.password })
            : await authRegister({
                name: body.name,
                email: body.email,
                password: body.password,
              });
      } else {
        data = await api(`/auth/${mode}`, {
          method: "POST",
          body: JSON.stringify(body),
        });
      }
      setUser(data.user);
    } catch (e: any) {
      setMsg(e.message);
    }
  }

  async function logout() {
    if (USE_MOCK) {
      await authLogout();
    } else {
      await api("/auth/logout", { method: "POST" }).catch(() => {});
    }
    setUser(null);
    setMsg("");
  }

  // ── Logged-in view ──────────────────────────────────────────────────────────
  if (user) {
    return (
      <div className="container py-12 max-w-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="serif text-5xl">My account</h1>
            <p className="text-muted mt-1">{user.email}</p>
          </div>
          <button className="btn" onClick={logout}>
            Log out
          </button>
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-4">Order history</h2>

          {ordersQuery.isLoading && (
            <p className="text-muted">Loading orders…</p>
          )}

          {ordersQuery.data?.items.length === 0 && (
            <p className="text-muted">No orders yet.</p>
          )}

          <div className="grid gap-4">
            {ordersQuery.data?.items.map((order) => (
              <div
                key={order._id}
                className="border border-stone-200 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <span className="text-xs text-muted uppercase tracking-widest">
                      Order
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
                      <span>
                        {(item.price * item.quantity).toFixed(2)} PLN
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between mt-3 pt-3 border-t border-stone-200 font-semibold text-sm">
                  <span>Total</span>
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

  // ── Auth forms ──────────────────────────────────────────────────────────────
  return (
    <div className="container py-12 max-w-lg">
      <h1 className="serif text-5xl">My account</h1>

      <div className="flex gap-2 mt-7">
        <button
          className={`btn ${mode === "login" ? "btn-primary" : ""}`}
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          className={`btn ${mode === "register" ? "btn-primary" : ""}`}
          onClick={() => setMode("register")}
        >
          Register
        </button>
      </div>

      <form onSubmit={submit} className="grid gap-4 mt-6">
        {mode === "register" && (
          <input
            required
            name="name"
            className="border p-3 bg-white"
            placeholder="Name"
          />
        )}
        <input
          required
          type="email"
          name="email"
          className="border p-3 bg-white"
          placeholder="Email"
        />
        <input
          required
          minLength={8}
          type="password"
          name="password"
          className="border p-3 bg-white"
          placeholder="Password (8+ characters)"
        />
        <button className="btn btn-primary">
          {mode === "login" ? "LOGIN" : "CREATE ACCOUNT"}
        </button>
      </form>

      <div className="grid gap-2 mt-6">
        <button
          className="btn"
          onClick={() =>
            setMsg(
              "Google OAuth needs your Google client ID/secret before it can be activated.",
            )
          }
        >
          Continue with Google
        </button>
        <button
          className="btn"
          onClick={() =>
            setMsg(
              "Facebook OAuth needs your Meta app credentials before it can be activated.",
            )
          }
        >
          Continue with Facebook
        </button>
      </div>

      {msg && <p className="mt-5 text-sm text-red-600">{msg}</p>}
    </div>
  );
}
