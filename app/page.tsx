"use client";

import Link from "next/link";
import { ArrowRight, BadgePercent, CalendarDays, FileText, Megaphone, QrCode, ShoppingCart } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, Countdown, ProgressBar, SectionTitle } from "@/components/ui";
import Mascot from "@/components/Mascot";
import { EVENTS, GROUP_BUYS, INDUSTRIES, MEMBERS, NOTICES, REGIONS } from "@/lib/data";

export default function HomePage() {
  const { flags, openCard } = useApp();
  const activeBuys = GROUP_BUYS.filter((g) => g.status !== "마감");

  const quick = [
    { show: flags.groupBuy, href: "/group-buy", icon: ShoppingCart, title: "진행 중인 공동구매", desc: `${activeBuys.length}건 모집 중` },
    { show: flags.benefits, href: "/benefits", icon: BadgePercent, title: "단체 우대 혜택", desc: "물류·세무·보험·검진" },
    { show: flags.briefing, href: "/benefits#briefing", icon: FileText, title: "세무·비자 핵심 요약", desc: "이번 달 브리핑 4건" },
    { show: flags.membershipCard, onClick: openCard, icon: QrCode, title: "내 모바일 회원증", desc: "QR 제시로 혜택 적용" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-gold-500/10" />
        {/* 마스코트 (데스크톱: 오른쪽) */}
        <div className="pointer-events-none absolute bottom-8 right-[max(1.5rem,calc((100vw-1200px)/2))] hidden lg:block">
          <div className="flex h-[320px] w-[320px] items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-gold-100 to-white shadow-2xl ring-8 ring-gold-500/20">
            <Mascot size={300} />
          </div>
        </div>
        <div className="container-page relative py-14 md:py-20">
          <p className="text-sm font-semibold tracking-wide text-gold-500">ASIAN FEDERATION OF KOREAN BUSINESSES IN VIETNAM · NORTHERN CHAPTER</p>
          <h1 className="mt-3 max-w-2xl text-[28px] font-bold leading-snug md:text-[40px]">
            하노이·북부 한상 기업이
            <br />
            함께 성장하는 <span className="text-gold-500">실용 비즈니스 플랫폼</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-navy-100 md:text-base">
            정보 공유, 공동구매, 단체 우대, 공동마케팅, 친목까지. 하노이·박닌·하이퐁·타이응우옌 회원사가 매일 쓰는 협회 공간입니다.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/directory" className="btn-gold">
              회원사 디렉토리 찾기 <ArrowRight size={16} />
            </Link>
            <Link href="/join" className="btn-outline border-white/40 bg-transparent text-white hover:border-white">
              입회 안내
            </Link>
          </div>
          {/* 마스코트 (모바일·태블릿: 버튼 아래) */}
          <div className="mt-6 flex items-end gap-3 lg:hidden">
            <div className="flex h-28 w-28 shrink-0 items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-gold-100 to-white ring-4 ring-gold-500/30">
              <Mascot size={104} />
            </div>
            <p className="pb-2 text-sm font-semibold text-gold-100">함께 가요, 북부 한상!</p>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6 text-center">
            <div><dt className="text-xs text-navy-100">회원사</dt><dd className="text-2xl font-bold">{MEMBERS.length}</dd></div>
            <div><dt className="text-xs text-navy-100">업종</dt><dd className="text-2xl font-bold">{INDUSTRIES.length}</dd></div>
            <div><dt className="text-xs text-navy-100">거점 지역</dt><dd className="text-2xl font-bold">{REGIONS.length}</dd></div>
          </dl>
        </div>
      </section>

      {/* Quick access */}
      <section className="container-page -mt-6 relative z-10">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {quick.map((q) => {
            const inner = (
              <>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                  <q.icon size={20} />
                </span>
                <span className="mt-3 block text-[15px] font-bold text-navy-800">{q.title}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{q.show ? q.desc : "순차 오픈 예정"}</span>
              </>
            );
            const cls = `card block text-left shadow-sm transition-shadow ${q.show ? "hover:shadow-md" : "pointer-events-none [&>span]:opacity-40"}`;
            return q.href ? (
              <Link key={q.title} href={q.href} className={cls}>{inner}</Link>
            ) : (
              <button key={q.title} onClick={q.onClick} className={cls}>{inner}</button>
            );
          })}
        </div>
      </section>

      {/* Group buy preview */}
      {flags.groupBuy && (
        <section className="container-page mt-12">
          <SectionTitle title="진행 중인 공동구매" desc="결제 없이 수요만 모아 공급사와 연결합니다." action={<Link href="/group-buy" className="text-sm font-semibold text-navy-700 hover:underline">전체보기</Link>} />
          <div className="grid gap-4 md:grid-cols-3">
            {activeBuys.slice(0, 3).map((g) => (
              <Link key={g.id} href="/group-buy" className="card block hover:border-navy-600">
                <div className="flex items-center justify-between">
                  <Badge tone={g.status === "마감임박" ? "red" : "gold"}>{g.status}</Badge>
                  <Countdown deadline={g.deadline} />
                </div>
                <p className="mt-2 line-clamp-2 font-semibold text-navy-800">{g.title}</p>
                <p className="mt-1 text-xs text-slate-500">{g.category} · {g.supplier}</p>
                <div className="mt-4"><ProgressBar value={g.currentQty} max={g.targetQty} /></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Industries grid */}
      <section className="container-page mt-12">
        <SectionTitle title="15개 업종별 회원사" desc="업종을 눌러 회원사를 찾아보세요." />
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {INDUSTRIES.map((ind) => {
            const count = MEMBERS.filter((m) => m.industry === ind).length;
            return (
              <Link key={ind} href={`/directory?industry=${encodeURIComponent(ind)}`} className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-center hover:border-gold-500 hover:bg-gold-50">
                <span className="block text-[13px] font-semibold text-navy-800">{ind}</span>
                <span className="text-xs text-slate-500">{count}개사</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Notices + schedule */}
      <section className="container-page mt-12 grid gap-6 md:grid-cols-2">
        <div>
          <SectionTitle title="공지사항" action={<Link href="/about#media" className="text-sm font-semibold text-navy-700 hover:underline">더보기</Link>} />
          <ul className="card divide-y divide-slate-100 p-0">
            {NOTICES.map((n) => (
              <li key={n.id} className="flex items-center gap-3 px-5 py-3.5">
                {n.pinned ? <Megaphone size={16} className="shrink-0 text-accent-red" /> : <span className="w-4" />}
                <span className="flex-1 truncate text-sm text-slate-700">{n.title}</span>
                <span className="shrink-0 text-xs text-slate-400">{n.date.slice(5)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionTitle title="다가오는 모임·행사" action={flags.community ? <Link href="/community" className="text-sm font-semibold text-navy-700 hover:underline">신청하기</Link> : undefined} />
          <ul className="card divide-y divide-slate-100 p-0">
            {EVENTS.slice(0, 4).map((e) => {
              const d = new Date(e.date);
              return (
                <li key={e.id} className="flex items-center gap-4 px-5 py-3.5">
                  <span className="flex w-12 shrink-0 flex-col items-center rounded-md bg-navy-50 py-1 text-navy-800">
                    <span className="text-[10px]">{d.getMonth() + 1}월</span>
                    <span className="text-lg font-bold leading-none">{d.getDate()}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-700">{e.title}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-400"><CalendarDays size={12} /> {e.place}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* New members */}
      <section className="container-page mt-12">
        <SectionTitle title="새로 오신 회원사" desc="신규 회원 90일 온보딩 · 멘토 매칭 진행 중" />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {MEMBERS.filter((m) => m.isNew).map((m) => (
            <div key={m.id} className="card min-w-[220px] flex-1">
              <Badge tone="green">WELCOME</Badge>
              <p className="mt-2 font-bold text-navy-800">{m.name}</p>
              <p className="text-xs text-slate-500">{m.industry} · {m.region}</p>
              <p className="mt-2 line-clamp-1 text-sm text-slate-600">{m.items}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
