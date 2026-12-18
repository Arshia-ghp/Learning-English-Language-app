export type LlnThemeId =
  | "obsidian"
  | "paper"
  | "glass"
  | "brutalist"
  | "nordic"
  | "terminal"
  | "sunset"
  | "contrast"
  | "botanical"
  | "arcade";

export const LLN_THEME_STORAGE_KEY = "lln.theme.v1";
export const LLN_DEFAULT_THEME: LlnThemeId = "obsidian";

export const LLN_THEMES: ReadonlyArray<{
  id: LlnThemeId;
  nameFa: string;
  mode: "light" | "dark";
  tag: string;
}> = [
  { id: "obsidian", nameFa: "اوبسیدین پرو", mode: "dark", tag: "مهندسی" },
  { id: "paper", nameFa: "دفترچه کاغذی", mode: "light", tag: "مطالعه" },
  { id: "glass", nameFa: "شیشه‌ای مات", mode: "dark", tag: "مدرن" },
  { id: "brutalist", nameFa: "نئو-بروتالیست", mode: "light", tag: "جسور" },
  { id: "nordic", nameFa: "مه‌آلود نوردیک", mode: "light", tag: "آرام" },
  { id: "terminal", nameFa: "ترمینال سایبری", mode: "dark", tag: "شبانه" },
  { id: "sunset", nameFa: "غروب گرم", mode: "dark", tag: "مرور" },
  { id: "contrast", nameFa: "کنتراست بالا", mode: "dark", tag: "خوانایی" },
  { id: "botanical", nameFa: "آزمایشگاه گیاهی", mode: "dark", tag: "تمرکز" },
  { id: "arcade", nameFa: "کارت آرکید", mode: "dark", tag: "تمرین" },
];

export function applyLlnTheme(theme: LlnThemeId, persist = true): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) {
    try {
      localStorage.setItem(LLN_THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }
}

export function getSavedLlnTheme(): LlnThemeId {
  if (typeof localStorage === "undefined") return LLN_DEFAULT_THEME;
  try {
    const raw = localStorage.getItem(LLN_THEME_STORAGE_KEY) as LlnThemeId | null;
    if (raw && LLN_THEMES.some((t) => t.id === raw)) return raw;
  } catch {
    // ignore
  }
  return LLN_DEFAULT_THEME;
}
