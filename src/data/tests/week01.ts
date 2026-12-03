import type { Test } from "@/types/tests";

export const week01: Test = {
  "id": "week-01",
  "title": "Неделя 01. Основы HTML",
  "scope": "week",
  "week": 1,
  "questions": [
    {
      "id": "w01-q01",
      "kind": "single",
      "text": "Для чего нужен <!DOCTYPE html>?",
      "topic": "Структура HTML",
      "lessonDay": 1,
      "options": [
        {
          "id": "a",
          "text": "Сообщает браузеру, что документ использует современный режим обработки HTML"
        },
        {
          "id": "b",
          "text": "Подключает CSS"
        },
        {
          "id": "c",
          "text": "Задаёт кодировку"
        },
        {
          "id": "d",
          "text": "Создаёт body"
        }
      ],
      "correct": "a",
      "explanation": "DOCTYPE сообщает браузеру тип документа и помогает включить стандартный режим отображения. Это декларация, а не обычный HTML-элемент."
    },
    {
      "id": "w01-q02",
      "kind": "single",
      "text": "Какой элемент обозначает основное содержимое страницы?",
      "topic": "Семантика HTML",
      "lessonDay": 2,
      "options": [
        {
          "id": "a",
          "text": "section"
        },
        {
          "id": "b",
          "text": "main"
        },
        {
          "id": "c",
          "text": "aside"
        },
        {
          "id": "d",
          "text": "footer"
        }
      ],
      "correct": "b",
      "explanation": "main обозначает основное содержимое документа. Обычно на странице используют один видимый main."
    },
    {
      "id": "w01-q03",
      "kind": "multiple",
      "text": "Какие элементы имеют семантическое назначение для навигации и самостоятельного материала?",
      "topic": "Семантика HTML",
      "lessonDay": 2,
      "options": [
        {
          "id": "a",
          "text": "nav"
        },
        {
          "id": "b",
          "text": "article"
        },
        {
          "id": "c",
          "text": "div"
        },
        {
          "id": "d",
          "text": "span"
        }
      ],
      "correct": [
        "a",
        "b"
      ],
      "explanation": "nav обозначает блок навигации, article — самостоятельный материал. div и span семантически нейтральны."
    },
    {
      "id": "w01-q04",
      "kind": "truefalse",
      "text": "Атрибут alt помогает передать назначение содержательного изображения пользователю скринридера.",
      "topic": "Доступность изображений",
      "lessonDay": 3,
      "correct": true,
      "explanation": "alt служит текстовой альтернативой изображения. Для чисто декоративного изображения обычно задают пустой alt."
    },
    {
      "id": "w01-q05",
      "kind": "find-bug",
      "text": "В какой строке подпись поля не связана с input?",
      "topic": "HTML-формы",
      "lessonDay": 5,
      "code": "<label>Электронная почта</label>\n<input id=\"email\" type=\"email\">\n<button type=\"submit\">Отправить</button>",
      "options": [
        {
          "id": "line-1",
          "text": "В label отсутствует for"
        },
        {
          "id": "line-2",
          "text": "В input обязательно должен быть class"
        },
        {
          "id": "line-3",
          "text": "Кнопка submit запрещена"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-1",
      "explanation": "Явная связь создаётся через label for=\"email\" и input id=\"email\". Это улучшает доступность и увеличивает активную область подписи."
    },
    {
      "id": "w01-q06",
      "kind": "predict",
      "text": "Что выведет код?",
      "topic": "HTML-атрибуты",
      "lessonDay": 4,
      "code": "const link = { href: \"/about\", target: \"_blank\" };\nconsole.log(link.href);",
      "options": [
        {
          "id": "a",
          "text": "_blank"
        },
        {
          "id": "b",
          "text": "about"
        },
        {
          "id": "c",
          "text": "/about"
        },
        {
          "id": "d",
          "text": "undefined"
        }
      ],
      "correct": "c",
      "explanation": "Свойство href объекта содержит строку /about. target в этом примере не влияет на вывод."
    },
    {
      "id": "w01-q07",
      "kind": "single",
      "text": "Какой атрибут задаёт имя поля, включаемое в отправляемые данные формы?",
      "topic": "HTML-формы",
      "lessonDay": 5,
      "options": [
        {
          "id": "a",
          "text": "id"
        },
        {
          "id": "b",
          "text": "class"
        },
        {
          "id": "c",
          "text": "name"
        },
        {
          "id": "d",
          "text": "placeholder"
        }
      ],
      "correct": "c",
      "explanation": "name задаёт имя поля в данных формы. id используют для связки с label и обращения из DOM; placeholder — подсказка."
    },
    {
      "id": "w01-q08",
      "kind": "practical",
      "text": "Напишите функцию, возвращающую текстовую альтернативу изображения.",
      "topic": "Альтернативный текст",
      "lessonDay": 3,
      "functionName": "getAltText",
      "starterCode": "function getAltText(image) {\n  // Верните alt после trim().\n  // Если alt отсутствует или пустой, верните \"Описание не указано\".\n}",
      "tests": [
        {
          "label": "Обычный alt",
          "args": [
            {
              "alt": "Портрет автора"
            }
          ],
          "expected": "Портрет автора"
        },
        {
          "label": "Пробелы по краям",
          "args": [
            {
              "alt": "  Логотип  "
            }
          ],
          "expected": "Логотип"
        },
        {
          "label": "Пустой alt",
          "args": [
            {
              "alt": ""
            }
          ],
          "expected": "Описание не указано"
        },
        {
          "label": "Нет alt",
          "args": [
            {}
          ],
          "expected": "Описание не указано"
        }
      ],
      "correct": "Функция возвращает очищенный alt либо «Описание не указано».",
      "explanation": "Проверьте строковое значение alt, уберите пробелы через trim и верните запасной текст, если результат пуст."
    },
    {
      "id": "w01-q09",
      "kind": "single",
      "text": "Какой элемент лучше использовать для перехода на другую страницу?",
      "topic": "Ссылки и кнопки",
      "lessonDay": 4,
      "options": [
        {
          "id": "a",
          "text": "<a href=\"/profile\">Профиль</a>"
        },
        {
          "id": "b",
          "text": "<button>Профиль</button>"
        },
        {
          "id": "c",
          "text": "<span>Профиль</span>"
        },
        {
          "id": "d",
          "text": "<label>Профиль</label>"
        }
      ],
      "correct": "a",
      "explanation": "Для навигации используют ссылку a с href. button предназначена для действия в текущем интерфейсе."
    }
  ]
};
