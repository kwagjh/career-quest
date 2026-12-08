import type { Character, Quest } from "./types.js";

export const XP_PER_LEVEL = 100;

/**
 * 0 이상의 정수인지 검증하는 내부 헬퍼 함수 (NaN, 소수, 음수 차단)
 */
function assertValidXp(value: number, fieldName: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${fieldName}는 0 이상의 정수여야 합니다.`);
  }
}

/**
 * ① XP를 받아 현재 레벨을 계산한다. (100 XP당 1레벨 상승, 1레벨부터 시작)
 */
export function calculateLevel(xp: number): number {
  assertValidXp(xp, "XP");
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

/**
 * ② 다음 레벨까지 남은 XP를 계산한다.
 */
export function xpToNextLevel(xp: number): number {
  assertValidXp(xp, "XP");
  return XP_PER_LEVEL - (xp % XP_PER_LEVEL);
}

/**
 * ③ 퀘스트 완료 시 XP가 합산된 '새로운' Character 객체를 반환한다.
 * - 시각(completedAt)을 외부에서 주입받아 동일 입력에 항상 동일 출력을 보장하는 순수 함수
 */
export function applyQuestCompletion(
    character: Character,
    quest: Quest,
    completedAt: string
  ): Character {
    if (!Number.isInteger(character.totalXp)) {
      throw new Error("캐릭터 누적 XP는 정수여야 합니다.");
    }
    if (!Number.isInteger(quest.xp) || quest.xp < 1) {
      throw new Error("퀘스트 XP는 1 이상의 정수여야 합니다.");
    }
  
    return {
      ...character,
      totalXp: character.totalXp + quest.xp,
      updatedAt: completedAt,
    };
  }