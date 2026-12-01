// Firebase 연결 — BestClub(BestClubVN·BestERP)과 같은 Firebase 프로젝트(jumper-b15aa)를 쓴다.
// 같은 프로젝트라서 BestClub 계정으로 그대로 로그인되고, 나중에 DB를 붙일 때도 회원 uid 가 같다.
// 웹용 Firebase 설정값은 공개되어도 되는 값이다 (보안은 Firebase 보안 규칙과 승인 도메인으로 지킨다).
// 다른 프로젝트로 바꿀 때는 .env 의 NEXT_PUBLIC_FIREBASE_* 값을 넣으면 그 값이 우선한다.

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyD6oGXWcQIAa46ZiO6E9fBWOXqiNCAL4-c",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "jumper-b15aa.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "jumper-b15aa",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "jumper-b15aa.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "1051842479371",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:1051842479371:web:cd0dca2c1eab0e44b58e0e",
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

function getFirebaseApp(): FirebaseApp {
  if (!app) app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return app;
}

// Firestore (BestClub 과 같은 DB). 읽기 권한은 Firebase 보안 규칙이 정한다.
export function getDb(): Firestore {
  if (typeof window === "undefined") throw new Error("Firestore는 브라우저에서만 사용합니다.");
  if (!db) db = getFirestore(getFirebaseApp());
  return db;
}

// 브라우저에서만 초기화한다 (Next.js 서버 렌더링 중에는 만들지 않음).
export function getFirebaseAuth(): Auth {
  if (typeof window === "undefined") throw new Error("Firebase Auth는 브라우저에서만 사용할 수 있습니다.");
  if (!auth) auth = getAuth(getFirebaseApp());
  return auth;
}

// Firebase 오류 코드를 한국어 안내로 바꾼다.
export function authErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code || "";
  const map: Record<string, string> = {
    "auth/invalid-email": "이메일 형식이 올바르지 않습니다.",
    "auth/missing-password": "비밀번호를 입력해 주세요.",
    "auth/invalid-credential": "이메일 또는 비밀번호가 맞지 않습니다.",
    "auth/wrong-password": "이메일 또는 비밀번호가 맞지 않습니다.",
    "auth/user-not-found": "가입되지 않은 이메일입니다.",
    "auth/email-already-in-use": "이미 가입된 이메일입니다. 로그인해 주세요.",
    "auth/weak-password": "비밀번호는 6자 이상으로 정해 주세요.",
    "auth/too-many-requests": "시도가 너무 많습니다. 잠시 후 다시 해 주세요.",
    "auth/popup-closed-by-user": "로그인 창이 닫혔습니다. 다시 시도해 주세요.",
    "auth/cancelled-popup-request": "로그인 창이 닫혔습니다. 다시 시도해 주세요.",
    "auth/network-request-failed": "인터넷 연결을 확인해 주세요.",
    "auth/unauthorized-domain": "이 주소는 아직 로그인이 허용되지 않았습니다. 관리자에게 문의해 주세요. (Firebase 승인 도메인 등록 필요)",
    "auth/operation-not-allowed": "이 로그인 방식은 아직 켜져 있지 않습니다. 관리자에게 문의해 주세요.",
  };
  return map[code] || `로그인 중 오류가 발생했습니다.${code ? ` (${code})` : ""}`;
}
