// Vale de Elá (1 Sm 17:1-3): geometria estática do cenário. Relevo por função de altura (altura(x, z)), um único
// terreno em grade não uniforme (fina no riacho e na arena, grossa ao longe), cores por vértice (trigo, ocre, calcário,
// cascalho do riacho) sobre uma textura neutra pintada. Repetições por instâncias: rochas, árvores (oliveiras e
// terebintos), arbustos, tufos de capim (vento no shader), tendas, mastros; bandeiras numa só geometria animada na CPU.
// Layout (m): vale ao longo de z; arena em x=0; riacho em x≈-9; Israel no morro de x<0 (crista em u≈42, y≈8,6);
// filisteus no morro de x>0. Tudo determinístico (hash h de efeitos.ts).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../../engine/shade";
import { NOINK } from "../../engine/ink";
import { h } from "../../engine/efeitos";
import { ctex, calcario } from "../../engine/pinta";

export const sst = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rnd = (i: number, k = 0) => h(i, k + 900);
const lam = (o: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(o), lift);

// ================= relevo =================
/** ondulação da crista ao longo do vale (lado 0 = Israel, x<0; 1 = filisteus, x>0) */
export const ondula = (z: number, lado: number) => 3.5 * Math.sin(z * 0.045 + lado * 2.1) + 2.0 * Math.sin(z * 0.11 + 1 + lado);
/** "distância de morro": |x| corrigido pela ondulação (u = 18 pé do morro, u = 42 crista, > 44 platô dos acampamentos) */
export const uMorro = (x: number, z: number) => Math.abs(x) + ondula(z, x < 0 ? 0 : 1);
/** x da curva de nível u no lado dado (-1 Israel, +1 filisteus) em z */
export const xDeU = (u: number, z: number, lado: -1 | 1) => lado * (u - ondula(z, lado < 0 ? 0 : 1));
/** eixo do riacho: x em função de z (reto perto da arena, serpenteia longe) */
export const riachoX = (z: number) => -9 + (1.3 * Math.sin(z * 0.06) + 0.7 * Math.sin(z * 0.15 + 1.0)) * sst(4, 18, Math.abs(z));
export const NIVEL_AGUA = -0.36;
const leito = (d: number) => -0.5 * (1 - sst(0.9, 2.3, d));

/** altura do chão em (x, z) — use para pousar qualquer coisa no terreno */
export const altura = (x: number, z: number) => {
  const u = uMorro(x, z), az = Math.abs(z);
  let y = 8.6 * sst(18, 42, u) + 7 * sst(62, 100, u) + 34 * sst(115, 260, u);
  const k = sst(16, 30, u);
  y += k * (0.9 * Math.sin(x * 0.16 + z * 0.05) * Math.sin(z * 0.12 + x * 0.03) + 0.45 * Math.sin(z * 0.31 + x * 0.2));
  y += sst(24, 40, az) * (1 - k) * 0.45 * Math.sin(x * 0.19 + 0.5) * Math.sin(z * 0.07);   // ondas no fundo do vale, longe da arena
  y += (32 + 22 * Math.sin(x * 0.013 + (z > 0 ? 1 : 3)) + 10 * Math.sin(x * 0.041)) * sst(200, 430, az); // o vale se fecha ao longe
  y += leito(Math.abs(x - riachoX(z)));
  return y;
};

// ruído de valor suave (cores do chão)
const hash2 = (i: number, j: number) => h(i * 57 + j * 131, 3);
const vnoise = (x: number, z: number) => {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
};

const eixo = (segs: [number, number, number][]) => {
  const out: number[] = [];
  for (const [a, b, s] of segs) for (let v = a; v < b - 1e-6; v += s) out.push(v);
  out.push(segs[segs.length - 1][1]);
  return out;
};

/** textura neutra (quase branca) multiplicada pelas cores de vértice: manchas largas + riscos de capim + pedrinhas */
const solo = () => ctex(512, 512, (g) => {
  g.fillStyle = "#f3eee4"; g.fillRect(0, 0, 512, 512);
  let s = 77; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 60; i++) {
    const x = r() * 512, y = r() * 512, rr = 30 + r() * 90; g.globalAlpha = 0.25 + 0.3 * r();
    g.fillStyle = ["#e4d8c2", "#fbf8f0", "#ddd3bd", "#f0e6cf"][Math.floor(r() * 4)];
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.ellipse(x + dx, y + dy, rr, rr * 0.6, r() * 3, 0, Math.PI * 2); g.fill(); }
  }
  g.lineCap = "round";
  for (let i = 0; i < 420; i++) {
    const x = r() * 512, y = r() * 512, l = 5 + r() * 10, a = -Math.PI / 2 + (r() - 0.5) * 0.9;
    g.globalAlpha = 0.35; g.strokeStyle = r() > 0.5 ? "#c9b48a" : "#b9ad84"; g.lineWidth = 1.6 + r() * 1.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  for (let i = 0; i < 160; i++) { g.globalAlpha = 0.45; g.fillStyle = r() > 0.5 ? "#c8bca4" : "#fffaf0"; g.beginPath(); g.arc(r() * 512, r() * 512, 1.5 + r() * 3, 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 1;
}, 1);

const C = (hex: string) => new THREE.Color(hex);
const PAL = {
  trigo: C("#dcb565"), verde: C("#a9a85a"), cascalho: C("#cdbf9f"), molhado: C("#94866a"), junco: C("#7d9446"),
  ocre: C("#d69a52"), calc: C("#ecdfbf"), mato: C("#8a8b4c"), plato: C("#dfba82"), arena: C("#e6c993"), longe: C("#c9a37a"),
};

const criaTerreno = () => {
  const xs = eixo([[-600, -200, 25], [-200, -80, 8], [-80, -30, 2.5], [-30, -14, 1], [-14, -4, 0.4], [-4, 30, 1], [30, 80, 2.5], [80, 200, 8], [200, 600, 25]]);
  const zs = eixo([[-600, -250, 25], [-250, -100, 8], [-100, -30, 2.5], [-30, 30, 1], [30, 100, 2.5], [100, 250, 8], [250, 600, 25]]);
  const nx = xs.length, nz = zs.length, N = nx * nz;
  const pos = new Float32Array(N * 3), uv = new Float32Array(N * 2), col = new Float32Array(N * 3);
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const k = i * nz + j, x = xs[i], z = zs[j];
    pos[k * 3] = x; pos[k * 3 + 1] = altura(x, z); pos[k * 3 + 2] = z;
    uv[k * 2] = x / 7; uv[k * 2 + 1] = z / 7;
  }
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let q = 0;
  for (let i = 0; i < nx - 1; i++) for (let j = 0; j < nz - 1; j++) {
    const a = i * nz + j, b = a + 1, c = a + nz, d = c + 1;
    idx[q++] = a; idx[q++] = b; idx[q++] = c; idx[q++] = c; idx[q++] = b; idx[q++] = d;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  const nrm = g.getAttribute("normal") as THREE.BufferAttribute;
  const c = new THREE.Color(), tmp = new THREE.Color();
  for (let k = 0; k < N; k++) {
    const x = pos[k * 3], z = pos[k * 3 + 2], ny = nrm.getY(k);
    const u = uMorro(x, z), d = Math.abs(x - riachoX(z));
    const n1 = vnoise(x * 0.07, z * 0.07), n2 = vnoise(x * 0.22 + 7, z * 0.22 + 3), n3 = vnoise(x * 0.6 + 2, z * 0.6 + 9);
    c.copy(PAL.trigo).lerp(PAL.verde, sst(0.45, 0.8, n1) * 0.75);
    c.lerp(PAL.arena, (1 - sst(9, 15, Math.abs(x))) * (1 - sst(4, 10, Math.abs(z))) * 0.6);         // chão batido entre os exércitos
    const kh = sst(16, 24, u) * (1 - sst(43, 48, u));                                                 // encosta
    tmp.copy(PAL.ocre).lerp(PAL.calc, sst(0.5, 0.78, n2)).lerp(PAL.mato, sst(0.52, 0.72, n1) * 0.7);
    c.lerp(tmp, kh);
    c.lerp(PAL.calc, (1 - sst(0.8, 0.95, ny)) * 0.55 * sst(0.3, 0.6, n3 + 0.2));                     // degraus de calcário no íngreme
    c.lerp(PAL.plato, sst(43, 48, u) * (1 - sst(66, 96, u)) * 0.85);                                   // platô dos acampamentos
    c.lerp(PAL.longe, sst(66, 120, u) * 0.6);
    c.lerp(PAL.junco, sst(1.8, 2.3, d) * (1 - sst(2.6, 3.6, d)) * sst(0.35, 0.6, n2) * 0.85);         // juncos nas margens
    c.lerp(PAL.cascalho, 1 - sst(1.9, 2.6, d));
    c.lerp(PAL.molhado, (1 - sst(1.25, 1.7, d)) * 0.8);
    const v = 0.93 + 0.12 * n3;
    col[k * 3] = c.r * v; col[k * 3 + 1] = c.g * v; col[k * 3 + 2] = c.b * v;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, lam({ map: solo(), vertexColors: true }));
  m.receiveShadow = true; m.castShadow = true;
  return m;
};

// ================= vento (grama no shader; o resto na CPU, para a tinta acompanhar) =================
export const VENTO_T = { value: 0 };
/** direção do vento no mundo (para onde sopra) */
export const VENTO = new THREE.Vector3(1, 0, -0.35).normalize();
const comVento = <T extends THREE.Material>(m: T, amp: number) => {
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.uniforms.uVentoT = VENTO_T;
    sh.vertexShader = "uniform float uVentoT;\n" + sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef USE_INSTANCING
  vec3 ipos = instanceMatrix[3].xyz; float s2 = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz);
#else
  vec3 ipos = vec3(0.0); float s2 = 1.0;
#endif
  float hh = max(position.y, 0.0);
  float ph = uVentoT * 2.1 - ipos.x * 0.33 + ipos.z * 0.11;
  float sw = (0.5 + 0.38 * sin(ph) + 0.18 * sin(ph * 2.7 + ipos.z * 1.3)) * hh * hh * ${amp.toFixed(3)};
  vec3 wd = vec3(${VENTO.x.toFixed(4)}, 0.0, ${VENTO.z.toFixed(4)}) * sw;
#ifdef USE_INSTANCING
  transformed += (transpose(mat3(instanceMatrix)) * wd) / s2;
#else
  transformed += wd;
#endif`);
  };
  m.customProgramCacheKey = () => key + "_vento" + amp;
  return m;
};

// ================= peças =================
/** rocha low-poly deformada (faces planas) */
const rochaGeo = (seed: number, achata = 0.7) => {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 0.75 + 0.45 * h(Math.round(x * 7 + y * 13 + z * 17) + seed * 31, 1);
    p.setXYZ(i, x * k * 1.2, Math.max(-0.25, y * k * achata), z * k);
  }
  g.computeVertexNormals();
  return g;
};
/** pinta um pedaço de geometria com uma cor (atributo color) e devolve não indexado */
const cor = (g: THREE.BufferGeometry, hex: string, jitter = 0, seed = 0) => {
  const ng = g.index ? g.toNonIndexed() : g;
  const n = ng.getAttribute("position").count, a = new Float32Array(n * 3), c = new THREE.Color(hex);
  for (let i = 0; i < n; i++) { const v = 1 + (h(Math.floor(i / 3) + seed * 77, 5) - 0.5) * jitter; a[i * 3] = c.r * v; a[i * 3 + 1] = c.g * v; a[i * 3 + 2] = c.b * v; }
  ng.setAttribute("color", new THREE.BufferAttribute(a, 3));
  if (!ng.getAttribute("uv")) ng.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return ng;
};
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
  return g;
};
/** oliveira: tronco torto + copa cinza-esverdeada em bolas (altura ~3,6 m) */
const oliveiraGeo = (seed: number) => {
  const parts: THREE.BufferGeometry[] = [];
  const lean = (rnd(seed, 1) - 0.5) * 0.5;
  parts.push(cor(at(new THREE.CylinderGeometry(0.15, 0.3, 1.7, 6), 0, 0.8, 0, 1, 1, 1, 0, 0, lean), "#6e5138", 0.2, seed));
  parts.push(cor(at(new THREE.CylinderGeometry(0.09, 0.14, 1.1, 5), 0.35, 1.7, 0.1, 1, 1, 1, 0.2, 0, -0.7 + lean), "#6e5138", 0.2, seed + 1));
  parts.push(cor(at(new THREE.CylinderGeometry(0.08, 0.13, 1.0, 5), -0.3, 1.6, -0.1, 1, 1, 1, -0.2, 0, 0.6 + lean), "#6e5138", 0.2, seed + 2));
  const cols = ["#a3b46a", "#8ea65a", "#b8c47c", "#97ad62"];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rnd(seed, i + 3), r = i === 5 ? 0 : 0.75 + 0.35 * rnd(seed, i + 9);
    const s = 0.75 + 0.35 * rnd(seed, i + 15);
    parts.push(cor(at(new THREE.IcosahedronGeometry(1, 1), Math.cos(a) * r + lean * 1.4, 2.35 + (i === 5 ? 0.55 : 0.3 * rnd(seed, i + 21)), Math.sin(a) * r, s * 1.15, s * 0.72, s, 0, rnd(seed, i) * 3, 0), cols[(i + seed) % 4], 0.12, seed + i));
  }
  return mergeGeometries(parts)!;
};
/** terebinto / carvalho: tronco grosso, copa larga em cúpula verde-escura (altura ~5,5 m) */
const terebintoGeo = (seed: number) => {
  const parts: THREE.BufferGeometry[] = [];
  parts.push(cor(at(new THREE.CylinderGeometry(0.28, 0.48, 2.6, 7), 0, 1.25, 0), "#5e4532", 0.2, seed));
  parts.push(cor(at(new THREE.CylinderGeometry(0.13, 0.22, 1.6, 5), 0.6, 2.6, 0, 1, 1, 1, 0, 0, -0.8), "#5e4532", 0.2, seed + 1));
  parts.push(cor(at(new THREE.CylinderGeometry(0.13, 0.22, 1.6, 5), -0.55, 2.6, 0.2, 1, 1, 1, 0.3, 0, 0.8), "#5e4532", 0.2, seed + 2));
  const cols = ["#6c9e38", "#82b246", "#5d8c30", "#97c056"];
  for (let i = 0; i < 9; i++) {
    const a = (i / 8) * Math.PI * 2 + rnd(seed, i + 3), r = i === 8 ? 0 : 1.3 + 0.5 * rnd(seed, i + 9);
    const s = 1.15 + 0.45 * rnd(seed, i + 15);
    parts.push(cor(at(new THREE.IcosahedronGeometry(1, 1), Math.cos(a) * r, 3.5 + (i === 8 ? 0.9 : 0.5 * rnd(seed, i + 21)), Math.sin(a) * r, s * 1.15, s * 0.78, s * 1.1, 0, rnd(seed, i) * 3, 0), cols[(i + seed) % 4], 0.12, seed + i));
  }
  return mergeGeometries(parts)!;
};
const arbustoGeo = (seed: number) => {
  const parts: THREE.BufferGeometry[] = [];
  const cols = ["#8c8a50", "#7a7f48", "#a09a5c"];
  for (let i = 0; i < 4; i++) {
    const s = 0.35 + 0.2 * rnd(seed, i);
    parts.push(cor(at(new THREE.IcosahedronGeometry(1, 0), (rnd(seed, i + 5) - 0.5) * 0.8, 0.25 + rnd(seed, i + 9) * 0.3, (rnd(seed, i + 13) - 0.5) * 0.8, s, s * 0.8, s, 0, rnd(seed, i) * 3, 0), cols[(i + seed) % 3], 0.15, seed + i));
  }
  return mergeGeometries(parts)!;
};
/** tufo de capim: lâminas finas em leque, cor da base escura para a ponta dourada; normais para cima (sombreia como o chão) */
const capimGeo = (seed: number) => {
  const pos: number[] = [], col: number[] = [];
  const base = C("#8f8a48"), ponta = C(seed % 2 ? "#ead08a" : "#d9c27a"), c = new THREE.Color();
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rnd(seed, i), hh = 0.28 + 0.32 * rnd(seed, i + 7), w = 0.035, lean = 0.12 + 0.12 * rnd(seed, i + 14);
    const ox = Math.cos(a) * 0.05, oz = Math.sin(a) * 0.05, px = -Math.sin(a) * w, pz = Math.cos(a) * w;
    pos.push(ox - px, 0, oz - pz, ox + px, 0, oz + pz, ox + Math.cos(a) * lean, hh, oz + Math.sin(a) * lean);
    for (const k of [0, 0, 1]) { c.copy(base).lerp(ponta, k); col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  return g;
};
const listras = (cores: string[], vertical = false, n = 1) => ctex(256, 256, (g) => {
  const k = cores.length * n;
  for (let i = 0; i < k; i++) { g.fillStyle = cores[i % cores.length]; if (vertical) g.fillRect((i * 256) / k, 0, 256 / k + 1, 256); else g.fillRect(0, (i * 256) / k, 256, 256 / k + 1); }
}, 1);
/** tenda de pelo de cabra (Israel): prisma baixo de cinco lados, comprimento ao longo de x, com a porta escura em +z */
const tendaIsraelGeo = () => {
  const sh = new THREE.Shape();
  sh.moveTo(-1.7, 0); sh.lineTo(-1.7, 1.05); sh.lineTo(0, 2.0); sh.lineTo(1.7, 1.05); sh.lineTo(1.7, 0); sh.closePath();
  const ex = new THREE.ExtrudeGeometry(sh, { depth: 4.2, bevelEnabled: false });
  ex.translate(0, 0, -2.1); ex.rotateY(Math.PI / 2); // largura em z, comprimento em x
  const corpo = cor(ex, "#ffffff");
  const porta = cor(at(new THREE.PlaneGeometry(1.1, 1.0), 0.6, 0.5, 1.705), "#1c1412");
  const g = mergeGeometries([corpo, porta])!;
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.35, uv.getY(i) * 0.35);
  return g;
};
/** pavilhão redondo (filisteus): parede cilíndrica + teto cônico + pináculo */
const tendaFilisteuGeo = () => {
  const parede = new THREE.CylinderGeometry(1.9, 2.0, 1.7, 14, 1, false); parede.translate(0, 0.85, 0);
  const teto = new THREE.ConeGeometry(2.35, 1.9, 14, 1, true); teto.translate(0, 1.7 + 0.95, 0);
  const pin = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 5); pin.translate(0, 3.9, 0);
  const porta = new THREE.PlaneGeometry(0.9, 1.3); porta.translate(0, 0.65, 2.02);
  return mergeGeometries([cor(parede, "#ffffff"), cor(teto, "#ffffff"), cor(pin, "#5e3a24"), cor(porta, "#1c1412")])!;
};

/** água rasa: azul do céu com faixas claras de correnteza e bordas mais escuras (cascalho por baixo) */
const aguaTex = () => ctex(128, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 128, 0);
  gr.addColorStop(0, "#5e8f9a"); gr.addColorStop(0.18, "#5aa3cf"); gr.addColorStop(0.5, "#79bde4"); gr.addColorStop(0.82, "#5aa3cf"); gr.addColorStop(1, "#5e8f9a");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
  let s = 5; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  g.lineCap = "round";
  for (let i = 0; i < 46; i++) {
    const x = 18 + r() * 92, y = r() * 256, l = 14 + r() * 36;
    g.globalAlpha = 0.35 + 0.5 * r(); g.strokeStyle = r() > 0.4 ? "#e8f6ff" : "#b8e2f6"; g.lineWidth = 1.5 + r() * 2.5;
    for (const dy of [-256, 0, 256]) { g.beginPath(); g.moveTo(x, y + dy); g.quadraticCurveTo(x + 5, y + dy + l / 2, x - 2, y + dy + l); g.stroke(); }
  }
  g.globalAlpha = 1;
}, 1);

export type Inst = { p: THREE.Vector3; s: number; ry: number; sy?: number; sx?: number; sz?: number; rx?: number; rz?: number; cor?: string };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
const instancia = (geo: THREE.BufferGeometry, mat: THREE.Material, list: Inst[], sombra = true) => {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
  list.forEach((o, i) => {
    _e.set(o.rx ?? 0, o.ry, o.rz ?? 0); _q.setFromEuler(_e);
    im.setMatrixAt(i, _m.compose(o.p, _q, _s.set(o.s * (o.sx ?? 1), o.s * (o.sy ?? 1), o.s * (o.sz ?? 1))));
    if (o.cor) im.setColorAt(i, new THREE.Color(o.cor));
  });
  im.count = list.length; im.castShadow = sombra; im.receiveShadow = true;
  im.computeBoundingSphere();
  return im;
};
const P = (x: number, z: number, dy = 0) => new THREE.Vector3(x, altura(x, z) + dy, z);

// ================= layout =================
export const ARENA = new THREE.Vector3(0, 0, 0);
export const GOLIAS_P = new THREE.Vector3(6, 0, 0);
export const DAVI_P = new THREE.Vector3(-6, 0, 0);
export const RIACHO = new THREE.Vector3(-9, NIVEL_AGUA, 0);
/** as 5 pedras lisas (17:40), na margem de cascalho do lado de Davi; y = centro da pedra */
export const PEDRAS: THREE.Vector3[] = ([[-7.62, 0.95], [-7.42, 1.22], [-7.78, 1.4], [-7.5, 1.62], [-7.86, 1.08]] as const)
  .map(([x, z]) => new THREE.Vector3(x, altura(x, z) + 0.035, z));
export const ACAMP_ISRAEL = P(-42, 0);
export const ACAMP_FILISTEU = P(42, 0);
/** centro da tenda real de Saul (porta virada para o vale, +x) */
export const TENDA_SAUL_CENTRO = P(-53, 8);
/** chão em frente à porta da tenda de Saul: onde Saul e Davi conversam */
export const TENDA_SAUL = P(-46.6, 8);
/** zona livre: nada de rochas/árvores/capim alto aqui */
const livre = (x: number, z: number) =>
  (Math.abs(x) < 13.5 && Math.abs(z) < 5.5) ||                       // arena
  (x > -12 && x < -5.5 && Math.abs(z) < 4) ||                        // Davi até o riacho
  (x > -50 && x < -41 && z > 2 && z < 14);                           // frente da tenda de Saul

/** fogueiras dos acampamentos (fumaça fina sobe delas) */
export const FOGUEIRAS: [number, number][] = [[-49, -12], [-58, 22], [-63, -6], [50, -8], [57, 15], [62, -24]];

export type Bandeira = { base: THREE.Vector3; alt: number; w: number; hgt: number; cores: [string, string, string]; ph: number };

export class Cenario {
  root = new THREE.Group();
  arvores: { im: THREE.InstancedMesh; base: Inst[] }[] = [];
  bandeiras: Bandeira[] = [];
  bandGeo: THREE.BufferGeometry;
  pedrasLisas: THREE.Mesh[] = [];
  brilhosAgua: THREE.Vector3[] = [];
  aguaTex!: THREE.Texture;

  constructor() {
    const R = this.root;
    R.add(criaTerreno());

    // ---- água do riacho: fita rasa ao longo do leito (NOINK, cor de céu) ----
    {
      const pos: number[] = [], idx: number[] = [];
      const zs = eixo([[-300, -40, 2], [-40, 40, 0.5], [40, 300, 2]]);
      const uvs: number[] = [];
      zs.forEach((z, j) => {
        const xc = riachoX(z), w = 1.45 + 0.12 * Math.sin(z * 0.4);
        pos.push(xc - w, NIVEL_AGUA, z, xc + w, NIVEL_AGUA, z); uvs.push(0, z / 2.6, 1, z / 2.6);
        if (j) { const a = (j - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      });
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); g.setIndex(idx); g.computeVertexNormals();
      this.aguaTex = aguaTex();
      const agua = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: this.aguaTex, transparent: true, opacity: 0.92, depthWrite: true }));
      agua.layers.set(NOINK); agua.renderOrder = 0.2; agua.receiveShadow = false; R.add(agua);
      for (let i = 0; i < 260; i++) { const z = -45 + 90 * rnd(i, 1); this.brilhosAgua.push(new THREE.Vector3(riachoX(z) + (rnd(i, 2) - 0.5) * 2.2, NIVEL_AGUA + 0.01, z)); }
    }
    // ---- seixos lisos no leito + as 5 pedras ----
    {
      const list: Inst[] = [];
      for (let i = 0; i < 520; i++) {
        const z = (rnd(i, 11) - 0.5) * 120, d = (rnd(i, 12) - 0.5) * 4.4, x = riachoX(z) + d;
        if (Math.abs(z) < 3 && d > 1.2) continue; // deixa a margem das 5 pedras limpa
        const s = 0.05 + 0.16 * rnd(i, 13) ** 2;
        list.push({ p: new THREE.Vector3(x, altura(x, z) + s * 0.25, z), s, sy: 0.55, sz: 0.8 + 0.4 * rnd(i, 14), ry: rnd(i, 15) * 6, cor: ["#d9d4ca", "#c9c0b0", "#e6e0d4", "#b8ab96", "#a99f90"][i % 5] });
      }
      const seixo = new THREE.SphereGeometry(1, 10, 7);
      R.add(instancia(seixo, lam({ color: "#ffffff" }), list));
      const lisa = lam({ color: "#fffaf0" }, 2.5);
      PEDRAS.forEach((p, i) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 12), lisa);
        m.scale.set(1.15, 0.72, 0.95); m.rotation.y = i * 1.3; m.position.copy(p); m.castShadow = m.receiveShadow = true;
        this.pedrasLisas.push(m); R.add(m);
      });
    }

    // ---- rochas: encostas, degraus de calcário em curvas de nível, margens ----
    {
      const cal = calcario(21); cal.repeat.set(1, 1);
      const matR = lam({ map: cal });
      const geos = [rochaGeo(1), rochaGeo(2, 0.55), rochaGeo(3, 0.85)];
      const lists: Inst[][] = [[], [], []];
      for (let i = 0; i < 520; i++) {
        const lado = i % 2 ? 1 : -1, u = 19.5 + 68 * rnd(i, 21) ** 1.3, z = (rnd(i, 22) - 0.5) * 220;
        const x = xDeU(u, z, lado as -1 | 1);
        if (livre(x, z) || (u > 36 && u < 66 && Math.abs(z) < 34)) continue; // acampamentos
        const s = 0.35 + 1.5 * rnd(i, 23) ** 2;
        lists[i % 3].push({ p: P(x, z, -0.15 * s), s, ry: rnd(i, 24) * 6, cor: rnd(i, 25) > 0.5 ? "#ffffff" : "#e8dccb" });
      }
      // degraus (lajes alongadas seguindo a curva de nível)
      for (const lado of [-1, 1] as const) for (const u of [22, 27, 32, 37]) for (let k = 0; k < 70; k++) {
        const i = 3000 + k + u * 100 + (lado > 0 ? 50000 : 0);
        if (rnd(i, 31) < 0.35) continue;
        const z = -110 + k * 3.2 + rnd(i, 32) * 1.5, x = xDeU(u + (rnd(i, 33) - 0.5) * 1.2, z, lado);
        if (livre(x, z) || (u > 35 && Math.abs(z) < 30)) continue;
        const tg = Math.atan2(xDeU(u, z + 1, lado) - xDeU(u, z - 1, lado), 2);
        lists[1].push({ p: P(x, z, -0.25), s: 0.7 + 0.5 * rnd(i, 34), sx: 0.9, sz: 2.4 + rnd(i, 35), sy: 0.8, ry: tg, cor: "#f2ead8" });
      }
      // pedras soltas no vale (longe da arena)
      for (let i = 0; i < 160; i++) {
        const x = (rnd(i, 41) - 0.5) * 36, z = (rnd(i, 42) - 0.5) * 160;
        if (livre(x, z) || Math.abs(x - riachoX(z)) < 2.6 || Math.abs(z) < 22) continue;
        const s = 0.15 + 0.55 * rnd(i, 43) ** 2;
        lists[(i + 1) % 3].push({ p: P(x, z, -0.1 * s), s, ry: rnd(i, 44) * 6, cor: "#f0e6d6" });
      }
      lists.forEach((l, k) => R.add(instancia(geos[k], matR, l)));
    }

    // ---- árvores (balançam ao vento na CPU) e arbustos ----
    {
      const matA = lam({ vertexColors: true });
      const oli = [oliveiraGeo(1), oliveiraGeo(2)], ter = [terebintoGeo(3), terebintoGeo(4)];
      const lO: Inst[][] = [[], []], lT: Inst[][] = [[], []];
      // olivais em socalcos nas encostas baixas
      for (const lado of [-1, 1] as const) for (const u of [19.5, 24, 28.5]) for (let k = 0; k < 40; k++) {
        const i = k + u * 10 + (lado > 0 ? 7000 : 0), z = -95 + k * 4.6 + (rnd(i, 51) - 0.5) * 1.6;
        if (Math.abs(z) < 26 || rnd(i, 52) < 0.3) continue;
        const x = xDeU(u + (rnd(i, 53) - 0.5) * 1.5, z, lado);
        lO[k % 2].push({ p: P(x, z, -0.1), s: 0.85 + 0.4 * rnd(i, 54), ry: rnd(i, 55) * 6 });
      }
      // terebintos ao longo do riacho e espalhados no vale ("vale do Terebinto")
      const ters: [number, number, number][] = [[-12.5, -8.5, 1.35], [-5.2, 11.5, 1.2], [-13.2, 16, 1.5], [-6.5, -16, 1.1], [-12, -27, 1.4], [-5.5, 30, 1.25], [14.5, -12, 1.2], [16, 16, 1.3]];
      ters.forEach(([x, z, s], i) => lT[i % 2].push({ p: P(x, z, -0.1), s, ry: rnd(i, 61) * 6 }));
      for (let i = 0; i < 46; i++) {
        const z = (rnd(i, 62) - 0.5) * 260, x = riachoX(z) + (rnd(i, 63) > 0.5 ? 1 : -1) * (3.2 + 4 * rnd(i, 64));
        if (Math.abs(z) < 30 || livre(x, z)) continue;
        lT[i % 2].push({ p: P(x, z, -0.1), s: 1 + 0.5 * rnd(i, 65), ry: rnd(i, 66) * 6 });
      }
      for (let i = 0; i < 90; i++) { // árvores no platô e nos morros de trás
        const lado = i % 2 ? 1 : -1, u = 46 + 60 * rnd(i, 71), z = (rnd(i, 72) - 0.5) * 240;
        if (u < 70 && Math.abs(z) < 38) continue;
        const l = rnd(i, 73) > 0.4 ? lO : lT;
        l[i % 2].push({ p: P(xDeU(u, z, lado as -1 | 1), z, -0.1), s: 1 + 0.5 * rnd(i, 74), ry: rnd(i, 75) * 6 });
      }
      [...oli.map((g, k) => [g, lO[k]] as const), ...ter.map((g, k) => [g, lT[k]] as const)].forEach(([g, l]) => {
        const im = instancia(g, matA, l); R.add(im); this.arvores.push({ im, base: l });
      });
      const lb: Inst[] = [];
      for (let i = 0; i < 420; i++) {
        const lado = i % 2 ? 1 : -1, u = 8 + 60 * rnd(i, 81), z = (rnd(i, 82) - 0.5) * 220;
        const x = xDeU(u, z, lado as -1 | 1);
        if (livre(x, z) || Math.abs(x - riachoX(z)) < 2.2 || (u > 36 && u < 66 && Math.abs(z) < 34)) continue;
        lb.push({ p: P(x, z, -0.05), s: 0.7 + 0.9 * rnd(i, 83), ry: rnd(i, 84) * 6 });
      }
      R.add(instancia(arbustoGeo(5), matA, lb));
    }

    // ---- capim (NOINK, vento no shader) ----
    {
      const mat = comVento(lam({ vertexColors: true, side: THREE.DoubleSide }), 0.55);
      const geos = [capimGeo(1), capimGeo(2)], lists: Inst[][] = [[], []];
      for (let i = 0; i < 16000; i++) {
        const near = i < 9000;
        const x = near ? (rnd(i, 91) - 0.5) * 50 : (rnd(i, 91) - 0.5) * 110, z = near ? (rnd(i, 92) - 0.5) * 70 : (rnd(i, 92) - 0.5) * 200;
        const u = uMorro(x, z), d = Math.abs(x - riachoX(z));
        if (livre(x, z) || d < 1.5 || (u > 36 && u < 66 && Math.abs(z) < 34)) continue;
        const dens = 0.35 + 0.65 * vnoise(x * 0.12 + 4, z * 0.12 + 1) - (u > 20 ? 0.25 : 0) + (d < 3.4 ? 0.35 : 0);
        if (rnd(i, 93) > dens) continue;
        const s = (0.8 + 0.7 * rnd(i, 94)) * (d < 3.4 ? 1.5 : 1);
        lists[i % 2].push({ p: P(x, z, -0.02), s, ry: rnd(i, 95) * 6 });
      }
      lists.forEach((l, k) => { const im = instancia(geos[k], mat, l, false); im.layers.set(NOINK); R.add(im); });
    }

    // ---- acampamentos ----
    const mad = lam({ color: "#6b4a30" });
    {
      const tI: Inst[] = [], tF: Inst[] = [];
      const coresI = ["#4a3a30", "#3a2e28", "#5c4636", "#6e5640", "#433630", "#8a6e50"];
      for (let row = 0; row < 4; row++) for (let k = 0; k < 11; k++) {
        const i = row * 20 + k, z = -42 + k * 8.2 + (row % 2) * 4 + (rnd(i, 101) - 0.5) * 2, u = 50 + row * 6.5 + (rnd(i, 102) - 0.5) * 2;
        const x = xDeU(u, z, -1);
        if (x > -60 && x < -44 && z > -2 && z < 16) continue; // pátio da tenda de Saul
        tI.push({ p: P(x, z, -0.2), s: 0.9 + 0.25 * rnd(i, 103), ry: -0.25 + (rnd(i, 104) - 0.5) * 0.5, cor: coresI[i % 6] });
        const j = 500 + i;
        tF.push({ p: P(xDeU(u - 1 + (rnd(j, 101) - 0.5) * 2, z + 2, 1), z + 2, -0.05), s: 0.85 + 0.25 * rnd(j, 103), ry: Math.PI + rnd(j, 104) * 6, cor: ["#ffffff", "#f4e4d0", "#ffe8d8"][i % 3] });
      }
      const texI = listras(["#7a6656", "#5a4a40", "#8a7462", "#4a3c34"], false, 3);
      R.add(instancia(tendaIsraelGeo(), lam({ map: texI, vertexColors: true }), tI));
      const texF = listras(["#efe4cc", "#b8432e", "#efe4cc", "#c8963a"], true, 4);
      R.add(instancia(tendaFilisteuGeo(), lam({ map: texF, vertexColors: true }), tF));
      // fardos, jarros e pilhas de lenha entre as tendas (bagagem)
      const fardos: Inst[] = [];
      for (let i = 0; i < 70; i++) {
        const lado = i % 2 ? 1 : -1, u = 47 + 30 * rnd(i, 111), z = (rnd(i, 112) - 0.5) * 80;
        const x = xDeU(u, z, lado as -1 | 1);
        if (x > -60 && x < -41 && z > -2 && z < 16) continue;
        fardos.push({ p: P(x, z, 0.25), s: 0.5 + 0.3 * rnd(i, 113), sx: 1.4, sz: 0.9, ry: rnd(i, 114) * 3, cor: ["#b89a6a", "#9a7a50", "#c8aa7a"][i % 3] });
      }
      R.add(instancia(new THREE.BoxGeometry(1, 1, 1), lam({ color: "#ffffff" }), fardos));
    }
    // ---- tenda real de Saul ----
    {
      const c = TENDA_SAUL_CENTRO, g = new THREE.Group();
      const parede = lam({ map: listras(["#3f4f8a", "#2b3566", "#3f4f8a", "#6b3b8f"], true, 6) });
      const ouro = lam({ color: "#E9B949" });
      const corpo = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.7, 6.4), parede); corpo.position.y = 1.35; g.add(corpo);
      const teto = new THREE.Mesh(new THREE.ConeGeometry(5.0, 2.6, 4), lam({ map: listras(["#6b3b8f", "#4b2766"], true, 4) })); teto.rotation.y = Math.PI / 4; teto.position.y = 2.7 + 1.3; g.add(teto);
      const faixa = new THREE.Mesh(new THREE.BoxGeometry(6.55, 0.35, 6.55), ouro); faixa.position.y = 2.6; g.add(faixa);
      const porta = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.1), lam({ color: "#1c1412" })); porta.rotation.y = Math.PI / 2; porta.position.set(3.21, 1.05, 0); g.add(porta);
      // toldo na frente (+x) sobre dois postes
      const toldo = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 3.6), lam({ map: listras(["#E9B949", "#b8382a"], true, 5) }));
      toldo.position.set(3.2 + 1.25, 2.35, 0); toldo.rotation.z = -0.18; g.add(toldo);
      for (const dz of [-1.7, 1.7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.2, 6), mad); p.position.set(5.6, 1.1, dz); g.add(p); }
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), ouro); pin.position.y = 5.4; g.add(pin);
      // tapete em frente
      const tap = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), lam({ map: listras(["#a8432e", "#d8b070", "#a8432e", "#5e3a24", "#d8b070"]) }));
      tap.rotation.x = -Math.PI / 2; tap.position.set(5.4, 0.03, 0); g.add(tap);
      // lança de Saul fincada ao lado da porta (1 Sm 26:7)
      const lanca = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 3.2, 5), mad); lanca.position.set(5.9, 1.5, -2.4); lanca.rotation.z = 0.08; g.add(lanca);
      const ponta = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 5), lam({ color: "#c8963a" })); ponta.position.set(5.78, 3.25, -2.4); ponta.rotation.z = 0.08; g.add(ponta);
      g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      g.position.copy(c).setY(c.y - 0.05);
      R.add(g);
    }

    // ---- bandeiras e mastros ----
    {
      const coresIs: [string, string, string][] = [["#3f6fb5", "#efe8dc", "#E9B949"], ["#E9B949", "#b8382a", "#E9B949"], ["#b8382a", "#efe8dc", "#b8382a"], ["#4f7a3e", "#E9B949", "#4f7a3e"], ["#6b3b8f", "#E9B949", "#6b3b8f"], ["#efe8dc", "#3f6fb5", "#efe8dc"]];
      const coresFi: [string, string, string][] = [["#b8382a", "#1e1a1c", "#b8382a"], ["#1e1a1c", "#c8963a", "#1e1a1c"], ["#c8432e", "#efe4cc", "#c8432e"], ["#7e2a22", "#c8963a", "#7e2a22"]];
      const add = (x: number, z: number, alt: number, w: number, cores: [string, string, string], i: number) =>
        this.bandeiras.push({ base: P(x, z, -0.1), alt, w, hgt: w * 0.62, cores, ph: rnd(i, 121) * 6 });
      let i = 0;
      for (const lado of [-1, 1] as const) for (let k = 0; k < 9; k++) { // atrás da linha de batalha
        const z = -24 + k * 6 + (rnd(i, 122) - 0.5) * 1.5;
        const x = xDeU(44.6, z, lado);
        if (livre(x, z)) { i++; continue; }
        add(x, z, 4.6, 1.5, lado < 0 ? coresIs[k % 6] : coresFi[k % 4], i++);
      }
      for (const lado of [-1, 1] as const) for (let k = 0; k < 7; k++) { // no meio das tendas
        const z = -36 + k * 12 + (rnd(i, 123) - 0.5) * 4, u = 56 + 14 * rnd(i, 124);
        const x = xDeU(u, z, lado);
        if (x > -60 && x < -44 && z > -2 && z < 16) { i++; continue; }
        add(x, z, 5.2, 1.7, lado < 0 ? coresIs[(k + 2) % 6] : coresFi[(k + 1) % 4], i++);
      }
      const tc = TENDA_SAUL_CENTRO; // estandartes reais
      add(tc.x + 5.6, tc.z + 3.0, 5.4, 1.6, ["#6b3b8f", "#E9B949", "#6b3b8f"], i++);
      add(tc.x + 5.6, tc.z - 3.4, 5.4, 1.6, ["#3f6fb5", "#E9B949", "#3f6fb5"], i++);
      const mastros: Inst[] = this.bandeiras.map((b) => ({ p: b.base.clone().setY(b.base.y + b.alt / 2), s: 1, sy: b.alt, ry: 0 }));
      R.add(instancia(new THREE.CylinderGeometry(0.045, 0.06, 1, 6), mad, mastros));
      const topo: Inst[] = this.bandeiras.map((b) => ({ p: b.base.clone().setY(b.base.y + b.alt + 0.08), s: 0.11, ry: 0 }));
      R.add(instancia(new THREE.SphereGeometry(1, 8, 6), lam({ color: "#E9B949" }), topo));
      // geometria única: NX x NY vértices por bandeira; cores em três faixas horizontais
      const NX = 11, NY = 5, nb = this.bandeiras.length;
      const pos = new Float32Array(nb * NX * NY * 3), col = new Float32Array(nb * NX * NY * 3), idx: number[] = [];
      this.bandeiras.forEach((b, f) => {
        const cs = b.cores.map((c) => new THREE.Color(c));
        for (let a = 0; a < NX; a++) for (let v = 0; v < NY; v++) {
          const k = f * NX * NY + a * NY + v, faixa = v / (NY - 1) < 0.3 ? 0 : v / (NY - 1) < 0.7 ? 1 : 2;
          const c = (a === NX - 1 || a === NX - 2) && faixa === 1 ? cs[0] : cs[faixa];
          col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
          if (a < NX - 1 && v < NY - 1) { const q = k; idx.push(q, q + 1, q + NY, q + NY, q + 1, q + NY + 1); }
        }
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
      this.bandGeo = g;
      const mesh = new THREE.Mesh(g, lam({ vertexColors: true, side: THREE.DoubleSide }));
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; R.add(mesh);
    }
    // ---- fogueiras apagadas (pedras em roda) nos acampamentos ----
    {
      const l: Inst[] = [];
      for (const [x, z] of FOGUEIRAS) for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; l.push({ p: P(x + Math.cos(a) * 0.55, z + Math.sin(a) * 0.55, 0.02), s: 0.16, ry: k, cor: "#bfb4a2" }); }
      R.add(instancia(rochaGeo(9), lam({ color: "#ffffff" }), l));
    }
  }

  /** vento: bandeiras (geometria), árvores (inclinação das instâncias) e capim (uniforme do shader) */
  vento(t: number, k = 1) {
    VENTO_T.value = t * k;
    this.aguaTex.offset.set(0, -t * 0.35);
    const NX = 11, NY = 5, pos = this.bandGeo.getAttribute("position") as THREE.BufferAttribute;
    const yaw = Math.atan2(VENTO.x, VENTO.z); // eixo local +x da bandeira -> direção do vento
    const ca = Math.cos(yaw - Math.PI / 2), sa = Math.sin(yaw - Math.PI / 2);
    this.bandeiras.forEach((b, f) => {
      for (let a = 0; a < NX; a++) for (let v = 0; v < NY; v++) {
        const u = a / (NX - 1), w = v / (NY - 1), kk = f * NX * NY + a * NY + v;
        const onda = (0.05 + 0.2 * u) * Math.sin(u * 5.2 - t * 6.3 * (0.8 + 0.4 * k) + b.ph) + 0.04 * u * Math.sin(u * 11 - t * 9.1 + b.ph * 2 + w * 2);
        const lx = u * b.w * (1 - 0.06 * Math.abs(Math.sin(t * 3 + b.ph))), ly = b.alt - 0.02 - w * b.hgt - u * u * 0.12 * (1 - 0.5 * k), lz = onda * b.w * 0.55 * k;
        // local (lx ao longo do vento, lz lateral) -> mundo
        pos.setXYZ(kk, b.base.x + lx * ca + lz * sa, b.base.y + ly, b.base.z - lx * sa + lz * ca);
      }
    });
    pos.needsUpdate = true; this.bandGeo.computeVertexNormals();
    for (const { im, base } of this.arvores) {
      base.forEach((o, i) => {
        const ph = t * 1.3 * k - o.p.x * 0.2 + o.p.z * 0.07;
        const tilt = 0.018 * k * (0.6 + 0.4 * Math.sin(ph) + 0.25 * Math.sin(ph * 2.3 + i));
        _e.set(VENTO.z * tilt, o.ry, -VENTO.x * tilt, "XZY"); _q.setFromEuler(_e);
        im.setMatrixAt(i, _m.compose(o.p, _q, _s.set(o.s, o.s, o.s)));
      });
      _e.order = "XYZ";
      im.instanceMatrix.needsUpdate = true;
    }
  }
}

