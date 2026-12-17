import { useEffect, useState } from "react";
import { useTheme, themes } from "../context/ThemeContext";
import { Check, Palette } from "lucide-react";

const ThemeSwitcher = () => {
  const { theme, setThemeId } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="icon-btn relative"
        aria-label={`Change theme, current: ${theme.name}`}
        aria-expanded={isOpen}
        title="Change theme"
      >
        <Palette className="h-5 w-5" />
        <span className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-cyan-400" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="panel absolute right-0 z-50 mt-2 w-52 p-1.5 shadow-2xl">
            {Object.values(themes).map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setThemeId(t.id);
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-gray-200 hover:bg-white/10"
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: t.primaryGlow }} />
                <span className="flex-1">{t.name}</span>
                {theme.id === t.id && <Check className="h-4 w-4 text-cyan-400" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeSwitcher;
