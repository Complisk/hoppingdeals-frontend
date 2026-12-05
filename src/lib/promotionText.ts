// Styling for the text elements placed on a promotion image. Every option is
// optional so promotions saved before these controls existed look unchanged.

import type { CSSProperties } from "react";

export type PromoTextAlign = "left" | "center" | "right";

export interface PromoTextItem {
  id: string;
  content: string;
  color: string;
  fontSize: string;
  x: number;
  y: number;
  fontFamily?: string;
  bold?: boolean;
  italic?: boolean;
  align?: PromoTextAlign;
  shadow?: boolean;
  outline?: boolean;
}

export const PROMO_FONTS = [
  { value: "default", label: "Standard", family: undefined },
  { value: "wide", label: "Wide Display", family: "var(--font-display), sans-serif" },
  { value: "condensed", label: "Condensed", family: "var(--font-condensed), 'Arial Narrow', sans-serif" },
  { value: "serif", label: "Classic Serif", family: "var(--font-serif), Georgia, serif" },
  { value: "script", label: "Script", family: "var(--font-script), cursive" },
] as const;

export const createTextItem = (
  overrides: Partial<PromoTextItem> = {},
): PromoTextItem => ({
  id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
  content: "",
  color: "#ffffff",
  fontSize: "24",
  x: 50,
  y: 50,
  ...overrides,
});

const isDarkColor = (color: string) => {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(color || "").trim());
  if (!match) return false;
  const value = parseInt(match[1], 16);
  const luminance =
    0.299 * ((value >> 16) & 255) +
    0.587 * ((value >> 8) & 255) +
    0.114 * (value & 255);
  return luminance < 90;
};

const outlineShadow = (color: string) => {
  const edge = isDarkColor(color) ? "#ffffff" : "#000000";
  return [
    "-0.045em -0.045em 0",
    "0.045em -0.045em 0",
    "-0.045em 0.045em 0",
    "0.045em 0.045em 0",
    "0 -0.06em 0",
    "0 0.06em 0",
    "-0.06em 0 0",
    "0.06em 0 0",
  ]
    .map((offset) => `${offset} ${edge}`)
    .join(", ");
};

export const getPromoTextStyle = (item: Partial<PromoTextItem>): CSSProperties => {
  const font = PROMO_FONTS.find((option) => option.value === item.fontFamily);
  return {
    fontFamily: font?.family,
    fontWeight: item.bold === false ? 400 : 700,
    fontStyle: item.italic ? "italic" : "normal",
    textAlign: item.align || "center",
    textShadow: item.outline ? outlineShadow(item.color || "") : undefined,
    filter:
      item.shadow === false
        ? undefined
        : "drop-shadow(0 10px 8px rgb(0 0 0 / 0.04)) drop-shadow(0 4px 3px rgb(0 0 0 / 0.1))",
  };
};
