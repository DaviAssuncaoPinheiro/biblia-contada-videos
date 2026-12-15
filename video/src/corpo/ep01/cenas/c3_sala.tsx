// SALA DE CONTROLE montada para as CENAS 3 e 5 (mesmo set, mesmas posições, mesma escala, mesma direção de tela):
//   Miolo no púlpito (esquerda do centro, olha para a direita/telão) · Tum-Tum no chão à direita (olha para a esquerda)
//   · Glóbi espiando por cima do console da frente, no canto direito (camada da frente, paralaxe 1,2).
// Também: telas próprias (ECG do Tum-Tum, chiado de troca de canal) e poeirinha de pouso.
import React from "react";
import { C, Cam, Camera, FONTE, Pt, c01, ruido, saida } from "../../base";
import { camCamada } from "../../cenarios/comum";
import { LuzAlerta, Pulpito, SALA, SalaFrente, SalaFundo, TintaAlerta } from "../../cenarios/salaControle";

const n1 = (v: number) => Math.round(v * 10) / 10;

/** posições (pés) no mundo da sala — iguais nas cenas 3 e 5 */
export const POS_SALA = {
  /** Miolo fica num degrau atrás do púlpito (45 acima do chão do púlpito) para a boca e o megafone aparecerem */
  miolo: [SALA.pulpito.x, SALA.pulpito.y - 45] as Pt,
  tum: [1290, 920] as Pt,
  globi: [1640, 1078] as Pt,
  globiS: 0.95,
  /** luzes de alerta extras nas laterais da abóbada (a central fica fora do quadro no enquadramento geral) */
  luzes: [[170, 170], [1750, 170]] as Pt[],
};
/** enquadramento geral da sala (cenas 3 e 5 partem dele) */
export const CAM_GERAL: Cam = { z: 1.12, x: 955, y: 612 };
/** enquadramento do telão em close */
export const CAM_TELAO: Cam = { z: 1.85, x: 960, y: 400 };
/** origem (canto sup. esq.) do conteúdo do telão no mundo; conteúdo mede 760 × 370 */
export const TELA0: Pt = [SALA.telao.x + 20, SALA.telao.y + 20];
export const TELA_W = 760, TELA_H = 370;

/** tremidinha contínua de câmera na mão (px de tela) */
export const camMao = (a: number, amp: number, seed = 0): Pt => [ruido(a * 7, seed + 1) * amp, ruido(a * 6.3, seed + 7) * amp * 0.8];

/**
 * Sala montada. Camadas: fundo (com telão/monitores/luz) → `atras` (fx atrás dos personagens) → Miolo → púlpito →
 * Tum-Tum → `meio` → [camada da frente k=1,2: Glóbi → console] → tinta de alerta → `frente` (fx por cima, coords do mundo).
 */
export const SalaMontada: React.FC<{
  a: number; cam: Cam; tr?: Pt; tela?: React.ReactNode; monitores?: (React.ReactNode | undefined)[]; alerta?: number; cor?: "laranja" | "vermelho";
  miolo: React.ReactNode; tum: React.ReactNode; globi?: React.ReactNode; atras?: React.ReactNode; meio?: React.ReactNode; frente?: React.ReactNode;
}> = ({ a, cam, tr = [0, 0], tela, monitores, alerta = 0, cor = "laranja", miolo, tum, globi, atras, meio, frente }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#4b2a55" />
    <Camera cam={cam} tremor={tr}>
      <SalaFundo a={a} tela={tela} monitores={monitores} alerta={alerta} corAlerta={cor} />
      {POS_SALA.luzes.map(([x, y], i) => <LuzAlerta key={i} a={a + i * 0.45} alerta={alerta} cor={cor} x={x} y={y} s={0.8} fachos={false} />)}
      {atras}
      <g transform={`translate(${POS_SALA.miolo[0]} ${POS_SALA.miolo[1]})`}>{miolo}</g>
      <Pulpito a={a} />
      <g transform={`translate(${POS_SALA.tum[0]} ${POS_SALA.tum[1]})`}>{tum}</g>
      {meio}
    </Camera>
    <Camera cam={camCamada(cam, 1.2)} tremor={[tr[0] * 1.2, tr[1] * 1.2]}>
      {globi && <g transform={`translate(${POS_SALA.globi[0]} ${POS_SALA.globi[1]}) scale(${POS_SALA.globiS})`}>{globi}</g>}
      <SalaFrente a={a} pulpito={false} />
    </Camera>
    <Camera cam={cam} tremor={tr}>
      <TintaAlerta a={a} alerta={alerta} cor={cor} />
      <TintaAlerta a={a + 0.45} alerta={alerta * 0.8} cor={cor} />
      {frente}
    </Camera>
  </g>
);

/** ECG do Tum-Tum no monitor da esquerda (conteúdo 276 × 166). `fase` = batidas acumuladas; `bpm` mostrado. */
export const MonitorECG: React.FC<{ a: number; fase: number; bpm: number; alerta?: number }> = ({ a, fase, bpm, alerta = 0 }) => {
  const w = 276, h = 166, cor = alerta > 0.5 && Math.sin(a * 14) > 0 ? "#ff3b3b" : "#ff6a8a";
  const pts = Array.from({ length: 70 }, (_, i) => {
    const x = (i / 69) * w;
    const ph = (((fase - (1 - i / 69) * 2.6) % 1) + 1) % 1; // 2,6 batidas na largura
    const pico = ph < 0.05 ? -h * 0.36 * Math.sin((ph / 0.05) * Math.PI) : ph < 0.1 ? h * 0.2 * Math.sin(((ph - 0.05) / 0.05) * Math.PI) : 0;
    return `${n1(x)},${n1(h * 0.6 + pico)}`;
  }).join(" ");
  const pul = 1 + 0.18 * Math.exp(-((((fase % 1) + 1) % 1) * 9));
  return (
    <g>
      {alerta > 0 && <rect width={w} height={h} fill="#ff3b3b" opacity={0.18 * alerta * (0.5 + 0.5 * Math.sin(a * 14))} />}
      <polyline points={pts} fill="none" stroke={cor} strokeWidth={4} strokeLinejoin="round" />
      <g transform={`translate(30 30) scale(${n1(pul * 100) / 100})`}>
        <path d="M-16 -4 C-16 -14 -2 -16 0 -6 C2 -16 16 -14 16 -4 C16 8 0 14 0 18 C0 14 -16 8 -16 -4 Z" fill={cor} />
      </g>
      <text x={w - 10} y={34} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={bpm > 140 ? 30 : 24} fill={cor}>{Math.round(bpm)}</text>
      <text x={w - 10} y={56} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill={cor} opacity={0.8}>BPM</text>
    </g>
  );
};

/** chiado de troca de canal sobre a tela (coords da tela 760 × 370); k 0…1 */
export const Chiado: React.FC<{ a: number; k: number; w?: number; h?: number }> = ({ a, k, w = TELA_W, h = TELA_H }) => {
  if (k <= 0) return null;
  const q = Math.floor(a * 30);
  return (
    <g>
      <rect width={w} height={h} fill="#cfd8e6" opacity={0.55 * k} />
      {Array.from({ length: 34 }, (_, i) => {
        const r = (s: number) => { const v = Math.sin((i * 12.9898 + q * 78.233 + s) * 43758.5453); return v - Math.floor(v); };
        return <rect key={i} x={n1(r(1) * w * 0.85)} y={n1(r(2) * h)} width={n1(40 + r(3) * 260)} height={n1(3 + r(4) * 9)} fill={i % 3 ? "#fff" : "#2a1420"} opacity={0.75 * k} />;
      })}
    </g>
  );
};

/** poeirinha de pouso (nuvenzinhas que abrem dos lados e somem) */
export const Poeira: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; cor?: string }> = ({ a, t, x, y, tam = 1, cor = "#e9dcf2" }) => {
  const s = a - t;
  if (s < 0 || s > 0.6) return null;
  const p = saida(c01(s / 0.6));
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} opacity={1 - p}>
      {[-1, 1].flatMap((l) => [0, 1, 2].map((i) => (
        <circle key={`${l}${i}`} cx={n1(l * (30 + i * 26 + p * (60 + i * 40)) * tam)} cy={n1((-8 - i * 6 - p * 14) * tam)} r={n1((16 - i * 3) * tam * (0.6 + 0.6 * p))} fill={cor} stroke={C.linha} strokeWidth={3 * tam} />
      )))}
    </g>
  );
};
