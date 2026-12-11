"use client";

import { type FormEvent, useEffect, useState } from "react";
import { LockIcon } from "./Icons";

type AuthMode = "signin" | "signup";

/** Accessible Figma-styled Sign In / Create Account modal triggered by #signin or #signup links. */
export function AuthModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("signup");
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href='#signin'], a[href='#signup']");
      if (!anchor) return;
      e.preventDefault();
      const href = anchor.getAttribute("href");
      setMode(href === "#signin" ? "signin" : "signup");
      setSubmitted(false);
      setOpen(true);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={() => setOpen(false)}
        className="fixed inset-0 cursor-default bg-black/80 backdrop-blur-md"
      />
      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-[#8f542e]/65 bg-[#0e0b09] p-6 shadow-[0_24px_64px_rgba(254,101,17,0.22)] sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-dark-body transition-colors hover:border-primary-orange hover:text-white"
        >
          ✕
        </button>

        {/* Mode Switcher */}
        <div className="mb-6 inline-flex rounded-xl border border-[#8f542e]/45 bg-[#161210] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setSubmitted(false);
            }}
            className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-all ${
              mode === "signin"
                ? "btn-primary"
                : "text-dark-body hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setSubmitted(false);
            }}
            className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-all ${
              mode === "signup"
                ? "btn-primary"
                : "text-dark-body hover:text-white"
            }`}
          >
            Create An Account
          </button>
        </div>

        <h2
          id="auth-modal-title"
          className="font-inter text-xl font-semibold text-white sm:text-2xl"
        >
          {mode === "signin"
            ? "Welcome back to Inforisen"
            : "Create your Inforisen account"}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-dark-body/85">
          {mode === "signin"
            ? "Access 4,562+ SMM services across 12 platforms from one dashboard."
            : "Special Offer: Deposit $100 and get a 5% Bonus instantly."}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-primary-orange/45 bg-primary-orange/10 p-4 text-xs leading-relaxed text-dark-white">
            <p className="font-semibold text-primary-orange">
              {mode === "signin"
                ? "Sign-in request received"
                : "Account registration ready"}
            </p>
            <p className="mt-1 text-dark-body">
              {email
                ? `Verification details prepared for ${email}.`
                : "Your Inforisen panel session is ready."}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4 h-10 w-full text-xs"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            {mode === "signup" ? (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="auth-username"
                  className="text-xs font-medium text-dark-body"
                >
                  Username
                </label>
                <input
                  id="auth-username"
                  type="text"
                  required
                  placeholder="yourname"
                  className="h-11 rounded-xl border border-[#8f542e]/45 bg-[#161210] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-primary-orange focus:outline-none"
                />
              </div>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-email"
                className="text-xs font-medium text-dark-body"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 rounded-xl border border-[#8f542e]/45 bg-[#161210] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-primary-orange focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="auth-password"
                className="text-xs font-medium text-dark-body"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                placeholder="••••••••"
                className="h-11 rounded-xl border border-[#8f542e]/45 bg-[#161210] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-primary-orange focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-primary mt-2 h-11 w-full text-sm"
            >
              <LockIcon className="h-4 w-4" />
              <span>{mode === "signin" ? "Sign in" : "Create An Account"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
