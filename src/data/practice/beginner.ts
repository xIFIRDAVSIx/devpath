import type { Task } from "@/types/practice";

export const beginner: Task[] = [
  {
    id: `b-html-semantic-page`,
    level: `beginner`,
    kind: `web`,
    title: `Семантический каркас страницы`,
    statement: `Создайте каркас страницы статьи с шапкой, основным содержимым и подвалом.`,
    description: `Используйте семантические элементы вместо набора безымянных div. Внутри main добавьте заголовок и короткий абзац.`,
    requiredDays: [1, 2, 3],
    expectedResult: `На странице есть header, main и footer; в main находится заголовок h1 и непустой текст.`,
    hints: [`Начните с header, main и footer.`, `У основного содержимого должен быть один главный заголовок h1.`],
    starterCode: `<header>
  <p>Мой блог</p>
  <nav aria-label="Основная навигация">
    <a href="#articles">Статьи</a>
  </nav>
</header>
<main id="articles">
  <!-- Добавьте заголовок h1 и абзац статьи -->
</main>
<footer>
  <p>© 2026 Мой блог</p>
</footer>`,
    solution: `<header>
  <p>Мой блог</p>
  <nav aria-label="Основная навигация">
    <a href="#articles">Статьи</a>
  </nav>
</header>
<main id="articles">
  <h1>Как учиться frontend-разработке</h1>
  <p>Регулярная практика помогает закрепить знания.</p>
</main>
<footer>
  <p>© 2026 Мой блог</p>
</footer>`,
    explanation: `Семантические теги описывают назначение частей страницы. Это помогает браузерам, поисковым системам и вспомогательным технологиям понимать структуру документа.`,
    checks: [{ label: `Есть шапка страницы`, selector: `header`, assert: `exists` }, { label: `Есть основное содержимое`, selector: `main`, assert: `exists` }, { label: `Есть подвал`, selector: `footer`, assert: `exists` }, { label: `В основном содержимом есть h1`, selector: `main h1`, assert: `text-not-empty` }],
  },
  {
    id: `b-html-article-card`,
    level: `beginner`,
    kind: `web`,
    title: `Карточка статьи`,
    statement: `Разметьте одну карточку статьи: заголовок, описание и ссылку для чтения.`,
    description: `Используйте article как независимый блок. Ссылка должна вести на непустой адрес.`,
    requiredDays: [3, 4, 5],
    expectedResult: `Есть article, заголовок h2, абзац и ссылка с href.`,
    hints: [`Оберните карточку в article.`, `Для перехода используйте a с атрибутом href.`],
    starterCode: `<div class="feed">
  <!-- Создайте здесь карточку article -->
</div>`,
    solution: `<div class="feed">
  <article>
    <h2>Что такое HTML</h2>
    <p>HTML задаёт структуру веб-страницы.</p>
    <a href="/lessons/1">Читать статью</a>
  </article>
</div>`,
    explanation: `Элемент article подходит для самостоятельного содержимого, которое можно воспринимать отдельно от окружающей страницы.`,
    checks: [{ label: `Карточка article найдена`, selector: `article`, assert: `exists` }, { label: `Есть заголовок карточки`, selector: `article h2`, assert: `text-not-empty` }, { label: `Есть описание`, selector: `article p`, assert: `text-not-empty` }, { label: `Ссылка имеет href`, selector: `article a`, assert: `has-attribute:href` }],
  },
  {
    id: `b-html-image-alt`,
    level: `beginner`,
    kind: `web`,
    title: `Изображение с альтернативным текстом`,
    statement: `Добавьте изображение с осмысленным alt и ограничьте его ширину через атрибуты или CSS.`,
    description: `Альтернативный текст нужен, когда изображение не загрузилось или пользователь использует скринридер.`,
    requiredDays: [4, 5],
    expectedResult: `Изображение img имеет непустой alt и src.`,
    hints: [`Добавьте img.`, `Опишите содержание изображения в alt, а не пишите «картинка».`],
    starterCode: `<figure>
  <!-- Добавьте img с src и alt -->
  <figcaption>Рабочее место разработчика</figcaption>
</figure>`,
    solution: `<figure>
  <img src="https://example.com/workspace.jpg" alt="Ноутбук с открытым редактором кода" width="640">
  <figcaption>Рабочее место разработчика</figcaption>
</figure>`,
    explanation: `Атрибут alt передаёт текстовую альтернативу содержимому изображения. Для декоративных изображений обычно используют пустой alt.`,
    checks: [{ label: `Изображение добавлено`, selector: `figure img`, assert: `exists` }, { label: `Альтернативный текст заполнен`, selector: `figure img`, assert: `attribute-not-empty:alt` }, { label: `У изображения указан src`, selector: `figure img`, assert: `has-attribute:src` }],
  },
  {
    id: `b-html-form-label`,
    level: `beginner`,
    kind: `web`,
    title: `Доступная форма контакта`,
    statement: `Создайте форму с полями имени и email, связанными с label, и кнопкой отправки.`,
    description: `Не используйте placeholder вместо подписи. Добавьте required для обязательных полей.`,
    requiredDays: [6, 7],
    expectedResult: `Есть form, label связаны с полями через for/id, email имеет type=email, кнопка отправляет форму.`,
    hints: [`Сначала задайте input уникальные id.`, `Значение for у label должно совпадать с id поля.`],
    starterCode: `<form>
  <!-- Добавьте подписи, поля имени и email, затем кнопку -->
</form>`,
    solution: `<form>
  <label for="name">Имя</label>
  <input id="name" name="name" type="text" required>
  <label for="email">Электронная почта</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Отправить</button>
</form>`,
    explanation: `Связанные label и input делают форму понятнее и увеличивают область, по которой можно нажать для фокусировки поля.`,
    checks: [{ label: `Форма существует`, selector: `form`, assert: `exists` }, { label: `Подпись имени связана с полем`, selector: `label[for="name"]`, assert: `exists` }, { label: `Email имеет правильный тип`, selector: `input#email[type="email"]`, assert: `exists` }, { label: `Есть кнопка отправки`, selector: `button[type="submit"]`, assert: `exists` }],
  },
  {
    id: `b-html-list-table`,
    level: `beginner`,
    kind: `web`,
    title: `Список преимуществ продукта`,
    statement: `Создайте маркированный список минимум из трёх преимуществ продукта.`,
    description: `Используйте ul и li, а не символы дефиса внутри обычного абзаца.`,
    requiredDays: [2, 3],
    expectedResult: `Список ul содержит не менее трёх элементов li.`,
    hints: [`Список начинается с ul.`, `Каждый пункт должен быть отдельным li.`],
    starterCode: `<section>
  <h2>Преимущества</h2>
  <!-- Добавьте ul с тремя li -->
</section>`,
    solution: `<section>
  <h2>Преимущества</h2>
  <ul>
    <li>Понятная структура</li>
    <li>Адаптивный интерфейс</li>
    <li>Быстрая загрузка</li>
  </ul>
</section>`,
    explanation: `Списки помогают передать отношения между пунктами. Браузер также предоставляет привычное представление и навигацию по списку.`,
    checks: [{ label: `Маркированный список существует`, selector: `ul`, assert: `exists` }, { label: `Не менее трёх пунктов`, selector: `ul li`, assert: `count>=3` }],
  },
  {
    id: `b-css-button`,
    level: `beginner`,
    kind: `web`,
    title: `Стилизованная кнопка`,
    statement: `Создайте кнопку с фоновым цветом, внутренними отступами, скруглением и видимым состоянием hover.`,
    description: `Класс button уже указан в HTML. Напишите CSS в style внутри фрагмента.`,
    requiredDays: [8, 9, 10],
    expectedResult: `Кнопка имеет padding, border-radius и отличается от стандартной кнопки цветом фона.`,
    hints: [`Начните с .button.`, `Используйте padding, background-color и border-radius.`],
    starterCode: `<style>
/* Оформите кнопку .button */
</style>
<button class="button">Начать обучение</button>`,
    solution: `<style>
.button {
  padding: 12px 20px;
  color: #ffffff;
  background-color: #202a3a;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.button:hover {
  background-color: #34445e;
}
</style>
<button class="button">Начать обучение</button>`,
    explanation: `Класс позволяет повторно применять одни и те же правила. Псевдокласс :hover задаёт состояние при наведении указателя.`,
    checks: [{ label: `Кнопка найдена`, selector: `.button`, assert: `exists` }, { label: `Есть внутренние отступы`, selector: `.button`, assert: `style:padding-top!=0px` }, { label: `Есть скругление`, selector: `.button`, assert: `style:border-radius!=0px` }],
  },
  {
    id: `b-css-card`,
    level: `beginner`,
    kind: `web`,
    title: `Карточка с рамкой и отступами`,
    statement: `Оформите карточку профиля: фон, рамка, скругление, внутренние и внешние отступы.`,
    description: `Стили должны быть привязаны к классу profile-card.`,
    requiredDays: [9, 10, 11],
    expectedResult: `Карточка имеет фон, рамку, скругление и padding.`,
    hints: [`Задайте background-color и border.`, `Не путайте padding (внутри) и margin (снаружи).`],
    starterCode: `<style>
/* Стили для .profile-card */
</style>
<article class="profile-card">
  <h2>Алексей</h2>
  <p>Frontend-разработчик</p>
</article>`,
    solution: `<style>
.profile-card {
  max-width: 320px;
  padding: 20px;
  margin: 16px;
  background-color: #f1f4f8;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
}
</style>
<article class="profile-card">
  <h2>Алексей</h2>
  <p>Frontend-разработчик</p>
</article>`,
    explanation: `Box Model (блочная модель) описывает содержимое, внутренние отступы, рамку и внешние отступы элемента.`,
    checks: [{ label: `Карточка найдена`, selector: `.profile-card`, assert: `exists` }, { label: `Настроен внутренний отступ`, selector: `.profile-card`, assert: `style:padding-top!=0px` }, { label: `Есть скругление`, selector: `.profile-card`, assert: `style:border-radius!=0px` }],
  },
  {
    id: `b-css-text`,
    level: `beginner`,
    kind: `web`,
    title: `Типографика статьи`,
    statement: `Улучшите читаемость статьи: задайте ограничение ширины текста, межстрочный интервал и размеры заголовка.`,
    description: `Примените правила к .article и .article h1.`,
    requiredDays: [10, 11, 12],
    expectedResult: `У статьи задан line-height, у h1 задан размер шрифта.`,
    hints: [`Для читаемой строки часто используют max-width.`, `Используйте line-height для расстояния между строками.`],
    starterCode: `<style>
/* Оформите .article и .article h1 */
</style>
<article class="article">
  <h1>Учимся создавать сайты</h1>
  <p>Практика помогает перейти от теории к реальным интерфейсам.</p>
</article>`,
    solution: `<style>
.article {
  max-width: 680px;
  line-height: 1.7;
}
.article h1 {
  font-size: 2rem;
  line-height: 1.2;
}
</style>
<article class="article">
  <h1>Учимся создавать сайты</h1>
  <p>Практика помогает перейти от теории к реальным интерфейсам.</p>
</article>`,
    explanation: `line-height влияет на высоту строки, а max-width помогает избежать слишком длинных строк на широких экранах.`,
    checks: [{ label: `Статья найдена`, selector: `.article`, assert: `exists` }, { label: `У статьи задан межстрочный интервал`, selector: `.article`, assert: `style:line-height!=normal` }, { label: `Заголовок имеет размер шрифта`, selector: `.article h1`, assert: `style:font-size!=16px` }],
  },
  {
    id: `b-js-sum`,
    level: `beginner`,
    kind: `function`,
    title: `Сложение двух чисел`,
    statement: `Реализуйте функцию sum(a, b), которая возвращает сумму двух чисел.`,
    description: `Не выводите результат через console.log — функция должна вернуть значение через return.`,
    requiredDays: [22, 23],
    expectedResult: `Для чисел 2 и 3 результат равен 5.`,
    hints: [`Используйте оператор +.`, `Верните результат через return.`],
    starterCode: `function sum(a, b) {
  // Верните сумму a и b
}`,
    solution: `function sum(a, b) {
  return a + b;
}`,
    explanation: `return передаёт результат вызова функции в место, где она была вызвана.`,
    functionName: `sum`,
    tests: [{ label: `Положительные числа`, args: [2, 3], expected: 5 }, { label: `Отрицательное и положительное`, args: [-4, 7], expected: 3 }, { label: `Нулевые значения`, args: [0, 0], expected: 0 }],
  },
  {
    id: `b-js-is-even`,
    level: `beginner`,
    kind: `function`,
    title: `Проверка чётности`,
    statement: `Реализуйте isEven(number): функция должна возвращать true для чётных чисел и false для нечётных.`,
    description: `Оператор остатка от деления % поможет проверить делимость на 2.`,
    requiredDays: [22, 23],
    expectedResult: `Функция корректно обрабатывает положительные, отрицательные числа и ноль.`,
    hints: [`Проверьте остаток от деления на 2.`, `Сравните остаток с нулём.`],
    starterCode: `function isEven(number) {
  // Верните true или false
}`,
    solution: `function isEven(number) {
  return number % 2 === 0;
}`,
    explanation: `Остаток от деления чётного целого числа на 2 равен нулю. Строгое сравнение возвращает boolean.`,
    functionName: `isEven`,
    tests: [{ label: `Чётное число`, args: [8], expected: true }, { label: `Нечётное число`, args: [5], expected: false }, { label: `Ноль`, args: [0], expected: true }, { label: `Отрицательное чётное`, args: [-6], expected: true }],
  },
  {
    id: `b-js-greeting`,
    level: `beginner`,
    kind: `function`,
    title: `Приветствие пользователя`,
    statement: `Создайте функцию getGreeting(name), которая возвращает строку «Привет, <имя>!».`,
    description: `В этой задаче важно вернуть строку с нужными пробелами и знаками препинания.`,
    requiredDays: [23, 24],
    expectedResult: `getGreeting("Мира") возвращает «Привет, Мира!».`,
    hints: [`Соберите строку с помощью конкатенации.`, `Не забудьте пробел после запятой и восклицательный знак.`],
    starterCode: `function getGreeting(name) {
  // Верните приветствие
}`,
    solution: `function getGreeting(name) {
  return "Привет, " + name + "!";
}`,
    explanation: `Конкатенация объединяет строки. Обратные кавычки здесь не обязательны.`,
    functionName: `getGreeting`,
    tests: [{ label: `Имя на русском`, args: [`Мира`], expected: `Привет, Мира!` }, { label: `Имя латиницей`, args: [`Alex`], expected: `Привет, Alex!` }],
  },
  {
    id: `b-js-max-of-two`,
    level: `beginner`,
    kind: `function`,
    title: `Большее из двух чисел`,
    statement: `Реализуйте функцию maxOfTwo(a, b), возвращающую большее значение. При равенстве можно вернуть любое из них.`,
    description: `Решите задачу через условие или встроенную Math.max.`,
    requiredDays: [24, 25],
    expectedResult: `Функция правильно сравнивает положительные, отрицательные и равные числа.`,
    hints: [`Сравните a и b оператором >.`, `Не забудьте ветку равенства.`],
    starterCode: `function maxOfTwo(a, b) {
  // Верните большее число
}`,
    solution: `function maxOfTwo(a, b) {
  if (a > b) {
    return a;
  }
  return b;
}`,
    explanation: `После выполнения return функция завершается, поэтому отдельный else в этом варианте не нужен.`,
    functionName: `maxOfTwo`,
    tests: [{ label: `Первое число больше`, args: [9, 4], expected: 9 }, { label: `Второе число больше`, args: [2, 7], expected: 7 }, { label: `Равные числа`, args: [5, 5], expected: 5 }, { label: `Отрицательные числа`, args: [-2, -8], expected: -2 }],
  },
  {
    id: `b-js-celsius`,
    level: `beginner`,
    kind: `function`,
    title: `Перевод температуры`,
    statement: `Реализуйте celsiusToFahrenheit(celsius) по формуле F = C × 9 / 5 + 32.`,
    description: `Возвращайте число, не строку с единицей измерения.`,
    requiredDays: [25, 26, 27],
    expectedResult: `0 °C переводится в 32 °F, а 100 °C — в 212 °F.`,
    hints: [`Сначала умножьте на 9 и разделите на 5.`, `Затем прибавьте 32.`],
    starterCode: `function celsiusToFahrenheit(celsius) {
  // Переведите температуру в Фаренгейты
}`,
    solution: `function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}`,
    explanation: `Формула переводит числовое значение температуры из градусов Цельсия в Фаренгейты.`,
    functionName: `celsiusToFahrenheit`,
    tests: [{ label: `Точка замерзания воды`, args: [0], expected: 32 }, { label: `Кипение воды`, args: [100], expected: 212 }, { label: `Отрицательная температура`, args: [-40], expected: -40 }],
  },
  {
    id: `b-js-vowel-count`,
    level: `beginner`,
    kind: `function`,
    title: `Подсчёт гласных`,
    statement: `Создайте countVowels(text), которая возвращает количество русских гласных букв в строке без учёта регистра.`,
    description: `Проверяйте символы по строке-гласных «аеёиоуыэюя». Метод includes можно использовать для проверки.`,
    requiredDays: [26, 27, 28],
    expectedResult: `Для строки «Привет, мир!» результат равен 3.`,
    hints: [`Приведите строку к нижнему регистру.`, `Пройдите по символам циклом и увеличивайте счётчик.`],
    starterCode: `function countVowels(text) {
  // Посчитайте русские гласные буквы
}`,
    solution: `function countVowels(text) {
  const vowels = "аеёиоуыэюя";
  let count = 0;
  const normalized = text.toLowerCase();

  for (const character of normalized) {
    if (vowels.includes(character)) {
      count += 1;
    }
  }
  return count;
}`,
    explanation: `Метод toLowerCase устраняет различие между прописными и строчными буквами. Цикл for...of перебирает символы строки.`,
    functionName: `countVowels`,
    tests: [{ label: `Обычная фраза`, args: [`Привет, мир!`], expected: 3 }, { label: `Верхний регистр`, args: [`АУ`], expected: 2 }, { label: `Без гласных`, args: [`бвгд`], expected: 0 }],
  },
];
