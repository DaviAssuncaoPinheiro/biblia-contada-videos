// Ep. 2 "O vulto da noite": um único mundo three.js com quatro cenários separados no espaço, posados a cada quadro
// a partir do tempo t (s) da narração:
//   QUARTO (x ≈ 0)      quarto de hoje, madrugada, luar pela janela; a pessoa paralisada e o vulto ao pé da cama
//   ACAMPAMENTO (x ≈ 80) noite no deserto (Jó 4): Elifaz dorme junto da fogueira; o espírito passa
//   CINZAS (x ≈ 160)     dia: Jó no monte de cinzas, Elifaz acusa; o redemoinho (Jó 38:1; 42:7)
//   SILO (x ≈ 240)       noite no santuário: a lâmpada de Deus, o menino Samuel chamado pelo nome (1 Sm 3)
import * as THREE from "three";
import { twoTone } from "../../engine/shade";
import { NOINK } from "../../engine/ink";
import { Elenco } from "../../engine/elenco3d";
import { figura, Pose, Expr, Roupa } from "../../engine/toon";
import { Particulas, chamas, brasas, h, sm } from "../../engine/efeitos";
import { ctex, terra, calcario, madeira, montanha } from "../../engine/pinta";
import { cabecaDeitada, vulto, relogio, Dorme } from "./desenhos";
import { DORME, ELIFAZ, ELIFAZ_DORME, BILDADE, ZOFAR, JO, SAMUEL, SAMUEL_DORME, ELI_DORME } from "./personagens";
import { T, palavra as w } from "./tempos";

// ---------------- layout (m) ----------------
export const CAB_D = new THREE.Vector3(0, 0.6, -1.5);       // pivô (queixo) da cabeça de quem dorme; a cabeça fica ~0,4 m para -z
export const ROSTO_D = new THREE.Vector3(0, 0.76, -1.9);     // centro do rosto
export const VULTO_PE = new THREE.Vector3(0.25, 0, 0.3);     // vulto ao pé da cama
export const JANELA = new THREE.Vector3(-2.05, 1.6, -0.55);
export const RELOGIO = new THREE.Vector3(-1.2, 0.66, -1.98);
export const ACAMP = new THREE.Vector3(80, 0, 0);
export const CAB_E = new THREE.Vector3(79.45, 0.12, 0);      // pivô da cabeça de Elifaz (deitado ao longo de x, cabeça para -x)
export const ROSTO_E = new THREE.Vector3(79.05, 0.28, 0);
export const FOGUEIRA = new THREE.Vector3(81.7, 0, 1.4);
export const JO_P = new THREE.Vector3(160, 0.42, 0);
export const ELIFAZ_P = new THREE.Vector3(162.9, 0, 1.6);
export const BILDADE_P = new THREE.Vector3(163.7, 0, -0.5);
export const ZOFAR_P = new THREE.Vector3(164.4, 0, 1.1);
export const REDEMO = new THREE.Vector3(160, 0, -15);
export const SILO = new THREE.Vector3(240, 0, 0);
export const LAMPADA = new THREE.Vector3(240, 0, -2.2);
export const CAB_S = new THREE.Vector3(241.35, 0.12, 0.7);
export const ROSTO_S = new THREE.Vector3(241.0, 0.24, 0.7);
export const SAMUEL_P = new THREE.Vector3(241.2, 0, 0.75);
export const CAB_ELI = new THREE.Vector3(236.9, 0.12, 1.8);

const lam = (o: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(o), lift);
const rnd = (i: number, k = 0) => h(i, k + 700);
const box = (w: number, hh: number, d: number, m: THREE.Material, x: number, y: number, z: number, sombra = true) => {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m); b.position.set(x, y, z); b.castShadow = sombra; b.receiveShadow = true; return b;
};
/** rocha low-poly deformada */
const rocha = (seed: number, mat: THREE.Material, s = 1) => {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(p, i);
    const k = 0.75 + 0.45 * h(Math.round(v.x * 7 + v.y * 13 + v.z * 17) + seed * 31, 1);
    p.setXYZ(i, v.x * k * 1.2, Math.max(-0.2, v.y * k * 0.7), v.z * k);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.scale.setScalar(s); m.castShadow = m.receiveShadow = true;
  return m;
};
/** cobertor sobre um corpo deitado: caixa subdividida com o volume do corpo (ombros, quadril, pés) ao longo do eixo local z */
const cobertor = (len: number, larg: number, alt: number, mat: THREE.Material) => {
  const g = new THREE.BoxGeometry(larg, 0.06, len, 12, 1, 24);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const u = z / len + 0.5;                                   // 0 = ombros, 1 = pés
    const corpo = alt * (0.75 + 0.25 * Math.cos(u * Math.PI * 2.2)) * (1 - 0.45 * u) * Math.exp(-((x / (larg * 0.32)) ** 2));
    const caimento = Math.abs(x) > larg * 0.42 ? -0.18 * (Math.abs(x) / (larg * 0.5)) : 0;
    p.setXYZ(i, x, y + corpo + caimento, z);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m;
};
const tecido = (base: string, linha: string, quad = 64) => ctex(256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = linha; g.lineWidth = 6; g.globalAlpha = 0.55;
  for (let x = 0; x <= 256; x += quad) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(256, x); g.stroke(); }
  g.globalAlpha = 1;
}, 3);
const listras = (cores: string[]) => ctex(256, 256, (g) => { cores.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, (i * 256) / cores.length, 256, 256 / cores.length + 1); }); }, 1);

export class Mundo {
  root = new THREE.Group();
  sun = new THREE.DirectionalLight("#ffffff", 3);
  elenco = new Elenco();
  fogoP = new Particulas(900, "flame", false);
  brilhoP = new Particulas(2600, "soft", true);
  fumacaP = new Particulas(900, "soft", false);
  poeiraP = new Particulas(3200, "soft", false);
  pedrasP = new Particulas(300, "hard", false);
  relogioMat: THREE.MeshBasicMaterial;
  janelaLuz: THREE.Mesh;

  constructor() {
    const R = this.root;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 200 });
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    R.add(this.sun, this.sun.target);

    // ================= QUARTO =================
    const fora = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), lam({ color: "#4a5a48" }));
    fora.rotation.x = -Math.PI / 2; fora.position.set(-25, -0.02, 0); fora.receiveShadow = true; R.add(fora);
    const piso = lam({ map: (() => { const t = madeira(12); t.repeat.set(6, 3); t.rotation = Math.PI / 2; return t; })() });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.2), piso); chao.rotation.x = -Math.PI / 2; chao.position.set(0, 0.002, 0.1); chao.receiveShadow = true; R.add(chao);
    const parede = lam({ color: "#5a6a8c" }), teto = lam({ color: "#6a7898" }), rodape = lam({ color: "#3a3040" });
    // parede esquerda com a janela (vão z -1.3..0.2, y 1.0..2.2)
    R.add(box(0.12, 2.8, 1.15, parede, -2.08, 1.4, -1.875), box(0.12, 2.8, 2.45, parede, -2.08, 1.4, 1.425),
      box(0.12, 1.0, 1.5, parede, -2.08, 0.5, -0.55), box(0.12, 0.6, 1.5, parede, -2.08, 2.5, -0.55));
    const caixilho = lam({ color: "#d8d2c6" });
    R.add(box(0.16, 0.08, 1.6, caixilho, -2.04, 1.0, -0.55), box(0.16, 0.08, 1.6, caixilho, -2.04, 2.2, -0.55),
      box(0.16, 1.24, 0.08, caixilho, -2.04, 1.6, -1.31), box(0.16, 1.24, 0.08, caixilho, -2.04, 1.6, 0.21), box(0.06, 1.2, 0.05, caixilho, -2.04, 1.6, -0.55, false));
    const cortina = lam({ color: "#34406a" });
    for (const z of [-1.55, 0.45]) { const c = box(0.08, 2.1, 0.42, cortina, -1.92, 1.6, z); R.add(c); }
    // fundo (cabeceira) e frente
    R.add(box(4.3, 2.8, 0.12, parede, 0, 1.4, -2.48), box(4.3, 2.8, 0.12, parede, 0, 1.4, 2.68));
    // parede direita com a porta (vão z 0.8..1.7, até y 2.1)
    R.add(box(0.12, 2.8, 3.25, parede, 2.08, 1.4, -0.825), box(0.12, 2.8, 0.98, parede, 2.08, 1.4, 2.19), box(0.12, 0.7, 0.9, parede, 2.08, 2.45, 1.25));
    const porta = new THREE.Group(); const folha = box(0.05, 2.08, 0.88, lam({ color: "#8a6a4a" }), 0, 1.04, -0.44); porta.add(folha);
    porta.position.set(2.04, 0, 1.69); porta.rotation.y = -0.85; R.add(porta);
    R.add(box(1.4, 2.6, 2.4, lam({ color: "#0d0d18" }), 2.9, 1.3, 1.25)); // corredor escuro
    R.add(box(4.3, 0.1, 5.3, teto, 0, 2.85, 0.1, false));
    for (const [x, z, wd, dp] of [[0, -2.41, 4.1, 0.04], [0, 2.61, 4.1, 0.04], [-2.0, 0.1, 0.04, 5.1], [2.0, 0.1, 0.04, 5.1]] as const) R.add(box(wd, 0.1, dp, rodape, x, 0.05, z, false));
    // tapete
    const tap = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), lam({ map: tecido("#6a4a6a", "#4a2e4a", 42) })); tap.rotation.x = -Math.PI / 2; tap.position.set(0, 0.006, 0.6); tap.receiveShadow = true; R.add(tap);
    // cama: estrutura, colchão, travesseiro, cobertor (corpo), cabeceira
    const mad = lam({ color: "#6a4a32" });
    R.add(box(1.7, 0.28, 2.25, mad, 0, 0.16, -1.25), box(1.7, 1.15, 0.1, mad, 0, 0.58, -2.38));
    R.add(box(1.6, 0.24, 2.1, lam({ color: "#e4e6ee" }), 0, 0.42, -1.25));
    const trav = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), lam({ color: "#dfe4f0" })); trav.scale.set(0.42, 0.09, 0.24); trav.position.set(0, 0.6, -1.95); trav.castShadow = trav.receiveShadow = true; R.add(trav);
    const cob = cobertor(1.55, 1.7, 0.18, lam({ map: tecido("#8a4a5a", "#6a3040", 48) })); cob.position.set(0, 0.56, -0.92); R.add(cob);
    // criado-mudo, abajur, relógio digital, cruz na parede, guarda-roupa, quadro
    R.add(box(0.5, 0.56, 0.42, mad, -1.2, 0.28, -2.05), box(0.08, 0.04, 0.08, mad, -1.32, 0.58, -2.1));
    const abaj = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 10, 1, true), lam({ color: "#d8c8a8" })); abaj.position.set(-1.35, 0.78, -2.12); R.add(abaj);
    R.add(box(0.02, 0.18, 0.02, lam({ color: "#3a3040" }), -1.35, 0.64, -2.12));
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256; relogio(cv.getContext("2d")!);
    const rt = new THREE.CanvasTexture(cv); rt.colorSpace = THREE.SRGBColorSpace;
    R.add(box(0.26, 0.12, 0.1, lam({ color: "#1a1418" }), RELOGIO.x, RELOGIO.y - 0.06, RELOGIO.z - 0.05));
    this.relogioMat = new THREE.MeshBasicMaterial({ map: rt, fog: false });
    const rf = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1), this.relogioMat); rf.position.set(RELOGIO.x, RELOGIO.y - 0.06, RELOGIO.z + 0.002); rf.layers.set(NOINK); R.add(rf);
    R.add(box(0.07, 0.62, 0.04, mad, 0, 1.95, -2.4), box(0.4, 0.07, 0.04, mad, 0, 2.08, -2.4));
    R.add(box(0.62, 2.1, 1.0, lam({ color: "#7a5a40" }), 1.68, 1.05, -1.6));
    R.add(box(0.04, 0.6, 0.8, lam({ color: "#c8b08a" }), 2.0, 1.6, -0.2));
    // luz do luar na janela (vidro brilhante sutil) e casas/árvores lá fora
    this.janelaLuz = new THREE.Mesh(new THREE.PlaneGeometry(1.46, 1.16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.32, 0.6), transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.janelaLuz.rotation.y = Math.PI / 2; this.janelaLuz.position.set(-2.03, 1.6, -0.55); this.janelaLuz.layers.set(NOINK); R.add(this.janelaLuz);
    const casa = lam({ color: "#2a2f48" }), copa = lam({ color: "#1e3328" });
    for (let i = 0; i < 9; i++) { const hh = 3 + 4 * rnd(i, 1); R.add(box(4 + 3 * rnd(i, 2), hh, 4, casa, -14 - 9 * rnd(i, 3), hh / 2, -14 + i * 4, false)); }
    for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 0), copa); c.position.set(-8 - 5 * rnd(i, 5), 3.2, -9 + i * 3.5); c.castShadow = true; R.add(c); R.add(box(0.3, 2.4, 0.3, mad, c.position.x, 1.2, c.position.z)); }

    // ================= DESERTO (acampamento, cinzas, Silo) =================
    const areia = terra(0.25, 7); areia.repeat.set(70, 70);
    const deserto = new THREE.Mesh(new THREE.PlaneGeometry(380, 380), lam({ map: areia }));
    deserto.rotation.x = -Math.PI / 2; deserto.position.set(200, 0, 0); deserto.receiveShadow = true; R.add(deserto);
    const cal = lam({ map: calcario(3) }), mm = lam({ map: montanha(6) });
    for (let i = 0; i < 40; i++) { // morros e cordilheira ao redor de cada cenário
      const cx = [80, 160, 240][i % 3], a = rnd(i, 10) * Math.PI * 2, d = 120 + rnd(i, 11) * 90;
      const m = new THREE.Mesh(new THREE.ConeGeometry(40 + 40 * rnd(i, 12), 20 + 35 * rnd(i, 13), 7), mm);
      m.position.set(cx + Math.cos(a) * d, 0, Math.sin(a) * d); m.rotation.y = rnd(i, 14) * 3; R.add(m);
    }
    for (let i = 0; i < 30; i++) {
      const cx = [80, 160, 240][i % 3], a = rnd(i, 20) * Math.PI * 2, d = 22 + rnd(i, 21) * 30;
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), cal); m.position.set(cx + Math.cos(a) * d, -1.2, Math.sin(a) * d);
      m.scale.set(8 + 10 * rnd(i, 22), 2 + 3 * rnd(i, 23), 6 + 8 * rnd(i, 24)); m.receiveShadow = true; R.add(m);
    }
    const secos = lam({ color: "#8a7a50" });
    for (let i = 0; i < 120; i++) {
      const cx = [80, 160, 240][i % 3], x = cx + (rnd(i, 30) - 0.5) * 50, z = (rnd(i, 31) - 0.5) * 44;
      if (Math.abs(x - cx) < 7 && Math.abs(z) < 6) continue;
      const r = rocha(i, cal, 0.3 + rnd(i, 32) * 1.1); r.position.set(x, 0, z); r.rotation.y = rnd(i, 33) * 6; R.add(r);
      if (i % 3 === 0) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4 + 0.3 * rnd(i, 34), 0), secos); b.position.set(x + 1.2, 0.3, z + 0.8); b.castShadow = true; R.add(b); }
    }

    // ---- ACAMPAMENTO de Elifaz: tenda de pelo de cabra, esteira, fogueira ----
    const tenda = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.3, 4, 1), lam({ map: listras(["#3a2a24", "#2a1e1a", "#4a3a2e", "#2a1e1a"]) }));
    tenda.rotation.y = Math.PI / 4; tenda.scale.set(1.3, 1, 0.75); tenda.position.set(80.4, 1.15, -3.4); tenda.castShadow = tenda.receiveShadow = true; R.add(tenda);
    for (const dx of [-2.6, 2.6]) R.add(box(0.08, 1.6, 0.08, mad, 80.4 + dx, 0.8, -2.1));
    const esteira = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.0), lam({ map: listras(["#a8432e", "#d8b070", "#a8432e", "#5e3a24", "#d8b070"]) }));
    esteira.rotation.x = -Math.PI / 2; esteira.rotation.z = Math.PI / 2; esteira.position.set(80.0, 0.012, 0); esteira.receiveShadow = true; R.add(esteira);
    const rolo = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.7, 10), lam({ color: "#c8b48e" })); rolo.rotation.x = Math.PI / 2; rolo.position.set(78.95, 0.13, 0); R.add(rolo);
    const cobE = cobertor(1.5, 0.95, 0.2, lam({ map: listras(["#6a4a3a", "#7a5a44", "#5a3e30"]) })); cobE.rotation.y = Math.PI / 2; cobE.position.set(80.3, 0.04, 0); R.add(cobE);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const r = rocha(500 + i, cal, 0.16); r.position.set(FOGUEIRA.x + Math.cos(a) * 0.42, 0.04, FOGUEIRA.z + Math.sin(a) * 0.42); R.add(r); }
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 6), lam({ color: "#3a2418" })); c.rotation.z = Math.PI / 2; c.rotation.y = (i / 4) * Math.PI; c.position.set(FOGUEIRA.x, 0.08, FOGUEIRA.z); R.add(c); }
    R.add(box(0.5, 0.5, 0.5, lam({ color: "#9a7a52" }), 82.8, 0.25, -1.6), box(0.4, 0.35, 0.4, lam({ color: "#b8945e" }), 83.3, 0.18, -1.0)); // fardos

    // ---- CINZAS: monte de cinzas, cacos, ruínas da casa ----
    const cinza = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), lam({ color: "#8f8a86" })); cinza.scale.set(2.3, 0.5, 2.0); cinza.position.set(160, -0.08, 0); cinza.receiveShadow = true; R.add(cinza);
    const barro = lam({ color: "#b0643a" });
    for (let i = 0; i < 18; i++) { const c = box(0.18 + 0.1 * rnd(i, 40), 0.02, 0.12, barro, 160 + (rnd(i, 41) - 0.5) * 3.6, 0.12 + 0.2 * rnd(i, 44), (rnd(i, 42) - 0.5) * 3.2); c.rotation.set(rnd(i, 43) - 0.5, rnd(i, 45) * 3, 0.3); R.add(c); }
    for (let i = 0; i < 10; i++) { const hh = 0.6 + 2.2 * rnd(i, 50); R.add(box(1.4 + rnd(i, 51), hh, 0.5, cal, 154 + i * 1.5 + (rnd(i, 52) - 0.5), hh / 2, -5.5 - (i % 3) * 0.4)); }
    for (let i = 0; i < 8; i++) { const b = box(0.6, 0.4, 0.5, cal, 155 + 1.6 * i, 0.2, -3.6 + (rnd(i, 53) - 0.5)); b.rotation.y = rnd(i, 54) * 2; R.add(b); }

    // ---- SILO: pátio de cortinas de linho, tenda do encontro, lâmpada de ouro ----
    const pedra = calcario(9); pedra.repeat.set(4, 4);
    const pateo = new THREE.Mesh(new THREE.PlaneGeometry(14, 11), lam({ map: pedra })); pateo.rotation.x = -Math.PI / 2; pateo.position.set(240, 0.008, -0.5); pateo.receiveShadow = true; R.add(pateo);
    const linho = lam({ color: "#e8e0cc" }), poste = lam({ color: "#6a4a32" });
    for (let i = 0; i <= 7; i++) for (const z of [-6, 5]) { R.add(box(0.12, 2.4, 0.12, poste, 233 + i * 2, 1.2, z)); if (i < 7) R.add(box(1.9, 2.1, 0.03, linho, 234 + i * 2, 1.15, z)); }
    for (let i = 0; i <= 5; i++) for (const x of [233, 247]) { R.add(box(0.12, 2.4, 0.12, poste, x, 1.2, -6 + i * 2.2)); if (i < 5) R.add(box(0.03, 2.1, 2.1, linho, x, 1.15, -4.9 + i * 2.2)); }
    R.add(box(6, 3.2, 3.6, lam({ map: listras(["#5a2a3a", "#2a3a6a", "#5a2a3a", "#6a1e2a"]) }), 240, 1.6, -8.2));
    const ouro = lam({ color: "#E9B949" });
    R.add(box(0.5, 0.08, 0.5, ouro, LAMPADA.x, 0.04, LAMPADA.z));
    const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.25, 8), ouro); haste.position.set(LAMPADA.x, 0.66, LAMPADA.z); haste.castShadow = true; R.add(haste);
    for (const r of [0.16, 0.3, 0.44]) { const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 6, 24, Math.PI), ouro); a.rotation.z = Math.PI; a.position.set(LAMPADA.x, 1.28, LAMPADA.z); a.castShadow = true; R.add(a); }
    const esteiraS = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.85), lam({ map: listras(["#d8c8a0", "#b8a070", "#d8c8a0"]) }));
    esteiraS.rotation.x = -Math.PI / 2; esteiraS.rotation.z = Math.PI / 2; esteiraS.position.set(241.8, 0.014, 0.7); R.add(esteiraS);
    const rolS = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.6, 10), lam({ color: "#efe8dc" })); rolS.rotation.x = Math.PI / 2; rolS.position.set(240.9, 0.11, 0.7); R.add(rolS);
    const cobS = cobertor(1.1, 0.75, 0.14, lam({ map: listras(["#5b7bb5", "#4f6fa8", "#3f5a90"]) })); cobS.rotation.y = Math.PI / 2; cobS.position.set(242.05, 0.03, 0.7); cobS.name = "cobS"; R.add(cobS);
    const cobEli = cobertor(1.4, 0.9, 0.2, lam({ map: listras(["#5b4a8a", "#4b3a7a"]) })); cobEli.rotation.y = Math.PI / 2; cobEli.position.set(237.75, 0.03, 1.8); R.add(cobEli);
    R.add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.7, 10), lam({ color: "#d8c8a0" })).translateX(236.5).translateY(0.13).translateZ(1.8).rotateX(Math.PI / 2));

    R.add(this.elenco.root, this.fogoP.mesh, this.brilhoP.mesh, this.fumacaP.mesh, this.poeiraP.mesh, this.pedrasP.mesh);
  }

  /** posa tudo para o tempo t (s). cam = câmera já posicionada. */
  update(t: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, lightCanvas: number) {
    const E = this.elenco, L = lightCanvas;
    const W = (a: number, b: number) => t >= a && t < b;
    const camR = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    const face = (p: THREE.Vector3, q: THREE.Vector3): -1 | 0 | 1 => { const d = q.clone().sub(p).dot(camR); return Math.abs(d) < 0.3 ? 0 : d > 0 ? 1 : -1; };
    const fig = (key: string, o: Roupa, p: THREE.Vector3, pose: Pose, expr: Expr, facing: -1 | 0 | 1, seed: number, blink = 0, s = 1, dx = 0, dz = 0) =>
      E.put({ key: `${key}|${pose}|${expr}|${facing}|${blink}|${L}`, x: p.x + dx, y: p.y, z: p.z + dz, s,
        draw: (pen) => figura(pen, o, { pose, expr, facing, seed, blink, light: L }) });
    const cab = (key: string, o: Dorme, p: THREE.Vector3, yaw: number, expr: Expr, look: number, blink: number, arrepio = 0, tremor = 0, s = 0.7, pitch = -1.2) => {
      const lk = Math.round(look * 4) / 4, ar = Math.round(arrepio * 6) / 6;
      const j = tremor > 0 ? Math.sin(t * 61) * 0.012 * tremor : 0;
      E.put({ key: `cab|${key}|${expr}|${lk}|${blink}|${ar}|${L}`, x: p.x + j * Math.cos(yaw), y: p.y, z: p.z - j * Math.sin(yaw), s, yaw, pitch, blob: 0,
        draw: (pen) => cabecaDeitada(pen, o, expr, lk, blink, L, ar, 0) });
    };
    const blinkAt = (i: number) => { const per = 0.6 + 1.8 * rnd(i, 91), ph = (t + rnd(i, 92) * 3) % per; return ph < 0.067 ? 1 : ph < 0.1 ? 0.5 : 0; };
    /** olhos correndo de um lado para o outro (pânico) */
    const corre = (k = 1) => Math.max(-1, Math.min(1, Math.round(Math.sin(t * 5.3) * 1.6) / 1.2)) * k;
    const vultoPut = (p: THREE.Vector3, inclina: number, desfaz: number, s = 1.12) =>
      E.put({ key: `vulto|${Math.round(inclina * 8)}|${Math.round(desfaz * 10)}`, x: p.x, y: p.y, z: p.z, s, blob: 0.7, draw: (pen) => vulto(pen, Math.round(inclina * 8) / 8, Math.round(desfaz * 10) / 10) });

    // ---- luz: o "sol" segue o alvo da câmera (sombra nítida perto da ação) ----
    const tgt = new THREE.Vector3(); cam.getWorldDirection(tgt); tgt.multiplyScalar(4).add(cam.position); tgt.y = 0;
    this.sun.position.copy(tgt).addScaledVector(sunDir, 60); this.sun.target.position.copy(tgt);

    const fz = this.fogoP, br = this.brilhoP, fu = this.fumacaP, po = this.poeiraP, pd = this.pedrasP;
    fz.begin(); br.begin(); fu.begin(); po.begin(); pd.begin();

    // ================= QUARTO =================
    const quarto1 = t < T.C3 + 4.0, quarto2 = t >= T.C10;
    if (quarto1 || quarto2) {
      // quem dorme
      let ex: Expr = "neutral", look = 0, bl = 1;
      if (quarto1) { if (t > 0.28) { ex = "shock"; look = corre(); bl = 0; } }
      else {
        const tJ = w("C11", "Jesus");
        if (t < w("C10", "não")) { ex = "shock"; look = corre(); bl = 0; }
        else if (t < w("C10", "Porque")) { ex = "stern"; look = 0; bl = blinkAt(3); }
        else if (t < w("C11", "chama")) { ex = "relief_open"; bl = 0; }
        else if (t < tJ + 0.5) { ex = "whistle"; bl = 0; }
        else { ex = "smile_closed"; bl = 0; }
      }
      cab("d", DORME, CAB_D, 0, ex, look, bl, 0, quarto1 && t > 5.9 && t < 9.4 ? 1 : 0);
      // vulto: ao pé da cama; no C10 chega perto e se debruça; desfaz-se na luz
      const tP = w("C10", "Porque");
      let vp = VULTO_PE.clone(), inc = 0, des = 0;
      if (quarto2) {
        const u = sm(T.C10 + 0.6, w("C10", "paralisar") + 0.4, t);
        vp = VULTO_PE.clone().lerp(new THREE.Vector3(0.95, 0, -0.95), u); inc = u * 0.9;
        des = sm(tP + 0.25, tP + 1.7, t);
      }
      const vOn = quarto1 ? t < T.C3 + 4.0 : des < 0.98;
      if (vOn) {
        vultoPut(vp, inc, des);
        // aura de fumaça escura (também dá massa ao vulto visto de cima)
        for (let i = 0; i < 46; i++) {
          const life = 2.4 + 1.6 * h(i, 11), ph = (t / life + h(i, 12)) % 1, a = h(i, 13) * Math.PI * 2, rr = 0.15 + 0.35 * h(i, 14);
          const fuga = des * (2.5 + 3 * h(i, 15));
          fu.add(vp.x + Math.cos(a) * rr + fuga * 0.8, 0.4 + 1.9 * h(i, 16) + ph * 0.5 + fuga * 0.4, vp.z + Math.sin(a) * rr + fuga * 0.5,
            0.35 + 0.5 * h(i, 17) + des * 1.2, 0.04, 0.03, 0.07, 0.55 * Math.sin(ph * Math.PI) * (1 - des * 0.8));
        }
      }
      // luz entrando: brilho dourado no quarto (nenhuma condenação)
      const burst = quarto2 ? sm(tP - 0.05, tP + 0.4, t) * (1 - 0.6 * sm(tP + 2.5, tP + 5, t)) : 0;
      if (burst > 0.01) for (let i = 0; i < 260; i++) {
        const ph = (t * 0.18 + h(i, 21)) % 1;
        br.add(-2 + ph * 4.2 + 0.3 * Math.sin(t + i), 0.3 + 2.4 * h(i, 22), -2.3 + 4.6 * h(i, 23), 0.03 + 0.05 * h(i, 24), 3.2, 2.4, 1.2, 0.85 * burst * Math.sin(ph * Math.PI));
      }
      if (des > 0.01 && des < 0.99) for (let i = 0; i < 160; i++) { // faíscas onde o vulto se desfaz
        const u = (des * 1.4 + h(i, 31) * 0.5) % 1, a = h(i, 32) * Math.PI * 2;
        br.add(vp.x + Math.cos(a) * u * 1.6, 0.6 + 1.8 * h(i, 33) + u * 0.6, vp.z + Math.sin(a) * u * 1.6, 0.04 + 0.05 * h(i, 34), 3.6, 2.6, 1.2, (1 - u) * 0.9);
      }
      // relógio pulsando
      this.relogioMat.color.setScalar(t > T.C11 ? 0.35 : 1.4 + 0.25 * Math.sin(t * 6.283));
      (this.janelaLuz.material as THREE.MeshBasicMaterial).opacity = quarto2 ? 0.12 + 0.6 * burst + 0.25 * sm(T.C11, T.C11 + 4, t) : 0.12;
      const jc: [number, number, number] = quarto2 && t > tP ? [1.4, 1.0, 0.55] : [0.25, 0.32, 0.6];
      (this.janelaLuz.material as THREE.MeshBasicMaterial).color.setRGB(jc[0], jc[1], jc[2]);
      // poeira no feixe de luar
      for (let i = 0; i < 90; i++) {
        const ph = (t * 0.03 + h(i, 41)) % 1;
        br.add(-1.9 + 2.2 * h(i, 42), 0.6 + 1.6 * ph, -1.2 + 1.5 * h(i, 43), 0.012, quarto2 && t > tP ? 1.6 : 0.9, quarto2 && t > tP ? 1.3 : 1.0, quarto2 && t > tP ? 0.8 : 1.4, 0.35 * Math.sin(ph * Math.PI));
      }
    }

    // ================= ACAMPAMENTO (C3 fim – C7 meio) =================
    if (t >= T.C3 + 3.0 && t < w("C7", "Uma") + 0.2) {
      const tEsp = w("C4", "espanto"), tTre = w("C4", "tremor"), tCab = w("C5", "cabelos"), tVul = w("C5", "vulto");
      let ex: Expr = "neutral", bl = 1, look = 0;
      if (t >= tEsp - 0.1) { ex = "shock"; bl = 0; look = t < tVul ? corre(0.8) : -0.3; }
      if (t >= T.C6) { ex = "nervous"; look = -0.5; }
      const tremor = W(tTre, T.C5) ? 1 : 0;
      const arrepio = sm(tCab, tCab + 0.6, t);
      cab("e", ELIFAZ_DORME, CAB_E, Math.PI / 2 - 0.55, ex, look, bl, arrepio, tremor, 0.7, -1.0);
      // fogueira baixa
      const fc = FOGUEIRA.clone().setY(0.06), vento = W(T.C5, T.C5 + 3.2) ? 0.35 : 1;
      chamas(fz, t, fc, 0.85 * vento, 0.3, 0.95 * vento, 220, 3);
      brasas(br, t, fc, 0.5, 0.4, 2.2, 40, 9);
      for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + h(i, 51)) % 1; br.add(fc.x + (h(i, 52) - 0.5) * 0.5, 0.3 + ph * 0.8, fc.z + (h(i, 53) - 0.5) * 0.5, 1.4 + 0.9 * h(i, 54), 0.9, 0.4, 0.1, 0.09 * Math.sin(ph * Math.PI) * vento); }
      // o espírito passa (da direita para a esquerda), para diante dos olhos, se debruça; poeira do tremor
      const tPassa = T.C5, tPara = w("C5", "parou");
      const u = sm(tPassa - 0.2, tPara, t);
      const vp = new THREE.Vector3(82.7, 0, 1.6).lerp(new THREE.Vector3(79.35, 0, 0.75), u);
      const inc = sm(tPara, tPara + 1.2, t) * 0.85;
      if (t >= tPassa - 0.2) {
        vultoPut(vp, inc, 0, 1.18);
        for (let i = 0; i < 60; i++) { // rastro de fumaça
          const life = 1.6 + h(i, 61), ph = (t / life + h(i, 62)) % 1;
          fu.add(vp.x + ph * 1.6 * (1 - u * 0.7) + (h(i, 63) - 0.5) * 0.5, 0.3 + 2.0 * h(i, 64), vp.z + (h(i, 65) - 0.5) * 0.6, 0.4 + 0.7 * ph, 0.05, 0.04, 0.08, 0.5 * (1 - ph));
        }
      }
      if (tremor) for (let i = 0; i < 80; i++) { const ph = (t * 1.3 + h(i, 71)) % 1; po.add(79 + 3 * h(i, 72), 0.05 + 0.4 * ph, -1 + 2 * h(i, 73), 0.15 + 0.2 * h(i, 74), 0.5, 0.45, 0.4, 0.25 * (1 - ph)); }
    }

    // ================= CINZAS / REDEMOINHO (C7 – C8) =================
    if (t >= w("C7", "Uma") - 0.2 && t < T.C9) {
      const tR = w("C8", "aparece"), tCai = w("C8", "Elifaz") + 0.3;
      const medo = t >= tR, caido = t >= tCai;
      fig("jo", JO, JO_P, medo ? "olhaCima" : "ajoelha", medo ? (t > w("C8", "vocês") ? "relief" : "shock") : "pained", medo ? 0 : 1, 81, medo ? 0 : blinkAt(4));
      const acusa = t < T.C8;
      fig("elifaz", ELIFAZ, ELIFAZ_P, caido ? "prostrado" : acusa ? "aponta" : medo ? "bracosCima" : "pe", acusa ? "stern" : medo ? "shock" : "nervous", caido ? 1 : face(ELIFAZ_P, JO_P), 82, 0);
      fig("bildade", BILDADE, BILDADE_P, caido && t > tCai + 0.25 ? "prostrado" : medo ? "olhaCima" : "pe", medo ? "shock" : "stern", caido ? 1 : face(BILDADE_P, JO_P), 83, blinkAt(5));
      fig("zofar", ZOFAR, ZOFAR_P, caido && t > tCai + 0.45 ? "prostrado" : medo ? "olhaCima" : "pe", medo ? "shock" : "stern", caido ? 1 : face(ZOFAR_P, JO_P), 84, blinkAt(6));
      // cinza caindo dos ombros de Jó
      for (let i = 0; i < 30; i++) { const ph = (t * 0.5 + h(i, 81)) % 1; po.add(JO_P.x + (h(i, 82) - 0.5) * 1.2, 1.6 - ph * 1.5, JO_P.z + (h(i, 83) - 0.5) * 0.8, 0.05 + 0.05 * h(i, 84), 0.7, 0.68, 0.66, 0.6 * (1 - ph)); }
      // o redemoinho: funil de poeira girando, luz por dentro, detritos; desce das nuvens em tR
      const k = sm(tR - 0.5, tR + 0.5, t);
      if (k > 0) {
        const Hh = 46, topo = Hh * (1 - k);
        for (let i = 0; i < 2600; i++) {
          const u = h(i, 101) ** 0.7, y = u * Hh;
          if (y < topo) continue;
          const r = 1.0 + 11 * u ** 1.6 + (h(i, 102) - 0.5) * 1.2, a = h(i, 103) * 6.283 + t * (3.2 - 2.2 * u);
          const c = 0.42 + 0.2 * h(i, 104);
          po.add(REDEMO.x + Math.cos(a) * r, y, REDEMO.z + Math.sin(a) * r, 1.4 + 3.6 * u + 1.5 * h(i, 105), c, c * 0.92, c * 0.84, 0.34 * (0.6 + 0.4 * h(i, 106)), 0, 0, 0, a);
        }
        for (let i = 0; i < 700; i++) { // luz dentro do funil
          const u = h(i, 111), y = u * Hh * 0.95;
          if (y < topo) continue;
          const r = (0.4 + 6 * u ** 1.6) * h(i, 112), a = h(i, 113) * 6.283 + t * 3;
          br.add(REDEMO.x + Math.cos(a) * r, y, REDEMO.z + Math.sin(a) * r, 1.2 + 3 * u, 2.6, 2.2, 1.5, 0.12 * k);
        }
        for (let i = 0; i < 260; i++) { // pedras e cacos girando perto do chão
          const u = h(i, 121), y = 0.3 + u * 8, r = 2 + 4 * u + 1.5 * h(i, 122), a = h(i, 123) * 6.283 + t * (4 - 2 * u);
          if (y < topo) continue;
          pd.add(REDEMO.x + Math.cos(a) * r, y, REDEMO.z + Math.sin(a) * r, 0.12 + 0.25 * h(i, 124), 0.25, 0.22, 0.2, 1);
        }
        // vento varrendo a cena: poeira rasteira em direção ao funil
        for (let i = 0; i < 260; i++) {
          const ph = (t * 0.7 + h(i, 131)) % 1;
          po.add(170 - ph * 16 + (h(i, 132) - 0.5) * 2, 0.15 + 1.5 * h(i, 133) * ph, 6 - ph * 16 + (h(i, 134) - 0.5) * 12, 0.5 + 1.2 * h(i, 135), 0.55, 0.5, 0.44, 0.22 * k * Math.sin(ph * Math.PI));
        }
      }
    }

    // ================= SILO (C9) =================
    if (t >= T.C9 - 0.2 && t < T.C10) {
      const tNome = w("C9", "Ele"), tS1 = w("C9", "Samuel", 2), tS2 = w("C9", "Samuel", 3);
      const acordado = t >= tS1 - 0.05, sentado = t >= tS1 + 0.55;
      if (!sentado) cab("s", SAMUEL_DORME, CAB_S, Math.PI / 2 - 0.55, acordado ? "smile" : "neutral", acordado ? -0.6 : 0, acordado ? 0 : 1, 0, 0, 0.55, -1.0);
      else fig("samuel", SAMUEL, SAMUEL_P, t > tS2 + 0.5 ? "ora" : "ajoelha", t > tS2 ? "smile_closed" : "smile", face(SAMUEL_P, LAMPADA), 91, 0, 0.74);
      cab("eli", ELI_DORME, CAB_ELI, Math.PI / 2 - 0.55, "neutral", 0, 1, 0, 0, 0.7, -1.0);
      // as sete chamas da lâmpada; o brilho cresce quando Deus chama
      const chama = 1 + 1.4 * sm(tNome, tNome + 0.6, t) * (1 - 0.4 * sm(T.C9 + 11, T.C10, t)) + 0.6 * (Math.exp(-Math.abs(t - tS1) * 3) + Math.exp(-Math.abs(t - tS2) * 3));
      for (let k = -3; k <= 3; k++) {
        const r = [0.44, 0.3, 0.16, 0, 0.16, 0.3, 0.44][k + 3], c = new THREE.Vector3(LAMPADA.x + Math.sign(k) * r, 1.32, LAMPADA.z);
        chamas(fz, t + k, c, 0.5 * Math.min(1.4, chama), 0.03, 0.16, 18, 20 + k);
        br.add(c.x, c.y + 0.08, c.z, 0.5 * chama, 1.0, 0.55, 0.16, 0.18);
      }
      for (let i = 0; i < 40; i++) { const ph = (t * 0.3 + h(i, 141)) % 1, a = h(i, 142) * 6.283, rr = 0.4 + 2.2 * h(i, 143); br.add(LAMPADA.x + Math.cos(a) * rr, 0.5 + 2.2 * ph, LAMPADA.z + Math.sin(a) * rr, 0.03, 2.4, 1.7, 0.7, 0.6 * Math.sin(ph * Math.PI) * (chama - 0.6)); }
    }

    fz.end(); br.end(); fu.end(); po.end(); pd.end();
  }
}
