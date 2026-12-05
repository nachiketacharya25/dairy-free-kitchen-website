'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Scatter } from './Scatter';
import { jitter, speckleTexture } from './materials';

// Hand-built bowl of Classic Arrabbiata: penne rigate in a chunky tomato sauce,
// black olives, torn basil and chilli flakes, in a speckled stoneware bowl.
// Fits a 2-unit-wide box centred on the origin.
const v = (x: number, y: number) => new THREE.Vector2(x, y);
const bowlProfile = [v(0, -0.35), v(0.5, -0.35), v(0.8, -0.2), v(1.0, 0.2), v(1.02, 0.29), v(0.97, 0.3), v(0.78, -0.12), v(0.48, -0.27), v(0, -0.27)];
const top = (r: number) => 0.06 + 0.26 * (1 - r * r); // height of the pile at radius r

// Penne rigate: a ridged open tube, sheared so both ends are cut on the diagonal.
function penneGeometry(L = 0.34, R = 0.056) {
  const g = new THREE.CylinderGeometry(R, R, L, 40, 4, true);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const f = 1 + 0.035 * Math.cos(Math.atan2(z, x) * 18);
    p.setXYZ(i, x * f, p.getY(i) + x * 0.9, z * f);
  }
  g.computeVertexNormals();
  return g;
}

// A torn basil leaf, cupped along its midrib.
function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.1);
  s.bezierCurveTo(0.055, -0.06, 0.06, 0.04, 0, 0.11);
  s.bezierCurveTo(-0.06, 0.04, -0.055, -0.06, 0, -0.1);
  const g = new THREE.ShapeGeometry(s, 10);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    p.setZ(i, x * x * 9 - y * y * 1.2);
  }
  g.computeVertexNormals();
  return g;
}

function pile(o: THREE.Object3D, r: () => number, radius: number, lift: number) {
  const d = Math.sqrt(r()) * radius;
  const a = r() * Math.PI * 2;
  o.position.set(Math.cos(a) * d, top(d) + lift * (0.4 + r()), Math.sin(a) * d);
}
const placePenne = (o: THREE.Object3D, r: () => number) => {
  pile(o, r, 0.74, 0.05);
  o.rotation.set(Math.PI / 2 + (r() - 0.5) * 1.1, r() * 6.28, r() * 6.28);
  o.scale.setScalar(0.85 + r() * 0.3);
};
const placeFlat = (radius: number, lift: number, size: number) => (o: THREE.Object3D, r: () => number) => {
  pile(o, r, radius, lift);
  o.rotation.set(Math.PI / 2 + (r() - 0.5) * 0.7, 0, r() * 6.28);
  o.scale.setScalar(size * (0.75 + r() * 0.5));
};
const placeChunk = (o: THREE.Object3D, r: () => number) => {
  pile(o, r, 0.7, 0.03);
  o.rotation.set(r() * 6, r() * 6, r() * 6);
  o.scale.set(0.8 + r() * 0.6, 0.5 + r() * 0.4, 0.8 + r() * 0.6);
};
const placeLeaf = (o: THREE.Object3D, r: () => number) => {
  pile(o, r, 0.42, 0.12);
  o.rotation.set(-Math.PI / 2 + (r() - 0.5) * 0.6, (r() - 0.5) * 0.5, r() * 6.28);
  o.scale.setScalar(0.85 + r() * 0.5);
};
const placeOlive = placeFlat(0.6, 0.1, 1);
const placeHerb = placeFlat(0.7, 0.1, 1);
const placeFlake = placeFlat(0.72, 0.09, 1);

const PASTA_TINT = ['#de6a36', '#c4401e', '#9c2716'];
const CHUNK_TINT = ['#c42a1c', '#8a1610'];
const HERB_TINT = ['#2f6a22', '#5e9a34'];
const BASIL_TINT = ['#2d6b1f', '#3f8a2a'];
const FLAKE_TINT = ['#8e1a10', '#d8401c', '#f08a35'];

export function ArrabbiataBowl({ still = false }: { still?: boolean }) {
  const g = useMemo(
    () => ({
      penne: penneGeometry(),
      olive: new THREE.TorusGeometry(0.05, 0.026, 10, 20),
      herb: new THREE.IcosahedronGeometry(0.04, 0).scale(1, 0.25, 1.4),
      flake: new THREE.IcosahedronGeometry(0.013, 0).scale(1, 0.25, 0.7),
      chunk: jitter(new THREE.IcosahedronGeometry(0.05, 1), 0.012, 2),
      leaf: leafGeometry(),
      sauce: jitter(new THREE.SphereGeometry(1, 56, 24, 0, Math.PI * 2, 0, Math.PI / 2), 0.025, 4),
      ceramic: speckleTexture(),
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
          <latheGeometry args={[bowlProfile, 96]} />
          <meshPhysicalMaterial map={g.ceramic} roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.12} side={THREE.DoubleSide} />
        </mesh>
        {/* glazed rim */}
        <mesh position={[0, 0.295, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.995, 0.024, 12, 120]} />
          <meshPhysicalMaterial color="#6b4630" roughness={0.25} clearcoat={1} />
        </mesh>
        {/* sauce */}
        <mesh geometry={g.sauce} position={[0, -0.02, 0]} scale={[0.86, 0.3, 0.86]}>
          <meshPhysicalMaterial color="#9e2316" roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.2} />
        </mesh>
        <Scatter count={150} seed={3} geometry={g.penne} place={placePenne} tint={PASTA_TINT}>
          <meshPhysicalMaterial roughness={0.42} clearcoat={0.55} clearcoatRoughness={0.25} side={THREE.DoubleSide} />
        </Scatter>
        <Scatter count={28} seed={31} geometry={g.chunk} place={placeChunk} tint={CHUNK_TINT}>
          <meshPhysicalMaterial roughness={0.25} clearcoat={0.9} />
        </Scatter>
        <Scatter count={13} seed={11} geometry={g.olive} place={placeOlive}>
          <meshPhysicalMaterial color="#1d1719" roughness={0.22} clearcoat={0.9} />
        </Scatter>
        <Scatter count={45} seed={23} geometry={g.herb} place={placeHerb} tint={HERB_TINT}>
          <meshStandardMaterial roughness={0.7} />
        </Scatter>
        <Scatter count={90} seed={29} geometry={g.flake} place={placeFlake} tint={FLAKE_TINT}>
          <meshStandardMaterial roughness={0.6} />
        </Scatter>
        <Scatter count={6} seed={37} geometry={g.leaf} place={placeLeaf} tint={BASIL_TINT}>
          <meshPhysicalMaterial roughness={0.45} sheen={0.5} sheenColor="#9fd27a" side={THREE.DoubleSide} />
        </Scatter>
      </group>
    </group>
  );
}
