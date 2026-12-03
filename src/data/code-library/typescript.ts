import type { CodeSnippet } from "@/types/library";

export const typescriptSnippets: CodeSnippet[] = [
  {
    id: "ts-typed-function",
    title: "Функция с типами параметров и результата",
    description: "Задаёт контракт функции и помогает ловить неверные аргументы ещё до запуска.",
    category: "typescript",
    language: "typescript",
    code: `
// Функция принимает два числа и возвращает число
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

const total = calculateTotal(120, 3);
console.log(total);

// TypeScript сообщит об ошибке:
// calculateTotal("120", 3);
`,
    explanation: "Типы параметров описывают входные значения, а тип после двоеточия у скобок — результат функции. TypeScript проверяет их во время разработки, но не выполняет автоматическую проверку входящих данных в браузере.",
    result: "Редактор подсказывает ожидаемые аргументы, а неправильный вызов обнаруживается при проверке типов.",
  },
  {
    id: "ts-union-narrowing",
    title: "Сужение объединённого типа",
    description: "Безопасно обрабатывает значение, которое может быть строкой или числом.",
    category: "typescript",
    language: "typescript",
    code: `
function formatId(id: string | number): string {
  // typeof помогает определить конкретный вариант типа
  if (typeof id === "number") {
    return "ID-" + id.toFixed(0);
  }

  return "ID-" + id.toUpperCase();
}

console.log(formatId(42));
console.log(formatId("user-7"));
`,
    explanation: "Union type string | number допускает оба варианта. После проверки typeof TypeScript сужает тип внутри ветки и разрешает только подходящие методы.",
    result: "Одна функция корректно обрабатывает два типа входного значения без небезопасного приведения типа.",
  },
  {
    id: "ts-generic-first",
    title: "Обобщённая функция first",
    description: "Создаёт функцию, которая сохраняет тип элементов любого массива.",
    category: "typescript",
    language: "typescript",
    code: `
function first<T>(items: T[]): T | undefined {
  // Для пустого массива результатом будет undefined
  return items[0];
}

const firstNumber = first([10, 20, 30]);
const firstName = first(["Анна", "Илья"]);

// firstNumber: number | undefined
// firstName: string | undefined
`,
    explanation: "Параметр типа T позволяет связать тип массива с типом результата. TypeScript самостоятельно выводит T из аргумента при вызове функции.",
    result: "Одна функция подходит для массивов разных типов и возвращает точный тип элемента.",
  },
  {
    id: "ts-api-response",
    title: "Универсальный тип ответа API",
    description: "Описывает успешный ответ и массив данных через generic type.",
    category: "typescript",
    language: "typescript",
    code: `
interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

interface User {
  id: number;
  name: string;
}

const response: ApiResponse<User[]> = {
  data: [
    { id: 1, name: "Алина" },
    { id: 2, name: "Марк" },
  ],
  message: "Пользователи загружены",
  success: true,
};
`,
    explanation: "ApiResponse<T> — обобщённый интерфейс. Вместо T при использовании можно подставить User[], Product или другой тип данных. Это типизирует структуру ответа, но не проверяет реальные данные сервера автоматически.",
    result: "Один интерфейс описывает разные ответы API без дублирования одинаковых полей.",
  },
  {
    id: "ts-discriminated-union",
    title: "Объединение с дискриминатором",
    description: "Описывает разные состояния загрузки и безопасно обрабатывает каждое из них.",
    category: "typescript",
    language: "typescript",
    code: `
type LoadingState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function renderState(state: LoadingState): string {
  switch (state.status) {
    case "loading":
      return "Загрузка...";
    case "success":
      return "Загружено элементов: " + state.data.length;
    case "error":
      return "Ошибка: " + state.message;
  }
}
`,
    explanation: "Общее поле status выступает дискриминатором. После выбора ветки switch TypeScript знает, какие дополнительные поля присутствуют у конкретного варианта.",
    result: "Состояния загрузки, успеха и ошибки описаны явно, а обращение к неподходящему полю вызывает ошибку типов.",
  },
  {
    id: "ts-partial-update",
    title: "Частичное обновление через Partial",
    description: "Разрешает передавать только те поля объекта, которые нужно изменить.",
    category: "typescript",
    language: "typescript",
    code: `
interface Profile {
  name: string;
  email: string;
  bio: string;
}

function updateProfile(
  profile: Profile,
  changes: Partial<Profile>,
): Profile {
  return { ...profile, ...changes };
}

const profile: Profile = {
  name: "Фирдавс",
  email: "user@example.com",
  bio: "Frontend learner",
};

const updated = updateProfile(profile, { bio: "Frontend developer" });
`,
    explanation: "Partial<T> — встроенный utility type, который делает все свойства T необязательными. Spread создаёт новый объект, сохраняя поля, которые не были переданы в changes.",
    result: "Функция принимает частичное обновление, но возвращает полноценный объект Profile.",
  },
  {
    id: "ts-record-map",
    title: "Словарь значений через Record",
    description: "Типизирует объект, у которого ключи и значения имеют известные типы.",
    category: "typescript",
    language: "typescript",
    code: `
type Status = "draft" | "published" | "archived";

const statusLabels: Record<Status, string> = {
  draft: "Черновик",
  published: "Опубликовано",
  archived: "В архиве",
};

function getStatusLabel(status: Status): string {
  return statusLabels[status];
}
`,
    explanation: "Record<Keys, Value> создаёт тип объекта с набором ключей Keys и значениями Value. В этом примере TypeScript требует заполнить все три статуса и не допускает опечатки в имени ключа.",
    result: "Словарь статусов содержит все допустимые значения, а обращение к подписи остаётся типобезопасным.",
  },
  {
    id: "ts-type-guard",
    title: "Пользовательская проверка типа",
    description: "Проверяет неизвестное значение перед использованием его свойств.",
    category: "typescript",
    language: "typescript",
    code: `
interface Product {
  id: number;
  title: string;
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  // Проверяем форму объекта перед обращением к его полям
  return "id" in value
    && typeof value.id === "number"
    && "title" in value
    && typeof value.title === "string";
}

function showProduct(value: unknown) {
  if (!isProduct(value)) return;
  console.log(value.title);
}
`,
    explanation: "Тип unknown требует проверки до использования. Предикат value is Product сообщает TypeScript, что функция возвращает boolean и при true значение соответствует Product. Для сложных данных проверку нужно расширять.",
    result: "В функцию можно передать неизвестные данные, не прибегая к типу any и не используя свойства до проверки.",
  },
  {
    id: "ts-typed-event",
    title: "Типизированный обработчик события",
    description: "Указывает конкретный тип события и элемента формы.",
    category: "typescript",
    language: "typescript",
    code: `
const emailInput = document.querySelector<HTMLInputElement>("#email");

emailInput?.addEventListener("input", (event: Event) => {
  // currentTarget содержит элемент, на котором зарегистрирован обработчик
  const input = event.currentTarget;

  if (!(input instanceof HTMLInputElement)) return;

  console.log("Текущий адрес:", input.value);
});
`,
    explanation: "Параметр типа в querySelector уточняет ожидаемый HTML-элемент. В обработчике проверка instanceof позволяет безопасно обратиться к value у HTMLInputElement.",
    result: "Код получает подсказки для свойства value и проверяет тип элемента перед чтением значения.",
  },
  {
    id: "ts-readonly-const",
    title: "Защита массива через readonly",
    description: "Не позволяет случайно изменять набор значений после объявления.",
    category: "typescript",
    language: "typescript",
    code: `
const lessonDays: readonly number[] = [1, 2, 3, 4, 5];

function getFirstDay(days: readonly number[]): number | undefined {
  // Метод чтения доступен
  return days[0];
}

getFirstDay(lessonDays);

// Ошибка TypeScript: push недоступен для readonly-массива
// lessonDays.push(6);
`,
    explanation: "readonly number[] описывает массив, который можно читать, но нельзя изменять через эту ссылку. Это ограничение TypeScript на этапе проверки типов, а не глубокая заморозка объекта во время выполнения.",
    result: "Функции, которым нужен только просмотр коллекции, явно показывают это намерение через readonly.",
  },
];
