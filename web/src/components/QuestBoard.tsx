"use client";

import { useState } from "react";
import { QUESTS } from "@/data/quests";
import { CharacterPanel } from "./CharacterPanel";
import { QuestList } from "./QuestList";

// 연습장 App.tsx를 옮긴 것. useState와 클릭 이벤트가 있으니 브라우저에서 돌아야 한다 → 'use client'.
// 이 파일이 '클라이언트 경계'라서, 여기서 import한 CharacterPanel·QuestList·QuestCard·XpBar도
// 이 화면에서는 클라이언트 쪽으로 함께 간다. 그래서 그 파일들에는 'use client'를 따로 붙이지 않는다.

type Filter = "all" | "active" | "done";

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "미완료" },
  { value: "done", label: "완료" },
];

export function QuestBoard() {
  // state: 사용자가 바꾸고, 다른 값으로 계산할 수 없는 것만 둔다.
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  // 계산값: 렌더링할 때마다 state에서 다시 계산한다 (state로 두지 않는다).
  const totalXp = QUESTS.filter((quest) => completedIds.includes(quest.id)).reduce(
    (sum, quest) => sum + quest.xp,
    0,
  );

  const visibleQuests = QUESTS.filter((quest) => {
    const done = completedIds.includes(quest.id);
    if (filter === "active") return !done;
    if (filter === "done") return done;
    return true;
  });

  function handleComplete(questId: string) {
    setCompletedIds((prev) => (prev.includes(questId) ? prev : [...prev, questId]));
  }

  return (
    <div className="flex flex-col gap-6">
      <CharacterPanel totalXp={totalXp} />
      <div className="flex gap-2" role="group" aria-label="퀘스트 필터">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={
              filter === option.value
                ? "rounded-md bg-zinc-900 px-3 py-1 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "rounded-md border border-zinc-300 px-3 py-1 text-sm dark:border-zinc-700"
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      <QuestList quests={visibleQuests} completedIds={completedIds} onComplete={handleComplete} />
    </div>
  );
}
