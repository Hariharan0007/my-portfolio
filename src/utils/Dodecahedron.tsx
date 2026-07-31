import { Html } from "@react-three/drei";
import { useTheme } from "../context/ThemeContext";

interface DodecahedronProps {
  position: [number, number, number];
  text?: string;
}

export const Dodecahedron = ({
  position,
  text = "",
}: DodecahedronProps) => {
  const { theme } = useTheme();

  return (
    <group position={position}>
      {/* Outer Holographic Wireframe Shell */}
      <mesh scale={1.08}>
        <dodecahedronGeometry args={[1.1, 0]} />
        <meshBasicMaterial
          color={theme.primaryGlow}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner Glossy Metallic Core */}
      <mesh scale={1}>
        <dodecahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          roughness={0.2}
          metalness={0.8}
          emissive={theme.accentColor}
          emissiveIntensity={0.4}
          color={theme.primaryGlow}
        />
        {text && (
          <Html distanceFactor={45}>
            <div className="content text-white text-center font-mono select-none drop-shadow-md">
              {text.split("\n").map((line, i) => (
                <p key={i} className={i === 0 ? "text-xl font-extrabold" : "text-sm font-light"}>
                  {line}
                </p>
              ))}
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
};
