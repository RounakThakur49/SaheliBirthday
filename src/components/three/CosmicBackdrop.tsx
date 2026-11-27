"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const auroraVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const auroraFragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * aspect;

    // Subtle mouse gravitational warp
    vec2 m = (uMouse - 0.5) * aspect;
    float mouseDist = length(p - m);
    vec2 warp = normalize(p - m + 0.0001) * exp(-mouseDist * 3.2) * 0.14;

    float t = uTime * 0.16;
    vec2 q = vec2(
      fbm(p * 1.4 + warp + vec2(t, t * 0.6)),
      fbm(p * 1.4 - warp + vec2(-t * 0.7, t * 0.9))
    );
    float f = fbm(p * 1.8 + q * 1.65 + vec2(0.0, uScroll * 1.8));

    // Palette shifts gently across scroll chapters: Rose-Gold -> Emerald/Crimson -> Cosmic Violet
    vec3 baseDark = vec3(0.025, 0.018, 0.048);
    vec3 roseGold = vec3(0.95, 0.48, 0.62);
    vec3 champagne = vec3(0.96, 0.80, 0.62);
    vec3 emerald = vec3(0.08, 0.68, 0.48);
    vec3 violet = vec3(0.45, 0.22, 0.78);

    vec3 accentA = mix(roseGold, emerald, smoothstep(0.25, 0.62, uScroll));
    accentA = mix(accentA, violet, smoothstep(0.65, 1.0, uScroll));
    vec3 accentB = mix(champagne, roseGold, smoothstep(0.2, 0.8, uScroll));

    vec3 col = baseDark;
    col += accentA * smoothstep(0.28, 0.95, f) * 0.34;
    col += accentB * smoothstep(0.52, 1.0, q.x) * 0.22;

    // Cursor aurora halo
    float halo = exp(-mouseDist * 4.5) * 0.20;
    col += mix(roseGold, champagne, 0.5) * halo;

    // Soft vignette + ultra-light film grain
    float vig = 1.0 - smoothstep(0.45, 1.25, length(p));
    col *= mix(0.65, 1.05, vig);
    col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.018;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function AuroraPlane({
  mouseRef,
  scrollRef,
}: {
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const { size } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(1280, 720) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    smoothMouse.current.lerp(mouseRef.current, 0.06);
    uniforms.uMouse.value.copy(smoothMouse.current);
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollRef.current,
      0.06
    );
    uniforms.uResolution.value.set(size.width, size.height);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={auroraVertexShader}
        fragmentShader={auroraFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

const starVertexShader = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uTime;
  uniform float uScroll;

  void main() {
    vColor = aColor;
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * 0.08 + uScroll * 4.5 + 6.0, 12.0) - 6.0;
    pos.x += sin(uTime * 0.4 + position.z * 2.0) * 0.18;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (210.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const starFragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = pow(1.0 - d * 2.0, 2.2);
    gl_FragColor = vec4(vColor, alpha * 0.85);
  }
`;

function StarConstellation({
  mouseRef,
  scrollRef,
}: {
  mouseRef: React.MutableRefObject<THREE.Vector2>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 900;

  const { positions, scales, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#f7dfb9"),
      new THREE.Color("#f4a8b8"),
      new THREE.Color("#ffffff"),
      new THREE.Color("#6ee7b7"),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      scl[i] = 0.45 + Math.random() * 1.45;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, scales: scl, colors: col };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollRef.current,
      0.06
    );
    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        (mouseRef.current.x - 0.5) * 0.25,
        0.04
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        (mouseRef.current.y - 0.5) * -0.18,
        0.04
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={starVertexShader}
        fragmentShader={starFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function CosmicBackdrop() {
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const scrollRef = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRef.current = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 55 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <AuroraPlane mouseRef={mouseRef} scrollRef={scrollRef} />
        <StarConstellation mouseRef={mouseRef} scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
