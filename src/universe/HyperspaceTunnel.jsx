import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function HyperspaceTunnel({
  count = 2500,
}) {
  const tunnel = useRef();
  const material = useRef();
  const rings = useRef();

  // CIRCULAR GLOWING PARTICLE TEXTURE

  const particleTexture = useMemo(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 128;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createRadialGradient(
      64, 64, 0,
      64, 64, 64
    );

    gradient.addColorStop(
      0,
      "rgba(255,255,255,1)"
    );

    gradient.addColorStop(
      0.25,
      "rgba(255,255,255,0.8)"
    );

    gradient.addColorStop(
      0.6,
      "rgba(255,255,255,0.2)"
    );

    gradient.addColorStop(
      1,
      "rgba(255,255,255,0)"
    );

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);

    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => {
    return () => particleTexture.dispose();
  }, [particleTexture]);

  // GENERATE TUNNEL PARTICLES

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 6;

      array[i * 3] = Math.cos(angle) * radius;

      array[i * 3 + 1] = Math.sin(angle) * radius;

      array[i * 3 + 2] = -Math.random() * 80;
    }

    return array;
  }, [count]);

  // ANIMATION ENGINE

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight -
        window.innerHeight
    );

    const progress = THREE.MathUtils.clamp(
      window.scrollY / maxScroll,
      0,
      1
    );

    const fadeIn = THREE.MathUtils.smoothstep(
      progress,
      0.12,
      0.35
    );

    const fadeOut =
      1 -
      THREE.MathUtils.smoothstep(
        progress,
        0.7,
        0.95
      );

    const visibility = fadeIn * fadeOut;

    // MOVE PARTICLES FORWARD

    if (tunnel.current) {
      const attribute =
        tunnel.current.geometry.attributes.position;

      const array = attribute.array;

      for (let i = 0; i < count; i++) {
        const index = i * 3 + 2;

        array[index] +=
          delta * (8 + progress * 20);

        if (array[index] > 10) {
          array[index] -= 90;
        }
      }

      attribute.needsUpdate = true;

      tunnel.current.rotation.z = time * 0.025;
    }

    // PARTICLE VISIBILITY

    if (material.current) {
      material.current.opacity =
        visibility * 0.85;
    }

    // ANIMATE TUNNEL RINGS

    if (rings.current) {
      rings.current.rotation.z = time * 0.04;

      rings.current.children.forEach((ring) => {
        ring.position.z += delta * 5;

        if (ring.position.z > 10) {
          ring.position.z -= 84;
        }

        ring.material.opacity =
          visibility * 0.18;
      });
    }
  });

  return (
    <group>

      {/* HYPERSPACE PARTICLES */}

      <points ref={tunnel} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          ref={material}
          map={particleTexture}
          color="#70baff"
          size={0.12}
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* GLOWING TUNNEL RINGS */}

      <group ref={rings}>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh
            key={i}
            position={[0, 0, -i * 7]}
          >
            <torusGeometry
              args={[6, 0.015, 8, 100]}
            />

            <meshBasicMaterial
              color="#267dff"
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

    </group>
  );
}