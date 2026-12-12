import { useEffect, useState } from "react";

// ========================================
// QUALITY PRESETS
// ========================================

const QUALITY_PRESETS = {
  high: {
    particles: 6000,
    hyperspaceParticles: 2500,
    pixelRatio: 2,
    bloom: true,
    lightRays: true,
    energyPulse: true,
    shadows: true,
    customCursor: true,
    cardTilt: true,
    animationScale: 1,
  },

  medium: {
    particles: 2500,
    hyperspaceParticles: 1000,
    pixelRatio: 1.5,
    bloom: true,
    lightRays: false,
    energyPulse: true,
    shadows: false,
    customCursor: true,
    cardTilt: true,
    animationScale: 0.7,
  },

  low: {
    particles: 800,
    hyperspaceParticles: 300,
    pixelRatio: 1,
    bloom: false,
    lightRays: false,
    energyPulse: false,
    shadows: false,
    customCursor: false,
    cardTilt: false,
    animationScale: 0.4,
  },
};

// ========================================
// DEVICE DETECTION
// ========================================

function detectDevice() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  const isMobile = width <= 768;

  const isTablet =
    width > 768 && width <= 1024;

  const isDesktop = width > 1024;

  const isTouch =
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(pointer: coarse)").matches;

  const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const cpuCores =
    navigator.hardwareConcurrency ?? null;

  const deviceMemory =
    navigator.deviceMemory ?? null;

  const devicePixelRatio =
    window.devicePixelRatio || 1;

  const saveData =
    navigator.connection?.saveData || false;

  // ========================================
  // QUALITY CLASSIFICATION
  // ========================================

  let quality = "high";

  if (
    isTablet ||
    isTouch ||
    (cpuCores !== null && cpuCores <= 6) ||
    (deviceMemory !== null && deviceMemory <= 4)
  ) {
    quality = "medium";
  }

  if (
    isMobile ||
    reducedMotion ||
    saveData ||
    (cpuCores !== null && cpuCores <= 4) ||
    (deviceMemory !== null && deviceMemory <= 2)
  ) {
    quality = "low";
  }

  const settings = {
    ...QUALITY_PRESETS[quality],
  };

  // Disable mouse effects on touch-only devices.

  if (!supportsHover || reducedMotion) {
    settings.customCursor = false;
    settings.cardTilt = false;
  }

  // Respect accessibility preferences.

  if (reducedMotion) {
    settings.animationScale = 0;
    settings.energyPulse = false;
    settings.lightRays = false;
  }

  settings.pixelRatio = Math.min(
    devicePixelRatio,
    settings.pixelRatio
  );

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    isTouch,
    supportsHover,
    reducedMotion,
    cpuCores,
    deviceMemory,
    devicePixelRatio,
    saveData,
    quality,
    settings,
  };
}

// ========================================
// REACT HOOK
// ========================================

export default function useDeviceCapabilities() {
  const [device, setDevice] = useState(detectDevice);

  useEffect(() => {
    let timeout;

    function updateDevice() {
      clearTimeout(timeout);

      timeout = setTimeout(() => {
        setDevice(detectDevice());
      }, 150);
    }

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pointerQuery = window.matchMedia(
      "(pointer: coarse)"
    );

    const hoverQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    window.addEventListener(
      "resize",
      updateDevice
    );

    motionQuery.addEventListener(
      "change",
      updateDevice
    );

    pointerQuery.addEventListener(
      "change",
      updateDevice
    );

    hoverQuery.addEventListener(
      "change",
      updateDevice
    );

    navigator.connection?.addEventListener?.(
      "change",
      updateDevice
    );

    return () => {
      clearTimeout(timeout);

      window.removeEventListener(
        "resize",
        updateDevice
      );

      motionQuery.removeEventListener(
        "change",
        updateDevice
      );

      pointerQuery.removeEventListener(
        "change",
        updateDevice
      );

      hoverQuery.removeEventListener(
        "change",
        updateDevice
      );

      navigator.connection?.removeEventListener?.(
        "change",
        updateDevice
      );
    };
  }, []);

  return device;
}