"use client";

/**
 * PWA 하이브리드 설치
 * - 안드로이드 크롬·PC 크롬/엣지: 브라우저 설치 창(beforeinstallprompt)을 바로 띄운다.
 * - 아이폰·아이패드 사파리: 자동 설치가 불가능해 "공유 → 홈 화면에 추가" 안내를 보여준다.
 * - 잘로·카카오톡·페이스북 등 앱 안 브라우저: 설치가 안 되므로 크롬/사파리로 여는 방법을 안내한다.
 * - 이미 앱으로 실행 중이면 설치 버튼·배너를 숨긴다.
 */

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Copy, Download, ExternalLink, PlusSquare, Share, X } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type Platform = "android" | "ios" | "inapp-android" | "inapp-ios" | "desktop" | "other";

type PwaState = {
  installed: boolean; // 앱으로 실행 중
  canShowButton: boolean;
  openInstall: () => void;
};

const PwaContext = createContext<PwaState>({ installed: false, canShowButton: false, openInstall: () => {} });
export const usePwa = () => useContext(PwaContext);

const BANNER_KEY = "ahn.pwa.bannerDismissedAt";
const BANNER_SNOOZE_MS = 7 * 24 * 3600 * 1000;

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const inApp = /KAKAOTALK|Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\/|NAVER|DaumApps|wv\)/i.test(ua);
  if (inApp) return isIOS ? "inapp-ios" : "inapp-android";
  if (isIOS) return "ios";
  if (isAndroid) return "android";
  if (/Windows|Macintosh|Linux|CrOS/i.test(ua)) return "desktop";
  return "other";
}

function isStandalone() {
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [platform, setPlatform] = useState<Platform>("other");
  const [guideOpen, setGuideOpen] = useState(false);
  const [banner, setBanner] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlatform(detectPlatform());
    setInstalled(isStandalone());

    // 서비스 워커 등록 (운영 빌드에서만)
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setBanner(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // 모바일 첫 방문 몇 초 뒤 설치 배너 (닫으면 7일간 안 보임)
  useEffect(() => {
    if (installed || !/android|ios|inapp/.test(platform)) return;
    let snoozed = false;
    try {
      const t = Number(localStorage.getItem(BANNER_KEY) || 0);
      snoozed = Date.now() - t < BANNER_SNOOZE_MS;
    } catch {
      /* 저장소 사용 불가 */
    }
    if (snoozed) return;
    const timer = window.setTimeout(() => setBanner(true), 4000);
    return () => window.clearTimeout(timer);
  }, [installed, platform]);

  const dismissBanner = useCallback(() => {
    setBanner(false);
    try {
      localStorage.setItem(BANNER_KEY, String(Date.now()));
    } catch {
      /* 무시 */
    }
  }, []);

  const openInstall = useCallback(async () => {
    setBanner(false);
    if (deferred) {
      try {
        await deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice.outcome === "accepted") setInstalled(true);
      } finally {
        setDeferred(null); // 한 번 쓴 설치 창은 다시 못 씀
      }
      return;
    }
    setGuideOpen(true);
  }, [deferred]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* 무시 */
    }
  }, []);

  const chromeIntent = () => {
    const u = new URL(window.location.href);
    return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u.href)};end`;
  };

  const canShowButton = !installed;

  return (
    <PwaContext.Provider value={{ installed, canShowButton, openInstall }}>
      {children}

      {/* 모바일 설치 배너 (하단 탭 바 위) */}
      {banner && !installed && (
        <div className="fixed inset-x-3 bottom-[76px] z-[55] flex items-center gap-3 rounded-2xl bg-navy-900 p-3 text-white shadow-2xl lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" className="h-11 w-11 shrink-0 rounded-xl bg-white" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-sm font-bold">한상 북부 앱 설치</p>
            <p className="truncate text-xs text-navy-100">홈 화면에서 바로 열고, 회원증도 빠르게</p>
          </div>
          <button onClick={openInstall} className="shrink-0 rounded-lg bg-gold-500 px-3 py-2 text-xs font-bold text-navy-900">설치</button>
          <button onClick={dismissBanner} className="shrink-0 p-1 text-navy-100" aria-label="닫기"><X size={18} /></button>
        </div>
      )}

      {/* 설치 안내 (아이폰·앱 안 브라우저·기타) */}
      {guideOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 sm:items-center sm:p-4" onClick={() => setGuideOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="앱 설치 안내" className="w-full max-w-sm rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-navy-800"><Download size={18} /> 앱으로 설치하기</h2>
              <button onClick={() => setGuideOpen(false)} className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100" aria-label="닫기"><X size={20} /></button>
            </div>

            {platform === "ios" && (
              <ol className="grid gap-3 text-sm text-slate-700">
                <li className="leading-6"><b className="text-navy-800">1.</b> 사파리 아래쪽(아이패드는 위쪽)의 <Share size={15} className="inline -mt-1 text-blue-600" /> <b>공유</b> 버튼을 누릅니다.</li>
                <li className="leading-6"><b className="text-navy-800">2.</b> 목록을 내려 <PlusSquare size={15} className="inline -mt-1" /> <b>홈 화면에 추가</b>를 누릅니다.</li>
                <li className="leading-6"><b className="text-navy-800">3.</b> 오른쪽 위 <b>추가</b>를 누르면 홈 화면에 앱 아이콘이 생깁니다.</li>
                <li className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-500">크롬 등 다른 앱이 아니라 <b>사파리</b>에서 열어야 설치할 수 있습니다.</li>
              </ol>
            )}

            {(platform === "inapp-android" || platform === "inapp-ios") && (
              <div className="grid gap-3 text-sm text-slate-700">
                <p>잘로·카카오톡 같은 <b>앱 안의 브라우저에서는 설치할 수 없습니다.</b> {platform === "inapp-ios" ? "사파리" : "크롬"}로 열어 주세요.</p>
                {platform === "inapp-android" ? (
                  <a href={chromeIntent()} className="btn-primary w-full"><ExternalLink size={16} /> 크롬으로 열기</a>
                ) : (
                  <p className="rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">오른쪽 위(또는 아래) <b>⋯ / 공유</b> 메뉴에서 <b>Safari로 열기</b>(기본 브라우저로 열기)를 누르세요.</p>
                )}
                <button onClick={copyLink} className="btn-outline w-full"><Copy size={16} /> {copied ? "링크를 복사했습니다" : "주소 복사 (브라우저에 붙여넣기)"}</button>
              </div>
            )}

            {(platform === "android" || platform === "desktop" || platform === "other") && (
              <div className="grid gap-2 text-sm text-slate-700">
                <p>브라우저 메뉴에서 설치할 수 있습니다.</p>
                <ul className="grid gap-1.5 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                  <li>• <b>크롬(안드로이드)</b>: 오른쪽 위 ⋮ → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b></li>
                  <li>• <b>삼성 인터넷</b>: 아래 ≡ → <b>현재 페이지 추가 → 홈 화면</b></li>
                  <li>• <b>PC 크롬·엣지</b>: 주소창 오른쪽의 설치(⊕) 아이콘</li>
                </ul>
                <p className="text-xs text-slate-500">이미 설치했다면 홈 화면(또는 바탕화면)의 &quot;한상 북부&quot; 아이콘으로 여세요.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}
