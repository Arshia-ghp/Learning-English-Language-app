export type LlnThemeId =
  | "slate"
  | "sand"
  | "ocean"
  | "forest"
  | "aurora"
  | "rosewood"
  | "mono"
  | "graphite"
  | "mocha"
  | "sunburst"
  | "mallard";

export type LlnThemeMode = "light" | "dark";

export const LLN_THEME_STORAGE_KEY = "lln.theme.v3";
export const LLN_DEFAULT_THEME: LlnThemeId = "slate";

export const LLN_THEMES: ReadonlyArray<{
  id: LlnThemeId;
  nameFa: string;
  kind: "neutral" | "signature";
  defaultMode: LlnThemeMode;
  tag: string;
}> = [
  { id: "slate",    nameFa: "اسلیت",         kind: "neutral",   defaultMode: "light", tag: "خنثی سرد" },
  { id: "sand",     nameFa: "شنی",           kind: "neutral",   defaultMode: "light", tag: "خنثی گرم" },
  { id: "ocean",    nameFa: "اقیانوس",       kind: "signature", defaultMode: "light", tag: "آبی آرام" },
  { id: "forest",   nameFa: "جنگل",          kind: "signature", defaultMode: "light", tag: "سبز طبیعی" },
  { id: "aurora",   nameFa: "شفق",           kind: "signature", defaultMode: "dark",  tag: "بنفش مدرن" },
  { id: "rosewood", nameFa: "رز چوبی",       kind: "signature", defaultMode: "light", tag: "قرمز گرم" },
  { id: "mono",     nameFa: "سیاه و سفید",   kind: "signature", defaultMode: "light", tag: "مونوکروم" },
  { id: "graphite", nameFa: "نوک‌مدادی",     kind: "signature", defaultMode: "dark",  tag: "سورمه‌ای" },
  { id: "mocha",    nameFa: "کرمی قهوه‌ای",  kind: "signature", defaultMode: "light", tag: "قهوه و کرم" },
  { id: "sunburst", nameFa: "نارنجی طلایی",  kind: "signature", defaultMode: "light", tag: "گرم و درخشان" },
  { id: "mallard",  nameFa: "سبز کله‌غازی",  kind: "signature", defaultMode: "dark",  tag: "زمرّدی تیره" },
];

export function applyLlnTheme(theme: LlnThemeId, mode: LlnThemeMode, persist = true): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-mode", mode);
  root.classList.toggle("dark", mode === "dark");
  if (persist) {
    try { localStorage.setItem(LLN_THEME_STORAGE_KEY, `${theme}:${mode}`); } catch {}
  }
}

export function getSavedLlnTheme(): { theme: LlnThemeId; mode: LlnThemeMode } {
  const fallback = { theme: LLN_DEFAULT_THEME, mode: "light" as const };
  if (typeof localStorage === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(LLN_THEME_STORAGE_KEY);
    if (!raw) return fallback;
    const [theme, mode] = raw.split(":") as [LlnThemeId, LlnThemeMode];
    const validTheme = LLN_THEMES.some((t) => t.id === theme);
    const validMode = mode === "light" || mode === "dark";
    if (validTheme && validMode) return { theme, mode };
    if (validTheme) return { theme, mode: "light" };
  } catch {}
  return fallback;
}
