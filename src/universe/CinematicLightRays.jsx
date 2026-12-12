import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;

  varying vec2 vUv;

  void main() {

    vec2 uv = vUv - 0.5;

    float distanceFromCenter = length(uv);

    float angle = atan(uv.y, uv.x);

    float rays = sin(
      angle * 12.0 +
      uTime * 0.15
    );

    rays = pow(
      max(rays, 0.0),
      6.0
    );

    float falloff = exp(
      -distanceFromCenter * 5.0
    );

    float edgeFade =
      1.0 - smoothstep(
        0.25,
        0.5,
        distanceFromCenter
      );

    float pulse =
      0.8 + sin(uTime * 0.8) * 0.2;

    float intensity =
      rays * falloff * pulse * edgeFade;

    vec3 blue = vec3(
      0.0, 0.45, 1.0
    );

    vec3 purple = vec3(
      0.45, 0.05, 1.0
    );

    vec3 color = mix(
      blue,
      purple,
      sin(angle * 3.0 + uTime * 0.2)
      * 0.5 + 0.5
    );

    gl_FragColor = vec4(
      color,
      intensity * 0.4
    );
  }
`;

export default function CinematicLightRays() {

  const mesh = useRef();
  const material = useRef();

  const reducedMotion = useMemo(
    () =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches,
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: {
        value: 0,
      },
    }),
    []
  );

  useFrame(({ clock, camera }) => {

    if (mesh.current) {

      mesh.current.quaternion.copy(
        camera.quaternion
      );

    }

    if (material.current && !reducedMotion) {

      material.current.uniforms.uTime.value =
        clock.elapsedTime;

    }

  });

  return (

    <mesh ref={mesh}>

      <planeGeometry args={[24, 24]} />

      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        toneMapped={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />

    </mesh>

  );
}