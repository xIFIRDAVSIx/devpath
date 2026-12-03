import type { Task } from "@/types/practice";

export const advanced: Task[] = [
  {
    id: `a-css-dark-theme`,
    level: `advanced`,
    kind: `web`,
    title: `Карточка в тёмной теме`,
    statement: `Оформите карточку в тёмной цветовой схеме: тёмный фон, светлый текст, приглушённая граница и акцентная кнопка.`,
    description: `Используйте CSS custom properties на .theme-card, чтобы цвета можно было переиспользовать внутри карточки.`,
    requiredDays: [20, 21],
    expectedResult: `Карточка имеет тёмный фон, светлый текст и выделенную кнопку.`,
    hints: [`Объявите переменные внутри .theme-card.`, `Примените переменные через var(--имя).`],
    starterCode: `<style>
/* Создайте тёмную тему для .theme-card */
</style>
<section class="theme-card">
  <h2>Мой прогресс</h2>
  <p>Вы изучили 24 урока.</p>
  <button type="button">Продолжить</button>
</section>`,
    solution: `<style>
.theme-card {
  --card-bg: #141821;
  --card-text: #f5f5f5;
  --card-muted: #9299a8;
  --card-accent: #f5a623;
  padding: 24px;
  color: var(--card-text);
  background-color: var(--card-bg);
  border: 1px solid #262d3d;
  border-radius: 14px;
}
.theme-card p { color: var(--card-muted); }
.theme-card button {
  padding: 10px 16px;
  color: #0b0d12;
  background: var(--card-accent);
  border: 0;
  border-radius: 8px;
}
</style>
<section class="theme-card">
  <h2>Мой прогресс</h2>
  <p>Вы изучили 24 урока.</p>
  <button type="button">Продолжить</button>
</section>`,
    explanation: `CSS custom properties позволяют объявлять значения один раз и использовать их через var(). Переменные изолированы внутри .theme-card.`,
    checks: [{ label: `Карточка существует`, selector: `.theme-card`, assert: `exists` }, { label: `Фон отличается от прозрачного`, selector: `.theme-card`, assert: `style:background-color!=rgba(0, 0, 0, 0)` }, { label: `Есть кнопка акцента`, selector: `.theme-card button`, assert: `exists` }],
  },
  {
    id: `a-css-tooltip`,
    level: `advanced`,
    kind: `web`,
    title: `CSS-подсказка без JavaScript`,
    statement: `Сделайте подсказку, которая появляется при наведении на элемент .help и остаётся доступной через фокус клавиатуры.`,
    description: `Используйте ::after и псевдоклассы :hover и :focus-visible. Текст подсказки хранится в data-tip.`,
    requiredDays: [19, 20, 21],
    expectedResult: `Подсказка создаётся псевдоэлементом и появляется при наведении или клавиатурном фокусе.`,
    hints: [`Считайте текст через content: attr(data-tip).`, `Объедините :hover и :focus-visible в одном селекторе.`],
    starterCode: `<style>
.help { position: relative; display: inline-block; }
/* Добавьте ::after и состояния отображения */
</style>
<button class="help" data-tip="Дополнительная информация">Что это?</button>`,
    solution: `<style>
.help { position: relative; display: inline-block; }
.help::after {
  content: attr(data-tip);
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  padding: 8px 10px;
  color: #ffffff;
  background: #1c2230;
  border-radius: 6px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
.help:hover::after,
.help:focus-visible::after { opacity: 1; }
</style>
<button class="help" data-tip="Дополнительная информация">Что это?</button>`,
    explanation: `Псевдоэлемент ::after добавляет декоративное содержимое. :focus-visible помогает пользователям клавиатуры увидеть подсказку при фокусе.`,
    checks: [{ label: `Элемент подсказки существует`, selector: `.help`, assert: `exists` }, { label: `Есть источник текста подсказки`, selector: `.help[data-tip]`, assert: `exists` }, { label: `Элемент доступен с клавиатуры`, selector: `.help`, assert: `style:display!=none` }],
  },
  {
    id: `a-css-sticky-layout`,
    level: `advanced`,
    kind: `web`,
    title: `Липкая боковая панель`,
    statement: `Создайте двухколоночный макет с основной областью и боковой панелью, которая прилипает при прокрутке.`,
    description: `На широком экране используйте Grid, а для .sidebar — position: sticky и top.`,
    requiredDays: [18, 19, 20, 21],
    expectedResult: `Макет использует Grid, боковая панель имеет position:sticky и отступ top.`,
    hints: [`Используйте grid-template-columns с двумя колонками.`, `Убедитесь, что высоты контента достаточно для прокрутки.`],
    starterCode: `<style>
.layout { min-height: 900px; }
.sidebar { height: 180px; background: #e2e8f0; }
.content { min-height: 900px; }
/* Добавьте Grid и sticky */
</style>
<div class="layout">
  <aside class="sidebar">Навигация</aside>
  <main class="content">Основной контент</main>
</div>`,
    solution: `<style>
.layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  min-height: 900px;
}
.sidebar {
  position: sticky;
  top: 16px;
  align-self: start;
  height: 180px;
  background: #e2e8f0;
}
.content { min-height: 900px; }
</style>
<div class="layout">
  <aside class="sidebar">Навигация</aside>
  <main class="content">Основной контент</main>
</div>`,
    explanation: `position: sticky сохраняет элемент в потоке документа и фиксирует его относительно ближайшего подходящего контейнера при прокрутке.`,
    checks: [{ label: `Макет использует Grid`, selector: `.layout`, assert: `display:grid` }, { label: `Боковая панель липкая`, selector: `.sidebar`, assert: `style:position=sticky` }, { label: `Задан верхний отступ`, selector: `.sidebar`, assert: `style:top!=auto` }],
  },
  {
    id: `a-css-responsive-dashboard`,
    level: `advanced`,
    kind: `web`,
    title: `Адаптивная панель статистики`,
    statement: `Сделайте панель из четырёх карточек: четыре колонки на широком экране, две на среднем и одну на телефоне.`,
    description: `Используйте Grid и медиазапросы. Сохраните расстояние между карточками.`,
    requiredDays: [16, 18, 20, 21],
    expectedResult: `Панель использует Grid с адаптивным числом колонок.`,
    hints: [`Задайте grid-template-columns: repeat(4, minmax(0, 1fr)).`, `В медиазапросах уменьшайте число колонок.`],
    starterCode: `<style>
.stats {
  /* Адаптивная сетка */
}
.stat { padding: 16px; background: #e2e8f0; }
/* Добавьте медиазапросы */
</style>
<div class="stats">
  <div class="stat">Уроки</div><div class="stat">Практика</div>
  <div class="stat">Термины</div><div class="stat">Дни подряд</div>
</div>`,
    solution: `<style>
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.stat { padding: 16px; background: #e2e8f0; }
@media (max-width: 900px) {
  .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .stats { grid-template-columns: 1fr; }
}
</style>
<div class="stats">
  <div class="stat">Уроки</div><div class="stat">Практика</div>
  <div class="stat">Термины</div><div class="stat">Дни подряд</div>
</div>`,
    explanation: `Grid задаёт структуру колонок, а медиазапросы переопределяют её при изменении ширины viewport.`,
    checks: [{ label: `Панель использует Grid`, selector: `.stats`, assert: `display:grid` }, { label: `Есть четыре карточки`, selector: `.stats .stat`, assert: `count>=4` }, { label: `Есть промежуток между ячейками`, selector: `.stats`, assert: `style:gap!=normal` }],
  },
  {
    id: `a-closure-counter`,
    level: `advanced`,
    kind: `function`,
    title: `Счётчик на замыкании`,
    statement: `Создайте createCounter(start), которая возвращает функцию. Каждый вызов возвращённой функции увеличивает значение на 1 и возвращает его.`,
    description: `Внутренняя функция должна сохранять доступ к переменной count после завершения createCounter.`,
    requiredDays: [29, 30, 31, 32],
    expectedResult: `Для start=4 последовательные вызовы возвращают 5, 6, 7.`,
    hints: [`Объявите count внутри createCounter.`, `Верните функцию, которая меняет и возвращает count.`],
    starterCode: `function createCounter(start) {
  // Верните функцию-счётчик
}`,
    solution: `function createCounter(start) {
  let count = start;
  return function () {
    count += 1;
    return count;
  };
}`,
    explanation: `Замыкание — это функция вместе с лексическим окружением, в котором она была создана. Поэтому внутренняя функция продолжает видеть count.`,
    functionName: `createCounter`,
    tests: [{ label: `Счётчик с началом 4`, args: [4, { __invoke: [[], [], []] }], expected: [5, 6, 7] }, { label: `Счётчик с началом -1`, args: [-1, { __invoke: [[], [], []] }], expected: [0, 1, 2] }],
  },
  {
    id: `a-make-multiplier`,
    level: `advanced`,
    kind: `function`,
    title: `Функция-множитель`,
    statement: `Создайте makeMultiplier(factor), которая возвращает функцию, умножающую переданное число на factor.`,
    description: `Значение factor должно сохраняться в замыкании.`,
    requiredDays: [30, 31, 32],
    expectedResult: `makeMultiplier(3)(4) возвращает 12, а makeMultiplier(5)(2) — 10.`,
    hints: [`Внешняя функция принимает factor.`, `Внутренняя функция принимает number и возвращает произведение.`],
    starterCode: `function makeMultiplier(factor) {
  // Верните функцию умножения
}`,
    solution: `function makeMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}`,
    explanation: `Внутренняя функция использует переменную factor из внешней области видимости даже после возврата из makeMultiplier.`,
    functionName: `makeMultiplier`,
    tests: [{ label: `Множитель 3`, args: [3, { __invoke: [[4], [7]] }], expected: [12, 21] }, { label: `Множитель 5`, args: [5, { __invoke: [[2], [3]] }], expected: [10, 15] }],
  },
  {
    id: `a-once-function`,
    level: `advanced`,
    kind: `function`,
    title: `Функция, выполняющаяся один раз`,
    statement: `Реализуйте once(fn): функция возвращает обёртку, которая вызывает fn только при первом обращении и запоминает результат.`,
    description: `При следующих вызовах возвращайте сохранённый результат, не вызывая fn снова.`,
    requiredDays: [33, 34, 35],
    expectedResult: `Обёртка повторно возвращает первое вычисленное значение.`,
    hints: [`Храните флаг hasRun и переменную result во внешней функции.`, `Первый вызов установит результат, следующие только вернут его.`],
    starterCode: `function once(fn) {
  // Верните функцию-обёртку
}`,
    solution: `function once(fn) {
  let hasRun = false;
  let result;
  return function (...args) {
    if (!hasRun) {
      result = fn(...args);
      hasRun = true;
    }
    return result;
  };
}`,
    explanation: `Флаг и результат находятся в замыкании, поэтому сохраняются между вызовами обёртки.`,
    functionName: `once`,
    tests: [{ label: `Запоминание результата`, args: [{ __spy: true, result: `called once` }, { __invoke: [[], [], []] }], expected: { outputs: [`called once`, `called once`, `called once`], calls: [`called once`] } }],
  },
  {
    id: `a-debounce`,
    level: `advanced`,
    kind: `function`,
    title: `Реализация debounce`,
    statement: `Реализуйте debounce(callback, delay), возвращающую функцию. Вызов callback должен произойти только после паузы delay с момента последнего вызова.`,
    description: `Сохраняйте идентификатор таймера в замыкании и очищайте предыдущий таймер.`,
    requiredDays: [38, 39, 40, 41],
    expectedResult: `При серии вызовов остаётся только последний запланированный вызов callback.`,
    hints: [`Внутри debounce объявите переменную timer.`, `Перед новым setTimeout вызывайте clearTimeout(timer).`],
    starterCode: `function debounce(callback, delay) {
  // Верните функцию с задержкой вызова
}`,
    solution: `function debounce(callback, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}`,
    explanation: `debounce откладывает выполнение до тех пор, пока новые вызовы не прекратятся на заданный интервал. Эта задача проверяется с помощью таймеров внутри Worker.`,
    functionName: `debounce`,
    tests: [{ label: `Возвращается функция`, args: [{ __spy: true }, 30, { __invoke: [[1], [2], [3]], __wait: 70, __shape: `calls` }], expected: [3] }],
  },
  {
    id: `a-promise-delay`,
    level: `advanced`,
    kind: `function`,
    title: `Асинхронная задержка`,
    statement: `Создайте async-функцию waitAndDouble(number), которая ждёт примерно 20 мс и возвращает удвоенное число.`,
    description: `Используйте Promise и setTimeout. Функция должна возвращать Promise с итоговым числом.`,
    requiredDays: [43, 44, 45],
    expectedResult: `После ожидания результат равен number * 2.`,
    hints: [`Создайте Promise с setTimeout.`, `После await верните удвоенное число.`],
    starterCode: `async function waitAndDouble(number) {
  // Подождите и верните number * 2
}`,
    solution: `async function waitAndDouble(number) {
  await new Promise((resolve) => {
    setTimeout(resolve, 20);
  });
  return number * 2;
}`,
    explanation: `await приостанавливает выполнение async-функции до завершения Promise, не блокируя поток целиком.`,
    functionName: `waitAndDouble`,
    tests: [{ label: `Положительное число`, args: [6], expected: 12 }, { label: `Ноль`, args: [0], expected: 0 }, { label: `Отрицательное число`, args: [-3], expected: -6 }],
  },
  {
    id: `a-map-async`,
    level: `advanced`,
    kind: `function`,
    title: `Асинхронная обработка массива`,
    statement: `Реализуйте asyncMap(values, asyncMapper), которая асинхронно обрабатывает каждый элемент и возвращает массив результатов в исходном порядке.`,
    description: `Можно использовать Promise.all и map. Не запускайте обработку последовательно через длинный цикл await.`,
    requiredDays: [45, 46, 47],
    expectedResult: `Результат содержит преобразованные значения в том же порядке, что и исходный массив.`,
    hints: [`Сначала создайте массив промисов через map.`, `Дождитесь всех результатов через Promise.all.`],
    starterCode: `async function asyncMap(values, asyncMapper) {
  // Верните Promise с преобразованным массивом
}`,
    solution: `async function asyncMap(values, asyncMapper) {
  return Promise.all(values.map((value, index) => asyncMapper(value, index)));
}`,
    explanation: `Promise.all ждёт выполнения всех промисов и сохраняет порядок результатов в соответствии с порядком входного массива.`,
    functionName: `asyncMap`,
    tests: [{ label: `Удвоение чисел`, args: [[1, 2, 3], { __fn: `double` }], expected: [2, 4, 6] }, { label: `Пустой массив`, args: [[]], expected: [] }, { label: `Обработка строк`, args: [[`a`, `bc`], { __fn: `length` }], expected: [1, 2] }],
  },
  {
    id: `a-all-settled-summary`,
    level: `advanced`,
    kind: `function`,
    title: `Сводка Promise.allSettled`,
    statement: `Создайте summarizeResults(promises), которая возвращает объект { fulfilled, rejected } — количество успешно и неуспешно завершённых промисов.`,
    description: `Используйте Promise.allSettled и не прерывайте обработку при одной ошибке.`,
    requiredDays: [46, 47, 48],
    expectedResult: `Функция считает оба типа результатов и возвращает объект с двумя числовыми свойствами.`,
    hints: [`Дождитесь Promise.allSettled(promises).`, `Посчитайте элементы по полю status.`],
    starterCode: `async function summarizeResults(promises) {
  // Верните количество fulfilled и rejected
}`,
    solution: `async function summarizeResults(promises) {
  const results = await Promise.allSettled(promises);
  return results.reduce((summary, result) => {
    if (result.status === "fulfilled") {
      summary.fulfilled += 1;
    } else {
      summary.rejected += 1;
    }
    return summary;
  }, { fulfilled: 0, rejected: 0 });
}`,
    explanation: `Promise.allSettled ждёт завершения всех промисов, независимо от того, выполнены они успешно или отклонены.`,
    functionName: `summarizeResults`,
    tests: [{ label: `Один успех и одна ошибка`, args: [{ __promises: [{ status: `fulfilled`, value: 1 }, { status: `rejected`, reason: `fail` }] }], expected: { fulfilled: 1, rejected: 1 } }],
  },
  {
    id: `a-throttle`,
    level: `advanced`,
    kind: `function`,
    title: `Реализация throttle`,
    statement: `Реализуйте throttle(callback, delay), возвращающую функцию, которая вызывает callback не чаще одного раза за delay миллисекунд.`,
    description: `Первый вызов должен сработать сразу. Последующие вызовы в период блокировки игнорируются.`,
    requiredDays: [39, 40, 41, 42],
    expectedResult: `Обёртка ограничивает частоту вызовов и сохраняет корректную работу таймера.`,
    hints: [`Храните флаг isThrottled в замыкании.`, `После выполнения callback установите таймер для снятия флага.`],
    starterCode: `function throttle(callback, delay) {
  // Верните ограниченную по частоте функцию
}`,
    solution: `function throttle(callback, delay) {
  let isThrottled = false;
  return function (...args) {
    if (isThrottled) return;
    callback(...args);
    isThrottled = true;
    setTimeout(() => {
      isThrottled = false;
    }, delay);
  };
}`,
    explanation: `throttle ограничивает частоту выполнения функции. В отличие от debounce, он не ждёт полной паузы между всеми вызовами, а задаёт интервал.`,
    functionName: `throttle`,
    tests: [{ label: `Возвращается функция`, args: [{ __spy: true }, 60, { __invoke: [[1], [2], [3]], __shape: `calls` }], expected: [1] }],
  },
  {
    id: `a-fetch-shape`,
    level: `advanced`,
    kind: `function`,
    title: `Нормализация ответа API`,
    statement: `Реализуйте normalizeUsers(payload), которая принимает объект с массивом results и возвращает массив объектов {id, name}, извлекая id и name из каждого пользователя.`,
    description: `Если results отсутствует или не является массивом, верните пустой массив.`,
    requiredDays: [43, 44, 45, 46],
    expectedResult: `Функция возвращает только выбранные поля и корректно обрабатывает некорректный вход.`,
    hints: [`Проверьте Array.isArray(payload.results).`, `Преобразуйте каждый объект через map.`],
    starterCode: `function normalizeUsers(payload) {
  // Верните массив { id, name }
}`,
    solution: `function normalizeUsers(payload) {
  if (!payload || !Array.isArray(payload.results)) {
    return [];
  }
  return payload.results.map((user) => ({
    id: user.id,
    name: user.name
  }));
}`,
    explanation: `Нормализация приводит внешний формат ответа API к удобной форме, с которой проще работать внутри приложения.`,
    functionName: `normalizeUsers`,
    tests: [{ label: `Два пользователя`, args: [{ results: [{ id: 1, name: `Аня`, email: `a@example.com` }, { id: 2, name: `Борис`, email: `b@example.com` }] }], expected: [{ id: 1, name: `Аня` }, { id: 2, name: `Борис` }] }, { label: `Отсутствует results`, args: [{  }], expected: [] }, { label: `Некорректный results`, args: [{ results: null }], expected: [] }],
  },
  {
    id: `a-dom-filter-list`,
    level: `advanced`,
    kind: `web`,
    title: `Фильтрация списка по поиску`,
    statement: `Сделайте поле поиска, которое скрывает элементы списка, не содержащие введённый текст.`,
    description: `Используйте input event. Сравнивайте текст без учёта регистра.`,
    requiredDays: [38, 39, 40, 41],
    expectedResult: `При вводе «css» видимым остаётся только пункт, содержащий css.`,
    hints: [`Получите input и все li.`, `В обработчике input сравните textContent с value через includes.`],
    starterCode: `<label for="search">Поиск</label>
<input id="search" type="search">
<ul id="topics">
  <li>HTML основы</li>
  <li>CSS Grid</li>
  <li>JavaScript функции</li>
</ul>
<script>
// Добавьте фильтрацию списка
</script>`,
    solution: `<label for="search">Поиск</label>
<input id="search" type="search">
<ul id="topics">
  <li>HTML основы</li>
  <li>CSS Grid</li>
  <li>JavaScript функции</li>
</ul>
<script>
const input = document.querySelector("#search");
const items = document.querySelectorAll("#topics li");
input.addEventListener("input", () => {
  const query = input.value.toLowerCase();
  items.forEach((item) => {
    item.hidden = !item.textContent.toLowerCase().includes(query);
  });
});
</script>`,
    explanation: `Событие input возникает при изменении значения поля. Свойство hidden позволяет скрыть элемент без удаления из DOM.`,
    checks: [{ label: `Поле поиска существует`, selector: `#search`, assert: `exists` }, { label: `Фильтр скрывает неподходящие пункты`, selector: `#search`, assert: `type-value:css` }],
  },
];
