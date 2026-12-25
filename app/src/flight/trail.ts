import * as THREE from 'three';

const COUNT = 72, LIFE = 2.6;

/** Soft contrail: a camera-facing ribbon through where the plane has just been. */
export class Trail {
  readonly mesh: THREE.Mesh;
  private points: { p: THREE.Vector3; t: number }[] = [];
  private readonly position = new THREE.BufferAttribute(new Float32Array(COUNT * 6), 3).setUsage(THREE.DynamicDrawUsage);
  private readonly fade = new THREE.BufferAttribute(new Float32Array(COUNT * 4), 2).setUsage(THREE.DynamicDrawUsage);
  private readonly along = new THREE.Vector3();
  private readonly view = new THREE.Vector3();

  constructor() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', this.position);
    geometry.setAttribute('aFade', this.fade);
    const index: number[] = [];
    for (let i = 0; i < COUNT - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: 'attribute vec2 aFade; varying vec2 vF; varying float vD; void main() { vF = aFade; vec4 c = modelViewMatrix * vec4(position, 1.0); vD = -c.z; gl_Position = projectionMatrix * c; }',
      fragmentShader: 'varying vec2 vF; varying float vD; void main() { gl_FragColor = vec4(1.0, 1.0, 1.0, (1.0 - vF.y * vF.y) * vF.x * 0.85 * smoothstep(0.8, 3.0, vD)); }',
    }));
    this.mesh.frustumCulled = false;
  }

  clear() { this.points = []; }

  update(head: THREE.Vector3, camera: THREE.Vector3, now: number, width: number) {
    const last = this.points[0];
    // A jump means the scene cut or the visitor skipped ahead, not flight.
    if (last && last.p.distanceTo(head) > 4) this.points = [];
    if (!this.points.length || this.points[0].p.distanceTo(head) > 0.07) this.points.unshift({ p: head.clone(), t: now });
    this.points = this.points.filter(({ t }) => now - t < LIFE).slice(0, COUNT - 1);
    const line = [{ p: head, t: now }, ...this.points];
    this.mesh.visible = line.length > 3;
    if (!this.mesh.visible) return;
    for (let i = 0; i < COUNT; i++) {
      const at = Math.min(i, line.length - 1), { p, t } = line[at];
      this.along.copy(line[Math.max(0, at - 1)].p).sub(line[Math.min(line.length - 1, at + 1)].p);
      this.view.copy(camera).sub(p).cross(this.along).normalize();
      const age = Math.max((now - t) / LIFE, at / (COUNT - 1));
      const half = width * (0.35 + age * 1.9);
      this.position.setXYZ(i * 2, p.x + this.view.x * half, p.y + this.view.y * half, p.z + this.view.z * half);
      this.position.setXYZ(i * 2 + 1, p.x - this.view.x * half, p.y - this.view.y * half, p.z - this.view.z * half);
      const strength = at === line.length - 1 ? 0 : (1 - age) ** 1.4 * Math.min(1, at / 3);
      this.fade.setXY(i * 2, strength, 1);
      this.fade.setXY(i * 2 + 1, strength, -1);
    }
    this.position.needsUpdate = true;
    this.fade.needsUpdate = true;
  }

  dispose() { this.mesh.geometry.dispose(); (this.mesh.material as THREE.Material).dispose(); }
}
