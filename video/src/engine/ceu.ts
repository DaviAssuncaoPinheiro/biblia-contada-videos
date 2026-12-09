// Céu: cúpula com gradiente por elevação (5 paradas), disco do sol HDR (bloom) e nuvens pintadas (cartões NOINK).
import * as THREE from "three";
import { NOINK } from "./ink";
import { Luz, untone } from "./luz";

const vert = /* glsl */ `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }`;
const frag = /* glsl */ `
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3; uniform vec3 c4; uniform vec4 e; uniform float e4;
uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunSize; uniform float flash; uniform vec3 flashCol;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float el = degrees(asin(clamp(d.y, -1.0, 1.0)));
  vec3 c = c0;
  c = mix(c, c1, smoothstep(e.x, e.y, el));
  c = mix(c, c2, smoothstep(e.y, e.z, el));
  c = mix(c, c3, smoothstep(e.z, e.w, el));
  c = mix(c, c4, smoothstep(e.w, e4, el));
  float cs = dot(d, normalize(sunDir));
  float ang = degrees(acos(clamp(cs, -1.0, 1.0)));
  if (sunSize > 0.0) {
    c += sunCol * 0.35 * exp(-ang / (sunSize * 6.0));            // halo
    c = mix(c, sunCol * 3.0, smoothstep(sunSize, sunSize * 0.8, ang)); // disco HDR (bloom)
  }
  c += flashCol * flash * exp(-max(0.0, 90.0 - el) / 40.0);
  gl_FragColor = vec4(c, 1.0);
}`;

const starVert = /* glsl */ `attribute float aSize; attribute float aPh; uniform float t; uniform float k; varying float vA;
void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99998;
  vA = k * (0.55 + 0.45 * sin(t * (1.5 + aPh) + aPh * 40.0)); gl_PointSize = aSize; }`;
const starFrag = /* glsl */ `varying float vA; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float a = smoothstep(1.0, 0.2, length(q)) * vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.6, 1.6, 1.8) * a, a); }`;

export class Ceu {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; nuvens: THREE.Group; estrelas: THREE.Points;
  private cloudTex: THREE.CanvasTexture[] = [];
  private cloudMeshes: THREE.Mesh[] = [];
  constructor() {
    const U = (v: unknown) => ({ value: v });
    this.mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        c0: U(new THREE.Color()), c1: U(new THREE.Color()), c2: U(new THREE.Color()), c3: U(new THREE.Color()), c4: U(new THREE.Color()),
        e: U(new THREE.Vector4()), e4: U(45), sunDir: U(new THREE.Vector3(0, 1, 0)), sunCol: U(new THREE.Color()), sunSize: U(1),
        flash: U(0), flashCol: U(new THREE.Color(1, 0.8, 0.5)),
      },
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), this.mat);
    this.mesh.layers.set(NOINK); this.mesh.renderOrder = -10; this.mesh.frustumCulled = false;
    // estrelas: pontos fixos no céu (acima de 3° de elevação), tamanhos variados, cintilando
    const N = 1800, pos = new Float32Array(N * 3), sz = new Float32Array(N), ph = new Float32Array(N);
    const r = (i: number, k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < N; i++) {
      const az = r(i, 1) * Math.PI * 2, el = Math.asin(0.05 + 0.95 * r(i, 2) ** 0.8);
      pos.set([Math.sin(az) * Math.cos(el) * 850, Math.sin(el) * 850, Math.cos(az) * Math.cos(el) * 850], i * 3);
      sz[i] = 2.0 + 4.5 * r(i, 3) ** 6; ph[i] = r(i, 4) * 3;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); sg.setAttribute("aSize", new THREE.BufferAttribute(sz, 1)); sg.setAttribute("aPh", new THREE.BufferAttribute(ph, 1));
    this.estrelas = new THREE.Points(sg, new THREE.ShaderMaterial({ vertexShader: starVert, fragmentShader: starFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { t: { value: 0 }, k: { value: 0 } } }));
    this.estrelas.layers.set(NOINK); this.estrelas.renderOrder = -9.5; this.estrelas.frustumCulled = false;
    this.mesh.add(this.estrelas);
    this.nuvens = new THREE.Group();
    for (let i = 0; i < 3; i++) this.cloudTex.push(this.pintaNuvem(i));
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.cloudTex[i % 3], transparent: true, depthWrite: false, fog: false, toneMapped: true }));
      m.layers.set(NOINK); m.renderOrder = -9; m.visible = false; this.cloudMeshes.push(m); this.nuvens.add(m);
    }
  }
  private lastLuz = "";
  private pintaNuvem(seed: number) {
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    (tex as unknown as { seed: number }).seed = seed;
    return tex;
  }
  private repinta(l: Luz) {
    this.cloudTex.forEach((tex, s) => {
      const cv = tex.image as HTMLCanvasElement, g = cv.getContext("2d")!;
      g.clearRect(0, 0, 512, 256);
      const r = (k: number) => { const x = Math.sin(s * 91.7 + k * 13.3) * 43758.5; return x - Math.floor(x); };
      const blobs: [number, number, number][] = [];
      for (let i = 0; i < 7; i++) blobs.push([90 + i * 55 + r(i) * 30, 150 - Math.sin((i / 6) * Math.PI) * (50 + r(i + 9) * 30), 45 + r(i + 4) * 35]);
      // sombra embaixo, meio, luz em cima (três tons, lavanda por baixo)
      for (const [x, y, rr] of blobs) { g.fillStyle = l.nuvem.shade; g.beginPath(); g.ellipse(x, y + 18, rr, rr * 0.8, 0, 0, Math.PI * 2); g.fill(); }
      for (const [x, y, rr] of blobs) { g.fillStyle = l.nuvem.mid; g.beginPath(); g.ellipse(x, y + 6, rr * 0.95, rr * 0.75, 0, 0, Math.PI * 2); g.fill(); }
      for (const [x, y, rr] of blobs) { g.fillStyle = l.nuvem.lit; g.beginPath(); g.ellipse(x - 6, y - 8, rr * 0.75, rr * 0.55, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = l.nuvem.shade; g.fillRect(70, 186, 380, 14);
      tex.needsUpdate = true;
    });
  }
  /** cobertura 0..1 extra (chegada das nuvens de chuva), drift em metros */
  aplica(l: Luz, sun: THREE.Vector3, cam: THREE.Vector3, t: number, extra = 0, flash = 0) {
    const u = this.mat.uniforms;
    l.ceu.c.forEach((c, i) => untone(c, u["c" + i].value as THREE.Color));
    (u.e.value as THREE.Vector4).set(l.ceu.e[0], l.ceu.e[1], l.ceu.e[2], l.ceu.e[3]); u.e4.value = l.ceu.e[4];
    (u.sunDir.value as THREE.Vector3).copy(sun); untone(l.sol, u.sunCol.value as THREE.Color); u.sunSize.value = l.solTam;
    u.flash.value = flash;
    this.mesh.position.copy(cam);
    const sm = this.estrelas.material as THREE.ShaderMaterial;
    sm.uniforms.t.value = t; sm.uniforms.k.value = l.estrelas ?? 0; this.estrelas.visible = (l.estrelas ?? 0) > 0.01;
    const key = JSON.stringify(l.nuvem);
    if (key !== this.lastLuz) { this.repinta(l); this.lastLuz = key; }
    const n = Math.min(24, Math.round(l.nuvens + extra * 20));
    this.cloudMeshes.forEach((m, i) => {
      m.visible = i < n;
      if (!m.visible) return;
      const r = (k: number) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
      const az = r(1) * Math.PI * 2 + t * 0.004 * (r(5) - 0.3), el = (i < 8 ? 4 : 8) + r(2) * (i < 8 ? 10 : 22) * (0.4 + 0.6 * Math.min(1, extra + 0.3));
      const D = 700, er = (el * Math.PI) / 180;
      m.position.set(cam.x + Math.sin(az) * Math.cos(er) * D, cam.y + Math.sin(er) * D, cam.z + Math.cos(az) * Math.cos(er) * D);
      m.lookAt(cam);
      const s = (160 + r(3) * 200) * (1 + extra * 0.8);
      m.scale.set(s, s * 0.5, 1);
    });
  }
}
