import type { Test } from "@/types/tests";

export const week11: Test = {
  "id": "week-11",
  "title": "Неделя 11. Next.js: App Router",
  "scope": "week",
  "week": 11,
  "questions": [
    {
      "id": "w11-q01",
      "kind": "single",
      "text": "Какую роль играет папка app в App Router Next.js?",
      "topic": "App Router",
      "lessonDay": 71,
      "options": [
        {
          "id": "a",
          "text": "Только хранит изображения"
        },
        {
          "id": "b",
          "text": "Определяет маршруты, layouts и специальные файлы сегментов"
        },
        {
          "id": "c",
          "text": "Заменяет node_modules"
        },
        {
          "id": "d",
          "text": "Заменяет TypeScript"
        }
      ],
      "correct": "b",
      "explanation": "App Router использует app для определения маршрутов, layouts, страниц и специальных файлов вроде loading, error и route. Набор деталей может зависеть от версии Next.js."
    },
    {
      "id": "w11-q02",
      "kind": "single",
      "text": "Как создать динамический сегмент posts в App Router?",
      "topic": "Динамические маршруты",
      "lessonDay": 73,
      "options": [
        {
          "id": "a",
          "text": "app/posts/:id/page.tsx"
        },
        {
          "id": "b",
          "text": "app/posts/[id]/page.tsx"
        },
        {
          "id": "c",
          "text": "app/posts/{id}/page.tsx"
        },
        {
          "id": "d",
          "text": "app/posts/id/page.tsx"
        }
      ],
      "correct": "b",
      "explanation": "Квадратные скобки задают динамический сегмент. app/posts/[id]/page.tsx соответствует адресам /posts/1 и /posts/hello."
    },
    {
      "id": "w11-q03",
      "kind": "multiple",
      "text": "Какие утверждения о Server и Client Components верны?",
      "topic": "Server и Client Components",
      "lessonDay": 74,
      "options": [
        {
          "id": "a",
          "text": "Компоненты App Router по умолчанию серверные"
        },
        {
          "id": "b",
          "text": "use client обозначает клиентскую границу модуля"
        },
        {
          "id": "c",
          "text": "Client Component может использовать state и обработчики событий"
        },
        {
          "id": "d",
          "text": "Любой компонент, импортированный серверным, автоматически клиентский"
        }
      ],
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "В App Router компоненты по умолчанию серверные. use client задаёт клиентскую границу модуля и его зависимостей. Client Components поддерживают интерактивность. Сам импорт компонента в серверный не превращает его автоматически в клиентский."
    },
    {
      "id": "w11-q04",
      "kind": "truefalse",
      "text": "Файл loading.tsx может задавать интерфейс загрузки сегмента App Router.",
      "topic": "Состояния загрузки",
      "lessonDay": 76,
      "correct": true,
      "explanation": "loading.tsx — специальный файл для UI загрузки сегмента, который Next.js может использовать вместе с Suspense."
    },
    {
      "id": "w11-q05",
      "kind": "find-bug",
      "text": "В какой строке некорректно используется Link?",
      "topic": "Навигация Next.js",
      "lessonDay": 75,
      "code": "import Link from \"next/link\";\nexport default function Menu() {\n  return <Link>Профиль</Link>;\n}",
      "options": [
        {
          "id": "line-1",
          "text": "Импорт некорректен"
        },
        {
          "id": "line-2",
          "text": "Компонент не может возвращать JSX"
        },
        {
          "id": "line-3",
          "text": "У Link отсутствует href"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-3",
      "explanation": "Link должен получить адрес через href: <Link href=\"/profile\">Профиль</Link>. В используемой версии Next.js TypeScript подскажет, что обязательный href отсутствует."
    },
    {
      "id": "w11-q06",
      "kind": "predict",
      "text": "Какое значение slug соответствует URL /blog/hello-world?",
      "topic": "Параметры маршрута",
      "lessonDay": 73,
      "code": "// app/blog/[slug]/page.tsx\n// URL: /blog/hello-world",
      "options": [
        {
          "id": "a",
          "text": "blog"
        },
        {
          "id": "b",
          "text": "hello-world"
        },
        {
          "id": "c",
          "text": "[slug]"
        },
        {
          "id": "d",
          "text": "undefined всегда"
        }
      ],
      "correct": "b",
      "explanation": "Динамический сегмент [slug] получает соответствующую часть URL, здесь это hello-world. Тип и способ получения params могут различаться между версиями Next.js."
    },
    {
      "id": "w11-q07",
      "kind": "single",
      "text": "Для чего предназначен Route Handler в route.ts?",
      "topic": "Route Handlers",
      "lessonDay": 77,
      "options": [
        {
          "id": "a",
          "text": "Для серверных обработчиков HTTP-методов по маршруту"
        },
        {
          "id": "b",
          "text": "Для CSS"
        },
        {
          "id": "c",
          "text": "Для React-хуков"
        },
        {
          "id": "d",
          "text": "Для Git"
        }
      ],
      "correct": "a",
      "explanation": "Route Handler задаёт обработчики HTTP-методов, например GET или POST, в файле route.ts и возвращает Response/NextResponse."
    },
    {
      "id": "w11-q08",
      "kind": "practical",
      "text": "Преобразуйте URL-slug в заголовок: дефисы замените пробелами, первую букву сделайте заглавной.",
      "topic": "Динамические маршруты и slug",
      "lessonDay": 73,
      "functionName": "getPostTitle",
      "starterCode": "function getPostTitle(slug) {\n  // Верните читаемый заголовок.\n}",
      "tests": [
        {
          "label": "Обычный slug",
          "args": [
            "hello-world"
          ],
          "expected": "Hello world"
        },
        {
          "label": "Один сегмент",
          "args": [
            "react"
          ],
          "expected": "React"
        },
        {
          "label": "Пустая строка",
          "args": [
            ""
          ],
          "expected": ""
        },
        {
          "label": "Несколько дефисов",
          "args": [
            "next-js-app-router"
          ],
          "expected": "Next js app router"
        }
      ],
      "correct": "Читаемый заголовок с заглавной первой буквой.",
      "explanation": "Замените дефисы пробелами, затем измените первый символ непустой строки на верхний регистр. Не требуется капитализировать каждое слово."
    },
    {
      "id": "w11-q09",
      "kind": "single",
      "text": "Что обычно делает generateMetadata в App Router?",
      "topic": "Metadata и SEO",
      "lessonDay": 76,
      "options": [
        {
          "id": "a",
          "text": "Генерирует метаданные title, description и другие"
        },
        {
          "id": "b",
          "text": "Создаёт таблицу БД"
        },
        {
          "id": "c",
          "text": "Заменяет layout"
        },
        {
          "id": "d",
          "text": "Запускает CSS-анимации"
        }
      ],
      "correct": "a",
      "explanation": "generateMetadata позволяет вычислять метаданные страницы на основе параметров или данных. Конкретные нюансы API зависят от версии Next.js."
    }
  ]
};
