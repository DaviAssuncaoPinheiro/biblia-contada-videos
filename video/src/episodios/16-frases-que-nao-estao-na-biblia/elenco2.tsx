// Peças novas do ep. 16, itens 2 ("mais um anjo") e 3 ("aqui se faz, aqui se paga"), no traço Tinta e Papel.
// Todas desenhadas em torno da origem; posicionar com <Em> (kit do ep. 4).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Ovelha, OvelhaProps } from "../../estilo/personagens";
import type { PessoaProps } from "../../estilo/personagens";
import { Chama } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Asas } from "../05-o-que-o-diabo-nao-pode/elenco";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
type Pt = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const rad = (g: number) => (g * Math.PI) / 180;

// ------------------------------------------------------------------ elenco (luto)
export const TIA: Pre = { tunica: "#4a4552", manto: { cor: "#2f2b36", tipo: "xale" }, cabelo: "#3a2a20", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#5a5462", idade: 0.4 };
export const LUTO = (i: number): Pre => ([
  { tunica: "#3f3a46", cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto", idade: 0.2 },
  { tunica: "#4d4a58", manto: { cor: "#2f2b36", tipo: "xale" }, cabelo: "#5a3a26", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#3a3642" },
  { tunica: "#55505e", cabelo: "#d9d2c4", barba: "longa", barbaCor: "#e6dfd2", cabeloTipo: "curto", idade: 0.7 },
  { tunica: "#463f4a", manto: { cor: "#6b6474", tipo: "faixa" }, cabelo: "#1f1612", barba: "nenhuma", cabeloTipo: "longo" },
] as Pre[])[i % 4];
/** gente comum (viva, roupa clara) */
export const GENTE = (i: number): Pre => ([
  { tunica: "#c9a46a", manto: { cor: "#7a6a4e", tipo: "xale" }, cabelo: "#3a2618", barba: "curta", cabeloTipo: "curto" },
  { tunica: "#b56a7a", manto: { cor: "#ecdcb8", tipo: "xale" }, cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#e6cf9e" },
  { tunica: "#6f8ea6", cabelo: "#5a3a26", barba: "cheia", cabeloTipo: "curto" },
] as Pre[])[i % 3];
export const ANJO_P: Pre = { tunica: "#fffdf6", cabelo: "#e9c46a", barba: "nenhuma", cabeloTipo: "curto", tunicaSombra: false };
export const SADUCEU = (i: number): Pre => ([
  { tunica: "#f1ead8", manto: { cor: "#7a3d6a", cor2: "#5a2a4e", tipo: "faixa" }, cabelo: "#3a2a20", barba: "longa", barbaCor: "#3a2a20", cabeloTipo: "lenco", lenco: "#f6efe0" },
  { tunica: "#d9c49a", manto: { cor: "#3f6f9e", tipo: "capa" }, cabelo: "#cfc8bb", barba: "longa", barbaCor: "#ddd6c9", idade: 0.6, cabeloTipo: "lenco", lenco: "#e8dcc0" },
] as Pre[])[i % 2];

// ------------------------------------------------------------------ velório
/** caixão fechado de lado sobre a essa (pés da essa em y=0); w = comprimento */
export const Caixao: React.FC<{ w?: number }> = ({ w = 620 }) => (
  <g strokeLinejoin="round">
    {/* essa (suporte) com pano */}
    {[-w / 2 + 60, w / 2 - 60].map((x) => <path key={x} d={`M${x - 14} 0 L${x - 8} -150 L${x + 8} -150 L${x + 14} 0 Z`} fill="#5a3a26" stroke={T} strokeWidth={5} />)}
    <path d={`M${-w / 2 - 20} -150 L${w / 2 + 20} -150 L${w / 2 + 34} -60 C${w / 4} -40 ${-w / 4} -40 ${-w / 2 - 34} -60 Z`} fill="#3a3542" stroke={T} strokeWidth={5} />
    <path d={`M${-w / 2 - 34} -60 C${-w / 4} -40 ${w / 4} -40 ${w / 2 + 34} -60`} stroke={COR.ouro} strokeWidth={5} fill="none" />
    {/* caixa + tampa */}
    <path d={`M${-w / 2} -150 L${-w / 2 + 20} -250 L${w / 2 - 20} -250 L${w / 2} -150 Z`} fill="#7a4c2c" stroke={T} strokeWidth={6} />
    <path d={`M${-w / 2 + 14} -250 L${-w / 2 + 40} -296 L${w / 2 - 40} -296 L${w / 2 - 14} -250 Z`} fill="#8b5a35" stroke={T} strokeWidth={6} />
    <path d={`M${-w / 2 + 30} -200 L${w / 2 - 30} -200`} stroke="#5a3a26" strokeWidth={3} />
    {[-w / 3, 0, w / 3].map((x) => <rect key={x} x={x - 22} y={-214} width={44} height={14} rx={6} fill={COR.ouro} stroke={T} strokeWidth={3} />)}
  </g>
);

/** coroa de flores (aro de folhas e flores) com faixa; centro em (0,0) */
export const CoroaFlores: React.FC<{ r?: number; faixa?: string }> = ({ r = 110, faixa = "SAUDADE" }) => {
  const n = 16;
  return (
    <g strokeLinejoin="round">
      {/* folhas */}
      {Array.from({ length: n * 2 }, (_, i) => {
        const g = (i / (n * 2)) * 360;
        return <ellipse key={`f${i}`} cx={Math.cos(rad(g)) * r} cy={Math.sin(rad(g)) * r} rx={30} ry={13} transform={`rotate(${g + 60} ${Math.cos(rad(g)) * r} ${Math.sin(rad(g)) * r})`} fill={i % 2 ? "#6f8a58" : "#83a06a"} stroke={T} strokeWidth={3} />;
      })}
      {/* flores */}
      {Array.from({ length: n }, (_, i) => {
        const g = (i / n) * 360 + 11, x = Math.cos(rad(g)) * r, y = Math.sin(rad(g)) * r;
        const cor = ["#f6edd8", "#e9a3a0", "#f6edd8", "#f2d27a"][i % 4];
        return (
          <g key={`p${i}`} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((p) => <circle key={p} cx={Math.cos(rad(p)) * 10} cy={Math.sin(rad(p)) * 10} r={9} fill={cor} stroke={T} strokeWidth={2.2} />)}
            <circle r={6} fill={COR.ouro} stroke={T} strokeWidth={2} />
          </g>
        );
      })}
      {/* faixa roxa atravessada */}
      <path d={`M${-r * 0.9} ${r * 0.2} L${r * 0.9} ${-r * 0.1} L${r * 0.95} ${r * 0.22} L${-r * 0.85} ${r * 0.52} Z`} fill="#6a4a7a" stroke={T} strokeWidth={4} />
      <text x={0} y={r * 0.3} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.26} fill="#f6edd8" transform={`rotate(-9 0 ${r * 0.2})`}>{faixa}</text>
      <path d={`M${r * 0.7} ${r * 0.12} L${r * 0.8} ${r * 1.1} L${r * 0.66} ${r * 0.98} L${r * 0.56} ${r * 1.12} L${r * 0.5} ${r * 0.18}`} fill="#6a4a7a" stroke={T} strokeWidth={4} />
    </g>
  );
};

/** castiçal alto com vela acesa: base em (0,0), chama no topo (y = -h) */
export const Vela: React.FC<{ a: number; h?: number; s?: number; luz?: number }> = ({ a, h = 420, s = 1, luz = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    {luz > 0 && <Brilho cx={0} cy={-h - 30} rx={190} ry={190} cor="#ffd98a" op={0.55 * luz} />}
    <path d="M-60 0 L60 0 L36 -26 L-36 -26 Z" fill="#b8942a" stroke={T} strokeWidth={5} />
    <path d={`M-10 -26 L-8 ${-h + 120} L8 ${-h + 120} L10 -26 Z`} fill="#c9a24a" stroke={T} strokeWidth={5} />
    {[-90, -180, -260].map((y) => <ellipse key={y} cx={0} cy={y} rx={22} ry={9} fill="#d9b04a" stroke={T} strokeWidth={4} />)}
    <path d={`M-38 ${-h + 120} L38 ${-h + 120} L28 ${-h + 100} L-28 ${-h + 100} Z`} fill="#c9a24a" stroke={T} strokeWidth={4} />
    <rect x={-18} y={-h} width={36} height={100} rx={4} fill="#f6efe0" stroke={T} strokeWidth={4} />
    <path d={`M8 ${-h + 4} q4 14 -2 22`} stroke="#e6dcc8" strokeWidth={5} fill="none" strokeLinecap="round" />
    <g transform={`translate(0 ${-h + 2})`}><Chama a={a} s={0.42} /></g>
  </g>
);

/** vaso com flores brancas e lírios; base em (0,0) */
export const Arranjo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    {[-60, -30, 0, 30, 60].map((x, i) => <path key={x} d={`M0 -90 Q${x * 0.5} -150 ${x * 1.6} ${-200 - (i % 2) * 40}`} stroke="#5f7a4e" strokeWidth={5} fill="none" />)}
    {[[-96, -200], [-48, -240], [0, -200], [48, -240], [96, -200], [-20, -150], [30, -160]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${x * 0.3})`}>
        <path d="M0 0 L-16 -34 L-4 -22 L0 -42 L4 -22 L16 -34 Z" fill={i % 3 === 2 ? "#e9a3a0" : "#fbf8f1"} stroke={T} strokeWidth={3} />
        <circle r={5} fill={COR.ouro} stroke={T} strokeWidth={2} />
      </g>
    ))}
    <path d="M-50 -100 L50 -100 L36 0 L-36 0 Z" fill="#8f9aa6" stroke={T} strokeWidth={5} />
    <path d="M-44 -70 L44 -70" stroke={T} strokeWidth={2.4} opacity={0.5} />
  </g>
);

/** asinhas + auréola "de quadrinho" para pôr numa Ovelha (coordenadas da Ovelha) */
export const AsinhasOv: React.FC<{ k?: number; bat?: number }> = ({ k = 1, bat = 0 }) => (
  <g opacity={k} transform={`translate(0 -18) scale(0.56) rotate(${bat})`}><Asas /></g>
);
export const AureolaOv: React.FC<{ k?: number; y?: number }> = ({ k = 1, y = -300 }) => (
  <g opacity={k}><ellipse cx={0} cy={y} rx={46} ry={13} fill="none" stroke={T} strokeWidth={12} /><ellipse cx={0} cy={y} rx={46} ry={13} fill="none" stroke={COR.ouro} strokeWidth={6} /></g>
);

/** retrato emoldurado da vovó (ovelha velha); asas 0..1 = desenho de "anjinho" colado por cima; solta 0..1 = o adesivo arrancado */
export const Retrato: React.FC<{ a: number; w?: number; h?: number; asas?: number; solta?: number; luz?: number; fita?: boolean; id?: string }> = ({ a, w = 260, h = 320, asas = 0, solta = 0, luz = 0, fita = true, id = "ret" }) => {
  const sx = solta * 260, sy = -solta * 180 + solta * solta * 420, sr = solta * 50;
  return (
    <g strokeLinejoin="round">
      {luz > 0 && <Brilho cx={0} cy={0} rx={w * 1.4} ry={h * 1.2} cor="#ffe39a" op={0.9 * luz} />}
      <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} rx={8} fill="#6b4630" stroke={T} strokeWidth={7} />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} fill="#8b5a35" stroke={T} strokeWidth={3} />
      <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={luz > 0.3 ? "#f6e2a6" : "#cfdbe2"} />
        <Brilho cx={0} cy={-h * 0.15} rx={w * 0.6} ry={h * 0.5} cor="#fffaf0" op={0.8} />
        <g transform={`translate(0 ${(h / 250) * 182}) scale(${h / 250})`}>
          {asas > 0 && solta <= 0 && <AsinhasOv k={asas} />}
          <Ovelha id={`${id}o`} velha expr="feliz" maoE={[-70, -40]} maoD={[70, -40]} />
          {asas > 0 && solta <= 0 && <AureolaOv k={asas} />}
        </g>
      </g>
      {/* adesivo de anjinho sendo arrancado */}
      {asas > 0 && solta > 0 && solta < 1 && (
        <g opacity={1 - solta} transform={`translate(${sx} ${sy}) rotate(${sr})`}>
          <g transform={`translate(0 ${(h / 250) * 182}) scale(${h / 250})`}><AsinhasOv /><AureolaOv /></g>
        </g>
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={T} strokeWidth={5} />
      {fita && <path d={`M${w / 2 - 70} ${-h / 2 - 26} L${w / 2 + 26} ${-h / 2 + 70} L${w / 2 + 26} ${-h / 2 + 30} L${w / 2 - 30} ${-h / 2 - 26} Z`} fill="#2b1d17" />}
      {a < 0 && null}
    </g>
  );
};

/** cavalete de madeira (atrás do retrato); topo em (0,0), pés em y = h */
export const Cavalete: React.FC<{ h?: number }> = ({ h = 520 }) => (
  <g stroke={T} strokeWidth={5} strokeLinejoin="round" fill="#8b5a35">
    <path d={`M-10 0 L-120 ${h} L-100 ${h} L4 10 Z`} />
    <path d={`M10 0 L120 ${h} L100 ${h} L-4 10 Z`} />
    <path d={`M-4 0 L-4 ${h * 0.9} L8 ${h * 0.9} L8 0 Z`} fill="#6b4630" />
    <path d={`M-90 ${h * 0.62} L90 ${h * 0.62}`} strokeWidth={10} />
  </g>
);

/** lápide pequena com flores (base em y = 0) */
export const Lapide: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-50 0 L-50 -90 C-50 -130 50 -130 50 -90 L50 0 Z" fill="#b8b2a6" stroke={T} strokeWidth={5} />
    <path d="M0 -100 L0 -40 M-18 -80 L18 -80" stroke={T} strokeWidth={5} strokeLinecap="round" />
    {[-40, -14, 16, 40].map((x, i) => <circle key={x} cx={x} cy={-6} r={8} fill={i % 2 ? "#e9a3a0" : "#f6edd8"} stroke={T} strokeWidth={2.4} />)}
  </g>
);

// ------------------------------------------------------------------ abraço (duas ovelhas, de lado, braços por trás das costas)
const LA = COR.la, LA_V = "#ece6da";
const Toco: React.FC<{ de: Pt; ate: Pt; cor: string }> = ({ de, ate, cor }) => (
  <g strokeLinecap="round" fill="none">
    <path d={`M${de[0]} ${de[1]} L${ate[0]} ${ate[1]}`} stroke={T} strokeWidth={30} />
    <path d={`M${de[0]} ${de[1]} L${ate[0]} ${ate[1]}`} stroke={cor} strokeWidth={21} />
    <circle cx={ate[0]} cy={ate[1]} r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />
  </g>
);
/** abraço: a ovelha (você, à esquerda, na frente) e a vovó (à direita). Pés no chão em y=0, meio entre os dois em x=0.
 *  aperto 0..1 (inclinação), balanca (graus extra de balanço). */
export const Abraco: React.FC<{ a: number; aperto?: number; balanca?: number; lagrima?: number; ss?: [number, number] }> = ({ a, aperto = 1, balanca = 0, lagrima = 0, ss = [1, 1] }) => {
  const R = 4 + 4 * aperto + balanca;
  const d = 2 * 75 + 2 * 196 * Math.sin(rad(R)) - 6;
  const fL = `translate(${-d / 2} 0) rotate(${R}) scale(${ss[0]} ${ss[1]})`;
  const fR = `translate(${d / 2} 0) rotate(${-R}) scale(${ss[0]} ${ss[1]})`;
  const pisca = false;
  return (
    <g>
      {/* mão da ovelha aparecendo pelas costas da vovó (lado de fora, direita) */}
      <g transform={fR}><Toco de={[40, -128]} ate={[98, -134]} cor={LA} /></g>
      <g transform={fR}>
        <Ovelha id="abV" velha expr="ri" piscar={pisca} maoE={[-36, -150]} maoD={[34, -96]} lagrima={lagrima * 0.6} />
      </g>
      {/* mão da vovó aparecendo pelas costas da ovelha (lado de fora, esquerda) */}
      <g transform={fL}><Toco de={[-40, -128]} ate={[-98, -136]} cor={LA_V} /></g>
      <g transform={fL}>
        <Ovelha id="abO" expr="ri" maoE={[-30, -96]} maoD={[36, -150]} lagrima={lagrima} />
      </g>
    </g>
  );
};

/** ovelha de braços abertos (atalho) */
export const OvBracos: React.FC<OvelhaProps & { abre?: number }> = ({ abre = 1, ...p }) => (
  <Ovelha {...p} maoE={[-70 - 60 * abre, -110 - 90 * abre]} maoD={[70 + 60 * abre, -110 - 90 * abre]} />
);

// ------------------------------------------------------------------ item 3: boleto, conta, pena, jarra, trigo
/** código de barras */
const Barras: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const xs: [number, number][] = [];
  let p = 0, i = 0;
  while (p < w) { const bw = [3, 6, 3, 9, 4][(i * 7) % 5]; xs.push([p, bw]); p += bw + [4, 3, 6, 3][(i * 3) % 4]; i++; }
  return <g>{xs.filter(([px, bw]) => px + bw <= w).map(([px, bw], k) => <rect key={k} x={x + px} y={y} width={bw} height={h} fill={T} />)}</g>;
};
/** boleto: linha1/linha2 aparecem por k1/k2 (0..1); centro em (0,0) */
export const Boleto: React.FC<{ w?: number; h?: number; k1?: number; k2?: number; l1?: string; l2?: string }> = ({ w = 860, h = 520, k1 = 1, k2 = 1, l1 = "AQUI SE FAZ,", l2 = "AQUI SE PAGA." }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 8} L${w / 2 + 6} ${h / 2} L${-w / 2 - 4} ${h / 2 + 6} Z`} fill="#fbf8f1" stroke={T} strokeWidth={6} />
    <path d={`M${-w / 2 + 20} ${-h / 2 + 84} L${w / 2 - 20} ${-h / 2 + 80}`} stroke={T} strokeWidth={4} />
    <text x={-w / 2 + 34} y={-h / 2 + 62} fontFamily={FONTE.titulo} fontSize={46} fill={T}>BOLETO</text>
    <text x={w / 2 - 34} y={-h / 2 + 58} textAnchor="end" fontFamily={FONTE.mao} fontSize={34} fill={COR.verm}>vencimento: HOJE</text>
    <text x={0} y={-h / 2 + 190} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={T} opacity={c01(k1 * 3)} transform={`translate(0 ${(1 - c01(k1)) * 16})`}>{l1}</text>
    <text x={0} y={-h / 2 + 300} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={COR.verm} opacity={c01(k2 * 3)} transform={`translate(0 ${(1 - c01(k2)) * 16})`}>{l2}</text>
    <path d={`M${-w / 2 + 20} ${h / 2 - 124} L${w / 2 - 20} ${h / 2 - 128}`} stroke={T} strokeWidth={2.4} strokeDasharray="10 8" />
    <Barras x={-w / 2 + 40} y={h / 2 - 104} w={w * 0.62} h={74} />
    <text x={w / 2 - 40} y={h / 2 - 46} textAnchor="end" fontFamily={FONTE.titulo} fontSize={40} fill={T}>R$ ???</text>
  </g>
);

export const ITENS_CONTA = ["MENTIU", "GRITOU EM CASA", "NÃO OROU", "INVEJOU", "FALOU MAL", "ORGULHO", "MENTIU DE NOVO", "…"];
/** a conta comprida (papel pendurado no alto): topo em y=0, n linhas visíveis (aceita fração); total 0..1 mostra a linha de total */
export const Conta: React.FC<{ n: number; w?: number; titulo?: string; total?: number; itens?: string[]; pago?: number; frio?: boolean }> = ({ n, w = 560, titulo = "CONTA", total = 0, itens = ITENS_CONTA, pago = 0, frio }) => {
  const lh = 62, h = 150 + Math.max(0, n) * lh + (total > 0 ? 110 : 30);
  const zig = Array.from({ length: 15 }, (_, i) => `L${(w / 2 - (i * w) / 14).toFixed(1)} ${h + (i % 2 ? 0 : 18)}`).join(" ");
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2} ${h} ${zig} Z`} fill={frio ? "#e4e6e2" : "#fbf8f1"} stroke={T} strokeWidth={6} />
      <text x={0} y={84} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={titulo.length > 8 ? 60 : 76} fill={COR.verm} letterSpacing={3}>{titulo}</text>
      <path d={`M${-w / 2 + 24} 112 L${w / 2 - 24} 108`} stroke={T} strokeWidth={4} />
      {itens.map((t, i) => {
        const k = c01(n - i);
        if (k <= 0) return null;
        const y = 170 + i * lh;
        const txt = t.slice(0, Math.max(1, Math.round(t.length * k)));
        return (
          <g key={i}>
            <text x={-w / 2 + 34} y={y} fontFamily={FONTE.mao} fontSize={46} fill={T}>{txt}</text>
            {t !== "…" && k >= 1 && <text x={w / 2 - 34} y={y} textAnchor="end" fontFamily={FONTE.mao} fontSize={46} fill={COR.verm}>R$</text>}
            {t !== "…" && k >= 1 && <path d={`M${-w / 2 + 34 + t.length * 22} ${y - 8} L${w / 2 - 100} ${y - 8}`} stroke={T} strokeWidth={2} strokeDasharray="3 9" />}
          </g>
        );
      })}
      {total > 0 && (
        <g opacity={c01(total * 2)}>
          <path d={`M${-w / 2 + 24} ${h - 104} L${w / 2 - 24} ${h - 108}`} stroke={T} strokeWidth={5} />
          <text x={-w / 2 + 34} y={h - 40} fontFamily={FONTE.titulo} fontSize={54} fill={T}>TOTAL:</text>
          <text x={w / 2 - 34} y={h - 40} textAnchor="end" fontFamily={FONTE.titulo} fontSize={54} fill={COR.verm}>IMPAGÁVEL</text>
        </g>
      )}
      {pago > 0 && <g opacity={pago}><rect x={-w / 2} y={0} width={w} height={h} fill="#fff1c4" opacity={0.25} /></g>}
    </g>
  );
};
/** altura da conta (para posicionar a pena / o fim do papel) */
export const alturaConta = (n: number, total = 0) => 150 + Math.max(0, n) * 62 + (total > 0 ? 110 : 30);

/** pena de escrever: ponta em (0,0), sobe para a direita */
export const Pena: React.FC<{ s?: number; brilho?: number; rot?: number }> = ({ s = 1, brilho = 0, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    {brilho > 0 && <Brilho cx={60} cy={-110} rx={150} ry={150} cor="#cfe3ff" op={0.6 * brilho} />}
    <path d="M0 0 C10 -40 40 -120 120 -220 C130 -160 100 -90 40 -40 C26 -26 12 -12 0 0 Z" fill="#fbf8f1" stroke={T} strokeWidth={4.5} />
    <path d="M0 0 C30 -60 70 -140 116 -212" stroke={T} strokeWidth={3} fill="none" />
    <path d="M40 -60 l26 -6 M56 -96 l28 -6 M74 -132 l26 -8" stroke={T} strokeWidth={2} opacity={0.5} />
    <path d="M0 0 L8 -20" stroke="#2b1d17" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** jarra de barro: boca em (0,0); pega = casco desenhado por cima na borda */
export const Jarra: React.FC<{ pega?: boolean }> = ({ pega }) => (
  <g strokeLinejoin="round">
    <path d="M-18 0 L-22 20 C-70 40 -74 120 -40 150 L40 150 C74 120 70 40 22 20 L18 0 Z" fill="#c98a5a" stroke={T} strokeWidth={5} />
    <path d="M-50 70 C-20 60 20 60 50 70" stroke="#9a5a38" strokeWidth={6} fill="none" />
    <ellipse cx={0} cy={0} rx={26} ry={8} fill="#7a4c2c" stroke={T} strokeWidth={4} />
    {pega && <circle cx={-20} cy={6} r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />}
  </g>
);
/** cacos da jarra espalhando (k 0..1) */
export const Cacos: React.FC<{ k: number }> = ({ k }) => (
  <g strokeLinejoin="round">
    {[[-1, -0.4, 20], [-0.6, -1, -30], [0.2, -1.2, 50], [0.8, -0.7, -60], [1.1, -0.2, 30], [-1.2, 0, 80]].map(([dx, dy, r], i) => {
      const x = dx * 130 * k, y = dy * 50 * Math.sin(Math.PI * Math.min(1, k * 1.4)) + 0;
      return <path key={i} transform={`translate(${x} ${y}) rotate(${r * k})`} d={i % 2 ? "M-26 0 L0 -26 L28 -6 L10 12 Z" : "M-20 6 L-6 -20 L22 -14 L18 10 Z"} fill="#c98a5a" stroke={T} strokeWidth={4} />;
    })}
  </g>
);

/** pé de trigo: base em (0,0); cresce 0..1 */
export const Trigo: React.FC<{ cresce?: number; seed?: number; ouro?: number }> = ({ cresce = 1, seed = 0, ouro = 1 }) => {
  const h = 230 * c01(cresce), inc = ((seed * 37) % 7) - 3;
  if (h < 4) return null;
  const cor = ouro > 0.5 ? "#e0b552" : "#9fae80";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M0 0 Q${inc * 4} ${-h * 0.5} ${inc * 8} ${-h}`} stroke={T} strokeWidth={9} fill="none" />
      <path d={`M0 0 Q${inc * 4} ${-h * 0.5} ${inc * 8} ${-h}`} stroke={ouro > 0.5 ? "#c9a24a" : "#7f9064"} strokeWidth={4} fill="none" />
      <path d={`M0 ${-h * 0.35} q-40 -20 -56 -60 q30 10 56 50`} fill="#9fae80" stroke={T} strokeWidth={3} />
      {cresce > 0.6 && Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(${inc * 8 + inc * (i / 6)} ${-h + 14 + i * 16})`}>
          <ellipse cx={-10} cy={0} rx={10} ry={16} transform="rotate(-25 -10 0)" fill={cor} stroke={T} strokeWidth={3} />
          <ellipse cx={10} cy={0} rx={10} ry={16} transform="rotate(25 10 0)" fill={cor} stroke={T} strokeWidth={3} />
        </g>
      ))}
      {cresce > 0.6 && <ellipse cx={inc * 8} cy={-h - 6} rx={9} ry={15} fill={cor} stroke={T} strokeWidth={3} />}
    </g>
  );
};
/** feixe de trigo (para segurar): amarrado no meio em (0,0) */
export const Feixe: React.FC = () => (
  <g>
    {[-24, -12, 0, 12, 24].map((x, i) => <g key={x} transform={`translate(${x * 0.3} 80) rotate(${x * 0.6})`}><Trigo cresce={0.75} seed={i} /></g>)}
    <path d="M-22 -6 C-8 4 8 4 22 -6" stroke={T} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-22 -6 C-8 4 8 4 22 -6" stroke={COR.verm} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
/** semente */
export const Semente: React.FC = () => <ellipse rx={10} ry={7} fill="#8a6440" stroke={T} strokeWidth={3} />;

/** prego dourado (prende a conta na cruz) */
export const Prego: React.FC = () => (
  <g strokeLinejoin="round"><circle r={14} fill="#9aa0a6" stroke={T} strokeWidth={4} /><circle r={5} fill="#c9ced3" /></g>
);
