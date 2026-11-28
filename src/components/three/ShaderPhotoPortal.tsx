"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const photoVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uHoverPos;
  uniform float uHover;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uHoverPos);
    float ripple = sin(dist * 16.0 - uTime * 5.5) * exp(-dist * 3.4);
    pos.z += ripple * 0.22 * uHover;
    pos.x += (uv.x - 0.5) * ripple * 0.04 * uHover;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const photoFragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uHoverPos;
  uniform float uHover;
  uniform vec3 uAccent;
  uniform float uRoundMask;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    float dist = distance(vUv, uHoverPos);
    vec2 dir = normalize(vUv - uHoverPos + 0.0001);
    float wave = sin(dist * 20.0 - uTime * 6.0) * exp(-dist * 4.2) * 0.018 * uHover;

    vec2 uvR = vUv + dir * wave * 1.3;
    vec2 uvG = vUv + dir * wave * 0.9;
    vec2 uvB = vUv + dir * wave * 0.5;

    float a = texture2D(uTexture, vUv + dir * wave).a;
    vec3 texCol = vec3(
      texture2D(uTexture, uvR).r,
      texture2D(uTexture, uvG).g,
      texture2D(uTexture, uvB).b
    );

    if (uRoundMask > 0.5) {
      float d = sdRoundBox((vUv + dir * wave) - 0.5, vec2(0.46, 0.46), 0.09);
      float maskAlpha = 1.0 - smoothstep(-0.012, 0.012, d);
      float borderGlow = exp(-abs(d) * 55.0);
      float spotlight = exp(-dist * 4.0) * uHover * 0.22;
      vec3 glowCol = uAccent * borderGlow * (0.75 + 0.35 * sin(uTime * 3.0 + vUv.y * 8.0));
      vec3 finalCol = texCol * maskAlpha + glowCol * maskAlpha + uAccent * spotlight * maskAlpha;
      gl_FragColor = vec4(finalCol, clamp(maskAlpha + borderGlow * 0.35, 0.0, 1.0));
      return;
    }

    // Subtle edge aura shimmer on transparent cutout
    float px = 0.012;
    float aEdge =
      texture2D(uTexture, vUv + vec2(px, 0.0)).a +
      texture2D(uTexture, vUv - vec2(px, 0.0)).a +
      texture2D(uTexture, vUv + vec2(0.0, px)).a +
      texture2D(uTexture, vUv - vec2(0.0, px)).a;
    float rim = clamp(aEdge * 0.25 - a, 0.0, 1.0);

    vec3 glow = uAccent * rim * (0.8 + 0.45 * sin(uTime * 3.0 + vUv.y * 8.0));
    float spotlight = exp(-dist * 4.0) * uHover * 0.25;
    vec3 finalCol = texCol * a + glow + uAccent * spotlight * a;

    gl_FragColor = vec4(finalCol, clamp(a + rim * 0.75, 0.0, 1.0));
  }
`;

function LiquidPortraitPlane({
  imageUrl,
  accentHex,
  hoverRef,
  hoverPosRef,
}: {
  imageUrl: string;
  accentHex: string;
  hoverRef: React.MutableRefObject<number>;
  hoverPosRef: React.MutableRefObject<THREE.Vector2>;
}) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const currentHover = useRef(0);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(imageUrl, (tex) => {
      if (!active) return;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      setTexture(tex);
    });
    return () => {
      active = false;
    };
  }, [imageUrl]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uHoverPos: { value: new THREE.Vector2(0.5, 0.5) },
      uAccent: { value: new THREE.Color(accentHex) },
      uRoundMask: { value: imageUrl.endsWith(".jpg") ? 1.0 : 0.0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    uniforms.uTexture.value = texture;
  }, [texture, uniforms]);

  useEffect(() => {
    uniforms.uRoundMask.value = imageUrl.endsWith(".jpg") ? 1.0 : 0.0;
  }, [imageUrl, uniforms]);

  useEffect(() => {
    uniforms.uAccent.value.set(accentHex);
  }, [accentHex, uniforms]);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    currentHover.current = THREE.MathUtils.lerp(
      currentHover.current,
      hoverRef.current,
      0.08
    );
    uniforms.uHover.value = currentHover.current;
    uniforms.uHoverPos.value.lerp(hoverPosRef.current, 0.12);

    if (meshRef.current) {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        (hoverPosRef.current.x - 0.5) * 0.25 * currentHover.current,
        0.07
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -(hoverPosRef.current.y - 0.5) * 0.2 * currentHover.current,
        0.07
      );
    }
  });

  if (!texture) return null;

  const img = texture.image as { width?: number; height?: number } | undefined;
  const aspect = img?.width && img?.height ? img.width / img.height : 0.78;
  const height = 3.6;
  const width = Math.min(height * aspect, 4.1);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[width, height, 36, 36]} />
      <shaderMaterial
        vertexShader={photoVertexShader}
        fragmentShader={photoFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

export function ShaderPhotoPortal({
  imageUrl,
  accentHex,
}: {
  imageUrl: string;
  accentHex: string;
}) {
  const hoverRef = useRef(0);
  const hoverPosRef = useRef(new THREE.Vector2(0.5, 0.5));

  return (
    <div
      className="relative h-[340px] sm:h-[420px] w-full cursor-crosshair select-none touch-none"
      onPointerEnter={() => {
        hoverRef.current = 1;
      }}
      onPointerLeave={() => {
        hoverRef.current = 0;
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        hoverRef.current = 1;
        hoverPosRef.current.set(
          (e.clientX - rect.left) / rect.width,
          1 - (e.clientY - rect.top) / rect.height
        );
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.3], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <LiquidPortraitPlane
          imageUrl={imageUrl}
          accentHex={accentHex}
          hoverRef={hoverRef}
          hoverPosRef={hoverPosRef}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 font-clock text-[10px] uppercase tracking-[0.22em] text-rose-200/70">
        Move cursor / finger over shader
      </div>
    </div>
  );
}
