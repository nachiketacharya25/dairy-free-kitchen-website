'use client';
import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';

// Hand-built strawberry iced tea. Fits a 2-unit-tall box centred on the origin.
const v = (x: number, y: number) => new THREE.Vector2(x, y);
const glassProfile = [v(0, -1), v(0.42, -1), v(0.445, -0.97), v(0.62, 1), v(0.598, 1), v(0.415, -0.86), v(0, -0.86)];
const teaProfile = [v(0, -0.855), v(0.38, -0.855), v(0.54, 0.7), v(0, 0.7)];
const berryProfile = [v(0, -0.2), v(0.07, -0.17), v(0.14, -0.06), v(0.16, 0.06), v(0.11, 0.15), v(0, 0.17)];

const ICE: [number, number, number, number, number][] = [
  // x, y, z, rotY, size
  [-0.24, 0.72, 0.16, 0.4, 0.3],
  [0.22, 0.74, -0.16, 1.1, 0.28],
  [0.04, 0.8, 0.26, 2.0, 0.27],
  [-0.2, 0.84, -0.2, 0.9, 0.25],
  [0.27, 0.86, 0.14, 2.6, 0.24],
  [0.0, 0.98, -0.02, 1.7, 0.26],
  [-0.3, 0.9, 0.0, 0.2, 0.22],
];
const SLICES: [number, number, number][] = [
  // angle around the glass, height, roll
  [0.5, -0.35, 0.3],
  [2.3, 0.05, -0.5],
  [4.1, -0.6, 0.9],
  [5.4, 0.3, -0.2],
];

function teaGradient() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#f7b48a');
  grad.addColorStop(0.3, '#ee6a55');
  grad.addColorStop(1, '#c4203c');
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function IcedTea() {
  const { slice, tea } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.17);
    s.bezierCurveTo(0.16, -0.08, 0.17, 0.1, 0.08, 0.14);
    s.bezierCurveTo(0.04, 0.16, 0.01, 0.14, 0, 0.12);
    s.bezierCurveTo(-0.01, 0.14, -0.04, 0.16, -0.08, 0.14);
    s.bezierCurveTo(-0.17, 0.1, -0.16, -0.08, 0, -0.17);
    return { slice: new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), tea: teaGradient() };
  }, []);

  return (
    <group scale={[0.88, 1, 0.88]}>
      {/* tea */}
      <mesh>
        <latheGeometry args={[teaProfile, 48]} />
        <meshPhysicalMaterial map={tea} roughness={0.2} clearcoat={0.6} />
      </mesh>
      {/* ice */}
      {ICE.map(([x, y, z, r, s], i) => (
        <RoundedBox key={i} args={[s, s, s]} radius={0.05} smoothness={3} position={[x, y, z]} rotation={[r * 0.6, r, r * 0.3]}>
          <meshPhysicalMaterial color="#d3ebf0" roughness={0.04} clearcoat={1} envMapIntensity={2.6} />
        </RoundedBox>
      ))}
      {/* strawberry slices pressed to the glass */}
      {SLICES.map(([a, y, roll], i) => {
        const r = 0.385 + (y + 0.855) * 0.103; // just outside the tea, inside the glass
        return (
          <group key={i} position={[Math.sin(a) * r, y, Math.cos(a) * r]} rotation={[0, a, 0]}>
            <group rotation={[0, 0, roll]}>
              <mesh geometry={slice} position={[0, 0, -0.015]}>
                <meshStandardMaterial color="#d81f33" roughness={0.45} />
              </mesh>
              <mesh geometry={slice} position={[0, 0.005, -0.012]} scale={[0.62, 0.62, 1.25]}>
                <meshStandardMaterial color="#f9c1b6" roughness={0.6} />
              </mesh>
            </group>
          </group>
        );
      })}
      {/* whole strawberry on the rim */}
      <group position={[0.56, 1.02, 0.12]} rotation={[0.2, 0, -0.75]}>
        <mesh>
          <latheGeometry args={[berryProfile, 24]} />
          <meshPhysicalMaterial color="#d81f33" roughness={0.35} clearcoat={0.5} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.sin(i * 1.257) * 0.06, 0.17, Math.cos(i * 1.257) * 0.06]} rotation={[Math.cos(i * 1.257) * 1.1, 0, -Math.sin(i * 1.257) * 1.1]} scale={[1, 1, 0.35]}>
            <coneGeometry args={[0.035, 0.11, 6]} />
            <meshStandardMaterial color="#4c8a2c" roughness={0.6} />
          </mesh>
        ))}
      </group>
      {/* straw */}
      <mesh position={[-0.12, 0.42, -0.1]} rotation={[0.1, 0, 0.2]}>
        <cylinderGeometry args={[0.035, 0.035, 2.1, 16]} />
        <meshStandardMaterial color="#f3ecdd" roughness={0.7} />
      </mesh>
      {/* glass, drawn last so the contents show through */}
      <mesh renderOrder={2}>
        <latheGeometry args={[glassProfile, 64]} />
        <meshPhysicalMaterial transmission={1} thickness={0.08} ior={1.45} roughness={0.03} clearcoat={1} envMapIntensity={1.8} color="#ffffff" />
      </mesh>
    </group>
  );
}
