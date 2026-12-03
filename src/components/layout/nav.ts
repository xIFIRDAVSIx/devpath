import { LayoutDashboard, Map, BookOpen, Languages, Code2, Dumbbell, MessagesSquare, ClipboardCheck, BarChart3, Settings } from "lucide-react";

export const NAV = [
  { href: "/", label: "Главная", icon: LayoutDashboard },
  { href: "/curriculum", label: "Программа", icon: Map },
  { href: "/lessons", label: "Уроки", icon: BookOpen },
  { href: "/dictionary", label: "Словарь", icon: Languages },
  { href: "/code-library", label: "Библиотека кода", icon: Code2 },
  { href: "/practice", label: "Практика", icon: Dumbbell },
  { href: "/interview", label: "Собеседование", icon: MessagesSquare },
  { href: "/tests", label: "Тесты", icon: ClipboardCheck },
  { href: "/progress", label: "Прогресс", icon: BarChart3 },
  { href: "/settings", label: "Настройки", icon: Settings },
] as const;
