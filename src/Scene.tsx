import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

function OrbitingShapes() {
  const core = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const satellite = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.18;
      core.current.rotation.x += delta * 0.08;
      core.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.08;
    }

    if (ring.current) {
      ring.current.rotation.x = 1.15 + Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
      ring.current.rotation.z += delta * 0.12;
    }

    if (satellite.current) {
      const orbit = state.clock.elapsedTime * 0.38;
      satellite.current.position.set(
        Math.cos(orbit) * 1.55,
        Math.sin(orbit * 1.4) * 0.42,
        Math.sin(orbit) * 0.8,
      );
    }

  });

  return (
    <group>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.93, 5]} />
        <meshStandardMaterial
          color="#bdea21"
          roughness={0.24}
          metalness={0.62}
          wireframe
        />
      </mesh>
      <mesh ref={ring} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[1.3, 0.012, 8, 120]} />
        <meshBasicMaterial color="#a9d531" transparent opacity={0.38} />
      </mesh>
      <mesh ref={satellite} position={[1.55, 0, 0]}>
        <icosahedronGeometry args={[0.11, 1]} />
        <meshStandardMaterial
          color="#ff9d72"
          emissive="#ff5833"
          emissiveIntensity={0.55}
          roughness={0.26}
        />
      </mesh>
      <mesh position={[-1.52, -0.55, 0.35]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color="#a6b8ff" />
      </mesh>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__label">
        <span>IDEAS IN ORBIT</span>
        <span>01 — 03</span>
      </div>
      <Canvas
        camera={{ position: [0, 0, 4.7], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.4} />
        <pointLight position={[3, 3, 4]} intensity={28} color="#d3ff72" />
        <pointLight position={[-3, -2, 3]} intensity={12} color="#929eff" />
        <OrbitingShapes />
      </Canvas>
      <div className="hero-art__caption">CURIOUS BY DEFAULT</div>
    </div>
  );
}
