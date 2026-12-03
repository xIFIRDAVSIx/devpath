import type { Test } from "@/types/tests";

export const week06: Test = {
  "id": "week-06",
  "title": "Неделя 06. JavaScript в браузере и DOM",
  "scope": "week",
  "week": 6,
  "questions": [
    {
      "id": "w06-q01",
      "kind": "single",
      "text": "Что возвращает document.querySelector(\".card\")?",
      "topic": "Поиск элементов DOM",
      "lessonDay": 36,
      "options": [
        {
          "id": "a",
          "text": "Все элементы .card"
        },
        {
          "id": "b",
          "text": "Первый совпавший элемент или null"
        },
        {
          "id": "c",
          "text": "Массив карточек"
        },
        {
          "id": "d",
          "text": "HTML-строку"
        }
      ],
      "correct": "b",
      "explanation": "querySelector возвращает первый элемент, подходящий под CSS-селектор, либо null. Для всех совпадений используют querySelectorAll."
    },
    {
      "id": "w06-q02",
      "kind": "single",
      "text": "Что делает event.preventDefault()?",
      "topic": "События браузера",
      "lessonDay": 38,
      "options": [
        {
          "id": "a",
          "text": "Останавливает всплытие"
        },
        {
          "id": "b",
          "text": "Отменяет стандартное действие браузера для отменяемого события"
        },
        {
          "id": "c",
          "text": "Удаляет обработчик"
        },
        {
          "id": "d",
          "text": "Отключает событие навсегда"
        }
      ],
      "correct": "b",
      "explanation": "preventDefault отменяет стандартное действие, например отправку формы или переход по ссылке. Для остановки всплытия есть stopPropagation."
    },
    {
      "id": "w06-q03",
      "kind": "multiple",
      "text": "Что помогает реализовать делегирование событий?",
      "topic": "Делегирование событий",
      "lessonDay": 39,
      "options": [
        {
          "id": "a",
          "text": "Обработчик на общем предке"
        },
        {
          "id": "b",
          "text": "Проверка event.target или closest()"
        },
        {
          "id": "c",
          "text": "Отдельный обработчик каждому потомку обязателен"
        },
        {
          "id": "d",
          "text": "Проверка, что найденный элемент внутри контейнера"
        }
      ],
      "correct": [
        "a",
        "b",
        "d"
      ],
      "explanation": "При делегировании обработчик ставят на предка, а целевой элемент определяют через event.target или closest(). При необходимости проверяют, что найденный элемент принадлежит контейнеру."
    },
    {
      "id": "w06-q04",
      "kind": "truefalse",
      "text": "События click обычно всплывают от целевого элемента к его предкам.",
      "topic": "Всплытие событий",
      "lessonDay": 39,
      "correct": true,
      "explanation": "Обычное событие click всплывает по DOM-дереву, поэтому обработчик на предке может получить событие дочернего элемента."
    },
    {
      "id": "w06-q05",
      "kind": "find-bug",
      "text": "В какой строке стандартная отправка формы не отменяется?",
      "topic": "Формы и события DOM",
      "lessonDay": 40,
      "code": "const form = document.querySelector(\"form\");\nform.addEventListener(\"submit\", (event) => {\n  console.log(\"Проверка формы\");\n  event.stopPropagation();\n});",
      "options": [
        {
          "id": "line-1",
          "text": "querySelector не поддерживает form"
        },
        {
          "id": "line-2",
          "text": "addEventListener не принимает submit"
        },
        {
          "id": "line-3",
          "text": "console.log запрещён"
        },
        {
          "id": "line-4",
          "text": "Нужно preventDefault вместо stopPropagation"
        }
      ],
      "correct": "line-4",
      "explanation": "stopPropagation останавливает распространение события, но не отменяет действие браузера. Для предотвращения отправки формы нужен event.preventDefault()."
    },
    {
      "id": "w06-q06",
      "kind": "predict",
      "text": "В каком порядке выведутся сообщения при клике на вложенную кнопку?",
      "topic": "Всплытие событий",
      "lessonDay": 39,
      "code": "parent.addEventListener(\"click\", () => console.log(\"parent\"));\nchild.addEventListener(\"click\", () => console.log(\"child\"));\n// child вложен в parent",
      "options": [
        {
          "id": "a",
          "text": "parent, затем child"
        },
        {
          "id": "b",
          "text": "child, затем parent"
        },
        {
          "id": "c",
          "text": "только child"
        },
        {
          "id": "d",
          "text": "порядок случайный"
        }
      ],
      "correct": "b",
      "explanation": "На фазе всплытия сначала вызывается обработчик целевого элемента child, затем обработчик его предка parent."
    },
    {
      "id": "w06-q07",
      "kind": "single",
      "text": "Как получить data-user-id=\"42\" через dataset?",
      "topic": "data-атрибуты",
      "lessonDay": 41,
      "options": [
        {
          "id": "a",
          "text": "element.dataset.userId"
        },
        {
          "id": "b",
          "text": "element.dataset[\"data-user-id\"]"
        },
        {
          "id": "c",
          "text": "element.attributes.userId"
        },
        {
          "id": "d",
          "text": "element.data.user-id"
        }
      ],
      "correct": "a",
      "explanation": "data-* доступен через dataset; дефисное имя преобразуется в camelCase: data-user-id становится dataset.userId. Значения — строки."
    },
    {
      "id": "w06-q08",
      "kind": "practical",
      "text": "Безопасно получите строковое значение из dataset или пустую строку.",
      "topic": "DOM: data-атрибуты",
      "lessonDay": 41,
      "functionName": "getDataValue",
      "starterCode": "function getDataValue(dataset, key) {\n  // Верните строковое значение или пустую строку.\n}",
      "tests": [
        {
          "label": "Существующий ключ",
          "args": [
            {
              "userId": "42"
            },
            "userId"
          ],
          "expected": "42"
        },
        {
          "label": "Нет ключа",
          "args": [
            {},
            "role"
          ],
          "expected": ""
        },
        {
          "label": "Число",
          "args": [
            {
              "count": 3
            },
            "count"
          ],
          "expected": "3"
        },
        {
          "label": "Пустая строка",
          "args": [
            {
              "name": ""
            },
            "name"
          ],
          "expected": ""
        }
      ],
      "correct": "Вернуть строковое значение ключа или пустую строку.",
      "explanation": "В браузере dataset хранит data-значения как строки. Проверьте существование ключа и верните запасную пустую строку."
    },
    {
      "id": "w06-q09",
      "kind": "single",
      "text": "Что возвращает localStorage.getItem(\"theme\"), если ключа нет?",
      "topic": "Web Storage",
      "lessonDay": 42,
      "options": [
        {
          "id": "a",
          "text": "undefined"
        },
        {
          "id": "b",
          "text": "null"
        },
        {
          "id": "c",
          "text": "false"
        },
        {
          "id": "d",
          "text": "пустую строку"
        }
      ],
      "correct": "b",
      "explanation": "getItem возвращает строковое значение или null, если ключ отсутствует. localStorage хранит строки; сложные данные можно сериализовать через JSON."
    }
  ]
};
