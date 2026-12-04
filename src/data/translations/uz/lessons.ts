import type { LessonOverlay } from "@/i18n/content";

/** Oʻzbekcha dars tarjimalari. Kalit — kun raqami. Tarjima qilinmagan kunlar rus tilida koʻrsatiladi. */
export const lessonsUz: Partial<Record<number, LessonOverlay>> = {
  1: {
    title: "HTML asoslari",
    goal: "HTML nima ekanini, brauzer sahifani qanday koʻrsatishini tushunish va birinchi sahifani yaratish.",
    theory: [
      "HTML (HyperText Markup Language, gipermatn belgilash tili) sahifa tuzilmasini tasvirlaydi: sarlavha qayerda, xatboshi qayerda, havola qayerda. Bu dasturlash tili emas, belgilash tilidir: unda oʻzgaruvchilar, shartlar va tsikllar yoʻq.",
      "Sahifa elementlardan iborat. Element odatda ochuvchi teg, tarkib va yopuvchi tegdan tashkil topadi: <p>Matn</p>. Brauzer HTMLni oʻqiydi va undan DOM deb ataladigan obyektlar daraxtini quradi.",
      "HTML mazmun va tuzilma uchun, CSS koʻrinish uchun, JavaScript xatti-harakat uchun javob beradi. Bu uch texnologiya birga ishlaydi va ularni aynan shu tartibda oʻrganish tavsiya etiladi.",
    ],
    newTerms: [
      { en: "HTML", ru: "gipermatn belgilash tili", def: "Veb-sahifa tuzilmasini tasvirlash uchun ishlatiladigan til." },
      { en: "Element", ru: "element", def: "Teg (yoki teglar jufti) va uning tarkibi." },
      { en: "Browser", ru: "brauzer", def: "HTMLni yuklab, sahifani koʻrsatadigan dastur." },
      { en: "DOM", ru: "hujjat obyekt modeli", def: "Brauzer HTMLdan quradigan obyektlar daraxti." },
    ],
    examples: [{
      title: "Birinchi sahifa",
      language: "html",
      code: "<h1>Salom, DEVPATH!</h1>\n<p>Bu mening birinchi xatboshim.</p>",
      explanation: "<h1> sahifaning asosiy sarlavhasini belgilaydi. <p> xatboshi yaratadi. Har bir element ochiladi va yopiladi: yopuvchi teg qiyshiq chiziq bilan farqlanadi.",
      result: "Sahifada katta «Salom, DEVPATH!» sarlavhasi va uning ostida oddiy matn paydo boʻladi.",
    }],
    commonMistakes: [
      "HTMLni dasturlash tili deb oʻylash: u faqat tarkibni belgilaydi.",
      "Yopuvchi tegni unutish: brauzer tuzilmani taxmin qilishga urinadi va sahifa kutilmagan koʻrinishda boʻlishi mumkin.",
      "Faylni .txt sifatida saqlash: fayl, masalan, index.html deb nomlanishi kerak.",
    ],
    practice: [
      "<h1> sarlavhali va oʻzingiz haqingizda ikkita xatboshili index.html faylini yarating. Faylni brauzerda oching.",
      "Sahifani oching va F12 tugmasini bosing: Elements panelida oʻz teglaringizni toping.",
    ],
    selfCheck: ["HTML dasturlash tilidan nimasi bilan farq qiladi?", "Element nimalardan iborat?", "DOM nima?"],
    interview: [{
      id: "html-what",
      ru: "HTML nima?",
      level: "intern",
      answer: "HTML — elementlar yordamida veb-sahifa tuzilmasini tasvirlaydigan belgilash tili. Brauzer HTMLni tahlil qiladi va DOM quradi. U tarkib va mazmun uchun javob beradi, koʻrinishni CSS, xatti-harakatni JavaScript belgilaydi.",
      example: "<h1>Sarlavha</h1>",
      followUps: ["Hozir HTMLning qaysi versiyasi dolzarb?", "HTML CSSdan nimasi bilan farq qiladi?"],
    }],
  },
};
