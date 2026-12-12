import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

export default function AdaptiveResolution({
  maxDpr = 1.5,
  minDpr = 0.75,
  enabled = true,
}) {
  const setDpr = useThree((state) => state.setDpr);

  const currentDpr = useRef(maxDpr);
  const frameCount = useRef(0);
  const elapsedTime = useRef(0);
  const cooldown = useRef(0);
  const stableSamples = useRef(0);

  useEffect(() => {
    currentDpr.current = maxDpr;
    frameCount.current = 0;
    elapsedTime.current = 0;
    cooldown.current = 0;
    stableSamples.current = 0;

    setDpr(maxDpr);
  }, [maxDpr, enabled, setDpr]);

  useFrame((state, delta) => {
    if (!enabled || document.hidden) {
      frameCount.current = 0;
      elapsedTime.current = 0;
      stableSamples.current = 0;
      return;
    }

    if (delta > 0.5) return;

    cooldown.current = Math.max(
      0,
      cooldown.current - delta
    );

    frameCount.current += 1;
    elapsedTime.current += delta;

    if (elapsedTime.current < 2) return;

    const fps =
      frameCount.current / elapsedTime.current;

    frameCount.current = 0;
    elapsedTime.current = 0;

    if (cooldown.current > 0) return;

    let nextDpr = currentDpr.current;

    const minimum = Math.min(minDpr, maxDpr);

    // Reduce resolution when performance drops.
    if (fps < 45) {
      nextDpr = Math.max(
        minimum,
        currentDpr.current - 0.15
      );

      stableSamples.current = 0;
    }

    // Restore resolution after stable performance.
    else if (fps > 55) {
      stableSamples.current += 1;

      if (stableSamples.current >= 3) {
        nextDpr = Math.min(
          maxDpr,
          currentDpr.current + 0.1
        );

        stableSamples.current = 0;
      }
    } else {
      stableSamples.current = 0;
    }

    if (
      Math.abs(nextDpr - currentDpr.current) > 0.01
    ) {
      currentDpr.current = nextDpr;

      setDpr(nextDpr);

      cooldown.current = 3;

      if (import.meta.env.DEV) {
        console.log(
          `[GPU] FPS: ${fps.toFixed(1)} | DPR: ${nextDpr.toFixed(2)}`
        );
      }
    }
  });

  return null;
}