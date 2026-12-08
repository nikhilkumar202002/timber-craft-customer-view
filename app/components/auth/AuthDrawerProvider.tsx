"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import Drawer from "../ui/Drawer";
import AuthForm from "./AuthForm";

export type AuthMode = "login" | "register";

interface AuthDrawerContextValue {
  openAuth: (mode?: AuthMode) => void;
  closeAuth: () => void;
}

const AuthDrawerContext = createContext<AuthDrawerContextValue | null>(null);

export function useAuthDrawer() {
  const ctx = useContext(AuthDrawerContext);
  if (!ctx) throw new Error("useAuthDrawer must be used inside <AuthDrawerProvider>");
  return ctx;
}

const copy: Record<AuthMode, { eyebrow: string; title: string; description: string }> = {
  login: {
    eyebrow: "Welcome Back",
    title: "Sign in to your account",
    description: "Track orders, follow your commissions and check out faster.",
  },
  register: {
    eyebrow: "Join the Patrons' Circle",
    title: "Create your account",
    description: "It takes less than a minute — and makes every order easier to follow.",
  },
};

const perks = ["Track orders & commissions", "Faster checkout", "Early access to limited editions"];

export default function AuthDrawerProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");

  const openAuth = useCallback((next: AuthMode = "login") => {
    setMode(next);
    setOpen(true);
  }, []);
  const closeAuth = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openAuth, closeAuth }), [openAuth, closeAuth]);
  const text = copy[mode];

  return (
    <AuthDrawerContext.Provider value={value}>
      {children}

      <Drawer
        open={open}
        onClose={closeAuth}
        label={mode === "login" ? "Sign in" : "Create account"}
        header={
          <div role="tablist" aria-label="Account access" className="inline-flex rounded-full border border-neutral-200 bg-neutral-50 p-1">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  mode === m ? "bg-neutral-950 text-white shadow-sm" : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>
        }
        footer={
          <ul className="space-y-1.5">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2 text-xs text-neutral-600">
                <FiCheckCircle className="size-3.5 text-amber-700 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        }
      >
        {/* Close the drawer when any link inside it is followed (terms, forgot password…). */}
        <div
          className="px-6 py-7"
          onClickCapture={(e) => {
            if ((e.target as HTMLElement).closest("a")) closeAuth();
          }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-amber-900">{text.eyebrow}</span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-neutral-900">{text.title}</h2>
          <p className="mt-1.5 text-sm text-neutral-600">{text.description}</p>

          <div className="mt-7">
            <AuthForm key={mode} mode={mode} onSuccess={closeAuth} />
          </div>

          <p className="mt-7 text-center text-sm text-neutral-600">
            {mode === "login" ? "New to TimberCraft? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="font-bold text-neutral-900 underline underline-offset-4 hover:text-amber-800"
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </div>
      </Drawer>
    </AuthDrawerContext.Provider>
  );
}
