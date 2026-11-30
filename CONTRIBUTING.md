# Contributing Guide

이 저장소의 작업 규칙입니다. 사람과 AI(Claude) 모두 이 규칙을 따릅니다.

## 1. 작업 흐름

1. 이슈를 만든다: 무엇을, 왜 하는지 적는다 (`gh issue create`)
2. main을 최신으로 만든다 (`git switch main` → `git pull`)
3. 브랜치를 만든다 (`git switch -c docs/3-contributing`)
4. 작업하고 커밋한다
5. 푸시하고 PR을 연다 (`git push -u origin 브랜치이름` → `gh pr create`)
6. 셀프 리뷰 코멘트를 1개 이상 남긴다
7. squash merge하고 브랜치를 지운다 (`gh pr merge --squash --delete-branch`)
8. main으로 돌아와 pull한다

## 2. 브랜치 이름

형식: `타입/이슈번호-짧은-설명`

| 타입 | 언제 쓰나 |
|---|---|
| `feat` | 사용자가 쓰는 새 기능 |
| `fix` | 버그 수정 |
| `docs` | 문서만 바뀜 |
| `chore` | 설정, 잡일 (.gitignore 등) |

- 소문자와 하이픈(-)만 쓰고, 띄어쓰기는 쓰지 않는다
- 좋은 예: `docs/3-contributing`, `feat/12-quest-list`
- 나쁜 예: 'edit soemthing' 뭘 고쳤는지 드러나지 않음

## 3. 커밋 메시지

[Conventional Commits](https://www.conventionalcommits.org/ko/v1.0.0/) 형식: `타입: 내용`

- 타입은 소문자: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`
- 콜론(:)은 타입에 붙이고, 콜론 뒤에 한 칸 띄운다
- 내용은 영어 동사 원형으로 시작하고, 마침표는 찍지 않는다

예시:
- `docs: add contributing guide`
- `chore: add node_modules to gitignore`

흔한 실수:
- ❌ `Docs : small changes to D1 and D2` → 대문자를 사용했으며, 콜론이 타입에 떨어져있음

## 4. Pull Request

- 제목은 커밋 메시지와 같은 형식으로 쓴다. squash merge를 하면 **PR 제목이 main의 커밋 제목**이 된다
- 본문에는 무엇을 왜 바꿨는지 1~3줄 쓰고 `Closes #이슈번호`를 넣는다
- 머지 전에 셀프 리뷰 코멘트를 1개 이상 남긴다
- 머지는 squash merge로 한다
- PR 하나에는 한 가지 일만 담는다 (이슈 1개 = 브랜치 1개 = PR 1개). git add 전에 git status로 다른 작업 파일이 섞이지 않았는지 확인한다

## 5. 금지 사항

- main에 직접 커밋하지 않는다: 리뷰 없이 바로 반영되기 때문
- main에 force push하지 않는다: main은 모두가 공유하는 기준 이력이다. 덮어쓰면 다른 사람이나 CI가 가진 커밋과 역사가 어긋나고, 남이 올린 커밋이 사라질 수 있다
- `.env`, API 키, 비밀번호를 커밋하지 않는다:한 번 푸시하면 지워도 이력에 남아서 민감한 정보가 유출될 수도 있음
- 역사를 바꾸는 명령(`commit --amend`, `reset`)을 쓰기 전에는 `git branch --show-current`로 지금 브랜치를 확인한다