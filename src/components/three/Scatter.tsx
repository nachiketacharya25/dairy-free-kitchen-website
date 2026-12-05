'use client';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { rng } from './materials';

// Many copies of one geometry in one draw call. `place` sets each copy's
// transform from a seeded random source, so the layout never changes.
export function Scatter({ count, seed, geometry, place, tint, renderOrder, children }: {
  count: number;
  seed: number;
  geometry: THREE.BufferGeometry;
  place: (o: THREE.Object3D, r: () => number, i: number) => void;
  tint?: string[];
  renderOrder?: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const r = rng(seed);
    const o = new THREE.Object3D();
    const cols = tint?.map((c) => new THREE.Color(c));
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      o.position.set(0, 0, 0);
      o.rotation.set(0, 0, 0);
      o.scale.setScalar(1);
      place(o, r, i);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      if (cols) {
        const k = r() * (cols.length - 1);
        const j = Math.min(Math.floor(k), cols.length - 2);
        mesh.setColorAt(i, c.copy(cols[j]).lerp(cols[j + 1], k - j));
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [count, seed, place, tint]);
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, count]} frustumCulled={false} renderOrder={renderOrder}>
      {children}
    </instancedMesh>
  );
}
