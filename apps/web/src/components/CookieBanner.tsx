import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

const CONSENT_KEY = "mimi-cookie-notice-seen";

export default function CookieBanner() {
  const { t } = useLang();
  const [visible, setVisible] = useState(() => localStorage.getItem(CONSENT_KEY) !== "yes");

  if (!visible) return null;

  function dismiss() {
    localStorage.setItem(CONSENT_KEY, "yes");
    setVisible(false);
  }

  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-300 bg-white/95 backdrop-blur shadow-[0_-8px_30px_rgba(77,61,54,.12)]">
      <div className="container flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 text-sm">
        <p className="text-muted leading-6">
          {t(tr.cookies.banner)}{" "}
          <Link to="/cookies" className="underline whitespace-nowrap">{t(tr.cookies.learnMore)}</Link>
        </p>
        <button type="button" className="btn btn-primary shrink-0" onClick={dismiss}>
          {t(tr.cookies.accept)}
        </button>
      </div>
    </aside>
  );
}
