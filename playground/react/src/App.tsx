import { CharacterPanel } from "./components/CharacterPanel.tsx";
import { QUESTS } from "./data/quests.ts";

function App() {
  // TODO(실습 3): completedIds state에서 계산하도록 바꾼다. 지금은 화면 확인용 임시 값.
  const totalXp = 130;

  return (
    <main>
      <h1>Career Quest</h1>
      <CharacterPanel totalXp={totalXp} />
      <p>퀘스트 {QUESTS.length}개</p>
    </main>
  );
}

export default App;
