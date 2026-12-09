import { XP_PER_LEVEL, calculateLevel, xpToNextLevel } from "@/domain/leveling";
import { XpBar } from "./XpBar";

type CharacterPanelProps = {
  totalXp: number;
};

export function CharacterPanel({ totalXp }: CharacterPanelProps) {
  const level = calculateLevel(totalXp);
  const remaining = xpToNextLevel(totalXp);
  const currentInLevel = XP_PER_LEVEL - remaining;

  return (
    <section
      aria-labelledby="character-title"
      className="flex flex-col gap-2 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
    >
      <h2 id="character-title" className="text-lg font-bold">
        내 캐릭터
      </h2>
      <p>
        레벨 {level} · 누적 {totalXp} XP · 다음 레벨까지 {remaining} XP
      </p>
      <XpBar current={currentInLevel} max={XP_PER_LEVEL} />
    </section>
  );
}
