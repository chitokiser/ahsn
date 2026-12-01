"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BookOpen, Clock, ExternalLink, MapPin, Phone, Search, Share2, Store, X } from "lucide-react";
import { fetchWebzineArticles, markdownToHtml, merchantPayUrl, type WebzineArticle } from "@/lib/webzine";
import { useApp } from "@/components/Providers";
import Logo from "@/components/Logo";
import Mascot from "@/components/Mascot";

const FALLBACK_IMG = "/images/logo-full.png";

function Thumb({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  const [err, setErr] = useState(false);
  return (
    <img
      src={!src || err ? FALLBACK_IMG : src}
      alt={alt}
      loading="lazy"
      onError={() => setErr(true)}
      className={`${className || ""} ${!src || err ? "bg-white object-contain p-6" : "object-cover"}`}
    />
  );
}

export default function WebzineClient() {
  const { toast } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [articles, setArticles] = useState<WebzineArticle[] | null>(null);
  const [error, setError] = useState("");
  const [cat, setCat] = useState("전체");
  const [q, setQ] = useState("");
  const openId = params.get("article");

  useEffect(() => {
    fetchWebzineArticles()
      .then(setArticles)
      .catch(() => {
        setArticles([]);
        setError("매거진을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
      });
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    (articles || []).forEach((a) => a.category && set.add(a.category));
    return ["전체", ...Array.from(set)];
  }, [articles]);

  const filtered = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return (articles || []).filter((a) => {
      if (cat !== "전체" && a.category !== cat) return false;
      if (!kw) return true;
      return [a.title, a.subtitle, a.summary, a.content, a.merchantInfo?.name, a.merchantInfo?.region, ...(a.tags || [])]
        .filter(Boolean)
        .some((t) => String(t).toLowerCase().includes(kw));
    });
  }, [articles, cat, q]);

  const current = useMemo(() => (articles || []).find((a) => a.id === openId) || null, [articles, openId]);

  const openArticle = useCallback(
    (id: string) => router.push(`${pathname}?article=${encodeURIComponent(id)}`, { scroll: false }),
    [router, pathname]
  );
  const closeArticle = useCallback(() => router.push(pathname, { scroll: false }), [router, pathname]);

  useEffect(() => {
    if (!current) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeArticle();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [current, closeArticle]);

  async function share(a: WebzineArticle) {
    const url = `${window.location.origin}${pathname}?article=${encodeURIComponent(a.id)}`;
    try {
      if (navigator.share) await navigator.share({ title: a.title, text: a.summary || a.subtitle || "", url });
      else {
        await navigator.clipboard.writeText(url);
        toast("기사 링크를 복사했습니다.");
      }
    } catch {
      /* 공유 취소 */
    }
  }

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      {/* 매거진 헤더 (협회 BI) */}
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[32px] border-gold-500/10" />
        <div className="container-page relative flex items-center justify-between gap-6 py-10 md:py-12">
          <div className="min-w-0">
            <Logo variant="full-white" size={34} className="mb-4 hidden sm:block" />
            <p className="flex items-center gap-1.5 text-sm font-semibold text-gold-500">
              <BookOpen size={16} /> AHSN NORTHERN MAGAZINE
            </p>
            <h1 className="mt-1 text-2xl font-bold md:text-3xl">북부 한상 매거진</h1>
            <p className="mt-2 max-w-xl text-sm text-navy-100 md:text-base">
              하노이·북부 한상과 교민을 위한 K-라이프·비즈니스 이야기. 맛집·생활정보·베트남 뉴스를 한곳에서.
            </p>
          </div>
          <div className="hidden h-32 w-32 shrink-0 items-end justify-center overflow-hidden rounded-full bg-gradient-to-b from-gold-100 to-white ring-4 ring-gold-500/30 md:flex">
            <Mascot size={120} />
          </div>
        </div>
      </section>

      <div className="container-page py-6 md:py-8">
        {/* 검색 + 카테고리 */}
        <div className="mb-5 flex flex-col gap-3">
          <label className="relative block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="제목·업체·지역으로 검색"
              aria-label="매거진 검색"
            />
          </label>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  cat === c ? "border-navy-800 bg-navy-800 text-white" : "border-slate-300 bg-white text-slate-600 hover:border-navy-800"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {articles === null ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-64 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : error ? (
          <p className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-700">{error}</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center text-sm text-slate-500">
            {q ? `"${q}"에 맞는 기사가 없습니다.` : "이 분류에 등록된 기사가 아직 없습니다."}
          </div>
        ) : (
          <>
            <p className="mb-3 text-xs text-slate-500">{filtered.length}개의 기사</p>

            {/* 리드 기사 */}
            {lead && (
              <button onClick={() => openArticle(lead.id)} className="card mb-5 grid w-full overflow-hidden p-0 text-left shadow-sm transition-shadow hover:shadow-md md:grid-cols-2">
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[300px]">
                  <Thumb src={lead.thumbnailUrl} alt={lead.title} className="absolute inset-0 h-full w-full" />
                  <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-2.5 py-1 text-[11px] font-bold text-navy-900">FEATURED</span>
                </div>
                <div className="flex flex-col justify-center p-5 md:p-7">
                  <p className="text-xs font-semibold text-gold-600">{lead.category}</p>
                  <h2 className="mt-1 text-xl font-bold leading-snug text-navy-800 md:text-2xl">{lead.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{lead.summary || lead.subtitle}</p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    {lead.readTime && <span className="flex items-center gap-1"><Clock size={12} /> {lead.readTime}</span>}
                    {lead.author && <span>{lead.author}</span>}
                    {lead.merchantInfo?.name && <span className="flex items-center gap-1"><Store size={12} /> {lead.merchantInfo.name}</span>}
                  </p>
                </div>
              </button>
            )}

            {/* 기사 목록 */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <button key={a.id} onClick={() => openArticle(a.id)} className="card flex flex-col overflow-hidden p-0 text-left shadow-sm transition-shadow hover:shadow-md">
                  <div className="relative aspect-[16/10]">
                    <Thumb src={a.thumbnailUrl} alt={a.title} className="absolute inset-0 h-full w-full" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-semibold text-gold-600">{a.category}</p>
                    <h3 className="mt-1 line-clamp-2 font-bold leading-snug text-navy-800">{a.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">{a.summary || a.subtitle}</p>
                    <p className="mt-auto pt-3 text-xs text-slate-400">
                      {[a.readTime, a.dateStr].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          콘텐츠 제공: 베스트 매거진(BestClub) · 기사·업체 정보는 BestClub과 같은 데이터로 실시간 연동됩니다.
        </p>
      </div>

      {/* 기사 상세 */}
      {current && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 sm:items-center sm:p-4" onClick={closeArticle}>
          <article
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <Thumb src={current.thumbnailUrl} alt={current.title} className="absolute inset-0 h-full w-full" />
              <button onClick={closeArticle} className="absolute right-3 top-3 rounded-full bg-black/55 p-1.5 text-white hover:bg-black/70" aria-label="닫기">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 md:p-7">
              <p className="text-xs font-semibold text-gold-600">{current.category}</p>
              <h2 className="mt-1 text-xl font-bold leading-snug text-navy-800 md:text-2xl">{current.title}</h2>
              {current.subtitle && <p className="mt-1.5 text-sm text-slate-600">{current.subtitle}</p>}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                <span>{[current.author, current.dateStr, current.readTime].filter(Boolean).join(" · ")}</span>
                <button onClick={() => share(current)} className="flex items-center gap-1 rounded-md px-2 py-1 font-semibold text-navy-800 hover:bg-navy-50">
                  <Share2 size={14} /> 공유
                </button>
              </div>

              {(current.whyItMatters || current.impactOnExpats || current.actionRequired) && (
                <div className="mt-4 grid gap-2 rounded-xl bg-navy-50 p-4 text-sm">
                  {current.whyItMatters && <p><b className="text-navy-800">왜 중요한가</b> — {current.whyItMatters}</p>}
                  {current.impactOnExpats && <p><b className="text-navy-800">교민·기업 영향</b> — {current.impactOnExpats}</p>}
                  {current.actionRequired && <p><b className="text-navy-800">해야 할 일</b> — {current.actionRequired}</p>}
                </div>
              )}

              <div
                className="wz-body mt-5 text-[15px] leading-7 text-slate-700 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-navy-800 [&_h3]:mt-5 [&_h3]:font-bold [&_h3]:text-navy-800 [&_p]:mt-3"
                dangerouslySetInnerHTML={{ __html: markdownToHtml(current.content) }}
              />

              {current.merchantInfo?.name && (
                <div className="mt-6 rounded-xl border border-gold-500/40 bg-gold-50 p-4 text-sm">
                  <p className="flex items-center gap-1.5 font-bold text-navy-800">
                    <Store size={16} className="text-gold-600" /> {current.merchantInfo.name}
                    {current.merchantInfo.category && <span className="text-xs font-medium text-slate-500">· {current.merchantInfo.category}</span>}
                  </p>
                  <div className="mt-2 grid gap-1 text-slate-600">
                    {(current.merchantInfo.address || current.merchantInfo.region) && (
                      <p className="flex items-start gap-1.5"><MapPin size={14} className="mt-0.5 shrink-0" /> {current.merchantInfo.address || current.merchantInfo.region}</p>
                    )}
                    {current.merchantInfo.hours && <p className="flex items-center gap-1.5"><Clock size={14} /> {current.merchantInfo.hours}</p>}
                    {current.merchantInfo.signatureMenu && <p>대표 메뉴: {current.merchantInfo.signatureMenu}</p>}
                    {current.merchantInfo.benefit && <p className="font-semibold text-navy-800">{current.merchantInfo.benefit}</p>}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {current.merchantInfo.phone && (
                      <a href={`tel:${current.merchantInfo.phone.replace(/[^0-9+]/g, "")}`} className="btn-outline px-3 py-2 text-xs">
                        <Phone size={14} /> 전화
                      </a>
                    )}
                    {merchantPayUrl(current) && (
                      <a href={merchantPayUrl(current)!} target="_blank" rel="noopener" className="btn-primary px-3 py-2 text-xs">
                        BestClub 결제·혜택 <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      )}
    </>
  );
}
