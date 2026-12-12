import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function EnergyPulse() {
  const rings = useRef([]);

  const ringCount = 4;
  const duration = 6;

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    rings.current.forEach((ring, index) => {
      if (!ring) return;

      const progress =
        ((time + index * (duration / ringCount)) %
          duration) /
        duration;

      const scale = 1 + progress * 7;

      ring.scale.setScalar(scale);

      ring.material.opacity =
        Math.sin(progress * Math.PI) * 0.35;
    });
  });

  return (
    <group>
      {Array.from({ length: ringCount }, (_, index) => (
        <mesh
          key={index}
          ref={(element) => {
            rings.current[index] = element;
          }}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.98, 1, 96]} />

          <meshBasicMaterial
            color="#00d9ff"
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
            side={2}
          />
        </mesh>
      ))}
    </group>
  );
}
