"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  color: string;
}

function Particles({ color }: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;

  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);

    for (let index = 0; index < count * 3; index += 1) {
      const seed = ((index + 1) * 9301 + 49297) % 233280;
      const normalized = seed / 233280;
      values[index] = (normalized - 0.5) * 4.2;
    }

    return values;
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color={color} transparent opacity={0.42} sizeAttenuation depthWrite={false} />
    </points>
  );
}

interface HeroSceneProps {
  palette: [string, string];
}

export function HeroScene({ palette }: HeroSceneProps) {
  return (
    <Canvas camera={{ position: [0, 0, 2.5], fov: 62 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.45} />
      <Particles color={palette[1]} />
    </Canvas>
  );
}
