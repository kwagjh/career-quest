# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트
목표와 역량에 맞춘 퀘스트를 수행하며 캐릭터를 성장시키는 자기계발 RPG 앱
자세한 건 docs/VISION.md를 참고할 것

## 기술 스택
- 프론트엔드: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- 테스트: Vitest
- 백엔드·DB: Supabase (Postgres, Auth) (예정)
- AI: Claude API (예정)
- CI/CD: GitHub Actions, Vercel (예정)

## 명령어 (모두 web/ 에서 실행. 저장소 루트에는 package.json이 없음)
- 개발 서버: `npm run dev` (localhost:3000)
- CI와 같은 순서로 검사: `npm run lint` → `npm run typecheck` → `npm test` → `npm run build`
- 테스트 파일 하나만: `npx vitest run src/domain/leveling.test.ts`
- 테스트 이름으로 거르기: `npx vitest run -t "calculateLevel"`
- `typecheck`는 `next typegen`으로 라우트 타입(`LayoutProps` 등)을 먼저 만든 뒤 `tsc --noEmit`을 실행함

## 구조
- `web/`: 실제 앱. CI(`.github/workflows/ci.yml`)는 이 폴더만 검사함
  - `src/domain/`: 프레임워크에 의존하지 않는 순수 도메인 코드(`types.ts`, `leveling.ts`)와 테스트. 시각 같은 값은 인자로 받아서 함수를 순수하게 유지함
  - `src/app/`: 라우트 `/`, `/onboarding`, `/quests`, `/character`. `layout.tsx`가 공통 헤더(`NavLinks`)를 그림
  - `src/components/`: 페이지는 서버 컴포넌트로 두고, state가 필요한 곳만 `'use client'`로 경계를 만듦(`QuestBoard`, `NavLinks`). 경계 아래에서 import되는 컴포넌트에는 `'use client'`를 따로 붙이지 않음
  - `src/data/quests.ts`: 샘플 데이터. DB(Supabase)를 연결하기 전까지 임시로 씀
  - import 별칭은 `@/*` → `src/*`
- `playground/react/`: D6 Vite 연습장. CI 대상이 아니고, `web/src/domain`을 상대 경로로 가져옴
- `prototype/`: 정적 HTML 프로토타입. main에 push되면 GitHub Pages로 배포됨(`pages.yml`)
- 문서: 도메인 필드 정의는 `docs/DATA_DICTIONARY.md`, 컴포넌트 트리는 `docs/COMPONENTS.md`, 날짜별 작업 계획은 `docs/plans/`

## 주의할 점
- `web/AGENTS.md`: 설치된 Next.js 16에는 학습 데이터와 다른 API가 있음. 코드를 쓰기 전에 `web/node_modules/next/dist/docs/`를 확인할 것
- tsconfig에 `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`가 켜져 있음. 배열 인덱스 접근 결과는 `undefined`일 수 있다고 보고 다뤄야 함
- CI job 이름 `test`는 브랜치 보호 룰셋의 필수 검사 이름임. 바꾸면 머지가 막힘

## 작업 규칙
- 브랜치, 커밋, PR 규칙은 CONTRIBUTING.md를 따를 것
- 한 번에 큰 변경보다 작은 단위로 나누어 진행하고, 변경 이유와 트레이드오프를 함께 정리할 것
- 설명은 한국어로 할 것

## 하지 말 것
- 비밀 키나 .env 내용을 출력하거나 커밋하지 않기
- main 브랜치에 직접 커밋하거나 force push하지 않기
- docs/til/ 개념 노트는 내가 직접 쓴다. 대신 작성하지 않기

## AI 모드 (매주 이 섹션만 바꾼다)
- 현재: 페어 모드 (D6–D10, 2026-12-08 ~ 12-14)
- 할 것: 작은 단위로 나눠 설명하며 구현하기, 단위마다 학생이 설명하고 리뷰할 때까지 기다리기
- 하지 말 것: 설명 없이 한꺼번에 구현하기, 학생의 확인 없이 넘어가기