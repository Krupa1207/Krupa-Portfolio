import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Sphere, Torus, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { useDeviceTier } from "../../hooks/use-device-tier";

function ParticleField({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 18;
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    ref.current.rotation.x = state.clock.elapsedTime * 0.015;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#7dd3fc"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

function CoreOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.4, 3]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#3b1e7a"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.9}
          distort={0.38}
          speed={1.4}
        />
      </Icosahedron>
    </Float>
  );
}

function OrbitRings() {
  const g1 = useRef<THREE.Group>(null);
  const g2 = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (g1.current) g1.current.rotation.z = s.clock.elapsedTime * 0.2;
    if (g2.current) g2.current.rotation.x = s.clock.elapsedTime * 0.15;
  });
  return (
    <>
      <group ref={g1} rotation={[Math.PI / 3, 0, 0]}>
        <Torus args={[2.4, 0.006, 16, 200]}>
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
        </Torus>
      </group>
      <group ref={g2} rotation={[0, 0, Math.PI / 4]}>
        <Torus args={[2.9, 0.004, 16, 200]}>
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.4} />
        </Torus>
      </group>
      <group rotation={[Math.PI / 2.2, Math.PI / 6, 0]}>
        <Torus args={[3.4, 0.003, 16, 200]}>
          <meshBasicMaterial color="#34d399" transparent opacity={0.3} />
        </Torus>
      </group>
    </>
  );
}

function Satellites() {
  const positions: [number, number, number][] = [
    [2.4, 0.3, 0.5],
    [-2.6, -0.5, 0.8],
    [0.6, 2.5, -0.4],
    [-1.2, -2.4, 0.6],
  ];
  return (
    <>
      {positions.map((p, i) => (
        <Float key={i} speed={1.5 + i * 0.2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[0.06, 32, 32]} position={p}>
            <meshBasicMaterial color={i % 2 ? "#7dd3fc" : "#c4b5fd"} />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

function MouseCamera() {
  useFrame((state) => {
    const { mouse, camera } = state;
    camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.03;
    camera.position.y += (mouse.y * 1.0 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  const { dpr, particleCount, antialias, tier } = useDeviceTier();
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      gl={{ antialias, alpha: true, powerPreference: tier === "mobile" ? "low-power" : "high-performance" }}
    >
      <color attach="background" args={["#0a0a15"]} />
      <fog attach="fog" args={["#0a0a15", 8, 18]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#8b5cf6" />
      <pointLight position={[-5, -3, 2]} intensity={1.5} color="#38bdf8" />
      {tier !== "mobile" && <pointLight position={[0, 3, -3]} intensity={1} color="#34d399" />}
      <Suspense fallback={null}>
        <CoreOrb />
        <OrbitRings />
        {tier !== "mobile" && <Satellites />}
        <ParticleField count={particleCount} />
      </Suspense>
      <MouseCamera />
    </Canvas>
  );
}