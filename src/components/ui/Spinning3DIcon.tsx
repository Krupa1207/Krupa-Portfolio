import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Database,
  Scale,
  BarChart3,
  MapPin,
} from "lucide-react";

type Spinning3DIconProps = {
  icon?: LucideIcon;
  size?: number;
  color?: string;
};

/**
 * A tiny 3D icon that rotates to follow the cursor around the page.
 * Uses CSS 3D transforms — no three.js needed.
 *
 * Drop it under any element:
 *   <Spinning3DIcon icon={Database} />
 */
export function Spinning3DIcon({
  icon: Icon = Database,
  size = 56,
  color = "currentColor",
}: Spinning3DIconProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const idleRef = useRef(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const lastMoveRef = useRef(performance.now());

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      // Map cursor position to rotation on Y (horizontal) and X (vertical).
      // Full 360° sweep as cursor moves across the viewport.
      targetRef.current.y = (dx / window.innerWidth) * 360;
      targetRef.current.x = -(dy / window.innerHeight) * 360;
      lastMoveRef.current = performance.now();
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const idle = now - lastMoveRef.current > 400;
      if (idle) {
        idleRef.current += 0.6; // slow autonomous spin
        targetRef.current.y = idleRef.current;
      }
      // Ease current toward target
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.12;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.12;
      const inner = innerRef.current;
      if (inner) {
        inner.style.transform = `rotateX(${currentRef.current.x}deg) rotateY(${currentRef.current.y}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const half = size / 2;
  const faceStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    display: "grid",
    placeItems: "center",
    backfaceVisibility: "hidden",
  };

  return (
    <div
      ref={wrapRef}
      style={{
        width: size,
        height: size,
        perspective: 300,
        display: "inline-block",
      }}
    >
      <div
        ref={innerRef}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transition: "filter 0.3s ease",
          filter: "drop-shadow(0 6px 8px oklch(0.72 0.19 255 / 0.35))",
        }}
      >
        {/* Front */}
        <div style={{ ...faceStyle, transform: `translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} />
        </div>
        {/* Back */}
        <div style={{ ...faceStyle, transform: `rotateY(180deg) translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} />
        </div>
        {/* Right */}
        <div style={{ ...faceStyle, transform: `rotateY(90deg) translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} opacity={0.7} />
        </div>
        {/* Left */}
        <div style={{ ...faceStyle, transform: `rotateY(-90deg) translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} opacity={0.7} />
        </div>
        {/* Top */}
        <div style={{ ...faceStyle, transform: `rotateX(90deg) translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} opacity={0.5} />
        </div>
        {/* Bottom */}
        <div style={{ ...faceStyle, transform: `rotateX(-90deg) translateZ(${half}px)` }}>
          <Icon size={size} color={color} strokeWidth={1.75} opacity={0.5} />
        </div>
      </div>
    </div>
  );
}

// Convenient defaults matching your 4 stats
export const StatIcons = {
  Focus: BarChart3,
  Background: Scale,
  Seeking: Database,
  Location: MapPin,
};
