export type LlnThemeId = "slate" | "sand" | "ocean" | "forest" | "aurora" | "rosewood";

export const LLN_THEME_STORAGE_KEY = "lln.theme.v2";
export const LLN_DEFAULT_THEME: LlnThemeId = "slate";

export const LLN_THEMES: ReadonlyArray<{
  id: LlnThemeId;
  nameFa: string;
  nameEn: string;
  kind: "neutral" | "signature";
  defaultMode: "light" | "dark";
  tag: string;
}> = [
  { id: "slate",    nameFa: "板岩",   nameEn: "Slate",    kind: "neutral",   defaultMode: "light", tag: "中性冷调" },
  { id: "sand",     nameFa: "沙纸",   nameEn: "Sand",     kind: "neutral",   defaultMode: "light", tag: "中性暖调" },
  { id: "ocean",    nameFa: "海洋",   nameEn: "Ocean",    kind: "signature", defaultMode: "light", tag: "平静专注" },
  { id: "forest",   nameFa: "森林",   nameEn: "Forest",   kind: "signature", defaultMode: "light", tag: "自然低疲劳" },
  { id: "aurora",   nameFa: "极光",   nameEn: "Aurora",   kind: "signature", defaultMode: "dark",  tag: "现代紫调" },
  { id: "rosewood", nameFa: "玫瑰木", nameEn: "Rosewood", kind: "signature", defaultMode: "light", tag: "暖玫瑰" },
];

export function applyLlnTheme(
  theme: LlnThemeId,
  mode: "light" | "dark",
  persist = true
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  root.setAttribute("data-theme", theme);
  root.setAttribute("data-mode", mode);

  // Keep .dark class for any legacy Tailwind dark: utilities
  root.classList.toggle("dark", mode === "dark");

  if (persist) {
    try {
      localStorage.setItem(LLN_THEME_STORAGE_KEY, `${theme}:${mode}`);
    } catch { /* ignore */ }
  }
}

export function getSavedLlnTheme(): { theme: LlnThemeId; mode: "light" | "dark" } {
  const fallback = { theme: LLN_DEFAULT_THEME, mode: "light" as const };
  if (typeof localStorage === "undefined") return fallback;

  try {
    const raw = localStorage.getItem(LLN_THEME_STORAGE_KEY);
    if (!raw) return fallback;

    const [theme, mode] = raw.split(":") as [LlnThemeId, "light" | "dark"];
    const validTheme = LLN_THEMES.some((t) => t.id === theme);
    const validMode = mode === "light" || mode === "dark";

    if (validTheme && validMode) return { theme, mode };
    if (validTheme) return { theme, mode: "light" };
  } catch { /* ignore */ }

  return fallback;
}
