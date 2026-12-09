# D7 이사 계획: web/ → Next.js App Router (Refs #41)

## Context (왜)
- 지금 `web/`은 도메인 코드(`types.ts`, `leveling.ts`)와 vitest 테스트 8개만 있는 Node 프로젝트이고, 화면은 `playground/react`(Vite)에 따로 있다.
- 연습장이 `../../../../web/src/domain/types.ts`처럼 저장소 밖을 거슬러 올라가 도메인을 가져온다. CI는 `web/`만 검사해서 연습장이 깨져도 모른다.
- 목표: `web/`을 Next.js(App Router) 프로젝트로 바꿔 **도메인·테스트·화면을 한 프로젝트**에 두고, 페이지 4개(`/`, `/onboarding`, `/quests`, `/character`)와 공통 레이아웃을 만든다. CI에 lint·typecheck·test·build를 넣는다.
- 결정: 페이지 사이 state 공유는 **오늘 하지 않는다**. `/quests`에 연습장 App을 통째로 옮기고, `/character`는 틀만 만든 뒤 D8에 DB 값으로 채운다.

## 조사에서 찾은 함정 (계획에 반영함)
1. **`git mv web-next web`은 실패한다.** `web-next`는 아직 Git이 모르는(untracked) 폴더라서 `git mv` 대상이 아니다. → `git rm -r web` 후 일반 `mv`, 그리고 `git add web`.
2. **`git rm -r web` 뒤에도 `web/node_modules`가 남는다**(.gitignore라 Git이 안 지움). 그대로 두면 `mv web-next web`이 "폴더가 이미 있음"으로 실패한다. → `rm -rf web` 한 번 더.
3. **`git rm` 전에 domain을 복사해야 한다.** 순서를 바꾸면 도메인 코드가 작업 폴더에서 사라진다.
4. **import 확장자 `.js`**: 도메인은 `module: nodenext`라 `from "./types.js"`로 쓴다. Next.js는 `moduleResolution: bundler`라 확장자가 필요 없다. → `.js`를 지워 통일한다(테스트 파일 포함).
5. **엄격 옵션 2개**: 기존 tsconfig의 `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`가 Next 기본 tsconfig에는 없다. 빼면 도메인 타입 검사가 느슨해진다. → 새 tsconfig에 두 옵션을 추가한다. 빌드가 깨지면 그때 원인을 보고 결정한다.
6. **연습장은 지우지 않는다.** `playground/react`가 `web/src/domain/types.ts`를 상대 경로로 가져오는데, 이사 후에도 같은 경로에 domain이 있어서 계속 동작한다. 정리는 나중에 이슈로.

## 작업 단위 (브랜치 `feat/41-nextjs-migration`, PR 1개, 단위마다 커밋)
각 단위가 끝나면 Claude가 설명 → 학생이 리뷰 질문 1개에 답한 뒤 다음 단위로.

### 단위 1. Next.js 프로젝트 만들기 (저장소 루트에서)
- `npx create-next-app@latest web-next --ts --tailwind --eslint --app --src-dir --use-npm --import-alias "@/*"` (Turbopack 등 추가 질문은 기본값)
- 생성된 파일 중 우리 저장소와 겹치거나 불필요한 것(자체 `.git`, README 등) 확인
- 🔍 리뷰 질문: `src/app/layout.tsx`와 `src/app/page.tsx`는 각각 어떤 URL·역할인가?

### 단위 2. domain과 테스트 옮기기
- `web/src/domain/` 3개 파일 → `web-next/src/domain/`
- import의 `.js` 확장자 제거
- `web-next/package.json`에 `vitest` devDependency, 스크립트 `"test": "vitest run"`, `"typecheck": "tsc --noEmit"`
- tsconfig에 엄격 옵션 2개 추가
- `web-next`에서 `npm test`(8개 통과), `npm run typecheck`
- 🔍 리뷰 질문: `.js` 확장자를 왜 지워도 되는가?

### 단위 3. 폴더 교체
- `git rm -r web` → `rm -rf web` → `mv web-next web` → `git add web`
- `git status`에서 domain 파일이 **renamed/modified**로 보이는지 확인(이력 유지)
- `cd web && npm run dev` → localhost:3000 확인
- 🔍 리뷰 질문: 왜 `git mv`가 아니라 `mv` + `git add`인가?

### 단위 4. 페이지 4개 + 공통 레이아웃
- `src/app/page.tsx`(랜딩), `onboarding/page.tsx`, `quests/page.tsx`, `character/page.tsx`
- `src/app/layout.tsx`: `lang="ko"`, 공통 헤더에 `<NavLinks />`
- `src/components/NavLinks.tsx`: `<Link>` 4개 + `usePathname()`으로 현재 메뉴 강조 → **`'use client'`**
- 🔍 리뷰 질문: `layout.tsx`는 서버 컴포넌트인데 `NavLinks`만 클라이언트인 이유는?

### 단위 5. 연습장 컴포넌트 옮기기
- `playground/react/src/components/*` 4개 → `web/src/components/`
- `data/quests.ts` → `web/src/data/quests.ts`, import를 `@/domain/types`로(상대 경로 `../../../../` 제거)
- 연습장 `App.tsx`의 state·필터 로직 → `src/components/QuestBoard.tsx`(**`'use client'`**), `/quests/page.tsx`는 서버 컴포넌트로 남기고 `<QuestBoard />`만 렌더
- `/character`: 제목과 "D8에 DB 연결 후 표시" 안내만
- 🔍 리뷰 질문: `'use client'`를 붙인 파일 목록과 각각의 이유 (→ 18:40 직접 확인 문항)

### 단위 6. CI 갱신
- `.github/workflows/ci.yml`의 `test` job(working-directory `web` 유지): `npm ci` → `npm run lint` → `npm run typecheck` → `npm test` → `npm run build`
- job 이름 `test`는 유지(룰셋 필수 검사 이름이라 바꾸면 머지가 막힘)
- 🔍 리뷰 질문: `next build`를 CI에 넣으면 `typecheck`·`test`만 있을 때보다 무엇을 더 잡는가?

## 수정·생성 파일 (대표)
- 교체: `web/` 전체(Next.js 프로젝트), `web/src/domain/{types,leveling,leveling.test}.ts`(이동)
- 신규: `web/src/app/{onboarding,quests,character}/page.tsx`, `web/src/components/{NavLinks,QuestBoard,QuestList,QuestCard,XpBar,CharacterPanel}.tsx`, `web/src/data/quests.ts`
- 수정: `.github/workflows/ci.yml`
- 문서: `docs/plans/D7-nextjs.md`(이 계획, 학생이 검토·수정)

## 검증
- `cd web && npm run lint && npm run typecheck && npm test && npm run build` 모두 통과 (빌드 결과에서 페이지별 ○/ƒ 확인)
- `npm run dev` → 4개 페이지를 내비게이션으로 이동, 현재 메뉴 강조, `/quests`에서 완료 클릭 → XP 증가·필터 동작
- PR의 CI `test` 통과 후 squash 머지(`Closes #41`)
- 18:40 `verify.py D7`
