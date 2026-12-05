'use client';
import { useMemo } from 'react';
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Scatter } from './Scatter';
import { glassMaterial, jitter, shadowTexture, strawTexture, strawberrySliceTexture } from './materials';

// Hand-built strawberry iced tea in a tapered tumbler: irregular ice,
// condensation, strawberry slices pressed to the glass and one on the rim.
// Fits a 2-unit-tall box centred on the origin.
const v = (x: number, y: number) => new THREE.Vector2(x, y);
const glassProfile = [v(0, -1), v(0.4, -1), v(0.43, -0.99), v(0.445, -0.96), v(0.62, 0.995), v(0.612, 1.002), v(0.598, 0.995), v(0.415, -0.86), v(0, -0.86)];
const teaProfile = [v(0, -0.855), v(0.38, -0.855), v(0.54, 0.7), v(0, 0.7)];
const outerR = (y: number) => 0.445 + (y + 0.96) * (0.175 / 1.955);

// Strawberry silhouette, u = 0 at the tip, 1 at the shoulders.
const BERRY_H = 0.37;
const berryR = (u: number) => 0.165 * 1.6 * Math.pow(u, 0.55) * Math.pow(1 - u * 0.98, 0.32);
const berryProfile = Array.from({ length: 25 }, (_, i) => v(berryR(i / 24), (i / 24) * BERRY_H - 0.2));

const ICE: [number, number, number, number, number][] = [
  // x, y, z, rot, size
  [-0.22, 0.7, 0.15, 0.4, 0.3],
  [0.2, 0.72, -0.15, 1.1, 0.29],
  [0.05, 0.8, 0.25, 2.0, 0.27],
  [-0.19, 0.84, -0.19, 0.9, 0.26],
  [0.26, 0.86, 0.13, 2.6, 0.24],
  [0.0, 0.97, -0.03, 1.7, 0.26],
  [-0.29, 0.9, 0.0, 0.2, 0.22],
];
const SLICES: [number, number, number][] = [
  // angle around the glass, height, roll
  [0.5, -0.35, 0.3],
  [2.3, 0.05, -0.5],
  [4.1, -0.6, 0.9],
  [5.4, 0.3, -0.2],
];

const placeIce = (o: THREE.Object3D, r: () => number, i: number) => {
  const [x, y, z, rot, s] = ICE[i];
  o.position.set(x, y, z);
  o.rotation.set(rot * 0.6, rot, rot * 0.3);
  o.scale.set(s * (0.92 + r() * 0.16), s * (0.85 + r() * 0.2), s * (0.92 + r() * 0.16));
};
const placeCore = (o: THREE.Object3D, r: () => number, i: number) => {
  placeIce(o, r, i);
  o.scale.multiplyScalar(0.55);
};
// Beads of condensation on the cold part of the glass, plus a few runs.
const DROPS = 220;
const placeDrop = (o: THREE.Object3D, r: () => number, i: number) => {
  const y = -0.93 + Math.pow(r(), 0.8) * 1.5;
  const a = r() * Math.PI * 2;
  const rad = outerR(y) + 0.004;
  o.position.set(Math.sin(a) * rad, y, Math.cos(a) * rad);
  o.rotation.set(0, a, 0);
  const s = 0.006 + Math.pow(r(), 3) * 0.022;
  const run = i % 23 === 0;
  o.scale.set(s, run ? s * 5 : s * (1 + r() * 0.3), s * 0.45);
  if (run) o.position.y -= s * 4;
};
const placeSeed = (o: THREE.Object3D, r: () => number, i: number) => {
  const ring = Math.floor(i / 9);
  const u = 0.1 + ring * 0.095 + r() * 0.02;
  const a = (i % 9) * ((Math.PI * 2) / 9) + (ring % 2) * 0.35 + r() * 0.12;
  const rad = berryR(u) + 0.002;
  o.position.set(Math.sin(a) * rad, u * BERRY_H - 0.2, Math.cos(a) * rad);
  o.rotation.set(-0.4, a, 0);
  o.scale.set(0.008, 0.012, 0.005);
};

function iceGeometry() {
  let g: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const t = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    t.fromBufferAttribute(p, i);
    t.lerp(t.clone().normalize().multiplyScalar(0.6), 0.32);
    p.setXYZ(i, t.x, t.y, t.z);
  }
  return jitter(g, 0.035, 3);
}

function teaGradient() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#f6a77e');
  grad.addColorStop(0.25, '#e8604c');
  grad.addColorStop(0.7, '#c42a3a');
  grad.addColorStop(1, '#9c1430');
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function IcedTea() {
  const a = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.17);
    s.bezierCurveTo(0.14, -0.1, 0.18, 0.06, 0.12, 0.13);
    s.bezierCurveTo(0.07, 0.17, 0.02, 0.16, 0, 0.15);
    s.bezierCurveTo(-0.02, 0.16, -0.07, 0.17, -0.12, 0.13);
    s.bezierCurveTo(-0.18, 0.06, -0.14, -0.1, 0, -0.17);
    const sliceMap = strawberrySliceTexture();
    sliceMap.repeat.set(1 / 0.34, 1 / 0.34);
    sliceMap.offset.set(0.5, 0.5);
    const straw = strawTexture();
    return {
      slice: new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 18 }),
      sliceMats: [
        new THREE.MeshPhysicalMaterial({ map: sliceMap, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.35 }),
        new THREE.MeshPhysicalMaterial({ color: '#c3122c', roughness: 0.35, clearcoat: 0.6 }),
      ],
      tea: teaGradient(),
      ice: iceGeometry(),
      drop: new THREE.SphereGeometry(1, 10, 8),
      seed: new THREE.SphereGeometry(1, 6, 5),
      glass: glassMaterial(),
      iceMat: glassMaterial({ base: 0.16, edge: 0.6, tint: '#eef9ff', edgeColor: '#e4f1f4', edgeMix: 0.7 }),
      dropMat: glassMaterial({ base: 0.1, edge: 0.5, edgeColor: '#f4f1ea', edgeMix: 0.6 }),
      straw,
      shadow: shadowTexture(),
    };
  }, []);

  return (
    <group scale={[0.88, 1, 0.88]}>
      {/* contact shadow */}
      <mesh position={[0, -1.004, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshBasicMaterial map={a.shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* tea */}
      <mesh>
        <latheGeometry args={[teaProfile, 64]} />
        <meshPhysicalMaterial map={a.tea} emissiveMap={a.tea} emissive="#ffffff" emissiveIntensity={0.32} roughness={0.12} clearcoat={0.8} />
      </mesh>
      {/* ice: clear shell + cloudy core */}
      <Scatter count={ICE.length} seed={5} geometry={a.ice} place={placeCore}>
        <meshStandardMaterial color="#ffffff" emissive="#dfeef2" emissiveIntensity={0.25} roughness={1} transparent opacity={0.55} depthWrite={false} />
      </Scatter>
      <Scatter count={ICE.length} seed={5} geometry={a.ice} place={placeIce}>
        <primitive object={a.iceMat} attach="material" />
      </Scatter>
      {/* strawberry slices pressed to the glass */}
      {SLICES.map(([ang, y, roll], i) => {
        const r = 0.385 + (y + 0.855) * 0.103;
        return (
          <group key={i} position={[Math.sin(ang) * r, y, Math.cos(ang) * r]} rotation={[0, ang, 0]}>
            <mesh geometry={a.slice} material={a.sliceMats} rotation={[0, 0, roll]} position={[0, 0, -0.012]} />
          </group>
        );
      })}
      {/* whole strawberry on the rim */}
      <group position={[0.56, 1.02, 0.12]} rotation={[0.2, 0, -0.75]}>
        <mesh>
          <latheGeometry args={[berryProfile, 36]} />
          <meshPhysicalMaterial color="#cf1730" roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.1} sheen={0.4} sheenColor="#ff8a8a" />
        </mesh>
        <Scatter count={63} seed={9} geometry={a.seed} place={placeSeed}>
          <meshStandardMaterial color="#e2b84c" roughness={0.5} />
        </Scatter>
        {Array.from({ length: 8 }, (_, i) => {
          const ang = (i / 8) * Math.PI * 2;
          return (
            <group key={i} position={[0, BERRY_H - 0.215, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0, 0, 0.05]} rotation={[1.25 + (i % 2) * 0.2, 0, 0]} scale={[1, 1, 0.25]}>
                <coneGeometry args={[0.028, 0.12, 5]} />
                <meshStandardMaterial color="#4f8a2c" roughness={0.65} />
              </mesh>
            </group>
          );
        })}
        <mesh position={[0, BERRY_H - 0.17, 0]} rotation={[0.2, 0, 0.1]}>
          <cylinderGeometry args={[0.007, 0.01, 0.07, 8]} />
          <meshStandardMaterial color="#5f8d33" roughness={0.6} />
        </mesh>
      </group>
      {/* paper straw: hollow */}
      <group position={[-0.12, 0.42, -0.1]} rotation={[0.1, 0, 0.2]}>
        <mesh>
          <cylinderGeometry args={[0.036, 0.036, 2.1, 24, 1, true]} />
          <meshStandardMaterial map={a.straw} roughness={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.031, 0.031, 2.1, 24, 1, true]} />
          <meshStandardMaterial color="#cfc6b4" roughness={0.9} side={THREE.BackSide} />
        </mesh>
        <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.031, 0.036, 24]} />
          <meshStandardMaterial color="#efe8da" roughness={0.8} />
        </mesh>
      </group>
      {/* glass, drawn after the contents */}
      <mesh renderOrder={2} material={a.glass}>
        <latheGeometry args={[glassProfile, 96]} />
      </mesh>
      <Scatter count={DROPS} seed={13} geometry={a.drop} place={placeDrop} renderOrder={3}>
        <primitive object={a.dropMat} attach="material" />
      </Scatter>
    </group>
  );
}
