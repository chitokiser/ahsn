"use client";

import { useState } from "react";
import { Check, ExternalLink, Lock, QrCode, ShieldCheck, Ticket } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Badge, Field, FlagGate, Modal, PageHeader, SectionTitle } from "@/components/ui";
import { COUPONS } from "@/lib/data";

const ERP_URL = "https://besterp.netlify.app";

export default function MarketingErpPage() {
  const { user, openCard, login, toast } = useApp();
  const [saved, setSaved] = useState<string[]>([]);
  const [erpOpen, setErpOpen] = useState(false);

  return (
    <>
      <PageHeader eyebrow="CO-MARKETING · ERP" title="공동마케팅 · 무료 ERP 지원" desc="회원사끼리 단골이 되어 주고, 업무 도구는 무료로 지원합니다." />
      <div className="container-page space-y-14 py-10">
        <FlagGate flag="membershipCard" label="모바일 회원증">
          <section className="card flex flex-col items-start gap-5 bg-gradient-to-r from-navy-800 to-navy-700 text-white md:flex-row md:items-center">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-500"><QrCode size={34} /></span>
            <div className="flex-1">
              <h2 className="text-lg font-bold">모바일 회원증 (Digital Membership ID)</h2>
              <p className="text-sm text-navy-100">고유 회원번호·소속·유효기간과 30초마다 바뀌는 동적 QR. 제휴 매장 방문 시 제시하세요.</p>
            </div>
            {user ? (
              <button onClick={openCard} className="btn-gold">내 회원증 열기</button>
            ) : (
              <button onClick={login} className="btn-gold">로그인 후 발급</button>
            )}
          </section>
        </FlagGate>

        <FlagGate flag="coupons" label="회원사 할인 쿠폰북">
          <section>
            <SectionTitle title="회원사 단골 소개 & 할인 쿠폰" desc="다운로드한 쿠폰은 매장에서 회원증 QR과 함께 제시하면 사용 인증됩니다." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COUPONS.map((c) => {
                const has = saved.includes(c.id);
                return (
                  <article key={c.id} className="relative flex overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-gold-500 text-navy-900">
                      <Ticket size={22} />
                      <span className="mt-1 text-[10px] font-bold">{c.category}</span>
                    </div>
                    <div className="flex flex-1 flex-col border-l-2 border-dashed border-slate-200 p-4">
                      <p className="text-xs text-slate-500">{c.store}</p>
                      <p className="font-bold text-navy-800">{c.offer}</p>
                      <p className="mt-1 text-xs text-slate-500">{c.condition}</p>
                      <p className="text-[11px] text-slate-400">~ {c.validUntil}</p>
                      <button
                        disabled={has}
                        onClick={() => {
                          if (!user) return toast("로그인 후 다운로드할 수 있습니다.");
                          setSaved((s) => [...s, c.id]);
                          toast("쿠폰이 내 회원증에 저장되었습니다.");
                        }}
                        className={`mt-3 rounded-md py-1.5 text-xs font-semibold ${has ? "bg-emerald-50 text-emerald-700" : "bg-navy-800 text-white hover:bg-navy-700"}`}
                      >
                        {has ? <span className="inline-flex items-center gap-1"><Check size={12} /> 저장됨</span> : "쿠폰 다운로드"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </FlagGate>

        <FlagGate flag="erp" label="BestERP 연동 허브">
          <section>
            <SectionTitle title="BestERP 무료 연동 허브" desc="북부지부 회원사 전용 혜택" />
            <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
              <div className="card">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border-2 border-navy-800 p-4">
                    <Badge>모든 회원사</Badge>
                    <p className="mt-2 text-lg font-bold text-navy-800">Starter 무료</p>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      <li>· 매출·매입 기본 장부</li>
                      <li>· 재고 · 거래처 관리</li>
                      <li>· 모바일 사용</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border-2 border-gold-500 bg-gold-50 p-4">
                    <Badge tone="gold">정회원</Badge>
                    <p className="mt-2 text-lg font-bold text-navy-800">Pro 우대</p>
                    <ul className="mt-2 space-y-1 text-sm text-slate-600">
                      <li>· 급여·인사 모듈</li>
                      <li>· 다지점·다법인</li>
                      <li>· 도입 컨설팅 지원</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={() => setErpOpen(true)} className="btn-primary">회원 전용 우대 신청</button>
                  <a href={ERP_URL} target="_blank" rel="noreferrer" className="btn-outline">BestERP 둘러보기 <ExternalLink size={14} /></a>
                </div>
              </div>
              <div className="card border-emerald-200 bg-emerald-50/50">
                <p className="flex items-center gap-2 font-bold text-emerald-800"><ShieldCheck size={20} /> 기업 데이터 100% 독립 보관</p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  <li className="flex gap-2"><Lock size={14} className="mt-0.5 shrink-0 text-emerald-700" />각 회원사의 매출·급여·고객·원가 데이터는 회사별 독립 테넌트 DB에 격리됩니다.</li>
                  <li className="flex gap-2"><Lock size={14} className="mt-0.5 shrink-0 text-emerald-700" />협회 관리자 계정을 포함한 누구도 개별 회사의 ERP 내부 데이터를 조회할 수 없습니다.</li>
                  <li className="flex gap-2"><Lock size={14} className="mt-0.5 shrink-0 text-emerald-700" />협회 웹사이트에는 회원사가 공개 동의한 디렉토리 정보·공동구매 신청 수량·제휴 쿠폰만 저장됩니다.</li>
                </ul>
              </div>
            </div>
          </section>
        </FlagGate>
      </div>

      <Modal open={erpOpen} onClose={() => setErpOpen(false)} title="BestERP 회원 우대 신청">
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            setErpOpen(false);
            toast("신청되었습니다. 회원 전용 우대 코드를 이메일로 보내드립니다.");
          }}
        >
          <Field label="회사명"><input required defaultValue={user?.company} className="input" /></Field>
          <Field label="회원번호"><input defaultValue={user?.memberNo} className="input" placeholder="AHN-XXXX-XXXX" /></Field>
          <Field label="신청 플랜"><select className="input"><option>Starter (무료)</option><option>Pro (정회원 우대)</option></select></Field>
          <Field label="이메일"><input type="email" required className="input" /></Field>
          <button type="submit" className="btn-primary w-full">신청하기</button>
        </form>
      </Modal>
    </>
  );
}
