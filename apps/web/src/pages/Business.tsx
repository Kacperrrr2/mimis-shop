import { FormEvent, useState } from "react";
import { api } from "../lib/api";
import { submitQuote } from "../lib/mockApi";
import SEO from "../components/SEO";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export default function Business() {
  const [sent, setSent] = useState(false);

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
        title="Bulk & Business Orders"
        description="Custom branded magnets, tote bags and creative kits for businesses, events and schools. Request a tailored bulk quote."
        url="/business"
      />
      <div className="text-xs uppercase tracking-[.2em] text-muted">
        B2B & BULK
      </div>
      <h1 className="serif text-5xl mt-2">Custom orders for businesses</h1>
      <p className="text-muted mt-4 max-w-2xl">
        Magnets for clinics, agencies, restaurants and events; branded tote
        bags; creative kits for schools and parties. Tell us the quantity and we
        will prepare a tailored quote.
      </p>

      {sent && (
        <div className="bg-[#edf3ec] p-4 mt-8">
          Thank you — your quote request was saved.
        </div>
      )}

      <form onSubmit={submit} className="grid md:grid-cols-2 gap-4 mt-8">
        <input
          name="companyName"
          className="border p-3 bg-white"
          placeholder="Company name"
        />
        <input
          name="nip"
          className="border p-3 bg-white"
          placeholder="NIP"
        />
        <input
          required
          name="contactPerson"
          className="border p-3 bg-white"
          placeholder="Contact person"
        />
        <input
          required
          type="email"
          name="email"
          className="border p-3 bg-white"
          placeholder="Email"
        />
        <input
          name="phone"
          className="border p-3 bg-white"
          placeholder="Phone"
        />
        <select
          required
          name="product"
          className="border p-3 bg-white"
        >
          <option value="">Select product</option>
          <option>Business magnets</option>
          <option>Photo magnets</option>
          <option>Tote bags</option>
          <option>Creative kits</option>
        </select>
        <input
          required
          min="10"
          type="number"
          name="quantity"
          className="border p-3 bg-white"
          placeholder="Quantity"
        />
        <input
          name="deadline"
          className="border p-3 bg-white"
          placeholder="Deadline / event date"
        />
        <textarea
          name="message"
          className="border p-3 bg-white md:col-span-2 min-h-32"
          placeholder="Tell us what you need"
        />
        <button className="btn btn-primary md:col-span-2">
          REQUEST A QUOTE
        </button>
      </form>
    </div>
  );
}
