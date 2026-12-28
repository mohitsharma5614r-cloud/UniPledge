import * as THREE from 'three';
import type { CloudSpec } from './clouds';

// Colours are authored in display space throughout; must run before any Color is parsed.
THREE.ColorManagement.enabled = false;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Frame-rate independent easing amount. */
export const damp = (rate: number, dt: number) => 1 - Math.exp(-dt * rate);

const FOV = 35;
const DISTANCE = 10;
/** Half the visible height at z = 0. */
export const HALF_HEIGHT = Math.tan((FOV * Math.PI) / 360) * DISTANCE;

export interface Slot { x: number; y: number; w: number; h: number }
export interface Frame { dt: number; time: number; slot: Slot; half: number; width: number; height: number; drift: { x: number; y: number } }

/**
 * A canvas whose 3D subject is laid out by an ordinary DOM element (the slot),
 * so CSS decides where it goes at every screen size. Only draws while on screen.
 */
export function createStage(canvas: HTMLCanvasElement, slotElement: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 90);
  camera.position.z = DISTANCE;

  let ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.75 : 2);
  const state: Frame = { dt: 0, time: 0, slot: { x: 0, y: 0, w: 1, h: 1 }, half: 1, width: 0, height: 0, drift: { x: 0, y: 0 } };
  const pointer = { x: 0, y: 0 };

  function measure() {
    const box = canvas.getBoundingClientRect(), slot = slotElement.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const unit = (HALF_HEIGHT * 2) / box.height;
    state.slot = {
      x: (slot.left + slot.width / 2 - box.left - box.width / 2) * unit,
      y: -(slot.top + slot.height / 2 - box.top - box.height / 2) * unit,
      w: slot.width * unit, h: slot.height * unit,
    };
    if (box.width === state.width && box.height === state.height) return;
    state.width = box.width; state.height = box.height;
    camera.aspect = box.width / box.height;
    camera.updateProjectionMatrix();
    state.half = HALF_HEIGHT * camera.aspect;
    renderer.setPixelRatio(ratio);
    renderer.setSize(box.width, box.height, false);
  }
  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  resize.observe(slotElement);
  measure();

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let draw: ((frame: Frame) => void) | undefined;
  let request = 0, last = 0, inView = true, slow = 0, sampled = 0;
  function loop(now: number) {
    request = requestAnimationFrame(loop);
    const gap = now - last;
    last = now;
    if (gap < 200) { // Drop resolution, not frames, on slower GPUs.
      slow += gap;
      if (++sampled === 45) {
        if (slow / sampled > 25 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.8); renderer.setPixelRatio(ratio); renderer.setSize(state.width, state.height, false); }
        slow = 0; sampled = 0;
      }
    }
    state.dt = Math.min(0.05, Math.max(0, gap / 1000)); // The first frame can predate wake().
    state.time = now / 1000;
    const follow = damp(3, state.dt);
    state.drift.x += (pointer.x - state.drift.x) * follow;
    state.drift.y += (pointer.y - state.drift.y) * follow;
    draw?.(state);
    renderer.render(scene, camera);
  }
  function wake() {
    cancelAnimationFrame(request);
    if (draw && inView && !document.hidden) { last = performance.now(); request = requestAnimationFrame(loop); }
  }
  const view = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; wake(); });
  view.observe(canvas);
  document.addEventListener('visibilitychange', wake);

  return {
    scene, camera,
    start(callback: (frame: Frame) => void) { draw = callback; wake(); },
    destroy() {
      draw = undefined;
      cancelAnimationFrame(request);
      resize.disconnect();
      view.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', wake);
      renderer.dispose();
    },
  };
}

/** A bank of cloud along the bottom edge, sized down for narrow screens. */
export function cloudFloor(aspect: number, lift = 0): CloudSpec[] {
  const k = Math.min(1, Math.max(0.3, aspect / 1.5));
  const n = aspect < 1 ? 10 : 15;
  return [
    { x: -5.2, y: -3.3, z: 1.2, w: 6.4 }, { x: 5.6, y: -3.4, z: 0.8, w: 6.6 }, { x: 0.4, y: -3.6, z: 1.6, w: 6 },
    { x: -9, y: -3.6, z: -6, w: 9 }, { x: 9, y: -3.1, z: -7, w: 9.5 }, { x: 0, y: -3.5, z: -5, w: 9 },
  ].map(({ x, y, z, w }) => ({ x: x * k, y: -HALF_HEIGHT + (y + HALF_HEIGHT + lift) * k, z, w: w * k, n }));
}
