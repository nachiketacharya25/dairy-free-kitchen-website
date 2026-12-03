'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useTexture } from '@react-three/drei';
import { IcedTea } from './IcedTea';
import { ArrabbiataBowl } from './ArrabbiataBowl';
import { useWorld } from '@/components/world/WorldProvider';
import type { World } from '@/components/world/fighters';
import { cutoutOf, photos } from '@/content/images';

// One fixed, click-through canvas over the page. The model travels between the
// DOM elements marked [data-stage] (optional data-rot="x,y,z") as you scroll:
// it sits on whichever anchor is at mid-screen and glides to the next one.

const wrapCut = cutoutOf(photos.chiliTofuWrap);

function WrapCard() {
  const map = useTexture(wrapCut.src);
  const w = 3.1;
  return (
    <mesh rotation={[0, 0, -0.12]}>
      <planeGeometry args={[w, (w * wrapCut.height) / wrapCut.width]} />
      <meshBasicMaterial map={map} transparent toneMapped={false} />
    </mesh>
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const FOV = 30;
const DIST = 10;

function Rig({ still }: { still: boolean }) {
  const { world } = useWorld();
  const [shown, setShown] = useState<World>(world);
  const group = useRef<THREE.Group>(null!);
  const k = useRef(0); // swap progress: 0 hidden, 1 shown
  const first = useRef(true);
  const size = useThree((s) => s.size);

  useFrame((state, dt) => {
    const g = group.current;
    const anchors = document.querySelectorAll<HTMLElement>('[data-stage]');
    if (!anchors.length) {
      g.visible = false;
      return;
    }
    const mid = size.height / 2;
    const rects = Array.from(anchors, (el) => ({ r: el.getBoundingClientRect(), rot: (el.dataset.rot ?? '0,0,0').split(',').map(Number) }));
    const i = rects.findIndex(({ r }) => r.top + r.height / 2 > mid);
    let a = rects[0];
    let b = rects[0];
    let t = 0;
    if (i === -1) a = b = rects[rects.length - 1];
    else if (i > 0) {
      a = rects[i - 1];
      b = rects[i];
      const ca = a.r.top + a.r.height / 2;
      const cb = b.r.top + b.r.height / 2;
      t = THREE.MathUtils.smootherstep((mid - ca) / (cb - ca), 0, 1);
    }
    const u = (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * DIST) / size.height; // world units per px
    const px = lerp(a.r.left + a.r.width / 2, b.r.left + b.r.width / 2, t);
    const py = lerp(a.r.top + a.r.height / 2, b.r.top + b.r.height / 2, t);
    const h = lerp(Math.min(a.r.height, a.r.width * 1.6), Math.min(b.r.height, b.r.width * 1.6), t);
    const flat = shown !== 'tea'; // the bowl and the photo card keep facing the viewer

    // model swap: shrink + spin out, swap, spin in
    if (shown !== world) {
      k.current -= dt * 5;
      if (k.current <= 0) setShown(world);
    } else k.current = Math.min(1, k.current + dt * 2.6);
    const kk = THREE.MathUtils.smootherstep(Math.max(k.current, 0), 0, 1);

    const time = still ? 0 : state.clock.elapsedTime;
    const tx = (px - size.width / 2) * u;
    const ty = -(py - mid) * u + (still ? 0 : Math.sin(time * 1.1) * 0.04);
    const ts = ((h * u) / 2) * (0.25 + 0.75 * kk);
    const spin = (flat ? 0 : window.scrollY * 0.0016 + time * 0.12) + (shown === 'wrap' ? 0 : (1 - kk) * Math.PI * 2);
    const amt = flat ? 0.18 : 1;
    const rx = lerp(a.rot[0], b.rot[0], t) * amt - state.pointer.y * 0.12;
    const ry = lerp(a.rot[1], b.rot[1], t) * amt + spin + state.pointer.x * 0.25;
    const rz = lerp(a.rot[2], b.rot[2], t) * amt;

    const ease = first.current || still ? 1 : 1 - Math.exp(-dt * 9);
    first.current = false;
    g.visible = true;
    g.position.set(lerp(g.position.x, tx, ease), lerp(g.position.y, ty, ease), 0);
    g.scale.setScalar(lerp(g.scale.x, ts, ease));
    g.rotation.set(lerp(g.rotation.x, rx, ease), lerp(g.rotation.y, ry, ease), lerp(g.rotation.z, rz, ease));
  });

  return (
    <group ref={group} visible={false}>
      {shown === 'tea' && <IcedTea />}
      {shown === 'arrabbiata' && <ArrabbiataBowl still={still} />}
      {shown === 'wrap' && (
        <Suspense fallback={null}>
          <WrapCard />
        </Suspense>
      )}
    </group>
  );
}

export default function Stage() {
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    document.documentElement.classList.add('stage-on');
    return () => document.documentElement.classList.remove('stage-on');
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30">
      <Canvas dpr={[1, 1.75]} camera={{ fov: FOV, position: [0, 0, DIST] }} gl={{ alpha: true, antialias: true }} eventSource={typeof document !== 'undefined' ? document.body : undefined} eventPrefix="client">
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} />
        <directionalLight position={[-5, 2, 2]} intensity={0.7} />
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={3} position={[3, 4, 4]} scale={[4, 6, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-5, 1, 2]} scale={[3, 6, 1]} />
          <Lightformer form="ring" intensity={1.2} position={[0, -3, 5]} scale={4} />
          <Lightformer form="rect" intensity={0.8} color="#f3ecdd" position={[0, 0, -6]} scale={[12, 12, 1]} />
        </Environment>
        <Rig still={still} />
      </Canvas>
    </div>
  );
}
