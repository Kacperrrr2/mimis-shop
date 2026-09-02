/**
 * Mock API layer — used when VITE_USE_MOCK=true.
 * Returns the same shapes that the real Express API returns so pages need
 * no structural changes when switching to the real backend.
 */
import {
  MOCK_PRODUCTS,
  MOCK_PRODUCTS_MAP,
  MOCK_USER,
  MOCK_ORDERS,
  type Product,
  type Order,
  type MockUser,
} from "./mockData";

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

// ── Products ──────────────────────────────────────────────────────────────────

export async function fetchProducts(params?: {
  category?: string;
  q?: string;
}): Promise<{ items: Product[]; total: number; page: number; pages: number }> {
  await delay();
  let items = [...MOCK_PRODUCTS];
  if (params?.category) {
    items = items.filter((p) => p.category === params.category);
  }
  if (params?.q) {
    const q = params.q.toLowerCase();
    items = items.filter((p) => p.name.toLowerCase().includes(q));
  }
  return { items, total: items.length, page: 1, pages: 1 };
}

export async function fetchProduct(
  slug: string,
): Promise<{ product: Product }> {
  await delay();
  const product = MOCK_PRODUCTS_MAP[slug];
  if (!product) throw new Error("Product not found");
  return { product };
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function authLogin(data: {
  email: string;
  password: string;
}): Promise<{ user: MockUser }> {
  await delay(500);
  // Accept any password in mock mode — just return the mock user
  return { user: { ...MOCK_USER, email: data.email } };
}

export async function authRegister(data: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: MockUser }> {
  await delay(500);
  return { user: { ...MOCK_USER, name: data.name, email: data.email } };
}

export async function authLogout(): Promise<void> {
  await delay(300);
  console.info("[mock] User logged out");
}

// ── Current user ──────────────────────────────────────────────────────────────

export async function fetchMe(): Promise<{ user: MockUser }> {
  await delay(300);
  return { user: MOCK_USER };
}

// ── Orders ────────────────────────────────────────────────────────────────────

export async function fetchOrders(
  page = 1,
): Promise<{ items: Order[]; page: number }> {
  await delay(400);
  const pageSize = 10;
  const start = (page - 1) * pageSize;
  const items = MOCK_ORDERS.slice(start, start + pageSize);
  return { items, page };
}

// ── Bulk quotes ───────────────────────────────────────────────────────────────

export async function submitQuote(data: Record<string, string>): Promise<void> {
  await delay(600);
  console.info("[mock] Quote submitted:", data);
}
