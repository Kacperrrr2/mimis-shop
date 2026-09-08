import SEO from "../components/SEO";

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
  return (
    <LegalLayout title="Privacy Policy">
      <SEO title="Privacy Policy" url="/privacy" noIndex={true} />
      <p className="text-muted leading-7">
        Last updated: September 2026. This policy explains what personal data MIMI Made for You
        ("we", "us") collects, why we collect it, and your rights under the GDPR.
      </p>

      <Section title="1. Who we are">
        <p>
          MIMI Made for You is a personalized printing business operating in Poland.
          We are the data controller for personal data collected through this website.
        </p>
        <p>Contact: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a></p>
      </Section>

      <Section title="2. What data we collect">
        <p>We collect the following personal data:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Name and email address (when you register or place an order)</li>
          <li>Shipping address (when you place an order)</li>
          <li>Order history and payment status</li>
          <li>Design files you upload for custom orders</li>
          <li>IP address and browser information (collected automatically)</li>
        </ul>
        <p>
          We do <strong>not</strong> store payment card numbers or CVV codes.
          All payment processing is handled by Stripe, who are an independent data controller.
        </p>
      </Section>

      <Section title="3. Why we collect it (legal basis)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Contract performance</strong> — to process and deliver your order</li>
          <li><strong>Legal obligation</strong> — to comply with tax and accounting laws</li>
          <li><strong>Legitimate interest</strong> — to improve our service and prevent fraud</li>
        </ul>
      </Section>

      <Section title="4. How long we keep it">
        <ul className="list-disc pl-5 space-y-1">
          <li>Order data: 5 years (required by Polish tax law)</li>
          <li>Account data: until you delete your account</li>
          <li>Design uploads: 90 days after order completion</li>
        </ul>
      </Section>

      <Section title="5. Who we share it with">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Stripe</strong> — payment processing</li>
          <li><strong>Clerk</strong> — authentication and account management</li>
          <li><strong>MongoDB Atlas</strong> — database hosting (EU region)</li>
          <li><strong>Cloudinary</strong> — image storage</li>
          <li>Shipping carriers — to deliver your order</li>
        </ul>
        <p>We do not sell your personal data to third parties.</p>
      </Section>

      <Section title="6. Your rights (GDPR)">
        <p>Under the GDPR you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access the personal data we hold about you</li>
          <li>Correct inaccurate data</li>
          <li>Request deletion of your data ("right to be forgotten")</li>
          <li>Object to or restrict processing</li>
          <li>Data portability</li>
          <li>Lodge a complaint with the Polish DPA (UODO): <a href="https://uodo.gov.pl" className="underline" target="_blank" rel="noreferrer">uodo.gov.pl</a></li>
        </ul>
        <p>To exercise your rights, contact us at <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>.</p>
      </Section>
    </LegalLayout>
  );
}

// ── Terms & Conditions ─────────────────────────────────────────────────────
export function TermsAndConditions() {
  return (
    <LegalLayout title="Terms & Conditions">
      <SEO title="Terms & Conditions" url="/terms" noIndex={true} />
      <p className="text-muted leading-7">
        Last updated: September 2026. These terms govern purchases made through mimishop.pl
        ("the website") operated by MIMI Made for You.
      </p>

      <Section title="1. About us">
        <p>
          MIMI Made for You is a personalized printing business based in Poland.
          Contact: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>
        </p>
      </Section>

      <Section title="2. Orders and contract">
        <p>
          By placing an order you make an offer to purchase. The contract is formed when
          we send you an order confirmation email. We reserve the right to refuse or cancel
          orders at our discretion (e.g. if a product is unavailable or a pricing error occurred).
        </p>
      </Section>

      <Section title="3. Prices and payment">
        <ul className="list-disc pl-5 space-y-1">
          <li>All prices are in Polish Złoty (PLN) and include VAT where applicable</li>
          <li>Payment is processed securely by Stripe</li>
          <li>We accept Visa, Mastercard, BLIK and other methods shown at checkout</li>
          <li>Your card is charged at the time of ordering</li>
        </ul>
      </Section>

      <Section title="4. Shipping and delivery">
        <ul className="list-disc pl-5 space-y-1">
          <li>We ship within Poland and selected EU countries</li>
          <li>Estimated delivery time: 3–7 business days after production</li>
          <li>Production time for custom orders: 1–3 business days</li>
          <li>Free shipping on orders over 150 PLN</li>
        </ul>
        <p>
          Delivery times are estimates and may vary. We are not responsible for delays
          caused by the courier or customs.
        </p>
      </Section>

      <Section title="5. Custom and personalized products">
        <p>
          Products made to your personal specification (with your uploaded design or custom text)
          are exempt from the standard 14-day return right under Polish consumer law
          (Art. 38(3) of the Consumer Rights Act), unless the product is defective.
        </p>
        <p>
          Please review your design carefully before ordering. We are not responsible for
          errors in designs you submit.
        </p>
      </Section>

      <Section title="6. Returns and cancellations">
        <p>
          For non-personalized products, you have the right to withdraw from the contract
          within 14 days of receiving the goods, without giving any reason (EU Consumer Rights Directive).
        </p>
        <p>
          To exercise this right, contact us at <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a> within 14 days of delivery.
          Return shipping costs are borne by the customer unless the product is defective.
        </p>
      </Section>

      <Section title="7. Defective products">
        <p>
          If you receive a defective or incorrect product, contact us within 14 days with
          a photo of the issue. We will replace the product or issue a full refund at no cost to you.
        </p>
      </Section>

      <Section title="8. Intellectual property">
        <p>
          By uploading a design you confirm you own the rights to it or have permission to use it.
          You grant us a limited licence to reproduce it solely for fulfilling your order.
          We are not responsible for copyright infringement in designs you submit.
        </p>
      </Section>

      <Section title="9. Governing law">
        <p>
          These terms are governed by Polish law. Any disputes will be subject to
          the jurisdiction of Polish courts. EU consumers may also use the Online Dispute
          Resolution platform: <a href="https://ec.europa.eu/consumers/odr" className="underline" target="_blank" rel="noreferrer">ec.europa.eu/consumers/odr</a>
        </p>
      </Section>
    </LegalLayout>
  );
}

// ── Returns Policy ─────────────────────────────────────────────────────────
export function ReturnsPolicy() {
  return (
    <LegalLayout title="Returns & Refunds">
      <SEO title="Returns & Refunds" url="/returns" noIndex={true} />
      <p className="text-muted leading-7">
        We want you to be happy with your order. Here's everything you need to know
        about returns, refunds and complaints.
      </p>

      <Section title="Standard (non-personalized) products">
        <p>
          You have <strong>14 days</strong> from the date of delivery to return any non-personalized
          product for any reason. The product must be unused and in its original condition.
        </p>
        <p>
          To start a return, email us at <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a> with
          your order number. We will provide return instructions within 2 business days.
        </p>
        <p>Return shipping costs are the customer's responsibility unless the product is defective.</p>
        <p>Refunds are processed within 14 days of receiving the returned item.</p>
      </Section>

      <Section title="Personalized and custom products">
        <p>
          Products made to your personal specification (custom text, uploaded design) cannot be
          returned unless they are defective or incorrect, as permitted by Polish consumer law.
        </p>
        <p>
          Please double-check your design and details before placing your order.
        </p>
      </Section>

      <Section title="Defective or incorrect items">
        <p>
          If your order arrives damaged, defective, or different from what you ordered:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Contact us within <strong>14 days</strong> of receiving the order</li>
          <li>Include your order number and a clear photo of the issue</li>
          <li>We will send a replacement or issue a full refund — your choice</li>
          <li>You do not need to return the defective item</li>
        </ul>
        <p>Contact: <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a></p>
      </Section>

      <Section title="Refund processing">
        <p>
          Refunds are issued to the original payment method within 5–14 business days,
          depending on your bank or card provider.
        </p>
      </Section>
    </LegalLayout>
  );
}

// ── Shipping Policy ────────────────────────────────────────────────────────
export function ShippingPolicy() {
  return (
    <LegalLayout title="Shipping & Delivery">
      <SEO title="Shipping & Delivery" url="/shipping" noIndex={true} />
      <Section title="Processing time">
        <p>
          Custom orders are produced within <strong>1–3 business days</strong> after payment confirmation.
          Standard (non-personalized) items are dispatched within 1 business day.
        </p>
      </Section>

      <Section title="Delivery times (estimate)">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Poland:</strong> 2–4 business days</li>
          <li><strong>EU countries:</strong> 5–10 business days</li>
        </ul>
        <p>These are estimates. Actual delivery may vary due to courier delays or busy periods.</p>
      </Section>

      <Section title="Shipping costs">
        <ul className="list-disc pl-5 space-y-1">
          <li>Orders under 150 PLN: 12.99 PLN</li>
          <li>Orders 150 PLN and above: <strong>Free shipping</strong></li>
        </ul>
      </Section>

      <Section title="Tracking">
        <p>
          Once your order is shipped, you will receive a tracking number by email.
          You can use it to track your parcel on the courier's website.
        </p>
      </Section>

      <Section title="Issues with delivery">
        <p>
          If your parcel is lost or significantly delayed, contact us at{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a> and
          we will investigate with the courier.
        </p>
      </Section>
    </LegalLayout>
  );
}

// ── About & Contact ────────────────────────────────────────────────────────
export function About() {
  return (
    <div className="container py-16 max-w-3xl">
      <SEO title="About Us" description="MIMI Made for You — a small Polish personalized-gifts brand creating custom magnets, tote bags and creative kits for meaningful moments." url="/about" />
      <h1 className="serif text-5xl">About MIMI</h1>
      <p className="text-muted leading-8 mt-6">
        MIMI Made for You is a small Polish personalized-gifts brand built around thoughtful
        design and meaningful moments. We create custom magnets, tote bags and creative kits
        for individuals, families and businesses.
      </p>
      <p className="text-muted leading-8 mt-4">
        Every product is made with care. Whether it's a wedding favour, a memorial keepsake
        or a branded giveaway — we make it personal.
      </p>
    </div>
  );
}

export function Contact() {
  return (
    <div className="container py-16 max-w-3xl">
      <SEO title="Contact" description="Get in touch with MIMI Made for You. Questions about your order, bulk quotes or custom printing — we're here to help." url="/contact" />
      <h1 className="serif text-5xl">Contact</h1>
      <p className="text-muted mt-6 leading-7">
        Have a question about your order, need a custom quote, or just want to say hello?
        We'd love to hear from you.
      </p>
      <div className="mt-8 space-y-3 text-sm">
        <p><strong>Email:</strong>{" "}
          <a href="mailto:sb.mapilis@gmail.com" className="underline">sb.mapilis@gmail.com</a>
        </p>
        <p><strong>Response time:</strong> within 1 business day</p>
        <p><strong>Based in:</strong> Poland</p>
      </div>
      <p className="text-muted mt-8 text-sm">
        For bulk orders and business enquiries, use the{" "}
        <a href="/business" className="underline">bulk quote form</a>.
      </p>
    </div>
  );
}
