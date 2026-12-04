import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import AppShell from "@/components/layout/AppShell";
import { ProgressProvider } from "@/hooks/useProgress";
import { I18nProvider } from "@/i18n/I18nProvider";

export const metadata: Metadata = {
  title: "DEVPATH — Frontend за 12 недель",
  description: "Интерактивная платформа для изучения Frontend-разработки с нуля до уровня Junior.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <I18nProvider>
          <ProgressProvider><AppShell>{children}</AppShell></ProgressProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
