/** Fills {placeholders}: fmt("{n} projects", { n: 5 }) is "5 projects". */
export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
