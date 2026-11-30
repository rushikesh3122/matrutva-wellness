"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Bell, Check } from "lucide-react";
import { rpc } from "@/backend/supabase/rest";
import { cn } from "@/lib/utils";

/**
 * "Tell me at launch" sign-up: an email or mobile number goes to the waitlist (see supabase/11-waitlist.sql),
 * which you can read and download in /admin → Waitlist.
 */
export function WaitlistForm({
  productSlug,
  tone = "light",
  className,
}: {
  productSlug?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const id = useId();
  const trap = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "busy" | "added" | "already">(
    "idle",
  );
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (trap.current?.value) return setState("added");
    const form = new FormData(e.currentTarget);
    setError("");
    setState("busy");
    const res = await rpc<string>("join_waitlist", {
      p_name: String(form.get("name") ?? ""),
      p_contact: String(form.get("contact") ?? ""),
      p_product: productSlug ?? null,
    });
    if (res.data === "added" || res.data === "already")
      return setState(res.data);
    setState("idle");
    setError(
      res.status === 0
        ? "We couldn't reach the server. Please try again."
        : (res.message ?? "Something went wrong. Please try again."),
    );
  }

  const dark = tone === "dark";
  if (state === "added" || state === "already") {
    return (
      <p
        role="status"
        className={cn(
          "flex items-center gap-2 font-medium",
          dark ? "text-gold-light" : "text-teal-deep",
          className,
        )}
      >
        <Check className="size-5 shrink-0" aria-hidden />
        {state === "added"
          ? "You're on the list. We'll tell you the moment orders open."
          : "You're already on the list. We'll be in touch at launch."}
      </p>
    );
  }

  const field = cn(
    "h-12 w-full rounded-full border px-5 text-base focus:ring-2 focus:outline-none",
    dark
      ? "border-ivory/30 bg-ivory/10 text-ivory placeholder:text-ivory/60 focus:ring-gold/50"
      : "border-forest/20 bg-white text-forest placeholder:text-forest/50 focus:ring-teal-deep/20",
  );

  return (
    <form onSubmit={submit} className={cn("w-full", className)} noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`${id}-name`} className="sr-only">
          Your name (optional)
        </label>
        <input
          id={`${id}-name`}
          name="name"
          autoComplete="given-name"
          maxLength={80}
          placeholder="Your name"
          className={cn(field, "sm:max-w-[11rem]")}
        />
        <label htmlFor={`${id}-contact`} className="sr-only">
          Email or mobile number
        </label>
        <input
          id={`${id}-contact`}
          name="contact"
          required
          maxLength={120}
          autoComplete="email"
          placeholder="Email or mobile number"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className={field}
        />
        <input
          ref={trap}
          name="mw_company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] size-px opacity-0"
        />
        <button
          type="submit"
          disabled={state === "busy"}
          className={cn(
            "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors disabled:opacity-60",
            dark
              ? "bg-gold text-emerald hover:bg-gold-light"
              : "bg-teal-deep text-ivory hover:bg-emerald",
          )}
        >
          <Bell className="size-4" aria-hidden />
          {state === "busy" ? "Adding…" : "Notify me"}
        </button>
      </div>
      {error && (
        <p
          id={`${id}-err`}
          role="alert"
          className={cn(
            "mt-2 text-sm",
            dark ? "text-gold-light" : "text-red-700",
          )}
        >
          {error}
        </p>
      )}
      <p
        className={cn(
          "mt-2 text-xs",
          dark ? "text-ivory/70" : "text-forest/65",
        )}
      >
        One message at launch. No spam, and we never share your details.
      </p>
    </form>
  );
}
