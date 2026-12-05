import type { Metadata } from "next";
import AdminLogin from "@/views/auth/AdminLogin";

export const metadata: Metadata = {
  title: "Admin Log In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <AdminLogin />;
}
