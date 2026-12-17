import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PerspectiveCarouselProps<T> {
  label: string;
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

const useViewportWidth = () => {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return width;
};

/**
 * Cards sit on an elliptical orbit around the active one. Their rotation is
 * capped, because a card turned a full 90 degrees is edge-on and disappears.
 */
export function PerspectiveCarousel<T>({ label, items, renderItem, keyExtractor }: PerspectiveCarouselProps<T>) {
  const [activeIndex, setActiveIndex] = useState(0);
  const viewportWidth = useViewportWidth();
  const total = items.length;
  const radiusX = Math.min(520, viewportWidth * 0.9);

  const move = (step: number) => setActiveIndex((prev) => (prev + step + total) % total);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} onKeyDown={handleKeyDown}>
      <div className="grid justify-items-center" style={{ perspective: 1400 }}>
        {items.map((item, index) => {
          const raw = (index - activeIndex + total) % total;
          const offset = raw > total / 2 ? raw - total : raw;
          const isActive = offset === 0;
          const isNeighbour = Math.abs(offset) === 1;
          const angle = (offset / total) * 2 * Math.PI;

          return (
            <motion.div
              key={keyExtractor(item)}
              className={`col-start-1 row-start-1 w-full max-w-xl ${isNeighbour ? "cursor-pointer" : ""} ${
                isActive || isNeighbour ? "" : "pointer-events-none"
              }`}
              style={{ zIndex: 10 - Math.abs(offset) }}
              initial={false}
              animate={{
                x: isActive ? 0 : Math.sign(offset) * radiusX * Math.max(0.85, Math.abs(Math.sin(angle))),
                z: isActive ? 0 : -260,
                rotateY: Math.max(-42, Math.min(42, -offset * 42)),
                opacity: isActive ? 1 : isNeighbour ? 0.45 : 0,
              }}
              transition={{ type: "spring", stiffness: 170, damping: 26 }}
              onClick={() => isNeighbour && setActiveIndex(index)}
              aria-hidden={!isActive}
            >
              <div
                inert={!isActive}
                className={`panel flex h-full min-h-[20rem] flex-col p-7 shadow-2xl transition-colors duration-300 sm:p-9 ${
                  isActive ? "border-white/25" : ""
                }`}
              >
                {renderItem(item)}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-5">
        <button onClick={() => move(-1)} className="icon-btn" aria-label="Previous">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <p className="min-w-[4ch] text-center text-sm tabular-nums text-gray-400" aria-live="polite">
          {activeIndex + 1} / {total}
        </p>
        <button onClick={() => move(1)} className="icon-btn" aria-label="Next">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default PerspectiveCarousel;
