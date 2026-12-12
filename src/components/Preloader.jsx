import { useState, useEffect } from "react";
import { useProgress } from "@react-three/drei";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

const loadingMessages = [
  "INITIALIZING SYSTEM",
  "ESTABLISHING CONNECTION",
  "CALIBRATING ENERGY CORE",
  "LOADING DIGITAL UNIVERSE",
  "ACTIVATING INTELLIGENCE",
  "PREPARING EXPERIENCE",
  "SYSTEM READY",
];

export default function Preloader() {

  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [minimumTimePassed, setMinimumTimePassed] =
    useState(false);

  const [timedOut, setTimedOut] = useState(false);

  const reducedMotion = useReducedMotion();

  // REAL THREE.JS ASSET LOADING

  const {
    active,
    progress: assetProgress,
    loaded,
    total,
    errors,
  } = useProgress();

  // MINIMUM CINEMATIC INTRO DURATION

  useEffect(() => {

    const minimumTimer = setTimeout(() => {
      setMinimumTimePassed(true);
    }, 1200);

    // Prevent the preloader from blocking
    // the website indefinitely.

    const maximumTimer = setTimeout(() => {
      setTimedOut(true);
    }, 12000);

    return () => {
      clearTimeout(minimumTimer);
      clearTimeout(maximumTimer);
    };

  }, []);

  // CHECK ASSET READINESS

  const assetsReady =
    !active && (total === 0 || loaded >= total);

  const ready =
    reducedMotion ||
    timedOut ||
    (minimumTimePassed && assetsReady);

  // INTELLIGENT PROGRESS ANIMATION

  useEffect(() => {

    if (!loading) return;

    if (reducedMotion) {
      setProgress(100);
      setLoading(false);
      return;
    }

    const target = ready
      ? 100
      : Math.min(
          95,
          Math.max(8, assetProgress)
        );

    const interval = setInterval(() => {

      setProgress((previous) => {

        if (previous >= target) {
          return previous;
        }

        const difference = target - previous;

        const increment = Math.max(
          1,
          Math.ceil(difference * 0.15)
        );

        return Math.min(
          target,
          previous + increment
        );

      });

    }, 35);

    return () => {
      clearInterval(interval);
    };

  }, [
    assetProgress,
    ready,
    loading,
    reducedMotion,
  ]);

  // FINISH LOADING

  useEffect(() => {

    if (!loading || !ready || progress < 100) {
      return;
    }

    const finishTimer = setTimeout(() => {
      setLoading(false);
    }, 250);

    return () => {
      clearTimeout(finishTimer);
    };

  }, [progress, ready, loading]);

  // DEVELOPMENT ERROR MONITORING

  useEffect(() => {

    if (
      import.meta.env.DEV &&
      errors.length > 0
    ) {
      console.warn(
        "[Preloader] Asset loading errors:",
        errors
      );
    }

  }, [errors]);

  // PREVENT SCROLLING DURING LOADING

  useEffect(() => {

    if (!loading) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow =
        previousOverflow;

    };

  }, [loading]);

  // DYNAMIC SYSTEM MESSAGES

  const messageIndex = Math.min(
    Math.floor(
      (progress / 100) *
      loadingMessages.length
    ),
    loadingMessages.length - 1
  );

  const systemMessage =
    progress === 100
      ? timedOut || errors.length > 0
        ? "CONTINUING EXPERIENCE"
        : "SYSTEM READY"
      : loadingMessages[
          Math.min(
            messageIndex,
            loadingMessages.length - 2
          )
        ];

  return (

    <AnimatePresence>

      {loading && (

        <motion.div
          className="cinematic-preloader"

          initial={{
            opacity: 1,
          }}

          exit={{
            y: reducedMotion ? 0 : "-100%",
            opacity: 0,
          }}

          transition={{
            duration: reducedMotion ? 0 : 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
        >

          {/* BACKGROUND GRID */}

          <div className="preloader-grid" />

          {/* CORNER DECORATIONS */}

          <div className="preloader-corner top-left" />
          <div className="preloader-corner top-right" />
          <div className="preloader-corner bottom-left" />
          <div className="preloader-corner bottom-right" />

          {/* TOP STATUS */}

          <div className="preloader-top-status">

            <span className="preloader-status-dot" />

            SYSTEM INITIALIZATION

          </div>

          {/* MAIN CONTENT */}

          <div className="preloader-content">

            {/* CINEMATIC ENERGY ORB */}

            <div className="preloader-orb">

              <div className="preloader-ring ring-1" />

              <div className="preloader-ring ring-2" />

              <div className="preloader-ring ring-3" />

              <div className="preloader-orb-core" />

            </div>

            {/* LOADING PERCENTAGE */}

            <div className="preloader-percentage">

              {String(
                Math.floor(progress)
              ).padStart(2, "0")}

              <span>%</span>

            </div>

            {/* SYSTEM MESSAGE */}

            <div
              className="preloader-message"
              role="status"
            >

              <AnimatePresence mode="wait">

                <motion.span

                  key={systemMessage}

                  initial={{
                    opacity: 0,
                    y: 8,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                    y: -8,
                  }}

                  transition={{
                    duration: 0.15,
                  }}
                >

                  {systemMessage}

                </motion.span>

              </AnimatePresence>

            </div>

            {/* INTELLIGENT PROGRESS BAR */}

            <div

              className="preloader-progress-track"

              role="progressbar"

              aria-label="Initializing portfolio"

              aria-valuemin={0}

              aria-valuemax={100}

              aria-valuenow={Math.floor(progress)}
            >

              <motion.div

                className="preloader-progress-fill"

                animate={{
                  width: `${progress}%`,
                }}

                transition={{
                  duration: 0.1,
                }}

              />

            </div>

            {/* CAPTION */}

            <div className="preloader-caption">

              ENTERING THE DIGITAL UNIVERSE

            </div>

          </div>

          {/* BOTTOM STATUS */}

          <div className="preloader-bottom-status">

            <span>PORTFOLIO EXPERIENCE</span>

            <span>VERSION 1.0</span>

          </div>

        </motion.div>

      )}

    </AnimatePresence>

  );
}