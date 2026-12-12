import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dot = useRef();
  const ring = useRef();

  useEffect(() => {
    const disabled = window.matchMedia(
      "(pointer: coarse), (prefers-reduced-motion: reduce)"
    ).matches;

    if (disabled) return;

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    let animationFrame;
    let initialized = false;

    const handleMouse = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!initialized) {
        ringX = mouseX;
        ringY = mouseY;
        initialized = true;
      }

      dot.current.style.opacity = "1";
      ring.current.style.opacity = "1";

      dot.current.style.transform =
        `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const interactive = event.target.closest?.(
        "a, button, input, textarea, [role='button']"
      );

      ring.current.classList.toggle(
        "cursor-active",
        Boolean(interactive)
      );
    };

    const hideCursor = () => {
      dot.current.style.opacity = "0";
      ring.current.style.opacity = "0";
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      ring.current.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0)`;

      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouse);
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </div>
  );
}