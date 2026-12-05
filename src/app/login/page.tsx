import type { Metadata } from "next";
import UserLogin from "@/views/auth/UserLogin";

export const metadata: Metadata = {
  title: "Log In",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return <UserLogin />;
}
