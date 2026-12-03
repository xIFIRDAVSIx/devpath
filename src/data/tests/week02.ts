import type { Test } from "@/types/tests";

export const week02: Test = {
  "id": "week-02",
  "title": "Неделя 02. CSS: основы и каскад",
  "scope": "week",
  "week": 2,
  "questions": [
    {
      "id": "w02-q01",
      "kind": "single",
      "text": "Что описывает CSS-селектор?",
      "topic": "CSS-селекторы",
      "lessonDay": 8,
      "options": [
        {
          "id": "a",
          "text": "Правило выбора элементов для применения стилей"
        },
        {
          "id": "b",
          "text": "Только цвет текста"
        },
        {
          "id": "c",
          "text": "Путь к файлу"
        },
        {
          "id": "d",
          "text": "Порядок загрузки JS"
        }
      ],
      "correct": "a",
      "explanation": "Селектор определяет, к каким элементам применяются декларации CSS. Например, .card выбирает элементы с классом card."
    },
    {
      "id": "w02-q02",
      "kind": "single",
      "text": "Из каких частей состоит box model?",
      "topic": "Блочная модель",
      "lessonDay": 9,
      "options": [
        {
          "id": "a",
          "text": "Только content"
        },
        {
          "id": "b",
          "text": "content, padding, border и margin"
        },
        {
          "id": "c",
          "text": "content и outline"
        },
        {
          "id": "d",
          "text": "width и position"
        }
      ],
      "correct": "b",
      "explanation": "Модель включает содержимое, внутренний отступ, границу и внешний отступ. outline не является частью box model."
    },
    {
      "id": "w02-q03",
      "kind": "multiple",
      "text": "Какие утверждения о каскаде верны?",
      "topic": "Каскад и специфичность",
      "lessonDay": 10,
      "options": [
        {
          "id": "a",
          "text": "При прочих равных более специфичный селектор обычно имеет преимущество"
        },
        {
          "id": "b",
          "text": "Позднее правило всегда побеждает специфичность"
        },
        {
          "id": "c",
          "text": "!important влияет на приоритет декларации"
        },
        {
          "id": "d",
          "text": "Класс обычно специфичнее селектора по тегу"
        }
      ],
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Каскад учитывает происхождение и важность, слой, специфичность и порядок. Позднее правило не всегда побеждает более специфичный селектор."
    },
    {
      "id": "w02-q04",
      "kind": "truefalse",
      "text": "При box-sizing: border-box width и height включают padding и border.",
      "topic": "Блочная модель",
      "lessonDay": 9,
      "correct": true,
      "explanation": "При border-box заданный размер включает content, padding и border; margin остаётся снаружи."
    },
    {
      "id": "w02-q05",
      "kind": "find-bug",
      "text": "В какой строке синтаксическая ошибка CSS?",
      "topic": "Синтаксис CSS",
      "lessonDay": 8,
      "code": ".card {\n  color: #fff;\n  padding 16px;\n  border-radius: 8px;\n}",
      "options": [
        {
          "id": "line-1",
          "text": "Некорректен селектор"
        },
        {
          "id": "line-2",
          "text": "Цвет нельзя задавать в hex"
        },
        {
          "id": "line-3",
          "text": "Пропущено двоеточие после padding"
        },
        {
          "id": "line-4",
          "text": "border-radius не существует"
        }
      ],
      "correct": "line-3",
      "explanation": "CSS-декларация записывается как свойство: значение;. Между padding и 16px требуется двоеточие."
    },
    {
      "id": "w02-q06",
      "kind": "predict",
      "text": "Какие отступы останутся после этих правил?",
      "topic": "Каскад CSS",
      "lessonDay": 10,
      "code": ".box { margin: 8px; }\n.box { margin-top: 20px; }",
      "options": [
        {
          "id": "a",
          "text": "8px со всех сторон"
        },
        {
          "id": "b",
          "text": "20px со всех сторон"
        },
        {
          "id": "c",
          "text": "Сверху 20px, с остальных сторон 8px"
        },
        {
          "id": "d",
          "text": "Сверху 8px, остальные 20px"
        }
      ],
      "correct": "c",
      "explanation": "Второе правило переопределяет только margin-top. Остальные стороны сохраняют 8px."
    },
    {
      "id": "w02-q07",
      "kind": "single",
      "text": "Что создаёт пространство между содержимым и границей элемента?",
      "topic": "Отступы CSS",
      "lessonDay": 9,
      "options": [
        {
          "id": "a",
          "text": "margin"
        },
        {
          "id": "b",
          "text": "padding"
        },
        {
          "id": "c",
          "text": "gap"
        },
        {
          "id": "d",
          "text": "outline"
        }
      ],
      "correct": "b",
      "explanation": "padding задаёт внутренний отступ. margin — внешний, gap — расстояние между элементами в flex/grid-контейнере."
    },
    {
      "id": "w02-q08",
      "kind": "practical",
      "text": "Реализуйте перевод пикселей в rem относительно базового размера.",
      "topic": "CSS-единицы",
      "lessonDay": 11,
      "functionName": "pxToRem",
      "starterCode": "function pxToRem(px, base = 16) {\n  // Верните отношение px к base.\n}",
      "tests": [
        {
          "label": "32px при базе 16",
          "args": [
            32
          ],
          "expected": 2
        },
        {
          "label": "12px при базе 16",
          "args": [
            12
          ],
          "expected": 0.75
        },
        {
          "label": "24px при базе 12",
          "args": [
            24,
            12
          ],
          "expected": 2
        },
        {
          "label": "0px",
          "args": [
            0
          ],
          "expected": 0
        }
      ],
      "correct": "Функция должна вернуть px / base.",
      "explanation": "rem зависит от размера шрифта корневого элемента. В этой задаче базовый размер передаётся аргументом."
    },
    {
      "id": "w02-q09",
      "kind": "single",
      "text": "Что делает псевдокласс :focus-visible?",
      "topic": "Псевдоклассы CSS",
      "lessonDay": 12,
      "options": [
        {
          "id": "a",
          "text": "Выбирает элемент при наведении"
        },
        {
          "id": "b",
          "text": "Стилизует фокус, когда браузер считает его уместным показывать"
        },
        {
          "id": "c",
          "text": "Скрывает элемент от скринридера"
        },
        {
          "id": "d",
          "text": "Добавляет фокус программно"
        }
      ],
      "correct": "b",
      "explanation": ":focus-visible позволяет стилизовать видимый индикатор фокуса, особенно при клавиатурной навигации."
    }
  ]
};
