// Ep. 19 — QUADRO 0 compartilhado: a imagem do gancho (quadro 0 = CAPA) e do LOOP (últimos ~0,5 s do final).
// Quarto à noite em close: a ovelha de pijama acorda num pulo na cama, suando; em cima, o balão de pesadelo com a cobra dando o bote.
// Placa do topo "SONHOU COM / COBRA?" (HUD). O gancho (0 s) e o final usam EXATAMENTE estas peças, para o loop fechar liso.
// Uso num Plano: { de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} ... />, hud: (a) => <PlacaQuadro0 a={a} /> }
import React from "react";
import { Easing } from "remotion";
import type { Plano } from "./comum";
import { ir, L } from "./comum";
import { OvelhaPijama, Quarto19, Cama19, NuvemSonho19, Cobra19, CriadoMudo19 } from "./elenco19";
import { Letreiro9 } from "../../curtos/09-portas/elenco_portas";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
export const Q0 = {
  cama: { x: 600, y: 1250, w: 640 },
  ovelha: { x: 610, y: 1290, s: 1.62 },
  /** cabeça da ovelha (para a cauda do balão) */
  cabeca: [600, 900] as [number, number],
  nuvem: { x: 410, y: 640, rx: 340, ry: 195 },
  placa: [520, 345] as [number, number],
  cam: { z0: 1.0, z1: 1.05, x: 540, y: 900 },
} as const;
export const TITULO_PLACA: [string, string] = ["SONHOU COM", "COBRA?"];

/** câmera do quadro 0: empurra de 1,00 a 1,05 em volta de (540, 900) ao longo do plano */
export const CAM_QUADRO0: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, Q0.cam.z0, Q0.cam.z1), Q0.cam.x, Q0.cam.y];

/**
 * Cena do quadro 0 (DENTRO da câmera).
 * susto 0..1: 0 = ovelha dormindo deitadinha em paz (olhos fechados, cobertor alto); 1 = sentada num pulo, olhos arregalados, suor.
 * nuvem 0..1: balão do pesadelo (0 = não há). bote 0..1: a cobra dando o bote (0,4 = armando; 1 = boca aberta no máximo).
 * pulo 0..1: impulso do susto (a ovelha sobe e o gorro balança) — anime 0→1→0 no início.
 * O quadro 0 de verdade = susto 1, nuvem 1, bote ≈ 0,55 (já em movimento), pulo ≈ 0,6.
 */
export const CenaQuadro0: React.FC<{ a: number; susto?: number; nuvem?: number; bote?: number; pulo?: number; aurora?: number; id?: string }> = ({
  a, susto = 1, nuvem = 1, bote = 0.55, pulo = 0, aurora = 0, id = "q0",
}) => {
  const O = Q0.ovelha;
  const sus = c01(susto);
  const dorme = sus < 0.5;
  const tremeN = nuvem > 0.5 ? 4 * Math.sin(a * 37) * c01(bote) : 0;
  return (
    <g>
      <Quarto19 a={a} aurora={aurora} chao={1420} janela={[860, 560]} id={`${id}qt`} />
      <CriadoMudo19 x={140} y={1420} s={0.95} tela={0} />
      <Cama19 x={Q0.cama.x} y={Q0.cama.y} w={Q0.cama.w} cobertor={1 - 0.45 * sus}>
        <g transform={`translate(${O.x} ${f1(O.y + (1 - sus) * 120 - 50 * pulo)}) scale(${O.s}) rotate(${f1(dorme ? -14 : -3 + 4 * Math.sin(a * 30) * pulo)})`}>
          <OvelhaPijama
            id={`${id}ov`} sentada
            expr={dorme ? "doce" : "medo"} piscar={dorme}
            suor={dorme ? 0 : 1} gorro={dorme ? 0 : -18 + 30 * pulo}
            maoE={dorme ? [-50, -70] : [-120, -150 - 30 * pulo]} maoD={dorme ? [50, -70] : [118, -160 - 30 * pulo]}
            olhar={dorme ? [0, 0] : [-4, -6]} incl={dorme ? 0 : -4} reacao={!dorme}
          />
        </g>
      </Cama19>
      {/* Zzz quando dorme */}
      {dorme && sus < 0.3 && (
        <g fill="#e9e3ff" stroke={L} strokeWidth={3} fontFamily="Londrina Solid, sans-serif" fontSize={60} opacity={1 - sus * 3}>
          {[0, 1, 2].map((i) => { const t = (a * 0.6 + i / 3) % 1; return <text key={i} x={f1(700 + 60 * t + i * 4)} y={f1(800 - 160 * t)} opacity={Math.sin(t * Math.PI)} fontSize={44 + 18 * i} paintOrder="stroke">z</text>; })}
        </g>
      )}
      <g transform={`translate(${f1(tremeN)} 0)`}>
        <NuvemSonho19 x={Q0.nuvem.x} y={Q0.nuvem.y} rx={Q0.nuvem.rx} ry={Q0.nuvem.ry} k={nuvem} cauda={Q0.cabeca} cor="#3d2f62" tom="#9a7fd6" id={`${id}nv`}>
          {/* pesadelo: fundo roxo com mato e raios, a cobra dando o bote pra cima da ovelha */}
          <rect x={-400} y={-300} width={800} height={600} fill="#3d2f62" />
          <circle cx={-170} cy={-90} r={58} fill="#f4e7b5" opacity={0.18} />
          <path d="M-360 150 C-250 110 -150 140 -60 118 C40 96 160 130 360 104 L360 300 L-360 300 Z" fill="#2a2147" />
          {[-300, -230, -120, 40, 170, 280].map((x, i) => <path key={i} d={`M${x} ${130 - (i % 2) * 8} l-14 -46 M${x + 10} ${128} l4 -54 M${x + 20} ${130} l16 -40`} stroke="#5b8a4a" strokeWidth={7} strokeLinecap="round" />)}
          <g transform="translate(-170 150) rotate(14) scale(0.86)"><Cobra19 a={a} bote={bote} s={1} /></g>
        </NuvemSonho19>
      </g>
    </g>
  );
};

/** placa do topo (HUD, fora da câmera): "SONHOU COM / COBRA?" — já está na tela no quadro 0 (sem pop) */
export const PlacaQuadro0: React.FC<{ a: number; de?: number; ate?: number }> = ({ a, de = -10, ate }) => (
  <Letreiro9 a={a} de={de} ate={ate} linhas={TITULO_PLACA} destaque="COBRA?" x={Q0.placa[0]} y={Q0.placa[1]} tam={92} id="q0Pl" />
);

/** curva do bote do quadro 0 em diante (a = tempo absoluto): começa armado e dá o bote até ~0,45 s, segura aberto e volta um pouco */
export const boteQuadro0 = (a: number) => 0.45 + 0.55 * Easing.out(Easing.back(2.2))(c01((a + 0.05) / 0.4)) - 0.25 * c01((a - 1.1) / 0.6);
/** impulso do pulo do susto do quadro 0 */
export const puloQuadro0 = (a: number) => Math.max(0, Math.sin(c01((a + 0.12) / 0.55) * Math.PI));
