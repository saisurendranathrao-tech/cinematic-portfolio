import { useRef } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

export default function SectionTransition({
  children,
  chapter = "01",
  title = "EXPERIENCE",
  color = "#00d9ff",
}) {
  const sectionRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const isInView = useInView(sectionRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  });

  return (
    <div
      ref={sectionRef}
      className="cinematic-section-transition"
      style={{
        "--transition-accent": color,
      }}
    >

      {/* CHAPTER INDICATOR */}

      <motion.div
        className="transition-chapter"

        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 15 }
        }

        animate={
          isInView || reducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 15 }
        }

        transition={{
          duration: reducedMotion ? 0 : 0.6,
        }}
      >

        <span className="transition-chapter-number">
          {chapter}
        </span>

        <span className="transition-chapter-line" />

        <span className="transition-chapter-title">
          {title}
        </span>

        <span className="transition-chapter-status">
          <span />
          ACTIVE
        </span>

      </motion.div>

      {/* ANIMATED SCANNING LINE */}

      <div
        className="transition-scan-track"
        aria-hidden="true"
      >

        <motion.div
          className="transition-scan-line"

          initial={{
            scaleX: reducedMotion ? 1 : 0,
          }}

          animate={{
            scaleX:
              isInView || reducedMotion ? 1 : 0,
          }}

          transition={{
            duration: reducedMotion ? 0 : 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

      </div>

      {/* CONTENT REVEAL */}

      <motion.div
        className="transition-content"

        initial={
          reducedMotion
            ? false
            : { opacity: 0.65, y: 35 }
        }

        animate={
          isInView || reducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0.65, y: 35 }
        }

        transition={{
          duration: reducedMotion ? 0 : 1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>

    </div>
  );
}