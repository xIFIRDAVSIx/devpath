import type { Test } from "@/types/tests";

export const week08: Test = {
  "id": "week-08",
  "title": "Неделя 08. Git и основы TypeScript",
  "scope": "week",
  "week": 8,
  "questions": [
    {
      "id": "w08-q01",
      "kind": "single",
      "text": "Что делает git commit?",
      "topic": "Git: коммиты",
      "lessonDay": 50,
      "options": [
        {
          "id": "a",
          "text": "Автоматически отправляет на GitHub"
        },
        {
          "id": "b",
          "text": "Сохраняет подготовленные изменения в локальной истории"
        },
        {
          "id": "c",
          "text": "Удаляет все неотслеживаемые файлы"
        },
        {
          "id": "d",
          "text": "Создаёт удалённый репозиторий"
        }
      ],
      "correct": "b",
      "explanation": "git commit сохраняет подготовленные в index изменения в локальную историю. Для отправки коммитов в удалённый репозиторий используется git push."
    },
    {
      "id": "w08-q02",
      "kind": "single",
      "text": "Для чего используют TypeScript?",
      "topic": "Основы TypeScript",
      "lessonDay": 53,
      "options": [
        {
          "id": "a",
          "text": "Для замены JavaScript новым runtime"
        },
        {
          "id": "b",
          "text": "Для системы типов и статической проверки JavaScript-кода"
        },
        {
          "id": "c",
          "text": "Чтобы браузер всегда исполнял .ts напрямую"
        },
        {
          "id": "d",
          "text": "Только для CSS"
        }
      ],
      "correct": "b",
      "explanation": "TypeScript добавляет статическую систему типов и проверку. Обычно код преобразуется в JavaScript до выполнения; типы обычно удаляются при компиляции."
    },
    {
      "id": "w08-q03",
      "kind": "multiple",
      "text": "Какие действия относятся к локальному циклу Git?",
      "topic": "Git: рабочий процесс",
      "lessonDay": 51,
      "options": [
        {
          "id": "a",
          "text": "git status"
        },
        {
          "id": "b",
          "text": "git add"
        },
        {
          "id": "c",
          "text": "git commit"
        },
        {
          "id": "d",
          "text": "git push перед каждым редактированием"
        }
      ],
      "correct": [
        "a",
        "b",
        "c"
      ],
      "explanation": "status показывает состояние рабочего дерева и index, add помещает изменения в staging area, commit фиксирует подготовленные изменения. push отправляет коммиты в удалённый репозиторий, но не нужен после каждого редактирования."
    },
    {
      "id": "w08-q04",
      "kind": "truefalse",
      "text": "interface описывает форму объекта, а type может задавать и объединения типов.",
      "topic": "TypeScript: type и interface",
      "lessonDay": 54,
      "correct": true,
      "explanation": "interface часто используют для контрактов объектов и расширения интерфейсов. type задаёт алиасы, включая объединения, пересечения и примитивы; области применения частично пересекаются."
    },
    {
      "id": "w08-q05",
      "kind": "find-bug",
      "text": "В какой строке несовместим тип параметра функции?",
      "topic": "Типизация функций",
      "lessonDay": 55,
      "code": "type Formatter = (value: string) => string;\nconst format: Formatter = (value: number) => String(value);",
      "options": [
        {
          "id": "line-1",
          "text": "Нельзя описывать тип функции"
        },
        {
          "id": "line-2",
          "text": "Параметр number несовместим с ожидаемым string"
        },
        {
          "id": "none",
          "text": "Ошибки нет"
        }
      ],
      "correct": "line-2",
      "explanation": "Formatter требует функцию, принимающую string и возвращающую string. Реализация с параметром number не соответствует контракту при строгой проверке функций."
    },
    {
      "id": "w08-q06",
      "kind": "predict",
      "text": "Как git status покажет изменение отслеживаемого файла до git add?",
      "topic": "Git: состояние файлов",
      "lessonDay": 51,
      "code": "# Файл уже отслеживается Git\n# Рабочая копия изменена; git add не выполнялся.",
      "options": [
        {
          "id": "a",
          "text": "Файл staged"
        },
        {
          "id": "b",
          "text": "Файл modified, но не staged"
        },
        {
          "id": "c",
          "text": "Автоматически создан commit"
        },
        {
          "id": "d",
          "text": "Изменения удалены"
        }
      ],
      "correct": "b",
      "explanation": "Изменённый отслеживаемый файл без git add отображается как modified в рабочем дереве, но ещё не staged."
    },
    {
      "id": "w08-q07",
      "kind": "single",
      "text": "Что означает union type string | number?",
      "topic": "TypeScript: объединения",
      "lessonDay": 54,
      "options": [
        {
          "id": "a",
          "text": "Значение обязано быть одновременно string и number"
        },
        {
          "id": "b",
          "text": "Значение может быть строкой или числом"
        },
        {
          "id": "c",
          "text": "Значение преобразуется в строку"
        },
        {
          "id": "d",
          "text": "Синтаксис запрещён"
        }
      ],
      "correct": "b",
      "explanation": "Union допускает значение одного из перечисленных типов. Перед обращением к специфичным методам часто требуется сузить тип, например через typeof."
    },
    {
      "id": "w08-q08",
      "kind": "practical",
      "text": "Сформируйте подпись пользователя из имени и роли.",
      "topic": "Типизированные данные",
      "lessonDay": 55,
      "functionName": "getUserLabel",
      "starterCode": "function getUserLabel(user) {\n  // Верните \"Имя (роль)\".\n  // Если role отсутствует или пустая, используйте \"пользователь\".\n}",
      "tests": [
        {
          "label": "Имя и роль",
          "args": [
            {
              "name": "Анна",
              "role": "редактор"
            }
          ],
          "expected": "Анна (редактор)"
        },
        {
          "label": "Без роли",
          "args": [
            {
              "name": "Иван"
            }
          ],
          "expected": "Иван (пользователь)"
        },
        {
          "label": "Пустая роль",
          "args": [
            {
              "name": "Ли",
              "role": ""
            }
          ],
          "expected": "Ли (пользователь)"
        },
        {
          "label": "Другая роль",
          "args": [
            {
              "name": "Олег",
              "role": "администратор"
            }
          ],
          "expected": "Олег (администратор)"
        }
      ],
      "correct": "Строка с именем и ролью, с fallback «пользователь».",
      "explanation": "Можно использовать логическое значение по умолчанию через ||. Тип пользователя в TypeScript должен описывать обязательное name и необязательное role."
    },
    {
      "id": "w08-q09",
      "kind": "single",
      "text": "Что обычно делает git pull?",
      "topic": "Git: синхронизация",
      "lessonDay": 52,
      "options": [
        {
          "id": "a",
          "text": "Сохраняет снимок изменений"
        },
        {
          "id": "b",
          "text": "Получает изменения из удалённого репозитория и интегрирует в текущую ветку"
        },
        {
          "id": "c",
          "text": "Показывает список веток"
        },
        {
          "id": "d",
          "text": "Удаляет remote"
        }
      ],
      "correct": "b",
      "explanation": "git pull выполняет получение изменений (fetch) и их интеграцию в текущую ветку, обычно через merge или rebase в зависимости от настроек и параметров."
    }
  ]
};
