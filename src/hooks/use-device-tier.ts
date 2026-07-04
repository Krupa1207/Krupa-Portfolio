import { useEffect, useState } from "react";

export type DeviceTier = "mobile" | "tablet" | "desktop";

export interface DeviceProfile {
  tier: DeviceTier;
  dpr: [number, number];
  particleCount: number;
  antialias: boolean;
  reducedMotion: boolean;
}

function detect(): DeviceProfile {
  if (typeof window === "undefined") {
    return { tier: "desktop", dpr: [1, 1.75], particleCount: 2500, antialias: true, reducedMotion: false };
  }
  const w = window.innerWidth;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  let tier: DeviceTier = "desktop";
  if (w < 640 || (coarse && w < 820)) tier = "mobile";
  else if (w < 1180) tier = "tablet";

  const profile: Record<DeviceTier, Omit<DeviceProfile, "tier" | "reducedMotion">> = {
    mobile: { dpr: [1, 1.25], particleCount: 700, antialias: false },
    tablet: { dpr: [1, 1.5], particleCount: 1400, antialias: true },
    desktop: { dpr: [1, 1.75], particleCount: 2500, antialias: true },
  };
  return { tier, ...profile[tier], reducedMotion };
}

export function useDeviceTier(): DeviceProfile {
  const [p, setP] = useState<DeviceProfile>(() => detect());
  useEffect(() => {
    const onResize = () => setP(detect());
    window.addEventListener("resize", onResize);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener?.("change", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      mq.removeEventListener?.("change", onResize);
    };
  }, []);
  return p;
}
