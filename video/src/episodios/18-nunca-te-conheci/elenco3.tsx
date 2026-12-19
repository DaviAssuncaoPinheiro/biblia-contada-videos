// Ep. 18 — elenco da PARTE 3 (item 2 "FAZER MILAGRE"): Judas (Pessoa2 nova + bolsa de moedas), palco escuro com holofote,
// plateia de costas, microfone, diabinho de fumaça, janela de raio-X de papel,
// estrada da Galileia com os doze. Estilo Mascote v2: traço #3b2416, cor chapada, `filter="url(#t2)"` nos grupos.
import React from "react";
import { SS } from "../../estilo/dinamica";
import { COR } from "../../estilo/tintaPapel";
import { Fio, laPath } from "../../estilo/v2/base";
import { Pessoa2, Pessoa2Props, PELE, JESUS2, PEDRO2 } from "../../estilo/v2/pessoa2";
import { Arvore2, Caminho2, Ceu2, Cipreste2, Morro2, Nuvem2, Passaros2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { Em, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { OvelhaTerno, OvelhaTernoProps } from "./terno";

type Pt = [number, number];
const L = "#3b2416";
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const c01 = (x: number) => lim(x, 0, 1);

// ================================================================== filtros próprios da parte 3
/** lav3: lavado de longe (mistura com o céu) · silh3: silhueta escura · aro3: contorno de luz fria (para o vulto) */
export const Defs3: React.FC = () => (
  <defs>
    <filter id="lav3" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.55 0 0 0 0.39  0 0.55 0 0 0.41  0 0 0.55 0 0.39  0 0 0 1 0" />
    </filter>
    <filter id="silh3" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0.085  0 0 0 0 0.07  0 0 0 0 0.095  0 0 0 1 0" />
    </filter>
    <filter id="esc3" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.5 0 0 0 0  0 0.5 0 0 0  0 0 0.55 0 0  0 0 0 1 0" />
    </filter>
    <filter id="plat3" x="-2%" y="-10%" width="104%" height="120%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.44 0 0 0 0.03  0 0.4 0 0 0.025  0 0 0.48 0 0.04  0 0 0 1 0" />
    </filter>
    <filter id="aro3" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.74  0 0 0 0 0.66  0 0 0 1 0" result="c" />
      <feGaussianBlur in="c" stdDeviation={3} />
    </filter>
  </defs>
);

// ================================================================== Ovelha de terno posicionada
type Pos = { x: number; y: number; s?: number; ss?: Pt; rot?: number; esp?: boolean; a: number; k?: number; olho?: Pt };
/** OvelhaTerno com piscar automático e olhar em px (como o `Ov` do ep. 14) */
export const OvT: React.FC<Omit<OvelhaTernoProps, "olhar"> & Pos> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 3, olho = [0, 0], vira, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}>
    <SS s={ss}>
      <OvelhaTerno piscar={pisca(a, k)} olhar={[lim(olho[0] * 0.16, -3.5, 3.5), lim(olho[1] * 0.16, -3.5, 3.5)]} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} />
    </SS>
  </Em>
);

// ================================================================== objetos
/** Microfone de mão (origem no punho, cabeça para cima). ~70 de altura. */
export const Microfone: React.FC<{ luz?: number }> = ({ luz = 0 }) => (
  <g>
    <path d="M-7 4 L-9 -40 L9 -40 L7 4 Z" fill="#3a3740" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-10 -40 L10 -40 L9 -48 L-9 -48 Z" fill="#26232b" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={-62} r={16} fill="#c3c6cd" stroke={L} strokeWidth={3.6} />
    <Fio d="M-12 -68 L12 -68 M-14 -60 L14 -60 M-6 -76 L-6 -48 M4 -77 L4 -47" sw={1.8} op={0.45} cor={L} />
    <circle cx={-5} cy={-69} r={4} fill="#fff" opacity={0.5 + 0.4 * luz} />
  </g>
);

/** Bolsa de moedas de couro (origem no nó, pendurada para baixo). ~90 x 100. `aberta` mostra as moedas na boca. */
export const BolsaMoedas: React.FC<{ aberta?: number; brilho?: number; cor?: string }> = ({ aberta = 0, brilho = 0, cor = "#9a6338" }) => (
  <g>
    {aberta > 0 && (
      <g transform={`translate(0 ${10 - 14 * aberta})`}>
        {[[-12, 2], [8, -2], [0, -8]].map(([x, y], i) => (
          <g key={i}><ellipse cx={x} cy={y} rx={12} ry={5.5} fill="#c9ccd3" stroke={L} strokeWidth={2.6} /><ellipse cx={x} cy={y - 1} rx={7} ry={2.6} fill="none" stroke={L} strokeWidth={1.4} opacity={0.6} /></g>
        ))}
      </g>
    )}
    <path d="M-18 8 C-44 22 -54 54 -46 78 C-38 102 38 102 46 78 C54 54 44 22 18 8 Z" fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 60 C-26 76 -14 86 0 88" fill="none" stroke="#6b4329" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
    <Fio d="M-8 22 C-14 40 -16 56 -12 70 M14 24 C20 42 22 58 18 72" sw={2.4} op={0.4} cor={L} />
    {/* franzido + cordão */}
    <path d="M-20 4 C-12 -4 12 -4 20 4 L18 12 C10 6 -10 6 -18 12 Z" fill="#7a4a2a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-6 6 C-14 -8 -4 -18 0 -18 C4 -18 14 -8 6 6" fill="none" stroke={L} strokeWidth={3.2} strokeLinecap="round" />
    <path d="M6 10 C14 20 20 30 18 40" fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" />
    <circle cx={18} cy={42} r={4} fill="#7a4a2a" stroke={L} strokeWidth={2.4} />
    {/* moeda marcando o couro (relevo) */}
    <ellipse cx={-14} cy={54} rx={11} ry={9} fill="none" stroke={L} strokeWidth={2} opacity={0.35} />
    {brilho > 0.01 && (
      <g opacity={brilho}>
        <path d="M26 30 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill="#f4f2ea" stroke={L} strokeWidth={2} />
      </g>
    )}
  </g>
);

/** Moeda de prata solta (de frente; `gira` 0..1 achata para dar giro). */
export const Moeda: React.FC<{ gira?: number }> = ({ gira = 0 }) => {
  const sx = Math.max(0.15, Math.abs(Math.cos(gira * Math.PI)));
  return (
    <g transform={`scale(${sx} 1)`}>
      <circle r={15} fill="#c9ccd3" stroke={L} strokeWidth={3} />
      <circle r={9} fill="none" stroke={L} strokeWidth={1.6} opacity={0.55} />
      <path d="M-5 -8 q5 -3 9 1" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.7} strokeLinecap="round" />
    </g>
  );
};

// ================================================================== Judas
/** JUDAS (Pessoa2 nova): túnica cinza-esverdeada, barba curta escura, cabelo curto escuro. A bolsa vem no componente `Judas`. */
export const JUDAS18: Omit<Pessoa2Props, "id"> = { tunica: "#8f9a85", faixa: "#5e4a36", cabeloTipo: "curto", cabelo: "#2f2119", barba: "curta", barbaCor: "#2f2119", pele: PELE.media };
/** Judas com a bolsa de moedas na cintura (lado esquerdo da tela). `bolsaAng` = balanço da bolsa. */
export const Judas: React.FC<Omit<Pessoa2Props, "id"> & { id: string; bolsaAng?: number; bolsaAberta?: number; bolsaBrilho?: number; semBolsa?: boolean }> = ({
  bolsaAng = 0, bolsaAberta = 0, bolsaBrilho = 0, semBolsa, ...p
}) => (
  <g>
    <Pessoa2 {...JUDAS18} {...p} />
    {!semBolsa && <g transform={`translate(-30 -156) rotate(${bolsaAng}) scale(0.62)`}><BolsaMoedas aberta={bolsaAberta} brilho={bolsaBrilho} /></g>}
  </g>
);
/** Judas posicionado (pés em x,y), piscando sozinho */
export const JudasEm: React.FC<React.ComponentProps<typeof Judas> & Pos> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 5, olho = [0, 0], vira, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}><Judas piscar={pisca(a, k)} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} /></SS></Em>
);

// ================================================================== diabinho de fumaça + puf
const CORPO_D = laPath(0, -58, 40, 36, 10, 6, 0.22);
/** Diabinho de fumaça (origem embaixo, ~130 de altura). `puf` 0..1 desfaz. `medo` arregala os olhos. */
export const DiabinhoFumaca: React.FC<{ a: number; puf?: number; medo?: number }> = ({ a, puf = 0, medo = 0 }) => {
  if (puf >= 1) return null;
  const w = Math.sin(a * 7) * 4;
  const s = 1 + puf * 0.6;
  return (
    <g transform={`scale(${s} ${s * (1 - 0.3 * puf)})`} opacity={1 - puf}>
      {/* rabo de fumaça */}
      <path d={`M-18 -30 C-30 0 ${-6 + w} 14 ${6 + w} 30 C${14 + w} 40 ${2 + w} 52 ${-10 + w} 50 C${6 + w} 44 ${4 + w} 34 -4 24 C-14 12 -4 -6 8 -26 Z`} fill="#4a3d55" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* chifrinhos */}
      <path d="M-26 -84 C-34 -100 -30 -112 -22 -116 C-24 -104 -18 -96 -12 -90 Z" fill="#3a2f44" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M26 -84 C34 -100 30 -112 22 -116 C24 -104 18 -96 12 -90 Z" fill="#3a2f44" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <path d={CORPO_D} fill="#4a3d55" stroke={L} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${w * 0.8} 0 -58)`} />
      {/* olhos de brasa */}
      {[-1, 1].map((l) => (
        <g key={l}>
          <ellipse cx={l * 14} cy={-64} rx={8 + 3 * medo} ry={9 + 4 * medo} fill="#f0b44a" stroke={L} strokeWidth={2.6} />
          <circle cx={l * 14 + 2} cy={-63} r={3.4 - medo} fill={L} />
        </g>
      ))}
      {/* boca */}
      {medo > 0.5
        ? <ellipse cx={0} cy={-40} rx={7} ry={8} fill="#2a1d24" stroke={L} strokeWidth={2.6} />
        : <path d="M-14 -44 Q0 -32 14 -44" stroke="#f0b44a" strokeWidth={3} fill="none" strokeLinecap="round" />}
    </g>
  );
};
/** Puf de fumaça: bolinhas que crescem e somem em `dur` s a partir de t */
export const Puf: React.FC<{ a: number; t: number; x: number; y: number; s?: number; dur?: number; cor?: string }> = ({ a, t, x, y, s = 1, dur = 0.8, cor = "#8d8196" }) => {
  const p = (a - t) / dur;
  if (p < 0 || p >= 1) return null;
  const e = 1 - Math.pow(1 - p, 3);
  return (
    <g opacity={1 - p * p}>
      {Array.from({ length: 8 }, (_, i) => {
        const g = (i / 8) * Math.PI * 2 + 0.4;
        const d = (26 + 70 * e) * s * (0.8 + (i % 3) * 0.15);
        return <circle key={i} cx={x + Math.cos(g) * d} cy={y + Math.sin(g) * d * 0.8 - 30 * e * s} r={(26 - 10 * p) * s * (0.8 + (i % 2) * 0.3)} fill={cor} stroke={L} strokeWidth={3} />;
      })}
      <circle cx={x} cy={y - 20 * e * s} r={(40 * (1 - p)) * s} fill={cor} stroke={L} strokeWidth={3} />
    </g>
  );
};

// ================================================================== palco
/** Palco escuro: parede, cortinas, piso de tábuas. `luz` 0..1 = luz geral da casa (0 = só o holofote). */
export const PalcoFundo: React.FC<{ luz?: number }> = ({ luz = 0.25 }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#2a2330" />
    {/* painéis da parede do fundo */}
    <g filter="url(#t2)">
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${300 + i * 165} 120 L${300 + i * 165} 830`} stroke="#3a3142" strokeWidth={10} opacity={0.8} />)}
      <path d="M260 300 L1660 300" stroke="#3a3142" strokeWidth={6} opacity={0.6} />
      {/* piso */}
      <path d="M-40 820 L1960 820 L1960 1120 L-40 1120 Z" fill="#4d3829" stroke={L} strokeWidth={4} />
      {[858, 904, 962, 1034].map((y, i) => <path key={y} d={`M-40 ${y} L1960 ${y}`} stroke={L} strokeWidth={2.6} opacity={0.32 + i * 0.04} />)}
      {Array.from({ length: 13 }, (_, i) => { const x = -240 + i * 200; return <path key={i} d={`M${960 + (x - 960) * 0.55} 820 L${x} 1120`} stroke={L} strokeWidth={2.4} opacity={0.22} />; })}
      {/* cortinas */}
      {[-1, 1].map((l) => (
        <g key={l} transform={l < 0 ? "" : "translate(1920 0) scale(-1 1)"}>
          <path d="M-40 -40 L300 -40 C280 140 250 420 262 700 C268 800 280 860 250 900 C170 920 60 910 -40 900 Z" fill="#5e2b2e" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <Fio d="M70 0 C60 300 56 600 60 890 M150 0 C140 300 138 600 150 905 M220 0 C210 300 205 560 214 880" sw={3} op={0.45} cor={L} />
          <path d="M242 470 C200 486 196 520 236 530" fill="none" stroke="#b08a3a" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      {/* bambinela */}
      <path d={`M-40 -40 L1960 -40 L1960 96 ${Array.from({ length: 10 }, (_, i) => { const x0 = 1960 - i * 200; return `Q${x0 - 100} 150 ${x0 - 200} 96`; }).join(" ")} Z`} fill="#6a3033" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-40 40 L1960 40" stroke="#b08a3a" strokeWidth={5} opacity={0.7} />
    </g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#140f18" opacity={0.42 * (1 - luz)} />
  </g>
);

/** Holofote: cone de luz do alto até a poça no chão (luz contida, sem círculo duro). */
export const Holofote: React.FC<{ x0: number; x1: number; y1?: number; r?: number; op?: number; cor?: string }> = ({ x0, x1, y1 = 900, r = 290, op = 1, cor = "#f2d79a" }) => (
  <g style={{ mixBlendMode: "screen" }} opacity={op}>
    <path d={`M${x0 - 40} -60 L${x0 + 40} -60 L${x1 + r} ${y1} L${x1 - r} ${y1} Z`} fill={cor} opacity={0.17} filter="url(#bri2)" />
    <path d={`M${x0 - 20} -60 L${x0 + 20} -60 L${x1 + r * 0.6} ${y1} L${x1 - r * 0.6} ${y1} Z`} fill={cor} opacity={0.1} filter="url(#bri2)" />
    <ellipse cx={x1} cy={y1} rx={r} ry={r * 0.2} fill={cor} opacity={0.42} filter="url(#bri2)" />
  </g>
);

/** Cabeça de ovelha de costas (plateia), com braços batendo palma. `palma` 0..1 abre/fecha. */
const CAB_C = laPath(0, 0, 50, 44, 11, 3, 0.2);
const CORPO_C = laPath(0, 92, 80, 58, 12, 8, 0.2);
export const OvelhaCostas: React.FC<{ cor?: string; palma?: number; bracos?: number }> = ({ cor = "#e9ddc9", palma = 0, bracos = 0 }) => (
  <g>
    <path d={CORPO_C} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 50} cy={4} rx={24} ry={12} transform={`rotate(${l * 24} ${l * 50} 4)`} fill={cor} stroke={L} strokeWidth={4} />)}
    <path d={CAB_C} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <Fio d="M-22 -18 q10 -8 22 -4 M4 10 q10 -6 20 0" sw={2.4} op={0.35} cor={L} />
    {bracos > 0 && [-1, 1].map((l) => {
      const hx = l * (16 + 26 * palma), hy = -44 - 24 * bracos;
      const d = `M${l * 60} 60 Q${l * 74} ${hy + 30} ${hx} ${hy}`;
      return (
        <g key={l}>
          <path d={d} stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d={d} stroke={cor} strokeWidth={16} fill="none" strokeLinecap="round" />
          <circle cx={hx} cy={hy} r={12} fill="#8a5631" stroke={L} strokeWidth={3.4} />
        </g>
      );
    })}
  </g>
);
const LAS = ["#efe4d2", "#e2d3bb", "#d6c3a6", "#f4ebdc", "#6e5a50", "#e8dcc6", "#cdb89a"];
/** Fileira de plateia de costas (y = linha das cabeças). `palmas` liga as palmas; `fase` defasa. */
export const Plateia: React.FC<{ a: number; y: number; n?: number; x0?: number; x1?: number; s?: number; palmas?: number; seed?: number; escuro?: number }> = ({
  a, y, n = 9, x0 = 60, x1 = 1860, s = 1, palmas = 0, seed = 0, escuro = 0.5,
}) => (
  <g filter="url(#plat3)" opacity={escuro > 0.6 ? 0.92 : 1}>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1) + ((i * 37 + seed * 11) % 40) - 20;
      const yy = y + ((i * 53 + seed * 7) % 30);
      const bate = palmas > 0 ? (Math.sin(a * 18 + i * 1.9) > 0 ? 1 : 0.15) : 0;
      return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}><OvelhaCostas cor={LAS[(i + seed) % LAS.length]} bracos={palmas * (0.6 + 0.4 * ((i + seed) % 2))} palma={bate} /></g>;
    })}
  </g>
);

// ================================================================== raio-X de papel
/** Janela de raio-X no peito: círculo de fundo escuro com borda de papel; o conteúdo vem centrado na origem. */
export const RaioX: React.FC<{ id: string; x: number; y: number; r: number; k: number; fundo?: string; children: React.ReactNode }> = ({ id, x, y, r, k, fundo = "#25304a", children }) => {
  if (k <= 0.01) return null;
  const R = r * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id={`rx3${id}`}><circle r={R} /></clipPath></defs>
      <circle r={R + 12} fill={COR.papelClaro} stroke={L} strokeWidth={4} />
      <g clipPath={`url(#rx3${id})`}>
        <circle r={R} fill={fundo} />
        {/* grade do filme (mesma linguagem do RaioX18 da parte 2) */}
        <g stroke="#33415f" strokeWidth={2}>{Array.from({ length: 7 }, (_, i) => { const v = -R + (i + 0.5) * (R / 3.5); return <path key={i} d={`M${v} ${-R} L${v} ${R} M${-R} ${v} L${R} ${v}`} />; })}</g>
        <g transform={`scale(${0.6 + 0.4 * c01(k)})`}>{children}</g>
      </g>
      <circle r={R} fill="none" stroke={L} strokeWidth={5} />
    </g>
  );
};

/** Brilho contido (sem círculo duro): mancha borrada + estrelinhas opcionais */
export const LuzMao: React.FC<{ x: number; y: number; r?: number; k: number; cor?: string }> = ({ x, y, r = 90, k, cor = "#fff0c4" }) =>
  k <= 0.01 ? null : (
    <g style={{ mixBlendMode: "screen" }}>
      <circle cx={x} cy={y} r={r * (0.7 + 0.3 * k)} fill={cor} opacity={0.55 * k} filter="url(#bri2)" />
      <circle cx={x} cy={y} r={r * 0.35} fill="#fffaf0" opacity={0.6 * k} filter="url(#bri2)" />
    </g>
  );

// ================================================================== estrada da Galileia (dia) + os doze
/** pontos da fila na estrada: u 0 = perto de Jesus (direita, embaixo) · 1 = longe (esquerda, em cima) */
export const filaPos = (u: number): [number, number, number] => {
  const x = 1250 - 950 * u + 120 * Math.sin(u * Math.PI);
  const y = 1000 - 330 * u - 30 * Math.sin(u * Math.PI);
  return [x, y, 0.9 - 0.62 * u];
};
const DISC: Omit<Pessoa2Props, "id">[] = [
  PEDRO2,
  { tunica: "#c9a26a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#5a3923", barba: "curta", pele: PELE.morena },
  { tunica: "#7f9fb8", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#3f2718", pele: PELE.media },
  { tunica: "#b8735a", faixa: "#6b4329", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "cheia", pele: PELE.media },
  { tunica: "#d8c49a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#efe2c4", barba: "curta", cabelo: "#5a3923", pele: PELE.morena },
  { tunica: "#9a8bb0", faixa: "#6b4329", cabeloTipo: "curto", cabelo: "#2f2119", pele: PELE.clara },
  { tunica: "#a7b886", faixa: "#8a5631", cabeloTipo: "longo", cabelo: "#5a3923", barba: "curta", pele: PELE.media },
  { tunica: "#d0a37a", faixa: "#6b4329", cabeloTipo: "curto", cabelo: "#3f2718", barba: "cheia", pele: PELE.escura },
  { tunica: "#86a9a2", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#5a3923", pele: PELE.morena },
  { tunica: "#c98d6e", faixa: "#6b4329", cabeloTipo: "curto", cabelo: "#2f2119", barba: "curta", pele: PELE.media },
  { tunica: "#b9ad8e", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#e6d4ae", barba: "curta", cabelo: "#3f2718", pele: PELE.morena },
];
/** índice de Judas na fila (0..11): o par do meio */
export const JUDAS_I = 6;
/** u (posição na estrada) de cada um dos 12 (2 por par) */
export const filaU = (i: number, anda: number) => 0.06 + 0.155 * Math.floor(i / 2) + anda;

/** Estrada de dia com os doze em duplas (e Jesus à direita). `anda` 0..~0.06 = quanto a fila já andou; `focoJudas` 0..1 destaca Judas. */
export const Estrada: React.FC<{ a: number; anda?: number; andando?: number; focoJudas?: number; jesus?: React.ReactNode; judasProps?: Partial<React.ComponentProps<typeof Judas>> }> = ({ a, anda = 0, andando = 0, focoJudas = 0, jesus, judasProps }) => {
  const ord = Array.from({ length: 12 }, (_, i) => i).sort((p, q) => filaU(q, anda) - filaU(p, anda) || (q % 2) - (p % 2));
  return (
    <g>
      <Ceu2 tipo="dia" id="ceu3" />
      <g filter="url(#t2)">
        <Sol2 x={1760} y={150} r={66} />
        <Nuvem2 x={1120} y={170} s={1.0} /><Nuvem2 x={1780} y={330} s={0.9} espelha /><Nuvem2 x={520} y={390} s={0.8} op={0.9} />
        <Passaros2 pts={[[1320, 330, 0.8], [1380, 300, 0.6]]} />
        <Morro2 longe cor="#c7d6c4" d="M-20 620 C240 540 520 560 760 600 C980 540 1260 540 1480 590 C1680 550 1820 560 1940 590 L1940 820 L-20 820 Z" />
        <Vila2 x={260} y={612} s={0.55} />
        <Cipreste2 x={120} y={640} s={0.7} longe /><Cipreste2 x={470} y={630} s={0.6} longe />
        <Morro2 cor="#b9cf93" d="M-20 700 C300 640 700 650 1000 690 C1300 650 1650 650 1940 690 L1940 1100 L-20 1100 Z" />
        <Caminho2 cor="#ecd9ab" d="M1060 1100 C1160 980 1180 920 1060 860 C920 790 600 760 380 690 L300 668 L330 662 C560 714 900 742 1110 820 C1300 890 1400 990 1500 1100 Z" />
        <Arvore2 x={1760} y={760} s={0.8} seed={5} />
        <Arvore2 x={720} y={690} s={0.55} seed={9} longe />
        <Pedra2 x={880} y={1040} s={1} /><Pedra2 x={1620} y={1040} s={0.8} />
        <Tufos pts={[[640, 960, 1.1], [820, 900, 0.9], [1440, 920, 1], [1700, 1010, 1.2], [300, 900, 1]]} />
      </g>
      {/* os doze */}
      {ord.map((i) => {
        const u = filaU(i, anda);
        const [x, y, s] = filaPos(u);
        const lado = i % 2 ? 1 : -1;
        const px = x + lado * 34 * s, py = y + lado * 10 * s;
        const fase = a * 3.2 + i * 0.9;
        const bob = andando * Math.abs(Math.sin(fase)) * 6 * s;
        if (i === JUDAS_I) {
          return (
            <g key={i}>
              {focoJudas > 0.01 && <ellipse cx={px} cy={py - 190 * s} rx={150 * s} ry={210 * s} fill="#fff6dc" opacity={0.5 * focoJudas} filter="url(#bri2)" />}
              <g filter={focoJudas > 0.5 ? undefined : "url(#lav3)"}><g filter="url(#t2)">
                <JudasEm id="jud3f" a={a} x={px} y={py - bob} s={s} vira={-0.55} {...judasProps} />
              </g></g>
            </g>
          );
        }
        const P = DISC[i > JUDAS_I ? i - 1 : i];
        return (
          <g key={i} filter="url(#lav3)"><g filter="url(#t2)">
            <Em x={px} y={py - bob} s={s}><Pessoa2 id={`d3${i}`} {...P} vira={-0.6} expr="calmo" piscar={pisca(a, i)} maoE={[-60, -120]} maoD={[60, -124]} /></Em>
          </g></g>
        );
      })}
      {jesus}
    </g>
  );
};
export { JESUS2 };

/** Fundo frio do Judas (escuro esverdeado + cone de luz fria do alto). */
export const FundoFrio: React.FC<{ x?: number; luz?: number }> = ({ x = 1000, luz = 1 }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1300} fill="#25302f" />
    <g filter="url(#t2)" opacity={0.5}>
      {Array.from({ length: 6 }, (_, j) => Array.from({ length: 8 }, (_, i) => (
        <rect key={`${i}${j}`} x={-60 + i * 260 + (j % 2) * 130} y={-20 + j * 150} width={250} height={140} rx={10} fill="none" stroke="#1a2322" strokeWidth={5} />
      )))}
    </g>
    <g style={{ mixBlendMode: "screen" }} opacity={luz}>
      <path d={`M${x - 70} -60 L${x + 70} -60 L${x + 420} 1120 L${x - 420} 1120 Z`} fill="#a9c9b4" opacity={0.16} filter="url(#bri2)" />
      <ellipse cx={x} cy={470} rx={420} ry={460} fill="#9fbfae" opacity={0.18} filter="url(#nev2)" />
    </g>
  </g>
);
