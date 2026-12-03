import type { Test } from "@/types/tests";

export const week05: Test = {
  "id": "week-05",
  "title": "Неделя 05. JavaScript: продвинутые возможности",
  "scope": "week",
  "week": 5,
  "questions": [
    {
      "id": "w05-q01",
      "kind": "single",
      "text": "Что возвращает Array.prototype.map()?",
      "topic": "Методы массивов",
      "lessonDay": 29,
      "options": [
        {
          "id": "a",
          "text": "Всегда boolean"
        },
        {
          "id": "b",
          "text": "Новый массив результатов callback"
        },
        {
          "id": "c",
          "text": "Первый подходящий элемент"
        },
        {
          "id": "d",
          "text": "Количество элементов"
        }
      ],
      "correct": "b",
      "explanation": "map возвращает новый массив из результатов callback для соответствующих элементов. Сам исходный массив метод map не изменяет."
    },
    {
      "id": "w05-q02",
      "kind": "single",
      "text": "Что такое замыкание (closure)?",
      "topic": "Замыкания",
      "lessonDay": 33,
      "options": [
        {
          "id": "a",
          "text": "Функция без доступа к внешним переменным"
        },
        {
          "id": "b",
          "text": "Функция вместе с доступом к лексическому окружению, где она создана"
        },
        {
          "id": "c",
          "text": "Любая стрелочная функция"
        },
        {
          "id": "d",
          "text": "Объект с приватными полями"
        }
      ],
      "correct": "b",
      "explanation": "Замыкание — функция и сохраняемый ею доступ к лексическому окружению. Внутренняя функция может использовать внешние переменные даже после завершения внешнего вызова."
    },
    {
      "id": "w05-q03",
      "kind": "multiple",
      "text": "Какие утверждения о map, filter и forEach верны?",
      "topic": "Методы массивов",
      "lessonDay": 30,
      "options": [
        {
          "id": "a",
          "text": "map возвращает массив преобразованных значений"
        },
        {
          "id": "b",
          "text": "filter возвращает элементы, прошедшие условие"
        },
        {
          "id": "c",
          "text": "forEach создаёт новый массив результата"
        },
        {
          "id": "d",
          "text": "forEach возвращает undefined"
        }
      ],
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "map и filter возвращают новые массивы. forEach вызывает callback для каждого элемента и возвращает undefined; его используют для побочных действий."
    },
    {
      "id": "w05-q04",
      "kind": "truefalse",
      "text": "Возвращённая внутренняя функция может продолжать обращаться к переменным внешней функции.",
      "topic": "Замыкания",
      "lessonDay": 33,
      "correct": true,
      "explanation": "Внутренняя функция сохраняет доступ к лексическому окружению через замыкание. Окружение остаётся доступным, пока на него существует ссылка."
    },
    {
      "id": "w05-q05",
      "kind": "find-bug",
      "text": "В какой строке опасное обращение к вложенному свойству не защищено?",
      "topic": "Optional chaining",
      "lessonDay": 31,
      "code": "const user = { profile: { address: null } };\nconst city = user.profile?.address.city;\nconsole.log(city);",
      "options": [
        {
          "id": "line-1",
          "text": "profile не может быть объектом"
        },
        {
          "id": "line-2",
          "text": "Нужно защитить также обращение к city после address"
        },
        {
          "id": "line-3",
          "text": "console.log не принимает undefined"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-2",
      "explanation": "Optional chaining защищает цепочку, если profile null/undefined. Но здесь profile существует, а address равен null; обращение .city завершится ошибкой. Безопасный вариант: user.profile?.address?.city."
    },
    {
      "id": "w05-q06",
      "kind": "predict",
      "text": "Что выведет код после вызова makeCounter?",
      "topic": "Замыкания и область видимости",
      "lessonDay": 33,
      "code": "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = makeCounter();\nconsole.log(counter(), counter());",
      "options": [
        {
          "id": "a",
          "text": "0 1"
        },
        {
          "id": "b",
          "text": "1 2"
        },
        {
          "id": "c",
          "text": "1 1"
        },
        {
          "id": "d",
          "text": "undefined undefined"
        }
      ],
      "correct": "b",
      "explanation": "makeCounter возвращает функцию, замкнувшую переменную count. Первый вызов увеличивает её до 1, второй — до 2."
    },
    {
      "id": "w05-q07",
      "kind": "single",
      "text": "Что означает принцип чистой функции?",
      "topic": "Чистые функции",
      "lessonDay": 34,
      "options": [
        {
          "id": "a",
          "text": "Нет параметров"
        },
        {
          "id": "b",
          "text": "Одинаковые аргументы дают одинаковый результат, функция не создаёт внешних побочных эффектов"
        },
        {
          "id": "c",
          "text": "Функция всегда async"
        },
        {
          "id": "d",
          "text": "Функция мутирует аргументы"
        }
      ],
      "correct": "b",
      "explanation": "Чистая функция детерминирована относительно аргументов и не имеет наблюдаемых побочных эффектов. Это упрощает тестирование и повторное использование."
    },
    {
      "id": "w05-q08",
      "kind": "practical",
      "text": "Верните уникальные значения в порядке первого появления.",
      "topic": "Массивы и Set",
      "lessonDay": 32,
      "functionName": "uniqueValues",
      "starterCode": "function uniqueValues(values) {\n  // Удалите дубликаты, сохранив исходный порядок.\n}",
      "tests": [
        {
          "label": "Повторяющиеся числа",
          "args": [
            [
              1,
              2,
              1,
              3,
              2
            ]
          ],
          "expected": [
            1,
            2,
            3
          ]
        },
        {
          "label": "Пустой массив",
          "args": [
            []
          ],
          "expected": []
        },
        {
          "label": "Строки",
          "args": [
            [
              "a",
              "b",
              "a"
            ]
          ],
          "expected": [
            "a",
            "b"
          ]
        },
        {
          "label": "Ноль и false",
          "args": [
            [
              0,
              false,
              0
            ]
          ],
          "expected": [
            0,
            false
          ]
        }
      ],
      "correct": "Новый массив уникальных значений в порядке первого появления.",
      "explanation": "Set хранит уникальные значения и сохраняет порядок вставки. Также можно использовать filter и indexOf."
    },
    {
      "id": "w05-q09",
      "kind": "single",
      "text": "Для чего применяется spread в выражении [...items]?",
      "topic": "Spread и rest",
      "lessonDay": 31,
      "options": [
        {
          "id": "a",
          "text": "Для поверхностной копии массива и разворачивания его элементов"
        },
        {
          "id": "b",
          "text": "Для глубокого копирования объектов"
        },
        {
          "id": "c",
          "text": "Для сортировки"
        },
        {
          "id": "d",
          "text": "Для заморозки"
        }
      ],
      "correct": "a",
      "explanation": "Spread разворачивает итерируемое значение в элементы. [...items] создаёт новый массив, но копирует вложенные объекты поверхностно, сохраняя их ссылки."
    }
  ]
};
