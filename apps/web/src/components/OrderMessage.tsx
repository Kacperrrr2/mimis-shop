import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "@clerk/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useApi } from "../lib/api";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

export default function OrderMessage({ orderId, orderNumber }: { orderId: string; orderNumber: string }) {
  const api = useApi();
  const { user } = useUser();
  const { t } = useLang();
  const p = tr.contact;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [expanded, setExpanded] = useState(false);
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("general");
  const conversations = useQuery({
    queryKey: ["contact-conversations", user?.id],
    queryFn: () => api<{ conversations: { _id: string; status: string; orderId: { _id: string } | null }[] }>("/contact"),
    enabled: !!user,
    retry: 1,
  });
  const existing = conversations.data?.conversations.find((item) => item.orderId?._id === orderId && item.status === "open");
  const send = useMutation({
    mutationFn: () => api<{ conversation: { _id: string } }>("/contact", {
      method: "POST", body: JSON.stringify({ orderId, category, body: body.trim() }),
    }),
    onSuccess: ({ conversation }) => {
      void queryClient.invalidateQueries({ queryKey: ["contact-conversations", user?.id] });
      navigate(`/messages?id=${encodeURIComponent(conversation._id)}`);
    },
  });
  const topics = [
    ["general", p.generalTopic], ["shipping", p.shipping], ["delivery", p.delivery],
    ["payment", p.payment], ["return", p.returnTopic], ["refund", p.refund],
  ] as const;

  return <div className="mt-4 border-t border-stone-200 pt-4">
    {existing ? <Link className="btn inline-block" to={`/messages?id=${encodeURIComponent(existing._id)}`}>{t(p.viewConversation)}</Link> : <>
      <button type="button" className="btn" aria-expanded={expanded} aria-controls={`order-message-${orderId}`} onClick={() => setExpanded(!expanded)}>{t(p.messageOrder)}</button>
      {expanded && <div id={`order-message-${orderId}`} className="mt-4">
        {conversations.isLoading && <p className="text-sm text-muted">{t(p.loadingMessages)}</p>}
        {conversations.isError && <div role="alert" className="text-sm text-red-700">
          <p>{conversations.error.message}</p>
          <button className="underline mt-2" type="button" onClick={() => conversations.refetch()}>{t(p.retryMessages)}</button>
        </div>}
        {conversations.isSuccess && <form className="flex flex-col gap-3" onSubmit={(event) => {
          event.preventDefault();
          if (body.trim() && !send.isPending) send.mutate();
        }}>
          <p className="text-sm break-all"><strong>{t(tr.account.order)}:</strong> {orderNumber}</p>
          <label className="text-sm">{t(p.topicLabel)}
            <select className="mt-1 w-full border p-3 bg-white" value={category} disabled={send.isPending} onChange={(event) => setCategory(event.target.value)}>
              {topics.map(([value, label]) => <option key={value} value={value}>{t(label)}</option>)}
            </select>
          </label>
          <label className="text-sm">{t(p.messagePlaceholder)}
            <textarea className="mt-1 w-full border p-3 min-h-28" required maxLength={5000} value={body} disabled={send.isPending} onChange={(event) => setBody(event.target.value)} />
          </label>
          {send.isError && <p role="alert" className="text-sm text-red-700">{send.error.message}</p>}
          <button className="btn btn-primary self-start" disabled={send.isPending || !body.trim()}>{t(send.isPending ? p.sendingMessage : p.sendMessage)}</button>
        </form>}
      </div>}
    </>}
  </div>;
}
