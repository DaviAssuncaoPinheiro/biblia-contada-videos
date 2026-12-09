// Monte Carmelo (1 Reis 18): um único mundo three.js posado a cada quadro a partir do tempo t (s) da narração.
// Layout (m): altar de Baal em ALT_B, altar de Elias em ALT_E, ídolo, Acabe no fundo, profetas (450) à esquerda,
// povo em arco ao fundo e à direita, mar a leste (+x), cordilheira ao redor.
import * as THREE from "three";
import { twoTone } from "../../engine/shade";
import { NOINK } from "../../engine/ink";
import { Elenco } from "../../engine/elenco3d";
import { figura, boi, idolo, zzz, balaoViagem, Pose, Expr, Roupa } from "../../engine/toon";
import { Particulas, ColunaFogo, ChamaCards, chamas, brasas, explosao, fumaca, jatoAgua, vapor, chuva, pingos, poeira, h, sm } from "../../engine/efeitos";
import { terra, calcario, pedraAltar, madeira, montanha, mar } from "../../engine/pinta";
import { ELIAS, baal, povo, ACABE } from "./personagens";
import { T } from "./tempos";

export const ALT_B = new THREE.Vector3(-7, 0, 0);
export const ALT_E = new THREE.Vector3(6, 0, 0);
export const IDOLO = new THREE.Vector3(-11.5, 0, -3.8);
export const ACABE_P = new THREE.Vector3(0.5, 0.6, -15);
export const ELIAS_P = new THREE.Vector3(8.6, 0, 1.4);
export const VALA_R = 2.15;

const lam = (o: THREE.MeshLambertMaterialParameters, lift = 1) => twoTone(new THREE.MeshLambertMaterial(o), lift);
const rnd = (i: number, k = 0) => h(i, k + 400);

/** rocha low-poly deformada */
const rocha = (seed: number, mat: THREE.Material, s = 1) => {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(p, i);
    const k = 0.75 + 0.45 * h(Math.round(v.x * 7 + v.y * 13 + v.z * 17) + seed * 31, 1);
    p.setXYZ(i, v.x * k * 1.2, Math.max(-0.2, v.y * k * 0.7), v.z * k);
  }
  const ng = g; ng.computeVertexNormals();
  const m = new THREE.Mesh(ng, mat); m.scale.setScalar(s); m.castShadow = m.receiveShadow = true;
  return m;
};
/** pedra talhada irregular: caixa chanfrada com cantos deslocados */
const pedraTalhada = (seed: number, w: number, hh: number, d: number) => {
  const g = new THREE.BoxGeometry(w, hh, d, 2, 1, 2);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = Math.round(x * 50) * 7 + Math.round(y * 50) * 13 + Math.round(z * 50) * 17 + seed * 29;
    const cx = Math.abs(x) > w * 0.45 && Math.abs(z) > d * 0.45 ? 0.82 : 1; // chanfra os cantos verticais
    p.setXYZ(i, x * cx * (0.94 + 0.12 * h(k, 1)), y * (0.9 + 0.2 * h(k, 2)), z * cx * (0.94 + 0.12 * h(k, 3)));
  }
  g.computeVertexNormals();
  return g;
};
/** tufo de capim seco: lâminas finas em leque */
const capim = (seed: number, mat: THREE.Material) => {
  const g = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.45 + 0.35 * rnd(seed, i), 3), mat);
    const a = (i / 7) * Math.PI * 2;
    b.position.set(Math.cos(a) * 0.06, 0.2, Math.sin(a) * 0.06); b.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(b);
  }
  return g;
};
/** arbusto seco: galhos + tufos */
const arbusto = (seed: number, mats: THREE.Material[], s = 1) => {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + 0.2 * rnd(seed, i), 0), mats[(seed + i) % mats.length]);
    b.position.set((rnd(seed, i + 10) - 0.5) * 0.9, 0.3 + rnd(seed, i + 20) * 0.45, (rnd(seed, i + 30) - 0.5) * 0.9);
    b.castShadow = true; g.add(b);
  }
  g.scale.setScalar(s); return g;
};
const oliveira = (seed: number, tronco: THREE.Material, copa: THREE.Material, s = 1) => {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 2.2, 6), tronco); t.position.y = 1.1; t.rotation.z = (rnd(seed, 1) - 0.5) * 0.4; t.castShadow = true; g.add(t);
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9 + 0.4 * rnd(seed, i), 0), copa);
    b.position.set((rnd(seed, i + 5) - 0.5) * 1.8, 2.4 + rnd(seed, i + 9) * 0.8, (rnd(seed, i + 13) - 0.5) * 1.6); b.scale.y = 0.7; b.castShadow = true; g.add(b);
  }
  g.scale.setScalar(s); return g;
};

type Membro = { p: THREE.Vector3; v: number; i: number };

export class Mundo {
  root = new THREE.Group();
  sun = new THREE.DirectionalLight("#ffffff", 3);
  elenco = new Elenco();
  fogoP = new Particulas(3200, "flame", false);
  glowP = new Particulas(400, "soft", true);
  brilhoP = new Particulas(1400, "soft", true);
  fumacaP = new Particulas(500, "soft", false);
  aguaP = new Particulas(1400, "hard", false);
  chuvaP = new Particulas(3200, "risco", false);
  coluna = new ColunaFogo(1.7, 80);
  linguas = new ChamaCards(12);
  // altar de Elias
  pedrasE: THREE.Mesh[] = [];
  lenhaE = new THREE.Group();
  lenhaB = new THREE.Group();
  valaSeg: THREE.Mesh[] = [];
  aguaSeg: THREE.Mesh[] = [];
  aguaMat: THREE.MeshLambertMaterial;
  pedraMatE: THREE.MeshLambertMaterial;
  chaoMat: THREE.MeshLambertMaterial;
  terraSeca: THREE.Texture; terraNormal: THREE.Texture;
  onda: THREE.Mesh;
  profetas: Membro[] = [];
  dancam: Membro[] = [];
  gente: Membro[] = [];
  jarros: Membro[] = [];

  constructor() {
    const R = this.root;
    // sol (único que projeta sombra)
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 200 });
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.03;
    R.add(this.sun, this.sun.target);
    // chão
    this.terraSeca = terra(1, 3); this.terraNormal = terra(0.35, 1);
    this.terraSeca.repeat.set(60, 60); this.terraNormal.repeat.set(60, 60);
    this.chaoMat = lam({ map: this.terraNormal });
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(700, 700, 1, 1), this.chaoMat);
    chao.rotation.x = -Math.PI / 2; chao.position.x = -230; chao.receiveShadow = true; R.add(chao);
    // ondulações suaves do platô
    const morroMat = lam({ map: calcario(8) });
    for (let i = 0; i < 26; i++) {
      const a = rnd(i, 1) * Math.PI * 2, d = 45 + rnd(i, 2) * 70;
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), morroMat);
      m.position.set(Math.min(95, Math.cos(a) * d), -1.2, Math.sin(a) * d - 10); m.scale.set(10 + 14 * rnd(i, 3), 3 + 4 * rnd(i, 4), 8 + 10 * rnd(i, 5));
      m.receiveShadow = true; R.add(m);
    }
    // cordilheira ao longe (exceto a leste, onde fica o mar)
    const mm = lam({ map: montanha() });
    for (let i = 0; i < 22; i++) {
      const a = Math.PI * (0.62 + 1.3 * (i / 21)) + (rnd(i, 6) - 0.5) * 0.1, d = 260 + rnd(i, 7) * 160;
      const m = new THREE.Mesh(new THREE.ConeGeometry(60 + 50 * rnd(i, 8), 40 + 50 * rnd(i, 9), 7), mm);
      m.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); m.rotation.y = rnd(i, 10) * 3; R.add(m);
    }
    // mar Mediterrâneo a leste, abaixo do platô
    const marM = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), lam({ map: mar() }));
    marM.rotation.x = -Math.PI / 2; marM.position.set(820, -45, 0); R.add(marM);
    const borda = new THREE.Mesh(new THREE.BoxGeometry(6, 50, 700), lam({ map: calcario(4) })); borda.position.set(118, -24, 0); R.add(borda);
    // rochas e arbustos espalhados (longe da ação)
    const cal = lam({ map: calcario(2) });
    const secos = [lam({ color: "#9a8a58" }), lam({ color: "#7f7a4a" }), lam({ color: "#b09a66" })];
    const tronco = lam({ color: "#6b5038" }), copa = lam({ color: "#7f8f5e" });
    for (let i = 0; i < 140; i++) {
      const x = (rnd(i, 11) - 0.5) * 140, z = (rnd(i, 12) - 0.5) * 120 - 10;
      if (Math.abs(x) < 16 && z > -12 && z < 10) continue; // área da ação
      if (x < -14 && x > -46 && z > -28 && z < 8) continue; // profetas
      const r = rocha(i, cal, 0.4 + rnd(i, 13) * 1.4); r.position.set(x, 0, z); r.rotation.y = rnd(i, 14) * 6; R.add(r);
    }
    for (let i = 0; i < 90; i++) {
      const x = (rnd(i, 21) - 0.5) * 150, z = (rnd(i, 22) - 0.5) * 130 - 10;
      if (Math.abs(x) < 14 && z > -12 && z < 12) continue;
      const b = arbusto(i, secos, 0.7 + rnd(i, 23)); b.position.set(x, 0, z); R.add(b);
    }
    for (let i = 0; i < 18; i++) {
      const a = rnd(i, 31) * Math.PI * 2, d = 34 + rnd(i, 32) * 40;
      const o = oliveira(i, tronco, copa, 1 + rnd(i, 33) * 0.6); o.position.set(Math.cos(a) * d, 0, Math.sin(a) * d - 8); R.add(o);
    }
    // primeiro plano próximo da ação (rochas e arbustos de enquadramento)
    for (const [x, z, s] of [[12.5, 5.5, 0.9], [-1.5, 6.5, 0.7], [14, -3, 1.1], [-3.5, -5, 0.6], [3, 8, 0.6], [11, 9, 0.8]] as const) {
      const r = rocha(Math.round(x * 10 + z), cal, s); r.position.set(x, 0, z); R.add(r);
    }
    for (const [x, z] of [[1.5, 4.5], [10.5, 7.2], [-12, 5], [16, 2]] as const) { const b = arbusto(Math.round(x * 3 + z), secos, 0.9); b.position.set(x, 0, z); R.add(b); }

    // capim seco e pedrinhas perto da ação (textura de chão como na referência)
    const capimM = lam({ color: "#c9a95c" }), pedrinhaM = lam({ color: "#cdbb95" });
    for (let i = 0; i < 260; i++) {
      const x = -24 + rnd(i, 111) * 46, z = -14 + rnd(i, 112) * 26;
      if (Math.hypot(x - ALT_E.x, z - ALT_E.z) < 3.2 || Math.hypot(x - ALT_B.x, z - ALT_B.z) < 5) continue;
      if (i % 3) { const c = capim(i, capimM); c.position.set(x, 0, z); c.scale.setScalar(0.8 + 0.8 * rnd(i, 113)); R.add(c); }
      else { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08 + 0.12 * rnd(i, 114), 0), pedrinhaM); r.position.set(x, 0.04, z); r.scale.y = 0.6; r.rotation.y = rnd(i, 115) * 6; R.add(r); }
    }
    // ---- altar de Baal: pedras empilhadas + lenha ----
    const pa = lam({ map: pedraAltar(5) });
    for (let i = 0; i < 9; i++) {
      const r = rocha(70 + i, pa, 0.55 + 0.1 * rnd(i, 41));
      r.position.set(ALT_B.x + ((i % 3) - 1) * 0.75, 0.25 + Math.floor(i / 3) * 0.3, ALT_B.z + ((Math.floor(i / 3) % 2) - 0.5) * 0.5);
      R.add(r);
    }
    const mad = lam({ map: madeira() });
    const toras = (g: THREE.Group) => {
      for (let i = 0; i < 6; i++) {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 1.9, 7), mad);
        c.rotation.z = Math.PI / 2; c.rotation.y = (i < 3 ? 0 : Math.PI / 2) + (rnd(i, 51) - 0.5) * 0.2;
        c.position.set(i < 3 ? 0 : (i - 4) * 0.28, (i < 3 ? 0 : 0.22), i < 3 ? (i - 1) * 0.28 : 0); c.castShadow = true; g.add(c);
      }
    };
    toras(this.lenhaB); this.lenhaB.position.set(ALT_B.x, 1.0, ALT_B.z); R.add(this.lenhaB);
    // ---- ídolo: pedestal 3D (o ídolo é cartão) ----
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 0.9, 8), pa); ped.position.set(IDOLO.x, 0.45, IDOLO.z); ped.castShadow = true; R.add(ped);
    // ---- palanque de Acabe: rocha plana + toldo roxo ----
    const pal = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.6, 9), cal); pal.position.set(ACABE_P.x, 0.3, ACABE_P.z); pal.receiveShadow = pal.castShadow = true; R.add(pal);
    const poste = lam({ color: "#5e3a24" }), toldo = lam({ color: "#6b3b8f" });
    for (const [dx, dz] of [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.2, 6), poste); p.position.set(ACABE_P.x + dx, 2.2, ACABE_P.z + dz); p.castShadow = true; R.add(p); }
    // tenda real: telhado em pirâmide roxa + faixa dourada pendente
    const tt = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.7, 4, 1), toldo); tt.rotation.y = Math.PI / 4; tt.scale.set(1, 1, 0.8); tt.position.set(ACABE_P.x, 4.65, ACABE_P.z); tt.castShadow = true; R.add(tt);
    const faixa = new THREE.Mesh(new THREE.CylinderGeometry(3.4 * 0.72, 3.4 * 0.72, 0.45, 4, 1, true), lam({ color: "#e9b949" })); faixa.rotation.y = Math.PI / 4; faixa.scale.set(1, 1, 0.8); faixa.position.set(ACABE_P.x, 3.6, ACABE_P.z); R.add(faixa);

    // ---- altar de Elias: 12 pedras (aparecem uma a uma), lenha, vala ----
    this.pedraMatE = lam({ map: pedraAltar(9) });
    // 12 pedras talhadas distintas: anel de 6 embaixo, 4 no meio, 2 em cima
    const camadas = [[6, 0.78, 0.2], [4, 0.42, 0.58], [2, 0.2, 0.94]] as const;
    for (let i = 0; i < 12; i++) {
      const lay = i < 6 ? 0 : i < 10 ? 1 : 2, k = i - [0, 6, 10][lay], [n, rad, y] = camadas[lay];
      const a = (k / n) * Math.PI * 2 + lay * 0.4;
      const r = new THREE.Mesh(pedraTalhada(i, 0.62 + 0.12 * rnd(i, 81), 0.38, 0.5 + 0.1 * rnd(i, 82)), this.pedraMatE);
      r.castShadow = r.receiveShadow = true; r.rotation.y = -a + (rnd(i, 83) - 0.5) * 0.3; r.rotation.z = (rnd(i, 84) - 0.5) * 0.08;
      r.position.set(ALT_E.x + Math.cos(a) * rad, y, ALT_E.z + Math.sin(a) * rad);
      r.userData.base = r.position.clone(); r.userData.s = r.scale.x;
      this.pedrasE.push(r); R.add(r);
    }
    toras(this.lenhaE); this.lenhaE.position.set(ALT_E.x, 1.24, ALT_E.z); R.add(this.lenhaE);
    const valaMat = lam({ color: "#6b4a2e" });
    this.aguaMat = new THREE.MeshLambertMaterial({ color: "#3f8fcf", transparent: true, opacity: 0.9 });
    twoTone(this.aguaMat);
    const N = 24;
    for (let i = 0; i < N; i++) {
      const s = new THREE.Mesh(new THREE.RingGeometry(VALA_R - 0.32, VALA_R + 0.32, 3, 1, (i / N) * Math.PI * 2, (Math.PI * 2) / N + 0.01), valaMat);
      s.rotation.x = -Math.PI / 2; s.position.set(ALT_E.x, 0.012, ALT_E.z); s.receiveShadow = true; this.valaSeg.push(s); R.add(s);
      const w = new THREE.Mesh(new THREE.RingGeometry(VALA_R - 0.26, VALA_R + 0.26, 3, 1, (i / N) * Math.PI * 2, (Math.PI * 2) / N + 0.01), this.aguaMat);
      w.rotation.x = -Math.PI / 2; w.position.set(ALT_E.x, 0.02, ALT_E.z); w.layers.set(NOINK); this.aguaSeg.push(w); R.add(w);
    }
    // onda de choque no chão (impacto do fogo)
    this.onda = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 64), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2, 0.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.onda.rotation.x = -Math.PI / 2; this.onda.layers.set(NOINK); R.add(this.onda);
    // efeitos
    this.coluna.mesh.position.copy(ALT_E);
    R.add(this.elenco.root, this.fogoP.mesh, this.glowP.mesh, this.brilhoP.mesh, this.fumacaP.mesh, this.aguaP.mesh, this.chuvaP.mesh, this.coluna.mesh, this.linguas.root);

    // ---- multidões ----
    let k = 0;
    for (let row = 0; row < 18; row++) for (let col = 0; col < 25; col++) { // 450 profetas
      const x = -16 - col * 1.15 - (row % 2) * 0.55 + (rnd(k, 61) - 0.5) * 0.4, z = 6 - row * 1.6 + (rnd(k, 62) - 0.5) * 0.5;
      this.profetas.push({ p: new THREE.Vector3(x, 0, z), v: k % 6, i: k }); k++;
    }
    for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r = 2.6 + (i % 3) * 0.8; this.dancam.push({ p: new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r), v: i % 6, i: 1000 + i }); }
    k = 0;
    for (let ring = 0; ring < 5; ring++) for (let j = 0; j < 30 + ring * 4; j++) { // povo em arco ao fundo
      const a = -Math.PI * 0.86 + (j / (29 + ring * 4)) * Math.PI * 0.72 + (rnd(k, 71) - 0.5) * 0.03, r = 17 + ring * 1.7 + (rnd(k, 72) - 0.5) * 0.6;
      const x = Math.cos(a) * r + 3, z = Math.sin(a) * r * 0.75 - 4;
      if (x < -12) continue;
      this.gente.push({ p: new THREE.Vector3(x, 0, z), v: k % 8, i: k }); k++;
    }
    for (let ring = 0; ring < 3; ring++) for (let j = 0; j < 9; j++) { // flanco direito
      this.gente.push({ p: new THREE.Vector3(15 + ring * 1.6 + (rnd(k, 73) - 0.5) * 0.5, 0, -6 + j * 1.5 + (rnd(k, 74) - 0.5) * 0.5), v: k % 8, i: k }); k++;
    }
    for (let j = 0; j < 4; j++) { const a = [0.35, Math.PI - 0.35, Math.PI + 0.35, -0.35][j]; this.jarros.push({ p: new THREE.Vector3(ALT_E.x + Math.cos(a) * 1.55, 0, ALT_E.z + Math.sin(a) * 1.55), v: [0, 2, 5, 7][j], i: 5000 + j }); }
  }

  /** posa tudo para o tempo t (s). cam = câmera já posicionada. */
  update(t: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, lightCanvas: number) {
    const E = this.elenco, L = lightCanvas;
    const camR = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    /** -1/0/1: para que lado da tela o personagem em p olha se mira o alvo q */
    const face = (p: THREE.Vector3, q: THREE.Vector3): -1 | 0 | 1 => { const d = q.clone().sub(p).dot(camR); return Math.abs(d) < 0.3 ? 0 : d > 0 ? 1 : -1; };
    const fig = (key: string, o: Roupa, p: THREE.Vector3, pose: Pose, expr: Expr, facing: -1 | 0 | 1, seed: number, kk = 0, blink = 0, y = 0, s = 1, blob = 0.9) =>
      E.put({ key: `${key}|${pose}|${expr}|${facing}|${Math.round(kk * 8)}|${blink}|${L}`, x: p.x, y: p.y + y, z: p.z, s, blob,
        draw: (pen) => figura(pen, o, { pose, expr, facing, seed, k: kk, blink, light: L }) });
    const blinkAt = (i: number) => { const per = 0.5 + 1.8 * rnd(i, 91), ph = (t + rnd(i, 92) * 3) % per; return ph < 0.067 ? 1 : ph < 0.1 ? 0.5 : 0; };

    // ---- luz: sol segue o alvo da câmera ----
    const tgt = new THREE.Vector3(); cam.getWorldDirection(tgt); tgt.multiplyScalar(12).add(cam.position); tgt.y = 0;
    this.sun.position.copy(tgt).addScaledVector(sunDir, 80); this.sun.target.position.copy(tgt);

    // ---- chão: seca severa nos planos do C2 ----
    const seca = t >= T.C2 && t < T.C2 + 3.6;
    const map = seca ? this.terraSeca : this.terraNormal;
    if (this.chaoMat.map !== map) { this.chaoMat.map = map; this.chaoMat.needsUpdate = true; }
    const molhado = sm(T.C13 + 3.6, T.C13 + 6, t);
    this.chaoMat.color.setScalar(1 - 0.28 * molhado);

    // ---- altar de Elias: pedras, vala, água, queima ----
    const a8 = T.C8, tPed = (i: number) => a8 + 0.15 + i * 0.2; // 12 pedras em ~2,4 s
    const queimaPedra = sm(T.C11 + 3.0, T.C11 + 4.4, t), po = sm(T.C11 + 4.0, T.C11 + 5.2, t);
    this.pedrasE.forEach((r, i) => {
      const u = t < a8 ? 1 : sm(tPed(i), tPed(i) + 0.22, t);
      const base = r.userData.base as THREE.Vector3;
      r.visible = t < a8 - 1 ? false : u > 0.001;
      if (t < a8 - 1 && t > T.C1 + 3.2 && t < T.C2) r.visible = true; // gancho: altar já pronto (flash-forward)
      if (t < T.C1 + 3.2) r.visible = false;
      if (t >= T.C3 && t < a8) r.visible = false; // C3–C7: altar de Elias ainda não existe (só o de Baal e o lugar vazio)
      if (t >= T.C3 && t < T.C4 + 0) r.visible = true; // "dois altares": mostra os dois
      r.position.set(base.x, base.y + (1 - u) * 2.5 - po * base.y * 0.9, base.z);
      r.scale.setScalar(r.userData.s * (1 - 0.55 * queimaPedra) * (1 - 0.35 * po));
    });
    const wet = sm(T.C8 + 8.3, T.C8 + 12.5, t) * (1 - sm(T.C11 + 1, T.C11 + 3, t));
    const burnt = sm(T.C10 + 0.4, T.C11 + 3, t);
    this.pedraMatE.color.setRGB(1 - 0.3 * wet - 0.65 * burnt, 1 - 0.25 * wet - 0.68 * burnt, 1 - 0.12 * wet - 0.7 * burnt);
    const lenhaE = (t >= T.C1 + 3.2 && t < T.C2) || (t >= T.C3 && t < T.C4) || t >= a8 + 2.6;
    this.lenhaE.visible = lenhaE && t < T.C11 + 2.6;
    this.lenhaE.scale.setScalar(1 - 0.6 * sm(T.C11 + 1.8, T.C11 + 2.6, t));
    const cavaU = t < T.C8 + 2.7 ? 0 : sm(T.C8 + 2.7, T.C8 + 4.6, t);
    const valaOn = (t >= T.C1 + 3.2 && t < T.C2) || t >= T.C8 + 2.7;
    this.valaSeg.forEach((s, i) => { s.visible = valaOn && (t < T.C8 || i / 24 < cavaU); });
    const nivel = t < T.C2 ? 0.6 : sm(T.C8 + 8.0, T.C8 + 14.2, t) * (1 - sm(T.C11 + 5.1, T.C11 + 7.4, t));
    this.aguaSeg.forEach((w) => { w.visible = valaOn && nivel > 0.01; w.position.y = -0.04 + 0.07 * nivel; });
    this.aguaMat.opacity = 0.35 + 0.6 * nivel;

    // ---- personagens ----
    const P = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    // Elias
    let eP: Pose = "pe", eX: Expr = "stern", eFace: -1 | 0 | 1 = face(ELIAS_P, ALT_E), ek = 0, eY = 0;
    const W = (a: number, b: number) => t >= a && t < b;
    if (W(T.C1 + 3.2, T.C2)) { eP = "aponta"; eX = "stern"; }
    else if (W(T.C2 + 6.8, T.C3)) { eP = "cajadoAlto"; eX = "stern"; }
    else if (W(T.C3, T.C3 + 5.9)) { eP = "pe"; eX = "neutral"; eFace = face(ELIAS_P, P(0, 0, -15)); }
    else if (W(T.C3 + 5.9, T.C4)) { eP = "olhaCima"; eX = "stern"; eFace = face(ELIAS_P, P(0, 0, -15)); }
    else if (W(T.C5, T.C6)) { eP = "zomba"; eX = t > T.C5 + 3.4 ? "laugh" : "smile"; eFace = face(ELIAS_P, ALT_B); }
    else if (W(T.C6, T.C7)) { eP = "pe"; eX = "neutral"; eFace = face(ELIAS_P, ALT_B); }
    else if (W(T.C7, T.C8)) { eP = "pe"; eX = "stern"; eFace = face(ELIAS_P, P(0, 0, -15)); }
    else if (W(T.C8, T.C8 + 2.7)) { eP = "pe"; eX = "neutral"; }
    else if (W(T.C8 + 2.7, T.C8 + 4.8)) { eP = "cava"; eX = "neutral"; }
    else if (W(T.C8 + 4.8, T.C8 + 9.8)) { eP = "aponta"; eX = "stern"; }
    else if (W(T.C8 + 9.8, T.C9)) { eP = "pe"; eX = "neutral"; }
    else if (W(T.C9, T.C10 - 0.2)) { eP = "ora"; eX = t > T.C9 + 3.4 ? "neutral" : "neutral"; eFace = face(ELIAS_P, ALT_E); }
    else if (W(T.C10 - 0.2, T.C12)) { eP = "bracosCima"; eX = t < T.C10 + 1.5 ? "shock" : "relief"; }
    else if (W(T.C12, T.C13)) { eP = "bracosCima"; eX = "smile_closed"; }
    else if (W(T.C13, T.C14)) { eP = "olhaCima"; eX = "smile"; }
    else if (t >= T.C14) { eP = "pe"; eX = t > T.C14 + 3 ? "smile" : "neutral"; eFace = 0; }
    const eBlink = eP === "ora" && t > T.C9 + 3.3 ? 1 : blinkAt(1);
    fig("elias", ELIAS, ELIAS_P, eP, eX, eFace, 3, ek, eBlink, eY, 1.0);
    // Acabe (+ dois guardas)
    fig("acabe", ACABE, ACABE_P, "pe", t >= T.C10 ? "shock" : t >= T.C4 && t < T.C7 ? "smile" : "stern", 0, 6, 0, blinkAt(2), 0, 1.04);
    // ídolo de Baal (cartão) + gags do C5
    E.put({ key: `idolo|${L}`, x: IDOLO.x, y: 0.85, z: IDOLO.z, s: 1.6, blob: 0, draw: (pen) => idolo(pen, L) });
    if (W(T.C5 + 3.3, T.C5 + 5.3)) E.put({ key: "balao", x: IDOLO.x + 1.5, y: 3.0, z: IDOLO.z, s: 0.9, blob: 0, draw: (pen) => { pen.g.scale(1.2, 2.5); balaoViagem(pen); } });
    if (W(T.C5 + 5.3, T.C6 + 1)) { const z = Math.min(1, (t - T.C5 - 5.3) / 0.9); E.put({ key: `zzz|${Math.round(z * 10)}`, x: IDOLO.x + 1.1, y: 2.9, z: IDOLO.z, s: 0.8, blob: 0, draw: (pen) => { pen.g.scale(1.5, 2.5); zzz(pen, z); } }); }
    // bois sobre os altares (o de Elias some ao queimar)
    const boiE = lenhaE && t < T.C11 + 0.6;
    if (t >= T.C3 + 3.2 || (t >= T.C1 + 3.2 && t < T.C2)) {
      E.put({ key: `boi|${L}`, x: ALT_B.x, y: 1.25, z: ALT_B.z, s: 0.9, blob: 0, draw: (pen) => boi(pen, 1, L) });
      if (boiE) E.put({ key: `boiE|${L}`, x: ALT_E.x, y: 1.48, z: ALT_E.z, s: 0.9, blob: 0, flip: true, draw: (pen) => boi(pen, 2, L) });
    }
    // profetas de Baal: massa + roda de dança ao redor do altar
    const frenesi = W(T.C4, T.C4 + 8.1) || W(T.C6, T.C6 + 2.4) || W(T.C1, T.C1 + 3.6);
    const pulando = W(T.C4 + 5.5, T.C4 + 8.1);
    const exausto = W(T.C6 + 2.4, T.C8);
    const atonito = t >= T.C10;
    for (const m of this.profetas) {
      let pose: Pose = "pe", ex: Expr = "neutral", y = 0;
      if (frenesi) { pose = (m.i % 3 === 0) ? "bracosCima" : "grita"; ex = m.i % 2 ? "laugh" : "shock"; }
      if (exausto) { pose = "pe"; ex = "nervous"; }
      if (atonito) { pose = m.i % 4 === 0 ? "prostrado" : "pe"; ex = "shock"; }
      if (W(T.C4 + 8.1, T.C5)) { pose = "pe"; ex = "neutral"; }
      const ph = frenesi ? Math.floor((t * 4 + rnd(m.i, 93) * 4)) % 2 : 0;
      const fc = face(m.p, ALT_B);
      fig(`baal${m.v}`, baal(m.v), m.p, pose, ex, fc, 10 + m.v, ph * 0.5, 0, y, 1.0, 0.8);
    }
    const ang0 = W(T.C4, T.C4 + 8.1) ? (t - T.C4) * 0.35 : 0;
    for (const m of this.dancam) {
      const dancando = W(T.C1, T.C2) || W(T.C4, T.C5) || W(T.C6, T.C8);
      const a = Math.atan2(m.p.z, m.p.x) + ang0, r = m.p.length();
      const j = m.i - 1000; // fora da dança: grupo à esquerda, atrás do altar (libera a vista dos bois)
      const p = dancando ? P(ALT_B.x + Math.cos(a) * r, 0, ALT_B.z + Math.sin(a) * r)
        : P(ALT_B.x - 3.2 - (j % 6) * 0.95 - (rnd(j, 98) - 0.5) * 0.3, 0, ALT_B.z - 1.2 - Math.floor(j / 6) * 0.95);
      let pose: Pose = "pe", ex: Expr = "neutral", y = 0, kk = 0;
      if (W(T.C1, T.C1 + 3.6) || W(T.C4, T.C4 + 3.1)) { pose = "anda"; kk = ((t * 2 + rnd(m.i, 94)) % 1); ex = "laugh"; }
      if (W(T.C4 + 3.1, T.C4 + 5.5) || W(T.C6, T.C6 + 2.4)) { pose = "grita"; ex = m.i % 2 ? "laugh" : "shock"; kk = Math.floor(t * 5 + m.i) % 2; }
      if (pulando) { const u = ((t * 1.7 + rnd(m.i, 95)) % 1); y = Math.sin(u * Math.PI) * 0.75; pose = "pula"; kk = Math.sin(u * Math.PI); ex = "shock"; }
      if (W(T.C4 + 8.1, T.C5 + 0)) { pose = "pe"; ex = "nervous"; }
      if (exausto) { pose = "pe"; ex = "nervous"; }
      if (t >= T.C10) { pose = t > T.C12 + 0.5 + rnd(m.i, 96) ? "prostrado" : "pe"; ex = "shock"; }
      fig(`dança${m.v}`, baal(m.v), p, pose, ex, face(p, ALT_B), 20 + m.v, Math.round(kk * 8) / 8, blinkAt(m.i), y, 1.0);
    }
    // povo: olha, se assusta com o fogo, se prostra no C12
    for (const m of this.gente) {
      let pose: Pose = "pe", ex: Expr = "neutral";
      const tPros = T.C12 + 0.4 + Math.abs(m.p.x - ALT_E.x) * 0.03 + rnd(m.i, 97) * 0.35;
      if (W(T.C3 + 5.9, T.C4)) { pose = m.i % 3 ? "olhaCima" : "pe"; ex = "nervous"; }
      if (W(T.C4, T.C7) && m.i % 5 === 0) ex = "nervous";
      if (W(T.C7, T.C8)) ex = m.i % 2 ? "nervous" : "neutral";
      if (W(T.C10, T.C12)) { pose = m.i % 2 ? "olhaCima" : "bracosCima"; ex = "shock"; }
      if (t >= tPros && t < T.C13 + 1.5) { pose = "prostrado"; ex = "neutral"; }
      if (t >= T.C13 + 1.5) { pose = m.i % 3 === 0 ? "bracosCima" : "olhaCima"; ex = m.i % 2 ? "relief" : "smile_closed"; }
      fig(`povo${m.v}`, povo(m.v), m.p, pose, ex, face(m.p, ALT_E), 40 + m.v, 0, 0, 0, 1.0, 0.8);
    }
    // carregadores de jarro: 3 despejos (C8)
    if (W(T.C8 + 5.2, T.C9)) {
      const pours = [T.C8 + 8.2, T.C8 + 9.95, T.C8 + 11.3];
      this.jarros.forEach((m, j) => {
        let kk = 0;
        for (const p0 of pours) kk = Math.max(kk, sm(p0 + j * 0.08, p0 + 0.3 + j * 0.08, t) * (1 - sm(p0 + 0.95, p0 + 1.25, t)));
        fig(`jarro${m.v}`, povo(m.v), m.p, kk > 0.02 ? "derrama" : "jarro", "neutral", face(m.p, ALT_E), 60 + j, Math.round(kk * 8) / 8, blinkAt(m.i));
      });
    }
    // gancho: um homem do povo despeja água no altar já pronto
    const hookPour = sm(T.C1 + 5.3, T.C1 + 5.6, t) * (1 - sm(T.C2 - 0.1, T.C2, t));
    if (W(T.C1 + 3.2, T.C2)) fig("hookjarro", povo(2), this.jarros[1].p, hookPour > 0.02 ? "derrama" : "jarro", "neutral", face(this.jarros[1].p, ALT_E), 61, Math.round(hookPour * 8) / 8);

    // ---- efeitos ----
    const fz = this.fogoP, br = this.brilhoP, fu = this.fumacaP, ag = this.aguaP, ch = this.chuvaP;
    fz.begin(); this.glowP.begin(); br.begin(); fu.begin(); ag.begin(); ch.begin();
    // água: jatos dos jarros
    const top = new THREE.Vector3(ALT_E.x, 1.45, ALT_E.z);
    if (W(T.C8 + 5.2, T.C9)) {
      const pours = [T.C8 + 8.2, T.C8 + 9.95, T.C8 + 11.3];
      this.jarros.forEach((m, j) => {
        let I = 0;
        for (const p0 of pours) I = Math.max(I, sm(p0 + 0.25 + j * 0.08, p0 + 0.4, t) * (1 - sm(p0 + 0.9, p0 + 1.2, t)));
        const a = m.p.clone().lerp(ALT_E, 0.32); a.y = 1.85;
        jatoAgua(ag, t, a, top.clone().add(new THREE.Vector3((rnd(j, 1) - 0.5) * 0.5, 0, (rnd(j, 2) - 0.5) * 0.5)), I, j * 17, 120);
      });
    }
    if (hookPour > 0.02) { const a = this.jarros[1].p.clone().lerp(ALT_E, 0.32); a.y = 1.85; jatoAgua(ag, t, a, top, hookPour, 5, 160); }
    // vapor quando o fogo seca a vala
    vapor(fu, t, new THREE.Vector3(ALT_E.x, 0, ALT_E.z), VALA_R, Math.max(0.25 * sm(T.FOGO_IMPACTO, T.FOGO_IMPACTO + 0.6, t) * (1 - sm(T.C10 + 1.5, T.C10 + 2.5, t)), sm(T.C11 + 4.6, T.C11 + 5.6, t) * (1 - sm(T.C12 + 2, T.C12 + 4, t))), 120);
    vapor(fu, t, new THREE.Vector3(ALT_E.x, 0.8, ALT_E.z), 0.6, sm(T.C11 + 4.5, T.C11 + 5.5, t) * (1 - sm(T.C12 + 1, T.C12 + 3, t)), 60, 77);
    // fogo do céu
    const tImp = T.FOGO_IMPACTO, tDesce = tImp - 0.55;
    const kc = sm(tDesce, tImp, t), fadeC = 1 - sm(tImp + 1.2, tImp + 2.4, t);
    this.coluna.set(t, kc, t < tDesce ? 0 : fadeC);
    const fogoI = t < tImp ? 0 : Math.min(1, (t - tImp) * 4) * (1 - 0.2 * sm(T.C12, T.C13, t)) * (1 - sm(T.C13 + 2, T.C13 + 5, t));
    const c = new THREE.Vector3(ALT_E.x, 0.4, ALT_E.z);
    chamas(fz, t, c, fogoI, 1.2 + 0.7 * (1 - sm(tImp, tImp + 2, t)), 3.4 + 3.5 * (1 - sm(tImp, tImp + 2.5, t)), 700);
    this.linguas.set(t, cam.position, new THREE.Vector3(ALT_E.x, 0.9 - 0.6 * sm(T.C11 + 3, T.C11 + 5, t), ALT_E.z), fogoI, 1.3, 3.4 + 2.4 * (1 - sm(tImp, tImp + 2.5, t)));
    chamas(fz, t * 1.3, c.clone().setY(0.05), fogoI * sm(T.C11 + 4.8, T.C11 + 6, t) * 0.9, VALA_R + 0.2, 1.4, 600, 99); // fogo lambe a vala
    brasas(br, t, c, fogoI, 2.5, 11, 300);
    if (fogoI > 0) for (let i = 0; i < 24; i++) { const ph = (t * 0.7 + h(i, 300)) % 1; this.glowP.add(c.x + (h(i, 301) - 0.5) * 2.4, c.y + 0.8 + ph * 4.5, c.z + (h(i, 302) - 0.5) * 2.4, 1.6 + 1.2 * h(i, 303), 0.9, 0.38, 0.08, 0.1 * fogoI * Math.sin(ph * Math.PI)); }
    explosao(br, t - tImp, c, 420);
    fumaca(fu, t, c, fogoI * 0.8);
    // brilho da coluna descendo (pontos HDR na ponta)
    if (kc > 0 && fadeC > 0) for (let i = 0; i < 160; i++) {
      const y = 80 * (1 - kc) + h(i, 5) * 8, a = h(i, 6) * 6.28, r = 1 + h(i, 7) * 2.5;
      br.add(ALT_E.x + Math.cos(a) * r, Math.max(0.5, y), ALT_E.z + Math.sin(a) * r, 0.12 + 0.2 * h(i, 8), 5, 2.8, 0.9, 0.9 * fadeC);
    }
    const ou = t - tImp;
    this.onda.visible = ou > 0 && ou < 1.2;
    if (this.onda.visible) { const s = 1 + ou * 16; this.onda.scale.setScalar(s); this.onda.position.set(ALT_E.x, 0.05, ALT_E.z); (this.onda.material as THREE.MeshBasicMaterial).opacity = (1 - ou / 1.2) ** 2; }
    // chuva e poeira
    chuva(ch, t, cam.position, sm(T.C13 + 3.4, T.C13 + 4.6, t), 1200, cam.getWorldDirection(new THREE.Vector3()));
    pingos(ag, t, cam.position, sm(T.C13 + 3.8, T.C13 + 5, t), 380);
    poeira(fu, t, cam.position, (t < T.C9 ? 1 : 0) * (W(T.C2, T.C2 + 3.6) ? 2.2 : 0.8));

    fz.end(); this.glowP.end(); br.end(); fu.end(); ag.end(); ch.end();
  }
  /** luz do fogo: 0..1 (o preset "fogo" usa o altar como sol) */
  fogoLuz(t: number) { return t < T.FOGO_IMPACTO - 0.5 ? 0 : sm(T.FOGO_IMPACTO - 0.5, T.FOGO_IMPACTO, t); }
}
