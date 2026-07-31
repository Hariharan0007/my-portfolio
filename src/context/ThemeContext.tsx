import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeId = "cyan" | "emerald" | "synthwave" | "obsidian" | "black";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  primaryGlow: string;
  accentColor: string;
  bgGradient: string;
  gridColor: string;
  badgeBg: string;
  badgeText: string;
  borderGlow: string;
  iconColor: string;
}

export const themes: Record<ThemeId, ThemeConfig> = {
  cyan: {
    id: "cyan",
    name: "Cyberpunk Cyan",
    primaryGlow: "#00ffff",
    accentColor: "#00bfff",
    bgGradient: "radial-gradient(circle at 50% 50%, #1a2332 0%, #0a0f1a 85%)",
    gridColor: "rgba(0, 191, 255, 0.18)",
    badgeBg: "rgba(0, 255, 255, 0.15)",
    badgeText: "#00ffff",
    borderGlow: "rgba(0, 255, 255, 0.35)",
    iconColor: "text-cyan-400",
  },
  emerald: {
    id: "emerald",
    name: "Matrix Emerald",
    primaryGlow: "#10b981",
    accentColor: "#059669",
    bgGradient: "radial-gradient(circle at 50% 50%, #064e3b 0%, #022c22 85%)",
    gridColor: "rgba(16, 185, 129, 0.2)",
    badgeBg: "rgba(16, 185, 129, 0.15)",
    badgeText: "#34d399",
    borderGlow: "rgba(16, 185, 129, 0.35)",
    iconColor: "text-emerald-400",
  },
  synthwave: {
    id: "synthwave",
    name: "Neon Synthwave",
    primaryGlow: "#ec4899",
    accentColor: "#a855f7",
    bgGradient: "radial-gradient(circle at 50% 50%, #4c1d95 0%, #0f172a 85%)",
    gridColor: "rgba(236, 72, 153, 0.2)",
    badgeBg: "rgba(236, 72, 153, 0.15)",
    badgeText: "#f472b6",
    borderGlow: "rgba(236, 72, 153, 0.35)",
    iconColor: "text-pink-400",
  },
  obsidian: {
    id: "obsidian",
    name: "Luxury Obsidian",
    primaryGlow: "#f59e0b",
    accentColor: "#d97706",
    bgGradient: "radial-gradient(circle at 50% 50%, #1e293b 0%, #020617 85%)",
    gridColor: "rgba(245, 158, 11, 0.2)",
    badgeBg: "rgba(245, 158, 11, 0.15)",
    badgeText: "#fbbf24",
    borderGlow: "rgba(245, 158, 11, 0.35)",
    iconColor: "text-amber-400",
  },
  black: {
    id: "black",
    name: "Stealth Black",
    primaryGlow: "#ffffff",
    accentColor: "#a1a1aa",
    bgGradient: "radial-gradient(circle at 50% 50%, #18181b 0%, #000000 90%)",
    gridColor: "rgba(255, 255, 255, 0.15)",
    badgeBg: "rgba(255, 255, 255, 0.12)",
    badgeText: "#ffffff",
    borderGlow: "rgba(255, 255, 255, 0.35)",
    iconColor: "text-zinc-200",
  },
};

interface ThemeContextType {
  theme: ThemeConfig;
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: themes.cyan,
  setThemeId: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem("portfolio_theme_id") as ThemeId;
    return saved && themes[saved] ? saved : "cyan";
  });

  const setThemeId = (id: ThemeId) => {
    if (themes[id]) {
      setCurrentThemeId(id);
      localStorage.setItem("portfolio_theme_id", id);
      document.documentElement.setAttribute("data-theme", id);
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentThemeId);
  }, [currentThemeId]);

  return (
    <ThemeContext.Provider value={{ theme: themes[currentThemeId], setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
