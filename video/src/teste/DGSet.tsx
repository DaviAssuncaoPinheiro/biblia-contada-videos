// Teste do cenário do ep. 3 (Vale de Elá): vistas de 1 s cada + efeitos em tempos conhecidos. Vertical 1080x1920.
// Personagens aqui são STAND-INS (figurinos dos ep. 1 e soldados provisórios) até o agente de personagens terminar.
import React from "react";
import * as THREE from "three";
import { Episodio, EpDef, PlanoEp } from "../engine/Episodio";
import { pushK, dolly, V3, Shot } from "../engine/camera";
import { figura, Roupa } from "../engine/toon";
import { ACABE } from "../episodios/01-elias-carmelo/personagens";
import {
  MundoElah, LUZ_ELA, GOLIAS_P, DAVI_P, PEDRAS, TENDA_SAUL, altura, desenhaSoldado, soldadoFilisteuStandIn,
} from "../episodios/03-davi-golias/mundo";

// STAND-IN: Davi e Saul provisórios
const DAVI_SI: Roupa = { robe: "#d9c4a0", cinto: "#7a5434", pele: "#f2cfa8", cabelo: { cor: "#7a4a2a" } };
const GOLIAS_SI: Roupa = { ...soldadoFilisteuStandIn(2), porte: "forte" };

const TESTA = new THREE.Vector3(GOLIAS_P.x, 2.45, GOLIAS_P.z);
const T_PEDRA = [6.1, 6.75] as const, T_PEDRA2 = [7.12, 7.4] as const, T_QUEDA = 8.1;

const criaMundo = () => {
  const m = new MundoElah();
  m.roteiro = (t, w) => {
    const E = w.elenco, L = w.light;
    const camR = new THREE.Vector3(1, 0, 0).applyQuaternion(w.cam.quaternion);
    const face = (dx: number): -1 | 0 | 1 => (Math.abs(dx * camR.x) < 0.25 ? 0 : dx * camR.x > 0 ? 1 : -1);
    w.exercitos(t, { recuam: t > 1 && t < 2 ? (t - 1) : 0, fogem: Math.max(0, (t - 8.4) / 1.5), comemoram: t > 9 ? 1 : 0 });
    // Davi: corre no plano (b), parado nos outros
    const corre = t >= 2 && t < 3;
    const dPos = (tt: number) => new THREE.Vector3(DAVI_P.x + (corre ? (tt - 2) * 5.5 : 0), 0, DAVI_P.z);
    const dp = dPos(t);
    if (!(t >= 3 && t < 5)) E.put({ key: `davi|${corre ? Math.round(((t * 2.6) % 1) * 8) : "p"}|${face(1)}|${L}`, x: dp.x, y: 0, z: dp.z, s: 0.92,
      draw: (pen) => figura(pen, DAVI_SI, { pose: corre ? "anda" : t >= 5 && t < 6 ? "olhaCima" : "pe", expr: "stern", facing: face(1), seed: 5, light: L, k: corre ? Math.round(((t * 2.6) % 1) * 8) / 8 : 0 }) });
    if (corre) { w.poeiraPassos(t, dPos, 1); w.velocidade(t, 0.7); }
    // Golias (s = 1.6) cai em T_QUEDA
    const caiu = t >= T_QUEDA;
    E.put({ key: `golias|${caiu ? "c" : "p"}|${face(-1)}|${L}`, x: GOLIAS_P.x - (caiu ? 1.6 : 0), y: 0, z: GOLIAS_P.z, s: 1.6, blob: 1.1,
      draw: (pen) => desenhaSoldado(pen, GOLIAS_SI, caiu ? "prostrado" : "pe", caiu ? "dazed" : "grin", caiu ? -1 : face(-1), L, 0, true, caiu ? "nada" : "lanca", !caiu) });
    // Saul em frente à tenda
    if (t >= 4 && t < 5) {
      E.put({ key: `saul|${L}`, x: TENDA_SAUL.x - 0.3, y: TENDA_SAUL.y, z: TENDA_SAUL.z - 1.0, s: 1.08, draw: (pen) => figura(pen, ACABE, { pose: "aponta", expr: "stern", facing: 1, seed: 6, light: L }) });
      E.put({ key: `davi2|${L}`, x: TENDA_SAUL.x + 0.6, y: TENDA_SAUL.y, z: TENDA_SAUL.z + 1.0, s: 0.92, draw: (pen) => figura(pen, DAVI_SI, { pose: "pe", expr: "neutral", facing: -1, seed: 5, light: L }) });
    }
    // efeitos
    w.luzDivina(t, t >= 5 && t < 6 ? Math.min(1, (t - 5) * 3) : 0);
    w.pedra(T_PEDRA[0], T_PEDRA[1], new THREE.Vector3(-5.6, 2.3, 0.1), TESTA);
    w.pedra(T_PEDRA2[0], T_PEDRA2[1], new THREE.Vector3(-5.6, 2.3, 0.1), TESTA);
    w.impacto(T_PEDRA2[1], TESTA);
    w.queda(T_QUEDA, new THREE.Vector3(GOLIAS_P.x - 1.6, 0, GOLIAS_P.z));
  };
  return m;
};

const push = (pos: V3, look: V3, fov: number, rate = 0.002, roll = 0) => (f: number, f0: number): Shot => dolly(pos, look, pushK(f, f0, rate), { fov, roll });
const yA = (x: number, z: number, dy: number) => altura(x, z) + dy;
const ts = TENDA_SAUL;
const PLANOS: PlanoEp[] = [
  { nome: "a: geral do alto do morro de Israel", t: 0, cinf: 0, s: push([-47.5, yA(-47.5, -10, 3.6), -10], [22, 2.0, 4], 50, 0.0012) },
  { nome: "a2: do vale, o exército de Israel na crista", t: 1, cinf: 4, s: push([-12, 1.5, 13], [-38, 7.5, -3], 42, 0.0015) },
  { nome: "b: arena, nível dos olhos, do lado de Davi", t: 2, cinf: 6, foco: [6, 2, 0], s: push([-9.5, 1.35, 2.2], [6, 2.3, 0], 40, 0.002) },
  { nome: "c: riacho, as 5 pedras", t: 3, cinf: 8, foco: [PEDRAS[0].x, PEDRAS[0].y, PEDRAS[0].z], s: push([-5.7, 1.25, 3.7], [-7.9, -0.3, 1.1], 40, 0.002) },
  { nome: "d: tenda de Saul", t: 4, cinf: 10, foco: [ts.x, ts.y + 1.4, ts.z], s: push([ts.x + 5.2, ts.y + 1.55, ts.z + 4.2], [ts.x - 1.2, ts.y + 1.5, ts.z - 0.6], 42, 0.002) },
  { nome: "e1: luz divina sobre Davi", t: 5, cinf: 6, foco: [-6, 1.2, 0], s: push([-9.5, 0.7, 6.5], [-5.6, 3.8, -0.5], 52, 0.0018) },
  { nome: "e2: a pedra voa (3/4 de lado)", t: 6, cinf: 6, foco: [6, 2.3, 0], s: push([-9.2, 1.45, 4.6], [6, 2.6, -0.5], 44, 0.0015) },
  { nome: "e3: impacto na testa", t: 7, cinf: 10, foco: [6, 2.4, 0], s: push([1.8, 2.0, 3.6], [6, 2.4, 0], 40, 0.003) },
  { nome: "e4: a queda, poeira", t: 8, cinf: 4, foco: [4.5, 1, 0], s: push([-5, 1.7, 10], [4.4, 1.6, 0], 50, 0.0015) },
];

const EP: EpDef = {
  criaMundo, planos: PLANOS, luzEm: () => LUZ_ELA,
  flashes: [[T_PEDRA2[1], 0.35, 0.12]], kicks: [[T_PEDRA2[1], 0.8], [T_QUEDA, 1.6]],
};
export const DGSet: React.FC = () => <Episodio ep={EP} />;
