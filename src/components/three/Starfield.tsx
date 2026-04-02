"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

function Stars({ count = 2000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const scrollRef = useRef(0);
  const targetScrollSpeed = useRef(0);
  const currentScrollSpeed = useRef(0);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 10;
    }
    return pos;
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 2 + 0.5;
    }
    return s;
  }, [count]);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const speed = Math.abs(window.scrollY - lastScroll);
      targetScrollSpeed.current = Math.min(speed * 0.05, 3);
      lastScroll = window.scrollY;
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    // Smooth scroll speed
    currentScrollSpeed.current +=
      (targetScrollSpeed.current - currentScrollSpeed.current) * 0.1;
    targetScrollSpeed.current *= 0.95;

    // Slow rotation
    ref.current.rotation.y += delta * 0.01;
    ref.current.rotation.x += delta * 0.005;

    // Z-axis warp effect on scroll
    const geo = ref.current.geometry;
    const posAttr = geo.getAttribute("position");
    for (let i = 0; i < count; i++) {
      let z = posAttr.getZ(i);
      z += currentScrollSpeed.current * delta * 30;
      if (z > 30) z = -50;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={1.5}
        sizeAttenuation
        color="#F0F0F5"
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ConstellationLines() {
  const ref = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    const lines: number[] = [];
    const nodeCount = 12;
    const nodes: [number, number, number][] = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push([
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10 - 15,
      ]);
    }

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 12) {
          lines.push(...nodes[i], ...nodes[j]);
        }
      }
    }
    return new Float32Array(lines);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.003;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#873D93"
        transparent
        opacity={0.15}
        depthWrite={false}
      />
    </lineSegments>
  );
}

function Scene() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  return (
    <>
      <Stars count={isMobile ? 800 : 2500} />
      <ConstellationLines />
      <ambientLight intensity={0.1} />
    </>
  );
}

export default function Starfield() {
  return (
    <div
      className="fixed inset-0 z-0"
      role="img"
      aria-label="3D starfield background representing connected dots forming constellations"
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <PerformanceMonitor>
          <Scene />
        </PerformanceMonitor>
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  );
}
