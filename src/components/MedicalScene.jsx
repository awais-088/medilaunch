"use client";

import { useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";

// =========================================
// SPECIALTY 3D MODELS
// =========================================

function DentalScannerModel() {
  const sceneRef = useRef(null);
  const mirrorRef = useRef(null);
  const wireToothRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (sceneRef.current) {
      sceneRef.current.rotation.y = Math.sin(t * 0.35) * 0.07;
    }

    if (mirrorRef.current) {
      mirrorRef.current.rotation.z = Math.sin(t * 0.8) * 0.08;
      mirrorRef.current.position.y = 0.02 + Math.sin(t) * 0.045;
    }

    if (wireToothRef.current) {
      wireToothRef.current.rotation.y = Math.sin(t * 0.5) * 0.12;
    }
  });

  const toothMaterial = (
    <meshPhysicalMaterial
      color="#c8b8ff"
      roughness={0.12}
      metalness={0.12}
      clearcoat={1}
      clearcoatRoughness={0.04}
      emissive="#5428e8"
      emissiveIntensity={0.35}
    />
  );

  return (
    <group ref={sceneRef} scale={0.88}>
      {/* MAIN GLOWING TOOTH */}
      <group position={[-1.0, 0.0, 0.1]}>
        {/* Crown */}
        <mesh position={[0, 0.25, 0]} scale={[0.68, 0.64, 0.43]}>
          <sphereGeometry args={[1, 64, 64]} />
          {toothMaterial}
        </mesh>

        {/* Crown lobes */}
        <mesh position={[-0.34, 0.43, 0]} scale={[0.34, 0.37, 0.38]}>
          <sphereGeometry args={[1, 48, 48]} />
          {toothMaterial}
        </mesh>

        <mesh position={[0.34, 0.43, 0]} scale={[0.34, 0.37, 0.38]}>
          <sphereGeometry args={[1, 48, 48]} />
          {toothMaterial}
        </mesh>

        {/* Tooth roots */}
        <mesh position={[-0.27, -0.43, 0]} rotation={[0, 0, 0.13]}>
          <coneGeometry args={[0.25, 0.95, 48]} />
          {toothMaterial}
        </mesh>

        <mesh position={[0.27, -0.43, 0]} rotation={[0, 0, -0.13]}>
          <coneGeometry args={[0.25, 0.95, 48]} />
          {toothMaterial}
        </mesh>

        <pointLight
          position={[0, 0.2, 0.8]}
          color="#a58aff"
          intensity={2.5}
          distance={2.8}
        />
      </group>

      {/* DENTAL MIRROR */}
      <group
        ref={mirrorRef}
        position={[0.12, -0.05, 0.25]}
        rotation={[0, 0, 0.3]}
      >
        {/* Mirror handle */}
        <mesh position={[0, -0.48, 0]}>
          <cylinderGeometry args={[0.045, 0.055, 1.55, 32]} />
          <meshPhysicalMaterial
            color="#c9baff"
            metalness={0.9}
            roughness={0.12}
            clearcoat={1}
            emissive="#5938c9"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Circular mirror frame */}
        <mesh position={[0, 0.47, 0]}>
          <torusGeometry args={[0.31, 0.055, 24, 64]} />
          <meshPhysicalMaterial
            color="#b9a5ff"
            metalness={0.85}
            roughness={0.12}
            clearcoat={1}
            emissive="#6d43ff"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Reflective mirror surface */}
        <mesh position={[0, 0.47, -0.025]}>
          <circleGeometry args={[0.26, 64]} />
          <meshPhysicalMaterial
            color="#d7d0ff"
            metalness={0.9}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* DIGITAL WIREFRAME TOOTH */}
      <group ref={wireToothRef} position={[1.08, 0.0, 0]}>
        <mesh position={[0, 0.25, 0]} scale={[0.63, 0.62, 0.42]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color="#368aff"
            wireframe
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh position={[-0.3, -0.42, 0]} rotation={[0, 0, 0.13]}>
          <coneGeometry args={[0.24, 0.95, 24]} />
          <meshBasicMaterial
            color="#368aff"
            wireframe
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh position={[0.3, -0.42, 0]} rotation={[0, 0, -0.13]}>
          <coneGeometry args={[0.24, 0.95, 24]} />
          <meshBasicMaterial
            color="#368aff"
            wireframe
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>

      {/* PURPLE ORBITAL GLOW */}
      <mesh rotation={[1.2, 0.2, 0.25]}>
        <torusGeometry args={[1.95, 0.012, 12, 120]} />
        <meshBasicMaterial color="#9d70ff" transparent opacity={0.8} />
      </mesh>

      <mesh rotation={[0.9, 0.4, -0.2]}>
        <torusGeometry args={[2.15, 0.008, 12, 120]} />
        <meshBasicMaterial color="#416dff" transparent opacity={0.55} />
      </mesh>

      {/* PURPLE LIGHTING */}
      <pointLight
        position={[-1, 1, 2]}
        color="#8b50ff"
        intensity={4}
        distance={5}
      />

      <pointLight
        position={[1.5, 0, 1]}
        color="#247bff"
        intensity={3}
        distance={4}
      />

      <Sparkles
        count={65}
        scale={4.5}
        size={2.5}
        speed={0.4}
        opacity={0.85}
        color="#a98aff"
      />
    </group>
  );
}

function SpecialtyModel({ specialty, color }) {
  const material = (
    <meshStandardMaterial
      color={color}
      metalness={0.3}
      roughness={0.24}
      emissive={color}
      emissiveIntensity={0.22}
    />
  );

  switch (specialty) {
    // HEART — CARDIOLOGY
    case "cardiology":
      return (
        <group scale={1.15}>
          <mesh position={[-0.3, 0.25, 0]}>
            <sphereGeometry args={[0.43, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[0.3, 0.25, 0]}>
            <sphereGeometry args={[0.43, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[0, -0.2, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.68, 1.05, 32]} />
            {material}
          </mesh>

          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.12, 0.1, 0.55, 24]} />
            {material}
          </mesh>
        </group>
      );

    // TOOTH — DENTISTRY

    case "dentistry":
      return <DentalScannerModel />;

    // STOMACH — GASTROENTEROLOGY
    case "gastroenterology":
      return (
        <group scale={1.1}>
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.55, 0.27, 20, 64]} />
            {material}
          </mesh>

          <mesh position={[0.45, -0.25, 0]}>
            <sphereGeometry args={[0.35, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[-0.35, 0.3, 0]}>
            <sphereGeometry args={[0.32, 32, 32]} />
            {material}
          </mesh>
        </group>
      );

    // SKIN CELLS — DERMATOLOGY
    case "dermatology":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.65, 48, 48]} />
            {material}
          </mesh>

          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i / 10) * Math.PI * 2;

            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.95, Math.sin(angle) * 0.95, 0]}
              >
                <sphereGeometry args={[0.19, 24, 24]} />
                <meshStandardMaterial
                  color="#F3B4C9"
                  roughness={0.3}
                  metalness={0.15}
                />
              </mesh>
            );
          })}

          <mesh position={[0, 0, 0.56]}>
            <sphereGeometry args={[0.19, 24, 24]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
        </group>
      );

    // MRI RING — RADIOLOGY
    case "radiology":
      return (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1, 0.22, 24, 80]} />
            {material}
          </mesh>

          <mesh>
            <cylinderGeometry args={[0.65, 0.65, 0.5, 48]} />
            <meshStandardMaterial
              color="#E5F8FC"
              transparent
              opacity={0.65}
              metalness={0.4}
            />
          </mesh>

          <mesh position={[0, 0, 0.35]}>
            <sphereGeometry args={[0.28, 32, 32]} />
            {material}
          </mesh>
        </group>
      );

    // BRAIN — NEUROLOGY
    case "neurology":
      return (
        <group>
          {[
            [-0.4, 0.3, 0],
            [0.4, 0.3, 0],
            [-0.5, -0.2, 0],
            [0.5, -0.2, 0],
            [0, 0.65, 0],
            [0, -0.6, 0],
            [0, 0, 0.25],
          ].map((position, i) => (
            <mesh key={i} position={position}>
              <sphereGeometry args={[0.43, 32, 32]} />
              {material}
            </mesh>
          ))}
        </group>
      );

    // PEDIATRICS
    case "pediatrics":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.72, 40, 40]} />
            <MeshDistortMaterial
              color={color}
              distort={0.22}
              speed={2}
              roughness={0.2}
            />
          </mesh>

          {[
            [-0.85, 0.65, 0],
            [0.85, 0.65, 0],
            [-0.85, -0.65, 0],
            [0.85, -0.65, 0],
          ].map((position, i) => (
            <mesh key={i} position={position}>
              <sphereGeometry args={[0.18, 24, 24]} />
              <meshStandardMaterial color="#F6C47A" />
            </mesh>
          ))}
        </group>
      );

    // BONE — ORTHOPEDICS
    case "orthopedics":
      return (
        <group rotation={[0, 0, -0.4]}>
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 1.7, 32]} />
            {material}
          </mesh>

          <mesh position={[0, 0.85, 0]}>
            <sphereGeometry args={[0.4, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[0, -0.85, 0]}>
            <sphereGeometry args={[0.4, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[0.28, 0.85, 0]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            {material}
          </mesh>

          <mesh position={[-0.28, -0.85, 0]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            {material}
          </mesh>
        </group>
      );

    // GYNECOLOGY
    case "gynecology":
      return (
        <group>
          <mesh>
            <torusGeometry args={[0.62, 0.22, 24, 64]} />
            {material}
          </mesh>

          <mesh position={[0, -0.55, 0]}>
            <sphereGeometry args={[0.3, 32, 32]} />
            {material}
          </mesh>

          <mesh position={[-0.7, 0.2, 0]}>
            <sphereGeometry args={[0.22, 24, 24]} />
            {material}
          </mesh>

          <mesh position={[0.7, 0.2, 0]}>
            <sphereGeometry args={[0.22, 24, 24]} />
            {material}
          </mesh>
        </group>
      );

    // EYE — OPHTHALMOLOGY
    case "ophthalmology":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.8, 48, 48]} />
            <meshStandardMaterial color="#F7FBFF" />
          </mesh>

          <mesh position={[0, 0, 0.68]}>
            <sphereGeometry args={[0.42, 40, 40]} />
            <meshStandardMaterial color="#43A9C5" />
          </mesh>

          <mesh position={[0, 0, 1.03]}>
            <sphereGeometry args={[0.19, 32, 32]} />
            <meshStandardMaterial color="#142D46" />
          </mesh>

          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.95, 0.035, 16, 64]} />
            {material}
          </mesh>
        </group>
      );

    // EAR — ENT
    case "ent":
      return (
        <group rotation={[0, 0, 0.3]}>
          <mesh>
            <torusGeometry args={[0.68, 0.23, 24, 64]} />
            {material}
          </mesh>

          <mesh>
            <torusGeometry args={[0.34, 0.12, 20, 48]} />
            <meshStandardMaterial color="#9ADFD7" />
          </mesh>

          <mesh position={[0.1, -0.75, 0]}>
            <cylinderGeometry args={[0.13, 0.09, 0.45, 24]} />
            {material}
          </mesh>
        </group>
      );

    // LUNGS — PULMONOLOGY
    case "pulmonology":
      return (
        <group>
          <mesh position={[-0.48, -0.15, 0]}>
            <sphereGeometry args={[0.53, 40, 40]} />
            {material}
          </mesh>

          <mesh position={[0.48, -0.15, 0]}>
            <sphereGeometry args={[0.53, 40, 40]} />
            {material}
          </mesh>

          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.9, 24]} />
            {material}
          </mesh>

          <mesh position={[-0.22, 0.25, 0]} rotation={[0, 0, -0.5]}>
            <cylinderGeometry args={[0.08, 0.08, 0.65, 20]} />
            {material}
          </mesh>

          <mesh position={[0.22, 0.25, 0]} rotation={[0, 0, 0.5]}>
            <cylinderGeometry args={[0.08, 0.08, 0.65, 20]} />
            {material}
          </mesh>
        </group>
      );

    // UROLOGY
    case "urology":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.55, 40, 40]} />
            {material}
          </mesh>

          <mesh position={[0, -0.65, 0]}>
            <coneGeometry args={[0.28, 0.65, 32]} />
            {material}
          </mesh>

          <mesh position={[0, 0.6, 0]}>
            <torusGeometry args={[0.22, 0.07, 16, 40]} />
            {material}
          </mesh>
        </group>
      );

    // ENDOCRINOLOGY
    case "endocrinology":
      return (
        <group>
          {[
            [-0.55, 0.35, 0],
            [0.55, 0.35, 0],
            [0, -0.35, 0],
            [0, 0.75, 0],
          ].map((position, i) => (
            <mesh key={i} position={position}>
              <sphereGeometry args={[0.34, 32, 32]} />
              {material}
            </mesh>
          ))}
        </group>
      );

    // NEPHROLOGY
    case "nephrology":
      return (
        <group>
          <mesh position={[-0.45, 0, 0]} scale={[0.72, 1, 0.65]}>
            <sphereGeometry args={[0.7, 40, 40]} />
            {material}
          </mesh>

          <mesh position={[0.45, 0, 0]} scale={[0.72, 1, 0.65]}>
            <sphereGeometry args={[0.7, 40, 40]} />
            {material}
          </mesh>

          <mesh>
            <torusGeometry args={[0.32, 0.09, 16, 40]} />
            <meshStandardMaterial color="#E8F6FC" />
          </mesh>
        </group>
      );

    // ONCOLOGY
    case "oncology":
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[0.8, 2]} />
            {material}
          </mesh>

          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;

            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1, Math.sin(angle) * 1, 0]}
              >
                <sphereGeometry args={[0.13, 20, 20]} />
                <meshStandardMaterial color="#F0A6CB" />
              </mesh>
            );
          })}
        </group>
      );

    // PSYCHIATRY
    case "psychiatry":
      return (
        <group>
          {[
            [-0.4, 0.3, 0],
            [0.4, 0.3, 0],
            [-0.45, -0.25, 0],
            [0.45, -0.25, 0],
            [0, 0.7, 0],
            [0, -0.65, 0],
          ].map((position, i) => (
            <mesh key={i} position={position}>
              <sphereGeometry args={[0.4, 32, 32]} />
              {material}
            </mesh>
          ))}
        </group>
      );

    // GENERAL MEDICINE
    default:
      return (
        <mesh>
          <icosahedronGeometry args={[1.05, 5]} />

          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            roughness={0.18}
            metalness={0.35}
            distort={0.22}
            speed={1.6}
          />
        </mesh>
      );
  }
}

// =========================================
// ANIMATED SPECIALTY SCENE
// =========================================

function MedicalCore({ specialty, color }) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;

      groupRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.06;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.13;
      ringRef.current.rotation.x += delta * 0.035;
    }
  });

  return (
    <>
      {/* LIGHTING */}

      <ambientLight intensity={1.5} />

      <directionalLight position={[3, 4, 5]} intensity={2.5} color="#FFFFFF" />

      <pointLight position={[-3, 2, 2]} intensity={12} color={color} />

      <pointLight position={[3, -2, -2]} intensity={8} color="#168FBC" />

      {/* SPECIALTY MODEL */}

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}>
          <SpecialtyModel specialty={specialty} color={color} />
        </Float>
      </group>

      {/* ORBITAL RINGS */}

      <group ref={ringRef}>
        <mesh rotation={[1.15, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.012, 12, 160]} />

          <meshBasicMaterial color={color} transparent opacity={0.8} />
        </mesh>

        <mesh rotation={[0.75, 0.5, 0.4]}>
          <torusGeometry args={[1.8, 0.008, 12, 160]} />

          <meshBasicMaterial color="#68B9F0" transparent opacity={0.55} />
        </mesh>

        <mesh rotation={[1.5, 0.1, 0.8]}>
          <torusGeometry args={[2.0, 0.006, 12, 160]} />

          <meshBasicMaterial color={color} transparent opacity={0.4} />
        </mesh>
      </group>

      {/* FLOATING PARTICLES */}

      <Sparkles
        count={55}
        scale={4.5}
        size={2}
        speed={0.3}
        opacity={0.65}
        color={color}
      />
    </>
  );
}

// =========================================
// EXPORTED COMPONENT
// =========================================

export default function MedicalScene({
  className,
  specialty = "general",
  color = "#16B8A6",
}) {
  return (
    <div
      className={className}
      aria-label={`${specialty} 3D medical visualization`}
    >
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
        <MedicalCore specialty={specialty} color={color} />
      </Canvas>
    </div>
  );
}
