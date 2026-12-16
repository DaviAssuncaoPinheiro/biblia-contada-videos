// EP. 02 · CENA 7 — TELA-RESUMO (70,3–74,6 s) para print/save, e a miniatura do vídeo na tela do celular.
// Layout fixo (tela): pergunta no topo · 3 SELOS batendo em "Músculo," / "tamanho," / "hormônio." · "não é preguiça" riscado ·
// "É OUTRO CORPO." · ELE (flexionando) e ELA (braços cruzados) nas laterais do palco. Depois de "corpo." SEGURA (~1 s):
// só respiração, piscada e brilho.
import React from "react";
import { C, Camera, Em, FONTE, Pt, balanco, c01, entrada, mola, piscar, respira, saida, tremor, acao } from "../../base";
import { Brilhinho, RotuloMao, TituloImpacto, largTexto } from "../../fx";
import { Palco, PalcoFrente } from "../../cenarios/palco";
import { Ele } from "../../personagens/ele";
import { Ela } from "../../personagens/ela";
import { CP2 } from "../../props2";
import { RiscoCaneta, Selo } from "../../props2b";
import { palavra } from "../roteiro";

export const T7 = {
  musc: palavra("Músculo,", 5), // 70,50 (5ª ocorrência de "músculo" no roteiro)
  tam: palavra("tamanho,", 2), // 71,13
  hor: palavra("hormônio."), // 71,76
  nao: palavra("Não", 7), // 72,45
  preg: palavra("preguiça:"), // 72,76
  outro: palavra("outro"), // 73,58
  corpo: palavra("corpo.", 6), // 73,90
  manda: palavra("Manda"), // 74,80
  marido: palavra("marido"), // 75,36
  vive: palavra("vive"), // 76,00
  falando: palavra("falando:"), // 76,28
  so: palavra("só", 2), // 77,12
  mim: palavra("mim”."), // 78,11
};

/** selo batendo: cai 0,12 s antes da palavra, encosta NA palavra, amassa e assenta */
const bate = (a: number, t: number) => (a < t - 0.12 ? 0 : a < t ? 0.4 * entrada(c01((a - (t - 0.12)) / 0.12)) : 0.4 + 0.6 * c01((a - t) / 0.55));

const SELOS = [
  { t: T7.musc, x: 560, icone: "chama" as const, texto: "MAIS MÚSCULO", texto2: "GASTA ATÉ PARADO", cor: CP2.laranjaC, rot: -7 },
  { t: T7.tam, x: 960, icone: "prato" as const, texto: "PRATO ≠ PORÇÃO", texto2: "TANQUE MENOR", cor: CP2.azulC, rot: 4 },
  { t: T7.hor, x: 1360, icone: "calendario" as const, texto: "HORMÔNIOS DO MÊS", texto2: "FOME + ÁGUA", cor: CP2.rosaC, rot: -5 },
];
const SELO_Y = 405, SELO_S = 1.25;

export const Resumo: React.FC<{ a: number }> = ({ a }) => {
  const hits = SELOS.map((s) => s.t);
  const cam = { z: 1 + 0.025 * c01((a - 70) / 4.6), x: 960, y: 560 };
  const tr = tremor(a, hits, 7, 0.3);
  // ELE: flexiona no "Músculo"
  const forte = Math.max(0, Math.min(1.08, acao(a, T7.musc + 0.04, 0, 1, { prep: 0.18, dur: 0.14, recuo: 0.12, sobra: 0.08, assenta: 0.4 })));
  const sqEle = respira(a, 1, 0.014);
  // ELA: acena com a cabeça no "hormônio"
  const nod = 5 * Math.exp(-5 * Math.max(0, a - T7.hor)) * Math.sin(Math.max(0, a - T7.hor) * 14) * (a > T7.hor ? 1 : 0);
  // texto "não é preguiça" + risco
  const tamN = 84, yN = 642;
  const wNe = largTexto("não é", "cav") * tamN, wP = largTexto("preguiça", "cav") * tamN;
  const xP = 960 + (wNe + 26) / 2, xNe = xP - wP / 2 - 26 - wNe / 2; // "preguiça" centrado à direita: o risco fica exato
  return (
    <g>
      <Camera cam={cam}>
        <Palco a={a} holofote={[960, 905]} luz={1} />
        <Em x={372} y={934} s={0.98}>
          <g transform={`scale(1 ${sqEle})`}>
            <Ele expr={a > T7.musc ? "ri" : "feliz"} forte={forte} pisca={piscar(a, 11)} olhar={[0.6, -0.5]} a={a} vira={0.25} />
          </g>
        </Em>
        <Em x={1548} y={934} s={0.98}>
          <g transform={`scale(1 ${respira(a, 3, 0.014)})`}>
            <Ela expr={a > T7.outro ? "feliz" : "maroto"} bracosCruzados pisca={piscar(a, 12)} olhar={[-0.6, -0.5]} a={a} vira={-0.25} incl={nod}
              rabo={balanco(a, [T7.hor], -12, 2.2, 3)} raboPonta={balanco(a, [T7.hor + 0.08], -16, 2.2, 3)} />
          </g>
        </Em>
        <PalcoFrente a={a} />
      </Camera>
      {/* pergunta no topo */}
      <TituloImpacto a={a} t={70.12} texto="POR QUE ELE NÃO ENGORDA?" destaque="ELE" cor={C.verm} y={128} tam={66} rot={-1.5} />
      {/* os 3 selos */}
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        {SELOS.map((s, i) => (
          <Em key={i} x={s.x} y={SELO_Y} s={SELO_S}>
            <Selo icone={s.icone} texto={s.texto} texto2={s.texto2} cor={s.cor} bate={bate(a, s.t)} a={a} rot={s.rot} />
          </Em>
        ))}
        {SELOS.map((s, i) => <Brilhinho key={"b" + i} a={a} t={s.t + 0.12} x={s.x + 90} y={SELO_Y - 100} tam={0.6} n={4} seed={i + 3} />)}
      </g>
      {/* "não é preguiça" riscado */}
      <RotuloMao a={a} t={T7.nao} texto="não é" x={xNe} y={yN} tam={tamN} rot={-3} />
      <RotuloMao a={a} t={T7.nao + 0.12} texto="preguiça" x={xP} y={yN} tam={tamN} rot={-3} />
      {a > T7.preg && (
        <g transform={`rotate(-3 ${xP} ${yN})`}>
          <Em x={xP} y={yN - tamN * 0.28}><RiscoCaneta prog={saida(c01((a - T7.preg) / 0.22))} w={wP * 0.98} sw={14} /></Em>
        </g>
      )}
      {/* É OUTRO CORPO. — e segura */}
      <TituloImpacto a={a} t={T7.outro - 0.04} texto="É OUTRO CORPO." destaque={["OUTRO"]} cor={C.amarelo} y={782} tam={124} rot={-2} />
      <Brilhinho a={a} t={T7.corpo + 0.3} x={1330} y={700} tam={0.8} n={5} seed={7} />
      {a > T7.corpo + 0.2 && <g opacity={0.12 + 0.06 * Math.sin(a * 5)}><ellipse cx={960} cy={752} rx={520} ry={70} fill={C.amarelo} filter="url(#glowG)" /></g>}
    </g>
  );
};

/* ================================================================== MINIATURA DO VÍDEO (tela do celular, deitada 262 × 132) */
/** Card do próprio vídeo: "POR QUE ELE NÃO ENGORDA?" + play + barra de progresso. Coordenadas centradas, caixa 262 × 132. */
export const Miniatura: React.FC<{ a: number; prog?: number }> = ({ a, prog = 0.3 }) => {
  const pl = mola(a, 75.0, 12, 6);
  return (
    <g>
      <rect x={-131} y={-66} width={262} height={132} fill={C.globi} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-131 + i * 44 - 10} y={-66} width={18} height={132} fill={C.globiS} opacity={0.35} transform="skewX(-18)" />)}
      <g transform="translate(-34 -10) rotate(-3)">
        {[["POR QUE ", "ELE"], ["NÃO ENGORDA?", ""]].map(([t1, t2], i) => (
          <text key={i} x={0} y={i * 30 - 4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={29} fill={C.branco} stroke={C.linha} strokeWidth={5} paintOrder="stroke">
            {t1}<tspan fill={C.amarelo}>{t2}</tspan>
          </text>
        ))}
      </g>
      <g transform={`translate(92 -12) scale(${pl})`}>
        <circle r={24} fill={C.branco} stroke={C.linha} strokeWidth={4} />
        <path d="M-7 -12 L13 0 L-7 12 Z" fill={C.globi} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <rect x={-118} y={44} width={236} height={7} rx={3.5} fill="#ffffff" opacity={0.45} />
      <rect x={-118} y={44} width={236 * prog} height={7} rx={3.5} fill={C.amarelo} />
      <circle cx={-118 + 236 * prog} cy={47.5} r={6} fill={C.amarelo} stroke={C.linha} strokeWidth={2} />
    </g>
  );
};

export type { Pt };
