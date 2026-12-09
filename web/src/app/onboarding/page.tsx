// /onboarding. 목표 직무 입력 폼은 D8(DB)·D10(Server Action) 이후에 만든다.
export default function OnboardingPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">시작하기</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        목표 직무와 목표 연도를 입력하는 화면이에요. (D8 이후 구현 예정)
      </p>
    </section>
  );
}
