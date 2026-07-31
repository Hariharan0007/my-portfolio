import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Sparkles as R3FSparkles } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext";
import { skills, Skill } from "../utils/SkillsData";
import { Sparkles, Cpu, MousePointer } from "lucide-react";

interface DnaHelixSceneProps {
  onSelectSkill: (skill: Skill, proficiency: number) => void;
  selectedSkillName: string | null;
}

const DnaHelixScene: React.FC<DnaHelixSceneProps> = ({
  onSelectSkill,
  selectedSkillName,
}) => {
  const { theme } = useTheme();
  const rotationGroupRef = useRef<THREE.Group>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const numSkills = skills.length;
  const radius = 2.6;
  const heightStep = 0.75;
  const turns = 2.5;

  // Generate 3D curve paths for both backbone strands
  const { strandACurve, strandBCurve } = useMemo(() => {
    const ptsA: THREE.Vector3[] = [];
    const ptsB: THREE.Vector3[] = [];
    const totalPoints = 140;

    for (let i = 0; i <= totalPoints; i++) {
      const t = (i / totalPoints) * Math.PI * 2 * turns;
      const y = (i / totalPoints - 0.5) * (numSkills * heightStep);

      const x1 = Math.cos(t) * radius;
      const z1 = Math.sin(t) * radius;

      const x2 = Math.cos(t + Math.PI) * radius;
      const z2 = Math.sin(t + Math.PI) * radius;

      ptsA.push(new THREE.Vector3(x1, y, z1));
      ptsB.push(new THREE.Vector3(x2, y, z2));
    }

    return {
      strandACurve: new THREE.CatmullRomCurve3(ptsA),
      strandBCurve: new THREE.CatmullRomCurve3(ptsB),
    };
  }, [numSkills, radius, heightStep, turns]);

  // Smooth continuous spin along the diagonal axis
  useFrame((_, delta) => {
    if (rotationGroupRef.current) {
      rotationGroupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    /* Tilted diagonally from bottom-left to top-right */
    <group rotation={[0.4, 0.15, -0.65]}>
      <group ref={rotationGroupRef}>
        {/* Continuous Glassy Tube Backbone Strand A */}
        <mesh>
          <tubeGeometry args={[strandACurve, 140, 0.1, 12, false]} />
          <meshStandardMaterial
            color={theme.primaryGlow}
            emissive={theme.primaryGlow}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Continuous Glassy Tube Backbone Strand B */}
        <mesh>
          <tubeGeometry args={[strandBCurve, 140, 0.1, 12, false]} />
          <meshStandardMaterial
            color={theme.accentColor}
            emissive={theme.accentColor}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Skill Nucleotides & Connector Rung Bridges */}
        {skills.map((skill, i) => {
          const t = (i / numSkills) * Math.PI * 2 * turns;
          const y = (i - numSkills / 2) * heightStep;

          const x1 = Math.cos(t) * radius;
          const z1 = Math.sin(t) * radius;

          const x2 = Math.cos(t + Math.PI) * radius;
          const z2 = Math.sin(t + Math.PI) * radius;

          const isStrandA = i % 2 === 0;
          const nodeX = isStrandA ? x1 : x2;
          const nodeZ = isStrandA ? z1 : z2;

          const proficiency = 85 + ((i * 3) % 13);
          const isHovered = hoveredIdx === i;
          const isSelected = selectedSkillName === skill.name;

          const rungMidX = (x1 + x2) / 2;
          const rungMidY = y;
          const rungMidZ = (z1 + z2) / 2;

          const dx = x2 - x1;
          const dz = z2 - z1;
          const distance = Math.hypot(dx, dz);
          const angle = Math.atan2(dz, dx);

          return (
            <group key={skill.name}>
              {/* Nucleotide Connector Rung */}
              <mesh
                position={[rungMidX, rungMidY, rungMidZ]}
                rotation={[0, -angle, 0]}
              >
                <cylinderGeometry args={[0.04, 0.04, distance, 12]} />
                <meshStandardMaterial
                  color={theme.primaryGlow}
                  emissive={theme.accentColor}
                  emissiveIntensity={isHovered || isSelected ? 1 : 0.4}
                  transparent
                  opacity={0.8}
                  metalness={0.7}
                  roughness={0.2}
                />
              </mesh>

              {/* Strand Joint Sphere A */}
              <mesh position={[x1, y, z1]}>
                <sphereGeometry args={[0.13, 16, 16]} />
                <meshStandardMaterial
                  color={theme.primaryGlow}
                  emissive={theme.primaryGlow}
                  emissiveIntensity={0.8}
                />
              </mesh>

              {/* Strand Joint Sphere B */}
              <mesh position={[x2, y, z2]}>
                <sphereGeometry args={[0.13, 16, 16]} />
                <meshStandardMaterial
                  color={theme.accentColor}
                  emissive={theme.accentColor}
                  emissiveIntensity={0.8}
                />
              </mesh>

              {/* Interactive Skill Nucleotide Node */}
              <group
                position={[nodeX, y, nodeZ]}
                onClick={() => onSelectSkill(skill, proficiency)}
                onPointerOver={() => setHoveredIdx(i)}
                onPointerOut={() => setHoveredIdx(null)}
              >
                {/* Holographic Wireframe Outer Ring */}
                <mesh scale={isHovered || isSelected ? 1.6 : 1.1}>
                  <sphereGeometry args={[0.22, 16, 16]} />
                  <meshBasicMaterial
                    color={theme.primaryGlow}
                    wireframe
                    transparent
                    opacity={isHovered || isSelected ? 0.9 : 0.3}
                  />
                </mesh>

                {/* Core Glowing Sphere */}
                <mesh scale={isHovered || isSelected ? 1.3 : 1}>
                  <sphereGeometry args={[0.2, 16, 16]} />
                  <meshStandardMaterial
                    color={theme.primaryGlow}
                    emissive={theme.primaryGlow}
                    emissiveIntensity={isHovered || isSelected ? 1.2 : 0.5}
                    metalness={0.9}
                    roughness={0.1}
                  />
                </mesh>

                {/* Clean Floating Tooltip — Appears ONLY on Hover or Selection to prevent text clutter */}
                {(isHovered || isSelected) && (
                  <Html distanceFactor={28} zIndexRange={[100, 0]}>
                    <div
                      className="cursor-pointer px-3 py-1.5 rounded-full flex items-center space-x-2 text-xs font-mono font-extrabold whitespace-nowrap bg-cyan-400 text-black shadow-[0_0_20px_rgba(0,255,255,0.9)] scale-110 border-2 border-white animate-pulse"
                      style={{ transform: "translate(-50%, -150%)" }}
                    >
                      <span className="text-xs">⚡</span>
                      <span>{skill.name}</span>
                      <span className="text-[10px] opacity-80">({proficiency}%)</span>
                    </div>
                  </Html>
                )}
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
};

export const DnaHelixCanvas: React.FC<{
  onSelectSkill: (skill: Skill, proficiency: number) => void;
  selectedSkillName: string | null;
}> = ({ onSelectSkill, selectedSkillName }) => {
  const { theme } = useTheme();

  return (
    <div className="w-full h-[580px] relative rounded-3xl glossy-card border border-cyan-500/30 overflow-hidden shadow-2xl bg-gradient-to-b from-[#060a12]/80 to-[#0b1220]/90">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 22], fov: 36 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[15, 15, 15]} color={theme.primaryGlow} intensity={2} />
        <pointLight position={[-15, -15, -15]} color={theme.accentColor} intensity={1.2} />

        {/* Ambient Bioluminescent Bokeh Sparkles */}
        <R3FSparkles
          count={100}
          scale={22}
          size={3}
          speed={0.4}
          opacity={0.6}
          color={theme.primaryGlow}
        />

        <DnaHelixScene
          onSelectSkill={onSelectSkill}
          selectedSkillName={selectedSkillName}
        />
        <OrbitControls
          enableZoom={false}
          autoRotate={false}
          enablePan={false}
        />
      </Canvas>

      {/* Top Left Status HUD Badge */}
      <div className="absolute top-4 left-4 pointer-events-none flex items-center space-x-2 px-3.5 py-1.5 rounded-full glossy-pill border border-cyan-500/30 text-[11px] font-mono text-cyan-300 backdrop-blur-md shadow-lg">
        <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
        <span>3D DNA Helix • Hover Spheres or Click Pills to Inspect</span>
      </div>

      <div className="absolute top-4 right-4 pointer-events-none flex items-center space-x-1.5 px-3 py-1.5 rounded-full glossy-pill border border-cyan-500/30 text-[10px] font-mono text-cyan-400/80 backdrop-blur-md">
        <Sparkles className="w-3 h-3 text-cyan-300" />
        <span>24 Tech Strands</span>
      </div>

      {/* Bottom Horizontal Interactive Skill Selector Ribbon */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-2 overflow-x-auto pb-1 pt-2 px-2 no-scrollbar">
        <div className="flex items-center space-x-2 mx-auto">
          {skills.map((skill, index) => {
            const proficiency = 85 + ((index * 3) % 13);
            const isSelected = selectedSkillName === skill.name;
            return (
              <button
                key={skill.name}
                onClick={() => onSelectSkill(skill, proficiency)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-all duration-300 flex items-center space-x-1.5 whitespace-nowrap ${
                  isSelected
                    ? "bg-cyan-400 text-black font-bold shadow-[0_0_12px_rgba(0,255,255,0.8)] scale-105"
                    : "glossy-pill text-gray-300 hover:text-white hover:border-cyan-400 border border-cyan-500/20"
                }`}
              >
                <span>{skill.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DnaHelixCanvas;
