import type { CodeSnippet } from "@/types/library";

export const htmlSnippets: CodeSnippet[] = [
  {
    id: "html-semantic-page",
    title: "Семантический каркас страницы",
    description: "Базовая структура страницы с семантическими областями.",
    category: "html",
    language: "html",
    code: `
<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Мой сайт</title>
</head>
<body>
  <header>
    <a href="/" aria-label="На главную">Мой сайт</a>
    <nav aria-label="Основная навигация">
      <a href="/about">О проекте</a>
      <a href="/contacts">Контакты</a>
    </nav>
  </header>

  <main>
    <h1>Добро пожаловать</h1>
    <article>
      <h2>Последняя статья</h2>
      <p>Содержимое публикации.</p>
    </article>
  </main>

  <footer>
    <p>© 2026 Мой сайт</p>
  </footer>
</body>
</html>
`,
    explanation: "Используй <header> для шапки, <nav> для навигации, <main> для основного содержимого, <article> для самостоятельной публикации и <footer> для нижней части сайта. Заголовки должны отражать иерархию содержимого.",
    result: "Браузер получает понятную структуру документа, а вспомогательные технологии и поисковые системы лучше понимают назначение областей страницы.",
  },
  {
    id: "html-accessible-form",
    title: "Доступная форма обратной связи",
    description: "Связывает поля с подписями и использует встроенную HTML-валидацию.",
    category: "html",
    language: "html",
    code: `
<form action="/contact" method="post">
  <div>
    <!-- for должен совпадать с id поля -->
    <label for="user-name">Ваше имя</label>
    <input
      id="user-name"
      name="name"
      type="text"
      autocomplete="name"
      required
      minlength="2"
    >
  </div>

  <div>
    <label for="user-email">Электронная почта</label>
    <input
      id="user-email"
      name="email"
      type="email"
      autocomplete="email"
      required
    >
  </div>

  <button type="submit">Отправить</button>
</form>
`,
    explanation: "Элемент <label> связывается с полем через одинаковые значения for и id. Атрибут required делает поле обязательным, minlength задаёт минимальную длину, а type=\"email\" включает проверку формата адреса.",
    result: "Пользователь может отправить форму только после прохождения базовой проверки браузера; поля остаются понятными для скринридеров.",
  },
  {
    id: "html-button-types",
    title: "Кнопки с правильными типами",
    description: "Показывает разницу между submit, button и reset внутри формы.",
    category: "html",
    language: "html",
    code: `
<form>
  <label for="nickname">Никнейм</label>
  <input id="nickname" name="nickname" type="text">

  <!-- Отправляет форму -->
  <button type="submit">Сохранить</button>

  <!-- Выполняет действие через JavaScript, но не отправляет форму -->
  <button type="button" id="preview-button">Предпросмотр</button>

  <!-- Возвращает поля к начальным значениям -->
  <button type="reset">Очистить</button>
</form>
`,
    explanation: "Внутри формы кнопка без type обычно ведёт себя как submit. Поэтому указывай тип явно: submit отправляет форму, button предназначена для отдельного действия, reset сбрасывает поля.",
    result: "Кнопки выполняют ожидаемые действия и случайно не отправляют форму при нажатии на кнопку предпросмотра.",
  },
  {
    id: "html-image-alt-lazy",
    title: "Изображение с alt и отложенной загрузкой",
    description: "Добавляет текстовую альтернативу и не загружает далёкие изображения заранее.",
    category: "html",
    language: "html",
    code: `
<figure>
  <img
    src="/images/workspace.webp"
    alt="Рабочий стол с ноутбуком и блокнотом"
    width="960"
    height="640"
    loading="lazy"
    decoding="async"
  >
  <figcaption>Рабочее место разработчика</figcaption>
</figure>
`,
    explanation: "Атрибут alt описывает смысл изображения для скринридеров и показывается, если картинка недоступна. loading=\"lazy\" просит браузер отложить загрузку изображения, пока оно не приблизится к области просмотра. Размеры помогают заранее выделить место.",
    result: "Изображение имеет текстовую альтернативу, а загрузка контента ниже первого экрана может происходить экономнее.",
  },
  {
    id: "html-data-table",
    title: "Таблица с заголовками и подписью",
    description: "Создаёт доступную таблицу расписания с однозначными заголовками.",
    category: "html",
    language: "html",
    code: `
<table>
  <caption>Расписание занятий на неделю</caption>
  <thead>
    <tr>
      <th scope="col">День</th>
      <th scope="col">Тема</th>
      <th scope="col">Длительность</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Понедельник</th>
      <td>HTML</td>
      <td>60 минут</td>
    </tr>
    <tr>
      <th scope="row">Среда</th>
      <td>CSS</td>
      <td>90 минут</td>
    </tr>
  </tbody>
</table>
`,
    explanation: "Используй таблицу для табличных данных, а не для построения макета. caption описывает таблицу, th задаёт заголовок, scope помогает связать его со столбцом или строкой.",
    result: "Расписание читается как структурированная таблица и остаётся понятным при навигации с помощью вспомогательных технологий.",
  },
  {
    id: "html-details-disclosure",
    title: "Раскрывающийся блок без JavaScript",
    description: "Создаёт нативный аккордеон для часто задаваемого вопроса.",
    category: "html",
    language: "html",
    code: `
<details>
  <!-- Этот заголовок остаётся видимым -->
  <summary>Как начать обучение?</summary>
  <p>Открой первый урок, изучи материал и выполни практическое задание.</p>
</details>

<details open>
  <summary>Сколько длится курс?</summary>
  <p>Программа рассчитана на 12 недель.</p>
</details>
`,
    explanation: "Элемент details управляет раскрытием дополнительного содержимого. summary задаёт интерактивный заголовок, а атрибут open открывает блок при первой загрузке.",
    result: "Получается доступный раскрывающийся блок без собственного обработчика клика и дополнительного состояния.",
  },
  {
    id: "html-safe-external-link",
    title: "Внешняя ссылка в новой вкладке",
    description: "Открывает внешний ресурс отдельно и ограничивает доступ новой страницы к исходной.",
    category: "html",
    language: "html",
    code: `
<a
  href="https://developer.mozilla.org/"
  target="_blank"
  rel="noopener noreferrer"
>
  Документация MDN
  <span class="visually-hidden">(откроется в новой вкладке)</span>
</a>
`,
    explanation: "target=\"_blank\" открывает ссылку в новой вкладке. rel=\"noopener\" не предоставляет открытой странице доступ к window.opener, а noreferrer дополнительно не отправляет адрес источника в заголовке Referer. Текст для скринридера предупреждает о новой вкладке.",
    result: "Внешняя документация открывается отдельно, а пользователь заранее понимает, что покидает текущую страницу.",
  },
  {
    id: "html-document-metadata",
    title: "Метаданные документа",
    description: "Настраивает кодировку, масштаб на мобильных устройствах и описание страницы.",
    category: "html",
    language: "html",
    code: `
<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta
    name="description"
    content="Практические уроки по HTML, CSS и JavaScript."
  >
  <title>DEVPATH — изучение Frontend</title>
</head>
<body>
  <h1>DEVPATH</h1>
</body>
</html>
`,
    explanation: "charset задаёт кодировку символов. viewport помогает браузеру корректно масштабировать страницу на мобильном экране. description содержит краткое описание страницы, которое поисковые системы могут использовать в сниппете.",
    result: "Документ корректно отображает русские символы и получает базовые метаданные для браузеров и поисковых систем.",
  },
  {
    id: "html-ordered-steps",
    title: "Нумерованный список шагов",
    description: "Использует упорядоченный список для последовательной инструкции.",
    category: "html",
    language: "html",
    code: `
<section aria-labelledby="setup-title">
  <h2 id="setup-title">Подготовка проекта</h2>
  <ol>
    <li>Установи Node.js.</li>
    <li>Создай папку проекта.</li>
    <li>Открой папку в редакторе.</li>
    <li>Запусти локальный сервер.</li>
  </ol>
</section>
`,
    explanation: "ol подходит, когда порядок пунктов важен. li обозначает один элемент списка, а aria-labelledby связывает секцию с её заголовком.",
    result: "Инструкция имеет логичную семантическую структуру и сохраняет нумерацию даже при отключённом CSS.",
  },
  {
    id: "html-video-captions",
    title: "Видео с субтитрами",
    description: "Добавляет подписи к видеоролику и доступные элементы управления.",
    category: "html",
    language: "html",
    code: `
<video controls width="640" poster="/images/lesson-cover.webp">
  <source src="/media/lesson.mp4" type="video/mp4">
  <!-- Файл субтитров в формате WebVTT -->
  <track
    kind="captions"
    src="/media/lesson-ru.vtt"
    srclang="ru"
    label="Русские субтитры"
    default
  >
  Ваш браузер не поддерживает видео.
</video>
`,
    explanation: "controls включает стандартные элементы управления видео. poster задаёт обложку до начала воспроизведения. track с kind=\"captions\" подключает субтитры или подписи; браузер использует файл WebVTT.",
    result: "У видео есть обложка, стандартные кнопки управления и русские субтитры для более доступного просмотра.",
  },
];
