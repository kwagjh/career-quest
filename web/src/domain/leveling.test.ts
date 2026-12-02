import { describe, it, expect } from "vitest";
import {
  calculateLevel,
  xpToNextLevel,
  applyQuestCompletion,
} from "./leveling.js";
import type { Character, Quest } from "./types.js";

describe("calculateLevel", () => {
  it("1. 0XP는 1레벨이다", () => {
    expect(calculateLevel(0)).toBe(1);
  });

  it("2. 경계값 테스트: 99XP는 1레벨이고, 100XP는 2레벨이다", () => {
    expect(calculateLevel(99)).toBe(1);
    expect(calculateLevel(100)).toBe(2);
  });

  it("3. 음수, 소수, NaN이 입력되면 에러를 던진다", () => {
    expect(() => calculateLevel(-1)).toThrow();
    expect(() => calculateLevel(150.5)).toThrow();
    expect(() => calculateLevel(NaN)).toThrow();
  });
});

describe("xpToNextLevel", () => {
  it("4. 다음 레벨까지 남은 XP를 정확히 계산한다", () => {
    expect(xpToNextLevel(0)).toBe(100);
    expect(xpToNextLevel(150)).toBe(50);
    expect(xpToNextLevel(199)).toBe(1);
    expect(xpToNextLevel(200)).toBe(100);
  });

  it("유효하지 않은 XP(음수, NaN, 소수)가 입력되면 에러를 던진다", () => {
    expect(() => xpToNextLevel(-10)).toThrow();
    expect(() => xpToNextLevel(NaN)).toThrow();
    expect(() => xpToNextLevel(10.5)).toThrow();
  });
});

describe("applyQuestCompletion", () => {
  const initialCharacter: Character = {
    userId: "usr_01",
    nickname: "데이터모험가",
    totalXp: 50,
    updatedAt: "2026-12-02T14:00:00Z",
  };

  const questA: Quest = {
    id: "qst_01",
    visionId: "vis_01",
    title: "SQLD 자격증 취득",
    category: "certificate",
    difficulty: 3,
    xp: 120,
    verificationType: "certificate",
  };

  const questB: Quest = {
    id: "qst_02",
    visionId: "vis_01",
    title: "토이 프로젝트 배포",
    category: "project",
    difficulty: 4,
    xp: 200,
    verificationType: "self",
  };

  it("5. 여러 퀘스트를 연속으로 완료하면 XP가 정확히 누적되고 완료 시각이 반영된다", () => {
    const firstCompletedAt = "2026-12-02T15:00:00Z";
    const secondCompletedAt = "2026-12-02T16:00:00Z";

    const afterFirst = applyQuestCompletion(
      initialCharacter,
      questA,
      firstCompletedAt
    );
    const afterSecond = applyQuestCompletion(
      afterFirst,
      questB,
      secondCompletedAt
    );

    expect(afterFirst.totalXp).toBe(170);
    expect(afterFirst.updatedAt).toBe(firstCompletedAt);

    expect(afterSecond.totalXp).toBe(370);
    expect(afterSecond.updatedAt).toBe(secondCompletedAt);
    expect(calculateLevel(afterSecond.totalXp)).toBe(4);
  });

  it("6. 퀘스트를 완료한 뒤에도 원본 character 객체는 변하지 않는다", () => {
    const completedAt = "2026-12-02T15:00:00Z";
    const updatedCharacter = applyQuestCompletion(
      initialCharacter,
      questA,
      completedAt
    );

    expect(updatedCharacter.totalXp).toBe(170);
    expect(initialCharacter.totalXp).toBe(50);
    expect(initialCharacter.updatedAt).toBe("2026-12-02T14:00:00Z");
    expect(updatedCharacter).not.toBe(initialCharacter);
  });
  it("7. XP가 0인 퀘스트는 거부한다", () => {
    const zeroQuest: Quest = { ...questA, xp: 0 };
    expect(() =>
      applyQuestCompletion(initialCharacter, zeroQuest, "2026-12-02T15:00:00Z")
    ). toThrow();
  });
});