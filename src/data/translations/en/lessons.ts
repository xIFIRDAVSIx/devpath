import type { LessonOverlay } from "@/i18n/content";

/** Английские переводы уроков. Ключ — номер дня. Непереведённые дни показываются на русском. */
export const lessonsEn: Partial<Record<number, LessonOverlay>> = {
  1: {
    title: "HTML Basics",
    goal: "Understand what HTML is, how a browser displays a page, and create your first page.",
    theory: [
      "HTML (HyperText Markup Language) describes the structure of a page: where the heading is, where the paragraph is, where the link is. It is a markup language, not a programming language: it has no variables, conditions or loops.",
      "A page consists of elements. An element usually includes an opening tag, content and a closing tag: <p>Text</p>. The browser reads HTML and builds a tree of objects from it, called the DOM.",
      "HTML is responsible for meaning and structure, CSS for appearance, JavaScript for behavior. These three technologies work together, and it is best to learn them in exactly this order.",
    ],
    newTerms: [
      { en: "HTML", ru: "HyperText Markup Language", def: "The language used to describe the structure of a web page." },
      { en: "Element", ru: "building block of a page", def: "A tag (or a pair of tags) together with its content." },
      { en: "Browser", ru: "web browser", def: "A program that loads HTML and displays the page." },
      { en: "DOM", ru: "Document Object Model", def: "The tree of objects the browser builds from HTML." },
    ],
    examples: [{
      title: "Your first page",
      language: "html",
      code: "<h1>Hello, DEVPATH!</h1>\n<p>This is my first paragraph.</p>",
      explanation: "<h1> defines the main heading of the page. <p> creates a paragraph. Every element is opened and closed: the closing tag differs by a slash.",
      result: "The page shows a large heading “Hello, DEVPATH!” and plain text below it.",
    }],
    commonMistakes: [
      "Thinking HTML is a programming language: it only marks up content.",
      "Forgetting the closing tag: the browser tries to guess the structure and the page may look unexpected.",
      "Saving the file as .txt: the file must be named, for example, index.html.",
    ],
    practice: [
      "Create an index.html file with an <h1> heading and two paragraphs about yourself. Open the file in a browser.",
      "Open the page and press F12: find your tags in the Elements panel.",
    ],
    selfCheck: ["How is HTML different from a programming language?", "What does an element consist of?", "What is the DOM?"],
    interview: [{
      id: "html-what",
      ru: "What is HTML?",
      level: "intern",
      answer: "HTML is a markup language that describes the structure of a web page using elements. The browser parses HTML and builds the DOM. It is responsible for content and meaning, while CSS defines appearance and JavaScript defines behavior.",
      example: "<h1>Heading</h1>",
      followUps: ["Which version of HTML is current?", "How is HTML different from CSS?"],
    }],
  },
};
