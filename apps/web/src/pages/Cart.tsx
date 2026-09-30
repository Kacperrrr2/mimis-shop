import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

export default function Cart() {
  const { items, total, remove, setQty } = useCart();
  const { t } = useLang();

  return (
    <div className="container py-12">
      <SEO title={t(tr.cart.seoTitle)} url="/cart" noIndex={true} />
      <h1 className="serif text-5xl">{t(tr.cart.heading)}</h1>

      {!items.length ? (
        <p className="mt-8">
          {t(tr.cart.empty)}{" "}
          <Link className="underline" to="/shop">
            {t(tr.cart.browseProducts)}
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
                  <p className="text-sm text-muted">{i.price.toFixed(2)} {t(tr.cart.each)}</p>
                  {i.customization?.designChoice && <p className="text-sm text-muted">{i.customization.designChoice}</p>}
                  {i.customization?.magnetType && <p className="text-sm text-muted">{i.customization.magnetType === "business" ? t(tr.product.businessMagnet) : t(tr.product.memoryMagnet)} · {i.customization.size}</p>}
                  {i.customization?.text && <p className="text-sm text-muted">“{i.customization.text}”</p>}
                  <input
                    className="mt-3 w-20 border p-2"
                    type="number"
                    min="1"
                    value={i.quantity}
                    onChange={(e) => setQty(i.id, Number(e.target.value))}
                  />
                </div>
                <button className="text-sm underline" onClick={() => remove(i.id)}>
                  {t(tr.cart.remove)}
                </button>
              </div>
            ))}
          </div>

          <aside className="card p-6 h-fit">
            <h2 className="serif text-2xl">{t(tr.cart.summary)}</h2>
            <div className="flex justify-between mt-5">
              <span>{t(tr.cart.total)}</span>
              <b>{total.toFixed(2)} PLN</b>
            </div>
            <Link to="/checkout" className="btn btn-primary w-full mt-6">
              {t(tr.cart.checkout)}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
