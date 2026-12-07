import type { CourseField } from "@/app/types/mainTypes";
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildCourseMessageTG(body: Record<string, CourseField>): string {
  const lines: string[] = ["<b>Заявка на создание курса</b>", ""];

  for (const { label, value } of Object.values(body)) {
    lines.push(`<b>${escapeHtml(label)}</b>`);
    lines.push(escapeHtml(value) || "—");
    lines.push(""); // пустая строка между полями
  }

  return lines.join("\n").trim();

}


export function buildCourseMessageYG (body: Record<string, CourseField>): string {
  

  const lines: string[] = [`<b>Заявка на создание курса</b>`, `""`]


  for (const {label, value} of Object.values(body)) {
    lines.push(`<strong>${escapeHtml(label)}</strong>`)
    lines.push(escapeHtml(value) || "—");
    lines.push(""); // пустая строка между полями
  }


  return lines.join("</br>").trim()


}






