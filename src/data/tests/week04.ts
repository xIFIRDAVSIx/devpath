import type { Test } from "@/types/tests";

export const week04: Test = {
  "id": "week-04",
  "title": "Неделя 04. JavaScript: основы",
  "scope": "week",
  "week": 4,
  "questions": [
    {
      "id": "w04-q01",
      "kind": "single",
      "text": "Чем const отличается от let?",
      "topic": "Переменные JavaScript",
      "lessonDay": 22,
      "options": [
        {
          "id": "a",
          "text": "const запрещает менять свойства объекта"
        },
        {
          "id": "b",
          "text": "const запрещает повторное присваивание переменной, let допускает"
        },
        {
          "id": "c",
          "text": "let доступен только в функциях"
        },
        {
          "id": "d",
          "text": "разницы нет"
        }
      ],
      "correct": "b",
      "explanation": "const запрещает повторное присваивание самой переменной, но не изменение свойств объекта или элементов массива. let допускает повторное присваивание и имеет блочную область видимости."
    },
    {
      "id": "w04-q02",
      "kind": "single",
      "text": "Какой оператор возвращает остаток от деления?",
      "topic": "Операторы JavaScript",
      "lessonDay": 23,
      "options": [
        {
          "id": "a",
          "text": "/"
        },
        {
          "id": "b",
          "text": "**"
        },
        {
          "id": "c",
          "text": "%"
        },
        {
          "id": "d",
          "text": "//"
        }
      ],
      "correct": "c",
      "explanation": "Оператор % вычисляет остаток. Например, 7 % 2 равно 1. Для проверки чётности часто используют number % 2 === 0."
    },
    {
      "id": "w04-q03",
      "kind": "multiple",
      "text": "Какие значения являются falsy?",
      "topic": "Логические значения",
      "lessonDay": 24,
      "options": [
        {
          "id": "a",
          "text": "0"
        },
        {
          "id": "b",
          "text": "\"0\""
        },
        {
          "id": "c",
          "text": "пустая строка"
        },
        {
          "id": "d",
          "text": "пустой массив"
        }
      ],
      "correct": [
        "a",
        "c"
      ],
      "explanation": "Число 0 и пустая строка преобразуются к false. Непустая строка \"0\" и массив, даже пустой, преобразуются к true."
    },
    {
      "id": "w04-q04",
      "kind": "truefalse",
      "text": "Массив в JavaScript является объектом.",
      "topic": "Типы данных",
      "lessonDay": 23,
      "correct": true,
      "explanation": "Массивы — специализированные объекты с индексированными элементами и свойством length. typeof [] возвращает \"object\"; проверять массив удобно через Array.isArray()."
    },
    {
      "id": "w04-q05",
      "kind": "find-bug",
      "text": "В какой строке ошибка в условии?",
      "topic": "Условия JavaScript",
      "lessonDay": 24,
      "code": "const age = 17;\nif (age = 18) {\n  console.log(\"Доступ разрешён\");\n} else {\n  console.log(\"Доступ запрещён\");\n}",
      "options": [
        {
          "id": "line-1",
          "text": "const нельзя использовать для числа"
        },
        {
          "id": "line-2",
          "text": "Присваивание вместо сравнения"
        },
        {
          "id": "line-3",
          "text": "console.log запрещён внутри if"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-2",
      "explanation": "В условии стоит присваивание = вместо строгого сравнения ===. Поскольку age объявлен через const, попытка присвоить ему новое значение также вызовет ошибку."
    },
    {
      "id": "w04-q06",
      "kind": "predict",
      "text": "Что выведет фрагмент?",
      "topic": "Преобразование типов",
      "lessonDay": 25,
      "code": "console.log(\"5\" + 2);\nconsole.log(\"5\" - 2);",
      "options": [
        {
          "id": "a",
          "text": "7 и 3"
        },
        {
          "id": "b",
          "text": "52 и 3"
        },
        {
          "id": "c",
          "text": "7 и 52"
        },
        {
          "id": "d",
          "text": "NaN и NaN"
        }
      ],
      "correct": "b",
      "explanation": "Оператор + со строкой выполняет конкатенацию и даёт \"52\". Оператор - преобразует строку \"5\" к числу и выполняет вычитание: 3."
    },
    {
      "id": "w04-q07",
      "kind": "single",
      "text": "Что возвращает функция без оператора return?",
      "topic": "Функции JavaScript",
      "lessonDay": 26,
      "options": [
        {
          "id": "a",
          "text": "null"
        },
        {
          "id": "b",
          "text": "0"
        },
        {
          "id": "c",
          "text": "undefined"
        },
        {
          "id": "d",
          "text": "false"
        }
      ],
      "correct": "c",
      "explanation": "Если функция завершается без return или использует return без выражения, результатом вызова является undefined."
    },
    {
      "id": "w04-q08",
      "kind": "practical",
      "text": "Суммируйте только чётные числа массива.",
      "topic": "Циклы и условия",
      "lessonDay": 27,
      "functionName": "sumEvenNumbers",
      "starterCode": "function sumEvenNumbers(numbers) {\n  // Верните сумму чётных чисел.\n}",
      "tests": [
        {
          "label": "Смешанный массив",
          "args": [
            [
              1,
              2,
              3,
              4
            ]
          ],
          "expected": 6
        },
        {
          "label": "Нет чётных",
          "args": [
            [
              1,
              3,
              5
            ]
          ],
          "expected": 0
        },
        {
          "label": "Отрицательные",
          "args": [
            [
              -4,
              -3,
              2
            ]
          ],
          "expected": -2
        },
        {
          "label": "Пустой массив",
          "args": [
            []
          ],
          "expected": 0
        }
      ],
      "correct": "Функция возвращает сумму чисел, которые делятся на 2 без остатка.",
      "explanation": "Используйте цикл или reduce. Чётность проверяется через number % 2 === 0; начальная сумма должна равняться 0."
    },
    {
      "id": "w04-q09",
      "kind": "single",
      "text": "Какой метод добавляет элемент в конец массива и возвращает новую длину?",
      "topic": "Массивы JavaScript",
      "lessonDay": 27,
      "options": [
        {
          "id": "a",
          "text": "pop"
        },
        {
          "id": "b",
          "text": "push"
        },
        {
          "id": "c",
          "text": "shift"
        },
        {
          "id": "d",
          "text": "slice"
        }
      ],
      "correct": "b",
      "explanation": "push изменяет исходный массив, добавляя элементы в конец, и возвращает новую длину. pop удаляет последний элемент, shift — первый, slice создаёт поверхностную копию части массива."
    }
  ]
};
