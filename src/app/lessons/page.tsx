"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useProgress } from "@/hooks/useProgress";
import { useI18n } from "@/i18n/I18nProvider";

export default function LessonsIndex() {
  const router = useRouter();
  const { ready, currentDay } = useProgress();
  const { t } = useI18n();
  useEffect(() => { if (ready) router.replace(`/lessons/${currentDay}`); }, [ready, currentDay, router]);
  return <p style={{ color: "var(--muted)" }}>{t("lessonsIndex.opening")}</p>;
}
