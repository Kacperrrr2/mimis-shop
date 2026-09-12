import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useUser, useClerk } from "@clerk/react";
import { ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

export default function Header() {
  const { count } = useCart();
  const { lang, setLang, t } = useLang();
  const { isSignedIn } = useUser();
  const { signOut } = useClerk();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  const handleNav = () => setOpen(false);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!accountRef.current?.contains(event.target as Node)) setAccountOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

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

            {/* Language toggle */}
            <button
              className="hidden md:flex items-center gap-1 text-xs font-medium border border-stone-300 rounded px-2 py-1 hover:border-stone-500 transition-colors"
              onClick={() => setLang(lang === "en" ? "pl" : "en")}
              aria-label="Switch language"
            >
              {lang === "en" ? "PL" : "EN"}
            </button>

            {isSignedIn ? (
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  aria-label={t(tr.header.accountMenu)}
                  aria-expanded={accountOpen}
                  onClick={() => setAccountOpen((value) => !value)}
                >
                  <UserRound size={20} />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-8 z-40 w-48 border border-stone-200 bg-white py-2 shadow-lg text-sm">
                    <Link className="block px-4 py-2 hover:bg-stone-50" to="/orders" onClick={() => setAccountOpen(false)}>{t(tr.header.myOrders)}</Link>
                    <Link className="block px-4 py-2 hover:bg-stone-50" to="/messages" onClick={() => setAccountOpen(false)}>Messages</Link>
                    <Link className="block px-4 py-2 hover:bg-stone-50" to="/account" onClick={() => setAccountOpen(false)}>{t(tr.header.myAccount)}</Link>
                    <button className="block w-full text-left px-4 py-2 hover:bg-stone-50" onClick={() => signOut()}>{t(tr.header.logOut)}</button>
                  </div>
                )}
              </div>
            ) : <Link to="/account"><UserRound size={20} /></Link>}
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
              {/* Language toggle — mobile */}
              <button
                className="text-xs font-medium border border-stone-300 rounded px-2 py-1 hover:border-stone-500 transition-colors"
                onClick={() => { setLang(lang === "en" ? "pl" : "en"); handleNav(); }}
              >
                {lang === "en" ? "PL" : "EN"}
              </button>
            </div>
            {isSignedIn && (
              <div className="border-t border-stone-100 pt-3 flex flex-col gap-3">
                <Link to="/orders" onClick={handleNav}>{t(tr.header.myOrders)}</Link>
                <Link to="/messages" onClick={handleNav}>Messages</Link>
                <Link to="/account" onClick={handleNav}>{t(tr.header.myAccount)}</Link>
                <button className="text-left" onClick={() => { signOut(); handleNav(); }}>{t(tr.header.logOut)}</button>
              </div>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
