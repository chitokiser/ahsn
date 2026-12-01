"use client";

import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { useApp } from "./Providers";
import type { FlagKey } from "@/lib/flags";

export function PageHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <section className="bg-navy-800 text-white">
      <div className="container-page py-10 md:py-14">
        <p className="text-sm font-semibold text-gold-500">{eyebrow}</p>
        <h1 className="mt-1 text-2xl font-bold md:text-3xl">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-sm text-navy-100 md:text-base">{desc}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ title, desc, action }: { title: string; desc?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy-800 md:text-xl">
          <span className="inline-block h-5 w-1 rounded bg-gold-500" />
          {title}
        </h2>
        {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const color = pct >= 100 ? "bg-slate-400" : pct >= 80 ? "bg-accent-red" : "bg-gold-500";
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-slate-500">
          {value.toLocaleString()} / {max.toLocaleString()}
        </span>
        <span className="font-bold text-navy-800">{pct}% 달성</span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Countdown({ deadline }: { deadline: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  if (now === null) return <span className="text-xs text-slate-400">마감 계산 중</span>;
  const diff = new Date(deadline).getTime() - now;
  if (diff <= 0) return <span className="text-xs font-semibold text-slate-400">마감됨</span>;
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const urgent = d < 3;
  return (
    <span className={`text-xs font-semibold ${urgent ? "text-accent-red" : "text-navy-700"}`}>
      D-{d} {h}시간 남음
    </span>
  );
}

export function Badge({ children, tone = "navy" }: { children: React.ReactNode; tone?: "navy" | "gold" | "red" | "gray" | "green" }) {
  const tones = {
    navy: "bg-navy-50 text-navy-700",
    gold: "bg-gold-50 text-gold-600",
    red: "bg-red-50 text-accent-red",
    gray: "bg-slate-100 text-slate-600",
    green: "bg-emerald-50 text-emerald-700",
  };
  return <span className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-semibold ${tones[tone]}`}>{children}</span>;
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="mb-4 text-base font-bold text-navy-800">{title}</h2>
        {children}
      </div>
    </div>
  );
}

/** 관리자 토글로 꺼진 기능 영역을 대체 표시 */
export function FlagGate({ flag, label, children }: { flag: FlagKey; label: string; children: React.ReactNode }) {
  const { flags } = useApp();
  if (flags[flag]) return <>{children}</>;
  return (
    <div className="card flex items-center gap-3 border-dashed bg-slate-50 text-sm text-slate-500">
      <Lock size={18} className="shrink-0 text-slate-400" />
      <span>
        <b className="text-slate-700">{label}</b> 메뉴는 순차 오픈 예정입니다. (관리자 설정에서 활성화)
      </span>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
