import * as THREE from 'three';

// Shared bits for the hand-built stage models.

// Small seeded RNG so every scatter is identical on every load.
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Glass over a transparent canvas. Real transmission has nothing to refract
// here (the page is DOM, not scene), so instead the surface is black-diffuse
// and its alpha comes from Fresnel + reflected light: clear face-on, bright
// at the rims and wherever a light is reflected, like glass on a table.
export function glassMaterial({ base = 0.03, edge = 0.7, tint = '#ffffff', edgeColor = '#3a4a44', edgeMix = 0.35 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({
    color: '#000000',
    roughness: 0.03,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.4,
    specularColor: new THREE.Color(tint),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const ec = new THREE.Color(edgeColor);
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float frn = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.6);
       float spc = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b);
       vec3 col = mix(outgoingLight, vec3(${ec.r.toFixed(3)}, ${ec.g.toFixed(3)}, ${ec.b.toFixed(3)}), frn * ${edgeMix.toFixed(3)} * (1.0 - clamp(spc, 0.0, 1.0)));
       gl_FragColor = vec4(col, clamp(${base.toFixed(3)} + frn * ${edge.toFixed(3)} + smoothstep(0.25, 1.1, spc) * 0.85, 0.0, 1.0));`,
    );
  };
  m.customProgramCacheKey = () => `glass-${base}-${edge}-${edgeColor}-${edgeMix}`;
  return m;
}

function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Soft contact shadow, drawn on a plane under a model.
export const shadowTexture = () =>
  canvasTexture(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(20,26,14,0.55)');
    r.addColorStop(0.45, 'rgba(20,26,14,0.22)');
    r.addColorStop(1, 'rgba(20,26,14,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });

// Cross-section of a sliced strawberry: pale core, white veins, red flesh,
// seeds around the skin.
export const strawberrySliceTexture = () =>
  canvasTexture(256, 256, (g) => {
    const r = rng(41);
    const cx = 128;
    const cy = 120;
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, 128);
    grad.addColorStop(0, '#f8d9cf');
    grad.addColorStop(0.18, '#fbd0c6');
    grad.addColorStop(0.45, '#f07b7d');
    grad.addColorStop(0.72, '#dc2a3e');
    grad.addColorStop(1, '#a50f24');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    g.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + r() * 0.2;
      const len = 55 + r() * 40;
      g.strokeStyle = `rgba(255,236,230,${0.25 + r() * 0.35})`;
      g.lineWidth = 1 + r() * 2.5;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
      g.quadraticCurveTo(cx + Math.cos(a + 0.15) * len * 0.6, cy + Math.sin(a + 0.15) * len * 0.6, cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      g.stroke();
    }
    for (let i = 0; i < 40; i++) {
      const a = r() * Math.PI * 2;
      const d = 104 + r() * 14;
      g.fillStyle = r() > 0.4 ? '#e9c25a' : '#c99a35';
      g.beginPath();
      g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.2, 1.4, a, 0, 7);
      g.fill();
    }
  });

// Paper straw: off-white with thin matcha stripes.
export const strawTexture = () => {
  const t = canvasTexture(64, 64, (g) => {
    g.fillStyle = '#f6f1e6';
    g.fillRect(0, 0, 64, 64);
    g.fillStyle = '#5c7a3e';
    g.beginPath();
    g.moveTo(0, 20);
    g.lineTo(64, 0);
    g.lineTo(64, 14);
    g.lineTo(0, 34);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(0, 52);
    g.lineTo(64, 32);
    g.lineTo(64, 46);
    g.lineTo(0, 66);
    g.closePath();
    g.fill();
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 9);
  return t;
};

// Speckled stoneware.
export const speckleTexture = () => {
  const t = canvasTexture(256, 256, (g) => {
    g.fillStyle = '#efe8d8';
    g.fillRect(0, 0, 256, 256);
    const r = rng(7);
    for (let i = 0; i < 700; i++) {
      g.fillStyle = `rgba(70,60,45,${0.12 + r() * 0.45})`;
      g.beginPath();
      g.arc(r() * 256, r() * 256, 0.3 + r() * 1.1, 0, 7);
      g.fill();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 2);
  return t;
};

// Griddled flatbread: wheat base, toasted blotches and char spots.
export const tortillaTexture = () => {
  const t = canvasTexture(512, 512, (g) => {
    g.fillStyle = '#e6c88e';
    g.fillRect(0, 0, 512, 512);
    const r = rng(19);
    for (let i = 0; i < 160; i++) {
      const x = r() * 512;
      const y = r() * 512;
      const s = 10 + r() * 38;
      const grad = g.createRadialGradient(x, y, 0, x, y, s);
      grad.addColorStop(0, `rgba(176,112,48,${0.35 + r() * 0.35})`);
      grad.addColorStop(1, 'rgba(176,112,48,0)');
      g.fillStyle = grad;
      g.fillRect(x - s, y - s, s * 2, s * 2);
    }
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(${70 + r() * 40},${38 + r() * 20},18,${0.4 + r() * 0.5})`;
      g.beginPath();
      g.ellipse(r() * 512, r() * 512, 1 + r() * 4, 1 + r() * 2.5, r() * 3, 0, 7);
      g.fill();
    }
    for (let i = 0; i < 2500; i++) {
      g.fillStyle = `rgba(255,248,230,${r() * 0.18})`;
      g.fillRect(r() * 512, r() * 512, 1.5, 1.5);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

// Fried tofu crust: golden, crisp, glazed with chilli.
export const crustTexture = () => {
  const t = canvasTexture(128, 128, (g) => {
    g.fillStyle = '#b0601e';
    g.fillRect(0, 0, 128, 128);
    const r = rng(5);
    for (let i = 0; i < 500; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(240,180,90,${r() * 0.6})` : `rgba(120,36,16,${r() * 0.5})`;
      g.beginPath();
      g.arc(r() * 128, r() * 128, 0.5 + r() * 2.2, 0, 7);
      g.fill();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

// Jitter vertices by a hash of their position, so shared seams stay closed.
export function jitter(geo: THREE.BufferGeometry, amount: number, seed = 1) {
  const p = geo.attributes.position;
  const h = (x: number, y: number, z: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 17.3) * 43758.5453;
    return (s - Math.floor(s)) * 2 - 1;
  };
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    p.setXYZ(i, x + h(x, y, z) * amount, y + h(y, z, x) * amount, z + h(z, x, y) * amount);
  }
  geo.computeVertexNormals();
  return geo;
}
