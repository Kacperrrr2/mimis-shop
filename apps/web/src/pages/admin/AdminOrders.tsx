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
  items: { name: string; quantity: number; customization?: Record<string, unknown> }[];
};

const PAYMENT_COLOURS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  refunded: "bg-purple-100 text-purple-800",
  expired: "bg-stone-100 text-stone-600",
};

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
                      {expanded === order._id ? "Hide" : "Items"}
                    </button>
                  </td>
                </tr>
                {expanded === order._id && (
                  <tr key={`${order._id}-items`}>
                    <td colSpan={7} className="px-4 py-3 bg-stone-50">
                      <ul className="text-xs space-y-1">
                        {order.items?.map((item, i) => (
                          <li key={i}>{item.name} × {item.quantity}{item.customization && Object.keys(item.customization).length > 0 && <span className="block pl-3 text-muted">{Object.entries(item.customization).filter(([key]) => key !== "designUrl").map(([key, value]) => `${key}: ${String(value)}`).join(" · ")}</span>}</li>
                        ))}
                      </ul>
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
