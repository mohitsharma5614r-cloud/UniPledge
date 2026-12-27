import * as THREE from 'three';
import { clamp01, cloudFloor, createStage, damp, mix, smooth } from './stage';
import { Clouds, createPuffTexture, seeded } from './clouds';
import { Globe, onSphere, routeCurve } from './globe';
import { PaperPlane } from './plane';
import { origin, places } from './places';

interface DeckElements {
  canvas: HTMLCanvasElement;
  /** The globe fills this element, and dragging on it turns the globe. */
  slot: HTMLElement;
  home: HTMLElement;
  destination: HTMLElement;
  onReady(): void;
}

const FLIGHT = 3.4, REST = 2.2;

/** The dashboard globe: turns to the chosen country while a paper plane flies there. */
export function createDeck(el: DeckElements, first: number) {
  const stage = createStage(el.canvas, el.slot);
  const { scene, camera } = stage;
  const mask = new THREE.TextureLoader().load('/images/land-mask.webp', () => el.onReady());
  mask.anisotropy = 4;
  const globe = new Globe(mask);
  const plane = new PaperPlane();
  plane.setTint('#ff6a2b'); // White paper would vanish over white land.
  plane.setShade(new THREE.Color('#b9a0a8'));

  const aspect = el.canvas.clientWidth / el.canvas.clientHeight;
  const puff = createPuffTexture();
  const clouds = new Clouds(puff, cloudFloor(aspect, -0.55), 3);
  clouds.mesh.renderOrder = 3;

  const random = seeded(23);
  const starGeometry = new THREE.BufferGeometry();
  // None behind the greeting, where they would read as specks on the type.
  const sky = Array.from({ length: 340 }, () => [(random() - 0.5) * 60, -4 + random() * 20, -30 - random() * 10])
    .filter(([x, y]) => (aspect > 1 ? x > -5 || y > 9.5 : y < 3));
  starGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(sky.flat()), 3));
  const starMaterial = new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.7, depthWrite: false });
  const stars = new THREE.Points(starGeometry, starMaterial);

  globe.spin.add(plane.object);
  scene.add(stars, globe.object, clouds.mesh);

  const start = onSphere(origin.lat, origin.lon, 1.004);
  const curves = places.map(({ lat, lon }) => routeCurve(start, onSphere(lat, lon, 1.004)));
  // Look a little past half-way, so both ends of the route are in view.
  const views = curves.map((curve) => {
    const p = curve.getPoint(0.6).normalize();
    return { lat: Math.min(38, (Math.asin(p.y) * 180) / Math.PI) - 6, lon: (Math.atan2(p.z, -p.x) * 180) / Math.PI - 180 };
  });

  let index = first, clock = -0.9, age = 0;
  const aim = { ...views[first] }, current = { lat: aim.lat + 14, lon: aim.lon + 110 };
  const turn = { lat: 0, lon: 0 };

  let grabbed: { id: number; x: number; y: number } | null = null;
  const onDown = (event: PointerEvent) => {
    grabbed = { id: event.pointerId, x: event.clientX, y: event.clientY };
    el.slot.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent) => {
    if (grabbed?.id !== event.pointerId) return;
    turn.lon -= (event.clientX - grabbed.x) * 0.32;
    turn.lat = Math.max(-50, Math.min(50, turn.lat + (event.clientY - grabbed.y) * 0.25));
    grabbed.x = event.clientX; grabbed.y = event.clientY;
  };
  const onUp = () => { grabbed = null; };
  el.slot.addEventListener('pointerdown', onDown);
  el.slot.addEventListener('pointermove', onMove);
  el.slot.addEventListener('pointerup', onUp);
  el.slot.addEventListener('pointercancel', onUp);

  const point = new THREE.Vector3(), normal = new THREE.Vector3(), sight = new THREE.Vector3();
  const nose = new THREE.Vector3(), up = new THREE.Vector3(), side = new THREE.Vector3(), basis = new THREE.Matrix4();

  function pin(label: HTMLElement, position: THREE.Vector3, strength: number, width: number, height: number) {
    point.copy(position).applyMatrix4(globe.spin.matrixWorld);
    normal.copy(point).sub(globe.object.position).normalize();
    const facing = normal.dot(sight.copy(camera.position).sub(point).normalize());
    const shown = smooth(0.02, 0.2, facing) * strength;
    point.project(camera);
    label.style.visibility = shown > 0.02 ? 'visible' : 'hidden';
    label.style.opacity = shown.toFixed(2);
    label.style.transform = `translate3d(${Math.min(width - 52, Math.max(52, ((point.x + 1) / 2) * width)).toFixed(1)}px, ${(((1 - point.y) / 2) * height).toFixed(1)}px, 0)`;
  }

  stage.start(({ dt, time, slot, width, height, drift }) => {
    age += dt;
    clock += dt;
    const arrive = 1 - (1 - clamp01(age / 2)) ** 4;
    const radius = Math.min(slot.w, slot.h) / 2;
    globe.object.position.set(slot.x + drift.x * 0.1, slot.y - drift.y * 0.07 - (1 - arrive) * 1.6, 0);
    globe.object.scale.setScalar(radius * mix(0.72, 1, arrive));
    stars.position.set(-drift.x * 0.5, drift.y * 0.35, 0);
    starMaterial.opacity = 0.62 + Math.sin(time * 0.9) * 0.12;

    const follow = damp(grabbed ? 14 : 2.4, dt);
    // Always take the short way round.
    const away = ((((aim.lon + turn.lon - current.lon) % 360) + 540) % 360) - 180;
    current.lon += away * follow;
    current.lat += (aim.lat + turn.lat - current.lat) * follow;
    globe.face(current.lat, current.lon + Math.sin(time * 0.24) * 3);
    globe.draw(clamp01((age - 0.5) / 2.2) * 1.12);
    globe.highlight(index, damp(5, dt));

    const cycle = FLIGHT + REST;
    const t = clock < 0 ? -1 : clock % cycle;
    plane.object.visible = t >= 0 && t < FLIGHT;
    if (plane.object.visible) {
      const u = smooth(0, FLIGHT, t);
      const curve = curves[index];
      const hold = Math.min(0.985, Math.max(0.015, u));
      curve.getPoint(hold, plane.object.position);
      up.copy(plane.object.position).normalize();
      curve.getTangent(hold, nose);
      side.copy(up).cross(nose).normalize();
      up.copy(nose).cross(side);
      plane.object.quaternion.setFromRotationMatrix(basis.makeBasis(side, up, nose));
      plane.object.position.addScaledVector(up, 0.03);
      plane.object.scale.setScalar(0.001 + 0.072 * smooth(0, 0.12, u) * (1 - smooth(0.9, 1, u)));
    }

    clouds.uniforms.uTime.value = time;
    clouds.mesh.position.set(-drift.x * 0.14, 0, 0);
    globe.object.updateMatrixWorld(true);
    const strength = smooth(1.4, 2.2, age);
    pin(el.home, start, strength, width, height);
    pin(el.destination, globe.cities[index], strength, width, height);
  });

  return {
    select(next: number) {
      if (next === index) return;
      index = next;
      Object.assign(aim, views[next]);
      turn.lat = 0; turn.lon = 0;
      clock = -0.35;
    },
    destroy() {
      stage.destroy();
      el.slot.removeEventListener('pointerdown', onDown);
      el.slot.removeEventListener('pointermove', onMove);
      el.slot.removeEventListener('pointerup', onUp);
      el.slot.removeEventListener('pointercancel', onUp);
      [globe, plane, clouds, mask, puff, starGeometry, starMaterial].forEach((item) => item.dispose());
    },
  };
}
