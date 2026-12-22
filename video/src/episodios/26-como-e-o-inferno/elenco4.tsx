// Ep. 26 — elenco da PARTE 4: a caixa de encomenda, o necessitado sentado (e Jesus na MESMA pose), a calçada da padaria, os cartazes.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { JESUS2, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Nuvem2, Sol2, Arvore2 } from "../../estilo/v2/cenario2";
import { pisca } from "../04-como-vai-ser-o-ceu/kit";
import { POBRE_PRE } from "./kit26";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pt = [number, number];

// ------------------------------------------------------------------ gente sentada (pés/chão em 0,0; cabeça ≈ -280)
/** Pessoa2 sentada no chão: tronco da Pessoa2 (cortado na cintura) + pernas cruzadas sob a túnica. */
export const Sentado4: React.FC<Pessoa2Props & { a: number; k?: number; x: number; y: number; s?: number; frente?: React.ReactNode; colo?: React.ReactNode }> = ({ a, k = 2, x, y, s = 1, frente, colo, id, tunica = "#fffaf0", pele = "#ecbd96", ...p }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={2} rx={140} ry={15} fill={L} opacity={0.15} />
    <g transform="translate(0 80)">
      <clipPath id={`${id}corte`}><rect x={-420} y={-560} width={840} height={442} /></clipPath>
      <g clipPath={`url(#${id}corte)`}><Pessoa2 {...p} id={id} tunica={tunica} pele={pele} piscar={pisca(a, k)} />{frente}</g>
    </g>
    <path d="M-50 -66 C-74 -46 -124 -30 -116 -8 C-96 8 -40 2 0 6 C46 2 100 8 118 -8 C126 -30 74 -46 50 -66 C20 -56 -20 -56 -50 -66 Z" fill={tunica} {...J} strokeWidth={4} />
    <path d="M-84 -16 C-40 -34 10 -30 40 -10 M86 -18 C50 -36 10 -34 -20 -14" fill="none" stroke={L} strokeWidth={2.8} opacity={0.45} strokeLinecap="round" />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 58} -2) rotate(${l * -14})`}><ellipse rx={26} ry={12} fill={pele} {...J} strokeWidth={4} /><path d={`M${l * 12} -6 l${l * 8} 1 M${l * 15} 1 l${l * 9} 1`} stroke={L} strokeWidth={2.4} /></g>)}
    {colo}
  </g>
);

/** cuia de barro VAZIA. Origem = meio da borda */
export const Cuia4: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-46 0 C-42 34 -20 42 0 42 C20 42 42 34 46 0 Z" fill="#b8734a" {...J} strokeWidth={4} />
  <ellipse rx={46} ry={13} fill="#d79a66" {...J} strokeWidth={4} /><ellipse cy={1} rx={35} ry={8} fill="#7a4a2e" stroke={L} strokeWidth={2.4} />
  <path d="M-30 18 q30 12 60 0" fill="none" stroke="#8a5631" strokeWidth={4} strokeLinecap="round" />
</g>;

/** manto remendado (o MESMO no necessitado e em Jesus): capa nos ombros + remendos */
const MANTO4 = { tipo: "capa" as const, cor: "#8d7a63", cor2: "#75644f" };
const Remendado4: React.FC = () => <g>
  <path d="M-80 -168 L-58 -174 L-54 -144 L-78 -140 Z" fill="#c9a574" {...J} strokeWidth={3} /><path d="M56 -196 L70 -198 L76 -170 L62 -166 Z" fill="#a9b07c" {...J} strokeWidth={3} />
  <path d="M-84 -164 l6 -1 M-83 -152 l6 -1 M-72 -178 l1 7 M60 -200 l2 7 M76 -186 l-6 1" stroke={L} strokeWidth={2.4} />
  <path d="M-34 -188 L-10 -192 L-8 -166 L-32 -164 Z" fill="#d9c09a" {...J} strokeWidth={3} /><path d="M-38 -184 l8 0 M-38 -172 l8 0 M-22 -196 l0 8" stroke={L} strokeWidth={2.4} />
</g>;

/** O NECESSITADO — ou JESUS, na MESMA pose, mesma cuia, mesmo manto. Mão esquerda estendida (palma aberta) para a esquerda. */
export const Necessitado4: React.FC<{ a: number; id: string; x: number; y: number; s?: number; jesus?: boolean; expr?: Pessoa2Props["expr"]; vira?: number; incl?: number; mao?: number }> = ({ a, id, x, y, s = 1, jesus, expr, vira = -0.55, incl = -4, mao = 1 }) => {
  const m: Pt = [-92 - 44 * mao, -150 - 32 * mao + 3 * s_(a * 2.6)];
  const base = jesus ? { ...JESUS2, tunica: "#fffaf0", faixa: "#c2513a" } : POBRE_PRE;
  return <Sentado4 {...base} id={id} a={a} k={3} x={x} y={y} s={s} larg={0.95} manto={MANTO4} expr={expr ?? (jesus ? "calmo" : "triste")} vira={vira} incl={incl} maoE={m} maoD={[20, -140]}
    frente={<g><Remendado4 />{jesus && <path d="M-46 -230 L-22 -244 L40 -162 L30 -142 Z" fill="#c2513a" {...J} strokeWidth={3.6} />}</g>}
    colo={<g transform="translate(16 -66)"><Cuia4 s={1.15} /><circle cx={40} cy={10} r={13} fill={jesus ? "#ecbd96" : "#d8a077"} {...J} strokeWidth={4} /></g>} />;
};

// ------------------------------------------------------------------ calçada da padaria (dia claro)
export const PaoGrande4: React.FC<{ s?: number; rot?: number; mordido?: boolean }> = ({ s = 1, rot = 0, mordido }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d={mordido ? "M-56 14 C-62 -22 -28 -40 2 -38 Q22 -38 30 -32 Q22 -18 40 -20 Q34 -4 56 -6 Q62 6 54 18 C30 30 -34 30 -56 14 Z" : "M-56 14 C-62 -22 -30 -40 0 -40 C34 -40 64 -20 56 16 C30 30 -34 30 -56 14 Z"} fill="#dba460" {...J} strokeWidth={4.5} />
  <path d="M-30 -24 q10 12 6 26 M-4 -30 q10 12 6 28" fill="none" stroke="#f4d49a" strokeWidth={8} strokeLinecap="round" />
  {mordido && <path d="M30 -30 Q24 -18 40 -19 Q36 -6 54 -7" fill="none" stroke="#fbe8c0" strokeWidth={6} />}
</g>;
export const Padaria4: React.FC<{ a: number; id: string }> = ({ a, id }) => <g>
  <Ceu2 id={id} /><Sol2 x={1760} y={120} r={56} /><Nuvem2 x={1180 + 8 * a % 60} y={130} s={1.1} />
  <g filter="url(#t2)">
    <path d="M-200 250 L1010 250 L1010 900 L-200 900 Z" fill="#f3d9a4" {...J} />
    <path d="M1010 190 L1660 190 L1660 900 L1010 900 Z" fill="#fbeac2" {...J} />
    <path d="M1660 260 L2120 260 L2120 900 L1660 900 Z" fill="#e8b98a" {...J} />
    <path d="M-200 236 L1010 236 L1010 268 L-200 268 Z M1000 172 L1670 172 L1670 204 L1000 204 Z M1650 244 L2130 244 L2130 274 L1650 274 Z" fill="#c98a5a" {...J} />
    {[[1060, 300], [1130, 336], [1570, 280], [1520, 760], [1080, 700], [60, 830], [920, 820]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l62 -3 l2 26 l-62 3 Z`} fill="none" stroke="#c9a56c" strokeWidth={4} />)}
    <path d="M1745 900 L1745 540 Q1850 440 1955 540 L1955 900 Z" fill="#9c6b45" {...J} strokeWidth={5} /><circle cx={1780} cy={720} r={12} fill="#f2c94c" {...J} />
    <path d="M1760 340 L1860 340 L1860 440 L1760 440 Z" fill="#8fc0d2" {...J} /><path d="M1810 340 L1810 440 M1760 390 L1860 390" stroke={L} strokeWidth={4} />
    {/* vitrine com pães */}
    <path d="M150 410 L900 404 L904 790 L146 796 Z" fill="#8a5631" {...J} strokeWidth={6} /><path d="M176 434 L874 430 L878 766 L172 770 Z" fill="#ffe9b0" {...J} />
    {[560, 690].map((y) => <path key={y} d={`M172 ${y} L878 ${y - 3} L878 ${y + 18} L172 ${y + 21} Z`} fill="#c98a4e" {...J} strokeWidth={3.6} />)}
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${250 + i * 140} 537)`}><PaoGrande4 s={0.94} rot={i % 2 ? 4 : -5} /></g>)}
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 152} 664)`}>{i % 2 ? <PaoGrande4 s={1.05} /> : <g><ellipse cy={6} rx={46} ry={20} fill="#c98a4e" {...J} /><ellipse cy={-4} rx={34} ry={16} fill="#f0c27a" {...J} /></g>}</g>)}
    <path d="M200 450 L300 446 L200 560 Z" fill="#fff" opacity={0.45} />
    {/* toldo listrado */}
    {Array.from({ length: 9 }, (_, i) => { const x = 120 + i * 90; return <path key={i} d={`M${x + 16} 296 L${x + 106} 296 L${x + 90} 396 Q${x + 45} 440 ${x} 396 Z`} fill={i % 2 ? "#fffaf0" : "#d8604a"} {...J} />; })}
    <path d="M1030 330 L1096 330" stroke={L} strokeWidth={9} strokeLinecap="round" /><g transform={`translate(1096 332) rotate(${3 * s_(a * 2)})`}><circle cy={52} r={46} fill="#fffaf0" {...J} /><g transform="translate(0 56)"><PaoGrande4 s={0.62} /></g></g>
    {/* calçada de pedra */}
    <path d="M-200 890 L2120 884 L2120 1300 L-200 1300 Z" fill="#d9c7a2" {...J} />
    {[936, 1000, 1070].map((y, j) => <g key={y}><path d={`M-200 ${y} L2120 ${y - 3}`} stroke="#b39c74" strokeWidth={4} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-100 + i * 200 + j * 70} ${y} l-14 ${58}`} stroke="#b39c74" strokeWidth={3.4} />)}</g>)}
    <g transform="translate(70 900)"><path d="M-46 0 L-36 -70 L36 -70 L46 0 Z" fill="#b8734a" {...J} /><g transform="translate(0 -40) scale(0.42)"><Arvore2 x={0} y={0} s={1} seed={5} /></g></g>
  </g>
</g>;

/** transeunte que passa sem olhar (pés em 0,0 ≈ escala da Pessoa2) com sacola */
export const Passante4: React.FC<{ a: number; id: string; x: number; y: number; s: number; dir?: 1 | -1; cor: string; mulher?: boolean; sacola?: string }> = ({ a, id, x, y, s, dir = 1, cor, mulher, sacola = "#d8b07a" }) => {
  const bob = Math.abs(s_(a * 8 + x * 0.004)) * 8;
  return <g transform={`translate(${x} ${y - bob}) rotate(${2 * s_(a * 8)}) scale(${s})`}>
    <Pessoa2 id={id} tunica={cor} mulher={mulher} cabeca={mulher ? "veu" : "nenhum"} cabecaCor="#f3e6c8" cabeloTipo={mulher ? "longo" : "curto"} barba={mulher ? "nenhuma" : "curta"} expr="olhos-fechados" vira={0.9 * dir} incl={-7 * dir} maoD={[78, -130]} maoE={[-78, -130]} />
    <g transform={`translate(${dir * -86} -132) rotate(${9 * s_(a * 8)})`}><path d="M-18 6 Q0 -26 18 6" fill="none" stroke={L} strokeWidth={5} /><path d="M-30 4 L30 4 L38 70 L-38 70 Z" fill={sacola} {...J} /><g transform="translate(6 2) rotate(-50)"><PaoGrande4 s={0.45} /></g></g>
  </g>;
};

// ------------------------------------------------------------------ a encomenda
/** caixa de papelão enorme. Origem = meio da base; 900 x 520 na frente */
export const Caixa4: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">
  <ellipse cx={20} cy={6} rx={520} ry={28} fill={L} opacity={0.18} />
  <path d="M430 0 L530 -70 L530 -560 L430 -500 Z" fill="#b5834e" {...J} strokeWidth={6} />
  <path d="M-450 -500 L-350 -570 L530 -560 L430 -500 Z" fill="#e6bd82" {...J} strokeWidth={6} />
  <path d="M-450 0 L-450 -500 L430 -500 L430 0 Z" fill="#d2a066" {...J} strokeWidth={6} />
  <path d="M-60 -570 L40 -568 L-30 -500 L-130 -500 Z M-130 -500 L-30 -500 L-30 -430 L-60 -444 L-84 -424 L-106 -442 L-130 -426 Z" fill="#eed9a8" {...J} strokeWidth={4} />
  {[-400, -340].map((x) => <path key={x} d={`M${x} -440 l0 -30 M${x - 14} -456 l14 -18 l14 18 M${x - 18} -430 l36 0`} fill="none" stroke="#8a5631" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />)}
  <path d="M300 -70 l80 0 M300 -46 l60 0 M-420 -40 l40 -30 M-400 -22 l40 -30" stroke="#a9763f" strokeWidth={6} strokeLinecap="round" />
  {children}
</g>;
export const Etiqueta4: React.FC<{ w: number; h: number }> = ({ w, h }) => <g>
  <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 8} L${w / 2 + 6} ${h / 2} L${-w / 2 + 4} ${h / 2 + 8} Z`} fill="#fffaf0" {...J} strokeWidth={6} />
  <path d={`M${-w / 2 + 20} ${-h / 2 + 18} L${w / 2 - 18} ${-h / 2 + 12} L${w / 2 - 14} ${h / 2 - 18} L${-w / 2 + 24} ${h / 2 - 12} Z`} fill="none" stroke="#c8392b" strokeWidth={5} strokeDasharray="22 14" />
</g>;
export const Tinta4: React.FC<{ x: number; y: number; txt: string; tam: number; cor?: string; anchor?: "start" | "middle" }> = ({ x, y, txt, tam, cor = L, anchor = "middle" }) =>
  <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor={anchor}>{txt}</text>;

// ------------------------------------------------------------------ cartazes de "procurado" (caricatos, nada assustadores)
export const Cartaz4: React.FC<{ tipo: "capuz" | "touca" }> = ({ tipo }) => <g filter="url(#t2)">
  <path d="M-250 -310 L248 -318 L256 314 L-246 320 Z" fill="#f1ddb0" {...J} strokeWidth={6} />
  <text y={-212} fontFamily={FONTE.titulo} fontSize={88} fill={L} textAnchor="middle">PROCURADO</text>
  <path d="M-196 -178 L196 -182 L198 260 L-194 264 Z" fill="#cfe0dc" {...J} />
  {tipo === "capuz" ? <g>
    <path d="M-160 262 C-150 130 -100 110 -80 100 C-130 20 -100 -130 0 -140 C100 -130 130 20 80 100 C100 110 150 130 160 260 Z" fill="#8b8494" {...J} />
    <path d="M-66 20 C-70 -54 -36 -86 0 -86 C36 -86 70 -54 66 20 C60 72 30 96 0 96 C-30 96 -60 72 -66 20 Z" fill="#5f586b" {...J} />
    {[-26, 26].map((x) => <g key={x}><ellipse cx={x} cy={6} rx={13} ry={15} fill="#fffaf0" {...J} strokeWidth={3} /><circle cx={x + 5} cy={8} r={6} fill={L} /></g>)}
    <path d="M-22 52 L22 48" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" />
  </g> : <g>
    <path d="M-150 262 C-140 140 -80 110 0 110 C80 110 140 140 150 260 Z" fill="#fffaf0" {...J} />
    {[150, 190, 230].map((y) => <path key={y} d={`M-132 ${y} Q0 ${y - 14} 132 ${y}`} fill="none" stroke="#4a5568" strokeWidth={16} />)}
    <circle cy={20} r={86} fill="#ecbd96" {...J} />
    <path d="M-88 6 Q0 -22 88 6 L86 40 Q40 52 0 30 Q-40 52 -86 40 Z" fill="#3b2f3f" {...J} />
    {[-34, 34].map((x) => <g key={x}><circle cx={x} cy={18} r={13} fill="#fffaf0" /><circle cx={x - 4} cy={19} r={6} fill={L} /></g>)}
    <path d="M-90 -18 C-90 -90 -40 -110 0 -110 C40 -110 90 -90 90 -18 C40 -40 -40 -40 -90 -18 Z" fill="#4a5568" {...J} /><circle cy={-116} r={20} fill="#4a5568" {...J} />
    <path d="M-30 72 Q0 62 32 76" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <g transform="translate(118 170)"><path d="M-16 -46 L16 -46 L10 -28 C62 -10 60 66 0 66 C-60 66 -62 -10 -10 -28 Z" fill="#d8b07a" {...J} /><text y={38} fontFamily={FONTE.titulo} fontSize={60} fill="#5f7a45" textAnchor="middle">$</text></g>
  </g>}
</g>;
/** X vermelho carimbado (k 0..1) */
export const Xis4: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : <g transform={`scale(${1 + 0.6 * (1 - Math.min(1, k))})`} strokeLinecap="round">
  {["M-190 -170 L190 210", "M190 -176 L-190 216"].map((d) => <g key={d}><path d={d} stroke={L} strokeWidth={66} /><path d={d} stroke="#d8392b" strokeWidth={52} /></g>)}
</g>;
