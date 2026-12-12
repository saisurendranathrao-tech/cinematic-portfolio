import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function InteractiveUniverse() {
  const pointer = useRef({ x: 0, y: 0 });
  const cursorLight = useRef();
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleMouse = (event) => {
      if (event.pointerType === "touch") return;

      pointer.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointer.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const resetMouse = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    window.addEventListener("pointermove", handleMouse);
    document.addEventListener("pointerleave", resetMouse);
    window.addEventListener("blur", resetMouse);

    return () => {
      window.removeEventListener("pointermove", handleMouse);
      document.removeEventListener("pointerleave", resetMouse);
      window.removeEventListener("blur", resetMouse);
    };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion.current) return;

    const smooth = 1 - Math.exp(-5 * delta);

    if (cursorLight.current) {
      cursorLight.current.position.x =
        THREE.MathUtils.lerp(
          cursorLight.current.position.x,
          pointer.current.x * 5,
          smooth
        );

      cursorLight.current.position.y =
        THREE.MathUtils.lerp(
          cursorLight.current.position.y,
          pointer.current.y * 3,
          smooth
        );

      const primaryLight = state.scene.getObjectByName(
        "primaryEnergyLight"
      );

      if (primaryLight) {
        cursorLight.current.color.lerp(
          primaryLight.color,
          smooth
        );
      }
    }
  });

  return (
    <pointLight
      ref={cursorLight}
      position={[0, 0, 4]}
      color="#168cff"
      intensity={18}
      distance={12}
      decay={2}
    />
  );
}