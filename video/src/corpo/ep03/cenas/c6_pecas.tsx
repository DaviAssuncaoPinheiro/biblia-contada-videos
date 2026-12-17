// CENA 6 · peças próprias (só desta cena): mão com polegar livre p/ o CelularEnvio, aviãozinho de papel (o vídeo enviado),
// pote VITAMINA C aberto (sem tampa, com cápsulas na boca), tampa solta, pedaço do rótulo colado no avião, "?!".
import React from "react";
import { C, FONTE, Massa, Pt, SW, SWD, useUid } from "../../base";
import { CP3, Comprimido, PoteVitamina } from "../objetos";

const n1 = (v: number) => Math.round(v * 10) / 10;

/* ------------------------------------------------------------------ CELULAR: geometria (igual ao CelularEnvio) */
export const CEL = { W: 220, H: 420, TW: 192, TH: 366 };
/** y (local do celular) da linha de contato i */
export const linhaCel = (i: number) => -CEL.TH / 2 + 136 + i * 50;
/** centro do botão ENVIAR (local do celular) */
export const BOTAO_ENVIAR: Pt = [0, CEL.TH / 2 - 30];

/** dedos que seguram o celular por trás (desenhar ANTES do celular). Coordenadas locais do celular. */
export const DedosAtras: React.FC<{ pele?: string }> = ({ pele = C.pele }) => (
  <g>
    {[0, 1, 2].map((i) => <ellipse key={i} cx={-CEL.W / 2 - 4} cy={-30 + i * 44} rx={18} ry={16} fill={pele} stroke={C.linha} strokeWidth={SW * 0.85} />)}
  </g>
);

/** palma + antebraço (manga) + POLEGAR livre que vai até `ponta` (local do celular). `levanta` 0…1 = polegar no ar (sombra solta
 *  na tela, ponta maior); `aperta` 0…1 = ponta amassa contra a tela. Desenhar DEPOIS do celular. */
export const PolegarLivre: React.FC<{ ponta: Pt; levanta?: number; aperta?: number; pele?: string; peleS?: string; manga?: string; mangaS?: string }> = ({
  ponta, levanta = 0, aperta = 0, pele = C.pele, peleS = C.peleS, manga = "#ffb03a", mangaS = "#d77d12",
}) => {
  const { W, H } = CEL;
  const base: Pt = [W / 2 + 16, Math.min(H / 2 - 36, ponta[1] + 130)];
  const palma: Pt = [W / 2 + 10, Math.min(H / 2 + 6, base[1] + 52)];
  const ang = (Math.atan2(ponta[1] - base[1], ponta[0] - base[0]) * 180) / Math.PI;
  const len = Math.hypot(ponta[0] - base[0], ponta[1] - base[1]);
  const r = 17 * (1 + 0.12 * levanta) * (1 + 0.1 * aperta);
  return (
    <g>
      {/* sombra do polegar na tela quando levantado */}
      {levanta > 0.02 && <ellipse cx={n1(ponta[0] - 14 + 26 * levanta)} cy={n1(ponta[1] + 10 + 30 * levanta)} rx={16} ry={11} fill={C.linha} opacity={0.18 * levanta} />}
      {/* antebraço com manga saindo pra baixo/direita */}
      <Massa d={`M${n1(palma[0] - 26)} ${n1(palma[1] + 10)} L${n1(palma[0] + 90)} ${n1(palma[1] + 420)} L${n1(palma[0] + 250)} ${n1(palma[1] + 380)} L${n1(palma[0] + 40)} ${n1(palma[1] - 20)} Z`} cor={pele} sombra={peleS} luz={8} brilho={null} sw={SW * 0.9} />
      <Massa d={`M${n1(palma[0] + 40)} ${n1(palma[1] + 170)} C${n1(palma[0] + 90)} ${n1(palma[1] + 140)} ${n1(palma[0] + 170)} ${n1(palma[1] + 130)} ${n1(palma[0] + 210)} ${n1(palma[1] + 150)} L${n1(palma[0] + 320)} ${n1(palma[1] + 520)} L${n1(palma[0] + 80)} ${n1(palma[1] + 560)} Z`} cor={manga} sombra={mangaS} luz={12} brilho={[palma[0] + 110, palma[1] + 200, 30, 10, -60]} sw={SW * 0.9}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${n1(palma[0] + 48 + i * 8)} ${n1(palma[1] + 190 + i * 14)} C${n1(palma[0] + 100)} ${n1(palma[1] + 165 + i * 14)} ${n1(palma[0] + 160)} ${n1(palma[1] + 158 + i * 14)} ${n1(palma[0] + 205)} ${n1(palma[1] + 175 + i * 14)}`} stroke={mangaS} strokeWidth={4} fill="none" opacity={0.6} />)}
      </Massa>
      {/* palma */}
      <Massa d={`M${n1(palma[0] - 36)} ${n1(palma[1])} A36 60 0 1 1 ${n1(palma[0] + 36)} ${n1(palma[1])} A36 60 0 1 1 ${n1(palma[0] - 36)} ${n1(palma[1])} Z`} cor={pele} sombra={peleS} luz={8} brilho={[palma[0] - 10, palma[1] - 30, 10, 18, -10]} sw={SW * 0.9} />
      {/* polegar */}
      <g transform={`translate(${n1(base[0])} ${n1(base[1])}) rotate(${n1(ang)})`}>
        <Massa d={`M0 ${n1(-r)} L${n1(len - r)} ${n1(-r * (1 - 0.1 * aperta))} A${n1(r)} ${n1(r * (1 - 0.1 * aperta))} 0 0 1 ${n1(len - r)} ${n1(r * (1 - 0.1 * aperta))} L0 ${n1(r)} Z`} cor={pele} sombra={peleS} luz={4} brilho={[len * 0.55, -8, 14, 3, 0]} sw={SW * 0.9} />
        <path d={`M${n1(len - r - 8)} -10 A10 10 0 0 1 ${n1(len - r - 8)} 10`} fill="none" stroke={peleS} strokeWidth={2.6} />
        <path d={`M${n1(len * 0.35)} -6 L${n1(len * 0.35)} 6`} stroke={peleS} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** coraçãozinho (pop de "MÃE ❤️") */
export const Coracao: React.FC<{ r?: number; cor?: string }> = ({ r = 18, cor = "#ff3b5c" }) => (
  <path transform={`scale(${n1((r / 14) * 100) / 100})`} d="M0 10 C-18 -2 -15 -17 -5 -17 C-1 -17 0 -13 0 -12 C0 -13 1 -17 5 -17 C15 -17 18 -2 0 10 Z" fill={cor} stroke={C.linha} strokeWidth={3.2} strokeLinejoin="round" />
);

/* ------------------------------------------------------------------ AVIÃOZINHO DE PAPEL (o vídeo enviado) */
/** Origem = PONTA do nariz; o avião aponta para +x. ~ 150 × 90 (escala 1). `bate` 0…1 = asa tremendo (flap). `rotulo` desenha
 *  o pedaço de rótulo "VITAMINA C" grudado no nariz (0…1 = presença; `tremula` = sacode no vento). */
export const AviaoPapel: React.FC<{ s?: number; rot?: number; bate?: number; rotulo?: number; tremula?: number; sy?: number }> = ({ s = 1, rot = 0, bate = 0, rotulo = 0, tremula = 0, sy = 1 }) => {
  const asa = 1 - 0.25 * Math.abs(bate);
  return (
    <g transform={`rotate(${n1(rot)}) scale(${n1(s * 100) / 100} ${n1(s * sy * 100) / 100})`}>
      {rotulo > 0 && <RotuloSolto s={0.62 * rotulo} rot={-14 + tremula * 14} x={-70} y={28} />}
      {/* asa de baixo (sombra) */}
      <path d={`M0 0 L-150 ${n1(46 * asa)} L-118 6 Z`} fill="#c9d6e8" stroke={C.linha} strokeWidth={SW * 0.8} strokeLinejoin="round" />
      {/* corpo / quilha */}
      <path d="M0 0 L-128 22 L-104 34 Z" fill="#dfe8f5" stroke={C.linha} strokeWidth={SW * 0.8} strokeLinejoin="round" />
      {/* asa de cima */}
      <path d={`M0 0 L-150 ${n1(-56 * asa)} L-112 2 Z`} fill="#ffffff" stroke={C.linha} strokeWidth={SW * 0.8} strokeLinejoin="round" />
      {/* faixa do vídeo (play) na asa */}
      <path d={`M-70 ${n1(-20 * asa)} L-104 ${n1(-36 * asa)} L-108 ${n1(-24 * asa)} L-76 ${n1(-10 * asa)} Z`} fill={CP3.capVerm} stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M-84 ${n1(-24 * asa)} l8 4 l-8 4 Z`} fill="#fff" />
      <path d="M0 0 L-112 2" stroke={C.linha} strokeWidth={2.4} opacity={0.5} />
    </g>
  );
};

/** pedaço do rótulo VITAMINA C arrancado (amassadinho). Origem = canto colado. */
export const RotuloSolto: React.FC<{ s?: number; rot?: number; x?: number; y?: number }> = ({ s = 1, rot = 0, x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${n1(rot)}) scale(${n1(s * 100) / 100})`}>
    <path d="M0 0 L124 -6 L128 112 L6 120 Z" fill="#fff7e6" stroke={C.linha} strokeWidth={SWD * 1.3} strokeLinejoin="round" />
    <path d="M0 0 L124 -6 L125 24 L1 30 Z" fill={CP3.laranja} />
    <text x={62} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={20} fill="#fff" stroke={CP3.laranjaS} strokeWidth={3} paintOrder="stroke" transform="rotate(-2 62 20)">VITAMINA</text>
    <text x={46} y={92} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill={CP3.laranja} stroke={C.linha} strokeWidth={3.5} paintOrder="stroke">C</text>
    <circle cx={92} cy={70} r={18} fill="#ffb347" stroke={C.linha} strokeWidth={3} />
    <circle cx={92} cy={70} r={13} fill="#ffe0a0" />
    <path d="M30 50 L60 64 M70 100 L104 92" stroke="#e7dcc4" strokeWidth={3} />
    <path d="M0 0 L124 -6 L128 112 L6 120 Z" fill="none" stroke={C.linha} strokeWidth={SWD * 1.3} strokeLinejoin="round" />
  </g>
);

/* ------------------------------------------------------------------ POTE VITAMINA C ABERTO */
const dTampa = "M-70 -224 C-70 -236 70 -236 70 -224 L70 -182 C70 -176 -70 -176 -70 -182 Z";
/** tampa branca de pressão solta (origem = centro da borda de baixo, como se estivesse no pote em y −176) */
export const TampaVitamina: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${n1(rot)}) scale(${s}) translate(0 176)`}>
    <Massa d={dTampa} cor={CP3.tampaPote} sombra={CP3.tampaPoteS} luz={5} brilho={[-40, -220, 16, 4, 0]} sw={SW}>
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-63 + i * 9} -222 L${-63 + i * 9} -186`} stroke={CP3.tampaPoteS} strokeWidth={2.4} />)}
    </Massa>
  </g>
);

/** PoteVitamina sem a tampa (gargalo com rosca + boca com cápsulas). `aberto` false = pote normal. Origem = meio do fundo. */
export const PoteVitaminaAberto: React.FC<{ descasca?: number; a?: number; s?: number; aberto?: boolean }> = ({ descasca = 0, a = 0, s = 1, aberto = true }) => {
  const id = useUid("pva"), idB = useUid("pvb");
  if (!aberto) return <PoteVitamina descasca={descasca} a={a} s={s} />;
  return (
    <g transform={`scale(${s})`}>
      {/* gargalo com rosca */}
      <path d="M-58 -176 L-58 -196 C-58 -200 58 -200 58 -196 L58 -176 Z" fill={CP3.tampaPote} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-56 -184 L56 -188 M-56 -191 L56 -195" stroke={CP3.tampaPoteS} strokeWidth={3} />
      {/* boca escura + cápsulas dentro */}
      <clipPath id={idB}><ellipse cx={0} cy={-197} rx={55} ry={9} /></clipPath>
      <ellipse cx={0} cy={-197} rx={55} ry={9} fill="#5a2a14" stroke={C.linha} strokeWidth={SW * 0.8} />
      <g clipPath={`url(#${idB})`}>
        <g transform="translate(-22 -194) rotate(-12)"><Comprimido s={0.6} sw={SW * 0.6} /></g>
        <g transform="translate(20 -192) rotate(16)"><Comprimido s={0.6} sw={SW * 0.6} /></g>
      </g>
      <clipPath id={id}><rect x={-200} y={-177} width={400} height={400} /></clipPath>
      <g clipPath={`url(#${id})`}><PoteVitamina descasca={descasca} a={a} /></g>
    </g>
  );
};

/** ponta da aba do rótulo descascando (coordenadas locais do pote, escala 1) para `descasca` 0…0,85 — onde a mão/avião "segura" */
export const pontaAba = (descasca: number): Pt => {
  const tMax = 153.2;
  const t = Math.min(Math.max(descasca, 0) / 0.85, 1) * tMax;
  const k = t + Math.min(t, 30);
  return [62 - 0.984 * k, -150 + 0.177 * k];
};
/** inverso de pontaAba no eixo x: descasca para a ponta ficar em x (local do pote) */
export const descascaPorX = (x: number) => {
  const k = Math.max(0, (62 - x) / 0.984);
  const t = k < 60 ? k / 2 : k - 30;
  return Math.min(0.85, (0.85 * t) / 153.2);
};

/** "?!" de susto */
export const Interroga: React.FC<{ k: number; tam?: number; cor?: string }> = ({ k, tam = 90, cor = C.amarelo }) => (
  <g transform={`scale(${n1(k * 100) / 100})`}>
    <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={C.linha} strokeWidth={tam * 0.14} paintOrder="stroke" strokeLinejoin="round">?!</text>
  </g>
);
