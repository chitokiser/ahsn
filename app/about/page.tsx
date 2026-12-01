import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, ImageIcon, Newspaper } from "lucide-react";
import { PageHeader, SectionTitle } from "@/components/ui";
import Logo from "@/components/Logo";
import { COMMITTEES, HISTORY, NOTICES, OFFICERS } from "@/lib/data";

export const metadata: Metadata = { title: "협회 소개" };

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="ABOUT" title="한상 소개" desc="아시아한상 베트남총연합회의 공식 구조를 잇는 북부 거점 지부입니다." />

      <div className="container-page space-y-14 py-10">
        {/* 인사말 */}
        <section id="greeting" className="grid gap-6 md:grid-cols-[220px_1fr]">
          <div className="card flex flex-col items-center justify-center text-center">
            <Logo size={110} />
            <p className="mt-3 text-sm font-bold text-navy-800">지부장 홍길동</p>
            <p className="text-xs text-slate-500">(인사말 작성자 정보 입력 예정)</p>
          </div>
          <div className="card">
            <SectionTitle title="지부장 인사말" />
            <div className="space-y-3 text-[15px] leading-relaxed text-slate-700">
              <p>하노이와 박닌, 하이퐁, 타이응우옌에서 땀 흘리는 회원사 여러분, 반갑습니다.</p>
              <p>북부지부는 회원사가 매일 들어와 실제로 도움을 받는 협회를 만들고자 합니다. 정보를 나누고, 함께 사서 비용을 줄이고, 단체의 힘으로 더 나은 조건을 얻고, 서로의 고객이 되어 주는 것이 우리 지부가 지향하는 실용입니다.</p>
              <p>신뢰를 바탕으로 한 네트워크 위에서, 북부의 한상 기업이 함께 성장할 수 있도록 성실히 뛰겠습니다.</p>
            </div>
          </div>
        </section>

        {/* 비전 / 연혁 */}
        <section id="vision" className="grid gap-6 md:grid-cols-2">
          <div className="card">
            <SectionTitle title="비전과 설립 취지" />
            <ul className="space-y-3 text-sm">
              {[
                ["정보 공유", "현지 법규·세무·비자 변화에 함께 대응"],
                ["구매력", "공동구매로 원가 절감, 유휴 자원 공유"],
                ["협상력", "단체 우대로 물류·금융·의료 비용 절감"],
                ["매출 증대", "회원사 간 단골 소개, 공동마케팅"],
                ["신뢰 네트워크", "지역·업종·취미 소모임과 신규 회원 온보딩"],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-3">
                  <span className="w-24 shrink-0 font-semibold text-gold-600">{k}</span>
                  <span className="text-slate-700">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <SectionTitle title="연혁" />
            <ol className="relative space-y-5 border-l-2 border-navy-100 pl-5">
              {HISTORY.map((h) => (
                <li key={h.year}>
                  <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-gold-500" />
                  <p className="text-sm font-bold text-navy-800">{h.year}</p>
                  <p className="text-sm text-slate-600">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 조직 및 규정 */}
        <section id="org">
          <SectionTitle title="조직 및 규정" desc="임원진 및 분과별 조직도" />
          <div className="card">
            <div className="flex flex-col items-center">
              <div className="rounded-lg bg-navy-800 px-6 py-3 text-center text-white">
                <p className="text-xs text-gold-500">{OFFICERS[0].role}</p>
                <p className="font-bold">{OFFICERS[0].name}</p>
              </div>
              <div className="h-5 w-px bg-slate-300" />
              <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-4">
                {OFFICERS.slice(1).map((o) => (
                  <div key={o.role} className="rounded-lg border border-navy-100 bg-navy-50 px-3 py-3 text-center">
                    <p className="text-xs text-navy-600">{o.role}</p>
                    <p className="font-bold text-navy-800">{o.name}</p>
                    <p className="text-xs text-slate-500">{o.company}</p>
                  </div>
                ))}
              </div>
              <div className="h-5 w-px bg-slate-300" />
              <div className="grid w-full grid-cols-2 gap-2 md:grid-cols-6">
                {COMMITTEES.map((c) => (
                  <div key={c.name} className="rounded-md border border-slate-200 px-2 py-2.5 text-center">
                    <p className="text-[13px] font-semibold text-slate-700">{c.name}</p>
                    <p className="text-xs text-slate-500">분과장 {c.lead}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <FileText className="text-navy-700" />
              <div>
                <p className="font-semibold text-navy-800">북부지부 정관</p>
                <p className="text-xs text-slate-500">PDF 파일을 public/docs/bylaws.pdf 에 넣으면 바로 열람·다운로드됩니다.</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a href="/docs/bylaws.pdf" target="_blank" className="btn-outline">뷰어로 보기</a>
              <a href="/docs/bylaws.pdf" download className="btn-primary"><Download size={16} /> 다운로드</a>
            </div>
          </div>
        </section>

        {/* 회원사 디렉토리 링크 */}
        <section className="card flex flex-col items-start justify-between gap-4 bg-navy-50 sm:flex-row sm:items-center">
          <div>
            <p className="font-bold text-navy-800">15개 업종 · 북부 6개 지역 회원사 디렉토리</p>
            <p className="text-sm text-slate-600">업종·지역 필터와 검색으로 협력 파트너를 찾아보세요.</p>
          </div>
          <Link href="/directory" className="btn-primary">디렉토리 바로가기</Link>
        </section>

        {/* 미디어 & 활동 */}
        <section id="media">
          <SectionTitle title="미디어 & 활동" desc="공지사항, 보도자료, 활동 갤러리" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-0">
              <p className="flex items-center gap-2 border-b border-slate-100 px-5 py-3 text-sm font-semibold text-navy-800"><Newspaper size={16} /> 공지·보도자료</p>
              <ul className="divide-y divide-slate-100">
                {NOTICES.map((n) => (
                  <li key={n.id} className="flex justify-between gap-3 px-5 py-3 text-sm">
                    <span className="truncate text-slate-700">{n.title}</span>
                    <span className="shrink-0 text-xs text-slate-400">{n.date}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-800"><ImageIcon size={16} /> 2026년 활동 갤러리</p>
              <div className="grid grid-cols-3 gap-2">
                {["11월 브런치", "10월 세미나", "9월 골프회", "8월 공단 방문", "7월 총회", "6월 봉사"].map((t, i) => (
                  <div key={t} className="flex aspect-square items-end rounded-md p-2 text-[11px] font-semibold text-white" style={{ background: i % 2 ? "#14306A" : "#1A3A7C" }}>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
