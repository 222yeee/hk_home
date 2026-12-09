@AGENTS.md

# (주)현경건설 공식 홈페이지 — 작업 규칙

## 프로젝트 목표
철거특공대에서 이어온 약 25년 철거 현장 경험과 (주)현경건설의 전문 시공 역량을 전달하고, 건설사 협력 시공 경험을 기반으로 **직접 공사 수주(문의 전환)** 를 확대한다. DB 없는 정적 중심 홈페이지.

## 확정 기술 스택 (변경 금지)
- Next.js(App Router) + React + TypeScript + Tailwind CSS v4, DB 미사용
- Astro·Pages Router·별도 백엔드 프레임워크로 바꾸지 않는다. 상태관리 라이브러리 도입 금지.
- Server Component 기본, 인터랙션이 필요한 곳만 Client Component.
- `cacheComponents` 활성 상태: `useSearchParams` 사용 컴포넌트는 `<Suspense>`로 감싼다.
- 문의는 Route Handler(`src/app/api/contact`)로 처리하므로 `output: 'export'` 사용 금지.

## 기획 문서
- `docs/` 상위 문서 01~09, `docs/pages/` 화면설계서 PG-001~009, `docs/references/` 참고 시안.
- 섹션 ID(HOME-03, ABOUT-04 등)는 화면설계서 기준. 작업 전 해당 PG 문서를 읽는다.
- 문서 원본은 수정·삭제하지 않는다. 최신 확정 결정(09 변경 이력)이 과거 검토안보다 우선. 문서의 "Codex"는 Claude Code를 의미.
- 확정 요구사항끼리 충돌하면 임의 판단하지 말고 질문한다.

## 브랜드·콘텐츠 필수 규칙
- 주 브랜드 **(주)현경건설**, 보조 브랜드 **철거특공대**(현재 운영 중인 개인사업자). **'구. 철거특공대' 표기 금지**, 법적 승계·흡수 표현 금지.
- "약 25년"은 현장 경험이다. 법인 개업(2020.12.24)·철거특공대 개업(2008.08.14)과 구분하고 법인 업력으로 환산하지 않는다.
- 공식 실적 신고 없음: 공인 실적·직접 수주 실적·시공능력평가·시공 건수·발주처·고객 후기·재의뢰율 등 수치를 **창작하지 않는다**.
- 사업자등록증 ≠ 건설업 등록증. 면허 번호·취득일·업종명·유효 상태는 등록증 확인 전 창작 금지.
- 인허가: 필요한 현장에 한해 전문가 연계·신청 대행·관련 비용 견적. **허가 보장 표현 금지**.
- 미확인 정보는 데이터에 `verified: false`로 둔다 → 미리보기 모드에서만 "공개 전 확인" 표시와 함께 노출되고, 공개 모드(`NEXT_PUBLIC_SITE_MODE=public`)에서는 자동 숨김.

## 디자인 원칙
- 토큰: primary `#172B3A`, accent `#456B60`, surface `#F5F5F0`, Pretendard, max-width 1200px, breakpoint 768/1024 (`src/app/globals.css`).
- 프리미엄·절제된 기업 톤. 넓은 여백, 카드·그림자·네모 박스 반복 금지. 섹션마다 목적에 맞는 레이아웃.
- HOME-03은 E안(좌측 제목·설명 / 우측 이미지 카드 3개) 구조 유지, 선택에 따라 소개·공종·신뢰 요소·CTA 변경.
- 전환 200~300ms, `prefers-reduced-motion` 존중, 키보드 포커스 표시, 모바일 1열·가로 스크롤 금지.

## 이미지 교체 정책
- 모든 이미지는 `src/data/images.ts` 레지스트리로 관리(`src`, `alt`, `sourceType: ai|real|placeholder`, `needsReplacement`, `targetFile`).
- 교체 = 파일을 `public/images/`에 넣고 레지스트리의 `src`·`sourceType`만 수정. 컴포넌트는 고정 비율 + object-cover라 레이아웃 변경 없음.
- 현재 임시 이미지는 `scripts/generate-placeholders.mjs`로 만든 SVG. 실제 사진·AI 사진이 실적·장비 보유·면허의 증빙처럼 보이게 쓰지 않는다.
- 등록증·면허 수첩은 SAMPLE/교체 예정 문서형 샘플만. 실제 직인·번호·QR 생성 금지.

## 문의 연동 정책
- 채널 3종: 전화 / 공식 카카오톡 채널 / 견적문의 폼 → `hkenc.biz@kakao.com`.
- 연락처·채널 URL은 `src/data/site.ts` 공통 설정. 미확정 URL·API 키를 창작하지 않는다.
- 비밀키는 서버 환경변수(`.env.local`)만. 클라이언트 코드에 넣지 않는다.
- 메일 provider 미설정 시: 개발=mock(“실제 전송 안 됨” 명시), 운영=실패 응답. **실제 전송 없이 접수 완료 표시 금지.** 알림톡 API·파일 첨부는 범위 밖.

## 코드 작성·검수
- 콘텐츠는 `src/data/*`, 타입은 `src/types/content.ts`. 컴포넌트에 회사 정보를 하드코딩하지 않는다.
- 공통 UI는 `src/components/`, 페이지 섹션은 `src/components/sections/<page>/`.
- 작업 후 `npm run lint`, `npx tsc --noEmit`, `npm run build` 결과와 미검증 항목을 보고한다. 확인하지 않은 것을 성공으로 보고하지 않는다.

## 임의 변경 금지
메뉴 5종·URL 구조·디자인 토큰·HOME-03 E안·기술 스택·문의 채널 3종. 요청 범위 밖 변경, 외부 서비스 가입·결제·운영 배포 금지.
