"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Home, QrCode, ShoppingCart, Users } from "lucide-react";
import { useApp } from "./Providers";

// 모바일 하단 탭 바 — 현장 대표님들이 한 손으로 핵심 기능에 접근
export default function BottomTabBar() {
  const { flags, openCard } = useApp();
  const pathname = usePathname();

  const tabs = [
    { href: "/", label: "홈", icon: Home, show: true },
    { href: "/directory", label: "회원사", icon: Building2, show: true },
    { href: "/group-buy", label: "공동구매", icon: ShoppingCart, show: flags.groupBuy || flags.exchange },
    { href: "/community", label: "모임", icon: Users, show: flags.community },
  ].filter((t) => t.show);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="하단 탭">
      <ul className="flex">
        {tabs.slice(0, 2).map((t) => (
          <Tab key={t.href} {...t} active={isActive(t.href)} />
        ))}
        {flags.membershipCard && (
          <li className="flex flex-1 justify-center">
            <button onClick={openCard} className="-mt-5 flex flex-col items-center" aria-label="모바일 회원증 열기">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-navy-800 text-gold-500 shadow-lg">
                <QrCode size={24} />
              </span>
              <span className="text-[11px] font-semibold text-navy-800">회원증</span>
            </button>
          </li>
        )}
        {tabs.slice(2).map((t) => (
          <Tab key={t.href} {...t} active={isActive(t.href)} />
        ))}
      </ul>
    </nav>
  );
}

function Tab({ href, label, icon: Icon, active }: { href: string; label: string; icon: typeof Home; active: boolean }) {
  return (
    <li className="flex-1">
      <Link href={href} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${active ? "font-semibold text-navy-800" : "text-slate-500"}`}>
        <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
        {label}
      </Link>
    </li>
  );
}
