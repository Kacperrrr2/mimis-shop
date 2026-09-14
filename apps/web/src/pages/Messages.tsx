import { useState } from "react";
import { useUser } from "@clerk/react";
import { useMutation, useQuery } from "@tanstack/react-query";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";
import { useApi } from "../lib/api";

export default function Messages() {
  const { t } = useLang(); const p = tr.contact; const { isSignedIn, isLoaded } = useUser(); const api = useApi();
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const query = useQuery<{ conversations: any[] }>({ queryKey: ["contact-conversations"], queryFn: () => api("/contact"), enabled: isLoaded && !!isSignedIn, retry: 1 });
  const reply = useMutation({ mutationFn: ({ id, body }: { id: string; body: string }) => api(`/contact/${id}/messages`, { method: "POST", body: JSON.stringify({ body }) }), onSuccess: () => query.refetch() });
  if (!isLoaded) return <div className="container py-16 max-w-3xl"><p className="text-muted">Loading…</p></div>;
  if (!isSignedIn) return <div className="container py-16 max-w-3xl"><h1 className="serif text-5xl">{t(p.messagesTitle)}</h1><p className="text-muted mt-6"><a href="/account" className="underline">{t(tr.checkout.signIn)}</a>{" "}{t(p.signInToMessage)}</p></div>;
  return <div className="container py-16 max-w-3xl"><SEO title={t(p.messagesTitle)} url="/messages" noIndex={true} /><h1 className="serif text-5xl">{t(p.messagesTitle)}</h1>{query.isError && <p className="mt-6 text-red-700">{(query.error as Error).message}</p>}<div className="mt-8 space-y-5">{query.data?.conversations.map((c) => <section key={c._id} className="border border-stone-200 bg-white p-5"><div className="flex justify-between text-sm font-semibold"><span>{c.category === "general" ? t(p.generalTopic) : c.category}</span><span>{c.orderId?.orderNumber || t(p.noOrder)}</span></div><div className="mt-4 space-y-2">{c.messages.map((m: any) => <p key={m._id} className={m.sender === "customer" ? "text-right" : ""}><span className="inline-block bg-stone-100 px-3 py-2 text-sm">{m.body}</span></p>)}</div>{c.status === "open" && <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); const body = replyText[c._id]?.trim(); if (body) { reply.mutate({ id: c._id, body }); setReplyText((r) => ({ ...r, [c._id]: "" })); } }}><input className="border p-2 flex-1" value={replyText[c._id] || ""} onChange={(e) => setReplyText((r) => ({ ...r, [c._id]: e.target.value }))} placeholder={t(p.replyPlaceholder)} /><button className="btn btn-primary" type="submit">{t(p.sendMessage)}</button></form>}</section>)}{!query.isLoading && !query.isError && !query.data?.conversations.length && <p className="text-muted">{t(p.noMessages)}</p>}</div></div>;
}
