"use client";

import { useState } from "react";
import { BadgePercent, EyeOff, MessageSquare, Plus } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, Field, FlagGate, Modal, PageHeader, SectionTitle } from "@/components/ui";
import { BENEFITS, BRIEFINGS, QNAS, type Benefit, type QnA } from "@/lib/data";

export default function BenefitsPage() {
  const { toast, user } = useApp();
  const [target, setTarget] = useState<Benefit | null>(null);
  const [field, setField] = useState<string>("전체");
  const fields = ["전체", ...Array.from(new Set(BENEFITS.map((b) => b.field)))];

  return (
    <>
      <PageHeader eyebrow="BENEFITS · BRIEFING" title="단체 우대 · 정보공유" desc="협회의 협상력으로 얻은 회원 전용 조건과, 실무에 바로 쓰는 현지 법규 정보를 모았습니다." />
      <div className="container-page space-y-14 py-10">
        <FlagGate flag="benefits" label="단체 우대 제휴관">
          <section>
            <SectionTitle title="단체 우대 제휴관" desc="상세 우대 단가표는 로그인한 회원에게만 공개됩니다." />
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
              {fields.map((f) => (
                <button key={f} onClick={() => setField(f)} className={`chip ${field === f ? "chip-on" : "chip-off"}`}>{f}</button>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.filter((b) => field === "전체" || b.field === field).map((b) => (
                <article key={b.id} className="card flex flex-col">
                  <div className="flex items-center justify-between">
                    <Badge>{b.field}</Badge>
                    <BadgePercent size={18} className="text-gold-500" />
                  </div>
                  <h3 className="mt-3 font-bold text-navy-800">{b.headline}</h3>
                  <p className="text-xs text-slate-500">제휴사: {b.partner}</p>
                  <ul className={`mt-3 flex-1 space-y-1.5 text-sm text-slate-700 ${user ? "" : "select-none blur-[3px]"}`} aria-hidden={!user}>
                    {b.details.map((d) => <li key={d}>· {d}</li>)}
                  </ul>
                  {!user && <p className="mt-2 text-xs text-slate-500">로그인 후 우대 조건을 확인할 수 있습니다.</p>}
                  <button onClick={() => setTarget(b)} className="btn-primary mt-4 w-full">제휴 혜택 신청하기 (상담 연결)</button>
                </article>
              ))}
            </div>
          </section>
        </FlagGate>

        <FlagGate flag="briefing" label="법규·세무·비자 브리핑">
          <section id="briefing">
            <SectionTitle title="베트남 현지 법규·세무·비자 브리핑" desc="핵심만 요약했습니다. 실제 적용 전 전문가 확인을 권장합니다." />
            <div className="grid gap-4 md:grid-cols-2">
              {BRIEFINGS.map((r) => (
                <article key={r.id} className="card border-l-4 border-l-gold-500">
                  <div className="flex items-center justify-between">
                    <Badge tone="gold">{r.tag}</Badge>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                  <h3 className="mt-2 font-bold text-navy-800">{r.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{r.summary}</p>
                </article>
              ))}
            </div>
          </section>
          <QnABoard />
        </FlagGate>
      </div>

      <Modal open={!!target} onClose={() => setTarget(null)} title="제휴 혜택 상담 신청">
        {target && (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              setTarget(null);
              toast(`${target.partner} 상담 신청이 접수되었습니다.`);
            }}
          >
            <p className="rounded-lg bg-navy-50 p-3 text-sm font-semibold text-navy-800">{target.partner} · {target.headline}</p>
            <Field label="회사명"><input required defaultValue={user?.company} className="input" /></Field>
            <Field label="연락처"><input required className="input" placeholder="Zalo/전화" /></Field>
            <Field label="상담 희망 내용"><textarea rows={3} className="input" /></Field>
            <button type="submit" className="btn-primary w-full">상담 연결 요청</button>
          </form>
        )}
      </Modal>
    </>
  );
}

function QnABoard() {
  const { toast } = useApp();
  const [list, setList] = useState<QnA[]>(QNAS);
  const [open, setOpen] = useState(false);
  const [anon, setAnon] = useState(true);

  return (
    <section className="mt-10">
      <SectionTitle title="현장 고민 Q&A" desc="민감한 노무·세무 고민은 익명으로 질문할 수 있습니다." action={<button onClick={() => setOpen(true)} className="btn-gold"><Plus size={16} /> 질문하기</button>} />
      <ul className="card divide-y divide-slate-100 p-0">
        {list.map((q) => (
          <li key={q.id} className="flex items-center gap-3 px-5 py-3.5">
            <MessageSquare size={16} className="shrink-0 text-navy-600" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">{q.title}</p>
              <p className="flex items-center gap-1 text-xs text-slate-400">
                {q.anonymous && <EyeOff size={11} />} {q.author} · {q.date}
              </p>
            </div>
            <Badge tone={q.answers ? "navy" : "gray"}>답변 {q.answers}</Badge>
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="질문 작성">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const title = String(new FormData(e.currentTarget).get("title"));
            setList((p) => [{ id: `q${Date.now()}`, title, anonymous: anon, author: anon ? "익명" : "내 회사", answers: 0, date: new Date().toISOString().slice(0, 10) }, ...p]);
            setOpen(false);
            toast("질문이 등록되었습니다.");
          }}
        >
          <Field label="제목"><input name="title" required className="input" /></Field>
          <Field label="내용"><textarea rows={4} className="input" /></Field>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} className="h-4 w-4 accent-[#0F2557]" />
            익명으로 질문하기 (작성자 정보는 관리자에게도 표시되지 않음)
          </label>
          <button type="submit" className="btn-primary w-full">등록</button>
        </form>
      </Modal>
    </section>
  );
}
