import { TextStyle } from "react-native";

export const FontFamily = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semiBold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
} as const;

export const Typography: Record<string, TextStyle> = {
  // Judul onboarding / auth header (dark area)
  h1: {
    fontFamily: FontFamily.bold,
    fontSize: 28,
    lineHeight: 36,
    color: "#FFFFFF",
    textAlign: "center",
  },

  // Sub-deskripsi di area gelap
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
    color: "#E2E8F0",
    textAlign: "center",
  },

  // Label input di form card
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
    color: "#111827",
  },

  // Teks di dalam form card
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
    color: "#111827",
  },

  // Logo "Miroir"
  logo: {
    fontFamily: FontFamily.bold,
    fontSize: 22,
    color: "#FFFFFF",
  },

  // Tagline splash
  tagline: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: "#E2E8F0",
    letterSpacing: 1.2,
  },

  // Link kecil (Forgot Password, Login, Register)
  link: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: "#111827",
  },
};
