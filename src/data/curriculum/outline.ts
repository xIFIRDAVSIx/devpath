export interface WeekOutline { week: number; title: string; topics: string[]; }

export const WEEKS: WeekOutline[] = [
  { week: 1, title: "HTML", topics: ["Основы HTML", "Структура HTML-документа", "Теги и атрибуты", "Семантическая разметка", "Ссылки и изображения", "Списки и таблицы", "Формы и HTML-атрибуты"] },
  { week: 2, title: "CSS", topics: ["Основы CSS", "Селекторы", "Цвета и единицы измерения", "Box Model", "Margin и Padding", "Flexbox", "CSS Grid"] },
  { week: 3, title: "CSS и адаптивность", topics: ["Position", "Display", "Псевдоклассы", "Псевдоэлементы", "Адаптивная вёрстка", "Media Queries", "Анимации и переходы"] },
  { week: 4, title: "JavaScript Basics", topics: ["Переменные", "Типы данных", "Операторы", "Условия", "Циклы", "Функции", "Массивы"] },
  { week: 5, title: "JavaScript Advanced", topics: ["Объекты", "Методы массивов", "Destructuring", "Spread и Rest", "Scope", "Closure", "Hoisting"] },
  { week: 6, title: "JavaScript в браузере", topics: ["DOM", "События", "Event Listener", "Формы", "LocalStorage", "JSON", "Fetch API"] },
  { week: 7, title: "Асинхронный JavaScript", topics: ["Callback", "Promise", "Async/Await", "Try/Catch", "HTTP", "REST API", "Работа с сервером"] },
  { week: 8, title: "Git и инструменты", topics: ["Git", "GitHub", "Ветвление и Merge", "npm", "Vite", "DevTools", "Основы TypeScript"] },
  { week: 9, title: "React", topics: ["Основы React", "JSX", "Компоненты", "Props", "State", "События в React", "Conditional Rendering"] },
  { week: 10, title: "React Advanced", topics: ["Обзор Hooks", "useState", "useEffect", "useRef", "Context API", "React Router", "Работа с API"] },
  { week: 11, title: "Next.js", topics: ["Основы Next.js", "App Router", "Layout и Pages", "Server и Client Components", "Routing", "SEO", "Deployment"] },
  { week: 12, title: "Итоговый проект", topics: ["Планирование приложения", "Архитектура", "Разработка интерфейса", "API и состояние", "Исправление ошибок и оптимизация", "Деплой на Vercel", "Подготовка к собеседованию"] },
];

export const dayTitle = (day: number) => WEEKS[Math.floor((day - 1) / 7)].topics[(day - 1) % 7];
export const weekOf = (day: number) => Math.floor((day - 1) / 7) + 1;
