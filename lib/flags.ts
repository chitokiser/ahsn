// 단계별 노출 제어 (Feature Flag)
// 1단계: 협회 기본 공간 + 회원 디렉토리 + 모바일 회원증 + 시범 공동구매
// 관리자 대시보드(/admin)에서 On/Off. 운영 시 Firestore `settings/featureFlags` 문서로 이전.

export type FlagKey =
  | "groupBuy"
  | "exchange"
  | "benefits"
  | "briefing"
  | "membershipCard"
  | "coupons"
  | "erp"
  | "community";

export type FlagMeta = { key: FlagKey; label: string; phase: 1 | 2 | 3; description: string };

export const FLAG_META: FlagMeta[] = [
  { key: "membershipCard", label: "모바일 회원증", phase: 1, description: "정회원 QR 디지털 회원증" },
  { key: "groupBuy", label: "시범 공동구매", phase: 1, description: "공동구매 모집 게시판" },
  { key: "exchange", label: "구해요/드려요", phase: 2, description: "유휴 자원 공유·B2B 매칭" },
  { key: "benefits", label: "단체 우대 제휴관", phase: 2, description: "제휴사 우대 단가·상담 신청" },
  { key: "briefing", label: "법규·세무 브리핑 & Q&A", phase: 2, description: "현지 법규 요약, 익명 Q&A" },
  { key: "coupons", label: "회원사 할인 쿠폰북", phase: 3, description: "회원 매장 쿠폰 다운로드" },
  { key: "erp", label: "BestERP 연동 허브", phase: 3, description: "무료 ERP 안내 및 신청" },
  { key: "community", label: "친목·소모임", phase: 3, description: "행사 신청, 소모임, 경조사" },
];

export type Flags = Record<FlagKey, boolean>;

export const DEFAULT_FLAGS: Flags = FLAG_META.reduce((acc, f) => {
  acc[f.key] = f.phase === 1;
  return acc;
}, {} as Flags);

// 데모 편의상 전체 기능을 볼 수 있도록 하는 프리셋
export const ALL_ON: Flags = FLAG_META.reduce((acc, f) => {
  acc[f.key] = true;
  return acc;
}, {} as Flags);
