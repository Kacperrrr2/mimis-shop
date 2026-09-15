import SEO from "../components/SEO";
import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";
import { useUser } from "@clerk/react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useApi } from "../lib/api";

function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="container py-14 max-w-3xl">
      <h1 className="serif text-5xl mb-8">{title}</h1>
      <div className="prose-legal">{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="text-muted leading-7 space-y-3">{children}</div>
    </section>
  );
}

// ── Privacy Policy ─────────────────────────────────────────────────────────
export function PrivacyPolicy() {
  const { t, lang } = useLang();
  const p = tr.privacy;

  return (
    <LegalLayout title={t(p.title)}>
      <SEO title={t(p.title)} url="/privacy" noIndex={true} />
      <p className="text-muted leading-7">{t(p.intro)}</p>

      <Section title={t(p.s1title)}>
        <p>{t(p.s1p1)}</p>
        <p>{t(p.s1contact)}: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a></p>
      </Section>

      <Section title={t(p.s2title)}>
        <p>{t(p.s2intro)}</p>
        <ul className="list-disc pl-5 space-y-1">
          {p.s2items[lang].map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <p>{t(p.s2stripe)}</p>
      </Section>

      <Section title={t(p.s3title)}>
        <ul className="list-disc pl-5 space-y-1">
          {p.s3items[lang].map(([bold, rest], i) => (
            <li key={i}><strong>{bold}</strong> — {rest}</li>
          ))}
        </ul>
      </Section>

      <Section title={t(p.s4title)}>
        <ul className="list-disc pl-5 space-y-1">
          {p.s4items[lang].map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </Section>

      <Section title={t(p.s5title)}>
        <ul className="list-disc pl-5 space-y-1">
          {p.s5items[lang].map(([bold, rest], i) => (
            <li key={i}>{bold ? <><strong>{bold}</strong> — {rest}</> : rest}</li>
          ))}
        </ul>
        <p>{t(p.s5noSell)}</p>
      </Section>

      <Section title={t(p.s6title)}>
        <p>{t(p.s6intro)}</p>
        <ul className="list-disc pl-5 space-y-1">
          {p.s6items[lang].map((item, i) =>
            i === p.s6items[lang].length - 1 ? (
              <li key={i}>
                {item}{" "}
                <a href="https://uodo.gov.pl" className="underline" target="_blank" rel="noreferrer">
                  uodo.gov.pl
                </a>
              </li>
            ) : (
              <li key={i}>{item}</li>
            )
          )}
        </ul>
        <p>
          {t(p.s6contact)}{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function CookiePolicy() {
  const { t } = useLang();
  const p = tr.cookies;
  return (
    <LegalLayout title={t(p.title)}>
      <SEO title={t(p.title)} url="/cookies" noIndex={true} />
      <p className="text-muted leading-7">{t(p.intro)}</p>
      <Section title={t(p.necessaryTitle)}><p>{t(p.necessary)}</p></Section>
      <Section title={t(p.localTitle)}><p>{t(p.local)}</p></Section>
      <Section title={t(p.noAdsTitle)}><p>{t(p.noAds)}</p></Section>
      <Section title={t(p.rightsTitle)}>
        <p>{t(p.rights)} <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>.</p>
        <p>{t(p.updated)}</p>
      </Section>
    </LegalLayout>
  );
}

// ── Terms & Conditions ─────────────────────────────────────────────────────
export function TermsAndConditions() {
  const { t, lang } = useLang();
  const p = tr.terms;

  return (
    <LegalLayout title={t(p.title)}>
      <SEO title={t(p.title)} url="/terms" noIndex={true} />
      <p className="text-muted leading-7">{t(p.intro)}</p>

      <Section title={t(p.s1title)}>
        <p>
          {t(p.s1p)}{" "}
          {t(tr.privacy.s1contact)}: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>
        </p>
      </Section>

      <Section title={t(p.s2title)}>
        <p>{t(p.s2p)}</p>
      </Section>

      <Section title={t(p.s3title)}>
        <ul className="list-disc pl-5 space-y-1">
          {p.s3items[lang].map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </Section>

      <Section title={t(p.s4title)}>
        <ul className="list-disc pl-5 space-y-1">
          {p.s4items[lang].map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <p>{t(p.s4note)}</p>
      </Section>

      <Section title={t(p.s5title)}>
        <p>{t(p.s5p1)}</p>
        <p>{t(p.s5p2)}</p>
      </Section>

      <Section title={t(p.s6title)}>
        <p>{t(p.s6p1)}</p>
        <p>
          {t(p.s6p2)}{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>{" "}
          {t(p.s6p2b)}
        </p>
      </Section>

      <Section title={t(p.s7title)}>
        <p>{t(p.s7p)}</p>
      </Section>

      <Section title={t(p.s8title)}>
        <p>{t(p.s8p)}</p>
      </Section>

      <Section title={t(p.s9title)}>
        <p>
          {t(p.s9p)}{" "}
          <a href="https://ec.europa.eu/consumers/odr" className="underline" target="_blank" rel="noreferrer">
            ec.europa.eu/consumers/odr
          </a>
        </p>
      </Section>
    </LegalLayout>
  );
}

// ── Returns Policy ─────────────────────────────────────────────────────────
export function ReturnsPolicy() {
  const { t, lang } = useLang();
  const p = tr.returns;

  return (
    <LegalLayout title={t(p.title)}>
      <SEO title={t(p.title)} url="/returns" noIndex={true} />
      <p className="text-muted leading-7">{t(p.intro)}</p>

      <Section title={t(p.s1title)}>
        <p>{t(p.s1p1)}</p>
        <p>
          {t(p.s1p2)}{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>{" "}
          {t(p.s1p2b)}
        </p>
        <p>{t(p.s1p3)}</p>
        <p>{t(p.s1p4)}</p>
      </Section>

      <Section title={t(p.s2title)}>
        <p>{t(p.s2p1)}</p>
        <p>{t(p.s2p2)}</p>
      </Section>

      <Section title={t(p.s3title)}>
        <p>{t(p.s3intro)}</p>
        <ul className="list-disc pl-5 space-y-1">
          {p.s3items[lang].map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <p>{tr.privacy.s1contact[lang]}: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a></p>
      </Section>

      <Section title={t(p.s4title)}>
        <p>{t(p.s4p)}</p>
      </Section>
    </LegalLayout>
  );
}

// ── Shipping Policy ────────────────────────────────────────────────────────
export function ShippingPolicy() {
  const { t } = useLang();
  const p = tr.shipping;

  return (
    <LegalLayout title={t(p.title)}>
      <SEO title={t(p.title)} url="/shipping" noIndex={true} />

      <Section title={t(p.s1title)}>
        <p>{t(p.s1p)}</p>
      </Section>

      <Section title={t(p.s2title)}>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>{t(p.s2poland)}</strong> {t(p.s2polandVal)}</li>
          <li><strong>{t(p.s2eu)}</strong> {t(p.s2euVal)}</li>
        </ul>
        <p>{t(p.s2note)}</p>
      </Section>

      <Section title={t(p.s3title)}>
        <ul className="list-disc pl-5 space-y-1">
          <li>{t(p.s3item1)}</li>
          <li>{t(p.s3item2)}</li>
        </ul>
      </Section>

      <Section title={t(p.s4title)}>
        <p>{t(p.s4p)}</p>
      </Section>

      <Section title={t(p.s5title)}>
        <p>
          {t(p.s5p)}{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>{" "}
          {t(p.s5p2)}
        </p>
      </Section>
    </LegalLayout>
  );
}

// ── About ──────────────────────────────────────────────────────────────────
export function About() {
  const { t } = useLang();
  const p = tr.about;

  return (
    <div className="container py-16 max-w-3xl">
      <SEO title={t(p.seoTitle)} description={t(p.seoDesc)} url="/about" />
      <h1 className="serif text-5xl">{t(p.heading)}</h1>
      <p className="text-muted leading-8 mt-6">{t(p.p1)}</p>
      <p className="text-muted leading-8 mt-4">{t(p.p2)}</p>
    </div>
  );
}

// ── Contact ────────────────────────────────────────────────────────────────
export function Contact() {
  const { t } = useLang();
  const p = tr.contact;
  const { isSignedIn, isLoaded } = useUser();
  const authApi = useApi();
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("general");
  const [orderId, setOrderId] = useState("");
  const ordersQuery = useQuery<{ orders: { _id: string; orderNumber: string }[] }>({ queryKey: ["contact-orders"], queryFn: () => authApi("/contact/orders"), enabled: isLoaded && !!isSignedIn, retry: 1 });
  const sendMessage = useMutation({
    mutationFn: () => authApi("/contact", { method: "POST", body: JSON.stringify({ body: message, category, orderId: orderId || undefined }) }),
    onSuccess: () => { setMessage(""); setCategory("general"); setOrderId(""); },
  });

  return (
    <div className="container py-16 max-w-3xl">
      <SEO title={t(p.seoTitle)} description={t(p.seoDesc)} url="/contact" />
      <h1 className="serif text-5xl">{t(p.heading)}</h1>
      <p className="text-muted mt-6 leading-7">{t(p.sub)}</p>
      <div className="mt-8 space-y-3 text-sm">
        <p><strong>{t(p.operatorTitle)}:</strong> {t(p.operatorDetails)}</p>
        <p>
          <strong>{t(p.emailLabel)}:</strong>{" "}
          <span className="break-all">hello@mimiprintstudio.pl</span>{" "}
          <span className="text-muted">({t(p.comingSoon)})</span>
        </p>
        <p>
          <strong>{t(p.websiteLabel)}:</strong>{" "}
          <span className="break-all">mimiprintstudio.pl</span>{" "}
          <span className="text-muted">({t(p.comingSoon)})</span>
        </p>
        <p><strong>{t(p.responseLabel)}:</strong> {t(p.responseValue)}</p>
        <p><strong>{t(p.basedIn)}:</strong> {t(p.basedInValue)}</p>
      </div>
      <section className="mt-8" aria-labelledby="contact-socials">
        <h2 id="contact-socials" className="text-xl font-semibold">{t(p.socialTitle)}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {["Facebook", "Instagram", "TikTok"].map((platform) => (
            <div key={platform} className="border border-stone-200 bg-white p-4">
              <h3 className="text-sm font-semibold">{platform}</h3>
              <p className="mt-2 text-sm break-all">@mimiprintstudio</p>
              <p className="mt-1 text-xs text-muted">{t(p.comingSoon)}</p>
            </div>
          ))}
        </div>
      </section>
      <p className="text-muted mt-8 text-sm">
        {t(p.bulkNote)}{" "}
        <a href="/business" className="underline">{t(p.bulkLink)}</a>.
      </p>
      <section className="mt-12 border-t border-stone-200 pt-8">
        <h2 className="text-xl font-semibold">{t(p.messageTitle)}</h2>
        {isSignedIn ? (
          <>
            <form className="mt-4 flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (message.trim()) sendMessage.mutate(); }}>
              <label className="text-sm">{t(p.topicLabel)}<select className="mt-1 w-full border p-3 bg-white" value={category} onChange={(e) => setCategory(e.target.value)}><option value="general">{t(p.generalTopic)}</option><option value="pre-sale">{t(p.preSale)}</option><option value="shipping">{t(p.shipping)}</option><option value="delivery">{t(p.delivery)}</option><option value="payment">{t(p.payment)}</option><option value="return">{t(p.returnTopic)}</option><option value="refund">{t(p.refund)}</option></select></label>
              <label className="text-sm">{t(p.orderLabel)}<select className="mt-1 w-full border p-3 bg-white" value={orderId} onChange={(e) => setOrderId(e.target.value)}><option value="">{t(p.noOrder)}</option>{ordersQuery.data?.orders.map((order) => <option key={order._id} value={order._id}>{order.orderNumber}</option>)}</select></label>
              <textarea className="border p-3 bg-white min-h-28" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t(p.messagePlaceholder)} required />
              <button className="btn btn-primary self-start" disabled={sendMessage.isPending}>{sendMessage.isPending ? "…" : t(p.sendMessage)}</button>
              {sendMessage.isSuccess && <p className="text-sm text-green-700">{t(p.messageSent)} <a href="/messages" className="underline">{t(p.viewMessages)}</a></p>}
            </form>
          </>
        ) : <p className="text-sm text-muted mt-3"><a href="/account" className="underline">{t(tr.checkout.signIn)}</a>{" "}{t(p.signInToMessage)}</p>}
      </section>
    </div>
  );
}
