import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

export default function KineticText({
  text,
  direction = 1,
  distance = 200,
  outline = false,
  className = "",
}) {
  const containerRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const movement = useTransform(
    scrollYProgress,
    [0, 1],
    [-distance * direction, distance * direction]
  );

  const smoothMovement = useSpring(movement, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
  });

  return (
    <div
      ref={containerRef}
      className={`kinetic-text-container ${className}`}
    >
      <motion.div
        className={`kinetic-text ${
          outline ? "kinetic-outline" : ""
        }`}
        style={{
          x: reducedMotion ? 0 : smoothMovement,
        }}
      >
        {text}
      </motion.div>
    </div>
  );
}