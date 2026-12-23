// Ep. 27 — PARTE 2 (casamento): saduceus, noiva e sete irmãos, plaquinha com flor, buquê, teatro de recorte, porta-retratos, jardim.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Ps } from "../14-trombetas-nao-sao-o-fim/comum";
import { NAIR_PRE, ZE_PRE } from "./kit27";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pt = [number, number];

// ------------------------------------------------------------------ saduceus
export const SADUS: Partial<Pessoa2Props>[] = [
  { tunica: "#8f5f9e", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#f6e2b0", barba: "cheia", barbaCor: "#4a2f1e", pele: PELE.morena, larg: 1.1 },
  { tunica: "#3f8a84", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#c2513a", barba: "longa", barbaCor: "#9a9086", pele: PELE.media, larg: 1.18 },
  { tunica: "#b8432e", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#7fa3c4", barba: "curta", barbaCor: "#2f2018", pele: PELE.media },
];
/** gola de ouro e broche por cima da túnica; `esperto` = sorrisinho; `queixo` 0..1 boca caindo */
export const Rico: React.FC<{ esperto?: boolean; queixo?: number; barba?: boolean }> = ({ esperto, queixo = 0 }) => (
  <g>
    <path d="M-44 -236 Q0 -196 44 -236 L54 -218 Q0 -164 -54 -218 Z" fill="#edbd4f" {...J} strokeWidth={3.6} />
    <circle cy={-192} r={11} fill="#4b9aa6" {...J} strokeWidth={3} />
    {[-58, 58].map((x) => <path key={x} d={`M${x} -40 l0 -90`} stroke="#edbd4f" strokeWidth={7} strokeLinecap="round" opacity={0.9} />)}
    {esperto && <g><path d="M-16 -264 Q2 -254 18 -270" fill="none" stroke="#fff3df" strokeWidth={9} strokeLinecap="round" /><path d="M-16 -264 Q2 -254 18 -270" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" /></g>}
    {queixo > 0.02 && <g><ellipse cx={0} cy={-262 + 14 * queixo} rx={11 + 4 * queixo} ry={8 + 20 * queixo} fill={M.boca} stroke={L} strokeWidth={4} /><ellipse cx={0} cy={-254 + 26 * queixo} rx={8} ry={6 * queixo} fill="#ee9a8e" /></g>}
  </g>
);

// ------------------------------------------------------------------ a noiva e os sete
export const NOIVA: Partial<Pessoa2Props> = { mulher: true, tunica: "#fffdf6", faixa: "#f2b7a6", cabeca: "veu", cabecaCor: "#fffdf6", cabecaCor2: "#e8ad35", cabelo: "#5a3420", pele: PELE.media };
export const Grinalda: React.FC = () => <g>{[-44, -26, -8, 10, 28, 44].map((x, i) => <g key={x} transform={`translate(${x} ${-346 - 18 * (1 - (x / 46) ** 2)})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={6 * Math.cos((g * Math.PI) / 180)} cy={6 * Math.sin((g * Math.PI) / 180)} r={5.4} fill={i % 2 ? "#f29aa0" : "#f6c453"} stroke={L} strokeWidth={2} />)}<circle r={4} fill="#fff6d8" /></g>)}</g>;
const BARBAS: Pessoa2Props["barba"][] = ["longa", "longa", "cheia", "cheia", "curta", "curta", "nenhuma"];
export const IRMAO = (i: number): Partial<Pessoa2Props> => ({ tunica: "#6f9fb5", faixa: "#c2513a", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: BARBAS[i], pele: PELE.morena });
export const ALT = (i: number, s0 = 1.6) => s0 - i * s0 * 0.047;

export const Flor: React.FC<{ x?: number; y?: number; s?: number; cor?: string }> = ({ x = 0, y = 0, s = 1, cor = "#f29aa0" }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[0, 60, 120, 180, 240, 300].map((g) => <circle key={g} cx={17 * Math.cos((g * Math.PI) / 180)} cy={17 * Math.sin((g * Math.PI) / 180)} r={13} fill={cor} stroke={L} strokeWidth={3.4} />)}
  <circle r={12} fill="#f6d27a" stroke={L} strokeWidth={3.4} />
</g>;
/** plaquinha de madeira no palito com uma flor (o irmão vira lembrança, nada de susto). Base em (0,0); altura ≈ 280 */
export const PlacaFlor: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor }) => <g transform={`scale(${s})`}>
  <ellipse cy={2} rx={66} ry={11} fill={L} opacity={0.16} />
  <path d="M-12 0 L-10 -130 L10 -130 L12 0 Z" fill="#a86b3c" {...J} />
  <path d="M-76 -128 L-78 -234 Q-78 -280 0 -282 Q78 -280 78 -234 L76 -128 Z" fill="#f4e1b9" {...J} strokeWidth={5.5} />
  <path d="M0 -150 Q4 -172 0 -192" fill="none" stroke="#7fa35c" strokeWidth={7} strokeLinecap="round" /><path d="M2 -164 q22 -16 32 -4 q-14 16 -32 4 Z M-2 -174 q-22 -14 -30 -2 q12 14 30 2 Z" fill="#9dbb7c" stroke={L} strokeWidth={3} strokeLinejoin="round" />
  <Flor y={-222} s={1.25} cor={cor} />
  <Tufos pts={[[-44, 4], [40, 6]]} />
</g>;

/** teatro de recorte: fundo pintado, palco de madeira, cortinas. Palco a partir de y≈860 */
export const Palquinho: React.FC<{ a: number; id: string }> = ({ a, id }) => <g>
  <Ceu2 id={id} /><Sol2 x={1780} y={250} r={60} /><Nuvem2 x={620 + 8 * s_(a * 0.6)} y={360} s={0.9} />
  <Morro2 id={`${id}m`} longe d="M-200 690 Q300 560 820 660 T1600 620 T2200 640 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
  <Morro2 id={`${id}n`} d="M-200 800 Q500 730 1100 800 T2200 780 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    <path d="M-100 878 L2020 878 L2020 1200 L-100 1200 Z" fill="#c98a4e" {...J} strokeWidth={6} />
    {[920, 975, 1040].map((y) => <path key={y} d={`M-100 ${y} L2020 ${y}`} stroke={L} strokeWidth={3} opacity={0.35} />)}
    <path d="M-100 862 L2020 862 L2020 888 L-100 888 Z" fill="#e3b06c" {...J} />
    {[0, 1].map((l) => <g key={l} transform={l ? "translate(1920 0) scale(-1 1)" : undefined}>
      <path d="M-60 -60 L150 -60 C120 200 150 420 70 610 C110 760 90 960 140 1140 L-60 1140 Z" fill="#c8453a" {...J} strokeWidth={6} />
      <path d="M20 -40 C10 220 60 420 20 600 M80 -40 C70 200 100 380 60 580 M30 640 C50 800 30 950 60 1100" fill="none" stroke={L} strokeWidth={4} opacity={0.3} />
      <path d="M-60 590 L76 590 L80 630 L-60 640 Z" fill="#edbd4f" {...J} />
    </g>)}
    <path d={`M-80 -60 L2000 -60 L2000 60 ${Array.from({ length: 13 }, (_, i) => `q-80 70 -160 0`).join(" ")} Z`} fill="#d8564a" {...J} strokeWidth={6} />
    <path d={`M-80 34 L2000 34`} stroke="#edbd4f" strokeWidth={10} />
  </g>
</g>;

// ------------------------------------------------------------------ buquê (origem = onde a mão segura)
export const Buque: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-10 36 L-22 -22 L22 -22 L10 36 Z" fill="#fbeed4" {...J} strokeWidth={3.6} />
  <path d="M-30 -26 q-30 -10 -34 -30 q26 0 34 18 M30 -26 q30 -10 34 -30 q-26 0 -34 18" fill="#9dbb7c" {...J} strokeWidth={3} />
  <Flor x={-24} y={-38} s={0.9} cor="#fffaf0" /><Flor x={24} y={-38} s={0.9} cor="#fffaf0" /><Flor x={0} y={-58} s={1} /><Flor x={0} y={-28} s={0.8} cor="#f6b8a8" />
  <path d="M0 8 C-24 -8 -26 16 0 10 C26 16 24 -8 0 8 M-4 12 l-10 26 M4 12 l10 26" fill="#e2705a" stroke={L} strokeWidth={3} strokeLinecap="round" />
</g>;

// ------------------------------------------------------------------ jardim de casamento
export const Bandeirinhas: React.FC<{ y: number; a: number; fase?: number; n?: number }> = ({ y, a, fase = 0, n = 22 }) => {
  const pt = (u: number): Pt => [-60 + 2040 * u, y + 90 * s_(Math.PI * ((u * 2) % 1)) + 4 * s_(a * 2 + u * 9 + fase)];
  const cores = ["#e2705a", "#f6c453", "#8fc0a9", "#a9d6ea", "#b79ad0"];
  return <g filter="url(#t2)">
    <path d={`M${Array.from({ length: 41 }, (_, i) => pt(i / 40).join(" ")).join(" L")}`} fill="none" stroke={L} strokeWidth={4} />
    {Array.from({ length: n }, (_, i) => { const [x, yy] = pt((i + 0.5) / n); return <path key={i} d={`M${x - 30} ${yy} L${x + 30} ${yy} L${x + 3 * s_(a * 4 + i)} ${yy + 62} Z`} fill={cores[(i + fase) % 5]} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />; })}
  </g>;
};
export const Jardim: React.FC<{ a: number; id: string; arco?: boolean }> = ({ a, id, arco }) => <g>
  <Ceu2 id={id} /><Sol2 x={1700} y={200} r={70} /><Nuvem2 x={1100 + 8 * s_(a * 0.5)} y={180} s={0.9} />
  <Morro2 id={`${id}a`} longe d="M-200 660 Q400 520 1000 640 T2200 590 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
  <Morro2 id={`${id}b`} d="M-200 800 Q500 720 1100 800 T2200 770 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  {arco && <g filter="url(#t2)">
    <path d="M760 1000 L760 500 Q760 200 1180 200 Q1600 200 1600 500 L1600 1000" fill="none" stroke={L} strokeWidth={46} /><path d="M760 1000 L760 500 Q760 200 1180 200 Q1600 200 1600 500 L1600 1000" fill="none" stroke="#fffaf0" strokeWidth={34} />
    {[[760, 920], [752, 780], [766, 640], [760, 500], [800, 370], [880, 280], [1000, 224], [1130, 200], [1270, 206], [1400, 244], [1510, 320], [1580, 430], [1600, 560], [1592, 700], [1606, 840]].map(([x, y], i) => <g key={i}><path d={`M${x - 40} ${y + 6} q10 -34 40 -16 q34 -10 36 22 q-36 26 -76 -6 Z`} fill="#8fb36a" stroke={L} strokeWidth={3} /><Flor x={x} y={y} s={1.25} cor={["#f29aa0", "#fffaf0", "#f6b8a8", "#f6c453"][i % 4]} /></g>)}
  </g>}
  <Tufos pts={[[90, 940], [480, 1000], [1700, 940], [1880, 1010]]} /><Flores2 pts={[[220, 1000], [640, 960], [1780, 1010]]} />
</g>;

// ------------------------------------------------------------------ porta-retratos (lembranças do Zé e da Nair)
const JOVEM_ZE: Partial<Pessoa2Props> = { ...ZE_PRE, cabelo: "#4a2f1e", barba: "nenhuma" };
const JOVEM_NAIR: Partial<Pessoa2Props> = { ...NAIR_PRE, cabeloTipo: "longo", cabelo: "#5a3420" };
export const Coque: React.FC = () => <circle cy={-370} r={31} fill="#f3efe8" {...J} strokeWidth={4} />;
/** porta-retrato grande; n: 0 jovens (casamento) · 1 com os filhos · 2 velhinhos. Origem = centro, 420×470 */
export const Lembranca: React.FC<{ n: 0 | 1 | 2; id: string; rot?: number; s?: number }> = ({ n, id, rot = 0, s = 1 }) => {
  const w = 420, h = 470;
  return <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 - 26} y={-h / 2 - 26} width={w + 52} height={h + 52} rx={18} fill="#b9793f" {...J} strokeWidth={7} />
    <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={10} fill="#edbd4f" {...J} />
    <clipPath id={`lb${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
    <g clipPath={`url(#lb${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={["#cfe6ef", "#f6e3b4", "#f8d9c8"][n]} />
      <circle cy={-40} r={190} fill="#fff6dc" opacity={0.75} />
      <path d={`M${-w / 2} 130 Q0 80 ${w / 2} 130 L${w / 2} 260 L${-w / 2} 260 Z`} fill="#a9c77f" {...J} />
      <g transform={`translate(-82 ${n === 1 ? 262 : 330}) scale(${n === 1 ? 1.12 : 1.4})`}>
        {n === 0 ? <Pessoa2 id={`${id}a`} {...JOVEM_ZE} expr="sorri" maoD={[70, -150]} /> : n === 1 ? <Pessoa2 id={`${id}a`} {...ZE_PRE} cabelo="#6e5a4c" barbaCor="#6e5a4c" expr="sorri" /> : <Pessoa2 id={`${id}a`} {...ZE_PRE} expr="sorri" maoD={[80, -160]} />}
      </g>
      <g transform={`translate(82 ${n === 1 ? 262 : 330}) scale(${n === 1 ? 1.12 : 1.4})`}>
        {n === 2 && <Coque />}
        {n === 0 ? <Pessoa2 id={`${id}b`} {...JOVEM_NAIR} tunica="#fffdf6" faixa="#f2b7a6" expr="sorri" maoE={[-70, -150]} /> : n === 1 ? <Pessoa2 id={`${id}b`} {...JOVEM_NAIR} expr="sorri" /> : <Pessoa2 id={`${id}b`} {...NAIR_PRE} expr="sorri" maoE={[-80, -160]} />}
        {n === 0 && <g><Grinalda /><g transform="translate(-60 -140)"><Buque s={0.9} rot={-10} /></g></g>}
      </g>
      {n === 1 && [[-92, "#f0a868", "#4a2f1e", false], [8, "#8fc0a9", "#5a3420", true], [106, "#e2705a", "#4a2f1e", false]].map(([x, c, cab, m], i) => <g key={i} transform={`translate(${x as number} ${250 + (i % 2) * 8}) scale(0.72)`}><Pessoa2 id={`${id}k${i}`} tunica={c as string} faixa={null} mulher={m as boolean} cabeloTipo={m ? "longo" : "cacheado"} cabelo={cab as string} expr="sorri" maoD={i === 2 ? [96, -270] : [66, -128]} /></g>)}
    </g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={L} strokeWidth={5} />
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j], k) => <circle key={k} cx={i * (w / 2 + 12)} cy={j * (h / 2 + 12)} r={13} fill="#f6d77e" {...J} strokeWidth={3} />)}
  </g>;
};

export const Coracao: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 30 C-46 2 -42 -34 -20 -34 Q-6 -34 0 -18 Q6 -34 20 -34 C42 -34 46 2 0 30 Z" fill="#e2705a" {...J} />;
/** lencinho na pata */
export const Lencinho: React.FC = () => <g><path d="M-26 -22 L20 -28 L30 16 C10 36 -12 30 -28 18 Z" fill="#fffaf0" {...J} strokeWidth={3.4} /><path d="M-14 -10 L14 -13 M-12 4 L18 1" stroke="#a9d6ea" strokeWidth={4} strokeLinecap="round" /></g>;

/** convidado da festa: variação de pessoa sorrindo, braços à vontade */
export const Convidado: React.FC<{ id: string; a: number; x: number; y: number; s: number; p: Partial<Pessoa2Props>; brinda?: boolean; vira?: number }> = ({ id, a, x, y, s, p, brinda, vira = 0 }) => (
  <Ps id={id} a={a} k={x % 7} x={x} y={y + 10 * Math.abs(s_(a * 5 + x))} s={s} expr="sorri" vira={vira} incl={5 * s_(a * 3 + x)} {...p}
    maoD={brinda ? [96, -268 + 10 * s_(a * 6 + x)] : [70, -140]} maoE={[-70, -140]} />
);
