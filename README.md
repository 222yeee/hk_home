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
| 시공실적 포트폴리오 (대표 시공 유형, 대응 공종) | `src/data/portfolio.ts` |
| 이미지 경로, 대체텍스트, 출처 유형 | `src/data/images.ts` |

**공개 전 확인이 끝난 정보는** 해당 데이터의 `verified`를 `true`로 바꿉니다. 그러면 공개 모드에서도 노출됩니다.

## 이미지 교체

지금의 사진은 화면 디자인에 맞춰 **AI로 생성한 개발·디자인 검수용 예시**입니다(`public/images/ai/`). 실제 현장·실적·보유 장비·면허의 증빙이 아니며, 화면에 "AI 생성 예시" 배지가 표시됩니다.

1. 실제 사진을 `public/images/` 아래에 저장합니다(권장 경로는 `src/data/images.ts` 각 항목의 `targetFile`).
2. 같은 항목에서 `src`를 새 경로로, `sourceType`을 `"real"`로, `needsReplacement`를 `false`로 바꿉니다. 그러면 배지가 사라집니다.
3. 이미지 영역은 비율이 고정되어 있고 `object-cover`로 채우므로 레이아웃은 그대로입니다. 피사체가 잘리면 `position`(CSS object-position)만 조정합니다.

- 이미지는 영역마다 다른 파일을 씁니다. 같은 사진을 여러 곳에 재사용하지 않습니다.
- 메인 비주얼: 영상이 없을 때는 `heroVisual.slides`의 장면 4개가 천천히 전환됩니다. 실제 영상을 `public/videos/`에 넣고 `heroVisual.video`에 경로를 적으면 영상이 우선 재생됩니다.
- 시공실적: `src/data/portfolio.ts`의 사례별 문안·이미지만 교체합니다. 사례마다 `layout`이 정해져 있어 전체 UI를 다시 만들 필요가 없습니다. 실제 사례는 `record`(수행 주체·참여 형태·지역·기간)를 확인된 범위만 채우고 `verified: true`로 바꿉니다.
- 등록증·면허 수첩: 지금은 SAMPLE 표시가 들어간 문서형 예시입니다. 실제 문서 스캔본으로 교체합니다.

### AI 이미지 다시 만들기

생성 목록과 프롬프트는 `scripts/ai-images/manifest.json`에 있습니다.

```bash
# A) 로컬 GPU (현재 이미지 대부분): RealVisXL V5.0 Lightning, 계정·API 키 불필요
pip install torch --index-url https://download.pytorch.org/whl/cu126
pip install diffusers transformers accelerate safetensors truststore
python scripts/ai-images/generate_local.py --only hero-02-cutting --force

# B) FLUX.1-schnell (Hugging Face 공개 Space). 익명은 실행 횟수가 매우 적어, 무료 계정 토큰(HF_TOKEN)이 있으면 수월합니다
pip install gradio_client truststore
python scripts/ai-images/generate.py --only hero-02-cutting --force

# 최적화본 생성 → public/images/ai/
node scripts/ai-images/optimize.mjs
```

- 로고: 공식 `logo.svg`를 받으면 `src/components/layout/Logo.tsx`를 교체합니다. 지금은 임시 워드마크입니다.

## 견적문의

- 처리 흐름: 폼 → `POST /api/contact` → 서버 검증 → 스팸 방지(honeypot, 최소 작성 시간, IP당 10분 5회, 교차 출처 차단) → 메일 발송
- 발송 서비스는 아직 정하지 않았습니다. `CONTACT_MAIL_PROVIDER=resend`와 키를 설정하면 Resend HTTP API로 발송합니다. 이 코드는 구현 후보입니다.
- 발송 서비스가 없을 때의 동작:
  - 개발 환경에서는 **mock**으로 응답합니다. 화면에 "실제로 전송되지 않았습니다"를 명시합니다.
  - 운영 환경에서는 실패로 응답하고 전화·카카오톡 문의를 안내합니다. 실제로 전송되지 않았는데 접수 완료로 표시하는 경우는 없습니다.
- 사진·도면 첨부와 알림톡 API는 범위 밖입니다.
