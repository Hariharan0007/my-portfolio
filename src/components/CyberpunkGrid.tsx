import React, { useEffect, useRef } from "react";
import { colors } from "../utils/Constants";

interface CyberpunkGridProps {
  className?: string;
}

const CyberpunkGrid: React.FC<CyberpunkGridProps> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const mouseRef = useRef({ x: -1000, y: -1000, currentX: -1000, currentY: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawGrid = () => {
      if (!ctx) return;

      const gridSize = 65;
      const width = canvas.width;
      const height = canvas.height;

      // Smooth mouse interpolation
      mouseRef.current.currentX += (mouseRef.current.x - mouseRef.current.currentX) * 0.15;
      mouseRef.current.currentY += (mouseRef.current.y - mouseRef.current.currentY) * 0.15;

      const mx = mouseRef.current.currentX;
      const my = mouseRef.current.currentY;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      const baseColor = colors.cyberpunk_grid || "rgba(0, 191, 255, 0.15)";

      // 1. Draw subtle base grid lines (low opacity, clean lines)
      ctx.strokeStyle = baseColor;
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.15;
      ctx.shadowBlur = 0;

      // Vertical lines
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw localized soft radial cursor spotlight (no full-screen bars!)
      if (mx > 0 && my > 0) {
        const spotRadius = 180;
        const radialGradient = ctx.createRadialGradient(mx, my, 0, mx, my, spotRadius);
        radialGradient.addColorStop(0, "rgba(0, 255, 255, 0.12)");
        radialGradient.addColorStop(0.5, "rgba(0, 191, 255, 0.05)");
        radialGradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.globalAlpha = 1;
        ctx.fillStyle = radialGradient;
        ctx.beginPath();
        ctx.arc(mx, my, spotRadius, 0, Math.PI * 2);
        ctx.fill();

        // 3. Draw subtle glowing node dots at nearby grid intersections only
        ctx.shadowColor = "#00ffff";
        for (let x = 0; x <= width; x += gridSize) {
          for (let y = 0; y <= height; y += gridSize) {
            const dist = Math.hypot(x - mx, y - my);
            if (dist < 150) {
              const alpha = (1 - dist / 150) * 0.7;
              ctx.beginPath();
              ctx.arc(x, y, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = "#00ffff";
              ctx.shadowBlur = 8 * alpha;
              ctx.globalAlpha = alpha;
              ctx.fill();
            }
          }
        }
      }

      // Reset canvas state
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const animate = () => {
      drawGrid();
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 50%, ${colors.cyberpunk_secondary} 0%, ${colors.cyberpunk_primary} 85%)`,
      }}
    />
  );
};

export default CyberpunkGrid;

