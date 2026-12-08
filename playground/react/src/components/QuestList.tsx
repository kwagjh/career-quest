import type { Quest } from "../../../../web/src/domain/types.ts";
import { QuestCard } from "./QuestCard.tsx";

type QuestListProps = {
  quests: Quest[];
  completedIds: string[];
  onComplete: (questId: string) => void;
};

export function QuestList({ quests, completedIds, onComplete }: QuestListProps) {
  if (quests.length === 0) {
    return <p>표시할 퀘스트가 없어요.</p>;
  }

  return (
    <ul className="quest-list">
      {quests.map((quest) => (
        <li key={quest.id}>
          <QuestCard
            quest={quest}
            completed={completedIds.includes(quest.id)}
            onComplete={onComplete}
          />
        </li>
      ))}
    </ul>
  );
}
