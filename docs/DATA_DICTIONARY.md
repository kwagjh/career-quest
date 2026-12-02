# Data Dictionary

## User
서비스를 이용하는 사용자 1명.

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|---|---|---|---|---|
| `id` | `string` | Y | PK. 사용자 고유 식별자 (UUID) | `"usr_01J9X8A7B6"` |
| `email` | `string` | Y | Unique. 로그인 및 알림 수신 이메일 | `"junho@example.com"` |
| `name` | `string` | Y | 사용자 표시 이름 (1자 이상) | `"준호"` |
| `createdAt` | `string` | Y | 가입 일시 (ISO 8601 형식) | `"2026-12-02T14:00:00Z"` |

## CareerVision
사용자가 설정한 목표 직무와 커리어 로드맵 기준점.

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|---|---|---|---|---|
| `id` | `string` | Y | PK. 커리어 비전 고유 식별자 | `"vis_01J9X8C1D2"` |
| `userId` | `string` | Y | FK (`User.id` 참조). 비전 소유자 | `"usr_01J9X8A7B6"` |
| `targetRole` | `string` | Y | 목표 직무명 | `"Data & AI Engineer"` |
| `targetYear` | `number` | Y | 목표 달성 연도 (2026 이상 정수) | `2027` |
| `summary` | `string` | N | 비전 상세 설명 및 달성 동기 | `"데이터 파이프라인과 AI 모델 서빙 역량을 갖춘 엔지니어"` |
| `updatedAt` | `string` | Y | 최종 수정 일시 (ISO 8601 형식) | `"2026-12-02T14:15:00Z"` |

## Quest
커리어 비전 달성을 위해 수행하는 개별 실행 과제 (완료 상태는 `XpEvent`에서 파생).

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|---|---|---|---|---|
| `id` | `string` | Y | PK. 퀘스트 고유 식별자 | `"qst_01J9X8E3F4"` |
| `visionId` | `string` | Y | FK (`CareerVision.id` 참조). 소속 비전 | `"vis_01J9X8C1D2"` |
| `title` | `string` | Y | 퀘스트 제목 | `"Databricks Associate 자격증 취득"` |
| `category` | `"certificate" \| "project" \| "study" \| "career"` | Y | 표준화된 퀘스트 분류 코드 | `"certificate"` |
| `difficulty` | `1 \| 2 \| 3 \| 4 \| 5` | Y | 난이도 등급 (1~5 정수, 런타임 검증 대상) | `4` |
| `xp` | `number` | Y | 완료 시 획득하는 경험치 (1 이상 정수, 런타임 검증 대상) | `300` |
| `verificationType` | `"self" \| "quiz" \| "certificate"` | Y | 완료 검증 방식 (자가체크/퀴즈/인증서) | `"certificate"` |

## Character
사용자의 누적 경험치와 성장 상태를 나타내는 집계 스냅샷 프로필.

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|---|---|---|---|---|
| `userId` | `string` | Y | PK & FK (`User.id` 참조). 사용자당 1개 생성 | `"usr_01J9X8A7B6"` |
| `nickname` | `string` | Y | 캐릭터 닉네임 | `"데이터모험가"` |
| `totalXp` | `number` | Y | 집계 스냅샷: `SUM(XpEvent.deltaXp)`. 성능을 위해 저장 (정수, 완료 취소로 음수 가능. 레벨을 계산할 때 호출하는 쪽에서 0으로 보정, **미구현**) | `1250` |
| `updatedAt` | `string` | Y | 마지막 XP 변동 일시 (ISO 8601 형식) | `"2026-12-02T14:30:00Z"` |

## XpEvent
경험치 획득 및 차감 내역을 수정·삭제 없이 쌓는 감사(Audit) 원장 로그.

| 필드명 | 타입 | 필수 | 설명 | 예시 |
|---|---|---|---|---|
| `id` | `string` | Y | PK. 이벤트 고유 식별자 | `"evt_01J9X8G5H6"` |
| `userId` | `string` | Y | FK (`User.id` 참조). XP 변동 대상 사용자 | `"usr_01J9X8A7B6"` |
| `questId` | `string` | 조건부 | FK (`Quest.id` 참조). `QUEST_*`는 필수, `MANUAL_ADJUST`는 없음 | `"qst_01J9X8E3F4"` |
| `deltaXp` | `number` | Y | 0이 아닌 정수. 완료는 양수, 취소는 원래 완료의 `-deltaXp`, 수동 조정은 양수·음수 모두 가능 | `300` |
| `balanceAfter` | `number` | Y | 감사 스냅샷: 이벤트 반영 직후 `Character.totalXp` (정수, 음수 가능) | `1250` |
| `reason` | `"QUEST_COMPLETED" \| "QUEST_CANCELLED" \| "MANUAL_ADJUST"` | Y | 표준화된 변동 사유 코드 | `"QUEST_COMPLETED"` |
| `createdAt` | `string` | Y | 이벤트 발생 일시 (ISO 8601 형식) | `"2026-12-02T14:30:00Z"` |
| `sequence` | `number` | Y | 사용자별 이벤트 순번 (1부터 증가, `(userId, sequence)` Unique) | `12` |

---

### 설계 결정

1. **파생값 저장 기준:** `totalXp`와 `balanceAfter`는 전체 이벤트 집계 비용을 줄이고 시점별 잔액을 감사하기 위해 스냅샷으로 저장한다. `level`은 `totalXp`에서 `O(1)`로 계산한다. `isCompleted`는 해당 `questId`의 `QUEST_COMPLETED` 수에서 `QUEST_CANCELLED` 수를 뺀 값이 1일 때 참이다. 이 값은 0 또는 1이어야 하며, 저장하지 않고 이벤트를 집계해 구한다.
2. **중복 완료 방지와 취소 이력 공존 (D8에서 확정):** 취소한 퀘스트의 재완료를 허용할지와 중복 완료를 막는 방식은 D8 DB 설계 때 정한다.
   - 후보 A: `QUEST_COMPLETED` 행에 `(userId, questId)` 부분 유니크를 건다. 한 번 취소한 퀘스트는 다시 완료할 수 없다.
   - 후보 B: 서비스 로직에서 완료 수 − 취소 수가 0일 때만 완료를 허용한다. 동시 요청에 대비해 트랜잭션 안에서 검사한다.
3. **도메인 코드값 표준화 (`QuestCategory`):** 자유 문자열 입력으로 인한 표기 불일치(`"자격증"` vs `"certification"`)를 원천 차단하기 위해 `category`를 리터럴 유니온 타입으로 제한한다.
4. **원장 순서와 음수 잔액:** 최신 순서는 `createdAt`이 아닌 `sequence`로 판단한다. 순번 발급, 이벤트 추가, `totalXp` 갱신은 사용자 단위로 직렬화한 한 트랜잭션에서 처리한다. 반영 후 잔액이 음수가 되는 음수 `MANUAL_ADJUST`는 거부한다. `QUEST_CANCELLED`는 음수 잔액을 허용하여 취소 가능성과 `SUM(deltaXp) = totalXp`를 보장한다.
5. **이번 달 목표 범위:** 커리어 목표만 지원하므로 `CareerVision.targetRole`을 필수로 유지한다. 취미·수험 트랙은 이후 모델을 일반화할 때 추가한다.
