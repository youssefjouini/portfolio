"use client";

import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Crystal() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.12;
    mesh.current.rotation.y += delta * 0.18;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh ref={mesh} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.6, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.7}
          roughness={0.18}
          transmission={0.85}
          chromaticAberration={0.05}
          anisotropy={0.2}
          color="#67e8f9"
        />
      </mesh>
    </Float>
  );
}

export function BackgroundScene() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-70 lg:block">
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.5} />
        <pointLight position={[4, 3, 5]} intensity={18} color="#22d3ee" />
        <pointLight position={[-4, -2, 3]} intensity={12} color="#a78bfa" />
        <Crystal />
      </Canvas>
    </div>
  );
}
