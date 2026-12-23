// Ep. 34 — peças da PARTE 5 (item 3, SEU NOME): gente sentada, cachorro do portão, banquete, coisas do raio-X e corredor do trabalho.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Ps } from "./comum";
import { J27, Nome34 } from "./kit34";

const L = MASC.linha, s_ = Math.sin, J = J27;
type P = React.ComponentProps<typeof Ps>;

/** Pessoa SENTADA no chão (pernas cruzadas), base em (x,y). Mãos com y ≤ -135 */
export const Sentado5: React.FC<P> = ({ x, y, s = 1, id, tunica = "#c9b48c", ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <clipPath id={`${id}sn`}><rect x={-400} y={-600} width={800} height={545} /></clipPath>
  <ellipse cx={0} cy={2} rx={140} ry={14} fill={L} opacity={0.15} />
  <g clipPath={`url(#${id}sn)`}><Ps id={id} x={0} y={62} s={1} tunica={tunica} {...p} /></g>
  <path d="M-62 -66 C-92 -62 -136 -36 -130 -12 Q-126 4 -90 2 L90 2 Q126 4 130 -12 C136 -36 92 -62 62 -66 Q0 -48 -62 -66 Z" fill={tunica} {...J} />
  <path d="M-84 -22 Q-20 -42 30 -6 M84 -22 Q30 -40 -8 -8" fill="none" stroke={L} strokeWidth={3.5} opacity={0.6} strokeLinecap="round" />
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 44} cy={-4} rx={22} ry={11} fill="#ecbd96" {...J} />)}
</g>;

/** CACHORRO bonzinho deitado, cabeça à ESQUERDA (encostada em quem está ao lado), base (0,0), ~230 de largura */
export const Cachorro5: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={30} cy={2} rx={140} ry={12} fill={L} opacity={0.15} />
  <path d="M110 -52 q46 -10 44 -56" transform={`rotate(${12 * s_(a * 10)} 110 -52)`} fill="none" stroke={L} strokeWidth={28} strokeLinecap="round" />
  <path d="M110 -52 q46 -10 44 -56" transform={`rotate(${12 * s_(a * 10)} 110 -52)`} fill="none" stroke="#c98a4e" strokeWidth={19} strokeLinecap="round" />
  <path d="M-60 0 C-70 -70 -10 -100 50 -92 C120 -86 140 -40 130 0 Z" fill="#c98a4e" {...J} strokeWidth={6} />
  <path d="M60 0 q0 -36 34 -36 q36 6 30 36 Z" fill="#b9793f" {...J} />
  <path d="M-92 0 q0 -22 30 -20 l26 20 Z" fill="#fbe6c4" {...J} />
  <g transform={`translate(-58 -100) rotate(${-8 + 3 * s_(a * 2)})`}>
    <path d="M-56 -8 C-56 -58 46 -62 52 -12 C58 30 24 52 -6 50 C-40 52 -58 26 -56 -8 Z" fill="#d99a5c" {...J} strokeWidth={6} />
    <ellipse cx={-10} cy={22} rx={32} ry={24} fill="#fbe6c4" {...J} />
    <path d="M-20 12 q10 -8 20 0 q-4 12 -10 12 q-6 0 -10 -12 Z" fill={L} />
    <path d="M-28 -12 q9 -10 18 0 M14 -12 q9 -10 18 0" fill="none" stroke={L} strokeWidth={5.5} strokeLinecap="round" />
    <path d="M-44 -34 C-86 -40 -88 14 -66 24 C-48 20 -44 -6 -34 -28 Z M36 -38 C74 -44 82 8 62 20 C44 18 40 -8 28 -30 Z" fill="#a8683a" {...J} />
    <path d="M-6 34 q-2 18 8 18 q10 -2 6 -18 Z" fill="#ee8c86" {...J} strokeWidth={3.5} />
  </g>
</g>;

/** pratinho (vazio) e pão */
export const Prato5: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><ellipse rx={70} ry={20} fill="#c98a5a" {...J} strokeWidth={5} /><ellipse cy={-3} rx={50} ry={12} fill="#a86b3c" stroke={L} strokeWidth={3} /></g>;
export const Pao5: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-56 10 C-66 -34 -20 -44 6 -40 C50 -40 66 -14 54 12 Q0 24 -56 10 Z" fill="#e0a957" {...J} strokeWidth={5} /><path d="M-28 -26 q8 14 4 28 M4 -32 q8 14 4 30 M34 -24 q6 12 2 24" fill="none" stroke="#a8691f" strokeWidth={6} strokeLinecap="round" /></g>;

/** MESA do banquete: toalha + frango, uvas, bolo, jarra. Centro em x=0, tampo em y=0, ~720 de largura */
export const Banquete5: React.FC<{ a: number }> = ({ a }) => <g>
  <path d="M-360 0 L360 0 L382 250 Q300 226 240 250 Q160 226 80 250 Q0 226 -80 250 Q-160 226 -240 250 Q-300 226 -382 250 Z" fill="#d8604a" {...J} strokeWidth={6} />
  <path d="M-368 40 L368 40" stroke="#f2c94c" strokeWidth={14} />
  <ellipse rx={372} ry={20} fill="#fffaf0" {...J} strokeWidth={5} />
  <g transform="translate(-230 -6)"><ellipse rx={104} ry={18} fill="#cfd6da" {...J} /><path d="M-76 -6 C-88 -82 60 -102 70 -30 C76 -6 40 2 0 0 C-40 2 -70 2 -76 -6 Z" fill="#c9772f" {...J} strokeWidth={5} /><path d="M56 -50 L104 -76" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M56 -50 L104 -76" stroke="#fbeed4" strokeWidth={9} strokeLinecap="round" /><path d="M-50 -52 q30 -24 66 -10" stroke="#eaa45a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
  <g transform="translate(20 -8)"><path d="M-64 0 L-64 -80 L64 -80 L64 0 Z" fill="#fbe6c4" {...J} strokeWidth={5} /><path d="M-70 -80 q16 30 35 4 q18 30 35 0 q18 28 35 0 q16 24 35 -4 q-4 -28 -70 -28 q-66 0 -70 28 Z" fill="#ee8c86" {...J} />{[-30, 0, 30].map((x, i) => <g key={x}><path d={`M${x} -104 L${x} -138`} stroke="#7fb3c8" strokeWidth={8} /><path d={`M${x} ${-164 + 4 * s_(a * 9 + i)} q12 16 0 24 q-12 -8 0 -24 Z`} fill="#f7b733" stroke={L} strokeWidth={3} /></g>)}</g>
  <g transform="translate(200 -10)">{[[-40, -36], [-10, -40], [22, -36], [-26, -14], [6, -16], [-10, 6], [36, -12]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={19} fill="#8a4f9e" {...J} />)}<path d="M-6 -56 q4 -24 28 -28" fill="none" stroke="#5f8347" strokeWidth={8} strokeLinecap="round" /></g>
  <g transform="translate(314 -4)"><path d="M-30 0 C-54 -40 -34 -70 -18 -84 L-26 -124 L30 -124 L20 -84 C40 -66 54 -36 30 0 Z" fill="#f2c94c" {...J} strokeWidth={5} /><path d="M-30 -112 q-40 8 -22 48" fill="none" stroke={L} strokeWidth={8} /></g>
</g>;

/** coisas que NÃO passam: cabem em 390x200, base em (0,0) */
export const CrachaCargo5: React.FC = () => <g><path d="M-60 -196 L-20 -168 M60 -196 L20 -168" stroke="#c8392b" strokeWidth={14} strokeLinecap="round" /><rect x={-184} y={-172} width={368} height={168} rx={18} fill="#fffaf0" {...J} strokeWidth={7} /><rect x={-184} y={-172} width={368} height={46} rx={18} fill="#6f93b8" {...J} strokeWidth={6} /><circle cy={-166} r={9} fill={L} /><text y={-36} fontFamily={FONTE.titulo} fontSize={88} fill={L} textAnchor="middle">DIRETOR</text></g>;
export const Celular5: React.FC<{ a: number }> = ({ a }) => <g><rect x={-200} y={-208} width={400} height={208} rx={30} fill="#3d3648" {...J} strokeWidth={7} /><rect x={-176} y={-190} width={336} height={172} rx={14} fill="#fffaf0" stroke={L} strokeWidth={3} /><circle cx={180} cy={-104} r={8} fill="#cfd6da" /><text x={-8} y={-101} fontFamily={FONTE.titulo} fontSize={92} fill="#c8392b" textAnchor="middle">1 MI</text><text x={-8} y={-38} fontFamily={FONTE.titulo} fontSize={56} fill={L} textAnchor="middle">SEGUIDORES</text><path d="M-130 -130 c-30 -20 -26 -46 -10 -44 c7 0 10 7 10 10 c0 -3 3 -10 10 -10 c16 -2 20 24 -10 44 Z" fill="#e2453a" stroke={L} strokeWidth={3} transform={`translate(0 ${-4 * Math.abs(s_(a * 8))})`} /></g>;
export const PlacaFamilia5: React.FC = () => <g><path d="M-196 -204 L196 -204 L196 -8 L-196 -8 Z" fill="#a8683a" {...J} strokeWidth={7} /><path d="M-174 -184 L174 -184 L174 -28 L-174 -28 Z" fill="#f2c94c" {...J} />{[[-183, -194], [183, -194], [-183, -18], [183, -18]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill="#fffaf0" stroke={L} strokeWidth={2} />)}<text y={-116} fontFamily={FONTE.titulo} fontSize={70} fill={L} textAnchor="middle">FAMÍLIA</text><text y={-46} fontFamily={FONTE.titulo} fontSize={60} fill={L} textAnchor="middle">IMPORTANTE</text></g>;

/** CORREDOR de trabalho, de dia: paredes claras, portas, janela e piso. Chão a partir de y=860 */
export const Corredor5: React.FC = () => <g>
  <rect x={-200} y={-200} width={2400} height={1100} fill="#e4efe9" />
  <rect x={-200} y={640} width={2400} height={220} fill="#cfe0d8" /><path d="M-200 640 L2200 640" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">{[120, 1500].map((x) => <g key={x}><rect x={x} y={270} width={270} height={590} fill="#c98f5a" {...J} strokeWidth={7} /><rect x={x + 40} y={320} width={190} height={190} fill="#bfe0ec" {...J} /><circle cx={x + 228} cy={590} r={15} fill="#f2c94c" {...J} /></g>)}
    <rect x={640} y={290} width={600} height={290} fill="#bfe0ec" {...J} strokeWidth={8} /><path d="M640 500 Q800 430 940 500 T1240 480 L1240 580 L640 580 Z" fill="#b9d59a" {...J} /><circle cx={1120} cy={370} r={42} fill="#ffe08a" {...J} /><path d="M840 290 L840 580 M1040 290 L1040 580" stroke={L} strokeWidth={8} />
  </g>
  <rect x={-200} y={860} width={2400} height={440} fill="#e9d3a4" /><path d="M-200 860 L2200 860" stroke={L} strokeWidth={6} />
  {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 180 - 120} 862 L${(i * 180 - 120 - 960) * 1.6 + 960} 1200`} stroke="#cdb484" strokeWidth={6} />)}
</g>;
/** o crachá "SEU NOME": dourado, com assinatura à mão e coração (sem nome de ninguém) */
export const CrachaSeu5: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><Nome34 ouro nome=" " /><path d="M-148 36 C-128 -34 -100 -30 -104 14 C-108 58 -70 56 -52 16 C-40 -12 -22 -6 -28 22 C-32 48 -4 48 12 20 C22 0 40 4 36 24 C34 44 62 42 84 16" fill="none" stroke="#a8641a" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /><path d="M140 50 C100 24 104 -8 124 -8 C134 -8 140 0 140 6 C140 0 146 -8 156 -8 C176 -8 180 24 140 50 Z" fill="#e2453a" {...J} /></g>;
