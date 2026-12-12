import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CinematicAtmosphere() {
  const atmosphere = useRef();
  const fog = useRef();
  const material = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: {
        value: new THREE.Color("#168cff"),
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

    // ATMOSPHERIC ROTATION

    if (atmosphere.current) {
      atmosphere.current.rotation.y += delta * 0.015;

      atmosphere.current.rotation.x =
        Math.sin(time * 0.1) * 0.08;
    }

    // ANIMATED ATMOSPHERIC CLOUDS

    if (material.current) {
      material.current.uniforms.uTime.value = time;

      const primaryLight = state.scene.getObjectByName(
        "primaryEnergyLight"
      );

      if (primaryLight) {
        material.current.uniforms.uColor.value.lerp(
          primaryLight.color,
          1 - Math.exp(-3 * delta)
        );
      }
    }

    // SCROLL-RESPONSIVE FOG

    if (fog.current) {
      fog.current.density =
        0.012 + Math.sin(progress * Math.PI) * 0.018;

      if (state.scene.background?.isColor) {
        fog.current.color.lerp(
          state.scene.background,
          1 - Math.exp(-3 * delta)
        );
      }
    }
  });

  return (
    <>
      <fogExp2
        ref={fog}
        attach="fog"
        args={["#050507", 0.012]}
      />

      <mesh ref={atmosphere}>
        <sphereGeometry args={[45, 48, 48]} />

        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}

          vertexShader={`
            varying vec3 vPosition;

            void main() {
              vPosition = position;

              gl_Position =
                projectionMatrix *
                modelViewMatrix *
                vec4(position, 1.0);
            }
          `}

          fragmentShader={`
            uniform float uTime;
            uniform vec3 uColor;

            varying vec3 vPosition;

            void main() {
              vec3 p = normalize(vPosition);

              float wave1 = sin(
                p.x * 8.0 +
                p.y * 5.0 +
                uTime * 0.15
              );

              float wave2 = cos(
                p.z * 10.0 -
                p.y * 4.0 -
                uTime * 0.1
              );

              float cloud =
                wave1 * wave2 * 0.5 + 0.5;

              cloud = pow(cloud, 4.0);

              float alpha = cloud * 0.065;

              gl_FragColor = vec4(
                uColor,
                alpha
              );
            }
          `}
        />
      </mesh>
    </>
  );
}