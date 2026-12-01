"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ClipboardList, History, ScanLine, ShieldAlert, ToggleLeft, UserCheck, X } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, Field, PageHeader } from "@/components/ui";
import { ALL_ON, DEFAULT_FLAGS, FLAG_META } from "@/lib/flags";

type Role = "super" | "staff";
type Log = { at: string; who: string; action: string };

const PENDING = [
  { id: "p1", company: "탄롱푸드", ceo: "김도윤", industry: "외식/F&B", region: "하노이", date: "2026-11-30" },
  { id: "p2", company: "에스엠오토부품", ceo: "이준혁", industry: "제조", region: "하이퐁", date: "2026-11-29" },
  { id: "p3", company: "하노이K법무", ceo: "박서연", industry: "세무/회계/법률", region: "하노이", date: "2026-11-27" },
];

export default function AdminPage() {
  const { flags, setFlag, setAllFlags, toast } = useApp();
  const [role, setRole] = useState<Role>("super");
  const [tab, setTab] = useState<"flags" | "members" | "groupbuy" | "logs">("flags");
  const [pending, setPending] = useState(PENDING);
  const [logs, setLogs] = useState<Log[]>([
    { at: "2026-12-01 09:12", who: "사무국(실무)", action: "공지 등록: 북부지부 공식 플랫폼 1단계 오픈 안내" },
    { at: "2026-11-30 17:40", who: "플랫폼위원장(슈퍼)", action: "기능 활성화: 시범 공동구매" },
  ]);

  const who = role === "super" ? "플랫폼위원장(슈퍼)" : "사무국(실무)";
  const log = (action: string) => {
    const d = new Date();
    const at = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    setLogs((l) => [{ at, who, action }, ...l]);
  };

  const tabs = [
    { id: "flags", label: "메뉴 활성화", icon: ToggleLeft },
    { id: "members", label: "회원사 승인", icon: UserCheck },
    { id: "groupbuy", label: "공동구매 등록", icon: ClipboardList },
    { id: "logs", label: "작성·수정 로그", icon: History },
  ] as const;

  return (
    <>
      <PageHeader eyebrow="ADMIN" title="관리자 대시보드" desc="프로토타입 데모입니다. 운영 시 Firebase Auth 커스텀 클레임(role)으로 접근을 제한합니다." />
      <div className="container-page py-8">
        <div className="card mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-sm text-slate-600"><ShieldAlert size={18} className="text-gold-600" /> 데모 권한 전환</p>
          <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1 text-sm font-semibold">
            <button onClick={() => setRole("super")} className={`rounded-md px-3 py-1.5 ${role === "super" ? "bg-white text-navy-800 shadow-sm" : "text-slate-500"}`}>슈퍼 관리자</button>
            <button onClick={() => setRole("staff")} className={`rounded-md px-3 py-1.5 ${role === "staff" ? "bg-white text-navy-800 shadow-sm" : "text-slate-500"}`}>실무 관리자</button>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`chip flex items-center gap-1.5 ${tab === t.id ? "chip-on" : "chip-off"}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
          <Link href="/admin/attendance" className="chip chip-off flex items-center gap-1.5"><ScanLine size={15} /> QR 출석 체크</Link>
        </div>

        {tab === "flags" && (
          <section className="card">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-navy-800">단계별 메뉴 노출 제어</h2>
                <p className="text-sm text-slate-500">협회 소개·회원 디렉토리·가입 안내는 항상 노출됩니다.</p>
              </div>
              {role === "super" && (
                <div className="flex gap-2">
                  <button onClick={() => { setAllFlags(DEFAULT_FLAGS); log("기능 일괄 설정: 1단계 기본값"); }} className="btn-outline py-1.5 text-xs">1단계 기본값</button>
                  <button onClick={() => { setAllFlags(ALL_ON); log("기능 일괄 설정: 전체 활성화"); }} className="btn-primary py-1.5 text-xs">전체 켜기 (데모)</button>
                </div>
              )}
            </div>
            {role !== "super" && <p className="mb-3 rounded-lg bg-gold-50 p-3 text-sm text-gold-600">메뉴 활성화는 슈퍼 관리자만 변경할 수 있습니다.</p>}
            {[1, 2, 3].map((phase) => (
              <div key={phase} className="mb-4">
                <p className="mb-2 text-xs font-bold text-slate-500">{phase}단계</p>
                <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                  {FLAG_META.filter((f) => f.phase === phase).map((f) => (
                    <li key={f.key} className="flex items-center justify-between gap-3 px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{f.label}</p>
                        <p className="text-xs text-slate-500">{f.description}</p>
                      </div>
                      <button
                        role="switch"
                        aria-checked={flags[f.key]}
                        aria-label={f.label}
                        disabled={role !== "super"}
                        onClick={() => {
                          const v = !flags[f.key];
                          setFlag(f.key, v);
                          log(`기능 ${v ? "활성화" : "비활성화"}: ${f.label}`);
                        }}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 ${flags[f.key] ? "bg-navy-800" : "bg-slate-300"}`}
                      >
                        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${flags[f.key] ? "left-[22px]" : "left-0.5"}`} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {tab === "members" && (
          <section className="card p-0">
            <p className="border-b border-slate-100 px-5 py-3 font-bold text-navy-800">입회 신청 대기 ({pending.length})</p>
            {pending.length === 0 && <p className="px-5 py-8 text-center text-sm text-slate-500">대기 중인 신청이 없습니다.</p>}
            <ul className="divide-y divide-slate-100">
              {pending.map((p) => (
                <li key={p.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">{p.company} <span className="text-sm font-normal text-slate-500">· 대표 {p.ceo}</span></p>
                    <p className="text-xs text-slate-500">{p.industry} · {p.region} · 신청일 {p.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setPending((l) => l.filter((x) => x.id !== p.id)); log(`입회 반려: ${p.company}`); toast("반려 처리했습니다."); }} className="btn-outline py-1.5 text-xs"><X size={14} /> 반려</button>
                    <button onClick={() => { setPending((l) => l.filter((x) => x.id !== p.id)); log(`입회 승인: ${p.company}`); toast(`${p.company} 승인 완료. 회원번호가 발급됩니다.`); }} className="btn-primary py-1.5 text-xs"><Check size={14} /> 승인</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tab === "groupbuy" && (
          <section className="card">
            <h2 className="mb-4 font-bold text-navy-800">새 공동구매 등록</h2>
            <form
              className="grid gap-3 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                const title = String(new FormData(e.currentTarget).get("title"));
                log(`공동구매 등록: ${title}`);
                toast("공동구매가 등록되었습니다. (데모: 저장되지 않음)");
                e.currentTarget.reset();
              }}
            >
              <div className="sm:col-span-2"><Field label="제목"><input name="title" required className="input" /></Field></div>
              <Field label="분류"><select className="input"><option>식자재</option><option>포장재</option><option>사무/매장 소모품</option><option>산업 원부자재</option></select></Field>
              <Field label="공급처"><input className="input" /></Field>
              <Field label="목표 수량"><input type="number" min={1} required className="input" /></Field>
              <Field label="단위"><input className="input" placeholder="박스, 세트 등" /></Field>
              <Field label="마감일"><input type="datetime-local" required className="input" /></Field>
              <Field label="단가 안내"><input className="input" placeholder="예: 시중가 대비 약 10% 절감" /></Field>
              <div className="sm:col-span-2"><Field label="설명"><textarea rows={3} className="input" /></Field></div>
              <button type="submit" className="btn-primary sm:col-span-2">등록</button>
            </form>
          </section>
        )}

        {tab === "logs" && (
          <section className="card p-0">
            <p className="border-b border-slate-100 px-5 py-3 font-bold text-navy-800">주요 콘텐츠 작성·수정 로그</p>
            <ul className="divide-y divide-slate-100">
              {logs.map((l, i) => (
                <li key={i} className="flex flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center sm:gap-4">
                  <span className="w-36 shrink-0 font-mono text-xs text-slate-400">{l.at}</span>
                  <Badge tone={l.who.includes("슈퍼") ? "gold" : "navy"}>{l.who}</Badge>
                  <span className="text-slate-700">{l.action}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
