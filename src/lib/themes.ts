export const THEME_STORAGE_KEY = "cineaste-theme";

/** Default theme for first-time visitors (Omarchy Kanagawa). */
export const DEFAULT_THEME = "kanagawa";

export type ThemeId =
  | "kanagawa"
  | "lumon"
  | "matte-black"
  | "nord"
  | "osaka-jade"
  | "retro-82"
  | "ristretto"
  | "rose-pine"
  | "tokyo-night"
  | "gruvbox"
  | "everforest"
  | "catppuccin"
  | "ethereal";

export interface ThemeOption {
  id: ThemeId;
  label: string;
}

/** Omarchy-inspired palettes (from omacom/omarchy theme colors.toml files). */
export const THEMES: ThemeOption[] = [
  { id: "kanagawa", label: "Kanagawa" },
  { id: "lumon", label: "Lumon" },
  { id: "matte-black", label: "Matte Black" },
  { id: "nord", label: "Nord" },
  { id: "osaka-jade", label: "Osaka Jade" },
  { id: "retro-82", label: "Retro 82" },
  { id: "ristretto", label: "Ristretto" },
  { id: "rose-pine", label: "Rose Pine" },
  { id: "tokyo-night", label: "Tokyo Night" },
  { id: "gruvbox", label: "Gruvbox" },
  { id: "everforest", label: "Everforest" },
  { id: "catppuccin", label: "Catppuccin" },
  { id: "ethereal", label: "Ethereal" },
];