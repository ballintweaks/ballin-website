"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";

function Orb() {
  return (
    <Float speed={1.6} rotationIntensity={1.1} floatIntensity={1.4}>
      <Icosahedron args={[1.15, 4]}>
        <MeshDistortMaterial
          color="#00a8ff"
          attach="material"
          distort={0.35}
          speed={1.8}
          roughness={0.15}
          metalness={0.6}
          emissive="#0077cc"
          emissiveIntensity={0.4}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
}

export function HeroOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={40} color="#00d4ff" />
      <pointLight position={[-4, -2, -2]} intensity={20} color="#00a8ff" />
      <Orb />
    </Canvas>
  );
}
