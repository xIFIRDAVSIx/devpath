import type { Task } from "@/types/practice";

export const intermediate: Task[] = [
  {
    id: `i-flex-center`,
    level: `intermediate`,
    kind: `web`,
    title: `Центрирование через Flexbox`,
    statement: `Расположите блок .child по центру контейнера по горизонтали и вертикали с помощью Flexbox.`,
    description: `Контейнер .stage должен занимать доступную высоту и иметь display:flex.`,
    requiredDays: [15, 16],
    expectedResult: `Дочерний блок расположен по центру с помощью justify-content и align-items.`,
    hints: [`Задайте display: flex контейнеру.`, `Для двух осей используйте justify-content и align-items со значением center.`],
    starterCode: `<style>
.stage {
  min-height: 240px;
  /* Добавьте правила Flexbox */
}
.child {
  padding: 16px;
  background: #dbeafe;
}
</style>
<div class="stage"><div class="child">По центру</div></div>`,
    solution: `<style>
.stage {
  min-height: 240px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.child {
  padding: 16px;
  background: #dbeafe;
}
</style>
<div class="stage"><div class="child">По центру</div></div>`,
    explanation: `Flexbox предназначен для размещения элементов вдоль одной основной оси и выравнивания по поперечной оси. Здесь центрирование выполняется по обеим осям.`,
    checks: [{ label: `Контейнер использует Flexbox`, selector: `.stage`, assert: `display:flex` }, { label: `Выравнивание по горизонтали`, selector: `.stage`, assert: `style:justify-content=center` }, { label: `Выравнивание по вертикали`, selector: `.stage`, assert: `style:align-items=center` }],
  },
  {
    id: `i-grid-cards`,
    level: `intermediate`,
    kind: `web`,
    title: `Адаптивная сетка карточек`,
    statement: `Создайте сетку из трёх карточек: на узком экране одна колонка, на широком — несколько.`,
    description: `Используйте CSS Grid и функцию repeat с minmax или медиазапрос.`,
    requiredDays: [16, 17, 18],
    expectedResult: `Контейнер использует display:grid, дочерние карточки отображаются в сетке.`,
    hints: [`Начните с display: grid.`, `Попробуйте repeat(auto-fit, minmax(220px, 1fr)).`],
    starterCode: `<style>
.cards {
  /* Создайте адаптивную сетку */
}
.card { padding: 16px; background: #e2e8f0; }
</style>
<div class="cards">
  <article class="card">Карточка 1</article>
  <article class="card">Карточка 2</article>
  <article class="card">Карточка 3</article>
</div>`,
    solution: `<style>
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.card { padding: 16px; background: #e2e8f0; }
</style>
<div class="cards">
  <article class="card">Карточка 1</article>
  <article class="card">Карточка 2</article>
  <article class="card">Карточка 3</article>
</div>`,
    explanation: `auto-fit вместе с minmax помогает браузеру подобрать число колонок в зависимости от доступной ширины контейнера.`,
    checks: [{ label: `Контейнер использует Grid`, selector: `.cards`, assert: `display:grid` }, { label: `В сетке есть три карточки`, selector: `.cards .card`, assert: `count>=3` }, { label: `Между элементами есть промежуток`, selector: `.cards`, assert: `style:gap!=normal` }],
  },
  {
    id: `i-flex-navigation`,
    level: `intermediate`,
    kind: `web`,
    title: `Навигация с Flexbox`,
    statement: `Расположите логотип слева, ссылки по центру или справа и обеспечьте перенос на узком экране.`,
    description: `Используйте flex-контейнер .navigation и gap между ссылками.`,
    requiredDays: [15, 17, 18],
    expectedResult: `Навигация выстроена через Flexbox, ссылки имеют расстояние между собой.`,
    hints: [`Задайте display:flex для .navigation.`, `Используйте align-items:center и gap.`],
    starterCode: `<style>
.navigation {
  /* Стили Flexbox */
}
.navigation a { padding: 8px; }
</style>
<nav class="navigation">
  <strong>DEVPATH</strong>
  <a href="#course">Курс</a>
  <a href="#practice">Практика</a>
  <a href="#about">О проекте</a>
</nav>`,
    solution: `<style>
.navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.navigation a { padding: 8px; }
</style>
<nav class="navigation">
  <strong>DEVPATH</strong>
  <a href="#course">Курс</a>
  <a href="#practice">Практика</a>
  <a href="#about">О проекте</a>
</nav>`,
    explanation: `flex-wrap разрешает элементам переноситься на следующую строку, когда свободной ширины недостаточно.`,
    checks: [{ label: `Навигация использует Flexbox`, selector: `.navigation`, assert: `display:flex` }, { label: `Элементы выровнены по центру поперечной оси`, selector: `.navigation`, assert: `style:align-items=center` }, { label: `Есть ссылки`, selector: `.navigation a`, assert: `count>=3` }],
  },
  {
    id: `i-dom-counter`,
    level: `intermediate`,
    kind: `web`,
    title: `Счётчик с обработчиком события`,
    statement: `Сделайте кнопку, которая увеличивает число в элементе #count при каждом нажатии.`,
    description: `Добавьте обработчик click. Начальное значение счётчика — 0.`,
    requiredDays: [36, 37, 38],
    expectedResult: `После автоматического клика число становится 1; обработчик работает без перезагрузки страницы.`,
    hints: [`Получите кнопку через querySelector.`, `Слушайте событие click и обновляйте textContent.`],
    starterCode: `<p>Нажатий: <strong id="count">0</strong></p>
<button id="increment" type="button">Увеличить</button>
<script>
// Добавьте обработчик кнопки
</script>`,
    solution: `<p>Нажатий: <strong id="count">0</strong></p>
<button id="increment" type="button">Увеличить</button>
<script>
const button = document.querySelector("#increment");
const output = document.querySelector("#count");
let count = 0;
button.addEventListener("click", () => {
  count += 1;
  output.textContent = String(count);
});
</script>`,
    explanation: `addEventListener подписывает функцию на событие. textContent меняет текст элемента, не интерпретируя его как HTML.`,
    checks: [{ label: `Кнопка существует`, selector: `#increment`, assert: `exists` }, { label: `Счётчик обновляется по клику`, selector: `#increment`, assert: `click-text:#count=1` }],
  },
  {
    id: `i-dom-toggle`,
    level: `intermediate`,
    kind: `web`,
    title: `Переключатель класса темы`,
    statement: `По нажатию на кнопку переключайте класс is-active у карточки.`,
    description: `Реализуйте переключение через classList.toggle.`,
    requiredDays: [37, 38, 39],
    expectedResult: `После одного автоматического клика карточка получает класс is-active.`,
    hints: [`Найдите кнопку и карточку.`, `В обработчике вызовите classList.toggle("is-active").`],
    starterCode: `<style>
.card { padding: 16px; border: 1px solid #94a3b8; }
.card.is-active { background: #dbeafe; }
</style>
<div class="card" id="card">Статус: обычный</div>
<button id="toggle" type="button">Переключить</button>
<script>
// Переключайте класс is-active
</script>`,
    solution: `<style>
.card { padding: 16px; border: 1px solid #94a3b8; }
.card.is-active { background: #dbeafe; }
</style>
<div class="card" id="card">Статус: обычный</div>
<button id="toggle" type="button">Переключить</button>
<script>
const card = document.querySelector("#card");
const button = document.querySelector("#toggle");
button.addEventListener("click", () => {
  card.classList.toggle("is-active");
});
</script>`,
    explanation: `classList управляет классами элемента и позволяет не перезаписывать весь атрибут class.`,
    checks: [{ label: `Кнопка существует`, selector: `#toggle`, assert: `exists` }, { label: `Класс переключается по клику`, selector: `#toggle`, assert: `click-class:#card=is-active` }],
  },
  {
    id: `i-array-sum`,
    level: `intermediate`,
    kind: `function`,
    title: `Сумма элементов массива`,
    statement: `Реализуйте sumArray(numbers), возвращающую сумму всех чисел массива.`,
    description: `Для пустого массива результат должен быть 0.`,
    requiredDays: [29, 30],
    expectedResult: `Функция суммирует положительные и отрицательные числа, пустой массив.`,
    hints: [`Подойдёт reduce с начальным значением 0.`, `Или используйте цикл и переменную-сумму.`],
    starterCode: `function sumArray(numbers) {
  // Верните сумму элементов массива
}`,
    solution: `function sumArray(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}`,
    explanation: `reduce последовательно накапливает одно итоговое значение. Начальное значение 0 делает корректным и пустой массив.`,
    functionName: `sumArray`,
    tests: [{ label: `Несколько чисел`, args: [[1, 2, 3, 4]], expected: 10 }, { label: `Отрицательные значения`, args: [[-3, 5, -2]], expected: 0 }, { label: `Пустой массив`, args: [[]], expected: 0 }],
  },
  {
    id: `i-count-words`,
    level: `intermediate`,
    kind: `function`,
    title: `Подсчёт слов`,
    statement: `Создайте countWords(text), которая возвращает количество слов, разделённых любыми пробелами.`,
    description: `Пустая строка или строка только из пробелов должна давать 0.`,
    requiredDays: [30, 31],
    expectedResult: `Функция обрабатывает одинарные, двойные и повторяющиеся пробелы.`,
    hints: [`Сначала вызовите trim.`, `Разбейте строку по регулярному выражению /\\s+/.`],
    starterCode: `function countWords(text) {
  // Подсчитайте слова
}`,
    solution: `function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\\s+/).length;
}`,
    explanation: `trim удаляет пробельные символы по краям, а split с регулярным выражением разбивает по одному или нескольким пробелам.`,
    functionName: `countWords`,
    tests: [{ label: `Обычная строка`, args: [`DEVPATH учит frontend`], expected: 3 }, { label: `Повторяющиеся пробелы`, args: [`один   два	три`], expected: 3 }, { label: `Пустая строка`, args: [`   `], expected: 0 }],
  },
  {
    id: `i-user-display-name`,
    level: `intermediate`,
    kind: `function`,
    title: `Формирование имени пользователя`,
    statement: `Реализуйте getDisplayName(user), который возвращает имя и фамилию через пробел. Если фамилии нет, верните только имя.`,
    description: `У объекта всегда есть firstName; lastName может отсутствовать или быть пустой строкой.`,
    requiredDays: [31, 32],
    expectedResult: `Функция безопасно обрабатывает отсутствие фамилии.`,
    hints: [`Используйте trim для результата.`, `Можно собрать массив частей и отфильтровать пустые значения.`],
    starterCode: `function getDisplayName(user) {
  // Сформируйте полное имя
}`,
    solution: `function getDisplayName(user) {
  return [user.firstName, user.lastName].filter(Boolean).join(" ");
}`,
    explanation: `Массив filter(Boolean) оставляет только непустые значения, после чего join соединяет части пробелом.`,
    functionName: `getDisplayName`,
    tests: [{ label: `Имя и фамилия`, args: [{ firstName: `Анна`, lastName: `Иванова` }], expected: `Анна Иванова` }, { label: `Без фамилии`, args: [{ firstName: `Анна` }], expected: `Анна` }, { label: `Пустая фамилия`, args: [{ firstName: `Илья`, lastName: `` }], expected: `Илья` }],
  },
  {
    id: `i-remove-duplicates`,
    level: `intermediate`,
    kind: `function`,
    title: `Удаление дубликатов`,
    statement: `Создайте uniqueValues(values), которая возвращает новый массив без повторов, сохраняя первое вхождение каждого значения.`,
    description: `Используйте Set или другой подход. Исходный массив менять нельзя.`,
    requiredDays: [32, 33],
    expectedResult: `Для [1, 2, 1, 3, 2] результат — [1, 2, 3].`,
    hints: [`Set хранит уникальные значения.`, `Верните новый массив на основе Set.`],
    starterCode: `function uniqueValues(values) {
  // Верните массив без повторов
}`,
    solution: `function uniqueValues(values) {
  return [...new Set(values)];
}`,
    explanation: `Set хранит уникальные значения. Оператор spread создаёт новый массив на основе перебираемого объекта.`,
    functionName: `uniqueValues`,
    tests: [{ label: `Числовые значения`, args: [[1, 2, 1, 3, 2]], expected: [1, 2, 3] }, { label: `Пустой массив`, args: [[], { __fn: `double` }], expected: [] }, { label: `Строки`, args: [[`a`, `b`, `a`]], expected: [`a`, `b`] }],
  },
  {
    id: `i-group-by-role`,
    level: `intermediate`,
    kind: `function`,
    title: `Группировка пользователей по роли`,
    statement: `Реализуйте groupByRole(users), которая возвращает объект с массивами пользователей по полю role.`,
    description: `Каждый пользователь имеет id и role. Сохраняйте исходные объекты.`,
    requiredDays: [33, 34, 35],
    expectedResult: `Пользователи с одинаковой ролью находятся в одном массиве.`,
    hints: [`Создайте пустой объект-группу.`, `Для каждой роли создайте массив, если его ещё нет, затем добавьте пользователя.`],
    starterCode: `function groupByRole(users) {
  // Сгруппируйте пользователей по role
}`,
    solution: `function groupByRole(users) {
  return users.reduce((groups, user) => {
    if (!groups[user.role]) {
      groups[user.role] = [];
    }
    groups[user.role].push(user);
    return groups;
  }, {});
}`,
    explanation: `reduce может собрать массив в объект. Проверка наличия группы позволяет создать массив только при первом появлении роли.`,
    functionName: `groupByRole`,
    tests: [{ label: `Две роли`, args: [[{ id: 1, role: `admin` }, { id: 2, role: `user` }, { id: 3, role: `admin` }]], expected: { admin: [{ id: 1, role: `admin` }, { id: 3, role: `admin` }], user: [{ id: 2, role: `user` }] } }, { label: `Пустой список`, args: [[]], expected: {  } }],
  },
  {
    id: `i-cart-total`,
    level: `intermediate`,
    kind: `function`,
    title: `Итоговая стоимость корзины`,
    statement: `Создайте getCartTotal(items), которая считает сумму price * quantity для всех позиций корзины.`,
    description: `Если массив пуст, верните 0. Округление не требуется.`,
    requiredDays: [34, 35],
    expectedResult: `Корректно учитываются количество каждого товара и пустая корзина.`,
    hints: [`Используйте reduce.`, `Для каждой позиции прибавьте price * quantity.`],
    starterCode: `function getCartTotal(items) {
  // Рассчитайте общую стоимость
}`,
    solution: `function getCartTotal(items) {
  return items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}`,
    explanation: `Каждая позиция содержит цену одной единицы и количество. Итог для позиции — произведение этих значений.`,
    functionName: `getCartTotal`,
    tests: [{ label: `Две позиции`, args: [[{ price: 10, quantity: 2 }, { price: 5, quantity: 3 }]], expected: 35 }, { label: `Пустая корзина`, args: [[]], expected: 0 }, { label: `Одна позиция`, args: [[{ price: 99, quantity: 1 }]], expected: 99 }],
  },
];
