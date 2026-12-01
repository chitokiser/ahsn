"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getRedirectResult,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  updateProfile,
} from "firebase/auth";
import { LogIn, Mail, UserPlus } from "lucide-react";
import { authErrorMessage, getFirebaseAuth } from "@/lib/firebase";
import { useApp } from "@/components/Providers";
import Mascot from "@/components/Mascot";

type Mode = "login" | "signup" | "reset";

// 다른 사이트로 튕기지 않도록 내부 경로만 허용
function safeNext(v: string | null) {
  return v && v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/login") ? v : "/";
}

export default function LoginClient() {
  const { user, authReady, toast } = useApp();
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  // 이미 로그인돼 있으면 원래 화면으로
  useEffect(() => {
    if (authReady && user) router.replace(next);
  }, [authReady, user, next, router]);

  // 모바일에서 리다이렉트 방식으로 Google 로그인한 뒤 돌아온 경우
  useEffect(() => {
    getRedirectResult(getFirebaseAuth()).catch((e) => setError(authErrorMessage(e)));
  }, []);

  const welcome = (n: string) => toast(`${n}님, 환영합니다.`);

  async function google() {
    setError("");
    setBusy(true);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" }); // 한 기기에 계정이 여러 개일 때 고르게 함
    try {
      const cred = await signInWithPopup(getFirebaseAuth(), provider);
      welcome(cred.user.displayName || cred.user.email || "회원");
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        // 팝업이 막힌 브라우저(일부 모바일·앱 내 브라우저)는 페이지 이동 방식으로 로그인
        await signInWithRedirect(getFirebaseAuth(), provider);
        return;
      }
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    const auth = getFirebaseAuth();
    try {
      if (mode === "login") {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        welcome(cred.user.displayName || cred.user.email || "회원");
      } else if (mode === "signup") {
        if (!name.trim()) throw Object.assign(new Error(""), { code: "custom/name" });
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: name.trim() });
        welcome(name.trim());
      } else {
        await sendPasswordResetEmail(auth, email.trim());
        setInfo("비밀번호 재설정 메일을 보냈습니다. 메일함(스팸함 포함)을 확인해 주세요.");
      }
    } catch (err) {
      const code = (err as { code?: string })?.code;
      setError(code === "custom/name" ? "이름을 입력해 주세요." : authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "login" ? "로그인" : mode === "signup" ? "회원가입" : "비밀번호 찾기";

  return (
    <div className="container-page flex justify-center py-10 md:py-16">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-32 w-32 items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-gold-100 to-white ring-4 ring-gold-500/30">
            <Mascot size={120} alt="마스코트 호랑이" />
          </div>
          <h1 className="mt-3 text-xl font-bold text-navy-800">{title}</h1>
          <p className="mt-1 text-xs text-slate-500">
            BestClub 계정으로도 로그인할 수 있습니다 (같은 계정 사용)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {mode !== "reset" && (
            <>
              <button
                type="button"
                onClick={google}
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
                </svg>
                Google로 계속하기
              </button>
              <div className="my-4 flex items-center gap-3 text-xs text-slate-400">
                <span className="h-px flex-1 bg-slate-200" /> 또는 이메일 <span className="h-px flex-1 bg-slate-200" />
              </div>
            </>
          )}

          <form onSubmit={submit} className="grid gap-3">
            {mode === "signup" && (
              <label className="grid gap-1 text-sm">
                <span className="font-medium text-slate-700">이름</span>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" autoComplete="name" />
              </label>
            )}
            <label className="grid gap-1 text-sm">
              <span className="font-medium text-slate-700">이메일</span>
              <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" autoComplete="email" />
            </label>
            {mode !== "reset" && (
              <label className="grid gap-1 text-sm">
                <span className="font-medium text-slate-700">비밀번호</span>
                <input
                  className="input"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "signup" ? "6자 이상" : ""}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                />
              </label>
            )}

            {error && <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
            {info && <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700">{info}</p>}

            <button type="submit" disabled={busy} className="btn-primary mt-1 flex w-full items-center justify-center gap-2 disabled:opacity-60">
              {mode === "login" ? <LogIn size={16} /> : mode === "signup" ? <UserPlus size={16} /> : <Mail size={16} />}
              {busy ? "처리 중…" : mode === "login" ? "이메일로 로그인" : mode === "signup" ? "가입하기" : "재설정 메일 보내기"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
            {mode === "login" ? (
              <>
                <button type="button" className="hover:text-navy-800" onClick={() => { setMode("signup"); setError(""); }}>
                  처음이신가요? <b className="text-navy-800">회원가입</b>
                </button>
                <button type="button" className="hover:text-navy-800" onClick={() => { setMode("reset"); setError(""); }}>
                  비밀번호 찾기
                </button>
              </>
            ) : (
              <button type="button" className="hover:text-navy-800" onClick={() => { setMode("login"); setError(""); setInfo(""); }}>
                ← 로그인으로 돌아가기
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          로그인은 계정 확인용입니다. 협회 정회원 등록은 <Link href="/join" className="font-semibold text-navy-800 underline">입회 신청</Link> 후 승인됩니다.
        </p>
      </div>
    </div>
  );
}
