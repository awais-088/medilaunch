"use client";

import { useRef } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import { Float, Sparkles, MeshDistortMaterial } from "@react-three/drei";

// =========================================
// SPECIALTY 3D MODELS
// =========================================

function DentalScannerModel() {
  const scannerRef = useRef(null);
  const beamRef = useRef(null);
  const hologramRef = useRef(null);

  const teeth = Array.from({ length: 13 }, (_, i) => {
    const angle = (i / 12) * 2.5 - 1.25;

    return {
      x: Math.sin(angle) * 0.88,
      y: -0.3 + Math.cos(angle) * 0.48,
      rotation: -angle * 0.5,
    };
  });

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // Scanner gently moves while examining the teeth
    if (scannerRef.current) {
      scannerRef.current.rotation.z = 0.62 + Math.sin(t * 0.8) * 0.07;

      scannerRef.current.position.y = 0.95 + Math.sin(t * 1.1) * 0.045;
    }

    // Pulsing blue scanning beam
    if (beamRef.current) {
      beamRef.current.material.opacity = 0.25 + (Math.sin(t * 3) + 1) * 0.18;
    }

    // Holographic dental scan gently floats
    if (hologramRef.current) {
      hologramRef.current.position.y = 1.15 + Math.sin(t * 1.2) * 0.06;

      hologramRef.current.rotation.y = Math.sin(t * 0.45) * 0.08;
    }
  });

  return (
    <group scale={0.9}>
      {/* DENTAL GUM ARCH */}
      <mesh position={[0, -0.32, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.78, 0.16, 24, 100, Math.PI * 1.4]} />
        <meshPhysicalMaterial
          color="#e98f9f"
          roughness={0.3}
          clearcoat={0.65}
        />
      </mesh>

      {/* REALISTIC DENTAL TEETH */}
      {teeth.map((tooth, i) => (
        <group
          key={i}
          position={[tooth.x, tooth.y, 0.16]}
          rotation={[0, 0, tooth.rotation]}
        >
          <mesh scale={[0.135, 0.19, 0.14]}>
            <sphereGeometry args={[1, 40, 32]} />
            <meshPhysicalMaterial
              color="#fffefa"
              roughness={0.13}
              metalness={0.02}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>

          <mesh position={[0, -0.13, 0]} scale={[0.075, 0.13, 0.085]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshPhysicalMaterial
              color="#f4f5ec"
              roughness={0.2}
              clearcoat={0.6}
            />
          </mesh>
        </group>
      ))}

      {/* INTRAORAL SCANNER WAND */}
      <group ref={scannerRef} position={[-1.05, 0.95, 0.55]}>
        {/* Scanner handle */}
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.17, 1.15, 40]} />
          <meshPhysicalMaterial
            color="#f5faff"
            roughness={0.2}
            metalness={0.22}
            clearcoat={0.9}
          />
        </mesh>

        {/* Scanner tip */}
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[0.065, 0.09, 0.25, 32]} />
          <meshStandardMaterial
            color="#9cb5c8"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        {/* Blue scanner light */}
        <mesh position={[0, -0.77, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshBasicMaterial color="#39eaff" />
        </mesh>

        <pointLight
          position={[0, -0.8, 0.1]}
          color="#29dfff"
          intensity={2}
          distance={1.5}
        />

        {/* Scanner control button */}
        <mesh position={[0, 0.25, 0.15]}>
          <sphereGeometry args={[0.065, 24, 24]} />
          <meshBasicMaterial color="#35d9ed" />
        </mesh>
      </group>

      {/* BLUE SCANNING BEAM */}
      <mesh
        ref={beamRef}
        position={[-0.45, 0.25, 0.48]}
        rotation={[0, 0, -0.18]}
      >
        <planeGeometry args={[0.12, 0.8]} />
        <meshBasicMaterial
          color="#39eaff"
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* HOLOGRAPHIC DIGITAL SCAN SCREEN */}
      <group ref={hologramRef} position={[1.12, 1.15, -0.15]}>
        {/* Screen background */}
        <mesh>
          <planeGeometry args={[1.35, 0.95]} />
          <meshBasicMaterial color="#063a65" transparent opacity={0.78} />
        </mesh>

        {/* Screen border */}
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[1.38, 0.98]} />
          <meshBasicMaterial
            color="#35cfff"
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Digital tooth model 1 */}
        <group position={[-0.34, 0, 0.06]} scale={0.48}>
          <mesh>
            <sphereGeometry args={[0.5, 20, 16]} />
            <meshBasicMaterial color="#59eaff" wireframe />
          </mesh>

          <mesh position={[0, -0.48, 0]}>
            <coneGeometry args={[0.23, 0.55, 16]} />
            <meshBasicMaterial color="#59eaff" wireframe />
          </mesh>
        </group>

        {/* Digital tooth model 2 */}
        <group position={[0.34, 0, 0.06]} scale={0.48}>
          <mesh>
            <sphereGeometry args={[0.5, 20, 16]} />
            <meshBasicMaterial color="#59eaff" wireframe />
          </mesh>

          <mesh position={[0, -0.48, 0]}>
            <coneGeometry args={[0.23, 0.55, 16]} />
            <meshBasicMaterial color="#59eaff" wireframe />
          </mesh>
        </group>

        {/* Hologram top light */}
        <mesh position={[-0.55, 0.4, 0.04]}>
          <boxGeometry args={[0.16, 0.025, 0.01]} />
          <meshBasicMaterial color="#62edff" />
        </mesh>
      </group>

      {/* FLOATING SCAN PARTICLES */}
      <Sparkles
        count={35}
        scale={3.5}
        size={2.5}
        speed={0.5}
        opacity={0.75}
        color="#4beaff"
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
