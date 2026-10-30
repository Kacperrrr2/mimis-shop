import { useAuth } from "@clerk/react";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1";

// Raw fetch — used when you already have the token
export async function api<T>(
  path: string,
  init: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string> || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API}${path}`, {
    ...init,
    credentials: "include",
    headers,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: "Request failed" }));
    const error = new Error(body.message || "Request failed");
    Object.assign(error, body);
    throw error;
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// Hook — returns an api function that auto-attaches the Clerk token
export function useApi() {
  const { getToken } = useAuth();

  return async function authApi<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = await getToken();
    return api<T>(path, init, token ?? undefined);
  };
}
