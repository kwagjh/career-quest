import type { Quest } from "../../../../web/src/domain/types.ts";

type QuestCardProps = {
  quest: Quest;
  completed: boolean;
  onComplete: (questId: string) => void;
};

export function QuestCard({ quest, completed, onComplete }: QuestCardProps) {
  const stars = "★".repeat(quest.difficulty) + "☆".repeat(5 - quest.difficulty);

  return (
    <article className={completed ? "quest-card completed" : "quest-card"}>
      <h3>{quest.title}</h3>
      <p>
        <span role="img" aria-label={`난이도 5점 중 ${quest.difficulty}점`}>
          {stars}
        </span>
        {" · "}
        {quest.xp} XP
      </p>
      <button
        type="button"
        disabled={completed}
        onClick={() => onComplete(quest.id)}
      >
        {completed ? "완료됨" : "완료"}
      </button>
    </article>
  );
}
