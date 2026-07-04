import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, PresentationControls } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

export type EducationModelKind = "laptop" | "law" | "briefcase";

function Laptop() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.3;
  });
  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {/* base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.1, 1.5]} />
        <meshStandardMaterial color="#1a1a1f" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* screen */}
      <group position={[0, 0.05, -0.7]} rotation={[-1.15, 0, 0]}>
        <mesh position={[0, 0.75, 0]}>
          <boxGeometry args={[2.2, 1.5, 0.08]} />
          <meshStandardMaterial color="#0d0d12" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.75, 0.045]}>
          <planeGeometry args={[2.05, 1.35]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>
      </group>
      {/* trackpad */}
      <mesh position={[0, 0.055, 0.25]}>
        <boxGeometry args={[0.9, 0.01, 0.55]} />
        <meshStandardMaterial color="#2a2a30" metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

function LawScales() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.4;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    }
  });
  return (
    <group ref={ref} position={[0, -0.3, 0]}>
      {/* base */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.6, 0.7, 0.15, 32]} />
        <meshStandardMaterial color="#c9a94a" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* pillar */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.4, 16]} />
        <meshStandardMaterial color="#e0c060" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* beam */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 0.06, 0.06]} />
        <meshStandardMaterial color="#e0c060" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* pans */}
      {[-0.8, 0.8].map((x) => (
        <group key={x} position={[x, 0.5, 0]}>
          <mesh>
            <cylinderGeometry args={[0.28, 0.32, 0.05, 24]} />
            <meshStandardMaterial color="#f4d97a" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 0.3, 8]} />
            <meshStandardMaterial color="#e0c060" metalness={1} roughness={0.1} />
          </mesh>
        </group>
      ))}
      {/* top ornament */}
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#f4d97a" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  );
}

function Briefcase() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.35;
  });
  return (
    <group ref={ref} position={[0, -0.1, 0]}>
      <mesh>
        <boxGeometry args={[2, 1.4, 0.5]} />
        <meshStandardMaterial color="#3a2418" metalness={0.4} roughness={0.55} />
      </mesh>
      {/* handle */}
      <mesh position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.05, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#1a1a1f" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* clasps */}
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.15, 0.26]}>
          <boxGeometry args={[0.2, 0.12, 0.05]} />
          <meshStandardMaterial color="#c9a94a" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      {/* seam */}
      <mesh position={[0, 0.15, 0.251]}>
        <boxGeometry args={[2.01, 0.02, 0.01]} />
        <meshStandardMaterial color="#1a1a1f" />
      </mesh>
    </group>
  );
}

function Model({ kind }: { kind: EducationModelKind }) {
  if (kind === "laptop") return <Laptop />;
  if (kind === "law") return <LawScales />;
  return <Briefcase />;
}

export function EducationModel({ kind }: { kind: EducationModelKind }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-48 w-full" aria-hidden />;
  }

  return (
    <div className="h-48 w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0.6, 4], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 2]} intensity={1.2} />
        <pointLight position={[-3, 2, -2]} intensity={0.8} color="#22d3ee" />
        <PresentationControls
          global
          polar={[-0.3, 0.3]}
          azimuth={[-0.8, 0.8]}
          snap
        >
          <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
            <Model kind={kind} />
          </Float>
        </PresentationControls>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>
    </div>
  );
}