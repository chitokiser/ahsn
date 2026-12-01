"use client";

import { useState } from "react";
import { PackageCheck, Plus, Truck } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, Countdown, Field, FlagGate, Modal, PageHeader, ProgressBar, SectionTitle } from "@/components/ui";
import { EXCHANGE_POSTS, GROUP_BUYS, type ExchangePost, type GroupBuy } from "@/lib/data";

const CATS = ["전체", "식자재", "포장재", "사무/매장 소모품", "산업 원부자재"] as const;

export default function GroupBuyPage() {
  const { toast, user } = useApp();
  const [buys, setBuys] = useState<GroupBuy[]>(GROUP_BUYS);
  const [cat, setCat] = useState<(typeof CATS)[number]>("전체");
  const [target, setTarget] = useState<GroupBuy | null>(null);

  const submit = (g: GroupBuy, qty: number) => {
    // 운영 시: Firestore `groupBuys/{id}/requests` 에 저장 + 사무국 웹훅 알림
    setBuys((prev) => prev.map((b) => (b.id === g.id ? { ...b, currentQty: b.currentQty + qty, participants: b.participants + 1 } : b)));
    setTarget(null);
    toast("참여 신청이 접수되었습니다. 사무국이 곧 연락드립니다.");
  };

  const list = buys.filter((b) => cat === "전체" || b.category === cat);

  return (
    <>
      <PageHeader eyebrow="GROUP BUY · RESOURCE SHARING" title="공동구매 · 자원공유" desc="결제 없이 수요만 모아 공급사·사무국과 연결하는 무재고 중개 방식입니다." />
      <div className="container-page space-y-14 py-10">
        <FlagGate flag="groupBuy" label="공동구매">
          <section>
            <SectionTitle title="공동구매 모집" desc="목표 수량을 채우면 공급사와 단가 협상 후 개별 연락드립니다." />
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
              {CATS.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`chip ${cat === c ? "chip-on" : "chip-off"}`}>{c}</button>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {list.map((g) => {
                const closed = g.status === "마감";
                return (
                  <article key={g.id} className={`card flex flex-col ${closed ? "opacity-70" : ""}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <Badge tone={g.status === "마감임박" ? "red" : closed ? "gray" : "gold"}>{g.status}</Badge>
                        <Badge>{g.category}</Badge>
                      </div>
                      <Countdown deadline={g.deadline} />
                    </div>
                    <h3 className="mt-3 text-[17px] font-bold text-navy-800">{g.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{g.description}</p>
                    <dl className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-3 text-xs">
                      <div><dt className="text-slate-500">공급처</dt><dd className="font-semibold text-slate-700">{g.supplier}</dd></div>
                      <div><dt className="text-slate-500">단위</dt><dd className="font-semibold text-slate-700">{g.unit}</dd></div>
                      <div className="col-span-2"><dt className="text-slate-500">단가 안내</dt><dd className="font-semibold text-gold-600">{g.unitPriceNote}</dd></div>
                    </dl>
                    <div className="mt-4"><ProgressBar value={g.currentQty} max={g.targetQty} /></div>
                    <p className="mt-1 text-xs text-slate-500">{g.participants}개 회원사 참여</p>
                    <button disabled={closed} onClick={() => setTarget(g)} className="btn-primary mt-4 w-full">
                      {closed ? "모집 마감" : "참여 신청 (희망 수량 입력)"}
                    </button>
                  </article>
                );
              })}
            </div>
            {!user && <p className="mt-3 text-xs text-slate-500">※ 정식 운영 시 참여 신청은 로그인 회원만 가능합니다.</p>}
          </section>
        </FlagGate>

        <FlagGate flag="exchange" label="구해요 / 드려요">
          <ExchangeBoard />
        </FlagGate>
      </div>

      <JoinModal target={target} onClose={() => setTarget(null)} onSubmit={submit} />
    </>
  );
}

function JoinModal({ target, onClose, onSubmit }: { target: GroupBuy | null; onClose: () => void; onSubmit: (g: GroupBuy, qty: number) => void }) {
  const { user } = useApp();
  const [qty, setQty] = useState(10);
  if (!target) return null;
  return (
    <Modal open onClose={onClose} title="공동구매 참여 신청">
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(target, qty);
        }}
      >
        <p className="rounded-lg bg-navy-50 p-3 text-sm font-semibold text-navy-800">{target.title}</p>
        <Field label={`희망 수량 (${target.unit})`}>
          <input type="number" min={1} required value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} className="input" />
        </Field>
        <Field label="회사명"><input required defaultValue={user?.company} className="input" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="담당자"><input required defaultValue={user?.name} className="input" /></Field>
          <Field label="연락처 (Zalo/전화)"><input required className="input" placeholder="09xx-xxx-xxx" /></Field>
        </div>
        <Field label="납품 희망지 / 메모"><textarea rows={2} className="input" placeholder="예: 박닌 옌퐁 공단, 월 2회 분할 납품" /></Field>
        <p className="text-xs text-slate-500">※ 결제는 진행되지 않습니다. 수요 취합 후 사무국이 공급사와 연결해 드립니다.</p>
        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="btn-outline flex-1">취소</button>
          <button type="submit" className="btn-primary flex-1">신청하기</button>
        </div>
      </form>
    </Modal>
  );
}

function ExchangeBoard() {
  const { toast } = useApp();
  const [posts, setPosts] = useState<ExchangePost[]>(EXCHANGE_POSTS);
  const [tab, setTab] = useState<"전체" | "구해요" | "드려요">("전체");
  const [open, setOpen] = useState(false);
  const list = posts.filter((p) => tab === "전체" || p.type === tab);

  return (
    <section>
      <SectionTitle
        title="구해요 / 드려요"
        desc="남는 창고·차량·설비 공유, 긴급 물량·거래처 매칭"
        action={<button onClick={() => setOpen(true)} className="btn-gold"><Plus size={16} /> 글쓰기</button>}
      />
      <div className="mb-3 flex gap-2">
        {(["전체", "구해요", "드려요"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`chip ${tab === t ? "chip-on" : "chip-off"}`}>{t}</button>
        ))}
      </div>
      <ul className="card divide-y divide-slate-100 p-0">
        {list.map((p) => (
          <li key={p.id} className="flex items-center gap-3 px-4 py-3.5 md:px-5">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${p.type === "구해요" ? "bg-red-50 text-accent-red" : "bg-emerald-50 text-emerald-700"}`}>
              {p.type === "구해요" ? <Truck size={16} /> : <PackageCheck size={16} />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                <span className={p.type === "구해요" ? "text-accent-red" : "text-emerald-700"}>[{p.type}]</span> {p.title}
              </p>
              <p className="text-xs text-slate-400">{p.category} · {p.region} · {p.author} · {p.date}</p>
            </div>
            <button onClick={() => toast(`${p.author}에 연결 요청을 보냈습니다.`)} className="shrink-0 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-navy-800 hover:border-navy-800">연결 요청</button>
          </li>
        ))}
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} title="구해요 / 드려요 글쓰기">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setPosts((prev) => [
              {
                id: `x${Date.now()}`,
                type: fd.get("type") as ExchangePost["type"],
                category: fd.get("category") as ExchangePost["category"],
                title: String(fd.get("title")),
                region: fd.get("region") as ExchangePost["region"],
                author: "내 회사",
                date: new Date().toISOString().slice(0, 10),
              },
              ...prev,
            ]);
            setOpen(false);
            toast("게시글이 등록되었습니다.");
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="구분"><select name="type" className="input"><option>구해요</option><option>드려요</option></select></Field>
            <Field label="분류"><select name="category" className="input"><option>창고</option><option>차량</option><option>설비/집기</option><option>거래처/물량</option></select></Field>
          </div>
          <Field label="지역"><select name="region" className="input"><option>하노이</option><option>박닌</option><option>하이퐁</option><option>타이응우옌</option><option>빈푹</option><option>하남</option></select></Field>
          <Field label="제목"><input name="title" required className="input" placeholder="예: 하이퐁 창고 100㎡ 2개월 임대" /></Field>
          <div className="flex gap-2 pt-1">
            <button type="button" onClick={() => setOpen(false)} className="btn-outline flex-1">취소</button>
            <button type="submit" className="btn-primary flex-1">등록</button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
