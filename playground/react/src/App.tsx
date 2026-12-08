import { useState } from "react";
import { CharacterPanel } from "./components/CharacterPanel.tsx";
import { QuestList } from "./components/QuestList.tsx";
import { QUESTS } from "./data/quests.ts";

function App() {
  // state: 사용자가 바꾸고, 다른 값으로 계산할 수 없는 것만 둔다.
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // 계산값: 렌더링할 때마다 state에서 다시 계산한다 (state로 두지 않는다).
  const totalXp = QUESTS.filter((quest) => completedIds.includes(quest.id))
    .reduce((sum, quest) => sum + quest.xp, 0);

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
      <QuestList
        quests={QUESTS}
        completedIds={completedIds}
        onComplete={handleComplete}
      />
    </main>
  );
}

export default App;
