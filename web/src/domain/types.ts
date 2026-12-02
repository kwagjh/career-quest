export type QuestDifficulty = 1 | 2 | 3 | 4 | 5;
export type QuestCategory = "certificate" | "project" | "study" | "career";
export type VerificationType = "self" | "quiz" | "certificate";

export type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

export type CareerVision = {
  id: string;
  userId: string;
  targetRole: string;
  targetYear: number;
  summary?: string;
  updatedAt: string;
};

export type Quest = {
  id: string;
  visionId: string;
  title: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  xp: number;
  verificationType: VerificationType;
};

export type Character = {
  userId: string;
  nickname: string;
  totalXp: number;
  updatedAt: string;
};

type XpEventBase = {
  id: string;
  userId: string;
  sequence: number;
  deltaXp: number;
  balanceAfter: number;
  createdAt: string;
};

type QuestXpEvent = XpEventBase & {
  reason: "QUEST_COMPLETED" | "QUEST_CANCELLED";
  questId: string;
};

type ManualXpEvent = XpEventBase & {
  reason: "MANUAL_ADJUST";
  questId?: never;
};

export type XpEvent = QuestXpEvent | ManualXpEvent;
export type XpEventReason = XpEvent["reason"];