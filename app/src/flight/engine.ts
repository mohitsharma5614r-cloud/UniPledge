import * as THREE from 'three';
import { Clouds, createPuffTexture, seeded, type CloudSpec } from './clouds';
import { Globe } from './globe';
import { PaperPlane } from './plane';
import { places } from './places';

export interface FlightElements {
  root: HTMLElement;
  canvas: HTMLCanvasElement;
  hero: HTMLElement;
  globe: HTMLElement;
  route: HTMLElement;
  arrival: HTMLElement;
  labels: HTMLElement[];
  onLeg(index: number): void;
  onReady(): void;
}

// Colours are authored in display space throughout; must run before any Color is parsed.
THREE.ColorManagement.enabled = false;

const LEG = 10;
const FOCUS = 7;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Sky = [THREE.Color, THREE.Color, THREE.Color];
const sky = (a: string, b: string, c: string): Sky => [new THREE.Color(a), new THREE.Color(b), new THREE.Color(c)];
const SKIES = {
  hero: sky('#0b45dc', '#3a83ff', '#d3e8ff'),
  orbit: sky('#030b36', '#0a2aa0', '#2f6dfa'),
  route: sky('#4c93ff', '#93c4ff', '#edf6ff'),
  dusk: sky('#3f7df0', '#a9c8fb', '#ffd2b3'),
};

interface Pose { p: THREE.Vector3; q: THREE.Quaternion; s: number }
const basis = new THREE.Matrix4();
/** Pose with the plane's nose along `nose`, wings level relative to `up`. */
function pose(p: [number, number, number], nose: [number, number, number], up: [number, number, number], s: number): Pose {
  const z = new THREE.Vector3(...nose).normalize();
  const x = new THREE.Vector3(...up).cross(z).normalize();
  const y = z.clone().cross(x);
  return { p: new THREE.Vector3(...p), q: new THREE.Quaternion().setFromRotationMatrix(basis.makeBasis(x, y, z)), s };
}

export function createFlight(el: FlightElements) {
  const renderer = new THREE.WebGLRenderer({ canvas: el.canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 90);
  const loader = new THREE.TextureLoader();
  const load = (url: string) => {
    const texture = loader.load(url);
    texture.generateMipmaps = true;
    texture.anisotropy = 4;
    return texture;
  };

  const small = window.innerWidth < 760;
  const puff = createPuffTexture();
  const random = seeded(11);
  const n = small ? 9 : 15;

  // --- Take-off: a sea of cloud below, a few drifting closer.
  const heroSpecs: CloudSpec[] = [
    { x: -5.2, y: -3.3, z: 1.2, w: 6.4, n }, { x: 5.6, y: -3.5, z: 0.8, w: 6.6, n }, { x: 0.4, y: -3.75, z: 1.6, w: 6, n },
    { x: -9, y: -3.7, z: -6, w: 9, n }, { x: 9, y: -2.9, z: -7, w: 9.5, n }, { x: 0, y: -3.5, z: -5, w: 9, n },
    { x: -5, y: -4.6, z: -14, w: 14, n }, { x: 8, y: -4.2, z: -15, w: 15, n }, { x: -17, y: -4.4, z: -16, w: 13, n },
    { x: 11, y: 4.6, z: -14, w: 6, h: 1.1, n: 8, o: 0.6 },
  ];
  const heroClouds = new Clouds(puff, heroSpecs, 3);

  // --- The route: banks on either side of the campuses.
  const total = (places.length - 1) * LEG;
  const routeSpecs: CloudSpec[] = [];
  for (let z = 4; z > -total - 34; z -= small ? 5.5 : 4) {
    const side = random() > 0.5 ? 1 : -1;
    routeSpecs.push({ x: side * (4.6 + random() * 4), y: -2.5 - random() * 1.2, z, w: 4.6 + random() * 3.4, n: n - 4 });
    routeSpecs.push({ x: -side * (5.5 + random() * 6), y: random() > 0.72 ? 3.2 + random() * 1.6 : -3 - random(), z: z - 2, w: 4 + random() * 4, n: n - 5, o: 0.85 });
  }
  const routeClouds = new Clouds(puff, routeSpecs, 5);

  const duskClouds = new Clouds(puff, [
    { x: -6, y: -3.3, z: -1, w: 7, n }, { x: 6, y: -3.5, z: 0, w: 7, n }, { x: 0, y: -3.8, z: 0.6, w: 7, n },
    { x: -10, y: -3, z: -9, w: 12, n }, { x: 7, y: -3.2, z: -10, w: 13, n }, { x: 18, y: -2.4, z: -14, w: 12, n },
    { x: -10, y: 3.4, z: -13, w: 6, h: 1, n: 8, o: 0.7 },
  ], 9);
  duskClouds.uniforms.uLit.value.set('#fffaf5');
  duskClouds.uniforms.uShade.value.set('#e3a99b');

  // --- Stars, only seen at altitude.
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Array.from({ length: 420 }, () => [(random() - 0.5) * 70, (random() - 0.5) * 40, -30 - random() * 10]).flat()), 3));
  const starMaterial = new THREE.PointsMaterial({ color: '#ffffff', size: 1.7, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false });
  const stars = new THREE.Points(starGeometry, starMaterial);

  const globe = new Globe(load('/images/land-mask.webp'));
  const plane = new PaperPlane();

  // --- Campuses as large curved prints.
  const printGeometry = new THREE.PlaneGeometry(1, 1, 24, 1);
  const prints = places.map(({ image }, i) => {
    const uniforms = {
      uMap: { value: null as THREE.Texture | null }, uSize: { value: new THREE.Vector2(4.3, 3) }, uImage: { value: 1.5 },
      uHaze: { value: new THREE.Color('#c5dfff') }, uOpacity: { value: 0 }, uBend: { value: 0.1 },
    };
    const mesh = new THREE.Mesh(printGeometry, new THREE.ShaderMaterial({
      uniforms, transparent: true, side: THREE.DoubleSide,
      vertexShader: `
        uniform vec2 uSize; uniform float uBend; varying vec2 vUv; varying float vD;
        void main() { vUv = uv; vec3 p = vec3(position.xy * uSize, 0.0); p.z += uBend * (p.x * p.x); vec4 c = modelViewMatrix * vec4(p, 1.0); vD = -c.z; gl_Position = projectionMatrix * c; }`,
      fragmentShader: `
        uniform sampler2D uMap; uniform vec2 uSize; uniform float uImage; uniform vec3 uHaze; uniform float uOpacity; varying vec2 vUv; varying float vD;
        void main() {
          vec2 p = (vUv - 0.5) * uSize; vec2 q = abs(p) - uSize * 0.5 + 0.16;
          float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.16;
          float mask = 1.0 - smoothstep(-fwidth(edge), 0.0, edge);
          float a = uSize.x / uSize.y; vec2 uv = vUv - 0.5;
          if (uImage > a) uv.x *= a / uImage; else uv.y *= uImage / a;
          vec3 c = texture2D(uMap, uv * 0.98 + 0.5).rgb;
          c = mix(c, vec3(1.0), smoothstep(-0.085, -0.075, edge)); // White print border.
          c = mix(c, uHaze, smoothstep(9.0, 26.0, vD) * 0.92);
          float alpha = mask * uOpacity * smoothstep(2.2, 4.2, vD) * (1.0 - smoothstep(20.0, 31.0, vD));
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(c, alpha);
        }`,
    }));
    mesh.renderOrder = -i - 1; // Far prints first; clouds draw over them.
    mesh.userData = { uniforms, image, requested: false };
    return mesh;
  });
  const request = (index: number) => {
    const mesh = prints[index];
    if (!mesh || mesh.userData.requested) return;
    mesh.userData.requested = true;
    const { uniforms, image } = mesh.userData;
    loader.load(image, (texture) => {
      texture.anisotropy = 8;
      uniforms.uMap.value = texture;
      uniforms.uImage.value = texture.image.width / texture.image.height;
    });
  };

  heroClouds.mesh.renderOrder = 3; routeClouds.mesh.renderOrder = 3; duskClouds.mesh.renderOrder = 1; plane.object.children[0].renderOrder = 2;
  stars.renderOrder = -20;
  scene.add(stars, heroClouds.mesh, routeClouds.mesh, duskClouds.mesh, globe.object, plane.object, ...prints);

  // --- Layout, read once per resize rather than per frame.
  let width = 1, height = 1, half = 3, narrow = false, ratio = 1;
  let bounds = { globe: [0, 1], route: [0, 1], arrival: [0, 1] } as Record<'globe' | 'route' | 'arrival', [number, number]>;
  const maxRatio = () => Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2);
  ratio = maxRatio();

  function measure() {
    const range = (node: HTMLElement): [number, number] => {
      const box = node.getBoundingClientRect();
      return [box.top + window.scrollY, box.height];
    };
    bounds = { globe: range(el.globe), route: range(el.route), arrival: range(el.arrival) };
    const w = el.canvas.clientWidth, h = el.canvas.clientHeight;
    if (w === width && h === height) return;
    width = w; height = h;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    narrow = w / h < 0.95;
    half = Math.tan((35 * Math.PI) / 360) * 10 * camera.aspect;
  }
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  observer.observe(el.canvas);
  measure();

  const pointer = { x: 0, y: 0 }, drift = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  const colors = SKIES.hero.map((c) => c.clone()) as Sky;
  const paint = (a: Sky, b: Sky, t: number, veil: number) => {
    colors.forEach((c, i) => {
      c.lerpColors(a[i], b[i], t);
      el.root.style.setProperty(`--sky-${i}`, `rgb(${Math.round(c.r * 255)} ${Math.round(c.g * 255)} ${Math.round(c.b * 255)})`);
    });
    el.root.style.setProperty('--veil', veil.toFixed(3));
  };

  const place = (target: Pose) => {
    plane.object.position.copy(target.p);
    plane.object.quaternion.copy(target.q);
    plane.object.scale.setScalar(target.s);
  };
  const blend = (a: Pose, b: Pose, t: number): Pose => ({ p: a.p.clone().lerp(b.p, t), q: a.q.clone().slerp(b.q, t), s: mix(a.s, b.s, t) });

  let y = window.scrollY, last = performance.now(), leg = 0, frame = 0, ready = false, stopped = false;
  let slow = 0, sampled = 0;
  const point = new THREE.Vector3(), normal = new THREE.Vector3();

  function hideLabels() { el.labels.forEach((label) => { label.style.visibility = 'hidden'; }); }

  function render(now: number) {
    frame = requestAnimationFrame(render);
    const dt = Math.min(0.05, (now - last) / 1000);
    if (now - last < 200) { // Drop resolution, not frames, on slower GPUs.
      slow += now - last; sampled++;
      if (sampled === 45) {
        const average = slow / sampled;
        if (average > 25 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.8); renderer.setPixelRatio(ratio); renderer.setSize(width, height, false); }
        slow = 0; sampled = 0;
      }
    }
    last = now;
    const time = now / 1000;
    const scroll = window.scrollY;
    // Behind the solid middle of the page there is nothing to draw.
    const routeEnd = bounds.route[0] + bounds.route[1];
    if (ready && scroll > routeEnd && scroll + height < bounds.arrival[0]) { y = scroll; return; }

    y = Math.abs(scroll - y) > height * 3 ? scroll : y + (scroll - y) * (1 - Math.exp(-dt * 9));
    drift.x += (pointer.x - drift.x) * (1 - Math.exp(-dt * 3));
    drift.y += (pointer.y - drift.y) * (1 - Math.exp(-dt * 3));

    const within = ([top, size]: [number, number]) => clamp01((y - top) / (size - height));
    const enter = ([top]: [number, number]) => clamp01(1 - (top - y) / height);
    const climb = clamp01(y / bounds.globe[0]);
    const orbit = within(bounds.globe);
    const through = enter(bounds.route);
    const travel = within(bounds.route);
    const landing = y + height > bounds.arrival[0] - 50;
    const onRoute = !landing && through >= 0.5;
    const early = !landing && !onRoute;

    el.root.style.setProperty('--climb', climb.toFixed(3));
    heroClouds.mesh.visible = early && climb < 1;
    globe.object.visible = early && climb > 0.25;
    stars.visible = early && climb > 0.4;
    routeClouds.mesh.visible = onRoute;
    prints.forEach((mesh) => { mesh.visible = false; });
    duskClouds.mesh.visible = landing;
    plane.object.visible = true;
    [heroClouds, routeClouds, duskClouds].forEach((clouds) => { clouds.uniforms.uTime.value = time; });

    camera.position.set(drift.x * 0.22, -drift.y * 0.14, 10);
    camera.rotation.set(0, 0, 0);
    const bob = Math.sin(time * 1.1) * 0.07;

    if (early) {
      paint(SKIES.hero, SKIES.orbit, smooth(0.2, 0.95, climb), Math.sin(clamp01(through) * Math.PI));

      heroClouds.mesh.position.set(0, -climb * 2.2, climb * 13);
      heroClouds.uniforms.uOpacity.value = 1 - smooth(0.7, 1, climb);
      starMaterial.opacity = smooth(0.5, 1, climb) * 0.8;

      const radius = narrow ? Math.min(half * 0.98, 1.7) : Math.min(2.2, half * 0.41);
      const rise = smooth(0.3, 1, climb);
      const dive = smooth(0, 0.55, through);
      const gx = narrow ? 0 : half - radius * 1.2, gy = narrow ? -0.95 : -0.3;
      globe.object.position.set(mix(gx, 0, dive), mix(-7, gy, rise), dive * 4);
      globe.object.scale.setScalar(radius * (1 + dive * 0.7));
      const turn = smooth(0.02, 0.92, orbit);
      globe.face(mix(38, mix(30, 25, dive), turn), mix(-88, mix(28, 50, dive), turn) - (1 - rise) * 50);
      globe.draw(orbit * 1.12);

      // The plane climbs out of frame's centre, then circles the globe.
      const loop = -0.5 + orbit * 5.2 + time * 0.05, reach = radius * 1.32;
      const ring = (a: number): [number, number, number] => [gx + Math.cos(a) * reach, gy + Math.sin(a) * reach * 0.42 + Math.cos(a) * 0.35, Math.sin(-a) * reach];
      const at = ring(loop), next = ring(loop + 0.05);
      const circling = pose(at, [next[0] - at[0], next[1] - at[1], next[2] - at[2]], [(at[0] - gx) * 0.5, 1.6, at[2] * 0.5], narrow ? 0.15 : 0.2);
      const takeoff = pose(
        narrow ? [half * 0.42 + climb * 0.6, 1.02 + bob * 0.6 + climb * 3, 1.4] : [half * 0.55 + climb * 1.4, -0.9 + bob * 0.6 + climb * 3.6, 1.4],
        [0.86, 0.4 + climb * 0.5, 0.42], [-0.35 + drift.x * 0.12 + Math.sin(time * 0.7) * 0.04, 0.8, 0.62], narrow ? half * 0.2 : Math.min(0.94, half * 0.168),
      );
      place(blend(takeoff, circling, smooth(0.42, 1, climb)));
      plane.object.position.y += orbit > 0 ? dive * -4 : 0;
      plane.setFold(1);
      plane.setShade(new THREE.Color('#7da2f0'));

      if (climb >= 1 && through < 0.35) {
        globe.object.updateMatrixWorld(true);
        el.labels.forEach((label, i) => {
          point.copy(globe.cities[i]).applyMatrix4(globe.spin.matrixWorld);
          normal.copy(point).sub(globe.object.position).normalize();
          const facing = normal.dot(point.clone().sub(camera.position).normalize().negate());
          const drawn = smooth(0.34, 0.5, facing) * smooth(0.12, 0.2, orbit + i * 0.012) * (1 - through * 4);
          point.project(camera);
          label.style.visibility = drawn > 0.02 ? 'visible' : 'hidden';
          label.style.opacity = drawn.toFixed(2);
          label.style.transform = `translate3d(${((point.x + 1) / 2) * width}px, ${((1 - point.y) / 2) * height}px, 0)`;
        });
        for (let i = 0; i < 2; i++) request(i);
      } else hideLabels();
    } else if (onRoute) {
      hideLabels();
      const raw = travel * (places.length - 1);
      const step = Math.min(places.length - 2, Math.floor(raw));
      const f = raw - step;
      const position = step + mix(f, f * f * (3 - 2 * f), 0.75); // Linger at each campus.
      paint(SKIES.route, SKIES.route, 0, Math.sin(clamp01(through) * Math.PI));

      const z = -position * LEG + (1 - smooth(0.5, 1, through)) * 9;
      const sway = Math.sin(position * Math.PI) * 0.35;
      camera.position.set(sway + drift.x * 0.25, -drift.y * 0.16, z + 10);
      camera.rotation.set(0, 0, narrow ? 0 : Math.sin(position * Math.PI) * -0.025);

      // Copy shows only while its campus is in focus, never over the one approaching.
      const nearest = Math.round(raw);
      const next = Math.abs(raw - nearest) < 0.3 ? nearest : -1;
      if (next !== leg) { leg = next; el.onLeg(leg); }
      prints.forEach((mesh, i) => {
        const away = i - position;
        if (away < -1.1 || away > 3) return;
        request(i);
        const { uniforms } = mesh.userData;
        if (!uniforms.uMap.value) return;
        uniforms.uOpacity.value = Math.min(1, uniforms.uOpacity.value + dt * 2);
        const side = i % 2 ? -1 : 1;
        const scale = 0.7; // Focus distance (7) relative to the 10-unit reference plane.
        mesh.visible = true;
        if (narrow) {
          const w = half * scale * 1.72;
          uniforms.uSize.value.set(w, Math.min(w * 0.95, 1.95));
          mesh.position.set(side * (0.05 + Math.max(0, -away) * 3.2 + Math.max(0, away) * 0.4), 0.62 + Math.max(0, away) * 0.3, 10 - i * LEG - FOCUS);
          mesh.rotation.set(0, side * -0.14, side * -0.02);
          uniforms.uBend.value = 0.08;
        } else {
          const w = Math.min(half * scale * 1.06, 4.4);
          uniforms.uSize.value.set(w, w * 0.68);
          mesh.position.set(side * (half * scale * 0.46 * (1 - 1.3 * smooth(0.05, 1, away)) + Math.max(0, -away) * 1.6), 0.08, 10 - i * LEG - FOCUS);
          mesh.rotation.set(0, side * -0.3, side * 0.012);
          uniforms.uBend.value = 0.045;
        }
      });

      // Weave across the lane, always just ahead of the camera.
      const w = position * Math.PI, wide = narrow ? 0.42 : 1.25;
      const px = -Math.cos(w) * wide * (narrow ? 1 : 0.55);
      const heading = Math.sin(w) * wide * 0.9;
      place(pose([px + sway, narrow ? -0.31 + bob * 0.3 : -1.02 + bob * 0.8 + Math.abs(Math.sin(w)) * 0.35, z + 10 - 5], [heading * 0.8, 0.12, -1], [heading * 0.75, 1, 0.15], narrow ? 0.17 : 0.3));
      plane.setFold(1);
      plane.setShade(new THREE.Color('#8fb2f2'));
    } else {
      hideLabels();
      const t = within(bounds.arrival), reveal = enter(bounds.arrival);
      paint(SKIES.dusk, SKIES.dusk, 0, 0);
      duskClouds.mesh.position.set(0, mix(-0.9, 0, reveal) - t * 0.15, t * 1.2);
      const glide = smooth(0, 0.42, t * 0.75 + reveal * 0.12);
      const open = smooth(0.3, 0.82, t);
      const tall = narrow ? 0.62 : Math.min(1.42, half * 0.27);
      const rest: [number, number, number] = narrow ? [0, 0.98, 1] : [half * 0.44, 0.12, 1];
      const arriving = pose([mix(-half * 1.5, rest[0], glide), mix(2.9, rest[1], glide) + bob, mix(-7, 1, glide)], [1, mix(-0.32, 0.25, glide), 0.5], [-0.3, 1, 0.65], tall * 0.85);
      const letter = pose([rest[0], rest[1] + bob * 0.5, rest[2]], [-0.05 - drift.x * 0.05, 1, -0.05 - drift.y * 0.06], [0.16 * drift.x - 0.12, 0, 1], tall);
      place(blend(arriving, letter, smooth(0.28, 0.72, t)));
      plane.setFold(1 - open);
      plane.setShade(new THREE.Color('#d9b4b4').lerp(new THREE.Color('#b9c9f0'), 0.4));
    }

    renderer.render(scene, camera);
    if (!ready) { ready = true; el.onReady(); }
  }

  const onVisibility = () => {
    cancelAnimationFrame(frame);
    if (!document.hidden && !stopped) { last = performance.now(); frame = requestAnimationFrame(render); }
  };
  document.addEventListener('visibilitychange', onVisibility);
  frame = requestAnimationFrame(render);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    [heroClouds, routeClouds, duskClouds, globe, plane].forEach((item) => item.dispose());
    prints.forEach((mesh) => { mesh.userData.uniforms.uMap.value?.dispose(); (mesh.material as THREE.Material).dispose(); });
    printGeometry.dispose(); puff.dispose(); starGeometry.dispose(); starMaterial.dispose();
    renderer.dispose();
  };
}
