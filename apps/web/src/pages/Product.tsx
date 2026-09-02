import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { api } from "../lib/api";
import { fetchProduct } from "../lib/mockApi";
import { useCart } from "../context/CartContext";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export default function Product() {
  const { slug } = useParams();
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  const q = useQuery({
    queryKey: ["product", slug],
    queryFn: USE_MOCK
      ? () => fetchProduct(slug!)
      : () => api<any>(`/products/${slug}`),
    enabled: !!slug,
  });

  if (q.isLoading) return <div className="container py-16">Loading…</div>;
  if (!q.data) return <div className="container py-16">Product not found.</div>;

  const p = q.data.product;

  return (
    <div className="container grid md:grid-cols-2 gap-12 py-14">
      <div className="bg-sand aspect-square overflow-hidden">
        <img
          src={p.images?.[0]}
          className="w-full h-full object-cover"
          alt={p.name}
        />
      </div>

      <div>
        <div className="text-xs uppercase tracking-[.2em] text-muted">
          {p.category}
        </div>
        <h1 className="serif text-5xl mt-3">{p.name}</h1>
        <p className="text-2xl mt-5">{p.basePrice.toFixed(2)} PLN</p>
        <p className="text-muted mt-6 leading-7">{p.description}</p>

        <div className="mt-8">
          <label className="text-sm">Quantity</label>
          <input
            className="block mt-2 w-24 border border-stone-300 p-3 bg-white"
            type="number"
            min={p.minimumOrderQuantity || 1}
            value={qty}
            onChange={(e) =>
              setQty(Math.max(p.minimumOrderQuantity || 1, Number(e.target.value)))
            }
          />
        </div>

        {p.customizationOptions?.upload && (
          <div className="mt-6 p-4 border border-dashed border-stone-300 bg-white">
            <b>Design upload</b>
            <p className="text-sm text-muted mt-1">
              File storage adapter is intentionally left provider-neutral in
              this starter. Connect S3/R2/Cloudinary before production.
            </p>
          </div>
        )}

        <button
          className="btn btn-primary mt-8 w-full"
          onClick={() =>
            add(
              {
                id: p._id,
                slug: p.slug,
                name: p.name,
                price: p.basePrice,
                image: p.images?.[0],
              },
              qty,
            )
          }
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
