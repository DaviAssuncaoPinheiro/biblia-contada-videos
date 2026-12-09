// Ep. 3 "Davi e Golias" (1 Sm 17): o Vale de Elá. Um único mundo three.js posado a cada quadro a partir de t (s):
// cenário estático em cenario.ts; aqui o vento, os exércitos (cartões do elenco), e os efeitos chamados pelo diretor
// (pedra da funda, impacto, queda do gigante, poeira dos passos, linhas de velocidade, luz divina).
// Tudo é função pura de t: sem estado entre quadros, sem Math.random (o Remotion renderiza fora de ordem).
//
// Uso pelo diretor: `const m = new MundoElah(); m.roteiro = (t, m) => { m.exercitos(t, {...}); m.pedra(...); ... }`
// (o roteiro roda dentro de update, entre o begin/end das partículas), ou estenda a classe e chame os métodos depois
// de super.update(...) — cada efeito fecha (end) os próprios sistemas, então também funciona fora do roteiro.
import * as THREE from "three";
import { soldadoIsrael, filisteu } from "./personagens";
import { NOINK } from "../../engine/ink";
import { Elenco } from "../../engine/elenco3d";
import { figura, Pose, Expr, Roupa, Pen } from "../../engine/toon";
import { Particulas, fumaca, h, sm } from "../../engine/efeitos";
import { Riscos } from "../../engine/efeitos2";
import { LUZES, Luz, misturaLuz } from "../../engine/luz";
import { povo } from "../01-elias-carmelo/personagens"; // STAND-IN: figurinos do ep. 1 até personagens.ts do ep. 3 existir
import {
  Cenario, altura, xDeU, sst, VENTO, FOGUEIRAS,
  ARENA, GOLIAS_P, DAVI_P, RIACHO, PEDRAS, ACAMP_ISRAEL, ACAMP_FILISTEU, TENDA_SAUL, TENDA_SAUL_CENTRO, NIVEL_AGUA, riachoX,
} from "./cenario";

export { ARENA, GOLIAS_P, DAVI_P, RIACHO, PEDRAS, ACAMP_ISRAEL, ACAMP_FILISTEU, TENDA_SAUL, TENDA_SAUL_CENTRO, NIVEL_AGUA, altura, riachoX, VENTO };

/** luz recomendada: fim de tarde dourado mas ainda claro (céu azul no alto, horizonte pêssego, sombras violeta) */
export const LUZ_ELA: Luz = (() => {
  const b = misturaLuz(LUZES.amanhecer, LUZES.tarde, 0.32);
  return {
    ...b, az: 68, el: 18, lit: [1.95, 1.45, 0.92], shade: [0.5, 0.4, 0.64], lift: [0.1, 0.08, 0.15], bounce: [0.16, 0.08, 0.02], sat: 1.2,
    ceu: { c: ["#ffb35e", "#ffd396", "#a9c6ea", "#5a92dc", "#2a5cbc"], e: [0, 5, 14, 28, 56] },
    nevoa: "#f7c48c", nevoaPerto: 70, nevoaLonge: 640, sol: "#ffe0a0", solTam: 2.4,
    nuvem: { lit: "#fff1cf", mid: "#f6b98e", shade: "#b892b8" }, nuvens: 10,
  };
})();

// ================= exércitos =================
const rnd = (i: number, k = 0) => h(i, k + 1300);
type Soldado = { x: number; z: number; i: number; v: number; fila: number; lado: -1 | 1; acamp: boolean };
const SOLDADOS: Soldado[] = (() => {
  const out: Soldado[] = [];
  let i = 0;
  for (const lado of [-1, 1] as const) for (let fila = 0; fila < 4; fila++) for (let k = 0; k < 50; k++) {
    const z = -26 + k * 1.05 + (fila % 2) * 0.5 + (rnd(i, 1) - 0.5) * 0.35;
    const u = 39 + fila * 1.25 + (rnd(i, 2) - 0.5) * 0.4;
    if (rnd(i, 3) < 0.06) { i++; continue; }   // buracos na fileira (menos "parede")
    out.push({ x: xDeU(u, z, lado), z, i, v: i % 6, fila, lado, acamp: false }); i++;
  }
  // gente no acampamento: grupos perto das tendas e dois guardas na porta de Saul
  for (const lado of [-1, 1] as const) for (let k = 0; k < 26; k++) {
    const z = -30 + 60 * rnd(i, 4), u = 47 + 18 * rnd(i, 5), x = xDeU(u, z, lado);
    if (x > -52 && x < -41 && z > 1 && z < 15) { i++; continue; }
    out.push({ x, z, i, v: i % 6, fila: 9, lado, acamp: true }); i++;
  }
  for (const dz of [-2.1, 2.1]) out.push({ x: TENDA_SAUL_CENTRO.x + 6.1, z: TENDA_SAUL_CENTRO.z + dz, i: i++, v: 3, fila: 8, lado: -1, acamp: true });
  return out;
})();

/** STAND-IN: soldado de Israel (túnicas do povo do ep. 1). Troque por um figurino de ./personagens quando existir. */
export const soldadoIsraelStandIn = (v: number): Roupa => ({ ...povo([0, 2, 3, 5, 6, 8][v % 6]), cinto: "#5E3A24" });
/** STAND-IN: soldado filisteu (túnica vermelha/ocre, sem barba; o cocar de penas e o escudo de bronze são desenhados por cima). */
export const soldadoFilisteuStandIn = (v: number): Roupa => ({
  robe: ["#9c3b2a", "#b0552f", "#7e2a22", "#a8462e", "#8a3324", "#b8613a"][v % 6], manto: v % 3 === 0 ? "#5a2a22" : undefined,
  cinto: "#c8963a", pele: ["#e8bd92", "#d9a77a", "#c98f62", "#f2cfa8"][v % 4], chapeu: null,
});

export type Arma = "lanca" | "alta" | "nada";
/** lança (atrás do corpo, passa pela mão), escudo (na outra mão), cocar de penas (filisteus) desenhados no cartão */
export const desenhaSoldado = (p: Pen, roupa: Roupa, pose: Pose, expr: Expr, facing: -1 | 0 | 1, light: number, k: number, filisteu: boolean, arma: Arma, escudo: boolean) => {
  const s = facing || 1;
  if (roupa.elmo !== undefined || roupa.lanca !== undefined || roupa.chapeu === "turbante") { // figurino do ep. 3 (personagens.ts): lança/escudo/elmo do próprio figurino
    figura(p, { ...roupa, lanca: arma !== "nada" && !!roupa.lanca, escudo: escudo ? roupa.escudo : undefined }, { pose, expr, facing, seed: 30 + (roupa.robe.charCodeAt(2) % 7), light, k });
    return;
  }
  if (filisteu && pose !== "prostrado") { // cocar de penas atrás da cabeça
    for (let j = -4; j <= 4; j++) {
      const bx = 300 + j * 9, tx = 300 + j * 17, ty = 118 + Math.abs(j) * 9;
      p.line([[bx, 235], [tx, ty]], j % 2 ? "#efe4cc" : "#f6efe0", 15, true);
      p.dot(tx, ty + 2, 5, "#b8382a");
    }
  }
  if (arma === "lanca" || arma === "alta") {
    const x = arma === "lanca" ? 300 + s * 127 : 300 + s * 152, y0 = arma === "lanca" ? 950 : 760, y1 = arma === "lanca" ? 70 : 22;
    p.band([[x, y0], [x + s * 4, y1 + 40]], "#8a6038", 9, 3, "round");
    p.poly([[x + s * 4, y1 - 22], [x + s * 4 - 13, y1 + 28], [x + s * 4, y1 + 46], [x + s * 4 + 13, y1 + 28]], filisteu ? "#e0b050" : "#c9a060", 4);
  }
  figura(p, roupa, { pose, expr, facing, seed: 30 + (roupa.robe.charCodeAt(2) % 7), light, k });
  if (escudo) {
    const cx = 300 - s * 108, cy = 612;
    if (filisteu) {
      p.ell(cx, cy, 74, 78, "#d4a048", 7); p.ell(cx, cy, 50, 53, null, 4); p.arc(cx, cy, 60, 63, 200, 260, 7, "#f6dc98"); p.dot(cx, cy, 11, "#9c6a26");
    } else {
      p.ell(cx, cy, 60, 84, "#9a6a3e", 7); p.ell(cx, cy, 44, 66, null, 3.5); p.dot(cx, cy, 10, "#d8b070");
    }
  }
};

export type OpcoesExercitos = {
  cam: THREE.Camera; light: number;
  /** 0..1: Israel recua com medo (17:24) */
  recuam?: number;
  /** 0..1: filisteus fogem morro acima (17:51) */
  fogem?: number;
  /** 0..1: Israel comemora (braços para cima, pulos, gritos) */
  comemoram?: number;
  /** 0..1: Israel desce em perseguição (17:52) */
  avancam?: number;
  israel?: boolean; filisteus?: boolean; acampamento?: boolean;
  roupaIsrael?: (v: number) => Roupa; roupaFilisteu?: (v: number) => Roupa;
};

/** põe os dois exércitos (cartões instanciados) no elenco para o tempo t */
export const poeExercitos = (E: Elenco, t: number, o: OpcoesExercitos) => {
  const L = o.light, cam = o.cam;
  const camR = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  const cp = cam.position;
  const rec = o.recuam ?? 0, fog = o.fogem ?? 0, com = o.comemoram ?? 0, ava = o.avancam ?? 0;
  const rI = o.roupaIsrael ?? soldadoIsrael, rF = o.roupaFilisteu ?? filisteu;
  const face = (dx: number): -1 | 0 | 1 => { const d = dx * camR.x; return Math.abs(d) < 0.25 ? 0 : d > 0 ? 1 : -1; };
  for (const sd of SOLDADOS) {
    const fil = sd.lado > 0;
    if (fil ? o.filisteus === false : o.israel === false) continue;
    if (sd.acamp && o.acampamento === false) continue;
    let x = sd.x, z = sd.z, y = 0, pose: Pose = "pe", expr: Expr = sd.v % 3 === 0 ? "stern" : "neutral", k = 0;
    let arma: Arma = sd.acamp && sd.fila === 9 && sd.i % 3 ? "nada" : "lanca", escudo = !sd.acamp || sd.fila === 8;
    let olha = -sd.lado; // +1 = olha para +x
    const passo = (vel: number) => Math.round(((t * vel + rnd(sd.i, 7)) % 1) * 8) / 8;
    if (!fil) {
      if (rec > 0 && !sd.acamp) {
        const r = sst(0, 1, rec * (1.1 - 0.25 * rnd(sd.i, 8)));
        x -= r * (2.5 + 3.5 * rnd(sd.i, 9));
        expr = sd.v % 2 ? "shock" : "nervous";
        if (rec > 0.04 && rec < 0.96) { pose = "anda"; k = passo(1.6); }
        if (rec > 0.5 && rnd(sd.i, 10) < 0.3) { olha = -1; arma = "nada"; } // alguns viram as costas e fogem
      }
      if (ava > 0 && !sd.acamp) {
        const a = sst(0, 1, ava * (1.15 - 0.3 * rnd(sd.i, 11)));
        x += a * (64 + 12 * rnd(sd.i, 12)); z += a * (rnd(sd.i, 13) - 0.5) * 8;
        if (a > 0.01 && a < 0.99) { pose = "anda"; k = passo(2.6); expr = sd.v % 2 ? "grin" : "stern"; }
      }
      if (com > 0 && rnd(sd.i, 14) < com * 1.1) {
        const m = sd.i % 3;
        pose = m === 0 ? "bracosCima" : m === 1 ? "grita" : "pula";
        expr = sd.v % 2 ? "laugh" : "grin"; arma = m === 0 ? "nada" : "alta"; escudo = m === 1;
        if (pose === "pula") { const ph = (t * 1.8 + rnd(sd.i, 15)) % 1; y = Math.sin(ph * Math.PI) * 0.45; k = Math.round(Math.sin(ph * Math.PI) * 4) / 4; }
        if (pose === "grita") k = Math.floor(t * 4 + sd.i) % 2;
      }
    } else if (fog > 0 && !sd.acamp) {
      const f = sst(0, 1, fog * (1.2 - 0.35 * rnd(sd.i, 16)));
      x += f * (30 + 28 * rnd(sd.i, 17)); z += f * (rnd(sd.i, 18) - 0.5) * 14;
      if (f > 0.02) { olha = 1; pose = "anda"; k = passo(2.8); expr = "shock"; arma = rnd(sd.i, 19) < 0.7 ? "nada" : "lanca"; escudo = rnd(sd.i, 20) < 0.3; }
      if (f > 0.25 && rnd(sd.i, 21) < 0.05) { pose = "prostrado"; arma = "nada"; escudo = false; }
    } else if (fil && sd.v % 2 === 0) expr = "grin"; // filisteus zombam
    // corte: atrás da câmera ou colado na lente
    const dx = x - cp.x, dz = z - cp.z;
    if (dx * fwd.x + dz * fwd.z < -1.5) continue;
    if (Math.hypot(dx, dz) < 1.3) continue;
    const yy = altura(x, z) + y, facing = face(olha);
    const roupa = fil ? rF(sd.v) : rI(sd.v);
    E.put({
      key: `sold|${fil ? "F" : "I"}${sd.v}|${pose}|${expr}|${facing}|${k}|${arma}|${escudo ? 1 : 0}|${L}`, x, y: yy, z, s: sd.fila === 8 ? 1.04 : 0.96 + 0.08 * rnd(sd.i, 22), blob: 0.8,
      draw: (pen) => desenhaSoldado(pen, roupa, pose, expr, facing, L, k, fil, arma, escudo),
    });
  }
};

// ================= efeitos especiais (shaders) =================
const raioVert = /* glsl */ `varying vec3 vN; varying vec3 vV; varying float vY;
void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const raioFrag = /* glsl */ `uniform float t; uniform float k; uniform float seed; varying vec3 vN; varying vec3 vV; varying float vY;
void main(){
  float face = pow(abs(dot(normalize(vN), normalize(vV))), 3.5);
  float vert = smoothstep(0.0, 0.1, vY) * (1.0 - smoothstep(0.45, 1.0, vY));
  float bands = 0.72 + 0.28 * sin(vY * 26.0 - t * 1.7 + seed * 5.0) * sin(vY * 9.0 + t * 0.6 + seed);
  float a = clamp(face * vert * bands * k, 0.0, 0.85);
  gl_FragColor = vec4(vec3(1.75, 1.12, 0.36), a);
}`;

const solVert = /* glsl */ `attribute float aI; varying vec2 vUv; varying float vI; void main(){ vUv = uv; vI = aI; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const solFrag = /* glsl */ `uniform float k; varying vec2 vUv; varying float vI;
void main(){
  float across = 1.0 - pow(abs(vUv.x), 1.6);
  float a = across * smoothstep(0.02, 0.2, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y)) * vI * k;
  gl_FragColor = vec4(vec3(1.5, 0.98, 0.45) * a, a);
}`;
/** leque de raios crepusculares saindo do sol (cartão gigante no céu, encarando a câmera, atrás do relevo) */
const lequeSol = () => {
  const pos: number[] = [], uv: number[] = [], ai: number[] = [];
  let a = 0;
  for (let i = 0; i < 40; i++) {
    const w = 0.025 + 0.07 * h(i, 541), gap = 0.03 + 0.12 * h(i, 542);
    const a0 = a, a1 = a + w; a = a1 + gap;
    const I = h(i, 543) < 0.35 ? 0 : 0.35 + 0.65 * h(i, 544), L = 0.7 + 0.3 * h(i, 545);
    pos.push(0, 0, 0, Math.cos(a0) * L, Math.sin(a0) * L, 0, Math.cos(a1) * L, Math.sin(a1) * L, 0);
    uv.push(0, 0, -1, 1, 1, 1); ai.push(I, I, I);
    if (a > Math.PI * 2) break;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("aI", new THREE.Float32BufferAttribute(ai, 1));
  return g;
};

export class MundoElah {
  root = new THREE.Group();
  sun = new THREE.DirectionalLight("#ffffff", 3);
  elenco = new Elenco();
  cen = new Cenario();
  /** poeira, fumaça (soft, normal) */
  po = new Particulas(4200, "soft", false);
  /** brilhos HDR (soft, aditivo) */
  br = new Particulas(2600, "soft", true);
  /** riscos HDR (rastro da pedra, faíscas, linhas de velocidade) */
  st = new Riscos(1600);
  /** pedrinhas e lascas (duras) */
  hd = new Particulas(1200, "hard", false);
  pedraMesh: THREE.Mesh;
  anel: THREE.Mesh;
  /** raios de sol no céu (leque atrás das montanhas) */
  leque: THREE.Mesh;
  /** 0..1+ intensidade dos raios de sol no céu */
  raiosCeu = 1;
  raios = new THREE.Group();
  /** fonte dos raios divinos, relativa a quem recebe a luz */
  fonte = new THREE.Vector3(-3, 46, -4);
  private raioMats: THREE.ShaderMaterial[] = [];
  /** gancho do diretor: roda dentro de update, entre o begin e o end das partículas */
  roteiro?: (t: number, m: MundoElah) => void;
  /** 0..1 poeira dourada no ar, fumaça dos acampamentos, brilhos na água */
  ambiente = 1;
  /** força do vento (bandeiras, árvores, capim) */
  ventoK = 1;
  // estado do quadro atual (preenchido por update)
  t = 0; cam = new THREE.PerspectiveCamera(); sunDir = new THREE.Vector3(0, 1, 0); light = -1;

  constructor() {
    const R = this.root;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 260 });
    this.sun.shadow.bias = -0.0005; this.sun.shadow.normalBias = 0.04;
    R.add(this.sun, this.sun.target, this.cen.root, this.elenco.root);
    // pedra da funda
    this.pedraMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.42, 1.25) }));
    this.pedraMesh.scale.set(1.2, 0.8, 1); this.pedraMesh.visible = false; R.add(this.pedraMesh);
    // anel do impacto
    this.anel = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 72), new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 3.4, 1.7), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    this.anel.layers.set(NOINK); this.anel.renderOrder = 6; this.anel.visible = false; R.add(this.anel);
    // feixes de luz divina: cones abertos saindo do céu, inclinados para uma fonte comum
    const fonte = this.fonte;
    for (let i = 0; i < 9; i++) {
      const rb = i === 0 ? 0.95 : 0.4 + 0.7 * h(i, 501), Hh = 58;
      const g = new THREE.CylinderGeometry(rb * (1.6 + 1.2 * h(i, 502)), rb, Hh, 24, 1, true); g.translate(0, Hh / 2, 0);
      const mat = new THREE.ShaderMaterial({ vertexShader: raioVert, fragmentShader: raioFrag, transparent: true, depthWrite: false, blending: THREE.NormalBlending, fog: false,
        uniforms: { t: { value: 0 }, k: { value: 0 }, seed: { value: i * 1.37 } } });
      const m = new THREE.Mesh(g, mat);
      const base = i === 0 ? new THREE.Vector3() : new THREE.Vector3((h(i, 503) - 0.5) * 7, 0, (h(i, 504) - 0.5) * 7);
      m.position.copy(base);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fonte.clone().sub(base).normalize());
      m.layers.set(NOINK); m.renderOrder = 7; m.frustumCulled = false;
      this.raioMats.push(mat); this.raios.add(m);
    }
    this.raios.visible = false; R.add(this.raios);
    this.leque = new THREE.Mesh(lequeSol(), new THREE.ShaderMaterial({ vertexShader: solVert, fragmentShader: solFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, uniforms: { k: { value: 1 } } }));
    this.leque.layers.set(NOINK); this.leque.renderOrder = -8; this.leque.frustumCulled = false; R.add(this.leque);
    R.add(this.po.mesh, this.br.mesh, this.st.mesh, this.hd.mesh);
  }

  private fecha() { this.po.end(); this.br.end(); this.st.end(); this.hd.end(); }

  /** posa tudo para o tempo t (s). cam = câmera já posicionada. */
  update(t: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, lightCanvas: number) {
    this.t = t; this.cam = cam; this.sunDir.copy(sunDir); this.light = lightCanvas;
    // sol segue o alvo da câmera (sombras nítidas perto da ação)
    const tgt = new THREE.Vector3(); cam.getWorldDirection(tgt); tgt.multiplyScalar(14).add(cam.position); tgt.y = altura(tgt.x, tgt.z);
    this.sun.position.copy(tgt).addScaledVector(sunDir, 110); this.sun.target.position.copy(tgt);
    this.cen.vento(t, this.ventoK);
    this.leque.visible = this.raiosCeu > 0.01 && sunDir.y > 0.02;
    if (this.leque.visible) {
      this.leque.position.copy(cam.position).addScaledVector(sunDir, 760); this.leque.lookAt(cam.position);
      this.leque.rotateZ(t * 0.01); this.leque.scale.setScalar(1500);
      (this.leque.material as THREE.ShaderMaterial).uniforms.k.value = 0.5 * this.raiosCeu;
    }
    this.pedraMesh.visible = false; this.anel.visible = false; this.raios.visible = false;
    this.po.begin(); this.br.begin(); this.st.begin(); this.hd.begin();
    if (this.ambiente > 0) this.ambiencia(t);
    this.roteiro?.(t, this);
    this.fecha();
  }

  /** poeira dourada no ar perto da câmera, fumaça fina dos acampamentos, brilhos na água do riacho */
  private ambiencia(t: number) {
    const A = this.ambiente, c = this.cam.position;
    const fwd = new THREE.Vector3(); this.cam.getWorldDirection(fwd);
    for (let i = 0; i < 90; i++) { // partículas de poeira contra o sol
      const d = 2 + 16 * h(i, 601), ph = (t * 0.05 + h(i, 602)) % 1;
      const x = c.x + fwd.x * d + (h(i, 603) - 0.5) * d * 1.2 + (ph - 0.5) * 6 * VENTO.x, z = c.z + fwd.z * d + (h(i, 604) - 0.5) * d * 1.2 + (ph - 0.5) * 6 * VENTO.z;
      const y = c.y + (h(i, 605) - 0.6) * d * 0.9 + Math.sin(t * 0.7 + i) * 0.15;
      this.br.add(x, y, z, 0.025 + 0.03 * h(i, 606), 1.6, 1.25, 0.7, 0.55 * A * Math.sin(ph * Math.PI));
    }
    for (const [x, z] of FOGUEIRAS) fumaca(this.po, t, new THREE.Vector3(x, altura(x, z) - 2.2, z), 0.32 * A, [0.82, 0.78, 0.76], 22, 31 + Math.round(x));
    if (Math.hypot(c.x - RIACHO.x, c.z) < 70) for (let i = 0; i < this.cen.brilhosAgua.length; i++) { // cintilar da água
      const p = this.cen.brilhosAgua[i], s = Math.sin(t * (3 + 4 * h(i, 611)) + h(i, 612) * 40);
      if (s < 0.75) continue;
      this.br.add(p.x, p.y + 0.02, p.z, 0.05 + 0.06 * h(i, 613), 3.2, 3.0, 2.6, ((s - 0.75) / 0.25) ** 2 * A);
    }
  }

  /** exércitos (ver poeExercitos); cam e luz do quadro atual */
  exercitos(t: number, opts: Omit<OpcoesExercitos, "cam" | "light"> = {}) {
    poeExercitos(this.elenco, t, { ...opts, cam: this.cam, light: this.light });
  }

  /** esconde/mostra as 5 pedras lisas do riacho (Davi as apanha): n = quantas continuam no chão */
  pedrasNoChao(n: number) { this.cen.pedrasLisas.forEach((m, i) => { m.visible = i < n; }); }

  private corPoeira(dir: THREE.Vector3, alt: number, out: [number, number, number]) {
    // ocre quente no lado do sol, violeta-terra na sombra (nunca cinza)
    const k = Math.max(0, Math.min(1, 0.4 + 0.55 * dir.dot(this.sunDir) + 0.3 * alt));
    out[0] = 0.5 + (0.95 - 0.5) * k; out[1] = 0.33 + (0.66 - 0.33) * k; out[2] = 0.36 + (0.4 - 0.36) * k;
    return out;
  }

  /** a pedra da funda voando de `from` a `to` entre t0 e t1: pedra clara, rastro longo e forte, leve arco */
  pedra(t0: number, t1: number, from: THREE.Vector3, to: THREE.Vector3) {
    const t = this.t;
    if (t < t0 || t > t1 + 0.35) return;
    const dur = Math.max(0.05, t1 - t0), arc = 0.05 * from.distanceTo(to);
    const P = (u: number, out = new THREE.Vector3()) => { out.lerpVectors(from, to, u); out.y += arc * 4 * u * (1 - u); return out; };
    const u = Math.min(1, (t - t0) / dur), voa = t <= t1;
    const fade = voa ? 1 : 1 - (t - t1) / 0.35;
    if (voa) {
      const p = P(u, this.pedraMesh.position); this.pedraMesh.rotation.set(t * 23, t * 31, t * 7); this.pedraMesh.visible = true;
      this.br.add(p.x, p.y, p.z, 0.55, 3.0, 2.0, 0.9, 0.7);
      this.br.add(p.x, p.y, p.z, 0.22, 6, 5.4, 4.4, 1);
    }
    const span = Math.min(0.75, 0.34 / dur), N = 26, a = new THREE.Vector3(), b = new THREE.Vector3();
    for (let j = 0; j < N; j++) {
      const ua = u - (span * j) / N, ub = u - (span * (j + 1)) / N;
      if (ub < 0) break;
      P(ua, a); P(ub, b);
      const kk = (1 - j / N) * fade, k2 = (1 - (j + 1) / N) * fade, g = kk ** 1.2;
      this.st.add(a, b, 0.15 * kk + 0.01, 0.15 * k2 + 0.01, 5.5 * g, 4.0 * g, 1.9 * g, 1);
      this.st.add(a, b, 0.5 * kk + 0.02, 0.5 * k2 + 0.02, 1.6 * g, 0.85 * g, 0.25 * g, 0.55);
      if (j % 2 === 0) this.br.add(a.x, a.y, a.z, 0.1 + 0.28 * kk, 2.6 * g, 1.4 * g, 0.4 * g, 0.45);
    }
    for (let j = 0; j < 40; j++) { // ar deslocado: faíscas finas que ficam para trás e se abrem
      const ue = u - span * 1.5 * h(j, 621), age = (u - ue) * dur;
      if (ue < 0) continue;
      P(ue, a); const off = 0.04 + age * 1.1, ang = h(j, 622) * Math.PI * 2;
      this.br.add(a.x, a.y + Math.cos(ang) * off, a.z + Math.sin(ang) * off, 0.04 + 0.04 * h(j, 623), 3, 2.4, 1.4, fade * Math.max(0, 1 - age * 3.5));
    }
    this.fecha();
  }

  /** impacto na testa: estrela de luz seca (raios no plano da tela), anel de choque, faíscas, lascas */
  impacto(t0: number, pos: THREE.Vector3) {
    const u = this.t - t0;
    if (u < 0 || u > 1.1) return;
    const toCam = this.cam.position.clone().sub(pos).normalize();
    const c = pos.clone().addScaledVector(toCam, 0.35);
    const q = this.cam.quaternion, rt = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    // núcleo branco curto + halo dourado
    if (u < 0.14) this.br.add(c.x, c.y, c.z, 0.35 + 2.2 * u, 7, 6.4, 5, (1 - u / 0.14) ** 2);
    this.br.add(c.x, c.y, c.z, 1.1, 2.6, 1.8, 0.8, 0.55 * Math.max(0, 1 - u / 0.6) ** 3);
    // estrela: 14 raios finos de comprimentos alternados
    if (u < 0.22) {
      const g = (1 - u / 0.22) ** 1.4, d = new THREE.Vector3();
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.2, L = (i % 2 ? 0.55 : 1.4 + 0.5 * h(i, 625)) * (0.5 + 2.6 * Math.sqrt(u));
        d.copy(rt).multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
        this.st.add(c, c.clone().addScaledVector(d, L), i % 2 ? 0.06 : 0.1, 0.0, 6 * g, 5.2 * g, 3.4 * g, 1);
      }
    }
    const d = new THREE.Vector3();
    for (let i = 0; i < 70; i++) { // faíscas
      d.set(h(i, 631) - 0.5, h(i, 632) - 0.35, h(i, 633) - 0.5).normalize();
      const sp = 6 + 12 * h(i, 634), r = (sp * (1 - Math.exp(-u * 5))) / 5, life = 0.3 + 0.45 * h(i, 635);
      if (u > life) continue;
      const k = 1 - u / life;
      const pa = new THREE.Vector3(c.x + d.x * r, c.y + d.y * r - 2.5 * u * u, c.z + d.z * r);
      this.st.add(pa, pa.clone().addScaledVector(d, -(0.15 + 0.5 * k)), 0.035, 0.0, 4.2 * k, 2.8 * k, 1.1 * k, 1);
    }
    for (let i = 0; i < 16; i++) { // lascas da pedra
      d.set(h(i, 641) - 0.5, 0.4 * h(i, 642), h(i, 643) - 0.5).normalize();
      const sp = 1.5 + 2.5 * h(i, 644);
      this.hd.add(c.x + d.x * sp * u, c.y + d.y * sp * u - 4.9 * u * u, c.z + d.z * sp * u, 0.035 + 0.03 * h(i, 645), 0.85, 0.8, 0.72, 1);
    }
    if (u < 0.4) {
      this.anel.visible = true; this.anel.position.copy(c); this.anel.lookAt(this.cam.position);
      this.anel.scale.setScalar(0.12 + 1.7 * (1 - Math.exp(-u * 9)));
      (this.anel.material as THREE.MeshBasicMaterial).opacity = (1 - u / 0.4) ** 1.3;
    }
    this.fecha();
  }

  /** queda do gigante: saia de poeira rolando para fora, nuvem em camadas subindo devagar, pedrinhas quicando.
   *  pos = onde o corpo bate no chão (centro), eixo = para onde ele cai (corpo ao longo do eixo, ~comp m). Dura ~8 s. */
  queda(t0: number, pos: THREE.Vector3, eixo = new THREE.Vector3(-1, 0, 0), comp = 3.6) {
    const u = this.t - t0;
    if (u < 0 || u > 8.5) return;
    const e = eixo.clone().setY(0).normalize(), col: [number, number, number] = [0, 0, 0], dir = new THREE.Vector3();
    const gy = pos.y, ex = (k: number) => 1 - Math.exp(-u * k);
    // 1) saia: anel rasteiro de bolos de poeira que rola para fora e freia (pesado)
    for (let i = 0; i < 300; i++) {
      const a = h(i, 651) * Math.PI * 2, s = -0.25 + 1.35 * h(i, 652), hh = h(i, 653);
      const bx = pos.x + e.x * s * comp, bz = pos.z + e.z * s * comp;
      const V = 3 + 6 * h(i, 654), kk = 1.1 + 0.6 * h(i, 655);
      const r = 0.3 + 0.6 * hh + (V * ex(kk)) / kk;
      const y = 0.1 + (0.1 + 1.2 * hh * hh) * ex(1.1) + 0.1 * u * hh;
      const size = 0.4 + (0.9 + 1.5 * h(i, 656)) * ex(0.8);
      const alpha = 0.42 * sm(0, 0.05, u) * (1 - sm(2.0 + 2.5 * h(i, 657), 7.6, u));
      this.corPoeira(dir.set(Math.cos(a), 0.2, Math.sin(a)), y / 1.5, col);
      this.po.add(bx + Math.cos(a) * r, gy + y + size * 0.25, bz + Math.sin(a) * r, size, col[0], col[1], col[2], alpha, 0, 0, 0, a * 3);
    }
    // 2) cogumelo: bolos de desenho animado (discos duros, luz em cima / violeta embaixo) que sobem e incham devagar,
    //    com uma camada macia por cima para fundir as bordas
    for (let i = 0; i < 130; i++) {
      const s = -0.1 + 1.2 * h(i, 661), a = h(i, 662) * Math.PI * 2, hh = h(i, 663), lag = 0.12 * h(i, 666);
      const w = Math.max(0, u - lag), ew = (k: number) => 1 - Math.exp(-w * k);
      const spread = 0.3 + 2.0 * hh * ew(0.7);
      const y = 0.25 + (0.8 + 3.6 * h(i, 664) ** 1.4) * ew(0.55) + 0.08 * w;
      const size = (0.5 + 1.9 * ew(0.6) * (0.5 + 0.7 * h(i, 665))) * (1 - sm(3.8, 7.8, u + 1.5 * h(i, 667)));
      if (w <= 0 || size < 0.05) continue;
      const x = pos.x + e.x * s * comp + Math.cos(a) * spread, z = pos.z + e.z * s * comp + Math.sin(a) * spread;
      dir.set(Math.cos(a), 0, Math.sin(a));
      const k = Math.max(0, Math.min(1, 0.35 + 0.45 * dir.dot(this.sunDir) + 0.5 * (y / 4.5) + 0.15 * (h(i, 668) - 0.5)));
      const kk = k > 0.55 ? 1 : k > 0.3 ? 0.55 : 0.12; // três tons, como as nuvens do céu
      this.hd.add(x, gy + y, z, size * 0.5, 0.58 + 0.42 * kk, 0.4 + 0.4 * kk, 0.46 + 0.1 * kk, 1, 0, 0, 0, a);
      if (i % 2 === 0) { this.corPoeira(dir.set(Math.cos(a), 0.8, Math.sin(a)), y / 3, col); this.po.add(x, gy + y, z, size * 1.5, col[0], col[1], col[2], 0.28 * Math.min(1, w * 3) * (1 - sm(4, 8.2, u)), 0, 0, 0, a); }
    }
    // 3) jato inicial rasteiro (riscos de terra) e anel de choque claro nos primeiros 0,45 s
    if (u < 0.45) for (let i = 0; i < 70; i++) {
      const a = h(i, 671) * Math.PI * 2, s = 1.2 * h(i, 672), r = (6 + 6 * h(i, 673)) * u, g = 1 - u / 0.45;
      this.corPoeira(dir.set(Math.cos(a), 0, Math.sin(a)), 0.4, col);
      this.po.add(pos.x + e.x * s * comp + Math.cos(a) * r, gy + 0.15 + 0.35 * h(i, 674), pos.z + e.z * s * comp + Math.sin(a) * r, 0.35 + 0.5 * h(i, 675), col[0], col[1], col[2], 0.7 * g, 0, 0, 0, a);
    }
    // 4) pedrinhas, torrões e capim voando e quicando
    for (let i = 0; i < 170; i++) {
      const a = h(i, 681) * Math.PI * 2, s = -0.2 + 1.3 * h(i, 682);
      const vy = 2.5 + 6.5 * h(i, 683), vh = 1.5 + 5.5 * h(i, 684), T1 = (2 * vy) / 9.8, v2 = 0.32 * vy, T2 = (2 * v2) / 9.8;
      let r: number, y: number;
      if (u < T1) { r = vh * u; y = vy * u - 4.9 * u * u; }
      else if (u < T1 + T2) { const w = u - T1; r = vh * T1 + 0.4 * vh * w; y = v2 * w - 4.9 * w * w; }
      else { r = vh * T1 + 0.4 * vh * T2; y = 0; }
      const sz = 0.05 + 0.12 * h(i, 685) ** 2, al = 1 - sm(5.5, 8.4, u);
      if (al <= 0.01) continue;
      const tipo = i % 10;
      const cc = tipo < 5 ? [0.4, 0.28, 0.2] : tipo < 8 ? [0.9, 0.82, 0.66] : [0.66, 0.7, 0.28];
      this.hd.add(pos.x + e.x * s * comp + Math.cos(a) * r, gy + y + sz * 0.5, pos.z + e.z * s * comp + Math.sin(a) * r, sz, cc[0], cc[1], cc[2], al, 0, 0, 0, a);
    }
    this.fecha();
  }

  /** nuvenzinhas de poeira sob os pés de quem corre. pos: ponto fixo ou função do tempo (rastro no lugar certo) */
  poeiraPassos(t: number, pos: THREE.Vector3 | ((t: number) => THREE.Vector3), intensidade = 1, seed = 0) {
    if (intensidade <= 0.001) return;
    const f = typeof pos === "function" ? pos : () => pos;
    const step = 0.15, n0 = Math.floor(t / step), col: [number, number, number] = [0, 0, 0], dir = new THREE.Vector3();
    for (let j = 0; j < 8; j++) {
      const n = n0 - j, te = n * step, age = t - te;
      if (age > 1.1 || age < 0) continue;
      const p = f(te), side = (n % 2 ? 1 : -1) * 0.13;
      for (let m = 0; m < 6; m++) {
        const i = n * 7 + m + seed * 1000, a = h(i, 691) * Math.PI * 2, spr = 0.08 + age * (0.5 + 0.7 * h(i, 692));
        const y = 0.06 + age * (0.25 + 0.45 * h(i, 693));
        this.corPoeira(dir.set(Math.cos(a), 0.4, Math.sin(a)), y, col);
        this.po.add(p.x + Math.cos(a) * spr, p.y + y, p.z + side + Math.sin(a) * spr * 0.6, 0.22 + 0.85 * age, col[0], col[1], col[2],
          0.42 * intensidade * (1 - age / 1.1) ** 1.5 * sm(0, 0.04, age), 0, 0, 0, a);
      }
    }
    this.fecha();
  }

  /** linhas de velocidade / vento atravessando o quadro (k 0..1); dir = sentido da corrida no mundo */
  velocidade(t: number, k: number, dir = new THREE.Vector3(1, 0, 0)) {
    if (k <= 0.001) return;
    const c = this.cam.position, q = this.cam.quaternion;
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(q), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(q), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const d = dir.clone().normalize(), p = new THREE.Vector3();
    for (let i = 0; i < 170 * k; i++) {
      const dist = 2.5 + 15 * h(i, 701), span = 26, ph = (t * (1.3 + 0.9 * h(i, 702)) + h(i, 703)) % 1;
      p.copy(c).addScaledVector(fwd, dist).addScaledVector(rt, (h(i, 704) - 0.5) * dist * 0.55).addScaledVector(up, (h(i, 705) - 0.5) * dist * 1.1)
        .addScaledVector(d, -(ph - 0.5) * span);
      const len = 1.2 + 2.6 * h(i, 706), b = 0.55 * Math.sin(ph * Math.PI);
      this.st.add(p, p.clone().addScaledVector(d, -len), 0.03, 0.0, 1.5 * b, 1.38 * b, 1.15 * b, 1);
    }
    this.fecha();
  }

  /** raios de luz dourada do céu sobre `pos` (Davi), poeira cintilante na coluna, brilho no chão. k 0..1 */
  luzDivina(t: number, k: number, pos: THREE.Vector3 = DAVI_P) {
    if (k <= 0.001) return;
    const away = pos.clone().sub(this.cam.position).setY(0).normalize();
    this.raios.visible = true; this.raios.position.copy(pos).addScaledVector(away, 1.6);
    this.raioMats.forEach((m, i) => { m.uniforms.t.value = t; m.uniforms.k.value = k * (0.6 + 0.4 * Math.sin(t * 0.9 + i * 1.7) ** 2) * (i === 0 ? 1.3 : 0.85); });
    for (let i = 0; i < 200; i++) { // poeira de ouro na coluna
      const ph = (t * 0.08 + h(i, 711)) % 1, a = h(i, 712) * Math.PI * 2 + t * 0.2, r = 0.3 + 2.4 * h(i, 713);
      const tw = 0.5 + 0.5 * Math.sin(t * (3 + 3 * h(i, 714)) + i);
      this.br.add(pos.x + Math.cos(a) * r - ph * 1.2, pos.y + 0.2 + ph * 10, pos.z + Math.sin(a) * r - ph * 1.5, 0.035 + 0.05 * h(i, 715), 3.4, 2.5, 1.0, k * tw * Math.sin(ph * Math.PI));
    }
    // poça de luz no chão e contraluz atrás de Davi (fica atrás do cartão: não lava o rosto)
    this.br.add(pos.x + away.x * 1.6, pos.y + 0.1, pos.z + away.z * 1.6, 3.0, 1.9, 1.3, 0.45, 0.22 * k);
    this.br.add(pos.x + away.x * 0.9, pos.y + 1.4, pos.z + away.z * 0.9, 2.2, 2.2, 1.5, 0.55, 0.3 * k);
    // abertura nas nuvens de onde saem os raios
    const f = this.fonte.clone().add(pos);
    this.br.add(f.x, f.y, f.z, 22, 2.6, 1.9, 0.9, 0.45 * k);
    this.br.add(f.x, f.y, f.z, 7, 4, 3.4, 2.2, 0.6 * k);
    this.fecha();
  }
}
