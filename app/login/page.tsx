import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import AuthForm from "../components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign In | TimberCraft",
  description: "Sign in to track orders, follow custom commissions and manage your TimberCraft account.",
};

export default function LoginPage() {
  return (
    <AuthShell
      eyebrow="Welcome Back"
      title="Sign in to your account"
      description="Track orders, follow your commissions and check out faster."
      footer={
        <>
          New to TimberCraft?{" "}
          <Link href="/register" className="font-bold text-neutral-900 underline underline-offset-4 hover:text-amber-800">
            Create an account
          </Link>
        </>
      }
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
