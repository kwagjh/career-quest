export type QuestDifficulty = 1 | 2 | 3 | 4 | 5;
export type QuestCategory = "certificate" | "project" | "study" | "career";
export type VerificationType = "self" | "quiz" | "certificate";
export type XpEventReason = "QUEST_COMPLETED" | "QUEST_CANCELLED" | "MANUAL_ADJUST";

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

export type XpEvent = {
  id: string;
  userId: string;
  questId?: string;
  deltaXp: number;
  balanceAfter: number;
  reason: XpEventReason;
  createdAt: string;
};