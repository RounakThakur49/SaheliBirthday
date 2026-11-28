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

    // Mouse gravitational ripple
    vec2 m = (uMouse - 0.5) * aspect;
    float mouseDist = length(p - m);
    vec2 warp = normalize(p - m + 0.0001) * exp(-mouseDist * 3.0) * 0.16;

    float t = uTime * 0.18;
    vec2 q = vec2(
      fbm(p * 1.45 + warp + vec2(t, t * 0.65)),
      fbm(p * 1.45 - warp + vec2(-t * 0.7, t * 0.9))
    );
    float f = fbm(p * 1.75 + q * 1.7 + vec2(0.0, uScroll * 1.9));

    // Colourful Love Palette: Deep Berry Plum -> Hot Rose -> Sunset Coral/Gold -> Orchid Violet -> Aqua Dream
    vec3 basePlum = vec3(0.11, 0.03, 0.15);
    vec3 hotRose = vec3(1.0, 0.30, 0.56);
    vec3 sunsetGold = vec3(1.0, 0.78, 0.40);
    vec3 orchid = vec3(0.75, 0.42, 1.0);
    vec3 aquaDream = vec3(0.32, 0.84, 0.88);

    vec3 accentA = mix(hotRose, orchid, smoothstep(0.15, 0.55, uScroll));
    accentA = mix(accentA, aquaDream, smoothstep(0.60, 1.0, uScroll));

    vec3 accentB = mix(sunsetGold, hotRose, smoothstep(0.25, 0.75, uScroll));
    vec3 accentC = mix(orchid, sunsetGold, 0.5 + 0.5 * sin(uTime * 0.25));

    vec3 col = basePlum;
    col += accentA * smoothstep(0.22, 0.92, f) * 0.48;
    col += accentB * smoothstep(0.45, 0.98, q.x) * 0.34;
    col += accentC * smoothstep(0.50, 0.95, q.y) * 0.24;

    // Warm cursor heart-aura halo
    float halo = exp(-mouseDist * 4.2) * 0.26;
    col += mix(hotRose, sunsetGold, 0.55) * halo;

    // Gentle vignette preserving colourful radiance
    float vig = 1.0 - smoothstep(0.5, 1.35, length(p));
    col *= mix(0.78, 1.08, vig);
    col += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.015;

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
    pos.y = mod(pos.y + uTime * 0.09 + uScroll * 4.5 + 6.0, 12.0) - 6.0;
    pos.x += sin(uTime * 0.45 + position.z * 2.0) * 0.2;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (230.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const starFragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = pow(1.0 - d * 2.0, 2.0);
    gl_FragColor = vec4(vColor, alpha * 0.92);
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
  const count = 950;

  const { positions, scales, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#ff5d8f"),
      new THREE.Color("#ffd166"),
      new THREE.Color("#c77dff"),
      new THREE.Color("#72efdd"),
      new THREE.Color("#ffb3c6"),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      scl[i] = 0.5 + Math.random() * 1.65;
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
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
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
