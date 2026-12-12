// Elenco e objetos do ep. 14 (as 7 trombetas) no ESTILO MASCOTE: traço marrom único, cor chapada.
// Todas as peças são desenhadas em torno da origem; posicionar com <Em> ou <PopIn>.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { ANJO2, ExprP2, Pessoa2Props, PELE } from "../../estilo/v2/pessoa2";
import { Ps } from "./comum";

const L = M.linha;
export const st = { stroke: L, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

export const OURO = "#edbd4f", OURO_C = "#f6d77e", OURO_E = "#d99f35", VERM = "#b8432e", CREME = "#fffaf0";

export const PAULO: Pre = { tunica: "#9fb681", faixa: "#775638", manto: { tipo: "capa", cor: "#b8734a", cor2: "#9a5a38" }, cabeloTipo: "curto", cabelo: "#5a3923", barba: "cheia", pele: PELE.media };
export const JOAO: Pre = { tunica: "#e9dcc0", faixa: "#8a5631", manto: { tipo: "capa", cor: "#7fa3c4", cor2: "#5f86ad" }, cabeloTipo: "longo", cabelo: "#ece6da", barba: "longa", barbaCor: "#ece6da" };
export const AVO: Pre = { mulher: true, tunica: "#b79ac4", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#9d82b5", cabelo: "#e6e0d4", pele: PELE.clara };
export const VIGIA: Pre = { tunica: "#c98a5a", faixa: "#775638", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "curta", barbaCor: "#3a2a22", pele: PELE.morena };
export const HOMEM: Pre = { tunica: "#8fb0a6", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.morena };
export const MULHER: Pre = { mulher: true, tunica: "#cf7f66", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#b8432e", cabelo: "#4a2f1e" };
export const MOCO: Pre = { tunica: "#e6c06a", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#3f2718", barba: "nenhuma", pele: PELE.escura };

/** trombeta dourada; origem = bocal, campana em +x */
export const Trombeta: React.FC<{ c?: number; apagada?: boolean }> = ({ c = 200, apagada }) => {
  const f = apagada ? "#d8cfbd" : OURO;
  return (
    <g {...st}>
      <path d={`M0 -5 L${c - 50} -9 C${c - 28} -12 ${c - 10} -28 ${c} -44 L${c} 44 C${c - 10} 28 ${c - 28} 12 ${c - 50} 9 L0 5 Z`} fill={f} />
      <ellipse cx={c} cy={0} rx={10} ry={44} fill={apagada ? "#bdb29c" : OURO_E} />
      <rect x={-9} y={-9} width={13} height={18} rx={5} fill={f} />
      <path d={`M${c * 0.34} -7 L${c * 0.34} 7 M${c * 0.56} -8 L${c * 0.56} 8`} strokeWidth={3} fill="none" opacity={0.55} />
      {!apagada && <path d={`M${c * 0.1} -2 L${c * 0.7} -4`} stroke={CREME} strokeWidth={3} fill="none" opacity={0.7} />}
    </g>
  );
};
/** ondas de som saindo de (0,0) para +x, pulsando entre `de` e `ate` */
export const Toque: React.FC<{ a: number; de: number; ate: number; cor?: string; s?: number }> = ({ a, de, ate, cor = VERM, s = 1 }) => {
  const out: React.ReactNode[] = [];
  for (let t = de; t < ate; t += 0.2) {
    if (a < t || a > t + 0.62) continue;
    const k = (a - t) / 0.62, r = (36 + 190 * k) * s;
    out.push(<path key={t} d={`M${r * 0.82} ${-r * 0.57} A${r} ${r} 0 0 1 ${r * 0.82} ${r * 0.57}`} fill="none" stroke={cor} strokeWidth={9 * (1 - k) + 2} strokeLinecap="round" opacity={1 - k} />);
  }
  return <g>{out}</g>;
};
/** anjo com trombeta: `tk` 0 = trombeta em pé na mão, 1 = tocando (campana pra direita e pra cima) */
export const Anjo: React.FC<{ id: string; a: number; x: number; y: number; s?: number; tk?: number; esp?: boolean; expr?: ExprP2; k?: number; semTrombeta?: boolean; apagada?: boolean; maoE?: Pt; maoD?: Pt; objE?: React.ReactNode; olho?: Pt; toque?: [number, number] }> = ({
  id, a, x, y, s = 1, tk = 0, esp, expr, k = 2, semTrombeta, apagada, maoE, maoD, objE, olho, toque,
}) => {
  const md: Pt = maoD ?? [mix(88, 38, tk), mix(-150, -258, tk)];
  const ang = mix(-78, -16, tk);
  return (
    <Ps id={id} a={a} k={k} x={x} y={y + Math.sin(a * 1.6 + k) * 6} s={s} esp={esp} {...ANJO2} expr={expr ?? (tk > 0.6 ? "olhos-fechados" : "calmo")} olho={olho ?? [tk > 0.3 ? 14 : 0, 0]}
      maoE={maoE ?? [-66, -128]} maoD={md}
      objE={objE}
      objD={semTrombeta ? undefined : (
        <g transform={`rotate(${ang})`}>
          <Trombeta c={190} apagada={apagada} />
          {toque && <g transform="translate(206 0)"><Toque a={a} de={toque[0]} ate={toque[1]} /></g>}
        </g>
      )} />
  );
};

/** incensário de ouro pendurado em correntes; origem = argola (na mão) */
export const Incensario: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} {...st}>
    <path d="M0 0 L-24 70 M0 0 L24 70 M0 0 L0 58" fill="none" strokeWidth={3} />
    <circle r={7} fill={OURO_C} />
    <path d="M-36 74 C-36 116 36 116 36 74 Z" fill={OURO} />
    <path d="M-40 76 L40 76 L32 62 C20 46 -20 46 -32 62 Z" fill={OURO_C} />
    <path d="M-14 112 L14 112 L20 126 L-20 126 Z" fill={OURO_E} />
    <path d="M-14 62 L-12 68 M0 58 L0 66 M14 62 L12 68" strokeWidth={3.4} fill="none" />
    <path d="M-24 86 C-10 96 10 96 24 86" strokeWidth={3} fill="none" opacity={0.5} />
  </g>
);
/** fumaça subindo de (0,0): bolinhas que crescem e somem */
export const Fumaca: React.FC<{ a: number; alt?: number; n?: number; larg?: number; de?: number; cor?: string; vel?: number }> = ({ a, alt = 400, n = 9, larg = 60, de = -99, cor = "#fff8ea", vel = 0.22 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const ph = (((a - de) * vel + i / n) % 1 + 1) % 1;
      if (a < de + (i / n) / vel * 0.2) return null;
      const x = Math.sin(ph * 5 + i * 1.7) * larg * (0.3 + ph), y = -ph * alt, r = 16 + 46 * ph;
      return <circle key={i} cx={x} cy={y} r={r} fill={cor} stroke={L} strokeWidth={2.6} opacity={Math.min(1, ph * 6) * (1 - ph) * 0.95} />;
    })}
  </g>
);
/** bilhete de oração (papelzinho dobrado) */
export const NotaOracao: React.FC<{ destaque?: boolean; txt?: string }> = ({ destaque, txt }) => (
  <g {...st} stroke={destaque ? VERM : L} strokeWidth={destaque ? 5.5 : 4}>
    <path d="M-40 -28 L26 -28 L40 -14 L40 28 L-40 28 Z" fill={destaque ? "#fff3c4" : CREME} />
    <path d="M26 -28 L26 -14 L40 -14" fill="none" />
    {txt
      ? <text x={-2} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={VERM} stroke="none">{txt}</text>
      : <path d="M-24 -8 L14 -8 M-24 6 L22 6" strokeWidth={3} opacity={0.5} fill="none" />}
  </g>
);
/** o "um terço": pizza com `k` do círculo tomado (padrão 1/3). `ouro` acende o resto. */
export const Terco: React.FC<{ r?: number; k?: number; cor?: string; ouro?: number; txt?: boolean; resto?: string }> = ({ r = 200, k = 1 / 3, cor = VERM, ouro = 0, txt = true, resto = CREME }) => {
  const arco = (f0: number, f1: number) => {
    const a0 = -Math.PI / 2 + f0 * 2 * Math.PI, a1 = -Math.PI / 2 + f1 * 2 * Math.PI;
    return `M0 0 L${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`;
  };
  const kk = Math.max(0, Math.min(1, k));
  return (
    <g {...st} strokeWidth={r > 120 ? 6 : 4}>
      <circle r={r} fill={resto} />
      {ouro > 0 && <path d={arco(1 / 3, 1)} fill={OURO_C} stroke="none" opacity={ouro} />}
      {kk >= 0.999 ? <circle r={r} fill={cor} /> : kk > 0.001 && <path d={arco(0, kk)} fill={cor} />}
      {[0, 1 / 3, 2 / 3].map((f) => <path key={f} d={`M0 0 L${r * Math.cos(-Math.PI / 2 + f * 2 * Math.PI)} ${r * Math.sin(-Math.PI / 2 + f * 2 * Math.PI)}`} fill="none" />)}
      <circle r={r} fill="none" />
      {txt && kk > 0.2 && kk < 0.5 && <text x={r * 0.46} y={-r * 0.14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.42} fill={CREME} stroke="none">1/3</text>}
    </g>
  );
};
/** chama */
export const Chama: React.FC<{ a?: number; s?: number }> = ({ a = 0, s = 1 }) => (
  <g transform={`scale(${s}) skewX(${Math.sin(a * 9) * 7})`} {...st}>
    <path d="M0 -72 C26 -40 42 -18 36 8 C30 32 14 42 0 42 C-14 42 -30 32 -36 8 C-40 -12 -24 -22 -16 -46 C-8 -34 -4 -52 0 -72 Z" fill="#ef8a3d" />
    <path d="M0 -22 C12 -8 18 4 14 18 C10 30 -10 30 -14 18 C-18 6 -8 -4 0 -22 Z" fill="#fbd46a" stroke="none" />
  </g>
);
export const Gelo: React.FC<{ r?: number }> = ({ r = 18 }) => (
  <g {...st}><circle r={r} fill="#dfeef4" /><path d={`M${-r * 0.4} ${-r * 0.3} q${r * 0.3} ${-r * 0.4} ${r * 0.7} ${-r * 0.2}`} fill="none" stroke={CREME} strokeWidth={3} /></g>
);
/** granizo e fogo caindo na área x0..x1 até o chão y, entre `de` e `ate` */
export const ChuvaFogo: React.FC<{ a: number; de: number; ate: number; x0?: number; x1?: number; chao?: number; n?: number }> = ({ a, de, ate, x0 = 200, x1 = 1720, chao = 860, n = 16 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const t0 = de + rnd(i, 2) * (ate - de - 0.6), k = (a - t0) / 0.62;
      if (k < 0 || k > 1.25) return null;
      const x = x0 + rnd(i, 5) * (x1 - x0) - 60 * k, y = -80 + (chao + 80) * Math.min(1, k * k * 0.4 + k * 0.6);
      if (k > 1) return <g key={i} transform={`translate(${x} ${chao})`} opacity={1 - (k - 1) * 4}><path d="M-30 0 L-44 -18 M0 -6 L0 -30 M30 0 L44 -18" stroke={L} strokeWidth={4} strokeLinecap="round" fill="none" /></g>;
      return <g key={i} transform={`translate(${x} ${y}) rotate(8)`}>{i % 2 ? <Chama a={a + i} s={0.7} /> : <Gelo r={16 + rnd(i, 9) * 8} />}</g>;
    })}
  </g>
);
/** montanha em chamas */
export const MontanhaFogo: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    {[[-62, -66, 1.3], [0, -116, 1.8], [64, -62, 1.3], [-110, -6, 0.9], [112, -4, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Chama a={a + i * 0.7} s={s} /></g>)}
    <path d="M-156 96 C-116 4 -64 -86 0 -108 C62 -88 124 12 156 96 C60 112 -60 112 -156 96 Z" fill="#8d7a6c" />
    <path d="M-40 -60 L-20 -20 L-52 10 M30 -50 L44 0 L20 30 M-90 60 L-70 30" strokeWidth={3} fill="none" opacity={0.55} />
  </g>
);
const estrela = (r: number, r2 = r * 0.46, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const an = -Math.PI / 2 + (i * Math.PI) / n, rr = i % 2 ? r2 : r; return `${i ? "L" : "M"}${rr * Math.cos(an)} ${rr * Math.sin(an)}`; }).join(" ") + " Z";
export const Estrela5: React.FC<{ r?: number; cor?: string; apagada?: boolean }> = ({ r = 40, cor = OURO_C, apagada }) => <path d={estrela(r)} fill={apagada ? "#6f6a7a" : cor} {...st} />;
/** estrela caindo com cauda (cauda para cima-esquerda) */
export const EstrelaCadente: React.FC<{ r?: number; cauda?: number }> = ({ r = 60, cauda = 320 }) => (
  <g {...st}>
    <path d={`M${-r * 0.5} ${-r * 0.2} L${-cauda} ${-cauda * 0.8} L${-r * 0.1} ${-r * 0.6} Z`} fill="#fbe7a8" opacity={0.85} />
    <path d={`M${-cauda * 0.5} ${-cauda * 0.44} L${-cauda * 0.8} ${-cauda * 0.7}`} stroke={CREME} strokeWidth={4} fill="none" />
    <path d={estrela(r)} fill="#f3c24a" />
  </g>
);
/** sol / lua com uma fatia de 1/3 escurecida (k 0..1) */
export const Astro: React.FC<{ tipo: "sol" | "lua"; r?: number; k?: number; a?: number }> = ({ tipo, r = 130, k = 0, a = 0 }) => (
  <g {...st}>
    {tipo === "sol" && Array.from({ length: 14 }, (_, i) => { const an = (i / 14) * Math.PI * 2 + a * 0.2; return <path key={i} d={`M${Math.cos(an) * r * 1.2} ${Math.sin(an) * r * 1.2} L${Math.cos(an) * r * (i % 2 ? 1.42 : 1.56)} ${Math.sin(an) * r * (i % 2 ? 1.42 : 1.56)}`} fill="none" opacity={1 - k * 0.5} />; })}
    <circle r={r} fill={tipo === "sol" ? "#fbd97a" : "#fdf3cf"} />
    {tipo === "lua" && <g stroke="none" fill="#eadfb6"><circle cx={-r * 0.35} cy={-r * 0.25} r={r * 0.18} /><circle cx={r * 0.3} cy={r * 0.2} r={r * 0.24} /><circle cx={-r * 0.1} cy={r * 0.5} r={r * 0.12} /></g>}
    {k > 0 && <path d={`M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${r * Math.cos(Math.PI / 6)} ${r * Math.sin(Math.PI / 6)} Z`} fill="#4a4458" opacity={k * 0.92} />}
    <circle r={r} fill="none" />
  </g>
);
/** shofar (chifre de carneiro); origem = bocal */
export const Shofar: React.FC = () => (
  <g {...st}>
    <path d="M0 -5 C44 -12 88 -4 112 -36 C122 -50 126 -66 124 -84 L152 -78 C154 -52 146 -22 124 0 C96 28 44 18 0 8 Z" fill="#dcc096" />
    <path d="M40 -4 L40 10 M76 -2 L80 14 M110 -22 L124 -12" strokeWidth={3} opacity={0.5} fill="none" />
  </g>
);
/** gafanhoto com cauda de escorpião (olhando para +x) */
export const Gafanhoto: React.FC<{ a?: number; s?: number; cima?: boolean }> = ({ a = 0, s = 1, cima }) => {
  const bat = Math.sin(a * 42) * 16;
  const cauda = "M-44 -4 C-80 -8 -98 -38 -86 -64 C-78 -82 -58 -86 -48 -76";
  return (
    <g transform={`scale(${s})`} {...st}>
      <path d={cauda} fill="none" strokeWidth={15} />
      <path d={cauda} fill="none" strokeWidth={8} stroke="#c9a45a" />
      <path d="M-54 -86 L-24 -72 L-50 -62 Z" fill={VERM} />
      <g transform={`rotate(${-14 + bat} -6 -18)`}><path d="M-4 -18 C-30 -68 -84 -70 -96 -42 C-72 -24 -36 -12 -4 -18 Z" fill="#f6f3e0" /></g>
      <path d="M-16 18 L-42 42 L-22 54 M10 20 L6 46 L22 52 M-2 20 L-14 48" fill="none" />
      <ellipse cx={-6} cy={2} rx={48} ry={23} fill="#a9b56a" />
      <path d="M-30 -15 L-30 19 M-12 -20 L-12 24" strokeWidth={3} opacity={0.45} fill="none" />
      <circle cx={46} cy={-4} r={25} fill="#b9c47a" />
      <path d="M52 -27 C60 -46 72 -52 82 -50 M42 -28 C42 -48 50 -58 60 -60" fill="none" strokeWidth={3} />
      <circle cx={54} cy={cima ? -14 : -5} r={5.5} fill={L} stroke="none" />
      {!cima && <path d="M40 -20 L64 -11" strokeWidth={3.6} fill="none" />}
      <path d={cima ? "M52 10 q6 -4 12 0" : "M50 10 q7 5 14 0"} strokeWidth={3} fill="none" />
    </g>
  );
};
/** selo de Deus: disco dourado com estrela de 4 pontas */
export const Selo: React.FC<{ r?: number }> = ({ r = 24 }) => (
  <g {...st}>
    <circle r={r} fill={OURO_C} />
    <circle r={r * 0.72} fill="none" strokeWidth={2.6} opacity={0.6} />
    <path d={estrela(r * 0.62, r * 0.2, 4)} fill={CREME} strokeWidth={2.6} />
  </g>
);
/** cúpula de proteção dourada (centro na origem) */
export const Cupula: React.FC<{ rx?: number; ry?: number; k?: number; a?: number }> = ({ rx = 260, ry = 300, k = 1, a = 0 }) => (
  <g opacity={k}>
    <ellipse rx={rx} ry={ry} fill="#fff3c4" opacity={0.3} />
    <ellipse rx={rx} ry={ry} fill="none" stroke={OURO_E} strokeWidth={8} strokeDasharray="34 18" strokeDashoffset={a * 40} strokeLinecap="round" />
  </g>
);
/** coroa */
export const Coroa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...st} strokeWidth={4 / Math.max(0.6, Math.min(1.4, s))}>
    <path d="M-104 40 L-124 -54 L-62 -6 L0 -86 L62 -6 L124 -54 L104 40 Z" fill={OURO} />
    <path d="M-106 40 L106 40 L104 64 L-104 64 Z" fill={OURO_C} />
    {[[-124, -54], [0, -86], [124, -54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={OURO_C} />)}
    {[[-56, 52, "#b8432e"], [0, 52, "#7fa3c4"], [56, 52, "#b8432e"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={9} fill={c as string} />)}
    <path d="M-70 16 L-52 -2 M52 -2 L70 16" strokeWidth={3} fill="none" opacity={0.5} />
  </g>
);
/** globo: o "mundo" */
export const Globo: React.FC<{ r?: number; id?: string; rot?: number }> = ({ r = 200, id = "gl14", rot = 0 }) => (
  <g {...st} strokeWidth={5}>
    <circle r={r} fill="#8fc0d6" />
    <clipPath id={id}><circle r={r} /></clipPath>
    <g clipPath={`url(#${id})`} fill="#a6c478" strokeWidth={3.4} transform={`translate(${rot} 0)`}>
      <path d={`M${-r * 0.7} ${-r * 0.5} C${-r * 0.3} ${-r * 0.8} ${r * 0.1} ${-r * 0.6} ${-r * 0.05} ${-r * 0.3} C${-r * 0.2} ${-r * 0.05} ${-r * 0.5} ${0} ${-r * 0.75} ${-r * 0.15} Z`} />
      <path d={`M${r * 0.2} ${-r * 0.1} C${r * 0.6} ${-r * 0.3} ${r * 0.95} ${-r * 0.1} ${r * 0.8} ${r * 0.3} C${r * 0.6} ${r * 0.6} ${r * 0.3} ${r * 0.5} ${r * 0.2} ${r * 0.2} Z`} />
      <path d={`M${-r * 0.5} ${r * 0.35} C${-r * 0.2} ${r * 0.25} ${0} ${r * 0.5} ${-r * 0.15} ${r * 0.8} C${-r * 0.4} ${r * 0.95} ${-r * 0.6} ${r * 0.7} ${-r * 0.5} ${r * 0.35} Z`} />
    </g>
    <circle r={r} fill="none" />
  </g>
);
/** relógio marcando meia hora (k 0..1 = fatia varrida) */
export const Relogio: React.FC<{ r?: number; k?: number }> = ({ r = 150, k = 1 }) => {
  const an = -Math.PI / 2 + k * Math.PI;
  return (
    <g {...st} strokeWidth={6}>
      <circle r={r} fill={CREME} />
      {k > 0.01 && <path d={`M0 0 L0 ${-r} A${r} ${r} 0 0 1 ${r * Math.cos(an)} ${r * Math.sin(an)} Z`} fill={OURO_C} strokeWidth={3} />}
      {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return <path key={i} d={`M${Math.cos(t) * r * 0.84} ${Math.sin(t) * r * 0.84} L${Math.cos(t) * r * 0.94} ${Math.sin(t) * r * 0.94}`} strokeWidth={4} fill="none" />; })}
      <path d={`M0 0 L${Math.cos(an) * r * 0.74} ${Math.sin(an) * r * 0.74}`} fill="none" stroke={VERM} strokeWidth={8} />
      <circle r={10} fill={L} />
    </g>
  );
};
/** nota musical */
export const NotaMus: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = L }) => (
  <g transform={`scale(${s})`} fill={cor} stroke="none"><ellipse cx={-10} cy={22} rx={15} ry={11} transform="rotate(-18 -10 22)" /><rect x={1} y={-36} width={6} height={58} /><path d="M1 -36 C22 -32 30 -16 24 2 C22 -12 14 -18 7 -20 Z" /></g>
);
/** lobo espiando (só a cabeça) */
export const Lobo: React.FC<{ olho?: number }> = ({ olho = 0 }) => (
  <g {...st}>
    <path d="M-70 10 L-92 -74 L-40 -44 Z M70 10 L92 -74 L40 -44 Z" fill="#8d8996" />
    <path d="M-78 -8 C-78 -64 78 -64 78 -8 C78 40 40 80 0 84 C-40 80 -78 40 -78 -8 Z" fill="#a39fab" />
    <path d="M-34 30 C-20 20 20 20 34 30 C30 62 12 78 0 80 C-12 78 -30 62 -34 30 Z" fill="#e6e1d8" />
    <path d="M-12 32 L12 32 L0 46 Z" fill={L} />
    <path d="M-22 56 L-12 66 L-4 56 L4 66 L12 56 L22 66" fill="none" strokeWidth={3} />
    {[-1, 1].map((l) => <g key={l}><path d={`M${l * 54} -22 L${l * 18} -8`} strokeWidth={5} fill="none" /><ellipse cx={l * 36 + olho} cy={-4} rx={9} ry={7} fill="#f3c24a" strokeWidth={3} /><circle cx={l * 36 + olho * 1.5} cy={-4} r={3.4} fill={L} stroke="none" /></g>)}
  </g>
);
/** cama com alguém dormindo; `vira` 0..1 = puxa o travesseiro por cima da cabeça */
export const Dorminhoco: React.FC<{ a: number; vira?: number }> = ({ a, vira = 0 }) => {
  const resp = Math.sin(a * 2) * 6;
  return (
    <g {...st}>
      <path d="M-330 -150 L-330 110 M330 -40 L330 110" strokeWidth={16} stroke="#8a5631" fill="none" />
      <path d="M-330 -150 L-330 110 M330 -40 L330 110" strokeWidth={8} stroke="#b98557" fill="none" />
      <rect x={-330} y={10} width={660} height={70} rx={10} fill="#b98557" />
      <rect x={-316} y={-30} width={632} height={56} rx={22} fill={CREME} />
      {vira <= 0.5 && <g transform="translate(-236 -40) rotate(-4)"><rect x={-92} y={-30} width={184} height={58} rx={26} fill="#fbf2de" /></g>}
      <g transform={`translate(${-214 + vira * 6} ${-62 - vira * 4}) rotate(${-6 - vira * 20})`}>
        <circle r={52} fill={PELE.media} />
        <path d="M-52 -4 C-56 -50 -10 -66 30 -50 C50 -40 54 -20 50 -4 C30 -30 -20 -34 -52 -4 Z" fill="#4a2f1e" />
        <path d="M-22 6 q10 8 20 0 M12 4 q10 8 20 0" fill="none" strokeWidth={3.6} />
        <ellipse cx={6} cy={28} rx={vira > 0.5 ? 5 : 9} ry={vira > 0.5 ? 3 : 7 + resp * 0.3} fill={M.boca} strokeWidth={3} />
      </g>
      {vira > 0.5 && <g transform={`translate(-224 ${-60 - 50 * vira}) rotate(${8 * vira})`}><rect x={-96} y={-30} width={192} height={60} rx={26} fill="#fbf2de" /></g>}
      <path d={`M-150 -26 C-110 ${-104 - resp} 20 ${-112 - resp} 110 -84 C210 -62 290 -50 316 -26 L316 24 L-150 24 Z`} fill="#7fa3c4" />
      <path d={`M-150 -26 C-100 -40 -60 -60 -40 ${-92 - resp}`} fill="none" strokeWidth={3} opacity={0.5} />
      <path d="M40 -30 L60 10 M150 -34 L176 14" fill="none" strokeWidth={3} opacity={0.4} />
    </g>
  );
};
/** Zzz subindo */
export const Zzz: React.FC<{ a: number; cor?: string }> = ({ a, cor = "#5f86ad" }) => (
  <g fontFamily={FONTE.titulo} fill={cor}>
    {[0, 1, 2].map((i) => { const ph = ((a * 0.5 + i / 3) % 1); return <text key={i} x={ph * 110} y={-ph * 170} fontSize={44 + ph * 60} opacity={Math.min(1, ph * 5) * (1 - ph)} transform={`rotate(${-10 + ph * 16} ${ph * 110} ${-ph * 170})`}>Z</text>; })}
  </g>
);
/** martelo de juiz (sentença) */
export const Martelo: React.FC = () => (
  <g {...st}>
    <path d="M-70 96 L70 96 L60 74 L-60 74 Z" fill="#a37450" />
    <g transform="rotate(-32)"><rect x={-12} y={-30} width={24} height={150} rx={8} fill="#b98557" /><rect x={-74} y={-78} width={148} height={64} rx={14} fill="#8a5631" /><path d="M-46 -78 L-46 -14 M46 -78 L46 -14" strokeWidth={3} opacity={0.5} /></g>
  </g>
);
/** placa de aviso (triângulo com !) */
export const Aviso: React.FC<{ r?: number }> = ({ r = 110 }) => (
  <g {...st} strokeWidth={6}>
    <path d={`M0 ${-r} L${r * 0.98} ${r * 0.72} L${-r * 0.98} ${r * 0.72} Z`} fill="#f3c24a" />
    <rect x={-10} y={-r * 0.46} width={20} height={r * 0.68} rx={9} fill={L} stroke="none" />
    <circle cy={r * 0.46} r={13} fill={L} stroke="none" />
  </g>
);
/** coraçãozinho */
export const Cora: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#d8604a" }) => (
  <path transform={`scale(${s})`} d="M0 30 C-44 0 -40 -36 -16 -36 C-6 -36 0 -28 0 -22 C0 -28 6 -36 16 -36 C40 -36 44 0 0 30 Z" fill={cor} {...st} />
);
/** lápide com cruzinha */
export const Lapide: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...st}>
    <path d="M-46 4 L-46 -70 C-46 -124 46 -124 46 -70 L46 4 Z" fill="#d6cdbd" />
    <path d="M-22 -74 L22 -74 M-22 -54 L22 -54 M-22 -34 L10 -34" strokeWidth={3} opacity={0.4} fill="none" />
    <path d="M-64 6 C-30 -8 30 -8 64 6" fill="none" />
  </g>
);
/** x vermelho que se desenha (k 0..1) */
export const XV: React.FC<{ k: number; r?: number; sw?: number }> = ({ k, r = 70, sw = 16 }) => (
  k <= 0 ? null : (
    <g stroke={VERM} strokeWidth={sw} strokeLinecap="round" fill="none">
      <path d={`M${-r} ${-r} L${r} ${r}`} pathLength={1} strokeDasharray={`${Math.min(1, k * 2)} 1`} />
      {k > 0.5 && <path d={`M${r} ${-r} L${-r} ${r}`} pathLength={1} strokeDasharray={`${Math.min(1, (k - 0.5) * 2)} 1`} />}
    </g>
  )
);
/** texto grande com contorno de papel (título de abertura, palavras de impacto) */
export const Tit: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string; rot?: number; borda?: string }> = ({ x, y, t, tam = 120, cor = L, rot = 0, borda = CREME }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={2}>
    <text stroke={borda} strokeWidth={tam * 0.2} strokeLinejoin="round" fill={borda}>{t}</text>
    <text fill={cor}>{t}</text>
  </g>
);
/** halo de luz macia */
export const Halo: React.FC<{ x: number; y: number; r: number; cor?: string; op?: number }> = ({ x, y, r, cor = "#fff6d0", op = 0.8 }) => <circle cx={x} cy={y} r={r} fill={cor} opacity={op} filter="url(#nev2)" />;
/** estouro (explosão de desenho) */
export const Estouro: React.FC<{ r: number }> = ({ r }) => {
  const p = (R: number, R2: number, n = 14) => Array.from({ length: n * 2 }, (_, i) => { const an = (i * Math.PI) / n, rr = i % 2 ? R2 : R; return `${i ? "L" : "M"}${rr * Math.cos(an)} ${rr * Math.sin(an)}`; }).join(" ") + " Z";
  return <g {...st} strokeWidth={6}><path d={p(r, r * 0.62)} fill="#ef8a3d" /><path d={p(r * 0.62, r * 0.36)} fill="#fbd46a" /></g>;
};
/** raio */
export const Raio: React.FC<{ s?: number }> = ({ s = 1 }) => <path transform={`scale(${s})`} d="M14 -90 L-34 4 L-2 4 L-22 90 L44 -22 L10 -22 Z" fill="#f3c24a" {...st} />;
/** balão de pensamento */
export const Pensa: React.FC<{ x: number; y: number; rx: number; ry: number; px: number; py: number; children?: React.ReactNode }> = ({ x, y, rx, ry, px, py, children }) => (
  <g>
    {[0.25, 0.55, 0.8].map((k, i) => <circle key={i} cx={px + (x - rx * 0.7 - px) * k} cy={py + (y + ry * 0.7 - py) * k} r={14 + i * 12} fill={CREME} {...st} />)}
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={CREME} {...st} strokeWidth={5} />
    {children}
  </g>
);
