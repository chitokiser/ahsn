// 매거진(웹진) — BestClub 베스트 매거진과 같은 DB(Firestore `webzine_articles`)를 읽는다.
// 기사 작성·수정은 BestClub 관리자(/admin_webzine)에서 하고, 이 사이트는 읽기만 한다 (보안 규칙: 읽기 공개, 쓰기 관리자).

import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { getDb } from "./firebase";

export type WebzineArticle = {
  id: string;
  title: string;
  subtitle?: string;
  summary?: string;
  content?: string;
  category?: string;
  thumbnailUrl?: string;
  readTime?: string;
  author?: string;
  dateStr?: string;
  tags?: string[];
  whyItMatters?: string;
  impactOnExpats?: string;
  actionRequired?: string;
  merchantInfo?: {
    id?: string;
    name?: string;
    category?: string;
    region?: string;
    address?: string;
    phone?: string;
    hours?: string;
    signatureMenu?: string;
    benefit?: string;
    description?: string;
    qrUrl?: string;
  };
  createdAtMs: number;
};

const BESTCLUB_ORIGIN = "https://bestclubvn.netlify.app";

function toMs(v: unknown): number {
  if (!v) return 0;
  if (typeof v === "number") return v;
  const o = v as { seconds?: number; toMillis?: () => number };
  if (typeof o.toMillis === "function") return o.toMillis();
  if (typeof o.seconds === "number") return o.seconds * 1000;
  return 0;
}

export async function fetchWebzineArticles(max = 50): Promise<WebzineArticle[]> {
  const col = collection(getDb(), "webzine_articles");
  let snap;
  try {
    snap = await getDocs(query(col, orderBy("createdAt", "desc"), limit(max)));
  } catch {
    snap = await getDocs(col); // createdAt 색인이 없을 때
  }
  const list: WebzineArticle[] = [];
  snap.forEach((d) => {
    const x = d.data() as Record<string, unknown>;
    if (x.deleted === true) return;
    list.push({ ...(x as Omit<WebzineArticle, "id" | "createdAtMs">), id: d.id, title: String(x.title || ""), createdAtMs: toMs(x.createdAt) });
  });
  return list.sort((a, b) => b.createdAtMs - a.createdAtMs).slice(0, max);
}

// BestClub 결제 링크(상대 경로 /pay.html?...)를 절대 주소로
export function merchantPayUrl(a: WebzineArticle): string | null {
  const m = a.merchantInfo;
  if (!m) return null;
  const raw = m.qrUrl || (m.id ? `/pay.html?merchant=${encodeURIComponent(m.id)}` : "");
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${BESTCLUB_ORIGIN}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// 간단 마크다운 → HTML (BestClub 웹진과 같은 규칙). 먼저 HTML 을 이스케이프해 스크립트 삽입을 막는다.
export function markdownToHtml(md?: string): string {
  if (!md) return "";
  const html = escapeHtml(md)
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h2>$1</h2>")
    .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/gim, "<em>$1</em>");
  return html
    .split(/\n{2,}/)
    .map((p) => (p.startsWith("<h") ? p : `<p>${p.replace(/\n/g, "<br>")}</p>`))
    .join("");
}
