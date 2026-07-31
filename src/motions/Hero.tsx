import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "../context/ThemeContext";
import { Content } from "../utils/Helpers";

export const HeroScene = () => {
  const { theme } = useTheme();

  return (
    <Canvas
      camera={{ position: [0, 0, 10] }}
      style={{
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <pointLight color={theme.primaryGlow} intensity={1.5} />
      <pointLight position={[10, 10, -10]} color={theme.accentColor} intensity={1} />
      <pointLight position={[-10, -10, 10]} color={theme.primaryGlow} intensity={0.8} />
      <Content />
      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.8}
        enablePan={false}
      />
    </Canvas>
  );
};
