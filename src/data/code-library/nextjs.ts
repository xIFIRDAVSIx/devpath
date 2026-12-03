import type { CodeSnippet } from "@/types/library";

export const nextjsSnippets: CodeSnippet[] = [
  {
    id: "nextjs-app-page",
    title: "Страница App Router",
    description: "Создаёт маршрут из файла page.tsx в папке app.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/about/page.tsx
export default function AboutPage() {
  return (
    <main>
      <h1>О проекте</h1>
      <p>DEVPATH помогает изучать Frontend шаг за шагом.</p>
    </main>
  );
}
`,
    explanation: "В App Router маршрут определяется расположением файлов. Папка about вместе с page.tsx создаёт страницу /about. Компонент без директивы use client по умолчанию является Server Component.",
    result: "После запуска приложения страницу можно открыть по адресу /about.",
  },
  {
    id: "nextjs-dynamic-route",
    title: "Динамический маршрут",
    description: "Получает параметр адреса из сегмента в квадратных скобках.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/courses/[slug]/page.tsx

type PageProps = {
  // В современных версиях App Router params передаётся как Promise
  params: Promise<{ slug: string }>;
};

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;

  return (
    <main>
      <h1>Курс: {slug}</h1>
      <p>Здесь можно загрузить данные выбранного курса.</p>
    </main>
  );
}
`,
    explanation: "Сегмент [slug] становится параметром маршрута. В современных версиях Next.js App Router параметры страницы асинхронные, поэтому компонент ожидает Promise через await. Для проекта на другой версии сверяй тип PageProps с документацией этой версии.",
    result: "Адрес /courses/react откроет страницу, где slug будет равен react.",
  },
  {
    id: "nextjs-server-fetch",
    title: "Загрузка данных в Server Component",
    description: "Получает данные на сервере до отправки HTML клиенту.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/posts/page.tsx
type Post = { id: number; title: string };

export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");

  if (!response.ok) {
    throw new Error("Не удалось загрузить публикации");
  }

  const posts = await response.json() as Post[];

  return (
    <main>
      <h1>Публикации</h1>
      <ul>
        {posts.slice(0, 10).map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  );
}
`,
    explanation: "Server Component может быть асинхронным и выполнять запрос до рендера результата. Поведение кеширования fetch зависит от версии Next.js и параметров запроса, поэтому при необходимости указывай политику кеширования явно.",
    result: "Публикации загружаются на сервере, и компонент не требует useEffect или useState для первоначальной загрузки.",
  },
  {
    id: "nextjs-client-counter",
    title: "Клиентский компонент с состоянием",
    description: "Добавляет интерактивность через директиву use client.",
    category: "nextjs",
    language: "tsx",
    code: `
"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked((current) => !current)}
    >
      {liked ? "В избранном" : "Добавить в избранное"}
    </button>
  );
}
`,
    explanation: "Директива use client отмечает границу клиентского модуля, которому нужны обработчики событий, состояние или браузерные API. Её обычно ставят в начале файла до импортов.",
    result: "Кнопка реагирует на нажатие и переключает своё состояние без перезагрузки страницы.",
  },
  {
    id: "nextjs-route-handler",
    title: "Route Handler для GET-запроса",
    description: "Создаёт API endpoint внутри App Router.",
    category: "nextjs",
    language: "typescript",
    code: `
// app/api/status/route.ts
export async function GET() {
  return Response.json({
    status: "ok",
    service: "DEVPATH",
  });
}
`,
    explanation: "Файл route.ts определяет обработчик HTTP-метода внутри папки api/status. Response.json формирует JSON-ответ. Для других методов можно экспортировать функции POST, PUT, PATCH или DELETE.",
    result: "GET-запрос к /api/status возвращает JSON с состоянием сервиса.",
  },
  {
    id: "nextjs-metadata",
    title: "Метаданные страницы",
    description: "Настраивает title и description для конкретного маршрута.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О проекте | DEVPATH",
  description: "Узнай, как устроена образовательная платформа DEVPATH.",
};

export default function AboutPage() {
  return <main><h1>О проекте DEVPATH</h1></main>;
}
`,
    explanation: "Экспорт metadata доступен в Server Components и позволяет Next.js сформировать метатеги страницы. Для значений, зависящих от параметров маршрута, можно использовать generateMetadata.",
    result: "У страницы появляются собственные заголовок вкладки и описание, не заданные вручную через document.head.",
  },
  {
    id: "nextjs-static-params",
    title: "Предварительная генерация динамических маршрутов",
    description: "Возвращает известные значения параметров для статической генерации страниц.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/guides/[slug]/page.tsx
type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: "html-basics" },
    { slug: "css-layout" },
    { slug: "javascript-intro" },
  ];
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  return <h1>Руководство: {slug}</h1>;
}
`,
    explanation: "generateStaticParams сообщает Next.js известные значения динамического сегмента. Это позволяет подготовить соответствующие маршруты во время сборки. Конкретная стратегия обработки неизвестных параметров зависит от настроек маршрута и версии Next.js.",
    result: "При сборке приложение знает список страниц руководств, которые нужно подготовить заранее.",
  },
  {
    id: "nextjs-loading-ui",
    title: "Состояние загрузки через loading.tsx",
    description: "Добавляет автоматический интерфейс загрузки для сегмента маршрута.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <main aria-busy="true" aria-live="polite">
      <h1>Панель управления</h1>
      <p role="status">Загружаем данные...</p>
      <div className="skeleton" aria-hidden="true" />
    </main>
  );
}
`,
    explanation: "Специальный файл loading.tsx задаёт UI загрузки для сегмента маршрута и его дочерних страниц. Его можно использовать как простой fallback, пока содержимое ожидает данные.",
    result: "Пользователь видит состояние загрузки, а не пустую область во время ожидания.",
  },
  {
    id: "nextjs-not-found",
    title: "Страница 404 через not-found.tsx",
    description: "Создаёт интерфейс для отсутствующего маршрута или вызова notFound().",
    category: "nextjs",
    language: "tsx",
    code: `
// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <p>Возможно, адрес изменился или страница была удалена.</p>
      <Link href="/">Вернуться на главную</Link>
    </main>
  );
}
`,
    explanation: "Специальный файл not-found.tsx задаёт UI для состояния Not Found. Внутри страницы или загрузчика данных можно вызвать notFound() из next/navigation, чтобы показать ближайший соответствующий экран.",
    result: "Пользователь получает понятное сообщение и ссылку для возвращения на сайт.",
  },
  {
    id: "nextjs-search-params",
    title: "Чтение параметров поиска на странице",
    description: "Получает query-параметры URL в Server Component.",
    category: "nextjs",
    language: "tsx",
    code: `
// app/search/page.tsx
type SearchPageProps = {
  // В современных версиях App Router searchParams асинхронный
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  return (
    <main>
      <h1>Поиск</h1>
      <p>{query ? "Запрос: " + query : "Введи поисковый запрос."}</p>
    </main>
  );
}
`,
    explanation: "searchParams содержит параметры после знака вопроса в URL. В современных версиях App Router это Promise. Например, /search?q=react передаст строку react. Для старой версии сверяйся с её типами и документацией.",
    result: "Серверная страница может прочитать поисковый запрос и показать соответствующий заголовок или результаты.",
  },
  {
    id: "nextjs-navigation-link",
    title: "Переходы через компонент Link",
    description: "Создаёт клиентскую навигацию между страницами приложения.",
    category: "nextjs",
    language: "tsx",
    code: `
import Link from "next/link";

export default function CourseCard() {
  return (
    <article>
      <h2>Основы React</h2>
      <p>Изучи компоненты, props и состояние.</p>
      {/* Link подходит для переходов внутри приложения */}
      <Link href="/courses/react">Открыть курс</Link>
    </article>
  );
}
`,
    explanation: "Link из next/link используется для навигации между внутренними маршрутами Next.js. Для внешних сайтов обычно используется обычный HTML-элемент a.",
    result: "Внутренняя ссылка ведёт на маршрут курса и использует механизмы навигации Next.js.",
  },
];
