import type { Metadata } from "next";
import { LoginView } from "@/components/pages/LoginView";

export const metadata: Metadata = { title: "Login", robots: { index: false } };

/** KSHM /login layout (OTP flow): offer image card + mobile number form. Layout only, no auth. */
export default function LoginPage() {
  return <LoginView />;
}
