import * as THREE from 'three';
import { clamp01, createStage, damp, HALF_HEIGHT, smooth } from './stage';
import { Globe } from './globe';
import { PaperPlane } from './plane';

/** One folded-paper object per page. */
export type PropName = 'campus' | 'cap' | 'coins' | 'suitcase' | 'house' | 'passport' | 'bubbles' | 'signpost' | 'briefcase' | 'passes'
  | 'squad' | 'globe' | 'envelope' | 'clipboard' | 'mic' | 'compass' | 'gears' | 'shield' | 'agreement' | 'cookie' | 'pencil' | 'mountain';

interface Tick { time: number; dt: number; level: number; pulse: number; pointer: { x: number; y: number } }
interface Model { group: THREE.Group; tilt?: [number, number]; size?: number; update?(tick: Tick): void; dispose?(): void }

const NAVY = '#0a1640', ORANGE = '#ff6a2b', PALE = '#b7ceff', BLUE = '#1550f0', SKY = '#7fa8ff';
const TAU = Math.PI * 2;

/** Collects what the GPU has to let go of, and holds the shared paper material. */
class Workshop {
  readonly white: string;
  private readonly made: { dispose(): void }[] = [];
  private readonly inks = new Map<string, THREE.ShaderMaterial>();

  constructor(onSky: boolean) { this.white = onSky ? '#ffffff' : '#e3ecff'; }

  keep<T extends { dispose(): void }>(item: T) { this.made.push(item); return item; }

  ink(color: string) {
    let material = this.inks.get(color);
    if (!material) {
      material = this.keep(new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { uColor: { value: new THREE.Color(color) } },
        vertexShader: 'varying vec3 vN; void main() { vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `
          uniform vec3 uColor; varying vec3 vN;
          void main() {
            vec3 n = normalize(gl_FrontFacing ? vN : -vN);
            float lit = smoothstep(-0.45, 0.8, dot(n, normalize(vec3(-0.45, 0.72, 0.62))));
            gl_FragColor = vec4(uColor * mix(vec3(0.5, 0.61, 0.9), vec3(1.0), lit), 1.0);
          }`,
      }));
      this.inks.set(color, material);
    }
    return material;
  }

  mesh(geometry: THREE.BufferGeometry, color: string, at: [number, number, number] = [0, 0, 0]) {
    const mesh = new THREE.Mesh(this.keep(geometry), this.ink(color));
    mesh.position.set(...at);
    return mesh;
  }

  /** An extruded outline, centred on its depth. */
  cut(shape: THREE.Shape, depth: number, color: string, at?: [number, number, number], bevel = 0.015) {
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 18 });
    geometry.translate(0, 0, -depth / 2);
    return this.mesh(geometry, color, at);
  }

  slab(w: number, h: number, d: number, color: string, at?: [number, number, number], r = 0.08) { return this.cut(rounded(w, h, r), d, color, at); }
  box(w: number, h: number, d: number, color: string, at?: [number, number, number]) { return this.mesh(new THREE.BoxGeometry(w, h, d), color, at); }
  rod(r: number, h: number, color: string, at?: [number, number, number], r2 = r, sides = 36) { return this.mesh(new THREE.CylinderGeometry(r2, r, h, sides), color, at); }
  ring(r: number, thick: number, color: string, at?: [number, number, number], arc = TAU) { return this.mesh(new THREE.TorusGeometry(r, thick, 12, 48, arc), color, at); }
  ball(r: number, color: string, at?: [number, number, number]) { return this.mesh(new THREE.SphereGeometry(r, 24, 16), color, at); }
  disc(r: number, d: number, color: string, at?: [number, number, number]) { const mesh = this.rod(r, d, color, at, r, 48); mesh.rotation.x = Math.PI / 2; return mesh; }

  dispose() { this.made.forEach((item) => item.dispose()); }
}

function rounded(w: number, h: number, r: number) {
  const x = w / 2, y = h / 2, s = new THREE.Shape(), k = Math.min(r, x, y);
  s.moveTo(-x + k, -y); s.lineTo(x - k, -y); s.quadraticCurveTo(x, -y, x, -y + k); s.lineTo(x, y - k); s.quadraticCurveTo(x, y, x - k, y);
  s.lineTo(-x + k, y); s.quadraticCurveTo(-x, y, -x, y - k); s.lineTo(-x, -y + k); s.quadraticCurveTo(-x, -y, -x + k, -y);
  return s;
}
const outline = (...points: [number, number][]) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
const group = (...children: THREE.Object3D[]) => { const g = new THREE.Group(); g.add(...children); return g; };
const tick = (w: Workshop, s: number, color: string, at: [number, number, number]) => w.cut(outline([-0.5 * s, 0.02 * s], [-0.36 * s, 0.17 * s], [-0.12 * s, -0.08 * s], [0.38 * s, 0.42 * s], [0.52 * s, 0.27 * s], [-0.12 * s, -0.36 * s]), 0.03, color, at, 0);

const models: Record<PropName, (w: Workshop, load: (url: string) => THREE.Texture) => Model> = {
  campus(w) {
    const flag = w.cut(outline([0, 0], [0.46, -0.13], [0, -0.28]), 0.01, ORANGE, [0.02, 1.52, 0], 0);
    return {
      group: group(
        w.box(2.5, 0.14, 1.3, PALE, [0, -0.98, 0]), w.box(2.24, 0.14, 1.12, w.white, [0, -0.84, 0]), w.box(1.8, 1.1, 0.6, NAVY, [0, -0.22, -0.12]),
        ...[-0.84, -0.42, 0, 0.42, 0.84].map((x) => group(w.rod(0.1, 1.06, w.white, [x, -0.22, 0.38], 0.085, 20), w.box(0.27, 0.07, 0.27, w.white, [x, -0.73, 0.38]), w.box(0.27, 0.07, 0.27, w.white, [x, 0.31, 0.38]))),
        w.box(2.14, 0.17, 1, w.white, [0, 0.42, 0]), w.cut(outline([-1.14, 0], [1.14, 0], [0, 0.56]), 1, w.white, [0, 0.52, 0]), w.disc(0.13, 0.04, ORANGE, [0, 0.71, 0.53]),
        group(w.rod(0.018, 0.56, NAVY, [0, 1.28, 0]), flag),
      ),
      tilt: [0.16, -0.5], size: 0.98,
      update: ({ time }) => { flag.rotation.y = Math.sin(time * 3) * 0.35; flag.scale.x = 1 + Math.sin(time * 5) * 0.05; },
    };
  },
  cap(w) {
    const top = w.slab(1.9, 1.9, 0.07, NAVY, [0, 0.3, 0], 0.04);
    top.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
    const tassel = group(w.rod(0.014, 0.8, ORANGE, [0, -0.4, 0]), w.ball(0.055, ORANGE, [0, -0.8, 0]), w.rod(0.1, 0.32, ORANGE, [0, -0.98, 0], 0.045, 10));
    tassel.position.set(1.22, 0.33, 0);
    const cord = w.rod(0.014, 1.22, ORANGE, [0.61, 0.36, 0]); cord.rotation.z = Math.PI / 2;
    return {
      group: group(w.mesh(new THREE.CylinderGeometry(0.72, 0.66, 0.62, 40, 1, true), w.white, [0, -0.06, 0]), w.ring(0.665, 0.03, ORANGE, [0, -0.36, 0]).rotateX(Math.PI / 2), top, w.rod(0.09, 0.06, ORANGE, [0, 0.37, 0]), cord, tassel),
      tilt: [0.44, -0.5], size: 1.08,
      update: ({ time, pulse }) => { tassel.rotation.set(Math.sin(time * 1.7) * 0.13, 0, Math.sin(time * 1.3) * 0.1 + pulse * Math.sin(time * 14) * 0.5); },
    };
  },
  coins(w) {
    const towers = [-0.78, 0, 0.78].map((x, t) => Array.from({ length: 11 }, (_, i) => {
      const coin = group(w.rod(0.35, 0.115, i % 2 ? ORANGE : w.white, [0, 0, 0], 0.35, 40), w.rod(0.24, 0.13, i % 2 ? '#ffa27a' : PALE, [0, 0, 0], 0.24, 32));
      coin.position.set(x + Math.sin(i * 2.4 + t) * 0.025, 0, Math.cos(i * 1.9 + t) * 0.025);
      return coin;
    }));
    let shown = [0, 0, 0];
    return {
      group: group(w.slab(2.6, 0.95, 0.1, PALE, [0, -1.02, 0], 0.4).rotateX(Math.PI / 2), ...towers.map((coins) => group(...coins))), tilt: [0.32, -0.42], size: 1.02,
      update: ({ level, dt, time }) => {
        const goal = [2.6 + level * 4, 4.2 + level * 5, 6 + level * 5];
        shown = shown.map((n, t) => n + (goal[t] - n) * damp(3.2, dt));
        towers.forEach((coins, t) => coins.forEach((coin, i) => {
          const here = clamp01(shown[t] - i);
          coin.visible = here > 0.01;
          coin.position.y = -0.88 + i * 0.128 + (1 - here) * 1.5;
          coin.scale.setScalar(0.2 + here * 0.8);
          coin.rotation.y = Math.sin(time * 0.6 + i) * 0.1;
        }));
      },
    };
  },
  suitcase(w) {
    const wheels = [-0.6, 0.6].map((x) => w.ball(0.1, NAVY, [x, -0.98, 0]));
    const label = group(w.cut(rounded(0.3, 0.46, 0.06), 0.02, ORANGE, [0, -0.3, 0], 0), w.rod(0.01, 0.16, NAVY, [0, 0, 0]));
    label.position.set(0.3, 0.92, 0.12);
    return {
      group: group(
        w.slab(1.7, 1.75, 0.62, w.white, [0, 0, 0], 0.24), ...[-0.5, -0.17, 0.17, 0.5].map((x) => w.slab(0.07, 1.5, 0.68, PALE, [x, 0, 0], 0.03)), ...wheels,
        group(w.box(0.05, 0.6, 0.05, NAVY, [-0.3, 1.08, 0]), w.box(0.05, 0.6, 0.05, NAVY, [0.3, 1.08, 0]), w.slab(0.72, 0.13, 0.14, NAVY, [0, 1.38, 0], 0.06)),
        w.disc(0.23, 0.03, ORANGE, [-0.4, 0.36, 0.37]), w.slab(0.5, 0.3, 0.03, BLUE, [0.36, -0.42, 0.37], 0.05), tick(w, 0.24, w.white, [-0.4, 0.35, 0.4]), label,
      ), tilt: [0.14, -0.55], size: 0.94,
      update: ({ time, pulse }) => { label.rotation.z = Math.sin(time * 2) * 0.18 + pulse * 0.6; },
    };
  },
  house(w) {
    const smoke = [0, 1, 2].map(() => w.ball(0.12, w.white));
    const door = group(w.box(0.36, 0.64, 0.05, NAVY, [0.18, 0, 0])); door.position.set(-0.18, -0.62, 0.62);
    return {
      group: group(
        w.slab(2.6, 1.9, 0.08, PALE, [0, -1, 0], 0.3).rotateX(Math.PI / 2), w.box(1.6, 1.1, 1.2, w.white, [0, -0.4, 0]),
        group(w.cut(outline([-0.98, 0], [0.98, 0], [0, 0.86]), 1.4, ORANGE, [0, 0.14, 0])), w.box(0.24, 0.6, 0.24, w.white, [0.5, 0.72, -0.25]), door,
        ...[-0.54, 0.54].map((x) => group(w.box(0.34, 0.34, 0.04, '#ffd9a0', [x, -0.36, 0.61]), w.box(0.02, 0.34, 0.06, NAVY, [x, -0.36, 0.61]), w.box(0.34, 0.02, 0.06, NAVY, [x, -0.36, 0.61]))),
        w.disc(0.15, 0.04, '#ffd9a0', [0, 0.44, 0.71]), group(w.rod(0.03, 0.3, NAVY, [1.05, -0.82, 0.45]), w.ball(0.24, SKY, [1.05, -0.5, 0.45])), ...smoke,
      ), tilt: [0.24, -0.6], size: 0.98,
      update: ({ time, pulse }) => {
        smoke.forEach((puff, i) => { const t = (time * 0.28 + i / 3) % 1; puff.position.set(0.5 + t * 0.35, 1.1 + t * 0.75, -0.25); puff.scale.setScalar(Math.sin(t * Math.PI) * (0.6 + t * 0.7) + 0.001); });
        door.rotation.y = -pulse * 1.3;
      },
    };
  },
  passport(w) {
    const stamp = (i: number, x: number, y: number) => {
      const color = [ORANGE, BLUE, '#178a5b', ORANGE, BLUE][i];
      const mark = i % 2 ? group(w.slab(0.44, 0.26, 0.015, color, undefined, 0.04), w.slab(0.36, 0.18, 0.02, w.white, undefined, 0.03), w.slab(0.24, 0.045, 0.03, color, undefined, 0.02)) : group(w.ring(0.2, 0.022, color), tick(w, 0.22, color, [0, 0, 0]));
      mark.position.set(x, y, 0.05); mark.rotation.z = [-0.25, 0.2, 0.3, 0.12, -0.18][i];
      return mark;
    };
    const marks = [stamp(0, 0.36, 0.5), stamp(1, 0.84, 0.32), stamp(2, 0.42, -0.06), stamp(3, 0.88, -0.24), stamp(4, 0.52, -0.6)];
    const cover = group(
      w.slab(1.26, 1.8, 0.06, NAVY, [0.63, 0, 0]), w.ring(0.3, 0.025, ORANGE, [0.63, 0.24, 0.05]), w.cut(new THREE.Shape().absellipse(0, 0, 0.12, 0.29, 0, TAU, false, 0), 0.01, PALE, [0.63, 0.24, 0.05], 0), w.slab(0.6, 0.05, 0.02, ORANGE, [0.63, 0.24, 0.05], 0.02),
      w.slab(0.72, 0.07, 0.02, w.white, [0.63, -0.38, 0.05], 0.02), w.slab(0.44, 0.05, 0.02, PALE, [0.63, -0.54, 0.05], 0.02), w.slab(1.14, 1.68, 0.02, w.white, [0.62, 0, -0.05], 0.05),
      w.slab(0.42, 0.52, 0.02, PALE, [0.92, 0.36, -0.07], 0.04), ...[-0.1, -0.24, -0.38].map((y) => w.slab(0.86, 0.05, 0.02, PALE, [0.64, y, -0.07], 0.02)),
    );
    cover.position.z = 0.09;
    const levels = [0, 0, 0, 0, 0];
    let open = 0;
    return {
      group: group(group(w.slab(1.26, 1.8, 0.06, NAVY, [0.63, 0, 0]), w.slab(1.16, 1.7, 0.05, w.white, [0.62, 0, 0.03], 0.05), ...[0.12, -0.42].map((y) => w.slab(0.94, 0.02, 0.01, PALE, [0.62, y, 0.065], 0.005)), w.slab(0.02, 1.4, 0.01, PALE, [0.62, 0, 0.065], 0.005)), group(...marks), cover), tilt: [-0.12, -0.28], size: 1.02,
      update: ({ time, dt, level, pulse }) => {
        open += (1 - open) * damp(1.5, dt);
        cover.rotation.y = -(2.45 + Math.sin(time * 0.8) * 0.07 - pulse * 0.25) * smooth(0.1, 1, open);
        marks.forEach((mark, i) => {
          levels[i] += ((level * marks.length > i + 0.001 ? 1 : 0) - levels[i]) * damp(9, dt);
          mark.visible = levels[i] > 0.02;
          // Stamps land from above the page.
          mark.scale.setScalar(1 + (1 - levels[i]) * 1.6); mark.position.z = 0.075 + (1 - levels[i]) * 0.9;
        });
      },
    };
  },
  bubbles(w) {
    const bubble = (bw: number, bh: number, color: string, side: number) => group(w.slab(bw, bh, 0.22, color, undefined, 0.26), w.cut(outline([side * bw * 0.12, -bh * 0.42], [side * bw * 0.34, -bh * 0.42], [side * bw * 0.36, -bh * 0.8]), 0.18, color));
    const dots = [-0.32, 0, 0.32].map((x) => w.ball(0.1, ORANGE, [x, 0, 0.14]));
    const back = group(bubble(1.5, 0.95, w.white, -1), ...dots); back.position.set(-0.36, 0.42, 0);
    const front = group(bubble(1.35, 0.8, NAVY, 1), w.slab(0.9, 0.09, 0.03, w.white, [0, 0.12, 0.14], 0.04), w.slab(0.6, 0.09, 0.03, PALE, [-0.15, -0.1, 0.14], 0.04)); front.position.set(0.48, -0.5, 0.42);
    const third = group(bubble(0.62, 0.44, ORANGE, 1)); third.position.set(0.86, 0.6, 0.1);
    return {
      group: group(back, front, third), tilt: [0.08, -0.38], size: 1,
      update: ({ time, pulse }) => {
        dots.forEach((dot, i) => { dot.position.y = Math.max(0, Math.sin(time * 4 - i * 0.7)) * 0.12; });
        back.position.y = 0.42 + Math.sin(time * 1.2) * 0.05; front.position.y = -0.5 + Math.sin(time * 1.2 + 2) * 0.06;
        third.scale.setScalar(1 + Math.sin(time * 1.6) * 0.05 + pulse * 0.6);
      },
    };
  },
  signpost(w) {
    const board = (y: number, color: string, side: number, line: string) => {
      const g = group(w.cut(outline([-0.7, -0.17], [0.62, -0.17], [0.88, 0], [0.62, 0.17], [-0.7, 0.17]), 0.09, color), w.slab(0.74, 0.07, 0.02, line, [-0.08, 0, 0.07], 0.03), w.slab(0.74, 0.07, 0.02, line, [-0.08, 0, -0.07], 0.03));
      g.position.y = y; g.userData.turn = side;
      return g;
    };
    const boards = [board(0.82, w.white, 0.25, NAVY), board(0.36, ORANGE, Math.PI - 0.3, w.white), board(-0.1, NAVY, -0.35, w.white)];
    return {
      group: group(w.rod(0.62, 0.1, PALE, [0, -1.08, 0]), w.rod(0.065, 2.4, w.white, [0, 0.1, 0]), w.ball(0.11, ORANGE, [0, 1.32, 0]), ...boards), tilt: [0.12, -0.2], size: 1,
      update: ({ time, pulse, pointer }) => boards.forEach((b, i) => { b.rotation.y = b.userData.turn + Math.sin(time * 0.9 + i * 2) * 0.12 + pointer.x * 0.25 + pulse * TAU * (i % 2 ? -1 : 1); }),
    };
  },
  briefcase(w) {
    const papers = [-0.52, 0.02, 0.54].map((x, i) => { const p = group(w.slab(0.66, 1.1, 0.02, ['#ffffff', ORANGE, PALE][i], undefined, 0.05), w.slab(0.4, 0.06, 0.02, [SKY, '#ffffff', NAVY][i], [0, 0.4, 0.02], 0.02)); p.position.set(x, 0, -0.08 + i * 0.08); p.rotation.z = [0.12, -0.04, -0.13][i]; return p; });
    let out = 0;
    return {
      group: group(
        w.slab(2.2, 1.36, 0.1, PALE, [0, -0.22, -0.24], 0.18), ...papers, w.slab(2.2, 1.3, 0.12, w.white, [0, -0.3, 0.24], 0.18),
        w.slab(2.22, 0.12, 0.14, NAVY, [0, -0.16, 0.25], 0.03), w.slab(0.34, 0.34, 0.1, ORANGE, [0, -0.16, 0.34], 0.07), w.slab(0.1, 0.12, 0.06, w.white, [0, -0.17, 0.4], 0.03),
        group(w.box(0.1, 0.34, 0.1, NAVY, [-0.38, 0.58, -0.24]), w.box(0.1, 0.34, 0.1, NAVY, [0.38, 0.58, -0.24]), w.slab(0.86, 0.13, 0.14, NAVY, [0, 0.78, -0.24], 0.05)),
      ), tilt: [0.12, -0.45], size: 1,
      update: ({ time, dt, level, pulse }) => {
        out += (0.72 + level * 0.3 + pulse * 0.5 - out) * damp(3, dt);
        papers.forEach((p, i) => { p.position.y = -0.38 + out * (0.8 + (i % 2) * 0.25) + Math.sin(time * 1.3 + i) * 0.03; });
      },
    };
  },
  passes(w) {
    const pass = (color: string, accent: string, line: string) => {
      const shape = rounded(1.9, 0.92, 0.1);
      [0.48, -0.48].forEach((y) => { const hole = new THREE.Path(); hole.absarc(0.44, y * 0.93, 0.07, 0, TAU, true); shape.holes.push(hole); });
      return group(w.cut(shape, 0.03, color, undefined, 0.008), w.slab(0.36, 0.36, 0.02, accent, [-0.64, 0.14, 0.03], 0.18), w.slab(0.62, 0.1, 0.02, line, [-0.05, 0.22, 0.03], 0.03), w.slab(0.44, 0.07, 0.02, accent, [-0.14, 0.03, 0.03], 0.03), w.slab(1, 0.05, 0.02, line, [-0.32, -0.26, 0.03], 0.02),
        ...[0, 1, 2, 3, 4, 5].map((i) => w.box(i % 3 ? 0.025 : 0.05, 0.52, 0.02, line, [0.56 + i * 0.062, 0, 0.03])));
    };
    const all = [pass(PALE, w.white, NAVY), pass(NAVY, ORANGE, w.white), pass(w.white, ORANGE, NAVY)];
    all.forEach((p, i) => { p.position.set(0, (i - 1) * -0.18, i * 0.16 - 0.16); });
    return {
      group: group(...all), tilt: [-0.3, -0.42], size: 1.12,
      update: ({ time, pulse }) => all.forEach((p, i) => { p.rotation.z = (1 - i) * (0.24 + Math.sin(time * 0.9) * 0.05 + pulse * 0.25) + 0.05; p.position.y = (1 - i) * (0.32 + pulse * 0.2); }),
    };
  },
  squad() {
    const planes = [0, 1, 2, 3, 4].map(() => new PaperPlane());
    planes.forEach((p, i) => { p.setShade(new THREE.Color('#86a8ee')); if (i === 0) p.setTint(ORANGE); });
    const at = [[0, 0, 0.9], [-0.75, 0.16, 0.1], [0.75, 0.16, 0.1], [-1.45, 0.34, -0.7], [1.45, 0.34, -0.7]];
    const g = group(...planes.map((p) => group(p.object)));
    return {
      group: g, tilt: [0.5, -0.75], size: 0.84,
      update: ({ time, pulse }) => planes.forEach((p, i) => {
        p.object.scale.setScalar(0.33);
        p.object.position.set(at[i][0], at[i][1] + Math.sin(time * 1.4 + i * 1.1) * 0.09, at[i][2]);
        p.object.rotation.z = Math.sin(time * 1.1 + i) * 0.14 + pulse * TAU;
      }),
      dispose: () => planes.forEach((p) => p.dispose()),
    };
  },
  globe(_, load) {
    const mask = load('/images/land-mask.webp');
    const globe = new Globe(mask);
    let age = 0;
    return {
      group: group(globe.object), size: 1.22,
      update: ({ time, dt, pulse }) => { age += dt; globe.face(30, 25 + Math.sin(time * 0.16) * 42 + pulse * 120); globe.draw(clamp01((age - 0.4) / 2.6) * 1.12); },
      dispose: () => { globe.dispose(); mask.dispose(); },
    };
  },
  envelope(w) {
    const flap = group(w.cut(outline([-1.12, 0], [1.12, 0], [0, -0.92]), 0.02, PALE, undefined, 0.01)); flap.position.set(0, 0.62, 0.1);
    const letter = group(w.slab(1.9, 1.3, 0.03, w.white, undefined, 0.04), w.slab(0.7, 0.1, 0.02, BLUE, [-0.45, 0.4, 0.03], 0.03), ...[0.18, 0.02, -0.14].map((y) => w.slab(1.4, 0.06, 0.02, PALE, [-0.1, y, 0.03], 0.02)));
    const front = group(w.cut(outline([-1.12, 0.62], [0, -0.2], [1.12, 0.62], [1.12, -0.72], [-1.12, -0.72]), 0.02, w.white, [0, 0, 0.07], 0.01), w.disc(0.17, 0.05, ORANGE, [0, -0.24, 0.12]));
    let open = 0, out = 0;
    return {
      group: group(w.slab(2.24, 1.34, 0.03, PALE, [0, -0.05, -0.04], 0.04), letter, front, flap), tilt: [0.06, -0.42], size: 1.04,
      update: ({ time, dt, level, pulse }) => {
        open += (1 - open) * damp(1.3, dt);
        out += (0.28 + level * 0.62 - out) * damp(3, dt);
        flap.rotation.x = smooth(0.15, 0.95, open) * 2.7 * (1 - pulse); flap.position.z = open > 0.5 ? -0.05 : 0.1;
        letter.position.y = (out + Math.sin(time * 1.1) * 0.025) * smooth(0.5, 1, open) * (1 - pulse);
      },
    };
  },
  clipboard(w) {
    const rows = [0.32, -0.08, -0.48].map((y) => group(w.slab(0.26, 0.26, 0.02, PALE, [-0.48, y, 0.08], 0.06), w.slab(0.74, 0.08, 0.02, PALE, [0.14, y, 0.08], 0.03)));
    const ticks = [0.32, -0.08, -0.48].map((y) => tick(w, 0.34, ORANGE, [-0.47, y, 0.11]));
    return {
      group: group(w.slab(1.66, 2.1, 0.09, NAVY, undefined, 0.14), w.slab(1.4, 1.76, 0.04, w.white, [0, -0.06, 0.06], 0.05), w.slab(0.62, 0.24, 0.14, ORANGE, [0, 0.96, 0.08], 0.08), w.ring(0.12, 0.035, ORANGE, [0, 1.12, 0.06]), ...rows, ...ticks), tilt: [-0.08, -0.42], size: 0.98,
      update: ({ time, pulse }) => ticks.forEach((t, i) => { const c = (time * 0.35 + pulse) % 2.4; t.scale.setScalar(smooth(i * 0.35, i * 0.35 + 0.22, c) * (1 - smooth(2.2, 2.4, c)) + 0.001); }),
    };
  },
  mic(w) {
    const waves = [0, 1, 2].map(() => w.ring(1, 0.014, w.white));
    const body = group(w.mesh(new THREE.CapsuleGeometry(0.42, 0.72, 10, 32), w.white, [0, 0.38, 0]), ...[0.08, 0.3, 0.52, 0.74].map((y) => w.ring(0.425, 0.014, PALE, [0, y, 0]).rotateX(Math.PI / 2)), w.rod(0.435, 0.09, ORANGE, [0, -0.04, 0]),
      w.ring(0.64, 0.05, NAVY, [0, 0.16, 0], Math.PI).rotateX(Math.PI), w.rod(0.05, 0.5, NAVY, [0, -0.72, 0]), w.rod(0.44, 0.09, NAVY, [0, -1, 0]));
    return {
      group: group(...waves, body), tilt: [0.1, -0.3], size: 0.94,
      update: ({ time, level, pulse }) => {
        waves.forEach((ring, i) => { const t = (time * (0.24 + level * 0.4) + i / 3) % 1; ring.scale.setScalar(0.55 + t * 0.95); ring.position.set(0, 0.35, -0.5); (ring as THREE.Object3D).visible = t < 0.93; ring.scale.z = Math.max(0.05, 1 - t); });
        body.rotation.z = Math.sin(time * 0.9) * 0.07; body.scale.setScalar(1 + (level * 0.05 + pulse * 0.08) * Math.sin(time * 9));
      },
    };
  },
  compass(w) {
    const needle = group(w.cut(outline([-0.13, 0], [0.13, 0], [0, 0.72]), 0.05, ORANGE, undefined, 0.01), w.cut(outline([-0.13, 0], [0.13, 0], [0, -0.72]), 0.05, NAVY, undefined, 0.01), w.disc(0.09, 0.12, w.white));
    needle.position.z = 0.17;
    let angle = 2.6, speed = 0;
    return {
      group: group(w.disc(1.14, 0.22, NAVY), w.disc(1, 0.25, w.white), w.ring(0.86, 0.012, PALE, [0, 0, 0.13]), ...Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU, m = w.box(i % 3 ? 0.03 : 0.06, i % 3 ? 0.1 : 0.2, 0.03, i % 3 ? SKY : NAVY, [Math.sin(a) * 0.86, Math.cos(a) * 0.86, 0.13]); m.rotation.z = -a; return m; }), group(w.ring(0.17, 0.04, NAVY, [0, 1.28, 0])), needle), tilt: [-0.32, -0.3], size: 0.96,
      // The needle hunts for the cursor like it would for north.
      update: ({ time, dt, pointer, pulse, level }) => {
        const goal = -pointer.x * 1.1 + Math.sin(time * 0.6) * 0.25 - level * 1.2 + (pulse > 0.6 ? 2.5 : 0);
        speed += ((goal - angle) * 26 - speed * 3.4) * dt; angle += speed * dt; needle.rotation.z = angle;
      },
    };
  },
  gears(w) {
    const gear = (r: number, teeth: number, color: string, hub: string) => {
      const s = new THREE.Shape();
      for (let i = 0; i < teeth * 4; i++) { const a = ((i + 0.5) / (teeth * 4)) * TAU, d = i % 4 < 2 ? r : r * 0.8; if (i) s.lineTo(Math.cos(a) * d, Math.sin(a) * d); else s.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
      const hole = new THREE.Path(); hole.absarc(0, 0, r * 0.3, 0, TAU, true); s.holes.push(hole);
      return group(w.cut(s, 0.24, color), w.ring(r * 0.52, 0.035, hub, [0, 0, 0.14]));
    };
    const big = gear(0.86, 12, w.white, ORANGE), small = gear(0.54, 8, NAVY, PALE), tiny = gear(0.38, 6, ORANGE, w.white);
    big.position.set(-0.36, -0.18, 0); small.position.set(0.79, 0.33, 0); tiny.position.set(0.02, 0.96, 0);
    let turn = 0;
    return { group: group(big, small, tiny), tilt: [0.1, -0.5], size: 0.98, update: ({ dt, pulse }) => { turn += dt * (0.35 + pulse * 5); big.rotation.z = turn; small.rotation.z = -turn * 1.5 + 0.2; tiny.rotation.z = -turn * 2 + 0.3; } };
  },
  shield(w) {
    const shape = (k: number) => { const s = new THREE.Shape(); s.moveTo(0, 1.14 * k); s.quadraticCurveTo(0.48 * k, 0.88 * k, 0.92 * k, 0.84 * k); s.lineTo(0.92 * k, 0.1 * k); s.quadraticCurveTo(0.86 * k, -0.72 * k, 0, -1.14 * k); s.quadraticCurveTo(-0.86 * k, -0.72 * k, -0.92 * k, 0.1 * k); s.lineTo(-0.92 * k, 0.84 * k); s.quadraticCurveTo(-0.48 * k, 0.88 * k, 0, 1.14 * k); return s; };
    const check = tick(w, 1, ORANGE, [0, -0.02, 0.2]);
    return { group: group(w.cut(shape(1), 0.2, NAVY), w.cut(shape(0.82), 0.26, w.white), check), tilt: [0.04, -0.5], size: 0.96, update: ({ time, pulse }) => { check.position.z = 0.2 + Math.sin(time * 1.4) * 0.04 + pulse * 0.4; } };
  },
  agreement(w) {
    const pen = group(w.rod(0.06, 0.9, NAVY, [0, 0.55, 0]), w.rod(0.004, 0.18, ORANGE, [0, 0.01, 0], 0.06), w.rod(0.062, 0.12, ORANGE, [0, 0.95, 0])); pen.rotation.set(0.45, 0, -0.6);
    const line = w.slab(0.8, 0.035, 0.02, BLUE, [-0.18, -0.66, 0.05], 0.01);
    return {
      group: group(w.slab(1.6, 2.1, 0.05, PALE, [0.12, -0.05, -0.1], 0.06), group(w.slab(1.6, 2.1, 0.05, w.white, undefined, 0.06), w.slab(0.8, 0.12, 0.02, NAVY, [-0.24, 0.74, 0.04], 0.03), ...[0.46, 0.28, 0.1, -0.08, -0.26].map((y, i) => w.slab(i === 4 ? 0.7 : 1.2, 0.055, 0.02, PALE, [i === 4 ? -0.29 : -0.04, y, 0.04], 0.02)), w.disc(0.17, 0.05, ORANGE, [0.5, -0.66, 0.05])), line, pen), tilt: [-0.12, -0.4], size: 0.98,
      update: ({ time }) => { const t = (time * 0.3) % 1, d = smooth(0.05, 0.55, t); line.scale.x = d + 0.001; line.position.x = -0.58 + d * 0.4; pen.position.set(-0.58 + d * 0.8, -0.64 + Math.sin(time * 16) * 0.03 * (d > 0 && d < 1 ? 1 : 0), 0.1); },
    };
  },
  cookie(w) {
    const s = new THREE.Shape(); s.absarc(0, 0, 1.05, 0.62, TAU - 0.08, false); s.absarc(0.94, -0.02, 0.2, -0.6, -Math.PI * 0.9, true); s.absarc(0.72, 0.36, 0.25, -Math.PI * 0.75, Math.PI * 0.72, true);
    const crumbs = [[1.12, 0.5, 0.07], [1.26, 0.2, 0.05], [1.02, 0.82, 0.045]].map(([x, y, r]) => w.ball(r, '#ffb48f', [x, y, 0]));
    return {
      group: group(w.cut(s, 0.24, '#ffc7a8', undefined, 0.05), ...[[-0.5, 0.42], [0.05, 0.6], [-0.1, 0.02], [-0.62, -0.26], [0.32, -0.4], [-0.16, -0.68], [0.28, 0.2]].map(([x, y], i) => w.disc(0.1 + (i % 3) * 0.03, 0.1, NAVY, [x, y, 0.16])), ...crumbs), tilt: [0, -0.5], size: 0.92,
      update: ({ time, pulse }) => crumbs.forEach((c, i) => { c.position.z = Math.sin(time * 1.5 + i * 2) * 0.12; c.scale.setScalar(1 + pulse); }),
    };
  },
  pencil(w) {
    const pencil = group(w.rod(0.17, 1.5, w.white, [0, 1.06, 0], 0.17, 6), w.rod(0.172, 0.14, NAVY, [0, 1.74, 0], 0.172, 6), w.rod(0.17, 0.2, ORANGE, [0, 1.91, 0], 0.16, 20), w.rod(0.05, 0.24, '#ffd2b8', [0, 0.19, 0], 0.17, 6), w.rod(0.002, 0.08, NAVY, [0, 0.035, 0], 0.05, 6));
    pencil.rotation.set(0.35, 0, -0.55);
    const curve = new THREE.CatmullRomCurve3([[-0.95, 0.1], [-0.6, -0.12], [-0.35, 0.22], [-0.05, -0.1], [0.25, 0.14], [0.6, -0.04]].map(([x, z]) => new THREE.Vector3(x, 0.05, z)));
    const line = w.mesh(new THREE.TubeGeometry(curve, 120, 0.026, 8), ORANGE), count = line.geometry.index!.count;
    const sheet = group(w.slab(2.4, 1.4, 0.04, w.white, undefined, 0.06).rotateX(-Math.PI / 2), ...[0.36, 0.52].map((z) => w.box(1.6, 0.02, 0.05, PALE, [-0.2, 0.035, z])), line, pencil);
    sheet.position.y = -0.7;
    return { group: group(sheet), tilt: [0.5, -0.42], size: 0.84, update: ({ time }) => { const t = (time * 0.17) % 1, d = smooth(0.02, 0.72, t); line.geometry.setDrawRange(0, Math.floor((count / 48) * d) * 48); curve.getPoint(d, pencil.position); pencil.position.y += t > 0.74 ? Math.sin(((t - 0.74) / 0.26) * Math.PI) * 0.3 : 0; } };
  },
  mountain(w) {
    const flag = w.cut(outline([0, 0], [0.42, -0.12], [0, -0.26]), 0.01, ORANGE, [0.02, 0.52, 0], 0);
    const summit = group(w.rod(0.018, 0.56, NAVY, [0, 0.26, 0]), flag); summit.position.set(-0.12, 0.74, 0);
    const peak = (r: number, h: number, x: number, z: number) => group(w.mesh(new THREE.ConeGeometry(r, h, 5), SKY, [x, -1 + h / 2, z]), w.mesh(new THREE.ConeGeometry(r * 0.36, h * 0.36, 5), w.white, [x, -1 + h * 0.823, z]));
    const plane = new PaperPlane(); plane.object.scale.setScalar(0.13);
    return {
      group: group(w.rod(1.42, 0.12, PALE, [0, -1.05, 0], 1.42, 40), peak(1, 1.78, -0.12, 0), peak(0.66, 1.1, 0.74, 0.3), peak(0.5, 0.78, -0.88, 0.5), summit, group(plane.object)), tilt: [0.2, -0.3], size: 0.98,
      update: ({ time }) => { flag.rotation.y = Math.sin(time * 3) * 0.4; const a = -time * 0.55; plane.object.position.set(Math.cos(a) * 1.35, 0.35 + Math.sin(a * 2) * 0.14, Math.sin(a) * 1.15); plane.object.rotation.set(0, -a + Math.PI, 0); plane.object.rotateZ(-0.4); },
      dispose: () => plane.dispose(),
    };
  },
};

export function createProp(canvas: HTMLCanvasElement, slot: HTMLElement, name: PropName, onSky: boolean, onReady: () => void) {
  const stage = createStage(canvas, slot);
  const workshop = new Workshop(onSky);
  const loader = new THREE.TextureLoader();
  const model = models[name](workshop, (url) => loader.load(url));
  const parts = [...model.group.children];
  // Each part grows from its own place, on top of any scale the model sets itself.
  const holders = parts.map((part) => { const holder = new THREE.Group(); model.group.remove(part); holder.add(part); model.group.add(holder); return holder; });
  const pivot = new THREE.Group();
  pivot.add(model.group);
  stage.scene.add(pivot);

  let age = 0, level = 0, pulse = 0, ready = false, spin = 0, momentum = 0, nod = 0;
  let grabbed: { id: number; x: number; y: number; moved: number } | null = null;
  const onDown = (event: PointerEvent) => { grabbed = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 }; slot.setPointerCapture(event.pointerId); };
  const onMove = (event: PointerEvent) => {
    if (grabbed?.id !== event.pointerId) return;
    const dx = event.clientX - grabbed.x, dy = event.clientY - grabbed.y;
    spin += dx * 0.011; momentum = dx * 0.35;
    nod = Math.max(-0.7, Math.min(0.7, nod + dy * 0.006));
    grabbed.x = event.clientX; grabbed.y = event.clientY; grabbed.moved += Math.abs(dx) + Math.abs(dy);
  };
  const onUp = () => { if (grabbed && grabbed.moved < 5) pulse = 1; grabbed = null; };
  const onCancel = () => { grabbed = null; };
  slot.addEventListener('pointerdown', onDown);
  slot.addEventListener('pointermove', onMove);
  slot.addEventListener('pointerup', onUp);
  slot.addEventListener('pointercancel', onCancel);

  const [tiltX, tiltY] = model.tilt ?? [0, 0];
  stage.start(({ dt, time, slot: box, drift }) => {
    age += dt;
    pulse = Math.max(0, pulse - dt * 1.1);
    if (!grabbed) {
      momentum *= Math.exp(-dt * 2.4);
      spin += momentum * dt;
      // Settle back to the nearest full turn, so the good side faces out.
      spin += (Math.round(spin / TAU) * TAU - spin) * damp(Math.abs(momentum) < 1 ? 1.4 : 0, dt);
      nod += -nod * damp(1.6, dt);
    }
    holders.forEach((holder, i) => {
      const t = clamp01((age - 0.12 - Math.min(i, 14) * 0.055) / 0.75) - 1;
      holder.scale.setScalar(Math.max(0.001, 1 + 2.3 * t ** 3 + 1.3 * t ** 2)); // Slight overshoot.
    });
    const swell = Math.sin(pulse * Math.PI);
    model.update?.({ time, dt, level, pulse: swell, pointer: drift });
    const radius = (Math.min(box.w * 0.92, box.h) / 2.75) * (model.size ?? 1);
    pivot.position.set(box.x, box.y + Math.sin(time * 1.05) * 0.035 * HALF_HEIGHT + swell * radius * 0.16, 0);
    pivot.scale.setScalar(radius);
    const enter = (1 - clamp01(age / 1.4)) ** 3;
    pivot.rotation.set(tiltX + drift.y * 0.2 + nod, tiltY + drift.x * 0.36 + Math.sin(time * 0.5) * 0.1 + spin - enter * 2.4, 0);
    if (!ready) { ready = true; onReady(); }
  });

  return {
    setLevel(value: number) { level = value; },
    pulse() { pulse = 1; },
    destroy() {
      stage.destroy();
      slot.removeEventListener('pointerdown', onDown);
      slot.removeEventListener('pointermove', onMove);
      slot.removeEventListener('pointerup', onUp);
      slot.removeEventListener('pointercancel', onCancel);
      model.dispose?.();
      workshop.dispose();
    },
  };
}
