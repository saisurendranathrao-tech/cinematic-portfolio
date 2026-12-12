import { useRef } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";

export default function GlassCard({
  children,
  className = "",
  index = 0,
  accent = "#00d9ff",
}) {
  const cardRef = useRef(null);

  const reducedMotion = useReducedMotion();

  // CURSOR POSITION

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const normalizedX = useMotionValue(0);
  const normalizedY = useMotionValue(0);

  // 3D ROTATION

  const rotateX = useTransform(
    normalizedY,
    [-0.5, 0.5],
    [7, -7]
  );

  const rotateY = useTransform(
    normalizedX,
    [-0.5, 0.5],
    [-7, 7]
  );

  // SPRING PHYSICS

  const springConfig = {
    stiffness: 150,
    damping: 20,
    mass: 0.5,
  };

  const smoothRotateX = useSpring(
    rotateX,
    springConfig
  );

  const smoothRotateY = useSpring(
    rotateY,
    springConfig
  );

  // CURSOR SPOTLIGHT

  const spotlight = useMotionTemplate`
    radial-gradient(
      280px circle at ${mouseX}px ${mouseY}px,
      ${accent}25,
      transparent 80%
    )
  `;

  function handlePointerMove(event) {
    if (
      reducedMotion ||
      event.pointerType !== "mouse" ||
      !cardRef.current
    ) {
      return;
    }

    const rect =
      cardRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    normalizedX.set(
      x / rect.width - 0.5
    );

    normalizedY.set(
      y / rect.height - 0.5
    );
  }

  function resetCard() {
    normalizedX.set(0);
    normalizedY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}

      className="premium-glass-wrapper"

      style={{
        "--card-accent": accent,
      }}

      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
      onPointerCancel={resetCard}

      initial={
        reducedMotion
          ? false
          : {
              opacity: 0.7,
              y: 25,
            }
      }

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        duration: reducedMotion ? 0 : 0.6,
        delay: reducedMotion
          ? 0
          : Math.min(index * 0.08, 0.4),
      }}
    >

      <motion.article
        className={`glass-card premium-glass-card ${className}`}

        style={{
          rotateX: reducedMotion
            ? 0
            : smoothRotateX,

          rotateY: reducedMotion
            ? 0
            : smoothRotateY,
        }}
      >

        {/* CURSOR REFLECTION */}

        <motion.div
          className="premium-card-spotlight"

          style={{
            background: spotlight,
          }}

          aria-hidden="true"
        />

        {/* HOLOGRAPHIC SCANNING EFFECT */}

        <div
          className="premium-card-scan"
          aria-hidden="true"
        />

        {/* FUTURISTIC CORNERS */}

        <span
          className="premium-card-corner corner-tl"
          aria-hidden="true"
        />

        <span
          className="premium-card-corner corner-tr"
          aria-hidden="true"
        />

        <span
          className="premium-card-corner corner-bl"
          aria-hidden="true"
        />

        <span
          className="premium-card-corner corner-br"
          aria-hidden="true"
        />

        {/* CARD CONTENT */}

        <div className="premium-card-content">
          {children}
        </div>

      </motion.article>

    </motion.div>
  );
}