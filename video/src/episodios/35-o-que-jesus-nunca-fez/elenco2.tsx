// Ep. 35 — peças da PARTE 2 (item 1, Bartimeu): relógio, placa de estrada, Jerusalém ao longe, braços em primeiro plano, ônibus, fila, pia e senha rasgada.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Senha35 } from "./kit35";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const c01 = (x: number) => Math.max(0, Math.min(1, x));

/** relógio gigante, centro na origem, raio 320; `ang` = giro do ponteiro grande em graus */
export const Relogio2: React.FC<{ ang: number }> = ({ ang }) => <g>
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 190} -285) rotate(${l * 34})`}><path d="M-96 30 Q-92 -76 0 -78 Q92 -76 96 30 Z" fill="#f2c94c" {...J} strokeWidth={8} /></g>)}
  <circle r={320} fill="#e2705a" {...J} strokeWidth={10} /><circle r={272} fill="#fffaf0" {...J} strokeWidth={8} />
  {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -250 L0 -212" stroke={L} strokeWidth={i % 3 ? 10 : 20} strokeLinecap="round" />)}
  <path transform={`rotate(${ang / 12 - 60})`} d="M0 0 L0 -130" stroke={L} strokeWidth={28} strokeLinecap="round" /><path transform={`rotate(${ang + 60})`} d="M0 0 L0 -204" stroke="#c8392b" strokeWidth={18} strokeLinecap="round" /><circle r={26} fill="#f2c94c" {...J} />
</g>;

/** placa de estrada, base do poste em (0,0), tábua a y=-620, seta pra direita */
export const PlacaEstrada2: React.FC = () => <g>
  <path d="M-24 0 L-20 -640 L20 -640 L24 0 Z" fill="#a86b3c" {...J} strokeWidth={7} />
  <path d="M-260 -700 L210 -706 L310 -610 L212 -516 L-258 -510 Z" fill="#f0cf8e" {...J} strokeWidth={9} />
  <text x={-4} y={-580} fontFamily={FONTE.titulo} fontSize={100} fill={L} textAnchor="middle">JERUSALÉM</text>
  {[-226, 190].map((x) => <circle key={x} cx={x} cy={-672} r={9} fill={L} />)}
</g>;

/** Jerusalém ao longe (tela cheia): cidade dourada no alto do monte e a estrada que sobe até lá */
export const Jerusalem2: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-400} y={-300} width={2800} height={1700} fill="#c4e2ee" />
  <ellipse cx={1420} cy={380} rx={520} ry={360} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />
  <path d={`M${420 + 14 * s_(a * 0.6)} 260 q30 -44 80 -18 q50 -34 74 16 q46 0 40 34 l-206 0 q-26 -10 12 -32 Z`} fill="#fffdf6" {...J} />
  <path d="M500 900 Q1000 640 1180 560 Q1420 470 1680 560 Q1900 660 2400 700 L2400 900 Z" fill="#b9cf98" {...J} />
  <g transform="translate(1430 540)">
    <path d="M-270 40 L-270 -76 L-230 -76 L-230 -52 L-190 -52 L-190 -76 L190 -76 L190 -52 L230 -52 L230 -76 L270 -76 L270 40 Z" fill="#f0dcae" {...J} />
    {[[-200, 110], [-112, 150], [160, 120], [222, 90]].map(([x, h]) => <g key={x}><path d={`M${x - 38} -74 L${x - 38} ${-h - 60} L${x + 38} ${-h - 60} L${x + 38} -74 Z`} fill="#fbeed4" {...J} /><path d={`M${x - 11} ${-h - 10} q11 -20 22 0 l0 24 l-22 0 Z`} fill="#8a6a48" /></g>)}
    <path d="M-60 -74 L-60 -234 L92 -234 L92 -74 Z" fill="#fffaf0" {...J} /><path d="M-74 -234 L-74 -266 L106 -266 L106 -234 Z" fill="#f2c94c" {...J} />{[-30, 16, 62].map((x) => <path key={x} d={`M${x} -92 L${x} -214`} stroke="#e0c48c" strokeWidth={16} strokeLinecap="round" />)}
  </g>
  <rect x={-400} y={780} width={2800} height={700} fill="#c9d8a0" /><path d="M-400 780 L2400 780" stroke={L} strokeWidth={5} />
  <path d="M1360 586 Q1180 700 1300 780 Q1500 900 1150 1400 L2000 1400 Q1900 940 1440 780 Q1300 700 1420 590 Z" fill="#ecd3a0" {...J} />
</g>;

/** braço com a mão aberta ("para!") entrando pela borda: (x,y) = centro da palma; `l` -1 vem da esquerda, 1 da direita */
export const BracoPare2: React.FC<{ x: number; y: number; l: number; cor: string; pele: string; s?: number }> = ({ x, y, l, cor, pele, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${l * s} ${s})`}>
  <path d="M40 -44 L1100 120 L1100 420 L30 74 Z" fill={cor} {...J} strokeWidth={8} />
  {[-48, -14, 20, 54].map((dx, i) => <path key={dx} d={`M${dx} -20 L${dx - 6} ${-118 - (i === 1 || i === 2 ? 22 : 0)}`} stroke={L} strokeWidth={40} strokeLinecap="round" />)}
  <path d="M40 30 Q96 4 104 -42" stroke={L} strokeWidth={42} strokeLinecap="round" fill="none" />
  {[-48, -14, 20, 54].map((dx, i) => <path key={dx} d={`M${dx} -20 L${dx - 6} ${-118 - (i === 1 || i === 2 ? 22 : 0)}`} stroke={pele} strokeWidth={28} strokeLinecap="round" />)}
  <path d="M40 30 Q96 4 104 -42" stroke={pele} strokeWidth={30} strokeLinecap="round" fill="none" />
  <path d="M-68 -30 Q0 -54 70 -30 Q84 40 46 76 Q0 92 -44 74 Q-74 36 -68 -30 Z" fill={pele} {...J} strokeWidth={7} />
</g>;

/** linhas de vento pra direita */
export const Vento2: React.FC<{ a: number; ys: number[]; x0: number }> = ({ a, ys, x0 }) => <g fill="none" stroke="#fffdf6" strokeWidth={14} strokeLinecap="round">{ys.map((y, i) => { const x = x0 + ((a * 1500 + i * 290) % 900); return <path key={y} d={`M${x} ${y} q90 -22 200 0`} opacity={0.9} />; })}</g>;

/** nuvenzinhas de poeira saindo de (0,0) */
export const Poeira2: React.FC<{ k: number; l?: number }> = ({ k, l = 1 }) => k <= 0 ? null : <g opacity={c01(1.5 - k)}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={l * (20 + i * 62) * (0.4 + c01(k))} cy={-16 - (i % 2) * 34 * c01(k)} r={(44 - i * 6) * (0.4 + c01(k))} fill="#fbf0d8" {...J} strokeWidth={4} />)}</g>;

/** ônibus por dentro (fundo). `a` move a rua pelas janelas */
export const Onibus2: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2600} height={1800} fill="#f6d27a" />
  {[0, 1, 2].map((i) => { const x = 90 + i * 620; return <g key={i}><clipPath id={`bus2${i}`}><rect x={x} y={250} width={540} height={420} rx={50} /></clipPath><g clipPath={`url(#bus2${i})`}><rect x={x} y={250} width={540} height={420} fill="#bfe0ec" />{[0, 1, 2, 3].map((n) => { const px = x + 640 - ((a * 420 + n * 230 + i * 80) % 900); return <path key={n} d={`M${px} 670 L${px} ${470 - (n % 2) * 60} L${px + 130} ${470 - (n % 2) * 60} L${px + 130} 670 Z`} fill={["#fbeed4", "#f6c9bb", "#d8ecc4", "#e6d3f0"][n]} {...J} />; })}</g><rect x={x} y={250} width={540} height={420} rx={50} fill="none" {...J} strokeWidth={12} /></g>; })}
  <path d="M-300 190 L2300 190" stroke={L} strokeWidth={34} /><path d="M-300 190 L2300 190" stroke="#cfd4da" strokeWidth={20} />
  <rect x={-300} y={760} width={2600} height={700} fill="#e0a45a" /><path d="M-300 760 L2300 760" stroke={L} strokeWidth={7} />
</g>;
/** encosto de banco, topo em (0,0) */
export const Banco2: React.FC = () => <g><path d="M-260 400 L-250 40 Q-246 0 -200 0 L200 0 Q246 0 250 40 L260 400 Z" fill="#4f7f96" {...J} strokeWidth={8} /><path d="M-190 44 L190 44" stroke="#7fb3c8" strokeWidth={18} strokeLinecap="round" /></g>;

/** fundo de mercado/loja e, na frente, o cordão da fila */
export const Loja2: React.FC = () => <g><rect x={-300} y={-300} width={2600} height={1800} fill="#d8ecc4" />{[300, 520].map((y) => <g key={y}><path d={`M-300 ${y} L2300 ${y}`} stroke="#a86b3c" strokeWidth={22} />{Array.from({ length: 18 }, (_, i) => <rect key={i} x={-60 + i * 118} y={y - 96 + (i % 3) * 16} width={70} height={86 - (i % 3) * 16} rx={14} fill={["#f6c9bb", "#fbe0a8", "#bfe0ec", "#e6d3f0"][(i + (y > 400 ? 1 : 0)) % 4]} {...J} strokeWidth={4} />)}</g>)}<rect x={-300} y={800} width={2600} height={700} fill="#ecd3a0" /><path d="M-300 800 L2300 800" stroke={L} strokeWidth={6} /></g>;
export const Cordao2: React.FC = () => <g>{[120, 760, 1500].map((x) => <g key={x}><path d={`M${x} 1110 L${x} 900`} stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={`M${x} 1110 L${x} 900`} stroke="#f2c94c" strokeWidth={20} strokeLinecap="round" /><circle cx={x} cy={894} r={28} fill="#f2c94c" {...J} strokeWidth={6} /></g>)}<path d="M120 912 Q440 1040 760 912 Q1130 1040 1500 912 Q1760 1030 2100 930" fill="none" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M120 912 Q440 1040 760 912 Q1130 1040 1500 912 Q1760 1030 2100 930" fill="none" stroke="#c8392b" strokeWidth={18} strokeLinecap="round" /></g>;

/** cozinha: fundo com azulejo e janela */
export const Cozinha2: React.FC = () => <g><rect x={-300} y={-300} width={2600} height={1800} fill="#fbeed4" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-200 + i * 160} 440 L${-200 + i * 160} 1100`} stroke="#ecd9b4" strokeWidth={7} />)}{[440, 600, 760].map((y) => <path key={y} d={`M-300 ${y} L2300 ${y}`} stroke="#ecd9b4" strokeWidth={7} />)}<rect x={90} y={300} width={400} height={340} rx={20} fill="#bfe0ec" {...J} strokeWidth={10} /><path d="M290 300 L290 640 M90 470 L490 470" stroke={L} strokeWidth={9} /></g>;
/** bancada da pia, tampo em y=960, cuba cheia de espuma em x */
export const Pia2: React.FC<{ a: number; x: number }> = ({ a, x }) => <g>
  <rect x={-300} y={960} width={2600} height={500} fill="#7fb3c8" {...J} strokeWidth={7} /><rect x={-300} y={940} width={2600} height={40} fill="#f3e0b8" {...J} strokeWidth={6} />
  <g transform={`translate(${x} 952)`}>{Array.from({ length: 13 }, (_, i) => <circle key={i} cx={-240 + i * 40} cy={(i % 2) * -16 + 3 * s_(a * 6 + i)} r={30 + (i % 3) * 8} fill="#fffdf6" {...J} strokeWidth={4} />)}</g>
</g>;
export const Prato2: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><circle r={52} fill="#fffaf0" {...J} /><circle r={30} fill="none" stroke="#7fb3c8" strokeWidth={8} /></g>;
export const Bolhas2: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <g>{[0, 1, 2, 3, 4, 5].map((i) => { const p = (a * 0.55 + i / 6) % 1; return <g key={i} transform={`translate(${x + (i - 2.5) * 90 + 24 * s_(a * 3 + i)} ${y - 420 * p})`} opacity={1 - p * p}><circle r={14 + (i % 3) * 9} fill="#eaf6fa" {...J} strokeWidth={4} /><circle cx={-5} cy={-6} r={4} fill="#fff" /></g>; })}</g>;

/** senha que rasga em duas; topo em (0,0). `k` 0..1 */
export const SenhaRasga2: React.FC<{ k: number; s?: number }> = ({ k, s = 1 }) => k <= 0 ? <Senha35 s={s} /> : <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 140 * c01(k)} ${-70 * c01(k)}) rotate(${l * 24 * c01(k)} 0 ${140 * s})`}><clipPath id={`sr2${l > 0 ? "d" : "e"}`}><path d={l < 0 ? "M-160 -20 L6 -20 L-16 60 L14 130 L-14 200 L6 300 L-160 300 Z" : "M160 -20 L6 -20 L-16 60 L14 130 L-14 200 L6 300 L160 300 Z"} transform={`scale(${s})`} /></clipPath><g clipPath={`url(#sr2${l > 0 ? "d" : "e"})`}><Senha35 s={s} /></g></g>)}</g>;
