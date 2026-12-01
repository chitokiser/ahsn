"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Gift, MapPin, ScanLine, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, FlagGate, PageHeader, ProgressBar, SectionTitle } from "@/components/ui";
import { CLUBS, EVENTS, FAMILY_NEWS, MEMBERS } from "@/lib/data";

export default function CommunityPage() {
  const { toast, user } = useApp();
  const [joined, setJoined] = useState<string[]>([]);
  const [clubJoined, setClubJoined] = useState<string[]>([]);
  const [kind, setKind] = useState<"전체" | "지역" | "업종" | "취미">("전체");

  const fmt = (iso: string) => {
    const d = new Date(iso);
    return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };

  return (
    <>
      <PageHeader eyebrow="NETWORKING" title="친목 · 소모임" desc="신뢰가 쌓이는 만남. 행사 참석부터 지역·취미 모임까지." />
      <div className="container-page py-10">
        <FlagGate flag="community" label="친목·소모임">
          <div className="space-y-14">
            <section>
              <SectionTitle title="행사 일정 및 참석 신청" action={<Link href="/admin/attendance" className="flex items-center gap-1 text-sm font-semibold text-navy-700 hover:underline"><ScanLine size={16} /> 운영진 QR 출석</Link>} />
              <div className="grid gap-4 md:grid-cols-2">
                {EVENTS.map((e) => {
                  const isJoined = joined.includes(e.id);
                  return (
                    <article key={e.id} className="card">
                      <Badge tone={e.type === "정기총회" ? "red" : e.type === "송년회" ? "gold" : "navy"}>{e.type}</Badge>
                      <h3 className="mt-2 font-bold text-navy-800">{e.title}</h3>
                      <p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><CalendarDays size={14} /> {fmt(e.date)}</p>
                      <p className="flex items-center gap-1 text-sm text-slate-600"><MapPin size={14} /> {e.place}</p>
                      <div className="mt-3"><ProgressBar value={e.registered + (isJoined ? 1 : 0)} max={e.capacity} /></div>
                      <button
                        onClick={() => {
                          if (!user) return toast("로그인 후 신청할 수 있습니다.");
                          setJoined((j) => (isJoined ? j.filter((x) => x !== e.id) : [...j, e.id]));
                          toast(isJoined ? "참석 신청을 취소했습니다." : "참석 신청 완료! 당일 회원증 QR로 출석 체크됩니다.");
                        }}
                        className={`mt-4 w-full ${isJoined ? "btn-outline" : "btn-primary"}`}
                      >
                        {isJoined ? "신청 완료 (취소하기)" : "원클릭 참석 신청"}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>

            <section>
              <SectionTitle title="지역 · 업종 · 취미 소모임" />
              <div className="mb-4 flex gap-2">
                {(["전체", "지역", "업종", "취미"] as const).map((k) => (
                  <button key={k} onClick={() => setKind(k)} className={`chip ${kind === k ? "chip-on" : "chip-off"}`}>{k}</button>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {CLUBS.filter((c) => kind === "전체" || c.kind === kind).map((c) => {
                  const j = clubJoined.includes(c.id);
                  return (
                    <div key={c.id} className="card flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700"><Users size={20} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-navy-800">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.kind} · {c.members + (j ? 1 : 0)}명 · {c.schedule}</p>
                      </div>
                      <button
                        onClick={() => {
                          setClubJoined((s) => (j ? s.filter((x) => x !== c.id) : [...s, c.id]));
                          toast(j ? "가입 신청을 취소했습니다." : "가입 신청을 보냈습니다. 모임장이 승인합니다.");
                        }}
                        className={`shrink-0 rounded-md px-2.5 py-1.5 text-xs font-semibold ${j ? "bg-slate-100 text-slate-500" : "bg-gold-500 text-navy-900"}`}
                      >
                        {j ? "신청됨" : "가입"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="grid gap-6 md:grid-cols-2">
              <div>
                <SectionTitle title="신규 회원 90일 온보딩" desc="임원·멘토와 1:1 매칭으로 빠르게 적응하세요." />
                <ul className="space-y-2">
                  {MEMBERS.filter((m) => m.isNew).map((m, i) => (
                    <li key={m.id} className="card flex items-center justify-between py-3">
                      <span>
                        <Badge tone="green">WELCOME</Badge>
                        <span className="ml-2 font-semibold text-navy-800">{m.name}</span>
                        <span className="ml-1 text-xs text-slate-500">{m.industry}</span>
                      </span>
                      <span className="text-xs text-slate-500">멘토: {["김정훈", "이상민", "오세진"][i % 3]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionTitle title="경조사 알림" />
                <ul className="card divide-y divide-slate-100 p-0">
                  {FAMILY_NEWS.map((f) => (
                    <li key={f.id} className="flex items-center gap-3 px-5 py-3.5">
                      <Gift size={16} className={f.kind === "조사" ? "text-slate-500" : "text-gold-600"} />
                      <span className="flex-1 text-sm text-slate-700"><b className="mr-1 text-navy-800">[{f.kind}]</b>{f.text}</span>
                      <span className="text-xs text-slate-400">{f.date.slice(5)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </FlagGate>
      </div>
    </>
  );
}
