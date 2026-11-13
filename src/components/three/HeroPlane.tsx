'use client';
/* eslint-disable react-hooks/immutability -- three.js uniforms/textures/refs are mutated every frame by design (react-three-fiber). */
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const vertex = /* glsl */ `
  uniform vec2 uMouse;
  uniform float uHover;
  varying vec2 vUv;
  varying float vLift;
  void main() {
    vUv = uv;
    vec3 p = position;
    // The surface swells gently under the pointer, like a print lifting off the table.
    float d = distance(uv, uMouse);
    float lift = exp(-d * d * 9.0) * uHover;
    p.z += lift * 0.09;
    vLift = lift;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  uniform float uPlaneAspect;
  uniform float uImageAspect;
  varying vec2 vUv;
  varying float vLift;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  vec2 cover(vec2 uv) {
    vec2 s = uPlaneAspect > uImageAspect ? vec2(1.0, uImageAspect / uPlaneAspect) : vec2(uPlaneAspect / uImageAspect, 1.0);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 toMouse = uv - uMouse;
    float d = length(toMouse * vec2(uPlaneAspect, 1.0));
    // Soft magnifying lens around the pointer.
    float lens = (1.0 - smoothstep(0.0, 0.42, d)) * uHover;
    uv -= toMouse * lens * 0.07;
    // Slow breathing zoom keeps the still photo alive.
    uv = (uv - 0.5) * (0.985 - 0.012 * sin(uTime * 0.25)) + 0.5;
    vec2 cuv = cover(uv);

    // Chromatic fringe only at the lens edge — subtle, like real glass.
    float fringe = lens * (1.0 - lens) * 0.012;
    vec3 col;
    col.r = texture2D(uTex, cuv + toMouse * fringe).r;
    col.g = texture2D(uTex, cuv).g;
    col.b = texture2D(uTex, cuv - toMouse * fringe).b;

    // Warm specular sheen that tracks the pointer.
    float sheen = pow(max(0.0, 1.0 - d * 1.6), 4.0) * 0.16 * uHover + vLift * 0.05;
    col += vec3(1.0, 0.96, 0.9) * sheen;

    // Gentle vignette + film grain.
    float vig = 1.0 - smoothstep(0.35, 1.15, length((vUv - 0.5) * vec2(uPlaneAspect * 0.8, 1.0)));
    col *= mix(0.9, 1.0, vig);
    col += (hash(vUv * 900.0 + fract(uTime)) - 0.5) * 0.035;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

type HoverRef = { current: boolean };

function Plane({ src, aspect, onReady, hoverRef }: { src: string; aspect: number; onReady: () => void; hoverRef: HoverRef }) {
  const tex = useLoader(THREE.TextureLoader, src);
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const gl = useThree((s) => s.gl);
  const target = useRef({ x: 0.5, y: 0.5, hover: 0 });
  const ready = useRef(false);

  const uniforms = useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = gl.capabilities.getMaxAnisotropy();
    return {
      uTex: { value: tex },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uPlaneAspect: { value: 1 },
      uImageAspect: { value: aspect },
    };
  }, [tex, aspect, gl]);

  useFrame((state, dt) => {
    const { viewport, pointer, size } = state;
    const m = mesh.current;
    // Write to the material's own uniforms: r3f may copy the object passed as a prop.
    const u = mat.current?.uniforms as typeof uniforms | undefined;
    if (!m || !u) return;
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    u.uTime.value += dt;
    u.uPlaneAspect.value = size.width / size.height;

    const inside = hoverRef.current;
    target.current.x = pointer.x * 0.5 + 0.5;
    target.current.y = pointer.y * 0.5 + 0.5;
    target.current.hover = inside ? 1 : 0;
    const k = 1 - Math.pow(0.0015, dt);
    u.uMouse.value.x += (target.current.x - u.uMouse.value.x) * k;
    u.uMouse.value.y += (target.current.y - u.uMouse.value.y) * k;
    u.uHover.value += (target.current.hover - u.uHover.value) * k * 0.6;

    // Physical tilt toward the pointer for real depth.
    m.rotation.y += ((inside ? pointer.x : 0) * 0.09 - m.rotation.y) * k;
    m.rotation.x += ((inside ? -pointer.y : 0) * 0.07 - m.rotation.x) * k;
    m.scale.set(viewport.width * 1.04, viewport.height * 1.04, 1);
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1, 1, 64, 64]} />
      <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  );
}

export default function HeroPlane({ src, aspect, active, onReady, hoverRef }: { src: string; aspect: number; active: boolean; onReady: () => void; hoverRef: HoverRef }) {
  return (
    <Canvas
      aria-hidden
      flat
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 3], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Plane src={src} aspect={aspect} onReady={onReady} hoverRef={hoverRef} />
    </Canvas>
  );
}
