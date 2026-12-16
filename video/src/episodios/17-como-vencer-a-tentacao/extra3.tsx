// Peças extras da PARTE 3 do ep. 17 (item 3 "RESPONDE" + objeção): calor do deserto, contador de dias, ronco, pedregulho,
// pão-miragem e migalhas, onda de luz, cartões das 3 propostas, carimbo "ESTÁ ESCRITO", cartazes, balança, nuvem de pensamento,
// rolo de Hebreus 4:15, sinal ≠. Tudo desenhado para ficar dentro de filter="url(#tinta)" (S_).
import React from "react";
import { staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pt } from "../../estilo/personagens";
import { Raios } from "../../estilo/pecas";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { PedraPao } from "./elenco2";

const T = COR.tinta;
const c01 = (x: number) => Math.min(1, Math.max(0, x));

/** ondas de calor subindo (linhas onduladas claras) entre x0..x1, do chão y0 até y1 */
export const Calor: React.FC<{ a: number; x0?: number; x1?: number; y0?: number; y1?: number; n?: number; op?: number }> = ({ a, x0 = 0, x1 = 1920, y0 = 900, y1 = 420, n = 9, op = 0.35 }) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((i + 0.5) / n) * (x1 - x0);
      const t = (a * 0.45 + i * 0.37) % 1;
      const yb = y0 - t * (y0 - y1);
      const amp = 9 + (i % 3) * 3;
      const ph = a * 6 + i;
      const d = `M${x} ${yb} q${amp * Math.sin(ph)} -30 0 -60 q${-amp * Math.sin(ph)} -30 0 -60 q${amp * Math.sin(ph)} -30 0 -60`;
      return <path key={i} d={d} stroke="#fff4d6" strokeWidth={5} opacity={op * Math.sin(Math.PI * t)} />;
    })}
  </g>
);

/** contador de dias que rola (odômetro): n contínuo (1..40); origem = centro da plaquinha */
export const Odometro: React.FC<{ n: number; tam?: number; rotulo?: string; id?: string }> = ({ n, tam = 130, rotulo = "DIAS", id = "odo" }) => {
  const i = Math.floor(n), f = c01((n - i - 0.55) / 0.45);
  const w = tam * 1.5, h = tam * 1.1;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2 - 10} ${-h / 2 - 8} L${w / 2 + 8} ${-h / 2 - 12} L${w / 2 + 12} ${h / 2 + 70} L${-w / 2 - 8} ${h / 2 + 74} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#f1e4c6" stroke={T} strokeWidth={4} />
      <g clipPath={`url(#${id})`}>
        <text x={0} y={tam * 0.36 - f * h} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={i >= 40 ? COR.verm : T}>{i}</text>
        {i < 40 && <text x={0} y={tam * 0.36 + (1 - f) * h} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={i + 1 >= 40 ? COR.verm : T}>{i + 1}</text>}
      </g>
      <text x={0} y={h / 2 + 52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam * 0.36} fill={T} letterSpacing={3}>{rotulo}</text>
    </g>
  );
};

/** ronco da barriga: arcos tremendo + "ronc…" (k 0..1 entra/sai) */
export const Ronco: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0.01) return null;
  const j = Math.sin(a * 60) * 3;
  return (
    <g opacity={c01(k * 2)} transform={`scale(${0.7 + 0.3 * k})`} stroke={T} strokeWidth={4.5} fill="none" strokeLinecap="round">
      <path d={`M60 ${-10 + j} q14 -10 0 -22 q-14 -12 0 -24`} />
      <path d={`M86 ${-4 - j} q20 -14 0 -30 q-20 -16 0 -32`} />
      <path d={`M112 ${2 + j} q26 -18 0 -38 q-26 -20 0 -40`} />
      <text x={140} y={-6} fontFamily={FONTE.mao} fontSize={46} fill={T} stroke="none" transform={`rotate(${-8 + j})`}>ronc…</text>
    </g>
  );
};

/** pedregulho do deserto (origem = chão no centro) */
export const Pedregulho: React.FC<{ w?: number; h?: number }> = ({ w = 300, h = 150 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={10} cy={4} rx={w * 0.55} ry={14} fill={T} opacity={0.2} />
    <path d={`M${-w / 2} 0 C${-w / 2 - 10} ${-h * 0.6} ${-w * 0.25} ${-h} ${0} ${-h} C${w * 0.3} ${-h * 1.02} ${w / 2 + 6} ${-h * 0.6} ${w / 2} 0 Z`} fill="#b3a189" stroke={T} strokeWidth={6} />
    <path d={`M${-w * 0.3} ${-h * 0.7} q${w * 0.12} ${-h * 0.14} ${w * 0.26} ${-h * 0.08} M${w * 0.06} ${-h * 0.36} q${w * 0.12} ${-h * 0.06} ${w * 0.22} ${h * 0.04}`} stroke={T} strokeWidth={3} fill="none" opacity={0.6} />
    <path d={`M${w * 0.18} ${-h * 0.92} C${w * 0.4} ${-h * 0.7} ${w * 0.46} ${-h * 0.36} ${w * 0.44} ${-h * 0.06}`} stroke="#8f7f69" strokeWidth={10} fill="none" opacity={0.7} />
  </g>
);

/** migalhas voando: dt = tempo desde o estouro (s); origem = ponto do estouro */
export const Migalhas: React.FC<{ dt: number; n?: number; s?: number; cor?: string }> = ({ dt, n = 14, s = 1, cor = "#d79a52" }) => {
  if (dt < 0 || dt > 1.4) return null;
  return (
    <g strokeLinejoin="round">
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + 0.4 * (i % 3);
        const v = (260 + ((i * 53) % 7) * 40) * s;
        const x = Math.cos(ang) * v * dt, y = Math.sin(ang) * v * dt - 140 * s * dt + 700 * s * dt * dt;
        const r = (8 + (i % 4) * 4) * s * (1 - dt / 1.6);
        return <path key={i} transform={`translate(${x} ${y}) rotate(${dt * 400 + i * 40})`} d={`M${-r} 0 L${-r * 0.3} ${-r} L${r} ${-r * 0.4} L${r * 0.6} ${r * 0.8} Z`} fill={i % 3 ? cor : "#f0c784"} stroke={T} strokeWidth={2.4} opacity={1 - c01((dt - 1) / 0.4)} />;
      })}
    </g>
  );
};

/** pão-miragem: o pão dourado flutuando, transparente, com tremulado de calor. k 0..1 aparece. */
export const PaoMiragem: React.FC<{ a: number; k: number; s?: number }> = ({ a, k, s = 1 }) => {
  if (k <= 0.01) return null;
  const fl = 0.5 + 0.12 * Math.sin(a * 9) + 0.08 * Math.sin(a * 23);
  return (
    <g transform={`translate(0 ${Math.sin(a * 2.4) * 10}) scale(${s * (0.6 + 0.4 * k)})`}>
      <Brilho cx={0} cy={0} rx={190} ry={140} cor="#ffe7a8" op={0.7 * k} />
      <g opacity={c01(k) * fl}><PedraPao k={1} s={2.1} /></g>
      <g stroke="#fff4d6" strokeWidth={4} fill="none" opacity={0.7 * k} strokeLinecap="round">
        {[-90, -30, 30, 90].map((x, i) => <path key={i} d={`M${x} 90 q${8 * Math.sin(a * 7 + i)} -14 0 -28 q${-8 * Math.sin(a * 7 + i)} -14 0 -28`} />)}
      </g>
    </g>
  );
};

/** onda de luz que se expande (dt = tempo desde o disparo); origem = centro */
export const OndaLuz: React.FC<{ dt: number; r?: number; dur?: number; achata?: number }> = ({ dt, r = 900, dur = 0.8, achata = 0.55 }) => {
  if (dt < 0 || dt > dur) return null;
  const k = dt / dur;
  const rr = 60 + r * Math.sqrt(k);
  return (
    <g opacity={1 - k}>
      <ellipse rx={rr} ry={rr * achata} fill="#fff1c4" opacity={0.35 * (1 - k)} />
      <ellipse rx={rr} ry={rr * achata} fill="none" stroke={COR.ouro} strokeWidth={26 * (1 - k) + 4} />
      <ellipse rx={rr * 0.82} ry={rr * 0.82 * achata} fill="none" stroke="#fff4d6" strokeWidth={10 * (1 - k) + 2} />
    </g>
  );
};

/** cartão de proposta: foto do cenário (fundo PNG) + ícone + título. Origem = centro. */
export const CartaoProposta: React.FC<{ img: string; titulo: string; n: number; w?: number; h?: number; id: string; children?: React.ReactNode; apaga?: number }> = ({ img, titulo, n, w = 360, h = 300, id, children, apaga = 0 }) => {
  const ih = h - 78;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2 + 12} ${-h / 2 + 14} L${w / 2 + 12} ${-h / 2 + 10} L${w / 2 + 16} ${h / 2 + 16} L${-w / 2 + 14} ${h / 2 + 18} Z`} fill={T} opacity={0.28} />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 4} L${w / 2 + 4} ${h / 2} L${-w / 2 + 2} ${h / 2 + 3} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      <clipPath id={id}><rect x={-w / 2 + 16} y={-h / 2 + 14} width={w - 32} height={ih} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <image href={staticFile(img)} x={-(w + 100) / 2} y={-h / 2 - 2} width={w + 100} height={(w + 100) * 0.5625} preserveAspectRatio="xMidYMid slice" style={{ filter: `saturate(${1 - apaga * 0.8}) brightness(${1 - apaga * 0.25})` }} />
        <g transform={`translate(0 ${-h / 2 + 14 + ih * 0.62})`}>{children}</g>
      </g>
      <rect x={-w / 2 + 16} y={-h / 2 + 14} width={w - 32} height={ih} fill="none" stroke={T} strokeWidth={4} />
      <path d={`M${-w / 2 - 14} ${-h / 2 - 26} L${-w / 2 + 52} ${-h / 2 - 30} L${-w / 2 + 54} ${-h / 2 + 32} L${-w / 2 - 12} ${-h / 2 + 34} Z`} fill={T} />
      <text x={-w / 2 + 20} y={-h / 2 + 22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={COR.papel}>{n}</text>
      <text x={0} y={h / 2 - 18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={T} letterSpacing={1}>{titulo}</text>
    </g>
  );
};

/** carimbo vermelho pequeno que bate (mola 2.2 → 1) em cima de um cartão; origem = centro */
export const CarimboCartao: React.FC<{ a: number; de: number; texto?: string; rot?: number; s?: number }> = ({ a, de, texto = "ESTÁ ESCRITO", rot = -10, s = 1 }) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 11, stiffness: 240 });
  const w = 70 + texto.length * 27;
  const sc = s * (2.2 - 1.2 * k);
  const cor = COR.verm;
  return (
    <g transform={`rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 2.5)}>
      <path d={`M${-w / 2} -52 L${w / 2} -56 L${w / 2 + 6} 52 L${-w / 2 - 6} 56 Z`} fill="#fbeee0" fillOpacity={0.55} stroke={cor} strokeWidth={9} />
      <path d={`M${-w / 2 + 14} -38 L${w / 2 - 14} -41 L${w / 2 - 10} 38 L${-w / 2 + 10} 41 Z`} fill="none" stroke={cor} strokeWidth={3.5} />
      <text x={0} y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={cor} letterSpacing={2}>{texto}</text>
    </g>
  );
};

/** cartaz de argumento num cabo (origem = ponta de baixo do cabo); haste = comprimento do cabo */
export const Cartaz: React.FC<{ texto: string; tam?: number; haste?: number; cor?: string; fundo?: string }> = ({ texto, tam = 50, haste = 150, cor = T, fundo = "#f6e7b8" }) => {
  const linhas = texto.split("\n");
  const w = Math.max(...linhas.map((l) => l.length)) * tam * 0.52 + tam * 1.1;
  const h = linhas.length * tam * 1.05 + tam * 0.7;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {haste > 0 && <path d={`M0 0 L0 ${-haste}`} stroke={T} strokeWidth={14} />}
      {haste > 0 && <path d={`M0 0 L0 ${-haste}`} stroke="#a8743f" strokeWidth={7} />}
      <g transform={`translate(0 ${-haste - h / 2})`}>
        <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 5} L${w / 2 + 5} ${h / 2} L${-w / 2 - 3} ${h / 2 + 4} Z`} fill={fundo} stroke={T} strokeWidth={6} />
        {linhas.map((l, i) => <text key={i} x={0} y={-h / 2 + tam * 0.35 + tam * 1.05 * (i + 0.72)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{l}</text>)}
      </g>
    </g>
  );
};

/** balança de dois pratos: origem = pé (chão); altura ~560; ang = inclinação do braço (graus, + = direita desce) */
export const Balanca: React.FC<{ ang: number; esq?: React.ReactNode; dir?: React.ReactNode; L?: number }> = ({ ang, esq, dir, L = 330 }) => {
  const piv: Pt = [0, -520];
  const r = (ang * Math.PI) / 180;
  const pE: Pt = [piv[0] - L * Math.cos(r), piv[1] - L * Math.sin(r)];
  const pD: Pt = [piv[0] + L * Math.cos(r), piv[1] + L * Math.sin(r)];
  const prato = (p: Pt, conteudo: React.ReactNode, k: string) => (
    <g key={k}>
      <path d={`M${p[0]} ${p[1]} L${p[0] - 110} ${p[1] + 190} M${p[0]} ${p[1]} L${p[0] + 110} ${p[1] + 190}`} stroke={T} strokeWidth={3.5} />
      <g transform={`translate(${p[0]} ${p[1] + 190})`}>
        <g transform="translate(0 -8)">{conteudo}</g>
        <path d="M-140 0 Q0 60 140 0 Z" fill={COR.ouro} stroke={T} strokeWidth={5} />
        <path d="M-110 10 Q0 40 110 10" stroke="#f3d58a" strokeWidth={5} fill="none" />
      </g>
    </g>
  );
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={6} rx={170} ry={16} fill={T} opacity={0.2} />
      <path d="M-120 0 L-90 -40 L90 -40 L120 0 Z" fill="#9a7a4a" stroke={T} strokeWidth={5} />
      <path d="M-14 -40 L-10 -520 L10 -520 L14 -40 Z" fill="#b48a4e" stroke={T} strokeWidth={5} />
      <path d={`M${pE[0]} ${pE[1]} L${pD[0]} ${pD[1]}`} stroke={T} strokeWidth={22} />
      <path d={`M${pE[0]} ${pE[1]} L${pD[0]} ${pD[1]}`} stroke="#c49a56" strokeWidth={12} />
      <circle cx={piv[0]} cy={piv[1]} r={20} fill={COR.ouro} stroke={T} strokeWidth={5} />
      <path d={`M0 -540 L0 -580`} stroke={T} strokeWidth={8} />
      <circle cx={0} cy={-588} r={12} fill={COR.ouro} stroke={T} strokeWidth={4} />
      {prato(pE, esq, "e")}
      {prato(pD, dir, "d")}
    </g>
  );
};

/** plaquinha para o prato da balança (origem = base) */
export const Peso: React.FC<{ texto: string; cor?: string; fundo?: string; tam?: number }> = ({ texto, cor = T, fundo = COR.papelClaro, tam = 44 }) => {
  const w = texto.length * tam * 0.52 + tam * 0.9, h = tam * 1.5;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} 0 L${-w / 2 + 6} ${-h} L${w / 2 - 4} ${-h - 4} L${w / 2} 0 Z`} fill={fundo} stroke={T} strokeWidth={5} />
      <text x={0} y={-h / 2 + tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor}>{texto}</text>
    </g>
  );
};

/** nuvem de pensamento (origem = centro), com bolinhas indo até `cauda` (relativo) */
export const NuvemPensa: React.FC<{ rx?: number; ry?: number; cauda?: Pt; k?: number; children?: React.ReactNode; id?: string }> = ({ rx = 300, ry = 210, cauda = [-330, 260], k = 1, children, id = "pensa" }) => {
  if (k <= 0.01) return null;
  const n = 11;
  const lob = Array.from({ length: n }, (_, i) => {
    const g = (i / n) * Math.PI * 2;
    return [Math.cos(g) * rx * 0.9, Math.sin(g) * ry * 0.9, 74 + (i % 3) * 14] as const;
  });
  return (
    <g transform={`scale(${0.5 + 0.5 * c01(k)})`} opacity={c01(k * 2)}>
      {[0.35, 0.6, 0.8].map((t, i) => <circle key={i} cx={cauda[0] * t + (1 - t) * -rx * 0.6} cy={cauda[1] * t + (1 - t) * ry * 0.7} r={14 + (2 - i) * 9} fill={COR.papelClaro} stroke={T} strokeWidth={4.5} />)}
      {lob.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={COR.papelClaro} stroke={T} strokeWidth={5} />)}
      <ellipse rx={rx * 0.95} ry={ry * 0.95} fill={COR.papelClaro} />
      <clipPath id={id}><ellipse rx={rx * 0.92} ry={ry * 0.9} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};

/** pergaminho com título + linhas reveladas por `mostra` (n.º de linhas, contínuo); `sub` sublinha a linha i (0..1) */
export const RoloVersiculo: React.FC<{ titulo: string; linhas: { t: string; cor?: string }[]; mostra: number; w?: number; fs?: number; dy?: number; sub?: [number, number, number] }> = ({ titulo, linhas, mostra, w = 1100, fs = 64, dy = 92, sub }) => {
  const h = 170 + linhas.length * dy;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2 + 14} ${-h / 2 + 16} L${w / 2 + 14} ${-h / 2 + 10} L${w / 2 + 18} ${h / 2 + 16} L${-w / 2 + 16} ${h / 2 + 20} Z`} fill={T} opacity={0.25} />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 6} ${h / 2} L${-w / 2 - 4} ${h / 2 + 6} Z`} fill="#f2e3c0" stroke={T} strokeWidth={6} />
      {[-1, 1].map((l) => (
        <g key={l}>
          <ellipse cx={(l * w) / 2} cy={0} rx={26} ry={h / 2 + 20} fill="#e2cfa6" stroke={T} strokeWidth={6} />
          <path d={`M${(l * w) / 2 - 8} ${-h / 2 + 10} L${(l * w) / 2 - 8} ${h / 2 - 10}`} stroke={T} strokeWidth={2.4} opacity={0.5} />
        </g>
      ))}
      <text x={0} y={-h / 2 + 88} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs * 0.9} fill={COR.verm} letterSpacing={3}>{titulo}</text>
      <path d={`M${-w * 0.22} ${-h / 2 + 108} Q0 ${-h / 2 + 118} ${w * 0.22} ${-h / 2 + 104}`} stroke={COR.verm} strokeWidth={4} fill="none" />
      {linhas.map((l, i) => {
        const vis = c01(mostra - i);
        if (vis <= 0) return null;
        const n = Math.round(l.t.length * vis);
        return <text key={i} x={0} y={-h / 2 + 190 + i * dy} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={l.cor ?? T}>{l.t.slice(0, n)}</text>;
      })}
      {sub && sub[2] > 0 && (() => {
        const [i, half] = sub;
        const y = -h / 2 + 190 + i * dy + 18;
        return <path d={`M${-half} ${y} Q0 ${y + 14} ${-half + 2 * half * sub[2]} ${y - 2}`} stroke={COR.verm} strokeWidth={11} fill="none" strokeLinecap="round" />;
      })()}
    </g>
  );
};

/** sinal de diferente (≠) desenhado à mão; origem = centro */
export const Diferente: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = COR.verm }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" fill="none">
    <path d="M-70 -30 L70 -34 M-70 34 L70 30" stroke={T} strokeWidth={30} />
    <path d="M-70 -30 L70 -34 M-70 34 L70 30" stroke={COR.papelClaro} strokeWidth={16} />
    <path d="M40 -90 L-40 90" stroke={T} strokeWidth={30} />
    <path d="M40 -90 L-40 90" stroke={cor} strokeWidth={18} />
  </g>
);

/** coluna "SENTIR"/"CAIR": etiqueta grande colorida com ✔ ou ✘; origem = centro */
export const RotuloColuna: React.FC<{ texto: string; ok: boolean; k: number }> = ({ texto, ok, k }) => {
  if (k <= 0.01) return null;
  const cor = ok ? "#5f8a4e" : COR.verm;
  const w = texto.length * 46 + 150;
  return (
    <g transform={`scale(${0.6 + 0.4 * k})`} opacity={c01(k * 2)} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-w / 2} -60 L${w / 2} -66 L${w / 2 + 6} 60 L${-w / 2 - 4} 66 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      <text x={-34} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={88} fill={cor} letterSpacing={2}>{texto}</text>
      <g transform={`translate(${w / 2 - 60} 0)`}>
        <circle r={40} fill={cor} stroke={T} strokeWidth={5} />
        {ok ? <path d="M-20 0 L-6 16 L22 -16" stroke={COR.papelClaro} strokeWidth={10} fill="none" /> : <path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke={COR.papelClaro} strokeWidth={10} />}
      </g>
    </g>
  );
};

/** raios de glória girando devagar (atrás de algo); origem = centro */
export const RaiosGira: React.FC<{ a: number; r0?: number; r1?: number; op?: number; n?: number; achata?: number }> = ({ a, r0 = 120, r1 = 520, op = 0.5, n = 44, achata = 1 }) => (
  <g transform={`rotate(${a * 8})`}><Raios cx={0} cy={0} de={0} ate={359} n={n} r0={r0} r1={r1} op={op} achata={achata} cor={COR.ouro2} /></g>
);
