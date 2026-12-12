import { motion, useReducedMotion } from "motion/react";

export default function CinematicMarquee({
  text = "DESIGN × TECHNOLOGY × INNOVATION",
  duration = 30,
  reverse = false,
  className = "",
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`cinematic-marquee ${className}`}
      aria-label={text}
    >
      <motion.div
        className="marquee-track"

        initial={{
          x: reverse ? "-50%" : "0%",
        }}

        animate={
          reducedMotion
            ? { x: "0%" }
            : {
                x: reverse ? "0%" : "-50%",
              }
        }

        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration,
                ease: "linear",
                repeat: Infinity,
              }
        }

        aria-hidden="true"
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className="marquee-group"
          >
            {[0, 1, 2, 3].map((item) => (
              <span
                key={item}
                className="marquee-item"
              >
                {text}

                <span className="marquee-symbol">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}