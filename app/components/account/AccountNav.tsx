"use client";

import { useRouter } from "next/navigation";
import AccountSidebar from "./AccountSidebar";

/** Client wrapper so the server account layout can give the sidebar a sign-out handler. */
export default function AccountNav() {
  const router = useRouter();
  return <AccountSidebar onLogout={() => router.push("/login")} />;
}
