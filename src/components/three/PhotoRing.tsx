'use client';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Photo } from '@/content/images';

const RADIUS = 4.2;
const PANEL_ASPECT = 4 / 5;
const GAP = 0.86; // fraction of each slot the photo fills

type Ref<T> = { current: T };

// Each photo is a slice of a cylinder, so it physically curves around the ring.
function Panel({ texture, index, count, image }: { texture: THREE.Texture; index: number; count: number; image: Photo }) {
  const slot = (Math.PI * 2) / count;
  const theta = slot * GAP;
  const height = (RADIUS * theta) / PANEL_ASPECT;
  const geometry = useMemo(
    () => new THREE.CylinderGeometry(RADIUS, RADIUS, height, 24, 1, true, index * slot - theta / 2, theta),
    [height, index, slot, theta],
  );
  const map = useMemo(() => {
    const t = texture.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    // object-fit: cover onto the 4:5 panel
    const img = image.width / image.height;
    if (img > PANEL_ASPECT) {
      t.repeat.set(PANEL_ASPECT / img, 1);
      t.offset.set((1 - PANEL_ASPECT / img) / 2, 0);
    } else {
      t.repeat.set(1, img / PANEL_ASPECT);
      t.offset.set(0, (1 - img / PANEL_ASPECT) / 2);
    }
    t.needsUpdate = true;
    return t;
  }, [texture, image]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={map} roughness={0.55} metalness={0} side={THREE.FrontSide} />
    </mesh>
  );
}

function Ring({ photos, progressRef, dragRef }: { photos: Photo[]; progressRef: Ref<number>; dragRef: Ref<number> }) {
  const textures = useLoader(THREE.TextureLoader, photos.map((p) => p.src));
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);

  useFrame((state, dt) => {
    if (!group.current) return;
    spin.current += dt * 0.05 + dragRef.current;
    dragRef.current *= Math.pow(0.04, dt); // inertia after a drag
    const target = spin.current + progressRef.current * Math.PI * 1.2;
    group.current.rotation.y += (target - group.current.rotation.y) * (1 - Math.pow(0.002, dt));
    // Slight camera sway with the pointer adds parallax depth.
    state.camera.position.x += (state.pointer.x * 0.6 - state.camera.position.x) * 0.04;
    state.camera.position.y += (0.6 + state.pointer.y * 0.3 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group} rotation={[0.04, 0, 0]}>
      {photos.map((p, i) => (
        <Panel key={p.src} texture={textures[i]} index={i} count={photos.length} image={p} />
      ))}
    </group>
  );
}

export default function PhotoRing({ photos, progressRef, active }: { photos: Photo[]; progressRef: Ref<number>; active: boolean }) {
  const drag = useRef(0);
  const last = useRef<number | null>(null);

  return (
    <Canvas
      aria-hidden
      flat
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.6, 9.6], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0, cursor: 'grab', touchAction: 'pan-y' }}
      onPointerDown={(e) => {
        last.current = e.clientX;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (last.current === null) return;
        drag.current += (e.clientX - last.current) * 0.0009;
        last.current = e.clientX;
      }}
      onPointerUp={() => (last.current = null)}
      onPointerCancel={() => (last.current = null)}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[3, 4, 8]} intensity={1.5} color="#fff6ea" />
      <directionalLight position={[-6, -2, -4]} intensity={0.4} color="#cfe0d4" />
      <fog attach="fog" args={['#f5f1e8', 10, 15]} />
      <Ring photos={photos} progressRef={progressRef} dragRef={drag} />
    </Canvas>
  );
}
