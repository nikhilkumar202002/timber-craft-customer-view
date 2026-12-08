"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import Input from "../ui/Input";
import Button from "../ui/Button";

interface AuthFormProps {
  mode: "login" | "register";
  /** Called once sign-in / sign-up succeeds, e.g. to close the auth drawer. */
  onSuccess?: () => void;
}

export default function AuthForm({ mode, onSuccess }: AuthFormProps) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const finish = () => {
    onSuccess?.();
    router.push("/account");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isRegister && password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }
    setError(null);
    setLoading(true);
    // No auth backend in this static build — continue to the account area.
    window.setTimeout(() => {
      setLoading(false);
      finish();
    }, 600);
  };

  const strength = Math.min(
    4,
    [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(password)).length
  );

  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={finish}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-950"
      >
        <FcGoogle className="size-5" />
        Continue with Google
      </button>

      <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
        <span className="h-px flex-1 bg-neutral-200" />
        or with email
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {isRegister && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input name="fullName" label="Full name" required autoComplete="name" leftIcon={<FiUser className="size-4" />} placeholder="Your name" />
            <Input name="phone" type="tel" label="Phone" autoComplete="tel" leftIcon={<FiPhone className="size-4" />} placeholder="+91 98765 43210" />
          </div>
        )}
        <Input name="email" type="email" label="Email" required autoComplete="email" leftIcon={<FiMail className="size-4" />} placeholder="you@example.com" />

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-neutral-800">
              Password <span className="text-amber-800">*</span>
            </label>
            {!isRegister && (
              <Link href="/contact" className="text-[11px] font-semibold text-amber-900 hover:text-neutral-950">
                Forgot password?
              </Link>
            )}
          </div>
          <div className="relative">
            <FiLock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete={isRegister ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isRegister ? "At least 8 characters" : "Your password"}
              className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-11 text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-neutral-400 hover:text-neutral-900"
            >
              {showPassword ? <FiEyeOff className="size-4" /> : <FiEye className="size-4" />}
            </button>
          </div>
          {isRegister && password && (
            <div className="mt-2 flex items-center gap-2" aria-live="polite">
              <div className="flex flex-1 gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={`h-1 flex-1 rounded-full ${n <= strength ? (strength >= 3 ? "bg-emerald-500" : "bg-amber-500") : "bg-neutral-200"}`} />
                ))}
              </div>
              <span className="text-[11px] font-medium text-neutral-500">{["Too short", "Weak", "Fair", "Good", "Strong"][strength]}</span>
            </div>
          )}
        </div>

        {isRegister ? (
          <label className="flex items-start gap-2.5 text-xs text-neutral-600 cursor-pointer">
            <input type="checkbox" required className="mt-0.5 size-4 rounded-md accent-neutral-950" />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="font-semibold text-neutral-900 underline underline-offset-2">Terms of Service</Link> and{" "}
              <Link href="/privacy" className="font-semibold text-neutral-900 underline underline-offset-2">Privacy Policy</Link>.
            </span>
          </label>
        ) : (
          <label className="flex items-center gap-2.5 text-xs text-neutral-600 cursor-pointer">
            <input type="checkbox" defaultChecked className="size-4 rounded-md accent-neutral-950" />
            Keep me signed in
          </label>
        )}

        {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading} rightIcon={<FiArrowRight className="size-4" />}>
          {isRegister ? "Create Account" : "Sign In"}
        </Button>
      </form>
    </div>
  );
}
