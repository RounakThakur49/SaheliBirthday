"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function HeroSculpture({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.45 + state.clock.elapsedTime * 0.18,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerRef.current.y * 0.25,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.28;
      ring2Ref.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.4) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.9}>
        {/* Iridescent liquid heart-aura core behind Saheli */}
        <mesh scale={1.32}>
          <torusKnotGeometry args={[0.92, 0.24, 160, 32, 2, 3]} />
          <MeshDistortMaterial
            color="#f4a8b8"
            emissive="#4c0519"
            emissiveIntensity={0.55}
            roughness={0.14}
            metalness={0.82}
            distort={0.28}
            speed={2.2}
          />
        </mesh>
      </Float>

      {/* Orbiting Rose-Gold & Emerald Halos */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.022, 16, 120]} />
        <meshStandardMaterial
          color="#f7dfb9"
          emissive="#f7dfb9"
          emissiveIntensity={0.65}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.4, 0]}>
        <torusGeometry args={[2.35, 0.016, 16, 120]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      <Sparkles
        count={65}
        scale={5.2}
        size={2.8}
        speed={0.45}
        color="#f7dfb9"
      />
    </group>
  );
}

export function HeroOrbScene() {
  const pointerRef = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-auto"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={2.4} color="#f7dfb9" />
        <pointLight position={[-4, -3, 3]} intensity={1.9} color="#fb7185" />
        <pointLight position={[0, 3, -2]} intensity={1.4} color="#34d399" />
        <HeroSculpture pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
