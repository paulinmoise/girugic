// src/theme/theme.ts
import { tokens } from "./tokens";

export const lightTheme = {
  mode: "light",
  bg: tokens.color.brand.offWhite,
  surface: tokens.color.brand.offWhite,
  textPrimary: tokens.color.brand.navy,
  textMuted: "rgba(3,34,81,0.60)",
  border: "rgba(3,34,81,0.10)",
  fillSubtle: "rgba(3,34,81,0.04)",
  primary: tokens.color.brand.blue,
  info: tokens.color.brand.sky,
  warning: tokens.color.brand.gold,
  error: tokens.color.state.error,
} as const;

export const darkTheme = {
  mode: "dark",
  bg: tokens.color.brand.navy,
  surface: "rgba(254,254,254,0.06)",
  textPrimary: tokens.color.brand.offWhite,
  textMuted: "rgba(254,254,254,0.70)",
  border: "rgba(254,254,254,0.10)",
  fillSubtle: "rgba(254,254,254,0.06)",
  primary: tokens.color.brand.sky, // default
  info: tokens.color.brand.sky,
  warning: tokens.color.brand.gold,
  error: tokens.color.state.error,
} as const;

export type Theme = typeof lightTheme;

