// Ep. 36 — peças da PARTE 4 (Nazaré): joinha, plaquinha, menino Jesus na parede, rolo, mesa que ele fez, morro em subida, igreja e estrada de sol.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** JOINHA num selo redondo (r=90). `baixo` vira o polegar */
export const Joinha4: React.FC<{ s?: number; baixo?: boolean; rot?: number }> = ({ s = 1, baixo, rot = 0 }) => s <= 0 ? null : <g transform={`rotate(${rot}) scale(${s})`}>
  <circle r={90} fill={baixo ? "#e2705a" : "#74b1c9"} {...J} strokeWidth={7} />
  <g transform={baixo ? "scale(1 -1)" : undefined}><path d="M-22 -6 L-6 -14 Q10 -34 8 -56 Q10 -70 24 -66 Q40 -58 32 -20 L52 -20 Q68 -18 62 -2 Q70 8 58 18 Q64 30 50 36 Q52 52 34 52 L-4 52 L-22 44 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-52 -10 L-26 -10 L-26 52 L-52 52 Z" fill="#fffaf0" {...J} strokeWidth={6} /></g></g>;

/** plaquinha de madeira num poste; base (0,0), tábua em y≈-250 */
export const PlacaPoste4: React.FC<{ txt: string; s?: number }> = ({ txt, s = 1 }) => <g transform={`scale(${s})`}><path d="M-16 0 L-13 -230 L13 -230 L16 0 Z" fill="#a86b3c" {...J} /><path d="M-190 -330 L188 -338 L196 -214 L-184 -206 Z" fill="#e3b778" {...J} strokeWidth={7} /><text y={-244} fontFamily={FONTE.titulo} fontSize={84} fill={L} textAnchor="middle">{txt}</text></g>;

/** ROLO aberto nas mãos (coordenada local da pessoa; mãos em x=±90, y=-160) */
export const Rolo4: React.FC = () => <g><path d="M-72 -196 L72 -196 L72 -122 L-72 -122 Z" fill="#fbf1d6" {...J} strokeWidth={3.5} />
  {[-180, -167, -154, -141].map((y, i) => <path key={y} d={`M-54 ${y} L${i % 2 ? 40 : 54} ${y}`} stroke="#8a7355" strokeWidth={3.4} strokeLinecap="round" />)}
  {[-1, 1].map((l) => <g key={l}><rect x={l * 74 - 9} y={-206} width={18} height={94} rx={9} fill="#e9d3a0" {...J} strokeWidth={3.5} /><path d={`M${l * 74} -216 L${l * 74} -206 M${l * 74} -112 L${l * 74} -102`} stroke="#a86b3c" strokeWidth={9} strokeLinecap="round" /></g>)}</g>;

/** bafinho de zangado acima da cabeça (coordenada local da pessoa) */
export const Bufo4: React.FC<{ a: number; f?: number }> = ({ a, f = 0 }) => { const u = (a * 1.4 + f) % 1; return <g transform={`translate(${f > 0.4 ? -56 : 56} ${-372 - 26 * u}) scale(${0.6 + 0.6 * u})`} opacity={1 - u * u}><path d="M-22 10 Q-36 -2 -20 -10 Q-18 -28 0 -20 Q18 -30 22 -10 Q38 -2 22 10 Q4 20 -22 10 Z" fill="#fffaf0" {...J} strokeWidth={3} /></g>; };

/** MESA de madeira que Jesus fez: tampo em y=0 (~760 de largura), pernas até y=300 */
export const Mesa4: React.FC<{ marca?: number }> = ({ marca = 0 }) => <g>
  {[-320, 320].map((x) => <path key={x} d={`M${x - 30} 30 L${x + 30} 30 L${x + 24} 300 L${x - 24} 300 Z`} fill="#a86b3c" {...J} strokeWidth={6} />)}
  <path d="M-390 -28 L388 -32 L392 40 L-386 44 Z" fill="#c98f5a" {...J} strokeWidth={7} /><path d="M-360 -6 Q-200 -16 -60 -4 M120 10 Q240 0 360 8" stroke="#a37450" strokeWidth={5} fill="none" strokeLinecap="round" />
  {marca > 0 && <g transform={`translate(20 8) scale(${marca})`}><path d="M0 22 C-32 2 -28 -22 -12 -22 C-3 -22 0 -15 0 -12 C0 -15 3 -22 12 -22 C28 -22 32 2 0 22 Z" fill="#fbf2de" {...J} strokeWidth={4} /></g>}
</g>;

/** tigela com pães; base (0,0) */
export const Tigela4: React.FC = () => <g>{[[-34, -44], [30, -46], [-2, -60]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={38} ry={27} fill="#e0a45a" {...J} />)}<path d="M-84 -44 L84 -44 Q70 6 0 6 Q-70 6 -84 -44 Z" fill="#c8674c" {...J} /></g>;

/** ENCOSTA subindo pra direita: chão = y(x) = 1090 - 0.27*x */
export const Subida4: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e2ee" /><circle cx={1100} cy={170} r={66} fill="#f7d774" {...J} />
  <path transform={`translate(${640 + 14 * s_(a * 0.7)} 190)`} d="M-120 26 Q-150 0 -112 -18 Q-98 -58 -52 -46 Q-20 -78 20 -54 Q66 -72 82 -38 Q124 -38 118 -4 Q142 18 112 28 Z" fill="#fffdf6" {...J} strokeWidth={3.5} />
  <path d="M-400 700 Q300 600 900 760 T2400 700 L2400 1500 L-400 1500 Z" fill="#cddfae" {...J} />
  {[[110, 760], [330, 735]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) scale(0.6)`}><path d="M-96 0 L-96 -150 L96 -154 L96 0 Z M-108 -150 L-108 -174 L108 -178 L108 -154 Z" fill="#fbf2de" {...J} strokeWidth={7} /><path d="M-24 0 L-24 -76 Q0 -104 24 -76 L24 0 Z" fill="#a86b3c" {...J} /></g>)}
  <path d="M-400 1258 L2400 502 L2400 1500 L-400 1500 Z" fill="#a9c77f" {...J} strokeWidth={6} />
  <path d="M-400 1330 L2400 574 L2400 700 L-400 1456 Z" fill="#d8b98a" {...J} />
</g>;

/** IGREJA clara: vitral colorido, cruz e bancos */
export const Igreja4: React.FC = () => <g><rect x={-200} y={-200} width={2320} height={1500} fill="#f4ead6" />
  {[360, 1560].map((x) => <g key={x} transform={`translate(${x} 450)`}><path d="M-120 210 L-120 -100 Q-120 -230 0 -230 Q120 -230 120 -100 L120 210 Z" fill="#bfe0ec" {...J} strokeWidth={8} /><path d="M-116 30 L116 30 L116 206 L-116 206 Z" fill="#f2c063" {...J} /><circle cy={-90} r={56} fill="#e2705a" {...J} /><path d="M0 -226 L0 208 M-118 30 L118 30" stroke={L} strokeWidth={7} /></g>)}
  <path d="M936 110 L984 110 L984 190 L1050 190 L1050 238 L984 238 L984 400 L936 400 L936 238 L870 238 L870 190 L936 190 Z" fill="#c98f5a" {...J} strokeWidth={7} />
  <rect x={-200} y={820} width={2320} height={500} fill="#d9a566" /><path d="M-200 820 L2120 820" stroke={L} strokeWidth={6} />
  {[40, 1560].map((x) => <path key={x} d={`M${x} 720 L${x + 340} 720 L${x + 340} 830 L${x} 830 Z`} fill="#a86b3c" {...J} />)}
</g>;

/** ESTRADA indo até o SOL no horizonte */
export const Estrada4: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e2ee" />
  <g transform="translate(1420 560)"><g transform={`rotate(${a * 8})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * 25.7})`} d="M-22 -200 L0 -330 L22 -200 Z" fill="#ffe9a0" {...J} strokeWidth={3} />)}</g><circle r={180} fill="#f7d774" {...J} strokeWidth={6} /></g>
  <path d="M-400 640 Q400 540 1000 640 T2400 620 L2400 1500 L-400 1500 Z" fill="#b9d18c" {...J} />
  <path d="M1360 640 L1480 640 Q1300 800 1500 1500 L200 1500 Q900 820 1360 640 Z" fill="#e6c995" {...J} strokeWidth={6} />
</g>;

/** celular na mão com coraçõezinhos e contador de curtidas; centro na origem, ~90 x 150 */
export const Telefone4: React.FC<{ a: number }> = ({ a }) => <g><rect x={-44} y={-76} width={88} height={152} rx={14} fill="#4a3a44" {...J} /><rect x={-34} y={-62} width={68} height={120} rx={6} fill="#fffaf0" /><path d="M0 8 C-30 -12 -24 -36 -11 -36 C-3 -36 0 -28 0 -25 C0 -28 3 -36 11 -36 C24 -36 30 -12 0 8 Z" fill="#e2453a" {...J} strokeWidth={3} /><text y={42} fontFamily={FONTE.titulo} fontSize={32} fill={L} textAnchor="middle">{Math.min(99, 12 + Math.floor((a % 10) * 9))}</text></g>;
