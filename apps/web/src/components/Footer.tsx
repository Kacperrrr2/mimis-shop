import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f8f4f1] mt-20">
      <div className="container grid md:grid-cols-4 gap-10 py-12 text-sm">
        <div>
          <div className="serif text-2xl tracking-[.2em]">MIMI</div>
          <p className="text-muted mt-3">
            Personalized products for meaningful moments and memorable brands.
          </p>
        </div>

        <div>
          <b>Shop</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/shop" className="hover:text-stone-700">Magnets</Link>
            <Link to="/shop?category=tote-bags" className="hover:text-stone-700">Tote Bags</Link>
            <Link to="/shop?category=creative-kits" className="hover:text-stone-700">Creative Kits</Link>
            <Link to="/business" className="hover:text-stone-700">For Businesses</Link>
          </div>
        </div>

        <div>
          <b>Information</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/about" className="hover:text-stone-700">About Us</Link>
            <Link to="/shipping" className="hover:text-stone-700">Shipping & Delivery</Link>
            <Link to="/returns" className="hover:text-stone-700">Returns & Refunds</Link>
            <Link to="/contact" className="hover:text-stone-700">Contact</Link>
          </div>
        </div>

        <div>
          <b>Legal</b>
          <div className="text-muted leading-8 mt-2 flex flex-col">
            <Link to="/privacy" className="hover:text-stone-700">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-stone-700">Terms & Conditions</Link>
            <Link to="/returns" className="hover:text-stone-700">Returns Policy</Link>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-muted pb-8">
        © {new Date().getFullYear()} MIMI Made for You. All rights reserved.
        {" · "}
        <Link to="/privacy" className="underline">Privacy</Link>
        {" · "}
        <Link to="/terms" className="underline">Terms</Link>
      </div>
    </footer>
  );
}
