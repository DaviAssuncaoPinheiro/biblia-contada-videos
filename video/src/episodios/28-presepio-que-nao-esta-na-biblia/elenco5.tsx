// Ep. 28 — peças da PARTE 5 (25 de dezembro): calendário de parede, cantinho de estudo, sala da ceia, árvore que monta e desmonta, gorro, óculos, coxa de peru.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;

export const PAULO5: Pre = { tunica: "#8e3b4a", faixa: "#d9b46a", manto: { tipo: "capa", cor: "#b8855a", cor2: "#9a6c47" }, cabeloTipo: "nenhum", barba: "longa", barbaCor: "#d9d2c6", cabelo: "#d9d2c6", pele: PELE.media };
export const Tufos5: React.FC = () => <g>{[-1, 1].map((l) => <path key={l} transform={`scale(${l} 1)`} d="M48 -334 C64 -340 70 -322 62 -314 C72 -306 66 -290 54 -292 C50 -306 52 -320 48 -334 Z" fill="#d9d2c6" {...J} strokeWidth={4} />)}<path d="M-20 -352 q14 -8 30 -4" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
export const NATALINO: Pre = { tunica: "#4f8a5b", faixa: null, cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.morena };
export const SEMNADA: Pre = { mulher: true, tunica: "#7f9fc4", faixa: null, cabeloTipo: "cacheado", cabelo: "#2f2018", pele: PELE.escura };
export const TIO: Pre = { tunica: "#e2705a", faixa: null, cabeloTipo: "nenhum", barba: "cheia", barbaCor: "#6b4329", cabelo: "#6b4329", pele: PELE.media, larg: 1.1 };
export const CUNHADO: Pre = { tunica: "#8f6bb0", faixa: null, cabeloTipo: "cacheado", cabelo: "#2f2018", barba: "curta", barbaCor: "#2f2018", pele: PELE.escura };

/** gorro de Natal em coordenadas da Pessoa2 (use em `frente`) */
export const GorroP: React.FC<{ a: number }> = ({ a }) => <g><path d="M-54 -336 C-50 -392 10 -418 46 -384 C68 -378 84 -356 82 -330 L68 -330 C64 -350 56 -354 50 -336 Z" fill="#d8453a" {...J} strokeWidth={4} /><path d="M-60 -338 Q0 -366 60 -338 L57 -318 Q0 -344 -57 -318 Z" fill="#fffaf0" {...J} strokeWidth={4} /><circle cx={76 + 3 * s_(a * 5)} cy={-324} r={14} fill="#fffaf0" {...J} strokeWidth={4} /></g>;
/** óculos redondos em coordenadas da Ovelha2 */
export const Oculos: React.FC<{ vira?: number }> = ({ vira = 0 }) => <g transform={`translate(${vira * 16} 0)`} fill="none" stroke={L} strokeWidth={5.5} strokeLinecap="round">{[-25, 25].map((x) => <circle key={x} cx={x} cy={-188} r={20} fill="#eaf6fa" fillOpacity={0.22} />)}<path d="M-6 -192 q6 -7 12 0 M-45 -192 l-18 -6 M45 -192 l18 -6" /></g>;

/** CALENDÁRIO de parede (~860×880, centro na origem). `solta` = números que já caíram (0..1 cada) */
export const CAL_W = 820, CAL_H = 850;
export const dia = (d: number): [number, number] => { const i = d + 1; return [-318 + (i % 7) * 106, -130 + Math.floor(i / 7) * 106]; };
export const Coracao5: React.FC<{ s?: number }> = ({ s = 1 }) => <path transform={`scale(${s})`} d="M0 60 C-96 4 -86 -62 -38 -62 Q-10 -62 0 -34 Q10 -62 38 -62 C86 -62 96 4 0 60 Z" fill="#d8392b" {...J} strokeWidth={5} />;
export const Folhinha: React.FC<{ pulsa?: number; caem?: (d: number) => number; titulo?: number; interroga?: boolean }> = ({ pulsa = 1, caem, titulo = 0, interroga }) => <g>
  <rect x={-CAL_W / 2} y={-CAL_H / 2} width={CAL_W} height={CAL_H} rx={22} fill="#fffaf0" {...J} strokeWidth={7} />
  <g transform={`translate(${titulo * 90} ${-CAL_H / 2 + 95 + titulo * titulo * 1100}) rotate(${titulo * 38})`}><rect x={-CAL_W / 2} y={-95} width={CAL_W} height={190} rx={20} fill="#c8392b" {...J} strokeWidth={7} /><text y={42} fontFamily={FONTE.titulo} fontSize={120} fill="#fffaf0" textAnchor="middle">DEZEMBRO</text></g>
  {interroga ? <text y={250} fontFamily={FONTE.titulo} fontSize={460} fill="#c8392b" textAnchor="middle">?</text> : Array.from({ length: 31 }, (_, i) => { const d = i + 1, [x, y] = dia(d), k = caem ? caem(d) : 0; return <g key={d} transform={`translate(${x + k * s_(d * 3) * 160} ${y + k * k * 900}) rotate(${k * s_(d * 7) * 160})`}>{d === 25 && <g transform="translate(0 2)"><Coracao5 s={0.95 * pulsa} /></g>}<text y={21} fontFamily={FONTE.titulo} fontSize={d === 25 ? 70 : 60} fill={d === 25 ? "#fffaf0" : L} textAnchor="middle">{d}</text></g>; })}
</g>;
/** argolas e prego, fixos na parede */
export const Argolas: React.FC = () => <g><path d={`M-230 ${-CAL_H / 2} L0 ${-CAL_H / 2 - 80} L230 ${-CAL_H / 2}`} fill="none" stroke={L} strokeWidth={8} /><circle cy={-CAL_H / 2 - 80} r={16} fill="#c3ced3" {...J} />{[-300, -180, -60, 60, 180, 300].map((x) => <path key={x} d={`M${x} ${-CAL_H / 2 + 34} q-22 -40 0 -62 q22 -8 18 24`} fill="none" stroke={L} strokeWidth={10} strokeLinecap="round" />)}</g>;

/** CANTINHO DE ESTUDO de dia: parede, janela com sol, estante com livros, mesa de madeira (tampo em y≈mesa) */
export const Estudo5: React.FC<{ a: number; id: string; mesa?: number }> = ({ a, id, mesa }) => <g><rect x={-200} y={-200} width={2320} height={1500} fill="#f6e3bd" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${40 + i * 180} -200 L${40 + i * 180} 1300`} stroke="#efd7a6" strokeWidth={40} />)}
  <g filter="url(#t2)"><rect x={1420} y={130} width={360} height={380} rx={170} fill="#bfe0ea" stroke={L} strokeWidth={26} /><circle cx={1660} cy={260} r={48} fill="#fbdc7c" stroke={L} strokeWidth={4} /><path d="M1436 420 Q1540 350 1640 410 T1766 390 L1766 440 Q1700 500 1600 500 Q1480 500 1436 440 Z" fill="#a9c77f" stroke={L} strokeWidth={4} /><rect x={1420} y={130} width={360} height={380} rx={170} fill="none" stroke="#a8713f" strokeWidth={14} /><path d="M1600 130 L1600 510 M1420 330 L1780 330" stroke="#a8713f" strokeWidth={12} />
    {[330, 590].map((y, j) => <g key={y}>{Array.from({ length: 7 }, (_, i) => { const h = 110 + ((i * 37 + j * 50) % 60); return <rect key={i} x={70 + i * 52} y={y - h} width={44} height={h} rx={5} fill={["#c25a41", "#6f93b8", "#7fa36a", "#e0a24e", "#9d82b5"][(i + j * 2) % 5]} {...J} strokeWidth={4} />; })}<path d={`M430 ${y} q-26 -56 4 -92 h52 q30 36 4 92 Z`} fill="#c97a4a" {...J} /><rect x={40} y={y} width={510} height={28} rx={6} fill="#a8713f" {...J} /></g>)}
    <path d="M1420 510 L1140 1000 L1500 1000 L1780 470 Z" fill="#fff1b8" opacity={0.28 + 0.04 * s_(a * 2)} stroke="none" /></g>
  <path d="M-200 850 L2120 850 L2120 1300 L-200 1300 Z" fill="#d9a566" stroke={L} strokeWidth={5} />
  {mesa !== undefined && <g filter="url(#t2)"><path d={`M-60 ${mesa} L1980 ${mesa} L1980 ${mesa + 80} L-60 ${mesa + 80} Z`} fill="#cf9356" {...J} strokeWidth={6} /><path d={`M-20 ${mesa + 80} L1940 ${mesa + 80} L1940 1300 L-20 1300 Z`} fill="#b9793f" {...J} strokeWidth={6} /></g>}
  <g opacity={0}>{id}</g>
</g>;
/** SALA DA CEIA de dia: parede quente, janelão com sol, guirlanda com pisca-pisca, chão */
export const Sala5: React.FC<{ a: number; cor?: string }> = ({ a, cor = "#f8e6c4" }) => <g><rect x={-200} y={-200} width={2320} height={1500} fill={cor} />{Array.from({ length: 32 }, (_, i) => <circle key={i} cx={80 + (i % 8) * 260 + (Math.floor(i / 8) % 2) * 130} cy={150 + Math.floor(i / 8) * 190} r={11} fill="#eccf94" />)}
  <g filter="url(#t2)">{[150, 1430].map((x) => <g key={x}><rect x={x} y={200} width={340} height={360} rx={14} fill="#bfe0ea" stroke={L} strokeWidth={22} /><circle cx={x + 250} cy={280} r={40} fill="#fbdc7c" stroke={L} strokeWidth={4} /><path d={`M${x + 12} 470 q90 -70 180 -10 t136 -20 l0 108 l-316 0 Z`} fill="#a9c77f" stroke={L} strokeWidth={4} /><rect x={x} y={200} width={340} height={360} rx={14} fill="none" stroke="#fffaf0" strokeWidth={13} /><path d={`M${x + 170} 200 L${x + 170} 560`} stroke="#fffaf0" strokeWidth={10} /></g>)}
    <path d="M-60 40 Q200 170 480 70 T960 70 T1440 70 T1980 50" fill="none" stroke="#5f9a5c" strokeWidth={28} strokeLinecap="round" />{Array.from({ length: 17 }, (_, i) => { const x = 30 + i * 118, y = 100 + 28 * s_(i * 1.55); return <g key={i}><circle cx={x} cy={y} r={15} fill={["#e2705a", "#f2c94c", "#a9d6ea", "#b79ad0"][i % 4]} {...J} strokeWidth={3.6} />{s_(a * 5 + i * 2.1) > 0.3 && <circle cx={x} cy={y} r={34} fill="#fff1b8" opacity={0.6} filter="url(#bri2)" />}</g>; })}</g>
  <path d="M-200 860 L2120 860 L2120 1300 L-200 1300 Z" fill="#d9a566" stroke={L} strokeWidth={5} /><path d="M-200 960 L2120 960 M-200 1060 L2120 1060" stroke={L} strokeWidth={3} opacity={0.25} />
</g>;
/** mesa com toalha; tampo em y=0, centro x=0 */
export const Mesa5: React.FC<{ w: number; cor?: string }> = ({ w, cor = "#fffaf0" }) => <g><path d={`M${-w / 2} -16 L${w / 2} -16 L${w / 2 + 30} 70 ${Array.from({ length: 10 }, () => `q${-(w + 60) / 20} 36 ${-(w + 60) / 10} 0`).join(" ")} Z`} fill={cor} {...J} strokeWidth={6} /><path d={`M${-w / 2 - 14} 30 L${w / 2 + 14} 30`} stroke="#c8392b" strokeWidth={14} /><path d={`M${-w / 2 + 70} 80 L${-w / 2 + 60} 400 M${w / 2 - 70} 80 L${w / 2 - 60} 400`} stroke="#8a5631" strokeWidth={40} /></g>;

/** ÁRVORE que se monta peça por peça (k 0→1) e desmonta (1→0). base y=0, ~420 de altura */
export const Arvore5: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  const p = (i: number) => Math.max(0, Math.min(1, k * 9 - i));
  const cai = (i: number, filhos: React.ReactNode) => p(i) > 0 && <g transform={`translate(0 ${-(1 - p(i) * p(i)) * 260})`} opacity={Math.min(1, p(i) * 3)}>{filhos}</g>;
  return <g>
    {cai(0, <><path d="M-26 -62 L26 -62 L26 -20 L-26 -20 Z" fill="#8a5631" {...J} /><path d="M-56 -34 L56 -34 L44 8 L-44 8 Z" fill="#c25a41" {...J} strokeWidth={5} /></>)}
    {[[150, -60, -190, "#5f9a5c"], [122, -150, -280, "#6fab69"], [90, -240, -366, "#82ba78"]].map(([w, y0, y1, c], i) => <g key={i}>{cai(1 + i * 1.5, <path d={`M${-(w as number)} ${y0} Q${-(w as number) * 0.5} ${(y0 as number) + 22} 0 ${(y0 as number) + 12} Q${(w as number) * 0.5} ${(y0 as number) + 22} ${w} ${y0} L0 ${y1} Z`} fill={c as string} {...J} strokeWidth={5.5} />)}</g>)}
    {([[-90, -84], [-30, -72], [50, -80], [-60, -142], [10, -130], [70, -150], [-34, -206], [34, -214], [0, -270]] as [number, number][]).map(([x, y], i) => <g key={i}>{cai(5 + i * 0.28, <><circle cx={x} cy={y} r={15} fill={["#e2705a", "#f2c94c", "#a9d6ea", "#b79ad0"][i % 4]} {...J} strokeWidth={3.6} />{k >= 1 && s_(a * 6 + i * 2) > 0.2 && <circle cx={x} cy={y} r={30} fill="#fff1b8" opacity={0.6} filter="url(#bri2)" />}</>)}</g>)}
    {cai(8, <path transform="translate(0 -386)" d="M0 -46 L11 -15 L44 -16 L17 4 L27 36 L0 17 L-27 36 L-17 4 L-44 -16 L-11 -15 Z" fill="#f6c945" {...J} strokeWidth={5} />)}
  </g>;
};
/** caixa de enfeites (base y=0, ~300×170); `tampa` 0..1 fechada */
export const Caixa5: React.FC<{ tampa?: number; cheia?: boolean }> = ({ tampa = 0, cheia }) => <g>{cheia && <g><path d="M-96 -168 L-40 -250 L16 -168 Z" fill="#6fab69" {...J} />{[[34, -188], [78, -180]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={24} fill={i ? "#f2c94c" : "#e2705a"} {...J} strokeWidth={4} />)}</g>}<path d="M-150 -170 L150 -170 L138 0 L-138 0 Z" fill="#d9a566" {...J} strokeWidth={6} /><path d="M0 -170 L0 0" stroke="#c8392b" strokeWidth={30} />{tampa > 0 && <g transform={`translate(0 ${-176 - (1 - tampa) * 220}) rotate(${(1 - tampa) * -22})`}><rect x={-164} y={-44} width={328} height={50} rx={8} fill="#cf9356" {...J} strokeWidth={6} /><rect x={-16} y={-44} width={32} height={50} fill="#c8392b" {...J} /></g>}</g>;
/** COXA de peru assada, deitada (~330 de largura; carne à direita, osso à esquerda) */
export const Coxa: React.FC = () => <g><path d="M-166 -14 C-186 -34 -150 -52 -136 -30 C-122 -20 -70 -18 -40 -20 L-40 20 C-70 18 -122 20 -136 30 C-150 52 -186 34 -166 14 C-176 6 -176 -6 -166 -14 Z" fill="#fff6e2" {...J} strokeWidth={5} /><path d="M-62 -30 C-20 -44 20 -86 90 -82 C160 -76 180 -26 166 20 C150 74 70 92 24 60 C-8 36 -40 34 -62 30 C-74 10 -74 -10 -62 -30 Z" fill="#c4742f" {...J} strokeWidth={6} /><path d="M30 -54 C70 -72 120 -62 138 -30" fill="none" stroke="#eaa54f" strokeWidth={16} strokeLinecap="round" /><path d="M10 36 q34 26 76 16" fill="none" stroke="#9a5320" strokeWidth={10} strokeLinecap="round" /></g>;
/** pergaminho aberto nas mãos */
export const Pergaminho5: React.FC<{ w: number }> = ({ w }) => <g><rect x={-w / 2} y={-62} width={w} height={124} fill="#f4e1b9" {...J} strokeWidth={6} />{[-28, 2, 32].map((y) => <path key={y} d={`M${-w / 2 + 30} ${y} q20 -7 40 0 t40 0 t40 0`} fill="none" stroke={L} strokeWidth={5} opacity={0.5} />)}{[-1, 1].map((l) => <g key={l}><rect x={l * w / 2 - 22} y={-80} width={44} height={160} rx={20} fill="#e8cf96" {...J} strokeWidth={6} />{[-94, 94].map((y) => <circle key={y} cx={l * w / 2} cy={y} r={15} fill="#a8683a" {...J} />)}</g>)}</g>;
