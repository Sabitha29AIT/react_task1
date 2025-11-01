// src/theme/theme.js
import { COLORS } from "../constants/colors";

export const lightTheme = {
  mode: 'light',
  colors: {
    background: COLORS.backgroundLight,
    text: COLORS.textLight,
    primary: COLORS.primary,
    accent: COLORS.accent,
    border: COLORS.border,
    card: COLORS.cardLight,
    listTile : COLORS.listTileLight
  },
};

export const darkTheme = {
  mode: 'dark',
  colors: {
    background: COLORS.backgroundDark,
    text: COLORS.textDark,
    primary: COLORS.primary,
    accent: COLORS.accent,
    border: COLORS.border,
    card : COLORS.cardDark,
    listTile : COLORS.listTileDark
  },
};
