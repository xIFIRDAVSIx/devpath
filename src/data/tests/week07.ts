import type { Test } from "@/types/tests";

export const week07: Test = {
  "id": "week-07",
  "title": "Неделя 07. Асинхронный JavaScript",
  "scope": "week",
  "week": 7,
  "questions": [
    {
      "id": "w07-q01",
      "kind": "single",
      "text": "В каком состоянии Promise сразу после new Promise((resolve) => {})?",
      "topic": "Promise",
      "lessonDay": 43,
      "options": [
        {
          "id": "a",
          "text": "fulfilled"
        },
        {
          "id": "b",
          "text": "rejected"
        },
        {
          "id": "c",
          "text": "pending"
        },
        {
          "id": "d",
          "text": "settled"
        }
      ],
      "correct": "c",
      "explanation": "Пока resolve или reject не вызваны, Promise находится в состоянии pending. После завершения он становится fulfilled либо rejected."
    },
    {
      "id": "w07-q02",
      "kind": "single",
      "text": "Что делает await внутри async-функции?",
      "topic": "Async/Await",
      "lessonDay": 45,
      "options": [
        {
          "id": "a",
          "text": "Блокирует весь браузер"
        },
        {
          "id": "b",
          "text": "Приостанавливает продолжение текущей async-функции до завершения Promise"
        },
        {
          "id": "c",
          "text": "Всегда возвращает Promise как значение"
        },
        {
          "id": "d",
          "text": "Запускает Worker"
        }
      ],
      "correct": "b",
      "explanation": "await приостанавливает продолжение текущей async-функции, не блокируя основной поток. Для fulfilled возвращается результат, для rejected выбрасывается ошибка."
    },
    {
      "id": "w07-q03",
      "kind": "multiple",
      "text": "Что важно учитывать при использовании fetch()?",
      "topic": "Fetch API",
      "lessonDay": 46,
      "options": [
        {
          "id": "a",
          "text": "HTTP 404 обычно сам по себе не отклоняет Promise fetch"
        },
        {
          "id": "b",
          "text": "Нужно проверять response.ok или status"
        },
        {
          "id": "c",
          "text": "response.json() возвращает Promise"
        },
        {
          "id": "d",
          "text": "fetch автоматически всегда разбирает JSON"
        }
      ],
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "fetch обычно отклоняет Promise при сетевой ошибке. HTTP-ошибки вроде 404/500 всё равно дают Response; проверяйте response.ok. response.json() асинхронно разбирает тело."
    },
    {
      "id": "w07-q04",
      "kind": "truefalse",
      "text": "Promise.all отклоняется, если хотя бы один из переданных Promise отклоняется.",
      "topic": "Promise combinators",
      "lessonDay": 47,
      "correct": true,
      "explanation": "Promise.all fulfilled, когда все его Promise fulfilled. Если один отклоняется, результирующий Promise отклоняется; Promise.allSettled позволяет получить статусы всех."
    },
    {
      "id": "w07-q05",
      "kind": "find-bug",
      "text": "В какой строке пропущена проверка HTTP-статуса?",
      "topic": "Обработка ошибок fetch",
      "lessonDay": 46,
      "code": "async function loadUser() {\n  const response = await fetch(\"/api/user\");\n  const data = await response.json();\n  return data;\n}",
      "options": [
        {
          "id": "line-1",
          "text": "async function нельзя объявлять"
        },
        {
          "id": "line-2",
          "text": "fetch не принимает URL"
        },
        {
          "id": "line-3",
          "text": "Перед разбором тела не проверяется response.ok"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-3",
      "explanation": "fetch не отклоняет Promise только из-за HTTP-статуса 4xx или 5xx. Обычно проверяют response.ok и обрабатывают неуспешный ответ отдельно."
    },
    {
      "id": "w07-q06",
      "kind": "predict",
      "text": "В каком порядке появятся сообщения?",
      "topic": "Event loop",
      "lessonDay": 49,
      "code": "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");",
      "options": [
        {
          "id": "a",
          "text": "A, B, C, D"
        },
        {
          "id": "b",
          "text": "A, D, C, B"
        },
        {
          "id": "c",
          "text": "A, C, D, B"
        },
        {
          "id": "d",
          "text": "C, A, D, B"
        }
      ],
      "correct": "b",
      "explanation": "Сначала выполняется синхронный код A и D. Затем микрозадачи, включая Promise.then — C. После этого выполняется задача таймера — B."
    },
    {
      "id": "w07-q07",
      "kind": "single",
      "text": "Для чего используют AbortController вместе с fetch?",
      "topic": "Отмена запросов",
      "lessonDay": 48,
      "options": [
        {
          "id": "a",
          "text": "Для отмены поддерживающих сигнал операций"
        },
        {
          "id": "b",
          "text": "Для ускорения сервера"
        },
        {
          "id": "c",
          "text": "Для автоматического повторения"
        },
        {
          "id": "d",
          "text": "Для парсинга JSON"
        }
      ],
      "correct": "a",
      "explanation": "AbortController создаёт сигнал, который передают в fetch через signal. Вызов abort() инициирует отмену поддерживающей сигнал операции."
    },
    {
      "id": "w07-q08",
      "kind": "practical",
      "text": "Реализуйте async-функцию, возвращающую удвоенное значение.",
      "topic": "Асинхронные функции",
      "lessonDay": 45,
      "functionName": "multiplyAsync",
      "starterCode": "async function multiplyAsync(value) {\n  // Верните результат value * 2.\n}",
      "tests": [
        {
          "label": "Положительное",
          "args": [
            4
          ],
          "expected": 8
        },
        {
          "label": "Ноль",
          "args": [
            0
          ],
          "expected": 0
        },
        {
          "label": "Отрицательное",
          "args": [
            -3
          ],
          "expected": -6
        },
        {
          "label": "Дробное",
          "args": [
            1.5
          ],
          "expected": 3
        }
      ],
      "correct": "Promise с результатом value * 2.",
      "explanation": "Обычный return внутри async-функции автоматически становится результатом fulfilled Promise; создавать Promise вручную не нужно."
    },
    {
      "id": "w07-q09",
      "kind": "single",
      "text": "Что такое микрозадача в event loop?",
      "topic": "Event loop",
      "lessonDay": 49,
      "options": [
        {
          "id": "a",
          "text": "Любой setTimeout"
        },
        {
          "id": "b",
          "text": "Очередь задач после текущего стека и до следующей обычной задачи"
        },
        {
          "id": "c",
          "text": "Отдельный процесс ОС для Promise"
        },
        {
          "id": "d",
          "text": "Синхронный вызов"
        }
      ],
      "correct": "b",
      "explanation": "После текущего синхронного стека выполняется очередь микрозадач до перехода к следующей задаче цикла событий. Обработчики Promise.then относятся к микрозадачам."
    }
  ]
};
