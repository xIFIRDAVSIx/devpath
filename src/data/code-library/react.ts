import type { CodeSnippet } from "@/types/library";

export const reactSnippets: CodeSnippet[] = [
  {
    id: "react-counter-usestate",
    title: "Счётчик через useState",
    description: "Хранит число в состоянии компонента и обновляет интерфейс по нажатию.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <p>Нажатий: {count}</p>
      <button onClick={() => setCount((current) => current + 1)}>
        Увеличить
      </button>
      <button onClick={() => setCount(0)}>
        Сбросить
      </button>
    </section>
  );
}
`,
    explanation: "useState возвращает текущее состояние и функцию его обновления. Функциональная форма setCount получает актуальное предыдущее значение и подходит для обновлений, зависящих от него.",
    result: "После клика React обновляет состояние и повторно отображает компонент с новым значением счётчика.",
  },
  {
    id: "react-controlled-form",
    title: "Управляемое поле формы",
    description: "Хранит значение input в состоянии React и синхронизирует его с интерфейсом.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useState, type FormEvent } from "react";

export default function NameForm() {
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("Привет, " + (name || "друг") + "!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Имя</label>
      <input
        id="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit">Отправить</button>
    </form>
  );
}
`,
    explanation: "Управляемый компонент получает value из состояния React, а onChange обновляет это состояние при вводе. preventDefault отменяет стандартную отправку формы, чтобы выполнить собственную логику.",
    result: "Значение поля всегда синхронизировано с состоянием, поэтому его можно валидировать и использовать при отправке.",
  },
  {
    id: "react-fetch-effect",
    title: "Загрузка данных в useEffect",
    description: "Загружает список данных после появления компонента и отменяет устаревший запрос.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useEffect, useState } from "react";

type User = { id: number; name: string };

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch("/api/users", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Не удалось загрузить данные");
        setUsers(await response.json() as User[]);
      } catch (caught) {
        if (caught instanceof Error && caught.name !== "AbortError") {
          setError(caught.message);
        }
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, []);

  if (error) return <p role="alert">{error}</p>;
  return <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>;
}
`,
    explanation: "useEffect запускает синхронизацию с внешним ресурсом после рендера. AbortController позволяет отменить запрос при размонтировании или перед повторным запуском эффекта. В реальных проектах загрузку данных часто удобнее выполнять на сервере или специализированным слоем.",
    result: "Компонент получает список пользователей и не пытается обновить состояние после отменённого запроса.",
  },
  {
    id: "react-usefetch-hook",
    title: "Собственный хук useFetch",
    description: "Выносит общий процесс загрузки, состояния и ошибок в переиспользуемый хук.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useEffect, useState } from "react";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export function useFetch<T>(url: string) {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      setState({ data: null, loading: true, error: null });
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("HTTP " + response.status);
        const data = await response.json() as T;
        setState({ data, loading: false, error: null });
      } catch (caught) {
        if (caught instanceof Error && caught.name !== "AbortError") {
          setState({ data: null, loading: false, error: caught.message });
        }
      }
    }

    void run();
    return () => controller.abort();
  }, [url]);

  return state;
}
`,
    explanation: "Хук объединяет состояние данных, загрузки и ошибки. Параметр T задаёт тип результата для вызывающего компонента. Зависимость [url] запускает эффект снова, если адрес изменится.",
    result: "Логику загрузки можно использовать в нескольких компонентах, передавая нужный URL и ожидаемый тип ответа.",
  },
  {
    id: "react-theme-context",
    title: "Общая тема через Context",
    description: "Передаёт тему и функцию переключения нескольким вложенным компонентам.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme должен быть внутри ThemeProvider");
  return context;
}
`,
    explanation: "Context позволяет передавать данные через дерево компонентов без проброса props на каждом уровне. Provider предоставляет значение, а собственный хук проверяет, что компонент находится внутри провайдера.",
    result: "Любой вложенный компонент может получить текущую тему и переключить её через useTheme.",
  },
  {
    id: "react-form-validation",
    title: "Форма с проверкой перед отправкой",
    description: "Проверяет обязательные поля и показывает сообщение об ошибке.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useState, type FormEvent } from "react";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setError("Укажи электронную почту");
      return;
    }

    setError("");
    console.log("Отправляем форму:", email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="signup-email">Электронная почта</label>
      <input
        id="signup-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-error" : undefined}
      />
      {error && <p id="email-error" role="alert">{error}</p>}
      <button type="submit">Зарегистрироваться</button>
    </form>
  );
}
`,
    explanation: "Состояние error хранит сообщение. aria-invalid отмечает поле с ошибкой, а aria-describedby связывает поле с текстом ошибки. Для реального сервиса дополнительно проверь формат и уникальность адреса на сервере.",
    result: "Пользователь получает понятную ошибку, а вспомогательные технологии узнают, что поле заполнено некорректно.",
  },
  {
    id: "react-conditional-ui",
    title: "Условный рендеринг состояний",
    description: "Показывает разные части интерфейса в зависимости от состояния загрузки.",
    category: "react",
    language: "tsx",
    code: `
type Props = {
  loading: boolean;
  error: string | null;
  items: string[];
};

export function ResultList({ loading, error, items }: Props) {
  if (loading) return <p role="status">Загрузка...</p>;
  if (error) return <p role="alert">Ошибка: {error}</p>;
  if (items.length === 0) return <p>Пока нет элементов.</p>;

  return (
    <ul>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
`,
    explanation: "Ранние return помогают отделить состояния загрузки, ошибки и пустого результата. После этих проверок компонент отображает основной список.",
    result: "Для каждого состояния интерфейс показывает подходящее содержимое, а не пустой экран.",
  },
  {
    id: "react-list-keys",
    title: "Список с устойчивыми ключами",
    description: "Рендерит массив объектов и использует уникальный ID в качестве key.",
    category: "react",
    language: "tsx",
    code: `
type Task = {
  id: string;
  title: string;
  done: boolean;
};

export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span>{task.title}</span>
          <strong>{task.done ? "Готово" : "В работе"}</strong>
        </li>
      ))}
    </ul>
  );
}
`,
    explanation: "key помогает React сопоставлять элементы между рендерами. Используй устойчивый уникальный идентификатор из данных. Индекс массива подходит не для каждого списка, особенно если элементы добавляются, удаляются или меняют порядок.",
    result: "При изменениях списка React точнее определяет, какие элементы нужно обновить.",
  },
  {
    id: "react-usememo-filter",
    title: "Фильтрация списка через useMemo",
    description: "Кеширует результат фильтрации до изменения списка или поискового запроса.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useMemo, useState } from "react";

type Course = { id: number; title: string };

export function CourseSearch({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");

  const filteredCourses = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return courses.filter((course) =>
      course.title.toLowerCase().includes(normalized),
    );
  }, [courses, query]);

  return (
    <section>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Найти курс"
      />
      <ul>
        {filteredCourses.map((course) => <li key={course.id}>{course.title}</li>)}
      </ul>
    </section>
  );
}
`,
    explanation: "useMemo кеширует результат вычисления между рендерами, пока зависимости не изменились. Для маленьких массивов мемоизация не обязательна; используй её, когда вычисление действительно заметно.",
    result: "При обновлении других частей компонента фильтр не пересчитывается, если courses и query прежние.",
  },
  {
    id: "react-use-debounce-hook",
    title: "Хук useDebounce для ввода",
    description: "Возвращает значение с задержкой и подходит для поисковых полей.",
    category: "react",
    language: "tsx",
    code: `
"use client";

import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 400): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Предыдущий таймер отменяется при новом вводе
    return () => window.clearTimeout(timerId);
  }, [value, delay]);

  return debouncedValue;
}
`,
    explanation: "Хук следит за исходным значением и задержкой. При каждом изменении React очищает старый таймер и создаёт новый. После паузы debouncedValue получает актуальное значение.",
    result: "Поисковый запрос можно отправлять после паузы, а не на каждое нажатие клавиши.",
  },
];
