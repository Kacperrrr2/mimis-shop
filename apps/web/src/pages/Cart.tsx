import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SEO from "../components/SEO";

export default function Cart() {
  const { items, total, remove, setQty } = useCart();

  return (
    <div className="container py-12">
      <SEO title="Your Cart" url="/cart" noIndex={true} />
      <h1 className="serif text-5xl">Your cart</h1>

      {!items.length ? (
        <p className="mt-8">
          Your cart is empty.{" "}
          <Link className="underline" to="/shop">
            Browse products
          </Link>
          .
        </p>
      ) : (
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 mt-10">
          <div>
            {items.map((i) => (
              <div key={i.id} className="flex gap-5 border-b border-stone-200 py-5">
                <img src={i.image} className="w-24 h-24 object-cover bg-sand" alt={i.name} />
                <div className="flex-1">
                  <h3 className="serif text-xl">{i.name}</h3>
                  <p className="text-sm text-muted">{i.price.toFixed(2)} PLN each</p>
                  <input
                    className="mt-3 w-20 border p-2"
                    type="number"
                    min="1"
                    value={i.quantity}
                    onChange={(e) => setQty(i.id, Number(e.target.value))}
                  />
                </div>
                <button className="text-sm underline" onClick={() => remove(i.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <aside className="card p-6 h-fit">
            <h2 className="serif text-2xl">Summary</h2>
            <div className="flex justify-between mt-5">
              <span>Total</span>
              <b>{total.toFixed(2)} PLN</b>
            </div>
            <Link to="/checkout" className="btn btn-primary w-full mt-6">
              CHECKOUT
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
