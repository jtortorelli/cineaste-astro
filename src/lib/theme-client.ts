import { flippedDiamondsPatternImage } from "./theme-pattern";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "./themes";

export function readStoredThemeId(): string {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_THEME;
}

export function applySiteTheme(themeId: string, persist: boolean): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", themeId);

  const style = getComputedStyle(root);
  const fill =
    style.getPropertyValue("--theme-pattern").trim() || "#54546d";
  const opacityRaw = style.getPropertyValue("--theme-pattern-opacity").trim();
  const opacity = opacityRaw ? Number.parseFloat(opacityRaw) : 0.13;

  root.style.setProperty(
    "--theme-pattern-image",
    flippedDiamondsPatternImage(fill, opacity),
  );

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch {
      /* ignore */
    }
  }

  const select = document.getElementById("site-theme");
  if (select instanceof HTMLSelectElement && select.value !== themeId) {
    select.value = themeId;
  }
}