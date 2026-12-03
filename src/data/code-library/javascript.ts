import type { CodeSnippet } from "@/types/library";

export const javascriptSnippets: CodeSnippet[] = [
  {
    id: "js-debounce",
    title: "Функция debounce для поиска",
    description: "Откладывает вызов функции до тех пор, пока поток событий не прекратится.",
    category: "javascript",
    language: "javascript",
    code: `
function debounce(callback, delay = 300) {
  let timerId;

  return (...args) => {
    // Отменяем предыдущий запланированный вызов
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

const handleSearch = debounce((query) => {
  console.log("Ищем:", query);
}, 400);

// Вызывай при каждом изменении поля ввода
handleSearch("react");
`,
    explanation: "debounce возвращает новую функцию и сохраняет идентификатор таймера в замыкании. Каждый новый вызов отменяет предыдущий таймер, поэтому callback выполнится только после паузы.",
    result: "При наборе текста поиск не запускается на каждый символ, а срабатывает после короткой паузы пользователя.",
  },
  {
    id: "js-throttle",
    title: "Ограничение частоты через throttle",
    description: "Не позволяет вызывать функцию чаще заданного интервала.",
    category: "javascript",
    language: "javascript",
    code: `
function throttle(callback, interval = 200) {
  let isWaiting = false;

  return (...args) => {
    if (isWaiting) return;

    callback(...args);
    isWaiting = true;

    setTimeout(() => {
      isWaiting = false;
    }, interval);
  };
}

const handleScroll = throttle(() => {
  console.log("Обновляем положение страницы");
}, 200);

window.addEventListener("scroll", handleScroll);
`,
    explanation: "В отличие от debounce, throttle запускает callback сразу, а затем временно блокирует повторные вызовы. После interval функция снова становится доступной.",
    result: "Обработчик прокрутки вызывается ограниченное количество раз, даже если событие scroll поступает очень часто.",
  },
  {
    id: "js-fetch-error-handling",
    title: "Fetch с обработкой HTTP-ошибок",
    description: "Проверяет статус ответа, обрабатывает сетевые ошибки и показывает результат.",
    category: "javascript",
    language: "javascript",
    code: `
async function loadUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // fetch не отклоняет Promise только из-за статуса 404 или 500
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    const users = await response.json();
    console.log(users);
    return users;
  } catch (error) {
    // Логируем и передаём ошибку вызывающему коду
    console.error("Не удалось загрузить пользователей:", error);
    throw error;
  }
}
`,
    explanation: "fetch возвращает Promise с объектом Response. Проверка response.ok нужна для обработки неуспешных HTTP-статусов. try/catch ловит сетевые ошибки, ошибки парсинга и выброшенную вручную ошибку.",
    result: "Функция возвращает данные при успехе и не маскирует ошибку при сбое запроса.",
  },
  {
    id: "js-safe-local-storage",
    title: "Безопасная работа с LocalStorage",
    description: "Сохраняет объект и корректно обрабатывает повреждённый JSON.",
    category: "javascript",
    language: "javascript",
    code: `
const STORAGE_KEY = "devpath-settings";

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error("Не удалось сохранить настройки:", error);
    return false;
  }
}

function loadSettings() {
  try {
    const rawValue = localStorage.getItem(STORAGE_KEY);
    if (!rawValue) return null;

    return JSON.parse(rawValue);
  } catch (error) {
    // Повреждённую запись нельзя считать корректными настройками
    console.error("Не удалось прочитать настройки:", error);
    return null;
  }
}
`,
    explanation: "LocalStorage хранит строки, поэтому объект нужно сериализовать через JSON.stringify. JSON.parse может выбросить исключение, а доступ к хранилищу может быть запрещён настройками браузера.",
    result: "Ошибки чтения или записи не ломают всё приложение: вызывающий код получает null или false и может показать запасное состояние.",
  },
  {
    id: "js-group-by",
    title: "Группировка массива по свойству",
    description: "Собирает элементы массива в объект по выбранному ключу.",
    category: "javascript",
    language: "javascript",
    code: `
const tasks = [
  { title: "Сверстать шапку", status: "done" },
  { title: "Добавить форму", status: "todo" },
  { title: "Проверить адаптивность", status: "todo" },
];

const groupedTasks = tasks.reduce((groups, task) => {
  // Создаём группу, если это первое значение такого статуса
  if (!groups[task.status]) {
    groups[task.status] = [];
  }

  groups[task.status].push(task);
  return groups;
}, {});

console.log(groupedTasks);
`,
    explanation: "reduce проходит по массиву и накапливает один результат. В этом примере аккумулятор — объект, в котором ключами становятся статусы, а значениями — массивы задач.",
    result: "Задачи разделяются на группы done и todo без нескольких отдельных циклов.",
  },
  {
    id: "js-remove-duplicates",
    title: "Удаление повторов через Set",
    description: "Получает массив уникальных значений без ручного сравнения каждого элемента.",
    category: "javascript",
    language: "javascript",
    code: `
const technologies = [
  "HTML",
  "CSS",
  "JavaScript",
  "CSS",
  "React",
  "JavaScript",
];

// Set хранит только уникальные значения
const uniqueTechnologies = [...new Set(technologies)];

console.log(uniqueTechnologies);
// ["HTML", "CSS", "JavaScript", "React"]
`,
    explanation: "Set — коллекция уникальных значений. Передача массива в Set убирает повторы, а spread-оператор превращает коллекцию обратно в массив.",
    result: "Получаем список технологий без дубликатов, сохраняя порядок первого появления.",
  },
  {
    id: "js-event-delegation",
    title: "Делегирование событий",
    description: "Обрабатывает клики по нескольким кнопкам через одного родителя.",
    category: "javascript",
    language: "javascript",
    code: `
const list = document.querySelector(".task-list");

list?.addEventListener("click", (event) => {
  // event.target может быть вложенным элементом кнопки
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest("button[data-action]");
  if (!button || !list.contains(button)) return;

  const action = button.getAttribute("data-action");
  const taskId = button.getAttribute("data-task-id");

  console.log("Действие:", action, "Задача:", taskId);
});
`,
    explanation: "Обработчик ставится на общего родителя. closest находит ближайшую кнопку даже тогда, когда пользователь нажал на иконку внутри неё. Проверка contains не даёт обработать чужой элемент.",
    result: "Не нужно назначать отдельный обработчик каждой кнопке; новые элементы внутри списка тоже будут обрабатываться.",
  },
  {
    id: "js-event-loop-order",
    title: "Порядок выполнения Event Loop",
    description: "Демонстрирует синхронный код, очередь микрозадач и таймер.",
    category: "javascript",
    language: "javascript",
    code: `
console.log("Синхронный код");

setTimeout(() => {
  console.log("Задача таймера");
}, 0);

Promise.resolve().then(() => {
  console.log("Микрозадача Promise");
});

console.log("Синхронный код продолжается");
`,
    explanation: "Сначала выполняется текущий синхронный код. Затем среда выполняет микрозадачи, например обработчики Promise. После этого могут выполняться задачи таймеров. Нулевой таймер не означает мгновенное выполнение.",
    result: "В консоли сначала появятся две синхронные строки, затем результат Promise, а после него callback таймера.",
  },
  {
    id: "js-native-form-validation",
    title: "Проверка формы на клиенте",
    description: "Использует Constraint Validation API перед отправкой формы.",
    category: "javascript",
    language: "javascript",
    code: `
const form = document.querySelector("#signup-form");

form?.addEventListener("submit", (event) => {
  if (!(form instanceof HTMLFormElement)) return;

  // Браузер проверяет required, type, minLength и другие ограничения
  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
    return;
  }

  console.log("Форма прошла встроенную проверку");
});
`,
    explanation: "checkValidity() возвращает true, если элементы формы проходят встроенные ограничения HTML. reportValidity() показывает пользователю сообщения браузера. Проверки на клиенте не заменяют серверную валидацию.",
    result: "Форма не отправляется, если обязательные поля или другие HTML-ограничения не пройдены.",
  },
  {
    id: "js-format-date",
    title: "Форматирование даты через Intl",
    description: "Форматирует дату согласно локали пользователя без ручной сборки строки.",
    category: "javascript",
    language: "javascript",
    code: `
const date = new Date("2026-12-03T10:30:00");

const formattedDate = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "long",
  year: "numeric",
}).format(date);

console.log(formattedDate);
// Например: 03 декабря 2026 г.
`,
    explanation: "Intl.DateTimeFormat форматирует дату с учётом выбранной локали и параметров. Результат может отличаться по правилам пунктуации и формата конкретной локали.",
    result: "Дата отображается привычным русскоязычному пользователю способом без ручного преобразования месяца и дня.",
  },
];
