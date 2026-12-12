import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ParticleUniverse({
  count = 6000,
}) {
  const particles = useRef();
const particleTexture = useMemo(() => {
  const canvas = document.createElement("canvas");

  canvas.width = 128;
  canvas.height = 128;

  const context = canvas.getContext("2d");

  const gradient = context.createRadialGradient(
    64, 64, 0,
    64, 64, 64
  );

  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.15, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.6)");
  gradient.addColorStop(0.65, "rgba(255,255,255,0.15)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);

  return new THREE.CanvasTexture(canvas);
}, []);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#ffffff"),
      new THREE.Color("#6ba8ff"),
      new THREE.Color("#315cff"),
      new THREE.Color("#b8d8ff"),
    ];

    for (let i = 0; i < count; i++) {
      const index = i * 3;

      const radius = 2.5 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[index] =
        radius * Math.sin(phi) * Math.cos(theta);

      positions[index + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

      positions[index + 2] =
        radius * Math.cos(phi);

      const color =
        palette[Math.floor(Math.random() * palette.length)];

      colors[index] = color.r;
      colors[index + 1] = color.g;
      colors[index + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  useFrame((state, delta) => {
  if (!particles.current) return;

  const time = state.clock.elapsedTime;

  const smooth = 1 - Math.exp(-3 * delta);

  // CONTINUOUS PARTICLE ROTATION

  particles.current.rotation.y =
    time * 0.025;

  // INTERACTIVE VERTICAL PARALLAX

  particles.current.rotation.x =
    THREE.MathUtils.lerp(
      particles.current.rotation.x,
      Math.sin(time * 0.15) * 0.08 -
        state.pointer.y * 0.08,
      smooth
    );

  // INTERACTIVE HORIZONTAL PARALLAX

  particles.current.rotation.z =
    THREE.MathUtils.lerp(
      particles.current.rotation.z,
      state.pointer.x * 0.08,
      smooth
    );

  // FLOATING PARTICLE MOVEMENT

  particles.current.position.y =
    Math.sin(time * 0.4) * 0.3;
});

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />

        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
  map={particleTexture}
  size={0.12}
  vertexColors
  transparent
  opacity={0.95}
  alphaTest={0.001}
  sizeAttenuation
  depthWrite={false}
  toneMapped={false}
  blending={THREE.AdditiveBlending}
/>
    </points>
  );
}