import type { CodeSnippet } from "@/types/library";

export const cssSnippets: CodeSnippet[] = [
  {
    id: "css-flex-center",
    title: "Центрирование через Flexbox",
    description: "Располагает элемент по центру контейнера по обеим осям.",
    category: "css",
    language: "css",
    code: `
.centered {
  display: flex;
  /* Центрирование по главной оси */
  justify-content: center;
  /* Центрирование по поперечной оси */
  align-items: center;
  min-height: 240px;
}
`,
    explanation: "Flexbox создаёт гибкий контейнер. При стандартном flex-direction: row свойство justify-content управляет горизонтальным распределением, а align-items — вертикальным выравниванием.",
    result: "Вложенный элемент оказывается в центре контейнера без расчёта отступов вручную.",
  },
  {
    id: "css-responsive-grid",
    title: "Адаптивная сетка карточек",
    description: "Создаёт сетку, которая автоматически подбирает количество колонок.",
    category: "css",
    language: "css",
    code: `
.cards {
  display: grid;
  /* Колонки не становятся уже 230px и делят свободное место */
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}
`,
    explanation: "repeat() повторяет шаблон колонок. auto-fit старается разместить доступное количество колонок, minmax задаёт минимальный и максимальный размер. На узком экране колонок становится меньше.",
    result: "Карточки формируют одну, две или несколько колонок в зависимости от ширины контейнера.",
  },
  {
    id: "css-box-model",
    title: "Модель блока CSS",
    description: "Показывает предсказуемое управление шириной, внутренними и внешними отступами.",
    category: "css",
    language: "css",
    code: `
* {
  /* Ширина включает padding и border */
  box-sizing: border-box;
}

.card {
  width: 320px;
  padding: 20px;
  border: 1px solid var(--border);
  margin: 16px;
}
`,
    explanation: "По умолчанию width задаёт ширину области содержимого. С box-sizing: border-box заданная ширина включает содержимое, padding и border. Внешний margin остаётся снаружи блока.",
    result: "Размер карточки проще рассчитывать: её внешняя ширина без margin равна заданным 320 пикселям.",
  },
  {
    id: "css-theme-variables",
    title: "Тёмная тема с разными уровнями поверхности",
    description: "Меняет набор CSS-переменных через атрибут data-theme.",
    category: "css",
    language: "css",
    code: `
:root {
  color-scheme: dark;
  --page-bg: var(--bg);
  --page-text: var(--text);
  --panel-bg: var(--surface);
}

:root[data-theme="dim"] {
  color-scheme: dark;
  --page-bg: var(--surface);
  --page-text: var(--text);
  --panel-bg: var(--secondary);
}

body {
  background: var(--page-bg);
  color: var(--page-text);
}

.panel {
  background: var(--panel-bg);
}
`,
    explanation: "CSS custom properties хранят значения, которые можно повторно использовать через var(). Атрибут data-theme переключает значения переменных между двумя уровнями тёмной палитры. В реальном проекте палитру удобно связать с токенами дизайн-системы.",
    result: "Одна разметка поддерживает две цветовые темы; для переключения достаточно изменить атрибут на корневом элементе.",
  },
  {
    id: "css-mobile-navigation",
    title: "Адаптация навигации для телефона",
    description: "Перестраивает горизонтальное меню в вертикальное на небольших экранах.",
    category: "css",
    language: "css",
    code: `
.navigation {
  display: flex;
  align-items: center;
  gap: 24px;
}

@media (max-width: 640px) {
  .navigation {
    /* На узком экране ссылки идут друг под другом */
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
}
`,
    explanation: "Медиазапрос @media применяет набор правил, когда условие совпадает. Здесь направление flex-контейнера меняется на ширине 640 пикселей и меньше.",
    result: "Навигация использует горизонтальный ряд на широком экране и удобную вертикальную колонку на телефоне.",
  },
  {
    id: "css-focus-visible",
    title: "Заметный фокус клавиатуры",
    description: "Добавляет индикатор фокуса, не отвлекая пользователей мыши.",
    category: "css",
    language: "css",
    code: `
button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* Не убирай outline без равноценной замены */
button:focus:not(:focus-visible) {
  outline: none;
}
`,
    explanation: ":focus-visible срабатывает, когда браузер определяет, что фокус нужно визуально показать, например при навигации с клавиатуры. outline-offset отделяет индикатор от границы элемента.",
    result: "Пользователь может видеть, какой элемент выбран клавишей Tab, а фокус не теряется при работе без мыши.",
  },
  {
    id: "css-fluid-type",
    title: "Плавный размер заголовка",
    description: "Использует clamp для ограничения адаптивного размера шрифта.",
    category: "css",
    language: "css",
    code: `
.hero-title {
  /* Минимум 2rem, гибкое значение 6vw, максимум 4.5rem */
  font-size: clamp(2rem, 6vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.04em;
}
`,
    explanation: "clamp(min, preferred, max) выбирает предпочтительное значение, но не выходит за минимальную и максимальную границы. 6vw зависит от ширины области просмотра.",
    result: "Заголовок плавно меняет размер при изменении ширины экрана и не становится слишком маленьким или огромным.",
  },
  {
    id: "css-sticky-header",
    title: "Липкая шапка сайта",
    description: "Оставляет шапку вверху экрана при прокрутке страницы.",
    category: "css",
    language: "css",
    code: `
.site-header {
  position: sticky;
  /* Прилипает к верхнему краю области прокрутки */
  top: 0;
  z-index: 10;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}
`,
    explanation: "position: sticky сохраняет элемент в обычном потоке, пока он не достигает заданного порога прокрутки. top задаёт этот порог. Родительские overflow и высота контейнера могут влиять на поведение.",
    result: "Шапка остаётся доступной при прокрутке, не перекрывая всё содержимое как фиксированный слой.",
  },
  {
    id: "css-card-hover",
    title: "Интерактивная карточка без резкого скачка",
    description: "Добавляет плавную реакцию на наведение и учитывает настройку reduced motion.",
    category: "css",
    language: "css",
    code: `
.project-card {
  border: 1px solid var(--border);
  border-radius: var(--radius-m);
  transition: transform 180ms ease, border-color 180ms ease;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
}

@media (prefers-reduced-motion: reduce) {
  .project-card {
    transition: none;
  }
}
`,
    explanation: "transition задаёт плавное изменение конкретных свойств. prefers-reduced-motion позволяет уменьшить анимацию для пользователей, включивших соответствующую системную настройку.",
    result: "Карточка слегка приподнимается при наведении, а у пользователей с запросом на уменьшение движения переход отключается.",
  },
  {
    id: "css-responsive-image",
    title: "Адаптивное изображение с сохранением пропорций",
    description: "Заполняет область изображения без искажения содержимого.",
    category: "css",
    language: "css",
    code: `
.cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius-m);
}
`,
    explanation: "width: 100% делает изображение гибким по ширине контейнера. aspect-ratio резервирует пропорции, а object-fit: cover заполняет область с возможной обрезкой краёв.",
    result: "Изображения карточек выглядят одинаково по пропорциям и не растягиваются непропорционально.",
  },
  {
    id: "css-grid-sidebar",
    title: "Макет с боковой панелью на Grid",
    description: "Создаёт двухколоночный макет и складывает его на телефоне.",
    category: "css",
    language: "css",
    code: `
.dashboard-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 24px;
}

@media (max-width: 760px) {
  .dashboard-layout {
    grid-template-columns: 1fr;
  }
}
`,
    explanation: "Grid задаёт отдельные дорожки для боковой панели и основного содержимого. minmax(0, 1fr) позволяет второй колонке сжиматься и избегать переполнения из-за длинного содержимого.",
    result: "На широком экране панель находится рядом с контентом, а на узком переходит над ним.",
  },
];
