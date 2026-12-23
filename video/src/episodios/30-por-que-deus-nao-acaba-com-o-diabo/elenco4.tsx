// Ep. 30 — peças da PARTE 4 ("já perdeu"): cavalo e carro de guerra do desfile romano, pétalas, martelo, sentença, armas do diabinho, corredor com grade e cartaz.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416", s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** CAVALO branco de desfile, de lado, olhando pra direita. Cascos em y=0, ~430 de largura, cabeça até y≈-400. `passo` = fase do trote */
export const Cavalo4: React.FC<{ a: number; passo?: number }> = ({ a, passo = 0 }) => {
  const perna = (x: number, f: number, fundo?: boolean) => { const g = 17 * s_(passo + f); return <g key={`${x}${f}`} transform={`translate(${x} -150) rotate(${g})`}><path d="M-22 0 L22 0 L15 134 L-15 134 Z" fill={fundo ? "#dccdb4" : "#f6ecd9"} {...J} /><path d="M-19 130 L19 130 L23 154 L-23 154 Z" fill="#8a5631" {...J} /></g>; };
  return <g>
    <ellipse cx={0} cy={4} rx={210} ry={16} fill={L} opacity={0.15} />
    <g transform={`translate(0 ${-6 * abs(s_(passo))})`}>
      <path d={`M-160 -230 C-230 -240 -250 ${-170 + 12 * s_(a * 6)} -218 ${-80 + 10 * s_(a * 6)} C-200 -140 -180 -180 -140 -190 Z`} fill="#c98f5a" {...J} />
      {perna(-104, 3.1, true)}{perna(128, 1.6, true)}
      <path d="M-170 -200 C-176 -262 -110 -272 -50 -256 C10 -244 60 -262 110 -262 C176 -262 190 -200 170 -160 C140 -106 -130 -96 -160 -140 Z" fill="#f6ecd9" {...J} strokeWidth={6} />
      {perna(-130, 0)}{perna(100, 4.7)}
      <path d="M96 -250 C130 -310 140 -370 180 -388 L232 -330 C206 -300 196 -240 170 -190 Z" fill="#f6ecd9" {...J} strokeWidth={6} />
      <path d="M168 -398 C214 -420 250 -372 284 -330 C304 -300 280 -276 254 -288 C228 -300 196 -306 176 -326 Z" fill="#f6ecd9" {...J} strokeWidth={6} />
      <path d="M180 -392 L176 -438 L206 -402 Z" fill="#f6ecd9" {...J} />
      <path d="M170 -396 C130 -380 118 -320 92 -262 C118 -276 134 -296 142 -316 C140 -290 132 -270 122 -256 C160 -292 170 -350 196 -382 Z" fill="#c98f5a" {...J} />
      <circle cx={222} cy={-358} r={9} fill={L} /><circle cx={219} cy={-361} r={3} fill="#fff" /><circle cx={276} cy={-308} r={4} fill={L} />
      <path d="M196 -396 L262 -300 M236 -340 L212 -316" stroke="#c8392b" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M180 -430 q-30 -50 10 -66 q-4 30 20 40 q-6 24 -30 26 Z" fill="#c8392b" {...J} />
      <path d="M-70 -258 L50 -254 L40 -170 Q-10 -150 -64 -172 Z" fill="#c8392b" {...J} /><path d="M-62 -184 Q-12 -166 40 -184" stroke="#f2c94c" strokeWidth={10} fill="none" />
    </g>
  </g>;
};
/** RODA do carro (raio 112), gira com `ang` graus */
const Roda: React.FC<{ ang: number }> = ({ ang }) => <g><circle r={112} fill="#8a5631" {...J} strokeWidth={6} /><circle r={84} fill="#f6e3bd" {...J} /><g transform={`rotate(${ang})`}>{[0, 45, 90, 135].map((g) => <path key={g} d="M-84 0 L84 0" stroke="#8a5631" strokeWidth={16} transform={`rotate(${g})`} />)}</g><circle r={26} fill="#f2c94c" {...J} /></g>;
/** CAIXA do carro de guerra (vai NA FRENTE do general). Roda em (0,0); caixa de y=-170 a y=10, x -170..170. O timão vai até x≈330 */
export const Carro4: React.FC<{ a: number; ang: number; timao?: boolean }> = ({ ang, timao = true }) => <g>
  {timao && <path d="M120 -20 L400 -70" stroke={L} strokeWidth={22} strokeLinecap="round" />}{timao && <path d="M120 -20 L400 -70" stroke="#b9793f" strokeWidth={12} strokeLinecap="round" />}
  <path d="M-176 -150 L120 -176 Q186 -190 180 -120 Q176 -20 120 16 L-170 16 Z" fill="#c8392b" {...J} strokeWidth={7} />
  <path d="M-168 -128 L164 -150 M-166 -6 L140 -6" stroke="#f2c94c" strokeWidth={13} fill="none" />
  <path d="M-40 -108 q42 -30 84 0 q-10 46 -42 60 q-32 -14 -42 -60 Z" fill="#f2c94c" {...J} />
  <g transform="translate(-30 0)"><Roda ang={ang} /></g>
</g>;
/** pétalas caindo na tela toda */
export const Petalas: React.FC<{ a: number; n?: number; x0?: number; x1?: number }> = ({ a, n = 46, x0 = -60, x1 = 1980 }) => <g>{Array.from({ length: n }, (_, i) => { const x = x0 + ((i * 397) % (x1 - x0)) + 34 * s_(a * 2.2 + i), y = ((i * 263 + a * (190 + (i % 5) * 34)) % 1220) - 80; return <path key={i} transform={`translate(${x} ${y}) rotate(${(i * 47 + a * 160) % 360})`} d="M0 -16 C14 -8 14 10 0 16 C-14 10 -14 -8 0 -16 Z" fill={["#e8707c", "#f6a9b0", "#f2c94c", "#fffaf0"][i % 4]} stroke={L} strokeWidth={2.4} />; })}</g>;
/** bandeirinha na mão (origem = mão) */
export const Bandeira4: React.FC<{ a: number; cor?: string }> = ({ a, cor = "#c8392b" }) => { const w = 10 * s_(a * 11); return <g><path d="M0 24 L0 -150" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M0 24 L0 -150" stroke="#b9793f" strokeWidth={5} strokeLinecap="round" /><path d={`M4 -150 Q40 ${-164 + w} 100 ${-140 - w} Q70 ${-116 + w} 96 ${-88 - w} Q40 ${-100 + w} 4 -86 Z`} fill={cor} {...J} /><circle cy={-156} r={9} fill="#f2c94c" {...J} /></g>; };
/** MARTELO de juiz: origem = ponta do cabo (pivô); cabeça em x≈-300 */
export const Martelo4: React.FC = () => <g><path d="M0 -18 L-280 -16 L-280 16 L0 18 Q18 0 0 -18 Z" fill="#c98f5a" {...J} strokeWidth={6} /><path d="M-360 -100 L-260 -100 L-260 100 L-360 100 Z" fill="#8a5631" {...J} strokeWidth={7} /><path d="M-372 -112 L-248 -112 L-248 -74 L-372 -74 Z M-372 74 L-248 74 L-248 112 L-372 112 Z" fill="#f2c94c" {...J} strokeWidth={6} /></g>;
/** folha de SENTENÇA, ~480×600, centro na origem; `selo` mostra o lacre */
export const Papel4: React.FC<{ selo?: boolean }> = ({ selo = true }) => <g>
  <path d="M-240 -300 L236 -306 L244 296 L-236 302 Z" fill="#fffaf0" {...J} strokeWidth={7} />
  {[-224, -176, -128, 70, 118, 166].map((y, i) => <path key={y} d={`M-180 ${y} q30 -10 60 0 t60 0 t60 0 t60 0 t${i % 2 ? 60 : 120} 0`} fill="none" stroke={L} strokeWidth={7} opacity={0.4} strokeLinecap="round" />)}
  {selo && <g transform="translate(130 232)"><path d="M-26 20 L-44 96 L-18 80 L0 100 L6 20 Z M10 20 L30 98 L44 76 L66 84 L40 14 Z" fill="#c8392b" {...J} /><circle r={52} fill="#d8392b" {...J} /><circle r={34} fill="none" stroke="#f2c94c" strokeWidth={6} /><path d="M0 -20 L6 -6 L20 -5 L9 4 L13 18 L0 10 L-13 18 L-9 4 L-20 -5 L-6 -6 Z" fill="#f2c94c" /></g>}
</g>;
/** tridente de brinquedo; origem = onde a mão segura */
export const Tridente4: React.FC = () => <g><path d="M0 110 L0 -150" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M0 110 L0 -150" stroke="#b9793f" strokeWidth={9} strokeLinecap="round" /><path d="M-52 -220 L-40 -160 L-10 -160 L-10 -226 L0 -246 L10 -226 L10 -160 L40 -160 L52 -220 L68 -168 Q62 -134 24 -134 L-24 -134 Q-62 -134 -68 -168 Z" fill="#e8a33d" {...J} /></g>;
/** chifrão postiço numa tiara; origem = centro da tiara */
export const Chifre4: React.FC = () => <g><path d="M-70 6 Q0 -34 70 6" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" /><path d="M-70 6 Q0 -34 70 6" fill="none" stroke="#e2705a" strokeWidth={8} strokeLinecap="round" />{[-1, 1].map((l) => <path key={l} transform={`scale(${l} 1)`} d="M28 -14 Q50 -90 108 -104 Q80 -66 72 0 Z" fill="#d8392b" {...J} />)}</g>;
/** capa vermelha solta; origem = gola */
export const Capa4: React.FC<{ a: number }> = ({ a }) => <path d={`M-60 0 Q0 26 60 0 L104 ${150 + 10 * s_(a * 6)} L66 130 L34 ${172 + 8 * s_(a * 6 + 1)} L0 138 L-34 ${172 + 8 * s_(a * 6 + 2)} L-66 130 L-104 ${150 + 10 * s_(a * 6 + 3)} Z`} fill="#c8392b" {...J} />;
/** CAIXA "ARMAS": base em (0,0), 440×230. `tras` desenha o fundo aberto; `frente` a parede com o nome */
export const CaixaArmas4: React.FC<{ parte: "tras" | "frente" }> = ({ parte }) => parte === "tras"
  ? <g><ellipse cy={6} rx={260} ry={22} fill={L} opacity={0.15} /><path d="M-210 -230 L210 -230 L170 -290 L-170 -290 Z" fill="#8a5631" {...J} strokeWidth={6} /></g>
  : <g><path d="M-220 -230 L220 -230 L206 0 L-206 0 Z" fill="#c99a5c" {...J} strokeWidth={7} /><path d="M-220 -230 L-290 -190 L-216 -164 Z M220 -230 L290 -190 L216 -164 Z" fill="#dcb277" {...J} strokeWidth={6} /><text y={-66} fontFamily={FONTE.titulo} fontSize={120} fill="#c8392b" textAnchor="middle">ARMAS</text></g>;
/** cruz VAZIA de longe, com luz. Base em (0,0), ~190 de altura */
export const CruzLonge4: React.FC<{ a: number }> = ({ a }) => <g><ellipse cy={-130} rx={190} ry={190} fill="#fff3bf" opacity={0.9 + 0.08 * s_(a * 4)} filter="url(#bri2)" />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -96 L-6 -178 L6 -178 Z" fill="#f6d27a" opacity={0.75} transform={`translate(0 -130) rotate(${i * 36 + a * 8}) translate(0 -4)`} />)}<path d="M-11 0 L-11 -196 L11 -196 L11 0 Z M-64 -158 L64 -158 L64 -136 L-64 -136 Z" fill="#9a6a44" {...J} /></g>;
/** CORREDOR claro com cela (grade vai por cima: `Grade4`). Chão em y≈940 */
export const Corredor4: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#fbeccb" />
  {Array.from({ length: 8 }, (_, r) => Array.from({ length: 10 }, (_, c) => <rect key={`${r}-${c}`} x={-160 + c * 240 + (r % 2) * 120} y={-20 + r * 118} width={224} height={104} rx={18} fill="none" stroke="#e2c690" strokeWidth={5} />))}
  {[230, 1800].map((x) => <g key={x}><path d={`M${x - 90} 500 L${x - 90} 320 Q${x - 90} 230 ${x} 230 Q${x + 90} 230 ${x + 90} 320 L${x + 90} 500 Z`} fill="#a9d6ea" {...J} strokeWidth={8} /><path d={`M${x} 232 L${x} 500 M${x - 90} 370 L${x + 90} 370`} stroke={L} strokeWidth={6} /><path d={`M${x - 90} 500 L${x - 190} 900 L${x + 130} 900 L${x + 90} 500 Z`} fill="#fff6c8" opacity={0.55 + 0.05 * s_(a * 2)} /></g>)}
  <path d="M760 940 L760 300 Q760 150 1200 150 Q1640 150 1640 300 L1640 940 Z" fill="#e6cfa4" {...J} strokeWidth={9} />
  <rect x={-200} y={940} width={2400} height={400} fill="#d9b98c" /><path d="M-200 940 L2200 940 M-200 1030 L2200 1030" stroke={L} strokeWidth={5} opacity={0.5} />
</g>;
export const Grade4: React.FC<{ treme?: number }> = ({ treme = 0 }) => <g transform={`translate(${treme} 0)`}>{[840, 940, 1040, 1360, 1460, 1560].map((x) => <g key={x}><path d={`M${x} 180 L${x} 940`} stroke={L} strokeWidth={28} strokeLinecap="round" /><path d={`M${x} 180 L${x} 940`} stroke="#aab6bd" strokeWidth={16} strokeLinecap="round" /></g>)}{[300, 860].map((y) => <g key={y}><path d={`M780 ${y} L1620 ${y}`} stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={`M780 ${y} L1620 ${y}`} stroke="#8fa0a8" strokeWidth={20} strokeLinecap="round" /></g>)}</g>;
/** caneca de lata; origem = mão */
export const Caneca4: React.FC = () => <g><path d="M28 -34 q46 2 36 34 q-8 24 -38 20" fill="none" stroke={L} strokeWidth={20} /><path d="M28 -34 q46 2 36 34 q-8 24 -38 20" fill="none" stroke="#aab6bd" strokeWidth={9} /><path d="M-36 -58 L36 -58 L30 34 L-30 34 Z" fill="#c3ced3" {...J} strokeWidth={6} /><path d="M-32 -30 L32 -30" stroke="#8fa0a8" strokeWidth={9} /></g>;
/** riscos de BARULHO (arcos) saindo de um ponto; k 0..1 = força */
export const Barulho4: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 90 }) => k < 0.05 ? null : <g transform={`translate(${x} ${y})`} opacity={Math.min(1, k * 1.5)} fill="none" strokeLinecap="round">{[-150, -90, -30, 40, 140].map((g) => <g key={g} transform={`rotate(${g})`}>{[0, 1].map((i) => <path key={i} d={`M${r + i * 44 + (1 - k) * 60} -30 q22 30 0 60`} stroke={i ? "#e2705a" : L} strokeWidth={10} />)}</g>)}</g>;
