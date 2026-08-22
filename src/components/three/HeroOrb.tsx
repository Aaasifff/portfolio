'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useRef, Suspense } from 'react';
import type { Mesh } from 'three';

function Orb() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t / 3) * 0.3;
    meshRef.current.rotation.y += 0.0025;
    meshRef.current.position.y = Math.sin(t / 1.6) * 0.15;
  });

  return (
    <Sphere ref={meshRef} args={[1.35, 64, 64]}>
      <MeshDistortMaterial
        color="#3b82f6"
        attach="material"
        distort={0.42}
        speed={1.6}
        roughness={0.15}
        metalness={0.3}
        emissive="#8b5cf6"
        emissiveIntensity={0.25}
      />
    </Sphere>
  );
}

/**
 * Floating distorted sphere used in the hero — a lightweight nod to the
 * "signal" motif (speech/audio) rendered with React Three Fiber.
 * Falls back gracefully: if WebGL isn't available the parent still
 * shows the CSS orb behind it.
 */
export default function HeroOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#3b82f6" />
        <pointLight position={[-3, -2, 2]} intensity={0.8} color="#06b6d4" />
        <Orb />
      </Suspense>
    </Canvas>
  );
}
