import type { InterviewItem } from "@/types/interview";

export const gitInterviewItems: InterviewItem[] = [
  {
    id: "git-01",
    category: "git",
    level: "intern",
    en: "What is Git?",
    ru: "Что такое Git и какую проблему он решает?",
    answer: "Git — распределённая система контроля версий. Она хранит историю изменений проекта в виде коммитов, помогает работать параллельно в ветках, сравнивать версии и восстанавливать состояние. Каждый разработчик обычно имеет локальную копию истории, а удалённый репозиторий используется для обмена изменениями.",
    followUps: ["Чем Git отличается от GitHub?", "Что такое commit?"],
    keywords: [
      {
        concept: "система контроля версий",
        aliases: ["version control system", "vcs"],
        weight: 3,
      },
      {
        concept: "история коммитов",
        aliases: ["commit history", "история изменений"],
        weight: 2,
      },
      {
        concept: "распределённая система",
        aliases: ["distributed", "локальная копия истории"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-02",
    category: "git",
    level: "intern",
    en: "What is a repository?",
    ru: "Что такое Git-репозиторий?",
    answer: "Репозиторий — хранилище проекта и его истории Git. Рабочая директория содержит текущие файлы, служебная папка .git хранит внутренние данные и объекты истории. Репозиторий может быть локальным или удалённым. Один проект может иметь несколько remote-адресов.",
    followUps: ["Как создать репозиторий?", "Что будет удалено при удалении .git?"],
    keywords: [
      {
        concept: "хранилище истории",
        aliases: ["repository", "репозиторий"],
        weight: 3,
      },
      {
        concept: ".git directory",
        aliases: ["папка .git", "служебные данные"],
        weight: 2,
      },
      {
        concept: "локальный и удалённый",
        aliases: ["local remote", "remote repository"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-03",
    category: "git",
    level: "intern",
    en: "What is the staging area?",
    ru: "Что такое staging area — индекс Git?",
    answer: "Staging area (индекс) — промежуточная область, в которой выбирают изменения для следующего коммита. Команда git add помещает выбранные изменения в индекс, а git commit создаёт снимок именно подготовленного содержимого. Это позволяет включить в один коммит часть изменений файла или только отдельные файлы.",
    example: `git add src/app/page.tsx`,
    followUps: ["Как посмотреть staged и unstaged изменения?", "Можно ли добавить часть файла?"],
    keywords: [
      {
        concept: "промежуточная область",
        aliases: ["staging area", "индекс"],
        weight: 3,
      },
      {
        concept: "git add",
        aliases: ["подготовить изменения", "добавить в индекс"],
        weight: 2,
      },
      {
        concept: "содержимое следующего commit",
        aliases: ["что войдет в коммит"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-04",
    category: "git",
    level: "intern",
    en: "What is a commit?",
    ru: "Что такое commit в Git?",
    answer: "Commit — объект истории, фиксирующий подготовленный набор изменений и метаданные, включая автора, сообщение и ссылку на родительский коммит. Хорошее сообщение кратко объясняет намерение изменения. Коммит обычно создаётся локально и затем передаётся на удалённый репозиторий через push.",
    example: `git commit -m "Добавить форму регистрации"`,
    followUps: ["Можно ли изменить последний commit?", "Чем commit отличается от push?"],
    keywords: [
      {
        concept: "снимок изменений",
        aliases: ["snapshot", "зафиксированные изменения"],
        weight: 3,
      },
      {
        concept: "метаданные автора и родителя",
        aliases: ["author", "parent commit"],
        weight: 1,
      },
      {
        concept: "сообщение коммита",
        aliases: ["commit message"],
        weight: 2,
      },
    ],
  },
  {
    id: "git-05",
    category: "git",
    level: "intern",
    en: "What is a branch?",
    ru: "Что такое ветка Git и зачем она нужна?",
    answer: "Ветка — подвижная ссылка на коммит, используемая для отдельной линии разработки. Ветка позволяет изолировать работу над функцией или исправлением, не меняя основную линию до слияния. В Git ветки лёгкие, поэтому их часто создают и удаляют после завершения задачи.",
    example: `git switch -c feature/profile`,
    followUps: ["Почему ветка обычно не копирует весь проект?", "Когда удалять feature-ветку?"],
    keywords: [
      {
        concept: "ссылка на commit",
        aliases: ["branch pointer", "указатель на коммит"],
        weight: 2,
      },
      {
        concept: "отдельная линия разработки",
        aliases: ["parallel development", "изоляция работы"],
        weight: 3,
      },
      {
        concept: "слияние изменений",
        aliases: ["merge branch", "объединение"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-06",
    category: "git",
    level: "junior",
    en: "What is the difference between merge and rebase?",
    ru: "Чем отличаются merge и rebase?",
    answer: "merge объединяет истории веток и при необходимости создаёт merge commit, сохраняя исходную топологию. rebase переносит коммиты одной ветки на новую базу, переписывая их идентификаторы и делая историю более линейной. Rebase не стоит применять к общей опубликованной истории без согласования, поскольку он меняет историю коммитов.",
    example: `git rebase main`,
    followUps: ["Когда выбрать merge?", "Почему после rebase может потребоваться force push?"],
    keywords: [
      {
        concept: "merge объединяет истории",
        aliases: ["merge commit", "сохранение топологии"],
        weight: 2,
      },
      {
        concept: "rebase переносит коммиты",
        aliases: ["переписывает историю", "новая база"],
        weight: 3,
      },
      {
        concept: "общая история осторожно",
        aliases: ["не rebase shared history", "опубликованные коммиты"],
        weight: 2,
      },
    ],
  },
  {
    id: "git-07",
    category: "git",
    level: "junior",
    en: "What is a merge conflict?",
    ru: "Что такое merge conflict и как его решить?",
    answer: "Конфликт слияния возникает, когда Git не может автоматически объединить изменения, например разные правки одной и той же области файла. Разработчик открывает конфликтующие участки, выбирает или объединяет правильный вариант, удаляет маркеры конфликта, проверяет результат и завершает merge или rebase. После разрешения важно запустить тесты и просмотреть diff.",
    followUps: ["Можно ли принять обе стороны?", "Как отменить незавершённое слияние?"],
    keywords: [
      {
        concept: "неавтоматическое объединение",
        aliases: ["merge conflict", "конфликт изменений"],
        weight: 3,
      },
      {
        concept: "маркеры конфликта",
        aliases: ["<<<<<<<", "=======", ">>>>>>>"],
        weight: 2,
      },
      {
        concept: "проверка и завершение",
        aliases: ["resolve conflict", "тесты после решения"],
        weight: 2,
      },
    ],
  },
  {
    id: "git-08",
    category: "git",
    level: "junior",
    en: "What does git status show?",
    ru: "Для чего нужна команда git status?",
    answer: "git status показывает состояние рабочей директории и индекса: какие файлы изменены, подготовлены к коммиту, не отслеживаются или требуют разрешения конфликта. Это одна из самых полезных команд перед git add, commit, merge и после переключения ветки.",
    example: `git status --short`,
    followUps: ["Как увидеть только краткий статус?", "Почему стоит проверять status перед commit?"],
    keywords: [
      {
        concept: "состояние рабочей директории",
        aliases: ["working tree status", "состояние файлов"],
        weight: 3,
      },
      {
        concept: "staged и unstaged",
        aliases: ["подготовленные и неподготовленные"],
        weight: 2,
      },
      {
        concept: "untracked файлы",
        aliases: ["неотслеживаемые"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-09",
    category: "git",
    level: "junior",
    en: "How do git diff and git log help?",
    ru: "Для чего нужны git diff и git log?",
    answer: "git diff сравнивает содержимое файлов между состояниями: рабочей директорией, индексом, коммитами или ветками. git log показывает историю коммитов с авторами, датами и сообщениями. Вместе они помогают понять, что именно меняется сейчас и как проект пришёл к текущему состоянию.",
    example: `git diff --staged
git log --oneline --graph`,
    followUps: ["Чем diff --staged отличается от обычного diff?", "Как посмотреть краткую историю?"],
    keywords: [
      {
        concept: "diff сравнение изменений",
        aliases: ["git diff", "сравнение версий"],
        weight: 3,
      },
      {
        concept: "log история коммитов",
        aliases: ["git log", "история"],
        weight: 2,
      },
      {
        concept: "проверка перед коммитом",
        aliases: ["просмотр изменений"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-10",
    category: "git",
    level: "junior",
    en: "What is .gitignore?",
    ru: "Для чего нужен файл .gitignore?",
    answer: ".gitignore перечисляет шаблоны путей, которые Git должен игнорировать среди ещё неотслеживаемых файлов. Часто туда добавляют node_modules, временные файлы, build-результаты и локальные секреты. Добавление файла в .gitignore не прекращает отслеживание файла, который уже был закоммичен; для этого требуется отдельное действие с индексом.",
    example: `node_modules/
.env
.next/`,
    followUps: ["Как игнорировать папку?", "Что делать, если .env уже попал в Git?"],
    keywords: [
      {
        concept: "шаблоны игнорируемых файлов",
        aliases: ["ignore patterns", "игнорирование"],
        weight: 3,
      },
      {
        concept: "node_modules и временные файлы",
        aliases: ["build artifacts", "локальные файлы"],
        weight: 1,
      },
      {
        concept: "уже отслеживаемый файл",
        aliases: ["tracked file", "не удаляет из индекса"],
        weight: 2,
      },
    ],
  },
  {
    id: "git-11",
    category: "git",
    level: "junior",
    en: "What is a remote?",
    ru: "Что такое remote в Git?",
    answer: "Remote — именованная ссылка на удалённый репозиторий, например origin. Она хранит URL и настройки отслеживания веток, позволяя получать и отправлять коммиты. У проекта может быть несколько удалённых репозиториев, например origin и upstream.",
    example: `git remote -v`,
    followUps: ["Как добавить remote?", "Для чего используют upstream?"],
    keywords: [
      {
        concept: "именованная ссылка",
        aliases: ["remote name", "origin"],
        weight: 3,
      },
      {
        concept: "url удалённого репозитория",
        aliases: ["remote url"],
        weight: 2,
      },
      {
        concept: "обмен коммитами",
        aliases: ["fetch push", "получение отправка"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-12",
    category: "git",
    level: "junior",
    en: "Compare fetch and pull.",
    ru: "Чем отличаются git fetch и git pull?",
    answer: "git fetch получает объекты и ссылки из удалённого репозитория, но обычно не объединяет изменения с текущей веткой. git pull обычно выполняет fetch и затем интегрирует изменения через merge или rebase в зависимости от настроек и параметров. fetch удобен, когда сначала нужно просмотреть входящие изменения.",
    example: `git fetch origin
git log --oneline HEAD..origin/main`,
    followUps: ["Как посмотреть изменения после fetch?", "От чего зависит merge или rebase при pull?"],
    keywords: [
      {
        concept: "fetch загружает сведения",
        aliases: ["получает commits", "обновляет remote tracking", "получает объекты и ссылки", "не объединяет изменения"],
        weight: 3,
      },
      {
        concept: "pull интегрирует",
        aliases: ["fetch plus merge", "fetch plus rebase"],
        weight: 3,
      },
      {
        concept: "просмотр до объединения",
        aliases: ["проверить incoming changes", "просмотреть входящие изменения", "сначала нужно просмотреть"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-13",
    category: "git",
    level: "junior",
    en: "What does git push do?",
    ru: "Что делает git push?",
    answer: "git push отправляет локальные коммиты и обновления ссылок в удалённый репозиторий, если это разрешено правилами доступа и обновление можно безопасно выполнить. Если удалённая ветка содержит чужие коммиты, push может быть отклонён; тогда сначала нужно получить и интегрировать изменения.",
    example: `git push origin feature/profile`,
    followUps: ["Что означает non-fast-forward?", "Чем отличается --force-with-lease от --force?"],
    keywords: [
      {
        concept: "отправка коммитов",
        aliases: ["push commits", "отправляет изменения"],
        weight: 3,
      },
      {
        concept: "удалённая ветка",
        aliases: ["remote branch", "origin"],
        weight: 2,
      },
      {
        concept: "отклонение при расхождении",
        aliases: ["non fast forward", "integrate remote changes"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-14",
    category: "git",
    level: "junior",
    en: "What is cloning?",
    ru: "Что делает git clone?",
    answer: "git clone создаёт локальную копию удалённого репозитория, загружает доступную историю и настраивает исходный remote, обычно с именем origin. После клонирования можно переключаться между ветками, создавать коммиты и отправлять изменения при наличии прав.",
    example: `git clone https://example.com/team/project.git`,
    followUps: ["Чем clone отличается от download ZIP?", "Как клонировать конкретную ветку?"],
    keywords: [
      {
        concept: "локальная копия репозитория",
        aliases: ["clone repository", "копирование проекта"],
        weight: 3,
      },
      {
        concept: "загрузка истории",
        aliases: ["commit history"],
        weight: 2,
      },
      {
        concept: "origin remote",
        aliases: ["origin"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-15",
    category: "git",
    level: "middle",
    en: "What is a pull request?",
    ru: "Что такое Pull Request / Merge Request?",
    answer: "Pull Request или Merge Request — предложение интегрировать изменения одной ветки в другую через платформу совместной разработки. Он даёт команде место для обсуждения, автоматических проверок, код-ревью и согласования. Это функция платформы, например GitHub или GitLab, а не отдельная команда базового Git.",
    followUps: ["Чем PR отличается от commit?", "Что проверить перед созданием PR?"],
    keywords: [
      {
        concept: "предложение объединить ветки",
        aliases: ["pull request", "merge request"],
        weight: 3,
      },
      {
        concept: "обсуждение и review",
        aliases: ["code review", "комментарии"],
        weight: 2,
      },
      {
        concept: "автоматические проверки",
        aliases: ["ci checks", "pipeline"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-16",
    category: "git",
    level: "middle",
    en: "What is HEAD?",
    ru: "Что означает HEAD в Git?",
    answer: "HEAD — ссылка, указывающая на текущую позицию репозитория: обычно на выбранную ветку, которая в свою очередь указывает на коммит. В detached HEAD состояние HEAD указывает непосредственно на коммит, а не на имя ветки. Коммиты в таком состоянии возможны, но без сохранения ссылки их легко потерять из обычной истории веток.",
    followUps: ["Как выйти из detached HEAD?", "Почему коммит в detached HEAD может затеряться?"],
    keywords: [
      {
        concept: "текущая позиция",
        aliases: ["current checkout", "указатель на текущий commit"],
        weight: 3,
      },
      {
        concept: "ссылка на ветку",
        aliases: ["branch reference"],
        weight: 2,
      },
      {
        concept: "detached head",
        aliases: ["отсоединённый head"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-17",
    category: "git",
    level: "middle",
    en: "What does git stash do?",
    ru: "Для чего используют git stash?",
    answer: "git stash временно сохраняет выбранные незакоммиченные изменения, чтобы можно было переключиться на другую задачу или ветку с чистой рабочей директорией. Позже изменения можно применить или извлечь командой stash apply или pop. Stash — не замена коммитам для длительного хранения важной работы.",
    example: `git stash push -m "Незаконченная форма"`,
    followUps: ["Чем pop отличается от apply?", "Как посмотреть список stash?"],
    keywords: [
      {
        concept: "временное сохранение",
        aliases: ["stash changes", "отложить изменения"],
        weight: 3,
      },
      {
        concept: "чистая рабочая директория",
        aliases: ["clean working tree", "переключение ветки"],
        weight: 2,
      },
      {
        concept: "apply и pop",
        aliases: ["применить stash", "извлечь stash"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-18",
    category: "git",
    level: "middle",
    en: "What is git revert?",
    ru: "Что делает git revert и чем он отличается от reset?",
    answer: "git revert создаёт новый коммит, который отменяет изменения выбранного предыдущего коммита. История остаётся линейно сохранённой, поэтому revert часто безопаснее для опубликованных веток. git reset перемещает текущую ветку на другой коммит и может менять индекс или рабочую директорию в зависимости от режима; он переписывает локальную историю.",
    example: `git revert a1b2c3d`,
    followUps: ["Когда применять revert для общего main?", "Чем reset --soft отличается от --hard?"],
    keywords: [
      {
        concept: "новый отменяющий коммит",
        aliases: ["revert commit", "откат отдельным коммитом", "создаёт новый коммит", "отменяет изменения выбранного коммита"],
        weight: 3,
      },
      {
        concept: "сохраняет историю",
        aliases: ["не переписывает публичную историю", "история остаётся сохранённой", "не переписывает историю"],
        weight: 2,
      },
      {
        concept: "reset перемещает указатель",
        aliases: ["reset branch pointer", "переписывает историю"],
        weight: 2,
      },
    ],
  },
  {
    id: "git-19",
    category: "git",
    level: "middle",
    en: "What is cherry-pick?",
    ru: "Для чего нужен git cherry-pick?",
    answer: "git cherry-pick применяет изменения выбранного коммита поверх текущей ветки, создавая новый коммит с другим идентификатором. Это удобно, когда нужно перенести отдельное исправление без слияния всей ветки. Команда может вызвать конфликты, а неосторожное применение в нескольких ветках может привести к дублированию изменений.",
    example: `git cherry-pick a1b2c3d`,
    followUps: ["Когда лучше merge вместо cherry-pick?", "Как отменить cherry-pick в процессе?"],
    keywords: [
      {
        concept: "выбранный коммит",
        aliases: ["pick commit", "один конкретный commit"],
        weight: 3,
      },
      {
        concept: "создаёт новый commit",
        aliases: ["новый идентификатор"],
        weight: 2,
      },
      {
        concept: "конфликты и дублирование",
        aliases: ["conflict", "duplicate changes"],
        weight: 1,
      },
    ],
  },
  {
    id: "git-20",
    category: "git",
    level: "middle",
    en: "What makes a good commit message?",
    ru: "Каким должно быть хорошее сообщение коммита?",
    answer: "Хорошее сообщение коммита кратко описывает намерение изменения, а не только перечисляет файлы. Полезно использовать понятный глагол и конкретный контекст, держать заголовок компактным, а для сложного изменения добавить тело с причиной и последствиями. Команда может применять Conventional Commits или собственный согласованный стиль.",
    example: `fix: корректно обрабатывать пустой email`,
    followUps: ["Что означает формат feat: и fix:?", "Почему коммит не должен содержать несвязанные изменения?"],
    keywords: [
      {
        concept: "намерение изменения",
        aliases: ["why not only what", "смысл коммита"],
        weight: 3,
      },
      {
        concept: "краткий понятный заголовок",
        aliases: ["imperative mood", "короткое сообщение"],
        weight: 2,
      },
      {
        concept: "контекст в теле",
        aliases: ["commit body", "причина и последствия"],
        weight: 1,
      },
    ],
  },
];
