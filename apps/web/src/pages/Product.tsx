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
import tote1 from "../assets/tote1.png";
import tote2 from "../assets/tote2.png";
import tote3 from "../assets/tote3.png";
import tote4 from "../assets/tote4.png";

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
  const [selectedDesign, setSelectedDesign] = useState(0);
  const [customText, setCustomText] = useState("");
  const [magnetTypeChoice, setMagnetTypeChoice] = useState("");
  const [magnetSizeChoice, setMagnetSizeChoice] = useState("");
  const [optionChoices, setOptionChoices] = useState<Record<string, string>>({});
  const [styleChoice, setStyleChoice] = useState("");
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
      if (isTote) setSelectedDesign(4);
    } catch (err: any) {
      setUploadError(err.message || t(tr.product.uploadError));
    } finally {
      setUploading(false);
    }
  }

  if (q.isLoading) return <div className="container py-16">{t(tr.product.loading)}</div>;
  if (!q.data) return <div className="container py-16">{t(tr.product.notFound)}</div>;

  const p = q.data.product;
  const styles: { name: string; image: string }[] = p.styles ?? [];
  const selectedStyle = styles.find((style) => style.name === styleChoice) ?? styles[0];
  const isTote = p.slug === "cotton-tote-bag" || p.slug === "custom-tote-bag" || /tote/i.test(p.name);
  const isMagnet = /magnet/i.test(p.name) || /magnet/i.test(p.category);
  const defaultMagnetType = /business|menu|real estate|event promo/i.test(p.name) ? "business" : "memory";
  const magnetType = magnetTypeChoice || defaultMagnetType;
  const magnetSizes = magnetType === "business"
    ? (defaultMagnetType === "business" && p.customizationOptions?.sizes?.length ? p.customizationOptions.sizes : ["5×9 cm", "7×10 cm"])
    : (/round/i.test(p.name) ? ["Ø 5 cm", "Ø 7 cm"] : ["5×5 cm", "7×7 cm"]);
  const magnetSize = magnetSizes.includes(magnetSizeChoice) ? magnetSizeChoice : magnetSizes[0];
  const toteDesigns = [tote1, tote2, tote3, tote4];
  const displayImage = isTote ? (selectedDesign === 4 && designUrl ? designUrl : toteDesigns[selectedDesign] ?? toteDesigns[0]) : selectedStyle?.image ?? p.images?.[p.images.length - 1];

  return (
    <div className="container grid md:grid-cols-2 gap-12 py-14">
      <SEO
        title={p.name}
        description={p.description ?? `${p.name} — ${t(tr.product.seoPriceSuffix)} ${p.basePrice.toFixed(2)} PLN.`}
        image={p.images?.[p.images.length - 1]}
        url={`/product/${p.slug}`}
        type="product"
      />
      <div className="min-w-0">
        <div className="bg-sand aspect-square overflow-hidden">
          <img src={displayImage} className="w-full h-full object-cover" alt={p.name} />
        </div>

        {isTote && <div className="grid grid-cols-5 gap-2 mt-4 max-w-md">
          {toteDesigns.map((src, index) => <button key={src} type="button" onClick={() => setSelectedDesign(index)} aria-pressed={selectedDesign === index} className={`border p-1 bg-white ${selectedDesign === index ? "border-stone-900" : "border-stone-200"}`}>
            <img src={src} alt={`Tote design ${index + 1}`} className="aspect-square w-full object-cover" /><span className="block text-[10px] sm:text-xs truncate">Tote {index + 1}</span>
          </button>)}
          <button type="button" onClick={() => setSelectedDesign(4)} aria-pressed={selectedDesign === 4} className={`border p-1 bg-white ${selectedDesign === 4 ? "border-stone-900" : "border-stone-200"}`}>
            <div className="aspect-square flex items-center justify-center text-[10px] sm:text-xs text-center">{t(tr.product.ownDesign)}</div><span className="block text-[10px] sm:text-xs truncate">{t(tr.product.ownDesign)}</span>
          </button>
        </div>}
      </div>

      <div>
        <div className="text-xs uppercase tracking-[.2em] text-muted">{p.category}</div>
        <h1 className="serif text-5xl mt-3">{p.name}</h1>
        <p className="text-2xl mt-5">{p.basePrice.toFixed(2)} PLN</p>
        <p className="text-muted mt-6 leading-7">{p.description}</p>

        {isMagnet && <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="magnet-type" className="text-sm font-medium">{t(tr.product.magnetTypeLabel)}</label>
            <select id="magnet-type" value={magnetType} onChange={(e) => { setMagnetTypeChoice(e.target.value); setMagnetSizeChoice(""); }} className="block mt-2 w-full border border-stone-300 p-3 bg-white">
              <option value="memory">{t(tr.product.memoryMagnet)}</option>
              <option value="business">{t(tr.product.businessMagnet)}</option>
            </select>
          </div>
          <div>
            <label htmlFor="magnet-size" className="text-sm font-medium">{t(tr.product.magnetSizeLabel)}</label>
            <select id="magnet-size" value={magnetSize} onChange={(e) => setMagnetSizeChoice(e.target.value)} className="block mt-2 w-full border border-stone-300 p-3 bg-white">
              {magnetSizes.map((size: string) => <option key={size} value={size}>{size}</option>)}
            </select>
          </div>
        </div>}

        {(p.options ?? []).map((option: { name: string; values: string[] }) => (
          <div key={option.name} className="mt-6">
            <label htmlFor={`product-option-${option.name}`} className="text-sm font-medium">{option.name}</label>
            <select id={`product-option-${option.name}`} value={option.values.includes(optionChoices[option.name]) ? optionChoices[option.name] : option.values[0] ?? ""}
              onChange={(e) => setOptionChoices({ ...optionChoices, [option.name]: e.target.value })}
              className="block mt-2 w-full border border-stone-300 p-3 bg-white">
              {option.values.map((value: string) => <option key={value} value={value}>{value}</option>)}
            </select>
          </div>
        ))}

        {styles.length > 0 && <fieldset className="mt-6">
          <legend className="text-sm font-medium">Style{selectedStyle ? `: ${selectedStyle.name}` : ""}</legend>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
            {styles.map((style) => <button key={style.name} type="button" onClick={() => setStyleChoice(style.name)} aria-pressed={selectedStyle?.name === style.name}
              className={`border p-1 text-left ${selectedStyle?.name === style.name ? "border-stone-900" : "border-stone-200"}`}>
              <img src={style.image} alt={style.name} className="aspect-square w-full object-cover" />
              <span className="block px-1 py-1 text-xs truncate">{style.name}</span>
            </button>)}
          </div>
        </fieldset>}

        {isTote && p.customizationOptions?.text && (
          <div className="mt-6">
            <label htmlFor="custom-tote-text" className="text-sm font-medium">{t(tr.product.customTextLabel)}</label>
            <textarea id="custom-tote-text" value={customText} onChange={(e) => setCustomText(e.target.value)} rows={3} maxLength={25} className="block mt-2 w-full border border-stone-300 p-3 bg-white" placeholder={t(tr.product.customTextPlaceholder)} />
            <p className="text-xs text-muted mt-1 text-right">{customText.length}/25</p>
            <p className="text-sm text-muted mt-2">{t(tr.product.customTextHint)}</p>
          </div>
        )}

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

        {p.customizationOptions?.upload && (!isTote || selectedDesign === 4) && (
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

        {isTote && selectedDesign === 4 && !designUrl && <p className="text-sm text-muted mt-4">{t(tr.product.uploadCustomFirst)}</p>}

        <p className="mt-6 text-sm text-stone-600 bg-amber-50 border border-amber-200 px-4 py-3">
          {isMagnet ? t(tr.product.leadTimeMagnet) : t(tr.product.leadTimeOther)}
        </p>

        <button
          className="btn btn-primary mt-8 w-full"
          disabled={isTote && selectedDesign === 4 && !designUrl}
          onClick={() =>
            add({ id: JSON.stringify([p._id, designUrl, isTote ? [selectedDesign, customText] : null, isMagnet ? [magnetType, magnetSize] : null, (p.options ?? []).map((option: { name: string; values: string[] }) => [option.name, option.values.includes(optionChoices[option.name]) ? optionChoices[option.name] : option.values[0]]), selectedStyle?.name]), productId: p._id, slug: p.slug, name: p.name, price: p.basePrice, image: displayImage, customization: { ...Object.fromEntries((p.options ?? []).map((option: { name: string; values: string[] }) => [option.name, option.values.includes(optionChoices[option.name]) ? optionChoices[option.name] : option.values[0]])), ...(selectedStyle ? { Style: selectedStyle.name } : {}), ...(isTote ? { designChoice: selectedDesign === 4 ? "custom upload" : `Tote ${selectedDesign + 1}` } : {}), ...(isMagnet ? { magnetType, size: magnetSize } : {}), ...(designUrl ? { designUrl } : {}), ...(customText ? { text: customText } : {}) } }, qty)
          }
        >
          {t(tr.product.addToCart)}
        </button>
      </div>
    </div>
  );
}
