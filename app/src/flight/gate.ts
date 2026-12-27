import * as THREE from 'three';
import { clamp01, cloudFloor, createStage, damp, HALF_HEIGHT, smooth } from './stage';
import { Clouds, createPuffTexture } from './clouds';
import { PaperPlane } from './plane';
import { Trail } from './trail';

const basis = new THREE.Matrix4();
const x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3();
/** Rotation with the nose along `nose`, wings level relative to `up`. */
function aim(out: THREE.Quaternion, nose: THREE.Vector3, up: THREE.Vector3) {
  z.copy(nose).normalize();
  x.copy(up).cross(z).normalize();
  y.copy(z).cross(x);
  return out.setFromRotationMatrix(basis.makeBasis(x, y, z));
}

/** The sign-in sky: a paper plane that opens into the visitor's letter, and takes off once they are in. */
export function createGate(canvas: HTMLCanvasElement, slotElement: HTMLElement, asLetter: boolean, onReady: () => void) {
  const stage = createStage(canvas, slotElement);
  const puff = createPuffTexture();
  const clouds = new Clouds(puff, cloudFloor(canvas.clientWidth / canvas.clientHeight, 0.25), 3);
  const plane = new PaperPlane();
  const trail = new Trail();
  const shade = new THREE.Color(), inFlight = new THREE.Color('#7da2f0'), asPaper = new THREE.Color('#e9f0ff');
  clouds.mesh.renderOrder = 3; trail.mesh.renderOrder = 2; plane.object.children[0].renderOrder = 2;
  stage.scene.add(trail.mesh, plane.object, clouds.mesh);

  let letter = asLetter, open = 0, phase = 0, gust = 0, shake = 0, busy = false, age = 0;
  let leaving = 0, departed: (() => void) | undefined, ready = false;
  const fly = new THREE.Vector3(), ahead = new THREE.Vector3(), nose = new THREE.Vector3(), up = new THREE.Vector3();
  const flyTurn = new THREE.Quaternion(), restTurn = new THREE.Quaternion(), exitTurn = new THREE.Quaternion();
  const rest = new THREE.Vector3(), exit = new THREE.Vector3(), tail = new THREE.Vector3();

  stage.start(({ dt, time, slot, half, drift }) => {
    age += dt;
    gust = Math.max(0, gust - dt * 1.3);
    shake = Math.max(0, shake - dt * 1.5);
    phase += dt * (0.62 + gust * 1.1 + (busy ? 1.5 : 0));
    open += ((letter && !busy && !departed ? 1 : 0) - open) * damp(departed || busy ? 5 : 2.6, dt);
    const size = Math.min(slot.w * 0.9, slot.h);
    const spread = Math.min(slot.w * 0.3, size * 0.55);

    // A lazy figure of eight that passes near and far.
    const loop = (a: number, out: THREE.Vector3) => out.set(slot.x + Math.sin(a) * spread, slot.y + Math.sin(a * 2) * size * 0.13, Math.cos(a) * size * 0.32);
    loop(phase, fly);
    loop(phase + 0.04, ahead);
    nose.copy(ahead).sub(fly).normalize();
    nose.y += 0.12;
    up.set(-Math.sin(phase) * 0.7, 1, 0.45);
    aim(flyTurn, nose, up);
    const enter = 1 - (1 - clamp01(age / 1.9)) ** 3;
    fly.x -= (1 - enter) * half * 1.8;
    fly.y -= (1 - enter) * 1.4;

    rest.set(slot.x + Math.sin(shake * 26) * shake * 0.12, slot.y + Math.sin(time * 1.1) * 0.05, 0);
    aim(restTurn, nose.set(-0.06 - drift.x * 0.06, 1, -0.06 - drift.y * 0.08), up.set(0.24 * drift.x + 0.16, 0, 1));

    const settle = smooth(0, 0.75, open);
    plane.object.position.lerpVectors(fly, rest, settle);
    plane.object.quaternion.slerpQuaternions(flyTurn, restTurn, settle);
    plane.object.scale.setScalar(size * (0.15 + 0.17 * settle));
    plane.setShade(shade.lerpColors(inFlight, asPaper, settle));
    plane.setFold(1 - smooth(0.35, 0.98, open));
    if (settle < 0.5) plane.object.rotateZ(Math.sin(shake * 26) * shake * 0.5 + drift.x * 0.16);

    if (departed) {
      leaving += dt / 1.15;
      const go = clamp01((leaving - 0.22) / 0.78) ** 2;
      exit.set(half * 1.25, HALF_HEIGHT * 1.35, -3);
      aim(exitTurn, nose.copy(exit).sub(plane.object.position), up.set(-0.4, 1, 0.5));
      plane.object.quaternion.slerp(exitTurn, smooth(0, 0.3, leaving));
      plane.object.position.lerp(exit, go);
      if (leaving >= 1) { const done = departed; departed = undefined; plane.object.visible = false; done(); }
    }

    clouds.uniforms.uTime.value = time;
    clouds.mesh.position.set(-drift.x * 0.16, drift.y * 0.06, 0);
    plane.object.updateMatrixWorld(true);
    if (settle < 0.25 && plane.object.visible) trail.update(tail.set(0, -0.12, -1.3).applyMatrix4(plane.object.matrixWorld), stage.camera.position, time, plane.object.scale.x * 0.07);
    else { trail.clear(); trail.mesh.visible = false; }
    if (!ready) { ready = true; onReady(); }
  });

  return {
    setLetter(value: boolean) { letter = value; },
    setName(name: string) { plane.setName(name); },
    setBusy(value: boolean) { busy = value; },
    gust() { gust = 1; },
    shake() { shake = 1; },
    /** Resolves when the plane has left; never waits longer than the flight, even in a hidden tab. */
    depart() {
      return new Promise<void>((resolve) => {
        leaving = 0;
        departed = resolve;
        window.setTimeout(resolve, 1500);
      });
    },
    destroy() {
      stage.destroy();
      [clouds, plane, trail, puff].forEach((item) => item.dispose());
    },
  };
}
