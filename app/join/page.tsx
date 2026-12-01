"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Field, PageHeader, SectionTitle } from "@/components/ui";
import { INDUSTRIES, REGIONS } from "@/lib/data";

export default function JoinPage() {
  const [tab, setTab] = useState<"join" | "partner">("join");
  const [done, setDone] = useState(false);

  return (
    <>
      <PageHeader eyebrow="JOIN · CONTACT" title="가입 · 문의 안내" desc="온라인 입회 신청은 사무국 검토 후 관리자 승인으로 완료됩니다." />
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <SectionTitle title="입회 절차" />
          {[
            ["온라인 신청서 제출", "회사 기본 정보와 디렉토리 공개 동의 항목을 입력합니다."],
            ["사무국 검토", "영업일 기준 3~5일 내 담당자가 연락드립니다."],
            ["관리자 승인 · 회비 안내", "승인 후 회비 납부 안내를 받습니다."],
            ["회원 활동 시작", "디렉토리 등재, 모바일 회원증 발급, 90일 온보딩 멘토 매칭."],
          ].map(([t, d], i) => (
            <div key={t} className="card flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-800 text-sm font-bold text-gold-500">{i + 1}</span>
              <div>
                <p className="font-semibold text-navy-800">{t}</p>
                <p className="text-sm text-slate-600">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="mb-5 grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm font-semibold">
            <button onClick={() => { setTab("join"); setDone(false); }} className={`rounded-md py-2 ${tab === "join" ? "bg-white text-navy-800 shadow-sm" : "text-slate-500"}`}>입회 신청</button>
            <button onClick={() => { setTab("partner"); setDone(false); }} className={`rounded-md py-2 ${tab === "partner" ? "bg-white text-navy-800 shadow-sm" : "text-slate-500"}`}>제휴·일반 문의</button>
          </div>

          {done ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={48} className="mx-auto text-emerald-600" />
              <p className="mt-3 font-bold text-navy-800">접수되었습니다.</p>
              <p className="mt-1 text-sm text-slate-500">사무국에서 확인 후 연락드리겠습니다.</p>
            </div>
          ) : (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                // 운영 시: Firestore `applications` (status: pending) 저장 + 관리자 알림 웹훅
                setDone(true);
              }}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="회사명 (한글)"><input required className="input" /></Field>
                <Field label="회사명 (영문/베트남어)"><input className="input" /></Field>
                <Field label="대표자명"><input required className="input" /></Field>
                <Field label="담당자 연락처 (Zalo/전화)"><input required className="input" /></Field>
                <Field label="이메일"><input type="email" required className="input" /></Field>
                {tab === "join" ? (
                  <Field label="지역">
                    <select className="input">{REGIONS.map((r) => <option key={r}>{r}</option>)}</select>
                  </Field>
                ) : (
                  <Field label="문의 유형">
                    <select className="input"><option>제휴 제안</option><option>광고·후원</option><option>일반 문의</option></select>
                  </Field>
                )}
              </div>
              {tab === "join" && (
                <>
                  <Field label="업종">
                    <select className="input">{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select>
                  </Field>
                  <Field label="주요 취급 품목 / 서비스"><input className="input" /></Field>
                  <label className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                    <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#0F2557]" />
                    회원사 디렉토리에 회사명·대표자·연락처·취급 품목을 공개하는 데 동의합니다. (매출·급여·고객 등 내부 데이터는 수집하지 않습니다.)
                  </label>
                </>
              )}
              <Field label="문의 / 추가 메모"><textarea rows={3} className="input" /></Field>
              <button type="submit" className="btn-primary w-full">{tab === "join" ? "입회 신청서 제출" : "문의 보내기"}</button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
