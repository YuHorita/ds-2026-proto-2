"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

/* ──────────────────────────────────────────────
   Stars — subtle twinkling backdrop
   ────────────────────────────────────────────── */
function Stars({ count = 2000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const scrollRef = useRef(0);
  const targetScrollSpeed = useRef(0);
  const currentScrollSpeed = useRef(0);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 10;
    }
    return pos;
  }, [count]);

  const sizes = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      s[i] = Math.random() * 1.5 + 0.3;
    }
    return s;
  }, [count]);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const speed = Math.abs(window.scrollY - lastScroll);
      targetScrollSpeed.current = Math.min(speed * 0.03, 2);
      lastScroll = window.scrollY;
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    currentScrollSpeed.current +=
      (targetScrollSpeed.current - currentScrollSpeed.current) * 0.1;
    targetScrollSpeed.current *= 0.95;

    ref.current.rotation.y += delta * 0.008;
    ref.current.rotation.x += delta * 0.003;

    const geo = ref.current.geometry;
    const posAttr = geo.getAttribute("position");
    for (let i = 0; i < count; i++) {
      let z = posAttr.getZ(i);
      z += currentScrollSpeed.current * delta * 20;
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
        size={1.0}
        sizeAttenuation
        color="#F0F0F5"
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ──────────────────────────────────────────────
   Constellation — visible network of connected nodes
   with glowing node points for "finding constellations
   among countless stars" metaphor
   ────────────────────────────────────────────── */
function ConstellationLines() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, linePositions, nodePositions } = useMemo(() => {
    const n: [number, number, number][] = [];
    const nodeCount = 18;

    // Place nodes in clusters to form recognisable shapes
    for (let i = 0; i < nodeCount; i++) {
      n.push([
        (Math.random() - 0.5) * 24,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 8 - 12,
      ]);
    }

    const lines: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = n[i][0] - n[j][0];
        const dy = n[i][1] - n[j][1];
        const dz = n[i][2] - n[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 10) {
          lines.push(...n[i], ...n[j]);
        }
      }
    }

    const np = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      np[i * 3] = n[i][0];
      np[i * 3 + 1] = n[i][1];
      np[i * 3 + 2] = n[i][2];
    }

    return {
      nodes: n,
      linePositions: new Float32Array(lines),
      nodePositions: np,
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.004;
  });

  return (
    <group ref={groupRef}>
      {/* Constellation edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={linePositions.length / 3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#9B6BA6"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </lineSegments>

      {/* Glowing node points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
            count={nodes.length}
          />
        </bufferGeometry>
        <pointsMaterial
          size={3}
          sizeAttenuation
          color="#C4A0D4"
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function Scene() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  return (
    <>
      <Stars count={isMobile ? 600 : 1800} />
      <ConstellationLines />
      <ambientLight intensity={0.05} />
    </>
  );
}

export default function Starfield() {
  return (
    <div
      className="fixed inset-0 z-0"
      role="img"
      aria-label="夜空の星座 — 無数の星の中からつながりを見出す背景アニメーション"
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
