import { useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/src/vanta.net.js";

const VANTA_THREE = { ...THREE, VertexColors: true };

interface VantaNetworkBackgroundProps {
  theme: "light" | "dark";
}

export function VantaNetworkBackground({
  theme,
}: VantaNetworkBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!container || prefersReducedMotion) return;

    const colors =
      theme === "dark"
        ? { color: 0xd95792, backgroundColor: 0x1b112b }
        : { color: 0x0b2a5b, backgroundColor: 0xf5f7fb };

    const effect = NET({
      el: container,
      THREE: VANTA_THREE,
      ...colors,
      points: 8,
      maxDistance: 17,
      spacing: 17,
      showDots: true,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
    });

    return () => effect.destroy();
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="vanta-background"
      data-theme={theme}
      aria-hidden="true"
    />
  );
}
