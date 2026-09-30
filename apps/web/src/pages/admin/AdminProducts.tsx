import { useState, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@clerk/react";
import { useApi } from "../../lib/api";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1";

type Product = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  basePrice: number;
  stock: number;
  active: boolean;
  images: string[];
  options?: { name: string; values: string[] }[];
  styles?: { name: string; image: string }[];
};

type ProductStyle = { name: string; image?: string; file?: File };

const EMPTY_FORM = {
  name: "",
  slug: "",
  category: "",
  description: "",
  basePrice: "",
  sku: "",
  stock: "0",
  active: true,
  sizes: "",
};

export default function AdminProducts() {
  const authApi = useApi();
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);

  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [styles, setStyles] = useState<ProductStyle[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => authApi<{ items: Product[] }>("/admin/products"),
  });

  const deleteProduct = useMutation({
    mutationFn: (id: string) =>
      authApi(`/admin/products/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-products"] }),
  });

  function openCreate() {
    setEditProduct(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setStyles([]);
    setError("");
    setShowForm(true);
  }

  function openEdit(p: Product) {
    setEditProduct(p);
    setForm({
      name: p.name,
      slug: p.slug,
      category: p.category,
      description: "",
      basePrice: String(p.basePrice),
      sku: "",
      stock: String(p.stock),
      active: p.active,
      sizes: (p.options ?? []).find((option) => option.name.toLowerCase() === "size")?.values.join(", ") ?? "",
    });
    setStyles((p.styles ?? []).map((style) => ({ ...style })));
    setImageFile(null);
    setError("");
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const incompleteStyle = styles.findIndex((style) => !style.name.trim() || (!style.file && !style.image));
    if (incompleteStyle !== -1) {
      setError(`Style ${incompleteStyle + 1} needs a name and an image.`);
      return;
    }
    setSaving(true);
    setError("");

    try {
      const token = await getToken();
      const formData = new FormData();

      Object.entries(form).forEach(([k, v]) => {
        if (k === "sizes") {
          const values = String(v).split(",").map((value) => value.trim()).filter(Boolean);
          formData.append("options", JSON.stringify(values.length ? [{ name: "Size", values }] : []));
        } else formData.append(k, String(v));
      });
      formData.append("styles", JSON.stringify(styles.map(({ name, image }) => ({ name: name.trim(), image }))));
      styles.forEach((style, index) => { if (style.file) formData.append(`styleImage_${index}`, style.file); });
      if (imageFile) formData.append("image", imageFile);

      const url = editProduct
        ? `${API}/admin/products/${editProduct._id}`
        : `${API}/admin/products`;

      const res = await fetch(url, {
        method: editProduct ? "PATCH" : "POST",
        body: formData,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: "include",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ message: "Save failed" }));
        throw new Error(data.message);
      }

      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product"] });
      setShowForm(false);
    } catch (err: any) {
      setError(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Products</h1>
        <button className="btn btn-primary" onClick={openCreate}>
          + Add product
        </button>
      </div>

      {isLoading && <p className="text-muted">Loading…</p>}

      {/* Product table */}
      <div className="bg-white border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Image</th>
              <th className="text-left px-4 py-3 font-medium">Name</th>
              <th className="text-left px-4 py-3 font-medium">Category</th>
              <th className="text-left px-4 py-3 font-medium">Price</th>
              <th className="text-left px-4 py-3 font-medium">Stock</th>
              <th className="text-left px-4 py-3 font-medium">Active</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {data?.items.map((p) => (
              <tr key={p._id} className="hover:bg-stone-50">
                <td className="px-4 py-3">
                  {p.images?.[p.images.length - 1] ? (
                    <img src={p.images[p.images.length - 1]} alt={p.name} className="w-12 h-12 object-cover" />
                  ) : (
                    <div className="w-12 h-12 bg-stone-100 flex items-center justify-center text-xs text-muted">
                      No img
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-muted">{p.category}</td>
                <td className="px-4 py-3">{p.basePrice.toFixed(2)} PLN</td>
                <td className="px-4 py-3">{p.stock}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded ${p.active ? "bg-green-100 text-green-800" : "bg-stone-100 text-stone-600"}`}>
                    {p.active ? "Active" : "Hidden"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs underline text-muted" onClick={() => openEdit(p)}>
                      Edit
                    </button>
                    <button
                      className="text-xs underline text-red-500"
                      onClick={() => { if (confirm(`Delete ${p.name}?`)) deleteProduct.mutate(p._id); }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-semibold mb-4">
              {editProduct ? "Edit product" : "Add product"}
            </h2>

            <form onSubmit={handleSubmit} className="grid gap-3">
              <input required className="border p-3 bg-white" placeholder="Name"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required className="border p-3 bg-white" placeholder="Slug (e.g. square-magnet)"
                value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
              <input required className="border p-3 bg-white" placeholder="Category"
                value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              <textarea className="border p-3 bg-white" placeholder="Description" rows={3}
                value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" step="0.01" className="border p-3 bg-white" placeholder="Price (PLN)"
                  value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} />
                <input type="number" className="border p-3 bg-white" placeholder="Stock"
                  value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              </div>
              <input className="border p-3 bg-white" placeholder="SKU (optional)"
                value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />

              <fieldset className="border border-stone-200 p-3 grid gap-3">
                <legend className="px-1 text-sm font-medium">Size options</legend>
                <label className="text-xs text-muted" htmlFor="product-sizes">Enter sizes separated by commas</label>
                <input id="product-sizes" className="border p-2 bg-white" placeholder="e.g. Small, Medium, Large" value={form.sizes}
                  onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
              </fieldset>

              <fieldset className="border border-stone-200 p-3 grid gap-3">
                <legend className="px-1 text-sm font-medium">Styles</legend>
                <p className="text-xs text-muted">Add a name and upload an image for each style. Customers can select a style on the product page.</p>
                {styles.map((style, index) => (
                  <div key={index} className="grid grid-cols-[1fr_auto] gap-2 items-center">
                    <input className="border p-2 bg-white" aria-label="Style name" placeholder="e.g. Floral" value={style.name}
                      onChange={(e) => setStyles(styles.map((item, i) => i === index ? { ...item, name: e.target.value } : item))} />
                    <button type="button" className="text-sm text-red-600" onClick={() => setStyles(styles.filter((_, i) => i !== index))}>Remove</button>
                    <label className="border border-dashed p-2 text-xs cursor-pointer col-span-2 flex items-center gap-3">
                      {style.file ? style.file.name : style.image ? "Replace style image" : "Upload style image"}
                      {style.image && !style.file && <img src={style.image} alt="" className="w-12 h-12 object-cover" />}
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setStyles(styles.map((item, i) => i === index ? { ...item, file } : item));
                      }} />
                    </label>
                  </div>
                ))}
                <button type="button" className="text-sm underline justify-self-start" onClick={() => setStyles([...styles, { name: "" }])}>+ Add style</button>
              </fieldset>

              {/* Image upload */}
              <div
                className="border-2 border-dashed border-stone-300 p-4 text-center cursor-pointer hover:border-stone-400"
                onClick={() => fileRef.current?.click()}
              >
                {imageFile ? (
                  <p className="text-sm text-green-700">✓ {imageFile.name}</p>
                ) : (
                  <p className="text-sm text-muted">Click to upload product image</p>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />

              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })} />
                Active (visible in shop)
              </label>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex gap-3 mt-2">
                <button type="submit" disabled={saving} className="btn btn-primary flex-1 disabled:opacity-50">
                  {saving ? "Saving…" : "Save"}
                </button>
                <button type="button" className="btn flex-1" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
