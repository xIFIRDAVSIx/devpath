import Link from "next/link";
/** Временная страница раздела: честно сообщает, на каком этапе раздел будет реализован. Удаляется по мере готовности этапов. */
export default function ComingStage({ title, stage }: { title: string; stage: string }) {
  return (
    <>
      <h1>{title}</h1>
      <p style={{ color: "var(--muted)" }}>Раздел реализуется на этапе: {stage}. Навигация и сохранение прогресса уже работают.</p>
      <Link href="/" style={{ color: "var(--accent)" }}>Вернуться на главную</Link>
    </>
  );
}
