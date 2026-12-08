import { calculateLevel } from "../../../web/src/domain/leveling.ts";
import { QUESTS } from "./data/quests.ts";

function App() {
  return (
    <main>
      <h1>Career Quest</h1>
      <p>
        퀘스트 {QUESTS.length}개 · 시작 레벨 {calculateLevel(0)}
      </p>
    </main>
  );
}

export default App;
