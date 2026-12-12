import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function EnergyCore() {
  const core = useRef();
  const shell = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  const group = useRef();
  const light = useRef();

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (group.current) {
      group.current.position.y =
        Math.sin(time * 0.8) * 0.12;
    }

    if (core.current) {
      core.current.rotation.y += delta * 0.5;
      core.current.rotation.x += delta * 0.2;

      const pulse = 1 + Math.sin(time * 2) * 0.06;
      core.current.scale.setScalar(pulse);
    }

    if (shell.current) {
      shell.current.rotation.y -= delta * 0.25;
      shell.current.rotation.z += delta * 0.15;
    }

    if (ring1.current) {
      ring1.current.rotation.x += delta * 0.4;
      ring1.current.rotation.y += delta * 0.2;
    }

    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.35;
      ring2.current.rotation.z += delta * 0.2;
    }

    if (ring3.current) {
      ring3.current.rotation.z += delta * 0.3;
      ring3.current.rotation.x -= delta * 0.15;
    }

    if (light.current) {
      light.current.intensity =
        4 + Math.sin(time * 2) * 1.5;
    }
  });

  return (
    <group ref={group}>

      {/* Central glowing energy sphere */}

      <mesh ref={core}>
        <icosahedronGeometry args={[0.65, 4]} />

        <meshStandardMaterial
          color="#65baff"
          emissive="#168cff"
          emissiveIntensity={3}
          metalness={0.4}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Outer metallic structure */}

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.05, 1]} />

        <meshStandardMaterial
          color="#a9d8ff"
          emissive="#126aff"
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.15}
          wireframe
        />
      </mesh>

      {/* Transparent energy shield */}

      <mesh>
        <sphereGeometry args={[1.25, 48, 48]} />

        <meshBasicMaterial
          color="#267dff"
          transparent
          opacity={0.055}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital Ring 1 */}

      <mesh ref={ring1} rotation={[0.8, 0, 0]}>
        <torusGeometry args={[1.5, 0.035, 16, 128]} />

        <meshStandardMaterial
          color="#a9d8ff"
          emissive="#168cff"
          emissiveIntensity={2}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* Orbital Ring 2 */}

      <mesh ref={ring2} rotation={[0, 1.2, 0.5]}>
        <torusGeometry args={[1.75, 0.025, 16, 128]} />

        <meshStandardMaterial
          color="#ffffff"
          emissive="#438aff"
          emissiveIntensity={1.5}
          metalness={1}
          roughness={0.1}
        />
      </mesh>

      {/* Orbital Ring 3 */}

      <mesh ref={ring3} rotation={[1.5, 0.5, 0]}>
        <torusGeometry args={[2, 0.018, 16, 128]} />

        <meshStandardMaterial
          color="#478dff"
          emissive="#246dff"
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Pulsating energy light */}

      <pointLight
        ref={light}
        color="#329dff"
        intensity={4}
        distance={10}
        decay={2}
      />

    </group>
  );
}