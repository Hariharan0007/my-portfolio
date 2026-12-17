import { useState, useEffect } from "react";
import { X, Menu } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";
import { pageSections } from "../utils/sections";

interface NavigationProps {
  onNavigate: (sectionId: string) => void;
}

const Navigation = ({ onNavigate }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // The active section is the last one whose top has passed the marker line.
      let current = "hero";
      for (const { id } of pageSections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) current = id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavigate = (sectionId: string) => {
    setIsOpen(false);
    // Let the scroll lock release before scrolling.
    requestAnimationFrame(() => onNavigate(sectionId));
  };

  const solid = scrolled || isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? "border-white/10 bg-[var(--theme-bg-body)]" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 xl:px-0">
        <button
          onClick={() => handleNavigate("hero")}
          className="whitespace-nowrap font-display text-base font-bold text-white"
        >
          Hariharan P
        </button>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          {pageSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`relative h-16 px-3 text-sm transition-colors ${
                  isActive ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 bg-cyan-400 transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="icon-btn lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-[var(--theme-bg-body)] px-5 py-4 sm:px-8 lg:hidden"
          aria-label="Mobile"
        >
          {pageSections.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`block w-full border-b border-white/10 py-4 text-left font-display text-xl font-semibold ${
                activeSection === item.id ? "text-cyan-400" : "text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navigation;
