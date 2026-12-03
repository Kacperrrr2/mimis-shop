import { useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import { Navigate, useLocation } from "react-router-dom";
import { api } from "../lib/api";

type Props = { children: React.ReactNode };

export default function AdminGuard({ children }: Props) {
  const location = useLocation();
  const { isSignedIn, isLoaded, userId, getToken } = useAuth();
  const [role, setRole] = useState<"customer" | "admin" | null>(null);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isLoaded) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRole(null);
    setError(null);
    if (!isSignedIn) { setChecking(false); return; }
    let cancelled = false;
    setChecking(true);

    getToken()
      .then((token) => {
        if (!token) throw new Error("Your session is unavailable. Please sign in again.");
        return api<{ user: { role: "customer" | "admin" } }>("/auth/me", {}, token);
      })
      .then((data) => { if (!cancelled) setRole(data.user.role); })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Request failed");
      })
      .finally(() => { if (!cancelled) setChecking(false); });
    return () => { cancelled = true; };
  }, [isLoaded, isSignedIn, userId, getToken, attempt]);

  if (!isLoaded || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        Checking access…
      </div>
    );
  }

  if (!isSignedIn) {
    const returnTo = location.pathname + location.search + location.hash;
    return <Navigate to={`/account?returnTo=${encodeURIComponent(returnTo)}`} replace />;
  }
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Unable to check admin access</h1>
          <p className="text-muted mt-2">{error}</p>
          <button className="btn mt-4" onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </button>
        </div>
      </div>
    );
  }
  if (role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Access denied</h1>
          <p className="text-muted mt-2">You don't have admin access.</p>
          <a href="/" className="btn mt-4 inline-block">Go home</a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
