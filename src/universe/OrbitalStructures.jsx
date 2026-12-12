import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Trail } from "@react-three/drei";

function Satellite({
  radius = 2.4,
  speed = 0.5,
  tilt = 0,
  offset = 0,
  color = "#65baff",
}) {
  const orbit = useRef();
  const satellite = useRef();

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (orbit.current) {
      orbit.current.rotation.z =
        time * speed + offset;
    }

    if (satellite.current) {
      satellite.current.rotation.x += delta;
      satellite.current.rotation.y += delta * 0.7;
    }
  });

  return (
    <group rotation={[tilt, tilt * 0.5, 0]}>
      <group ref={orbit}>
        <group position={[radius, 0, 0]}>

          <Trail
            width={0.12}
            length={5}
            color={color}
            attenuation={(t) => t * t}
          >
            <group ref={satellite}>

              {/* SATELLITE METALLIC BODY */}

              <mesh>
                <octahedronGeometry args={[0.13, 0]} />

                <meshStandardMaterial
                  color="#c7dcff"
                  metalness={0.95}
                  roughness={0.15}
                />
              </mesh>

              {/* GLOWING SATELLITE CORE */}

              <mesh>
                <sphereGeometry args={[0.085, 16, 16]} />

                <meshBasicMaterial
                  color={color}
                  toneMapped={false}
                />
              </mesh>

              {/* SATELLITE ENERGY RING */}

              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry
                  args={[0.19, 0.012, 8, 48]}
                />

                <meshBasicMaterial
                  color={color}
                  toneMapped={false}
                />
              </mesh>

            </group>
          </Trail>

        </group>
      </group>
    </group>
  );
}

function MechanicalRing({
  radius = 2.3,
  segments = 12,
  speed = 0.2,
  rotation = [0, 0, 0],
}) {
  const ring = useRef();

  useFrame((state, delta) => {
    if (ring.current) {
      ring.current.rotation.z += delta * speed;
    }
  });

  return (
    <group rotation={rotation}>
      <group ref={ring}>

        {Array.from({ length: segments }, (_, i) => {
          const angle =
            (i / segments) * Math.PI * 2;

          return (
            <group
              key={i}
              rotation={[0, 0, angle]}
            >

              {/* METALLIC RING SEGMENT */}

              <mesh>
                <torusGeometry
                  args={[
                    radius,
                    0.035,
                    8,
                    32,
                    (Math.PI * 2) / segments * 0.65,
                  ]}
                />

                <meshStandardMaterial
                  color="#8ba6cc"
                  metalness={1}
                  roughness={0.18}
                />
              </mesh>

              {/* GLOWING ENERGY NODE */}

              <mesh position={[radius, 0, 0]}>
                <sphereGeometry args={[0.045, 12, 12]} />

                <meshBasicMaterial
                  color="#399cff"
                  toneMapped={false}
                />
              </mesh>

            </group>
          );
        })}

      </group>
    </group>
  );
}

export default function OrbitalStructures() {
  return (
    <group>

      {/* FIRST SATELLITE */}

      <Satellite
        radius={2.35}
        speed={0.65}
        tilt={0.5}
        offset={0}
        color="#65baff"
      />

      {/* SECOND SATELLITE */}

      <Satellite
        radius={2.6}
        speed={-0.45}
        tilt={1.4}
        offset={2}
        color="#ffffff"
      />

      {/* THIRD SATELLITE */}

      <Satellite
        radius={2.8}
        speed={0.35}
        tilt={2.2}
        offset={4}
        color="#527dff"
      />

      {/* FIRST MECHANICAL RING */}

      <MechanicalRing
        radius={2.3}
        segments={12}
        speed={0.18}
        rotation={[0.6, 0.3, 0]}
      />

      {/* SECOND MECHANICAL RING */}

      <MechanicalRing
        radius={2.65}
        segments={16}
        speed={-0.12}
        rotation={[1.4, 0.7, 0]}
      />

    </group>
  );
}