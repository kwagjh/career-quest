import Link from "next/link";

// / (랜딩). 상태도 이벤트도 없으니 서버 컴포넌트 그대로 둔다.
export default function Home() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">커리어를 퀘스트로 키우세요</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        목표 직무를 정하면 퀘스트가 생기고, 퀘스트를 완료하면 캐릭터가 성장해요.
      </p>
      <Link
        href="/onboarding"
        className="w-fit rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800"
      >
        시작하기
      </Link>
    </section>
  );
}
