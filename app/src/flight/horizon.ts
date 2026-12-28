import * as THREE from 'three';
import { createStage, damp, smooth } from './stage';
import { PaperPlane } from './plane';
import { origin, places } from './places';

/** Seconds the plane takes to cross. */
const CROSSING = 17;

/**
 * The night side of the Earth along the bottom of the footer, seen from orbit.
 * The slot marks where the top of the planet sits. Its sunrise follows the scroll.
 */
export function createHorizon(canvas: HTMLCanvasElement, slot: HTMLElement, onReady: () => void) {
  const stage = createStage(canvas, slot);
  const mask = new THREE.TextureLoader().load('/images/land-mask.webp');
  mask.wrapS = THREE.RepeatWrapping;
  mask.generateMipmaps = false; // The seam at 180° would pick the smallest mip.
  mask.minFilter = THREE.LinearFilter;
  const cities = [origin, ...places].map(({ lat, lon }) => {
    const a = (lat * Math.PI) / 180, o = (lon * Math.PI) / 180;
    return new THREE.Vector3(Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o));
  });
  const uniforms = {
    uMask: { value: mask }, uSize: { value: new THREE.Vector2(1, 1) }, uTop: { value: 200 }, uRadius: { value: 2000 }, uTime: { value: 0 },
    uSpin: { value: 0 }, uSun: { value: 0 }, uSunX: { value: 0.3 }, uPlane: { value: new THREE.Vector2(-999, 0) }, uCities: { value: cities },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D uMask; uniform vec2 uSize; uniform float uTop, uRadius, uTime, uSpin, uSun, uSunX; uniform vec2 uPlane; uniform vec3 uCities[${cities.length}];
      varying vec2 vUv;
      float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 3.0) * 0.2; }
      float stars(vec2 p, float cell, float keep) {
        vec2 i = floor(p / cell); float r = hash(i);
        vec2 at = (i + 0.2 + 0.6 * vec2(hash(i + 11.0), hash(i + 23.0))) * cell;
        return step(keep, r) * (1.0 - smoothstep(0.2, 1.5, distance(p, at))) * (0.55 + 0.45 * sin(uTime * (0.6 + r * 1.4) + r * 90.0));
      }
      void main() {
        // CSS pixels, from the bottom middle.
        vec2 p = vec2((vUv.x - 0.5) * uSize.x, vUv.y * uSize.y);
        vec2 q = vec2(p.x, p.y - uTop + uRadius) / uRadius;
        float r = length(q), up = (r - 1.0) * uRadius;
        float side = p.x / uSize.x - uSunX * 0.5;
        float near = exp(-side * side * 13.0) * uSun;

        vec3 sky = mix(vec3(0.031, 0.067, 0.196), vec3(0.047, 0.105, 0.33), exp(-max(up, 0.0) / 210.0));
        sky += vec3(0.8, 0.88, 1.0) * (stars(p, 46.0, 0.72) * 0.6 + stars(p + 400.0, 27.0, 0.9) * 0.34) * smoothstep(8.0, 90.0, up)
          * mix(1.0, 0.3, smoothstep(115.0, 150.0, up)); // Quiet behind the links.
        sky += vec3(0.07, 0.26, 0.86) * exp(-max(up, 0.0) / 46.0) * (0.55 - near * 0.38);
        sky += vec3(1.0, 0.36, 0.12) * exp(-max(up, 0.0) / 30.0) * near * 0.9;
        sky += mix(vec3(0.62, 0.8, 1.0), vec3(1.0, 0.7, 0.42), near) * exp(-max(up, 0.0) / 5.0) * (0.45 + near * 0.35);
        // Sun, just breaking the edge.
        float sx = uSunX * 0.5 * uSize.x;
        vec2 s = p - vec2(sx, uTop - uRadius + sqrt(uRadius * uRadius - sx * sx) + uSun * 24.0 - 22.0);
        sky += vec3(1.0, 0.72, 0.42) * ((1.0 - smoothstep(12.0, 17.0, length(s))) + exp(-length(s * vec2(0.42, 1.0)) / 17.0) * 0.7) * uSun;

        // Contrail, following the curve of the planet.
        float behind = uPlane.x - p.x;
        float trail = (1.0 - smoothstep(0.1, 1.5, abs(up - uPlane.y - sin(p.x * 0.011) * 5.0))) * step(0.0, behind) * exp(-max(behind, 0.0) / 190.0);
        sky += vec3(1.0, 0.55, 0.32) * trail * 0.9;

        vec3 n = vec3(q, sqrt(max(0.0, 1.0 - min(r * r, 1.0))));
        const float T = 0.42; // Tips the northern cities toward the edge.
        n = vec3(n.x, n.y * cos(T) - n.z * sin(T), n.y * sin(T) + n.z * cos(T));
        float lon = atan(n.x, n.z) + uSpin, lat = asin(clamp(n.y, -1.0, 1.0));
        vec2 uv = vec2(lon / 6.28319 + 0.5, lat / 3.14159 + 0.5);
        float land = smoothstep(0.35, 0.65, texture2D(uMask, uv).r);
        vec2 deg = vec2(lon * cos(lat), lat) * 57.2958;
        float depth = max(0.0, 1.0 - r); // 0 at the edge.
        vec3 ground = mix(vec3(0.024, 0.052, 0.17), vec3(0.055, 0.11, 0.3), land);
        float towns = smoothstep(0.52, 0.85, fbm(deg * 0.33));
        float grain = pow(noise(deg * 5.5), 3.0) * 1.5 + pow(noise(deg * 12.0), 4.0) * 1.4;
        ground += vec3(1.0, 0.63, 0.32) * land * towns * grain * 1.15;
        vec3 here = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
        for (int i = 0; i < ${cities.length}; i++) {
          float d = distance(here, uCities[i]) * 57.2958;
          ground += vec3(1.0, 0.72, 0.42) * (exp(-d * d * 5.0) * 1.1 + exp(-d * 1.5) * 0.3);
        }
        float cloud = smoothstep(0.5, 0.86, fbm(deg * vec2(0.13, 0.24) + uTime * 0.012));
        ground = mix(ground, vec3(0.13, 0.22, 0.5), cloud * 0.5);
        // Air thickens toward the edge, and catches the sun.
        ground += vec3(0.1, 0.32, 0.95) * exp(-depth * 60.0) * (0.6 - near * 0.3) + vec3(1.0, 0.42, 0.16) * exp(-depth * 95.0) * near * 0.8;
        // Calm water under the small print.
        ground *= mix(0.22, 1.0, smoothstep(uTop * 0.34, uTop * 0.76, p.y));

        vec3 color = mix(ground, sky, smoothstep(-0.8, 0.8, up));
        gl_FragColor = vec4(color + (hash(p + fract(uTime)) - 0.5) / 200.0, 1.0);
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  quad.frustumCulled = false;
  quad.renderOrder = -1;
  stage.scene.add(quad);

  const plane = new PaperPlane();
  plane.setShade(new THREE.Color('#5f83dc'));
  const pivot = new THREE.Group();
  plane.object.rotation.y = Math.PI / 2;
  pivot.add(plane.object);
  stage.scene.add(pivot);

  let sun = 0, ready = false, flown = 2;
  stage.start(({ dt, time, half, width, height, slot: box, drift }) => {
    const unit = (half * 2) / width; // World units per CSS pixel.
    const top = height / 2 + (box.y + box.h / 2) / unit;
    const radius = Math.max(width * 1.7, 1150);
    const rect = slot.getBoundingClientRect();
    const seen = smooth(0.1, 1, (window.innerHeight - rect.top) / Math.max(1, canvas.getBoundingClientRect().bottom - rect.top));
    sun += (seen - sun) * damp(2.6, dt);
    uniforms.uSize.value.set(width, height);
    uniforms.uTop.value = top;
    uniforms.uRadius.value = radius;
    uniforms.uTime.value = time % 1000;
    uniforms.uSpin.value = 0.55 + Math.sin(time * 0.02) * 0.7 + drift.x * 0.05;
    uniforms.uSun.value = sun;
    uniforms.uSunX.value = 0.44 + drift.x * 0.06;

    flown = (flown + dt) % CROSSING;
    const x = (flown / CROSSING - 0.5) * (width + 460) + 30;
    const above = 47;
    const wave = Math.sin(x * 0.011) * 5;
    const curve = Math.sqrt(radius * radius - x * x) - radius;
    uniforms.uPlane.value.set(x - 16, above);
    pivot.position.set(x * unit, (top + curve + above + wave - height / 2) * unit, 0);
    pivot.scale.setScalar(19 * unit);
    pivot.rotation.set(0.5 + Math.sin(time * 0.9) * 0.16, -0.35, -x / radius + Math.cos(x * 0.011) * 0.055);
    if (!ready && mask.image) { ready = true; onReady(); }
  });

  return {
    destroy() {
      stage.destroy();
      plane.dispose();
      mask.dispose();
      material.dispose();
      quad.geometry.dispose();
    },
  };
}
