import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

export default function DecryptedText({
  text,
  speed = 35,
  className = "",
}) {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.3,
  });

  const reducedMotion = useReducedMotion();

  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    let iteration = 0;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (letter === " ") return " ";

            if (index < iteration) {
              return text[index];
            }

            return characters[
              Math.floor(
                Math.random() * characters.length
              )
            ];
          })
          .join("")
      );

      iteration += 0.5;

      if (iteration >= text.length) {
        setDisplayText(text);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [isInView, text, speed, reducedMotion]);

  return (
    <span
      ref={ref}
      className={`decrypted-text ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true">
        {displayText}
      </span>
    </span>
  );
}