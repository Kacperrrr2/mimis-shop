import { useEffect, useState } from "react";
import { useUser } from "@clerk/react";
import { Navigate } from "react-router-dom";
import { useApi } from "../lib/api";

type Props = { children: React.ReactNode };

export default function AdminGuard({ children }: Props) {
  const { isSignedIn, isLoaded } = useUser();
  const authApi = useApi();
  const [role, setRole] = useState<"customer" | "admin" | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) { setChecking(false); return; }

    authApi<{ user: { role: string } }>("/auth/me")
      .then((data) => setRole(data.user.role as any))
      .catch(() => setRole("customer"))
      .finally(() => setChecking(false));
  }, [isLoaded, isSignedIn]);

  if (!isLoaded || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted">
        Checking access…
      </div>
    );
  }

  if (!isSignedIn) return <Navigate to="/account" replace />;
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
