export const Colors = {
  // Gradasi background
  gradientTop: "#0B111E",
  gradientBottom: "#1E295D",

  // Aksen neon (overlay glow di sudut)
  neonViolet: "rgba(99, 102, 241, 0.15)",
  neonBlue: "rgba(59, 130, 246, 0.12)",

  // Teks
  textPrimary: "#FFFFFF",
  textSecondary: "#E2E8F0",
  textDark: "#111827",
  textMuted: "#A0AEC0",
  textLink: "#111827",

  // Surface
  cardWhite: "#FFFFFF",
  inputBackground: "#F7FAFC",
  inputBorder: "#E2E8F0",

  // Tombol
  buttonDark: "#111827",
  buttonLight: "#FFFFFF",
  buttonLightText: "#111827",

  // Status & ikon
  successGreen: "#84CC16",
  warningYellow: "#FBBF24",
  toggleTrackOff: "#CBD5E0",
  toggleTrackOn: "#111827",

  // Checkbox
  checkboxBorder: "#CBD5E0",
  checkboxChecked: "#111827",

  // Pagination
  dotActive: "#FFFFFF",
  dotInactive: "rgba(255, 255, 255, 0.3)",

  // Disabled state (notifikasi OFF)
  disabledOverlay: "rgba(255, 255, 255, 0.5)",
} as const;

export type ColorKey = keyof typeof Colors;
