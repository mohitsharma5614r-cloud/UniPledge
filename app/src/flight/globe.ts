import * as THREE from 'three';
import { origin, places } from './places';

export function onSphere(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180, theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

/** Great-circle route between two surface points, lifted in the middle. */
export function routeCurve(start: THREE.Vector3, end: THREE.Vector3) {
  const angle = start.angleTo(end);
  return new THREE.CatmullRomCurve3(Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return new THREE.Vector3()
      .addScaledVector(start, Math.sin((1 - t) * angle) / Math.sin(angle))
      .addScaledVector(end, Math.sin(t * angle) / Math.sin(angle))
      .normalize().multiplyScalar(1.004 + Math.sin(t * Math.PI) * angle * 0.13);
  }));
}

/** Unit-radius cut-paper Earth with flight routes. */
export class Globe {
  readonly object = new THREE.Group();
  readonly spin = new THREE.Group();
  readonly cities = places.map(({ lat, lon }) => onSphere(lat, lon, 1.012));
  private readonly routes: THREE.ShaderMaterial[] = [];
  private readonly dots: THREE.Mesh[] = [];
  private readonly disposables: { dispose(): void }[] = [];

  constructor(mask: THREE.Texture) {
    const keep = <T extends { dispose(): void }>(item: T) => { this.disposables.push(item); return item; };
    const surface = keep(new THREE.ShaderMaterial({
      uniforms: { uMask: { value: mask } },
      vertexShader: `
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() { vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `
        uniform sampler2D uMask; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        float land(vec2 uv) { return smoothstep(0.35, 0.65, texture2D(uMask, uv).r); }
        void main() {
          vec3 n = normalize(vN);
          float sun = smoothstep(-0.35, 0.9, dot(n, normalize(vec3(-0.5, 0.62, 0.6))));
          float rim = 1.0 - max(dot(n, vV), 0.0);
          float l = land(vUv);
          // Continents sit above the sea like cut paper: a soft shadow falls to the lower right.
          float shadow = 0.0;
          for (int i = 1; i <= 5; i++) shadow += texture2D(uMask, vUv + vec2(-0.0011, 0.0017) * float(i)).r;
          shadow *= 0.2;
          vec3 sea = mix(vec3(0.03, 0.13, 0.55), vec3(0.13, 0.42, 1.0), sun);
          vec2 g = abs(fract(vUv * vec2(24.0, 12.0) - 0.5) - 0.5) / fwidth(vUv * vec2(24.0, 12.0));
          sea += 0.055 * (1.0 - min(min(g.x, g.y), 1.0));
          sea *= 1.0 - 0.5 * shadow * (1.0 - l);
          vec3 paper = mix(vec3(0.5, 0.63, 0.93), vec3(1.0, 1.0, 1.0), sun);
          float edge = l * (1.0 - land(vUv + vec2(0.0009, -0.0014)));
          paper -= edge * 0.1;
          vec3 c = mix(sea, paper, l);
          c += vec3(0.35, 0.62, 1.0) * pow(rim, 3.2) * (0.35 + sun * 0.9);
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));
    this.spin.add(new THREE.Mesh(keep(new THREE.SphereGeometry(1, 96, 64)), surface));

    const halo = keep(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; varying vec3 vV; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }`,
      fragmentShader: `varying vec3 vN; varying vec3 vV; void main() { float f = pow(clamp(-dot(vN, vV) * 1.75, 0.0, 1.0), 3.0); gl_FragColor = vec4(vec3(0.3, 0.58, 1.0) * f * 0.75, f * 0.35); }`,
    }));
    const glow = new THREE.Mesh(keep(new THREE.SphereGeometry(1.2, 64, 48)), halo);
    this.object.add(glow, this.spin);

    const start = onSphere(origin.lat, origin.lon, 1.004);
    const dotGeometry = keep(new THREE.SphereGeometry(0.0135, 16, 12));
    const dotMaterial = keep(new THREE.MeshBasicMaterial({ color: '#ff6a2b' }));
    const home = new THREE.Mesh(dotGeometry, keep(new THREE.MeshBasicMaterial({ color: '#0a1640' })));
    home.position.copy(start);
    this.spin.add(home);

    places.forEach(({ lat, lon }) => {
      const end = onSphere(lat, lon, 1.004);
      const material = keep(new THREE.ShaderMaterial({
        uniforms: { uDraw: { value: 0 }, uTone: { value: 1 } },
        vertexShader: 'varying float vT; void main() { vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform float uDraw; uniform float uTone; varying float vT; void main() { if (vT > uDraw) discard; gl_FragColor = vec4(mix(vec3(0.5, 0.69, 1.0), vec3(1.0, 0.416, 0.169), uTone), 1.0); }',
      }));
      this.routes.push(material);
      this.spin.add(new THREE.Mesh(keep(new THREE.TubeGeometry(routeCurve(start, end), 72, 0.0042, 6)), material));
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);
      dot.position.copy(end);
      this.dots.push(dot);
      this.spin.add(dot);
    });
  }

  face(lat: number, lon: number) {
    this.spin.rotation.set((lat * Math.PI) / 180, (-(lon + 90) * Math.PI) / 180, 0, 'XYZ');
  }

  draw(progress: number) {
    this.routes.forEach((route, i) => {
      // The farthest routes leave first, matching the globe's turn from the Americas to the Gulf.
      const order = this.routes.length - 1 - i;
      const t = Math.min(1, Math.max(0, progress * 2.4 - order * 0.16));
      route.uniforms.uDraw.value = t * t * (3 - 2 * t) * 1.001;
      this.dots[i].scale.setScalar(0.001 + Math.min(1, Math.max(0, (t - 0.85) / 0.15)));
    });
  }

  /** Keep one route orange and let the rest fall back to pale blue. */
  highlight(index: number, amount: number) {
    this.routes.forEach((route, i) => { route.uniforms.uTone.value += ((i === index ? 1 : 0) - route.uniforms.uTone.value) * amount; });
  }

  dispose() { this.disposables.forEach((item) => item.dispose()); }
}
