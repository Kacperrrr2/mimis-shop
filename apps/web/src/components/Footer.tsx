import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-stone-200 bg-[#f8f4f1] mt-20">
      <div className="container grid md:grid-cols-4 gap-10 py-12 text-sm">
        <div>
          <div className="serif text-2xl tracking-[.2em]">MIMI Print Studio</div>
          <p className="text-muted mt-3">{t(tr.footer.tagline)}</p>
        </div>

        <div>
          <b>{t(tr.footer.shop)}</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/shop" className="hover:text-stone-700">{t(tr.footer.magnets)}</Link>
            <Link to="/shop?category=tote-bags" className="hover:text-stone-700">{t(tr.footer.toteBags)}</Link>
            <Link to="/shop?category=creative-kits" className="hover:text-stone-700">{t(tr.footer.creativeKits)}</Link>
            <Link to="/business" className="hover:text-stone-700">{t(tr.footer.forBusinesses)}</Link>
          </div>
        </div>

        <div>
          <b>{t(tr.footer.information)}</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/about" className="hover:text-stone-700">{t(tr.footer.aboutUs)}</Link>
            <Link to="/shipping" className="hover:text-stone-700">{t(tr.footer.shippingDelivery)}</Link>
            <Link to="/returns" className="hover:text-stone-700">{t(tr.footer.returnsRefunds)}</Link>
            <Link to="/contact" className="hover:text-stone-700">{t(tr.footer.contact)}</Link>
          </div>
        </div>

        <div>
          <b>{t(tr.footer.legal)}</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/privacy" className="hover:text-stone-700">{t(tr.footer.privacyPolicy)}</Link>
            <Link to="/cookies" className="hover:text-stone-700">{t(tr.footer.cookies)}</Link>
            <Link to="/terms" className="hover:text-stone-700">{t(tr.footer.termsConditions)}</Link>
            <Link to="/returns" className="hover:text-stone-700">{t(tr.footer.returnsPolicy)}</Link>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-muted pb-8">
        © {new Date().getFullYear()} MIMI Print Studio. {t(tr.footer.allRightsReserved)}
        {" · "}
        <Link to="/privacy" className="underline">{t(tr.footer.privacy)}</Link>
        {" · "}
        <Link to="/terms" className="underline">{t(tr.footer.terms)}</Link>
      </div>
    </footer>
  );
}
