import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

export default function RevealText({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
}) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
  });

  const reducedMotion = useReducedMotion();

  const words = text.split(" ");

  return (
    <span
      ref={ref}
      className={`reveal-text ${className}`}
      aria-label={text}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="reveal-word"
          aria-hidden="true"
        >
          {word.split("").map((letter, index) => (
            <motion.span
              key={index}
              className="reveal-character"

              initial={
                reducedMotion
                  ? false
                  : {
                      y: "100%",
                      opacity: 0,
                    }
              }

              animate={
                isInView || reducedMotion
                  ? {
                      y: "0%",
                      opacity: 1,
                    }
                  : {
                      y: "100%",
                      opacity: 0,
                    }
              }

              transition={{
                duration: reducedMotion ? 0 : 0.65,

                delay: reducedMotion
                  ? 0
                  : delay +
                    wordIndex * 0.12 +
                    index * stagger,

                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}

          {wordIndex < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </span>
  );
}