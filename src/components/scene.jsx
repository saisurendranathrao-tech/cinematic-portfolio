import { useRef, useEffect } from "react";
import ResourceMonitor from "./ResourceMonitor";
import {
  Canvas,
  useFrame,
} from "@react-three/fiber";

import { Environment } from "@react-three/drei";
import usePageVisibility from "../hooks/usePageVisibility";
import ParticleUniverse from "../universe/ParticleUniverse";
import HyperspaceTunnel from "../universe/HyperspaceTunnel";
import InteractiveUniverse from "../universe/InteractiveUniverse";
import HolographicGrid from "../universe/HolographicGrid";
import EnvironmentTransitions from "../universe/EnvironmentTransitions";
import OrbitalStructures from "../universe/OrbitalStructures";
import CinematicAtmosphere from "../universe/CinematicAtmosphere";
import EnergyPulse from "../universe/EnergyPulse";
import CinematicLightRays from "../universe/CinematicLightRays";
import EnergyGlow from "../universe/EnergyGlow";
import EnergyCore from "../universe/EnergyCore";
import AdaptiveResolution from "./AdaptiveResolution";
import AdaptiveEffects from "./AdaptiveEffects";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// ========================================
// DEFAULT RENDERING SETTINGS
// ========================================

const DEFAULT_SETTINGS = {
  pixelRatio: 1.5,
  bloom: true,
  lightRays: true,
  energyPulse: true,
  shadows: false,
  particles: 6000,
  hyperspaceParticles: 2500,
  animationScale: 1,
};

// ========================================
// CINEMATIC WORLD
// ========================================

function World({
  quality,
  settings,
  reducedMotion,
}) {

  const core = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const light = useRef();

  const progress = useRef(0);

  const pointer = useRef({
    x: 0,
    y: 0,
  });

  const isLowQuality = quality === "low";

  // ========================================
  // SCROLL AND POINTER TRACKING
  // ========================================

  useEffect(() => {

    const trigger = ScrollTrigger.create({

      trigger: "#story",

      start: "top top",

      end: "bottom bottom",

      onUpdate: (self) => {

        progress.current = self.progress;

      },

    });

    progress.current = trigger.progress;

    pointer.current.x = 0;
    pointer.current.y = 0;

    const handlePointer = (event) => {

      if (
        reducedMotion ||
        isLowQuality ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      pointer.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointer.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;

    };

    if (!isLowQuality && !reducedMotion) {

      window.addEventListener(
        "pointermove",
        handlePointer
      );

    }

    return () => {

      trigger.kill();

      window.removeEventListener(
        "pointermove",
        handlePointer
      );

    };

  }, [isLowQuality, reducedMotion]);

  // ========================================
  // FRAME ANIMATION
  // ========================================

  useFrame((state, delta) => {

    if (
      !core.current ||
      reducedMotion
    ) {
      return;
    }

    const p = progress.current;

    const time = state.clock.elapsedTime;

    const animationScale =
      settings.animationScale ?? 1;

    const safeDelta = Math.min(delta, 0.1);

    const smooth =
      1 - Math.exp(-4 * safeDelta);

    // ========================================
    // ENERGY CORE ROTATION
    // ========================================

    core.current.rotation.x =
      THREE.MathUtils.lerp(

        core.current.rotation.x,

        p * Math.PI * 2 +
        time * 0.1 * animationScale,

        smooth

      );

    core.current.rotation.y =
      THREE.MathUtils.lerp(

        core.current.rotation.y,

        p * Math.PI * 4 +
        time * 0.15 * animationScale,

        smooth

      );

    // ========================================
    // ENERGY CORE POSITION
    // ========================================

    const targetX =

      Math.cos(p * Math.PI * 3) *
      (isLowQuality ? 0.7 : 1.6) +

      pointer.current.x * 0.55;

    const targetY =

      Math.sin(p * Math.PI * 2) * 0.6 +

      pointer.current.y * 0.4;

    core.current.position.x =
      THREE.MathUtils.lerp(

        core.current.position.x,

        targetX,

        smooth

      );

    core.current.position.y =
      THREE.MathUtils.lerp(

        core.current.position.y,

        targetY,

        smooth

      );

    // ========================================
    // OPTIMIZED OBJECT SCALING
    // ========================================

    const targetScale =

      1 + Math.sin(p * Math.PI) * 0.4;

    const nextScale = THREE.MathUtils.lerp(

      core.current.scale.x,

      targetScale,

      smooth

    );

    core.current.scale.setScalar(nextScale);

    // ========================================
    // ORBITING RINGS
    // ========================================

    if (ring1.current) {

      ring1.current.rotation.z +=

        safeDelta * 0.2 * animationScale;

      ring1.current.rotation.x =
        p * Math.PI;

    }

    if (ring2.current) {

      ring2.current.rotation.y +=

        safeDelta * 0.15 * animationScale;

      ring2.current.rotation.z =
        p * Math.PI * 2;

    }

    // ========================================
    // CAMERA PARALLAX
    // ========================================

    const cameraTargetX =

      Math.sin(p * Math.PI * 2) *
      (isLowQuality ? 0.5 : 1.5) +

      pointer.current.x * 0.45;

    const cameraTargetY =

      Math.sin(p * Math.PI) * 0.8 +

      pointer.current.y * 0.3;

    const cameraTargetZ =

      7 - Math.sin(p * Math.PI) * 1.5;

    state.camera.position.x =
      THREE.MathUtils.lerp(

        state.camera.position.x,

        cameraTargetX,

        smooth

      );

    state.camera.position.y =
      THREE.MathUtils.lerp(

        state.camera.position.y,

        cameraTargetY,

        smooth

      );

    state.camera.position.z =
      THREE.MathUtils.lerp(

        state.camera.position.z,

        cameraTargetZ,

        smooth

      );

    state.camera.lookAt(0, 0, 0);

    // ========================================
    // DYNAMIC LIGHTING
    // ========================================

    if (light.current) {

      light.current.intensity =

        35 + Math.sin(p * Math.PI) * 25;

    }

  });

  return (

    <>

      {/* GLOBAL LIGHTING */}

      <ambientLight intensity={0.5} />

      <directionalLight

        position={[5, 5, 5]}

        intensity={3}

      />

      <pointLight

        name="primaryEnergyLight"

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

      {/* ADAPTIVE PARTICLE UNIVERSE */}

      <ParticleUniverse

        count={settings.particles}

      />

      {/* ADAPTIVE HYPERSPACE TUNNEL */}

      <HyperspaceTunnel

        count={settings.hyperspaceParticles}

      />

      {/* HOLOGRAPHIC GRID */}

      <HolographicGrid />

      {/* MAIN ENERGY CORE */}

      <group

        ref={core}

        position={
          isLowQuality
            ? [0.7, 0, 0]
            : [1.6, 0, 0]
        }

      >

        <EnergyCore />

        {/* ENERGY GLOW */}

        {!isLowQuality && (

          <EnergyGlow />

        )}

        {/* ENERGY PULSE */}

        {settings.energyPulse &&
          !reducedMotion && (

            <EnergyPulse />

          )}

        {/* CINEMATIC LIGHT RAYS */}

        {settings.lightRays &&
          !reducedMotion && (

            <CinematicLightRays />

          )}

        {/* ORBITAL STRUCTURES */}

        {!isLowQuality && (

          <OrbitalStructures />

        )}

        {/* FIRST ORBITING RING */}

        <mesh ref={ring1}>

          <torusGeometry

            args={[

              2,

              0.012,

              isLowQuality ? 8 : 16,

              isLowQuality ? 48 : 128,

            ]}

          />

          <meshBasicMaterial

            color="#5e91ff"

          />

        </mesh>

        {/* SECOND ORBITING RING */}

        <mesh

          ref={ring2}

          rotation={[Math.PI / 3, 0, 0]}

        >

          <torusGeometry

            args={[

              2.25,

              0.008,

              isLowQuality ? 8 : 16,

              isLowQuality ? 48 : 128,

            ]}

          />

          <meshBasicMaterial

            color="#adbdff"

          />

        </mesh>

      </group>

      {/* ENVIRONMENT TRANSITIONS */}

      <EnvironmentTransitions

        progress={progress}

        core={core}

        light={light}

      />

      {/* CINEMATIC ATMOSPHERE */}

      {!isLowQuality && !reducedMotion && (

        <CinematicAtmosphere />

      )}

      {/* INTERACTIVE UNIVERSE */}

      {!isLowQuality && !reducedMotion && (

        <InteractiveUniverse />

      )}

      {/* ENVIRONMENT LIGHTING */}

      <Environment preset="city" />

      {/* ADAPTIVE POST-PROCESSING */}

      <AdaptiveEffects

        quality={quality}

        settings={settings}

      />

    </>

  );

}

// ========================================
// MAIN SCENE
// ========================================

export default function Scene({

  quality = "high",

  settings = DEFAULT_SETTINGS,

  reducedMotion = false,

}) {
  const isVisible = usePageVisibility();
  const renderSettings = {

    ...DEFAULT_SETTINGS,

    ...settings,

  };

  return (

    <div

      className="scene"

      aria-hidden="true"

    >

      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={renderSettings.pixelRatio}

        shadows={renderSettings.shadows}

        camera={{

          position: [0, 0, 7],

          fov: 50,

          near: 0.1,

          far: 100,

        }}

        gl={{

          antialias: quality !== "low",

          alpha: true,

          powerPreference:

            quality === "low"

              ? "low-power"

              : "high-performance",

        }}

      >

        <color

          attach="background"

          args={["#050507"]}

        />
{import.meta.env.DEV && <ResourceMonitor />}
<AdaptiveResolution
  maxDpr={renderSettings.pixelRatio}
  minDpr={0.75}
  enabled={!reducedMotion}
/>
        <World

          quality={quality}

          settings={renderSettings}

          reducedMotion={reducedMotion}

        />

      </Canvas>

    </div>

  );

}