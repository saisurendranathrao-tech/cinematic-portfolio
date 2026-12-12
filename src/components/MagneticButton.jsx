import { useRef } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.3,
  target,
  rel,
  type = "button",
  disabled = false,
}) {
  const buttonRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);

  const springConfig = {
    stiffness: 180,
    damping: 22,
    mass: 0.5,
  };

  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const spotlight = useMotionTemplate`
    radial-gradient(
      100px circle at ${lightX}px ${lightY}px,
      rgba(255, 255, 255, 0.15),
      transparent 80%
    )
  `;

  function handlePointerMove(event) {
    if (
      reducedMotion ||
      disabled ||
      event.pointerType !== "mouse" ||
      !buttonRef.current ||
      !window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches ||
      document.documentElement.dataset.quality === "low"
    ) {
      return;
    }

    const rect =
      buttonRef.current.getBoundingClientRect();

    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    x.set(
      (localX - rect.width / 2) * strength
    );

    y.set(
      (localY - rect.height / 2) * strength
    );

    lightX.set(localX);
    lightY.set(localY);
  }

  function resetPosition() {
    x.set(0);
    y.set(0);
  }

  const Component = href
    ? motion.a
    : motion.button;

  const elementProps = href
    ? {
        href: disabled ? undefined : href,
        target,
        rel:
          rel ||
          (target === "_blank"
            ? "noopener noreferrer"
            : undefined),
        "aria-disabled": disabled || undefined,
        tabIndex: disabled ? -1 : undefined,
      }
    : {
        type,
        disabled,
      };

  return (
    <span
      ref={buttonRef}
      className="magnetic-wrapper"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
      onPointerDown={resetPosition}
    >
      <Component
        {...elementProps}

        className={`magnetic-button ${className}`}

        onClick={disabled ? undefined : onClick}

        style={{
          x: reducedMotion ? 0 : smoothX,
          y: reducedMotion ? 0 : smoothY,
        }}

        whileTap={
          reducedMotion || disabled
            ? undefined
            : { scale: 0.97 }
        }
      >
        <motion.span
          className="magnetic-spotlight"

          style={{
            background: spotlight,
          }}

          aria-hidden="true"
        />

        {children}

      </Component>
    </span>
  );
}