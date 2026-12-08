import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "../components/auth/AuthShell";
import AuthForm from "../components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create Account | TimberCraft",
  description: "Join TimberCraft to save addresses, track commissions and get early access to limited editions.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Join the Patrons' Circle"
      title="Create your account"
      description="It takes less than a minute — and makes every order and commission easier to follow."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-neutral-900 underline underline-offset-4 hover:text-amber-800">
            Sign in
          </Link>
        </>
      }
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
