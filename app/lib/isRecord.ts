// Проверяет, что значение из JSON можно читать как объект с именованными полями.
export function isRecord (value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
 
