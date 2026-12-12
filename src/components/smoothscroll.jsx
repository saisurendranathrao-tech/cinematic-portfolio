import { useEffect } from "react";

import Lenis from "lenis";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  enabled = true,
}) {
  useEffect(() => {
    const root = document.documentElement;

    // NATIVE SCROLLING MODE

    if (!enabled) {
      root.dataset.scrollMode = "native";

      ScrollTrigger.refresh();

      return () => {
        delete root.dataset.scrollMode;
      };
    }

    // DESKTOP SMOOTH SCROLLING

    const lenis = new Lenis({
      duration: 1.2,

      smoothWheel: true,

      syncTouch: false,

      wheelMultiplier: 0.9,

      touchMultiplier: 1,

      infinite: false,

      autoRaf: false,

      anchors: true,

      easing: (t) =>
        Math.min(
          1,
          1.001 - Math.pow(2, -10 * t)
        ),
    });

    root.dataset.scrollMode = "smooth";

    // SYNCHRONIZE LENIS WITH GSAP

    lenis.on("scroll", ScrollTrigger.update);

    const updateScroll = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateScroll);

    ScrollTrigger.refresh();

    // CLEANUP

    return () => {
      gsap.ticker.remove(updateScroll);

      lenis.off(
        "scroll",
        ScrollTrigger.update
      );

      lenis.destroy();

      delete root.dataset.scrollMode;
    };
  }, [enabled]);

  return null;
}