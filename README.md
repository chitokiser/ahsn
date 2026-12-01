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

## 개발·배포 흐름 (필수, 2026-12-01)

| 항목 | 내용 |
|---|---|
| **원본 저장소** | GitHub `chitokiser/ahsn` (브랜치 `main`) |
| **운영 사이트** | https://ahsn.netlify.app — Netlify 사이트 `ahsn` |
| **배포 방법** | `main` 에 push 하면 Netlify가 자동으로 빌드·배포한다 (`netlify.toml`, `@netlify/plugin-nextjs`). |
| **작업 폴더** | `G:\내 드라이브\project\아시아 한상 베트남 총연합회 북부지부\asiahansang_web_front` (구글 드라이브). 로컬 C 드라이브에 복사본을 만들지 않는다. |

- G 드라이브 폴더에서 고친 내용은 **GitHub `main` 에 push 해야 사이트에 반영된다.** G 드라이브 저장만으로는 배포되지 않는다.
- 배포 전 확인: `npm install` → `npm run build` 가 오류 없이 끝나야 한다.
- Netlify 대시보드에 폴더를 끌어다 놓는 수동 배포나 `netlify deploy` CLI 배포는 하지 않는다. 다음 push 때 덮어써지고, 어느 버전이 올라갔는지 헷갈린다.
- `deploy-netlify.cmd` 는 쓰지 않는다 (GitHub 자동 배포로 대체).
- 배포 후 확인: https://ahsn.netlify.app 에서 바뀐 화면을 직접 열어 본다 (새로고침, 필요하면 캐시 비우기).

## 데이터·계정 원칙

- **Firebase 프로젝트는 BestClub(BestClubVN·BestERP)과 같은 `jumper-b15aa`** 를 쓴다. 계정(uid)과 DB가 BestClub과 공유된다.
- BestClub 데이터는 BestClub 규칙을 따른다. 예: 매거진 기사(`webzine_articles`)는 BestClub 관리자 화면에서 쓰고, 이 사이트는 읽기만 한다.
- 협회 전용 데이터(회원 승인, 회원번호 등)를 새로 만들 때는 BestClub 쪽 보안 규칙(`jumper` 저장소 `firestore.rules`)에 함께 반영해야 한다 — 규칙 배포는 BestClub 쪽에서 한다.
- 상품·가격·잔액 같은 숫자를 화면에 하드코딩하지 않는다.

## 매거진 (2026-12-01)

- `/webzine` — BestClub 베스트 매거진과 같은 Firestore `webzine_articles` 를 읽어 협회 BI(남색·금색, 협회 로고, 호랑이 마스코트)로 보여준다. 이름: "북부 한상 매거진".
- 분류·검색, 대표 기사, 기사 상세(`?article=ID`), 공유, 소개 업체 정보(전화·BestClub 결제 링크).
- 좋아요·댓글·날씨/환율 위젯은 넣지 않았다.

## 앱 설치 (PWA 하이브리드, 2026-12-01)

- 앱 정보: `app/manifest.ts` → `/manifest.webmanifest` (이름 "한상 북부", 남색 테마, 아이콘 `public/icons/`, 바로가기: 매거진·회원사·공동구매).
- 서비스 워커: `public/sw.js` — 화면은 네트워크 우선(끊기면 저장본 → `public/offline.html`), `/_next/static`·`/images`·`/icons` 는 저장본 우선. **다른 도메인(Firebase·구글 로그인·기사 이미지)과 GET 아닌 요청은 건드리지 않아 로그인·DB는 항상 실시간.** 캐시 구조를 바꾸면 `VERSION` 을 올린다.
- 설치 UI: `components/PwaInstall.tsx` (`PwaProvider`, `usePwa`)
  - 안드로이드 크롬·PC 크롬/엣지: [앱 설치] → 브라우저 설치 창
  - 아이폰 사파리: "공유 → 홈 화면에 추가" 안내
  - 잘로·카카오톡 등 앱 안 브라우저: 크롬으로 열기(안드로이드)·사파리로 열기 안내, 주소 복사
  - 헤더 [앱 설치] 버튼(PC), 모바일 메뉴 항목, 모바일 첫 방문 4초 뒤 하단 배너(닫으면 7일간 숨김). 앱으로 실행 중이면 모두 숨김.
- 아이콘을 바꿀 때는 `public/images/logo.png` 로 `public/icons/` 4개(192·512·maskable-512·apple-touch-icon)를 다시 만든다.

## 마스코트

- 원본 `images/mascot.png` (흰 배경). 웹용 투명 PNG: `public/images/mascot-tiger.png`(호랑이만), `public/images/mascot.png`(전체 장면).
- 컴포넌트 `components/Mascot.tsx` — 홈 첫 화면, 로그인, 매거진 상단에 사용. 발밑 그림자가 있어 밝은 원형 배경 위에 둔다.

## 로그인 (2026-12-01)

- Firebase Authentication — **BestClub(BestClubVN·BestERP)과 같은 Firebase 프로젝트 `jumper-b15aa`** 를 쓴다. BestClub 계정으로 그대로 로그인되고, 나중에 DB를 붙여도 회원 uid 가 같다.
- `/login`: Google 로그인(계정 선택 창), 이메일·비밀번호 로그인, 회원가입, 비밀번호 재설정 메일. 로그인 후 `?next=` 로 원래 화면에 돌아간다.
- 설정: `lib/firebase.ts` (`.env` 의 `NEXT_PUBLIC_FIREBASE_*` 가 있으면 그 값 우선).
- **배포 전 필수:** Firebase 콘솔 → Authentication → Settings → **승인된 도메인**에 이 사이트 주소(예: `xxx.netlify.app`)를 추가해야 로그인된다. `localhost` 는 기본 허용.
- 협회 회원 정보(회사·직함·회원번호·등급)는 DB 연결 후 채운다. 그 전에는 로그인만 되고, 모바일 회원증은 "정회원 승인 후 발급"으로 안내한다.

## 단계별 오픈 (Feature Flag)

`lib/flags.ts` — 기본값은 **1단계**(협회 기본 공간 + 디렉토리 + 모바일 회원증 + 시범 공동구매)만 활성.
`/admin` → "전체 켜기 (데모)" 로 모든 메뉴를 확인할 수 있습니다. 현재 설정은 브라우저 localStorage에 저장되며,
운영 시 Firestore `settings/featureFlags` 문서로 옮기면 모든 사용자에게 적용됩니다.

## 모바일 회원증 QR

QR 값 형식 `AHN|회원번호|30초슬롯` — 30초마다 갱신되어 캡처 도용을 막습니다.
**운영 전 필수:** 서버(Cloud Function / Supabase Edge Function)에서 HMAC 서명 토큰을 발급·검증하도록 바꾸세요. 지금은 클라이언트에서 만들기 때문에 위조할 수 있습니다.

## 운영 전환 체크리스트

1. **인증·DB**: 인증은 완료(Firebase Auth, BestClub 프로젝트). DB는 Firestore — `lib/data.ts` 더미 → 컬렉션 조회로 교체.
   - 컬렉션 예: `members`, `applications`, `groupBuys/{id}/requests`, `exchangePosts`, `benefits`, `briefings`, `qna`, `coupons`, `events/{id}/attendees`, `clubs`, `auditLogs`
2. **권한**: 커스텀 클레임 `role: super | staff | member`. 보안 규칙으로 `/admin` 데이터 쓰기 제한, `auditLogs` 는 서버에서만 기록.
3. **데이터 격리 원칙**: 협회 DB에는 공개 동의한 디렉토리 정보, 공동구매 신청 수량, 제휴 쿠폰만 저장. ERP 데이터는 BestERP 테넌트에만 존재하며 협회 계정으로 접근하지 못하게 합니다.
4. **BestERP 연동**: 회원 우대 코드 발급 API 또는 SSO(OIDC) 연결.
5. **알림**: `NOTIFY_WEBHOOK_URL` 로 신청 접수 시 Kakao/Zalo OA/이메일 발송.
6. **배포**: Vercel(권장) 또는 Netlify (`netlify.toml` 포함, `@netlify/plugin-nextjs` 사용).
