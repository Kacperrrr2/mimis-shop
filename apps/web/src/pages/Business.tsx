import { FormEvent, useState } from "react";
import { api } from "../lib/api";
import { submitQuote } from "../lib/mockApi";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export default function Business() {
  const [sent, setSent] = useState(false);
  const { t } = useLang();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries()) as Record<string, string>;

    if (USE_MOCK) {
      await submitQuote(body);
    } else {
      await api("/bulk-quotes", { method: "POST", body: JSON.stringify(body) });
    }

    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <div className="container py-12 max-w-4xl">
      <SEO
        title={t(tr.business.seoTitle)}
        description={t(tr.business.seoDesc)}
        url="/business"
      />
      <div className="text-xs uppercase tracking-[.2em] text-muted">
        {t(tr.business.label)}
      </div>
      <h1 className="serif text-5xl mt-2">{t(tr.business.heading)}</h1>
      <p className="text-muted mt-4 max-w-2xl">{t(tr.business.sub)}</p>

      {sent && (
        <div className="bg-[#edf3ec] p-4 mt-8">
          {t(tr.business.successMsg)}
        </div>
      )}

      <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-8">
        <input
          name="companyName"
          className="border p-3 bg-white"
          placeholder={t(tr.business.companyName)}
        />
        <input
          name="nip"
          className="border p-3 bg-white"
          placeholder={t(tr.business.nip)}
        />
        <input
          required
          name="contactPerson"
          className="border p-3 bg-white"
          placeholder={t(tr.business.contactPerson)}
        />
        <input
          required
          type="email"
          name="email"
          className="border p-3 bg-white"
          placeholder={t(tr.business.emailPlaceholder)}
        />
        <input
          name="phone"
          className="border p-3 bg-white"
          placeholder={t(tr.business.phone)}
        />
        <select required name="product" className="border p-3 bg-white">
          <option value="">{t(tr.business.selectProduct)}</option>
          <option value="Business magnets">{t(tr.business.products.businessMagnets)}</option>
          <option value="Photo magnets">{t(tr.business.products.photoMagnets)}</option>
          <option value="Tote bags">{t(tr.business.products.toteBags)}</option>
          <option value="Creative kits">{t(tr.business.products.creativeKits)}</option>
        </select>
        <input
          required
          min="10"
          type="number"
          name="quantity"
          className="border p-3 bg-white"
          placeholder={t(tr.business.quantity)}
        />
        <input
          name="deadline"
          className="border p-3 bg-white"
          placeholder={t(tr.business.deadline)}
        />
        <textarea
          name="message"
          className="border p-3 bg-white md:col-span-2 min-h-32"
          placeholder={t(tr.business.message)}
        />
        <button className="btn btn-primary md:col-span-2">
          {t(tr.business.submit)}
        </button>
      </form>
    </div>
  );
}
