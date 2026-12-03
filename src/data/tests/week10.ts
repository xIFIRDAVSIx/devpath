import type { Test } from "@/types/tests";

export const week10: Test = {
  "id": "week-10",
  "title": "Неделя 10. React: продвинутый уровень",
  "scope": "week",
  "week": 10,
  "questions": [
    {
      "id": "w10-q01",
      "kind": "single",
      "text": "Для чего обычно используют useEffect?",
      "topic": "useEffect",
      "lessonDay": 64,
      "options": [
        {
          "id": "a",
          "text": "Для всех вычислений при рендере"
        },
        {
          "id": "b",
          "text": "Для синхронизации компонента с внешней системой"
        },
        {
          "id": "c",
          "text": "Для создания компонента"
        },
        {
          "id": "d",
          "text": "Для обязательной мемоизации функций"
        }
      ],
      "correct": "b",
      "explanation": "useEffect предназначен для синхронизации с внешними системами: подписками, таймерами, браузерными API и некоторыми запросами. Чистые вычисления из props/state обычно выполняют во время рендера."
    },
    {
      "id": "w10-q02",
      "kind": "single",
      "text": "Что должна сделать очистка useEffect при подписке на событие?",
      "topic": "Очистка эффектов",
      "lessonDay": 65,
      "options": [
        {
          "id": "a",
          "text": "Создать вторую подписку"
        },
        {
          "id": "b",
          "text": "Удалить зарегистрированный обработчик"
        },
        {
          "id": "c",
          "text": "Удалить React root"
        },
        {
          "id": "d",
          "text": "Изменить props"
        }
      ],
      "correct": "b",
      "explanation": "Функция очистки удаляет подписку, таймер или другой ресурс. React вызывает её перед повторным запуском эффекта с новыми зависимостями и при размонтировании."
    },
    {
      "id": "w10-q03",
      "kind": "multiple",
      "text": "Какие утверждения о useMemo и useCallback верны?",
      "topic": "Мемоизация",
      "lessonDay": 66,
      "options": [
        {
          "id": "a",
          "text": "useMemo кэширует результат вычисления"
        },
        {
          "id": "b",
          "text": "useCallback кэширует функцию при неизменных зависимостях"
        },
        {
          "id": "c",
          "text": "Они нужны для корректности каждого компонента"
        },
        {
          "id": "d",
          "text": "Их применяют для оптимизации заметных лишних вычислений или рендеров"
        }
      ],
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "Это инструменты оптимизации, не обязательная часть каждого компонента. useMemo кэширует значение, useCallback — функцию. Применяйте их осознанно с учётом стоимости и измерений."
    },
    {
      "id": "w10-q04",
      "kind": "truefalse",
      "text": "useContext читает значение ближайшего подходящего Provider выше в дереве React.",
      "topic": "Context API",
      "lessonDay": 68,
      "correct": true,
      "explanation": "useContext читает значение ближайшего соответствующего Provider. При изменении значения Provider потребители контекста могут повторно рендериться."
    },
    {
      "id": "w10-q05",
      "kind": "find-bug",
      "text": "В какой строке нарушено правило вызова хуков?",
      "topic": "Правила хуков",
      "lessonDay": 64,
      "code": "function Panel({ active }) {\n  if (active) {\n    const [count, setCount] = useState(0);\n  }\n  return <div>Панель</div>;\n}",
      "options": [
        {
          "id": "line-1",
          "text": "Компонент не может принимать props"
        },
        {
          "id": "line-2",
          "text": "Условная ветка содержит вызов хука"
        },
        {
          "id": "line-3",
          "text": "Строка 3 — хук вызван внутри условной ветки"
        },
        {
          "id": "line-5",
          "text": "Нельзя возвращать JSX"
        }
      ],
      "correct": "line-3",
      "explanation": "Хуки вызывают на верхнем уровне компонента или собственного хука, а не внутри условий, циклов или вложенных функций. Условный вызов нарушает постоянный порядок хуков между рендерами."
    },
    {
      "id": "w10-q06",
      "kind": "predict",
      "text": "Что получит потребитель ThemeContext внутри этого Provider?",
      "topic": "Context API",
      "lessonDay": 68,
      "code": "const ThemeContext = createContext(\"light\");\nfunction App() { return <ThemeContext.Provider value=\"dark\"><Page /></ThemeContext.Provider>; }",
      "options": [
        {
          "id": "a",
          "text": "Всегда light"
        },
        {
          "id": "b",
          "text": "dark"
        },
        {
          "id": "c",
          "text": "undefined"
        },
        {
          "id": "d",
          "text": "значение из LocalStorage"
        }
      ],
      "correct": "b",
      "explanation": "Потребитель useContext(ThemeContext) получает значение ближайшего Provider — здесь dark. Значение по умолчанию используется, если Provider выше по дереву отсутствует."
    },
    {
      "id": "w10-q07",
      "kind": "single",
      "text": "Что такое собственный React-хук?",
      "topic": "Custom Hooks",
      "lessonDay": 69,
      "options": [
        {
          "id": "a",
          "text": "Функция с use, которая обязана возвращать JSX"
        },
        {
          "id": "b",
          "text": "Функция для повторного использования логики, основанной на React-хуках"
        },
        {
          "id": "c",
          "text": "Компонент без разметки"
        },
        {
          "id": "d",
          "text": "CSS-класс"
        }
      ],
      "correct": "b",
      "explanation": "Собственный хук — функция, которая может вызывать другие хуки и переиспользует stateful-логику между компонентами. Она не обязана возвращать JSX."
    },
    {
      "id": "w10-q08",
      "kind": "practical",
      "text": "Переключите id в массиве: добавьте отсутствующий или удалите существующий.",
      "topic": "Иммутабельное обновление состояния",
      "lessonDay": 67,
      "functionName": "toggleItem",
      "starterCode": "function toggleItem(items, id) {\n  // Верните новый массив с переключённым id.\n}",
      "tests": [
        {
          "label": "Добавить",
          "args": [
            [
              1,
              2
            ],
            3
          ],
          "expected": [
            1,
            2,
            3
          ]
        },
        {
          "label": "Удалить",
          "args": [
            [
              1,
              2,
              3
            ],
            2
          ],
          "expected": [
            1,
            3
          ]
        },
        {
          "label": "Пустой массив",
          "args": [
            [],
            5
          ],
          "expected": [
            5
          ]
        },
        {
          "label": "Удалить единственный",
          "args": [
            [
              7
            ],
            7
          ],
          "expected": []
        }
      ],
      "correct": "Новый массив с добавленным либо удалённым id.",
      "explanation": "Проверьте includes(). Для удаления используйте filter(), для добавления spread. Не мутируйте исходный массив."
    },
    {
      "id": "w10-q09",
      "kind": "single",
      "text": "Что означает lifting state up?",
      "topic": "Поднятие состояния",
      "lessonDay": 70,
      "options": [
        {
          "id": "a",
          "text": "Перенос CSS в отдельный файл"
        },
        {
          "id": "b",
          "text": "Перемещение общего состояния в ближайшего общего родителя"
        },
        {
          "id": "c",
          "text": "Перенос компонента на сервер"
        },
        {
          "id": "d",
          "text": "Глобальная переменная"
        }
      ],
      "correct": "b",
      "explanation": "Общее состояние соседних компонентов размещают в их ближайшем общем предке. Родитель передаёт данные и обработчики через props."
    }
  ]
};
