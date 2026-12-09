import type { Quest } from "@/domain/types";
import { QuestCard } from "./QuestCard";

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
    <ul className="grid gap-3">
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
