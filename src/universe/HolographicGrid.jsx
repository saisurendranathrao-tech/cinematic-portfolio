import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function HolographicGrid() {
  const grid = useRef();
  const material = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: {
        value: new THREE.Color("#258cff"),
      },
    }),
    []
  );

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
      0.08,
      0.3
    );

    const fadeOut =
      1 -
      THREE.MathUtils.smoothstep(
        progress,
        0.85,
        1
      );

    if (material.current) {
      material.current.uniforms.uTime.value = time;

      material.current.uniforms.uOpacity.value =
        THREE.MathUtils.damp(
          material.current.uniforms.uOpacity.value,
          fadeIn * fadeOut * 0.65,
          4,
          delta
        );
    }
  });

  return (
    <mesh
      ref={grid}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -3, -15]}
    >
      <planeGeometry args={[100, 100, 100, 100]} />

      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          uniform float uTime;

          varying vec2 vPosition;

          void main() {
            vec3 pos = position;

            float wave =
              sin(pos.x * 0.35 + uTime * 0.8) *
              cos(pos.y * 0.25 - uTime * 0.5);

            pos.z += wave * 0.35;

            vPosition = position.xy;

            gl_Position =
              projectionMatrix *
              modelViewMatrix *
              vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uColor;

          varying vec2 vPosition;

          void main() {
            vec2 coordinates = vPosition;

            coordinates.y -= uTime * 1.5;

            vec2 gridPosition =
              coordinates * 0.65;

            vec2 gridLines =
              abs(fract(gridPosition - 0.5) - 0.5)
              / max(fwidth(gridPosition), vec2(0.0001));

            float line =
              1.0 - min(
                min(gridLines.x, gridLines.y),
                1.0
              );

            float distanceFade =
              1.0 - smoothstep(
                5.0,
                48.0,
                length(vPosition)
              );

            float pulse =
              0.65 +
              sin(vPosition.y * 0.4 + uTime * 2.0)
              * 0.35;

            float alpha =
              line *
              distanceFade *
              pulse *
              uOpacity;

            gl_FragColor =
              vec4(uColor * 1.5, alpha);
          }
        `}
      />
    </mesh>
  );
}