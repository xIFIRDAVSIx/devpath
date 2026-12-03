import type { Test } from "@/types/tests";

export const week09: Test = {
  "id": "week-09",
  "title": "Неделя 09. React: основы",
  "scope": "week",
  "week": 9,
  "questions": [
    {
      "id": "w09-q01",
      "kind": "single",
      "text": "Что такое React-компонент?",
      "topic": "Компоненты React",
      "lessonDay": 57,
      "options": [
        {
          "id": "a",
          "text": "Функция или поддерживаемая сущность, описывающая часть UI"
        },
        {
          "id": "b",
          "text": "Только CSS-класс"
        },
        {
          "id": "c",
          "text": "Таблица БД"
        },
        {
          "id": "d",
          "text": "HTML-файл на сервере"
        }
      ],
      "correct": "a",
      "explanation": "Компонент — переиспользуемая единица интерфейса. В современном React часто используют функции, возвращающие React-элементы через JSX."
    },
    {
      "id": "w09-q02",
      "kind": "single",
      "text": "Для чего нужны props?",
      "topic": "Props",
      "lessonDay": 59,
      "options": [
        {
          "id": "a",
          "text": "Изменять локальное состояние извне напрямую"
        },
        {
          "id": "b",
          "text": "Передавать данные от родителя дочернему компоненту"
        },
        {
          "id": "c",
          "text": "Изменять DOM напрямую"
        },
        {
          "id": "d",
          "text": "Хранить данные после перезагрузки"
        }
      ],
      "correct": "b",
      "explanation": "Props — входные данные, переданные родителем. Компонент не должен напрямую изменять props; собственное изменяемое состояние хранится в state."
    },
    {
      "id": "w09-q03",
      "kind": "multiple",
      "text": "Какие утверждения о key в списках React верны?",
      "topic": "Списки и key",
      "lessonDay": 62,
      "options": [
        {
          "id": "a",
          "text": "Нужен стабильный key для элементов списка"
        },
        {
          "id": "b",
          "text": "Индекс всегда лучший key"
        },
        {
          "id": "c",
          "text": "key помогает сопоставлять элементы между рендерами"
        },
        {
          "id": "d",
          "text": "key не передаётся как обычный prop"
        }
      ],
      "correct": [
        "a",
        "c",
        "d"
      ],
      "explanation": "Стабильный key помогает React сопоставить элементы при вставке, удалении и перестановке. Индекс может быть приемлем для неизменяемого списка, но при изменениях способен приводить к ошибочному сопоставлению состояния."
    },
    {
      "id": "w09-q04",
      "kind": "truefalse",
      "text": "Setter useState запрашивает обновление состояния и обычно приводит к повторному рендеру.",
      "topic": "useState",
      "lessonDay": 60,
      "correct": true,
      "explanation": "React может сгруппировать обновления и пропустить рендер, если новое значение эквивалентно текущему по Object.is. Поэтому setter запрашивает обновление, но не гарантирует отдельный рендер при каждом вызове."
    },
    {
      "id": "w09-q05",
      "kind": "find-bug",
      "text": "В какой строке ошибка обновления массива состояния?",
      "topic": "Иммутабельность состояния",
      "lessonDay": 61,
      "code": "const [items, setItems] = useState([\"a\"]);\nfunction addItem() {\n  items.push(\"b\");\n  setItems(items);\n}",
      "options": [
        {
          "id": "line-1",
          "text": "useState не поддерживает массивы"
        },
        {
          "id": "line-2",
          "text": "Функцию нельзя объявить внутри компонента"
        },
        {
          "id": "line-3",
          "text": "Массив мутируется и передаётся та же ссылка"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-3",
      "explanation": "push изменяет исходный массив, а setItems получает ту же ссылку. Используйте иммутабельное обновление: setItems(current => [...current, \"b\"])."
    },
    {
      "id": "w09-q06",
      "kind": "predict",
      "text": "На сколько увеличится count после одного клика?",
      "topic": "Рендеринг React",
      "lessonDay": 60,
      "code": "function Counter() { const [count, setCount] = useState(0); return <button onClick={() => { setCount(count + 1); setCount(count + 1); }}>{count}</button>; }",
      "options": [
        {
          "id": "a",
          "text": "На 2"
        },
        {
          "id": "b",
          "text": "На 1"
        },
        {
          "id": "c",
          "text": "Станет undefined"
        },
        {
          "id": "d",
          "text": "Компонент удалится"
        }
      ],
      "correct": "b",
      "explanation": "Оба выражения используют count из одного и того же рендера, поэтому дважды запрашивают одно значение count + 1. Для двух инкрементов применяют функциональные обновления."
    },
    {
      "id": "w09-q07",
      "kind": "single",
      "text": "Почему состояние React не следует изменять прямой мутацией объекта?",
      "topic": "Иммутабельность React",
      "lessonDay": 61,
      "options": [
        {
          "id": "a",
          "text": "React запрещает объекты"
        },
        {
          "id": "b",
          "text": "Мутация сохраняет ссылку и затрудняет обнаружение обновления"
        },
        {
          "id": "c",
          "text": "Объекты всегда копируются глубоко"
        },
        {
          "id": "d",
          "text": "Компонент станет серверным"
        }
      ],
      "correct": "b",
      "explanation": "Состояние обновляют иммутабельно, создавая новые объекты и массивы. Это делает изменения предсказуемыми и позволяет сравнивать ссылки; spread-копирование является поверхностным."
    },
    {
      "id": "w09-q08",
      "kind": "practical",
      "text": "Отфильтруйте элементы по title без учёта регистра.",
      "topic": "React: поиск по списку",
      "lessonDay": 63,
      "functionName": "getVisibleItems",
      "starterCode": "function getVisibleItems(items, query) {\n  // Ищите query в title без учёта регистра.\n}",
      "tests": [
        {
          "label": "Один результат",
          "args": [
            [
              {
                "title": "React Guide"
              },
              {
                "title": "CSS Intro"
              }
            ],
            "react"
          ],
          "expected": [
            {
              "title": "React Guide"
            }
          ]
        },
        {
          "label": "Несколько результатов",
          "args": [
            [
              {
                "title": "JavaScript"
              },
              {
                "title": "TypeScript"
              },
              {
                "title": "HTML"
              }
            ],
            "script"
          ],
          "expected": [
            {
              "title": "JavaScript"
            },
            {
              "title": "TypeScript"
            }
          ]
        },
        {
          "label": "Пустой запрос",
          "args": [
            [
              {
                "title": "A"
              },
              {
                "title": "B"
              }
            ],
            ""
          ],
          "expected": [
            {
              "title": "A"
            },
            {
              "title": "B"
            }
          ]
        },
        {
          "label": "Нет совпадений",
          "args": [
            [
              {
                "title": "HTML"
              }
            ],
            "css"
          ],
          "expected": []
        }
      ],
      "correct": "Вернуть элементы, в title которых содержится поисковая строка.",
      "explanation": "Сравнивайте строки после toLowerCase(). includes(\"\") возвращает true, поэтому пустой запрос оставляет все элементы."
    },
    {
      "id": "w09-q09",
      "kind": "single",
      "text": "Что такое controlled input в React?",
      "topic": "Управляемые поля формы",
      "lessonDay": 63,
      "options": [
        {
          "id": "a",
          "text": "Значение задаётся через value, а onChange обновляет состояние React"
        },
        {
          "id": "b",
          "text": "Поле без type"
        },
        {
          "id": "c",
          "text": "Поле, которое нельзя редактировать"
        },
        {
          "id": "d",
          "text": "Поле, управляемое только CSS"
        }
      ],
      "correct": "a",
      "explanation": "В управляемом поле значение хранится в состоянии React и передаётся через value; onChange обновляет состояние. Это упрощает контроль и валидацию формы."
    }
  ]
};
