export type BjorkTone = "light" | "dark";

export const BJORK_PALETTE: Record<
  BjorkTone,
  { bg: string; text: string; muted: string }
> = {
  light: {
    bg: "#fbfaf7",
    text: "#141414",
    muted: "#6f6e6a",
  },
  dark: {
    bg: "#090909",
    text: "#ededec",
    muted: "#8a8a86",
  },
};
