'use client';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

// Hand-built bowl of Classic Arrabbiata: penne in tomato sauce, black olives and
// herbs (as in the kitchen's photo). Fits a 2-unit-wide box centred on the origin.
const v = (x: number, y: number) => new THREE.Vector2(x, y);
const bowlProfile = [v(0, -0.35), v(0.5, -0.35), v(0.8, -0.2), v(1.0, 0.2), v(1.02, 0.3), v(0.97, 0.3), v(0.78, -0.12), v(0.48, -0.27), v(0, -0.27)];

// Small seeded RNG so the pile is identical on every load.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One penne: an open tube, sheared so both ends are cut on the diagonal.
function penneGeometry(L = 0.34, R = 0.056) {
  const g = new THREE.CylinderGeometry(R, R, L, 14, 3, true);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + p.getX(i) * 0.9);
  g.computeVertexNormals();
  return g;
}

function speckle() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#efe8d8';
  g.fillRect(0, 0, 256, 256);
  const r = rng(7);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = `rgba(70,60,45,${0.15 + r() * 0.4})`;
    g.beginPath();
    g.arc(r() * 256, r() * 256, 0.4 + r() * 1.2, 0, 7);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2);
  return t;
}

const top = (r: number) => 0.06 + 0.26 * (1 - r * r); // height of the pile at radius r

function Scatter({ count, seed, radius, lift, geometry, children, flat = false, tint }: {
  count: number; seed: number; radius: number; lift: number; geometry: THREE.BufferGeometry; children: React.ReactNode; flat?: boolean; tint?: [string, string];
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const r = rng(seed);
    const o = new THREE.Object3D();
    const a = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const d = Math.sqrt(r()) * radius;
      const ang = r() * Math.PI * 2;
      o.position.set(Math.cos(ang) * d, top(d) + lift * (0.4 + r()), Math.sin(ang) * d);
      if (flat) o.rotation.set(Math.PI / 2 + (r() - 0.5) * 0.7, 0, r() * 6.28);
      else o.rotation.set(Math.PI / 2 + (r() - 0.5) * 1.1, r() * 6.28, r() * 6.28);
      const s = 0.8 + r() * 0.4;
      o.scale.setScalar(s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      if (tint) mesh.setColorAt(i, a.set(tint[0]).lerp(new THREE.Color(tint[1]), r()));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, seed, radius, lift, flat, tint]);
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]}>
      {children}
    </instancedMesh>
  );
}

const PASTA_TINT: [string, string] = ['#d64e27', '#ad2f19']; // sauce-coated penne
const HERB_TINT: [string, string] = ['#3f7a2a', '#6aa03a'];

export function ArrabbiataBowl({ still = false }: { still?: boolean }) {
  const g = useMemo(
    () => ({
      penne: penneGeometry(),
      olive: new THREE.TorusGeometry(0.05, 0.026, 8, 18),
      herb: new THREE.IcosahedronGeometry(0.04, 0).scale(1, 0.25, 1.4),
      ceramic: speckle(),
    }),
    [],
  );
  // Tilted toward the viewer; turns about its own axis so the food stays in view.
  const turn = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (turn.current && !still) turn.current.rotation.y = window.scrollY * 0.0016 + clock.elapsedTime * 0.15;
  });
  return (
    <group rotation={[0.95, 0, 0]} scale={0.82}>
      <group ref={turn}>
      <mesh>
        <latheGeometry args={[bowlProfile, 64]} />
        <meshPhysicalMaterial map={g.ceramic} roughness={0.3} clearcoat={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* sauce */}
      <mesh position={[0, -0.02, 0]} scale={[0.86, 0.3, 0.86]}>
        <sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#a8261a" roughness={0.35} clearcoat={0.6} />
      </mesh>
      <Scatter count={140} seed={3} radius={0.74} lift={0.05} geometry={g.penne} tint={PASTA_TINT}>
        <meshPhysicalMaterial roughness={0.4} clearcoat={0.5} side={THREE.DoubleSide} />
      </Scatter>
      <Scatter count={13} seed={11} radius={0.6} lift={0.1} geometry={g.olive} flat>
        <meshPhysicalMaterial color="#211d1f" roughness={0.25} clearcoat={0.8} />
      </Scatter>
      <Scatter count={60} seed={23} radius={0.7} lift={0.1} geometry={g.herb} flat tint={HERB_TINT}>
        <meshStandardMaterial roughness={0.7} />
      </Scatter>
      </group>
    </group>
  );
}
