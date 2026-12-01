import { Suspense } from "react";
import type { Metadata } from "next";
import LoginClient from "./LoginClient";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="container-page py-16 text-center text-sm text-slate-500">불러오는 중…</div>}>
      <LoginClient />
    </Suspense>
  );
}
