import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";
import { Sparkles as R3FSparkles } from "@react-three/drei";

export const Content = () => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerKnotRef = useRef<THREE.Mesh>(null);
  const coreNucleusRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { theme } = useTheme();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.4;
      outerRingRef.current.rotation.y += delta * 0.6;
    }
    if (innerKnotRef.current) {
      innerKnotRef.current.rotation.x -= delta * 0.7;
      innerKnotRef.current.rotation.z += delta * 0.5;
    }
    if (coreNucleusRef.current) {
      coreNucleusRef.current.rotation.y += delta * 0.9;
    }
  });

  return (
    <group ref={groupRef} scale={1.35}>
      {/* Bioluminescent Orbital Bokeh Particles */}
      <R3FSparkles
        count={50}
        scale={6}
        size={2.5}
        speed={0.5}
        color={theme.primaryGlow}
      />

      {/* Outer Holographic Gyro Ring 1 */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.2, 0.04, 16, 100]} />
        <meshStandardMaterial
          color={theme.primaryGlow}
          emissive={theme.primaryGlow}
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.1}
          wireframe
        />
      </mesh>

      {/* Inner Rotating Quantum Torus Knot */}
      <mesh ref={innerKnotRef}>
        <torusKnotGeometry args={[1.2, 0.28, 128, 32]} />
        <meshStandardMaterial
          color={theme.primaryGlow}
          emissive={theme.accentColor}
          emissiveIntensity={0.7}
          metalness={0.85}
          roughness={0.15}
        />
      </mesh>

      {/* Center Holographic Metallic Nucleus */}
      <mesh ref={coreNucleusRef}>
        <icosahedronGeometry args={[0.5, 2]} />
        <meshStandardMaterial
          color={theme.primaryGlow}
          emissive={theme.primaryGlow}
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>
    </group>
  );
};
