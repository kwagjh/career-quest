import {
  XP_PER_LEVEL,
  calculateLevel,
  xpToNextLevel,
} from "../../../../web/src/domain/leveling.ts";
import { XpBar } from "./XpBar.tsx";

type CharacterPanelProps = {
  totalXp: number;
};

export function CharacterPanel({ totalXp }: CharacterPanelProps) {
  const level = calculateLevel(totalXp);
  const remaining = xpToNextLevel(totalXp);
  const currentInLevel = XP_PER_LEVEL - remaining;

  return (
    <section className="character-panel" aria-labelledby="character-title">
      <h2 id="character-title">내 캐릭터</h2>
      <p>
        레벨 {level} · 누적 {totalXp} XP · 다음 레벨까지 {remaining} XP
      </p>
      <XpBar current={currentInLevel} max={XP_PER_LEVEL} />
    </section>
  );
}
