import type { Quest } from "@/domain/types";

type QuestCardProps = {
  quest: Quest;
  completed: boolean;
  onComplete: (questId: string) => void;
};

export function QuestCard({ quest, completed, onComplete }: QuestCardProps) {
  const stars = "★".repeat(quest.difficulty) + "☆".repeat(5 - quest.difficulty);

  return (
    <article
      className={
        completed
          ? "rounded-lg border border-zinc-200 bg-zinc-100 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900"
          : "rounded-lg border border-zinc-200 px-4 py-3 dark:border-zinc-800"
      }
    >
      <h3 className={completed ? "font-semibold line-through" : "font-semibold"}>
        {quest.title}
      </h3>
      <p className="text-sm">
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
        className="mt-2 rounded-md bg-emerald-700 px-3 py-1 text-sm font-semibold text-white hover:bg-emerald-800 disabled:bg-zinc-400"
      >
        {completed ? "완료됨" : "완료"}
      </button>
    </article>
  );
}
