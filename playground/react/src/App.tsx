import { useState } from "react";
import { CharacterPanel } from "./components/CharacterPanel.tsx";
import { QuestList } from "./components/QuestList.tsx";
import { QUESTS } from "./data/quests.ts";

type Filter = "all" | "active" | "done";

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "미완료" },
  { value: "done", label: "완료" },
];

function App() {
  // state: 사용자가 바꾸고, 다른 값으로 계산할 수 없는 것만 둔다.
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  // 계산값: 렌더링할 때마다 state에서 다시 계산한다 (state로 두지 않는다).
  const totalXp = QUESTS.filter((quest) => completedIds.includes(quest.id))
    .reduce((sum, quest) => sum + quest.xp, 0);

  const visibleQuests = QUESTS.filter((quest) => {
    const done = completedIds.includes(quest.id);
    if (filter === "active") return !done;
    if (filter === "done") return done;
    return true;
  });

  function handleComplete(questId: string) {
    setCompletedIds((prev) =>
      prev.includes(questId) ? prev : [...prev, questId],
    );
  }

  return (
    <main>
      <h1>Career Quest</h1>
      <CharacterPanel totalXp={totalXp} />
      <h2>퀘스트</h2>
      <div className="filters" role="group" aria-label="퀘스트 필터">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <QuestList
        quests={visibleQuests}
        completedIds={completedIds}
        onComplete={handleComplete}
      />
    </main>
  );
}

export default App;
