'use client';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Scatter } from './Scatter';
import { crustTexture, jitter, shadowTexture, tortillaTexture } from './materials';

// Hand-built Crispy Chili Tofu Wrap, as in the kitchen's photo: two halves cut
// on the diagonal, on a white plate, faces packed with crisp tofu, slaw,
// peppers and a spicy mayo drizzle. Fits a 2-unit-wide box.
const L = 1.0; // length of one half
const R = 0.3; // tortilla radius
const K = 0.38; // diagonal of the cut: z shifts by K per unit of x at the front
const FRONT = L / 2;
const face = (x: number) => FRONT + x * K; // z of the cut plane at x

// Shear a geometry along the wrap's axis so its front end follows the cut.
function shear<T extends THREE.BufferGeometry>(g: T) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    p.setZ(i, z + x * K * ((z + L / 2) / L));
  }
  g.computeVertexNormals();
  return g;
}

const v = (x: number, y: number) => new THREE.Vector2(x, y);
const plateProfile = [v(0, -0.4), v(0.55, -0.4), v(0.58, -0.43), v(0.63, -0.43), v(0.67, -0.4), v(0.98, -0.33), v(1.02, -0.31), v(1.0, -0.298), v(0.95, -0.312), v(0.66, -0.372), v(0, -0.372)];

function tubeGeometry(radius: number, arc = Math.PI * 2, start = 0) {
  const g = new THREE.CylinderGeometry(radius, radius, L, 64, 10, true, start, arc);
  g.rotateX(Math.PI / 2);
  // a rolled wrap is not a perfect cylinder: slightly flattened, gently lumpy
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const bump = 1 + 0.025 * Math.sin(z * 9 + x * 6) + 0.015 * Math.sin(Math.atan2(y, x) * 5);
    p.setXYZ(i, x * bump * 1.04, y * bump * 0.94, z);
  }
  return shear(g);
}

function cubeGeometry() {
  let g: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3);
  g.deleteAttribute('normal');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const t = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    t.fromBufferAttribute(p, i);
    t.lerp(t.clone().normalize().multiplyScalar(0.62), 0.22);
    p.setXYZ(i, t.x, t.y, t.z);
  }
  jitter(g, 0.06, 8);
  // box UVs were dropped by the merge: project the crust texture from position
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) + p.getZ(i) * 0.7;
    uv[i * 2 + 1] = p.getY(i) + p.getZ(i) * 0.3;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

function slawTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d9e3bd';
  g.fillRect(0, 0, 256, 256);
  let s = 3;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const cols = ['#c5da92', '#f2f0de', '#e8ecc8', '#8a3a7a', '#a8d06a', '#e98a3a'];
  g.lineCap = 'round';
  for (let i = 0; i < 520; i++) {
    g.strokeStyle = cols[Math.floor(r() * cols.length)];
    g.lineWidth = 1.5 + r() * 2.5;
    const x = r() * 256;
    const y = r() * 256;
    const a = r() * Math.PI;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * 12 + r() * 8, y + Math.sin(a) * 12, x + Math.cos(a) * 26, y + Math.sin(a) * 26);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drizzleGeometry() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) {
    const x = -0.21 + (i / 12) * 0.42;
    const y = 0.12 - (i / 12) * 0.2 + (i % 2 ? 0.07 : -0.05);
    pts.push(new THREE.Vector3(x, y, face(x) + 0.075));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.02, 8);
}

// Point on the cut face, inside the tortilla.
function onFace(o: THREE.Object3D, r: () => number, spread: number, out: number) {
  const d = Math.sqrt(r()) * R * spread;
  const a = r() * Math.PI * 2;
  const x = Math.cos(a) * d;
  o.position.set(x, Math.sin(a) * d, face(x) + out * (0.3 + r()));
}
const placeTofu = (o: THREE.Object3D, r: () => number) => {
  onFace(o, r, 0.72, 0.05);
  o.rotation.set(r() * 6, r() * 6, r() * 6);
  o.scale.setScalar(0.105 + r() * 0.035);
};
const placeStrip = (o: THREE.Object3D, r: () => number) => {
  onFace(o, r, 0.85, 0.035);
  o.rotation.set((r() - 0.5) * 0.8, (r() - 0.5) * 0.8, r() * 6.28);
};
const placeShred = (o: THREE.Object3D, r: () => number) => {
  onFace(o, r, 0.9, 0.03);
  o.rotation.set(r() * 6, r() * 6, r() * 6);
  o.scale.set(1, 0.6 + r() * 0.8, 1);
};

const PEPPER_TINT = ['#d8321e', '#ef5a2a'];
const CAPSICUM_TINT = ['#3f8f2a', '#6cb33a'];
const SHRED_TINT = ['#7b2a6c', '#c9dc95', '#f1efdc', '#e98a3a'];

type Geo = ReturnType<typeof useGeometry>;
function useGeometry() {
  return useMemo(() => {
    const tortilla = tortillaTexture();
    tortilla.repeat.set(2, 1);
    return {
      outer: tubeGeometry(R),
      inner: tubeGeometry(R * 0.84, Math.PI * 1.45, 0.6),
      edge: shear(new THREE.TorusGeometry(R * 1.01, 0.012, 8, 96).translate(0, 0, FRONT).scale(1.04, 0.94, 1)),
      bed: shear(new THREE.CircleGeometry(R * 0.97, 48).translate(0, 0, FRONT - 0.004).scale(1.04, 0.94, 1)),
      back: new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2),
      tofu: cubeGeometry(),
      strip: new THREE.BoxGeometry(0.03, 0.2, 0.025),
      shred: new THREE.BoxGeometry(0.008, 0.1, 0.006),
      drizzle: drizzleGeometry(),
      tortilla,
      crust: crustTexture(),
      slaw: slawTexture(),
    };
  }, []);
}

function Half({ g, seed }: { g: Geo; seed: number }) {
  return (
    <group>
      <mesh geometry={g.outer}>
        <meshPhysicalMaterial map={g.tortilla} roughness={0.78} sheen={0.3} sheenColor="#fff4dc" side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.inner}>
        <meshStandardMaterial map={g.tortilla} color="#f3e6c8" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={g.edge}>
        <meshStandardMaterial color="#efdcb0" roughness={0.8} />
      </mesh>
      {/* folded, closed back end */}
      <mesh geometry={g.back} position={[0, 0, -L / 2]} scale={[1.04, 0.94, 0.55]}>
        <meshPhysicalMaterial map={g.tortilla} roughness={0.78} sheen={0.3} sheenColor="#fff4dc" />
      </mesh>
      {/* filling */}
      <mesh geometry={g.bed}>
        <meshStandardMaterial map={g.slaw} roughness={0.7} />
      </mesh>
      <Scatter count={70} seed={seed} geometry={g.shred} place={placeShred} tint={SHRED_TINT}>
        <meshStandardMaterial roughness={0.6} />
      </Scatter>
      <Scatter count={5} seed={seed + 1} geometry={g.strip} place={placeStrip} tint={PEPPER_TINT}>
        <meshPhysicalMaterial roughness={0.3} clearcoat={0.8} />
      </Scatter>
      <Scatter count={4} seed={seed + 2} geometry={g.strip} place={placeStrip} tint={CAPSICUM_TINT}>
        <meshPhysicalMaterial roughness={0.3} clearcoat={0.8} />
      </Scatter>
      <Scatter count={8} seed={seed + 3} geometry={g.tofu} place={placeTofu}>
        <meshPhysicalMaterial map={g.crust} roughness={0.55} clearcoat={0.5} clearcoatRoughness={0.4} />
      </Scatter>
      <mesh geometry={g.drizzle}>
        <meshPhysicalMaterial color="#e89a7c" roughness={0.25} clearcoat={0.9} />
      </mesh>
    </group>
  );
}

export function CrispyTofuWrap({ still = false }: { still?: boolean }) {
  const g = useGeometry();
  const shadow = useMemo(() => shadowTexture(), []);
  // Looks down onto the plate like the photo; sways so the cut faces stay in view.
  const turn = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (turn.current && !still) turn.current.rotation.y = Math.sin(window.scrollY * 0.002 + clock.elapsedTime * 0.35) * 0.16;
  });
  return (
    <group rotation={[0.42, 0, 0]} scale={0.92}>
      <group ref={turn}>
        <mesh position={[0, -0.432, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
          <planeGeometry args={[2.6, 2.6]} />
          <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh>
          <latheGeometry args={[plateProfile, 96]} />
          <meshPhysicalMaterial color="#f7f5ef" roughness={0.18} clearcoat={1} clearcoatRoughness={0.05} side={THREE.DoubleSide} />
        </mesh>
        {/* front half, lying on the plate */}
        <group position={[0.3, -0.08, 0.2]} rotation={[0, -0.2, 0]}>
          <Half g={g} seed={101} />
        </group>
        {/* back half, propped against it */}
        <group position={[-0.34, 0.07, -0.18]} rotation={[-0.22, 0.32, 0.1]}>
          <Half g={g} seed={202} />
        </group>
      </group>
    </group>
  );
}
