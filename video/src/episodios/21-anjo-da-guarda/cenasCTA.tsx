// Ep. 20 — CTA (Q1) na vertical, CURTO (7,5 s; o de 12 s do ep. 19 tirou ~7 pontos da curva): demonstração do produto com prints REAIS do app (mesma solução do ep. 18, sem preço,
// sem animação de comentário). Telas: home → criação → diálogos dos personagens → home (mapas/linha) → "Como você está hoje?". Cada benefício dito na voz = 1 tela real + 1 faixa embaixo do celular (uma coisa nova por vez).
// De T.Q1 − 0,17 até T.I2a − 0,12. Sem legenda corrida aqui (a montagem desliga).
import React from "react";
import { Easing } from "remotion";
import type { Plano } from "./comum";
import { T, w, L, FONTE } from "./comum";
import { Celular18, TiraCTA18 } from "../18-nunca-te-conheci/elenco2_cta";
import type { TelaApp18 } from "../18-nunca-te-conheci/elenco2_cta";
import { OvelhaFam } from "../20-maldicao-de-familia/elenco20";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eoc = (x: number) => Easing.out(Easing.cubic)(c01(x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const bump = (a: number, t: number, d: number) => (a >= t && a < t + d ? Math.sin(((a - t) / d) * Math.PI) : 0);

const M = {
  rap: w("Q1", "Rapidinho:"), comenta: w("Q1", "comenta"), eu: w("Q1", "eu", 1), mando: w("Q1", "mando"), biblia: w("Q1", "Bíblia"),
  contada: w("Q1", "contada"), jeito: w("Q1", "jeito"), comQ: w("Q1", "com"), mapas: w("Q1", "mapas"), linha: w("Q1", "linha"),
};
export const P_CTA = T.Q1 - 0.17;
/** tela "Como você está hoje?" (sentimentos): entra no "tempo" esticado do fim da fala */
const SENTE = w("Q1", "linha") + 0.42;
const FIM = T.I2a - 0.12;

const TELAS: TelaApp18[] = [
  { src: "home", de: P_CTA },
  { src: "criacao", de: M.contada - 0.03 },
  { src: "conversa_jose", de: M.jeito - 0.03 },
  { src: "home", de: M.comQ - 0.03 },
  { src: "sentir", de: SENTE },
];
const ZOOM = M.mapas - 0.1;
const CEL = { x: 560, y: 880, w: 440, h: 880 };

/** círculo vermelho feito à mão em volta de um trecho da tela (coordenadas do celular) */
const Marca: React.FC<{ a: number; de: number; ate: number; cx: number; cy: number; rx: number; ry: number }> = ({ a, de, ate, cx, cy, rx, ry }) => {
  if (a < de || a > ate + 0.25) return null;
  const k = eoc((a - de) / 0.35), op = 1 - c01((a - ate) / 0.25);
  const d = `M${cx - rx * 0.9} ${cy - ry * 0.35} C${cx - rx * 1.05} ${cy - ry * 1.15} ${cx + rx * 1.1} ${cy - ry * 1.2} ${cx + rx * 1.02} ${cy + ry * 0.1} C${cx + rx * 0.95} ${cy + ry * 1.2} ${cx - rx * 1.1} ${cy + ry * 1.15} ${cx - rx * 1.0} ${cy - ry * 0.05} L${cx - rx * 0.7} ${cy - ry * 0.75}`;
  return <path d={d} fill="none" stroke="#c8392b" strokeWidth={9} strokeLinecap="round" strokeDasharray="2400" strokeDashoffset={f1(2400 * (1 - k))} opacity={op} filter="url(#tinta)" />;
};

/** fundo claro do CTA na vertical: creme, brilho quente atrás do celular, raios girando devagar e pontilhado */
const FundoCTA20: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#f6edd8" />
    <ellipse cx={CEL.x} cy={CEL.y} rx={560} ry={720} fill="#fbe6b8" opacity={0.75} filter="url(#nev2)" />
    <g transform={`translate(${CEL.x} ${CEL.y}) rotate(${f1(a * 4)})`} opacity={0.22}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 -20 L1500 -140 L1500 140 L0 20 Z" fill="#fff8e6" />)}
    </g>
    {Array.from({ length: 17 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
      <circle key={`${r}-${c}`} cx={40 + c * 120 + (r % 2) * 60} cy={40 + r * 120} r={3} fill="#d9c7a3" opacity={0.5} />
    )))}
  </g>
);

const cenaCTA = (a: number) => {
  const entra = eoc((a - P_CTA) / 0.3);
  const troca = TELAS.slice(1).reduce((s, t) => s + bump(a, t.de, 0.2), 0);
  const ovk = Easing.out(Easing.back(1.6))(c01((a - P_CTA - 0.3) / 0.35));
  const zk = eoc((a - ZOOM) / 0.4);
  return (
    <g>
      <FundoCTA20 a={a} />
      <g transform={`translate(${CEL.x} ${f1(CEL.y + (1 - entra) * 1300 + 8 * Math.sin(a * 1.9) + 30 * zk)}) rotate(${f1((-1.5 + Math.sin(a * 1.3)) * (1 - zk))}) scale(${f1(1 + 0.12 * zk)})`}>
        <Celular18 a={a} w={CEL.w} h={CEL.h} telas={TELAS} id="c20" pulsa={troca} />
        <Marca a={a} de={M.biblia - 0.05} ate={M.contada - 0.1} cx={0} cy={50} rx={196} ry={62} />
        <Marca a={a} de={M.jeito + 0.12} ate={M.comQ - 0.1} cx={0} cy={245} rx={192} ry={158} />
        <Marca a={a} de={M.mapas - 0.05} ate={SENTE - 0.08} cx={0} cy={137} rx={196} ry={40} />
        <Marca a={a} de={SENTE + 0.1} ate={FIM} cx={-20} cy={-206} rx={190} ry={46} />
      </g>
      {ovk > 0.001 && (
        <g transform={`translate(150 ${f1(lerp(1560, 1330, ovk) - Math.abs(Math.sin(a * 4.2)) * 6)}) scale(0.78)`}>
          <OvelhaFam id="ctaov" papel="voce" expr="ri" maoE={[-120, -150 + 6 * Math.sin(a * 5)]} maoD={[90, -150 - 6 * Math.sin(a * 5)]} vira={0.3} />
        </g>
      )}
    </g>
  );
};

/** faixa do benefício falado agora, embaixo do celular (troca com carimbo a cada benefício) */
const BENEF: { de: number; txt: string; cor?: string }[] = [
  { de: M.biblia - 0.05, txt: "A BÍBLIA INTEIRA" },
  { de: M.jeito - 0.05, txt: "DIÁLOGOS DOS PERSONAGENS" },
  { de: M.mapas - 0.05, txt: "MAPAS" },
  { de: M.linha - 0.05, txt: "LINHA DO TEMPO" },
  { de: SENTE, txt: "PRO QUE VOCÊ SENTE" },
];
const hudCTA = (a: number) => {
  let i = -1;
  BENEF.forEach((b, j) => { if (a >= b.de) i = j; });
  const b = i >= 0 ? BENEF[i] : null;
  const tamB = b && b.txt.length > 20 ? 44 : 56;
  return (
    <g>
      <g transform="translate(300 300)"><TiraCTA18 texto="COMENTA" k={c01((a - M.comenta + 0.05) / 0.25)} tam={74} /></g>
      <g transform="translate(650 318)"><TiraCTA18 texto="EU QUERO" k={c01((a - M.eu + 0.05) / 0.25)} tam={74} cor="#c8392b" rot={2} /></g>
      {b && (
        <g transform="translate(560 1392)" key={i}>
          <TiraCTA18 texto={b.txt} k={c01((a - b.de) / 0.22)} tam={tamB} rot={i % 2 ? 1.5 : -1.5} />
          {/* ✓ desenhado na frente da faixa */}
          <g transform={`translate(${f1(-(b.txt.length * tamB * 0.25 + tamB * 0.45 + 32))} -6)`} opacity={c01((a - b.de - 0.1) / 0.15)}>
            <circle r={30} fill="#3f7a3a" stroke={L} strokeWidth={4} />
            <path d="M-13 1 L-3 12 L15 -12" fill="none" stroke="#fffaf0" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="50" strokeDashoffset={f1(50 * (1 - eoc((a - b.de - 0.1) / 0.2)))} />
          </g>
        </g>
      )}
      {/* contador de benefícios (bolinhas) */}
      <g transform="translate(560 1468)" opacity={i >= 0 ? 1 : 0}>
        {BENEF.map((_, j) => <circle key={j} cx={(j - (BENEF.length - 1) / 2) * 30} cy={0} r={9} fill={j <= i ? "#3f7a3a" : "#e7d9bb"} stroke={L} strokeWidth={3} />)}
      </g>
      <text x={-999} y={-999} fontFamily={FONTE.titulo}>.</text>
    </g>
  );
};

export const PLANOS_CTA: Plano[] = [{ de: P_CTA, cena: cenaCTA, hud: hudCTA }];

export const SFX_CTA: { t: number; sfx: string; forca?: number }[] = [
  { t: P_CTA, sfx: "whoosh", forca: 0.55 },
  { t: M.comenta, sfx: "pop", forca: 0.6 },
  { t: M.eu, sfx: "carimbo", forca: 0.7 },
  ...TELAS.slice(1).map((t) => ({ t: t.de, sfx: "papel", forca: 0.35 })),
  ...BENEF.map((b) => ({ t: b.de + 0.1, sfx: "pop", forca: 0.4 })),
];
