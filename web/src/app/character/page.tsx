// /character. 캐릭터의 XP·레벨은 D8에 DB 값으로 채운다.
export default function CharacterPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">캐릭터</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        D8에 데이터베이스를 연결하면 내 XP와 레벨이 여기에 표시돼요.
      </p>
    </section>
  );
}
