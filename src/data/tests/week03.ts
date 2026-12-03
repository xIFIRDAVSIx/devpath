import type { Test } from "@/types/tests";

export const week03: Test = {
  "id": "week-03",
  "title": "Неделя 03. CSS: адаптивность, Flexbox и Grid",
  "scope": "week",
  "week": 3,
  "questions": [
    {
      "id": "w03-q01",
      "kind": "single",
      "text": "Как включить Flexbox для непосредственных дочерних элементов?",
      "topic": "Flexbox",
      "lessonDay": 15,
      "options": [
        {
          "id": "a",
          "text": "position: flex"
        },
        {
          "id": "b",
          "text": "display: flex"
        },
        {
          "id": "c",
          "text": "flex: display"
        },
        {
          "id": "d",
          "text": "layout: row"
        }
      ],
      "correct": "b",
      "explanation": "display:flex создаёт flex-контейнер; его непосредственные дочерние элементы становятся flex-элементами."
    },
    {
      "id": "w03-q02",
      "kind": "single",
      "text": "Какое свойство Grid задаёт шаблон колонок?",
      "topic": "CSS Grid",
      "lessonDay": 17,
      "options": [
        {
          "id": "a",
          "text": "grid-template-columns"
        },
        {
          "id": "b",
          "text": "grid-auto-flow"
        },
        {
          "id": "c",
          "text": "align-content"
        },
        {
          "id": "d",
          "text": "column-count"
        }
      ],
      "correct": "a",
      "explanation": "grid-template-columns определяет количество и размеры колонок сетки."
    },
    {
      "id": "w03-q03",
      "kind": "multiple",
      "text": "Что помогает создать адаптивные колонки переменной ширины?",
      "topic": "Адаптивный Grid",
      "lessonDay": 18,
      "options": [
        {
          "id": "a",
          "text": "repeat(auto-fit, minmax(...))"
        },
        {
          "id": "b",
          "text": "Три фиксированные колонки на всех экранах"
        },
        {
          "id": "c",
          "text": "minmax()"
        },
        {
          "id": "d",
          "text": "media queries"
        }
      ],
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "auto-fit вместе с minmax позволяет разместить столько колонок, сколько помещается; media queries позволяют менять компоновку на контрольных ширинах."
    },
    {
      "id": "w03-q04",
      "kind": "truefalse",
      "text": "В mobile-first базовые стили часто рассчитаны на узкий экран, а расширения добавляются через min-width.",
      "topic": "Mobile-first",
      "lessonDay": 16,
      "correct": true,
      "explanation": "Mobile-first начинает с базового интерфейса для небольших экранов, а более широкие состояния добавляет по мере роста пространства."
    },
    {
      "id": "w03-q05",
      "kind": "find-bug",
      "text": "Есть ли синтаксическая ошибка в этом media query?",
      "topic": "Медиазапросы",
      "lessonDay": 16,
      "code": "@media (min-width: 768px) {\n  .layout { display: grid; }\n  .sidebar { display: block }\n  .content { gap: 24px; }\n}",
      "options": [
        {
          "id": "line-1",
          "text": "min-width нельзя использовать в media"
        },
        {
          "id": "line-2",
          "text": "display:grid запрещён"
        },
        {
          "id": "line-3",
          "text": "Отсутствие ; в последней декларации обязательно"
        },
        {
          "id": "none",
          "text": "Синтаксической ошибки нет"
        }
      ],
      "correct": "none",
      "explanation": "В этом фрагменте синтаксической ошибки нет. Последняя точка с запятой в блоке необязательна. gap поддерживается в Grid."
    },
    {
      "id": "w03-q06",
      "kind": "predict",
      "text": "Как распределятся три flex-элемента?",
      "topic": "Flexbox: распределение",
      "lessonDay": 15,
      "code": ".container { display: flex; justify-content: space-between; }",
      "options": [
        {
          "id": "a",
          "text": "Соберутся в центре"
        },
        {
          "id": "b",
          "text": "Первый у начала, последний у конца, промежутки между ними равны"
        },
        {
          "id": "c",
          "text": "Растянутся по высоте"
        },
        {
          "id": "d",
          "text": "Перейдут в колонку"
        }
      ],
      "correct": "b",
      "explanation": "space-between размещает первый элемент у начала главной оси, последний у конца, а свободное место распределяет между ними."
    },
    {
      "id": "w03-q07",
      "kind": "single",
      "text": "Что означает единица fr в CSS Grid?",
      "topic": "CSS Grid: fr",
      "lessonDay": 18,
      "options": [
        {
          "id": "a",
          "text": "Пиксель"
        },
        {
          "id": "b",
          "text": "Долю свободного пространства сетки"
        },
        {
          "id": "c",
          "text": "Процент высоты окна"
        },
        {
          "id": "d",
          "text": "Размер rem"
        }
      ],
      "correct": "b",
      "explanation": "fr задаёт гибкую долю свободного пространства Grid-контейнера с учётом других размеров и ограничений."
    },
    {
      "id": "w03-q08",
      "kind": "practical",
      "text": "Выберите число колонок в зависимости от ширины экрана.",
      "topic": "Адаптивная логика",
      "lessonDay": 19,
      "functionName": "getResponsiveColumns",
      "starterCode": "function getResponsiveColumns(width) {\n  // Меньше 600: 1. От 600 до 899: 2. От 900: 3.\n}",
      "tests": [
        {
          "label": "Узкий экран",
          "args": [
            390
          ],
          "expected": 1
        },
        {
          "label": "Граница 600",
          "args": [
            600
          ],
          "expected": 2
        },
        {
          "label": "Средний экран",
          "args": [
            800
          ],
          "expected": 2
        },
        {
          "label": "Граница 900",
          "args": [
            900
          ],
          "expected": 3
        }
      ],
      "correct": "Функция возвращает 1, 2 или 3 в зависимости от ширины.",
      "explanation": "Порог 600 включительно даёт две колонки, 900 включительно — три. Условия нужно расположить так, чтобы границы были учтены."
    },
    {
      "id": "w03-q09",
      "kind": "single",
      "text": "Какое свойство задаёт расстояние между рядами и колонками Grid?",
      "topic": "CSS Grid: промежутки",
      "lessonDay": 20,
      "options": [
        {
          "id": "a",
          "text": "gap"
        },
        {
          "id": "b",
          "text": "float"
        },
        {
          "id": "c",
          "text": "z-index"
        },
        {
          "id": "d",
          "text": "text-indent"
        }
      ],
      "correct": "a",
      "explanation": "gap задаёт промежутки между строками и колонками Grid и Flexbox; отдельно доступны row-gap и column-gap."
    }
  ]
};
