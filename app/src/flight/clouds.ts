import * as THREE from 'three';

export function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

/** One soft puff: radial falloff broken up by fractal noise. */
export function createPuffTexture() {
  const size = 192, random = seeded(7), grid = 64;
  const lattice = Array.from({ length: grid * grid }, random);
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const g = (a: number, b: number) => lattice[(b & 63) * grid + (a & 63)];
    return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v;
  };
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x / (size - 1)) * 2 - 1, dy = (y / (size - 1)) * 2 - 1;
      let n = 0, amp = 0.5, f = 4;
      for (let o = 0; o < 5; o++) { n += noise((x / size) * f + o * 9, (y / size) * f + o * 5) * amp; amp *= 0.5; f *= 2; }
      const d = Math.hypot(dx, dy) + (n - 0.5) * 0.95;
      const a = Math.min(1, Math.max(0, (0.86 - d) / 0.62)) * Math.min(1, Math.max(0, (1 - Math.hypot(dx, dy)) * 5));
      data.fill(Math.round(a * a * (3 - 2 * a) * 255), (y * size + x) * 4, (y * size + x) * 4 + 4);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export interface CloudSpec { x: number; y: number; z: number; w: number; h?: number; n?: number; o?: number }

export class Clouds {
  readonly mesh: THREE.Mesh;
  readonly uniforms: Record<string, THREE.IUniform>;

  constructor(texture: THREE.Texture, specs: CloudSpec[], seed: number) {
    const random = seeded(seed);
    const puffs = specs.flatMap(({ x, y, z, w, h = w * 0.3, n = 14, o = 1 }) => Array.from({ length: n }, () => {
      const a = random() * 2 - 1, bulk = 1 - a * a;
      const rise = random();
      return {
        x: x + a * w * 0.5, y: y + (rise * bulk - 0.25) * h, z: z + (random() - 0.5) * w * 0.35,
        s: (0.45 + 0.55 * bulk) * (0.75 + random() * 0.5) * w * 0.42, r: random() * 6.28, o: o * (0.6 + random() * 0.4), t: rise * bulk,
      };
    })).sort((a, b) => a.z - b.z); // Camera always looks down -z, so this is back to front.

    const plane = new THREE.PlaneGeometry(1, 1);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.index = plane.index;
    geometry.setAttribute('position', plane.attributes.position);
    geometry.setAttribute('uv', plane.attributes.uv);
    geometry.setAttribute('aPos', new THREE.InstancedBufferAttribute(new Float32Array(puffs.flatMap((p) => [p.x, p.y, p.z, p.s])), 4));
    geometry.setAttribute('aLook', new THREE.InstancedBufferAttribute(new Float32Array(puffs.flatMap((p) => [p.r, p.o, p.t])), 3));
    geometry.instanceCount = puffs.length;

    this.uniforms = {
      uMap: { value: texture }, uTime: { value: 0 }, uOpacity: { value: 1 },
      uLit: { value: new THREE.Color('#ffffff') }, uShade: { value: new THREE.Color('#8db5f7') },
      uNear: { value: new THREE.Vector2(1.2, 4) }, uFar: { value: new THREE.Vector2(30, 44) },
    };
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false,
      vertexShader: `
        attribute vec4 aPos; attribute vec3 aLook;
        uniform float uTime; uniform vec2 uNear; uniform vec2 uFar;
        varying vec2 vUv; varying float vAlpha; varying float vHeight; varying vec2 vSpin;
        void main() {
          vec3 p = aPos.xyz;
          p.x += sin(uTime * 0.12 + aPos.z) * 0.18;
          vec4 c = modelViewMatrix * vec4(p, 1.0);
          float d = -c.z;
          vAlpha = aLook.y * smoothstep(uNear.x, uNear.y, d) * (1.0 - smoothstep(uFar.x, uFar.y, d));
          float a = aLook.x + uTime * 0.02 * (aLook.x > 3.14 ? 1.0 : -1.0);
          vSpin = vec2(cos(a), sin(a));
          vec2 q = position.xy;
          c.xy += mat2(vSpin.x, vSpin.y, -vSpin.y, vSpin.x) * q * aPos.w * step(0.004, vAlpha);
          vUv = uv; vHeight = aLook.z;
          gl_Position = projectionMatrix * c;
        }`,
      fragmentShader: `
        uniform sampler2D uMap; uniform vec3 uLit; uniform vec3 uShade; uniform float uOpacity;
        varying vec2 vUv; varying float vAlpha; varying float vHeight; varying vec2 vSpin;
        void main() {
          float a = texture2D(uMap, vUv).a;
          // Density toward a fixed upper-left sun, rotated into puff space.
          vec2 sun = vec2(-0.55, 0.83) * 0.13;
          vec2 dir = vec2(sun.x * vSpin.x + sun.y * vSpin.y, -sun.x * vSpin.y + sun.y * vSpin.x);
          float lit = clamp(0.42 + (a - texture2D(uMap, vUv + dir).a) * 0.75 + vHeight * 0.55, 0.0, 1.0);
          float alpha = a * vAlpha * uOpacity;
          gl_FragColor = vec4(mix(uShade, uLit, lit) * alpha, alpha);
        }`,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    }));
    this.mesh.frustumCulled = false;
  }

  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); }
}
