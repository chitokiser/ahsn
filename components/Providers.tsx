"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_FLAGS, type FlagKey, type Flags } from "@/lib/flags";
import { DEMO_USER } from "@/lib/data";
import MembershipCardModal from "./MembershipCardModal";

type User = typeof DEMO_USER | null;

type AppState = {
  flags: Flags;
  setFlag: (k: FlagKey, v: boolean) => void;
  setAllFlags: (f: Flags) => void;
  user: User;
  login: () => void;
  logout: () => void;
  openCard: () => void;
  toast: (msg: string) => void;
};

const AppContext = createContext<AppState | null>(null);

const FLAG_KEY = "ahn.flags.v1";
const USER_KEY = "ahn.user.v1";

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
  const [cardOpen, setCardOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const f = safeGet<Flags>(FLAG_KEY);
    if (f) setFlags({ ...DEFAULT_FLAGS, ...f });
    const u = safeGet<typeof DEMO_USER>(USER_KEY);
    if (u) setUser(u);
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

  const login = useCallback(() => {
    setUser(DEMO_USER);
    safeSet(USER_KEY, DEMO_USER);
    toast(`${DEMO_USER.name} 대표님, 환영합니다.`);
  }, [toast]);

  const logout = useCallback(() => {
    setUser(null);
    safeSet(USER_KEY, null);
    toast("로그아웃되었습니다.");
  }, [toast]);

  const openCard = useCallback(() => setCardOpen(true), []);

  return (
    <AppContext.Provider value={{ flags, setFlag, setAllFlags, user, login, logout, openCard, toast }}>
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
