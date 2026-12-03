import type { PracticeCheck } from "@/types/practice";

export type WebPreviewMode = "preview" | "check";

// /** Возвращает srcdoc для iframe с sandbox="allow-scripts" без allow-same-origin. */
export function buildWebPreviewDocument(code: string, checks: PracticeCheck[], token: string, mode: WebPreviewMode): string {
  const safeChecks = JSON.stringify(checks).replace(/</g, "\\u003c");
  const safeToken = JSON.stringify(token);
  const bridge = `
<script>
(() => {
  const checks = ${safeChecks};
  const token = ${safeToken};
  const mode = ${JSON.stringify(mode)};
  const runCheck = (check) => {
    const element = document.querySelector(check.selector);
    const rule = String(check.assert || "exists").trim();
    if (rule === "exists") return Boolean(element);
    if (rule === "text-not-empty") return Boolean(element && element.textContent && element.textContent.trim());
    if (rule.startsWith("has-attribute:")) return Boolean(element && element.hasAttribute(rule.slice(14)));
    if (rule.startsWith("attribute-not-empty:")) {
      const attribute = rule.slice(20);
      return Boolean(element && element.getAttribute(attribute) && element.getAttribute(attribute).trim());
    }
    if (rule.startsWith("has-class:")) return Boolean(element && element.classList.contains(rule.slice(10)));
    if (rule.startsWith("count>=")) return document.querySelectorAll(check.selector).length >= Number(rule.slice(7));
    if (rule.startsWith("display:")) return Boolean(element && getComputedStyle(element).display === rule.slice(8));
    if (rule.startsWith("style:")) {
      if (!element) return false;
      const expression = rule.slice(6);
      const operatorIndex = expression.indexOf("!=");
      const equalIndex = expression.indexOf("=");
      const property = operatorIndex >= 0 ? expression.slice(0, operatorIndex) : expression.slice(0, equalIndex);
      const expected = operatorIndex >= 0 ? expression.slice(operatorIndex + 2) : expression.slice(equalIndex + 1);
      const actual = getComputedStyle(element).getPropertyValue(property).trim();
      return operatorIndex >= 0 ? actual !== expected : actual === expected;
    }
    if (rule.startsWith("text=")) return Boolean(element && element.textContent.trim() === rule.slice(5));
    if (rule.startsWith("click-text:")) {
      if (!element) return false;
      element.click();
      const specification = rule.slice(11);
      if (specification.startsWith("#") && specification.includes("=")) {
        const separator = specification.indexOf("=");
        const target = document.querySelector(specification.slice(0, separator));
        return Boolean(target && target.textContent.trim() === specification.slice(separator + 1));
      }
      return element.textContent.trim() === specification;
    }
    if (rule.startsWith("click-class:")) {
      if (!element) return false;
      element.click();
      const specification = rule.slice(12);
      if (specification.startsWith("#") && specification.includes("=")) {
        const separator = specification.indexOf("=");
        const target = document.querySelector(specification.slice(0, separator));
        return Boolean(target && target.classList.contains(specification.slice(separator + 1)));
      }
      return element.classList.contains(specification);
    }
    if (rule.startsWith("type-value:")) {
      if (!element || !(element instanceof HTMLInputElement)) return false;
      element.value = rule.slice(11);
      element.dispatchEvent(new Event("input", { bubbles: true }));
      const visible = Array.from(document.querySelectorAll("#topics li")).filter((item) => !item.hidden);
      return visible.length === 1 && visible[0].textContent.toLowerCase().includes(rule.slice(11).toLowerCase());
    }
    return false;
  };
  if (mode === "check") {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const results = checks.map((check) => {
          try {
            const passed = runCheck(check);
            return { label: check.label, expected: check.assert, actual: passed ? "Проверка пройдена" : "Условие не выполнено", passed };
          } catch (error) {
            return { label: check.label, expected: check.assert, actual: "ошибка проверки", passed: false, error: String(error) };
          }
        });
        parent.postMessage({ kind: "web", token, checks: results }, "*");
      }, 0);
    });
  }
})();
</script>`;

  const base = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Предпросмотр задания DEVPATH</title><style>body{font-family:Arial,sans-serif;padding:20px;margin:0;color:#172033}*{box-sizing:border-box}</style></head><body>${code}${bridge}</body></html>`;
  return base;
}
