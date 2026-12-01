import { Suspense } from "react";
import type { Metadata } from "next";
import WebzineClient from "./WebzineClient";

export const metadata: Metadata = {
  title: "북부 한상 매거진",
  description: "하노이·북부 한상과 교민을 위한 K-라이프·비즈니스 매거진",
};

export default function WebzinePage() {
  return (
    <Suspense fallback={<div className="container-page py-16 text-center text-sm text-slate-500">매거진을 불러오는 중…</div>}>
      <WebzineClient />
    </Suspense>
  );
}
