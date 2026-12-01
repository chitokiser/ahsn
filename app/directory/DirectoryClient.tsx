"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BadgePercent, Mail, MapPin, MessageCircle, Phone, Search } from "lucide-react";
import { Badge } from "@/components/ui";
import { INDUSTRIES, MEMBERS, REGIONS, type Industry, type Member, type Region } from "@/lib/data";

export default function DirectoryClient() {
  const params = useSearchParams();
  const initialIndustry = params.get("industry") as Industry | null;
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState<Industry | "전체">(initialIndustry && INDUSTRIES.includes(initialIndustry) ? initialIndustry : "전체");
  const [region, setRegion] = useState<Region | "전체">("전체");
  const [benefitOnly, setBenefitOnly] = useState(false);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return MEMBERS.filter(
      (m) =>
        (industry === "전체" || m.industry === industry) &&
        (region === "전체" || m.region === region) &&
        (!benefitOnly || m.hasBenefit) &&
        (!kw || [m.name, m.nameVi, m.ceo, m.items].join(" ").toLowerCase().includes(kw)),
    );
  }, [q, industry, region, benefitOnly]);

  return (
    <div className="container-page py-8">
      <div className="card space-y-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-10" placeholder="회사명, 대표자, 취급 품목으로 검색" value={q} onChange={(e) => setQ(e.target.value)} aria-label="회원사 검색" />
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold text-slate-500">지역</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(["전체", ...REGIONS] as const).map((r) => (
              <button key={r} onClick={() => setRegion(r)} className={`chip ${region === r ? "chip-on" : "chip-off"}`}>{r}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold text-slate-500">업종</p>
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap">
            {(["전체", ...INDUSTRIES] as const).map((i) => (
              <button key={i} onClick={() => setIndustry(i)} className={`chip ${industry === i ? "chip-on" : "chip-off"}`}>{i}</button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={benefitOnly} onChange={(e) => setBenefitOnly(e.target.checked)} className="h-4 w-4 accent-[#0F2557]" />
          제휴 혜택 제공 회원사만 보기
        </label>
      </div>

      <p className="mt-6 text-sm text-slate-500"><b className="text-navy-800">{list.length}</b>개 회원사</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => <MemberCard key={m.id} m={m} />)}
      </div>
      {list.length === 0 && <p className="card mt-3 text-center text-sm text-slate-500">조건에 맞는 회원사가 없습니다. 필터를 바꿔 보세요.</p>}
    </div>
  );
}

function MemberCard({ m }: { m: Member }) {
  const initials = m.name.replace(/\s/g, "").slice(0, 2);
  return (
    <article className="card flex flex-col">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white" style={{ background: m.logoColor }} aria-hidden>
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-navy-800">{m.name}</h3>
          {m.nameVi && <p className="truncate text-xs text-slate-400">{m.nameVi}</p>}
          <p className="text-xs text-slate-500">대표 {m.ceo}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge>{m.industry}</Badge>
        <Badge tone="gray">{m.region}</Badge>
        {m.hasBenefit && <Badge tone="gold"><BadgePercent size={11} className="mr-0.5" />제휴 혜택</Badge>}
        {m.isNew && <Badge tone="green">신규</Badge>}
      </div>
      <p className="mt-3 flex-1 text-sm text-slate-600">{m.items}</p>
      <p className="mt-2 flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} /> {m.region} {m.address}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
        <a href={`https://zalo.me/${m.zalo.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1 rounded-md bg-[#0068FF]/10 py-2 text-xs font-semibold text-[#0068FF]"><MessageCircle size={14} />Zalo</a>
        <a href={`tel:${m.phone.replace(/[^\d+]/g, "")}`} className="flex items-center justify-center gap-1 rounded-md bg-navy-50 py-2 text-xs font-semibold text-navy-800"><Phone size={14} />전화</a>
        <a href={`mailto:${m.email}`} className="flex items-center justify-center gap-1 rounded-md bg-slate-100 py-2 text-xs font-semibold text-slate-700"><Mail size={14} />메일</a>
      </div>
    </article>
  );
}
