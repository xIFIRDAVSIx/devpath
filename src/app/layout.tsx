import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import AppShell from "@/components/layout/AppShell";
import { ProgressProvider } from "@/hooks/useProgress";

export const metadata: Metadata = {
  title: "DEVPATH — Frontend за 12 недель",
  description: "Интерактивная платформа для изучения Frontend-разработки с нуля до уровня Junior.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <ProgressProvider><AppShell>{children}</AppShell></ProgressProvider>
      </body>
    </html>
  );
}
