import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function HelixParticles() {
  const mesh = useRef();
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 6;
      const r = 3;
      pos[i * 3] = Math.cos(t) * r + (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = (i / count) * 20 - 10;
      pos[i * 3 + 2] = Math.sin(t) * r + (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    mesh.current.rotation.y = clock.getElapsedTime() * 0.1;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#6366f1" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function FloatingRings() {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.rotation.x = clock.getElapsedTime() * 0.15;
    group.current.rotation.z = clock.getElapsedTime() * 0.08;
  });
  return (
    <group ref={group}>
      {[3, 4.5, 6].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.5]}>
          <torusGeometry args={[r, 0.02, 8, 60]} />
          <meshStandardMaterial color={['#6366f1','#8b5cf6','#06b6d4'][i]} transparent opacity={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 12], fov: 60 }} gl={{ alpha: true, antialias: false }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#6366f1" />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#06b6d4" />
        <HelixParticles />
        <FloatingRings />
      </Canvas>
    </div>
  );
}
