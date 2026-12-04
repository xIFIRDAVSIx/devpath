import { LayoutDashboard, Map, BookOpen, Languages, Code2, Dumbbell, MessagesSquare, ClipboardCheck, BarChart3, Settings } from "lucide-react";

export const NAV = [
  { href: "/", labelKey: "nav.home", icon: LayoutDashboard },
  { href: "/curriculum", labelKey: "nav.curriculum", icon: Map },
  { href: "/lessons", labelKey: "nav.lessons", icon: BookOpen },
  { href: "/dictionary", labelKey: "nav.dictionary", icon: Languages },
  { href: "/code-library", labelKey: "nav.codeLibrary", icon: Code2 },
  { href: "/practice", labelKey: "nav.practice", icon: Dumbbell },
  { href: "/interview", labelKey: "nav.interview", icon: MessagesSquare },
  { href: "/tests", labelKey: "nav.tests", icon: ClipboardCheck },
  { href: "/progress", labelKey: "nav.progress", icon: BarChart3 },
  { href: "/settings", labelKey: "nav.settings", icon: Settings },
] as const;
