import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useApi } from "../../lib/api";

type Order = {
  _id: string;
  orderNumber: string;
  customer: { name: string; email: string };
  total: number;
  currency: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  shippingAddress?: {
    firstName?: string;
    lastName?: string;
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
    phone?: string;
  };
  customerNotes?: string;
  items: { name: string; quantity: number; customization?: Record<string, unknown> }[];
};

const PAYMENT_COLOURS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  refunded: "bg-purple-100 text-purple-800",
  expired: "bg-stone-100 text-stone-600",
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ORDER_COLOURS: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  processing: "bg-amber-100 text-amber-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

const ORDER_STATUSES = ["new", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const authApi = useApi();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-orders", page],
    queryFn: () => authApi<{ items: Order[]; total: number; pages: number }>(`/admin/orders?page=${page}`),
  });

  const updateOrder = useMutation({
    mutationFn: ({ id, orderStatus }: { id: string; orderStatus: string }) =>
      authApi(`/admin/orders/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ orderStatus }),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-orders"] }),
  });

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Orders</h1>

      {isLoading && <p className="text-muted">Loading…</p>}

      {data?.items.length === 0 && (
        <p className="text-muted">No orders yet.</p>
      )}

      <div className="bg-white border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Order</th>
              <th className="text-left px-4 py-3 font-medium">Customer</th>
              <th className="text-left px-4 py-3 font-medium">Total</th>
              <th className="text-left px-4 py-3 font-medium">Payment</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data?.items.map((order) => (
              <>
                <tr key={order._id} className="hover:bg-stone-50">
                  <td className="px-4 py-3 font-mono">{order.orderNumber}</td>
                  <td className="px-4 py-3">
                    <div>{order.customer?.name}</div>
                    <div className="text-muted text-xs">{order.customer?.email}</div>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {order.total?.toFixed(2)} {order.currency}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded capitalize font-medium ${PAYMENT_COLOURS[order.paymentStatus] ?? "bg-stone-100"}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      className="text-xs border border-stone-200 rounded px-2 py-1 bg-white"
                      value={order.orderStatus}
                      onChange={(e) => updateOrder.mutate({ id: order._id, orderStatus: e.target.value })}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-muted text-xs">
                    {new Date(order.createdAt).toLocaleDateString("pl-PL")}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      className="text-xs text-muted underline"
                      onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                    >
                      {expanded === order._id ? "Hide details" : "Fulfilment details"}
                    </button>
                  </td>
                </tr>
                {expanded === order._id && (
                  <tr key={`${order._id}-items`}>
                    <td colSpan={7} className="px-4 py-3 bg-stone-50">
                      <div className="grid gap-6 md:grid-cols-3">
                        <section>
                          <h2 className="text-sm font-semibold mb-2">Shipping address</h2>
                          {order.shippingAddress ? (
                            <address className="not-italic text-xs leading-5 text-stone-700">
                              {[`${order.shippingAddress.firstName ?? ""} ${order.shippingAddress.lastName ?? ""}`.trim(), order.shippingAddress.street, `${order.shippingAddress.postalCode ?? ""} ${order.shippingAddress.city ?? ""}`.trim(), order.shippingAddress.country, order.shippingAddress.phone ? `Phone: ${order.shippingAddress.phone}` : undefined]
                                .filter(Boolean)
                                .map((line, i) => <span key={i} className="block">{line}</span>)}
                            </address>
                          ) : <p className="text-xs text-muted">No shipping address recorded.</p>}
                        </section>

                        <section>
                          <h2 className="text-sm font-semibold mb-2">Customer notes</h2>
                          {order.customerNotes?.trim()
                            ? <p className="text-xs leading-5 text-stone-700 whitespace-pre-wrap">{order.customerNotes}</p>
                            : <p className="text-xs text-muted">No customer notes.</p>}
                        </section>

                        <section>
                          <h2 className="text-sm font-semibold mb-2">Items and customization</h2>
                          <ul className="text-xs space-y-3">
                            {order.items?.map((item, i) => (
                              <li key={i}>
                                <div className="font-medium">{item.name} × {item.quantity}</div>
                                {item.customization && Object.keys(item.customization).length > 0 && (
                                  <div className="mt-1 pl-3 text-muted space-y-1">
                                    {Object.entries(item.customization).map(([key, value]) => key === "designUrl" && typeof value === "string" && value.startsWith("https:")
                                      ? <div key={key}><a href={value} target="_blank" rel="noopener noreferrer" className="underline text-stone-700">View uploaded design</a></div>
                                      : <div key={key}>{key}: {String(value)}</div>)}
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        </section>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data && data.pages > 1 && (
        <div className="flex gap-2 mt-4">
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`btn text-sm ${p === page ? "btn-primary" : ""}`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
