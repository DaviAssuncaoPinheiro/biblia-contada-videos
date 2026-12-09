// Efeitos de partículas determinísticos (função pura do tempo): fogo, brasas, água, vapor, chuva, poeira.
// Um sistema = quads instanciados que encaram a câmera (ou riscos esticados ao longo da velocidade), cor HDR
// (valores > 1 acendem o bloom). Tudo na camada NOINK.
import * as THREE from "three";
import { NOINK } from "./ink";

const vert = /* glsl */ `
attribute vec3 iPos; attribute vec4 iCol; attribute float iSize; attribute vec3 iVel; attribute float iRot;
varying vec2 vUv; varying vec4 vCol;
void main(){
  vUv = uv; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  vCol.a *= smoothstep(0.6, 2.8, -mv.z); // some perto da lente (não lava o quadro)
  vec2 q = position.xy * iSize;
  #ifdef RISCO
    q = position.xy * vec2(iSize * 0.028, iSize);   // risco fino e comprido (chuva)
  #endif
  #ifdef STREAK
    vec3 v = (modelViewMatrix * vec4(iVel, 0.0)).xyz;
    vec2 dir = length(v.xy) > 1e-4 ? normalize(v.xy) : vec2(0.0, 1.0);
    vec2 side = vec2(-dir.y, dir.x);
    mv.xy += side * position.x * iSize * 0.12 + dir * position.y * length(iVel);
  #else
    float c = cos(iRot), s = sin(iRot);
    mv.xy += vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  #endif
  gl_Position = projectionMatrix * mv;
}`;
const frag = /* glsl */ `
varying vec2 vUv; varying vec4 vCol;
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  #ifdef FLAME
    float y = p.y * 0.5 + 0.5;
    float w = mix(1.0, 0.25, y);
    float a = smoothstep(1.0, 0.55, length(vec2(p.x / max(w, 0.05), (p.y + 0.2) * 0.85)));
    a *= smoothstep(1.0, 0.7, y + 0.15);
  #elif defined(STREAK) || defined(RISCO)
    float a = (1.0 - smoothstep(0.2, 1.0, abs(p.x))) * (1.0 - smoothstep(0.6, 1.0, abs(p.y)));
  #elif defined(HARD)
    float a = smoothstep(1.0, 0.85, r);
  #else
    float a = exp(-r * r * 3.2) * smoothstep(1.0, 0.8, r);
  #endif
  #if defined(STREAK) || defined(HARD) || defined(RISCO)
  if (vCol.a * a < 0.25) discard;
  #else
  if (vCol.a * a < 0.004) discard;
  #endif
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`;

export type Shape = "soft" | "flame" | "streak" | "hard" | "risco";
export class Particulas {
  mesh: THREE.Mesh; geo: THREE.InstancedBufferGeometry; max: number;
  pos: Float32Array; col: Float32Array; size: Float32Array; vel: Float32Array; rot: Float32Array; n = 0;
  constructor(max: number, shape: Shape = "soft", additive = false) {
    this.max = max;
    const g = new THREE.InstancedBufferGeometry();
    const q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index; g.setAttribute("position", q.getAttribute("position")); g.setAttribute("uv", q.getAttribute("uv"));
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max); this.vel = new Float32Array(max * 3); this.rot = new Float32Array(max);
    g.setAttribute("iPos", new THREE.InstancedBufferAttribute(this.pos, 3));
    g.setAttribute("iCol", new THREE.InstancedBufferAttribute(this.col, 4));
    g.setAttribute("iSize", new THREE.InstancedBufferAttribute(this.size, 1));
    g.setAttribute("iVel", new THREE.InstancedBufferAttribute(this.vel, 3));
    g.setAttribute("iRot", new THREE.InstancedBufferAttribute(this.rot, 1));
    g.instanceCount = 0;
    this.geo = g;
    const defines: Record<string, string> = {};
    if (shape === "flame") defines.FLAME = "1"; if (shape === "streak") defines.STREAK = "1"; if (shape === "hard") defines.HARD = "1"; if (shape === "risco") defines.RISCO = "1";
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, defines, transparent: true,
      // gotas/riscos escrevem profundidade: o desfoque de lente (que lê a profundidade) os trata na distância certa
      depthWrite: shape === "streak" || shape === "hard" || shape === "risco",
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.renderOrder = additive ? 5 : 4;
  }
  begin() { this.n = 0; }
  add(x: number, y: number, z: number, size: number, r: number, g: number, b: number, a: number, vx = 0, vy = 0, vz = 0, rot = 0) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.pos.set([x, y, z], i * 3); this.col.set([r, g, b, a], i * 4); this.size[i] = size; this.vel.set([vx, vy, vz], i * 3); this.rot[i] = rot;
  }
  end() {
    this.geo.instanceCount = this.n;
    for (const k of ["iPos", "iCol", "iSize", "iVel", "iRot"]) (this.geo.getAttribute(k) as THREE.InstancedBufferAttribute).needsUpdate = true;
  }
}

/** aleatório determinístico [0,1) */
export const h = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 0.123) * 43758.5453; return x - Math.floor(x); };
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------------- fogo ----------------
/** coluna de fogo descendo do céu: cilindro de ruído emissivo (aditivo). k: 0 = nada, 0..1 = descendo, 1 = tocou */
const colVert = /* glsl */ `varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const colFrag = /* glsl */ `
uniform float t; uniform float k; uniform float fade;
varying vec2 vUv; varying vec3 vN; varying vec3 vV;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
void main(){
  float v = vUv.y;                       // 0 = base (altar), 1 = topo (céu)
  if (v < 1.0 - k) discard;               // ainda descendo: só a parte de cima existe
  float rim = pow(1.0 - abs(dot(vN, vV)), 1.5);
  float n = fbm(vec2(vUv.x * 6.0, v * 8.0 + t * 6.0));
  float core = smoothstep(0.15, 0.9, (1.0 - rim) * (0.6 + 0.8 * n));
  float front = smoothstep(1.0 - k, 1.0 - k + 0.06, v);     // ponta incandescente
  vec3 c = mix(vec3(1.7, 0.42, 0.07), vec3(3.2, 2.1, 0.75), core);
  c += vec3(2.4, 2.0, 1.2) * (1.0 - smoothstep(0.0, 0.08, v - (1.0 - k)));
  float a = (0.4 + 0.5 * core) * front * fade * (0.5 + 0.5 * n);
  gl_FragColor = vec4(c * a, a);
}`;
export class ColunaFogo {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(r = 1.6, h = 70) {
    const g = new THREE.CylinderGeometry(r * 1.6, r, h, 32, 24, true); g.translate(0, h / 2, 0);
    this.mat = new THREE.ShaderMaterial({ vertexShader: colVert, fragmentShader: colFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { t: { value: 0 }, k: { value: 0 }, fade: { value: 1 } } });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6;
  }
  set(t: number, k: number, fade: number) { this.mat.uniforms.t.value = t; this.mat.uniforms.k.value = k; this.mat.uniforms.fade.value = fade; this.mesh.visible = k > 0 && fade > 0.001; }
}

/** chamas sobre uma base (altar): intensidade I 0..1, raio R, altura H. Seed estável por partícula. */
export const chamas = (P: Particulas, t: number, c: THREE.Vector3, I: number, R = 1.2, H = 3, n = 260, seed = 0) => {
  if (I <= 0.001) return;
  for (let i = 0; i < n * I; i++) {
    const life = 0.6 + h(i, seed + 1) * 0.7, ph = (t / life + h(i, seed + 2)) % 1;
    const a = h(i, seed + 3) * Math.PI * 2, rr = Math.sqrt(h(i, seed + 4)) * R * (1 - ph * 0.6);
    const x = c.x + Math.cos(a) * rr + Math.sin(t * 3 + i) * 0.08 * ph, z = c.z + Math.sin(a) * rr;
    const y = c.y + ph * H * (0.6 + 0.6 * h(i, seed + 5));
    const s = (0.5 + 0.9 * h(i, seed + 6)) * (1 - ph * 0.7) * (0.7 + 0.5 * I) * R * 0.8;
    const hot = 1 - ph;
    // corpo da chama em mistura normal (forma legível): borda vermelho-laranja, núcleo amarelo HDR (acende o bloom)
    P.add(x, y + s * 0.3, z, s, 1.05 + 0.85 * hot, 0.26 + 0.95 * hot * hot, 0.04 + 0.32 * hot * hot * hot, (0.85 - 0.5 * ph) * Math.min(1, ph * 8) * I, 0, 0, 0, Math.sin(i) * 0.2);
  }
};
/** brasas subindo (pontos HDR) */
export const brasas = (P: Particulas, t: number, c: THREE.Vector3, I: number, R = 2, H = 9, n = 160, seed = 7) => {
  for (let i = 0; i < n * I; i++) {
    const life = 1.4 + h(i, seed) * 2, ph = (t / life + h(i, seed + 1)) % 1;
    const a = h(i, seed + 2) * Math.PI * 2, rr = h(i, seed + 3) * R + ph * 1.5;
    P.add(c.x + Math.cos(a + ph) * rr, c.y + 0.5 + ph * H, c.z + Math.sin(a + ph) * rr, 0.06 + 0.05 * h(i, seed + 4), 4, 1.8, 0.45, 0.8 * (1 - ph) * I);
  }
};
/** explosão no impacto: anel de fogo e faíscas a partir de c; u = segundos desde o impacto */
export const explosao = (P: Particulas, u: number, c: THREE.Vector3, n = 600) => {
  if (u < 0 || u > 2.2) return;
  for (let i = 0; i < n; i++) {
    const a = h(i, 21) * Math.PI * 2, el = h(i, 22) * 1.2, sp = 6 + 16 * h(i, 23);
    const d = sp * (1 - Math.exp(-u * 2.6)) / 2.6;
    const x = c.x + Math.cos(a) * Math.cos(el) * d, z = c.z + Math.sin(a) * Math.cos(el) * d, y = c.y + 0.3 + Math.sin(el) * d - 2 * u * u * h(i, 24);
    const fade = Math.max(0, 1 - u / (0.35 + 0.6 * h(i, 25)));
    const s = (0.6 + 1.4 * h(i, 26)) * (1 + u * 1.5);
    P.add(x, Math.max(c.y, y), z, s, 1.2 + 1.6 * fade, 0.35 + 1.0 * fade * fade, 0.08 + 0.4 * fade, 0.22 * fade, 0, 0, 0, a);
  }
};
/** fumaça escura subindo (normal blending) */
export const fumaca = (P: Particulas, t: number, c: THREE.Vector3, I: number, col: [number, number, number] = [0.16, 0.13, 0.14], n = 70, seed = 31) => {
  if (I <= 0.001) return;
  for (let i = 0; i < n; i++) {
    const life = 3 + 2 * h(i, seed), ph = (t / life + h(i, seed + 1)) % 1;
    const a = h(i, seed + 2) * Math.PI * 2, rr = 0.5 + ph * 3 * h(i, seed + 3);
    P.add(c.x + Math.cos(a) * rr + ph * 2, c.y + 2.5 + ph * 14, c.z + Math.sin(a) * rr, 1.2 + ph * 5, col[0], col[1], col[2], 0.55 * Math.sin(ph * Math.PI) * I, 0, 0, 0, a);
  }
};

// ---------------- água ----------------
/** jato de água em parábola de a (boca do jarro) até b (onde cai), com respingos. I 0..1 */
export const jatoAgua = (P: Particulas, t: number, a: THREE.Vector3, b: THREE.Vector3, I: number, seed = 0, n = 140) => {
  if (I <= 0.001) return;
  for (let i = 0; i < n * I; i++) {
    const ph = (t * 2.2 + h(i, seed + 1)) % 1;
    const x = a.x + (b.x - a.x) * ph + (h(i, seed + 2) - 0.5) * 0.08, z = a.z + (b.z - a.z) * ph + (h(i, seed + 3) - 0.5) * 0.08;
    const y = a.y + (b.y - a.y) * ph + 0.35 * Math.sin(ph * Math.PI) * (1 - ph) - 0.2 * ph * ph;
    const w = 0.16 + 0.1 * h(i, seed + 4);
    P.add(x, y, z, w, 0.62, 0.86, 1.1, 0.9, (b.x - a.x) * 0.15, (b.y - a.y) * 0.15 - 0.1, (b.z - a.z) * 0.15);
  }
  for (let i = 0; i < 60 * I; i++) { // respingos
    const ph = (t * 2.8 + h(i, seed + 9)) % 1, ang = h(i, seed + 10) * Math.PI * 2, sp = 0.6 + h(i, seed + 11);
    P.add(b.x + Math.cos(ang) * sp * ph, b.y + 0.05 + 1.6 * ph - 2.6 * ph * ph, b.z + Math.sin(ang) * sp * ph, 0.06 + 0.06 * h(i, seed + 12), 0.75, 0.92, 1.1, 0.8 * (1 - ph));
  }
};
/** vapor: nuvens brancas macias subindo de um anel (vala) de raio R */
export const vapor = (P: Particulas, t: number, c: THREE.Vector3, R: number, I: number, n = 120, seed = 51) => {
  if (I <= 0.001) return;
  for (let i = 0; i < n; i++) {
    const life = 2 + 1.5 * h(i, seed), ph = (t / life + h(i, seed + 1)) % 1;
    const a = h(i, seed + 2) * Math.PI * 2, rr = R + (h(i, seed + 3) - 0.5) * 0.5;
    P.add(c.x + Math.cos(a) * rr, c.y + 0.2 + ph * 5, c.z + Math.sin(a) * rr, 0.8 + ph * 2.6, 0.95, 0.93, 0.92, 0.3 * Math.sin(ph * Math.PI) * I, 0, 0, 0, a);
  }
};
/** chuva: riscos ao redor da câmera, I 0..1 */
export const chuva = (P: Particulas, t: number, cam: THREE.Vector3, I: number, n = 2600, fwd = new THREE.Vector3(0, 0, -1)) => {
  if (I <= 0.001) return;
  const Ht = 9, f = new THREE.Vector3(fwd.x, 0, fwd.z).normalize(), sd = new THREE.Vector3(-f.z, 0, f.x);
  for (let i = 0; i < n * I; i++) {
    const ph = (t * (1.1 + 0.4 * h(i, 61)) + h(i, 62)) % 1;
    const d = 3 + 14 * h(i, 63) ** 1.2, l = (h(i, 64) - 0.5) * d * 1.6; // cunha à frente da câmera, densa perto
    const x = cam.x + f.x * d + sd.x * l, z = cam.z + f.z * d + sd.z * l;
    const y = cam.y - 3 + Ht * (1 - ph);
    P.add(x, y, z, 0.7 + 0.06 * d, 1.2, 1.28, 1.5, 0.6, 0, 0, 0, 0.12);
  }
};
/** respingos de chuva no chão */
export const pingos = (P: Particulas, t: number, cam: THREE.Vector3, I: number, n = 500) => {
  for (let i = 0; i < n * I; i++) {
    const ph = (t * 3 + h(i, 71)) % 1;
    P.add(cam.x + (h(i, 72) - 0.5) * 40, 0.04 + ph * 0.12, cam.z + (h(i, 73) - 0.5) * 40, 0.05 + 0.12 * ph, 0.8, 0.88, 1, 0.5 * (1 - ph));
  }
};
/** poeira rasteira com vento */
export const poeira = (P: Particulas, t: number, cam: THREE.Vector3, I: number, n = 140) => {
  if (I <= 0.001) return;
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.12 + h(i, 81)) % 1;
    const x = cam.x - 25 + ph * 50, z = cam.z + (h(i, 82) - 0.5) * 50, y = 0.15 + h(i, 83) * 1.2 + Math.sin(t * 2 + i) * 0.1;
    P.add(x, y, z, 0.5 + 1.2 * h(i, 84), 0.86, 0.76, 0.6, 0.16 * I * Math.sin(ph * Math.PI), 0, 0, 0, i);
  }
};
export { sm };

// ---------------- línguas de fogo desenhadas (cartoon com tinta) ----------------
/** cartões de chama: 8 desenhos pré-pintados (vermelho → laranja → amarelo, contorno de tinta), trocados a 12 qps.
 *  MeshBasic com cor > 1 (acende o bloom), encaram a câmera em yaw. */
const pintaChama = (g: CanvasRenderingContext2D, W: number, H: number, ph: number, seed: number) => {
  g.clearRect(0, 0, W, H);
  const tongue = (sc: number, col: string, ink: number) => {
    const pts: [number, number][] = [];
    const N = 5, base = H * 0.96, cx = W / 2;
    for (let i = 0; i <= N * 2; i++) { // pontas alternando alto/baixo
      const u = i / (N * 2), x = cx + (u - 0.5) * W * 0.86 * sc;
      const tip = i % 2 === 1;
      const hh = tip ? H * (0.45 + 0.5 * Math.abs(Math.sin(seed * 3.1 + i * 1.7 + ph * 6.283))) * sc * (1 - Math.abs(u - 0.5) * 0.9) : H * 0.16 * sc;
      pts.push([x + (tip ? Math.sin(ph * 6.283 + i) * W * 0.03 : 0), base - hh]);
    }
    g.beginPath(); g.moveTo(cx - W * 0.43 * sc, base);
    for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i]; const [px, py] = i ? pts[i - 1] : [cx - W * 0.43 * sc, base]; g.quadraticCurveTo(px, (py + y) / 2 - 10, x, y); }
    g.quadraticCurveTo(cx + W * 0.46 * sc, base - H * 0.05, cx + W * 0.43 * sc, base);
    g.bezierCurveTo(cx + W * 0.3 * sc, base + H * 0.03, cx - W * 0.3 * sc, base + H * 0.03, cx - W * 0.43 * sc, base);
    g.closePath();
    if (ink) { g.lineWidth = ink; g.strokeStyle = "#241726"; g.lineJoin = "round"; g.stroke(); }
    g.fillStyle = col; g.fill();
  };
  tongue(1.0, "#c8321a", 14); tongue(0.78, "#f07a1e", 0); tongue(0.52, "#ffc93a", 0); tongue(0.28, "#fff3c0", 0);
};
export class ChamaCards {
  root = new THREE.Group();
  private tex: THREE.CanvasTexture[] = [];
  private meshes: THREE.Mesh[] = [];
  constructor(n = 10, variantes = 8) {
    for (let v = 0; v < variantes; v++) {
      const cv = document.createElement("canvas"); cv.width = 256; cv.height = 384;
      pintaChama(cv.getContext("2d")!, 256, 384, v / variantes, v * 0.37);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; this.tex.push(t);
    }
    const g = new THREE.PlaneGeometry(1, 1.5); g.translate(0, 0.75, 0);
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: this.tex[0], alphaTest: 0.5, side: THREE.DoubleSide, fog: false }));
      m.layers.set(NOINK); m.renderOrder = 3; m.visible = false; this.meshes.push(m); this.root.add(m);
    }
  }
  /** I 0..1; c = centro; R = raio do anel; S = altura (m) das maiores; ganho HDR */
  set(t: number, cam: THREE.Vector3, c: THREE.Vector3, I: number, R: number, S: number, ganho = 1.7) {
    this.meshes.forEach((m, i) => {
      const on = I > 0.02 && i < Math.ceil(this.meshes.length * Math.min(1, I * 1.3));
      m.visible = on; if (!on) return;
      const a = h(i, 401) * Math.PI * 2, r = R * (i < 3 ? 0.15 : 0.45 + 0.55 * h(i, 402));
      const fr = (Math.floor(t * 12) + i * 3) % this.tex.length;
      const mat = m.material as THREE.MeshBasicMaterial;
      if (mat.map !== this.tex[fr]) { mat.map = this.tex[fr]; mat.needsUpdate = true; }
      mat.color.setScalar(ganho * (0.85 + 0.15 * Math.sin(t * 17 + i)));
      const sc = S * (i < 3 ? 1 : 0.45 + 0.4 * h(i, 403)) * (0.92 + 0.08 * Math.sin(t * 9 + i * 2)) * Math.min(1, I * 1.2);
      m.position.set(c.x + Math.cos(a) * r, c.y, c.z + Math.sin(a) * r);
      m.scale.set(sc * (h(i, 404) > 0.5 ? 1 : -1) * 1.15, sc / 1.5 * 0.95, 1);
      m.rotation.set(0, Math.atan2(cam.x - m.position.x, cam.z - m.position.z), 0);
      m.renderOrder = 3 + (i < 3 ? 0.1 : 0);
    });
  }
}
