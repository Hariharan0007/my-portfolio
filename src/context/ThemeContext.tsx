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
  black: {
    id: "black",
    name: "Stealth Black",
    primaryGlow: "#38bdf8",
    accentColor: "#818cf8",
    bgGradient: "radial-gradient(circle at 50% 50%, #0b0d10 0%, #060708 85%)",
    gridColor: "rgba(56, 189, 248, 0.12)",
    badgeBg: "rgba(56, 189, 248, 0.08)",
    badgeText: "#ffffff",
    borderGlow: "rgba(56, 189, 248, 0.35)",
    iconColor: "text-sky-400",
  },
  cyan: {
    id: "cyan",
    name: "Cyberpunk Cyan",
    primaryGlow: "#22e1f0",
    accentColor: "#00bfff",
    bgGradient: "radial-gradient(circle at 50% 50%, #0f1826 0%, #070b14 85%)",
    gridColor: "rgba(0, 191, 255, 0.18)",
    badgeBg: "rgba(0, 255, 255, 0.08)",
    badgeText: "#00ffff",
    borderGlow: "rgba(0, 255, 255, 0.35)",
    iconColor: "text-cyan-400",
  },
  emerald: {
    id: "emerald",
    name: "Matrix Emerald",
    primaryGlow: "#34d399",
    accentColor: "#059669",
    bgGradient: "radial-gradient(circle at 50% 50%, #06231b 0%, #03110d 85%)",
    gridColor: "rgba(16, 185, 129, 0.2)",
    badgeBg: "rgba(16, 185, 129, 0.08)",
    badgeText: "#34d399",
    borderGlow: "rgba(16, 185, 129, 0.35)",
    iconColor: "text-emerald-400",
  },
  synthwave: {
    id: "synthwave",
    name: "Neon Synthwave",
    primaryGlow: "#f472b6",
    accentColor: "#a855f7",
    bgGradient: "radial-gradient(circle at 50% 50%, #1d1033 0%, #0c0a18 85%)",
    gridColor: "rgba(236, 72, 153, 0.2)",
    badgeBg: "rgba(236, 72, 153, 0.08)",
    badgeText: "#f472b6",
    borderGlow: "rgba(236, 72, 153, 0.35)",
    iconColor: "text-pink-400",
  },
  obsidian: {
    id: "obsidian",
    name: "Luxury Obsidian",
    primaryGlow: "#f5ad3c",
    accentColor: "#d97706",
    bgGradient: "radial-gradient(circle at 50% 50%, #14161c 0%, #08090c 85%)",
    gridColor: "rgba(245, 158, 11, 0.2)",
    badgeBg: "rgba(245, 158, 11, 0.08)",
    badgeText: "#fbbf24",
    borderGlow: "rgba(245, 158, 11, 0.35)",
    iconColor: "text-amber-400",
  },
};

interface ThemeContextType {
  theme: ThemeConfig;
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: themes.black,
  setThemeId: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem("portfolio_theme_id") as ThemeId;
    return saved && themes[saved] ? saved : "black";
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
