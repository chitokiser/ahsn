"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Download, LogIn, LogOut, Menu, QrCode, Settings, X } from "lucide-react";
import { useApp } from "./Providers";
import { usePwa } from "./PwaInstall";
import Logo from "./Logo";
import { NAV_ITEMS } from "./nav";

export default function Header() {
  const { flags, user, login, logout, openCard } = useApp();
  const pwa = usePwa();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = NAV_ITEMS.filter((n) => n.enabled(flags));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)} aria-label="홈">
          <Logo variant="full" size={44} className="hidden xl:block" />
          <Logo size={40} className="xl:hidden" />
          <span className="min-w-0 leading-tight xl:hidden">
            <span className="block truncate text-[15px] font-bold text-navy-800">아시아한상 북부지부</span>
            <span className="block truncate text-[10.5px] text-slate-500">Korean Businesses in Vietnam · Northern Chapter</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="주 메뉴">
          {items.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "bg-navy-50 text-navy-800" : "text-slate-600 hover:text-navy-800"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {pwa.canShowButton && (
            <button onClick={pwa.openInstall} className="hidden items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold text-navy-800 hover:bg-slate-50 md:flex" title="홈 화면·바탕화면에 앱으로 설치">
              <Download size={16} /> 앱 설치
            </button>
          )}
          {flags.membershipCard && (
            <button onClick={openCard} className="hidden items-center gap-1.5 rounded-md border border-gold-500 px-3 py-1.5 text-sm font-semibold text-gold-600 hover:bg-gold-50 sm:flex">
              <QrCode size={16} /> 회원증
            </button>
          )}
          {user ? (
            <button onClick={logout} title={`${user.email} · 로그아웃`} className="hidden max-w-[180px] items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 sm:flex">
              <LogOut size={16} className="shrink-0" /> <span className="truncate">{user.name}</span>
            </button>
          ) : (
            <button onClick={login} className="hidden items-center gap-1.5 rounded-md bg-navy-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-navy-700 sm:flex">
              <LogIn size={16} /> 로그인
            </button>
          )}
          <button className="rounded-md p-2 text-navy-800 hover:bg-slate-100 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="메뉴 열기" aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container-page grid gap-1 py-3" aria-label="모바일 메뉴">
            {items.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-[15px] font-medium text-navy-800 hover:bg-navy-50">
                {n.label}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-3 text-sm text-slate-500 hover:bg-slate-50">
              <Settings size={16} /> 관리자
            </Link>
            {pwa.canShowButton && (
              <button onClick={() => { setOpen(false); pwa.openInstall(); }} className="flex items-center gap-2 rounded-md px-3 py-3 text-left text-[15px] font-semibold text-navy-800 hover:bg-navy-50">
                <Download size={18} /> 앱 설치 (홈 화면에 추가)
              </button>
            )}
            <div className="mt-2 border-t border-slate-100 pt-3">
              {user ? (
                <button onClick={() => { logout(); setOpen(false); }} className="btn-outline w-full">로그아웃 ({user.name})</button>
              ) : (
                <button onClick={() => { login(); setOpen(false); }} className="btn-primary w-full">로그인 / 회원가입</button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
