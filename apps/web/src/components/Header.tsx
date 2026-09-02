import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, Search, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "Products", to: "/shop" },
  { label: "For Business", to: "/business" },
  { label: "How It Works", to: "/#how" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // close drawer on navigation
  const handleNav = () => setOpen(false);

  return (
    <>
      <div className="border-b border-stone-200 bg-[#f7f2ed] text-xs">
        <div className="container flex justify-around py-2">
          <span>Free shipping for orders over 300 PLN</span>
        </div>
      </div>

      <header className="bg-white/90 backdrop-blur sticky top-0 z-30 border-b border-stone-100">
        <div className="container h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-center" onClick={handleNav}>
            <div className="serif tracking-[.25em] text-2xl">MIMI's</div>
            <div className="text-[9px] tracking-[.32em] text-muted">
              Made for You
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

          {/* Right icons */}
          <div className="flex gap-4 items-center">
            <Search size={20} className="hidden md:block" />
            <Heart size={20} className="hidden md:block" />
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
              aria-label={open ? "Close menu" : "Open menu"}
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
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
