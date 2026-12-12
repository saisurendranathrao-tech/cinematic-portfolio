import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function EnvironmentTransitions({
  progress,
  core,
  light,
}) {
  const atmosphere = useRef();
  const secondaryLight = useRef();

  const colors = useMemo(
  () => [
    new THREE.Color("#008CFF"),
    new THREE.Color("#9B30FF"),
    new THREE.Color("#00FFB2"),
    new THREE.Color("#FFB800"),
    new THREE.Color("#DCEEFF"),
  ],
  []
);

  const backgrounds = useMemo(
    () => [
      new THREE.Color("#050507"),
      new THREE.Color("#0c0615"),
      new THREE.Color("#031210"),
      new THREE.Color("#140c03"),
      new THREE.Color("#060c15"),
    ],
    []
  );

  const currentColor = useMemo(
    () => new THREE.Color("#168cff"),
    []
  );

  const targetColor = useMemo(
    () => new THREE.Color(),
    []
  );

  const targetBackground = useMemo(
    () => new THREE.Color(),
    []
  );

  const materials = useRef([]);

  useEffect(() => {
    const collected = new Set();

    core.current?.traverse((object) => {
      if (!object.isMesh || !object.material) return;

      const list = Array.isArray(object.material)
        ? object.material
        : [object.material];

      list.forEach((material) => {
        if (
          material.emissive &&
          material.emissiveIntensity > 0
        ) {
          collected.add(material);
        }
      });
    });

    materials.current = [...collected];
  }, [core]);

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(
      progress.current,
      0,
      1
    );

    const scaled = p * (colors.length - 1);

    const index = Math.min(
      Math.floor(scaled),
      colors.length - 2
    );

    const blend = THREE.MathUtils.smoothstep(
      scaled - index,
      0,
      1
    );

    const smooth = 1 - Math.exp(-3 * delta);

    // CALCULATE ENVIRONMENT COLOR

    targetColor
      .copy(colors[index])
      .lerp(colors[index + 1], blend);

    currentColor.lerp(targetColor, smooth);

    // BACKGROUND TRANSITION

    targetBackground
      .copy(backgrounds[index])
      .lerp(backgrounds[index + 1], blend);

    if (state.scene.background?.isColor) {
      state.scene.background.lerp(
        targetBackground,
        smooth
      );
    }

    // PRIMARY LIGHT TRANSITION

    if (light.current) {
      light.current.color.copy(currentColor);
    }

    // SECONDARY ATMOSPHERIC LIGHT

    if (secondaryLight.current) {
      secondaryLight.current.color.copy(
        currentColor
      );

      secondaryLight.current.intensity =
        15 + Math.sin(p * Math.PI) * 15;
    }

    // ENERGY CORE MATERIAL TRANSITION

    materials.current.forEach((material) => {
      material.emissive.lerp(
        currentColor,
        smooth
      );
    });

    // ATMOSPHERIC GLOW

    if (atmosphere.current) {
      atmosphere.current.material.color.copy(
        currentColor
      );

      atmosphere.current.material.opacity =
        0.015 + Math.sin(p * Math.PI) * 0.025;

      atmosphere.current.rotation.y +=
        delta * 0.03;
    }
  });

  return (
    <group>
      <pointLight
        ref={secondaryLight}
        position={[0, 4, -4]}
        intensity={15}
        color="#168cff"
        distance={25}
        decay={2}
      />

      <mesh ref={atmosphere}>
        <sphereGeometry args={[35, 32, 32]} />

        <meshBasicMaterial
          color="#168cff"
          transparent
          opacity={0.015}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}