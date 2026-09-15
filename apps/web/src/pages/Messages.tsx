import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useUser } from "@clerk/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";
import { useApi } from "../lib/api";

type Conversation = {
  _id: string;
  category: string;
  status: "open" | "closed";
  orderId?: { orderNumber: string } | null;
  messages: { _id: string; body: string; sender: "customer" | "admin"; createdAt: string }[];
};

export default function Messages() {
  const { t, lang } = useLang();
  const p = tr.contact;
  const { isSignedIn, isLoaded, user } = useUser();
  const api = useApi();
  const [params] = useSearchParams();
  const selectedId = params.get("id");
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const query = useQuery<{ conversations: Conversation[] }>({
    queryKey: ["contact-conversations", user?.id],
    queryFn: () => api("/contact"),
    enabled: isLoaded && !!isSignedIn,
    retry: 1,
  });
  const reply = useMutation({
    mutationFn: ({ id, body }: { id: string; body: string }) => api(`/contact/${id}/messages`, { method: "POST", body: JSON.stringify({ body }) }),
    onSuccess: (_data, { id }) => {
      setReplyText((current) => ({ ...current, [id]: "" }));
      return query.refetch();
    },
  });
  const topics: Record<string, { en: string; pl: string }> = {
    general: p.generalTopic, "pre-sale": p.preSale, shipping: p.shipping,
    delivery: p.delivery, payment: p.payment, return: p.returnTopic, refund: p.refund,
  };
  const title = (conversation: Conversation) => t(topics[conversation.category] ?? p.generalTopic);
  const selected = query.data?.conversations.find((conversation) => conversation._id === selectedId);

  if (!isLoaded) return <div className="container py-16 max-w-3xl"><p className="text-muted">{t(p.loadingMessages)}</p></div>;
  if (!isSignedIn) return <div className="container py-16 max-w-3xl"><h1 className="serif text-5xl">{t(p.messagesTitle)}</h1><p className="text-muted mt-6"><Link to="/account" className="underline">{t(tr.checkout.signIn)}</Link>{" "}{t(p.signInToMessage)}</p></div>;

  return (
    <div className="container py-16 max-w-3xl">
      <SEO title={t(p.messagesTitle)} url="/messages" noIndex={true} />
      <h1 className="serif text-5xl">{t(p.messagesTitle)}</h1>
      {selectedId && <Link to="/messages" className="inline-block mt-6 text-sm underline">{t(p.backToMessages)}</Link>}
      {query.isLoading && <p className="mt-6 text-muted">{t(p.loadingMessages)}</p>}
      {query.isError && <p role="alert" className="mt-6 text-red-700">{query.error.message}</p>}
      {query.isSuccess && (selectedId ? (
        selected ? <section className="mt-6 border border-stone-200 bg-white p-5">
          <h2 className="text-xl font-semibold">{title(selected)}</h2>
          <p className="mt-1 text-xs text-muted break-all">ID: {selected._id}</p>
          <p className="mt-2 text-sm text-muted">{selected.orderId?.orderNumber || t(p.noOrder)}</p>
          <h3 className="mt-6 text-sm font-semibold">{t(p.conversationHistory)}</h3>
          <ol className="mt-4 space-y-4">
            {selected.messages.map((message) => <li key={message._id} className={message.sender === "customer" ? "text-right" : ""}>
              <div className={`inline-block max-w-full px-4 py-3 text-sm ${message.sender === "customer" ? "bg-stone-100" : "bg-stone-800 text-white"}`}>
                <p className="text-xs mb-1">{t(message.sender === "customer" ? p.senderYou : p.senderStudio)}</p>
                <p className="whitespace-pre-wrap break-words text-left">{message.body}</p>
                <time dateTime={message.createdAt} className="block mt-2 text-xs opacity-70">{new Date(message.createdAt).toLocaleString(lang === "pl" ? "pl-PL" : "en-GB")}</time>
              </div>
            </li>)}
          </ol>
          {selected.status === "open" ? <form className="mt-6 flex flex-col gap-3" onSubmit={(event) => {
            event.preventDefault();
            const body = replyText[selected._id]?.trim();
            if (body && !reply.isPending) reply.mutate({ id: selected._id, body });
          }}>
            <label htmlFor="conversation-reply" className="text-sm font-semibold">{t(p.replyPlaceholder)}</label>
            <textarea id="conversation-reply" className="border p-3 w-full min-h-28" maxLength={5000} required disabled={reply.isPending} value={replyText[selected._id] || ""} onChange={(event) => setReplyText((current) => ({ ...current, [selected._id]: event.target.value }))} />
            {reply.isError && reply.variables?.id === selected._id && <p role="alert" className="text-sm text-red-700">{reply.error.message}</p>}
            <button className="btn btn-primary self-start" type="submit" disabled={reply.isPending || !replyText[selected._id]?.trim()}>{t(reply.isPending ? p.sendingMessage : p.sendMessage)}</button>
          </form> : <p className="mt-6 text-sm text-muted">{t(p.conversationClosed)}</p>}
        </section> : <p className="mt-6 text-muted">{t(p.conversationNotFound)}</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {query.data.conversations.map((conversation) => <li key={conversation._id}>
            <Link to={`/messages?id=${encodeURIComponent(conversation._id)}`} className="block border border-stone-200 bg-white p-5 hover:border-stone-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-800">
              <div className="flex flex-wrap justify-between gap-2">
                <h2 className="font-semibold">{title(conversation)}</h2>
                <span className="text-xs text-muted">{t(conversation.status === "open" ? p.conversationOpen : p.closedLabel)}</span>
              </div>
              <p className="mt-1 text-xs text-muted break-all">ID: {conversation._id}</p>
              <p className="mt-3 text-sm truncate">{conversation.messages[conversation.messages.length - 1]?.body}</p>
              <p className="mt-2 text-xs text-muted">{conversation.orderId?.orderNumber || t(p.noOrder)}</p>
            </Link>
          </li>)}
          {!query.data.conversations.length && <li className="text-muted">{t(p.noMessages)}</li>}
        </ul>
      ))}
    </div>
  );
}
