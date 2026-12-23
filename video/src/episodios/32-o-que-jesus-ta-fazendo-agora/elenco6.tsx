// Ep. 32 — peças só da PARTE 6 ("DE PÉ"): pés na nuvem, gente brava (sem pedra), pátio de Jerusalém, carimbo, braços do abraço, carta, mala.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { manga, Pt } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { lerp, Ps } from "./comum";
import { ChaoNuvem, J27, RAIVA32 } from "./kit32";

const L = M.linha, J = J27, s_ = Math.sin;

/** PÉ de Jesus de perfil (olhando pra esquerda), sandália; origem = sola, no calcanhar/meio. ~300 de comprimento */
export const Pe6: React.FC = () => <g>
  <path d="M-24 -150 L-30 -86 C-70 -62 -134 -54 -156 -34 C-170 -16 -154 -8 -130 -8 L40 -8 C76 -10 80 -40 72 -66 C66 -92 70 -120 72 -150 Z" fill="#ecbd96" {...J} strokeWidth={8} />
  <path d="M-140 -26 q10 -12 22 -4 M-118 -36 q10 -10 22 -2" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  <path d="M-164 -10 Q-166 12 -140 14 L56 14 Q84 12 80 -12 Q60 -4 40 -8 L-130 -8 Q-152 -8 -164 -10 Z" fill="#8a5631" {...J} strokeWidth={7} />
  <path d="M-96 -52 Q-70 -30 -76 -8 M-44 -76 Q-10 -46 -30 -8 M-30 -86 Q14 -92 70 -80" fill="none" stroke={L} strokeWidth={19} strokeLinecap="round" />
  <path d="M-96 -52 Q-70 -30 -76 -8 M-44 -76 Q-10 -46 -30 -8 M-30 -86 Q14 -92 70 -80" fill="none" stroke="#a86b3c" strokeWidth={9} strokeLinecap="round" />
</g>;

/** barra da túnica branca vista de lado, com a ponta do manto vermelho. Origem = sobre o tornozelo (y=0), sobe até fora da tela */
export const Barra6: React.FC<{ a: number; bal?: number }> = ({ a, bal = 0 }) => { const b = 8 * s_(a * 3) + bal; return <g>
  <path d={`M-110 -900 L140 -900 C150 -600 180 -300 ${200 + b} -20 Q${120 + b} 22 ${30 + b} 4 Q${-60 + b} 30 ${-160 + b} -6 C-130 -260 -120 -600 -110 -900 Z`} fill="#fffaf0" {...J} strokeWidth={8} />
  <path d={`M-60 -700 C-70 -420 -84 -220 ${-90 + b} -30 M30 -520 C30 -340 40 -180 ${46 + b} -16 M100 -420 C110 -300 120 -160 ${136 + b} -20`} fill="none" stroke={L} strokeWidth={5} opacity={0.3} strokeLinecap="round" />
  <path d={`M60 -900 L140 -900 C146 -700 160 -480 ${172 + b * 1.4} -250 L${90 + b * 1.4} -232 C86 -480 70 -700 60 -900 Z`} fill="#c2513a" {...J} strokeWidth={7} />
  <path d={`M${96 + b * 1.4} -234 l-4 36 M${124 + b * 1.4} -240 l0 38 M${152 + b * 1.4} -246 l4 36`} stroke="#a9412e" strokeWidth={8} strokeLinecap="round" />
</g>; };

/** pátio claro de Jerusalém: muro de pedra creme com arcos, torre, chão de lajes em y≈900 */
export const Patio6: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1600} fill="#bfe2ee" /><Sol2 x={1700} y={130} r={66} /><Nuvem2 x={420 + 20 * s_(a * 0.4)} y={150} s={1.0} /><Nuvem2 x={1240 - 14 * s_(a * 0.5)} y={110} s={0.75} />
  <g filter="url(#t2)">
    {[[-80, 250], [1640, 230]].map(([x, y], i) => <g key={i}><path d={`M${x} 700 L${x} ${y} L${x + 300} ${y} L${x + 300} 700 Z`} fill="#eed7a8" {...J} strokeWidth={5} />{[0, 1, 2, 3].map((k) => <rect key={k} x={x + 4 + k * 78} y={y - 42} width={56} height={44} fill="#eed7a8" {...J} strokeWidth={5} />)}<path d={`M${x + 118} ${y + 150} l0 -56 q32 -44 64 0 l0 56 Z`} fill="#c9a979" {...J} /></g>)}
    <path d="M-300 400 L2220 400 L2220 910 L-300 910 Z" fill="#f6e3bd" {...J} strokeWidth={6} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + i * 86} y={358} width={56} height={46} fill="#f6e3bd" {...J} strokeWidth={5} />)}
    {[150, 620, 1090, 1560].map((x) => <path key={x} d={`M${x} 910 L${x} 640 Q${x} 510 ${x + 110} 510 Q${x + 220} 510 ${x + 220} 640 L${x + 220} 910 Z`} fill="#dcc092" {...J} strokeWidth={6} />)}
    {[[60, 460], [460, 560], [930, 450], [1400, 570], [1840, 470], [500, 760], [1420, 780], [30, 800]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l70 0 M${x + 30} ${y + 30} l66 0`} stroke={L} strokeWidth={4} opacity={0.25} strokeLinecap="round" />)}
  </g>
  <rect x={-300} y={905} width={2520} height={500} fill="#e6cfa4" /><path d="M-300 905 L2220 905 M-300 985 L2220 985 M-300 1085 L2220 1085" stroke={L} strokeWidth={5} opacity={0.45} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 180} 905 l-30 80 M${-100 + i * 180} 985 l-44 100`} stroke={L} strokeWidth={4} opacity={0.3} />)}
</g>;

/** gente COM RAIVA: grita e tapa os ouvidos (nada de pedra, ninguém encosta). i escolhe o tipo; `grita` 0..1 = força; `solta` 0..1 = abaixa as mãos */
export const Bravo6: React.FC<{ id: string; a: number; i: number; x: number; y: number; s: number; vira: number; solta?: number }> = ({ id, a, i, x, y, s, vira, solta = 0 }) => {
  const t = a * 9 + i * 1.7, b = Math.abs(s_(t)), aponta = i % 4 === 3, lado = vira >= 0 ? 1 : -1;
  const ouvidoE: Pt = [lerp(-66, -66, solta), lerp(-286, -128, solta)], ouvidoD: Pt = [lerp(66, 66, solta), lerp(-286, -128, solta)];
  return <g><Ps id={id} a={a} k={i + 3} x={x + 4 * s_(t * 1.3) * (1 - solta)} y={y - 14 * b * (1 - solta)} s={s} {...RAIVA32[i % 4]} expr="firme" vira={vira} rot={lado * 4 * (1 - solta)}
    maoE={aponta && lado < 0 ? [-128, -196] : ouvidoE} maoD={aponta && lado > 0 ? [128, -196] : ouvidoD}
    frente={solta > 0.5 ? undefined : <g transform={`translate(${vira * 9} 0)`}><path d={`M-15 -267 Q0 ${-276 - 3 * b} 15 -267 Q13 ${-247 + 8 * b} 0 ${-246 + 8 * b} Q-13 ${-247 + 8 * b} -15 -267 Z`} fill={M.boca} stroke={L} strokeWidth={3.4} strokeLinejoin="round" /><path d="M-8 -266 L8 -266" stroke="#fffaf0" strokeWidth={4} strokeLinecap="round" /></g>} />
    {solta < 0.5 && i % 2 === 0 && <g transform={`translate(${x + lado * 100 * s} ${y - 265 * s}) scale(${(lado * s * (0.8 + 0.25 * b)) / 1.6} ${(s * (0.8 + 0.25 * b)) / 1.6})`} stroke={L} strokeWidth={8} strokeLinecap="round" fill="none"><path d="M0 -26 L34 -44 M8 0 L50 0 M0 26 L34 44" /></g>}
  </g>;
};

/** um braço desenhado IGUAL ao da Pessoa2 (mesma manga e mão), pra passar POR CIMA de quem está sendo abraçado. Coordenadas locais da pessoa */
export const Braco6: React.FC<{ l: 1 | -1; mao: Pt; tunica?: string; pele?: string }> = ({ l, mao, tunica = "#fffaf0", pele = "#ecbd96" }) => { const omb: Pt = [l * 46, -222]; const m = manga(omb, mao, mao[1] < -232 ? 0.16 : 0.1, l, 15, 19); return <g>
  <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}><circle cx={9} r={13} fill={pele} stroke={L} strokeWidth={4} /><path d={`M6 ${l * -11} q6 ${l * -8} 11 ${l * -1}`} fill={pele} stroke={L} strokeWidth={3.4} strokeLinecap="round" /></g>
  <path d={m.d} fill={tunica} stroke={L} strokeWidth={4} strokeLinejoin="round" />
</g>; };

/** selo vermelho "PRONTO", centro na origem */
export const Selo6: React.FC = () => <g><path d="M-300 -118 L298 -126 L306 116 L-294 124 Z" fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M-278 -98 L276 -106 L284 96 L-272 104 Z" fill="none" stroke="#c8392b" strokeWidth={15} strokeLinejoin="round" /><text y={62} fontFamily={FONTE.titulo} fontSize={176} fill="#c8392b" textAnchor="middle">PRONTO</text></g>;
/** carimbo de madeira; origem = cabo (onde o casco segura), base 70px abaixo */
export const Carimbo6: React.FC = () => <g><path d="M-18 24 L-12 -18 Q-34 -62 0 -66 Q34 -62 12 -18 L18 24 Z" fill="#c98f5a" {...J} /><path d="M-52 22 L52 20 L56 54 L-56 56 Z" fill="#a86b3c" {...J} /><path d="M-50 56 L50 54 L48 72 L-48 74 Z" fill="#c8392b" {...J} /></g>;

/** carta (rolo aberto) na mão; origem na mão */
export const Carta6: React.FC = () => <g transform="translate(6 -30) rotate(8)"><path d="M-34 -44 L34 -46 L36 44 L-32 46 Z" fill="#fbf1d6" {...J} /><path d="M-38 -52 Q0 -62 38 -54 L36 -42 L-36 -40 Z M-36 44 Q0 36 40 42 L38 56 Q0 48 -36 58 Z" fill="#dcc795" {...J} /><path d="M-22 -26 L22 -27 M-22 -12 L20 -13 M-22 2 L22 1 M-22 16 L10 15" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.65} /></g>;

/** malinha da vovó; origem = alça */
export const Mala6: React.FC = () => <g><path d="M-18 22 L-18 4 Q-18 -8 0 -8 Q18 -8 18 4 L18 22" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" /><path d="M-52 20 L52 18 Q62 20 62 30 L60 92 Q60 102 50 102 L-50 104 Q-60 104 -60 94 L-62 32 Q-62 22 -52 20 Z" fill="#c8674c" {...J} strokeWidth={5} /><path d="M-30 20 L-30 103 M30 19 L30 102" stroke="#f2c94c" strokeWidth={10} /><path d="M0 76 C-20 62 -14 46 0 58 C14 46 20 62 0 76 Z" fill="#fffaf0" {...J} strokeWidth={3} /></g>;

/** borda de nuvem só do lado direito (mirante do céu); topo em y≈760 */
export const Mirante6: React.FC<{ a: number }> = ({ a }) => { const cs: [number, number, number][] = [[800, 880, 96], [930, 810, 118], [1100, 830, 104], [1260, 790, 140], [1450, 815, 122], [1620, 780, 146], [1810, 820, 126], [1990, 790, 150]]; return <g>
  <g fill={L} stroke={L} strokeWidth={10}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 4 * s_(a * 1.2 + i)} r={r} />)}<path d="M800 900 L2200 900 L2200 1300 L860 1300 Z" /></g>
  <g fill="#fffdf6">{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 4 * s_(a * 1.2 + i)} r={r} />)}<path d="M800 870 L2200 840 L2200 1300 L860 1300 Z" /></g>
</g>; };

/** Jerusalém vista lá de cima (pequena), chão em y≈1000 */
export const Cidade6: React.FC = () => <g filter="url(#t2)">
  <path d="M-200 900 Q300 780 700 880 Q1000 940 1300 930 L1300 1300 L-200 1300 Z" fill="#dcc48e" {...J} />
  {[[60, 900, 90, 90], [160, 880, 100, 130], [270, 900, 80, 80], [360, 880, 130, 170], [500, 905, 90, 100], [600, 920, 100, 130], [710, 940, 80, 84]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={i % 2 ? "#fbeccb" : "#f6dfae"} {...J} />{i === 3 ? <path d={`M${x} ${y - h} Q${x + w / 2} ${y - h - 80} ${x + w} ${y - h} Z`} fill="#f2c94c" {...J} /> : <rect x={x - 6} y={y - h - 14} width={w + 12} height={16} fill="#e6c999" {...J} />}<path d={`M${x + w / 2 - 14} ${y} l0 -34 q14 -20 28 0 l0 34 Z`} fill="#b98557" {...J} strokeWidth={3} /></g>)}
  <path d="M20 940 L820 955 L820 1010 L20 1000 Z" fill="#eed7a8" {...J} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={24 + i * 68} y={918 + i * 1.3} width={40} height={26} fill="#eed7a8" {...J} strokeWidth={3.5} />)}
</g>;

/** céu quente com chão de nuvem e luz no ponto (cx, cy) */
export const CeuLuz6: React.FC<{ a: number; cx: number; cy: number; y?: number }> = ({ a, cx, cy, y = 960 }) => <g><rect x={-300} y={-300} width={2520} height={1600} fill="#fbdf9c" />{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${cx} ${cy}) rotate(${i * 25.7 + a * 3})`} d="M0 0 L1900 -200 L1900 200 Z" fill="#fdebb8" />)}<ellipse cx={cx} cy={cy} rx={700} ry={520} fill="#fffbe6" opacity={0.85} filter="url(#bri2)" /><ChaoNuvem y={y} a={a} /></g>;
