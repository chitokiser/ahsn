import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-900 pb-24 pt-10 text-navy-100 lg:pb-10">
      <div className="container-page grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo size={36} />
            <p className="font-bold text-white">아시아한상 베트남총연합회 북부지부</p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-100/80">
            하노이·박닌·하이퐁·타이응우옌 한상 기업이 함께 성장하는 실용 비즈니스 플랫폼
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold text-gold-500">사무국</p>
          <p>하노이시 남뜨리엠군 미딩 (주소 입력 예정)</p>
          <p>Tel. 024-0000-0000 · Zalo 0900-000-000</p>
          <p>secretariat@hansang-north.vn</p>
        </div>
        <div className="flex flex-wrap content-start gap-x-4 gap-y-2 text-sm">
          <Link href="/about" className="hover:text-white">협회 소개</Link>
          <Link href="/join" className="hover:text-white">입회 신청</Link>
          <a href="https://hansangvietnam.com" target="_blank" rel="noreferrer" className="hover:text-white">남부지부 홈페이지</a>
          <a href="https://besterp.netlify.app" target="_blank" rel="noreferrer" className="hover:text-white">BestERP</a>
          <Link href="/admin" className="hover:text-white">관리자</Link>
        </div>
      </div>
      <p className="container-page mt-8 border-t border-white/10 pt-5 text-xs text-navy-100/60">
        © 2026 Asian Federation of Korean Businesses in Vietnam – Northern Chapter. 회원사 ERP 데이터는 협회 DB에 저장되지 않습니다.
      </p>
    </footer>
  );
}
