import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";

interface SceneProps {
  theme: "light" | "dark";
}

function OrbitingShapes({ theme }: SceneProps) {
  const groupRef = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const innerCore = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const ringTwo = useRef<Mesh>(null);
  const satellite = useRef<Mesh>(null);

  const primaryColor = theme === "dark" ? "#c5e02e" : "#05396a";
  const secondaryColor = theme === "dark" ? "#23d143" : "#56a8e8";
  const accentColor = theme === "dark" ? "#ff9d72" : "#0ea5e9";

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.3;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.06;
    }

    if (core.current) {
      core.current.rotation.y += delta * 0.22;
      core.current.rotation.x += delta * 0.1;
      core.current.position.y = Math.sin(t * 0.7) * 0.07;
    }

    if (innerCore.current) {
      innerCore.current.rotation.y -= delta * 0.32;
      innerCore.current.rotation.z += delta * 0.15;
    }

    if (ring.current) {
      ring.current.rotation.x = 1.15 + Math.sin(t * 0.35) * 0.08;
      ring.current.rotation.z += delta * 0.16;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.y = 0.7 + Math.cos(t * 0.28) * 0.08;
      ringTwo.current.rotation.z -= delta * 0.12;
    }

    if (satellite.current) {
      const orbit = t * 0.55;
      satellite.current.position.set(
        Math.cos(orbit) * 1.55,
        Math.sin(orbit * 1.4) * 0.44,
        Math.sin(orbit) * 0.85
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.92, 4]} />
        <meshStandardMaterial
          color={primaryColor}
          roughness={0.22}
          metalness={0.65}
          wireframe
        />
      </mesh>
      <mesh ref={innerCore}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={secondaryColor}
          emissive={primaryColor}
          emissiveIntensity={0.22}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>
      <mesh ref={ring} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[1.32, 0.014, 10, 120]} />
        <meshBasicMaterial color={primaryColor} transparent opacity={0.45} />
      </mesh>
      <mesh ref={ringTwo} rotation={[-0.75, 0.45, 0.2]}>
        <torusGeometry args={[1.55, 0.008, 8, 120]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.32} />
      </mesh>
      <mesh ref={satellite} position={[1.55, 0, 0]}>
        <icosahedronGeometry args={[0.11, 1]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.45}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

export default function Scene({ theme }: SceneProps) {
  return (
    <div className="hero-3d-stage" aria-hidden="true">
      <div className="hero-3d-badge">
        <span className="hero-3d-dot" />
        <span>INTERACTIVE 3D · THREE.JS</span>
      </div>
      <div className="hero-3d-canvas">
        <Canvas
          camera={{ position: [0, 0, 4.6], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={1.5} />
          <pointLight
            position={[3, 3, 4]}
            intensity={28}
            color={theme === "dark" ? "#d3ff72" : "#7dd3fc"}
          />
          <pointLight
            position={[-3, -2, 3]}
            intensity={14}
            color={theme === "dark" ? "#23d143" : "#05396a"}
          />
          <OrbitingShapes theme={theme} />
        </Canvas>
      </div>
      <div className="hero-3d-footer">
        <span>WEB · MOBILE · DATA</span>
        <span>MOVE CURSOR TO ORBIT</span>
      </div>
    </div>
  );
}
