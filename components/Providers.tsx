"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { DEFAULT_FLAGS, type FlagKey, type Flags } from "@/lib/flags";
import { getFirebaseAuth } from "@/lib/firebase";
import MembershipCardModal from "./MembershipCardModal";

// 로그인 사용자 (Firebase Auth — BestClub 계정과 같은 계정).
// 협회 회원 정보(회사·직함·회원번호 등)는 DB 연결 후 채운다. 그 전에는 비어 있다.
export type AppUser = {
  uid: string;
  email: string;
  name: string;
  photoURL?: string;
  company?: string;
  title?: string;
  grade?: "정회원" | "준회원";
  memberNo?: string;
  validUntil?: string;
};
type User = AppUser | null;

type AppState = {
  flags: Flags;
  setFlag: (k: FlagKey, v: boolean) => void;
  setAllFlags: (f: Flags) => void;
  user: User;
  authReady: boolean;
  login: () => void;
  logout: () => void;
  openCard: () => void;
  toast: (msg: string) => void;
};

const AppContext = createContext<AppState | null>(null);

const FLAG_KEY = "ahn.flags.v1";

function safeGet<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function safeSet(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage 사용 불가 환경 무시 */
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [flags, setFlags] = useState<Flags>(DEFAULT_FLAGS);
  const [user, setUser] = useState<User>(null);
  const [authReady, setAuthReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const [cardOpen, setCardOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const f = safeGet<Flags>(FLAG_KEY);
    if (f) setFlags({ ...DEFAULT_FLAGS, ...f });
    // 예전 데모 로그인 저장값 정리
    safeSet("ahn.user.v1", null);
  }, []);

  // Firebase 로그인 상태를 따라간다 (새로고침해도 유지)
  useEffect(() => {
    let unsub = () => {};
    try {
      unsub = onAuthStateChanged(getFirebaseAuth(), (fbUser) => {
        setUser(
          fbUser
            ? {
                uid: fbUser.uid,
                email: fbUser.email || "",
                name: fbUser.displayName || (fbUser.email ? fbUser.email.split("@")[0] : "회원"),
                photoURL: fbUser.photoURL || undefined,
              }
            : null
        );
        setAuthReady(true);
      });
    } catch {
      setAuthReady(true);
    }
    return () => unsub();
  }, []);

  const setFlag = useCallback((k: FlagKey, v: boolean) => {
    setFlags((prev) => {
      const next = { ...prev, [k]: v };
      safeSet(FLAG_KEY, next);
      return next;
    });
  }, []);

  const setAllFlags = useCallback((f: Flags) => {
    setFlags(f);
    safeSet(FLAG_KEY, f);
  }, []);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // 로그인 화면으로 이동 (로그인 후 지금 보던 화면으로 돌아온다)
  const login = useCallback(() => {
    setCardOpen(false);
    const next = pathname && pathname !== "/login" ? `?next=${encodeURIComponent(pathname)}` : "";
    router.push(`/login${next}`);
  }, [pathname, router]);

  const logout = useCallback(async () => {
    try {
      await signOut(getFirebaseAuth());
      toast("로그아웃되었습니다.");
    } catch {
      toast("로그아웃 중 오류가 발생했습니다.");
    }
  }, [toast]);

  const openCard = useCallback(() => setCardOpen(true), []);

  return (
    <AppContext.Provider value={{ flags, setFlag, setAllFlags, user, authReady, login, logout, openCard, toast }}>
      {children}
      <MembershipCardModal open={cardOpen} onClose={() => setCardOpen(false)} />
      {toastMsg && (
        <div className="fixed left-1/2 top-20 z-[70] w-max max-w-[90vw] -translate-x-1/2 rounded-full bg-navy-900 px-5 py-2.5 text-center text-sm text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within Providers");
  return ctx;
}
