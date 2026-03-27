export const colors = {
  primary: "#1a1a2e",
  primaryLight: "#16213e",
  accent: "#e94560",
  entryGreen: "#0f9b58",
  neutralGray: "#6b7280",
  overheatedRed: "#dc2626",
  background: "#f8fafc",
  cardBg: "#ffffff",
  textPrimary: "#1a1a2e",
  textSecondary: "#4b5563",
  textMuted: "#9ca3af",
  border: "#e5e7eb",
} as const;

export const zoneColors: Record<string, string> = {
  entry: colors.entryGreen,
  neutral: colors.neutralGray,
  overheated: colors.overheatedRed,
};

export const zoneLabels: Record<string, string> = {
  entry: "Entry",
  neutral: "Neutral",
  overheated: "Overheated",
};
