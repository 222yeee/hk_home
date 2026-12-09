# (주)현경건설 공식 홈페이지

철거특공대의 기술을 잇는 (주)현경건설의 공식 홈페이지입니다.
Next.js(App Router), TypeScript, Tailwind CSS v4를 사용하며 DB는 쓰지 않습니다. 기획 문서는 `docs/`에, AI 작업 규칙은 `CLAUDE.md`에 있습니다.

## 실행

```bash
npm install
npm run dev          # 개발 서버 → http://localhost:3000
npm run build        # 프로덕션 빌드
npm start            # 빌드 결과 실행 → http://localhost:3000
npm run lint         # ESLint
npx tsc --noEmit     # 타입 검사
```

환경변수는 `.env.example`을 `.env.local`로 복사해서 설정합니다. 아무것도 설정하지 않아도 실행됩니다.

## 사이트 모드

| 모드 | 설정 | 동작 |
| --- | --- | --- |
| preview (기본) | `NEXT_PUBLIC_SITE_MODE` 비움 | 미확인 정보를 "공개 전 확인" 표시와 함께 노출. 예시 시공 사례, 등록증 샘플, PREVIEW 배지 표시. 검색 색인 차단 |
| public | `NEXT_PUBLIC_SITE_MODE=public` | `verified: false`인 정보, 예시 시공 사례, 문서 샘플을 자동으로 숨김. 검색 색인 허용 |

모드는 **빌드할 때 결정**됩니다. 바꾼 뒤에는 다시 빌드해야 합니다.

## 페이지

| ID | URL | 파일 |
| --- | --- | --- |
| PG-001 메인 | `/` | `src/app/page.tsx` |
| PG-002 회사소개 | `/about` | `src/app/about/page.tsx` |
| PG-003 철거서비스 | `/services` | `src/app/services/page.tsx` |
| PG-004~006 고객별 상세 | `/services/business`, `/property`, `/industrial` | 공통 템플릿 `src/components/sections/services/CustomerServicePage.tsx` |
| PG-007 시공실적 | `/projects` | `src/app/projects/page.tsx` |
| PG-008 기술·장비 | `/equipment` | `src/app/equipment/page.tsx` |
| PG-009 견적문의 | `/contact` | `src/app/contact/page.tsx`, API `src/app/api/contact/route.ts` |

## 콘텐츠 수정 위치

| 내용 | 파일 |
| --- | --- |
| 회사 정보, 연락처, 카카오 채널 URL, 메뉴 | `src/data/site.ts` |
| 고객 유형 3종 (HOME-03, 상세 페이지 문구, FAQ) | `src/data/customers.ts` |
| 핵심 경쟁력, 연혁, 시공 과정, 대표 메시지, 시공 지역 | `src/data/company.ts` |
| 기술, 장비 | `src/data/equipment.ts` |
| 시공 사례 | `src/data/projects.ts` |
| 이미지 경로, 대체텍스트, 출처 유형 | `src/data/images.ts` |

**공개 전 확인이 끝난 정보는** 해당 데이터의 `verified`를 `true`로 바꿉니다. 그러면 공개 모드에서도 노출됩니다.

## 이미지 교체

지금의 이미지는 모두 `scripts/generate-placeholders.mjs`로 만든 **임시 SVG**입니다. 실제 사진이 아니며, 실적이나 장비 보유의 증빙이 아닙니다.

1. 실제 사진 또는 AI 생성 사진을 `public/images/<targetFile>` 경로에 저장합니다. `targetFile` 값은 `src/data/images.ts`의 각 항목에 있습니다.
2. 같은 항목에서 `src`를 새 경로로 바꾸고, `sourceType`을 `"real"` 또는 `"ai"`로, `needsReplacement`를 `false`로 바꿉니다.
3. 이미지 영역은 비율이 고정되어 있고 `object-cover`로 채우므로, 레이아웃은 그대로 유지됩니다.

| 키 | 권장 파일 | 비율 |
| --- | --- | --- |
| heroPoster | `hero/hero-poster.webp` | 16:9 이상 와이드 (좌측 1/3은 문구용 여백) |
| ctaBackground, aboutField | `common/cta-background.webp`, `about/about-field.webp` | 16:9 |
| serviceBusiness / serviceProperty / serviceIndustrial | `services/service-*.webp` | 4:3 |
| technologyCutting / WireSaw / Structure | `technology/technology-*.webp` | 4:3 |
| equipmentExcavator / Cutter / WireSaw / Truck | `equipment/equipment-*.webp` | 4:3 |
| 시공 사례 001~006 전후 | `projects/project-00N-before/after.webp` | 3:2, 전·후 같은 구도 |
| licenseRegistration / licenseBooklet | `license/license-*.webp` | 3:4 세로 |

AI 이미지 생성 프롬프트는 `src/data/images.ts`의 각 항목 `prompt` 필드에 있습니다.

- 메인 영상: `public/videos/hero-demolition.mp4`에 넣고 `src/data/images.ts`의 `heroVideo.src`에 경로를 적습니다. 자동재생이 실패하면 포스터 이미지가 대신 보입니다.
- 로고: 공식 `logo.svg`를 받으면 `src/components/layout/Logo.tsx`를 교체합니다. 지금은 임시 워드마크입니다.

## 견적문의

- 처리 흐름: 폼 → `POST /api/contact` → 서버 검증 → 스팸 방지(honeypot, 최소 작성 시간, IP당 10분 5회, 교차 출처 차단) → 메일 발송
- 발송 서비스는 아직 정하지 않았습니다. `CONTACT_MAIL_PROVIDER=resend`와 키를 설정하면 Resend HTTP API로 발송합니다. 이 코드는 구현 후보입니다.
- 발송 서비스가 없을 때의 동작:
  - 개발 환경에서는 **mock**으로 응답합니다. 화면에 "실제로 전송되지 않았습니다"를 명시합니다.
  - 운영 환경에서는 실패로 응답하고 전화·카카오톡 문의를 안내합니다. 실제로 전송되지 않았는데 접수 완료로 표시하는 경우는 없습니다.
- 사진·도면 첨부와 알림톡 API는 범위 밖입니다.
