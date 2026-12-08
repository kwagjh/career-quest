import { CharacterPanel } from "./components/CharacterPanel.tsx";
import { QuestList } from "./components/QuestList.tsx";
import { QUESTS } from "./data/quests.ts";

function App() {
  // TODO(실습 3): completedIds state에서 계산하도록 바꾼다. 지금은 화면 확인용 임시 값.
  const totalXp = 130;
  const completedIds: string[] = [];

  return (
    <main>
      <h1>Career Quest</h1>
      <CharacterPanel totalXp={totalXp} />
      <h2>퀘스트</h2>
      <QuestList
        quests={QUESTS}
        completedIds={completedIds}
        onComplete={(questId) => console.log("완료 클릭:", questId)}
      />
    </main>
  );
}

export default App;
