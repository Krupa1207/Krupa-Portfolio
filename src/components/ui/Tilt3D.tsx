import { useRef, type ReactNode } from "react";

/**
 * Cursor-driven 3D tilt wrapper. Wrap any element (an image, a card)
 * to make it feel like a 3D object you can push around with the mouse.
 * On touch/small screens it stays flat.
 */
export function Tilt3D({
  children,
  max = 22,
  scale = 1.04,
  glare = true,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  scale?: number;
  glare?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;   // 0..1
    const py = (e.clientY - rect.top) / rect.height;   // 0..1
    const rx = (0.5 - py) * max * 2;                   // rotateX
    const ry = (px - 0.5) * max * 2;                   // rotateY
    inner.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)`;
      glareRef.current.style.opacity = "1";
    }
  };

  const reset = () => {
    const inner = innerRef.current;
    if (inner) {
      inner.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerDown={handleMove}
      className={`[perspective:1000px] ${className}`}
    >
      <div
        ref={innerRef}
        className="relative will-change-transform transition-transform duration-300 ease-out [transform-style:preserve-3d]"
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 mix-blend-overlay"
          />
        )}
      </div>
    </div>
  );
}