// Elenco e objetos do ep. 11 ("7 coisas que Deus ODEIA"), no traço Tinta e Papel.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps } from "../../estilo/personagens";
import { Labaredas } from "../07-juizo-final/elenco";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;

// ------------------------------------------------------------------ personagens
export const NABUCO: Pre = { tunica: "#d9b84a", manto: { cor: "#7a3d6a", cor2: "#5a2a4e", tipo: "capa" }, cabelo: "#1f1612", barba: "longa", barbaCor: "#1f1612", cabeloTipo: "curto" };
export const NABUCO_CAPIM: Pre = { tunica: "#b8a46a", tunicaSombra: true, cabelo: "#3a2a1e", barba: "longa", barbaCor: "#3a2a1e", cabeloTipo: "longo" };
export const ANANIAS: Pre = { tunica: "#9a8a6a", manto: { cor: "#6b4a3a", tipo: "xale" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
export const HAMA: Pre = { tunica: "#2f4a6a", manto: { cor: "#c0392b", cor2: "#8e2a20", tipo: "faixa" }, cabelo: "#1f1612", barba: "longa", barbaCor: "#1f1612", cabeloTipo: "lenco", lenco: "#d9b84a" };
export const MARDOQUEU: Pre = { tunica: "#a59a88", manto: { cor: "#5f7466", tipo: "xale" }, cabelo: "#d9d2c4", barba: "longa", barbaCor: "#ebe5d9", idade: 0.7, cabeloTipo: "lenco", lenco: "#e8dcc0" };
export const CAIM: Pre = { tunica: "#8a5a3a", cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const ABEL: Pre = { tunica: "#e2d4b4", cabelo: "#6a4a2e", barba: "nenhuma", cabeloTipo: "curto" };
export const MULHER: Pre = { tunica: "#c46a8a", manto: { cor: COR.ouro, tipo: "xale" }, cabelo: "#1f1612", barba: "nenhuma", cabeloTipo: "longo" };
export const FOFOQUEIRO: Pre = { tunica: "#b56a3a", manto: { cor: "#6f8ea6", tipo: "faixa" }, cabelo: "#5a3a26", barba: "curta", cabeloTipo: "lenco", lenco: "#d8c9a6" };
export const LIDER = (i: number): Pre => ([
  { tunica: "#f1ead8", manto: { cor: "#3f6f9e", cor2: "#2f5a86", tipo: "faixa" }, cabelo: "#3a2a20", barba: "longa", barbaCor: "#3a2a20", cabeloTipo: "lenco", lenco: "#f6efe0" },
  { tunica: "#e8dcc0", manto: { cor: "#7a3d6a", tipo: "faixa" }, cabelo: "#d9d2c4", barba: "longa", barbaCor: "#ebe5d9", idade: 0.7, cabeloTipo: "lenco", lenco: "#d9c49a" },
  { tunica: "#d8c8a6", manto: { cor: "#5f7466", tipo: "faixa" }, cabelo: "#1f1612", barba: "cheia", cabeloTipo: "lenco", lenco: "#efe6d2" },
] as Pre[])[i % 3];

// ------------------------------------------------------------------ objetos
/** pedestal de pedra com "EU" na frente; topo em y = -h */
export const Pedestal: React.FC<{ h?: number; w?: number; txt?: string }> = ({ h = 300, w = 300, txt = "EU" }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 - 30} 0 L${w / 2 + 30} 0 L${w / 2 + 20} -40 L${-w / 2 - 20} -40 Z`} fill="#b9ad98" stroke={T} strokeWidth={6} />
    <path d={`M${-w / 2} -40 L${w / 2} -40 L${w / 2 - 6} ${-h + 30} L${-w / 2 + 6} ${-h + 30} Z`} fill="#d6ccb8" stroke={T} strokeWidth={6} />
    <path d={`M${-w / 2 - 20} ${-h + 30} L${w / 2 + 20} ${-h + 30} L${w / 2 + 12} ${-h} L${-w / 2 - 12} ${-h} Z`} fill="#b9ad98" stroke={T} strokeWidth={6} />
    <text x={0} y={-h / 2 + 34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Math.min(110, w * 0.4)} fill={COR.verm}>{txt}</text>
  </g>
);

/** boi de perfil (olhando para a esquerda), base em y = 0 */
export const Boi: React.FC<{ a?: number; mastiga?: boolean }> = ({ a = 0, mastiga }) => {
  const m = mastiga ? Math.sin(a * 14) * 5 : 0;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-110, -60, 80, 130].map((x, i) => <path key={i} d={`M${x} -60 L${x + (i % 2 ? 4 : -4)} 0`} stroke={T} strokeWidth={26} />)}
      {[-110, -60, 80, 130].map((x, i) => <path key={`p${i}`} d={`M${x} -60 L${x + (i % 2 ? 4 : -4)} -6`} stroke="#8a5a3a" strokeWidth={16} />)}
      <path d="M-170 -150 C-170 -220 -90 -230 0 -226 C100 -230 190 -210 190 -140 C190 -80 140 -56 40 -56 C-60 -56 -170 -70 -170 -150 Z" fill="#9a6a44" stroke={T} strokeWidth={7} />
      <path d="M190 -170 C210 -150 214 -110 204 -80" stroke={T} strokeWidth={6} fill="none" />
      <path d="M-40 -200 C-10 -170 40 -175 60 -205" stroke="#7a5034" strokeWidth={10} fill="none" />
      <g transform={`translate(-190 -170) rotate(${m * 0.4})`}>
        <path d="M-30 -60 C-70 -90 -100 -96 -110 -80 M30 -60 C50 -100 80 -110 96 -96" stroke="#efe4cc" strokeWidth={14} fill="none" />
        <path d="M-30 -60 C-70 -90 -100 -96 -110 -80 M30 -60 C50 -100 80 -110 96 -96" stroke={T} strokeWidth={3} fill="none" />
        <path d="M-50 -60 C-50 -90 50 -90 50 -60 L50 30 C50 60 -50 60 -50 30 Z" fill="#9a6a44" stroke={T} strokeWidth={7} />
        <ellipse cx={-6} cy={50 + m * 0.4} rx={50} ry={30} fill="#d9a88a" stroke={T} strokeWidth={6} />
        <circle cx={-24} cy={48 + m * 0.4} r={6} fill={T} /><circle cx={12} cy={48 + m * 0.4} r={6} fill={T} />
        <circle cx={-26} cy={-20} r={9} fill={T} /><circle cx={22} cy={-20} r={9} fill={T} />
        <path d="M-56 -46 C-90 -40 -96 -20 -78 -14 M56 -46 C90 -40 96 -20 78 -14" stroke={T} strokeWidth={6} fill="#9a6a44" />
        {mastiga && <path d={`M-40 ${78 + m} L-70 ${100 + m} M-30 ${80 + m} L-44 ${112 + m}`} stroke="#5f8a4e" strokeWidth={6} />}
      </g>
    </g>
  );
};

/** tufo de capim (para comer) */
export const Capim: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} stroke={T} strokeWidth={4} strokeLinecap="round" fill="none">
    {[-30, -15, 0, 15, 30].map((x, i) => <path key={i} d={`M${x * 0.4} 0 Q${x * 0.8} -30 ${x * 1.3} -${54 + (i % 2) * 16}`} stroke="#5f8a4e" strokeWidth={9} />)}
    {[-30, -15, 0, 15, 30].map((x, i) => <path key={`t${i}`} d={`M${x * 0.4} 0 Q${x * 0.8} -30 ${x * 1.3} -${54 + (i % 2) * 16}`} />)}
  </g>
);

/** forca de madeira (poste alto com travessa), base em y = 0; placa com o nome — troca (0..1) risca o nome e mostra o outro */
export const Forca: React.FC<{ h?: number; nome?: string; nome2?: string; troca?: number }> = ({ h = 760, nome, nome2, troca = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-150 0 L150 0 L130 -40 L-130 -40 Z`} fill="#6b4a32" stroke={T} strokeWidth={6} />
    <rect x={-34} y={-h} width={68} height={h - 30} fill="#8a6440" stroke={T} strokeWidth={7} />
    <rect x={-40} y={-h - 30} width={420} height={56} fill="#8a6440" stroke={T} strokeWidth={7} />
    <path d={`M34 ${-h + 140} L190 ${-h + 26}`} stroke={T} strokeWidth={22} />
    <path d={`M34 ${-h + 140} L190 ${-h + 26}`} stroke="#8a6440" strokeWidth={12} />
    <path d={`M330 ${-h + 26} L330 ${-h + 200}`} stroke="#c9b07a" strokeWidth={9} />
    <path d={`M330 ${-h + 26} L330 ${-h + 200}`} stroke={T} strokeWidth={2.5} />
    {[0.25, 0.55, 0.8].map((k, i) => <path key={i} d={`M-20 ${-h * k} l40 -10`} stroke="#5a3e28" strokeWidth={4} />)}
    {nome && (
      <g transform={`translate(0 ${-h * 0.45}) rotate(-3)`}>
        <rect x={-190} y={-56} width={380} height={112} rx={8} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={T} opacity={troca > 0.6 ? 0.35 : 1}>{nome}</text>
        {troca > 0 && <path d={`M-160 0 L${-160 + 320 * Math.min(1, troca * 2)} -6`} stroke={COR.verm} strokeWidth={12} />}
        {nome2 && troca > 0.5 && (
          <g transform={`translate(10 -86) rotate(5) scale(${Math.min(1, (troca - 0.5) * 3)})`}>
            <rect x={-170} y={-50} width={340} height={100} rx={8} fill="#f6d8c8" stroke={COR.verm} strokeWidth={6} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm}>{nome2}</text>
          </g>
        )}
      </g>
    )}
  </g>
);

/** balde de pipoca */
export const Pipoca: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g strokeLinejoin="round">
    {[[-40, -96], [-10, -112], [24, -104], [46, -92], [-50, -80], [6, -88], [36, -80]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y + Math.sin(a * 6 + i) * 2} r={20} fill="#fbf3dc" stroke={T} strokeWidth={4} />
    ))}
    <path d="M-66 -76 L66 -76 L50 60 L-50 60 Z" fill="#f6edd8" stroke={T} strokeWidth={6} />
    {[-44, -10, 24].map((x, i) => <path key={i} d={`M${x} -76 L${x + 14} -76 L${x + 10} 60 L${x - 4} 60 Z`} fill={COR.verm} />)}
    <path d="M-66 -76 L66 -76 L50 60 L-50 60 Z" fill="none" stroke={T} strokeWidth={6} />
  </g>
);

/** feixe de lenha (troncos); rotulo opcional */
export const Lenha: React.FC<{ rotulo?: string }> = ({ rotulo }) => (
  <g strokeLinejoin="round">
    {[[-8, -22], [10, 0], [-4, 22]].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${[-6, 4, -2][i]})`}>
        <rect x={-120} y={-18} width={240} height={36} rx={16} fill="#8a6440" stroke={T} strokeWidth={5} />
        <ellipse cx={120} cy={0} rx={14} ry={18} fill="#d8b98a" stroke={T} strokeWidth={4} />
      </g>
    ))}
    {rotulo && <g transform="translate(0 -70) rotate(-4)"><rect x={-100} y={-30} width={200} height={56} rx={6} fill={COR.papelClaro} stroke={T} strokeWidth={4} /><text x={0} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>{rotulo}</text></g>}
  </g>
);

/** fogueira: troncos cruzados + chamas (k 0..1 = tamanho do fogo); fumaça quando apaga */
export const Fogueira: React.FC<{ a: number; k?: number; fumaca?: number }> = ({ a, k = 1, fumaca = 0 }) => (
  <g strokeLinejoin="round">
    {fumaca > 0 && [0, 1, 2].map((i) => {
      const f = (a * 0.6 + i / 3) % 1;
      return <circle key={i} cx={Math.sin(a * 2 + i) * 30} cy={-80 - f * 380} r={50 + f * 70} fill="#8a8590" opacity={fumaca * 0.45 * (1 - f)} />;
    })}
    {k > 0.02 && <g transform={`scale(${0.4 + 0.6 * k} ${k})`}><Labaredas a={a} x0={-150} x1={150} y={-10} n={7} alt={260} /></g>}
    <path d="M-200 20 L200 -30" stroke={T} strokeWidth={52} strokeLinecap="round" /><path d="M-200 20 L200 -30" stroke="#7a5434" strokeWidth={40} strokeLinecap="round" />
    <path d="M-200 -30 L200 20" stroke={T} strokeWidth={52} strokeLinecap="round" /><path d="M-200 -30 L200 20" stroke="#8a6440" strokeWidth={40} strokeLinecap="round" />
    {[-150, -70, 20, 110].map((x, i) => <circle key={i} cx={x} cy={34} r={24} fill="#9a948a" stroke={T} strokeWidth={5} />)}
  </g>
);

/** balde com água; vira (0..1) inclina e despeja */
export const Balde: React.FC<{ vira?: number; a?: number }> = ({ vira = 0, a = 0 }) => (
  <g strokeLinejoin="round">
    <g transform={`rotate(${vira * 110})`}>
      <path d="M-70 -70 C-70 -150 70 -150 70 -70" fill="none" stroke={T} strokeWidth={6} />
      <path d="M-80 -70 L80 -70 L60 70 L-60 70 Z" fill="#8fa9b8" stroke={T} strokeWidth={7} />
      <path d="M-76 -40 L76 -40 M-68 30 L68 30" stroke="#5f7a86" strokeWidth={8} />
      {vira < 0.4 && <ellipse cx={0} cy={-70} rx={76} ry={14} fill="#bcd6e4" stroke={T} strokeWidth={4} />}
    </g>
    {vira > 0.45 && Array.from({ length: 9 }, (_, i) => {
      const f = (a * 2.5 + i / 9) % 1;
      return <ellipse key={i} cx={90 + f * 60 + Math.sin(i) * 20} cy={-20 + f * 300} rx={16} ry={26} fill="#a8cde0" stroke={T} strokeWidth={3} opacity={1 - f * 0.5} />;
    })}
  </g>
);

/** celular grande com o grupo da família: mensagens aparecem (n), uma em destaque vermelho */
export type Msg = { de: string; txt: string; eu?: boolean; ruim?: boolean };
export const GrupoFamilia: React.FC<{ msgs: Msg[]; n: number; titulo?: string; w?: number; h?: number; escrevendo?: boolean }> = ({ msgs, n, titulo = "FAMÍLIA", w = 560, h = 900, escrevendo }) => {
  const vis = msgs.slice(0, Math.max(0, Math.floor(n)));
  const topo = -h / 2 + 140;
  return (
    <g strokeLinejoin="round">
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={54} fill="#2f2a2e" stroke={T} strokeWidth={8} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#efe6d2" />
      <path d={`M${-w / 2} ${-h / 2 + 34} Q${-w / 2} ${-h / 2} ${-w / 2 + 34} ${-h / 2} L${w / 2 - 34} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 34} L${w / 2} ${-h / 2 + 104} L${-w / 2} ${-h / 2 + 104} Z`} fill="#5f8a6e" />
      <circle cx={-w / 2 + 60} cy={-h / 2 + 54} r={30} fill="#d8c8a6" stroke={T} strokeWidth={4} />
      <text x={-w / 2 + 108} y={-h / 2 + 68} fontFamily={FONTE.titulo} fontSize={42} fill="#fbf8f1">{titulo}</text>
      {vis.map((m, i) => {
        const y = topo + i * 128;
        const bw = Math.min(w - 90, Math.max(200, m.txt.length * 19 + 60));
        const x = m.eu ? w / 2 - 24 - bw : -w / 2 + 24;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={104} rx={18} fill={m.ruim ? "#f6d0c4" : m.eu ? "#d8ecc8" : COR.papelClaro} stroke={m.ruim ? COR.verm : T} strokeWidth={m.ruim ? 6 : 4} />
            <text x={x + 18} y={y + 34} fontFamily={FONTE.titulo} fontSize={26} fill={m.ruim ? COR.verm : "#5f7466"}>{m.de}</text>
            <text x={x + 18} y={y + 78} fontFamily={FONTE.mao} fontSize={36} fill={T}>{m.txt}</text>
          </g>
        );
      })}
      {escrevendo && <text x={-w / 2 + 30} y={h / 2 - 30} fontFamily={FONTE.mao} fontSize={32} fill="#5f7466">digitando…</text>}
    </g>
  );
};

/** dois punhos/mãos abertas com gotas vermelhas (símbolo, sem violência gráfica); k = quantas gotas já caíram */
export const Gota: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = COR.verm }) => (
  <path transform={`scale(${s})`} d="M0 -40 C14 -16 26 0 26 16 C26 32 14 42 0 42 C-14 42 -26 32 -26 16 C-26 0 -14 -16 0 -40 Z" fill={cor} stroke={T} strokeWidth={4} strokeLinejoin="round" />
);

/** racha no chão (comp horizontal; abre 0..1) */
export const Racha: React.FC<{ abre?: number; h?: number }> = ({ abre = 1, h = 420 }) => {
  const xs = [0, 30, -24, 34, -16, 20, 0];
  const pts = xs.map((x, i) => [x, -h / 2 + (h * i) / (xs.length - 1)] as [number, number]);
  const e = pts.map(([x, y]) => `${x - 24 * abre},${y}`).join(" ");
  const d = pts.slice().reverse().map(([x, y]) => `${x + 24 * abre},${y}`).join(" ");
  return <polygon points={`${e} ${d}`} fill="#2e2630" stroke={T} strokeWidth={6} strokeLinejoin="round" />;
};

/** semente voando (pontinho) */
export const Semente: React.FC = () => <ellipse rx={9} ry={6} fill="#8a6440" stroke={T} strokeWidth={3} />;

/** placa de rua com seta ("ERRO →") presa num poste, base em y = 0 */
export const PlacaSeta: React.FC<{ txt: string; cor?: string }> = ({ txt, cor = COR.verm }) => {
  const w = txt.length * 40 + 120;
  return (
    <g strokeLinejoin="round">
      <rect x={-14} y={-420} width={28} height={420} fill="#7a5434" stroke={T} strokeWidth={5} />
      <path d={`M${-w / 2} -420 L${w / 2 - 40} -420 L${w / 2 + 20} -370 L${w / 2 - 40} -320 L${-w / 2} -320 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      <text x={-20} y={-352} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={cor}>{txt}</text>
    </g>
  );
};
