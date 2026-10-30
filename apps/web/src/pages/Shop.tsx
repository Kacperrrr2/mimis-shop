import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { api } from "../lib/api";
import { fetchProducts } from "../lib/mockApi";
import ProductCard from "../components/ProductCard";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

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
  const { t } = useLang();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? undefined;

  const q = useQuery<{ items: Product[] }>({
    queryKey: ["products", category],
    queryFn: USE_MOCK
      ? () => fetchProducts()
      : () => {
          const url = category ? `/products?category=${encodeURIComponent(category)}` : "/products";
          return api<{ items: Product[] }>(url);
        },
  });

  return (
    <div className="container py-12">
      <SEO
        title={t(tr.shop.seoTitle)}
        description={t(tr.shop.seoDesc)}
        url="/shop"
      />
      <div className="flex justify-between items-end">
        <div>
          <div className="text-xs uppercase tracking-[.2em] text-muted">
            {t(tr.shop.label)}
          </div>
          <h1 className="serif text-5xl mt-2">{t(tr.shop.heading)}</h1>
        </div>
        <span className="text-sm text-muted">{t(tr.shop.subheading)}</span>
      </div>

      {q.isLoading && <p className="mt-10">{t(tr.shop.loading)}</p>}
      {q.error && <p className="mt-10">{t(tr.shop.error)}</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
        {q.data?.items.map((p) => (
          <ProductCard key={p._id} p={p} />
        ))}
      </div>
    </div>
  );
}
