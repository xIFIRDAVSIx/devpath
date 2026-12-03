"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useProgress } from "@/hooks/useProgress";

export default function LessonsIndex() {
  const router = useRouter();
  const { ready, currentDay } = useProgress();
  useEffect(() => { if (ready) router.replace(`/lessons/${currentDay}`); }, [ready, currentDay, router]);
  return <p style={{ color: "var(--muted)" }}>Открываем текущий урок…</p>;
}
