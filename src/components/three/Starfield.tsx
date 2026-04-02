"use client";

import { useRef, useMemo, useEffect, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

/* ─── Vertex shader: star points with depth-based size ─── */
const starVertexShader = `
  attribute float size;
  attribute vec3 customColor;
  varying vec3 vColor;
  varying float vDepth;

  void main() {
    vColor = customColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mvPosition.z;

    // Stars get bigger as they approach the camera
    float depthScale = clamp(1.0 - (vDepth / 80.0), 0.1, 1.0);
    gl_PointSize = size * depthScale * 3.0 * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

/* ─── Fragment shader: soft glow circle with depth fade ─── */
const starFragmentShader = `
  varying vec3 vColor;
  varying float vDepth;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Soft circular glow
    float strength = 1.0 - (dist * 2.0);
    strength = pow(strength, 1.5);

    // Brighter when closer to camera
    float depthFade = clamp(1.0 - (vDepth / 80.0), 0.05, 1.0);
    float alpha = strength * depthFade;

    // Core glow boost
    float core = smoothstep(0.3, 0.0, dist) * 0.5;
    vec3 finalColor = vColor + vec3(core);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

/* ─── Nebula vertex / fragment shaders ─── */
const nebulaVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nebulaFragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  // Simplex-like noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;

    // Layered noise for nebula clouds
    float n1 = snoise(uv * 2.0 + uTime * 0.02) * 0.5 + 0.5;
    float n2 = snoise(uv * 4.0 - uTime * 0.015) * 0.5 + 0.5;
    float n3 = snoise(uv * 8.0 + uTime * 0.01) * 0.5 + 0.5;

    float nebula = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
    nebula = pow(nebula, 2.5);

    // Deep space color palette: purple, blue, warm accent
    vec3 purple = vec3(0.25, 0.08, 0.35);
    vec3 deepBlue = vec3(0.05, 0.1, 0.3);
    vec3 warmAccent = vec3(0.4, 0.15, 0.1);

    vec3 color = mix(deepBlue, purple, n1);
    color = mix(color, warmAccent, n2 * 0.3);

    float alpha = nebula * 0.12;

    gl_FragColor = vec4(color, alpha);
  }
`;

/* ─── Star colors for variety ─── */
const STAR_COLORS = [
  new THREE.Color(0.9, 0.92, 1.0),   // Blue-white (hot stars)
  new THREE.Color(1.0, 0.95, 0.8),   // Warm white
  new THREE.Color(0.7, 0.8, 1.0),    // Cool blue
  new THREE.Color(1.0, 0.85, 0.6),   // Amber
  new THREE.Color(0.95, 0.9, 1.0),   // Pale lavender
  new THREE.Color(1.0, 0.7, 0.5),    // Orange tint
];

/* ─── Warp Stars ─── */
function WarpStars({ count = 2000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const scrollRef = useRef(0);
  const targetScrollSpeed = useRef(0);
  const currentScrollSpeed = useRef(0);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Distribute in a cylinder-like volume for better warp perspective
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 25 + 2;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = Math.sin(theta) * radius;
      pos[i * 3 + 2] = Math.random() * -80;

      // Random star color
      const c = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      sz[i] = Math.random() * 2.5 + 0.5;
    }
    return { positions: pos, colors: col, sizes: sz };
  }, [count]);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const onScroll = () => {
      const speed = Math.abs(window.scrollY - lastScroll);
      targetScrollSpeed.current = Math.min(speed * 0.08, 5);
      lastScroll = window.scrollY;
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    // Smooth scroll speed interpolation
    currentScrollSpeed.current +=
      (targetScrollSpeed.current - currentScrollSpeed.current) * 0.1;
    targetScrollSpeed.current *= 0.92;

    // Constant base drift + scroll boost
    const baseSpeed = 2.0;
    const warpSpeed = baseSpeed + currentScrollSpeed.current * 15;

    // Subtle rotation
    ref.current.rotation.y += delta * 0.005;

    // Move stars toward camera (positive z direction)
    const geo = ref.current.geometry;
    const posAttr = geo.getAttribute("position");
    const posArray = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3 + 2;
      posArray[idx] += warpSpeed * delta;

      // Reset stars that pass the camera back to the far plane
      if (posArray[idx] > 10) {
        posArray[idx] = -80;
        // Re-randomize x/y for freshness
        const theta = Math.random() * Math.PI * 2;
        const radius = Math.random() * 25 + 2;
        posArray[i * 3] = Math.cos(theta) * radius;
        posArray[i * 3 + 1] = Math.sin(theta) * radius;
      }
    }
    posAttr.needsUpdate = true;
  });

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: starVertexShader,
        fragmentShader: starFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  return (
    <points ref={ref} material={shaderMaterial}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-customColor"
          args={[colors, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
          count={count}
        />
      </bufferGeometry>
    </points>
  );
}

/* ─── Nebula Background Plane ─── */
function Nebula() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh position={[0, 0, -50]}>
      <planeGeometry args={[120, 80]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={nebulaVertexShader}
        fragmentShader={nebulaFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ─── Distant star clusters (tiny static background stars) ─── */
function DistantStars({ count = 800 }: { count?: number }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Spread very wide and far back
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = -40 - Math.random() * 40;
    }
    return pos;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.8}
        sizeAttenuation
        color="#8090c0"
        transparent
        opacity={0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ─── Constellation Lines (kept but enhanced) ─── */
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
        color="#6040a0"
        transparent
        opacity={0.12}
        depthWrite={false}
      />
    </lineSegments>
  );
}

/* ─── Scene ─── */
function Scene() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  return (
    <>
      <WarpStars count={isMobile ? 1000 : 3000} />
      <DistantStars count={isMobile ? 400 : 800} />
      <Nebula />
      <ConstellationLines />
      <ambientLight intensity={0.05} />
    </>
  );
}

/* ─── Canvas wrapper ─── */
export default function Starfield() {
  return (
    <div
      className="fixed inset-0 z-0"
      role="img"
      aria-label="3D space warp background with stars rushing toward the viewer"
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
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
