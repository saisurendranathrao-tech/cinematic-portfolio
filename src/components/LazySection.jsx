import {
  useEffect,
  useRef,
  useState,
  Suspense,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LazySection({
  children,
  id,
  label = "INITIALIZING MODULE",
  minHeight = 500,
  rootMargin = "600px",
}) {
  const sectionRef = useRef(null);

  const [shouldLoad, setShouldLoad] =
    useState(false);

  // ========================================
  // VIEWPORT-BASED LAZY LOADING
  // ========================================

  useEffect(() => {
    const element = sectionRef.current;

    if (!element || shouldLoad) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);

          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, shouldLoad]);

  // ========================================
  // GSAP SCROLLTRIGGER SYNCHRONIZATION
  // ========================================

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    if (!("ResizeObserver" in window)) {
      return;
    }

    let frameId;

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    observer.observe(element);

    return () => {
      observer.disconnect();

      cancelAnimationFrame(frameId);
    };
  }, []);

  // ========================================
  // CINEMATIC LOADING PLACEHOLDER
  // ========================================

  const fallback = (
    <div
      className="lazy-section-placeholder"
      style={{ minHeight }}
      role="status"
    >
      <div
        className="lazy-loader"
        aria-hidden="true"
      >
        <div className="lazy-loader-ring" />

        <div className="lazy-loader-core" />
      </div>

      <span className="lazy-loader-label">
        {label}
      </span>

      <div
        className="lazy-loader-track"
        aria-hidden="true"
      >
        <div className="lazy-loader-progress" />
      </div>

      <span className="lazy-loader-status">
        LOADING SYSTEM RESOURCES
      </span>
    </div>
  );

  // ========================================
  // LAZY SECTION RENDERING
  // ========================================

  return (
    <div
      id={id}
      ref={sectionRef}
      className="lazy-section"
      style={{ minHeight }}
    >
      {shouldLoad ? (
        <Suspense fallback={fallback}>
          {children}
        </Suspense>
      ) : (
        <div
          style={{ minHeight }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}