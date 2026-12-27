import * as THREE from 'three';

type P = [number, number, number];

/** Letter proportions (A4), lying in XZ with its top edge toward +z. */
const H = Math.SQRT2;
const FLAT: Record<string, P> = {
  A: [0, 0, H], B: [1, 0, H], C: [1, 0, H - 1], D: [1, 0, -H], F: [0.2, 0, -H], E: [0, 0, -H],
};
const DART: Record<string, P> = {
  A: [0, 0, 1.9], B: [0.09, 0.03, 0.62], C: [0.44, 0.075, 0.5], D: [1.06, 0.17, -1.3], F: [0.07, 0, -1.3], E: [0, -0.46, -1.3],
};
const TRIANGLES = ['A', 'B', 'C', 'A', 'C', 'D', 'A', 'D', 'F', 'A', 'F', 'E'];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const t = clamp01(v); return t * t * (3 - 2 * t); };

function drawLetter(texture: THREE.CanvasTexture, canvas: HTMLCanvasElement, name: string) {
  const c = canvas.getContext('2d')!;
  const face = (weight: number, size: number) => { c.font = `${weight} ${size}px "Mona Sans", sans-serif`; };
  c.fillStyle = '#ffffff';
  c.fillRect(0, 0, 1024, 1448);
  c.fillStyle = '#1550f0';
  c.fillRect(0, 0, 1024, 26);
  c.beginPath(); c.arc(132, 150, 40, 0, 7); c.fill();
  c.fillStyle = '#ffffff';
  c.beginPath(); c.moveTo(152, 130); c.lineTo(140, 158); c.lineTo(112, 170); c.lineTo(124, 142); c.fill();
  c.fillStyle = '#0a1640';
  face(700, 46); c.fillText('UniPledge', 194, 166);
  face(750, 104); c.fillText('You got', 92, 392); c.fillText('your offer.', 92, 500);
  face(450, 36); c.fillStyle = '#42507d';
  const greeting = `Dear ${name || 'student'},`;
  if (name) { c.fillStyle = '#1550f0'; face(700, 60); face(700, Math.min(60, (60 * 840) / c.measureText(greeting).width)); }
  c.fillText(greeting, 92, 616);
  c.fillStyle = '#ccd6ee';
  [840, 800, 824, 610, 0, 832, 790, 470].forEach((w, i) => { if (w) c.fillRect(92, 672 + i * 50, w, 13); });
  c.strokeStyle = '#0a1640'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.moveTo(96, 1246);
  c.bezierCurveTo(150, 1130, 190, 1150, 166, 1238); c.bezierCurveTo(156, 1290, 236, 1200, 262, 1200);
  c.bezierCurveTo(286, 1200, 250, 1262, 296, 1244); c.bezierCurveTo(350, 1222, 372, 1180, 462, 1210); c.stroke();
  c.fillStyle = '#ccd6ee'; c.fillRect(92, 1300, 380, 6);
  // Embossed seal.
  c.fillStyle = '#ff6a2b';
  c.beginPath();
  for (let i = 0; i < 48; i++) {
    const r = i % 2 ? 112 : 122, a = (i / 48) * Math.PI * 2;
    c.lineTo(806 + Math.cos(a) * r, 1206 + Math.sin(a) * r);
  }
  c.fill();
  c.strokeStyle = '#ffd9c7'; c.lineWidth = 5;
  c.beginPath(); c.arc(806, 1206, 88, 0, 7); c.stroke();
  c.lineWidth = 14; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(766, 1208); c.lineTo(796, 1238); c.lineTo(850, 1176); c.stroke();
  texture.needsUpdate = true;
}

/** A sheet of paper that can be anywhere between an open letter (0) and a paper plane (1). */
export class PaperPlane {
  readonly object = new THREE.Group();
  private readonly geometry = new THREE.BufferGeometry();
  private readonly positions = new Float32Array(TRIANGLES.length * 2 * 3);
  private readonly texture: THREE.CanvasTexture;
  private readonly material: THREE.ShaderMaterial;
  private readonly canvas: HTMLCanvasElement;
  private name = '';
  private fold = -1;

  constructor() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024; canvas.height = 1448;
    this.canvas = canvas;
    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.anisotropy = 8;
    drawLetter(this.texture, canvas, '');
    void document.fonts.load('700 40px "Mona Sans"').then(() => drawLetter(this.texture, canvas, this.name)).catch(() => undefined);

    const uv = new Float32Array(TRIANGLES.length * 2 * 2);
    TRIANGLES.forEach((name, i) => {
      const [x, , z] = FLAT[name];
      const v = (z + H) / (2 * H);
      uv.set([(1 - x) / 2, v], i * 2);
      uv.set([(1 + x) / 2, v], (TRIANGLES.length + i) * 2);
    });
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

    this.material = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: this.texture },
        uTint: { value: new THREE.Color('#ffffff') },
        uShade: { value: new THREE.Color('#86a8ee') },
        uLight: { value: new THREE.Vector3(-0.45, 0.8, 0.5).normalize() },
      },
      vertexShader: `
        varying vec2 vUv; varying vec3 vView;
        void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vView = p.xyz; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `
        uniform sampler2D uMap; uniform vec3 uTint; uniform vec3 uShade; uniform vec3 uLight;
        varying vec2 vUv; varying vec3 vView;
        void main() {
          // Facet normal, always facing the viewer, so both sides of the sheet are lit.
          vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
          float lit = smoothstep(-0.35, 0.85, dot(n, uLight));
          vec3 ink = gl_FrontFacing ? texture2D(uMap, vUv).rgb : vec3(0.965, 0.975, 1.0);
          gl_FragColor = vec4(ink * uTint * mix(uShade, vec3(1.0), lit), 1.0);
        }`,
    });
    const mesh = new THREE.Mesh(this.geometry, this.material);
    mesh.frustumCulled = false;
    this.object.add(mesh);
    this.setFold(1);
  }

  setName(name: string) { this.name = name; drawLetter(this.texture, this.canvas, name); }

  setShade(color: THREE.Color) { this.material.uniforms.uShade.value.copy(color); }

  setTint(color: string) { this.material.uniforms.uTint.value.set(color); }

  setFold(value: number) {
    const fold = clamp01(value);
    if (Math.abs(fold - this.fold) < 0.0005) return;
    this.fold = fold;
    const corner = ease(fold / 0.5) * Math.PI;
    const body = ease((fold - 0.38) / 0.62);
    const at = (name: string): P => {
      let from = FLAT[name];
      if (name === 'B') {
        // The corner hinges around the A-C crease.
        const c = Math.cos(corner), s = Math.sin(corner);
        from = [0.5 + 0.5 * c, 0.707 * s + 0.004, H - 0.5 + 0.5 * c];
      }
      const to = DART[name];
      const lift = name === 'D' || name === 'C' ? Math.sin(body * Math.PI) * 0.5 : 0;
      return [from[0] + (to[0] - from[0]) * body, from[1] + (to[1] - from[1]) * body + lift, from[2] + (to[2] - from[2]) * body];
    };
    const points = Object.fromEntries(Object.keys(FLAT).map((name) => [name, at(name)]));
    const n = TRIANGLES.length;
    for (let i = 0; i < n; i += 3) {
      for (let j = 0; j < 3; j++) {
        const [x, y, z] = points[TRIANGLES[i + j]];
        this.positions.set([x, y, z], (i + j) * 3);
        // Mirrored half; UVs are indexed the same way, winding is corrected by the index below.
        this.positions.set([-x, y, z], (n + i + j) * 3);
      }
    }
    if (!this.geometry.index) {
      const index: number[] = [];
      for (let i = 0; i < n; i += 3) index.push(i, i + 1, i + 2, n + i, n + i + 2, n + i + 1);
      this.geometry.setIndex(index);
    }
    this.geometry.attributes.position.needsUpdate = true;
  }

  dispose() { this.geometry.dispose(); this.texture.dispose(); this.material.dispose(); }
}
