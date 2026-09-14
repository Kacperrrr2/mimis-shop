import { ClerkProvider } from "@clerk/react";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import "./styles/index.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Business from "./pages/Business";
import Account from "./pages/Account";
import Messages from "./pages/Messages";
import { About, Contact, PrivacyPolicy, CookiePolicy, TermsAndConditions, ReturnsPolicy, ShippingPolicy } from "./pages/Static";
import { CartProvider } from "./context/CartContext";
import { LangProvider } from "./context/LanguageContext";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminGuard from "./components/AdminGuard";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <QueryClientProvider client={queryClient}>
        <CartProvider>
          <LangProvider>
            <BrowserRouter>
            <Routes>
              {/* Public shop routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<Product />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order/:id" element={<OrderConfirmation />} />
                <Route path="/business" element={<Business />} />
                <Route path="/account" element={<Account />} />
                <Route path="/orders" element={<Account />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/cookies" element={<CookiePolicy />} />
                <Route path="/terms" element={<TermsAndConditions />} />
                <Route path="/returns" element={<ReturnsPolicy />} />
                <Route path="/shipping" element={<ShippingPolicy />} />
              </Route>

              {/* Admin routes — protected by AdminGuard */}
              <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
                <Route index element={<Navigate to="/admin/orders" replace />} />
                <Route path="orders" element={<AdminOrders />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="messages" element={<AdminMessages />} />
              </Route>
            </Routes>
            </BrowserRouter>
          </LangProvider>
        </CartProvider>
      </QueryClientProvider>
    </ClerkProvider>
    </HelmetProvider>
  </React.StrictMode>
);
