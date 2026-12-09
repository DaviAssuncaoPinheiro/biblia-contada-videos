// Elenco no mundo 3D: cada personagem é um cartão (billboard em yaw) com textura desenhada em Canvas2D (toon.ts),
// sombreado pela luz da cena (cardshade.ts). Personagens com o mesmo desenho dividem a textura e viram instâncias de
// um InstancedMesh (450 profetas = algumas dezenas de texturas). Sombras de contato macias por instância.
// Tudo na camada NOINK: a tinta do mundo não contorna os cartões (eles têm a própria tinta).
import * as THREE from "three";
import { Pen, fxBlob } from "./toon";
import { NOINK } from "./ink";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";

export const SU = 0.00216; // metros por unidade de desenho: 1000 unidades = 2,16 m
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
/** resolução do desenho pela distância: [w, h, escala do desenho 600 x 1000] */
const tier = (px: number): [number, number, number] =>
  px > 700 ? [1200, 2000, 2.0] : px > 330 ? [720, 1200, 1.2] : px > 140 ? [360, 600, 0.6] : [180, 300, 0.3];

export type Put = {
  key: string; draw: (p: Pen) => void; x: number; y: number; z: number;
  s?: number;            // escala (1 = adulto)
  flip?: boolean;        // espelha
  blob?: number;         // tamanho da sombra de contato (m); 0 = sem
  roll?: number;         // inclinação no plano do cartão (rad)
  yaw?: number;          // yaw fixo (senão encara a câmera)
  pitch?: number;        // inclinação para trás (rad): cartão deitado (ex.: cabeça no travesseiro)
  cara?: boolean;        // encara a câmera por inteiro (vultos, aparições); sem sombra de contato
};

type Slot = { im: THREE.InstancedMesh; mat: THREE.MeshLambertMaterial; tex: THREE.CanvasTexture; cv: HTMLCanvasElement; key: string; n: number; used: number };

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(0, 0, 0, "YXZ");

export class Elenco {
  root = new THREE.Group();
  private slots = new Map<string, Slot>();
  private free: Slot[] = [];
  private puts: Put[] = [];
  private blobs: THREE.InstancedMesh;
  private blobCol = "";
  private blobTex: THREE.CanvasTexture;
  private frame = 0;
  constructor() {
    const cv = document.createElement("canvas"); cv.width = cv.height = 128;
    this.blobTex = new THREE.CanvasTexture(cv); this.blobTex.generateMipmaps = false; this.blobTex.minFilter = THREE.LinearFilter;
    const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2);
    this.blobs = new THREE.InstancedMesh(g, blobMaterial(this.blobTex), 1200);
    this.blobs.layers.set(NOINK); this.blobs.renderOrder = 0.5; this.blobs.frustumCulled = false; this.blobs.count = 0;
    this.root.add(this.blobs);
  }
  put(p: Put) { this.puts.push(p); }
  private slot(key: string, w: number, h: number, k: number, draw: (p: Pen) => void, cap: number): Slot {
    let s = this.slots.get(key);
    if (s && s.n < cap) { // cresce
      this.root.remove(s.im); s.im.dispose();
      s.im = this.makeIM(s.mat, cap); s.n = cap; this.root.add(s.im);
    }
    if (!s) {
      const fi = this.free.findIndex((x) => x.cv.width === w && x.cv.height === h && x.n >= cap);
      if (fi >= 0) s = this.free.splice(fi, 1)[0];
      else {
        const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
        const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        const mat = cardShade(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide }));
        const n = Math.max(cap, 4);
        s = { im: this.makeIM(mat, n), mat, tex, cv, key, n, used: 0 };
        this.root.add(s.im);
      }
      const g = s.cv.getContext("2d")!;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(k, 0, 0, k, 0, 0);
      draw(new Pen(g));
      s.tex.needsUpdate = true; s.key = key;
      this.slots.set(key, s);
    }
    return s;
  }
  private makeIM(mat: THREE.Material, n: number) {
    const im = new THREE.InstancedMesh(BODY, mat, n);
    im.layers.set(NOINK); im.renderOrder = 1; im.frustumCulled = false; im.receiveShadow = true; im.castShadow = false;
    im.onBeforeRender = () => { CARD_K.uPx.value = 1.0; };
    return im;
  }
  /** monta tudo para este quadro (chame depois de todos os put) */
  flush(cam: THREE.PerspectiveCamera, blobCol: [number, number, number], heightPx: number) {
    this.frame++;
    const groups = new Map<string, { put: Put; d: number; tk: [number, number, number] }[]>();
    const fpx = heightPx / (2 * Math.tan((cam.fov * Math.PI) / 360));
    for (const p of this.puts) {
      const dx = p.x - cam.position.x, dy = p.y + 1 - cam.position.y, dz = p.z - cam.position.z;
      const d = Math.max(0.3, Math.hypot(dx, dy, dz));
      const px = (2.16 * (p.s ?? 1) * fpx) / d; // altura do cartão em px na tela
      const tk = tier(px);
      const k = `${tk[0]}|${p.key}`;
      const l = groups.get(k); const it = { put: p, d, tk };
      if (l) l.push(it); else groups.set(k, [it]);
    }
    for (const [key, s] of this.slots) if (!groups.has(key)) { s.im.count = 0; this.slots.delete(key); this.free.push(s); }
    for (const s of this.free) s.im.count = 0;
    let nb = 0;
    for (const [key, items] of groups) {
      const tk = items[0].tk;
      const s = this.slot(key, tk[0], tk[1], tk[2], items[0].put.draw, items.length);
      items.forEach(({ put: p }, i) => {
        const yaw = p.yaw ?? Math.atan2(cam.position.x - p.x, cam.position.z - p.z);
        if (p.cara) Q.copy(cam.quaternion); else { E.set(p.pitch ?? 0, yaw, p.roll ?? 0); Q.setFromEuler(E); }
        const sc = p.s ?? 1;
        M.compose(P.set(p.x, p.y, p.z), Q, S.set(sc * (p.flip ? -1 : 1), sc, sc));
        s.im.setMatrixAt(i, M);
        if (!p.cara && (p.blob ?? 0.9) > 0 && nb < 1200) {
          const b = (p.blob ?? 0.9) * sc;
          M.compose(P.set(p.x, p.y + 0.015, p.z), Q.identity(), S.set(b * 1.3, 1, b));
          this.blobs.setMatrixAt(nb++, M);
        }
      });
      s.im.count = items.length; s.im.instanceMatrix.needsUpdate = true;
    }
    this.blobs.count = nb; this.blobs.instanceMatrix.needsUpdate = true;
    const bc = blobCol.map((v) => Math.round(Math.min(1, v) * 255).toString(16).padStart(2, "0")).join("");
    if (bc !== this.blobCol) { this.blobCol = bc; fxBlob(new Pen((this.blobTex.image as HTMLCanvasElement).getContext("2d")!), "#" + bc); this.blobTex.needsUpdate = true; }
    this.puts = [];
  }
}
