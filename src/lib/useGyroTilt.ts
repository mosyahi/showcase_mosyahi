"use client";

import { useEffect, useRef } from "react";

export interface TiltCoords {
  x: number; // -1 to 1 (left/right)
  y: number; // -1 to 1 (up/down)
}

/**
 * Listens to phone gyroscope (deviceorientation) on Android & iOS.
 * On iOS 13+, gracefully requests permission on the first user touch if required.
 */
export function useGyroListener(onTilt: (coords: TiltCoords) => void) {
  const callbackRef = useRef(onTilt);
  callbackRef.current = onTilt;

  useEffect(() => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;

    let active = false;
    let baseBeta: number | null = null;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null && e.beta === null) return;
      const gamma = e.gamma ?? 0; // left-right tilt (-90..90)
      const beta = e.beta ?? 0; // front-back tilt (-180..180)
      if (baseBeta === null) baseBeta = beta;

      const nx = Math.max(-1, Math.min(1, gamma / 32));
      const ny = Math.max(-1, Math.min(1, (beta - baseBeta) / 32));
      callbackRef.current({ x: nx, y: ny });
    };

    const startListening = () => {
      if (active) return;
      active = true;
      window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    };

    const DevOrient = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };

    if (typeof DevOrient.requestPermission === "function") {
      const requestOnce = () => {
        DevOrient.requestPermission?.()
          .then((res) => {
            if (res === "granted") startListening();
          })
          .catch(() => {});
        window.removeEventListener("touchend", requestOnce);
      };
      window.addEventListener("touchend", requestOnce, { passive: true });
      return () => {
        window.removeEventListener("touchend", requestOnce);
        window.removeEventListener("deviceorientation", handleOrientation);
      };
    }

    startListening();
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);
}
