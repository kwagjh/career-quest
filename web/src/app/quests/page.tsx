import { QuestBoard } from "@/components/QuestBoard";

// /quests. 페이지 자체는 서버 컴포넌트로 두고, 상태가 필요한 부분(QuestBoard)만 클라이언트로 내린다.
export default function QuestsPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">퀘스트</h1>
      <QuestBoard />
    </section>
  );
}
