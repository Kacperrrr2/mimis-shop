import { Link, NavLink, Outlet } from "react-router-dom";
import { useUser } from "@clerk/react";

export default function AdminLayout() {
  const { user } = useUser();

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Top bar */}
      <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-semibold tracking-wide hover:text-stone-600">
            MIMI Print Studio
          </Link>
          <nav className="flex gap-4 text-sm">
            <NavLink
              to="/admin/orders"
              className={({ isActive }) =>
                isActive ? "font-semibold text-stone-900" : "text-muted hover:text-stone-700"
              }
            >
              Orders
            </NavLink>
            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                isActive ? "font-semibold text-stone-900" : "text-muted hover:text-stone-700"
              }
            >
              Products
            </NavLink>
            <NavLink to="/admin/messages" className={({ isActive }) => isActive ? "font-semibold text-stone-900" : "text-muted hover:text-stone-700"}>Messages</NavLink>
          </nav>
        </div>
        <span className="text-sm text-muted">{user?.primaryEmailAddress?.emailAddress}</span>
      </header>

      {/* Page content */}
      <main className="p-6 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
