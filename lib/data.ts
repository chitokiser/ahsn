// ─────────────────────────────────────────────────────────────
// 더미 데이터 (프로토타입용)
// 실제 운영 시 Firestore / Supabase 컬렉션으로 교체합니다.
// 회사명·인물명은 모두 가상이며 실제 기업과 관련이 없습니다.
// ─────────────────────────────────────────────────────────────

export const INDUSTRIES = [
  "제조",
  "유통/무역",
  "외식/F&B",
  "건설/인테리어",
  "물류/운송",
  "IT/서비스",
  "세무/회계/법률",
  "금융/보험",
  "의료/헬스케어",
  "교육",
  "부동산",
  "여행/호텔",
  "뷰티/패션",
  "농수산/식품가공",
  "전기/전자부품",
] as const;
export type Industry = (typeof INDUSTRIES)[number];

export const REGIONS = ["하노이", "박닌", "하이퐁", "타이응우옌", "빈푹", "하남"] as const;
export type Region = (typeof REGIONS)[number];

export type Member = {
  id: string;
  name: string;
  nameVi?: string;
  ceo: string;
  industry: Industry;
  region: Region;
  items: string;
  phone: string;
  zalo: string;
  email: string;
  address: string;
  hasBenefit: boolean;
  isNew?: boolean;
  logoColor: string;
};

export const MEMBERS: Member[] = [
  { id: "m01", name: "한빛정밀", nameVi: "Hanbit Precision Vina", ceo: "김정훈", industry: "제조", region: "박닌", items: "스마트폰 부품 CNC 가공, 금형", phone: "0222-3712-001", zalo: "0912-345-001", email: "contact@hanbitvina.vn", address: "옌퐁 공단 B구역", hasBenefit: true, logoColor: "#0F2557" },
  { id: "m02", name: "서호 한식당", ceo: "박미경", industry: "외식/F&B", region: "하노이", items: "한정식, 단체 회식, 도시락 케이터링", phone: "024-3718-2200", zalo: "0904-111-222", email: "seoho.food@gmail.com", address: "떠이호 꽝안", hasBenefit: true, logoColor: "#C8102E" },
  { id: "m03", name: "누리로지스", nameVi: "Nuri Logistics", ceo: "이상민", industry: "물류/운송", region: "하이퐁", items: "포워딩, 통관, 공단 내륙 운송", phone: "0225-3555-010", zalo: "0936-222-333", email: "sales@nurilogis.vn", address: "딘부 공단", hasBenefit: true, logoColor: "#1A3A7C" },
  { id: "m04", name: "다온인테리어", ceo: "최현우", industry: "건설/인테리어", region: "하노이", items: "사무실·매장 인테리어, 공장 MEP", phone: "024-6688-1234", zalo: "0988-765-432", email: "daon.interior@gmail.com", address: "남뜨리엠 미딩", hasBenefit: false, isNew: true, logoColor: "#A8821C" },
  { id: "m05", name: "케이마트 북부", ceo: "정윤호", industry: "유통/무역", region: "하노이", items: "한국 식품 수입·도매, 마트 운영", phone: "024-3795-7788", zalo: "0913-555-777", email: "kmart.north@kmail.vn", address: "꺼우저이 쭝화", hasBenefit: true, logoColor: "#0A1A3E" },
  { id: "m06", name: "브이테크솔루션", nameVi: "V-Tech Solution", ceo: "한지수", industry: "IT/서비스", region: "하노이", items: "공장 MES, 그룹웨어, 웹/앱 개발", phone: "024-2211-3344", zalo: "0977-123-456", email: "hello@vtechsol.vn", address: "꺼우저이 주이딴", hasBenefit: true, logoColor: "#14306A" },
  { id: "m07", name: "정도세무회계", ceo: "오세진", industry: "세무/회계/법률", region: "하노이", items: "법인 설립, 세무 기장, 노무·비자", phone: "024-3974-5500", zalo: "0903-456-789", email: "tax@jungdo.vn", address: "바딘 리엠짜이", hasBenefit: true, logoColor: "#C59B27" },
  { id: "m08", name: "대성전자부품", nameVi: "Daesung Electronics VN", ceo: "윤태식", industry: "전기/전자부품", region: "박닌", items: "SMT 실장, 와이어 하네스", phone: "0222-3888-111", zalo: "0915-999-000", email: "info@daesungvn.com", address: "꿰보 공단", hasBenefit: false, logoColor: "#1A3A7C" },
  { id: "m09", name: "하노이 한사랑의원", ceo: "강민서", industry: "의료/헬스케어", region: "하노이", items: "내과·건강검진, 한국어 진료", phone: "024-3200-7575", zalo: "0989-777-575", email: "hansarang.clinic@gmail.com", address: "떠이호 쑤언지에우", hasBenefit: true, logoColor: "#C8102E" },
  { id: "m10", name: "그린팩코리아", nameVi: "Greenpack Korea Vina", ceo: "서동현", industry: "제조", region: "타이응우옌", items: "골판지 박스, 완충재, 친환경 포장", phone: "0208-3655-200", zalo: "0912-888-200", email: "order@greenpackvina.com", address: "옌빈 공단", hasBenefit: true, logoColor: "#0F2557" },
  { id: "m11", name: "바다푸드", ceo: "신영철", industry: "농수산/식품가공", region: "하이퐁", items: "수산물 가공·냉동, 식자재 납품", phone: "0225-3777-345", zalo: "0934-345-345", email: "badafood.hp@gmail.com", address: "하이안 동하이", hasBenefit: false, isNew: true, logoColor: "#14306A" },
  { id: "m12", name: "에이스 한국어학원", ceo: "임수정", industry: "교육", region: "박닌", items: "현지 직원 한국어·TOPIK, 기업 출강", phone: "0222-3666-888", zalo: "0966-888-123", email: "ace.academy@gmail.com", address: "박닌시 낀박", hasBenefit: true, logoColor: "#A8821C" },
  { id: "m13", name: "로얄레지던스", ceo: "권혁준", industry: "부동산", region: "하노이", items: "주재원 아파트 임대, 서비스드 레지던스", phone: "024-3933-1010", zalo: "0904-101-010", email: "royal.res@gmail.com", address: "남뜨리엠 미딩", hasBenefit: true, logoColor: "#0A1A3E" },
  { id: "m14", name: "한마음보험서비스", ceo: "노경아", industry: "금융/보험", region: "하노이", items: "법인 화재·배상책임, 단체 상해보험", phone: "024-3577-4400", zalo: "0912-440-440", email: "hanmaum.ins@gmail.com", address: "꺼우저이 옌화", hasBenefit: true, logoColor: "#1A3A7C" },
  { id: "m15", name: "하롱베이투어", ceo: "배준영", industry: "여행/호텔", region: "하이퐁", items: "기업 워크숍, 골프 투어, 차량 렌트", phone: "0225-3999-321", zalo: "0936-321-321", email: "halongtour.kr@gmail.com", address: "하이퐁 응오꾸엔", hasBenefit: true, logoColor: "#C59B27" },
  { id: "m16", name: "미소뷰티", ceo: "유하나", industry: "뷰티/패션", region: "하노이", items: "K-뷰티 화장품 유통, 헤어살롱", phone: "024-3722-0909", zalo: "0977-090-909", email: "miso.beauty@gmail.com", address: "떠이호 꽝안", hasBenefit: false, logoColor: "#C8102E" },
  { id: "m17", name: "삼우냉동공조", ceo: "장석호", industry: "건설/인테리어", region: "박닌", items: "에어컨·냉동창고 설치, 유지보수", phone: "0222-3700-777", zalo: "0913-707-707", email: "samwoo.hvac@gmail.com", address: "뜨선 공단", hasBenefit: true, logoColor: "#14306A" },
  { id: "m18", name: "빈푹 한성테크", ceo: "문재형", industry: "전기/전자부품", region: "빈푹", items: "카메라 모듈 부품, 검사 장비", phone: "0211-3888-456", zalo: "0915-456-456", email: "hansungtech@gmail.com", address: "바티엔 공단", hasBenefit: false, isNew: true, logoColor: "#0F2557" },
];

// ── 공동구매 ───────────────────────────────────────────────
export type GroupBuy = {
  id: string;
  title: string;
  category: "식자재" | "포장재" | "사무/매장 소모품" | "산업 원부자재";
  supplier: string;
  unit: string;
  unitPriceNote: string;
  targetQty: number;
  currentQty: number;
  participants: number;
  deadline: string; // ISO
  status: "모집중" | "마감임박" | "마감";
  description: string;
};

export const GROUP_BUYS: GroupBuy[] = [
  { id: "g01", title: "한국산 고춧가루·참기름 3분기 공동구매", category: "식자재", supplier: "케이마트 북부", unit: "박스(10kg)", unitPriceNote: "시중가 대비 약 15% 절감 예상", targetQty: 200, currentQty: 164, participants: 12, deadline: "2026-12-12T18:00:00+07:00", status: "마감임박", description: "회원 식당·급식 업체 대상. 하노이/박닌 무료 배송, 하이퐁은 실비 별도." },
  { id: "g02", title: "골판지 박스 (A형 5종) 연간 단가 공동계약", category: "포장재", supplier: "그린팩코리아", unit: "1,000매", unitPriceNote: "물량 구간별 단가 차등 적용", targetQty: 500, currentQty: 310, participants: 9, deadline: "2026-12-20T18:00:00+07:00", status: "모집중", description: "규격 샘플은 사무국에서 확인 가능. 월별 분할 납품." },
  { id: "g03", title: "사무용 A4 용지·토너 묶음 구매", category: "사무/매장 소모품", supplier: "사무국 협상 공급사", unit: "세트", unitPriceNote: "A4 5박스 + 토너 2개 기준", targetQty: 120, currentQty: 48, participants: 15, deadline: "2026-12-26T18:00:00+07:00", status: "모집중", description: "하노이 시내 및 박닌·박장 공단 납품 가능." },
  { id: "g04", title: "산업용 장갑·안전화 (PPE) 동절기 구매", category: "산업 원부자재", supplier: "사무국 협상 공급사", unit: "박스", unitPriceNote: "KC/CE 인증품", targetQty: 300, currentQty: 300, participants: 7, deadline: "2026-11-28T18:00:00+07:00", status: "마감", description: "목표 수량 달성으로 마감. 12월 2주차 납품 예정." },
];

export type ExchangePost = {
  id: string;
  type: "구해요" | "드려요";
  category: "창고" | "차량" | "설비/집기" | "거래처/물량";
  title: string;
  region: Region;
  author: string;
  date: string;
};

export const EXCHANGE_POSTS: ExchangePost[] = [
  { id: "x1", type: "드려요", category: "창고", title: "옌퐁 공단 창고 300㎡ 단기 임대 (1~3개월)", region: "박닌", author: "한빛정밀", date: "2026-11-29" },
  { id: "x2", type: "구해요", category: "차량", title: "12월 둘째 주 5톤 탑차 2대 (하이퐁→박닌)", region: "하이퐁", author: "바다푸드", date: "2026-11-28" },
  { id: "x3", type: "드려요", category: "설비/집기", title: "사무용 책상·의자 20세트 (이전으로 처분)", region: "하노이", author: "브이테크솔루션", date: "2026-11-27" },
  { id: "x4", type: "구해요", category: "거래처/물량", title: "SMT 외주 가능 업체 (월 5만 포인트)", region: "박닌", author: "대성전자부품", date: "2026-11-25" },
  { id: "x5", type: "구해요", category: "창고", title: "하노이 근교 냉동창고 소량(20 파렛트)", region: "하노이", author: "케이마트 북부", date: "2026-11-22" },
];

// ── 단체 우대 ───────────────────────────────────────────────
export type Benefit = {
  id: string;
  field: "물류/통관" | "세무/회계/법률" | "금융/보험" | "시설 유지보수" | "병원/건강검진";
  partner: string;
  headline: string;
  details: string[];
};

export const BENEFITS: Benefit[] = [
  { id: "b1", field: "물류/통관", partner: "누리로지스", headline: "해상·항공 포워딩 운임 회원가", details: ["통관 대행 수수료 20% 할인", "하이퐁항 → 북부 공단 내륙운송 정액제", "긴급 통관 상담 핫라인"] },
  { id: "b2", field: "세무/회계/법률", partner: "정도세무회계", headline: "기장·결산 패키지 회원 우대", details: ["신규 계약 3개월 기장료 30% 할인", "법인 설립·IRC 변경 정액 수수료", "분기 1회 무료 세무 상담"] },
  { id: "b3", field: "금융/보험", partner: "한마음보험서비스", headline: "공장 화재·단체상해 보험 단체요율", details: ["단체 요율 적용 (회원사 합산 계약)", "무료 리스크 진단 방문", "사고 시 한국어 클레임 지원"] },
  { id: "b4", field: "시설 유지보수", partner: "삼우냉동공조", headline: "에어컨·냉동설비 정기점검 회원가", details: ["연 2회 정기점검 정액 패키지", "긴급 출동 24시간 내 (박닌·하노이)", "부품 단가표 공개"] },
  { id: "b5", field: "병원/건강검진", partner: "하노이 한사랑의원", headline: "임직원 건강검진 단체 할인", details: ["기본 검진 패키지 25% 할인", "베트남 직원 법정 검진 출장 가능", "한국어 결과 상담"] },
];

export type Briefing = {
  id: string;
  tag: "노동법" | "세법" | "비자/거주증" | "통관";
  title: string;
  summary: string;
  date: string;
};

export const BRIEFINGS: Briefing[] = [
  { id: "r1", tag: "세법", title: "법인세 신고 일정 및 연말 결산 체크리스트", summary: "회계연도 마감 전 가산세를 피하려면 확인해야 할 주요 항목을 정리했습니다. 실제 신고 전 담당 세무사와 확인하세요.", date: "2026-11-25" },
  { id: "r2", tag: "비자/거주증", title: "노동허가서(WP) 갱신 시 준비 서류 요약", summary: "갱신 신청 시기, 필요 서류, 자주 반려되는 사례를 카드뉴스로 정리했습니다.", date: "2026-11-18" },
  { id: "r3", tag: "노동법", title: "연말 상여(13월 급여) 지급 관행과 유의점", summary: "법적 의무 여부와 노동계약서·사내규정 기재 방식에 따른 차이를 설명합니다.", date: "2026-11-10" },
  { id: "r4", tag: "통관", title: "수입 원자재 HS코드 분류 분쟁 대응 팁", summary: "사전 품목분류 신청 제도와 회원사 사례를 공유합니다.", date: "2026-11-02" },
];

export type QnA = { id: string; title: string; anonymous: boolean; author: string; answers: number; date: string };
export const QNAS: QnA[] = [
  { id: "q1", title: "수습기간 중 퇴사한 직원의 사회보험 처리 문의", anonymous: true, author: "익명", answers: 3, date: "2026-11-29" },
  { id: "q2", title: "박닌 공단 내 소방 점검 대응 경험 공유 부탁드립니다", anonymous: false, author: "대성전자부품", answers: 5, date: "2026-11-26" },
  { id: "q3", title: "가족 동반 비자(TT) 발급 기간 요즘 얼마나 걸리나요?", anonymous: true, author: "익명", answers: 2, date: "2026-11-21" },
];

// ── 공동마케팅 ───────────────────────────────────────────────
export type Coupon = { id: string; store: string; category: string; offer: string; condition: string; validUntil: string };
export const COUPONS: Coupon[] = [
  { id: "c1", store: "서호 한식당", category: "식당", offer: "회식 10% 할인", condition: "8인 이상 · 예약 시 회원증 제시", validUntil: "2026-12-31" },
  { id: "c2", store: "하노이 한사랑의원", category: "병원", offer: "기본 검진 25% 할인", condition: "임직원 본인 및 가족", validUntil: "2027-03-31" },
  { id: "c3", store: "하롱베이투어", category: "골프/여행", offer: "골프 투어 그린피 5% 할인", condition: "주중 라운드 · 2인 이상", validUntil: "2027-02-28" },
  { id: "c4", store: "미소뷰티", category: "서비스", offer: "헤어 시술 15% 할인", condition: "첫 방문 회원", validUntil: "2026-12-31" },
  { id: "c5", store: "로얄레지던스", category: "부동산", offer: "첫 달 관리비 면제", condition: "6개월 이상 계약 시", validUntil: "2027-06-30" },
];

// ── 친목 ───────────────────────────────────────────────
export type EventItem = { id: string; title: string; date: string; place: string; type: "정기총회" | "브런치" | "세미나" | "송년회"; capacity: number; registered: number };
export const EVENTS: EventItem[] = [
  { id: "e1", title: "12월 월간 브런치 모임 — 연말 결산 세무 Q&A", date: "2026-12-10T10:00:00+07:00", place: "하노이 서호 인근 호텔 라운지", type: "브런치", capacity: 40, registered: 27 },
  { id: "e2", title: "북부지부 2026 송년의 밤", date: "2026-12-19T18:30:00+07:00", place: "하노이 미딩 컨벤션홀", type: "송년회", capacity: 200, registered: 132 },
  { id: "e3", title: "2027 정기총회 및 신임 임원 선출", date: "2027-01-16T14:00:00+07:00", place: "하노이 미딩 컨벤션홀", type: "정기총회", capacity: 250, registered: 41 },
  { id: "e4", title: "박닌 공단 노무 세미나: 최저임금 조정 대응", date: "2027-01-08T15:00:00+07:00", place: "박닌 옌퐁 공단 회의실", type: "세미나", capacity: 60, registered: 18 },
];

export type Club = { id: string; name: string; kind: "지역" | "업종" | "취미"; members: number; schedule: string };
export const CLUBS: Club[] = [
  { id: "cl1", name: "하노이 미딩·서호 지역모임", kind: "지역", members: 48, schedule: "매월 첫째 주 수요일 저녁" },
  { id: "cl2", name: "박닌·박장 공단 제조인 모임", kind: "지역", members: 36, schedule: "격월 둘째 주 금요일" },
  { id: "cl3", name: "하이퐁 한상회", kind: "지역", members: 22, schedule: "매월 셋째 주 목요일" },
  { id: "cl4", name: "F&B 사장님 모임", kind: "업종", members: 19, schedule: "분기 1회" },
  { id: "cl5", name: "한상 골프회", kind: "취미", members: 64, schedule: "매월 둘째 주 일요일 라운드" },
  { id: "cl6", name: "바비산 등산 모임", kind: "취미", members: 17, schedule: "매월 마지막 주 토요일" },
  { id: "cl7", name: "CEO 독서 클럽", kind: "취미", members: 12, schedule: "매월 넷째 주 화요일" },
];

export type FamilyNews = { id: string; kind: "개업" | "확장 이전" | "조사" | "경사"; text: string; date: string };
export const FAMILY_NEWS: FamilyNews[] = [
  { id: "f1", kind: "개업", text: "다온인테리어 하노이 미딩 쇼룸 개업 (12/5)", date: "2026-11-30" },
  { id: "f2", kind: "확장 이전", text: "누리로지스 하이퐁 딘부 신규 창고 확장 이전", date: "2026-11-24" },
  { id: "f3", kind: "경사", text: "한빛정밀 김정훈 대표 장녀 결혼 (12/14, 서울)", date: "2026-11-20" },
];

// ── 공지 ───────────────────────────────────────────────
export type Notice = { id: string; title: string; date: string; pinned?: boolean };
export const NOTICES: Notice[] = [
  { id: "n1", title: "[공지] 북부지부 공식 플랫폼 1단계 오픈 안내", date: "2026-12-01", pinned: true },
  { id: "n2", title: "2027년도 회비 납부 안내 및 회원증 유효기간 갱신", date: "2026-11-27" },
  { id: "n3", title: "12월 송년의 밤 참석 신청 접수 시작", date: "2026-11-20" },
  { id: "n4", title: "베트남 노동허가 제도 변경 관련 설명회 자료 공유", date: "2026-11-12" },
];

// ── 임원 조직 ───────────────────────────────────────────────
export const OFFICERS = [
  { role: "지부장", name: "홍길동", company: "(가상) 북부한상 대표" },
  { role: "수석부지부장", name: "김정훈", company: "한빛정밀" },
  { role: "부지부장 (하이퐁)", name: "이상민", company: "누리로지스" },
  { role: "사무국장", name: "오세진", company: "정도세무회계" },
  { role: "플랫폼위원장", name: "한지수", company: "브이테크솔루션" },
];

export const COMMITTEES = [
  { name: "제조·공단 분과", lead: "윤태식" },
  { name: "유통·F&B 분과", lead: "정윤호" },
  { name: "물류·무역 분과", lead: "이상민" },
  { name: "전문서비스 분과", lead: "오세진" },
  { name: "친목·소모임 분과", lead: "박미경" },
  { name: "청년·차세대 분과", lead: "한지수" },
];

export const HISTORY = [
  { year: "2026", text: "북부지부 공식 플랫폼 오픈, 회원사 디지털 회원증 도입" },
  { year: "2025", text: "박닌·하이퐁 지역 모임 정례화, 첫 공동구매 시범 운영" },
  { year: "2024", text: "아시아한상 베트남총연합회 북부지부 설립 추진위 구성" },
];

// ── 데모 로그인 회원 ───────────────────────────────────────────────
export const DEMO_USER = {
  memberNo: "AHN-2026-0142",
  name: "김정훈",
  title: "대표이사",
  company: "한빛정밀",
  grade: "정회원" as "정회원" | "준회원",
  validUntil: "2027-12-31",
};
