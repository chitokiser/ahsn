"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { RefreshCw, ShieldCheck, X } from "lucide-react";
import { useApp } from "./Providers";
import Logo from "./Logo";

const ROTATE_SEC = 30;

// 동적 QR 토큰: 회원번호 + 30초 단위 타임슬롯.
// 운영 시에는 서버(Cloud Function 등)에서 HMAC 서명된 토큰을 발급해 위변조를 막습니다.
function makeToken(memberNo: string, slot: number) {
  return `AHN|${memberNo}|${slot}`;
}

export default function MembershipCardModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, login, flags } = useApp();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const slot = Math.floor(now / 1000 / ROTATE_SEC);
  const remain = ROTATE_SEC - (Math.floor(now / 1000) % ROTATE_SEC);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="모바일 회원증"
        className="w-full max-w-sm rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-navy-800">모바일 회원증</h2>
          <button onClick={onClose} className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="닫기">
            <X size={20} />
          </button>
        </div>

        {!flags.membershipCard ? (
          <p className="py-8 text-center text-sm text-slate-500">모바일 회원증 기능은 준비 중입니다.</p>
        ) : !user ? (
          <div className="py-6 text-center">
            <p className="mb-4 text-sm text-slate-600">회원증은 로그인한 정회원에게만 발급됩니다.</p>
            <button onClick={login} className="btn-primary w-full">
              로그인
            </button>
          </div>
        ) : !user.memberNo ? (
          <div className="py-6 text-center">
            <p className="text-sm font-semibold text-navy-800">{user.name}님, 로그인되었습니다.</p>
            <p className="mt-2 text-sm text-slate-600">모바일 회원증은 협회 정회원 승인 후 발급됩니다.</p>
            <a href="/join" className="btn-primary mt-4 inline-flex w-full justify-center">입회 신청하기</a>
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 p-5 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white"><Logo size={32} /></span>
                <div className="leading-tight">
                  <p className="text-[11px] text-gold-100">Asian Federation of Korean Businesses in Vietnam</p>
                  <p className="text-sm font-semibold">아시아한상 베트남총연합회 북부지부</p>
                </div>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-xl font-bold">{user.name}</p>
                  <p className="text-sm text-navy-100">
                    {user.company} · {user.title}
                  </p>
                </div>
                <span className="rounded-full bg-gold-500 px-2.5 py-1 text-xs font-bold text-navy-900">{user.grade}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-navy-100">회원번호</p>
                  <p className="font-mono font-semibold tracking-wide">{user.memberNo}</p>
                </div>
                <div>
                  <p className="text-navy-100">유효기간</p>
                  <p className="font-semibold">~ {user.validUntil}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col items-center">
              <div className="rounded-xl border border-slate-200 p-3">
                <QRCodeSVG value={makeToken(user.memberNo, slot)} size={168} fgColor="#0F2557" level="M" />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                <RefreshCw size={12} className="animate-spin [animation-duration:3s]" />
                {remain}초 후 새 QR로 갱신 (캡처 도용 방지)
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-navy-700">
                <ShieldCheck size={14} className="text-gold-600" />
                제휴 매장·행사장에서 이 화면을 제시하세요.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
