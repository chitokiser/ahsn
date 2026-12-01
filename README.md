# 아시아한상 베트남총연합회 북부지부 — 공식 & 실용 플랫폼 (프로토타입)

Next.js 15 (App Router) + Tailwind CSS + Lucide Icons. 현재는 더미 데이터와 브라우저 저장소로 동작하는 프로토타입입니다.
회사명·인물명은 모두 가상입니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 로고 넣기

원본 로고(`images/logo.png`)에서 만든 웹용 파일이 `public/images/` 에 있습니다.

| 파일 | 용도 |
|---|---|
| `logo.png` | 심볼만 (정사각형, 투명 배경) — 모바일 헤더, 회원증, 앱 아이콘 |
| `logo-full.png` | 가로형 워드마크 (투명 배경) — 데스크톱 헤더 |
| `logo-full-white.png` | 글자를 흰색으로 바꾼 워드마크 — 푸터 등 어두운 배경 |
| `favicon.png` | 64px 파비콘 |

Next.js는 `public/` 폴더만 웹에 제공하므로, 로고를 바꿀 때는 `public/images/` 의 파일을 교체하세요.

정관 PDF는 `public/docs/bylaws.pdf` 에 넣으면 /about 에서 열람·다운로드됩니다.

## 페이지

| 경로 | 내용 |
|---|---|
| `/` | 히어로, 퀵 액세스 4종, 공동구매 미리보기, 15개 업종 그리드, 공지·행사, 신규 회원 |
| `/about` | 인사말, 비전·연혁, 임원 조직도, 정관, 미디어·활동 |
| `/directory` | 회원사 디렉토리 (검색, 지역·업종 필터, 제휴혜택 필터, Zalo/전화/메일) |
| `/group-buy` | 공동구매 (마감 카운트다운, 달성률, 수량 신청 모달), 구해요/드려요 게시판 |
| `/benefits` | 단체 우대 제휴관 (로그인 시 상세 공개, 상담 신청), 법규 브리핑, 익명 Q&A |
| `/marketing-erp` | 모바일 회원증, 할인 쿠폰북, BestERP 연동 안내 |
| `/community` | 행사 참석 신청, 소모임, 90일 온보딩, 경조사 |
| `/join` | 입회 신청(관리자 승인제) / 제휴 문의 |
| `/admin` | 단계별 메뉴 토글, 회원사 승인, 공동구매 등록, 작성·수정 로그, 슈퍼/실무 권한 데모 |
| `/admin/attendance` | 현장 QR 출석 체크 (Android Chrome 카메라 인식 / 수동 입력) |

모바일에서는 하단 탭 바(홈·회원사·회원증·공동구매·모임)가 표시됩니다.

## 단계별 오픈 (Feature Flag)

`lib/flags.ts` — 기본값은 **1단계**(협회 기본 공간 + 디렉토리 + 모바일 회원증 + 시범 공동구매)만 활성.
`/admin` → "전체 켜기 (데모)" 로 모든 메뉴를 확인할 수 있습니다. 현재 설정은 브라우저 localStorage에 저장되며,
운영 시 Firestore `settings/featureFlags` 문서로 옮기면 모든 사용자에게 적용됩니다.

## 모바일 회원증 QR

QR 값 형식 `AHN|회원번호|30초슬롯` — 30초마다 갱신되어 캡처 도용을 막습니다.
**운영 전 필수:** 서버(Cloud Function / Supabase Edge Function)에서 HMAC 서명 토큰을 발급·검증하도록 바꾸세요. 지금은 클라이언트에서 만들기 때문에 위조할 수 있습니다.

## 운영 전환 체크리스트

1. **인증·DB**: Firebase Auth + Firestore (또는 Supabase). `lib/data.ts` 더미 → 컬렉션 조회로 교체.
   - 컬렉션 예: `members`, `applications`, `groupBuys/{id}/requests`, `exchangePosts`, `benefits`, `briefings`, `qna`, `coupons`, `events/{id}/attendees`, `clubs`, `auditLogs`
2. **권한**: 커스텀 클레임 `role: super | staff | member`. 보안 규칙으로 `/admin` 데이터 쓰기 제한, `auditLogs` 는 서버에서만 기록.
3. **데이터 격리 원칙**: 협회 DB에는 공개 동의한 디렉토리 정보, 공동구매 신청 수량, 제휴 쿠폰만 저장. ERP 데이터는 BestERP 테넌트에만 존재하며 협회 계정으로 접근하지 못하게 합니다.
4. **BestERP 연동**: 회원 우대 코드 발급 API 또는 SSO(OIDC) 연결.
5. **알림**: `NOTIFY_WEBHOOK_URL` 로 신청 접수 시 Kakao/Zalo OA/이메일 발송.
6. **배포**: Vercel(권장) 또는 Netlify (`netlify.toml` 포함, `@netlify/plugin-nextjs` 사용).
