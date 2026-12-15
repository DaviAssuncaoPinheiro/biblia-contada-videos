// Peças novas do ep. 16, parte 1 (gancho, item 1 "Deus ajuda quem se ajuda", "eu já", venda curta), no traço Tinta e Papel.
// Tudo desenhado em torno da origem; posicionar com <Em> ou <PopIn>.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps } from "../../estilo/personagens";
import { Hach, rng } from "../../estilo/pecas";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
const MADEIRA = "#a8743f", MADEIRA2 = "#7a4c2c";

// ------------------------------------------------------------------ elenco
export const AMIGO: Pre = { tunica: "#6f8ea6", manto: { cor: "#c9b68f", tipo: "xale" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const VIUVA: Pre = { tunica: "#6d6aa0", manto: { cor: "#3f3b5a", tipo: "xale" }, cabelo: "#4a3a2c", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#5a5670", idade: 0.3 };
export const CONSOLA: Pre = { tunica: "#8a9a7a", manto: { cor: "#5f6a54", tipo: "faixa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
export const VIZINHO: Pre = { tunica: "#c46a3a", cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "curto" };
export const VIZINHA: Pre = { tunica: "#b56a7a", manto: { cor: "#ecdcb8", tipo: "xale" }, cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#e6cf9e" };
export const FORTAO: Pre = { tunica: "#d9b84a", manto: { cor: "#3f6f9e", tipo: "faixa" }, cabelo: "#1f1a17", barba: "curta", cabeloTipo: "curto" };
export const DOENTE: Pre = { tunica: "#b8b0a0", tunicaSombra: true, pele: "#e3c3a6", cabelo: "#5a4636", barba: "longa", barbaCor: "#6b5a48", cabeloTipo: "longo", idade: 0.4 };
export const CARROCEIRO: Pre = { tunica: "#c9a46a", manto: { cor: "#8a5a34", tipo: "faixa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
/** Hércules como estátua de mármore (nada assustador) */
export const HERCULES: Pre = { tunica: "#efeae0", tunicaSombra: true, manto: { cor: "#dcd5c6", tipo: "faixa" }, pele: "#e6e0d4", cabelo: "#cfc8ba", barba: "cheia", barbaCor: "#cfc8ba", cabeloTipo: "curto" };

// ------------------------------------------------------------------ placas / quadros
/** placa grande de madeira com a frase entre aspas (origem = centro) */
export const PlacaFrase: React.FC<{ linhas: string[]; w?: number; h?: number; tam?: number }> = ({ linhas, w = 1100, h = 360, tam = 120 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 + 16} ${-h / 2 + 22} L${w / 2 + 16} ${-h / 2 + 18} L${w / 2 + 22} ${h / 2 + 24} L${-w / 2 + 14} ${h / 2 + 28} Z`} fill={T} opacity={0.28} />
    <path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2} ${-h / 2} L${w / 2 + 6} ${h / 2} L${-w / 2 - 4} ${h / 2 + 4} Z`} fill={MADEIRA} stroke={T} strokeWidth={8} />
    <path d={`M${-w / 2 + 26} ${-h / 2 + 28} L${w / 2 - 24} ${-h / 2 + 24} L${w / 2 - 20} ${h / 2 - 24} L${-w / 2 + 22} ${h / 2 - 20} Z`} fill="#f4e6c4" stroke={T} strokeWidth={5} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <circle key={i} cx={sx * (w / 2 - 13)} cy={sy * (h / 2 - 12)} r={6} fill={COR.ouro} stroke={T} strokeWidth={2.5} />)}
    {linhas.map((l, i) => (
      <text key={i} x={0} y={-((linhas.length - 1) * tam * 1.02) / 2 + i * tam * 1.02 + tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={T} letterSpacing={2}>{l}</text>
    ))}
    <text x={-w / 2 + 70} y={-h / 2 + 140} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam * 1.5} fill={COR.verm}>“</text>
    <text x={w / 2 - 70} y={h / 2 - 10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam * 1.5} fill={COR.verm}>”</text>
  </g>
);

/** quadrinho bordado de parede (frase "de casa"), pendurado num prego; origem = centro. risco 0..1 risca a frase */
export const QuadroParede: React.FC<{ linhas: string[]; w?: number; h?: number; tam?: number; risco?: number; balanco?: number }> = ({ linhas, w = 700, h = 400, tam = 74, risco = 0, balanco = 0 }) => {
  const pregoY = -h / 2 - 90;
  return (
    <g transform={`rotate(${balanco} 0 ${pregoY})`} strokeLinejoin="round">
      <path d={`M${-w * 0.32} ${-h / 2 + 4} L0 ${pregoY} L${w * 0.32} ${-h / 2 + 4}`} fill="none" stroke={T} strokeWidth={4} />
      <circle cx={0} cy={pregoY} r={10} fill="#8a8378" stroke={T} strokeWidth={4} />
      <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={10} fill={T} opacity={0.22} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#8b5a35" stroke={T} strokeWidth={7} />
      <rect x={-w / 2 + 30} y={-h / 2 + 30} width={w - 60} height={h - 60} rx={6} fill="#f7efdc" stroke={T} strokeWidth={4} />
      <rect x={-w / 2 + 46} y={-h / 2 + 46} width={w - 92} height={h - 92} rx={4} fill="none" stroke={COR.verm} strokeWidth={3} strokeDasharray="10 8" />
      {/* florzinhas bordadas nos cantos */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
        <g key={i} transform={`translate(${sx * (w / 2 - 78)} ${sy * (h / 2 - 76)})`}>
          {[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cx={Math.cos((g * Math.PI) / 180) * 11} cy={Math.sin((g * Math.PI) / 180) * 11} rx={9} ry={6} transform={`rotate(${g} ${Math.cos((g * Math.PI) / 180) * 11} ${Math.sin((g * Math.PI) / 180) * 11})`} fill={i % 2 ? COR.rosa : "#e8b04a"} stroke={T} strokeWidth={2} />)}
          <circle r={5} fill={COR.verm} stroke={T} strokeWidth={2} />
          <path d={`M${-sx * 18} ${sy * 6} q${-sx * 14} ${sy * 4} ${-sx * 26} ${sy * 16}`} stroke={COR.salvia2} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {linhas.map((l, i) => (
        <text key={i} x={0} y={-((linhas.length - 1) * tam * 1.05) / 2 + i * tam * 1.05 + tam * 0.34} textAnchor="middle" fontFamily={FONTE.mao} fontSize={tam} fill="#3f5a7a">{l}</text>
      ))}
      {risco > 0 && linhas.map((l, i) => {
        const y = -((linhas.length - 1) * tam * 1.05) / 2 + i * tam * 1.05;
        const L = l.length * tam * 0.48 + 30;
        const r = Math.max(0, Math.min(1, risco * linhas.length - i));
        return r > 0 ? <path key={"r" + i} d={`M${-L / 2} ${y + 6} L${-L / 2 + L * r} ${y - 4}`} stroke={COR.verm} strokeWidth={12} strokeLinecap="round" /> : null;
      })}
    </g>
  );
};

/** balão de fala com a frase tapada por tarja preta (laço aberto do item 4); origem = centro, cauda para baixo-esquerda */
export const BalaoTarja: React.FC<{ w?: number; h?: number; cauda?: [number, number]; k?: number; a?: number }> = ({ w = 560, h = 210, cauda = [-120, 190], k = 1, a = 0 }) => {
  if (k <= 0.01) return null;
  const tr = Math.sin(a * 40) * 1.5;
  return (
    <g transform={`scale(${0.6 + 0.4 * k})`} opacity={Math.min(1, k * 2)} strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 16} ${w / 2} ${-h / 2} Q${w / 2 + 16} 0 ${w / 2} ${h / 2} L${cauda[0] * 0.3 + 40} ${h / 2} L${cauda[0]} ${cauda[1]} L${cauda[0] * 0.3 - 30} ${h / 2} L${-w / 2} ${h / 2} Q${-w / 2 - 16} 0 ${-w / 2} ${-h / 2} Z`}
        fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      <path d={`M${-w / 2 + 40} -54 L${w / 2 - 40} -60 L${w / 2 - 36} -6 L${-w / 2 + 44} 0 Z`} fill={T} transform={`translate(${tr} 0)`} />
      <path d={`M${-w / 2 + 40} 12 L${w / 2 - 110} 8 L${w / 2 - 106} 60 L${-w / 2 + 44} 64 Z`} fill={T} transform={`translate(${-tr} 0)`} />
      <text x={0} y={-16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.papelClaro} letterSpacing={6}>• • • • •</text>
      <text x={w / 2 - 62} y={58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm}>?</text>
    </g>
  );
};

// ------------------------------------------------------------------ velório (delicado)
/** vela acesa num castiçal; origem = base */
export const Vela: React.FC<{ a: number; h?: number; s?: number; k?: number }> = ({ a, h = 150, s = 1, k = 0 }) => {
  const b = Math.sin(a * 11 + k) * 4 + Math.sin(a * 6.1 + k * 2) * 2;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round">
      <ellipse cx={0} cy={-h - 40} rx={90} ry={110} fill="#ffe7a8" opacity={0.35} />
      <path d="M-46 0 L46 0 L36 -18 L-36 -18 Z" fill={COR.ouro} stroke={T} strokeWidth={4} />
      <rect x={-22} y={-h - 18} width={44} height={h} rx={6} fill="#f7f1e3" stroke={T} strokeWidth={4} />
      <path d={`M-22 ${-h - 10} q8 18 0 34`} stroke="#e6dcc6" strokeWidth={6} fill="none" />
      <path d={`M0 ${-h - 18} L0 ${-h - 30}`} stroke={T} strokeWidth={3} />
      <path d={`M-12 ${-h - 30} C-16 ${-h - 50} ${b} ${-h - 66} ${b * 1.3} ${-h - 86} C${10 + b} ${-h - 66} 16 ${-h - 50} 12 ${-h - 30} Q0 ${-h - 22} -12 ${-h - 30} Z`} fill="#f2b84b" stroke={T} strokeWidth={3} />
      <path d={`M-5 ${-h - 32} C-6 ${-h - 44} ${b * 0.5} ${-h - 52} ${b * 0.7} ${-h - 62} C${5 + b * 0.5} ${-h - 46} 6 ${-h - 40} 5 ${-h - 32} Z`} fill="#fff6d8" />
    </g>
  );
};

/** coroa de flores num tripé, com faixa lilás (sem nada mórbido); origem = chão */
export const CoroaFlores: React.FC<{ s?: number; faixa?: string }> = ({ s = 1, faixa = "SAUDADE" }) => {
  const g = rng(11);
  const cy = -420, R = 150;
  const flores = Array.from({ length: 22 }, (_, i) => {
    const t = (i / 22) * Math.PI * 2;
    return { x: Math.cos(t) * R, y: cy + Math.sin(t) * R, c: ["#f6f0e2", "#eba39a", "#e8c45a", "#f6f0e2", "#c9a3c9"][i % 5], r: 22 + g() * 10 };
  });
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round">
      <path d={`M-90 0 L0 ${cy + 60} L90 0 M0 ${cy + 60} L0 0`} stroke={T} strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d={`M-90 0 L0 ${cy + 60} L90 0 M0 ${cy + 60} L0 0`} stroke={MADEIRA2} strokeWidth={6} strokeLinecap="round" fill="none" />
      <circle cx={0} cy={cy} r={R + 34} fill="#6f8a5a" stroke={T} strokeWidth={6} />
      <circle cx={0} cy={cy} r={R - 40} fill="none" stroke={T} strokeWidth={6} />
      <circle cx={0} cy={cy} r={R - 42} fill={COR.papel} opacity={0} />
      {Array.from({ length: 30 }, (_, i) => {
        const t = (i / 30) * Math.PI * 2;
        return <ellipse key={"f" + i} cx={Math.cos(t) * (R + 22)} cy={cy + Math.sin(t) * (R + 22)} rx={22} ry={10} transform={`rotate(${(t * 180) / Math.PI + 60} ${Math.cos(t) * (R + 22)} ${cy + Math.sin(t) * (R + 22)})`} fill="#8fae6f" stroke={T} strokeWidth={3} />;
      })}
      {flores.map((f, i) => (
        <g key={i}>
          <circle cx={f.x} cy={f.y} r={f.r} fill={f.c} stroke={T} strokeWidth={3.5} />
          <path d={`M${f.x - f.r * 0.5} ${f.y} q${f.r * 0.5} ${-f.r * 0.6} ${f.r} 0`} stroke={T} strokeWidth={2} fill="none" opacity={0.6} />
          <circle cx={f.x} cy={f.y} r={f.r * 0.28} fill="#e8b04a" stroke={T} strokeWidth={2} />
        </g>
      ))}
      {/* faixa */}
      <path d={`M-40 ${cy + R - 6} L-130 ${cy + R + 190} L-86 ${cy + R + 170} L-70 ${cy + R + 214} L10 ${cy + R + 10} Z`} fill="#b8a3c9" stroke={T} strokeWidth={4} />
      <path d={`M30 ${cy + R - 6} L130 ${cy + R + 170} L84 ${cy + R + 160} L76 ${cy + R + 204} L-6 ${cy + R + 14} Z`} fill="#b8a3c9" stroke={T} strokeWidth={4} />
      <path d={`M-150 ${cy + R - 40} L150 ${cy + R - 46} L146 ${cy + R + 20} L-146 ${cy + R + 26} Z`} fill="#c9b6d8" stroke={T} strokeWidth={5} />
      <text x={0} y={cy + R + 2} textAnchor="middle" fontFamily={FONTE.mao} fontSize={44} fill={T}>{faixa}</text>
    </g>
  );
};

/** retrato emoldurado (vovó sorrindo) num cavalete; origem = chão */
export const Retrato: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-60 0 L-10 -300 M60 0 L10 -300 M0 -260 L40 0" stroke={T} strokeWidth={12} strokeLinecap="round" />
    <path d="M-60 0 L-10 -300 M60 0 L10 -300 M0 -260 L40 0" stroke={MADEIRA} strokeWidth={5} strokeLinecap="round" />
    <rect x={-130} y={-500} width={260} height={320} rx={12} fill={COR.ouro} stroke={T} strokeWidth={7} />
    <rect x={-104} y={-474} width={208} height={268} rx={8} fill="#cfe0e6" stroke={T} strokeWidth={4} />
    {/* vovó */}
    <path d="M-80 -206 C-80 -280 80 -280 80 -206 Z" fill="#b56a7a" stroke={T} strokeWidth={4} />
    <circle cx={0} cy={-336} r={52} fill="#e8e2d6" stroke={T} strokeWidth={4} />
    <circle cx={0} cy={-394} r={22} fill="#e8e2d6" stroke={T} strokeWidth={4} />
    <ellipse cx={0} cy={-320} rx={40} ry={44} fill={COR.pele} stroke={T} strokeWidth={4} />
    <path d="M-38 -332 C-36 -366 36 -366 38 -332 C24 -350 -24 -350 -38 -332 Z" fill="#e8e2d6" stroke={T} strokeWidth={3} />
    <path d="M-20 -324 q6 -6 12 0 M8 -324 q6 -6 12 0" stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M-12 -300 q12 10 24 0" stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
    <ellipse cx={-22} cy={-306} rx={6} ry={4} fill="#d9776a" opacity={0.5} /><ellipse cx={22} cy={-306} rx={6} ry={4} fill="#d9776a" opacity={0.5} />
    <g fill="none" stroke={T} strokeWidth={2.5}><circle cx={-14} cy={-322} r={11} /><circle cx={14} cy={-322} r={11} /></g>
    {/* fitinha lilás no canto */}
    <path d="M70 -500 L130 -440 L130 -470 L100 -500 Z" fill="#b8a3c9" stroke={T} strokeWidth={3} />
  </g>
);

/** mesinha com toalha; origem = chão */
export const Mesinha: React.FC<{ w?: number; h?: number }> = ({ w = 520, h = 200 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 + 30} 0 L${-w / 2 + 40} ${-h} M${w / 2 - 30} 0 L${w / 2 - 40} ${-h}`} stroke={T} strokeWidth={14} strokeLinecap="round" />
    <path d={`M${-w / 2 + 30} 0 L${-w / 2 + 40} ${-h} M${w / 2 - 30} 0 L${w / 2 - 40} ${-h}`} stroke={MADEIRA2} strokeWidth={6} strokeLinecap="round" />
    <path d={`M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2 + 10} ${-h + 90} C${w / 4} ${-h + 110} ${-w / 4} ${-h + 80} ${-w / 2 - 10} ${-h + 96} Z`} fill="#f4ecdc" stroke={T} strokeWidth={5} />
    <path d={`M${-w / 2 - 6} ${-h + 80} C${-w / 4} ${-h + 66} ${w / 4} ${-h + 94} ${w / 2 + 8} ${-h + 76}`} stroke={COR.verm} strokeWidth={3} fill="none" strokeDasharray="8 6" />
  </g>
);

/** lencinho branco (na mão) */
export const Lenco: React.FC = () => (
  <path d="M-18 -16 L16 -22 L22 14 C6 26 -10 24 -20 14 Z" fill="#fbf8f1" stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
);

// ------------------------------------------------------------------ fábula grega (Esopo: Hércules e o carroceiro)
/** gregas (meandro) — faixa horizontal de largura w */
export const Meandro: React.FC<{ w: number; cor?: string; y?: number }> = ({ w, cor = COR.verm, y = 0 }) => {
  const n = Math.floor(w / 40);
  const d = Array.from({ length: n }, (_, i) => { const x = -w / 2 + i * 40; return `M${x} ${y + 12} L${x} ${y - 12} L${x + 28} ${y - 12} L${x + 28} ${y + 4} L${x + 12} ${y + 4} L${x + 12} ${y - 4}`; }).join(" ");
  return <path d={d} stroke={cor} strokeWidth={4} fill="none" strokeLinecap="square" />;
};

/** carroça de lado com a roda da frente afundada na lama; origem = chão no meio. afunda 0..1 */
export const Carroca: React.FC<{ afunda?: number; balanco?: number }> = ({ afunda = 1, balanco = 0 }) => {
  const dy = 64 * afunda;
  return (
    <g strokeLinejoin="round">
      <g transform={`rotate(${-6 * afunda + balanco} -150 ${-60})`}>
        <path d="M-260 -150 L170 -150 L190 -60 L-240 -60 Z" fill={MADEIRA} stroke={T} strokeWidth={6} />
        <path d="M-250 -120 L180 -120 M-150 -150 L-140 -60 M0 -150 L4 -60 M110 -150 L118 -60" stroke={T} strokeWidth={3} opacity={0.6} />
        <path d="M-260 -110 L-400 -70" stroke={T} strokeWidth={14} strokeLinecap="round" /><path d="M-260 -110 L-400 -70" stroke={MADEIRA2} strokeWidth={6} strokeLinecap="round" />
        {/* carga: sacos */}
        <path d="M-200 -150 C-210 -210 -120 -220 -110 -150 Z M-100 -150 C-110 -230 0 -236 10 -150 Z M20 -150 C10 -200 100 -210 110 -150 Z" fill="#d8c08a" stroke={T} strokeWidth={5} />
      </g>
      {/* roda de trás (livre) */}
      <g transform="translate(-160 -44)">
        <circle r={62} fill="none" stroke={T} strokeWidth={16} /><circle r={62} fill="none" stroke={MADEIRA2} strokeWidth={7} />
        {[0, 45, 90, 135].map((g) => <path key={g} d={`M${Math.cos((g * Math.PI) / 180) * -58} ${Math.sin((g * Math.PI) / 180) * -58} L${Math.cos((g * Math.PI) / 180) * 58} ${Math.sin((g * Math.PI) / 180) * 58}`} stroke={T} strokeWidth={6} />)}
        <circle r={12} fill={MADEIRA2} stroke={T} strokeWidth={4} />
      </g>
      {/* roda da frente, afundada */}
      <g transform={`translate(110 ${-44 + dy})`}>
        <circle r={62} fill="none" stroke={T} strokeWidth={16} /><circle r={62} fill="none" stroke={MADEIRA2} strokeWidth={7} />
        {[20, 65, 110, 155].map((g) => <path key={g} d={`M${Math.cos((g * Math.PI) / 180) * -58} ${Math.sin((g * Math.PI) / 180) * -58} L${Math.cos((g * Math.PI) / 180) * 58} ${Math.sin((g * Math.PI) / 180) * 58}`} stroke={T} strokeWidth={6} />)}
        <circle r={12} fill={MADEIRA2} stroke={T} strokeWidth={4} />
      </g>
      {/* lama por cima da roda da frente */}
      <path d="M-30 -4 C0 -40 50 -44 80 -30 C110 -52 170 -50 210 -26 C250 -30 290 -12 300 10 L-50 10 Z" fill="#6b4a30" stroke={T} strokeWidth={5} />
      <path d="M10 -14 q20 -8 40 -2 M140 -26 q20 -6 40 2 M220 -10 q14 -4 26 2" stroke="#9a7650" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** clava de Hércules (segurada pela ponta fina, em (0,0)) */
export const Clava: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round">
    <path d="M-8 10 L-22 -150 C-30 -190 30 -200 26 -150 L10 12 Z" fill="#dcd5c6" stroke={T} strokeWidth={5} />
    <path d="M-12 -110 l8 4 M14 -130 l-8 4 M-14 -160 l8 4" stroke={T} strokeWidth={3} />
  </g>
);

/** pedestal grego simples; origem = chão, topo em y = -h */
export const PedestalGrego: React.FC<{ w?: number; h?: number; txt?: string }> = ({ w = 200, h = 120, txt }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 - 20} 0 L${w / 2 + 20} 0 L${w / 2 + 12} -22 L${-w / 2 - 12} -22 Z`} fill="#d6ccb8" stroke={T} strokeWidth={5} />
    <path d={`M${-w / 2} -22 L${w / 2} -22 L${w / 2 - 6} ${-h + 22} L${-w / 2 + 6} ${-h + 22} Z`} fill="#e8e0d0" stroke={T} strokeWidth={5} />
    <path d={`M${-w / 2 - 16} ${-h + 22} L${w / 2 + 16} ${-h + 22} L${w / 2 + 10} ${-h} L${-w / 2 - 10} ${-h} Z`} fill="#d6ccb8" stroke={T} strokeWidth={5} />
    {txt && <text x={0} y={-h / 2 + 12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={T} letterSpacing={3}>{txt}</text>}
  </g>
);

// ------------------------------------------------------------------ trabalho
/** enxada: cabo do ponto (0,0) na direção `ang` (graus), comprimento L; lâmina na ponta */
export const Enxada: React.FC<{ ang: number; L?: number; de?: number }> = ({ ang, L = 430, de = -150 }) => {
  const r = (ang * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  const x0 = c * de, y0 = s * de, x1 = c * (L + de), y1 = s * (L + de);
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={T} strokeWidth={17} />
      <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={MADEIRA} strokeWidth={9} />
      <g transform={`translate(${x1} ${y1}) rotate(${ang})`}>
        <path d="M-6 -10 L10 -12 L16 54 C10 66 -14 66 -18 56 Z" fill="#9aa4aa" stroke={T} strokeWidth={5} />
      </g>
    </g>
  );
};

/** canteiro de terra com sulcos e brotinhos (largura w); origem = topo do canteiro no meio */
export const Canteiro: React.FC<{ w?: number; brotos?: number }> = ({ w = 1400, brotos = 1 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} 10 C${-w / 4} -14 ${w / 4} -10 ${w / 2} 6 L${w / 2 + 60} 260 L${-w / 2 - 60} 260 Z`} fill="#8a6440" stroke={T} strokeWidth={6} />
    {[40, 100, 170].map((y, i) => <path key={y} d={`M${-w / 2 - i * 20} ${y} C${-w / 4} ${y - 18} ${w / 4} ${y + 10} ${w / 2 + i * 20} ${y - 6}`} stroke="#5f4228" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    {brotos > 0 && Array.from({ length: 9 }, (_, i) => {
      const x = -w / 2 + 120 + i * ((w - 240) / 8), y = 34 + (i % 2) * 64;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${brotos})`}>
          <path d="M0 0 L0 -26" stroke={T} strokeWidth={4} />
          <path d="M0 -20 C-18 -34 -30 -22 -22 -14 C-14 -10 -6 -14 0 -20 Z M0 -24 C16 -40 30 -30 24 -20 C16 -14 8 -18 0 -24 Z" fill="#8fae6f" stroke={T} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

// ------------------------------------------------------------------ prêmio
/** pódio de 3 degraus (1º no meio); origem = chão no meio */
export const Podio: React.FC = () => (
  <g strokeLinejoin="round">
    {([[-260, 150, "2"], [0, 250, "1"], [260, 100, "3"]] as [number, number, string][]).map(([x, h, n]) => (
      <g key={n}>
        <path d={`M${x - 130} 0 L${x + 130} 0 L${x + 128} ${-h} L${x - 128} ${-h} Z`} fill={n === "1" ? "#f0d488" : "#e6dcc6"} stroke={T} strokeWidth={6} />
        <text x={x} y={-h / 2 + 30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={90} fill={n === "1" ? COR.verm : T}>{n}</text>
      </g>
    ))}
  </g>
);

/** troféu grande com plaquinha; origem = base */
export const Trofeu: React.FC<{ txt?: string; brilho?: number }> = ({ txt = "AJUDA DE DEUS", brilho = 0 }) => (
  <g strokeLinejoin="round">
    {brilho > 0 && <circle cx={0} cy={-180} r={200} fill="#fff1c4" opacity={0.6 * brilho} />}
    <path d="M-100 -300 C-180 -300 -180 -200 -90 -190" fill="none" stroke={T} strokeWidth={22} />
    <path d="M-100 -300 C-180 -300 -180 -200 -90 -190" fill="none" stroke={COR.ouro} strokeWidth={11} />
    <path d="M100 -300 C180 -300 180 -200 90 -190" fill="none" stroke={T} strokeWidth={22} />
    <path d="M100 -300 C180 -300 180 -200 90 -190" fill="none" stroke={COR.ouro} strokeWidth={11} />
    <path d="M-110 -330 L110 -330 C110 -200 60 -150 0 -146 C-60 -150 -110 -200 -110 -330 Z" fill="#e8c45a" stroke={T} strokeWidth={7} />
    <path d="M-80 -310 C-80 -240 -50 -200 -20 -186" stroke="#fff1c4" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-20 -146 L-24 -90 L24 -90 L20 -146 Z" fill="#d6a13e" stroke={T} strokeWidth={6} />
    <path d="M-90 0 L90 0 L80 -90 L-80 -90 Z" fill="#7a4c2c" stroke={T} strokeWidth={6} />
    <path d="M-62 -22 L62 -22 L58 -68 L-58 -68 Z" fill="#e8c45a" stroke={T} strokeWidth={3.5} />
    <text x={0} y={-36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={txt.length > 9 ? 17 : 24} fill={T}>{txt}</text>
  </g>
);

// ------------------------------------------------------------------ fraqueza / buraco
/** chuvinha fria caindo numa área */
export const Chuva: React.FC<{ a: number; x0: number; x1: number; y0: number; y1: number; n?: number; op?: number }> = ({ a, x0, x1, y0, y1, n = 40, op = 0.6 }) => {
  const g = rng(5);
  const gotas = Array.from({ length: n }, () => [g(), g()]);
  return (
    <g stroke="#8fadc0" strokeWidth={4} strokeLinecap="round" opacity={op}>
      {gotas.map(([u, v], i) => {
        const t = (a * 1.3 + v) % 1;
        const x = x0 + u * (x1 - x0) - t * 40, y = y0 + t * (y1 - y0);
        return <path key={i} d={`M${x} ${y} l-10 34`} />;
      })}
    </g>
  );
};

/** corte do buraco (poço seco): paredes de terra e pedra, boca lá em cima; `luz` 0..1 aquece tudo. Desenha a tela inteira. */
export const Buraco: React.FC<{ luz?: number; bocaY?: number; x0?: number; x1?: number }> = ({ luz = 0, bocaY = 110, x0 = 560, x1 = 1360 }) => {
  const terra = luz > 0.5 ? "#9a7a58" : "#6e6258";
  const fundo = "#3e3a40";
  const g = rng(21);
  const pedras = Array.from({ length: 26 }, (_, i) => {
    const esq = i % 2 === 0;
    return { x: esq ? x0 - 40 - g() * 400 : x1 + 40 + g() * 400, y: bocaY + 80 + g() * 860, r: 26 + g() * 30 };
  });
  return (
    <g strokeLinejoin="round">
      {/* céu lá em cima */}
      <rect x={-100} y={-200} width={2120} height={bocaY + 220} fill={luz > 0 ? "#f6e7b8" : "#c9d3d6"} />
      {/* fundo do buraco */}
      <rect x={x0 - 20} y={bocaY - 10} width={x1 - x0 + 40} height={1200} fill={fundo} />
      <path d={`M${x0} ${bocaY + 40} C${x0 + 200} ${bocaY + 300} ${x0 + 80} ${bocaY + 700} ${x0 + 160} 1160 L${x1 - 160} 1160 C${x1 - 60} ${bocaY + 700} ${x1 - 220} ${bocaY + 300} ${x1} ${bocaY + 40} Z`} fill="#4b4650" />
      <Hach id="burH" clip="burC" x0={x0} y0={bocaY} x1={x1} y1={1100} ang={-60} gap={16} op={0.35} seed={3} />
      <clipPath id="burC"><rect x={x0} y={bocaY} width={x1 - x0} height={1000} /></clipPath>
      {/* paredes */}
      <path d={`M-100 ${bocaY} L${x0 + 10} ${bocaY} C${x0 - 30} ${bocaY + 300} ${x0 + 40} ${bocaY + 620} ${x0 - 10} 1180 L-100 1180 Z`} fill={terra} stroke={T} strokeWidth={8} />
      <path d={`M2020 ${bocaY} L${x1 - 10} ${bocaY} C${x1 + 30} ${bocaY + 300} ${x1 - 40} ${bocaY + 620} ${x1 + 10} 1180 L2020 1180 Z`} fill={terra} stroke={T} strokeWidth={8} />
      {pedras.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.r * 1.3} ry={p.r} fill={luz > 0.5 ? "#b8a07e" : "#857a70"} stroke={T} strokeWidth={4} opacity={0.9} />)}
      {/* grama na boca */}
      <path d={`M-100 ${bocaY} L${x0 + 10} ${bocaY} M${x1 - 10} ${bocaY} L2020 ${bocaY}`} stroke="#6f8a5a" strokeWidth={22} />
      <path d={`M-100 ${bocaY} L${x0 + 10} ${bocaY} M${x1 - 10} ${bocaY} L2020 ${bocaY}`} stroke={T} strokeWidth={4} transform="translate(0 12)" />
      {/* chão do buraco */}
      <path d={`M${x0 - 60} 1000 C${x0 + 200} 980 ${x1 - 200} 990 ${x1 + 60} 1004 L${x1 + 60} 1200 L${x0 - 60} 1200 Z`} fill="#5a5048" stroke={T} strokeWidth={6} />
    </g>
  );
};

/** monte de coberta (pessoa sentada no chão: a coberta tapa as pernas); origem = chão no meio */
export const CobertaSentado: React.FC<{ w?: number; cor?: string }> = ({ w = 360, cor = "#a4643f" }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} 20 C${-w / 2} -40 ${-w / 4} -70 0 -66 C${w / 4} -70 ${w / 2 - 20} -40 ${w / 2 + 30} 10 L${w / 2 + 40} 220 L${-w / 2 - 10} 220 Z`} fill={cor} stroke={T} strokeWidth={6} />
    <path d={`M${-w / 4} -50 q20 60 0 120 M${w / 6} -56 q-20 60 4 130`} stroke={T} strokeWidth={3} fill="none" opacity={0.45} />
    <path d={`M${-w / 2 + 6} 0 L${w / 2 + 22} -6 M${-w / 2 + 2} 70 L${w / 2 + 30} 64 M${-w / 2} 140 L${w / 2 + 34} 134`} stroke="#e8c27a" strokeWidth={10} />
    <path d={`M${-w / 2 + 6} 18 L${w / 2 + 24} 12 M${-w / 2 + 2} 88 L${w / 2 + 30} 82`} stroke="#6f3b26" strokeWidth={5} strokeDasharray="12 10" />
  </g>
);

/** esteira (tapete de palha) no chão; origem = centro */
export const Esteira: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} -16 L${w / 2} -22 L${w / 2 + 30} 30 L${-w / 2 - 30} 36 Z`} fill="#d8c08a" stroke={T} strokeWidth={5} />
    {Array.from({ length: Math.floor(w / 40) }, (_, i) => <path key={i} d={`M${-w / 2 + 20 + i * 40} -16 L${-w / 2 + 6 + i * 42} 32`} stroke={T} strokeWidth={2} opacity={0.4} />)}
  </g>
);

/** enfeites gregos das páginas do livro de fábulas (coordenadas de tela: livro em (960,600), 1520x640) */
export const LivroFabulaVazio: React.FC = () => (
  <g>
    {[585, 1335].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <Meandro w={600} y={352} />
        <Meandro w={600} y={866} />
      </g>
    ))}
  </g>
);
