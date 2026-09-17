import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, Layers, Sparkles, Pause, Play } from "lucide-react";

interface PerspectiveCarouselProps<T> {
  items: T[];
  renderItem: (item: T, isActive: boolean, index: number) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  autoPlayInterval?: number;
  isPausedOverride?: boolean;
}

export function PerspectiveCarousel<T>({
  items,
  renderItem,
  keyExtractor,
  autoPlayInterval = 4000,
  isPausedOverride = false,
}: PerspectiveCarouselProps<T>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [isPaused, setIsPaused] = useState(false);
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(true);

  const totalItems = items.length;
  const autoPlayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  };

  // Auto-slide effect (disables completely when isPausedOverride is true)
  useEffect(() => {
    if (!isAutoPlayEnabled || isPaused || isPausedOverride || viewMode !== "3d" || totalItems <= 1) return;

    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [activeIndex, isPaused, isPausedOverride, isAutoPlayEnabled, viewMode, totalItems, autoPlayInterval]);

  return (
    <div className="w-full space-y-4">
      {/* Top Controls Header (Commented out per UI request)
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
        <div className="flex items-center space-x-3 text-xs font-mono text-cyan-300">
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full glossy-pill border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>3D Interactive Carousel</span>
          </div>

          {viewMode === "3d" && (
            <button
              onClick={() => setIsAutoPlayEnabled(!isAutoPlayEnabled)}
              className="px-2.5 py-1 rounded-full glossy-pill border border-cyan-500/30 text-cyan-400 hover:text-white flex items-center space-x-1 transition-all"
              title={isAutoPlayEnabled ? "Pause Auto-Slide" : "Play Auto-Slide"}
            >
              {isAutoPlayEnabled ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
              <span className="text-[11px]">{isAutoPlayEnabled ? "Auto Slide On" : "Paused"}</span>
            </button>
          )}
        </div>

        <div className="p-1 rounded-full glossy-pill border border-cyan-500/30 flex items-center space-x-1 shadow-lg">
          <button
            onClick={() => setViewMode("3d")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              viewMode === "3d"
                ? "bg-cyan-400 text-black shadow-md shadow-cyan-500/30 scale-105"
                : "text-gray-400 hover:text-cyan-300"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3D Coverflow</span>
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              viewMode === "grid"
                ? "bg-cyan-400 text-black shadow-md shadow-cyan-500/30 scale-105"
                : "text-gray-400 hover:text-cyan-300"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid View</span>
          </button>
        </div>
      </div>
      */}

      {/* Mode 1: 3D Coverflow Carousel Deck spanning Full Viewport Width */}
      {viewMode === "3d" ? (
        <div
          className="relative min-h-[480px] sm:min-h-[500px] w-full flex items-center justify-center overflow-visible py-4 perspective-1000"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute -left-2 sm:left-2 lg:left-6 z-40 p-3 rounded-full glossy-pill border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-300 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute -right-2 sm:right-2 lg:right-6 z-40 p-3 rounded-full glossy-pill border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-300 hover:scale-110 transition-all shadow-2xl backdrop-blur-md"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* 3D Oval Elliptical Orbital Card Deck Stack */}
          <div className="relative w-full max-w-7xl h-[460px] flex items-center justify-center px-2 sm:px-6">
            {items.map((item, index) => {
              const offset = (index - activeIndex + totalItems) % totalItems;
              let normalizedOffset = offset;
              if (offset > totalItems / 2) {
                normalizedOffset = offset - totalItems;
              }

              const isActive = normalizedOffset === 0;

              // 3D Oval Elliptical Orbital Ring Trigonometry
              const orbitAngle = (normalizedOffset / totalItems) * (2 * Math.PI); // Angle around 360° oval orbit
              const radiusX = 620; // Ellipse semi-major horizontal axis
              const radiusZ = 220; // Ellipse semi-minor depth axis

              const xPx = Math.sin(orbitAngle) * radiusX;
              const zPx = (Math.cos(orbitAngle) - 1) * radiusZ - Math.abs(normalizedOffset) * 20;
              const yPx = Math.sin(orbitAngle) * 30; // Inclined 3D orbital plane tilt

              const rotateY = -orbitAngle * (180 / Math.PI); // Facing tangent to orbital curve
              const rotateX = Math.cos(orbitAngle) * 6; // Subtle orbital pitch
              const scale = isActive ? 1.02 : Math.max(0.68, 0.88 + Math.cos(orbitAngle) * 0.14);
              const isBackSide = Math.cos(orbitAngle) < -0.1;
              const opacity = isActive ? 1 : isBackSide ? 0 : Math.max(0.25, 0.75 + Math.cos(orbitAngle) * 0.25);
              const zIndex = Math.round(30 + Math.cos(orbitAngle) * 20);

              return (
                <motion.div
                  key={keyExtractor(item, index)}
                  className={`absolute top-0 w-full cursor-pointer px-2 ${
                    isBackSide ? "pointer-events-none" : ""
                  }`}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    maxWidth: "min(42rem, 92vw)",
                  }}
                  animate={{
                    x: xPx,
                    y: yPx,
                    z: zPx,
                    rotateY,
                    rotateX,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 22,
                    mass: 0.85,
                  }}
                  onClick={() => setActiveIndex(index)}
                >
                  <div
                    className={`w-full transition-all duration-400 ${
                      isActive
                        ? "ring-2 ring-cyan-400/80 shadow-[0_0_50px_rgba(0,255,255,0.35)] scale-[1.02]"
                        : "filter blur-[0.8px] hover:blur-0 opacity-75"
                    }`}
                  >
                    {renderItem(item, isActive, index)}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Pagination Indicators */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center space-x-2.5 z-40">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 relative overflow-hidden ${
                  activeIndex === index
                    ? "w-10 bg-cyan-400 shadow-[0_0_12px_rgba(0,255,255,0.8)]"
                    : "w-2.5 bg-cyan-500/30 hover:bg-cyan-400/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Mode 2: Full-Width Standard Grid View */
        <div className="grid md:grid-cols-2 gap-6 text-left w-full">
          <AnimatePresence>
            {items.map((item, index) => (
              <motion.div
                key={keyExtractor(item, index)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                {renderItem(item, true, index)}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default PerspectiveCarousel;
