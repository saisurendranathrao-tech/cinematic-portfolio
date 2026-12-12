import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function EnergyGlow() {

  const glow = useRef();

  const reducedMotion = useMemo(
    () =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches,
    []
  );

  const texture = useMemo(() => {

    const canvas = document.createElement("canvas");

    canvas.width = 256;
    canvas.height = 256;

    const context = canvas.getContext("2d");

    const gradient =
      context.createRadialGradient(
        128, 128, 0,
        128, 128, 128
      );

    gradient.addColorStop(
      0,
      "rgba(255,255,255,0.8)"
    );

    gradient.addColorStop(
      0.15,
      "rgba(0,180,255,0.5)"
    );

    gradient.addColorStop(
      0.4,
      "rgba(70,50,255,0.2)"
    );

    gradient.addColorStop(
      0.7,
      "rgba(0,80,255,0.05)"
    );

    gradient.addColorStop(
      1,
      "rgba(0,0,0,0)"
    );

    context.fillStyle = gradient;

    context.fillRect(
      0, 0, 256, 256
    );

    const result =
      new THREE.CanvasTexture(canvas);

    result.colorSpace = THREE.SRGBColorSpace;

    return result;

  }, []);

  useEffect(() => {

    return () => texture.dispose();

  }, [texture]);

  useFrame(({ clock }) => {

    if (!glow.current || reducedMotion) return;

    const time = clock.elapsedTime;

    const pulse =
      1 + Math.sin(time * 0.8) * 0.12;

    glow.current.scale.set(
      12 * pulse,
      12 * pulse,
      1
    );

    glow.current.material.opacity =
      0.5 + Math.sin(time * 0.8) * 0.12;

  });

  return (

    <sprite
      ref={glow}
      scale={[12, 12, 1]}
    >

      <spriteMaterial
        map={texture}
        transparent
        opacity={0.5}
        depthWrite={false}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
      />

    </sprite>

  );
}