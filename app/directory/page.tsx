import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import DirectoryClient from "./DirectoryClient";

export const metadata: Metadata = { title: "회원사 디렉토리" };

export default function DirectoryPage() {
  return (
    <>
      <PageHeader eyebrow="MEMBER DIRECTORY" title="15개 업종별 회원사 디렉토리" desc="업종·지역으로 필터링하고, 필요한 파트너에게 바로 Zalo·전화·이메일로 연락하세요." />
      <Suspense fallback={<div className="container-page py-10 text-sm text-slate-500">불러오는 중…</div>}>
        <DirectoryClient />
      </Suspense>
    </>
  );
}
