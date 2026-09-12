import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

export default function Header() {
  const { count } = useCart();
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  const handleNav = () => setOpen(false);

  const navLinks = [
    { label: t(tr.header.nav.products), to: "/shop" },
    { label: t(tr.header.nav.forBusiness), to: "/business" },
    { label: t(tr.header.nav.howItWorks), to: "/#how" },
    { label: t(tr.header.nav.aboutUs), to: "/about" },
    { label: t(tr.header.nav.contact), to: "/contact" },
  ];

  return (
    <>
      <div className="border-b border-stone-200 bg-[#f7f2ed] text-xs">
        <div className="container flex justify-around py-2">
          <span>{t(tr.header.topBanner)}</span>
        </div>
      </div>

      <header className="bg-white/90 backdrop-blur sticky top-0 z-30 border-b border-stone-100">
        <div className="container h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-center" onClick={handleNav}>
            <div className="serif tracking-[.25em] text-2xl">MIMI</div>
            <div className="text-[9px] tracking-[.32em] text-muted">
              Print Studio
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 text-sm">
            {navLinks.map(({ label, to }) => (
              <Link key={label} to={to}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Right icons + language switcher */}
          <div className="flex gap-4 items-center">
            <Search size={20} className="hidden md:block" />
            <Heart size={20} className="hidden md:block" />

            {/* Language toggle */}
            <button
              className="hidden md:flex items-center gap-1 text-xs font-medium border border-stone-300 rounded px-2 py-1 hover:border-stone-500 transition-colors"
              onClick={() => setLang(lang === "en" ? "pl" : "en")}
              aria-label="Switch language"
            >
              {lang === "en" ? "PL" : "EN"}
            </button>

            <Link to="/account">
              <UserRound size={20} />
            </Link>
            <Link to="/cart" className="relative">
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 bg-taupe text-white rounded-full w-5 h-5 text-[10px] grid place-items-center">
                  {count}
                </span>
              )}
            </Link>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden p-1 -mr-1"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t(tr.header.closeMenu) : t(tr.header.openMenu)}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <nav className="md:hidden bg-white border-t border-stone-100 px-6 py-5 flex flex-col gap-5 text-sm">
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="text-stone-700 tracking-wide"
                onClick={handleNav}
              >
                {label}
              </Link>
            ))}
            <div className="pt-2 border-t border-stone-100 flex gap-5 items-center">
              <Search size={19} />
              <Heart size={19} />
              {/* Language toggle — mobile */}
              <button
                className="text-xs font-medium border border-stone-300 rounded px-2 py-1 hover:border-stone-500 transition-colors"
                onClick={() => { setLang(lang === "en" ? "pl" : "en"); handleNav(); }}
              >
                {lang === "en" ? "PL" : "EN"}
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
