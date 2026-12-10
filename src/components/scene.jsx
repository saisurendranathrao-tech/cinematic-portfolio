import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
  MeshDistortMaterial,
  Environment,
  Stars,
} from "@react-three/drei";

import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

function World() {
  const core = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const light = useRef();

  const progress = useRef(0);

  const pointer = useRef({ x: 0, y: 0 });

  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const trigger = ScrollTrigger.create({
      trigger: "#story",
      start: "top top",
      end: "bottom bottom",

      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });

    const handlePointer = (event) => {
      pointer.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointer.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("pointermove", handlePointer);

    return () => {
      trigger.kill();

      window.removeEventListener(
        "pointermove",
        handlePointer
      );
    };
  }, []);

  useFrame((state, delta) => {
    if (!core.current || reducedMotion.current) return;

    const p = progress.current;
    const time = state.clock.elapsedTime;

    // Frame-rate independent smoothing

    const smooth = 1 - Math.exp(-4 * delta);

    // SCROLL-CONTROLLED OBJECT ROTATION

    core.current.rotation.x = THREE.MathUtils.lerp(
      core.current.rotation.x,
      p * Math.PI * 2 + time * 0.1,
      smooth
    );

    core.current.rotation.y = THREE.MathUtils.lerp(
      core.current.rotation.y,
      p * Math.PI * 4 + time * 0.15,
      smooth
    );

    // SCROLL-CONTROLLED OBJECT POSITION

    const targetX =
      Math.cos(p * Math.PI * 3) * 1.6 +
      pointer.current.x * 0.15;

    const targetY =
      Math.sin(p * Math.PI * 2) * 0.6 +
      pointer.current.y * 0.15;

    core.current.position.x = THREE.MathUtils.lerp(
      core.current.position.x,
      targetX,
      smooth
    );

    core.current.position.y = THREE.MathUtils.lerp(
      core.current.position.y,
      targetY,
      smooth
    );

    // OBJECT SCALING

    const targetScale =
      1 + Math.sin(p * Math.PI) * 0.4;

    core.current.scale.lerp(
      new THREE.Vector3(
        targetScale,
        targetScale,
        targetScale
      ),
      smooth
    );

    // ORBITING RINGS

    ring1.current.rotation.z += delta * 0.2;
    ring1.current.rotation.x = p * Math.PI;

    ring2.current.rotation.y += delta * 0.15;
    ring2.current.rotation.z = p * Math.PI * 2;

    // CAMERA MOVEMENT

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      Math.sin(p * Math.PI * 2) * 1.5,
      smooth
    );

    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      Math.sin(p * Math.PI) * 0.8,
      smooth
    );

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      7 - Math.sin(p * Math.PI) * 1.5,
      smooth
    );

    state.camera.lookAt(0, 0, 0);

    // DYNAMIC LIGHTING

    light.current.color.setHSL(
      0.58 + p * 0.2,
      0.9,
      0.6
    );

    light.current.intensity =
      35 + Math.sin(p * Math.PI) * 25;
  });

  return (
    <>
      <ambientLight intensity={0.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <pointLight
        ref={light}
        position={[-4, 2, 3]}
        intensity={35}
        color="#3478ff"
      />

      <pointLight
        position={[4, -3, -2]}
        intensity={30}
        color="#793cff"
      />

      <Stars
        radius={70}
        depth={40}
        count={2500}
        factor={3}
        saturation={0}
        fade
        speed={0}
      />

      {/* MAIN METALLIC OBJECT */}

      <group ref={core} position={[1.6, 0, 0]}>
        <mesh>
          <torusKnotGeometry
            args={[1.15, 0.35, 256, 64]}
          />

          <MeshDistortMaterial
            color="#b6c4e0"
            metalness={1}
            roughness={0.15}
            distort={0.2}
            speed={0}
          />
        </mesh>

        {/* FIRST ORBITING RING */}

        <mesh ref={ring1}>
          <torusGeometry
            args={[2, 0.012, 16, 128]}
          />

          <meshBasicMaterial color="#5e91ff" />
        </mesh>

        {/* SECOND ORBITING RING */}

        <mesh
          ref={ring2}
          rotation={[Math.PI / 3, 0, 0]}
        >
          <torusGeometry
            args={[2.25, 0.008, 16, 128]}
          />

          <meshBasicMaterial color="#adbdff" />
        </mesh>
      </group>

      <Environment preset="city" />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.7}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
      >
        <color
          attach="background"
          args={["#050507"]}
        />

        <World />
      </Canvas>
    </div>
  );
}