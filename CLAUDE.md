# 아시아한상 베트남총연합회 북부지부 웹사이트 — AI 코딩 에이전트 작업 규칙

작업 전에 `README.md` 의 "개발·배포 흐름", "데이터·계정 원칙"을 읽고 따른다.

## 배포 (가장 중요)
- 원본은 GitHub `chitokiser/ahsn` 의 `main`. **`main` 에 push 하면 Netlify(`ahsn.netlify.app`)가 자동 배포**한다.
- 사용자 작업 폴더는 구글 드라이브: `G:\내 드라이브\project\아시아 한상 베트남 총연합회 북부지부\asiahansang_web_front`. **C 드라이브 등 로컬에 복사본·빌드 폴더를 만들지 않는다.**
- 코드를 고치면 (1) G 드라이브 폴더에도 같은 파일을 저장하고 (2) GitHub `main` 에 push 한다. 둘이 어긋나지 않게 한다.
- Netlify CLI 수동 배포·새 Netlify 사이트 생성·드래그 앤 드롭 배포를 하지 않는다.
- push 전 `npm run build` 성공을 확인하고, push 후 운영 사이트에서 바뀐 화면을 직접 확인한다.

## 데이터
- Firebase 는 BestClub 과 같은 `jumper-b15aa` 프로젝트 (`lib/firebase.ts`). 계정·DB 공유.
- BestClub 데이터(예: `webzine_articles`)는 읽기만 한다. 쓰기·스키마·보안 규칙 변경은 BestClub(`chitokiser/jumper`) 쪽 규칙과 승인 절차를 따른다.
- 화면에 가짜 숫자·하드코딩 데이터를 새로 넣지 않는다 (`lib/data.ts` 의 더미는 DB 연결 시 걷어낸다).

## 문서
- 정책·구조가 바뀌면 `README.md` 와 이 파일을 함께 고친다.
- 사용자는 한국어로 답을 받는다.
