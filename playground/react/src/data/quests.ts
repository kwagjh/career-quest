import type { Quest } from "../../../../web/src/domain/types.ts";

// 프로토타입(prototype/quests.html)의 퀘스트 5개를 도메인 타입에 맞춘 샘플 데이터.
// 앱이 도는 동안 바뀌지 않으므로 state가 아니라 상수로 둔다.
export const QUESTS: Quest[] = [
  { id: "q1", visionId: "v1", title: "첫 페이지 만들기", category: "project", difficulty: 3, xp: 100, verificationType: "self" },
  { id: "q2", visionId: "v1", title: "DOM 사용하기", category: "study", difficulty: 2, xp: 80, verificationType: "self" },
  { id: "q3", visionId: "v1", title: "배포하기", category: "project", difficulty: 4, xp: 150, verificationType: "self" },
  { id: "q4", visionId: "v1", title: "오답노트 작성", category: "study", difficulty: 1, xp: 50, verificationType: "self" },
  { id: "q5", visionId: "v1", title: "API 구현하기", category: "project", difficulty: 5, xp: 200, verificationType: "self" },
];
