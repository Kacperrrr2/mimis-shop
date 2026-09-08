import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { fetchProducts } from "../lib/mockApi";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

type Product = {
  _id: string;
  name: string;
  slug: string;
  basePrice: number;
  images?: string[];
  category: string;
};

export default function Shop() {
  const q = useQuery<{ items: Product[] }>({
    queryKey: ["products"],
    queryFn: USE_MOCK
      ? () => fetchProducts()
      : () => api<{ items: Product[] }>("/products"),
  });

  return (
    <div className="container py-12">
      <SEO
        title="Shop — Personalized Products"
        description="Browse our full range of personalized magnets, tote bags and creative kits. Custom printing for every occasion."
        url="/shop"
      />
      <div className="flex justify-between items-end">
        <div>
          <div className="text-xs uppercase tracking-[.2em] text-muted">
            MIMI SHOP
          </div>
          <h1 className="serif text-5xl mt-2">Personalized products</h1>
        </div>
        <span className="text-sm text-muted">Lightweight catalogue · bulk-ready</span>
      </div>

      {q.isLoading && <p className="mt-10">Loading products…</p>}
      {q.error && (
        <p className="mt-10">
          Could not load products. Start the API and seed MongoDB.
        </p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        {q.data?.items.map((p) => (
          <ProductCard key={p._id} p={p} />
        ))}
      </div>
    </div>
  );
}
