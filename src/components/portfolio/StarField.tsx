import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useDeviceTier } from "../../hooks/use-device-tier";

function FlowingStars({ count, speed }: { count: number; speed: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, sizes, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#7dd3fc"),
      new THREE.Color("#a78bfa"),
      new THREE.Color("#f0abfc"),
      new THREE.Color("#ffffff"),
    ];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      sizes[i] = Math.random() * 0.8 + 0.2;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    return { positions, sizes, colors };
  }, [count]);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const arr = pts.geometry.attributes.position.array as Float32Array;
    const d = delta * speed;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i + 1] -= d * (0.5 + (arr[i + 2] + 8) / 22);
      if (arr[i + 1] < -15) arr[i + 1] = 15;
    }
    pts.geometry.attributes.position.needsUpdate = true;
    pts.rotation.z += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LightRibbons() {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!g.current) return;
    g.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.1) * 0.15;
  });
  return (
    <group ref={g}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[i * 3 - 3, 0, -4 - i]} rotation={[0, 0, Math.PI / 6 + i * 0.2]}>
          <planeGeometry args={[0.4, 40, 1, 20]} />
          <meshBasicMaterial
            color={i === 0 ? "#8b5cf6" : i === 1 ? "#38bdf8" : "#f0abfc"}
            transparent
            opacity={0.06}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export function StarField() {
  const { dpr, particleCount, antialias, reducedMotion, tier } = useDeviceTier();
  if (reducedMotion) return null;

  const count = Math.round(particleCount * 0.6);
  const speed = tier === "mobile" ? 0.6 : 1.1;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ maskImage: "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)" }}
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias, alpha: true, powerPreference: tier === "mobile" ? "low-power" : "high-performance" }}
      >
        <FlowingStars count={count} speed={speed} />
        <LightRibbons />
      </Canvas>
    </div>
  );
}