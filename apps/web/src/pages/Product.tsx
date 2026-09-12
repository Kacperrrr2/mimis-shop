import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import { useAuth } from "@clerk/react";
import { api } from "../lib/api";
import { fetchProduct } from "../lib/mockApi";
import { useCart } from "../context/CartContext";
import SEO from "../components/SEO";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1";

export default function Product() {
  const { slug } = useParams();
  const { add } = useCart();
  const { getToken } = useAuth();
  const { t } = useLang();
  const [qty, setQty] = useState(1);
  const [designUrl, setDesignUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const q = useQuery({
    queryKey: ["product", slug],
    queryFn: USE_MOCK
      ? () => fetchProduct(slug!)
      : () => api<any>(`/products/${slug}`),
    enabled: !!slug,
  });

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setUploading(true);

    try {
      const token = await getToken();
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API}/uploads/design`, {
        method: "POST",
        body: formData,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ message: t(tr.product.uploadError) }));
        throw new Error(data.message);
      }

      const data = await res.json();
      setDesignUrl(data.url);
    } catch (err: any) {
      setUploadError(err.message || t(tr.product.uploadError));
    } finally {
      setUploading(false);
    }
  }

  if (q.isLoading) return <div className="container py-16">{t(tr.product.loading)}</div>;
  if (!q.data) return <div className="container py-16">{t(tr.product.notFound)}</div>;

  const p = q.data.product;

  return (
    <div className="container grid md:grid-cols-2 gap-12 py-14">
      <SEO
        title={p.name}
        description={p.description ?? `${p.name} — ${t(tr.product.seoPriceSuffix)} ${p.basePrice.toFixed(2)} PLN.`}
        image={p.images?.[p.images.length - 1]}
        url={`/product/${p.slug}`}
        type="product"
      />
      <div className="bg-sand aspect-square overflow-hidden">
        <img src={p.images?.[p.images.length - 1]} className="w-full h-full object-cover" alt={p.name} />
      </div>

      <div>
        <div className="text-xs uppercase tracking-[.2em] text-muted">{p.category}</div>
        <h1 className="serif text-5xl mt-3">{p.name}</h1>
        <p className="text-2xl mt-5">{p.basePrice.toFixed(2)} PLN</p>
        <p className="text-muted mt-6 leading-7">{p.description}</p>

        <div className="mt-8">
          <label className="text-sm">{t(tr.product.quantity)}</label>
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
          <div className="mt-6">
            <label className="text-sm font-medium">{t(tr.product.uploadLabel)}</label>
            <div
              className="mt-2 p-6 border-2 border-dashed border-stone-300 bg-white text-center cursor-pointer hover:border-stone-400 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              {designUrl ? (
                <div>
                  <p className="text-sm text-green-700 font-medium">{t(tr.product.uploadDone)}</p>
                  <img
                    src={designUrl}
                    alt="Your design"
                    className="mt-3 max-h-32 mx-auto object-contain"
                  />
                  <button
                    className="text-xs text-muted underline mt-2"
                    onClick={(e) => { e.stopPropagation(); setDesignUrl(null); }}
                  >
                    {t(tr.product.uploadRemove)}
                  </button>
                </div>
              ) : uploading ? (
                <p className="text-sm text-muted">{t(tr.product.uploading)}</p>
              ) : (
                <div>
                  <p className="text-sm text-muted">{t(tr.product.uploadPrompt)}</p>
                  <p className="text-xs text-muted mt-1">{t(tr.product.uploadHint)}</p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />
            {uploadError && (
              <p className="text-sm text-red-600 mt-2">{uploadError}</p>
            )}
          </div>
        )}

        <button
          className="btn btn-primary mt-8 w-full"
          onClick={() =>
            add({ id: p._id, slug: p.slug, name: p.name, price: p.basePrice, image: p.images?.[p.images.length - 1] }, qty)
          }
        >
          {t(tr.product.addToCart)}
        </button>
      </div>
    </div>
  );
}
