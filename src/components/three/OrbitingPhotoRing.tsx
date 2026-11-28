"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SAHELI_CHAPTERS, type SaheliChapter } from "@/data/saheli";

function CenterCrystalHeart() {
  const heartRef = useRef<THREE.Mesh>(null);

  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.35);
    shape.bezierCurveTo(0, 0.65, -0.55, 0.72, -0.65, 0.25);
    shape.bezierCurveTo(-0.78, -0.25, -0.2, -0.58, 0, -0.82);
    shape.bezierCurveTo(0.2, -0.58, 0.78, -0.25, 0.65, 0.25);
    shape.bezierCurveTo(0.55, 0.72, 0, 0.65, 0, 0.35);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
    });
    geom.center();
    return geom;
  }, []);

  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y = state.clock.elapsedTime * 0.55;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.6) * 0.05;
      heartRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.45}>
      <mesh ref={heartRef} geometry={heartGeometry}>
        <meshStandardMaterial
          color="#ff4d8d"
          emissive="#c77dff"
          emissiveIntensity={0.6}
          roughness={0.14}
          metalness={0.72}
        />
      </mesh>
    </Float>
  );
}

function OrbitCutoutCard({
  chapter,
  index,
  total,
  isSelected,
  onSelect,
}: {
  chapter: SaheliChapter;
  index: number;
  total: number;
  isSelected: boolean;
  onSelect: (idx: number) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(chapter.image, (tex) => {
      if (!active) return;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      setTexture(tex);
    });
    return () => {
      active = false;
    };
  }, [chapter.image]);

  const angle = (index / total) * Math.PI * 2;
  const radius = 3.05;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const aspect = useMemo(() => {
    const img = texture?.image as
      | { width?: number; height?: number }
      | undefined;
    if (img?.width && img?.height) return img.width / img.height;
    return 0.78;
  }, [texture]);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.lookAt(state.camera.position);
    const targetScale = isSelected ? 1.24 : hovered ? 1.12 : 0.96;
    meshRef.current.scale.x = THREE.MathUtils.lerp(
      meshRef.current.scale.x,
      targetScale,
      0.1
    );
    meshRef.current.scale.y = THREE.MathUtils.lerp(
      meshRef.current.scale.y,
      targetScale,
      0.1
    );
    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.5 + index * 0.9) * 0.14;
  });

  const isJpg = chapter.image.endsWith(".jpg");

  const roundedAlphaMap = useMemo(() => {
    if (!isJpg || typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#ffffff";
    const r = 34;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(256 - r, 0);
    ctx.quadraticCurveTo(256, 0, 256, r);
    ctx.lineTo(256, 256 - r);
    ctx.quadraticCurveTo(256, 256, 256 - r, 256);
    ctx.lineTo(r, 256);
    ctx.quadraticCurveTo(0, 256, 0, 256 - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.fill();
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [isJpg]);

  if (!texture) return null;

  const h = 1.85;
  const w = Math.min(h * aspect, 2.0);

  return (
    <mesh
      ref={meshRef}
      position={[x, 0, z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial
        map={texture}
        alphaMap={roundedAlphaMap}
        transparent
        alphaTest={0.05}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function CarouselRig({
  selectedIdx,
  onSelect,
  dragDeltaRef,
  autoSpin,
}: {
  selectedIdx: number;
  onSelect: (idx: number) => void;
  dragDeltaRef: React.MutableRefObject<number>;
  autoSpin: boolean;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const targetRotRef = useRef(0);
  const manualOffsetRef = useRef(0);

  useEffect(() => {
    // Rotate so selectedIdx faces camera (z+)
    const angle = -(selectedIdx / SAHELI_CHAPTERS.length) * Math.PI * 2;
    targetRotRef.current = angle;
    manualOffsetRef.current = 0;
  }, [selectedIdx]);

  useFrame((_, delta) => {
    if (!rigRef.current) return;

    if (Math.abs(dragDeltaRef.current) > 0.0005) {
      manualOffsetRef.current += dragDeltaRef.current;
      dragDeltaRef.current *= 0.88;
    } else if (autoSpin) {
      manualOffsetRef.current += delta * 0.16;
    }

    const desired = targetRotRef.current + manualOffsetRef.current;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      desired,
      0.08
    );
  });

  return (
    <>
      <CenterCrystalHeart />
      <Sparkles
        count={70}
        scale={7}
        size={2.5}
        speed={0.4}
        color="#f7dfb9"
      />
      {/* Orbit guide ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
        <torusGeometry args={[3.05, 0.015, 16, 120]} />
        <meshStandardMaterial
          color="#f4a8b8"
          emissive="#f4a8b8"
          emissiveIntensity={0.55}
        />
      </mesh>

      <group ref={rigRef}>
        {SAHELI_CHAPTERS.map((chap, idx) => (
          <OrbitCutoutCard
            key={chap.id}
            chapter={chap}
            index={idx}
            total={SAHELI_CHAPTERS.length}
            isSelected={idx === selectedIdx}
            onSelect={onSelect}
          />
        ))}
      </group>
    </>
  );
}

export function OrbitingPhotoRing({
  selectedIdx,
  onSelect,
  autoSpin,
}: {
  selectedIdx: number;
  onSelect: (idx: number) => void;
  autoSpin: boolean;
}) {
  const dragDeltaRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  return (
    <div
      className="relative h-[380px] w-full cursor-grab active:cursor-grabbing select-none touch-pan-y sm:h-[470px]"
      onPointerDown={(e) => {
        draggingRef.current = true;
        lastXRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        dragDeltaRef.current += dx * 0.008;
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerLeave={() => {
        draggingRef.current = false;
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.55, 6.1], fov: 46 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.15} />
        <pointLight position={[4, 4, 4]} intensity={2.5} color="#ffd166" />
        <pointLight position={[-4, -2, 3]} intensity={2.2} color="#ff4d8d" />
        <pointLight position={[0, -3, 2]} intensity={1.6} color="#72efdd" />
        <CarouselRig
          selectedIdx={selectedIdx}
          onSelect={onSelect}
          dragDeltaRef={dragDeltaRef}
          autoSpin={autoSpin}
        />
      </Canvas>
    </div>
  );
}
