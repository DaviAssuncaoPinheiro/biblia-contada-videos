// Ep. 18 — peças-chave compartilhadas: a PORTA DOURADA (quadro 0 e final) e a CHAVE "1 PALAVRA" → "CONHECER" (planta e paga).
import React from "react";
import { Fio, Somb } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
export const OURO = { c: "#f2c94c", m: "#e0a93a", e: "#b97f24", luz: "#fff4c8", pedra: "#efe4cf", pedraS: "#d9c9ab" } as const;

/**
 * Porta dourada em arco, dentro de um batente de pedra clara. Base (chão) no meio em (0,0); largura do vão 460, altura 760.
 * `abre` 0..1 (a folha gira pela dobradiça da esquerda; 0 = fechada) · `luz` 0..1 (brilho que vaza pelo vão/fresta)
 * `treme` px (porta sacudindo quando alguém bate/fecha) · `dentro` = o que aparece no vão quando abre (ex.: Jesus).
 */
export const PortaDourada: React.FC<{ abre?: number; luz?: number; treme?: number; dentro?: React.ReactNode; fechadura?: number; id?: string }> = ({
  abre = 0, luz = 0, treme = 0, dentro, fechadura = 0, id = "pd18",
}) => {
  const W = 460, Hh = 760, r = W / 2;
  const vao = `M${-W / 2} 0 L${-W / 2} ${-Hh + r} A${r} ${r} 0 0 1 ${W / 2} ${-Hh + r} L${W / 2} 0 Z`;
  const k = Math.max(0, Math.min(1, abre));
  const sx = Math.cos((Math.pow(k, 0.8) * Math.PI) / 2.1); // a folha "fecha" na horizontal (dobradiça à esquerda)
  return (
    <g>
      <defs>
        <clipPath id={`${id}v`}><path d={vao} /></clipPath>
        <radialGradient id={`${id}g`} cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor={OURO.luz} />
          <stop offset="1" stopColor="#ffd77a" />
        </radialGradient>
      </defs>
      {/* halo de luz atrás do batente */}
      {luz > 0 && <ellipse cx={0} cy={-Hh * 0.5} rx={W * 0.85} ry={Hh * 0.62} fill={OURO.luz} opacity={0.5 * luz} filter="url(#bri2)" />}
      {/* batente de pedra */}
      <path d={`M${-W / 2 - 70} 0 L${-W / 2 - 70} ${-Hh + r} A${r + 70} ${r + 70} 0 0 1 ${W / 2 + 70} ${-Hh + r} L${W / 2 + 70} 0 Z`} fill={OURO.pedra} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <Somb d={`M${W / 2 + 10} 0 L${W / 2 + 70} 0 L${W / 2 + 70} ${-Hh + r} L${W / 2 + 10} ${-Hh + r} Z`} op={0.14} />
      {[-1, 1].map((l) => [0.15, 0.35, 0.55].map((f) => (
        <Fio key={`${l}${f}`} d={`M${l * (W / 2 + 6)} ${-Hh * f} L${l * (W / 2 + 64)} ${-Hh * f}`} sw={2.4} op={0.35} cor={L} />
      )))}
      {/* fecho do arco */}
      <path d={`M-26 ${-Hh - 64} L26 ${-Hh - 64} L18 ${-Hh + 6} L-18 ${-Hh + 6} Z`} fill={OURO.pedraS} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* vão: luz (dentro) */}
      <g clipPath={`url(#${id}v)`}>
        <rect x={-W / 2} y={-Hh - 10} width={W} height={Hh + 10} fill={luz > 0 || k > 0 ? `url(#${id}g)` : "#6d4a1e"} />
        {dentro}
        {/* folha da porta */}
        <g transform={`translate(${-W / 2} 0) scale(${sx} 1) translate(${W / 2 + treme} 0)`}>
          <path d={vao} fill={OURO.c} stroke={L} strokeWidth={5} strokeLinejoin="round" />
          {/* almofadas */}
          <path d={`M${-W / 2 + 46} -60 L${-W / 2 + 46} ${-Hh + r + 20} A${r - 46} ${r - 46} 0 0 1 ${W / 2 - 46} ${-Hh + r + 20} L${W / 2 - 46} -60 Z`} fill={OURO.m} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M-4 -60 L-4 ${-Hh + 70} M4 -60 L4 ${-Hh + 70}`} stroke={L} strokeWidth={3} opacity={0.5} />
          <Somb d={`M${-W / 2} 0 L${-W / 2} ${-Hh + r} L${-W / 2 + 40} ${-Hh + r} L${-W / 2 + 40} 0 Z`} op={0.13} />
          <Fio d={`M${-W / 2 + 70} ${-Hh + 210} q40 -60 120 -70`} sw={5} op={0.55} cor="#fff3c0" />
          {/* maçaneta + fechadura (brilha com `fechadura`) */}
          <g transform={`translate(${W / 2 - 78} ${-Hh * 0.43})`}>
            {fechadura > 0 && <circle r={58} fill={OURO.luz} opacity={0.75 * fechadura} filter="url(#bri2)" />}
            <circle r={22} fill={OURO.e} stroke={L} strokeWidth={4} />
            <circle r={8} fill="#fff1b8" />
            <path d="M-12 40 L12 40 L12 96 L-12 96 Z" fill={OURO.e} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            <path d="M0 56 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M-3 60 L-5 82 L5 82 L3 60" fill={L} />
          </g>
        </g>
        {/* fresta de luz quando entreaberta */}
        {k > 0 && k < 0.98 && <rect x={-W / 2 + W * sx - 4} y={-Hh} width={6 + 14 * (1 - sx)} height={Hh} fill="#fff" opacity={0.5 * Math.sin(Math.PI * k)} />}
      </g>
      <path d={vao} fill="none" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {/* degrau */}
      <path d={`M${-W / 2 - 110} 0 L${W / 2 + 110} 0 L${W / 2 + 90} 34 L${-W / 2 - 90} 34 Z`} fill={OURO.pedraS} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/**
 * Chave dourada com etiqueta pendurada por um fio. Origem = argola da chave; a chave aponta para baixo (comprimento ≈ 230).
 * `vira` 0..1: a etiqueta gira (escala x) e troca "1 PALAVRA" por "CONHECER" no meio do giro. `brilho` 0..1. `ang` = balanço (graus).
 */
export const Chave: React.FC<{ vira?: number; brilho?: number; ang?: number; texto0?: string; texto1?: string }> = ({
  vira = 0, brilho = 0, ang = 0, texto0 = "1 PALAVRA", texto1 = "CONHECER",
}) => {
  const ex = Math.cos(Math.PI * Math.max(0, Math.min(1, vira)));
  const tx = vira < 0.5 ? texto0 : texto1;
  const cor = vira < 0.5 ? "#c8392b" : "#c8392b";
  return (
    <g transform={`rotate(${ang})`}>
      {brilho > 0 && <circle cx={0} cy={150} r={230} fill={OURO.luz} opacity={0.8 * brilho} filter="url(#bri2)" />}
      <g transform="scale(1.45)">
      {/* argola */}
      <circle cx={0} cy={0} r={46} fill="none" stroke={L} strokeWidth={30} />
      <circle cx={0} cy={0} r={46} fill="none" stroke={OURO.c} strokeWidth={20} />
      <path d="M-30 -24 q24 -26 56 -6" stroke="#fff3c0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* haste */}
      <rect x={-12} y={42} width={24} height={150} rx={8} fill={OURO.c} stroke={L} strokeWidth={5} />
      {/* dentes */}
      <path d="M12 150 L52 150 L52 172 L36 172 L36 190 L12 190 Z" fill={OURO.c} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M12 116 L40 116 L40 134 L12 134 Z" fill={OURO.c} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-6} y={50} width={6} height={130} fill="#fff3c0" opacity={0.6} />
      </g>
      {/* fio + etiqueta (pendurada à esquerda da argola) */}
      <path d="M-48 44 Q-110 90 -130 150" stroke={L} strokeWidth={4} fill="none" />
      <g transform={`translate(-130 150) rotate(${8 - ang * 0.6})`}>
        <g transform={`scale(${1.3 * Math.max(0.04, Math.abs(ex))} 1.3)`}>
          <path d="M-14 0 L14 0 L118 0 L118 92 L-118 92 L-118 0 Z" transform="translate(0 6)" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={18} r={7} fill="none" stroke={L} strokeWidth={4} />
          <text x={0} y={80} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tx.length > 9 ? 46 : 50} fill={cor}>{tx}</text>
        </g>
      </g>
    </g>
  );
};
