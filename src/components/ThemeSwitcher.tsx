import React, { useState } from "react";
import { useTheme, themes, ThemeId } from "../context/ThemeContext";
import { Palette, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ThemeSwitcher: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { theme, setThemeId } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeList = Object.values(themes);

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glossy-pill px-3 py-1.5 rounded-full flex items-center space-x-2 border border-cyan-500/30 text-xs font-mono text-cyan-200 hover:text-white transition-all shadow-lg"
        title="Switch Visual Theme"
      >
        <Palette className="w-4 h-4 text-cyan-300 animate-pulse" />
        {!compact && (
          <span className="hidden sm:inline-block font-semibold">
            {theme.name}
          </span>
        )}
        <span
          className="w-2.5 h-2.5 rounded-full shadow-md"
          style={{ backgroundColor: theme.primaryGlow }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop click dismiss */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-52 rounded-2xl glossy-card p-3 border border-cyan-400/30 shadow-2xl z-50 space-y-1.5 backdrop-blur-xl"
            >
              <div className="px-2 py-1 flex items-center justify-between text-[11px] font-mono text-cyan-400/80 uppercase border-b border-cyan-500/20 mb-1">
                <span className="flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  <span>UI Theme Switcher</span>
                </span>
              </div>

              {themeList.map((t) => {
                const isActive = theme.id === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setThemeId(t.id as ThemeId);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-xs font-mono font-medium flex items-center justify-between transition-all ${
                      isActive
                        ? "bg-cyan-500/20 text-white border border-cyan-400/40 shadow-inner"
                        : "text-gray-300 hover:text-white hover:bg-cyan-500/10"
                    }`}
                  >
                    <span>{t.name}</span>
                    <span
                      className="w-3 h-3 rounded-full border border-white/40 shadow-sm"
                      style={{ backgroundColor: t.primaryGlow }}
                    />
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSwitcher;
