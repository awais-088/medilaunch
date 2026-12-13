"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

function MedicalCore() {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.13;
      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={1.5} />

      <directionalLight position={[3, 4, 5]} intensity={2.5} color="#ffffff" />

      <pointLight position={[-3, 2, 2]} intensity={12} color="#51e5d0" />

      <pointLight position={[3, -2, -2]} intensity={8} color="#168fbc" />

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
          {/* MAIN MEDICAL SPHERE */}
          <mesh>
            <icosahedronGeometry args={[1.05, 5]} />

            <MeshDistortMaterial
              color="#16b8a6"
              emissive="#087d80"
              emissiveIntensity={0.45}
              roughness={0.18}
              metalness={0.35}
              distort={0.22}
              speed={1.6}
            />
          </mesh>
        </Float>

        {/* ORBITAL RINGS */}
        <group ref={ringRef}>
          <mesh rotation={[1.15, 0.2, 0]}>
            <torusGeometry args={[1.48, 0.012, 12, 160]} />
            <meshBasicMaterial color="#54e8d4" transparent opacity={0.8} />
          </mesh>

          <mesh rotation={[0.75, 0.5, 0.4]}>
            <torusGeometry args={[1.7, 0.008, 12, 160]} />
            <meshBasicMaterial color="#68b9f0" transparent opacity={0.55} />
          </mesh>

          <mesh rotation={[1.5, 0.1, 0.8]}>
            <torusGeometry args={[1.9, 0.006, 12, 160]} />
            <meshBasicMaterial color="#16b8a6" transparent opacity={0.4} />
          </mesh>
        </group>
      </group>

      {/* FLOATING PARTICLES */}
      <Sparkles
        count={55}
        scale={4.5}
        size={2}
        speed={0.3}
        opacity={0.65}
        color="#66eadb"
      />
    </>
  );
}

export default function MedicalScene({ className }) {
  return (
    <div className={className} aria-label="Animated 3D medical visual">
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
      >
        <MedicalCore />
      </Canvas>
    </div>
  );
}
