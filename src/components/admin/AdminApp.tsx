"use client";

import { useEffect, useState, type FormEvent } from "react";
import { LogOut } from "lucide-react";
import {
  adminConfigured,
  isAdmin,
  signIn,
  signOut,
  watchAdminUser,
  type AdminUser,
} from "@/backend/admin";
import { cn } from "@/lib/utils";
import { btnCls, ghostCls, inputCls } from "./ui";
import { OrdersPanel } from "./OrdersPanel";
import { ProductsPanel } from "./ProductsPanel";
import { SettingsPanel } from "./SettingsPanel";
import { ReviewsPanel } from "./ReviewsPanel";
import { WaitlistPanel } from "./WaitlistPanel";

type Gate = "loading" | "signed-out" | "not-admin" | "admin";

/** Private dashboard: sign in with the Supabase user you added to the `admins` table. */
export function AdminApp() {
  const [gate, setGate] = useState<Gate>("loading");
  const [user, setUser] = useState<AdminUser | null>(null);
  const [tab, setTab] = useState<
    "orders" | "products" | "waitlist" | "reviews" | "settings"
  >("orders");

  useEffect(() => {
    if (!adminConfigured) return;
    return watchAdminUser(async (u) => {
      setUser(u);
      if (!u) return setGate("signed-out");
      setGate((await isAdmin()) ? "admin" : "not-admin");
    });
  }, []);

  if (!adminConfigured) {
    return (
      <p className="text-forest/80">
        The database is not configured. Add the Supabase values to the .env
        file.
      </p>
    );
  }
  if (gate === "loading")
    return (
      <div
        className="h-64 animate-pulse rounded-figure bg-sage/50"
        aria-hidden
      />
    );
  if (gate === "signed-out") return <SignIn />;
  if (gate === "not-admin") {
    return (
      <div className="mx-auto max-w-md rounded-figure border border-forest/10 bg-white p-8 text-center">
        <p className="text-forest/80">
          {user?.email} is signed in but is not an admin. Add it to the{" "}
          <code>admins</code> table (see supabase/schema.sql).
        </p>
        <button
          type="button"
          className={cn(ghostCls, "mt-6")}
          onClick={() => void signOut()}
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-teal-deep">Admin</p>
          <h1 className="mt-2 font-display text-4xl text-emerald">Dashboard</h1>
        </div>
        <div className="flex items-center gap-3 text-sm text-forest/70">
          <span className="hidden sm:inline">{user?.email}</span>
          <button
            type="button"
            className={ghostCls}
            onClick={() => void signOut()}
          >
            <LogOut className="size-4" aria-hidden /> Sign out
          </button>
        </div>
      </div>
      <div
        role="tablist"
        aria-label="Dashboard sections"
        className="mt-8 flex gap-2 overflow-x-auto border-b border-forest/10"
      >
        {(
          ["orders", "products", "waitlist", "reviews", "settings"] as const
        ).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "-mb-px shrink-0 border-b-2 px-4 py-3 text-sm font-medium capitalize",
              tab === t
                ? "border-teal-deep text-emerald"
                : "border-transparent text-forest/70 hover:text-emerald",
            )}
          >
            {t === "products"
              ? "Products & stock"
              : t === "settings"
                ? "Settings"
                : t === "reviews"
                  ? "Reviews"
                  : t === "waitlist"
                    ? "Waitlist"
                    : "Orders"}
          </button>
        ))}
      </div>
      <div className="mt-8">
        {tab === "orders" ? (
          <OrdersPanel />
        ) : tab === "products" ? (
          <ProductsPanel />
        ) : tab === "waitlist" ? (
          <WaitlistPanel />
        ) : tab === "reviews" ? (
          <ReviewsPanel />
        ) : (
          <SettingsPanel />
        )}
      </div>
    </div>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const err = await signIn(email, password);
    if (err) setError(err);
    setBusy(false);
  }

  return (
    <form
      onSubmit={submit}
      className="mx-auto max-w-sm rounded-figure border border-forest/10 bg-white p-8"
    >
      <h1 className="font-display text-3xl text-emerald">Admin sign in</h1>
      <label
        htmlFor="admin-email"
        className="mt-6 block text-sm font-medium text-forest"
      >
        Email
      </label>
      <input
        id="admin-email"
        type="email"
        autoComplete="username"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={cn(inputCls, "mt-1.5")}
      />
      <label
        htmlFor="admin-password"
        className="mt-4 block text-sm font-medium text-forest"
      >
        Password
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={cn(inputCls, "mt-1.5")}
      />
      {error && (
        <p role="alert" className="mt-4 text-sm text-terracotta-deep">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className={cn(btnCls, "mt-6 w-full")}
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
