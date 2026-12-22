// Ep. 26 — peças da PARTE 5 ("como é lá"): parede do bilhete, placa de estrada, maquete de Jerusalém, altar, as duas cartas e os três cartões de coisas boas.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2 } from "../../estilo/v2/pessoa2";
import { Arvore2, Flores2, Nuvem2, Pedra2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Braco7 } from "../25-quem-ja-morreu/elenco7";
import { Ov, Ps } from "./comum";
import { Bolo, ChamaPapel, Mae, Mesa, Vo, Xicara } from "./kit26";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ atrás da cortina
export const ParedeTijolo: React.FC = () => <g filter="url(#t2)">
  <rect x={60} y={50} width={1800} height={802} fill="#f6e3c2" />
  {Array.from({ length: 11 }, (_, r) => Array.from({ length: 11 }, (_, i) => <rect key={`${r}-${i}`} x={60 + i * 176 - (r % 2) * 88} y={66 + r * 72} width={164} height={60} rx={8} fill={["#eeb48a", "#f2c096", "#e9ab80"][(r * 5 + i * 3) % 3]} stroke={L} strokeWidth={3} />))}
</g>;
/** bilhete: frente = texto; verso = em branco. Origem no centro (760x380) */
export const Bilhete: React.FC<{ vira: number }> = ({ vira }) => {
  const sx = Math.max(0.03, Math.abs(Math.cos(Math.PI * vira))), frente = vira > 0.5;
  return <g transform={`scale(${sx} 1)`}>
    <path d="M-382 -190 L378 -198 L386 188 L-376 198 Z" fill={frente ? "#fffaf0" : "#f7edd4"} {...J} strokeWidth={7} />
    <path d="M-60 -222 L66 -218 L62 -170 L-64 -174 Z" fill="#f7d98a" opacity={0.92} stroke={L} strokeWidth={3} />
    {frente ? <g fontFamily={FONTE.titulo} textAnchor="middle"><text y={-34} fontSize={104} fill={L}>PERGUNTA PRA</text><text y={140} fontSize={190} fill="#c8392b">JESUS</text></g>
      : <path d="M-290 -90 L280 -96 M-290 -10 L290 -16 M-290 70 L200 66" stroke="#d9c39a" strokeWidth={9} strokeLinecap="round" />}
  </g>;
};

// ------------------------------------------------------------------ placa de estrada
export const PlacaCuidado: React.FC = () => <g>
  <path d="M-18 0 L-18 -330 L18 -330 L18 0 Z" fill="#c98a4e" {...J} />
  <path d="M-200 -520 L200 -528 L206 -310 L-196 -304 Z" fill="#f7c93f" {...J} strokeWidth={9} />
  <path d="M-176 -500 L178 -506 L182 -328 L-174 -324 Z" fill="none" stroke={L} strokeWidth={5} />
  <path d="M0 -486 L40 -420 L-40 -420 Z" fill="#fffaf0" {...J} strokeWidth={6} /><path d="M0 -466 L0 -444" stroke={L} strokeWidth={9} strokeLinecap="round" /><circle cy={-431} r={4.5} fill={L} />
  <text y={-340} fontFamily={FONTE.titulo} fontSize={82} fill={L} textAnchor="middle">CUIDADO</text>
</g>;

// ------------------------------------------------------------------ mapa/maquete visto de cima
const casinha = (x: number, y: number, i: number) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 37) % 14 - 7})`}><rect x={-24} y={-20} width={48} height={40} fill="#f7ead0" stroke={L} strokeWidth={3} /><rect x={-24} y={-20} width={48} height={14} fill={i % 3 ? "#d98e5c" : "#c9a06a"} stroke={L} strokeWidth={3} /></g>;
const MURO = "M780 260 L1000 225 L1230 270 L1260 450 L1180 610 L960 650 L790 580 L745 420 Z";
export const Maquete: React.FC<{ a: number; geena: number }> = ({ a, geena }) => <g>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#c99a68" />
  {[-60, 120, 320, 540, 760, 980].map((y) => <path key={y} d={`M-300 ${y} Q600 ${y + 26} 2220 ${y - 8}`} fill="none" stroke="#a87b4c" strokeWidth={5} opacity={0.6} />)}
  <g filter="url(#t2)">
    <path d="M170 90 L1760 70 L1790 1010 L150 1030 Z" fill="#f5e6bc" {...J} strokeWidth={7} />
    {[[380, 560, 190, 250], [1530, 330, 190, 170], [1020, 940, 300, 90]].map(([x, y, rx, ry], i) => <g key={i} fill="none" stroke="#b9955c" strokeWidth={4}>{[1, 0.68, 0.36].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} fill={k === 1 ? "#ead9a4" : "none"} />)}</g>)}
    {/* vale do Cedrom (leste, fino) e o vale de Hinom (oeste e sul) */}
    <path d="M1340 110 Q1290 420 1390 640 Q1420 740 1330 830" fill="none" stroke="#d9bd85" strokeWidth={54} strokeLinecap="round" />
    <path d="M620 150 Q660 330 620 520 Q600 760 830 780 Q1080 800 1330 830" fill="none" stroke={L} strokeWidth={136} strokeLinecap="round" />
    <path d="M620 150 Q660 330 620 520 Q600 760 830 780 Q1080 800 1330 830" fill="none" stroke="#d8a866" strokeWidth={126} strokeLinecap="round" />
    <path d="M620 150 Q660 330 620 520 Q600 760 830 780 Q1080 800 1330 830" fill="none" stroke="#c48d50" strokeWidth={56} strokeLinecap="round" />
    {geena > 0 && <path d="M620 150 Q660 330 620 520 Q600 760 830 780 Q1080 800 1330 830" fill="none" stroke="#e0533c" strokeWidth={14} strokeDasharray="30 24" strokeDashoffset={-a * 60} strokeLinecap="round" opacity={geena} />}
    <path d={MURO} fill="#ecd9a8" stroke={L} strokeWidth={42} strokeLinejoin="round" /><path d={MURO} fill="none" stroke="#fbefd2" strokeWidth={28} strokeLinejoin="round" /><path d={MURO} fill="none" stroke={L} strokeWidth={3} strokeDasharray="4 26" />
    {[[780, 260], [1000, 225], [1230, 270], [1260, 450], [1180, 610], [960, 650], [790, 580], [745, 420]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30} fill="#fbefd2" {...J} /><circle cx={x} cy={y} r={11} fill="#d98e5c" stroke={L} strokeWidth={3} /></g>)}
    {[[850, 330], [930, 310], [850, 420], [930, 390], [1010, 460], [860, 510], [940, 540], [1040, 560], [1120, 530], [1150, 440], [1010, 370]].map(([x, y], i) => casinha(x, y, i))}
    <g transform="translate(1115 325)"><rect x={-66} y={-48} width={132} height={96} fill="#fbefd2" {...J} /><rect x={-32} y={-28} width={64} height={56} fill="#f2c94c" {...J} /></g>
    {[[300, 250], [360, 300], [420, 240], [470, 820], [540, 900], [1540, 720], [1620, 780], [1480, 850], [760, 920]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={26} fill="#9dbb7c" {...J} strokeWidth={3.4} /><path d="M-10 -4 q8 -10 18 -2" fill="none" stroke={L} strokeWidth={3} opacity={0.5} /></g>)}
    <g transform="translate(1660 900)"><circle r={62} fill="#fffaf0" {...J} /><path d="M0 -50 L16 0 L0 12 L-16 0 Z" fill="#d8604a" {...J} /><path d="M0 50 L16 0 L0 12 L-16 0 Z" fill="#e8d8b0" {...J} /></g>
  </g>
</g>;
/** alfinete vermelho (ponta em 0,0) */
export const Alfinete: React.FC = () => <g><ellipse rx={30} ry={9} fill={L} opacity={0.2} /><path d="M0 0 L-7 -80 L7 -80 Z" fill="#c3ced3" {...J} strokeWidth={4} /><circle cy={-126} r={56} fill="#e0392b" {...J} strokeWidth={6} /><ellipse cx={-18} cy={-146} rx={14} ry={20} fill="#fff" opacity={0.6} /></g>;

/** mochila de turista (atrás da ovelha) */
export const Mochila: React.FC = () => <g>
  <rect x={-64} y={-90} width={128} height={172} rx={38} fill="#e2705a" {...J} strokeWidth={6} />
  <rect x={-46} y={0} width={92} height={60} rx={18} fill="#f0946e" {...J} />
  <rect x={-74} y={-124} width={148} height={46} rx={22} fill="#8fb0a6" {...J} /><path d="M-30 -124 L-30 -78 M30 -124 L30 -78" stroke={L} strokeWidth={5} />
</g>;
export const AlcasCamera: React.FC = () => <g>
  {[-1, 1].map((l) => <path key={l} d={`M${l * 52} -128 Q${l * 44} -90 ${l * 56} -52`} fill="none" stroke="#a9452f" strokeWidth={13} strokeLinecap="round" />)}
  <path d="M-32 -128 L-14 -80 M32 -128 L14 -80" stroke={L} strokeWidth={4} fill="none" />
  <rect x={-30} y={-86} width={60} height={40} rx={8} fill="#5f8fb0" {...J} strokeWidth={4} /><circle cy={-66} r={13} fill="#dcecf2" {...J} strokeWidth={4} />
</g>;

// ------------------------------------------------------------------ memória sóbria
/** altar antigo de pedras, rachado e vazio. Base em (0,0) */
export const Altar: React.FC = () => <g>
  <ellipse cy={6} rx={330} ry={30} fill={L} opacity={0.14} />
  {[[-270, -110, 190, 112], [-76, -106, 170, 108], [98, -112, 176, 114], [-230, -214, 215, 106], [-10, -210, 236, 100]].map(([x, y, w, h], i) => <path key={i} d={`M${x + 14} ${y} L${x + w - 10} ${y + 6} Q${x + w + 8} ${y + h / 2} ${x + w - 4} ${y + h} L${x + 6} ${y + h - 4} Q${x - 10} ${y + h / 2} ${x + 14} ${y} Z`} fill={i % 2 ? "#cfc3a8" : "#bdb197"} {...J} strokeWidth={5} />)}
  <path d="M-262 -268 L-30 -280 L-40 -226 L-12 -214 L-250 -210 Z M-6 -282 L258 -262 L250 -204 L14 -212 L-6 -232 Z" fill="#dacfb4" {...J} strokeWidth={5} />
  <path d="M-30 -280 L-44 -226 L2 -190 L-26 -146 L14 -108 L-4 -60" fill="none" stroke={L} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-200 -168 l40 14 M120 -60 l34 -16 M160 -168 l-30 20 M-150 -50 l44 6" stroke={L} strokeWidth={3} opacity={0.5} strokeLinecap="round" />
  <path d="M-252 -212 q22 30 44 4 q14 26 30 2 M150 -110 q20 24 40 2" fill="#9dab74" stroke={L} strokeWidth={3} />
</g>;
/** cavalinho de madeira com rodinhas, caído de lado. */
export const Brinquedo: React.FC<{ a: number }> = ({ a }) => <g>
  <ellipse cy={6} rx={130} ry={16} fill={L} opacity={0.18} />
  <g transform="translate(0 -38) rotate(13)">
    <path d="M-90 -6 L84 -10 L86 16 L-88 20 Z" fill="#a86b3c" {...J} />
    <path d="M-58 -8 L-62 -52 Q-20 -76 32 -60 L48 -112 L68 -128 L76 -108 L102 -94 L92 -74 L68 -78 L54 -10 L32 -10 L28 -36 L-30 -34 L-36 -8 Z" fill="#d59d66" {...J} strokeWidth={5} />
    <path d="M42 -104 q-22 12 -18 40" fill="none" stroke="#8b5a35" strokeWidth={10} strokeLinecap="round" /><circle cx={74} cy={-102} r={4} fill={L} />
    {[-62, 58].map((x, i) => <g key={x} transform={`translate(${x} 24) rotate(${i ? a * 34 : 20})`}><circle r={24} fill="#c8503f" {...J} /><path d="M-18 0 L18 0 M0 -18 L0 18" stroke={L} strokeWidth={4} /><circle r={5} fill="#f2c94c" /></g>)}
  </g>
</g>;
/** Jeremias de costas, cabeça baixa, cotovelo dobrado (mão no peito). Pés em (0,0), altura ≈ 372 */
export const JeremiasCostas: React.FC<{ a: number }> = ({ a }) => <g>
  <ellipse cy={3} rx={104} ry={13} fill={L} opacity={0.15} />
  {[-28, 28].map((x) => <ellipse key={x} cx={x} cy={-9} rx={19} ry={11} fill={PELE.escura} {...J} strokeWidth={4} />)}
  <path d="M-44 -240 C-62 -180 -70 -80 -74 -20 Q0 -4 74 -20 C70 -80 62 -180 44 -240 Z" fill="#9fb681" {...J} />
  <path d="M46 -228 C92 -206 112 -172 100 -150 C86 -132 62 -142 46 -156 L52 -176 C68 -168 78 -168 80 -176 C74 -192 62 -202 46 -208 Z" fill="#9fb681" {...J} />
  <path d={`M-52 -240 C-24 -258 24 -258 52 -240 C66 -180 ${78 + 6 * s_(a * 2)} -100 ${88 + 10 * s_(a * 2.4)} -34 C40 -52 -30 -20 ${-92 + 8 * s_(a * 2.1)} -36 C-78 -110 -68 -184 -52 -240 Z`} fill="#8d6a4a" {...J} />
  <path d="M-24 -208 C-30 -150 -38 -100 -46 -50 M16 -204 C20 -150 28 -102 36 -54" fill="none" stroke={L} strokeWidth={2.8} opacity={0.45} />
  <g transform="rotate(7 0 -250)">
    <path d="M-52 -300 C-56 -262 -40 -238 0 -238 C40 -238 56 -262 52 -300 Z" fill="#3a2a22" {...J} />
    <path d="M-62 -292 C-78 -350 -42 -380 0 -380 C42 -380 78 -350 62 -292 C40 -276 -40 -276 -62 -292 Z" fill="#f3e6c8" {...J} />
    <path d="M-64 -320 C-30 -342 24 -344 62 -326 M-58 -344 C-24 -364 20 -366 50 -352" fill="none" stroke={L} strokeWidth={3} opacity={0.55} />
    <path d="M-20 -282 C-26 -250 -22 -230 -14 -218 L8 -222 C6 -244 8 -262 16 -280 Z" fill="#e8d8b4" {...J} strokeWidth={4} />
  </g>
</g>;

// ------------------------------------------------------------------ as duas cartas (fogo / escuridão). Centro (0,0), 540x640
export const CartaFF: React.FC<{ a: number; vira: number; escura?: boolean }> = ({ a, vira, escura }) => {
  const sx = Math.max(0.03, Math.abs(Math.cos(Math.PI * vira))), frente = vira > 0.5;
  return <g transform={`scale(${sx * (1 + 0.07 * s_(Math.PI * vira))} ${1 + 0.07 * s_(Math.PI * vira)})`}>
    <rect x={-270} y={-320} width={540} height={640} rx={36} fill="#fffaf0" {...J} strokeWidth={8} />
    {!frente ? <g><rect x={-236} y={-286} width={472} height={572} rx={22} fill={escura ? "#e9b95a" : "#e98a55"} {...J} /><path d="M0 -180 L130 0 L0 180 L-130 0 Z" fill="#fff1c4" {...J} /><text y={60} fontFamily={FONTE.titulo} fontSize={170} fill={L} textAnchor="middle">?</text></g>
      : !escura ? <g><rect x={-236} y={-286} width={472} height={572} rx={22} fill="#fde3a4" {...J} />
        <g transform="translate(-105 210)"><ChamaPapel a={a} seed={2} s={1.35} palito={false} /></g><g transform="translate(108 214)"><ChamaPapel a={a} seed={4} s={1.15} palito={false} /></g><g transform="translate(0 232)"><ChamaPapel a={a} s={2} palito={false} /></g></g>
        : <g><rect x={-236} y={-286} width={472} height={572} rx={22} fill="#34406a" {...J} />
          {[[-150, -200], [130, -230], [170, -80], [-180, -40], [-90, -130]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 14} L${x + 5} ${y - 5} L${x + 14} ${y} L${x + 5} ${y + 5} L${x} ${y + 14} L${x - 5} ${y + 5} L${x - 14} ${y} L${x - 5} ${y - 5} Z`} fill="#8791b8" />)}
          <path d="M-110 150 Q0 190 110 150 L100 182 Q0 214 -100 182 Z" fill="#c9a06a" {...J} /><path d="M108 156 q56 -6 40 -46 q-8 -14 -26 -2" fill="none" stroke="#c9a06a" strokeWidth={14} strokeLinecap="round" />
          <path d="M-42 -60 L42 -60 L42 160 Q0 172 -42 160 Z" fill="#f3ead2" {...J} /><path d="M-42 -60 q14 34 22 6 q10 26 20 2 M42 -20 q-12 4 -10 40" fill="none" stroke={L} strokeWidth={3.4} />
          <path d="M0 -60 q4 -18 -4 -30" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" />
          <path d={`M-4 -104 q${26 * s_(a * 2)} -34 0 -62 q${-30 * s_(a * 2)} -30 6 -60`} fill="none" stroke="#b9c0d8" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
        </g>}
  </g>;
};

// ------------------------------------------------------------------ três cartões de coisas boas (560x640, centro 0,0; chão y=270)
const CoracaoP: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C-34 -8 -26 -36 -8 -30 C-2 -28 0 -22 0 -18 C0 -22 2 -28 8 -30 C26 -36 34 -8 0 14 Z" fill="#e2453a" stroke={L} strokeWidth={4} />;
const FundoCampo: React.FC<{ ceu: string; chao: string }> = ({ ceu, chao }) => <><rect x={-280} y={-320} width={560} height={640} fill={ceu} /><path d="M-300 130 Q-100 40 80 120 T300 90 L300 340 L-300 340 Z" fill="#c9dcae" {...J} /><path d="M-300 210 Q0 150 300 220 L300 340 L-300 340 Z" fill={chao} {...J} /></>;
const Abraco5: React.FC<{ a: number }> = ({ a }) => <g>
  <FundoCampo ceu="#fde6b8" chao="#a9c77f" /><Sol2 x={-190} y={-220} r={44} /><Flores2 pts={[[-220, 292], [228, 280], [190, 306]]} />
  <g transform={`rotate(${1.6 * s_(a * 2.6)} 0 270)`}>
    <Mae id="p5mae" a={a} x={88} y={300} s={1.66} expr="olhos-fechados" incl={-14} rot={-4} maoE={[-30, -130]} maoD={[58, -126]} semAvental />
    <Ov id="p5abo" a={a} x={-62} y={290} s={1.46} rot={6} expr="ri" incl={8} vira={0.3} maoE={[-22, -82]} maoD={[90, -116]} />
    <Braco7 de={[96, 50]} ate={[-108, 164]} lado={-1} cor="#e0a24e" pele={PELE.media} s={1.45} curva={0.18} />
  </g>
  {[0, 1, 2].map((i) => { const p = (a * 0.55 + i / 3) % 1; return <g key={i} opacity={1 - Math.max(0, p - 0.7) / 0.3}><CoracaoP x={[-190, 190, -130][i] + 14 * s_(a * 3 + i)} y={20 - p * 250} s={0.9 + p * 0.6} /></g>; })}
</g>;
const Risada5: React.FC<{ a: number }> = ({ a }) => {
  const b = (f: number) => 11 * Math.abs(s_(a * 9 + f));
  return <g>
    <rect x={-280} y={-320} width={560} height={640} fill="#fbe8bf" />
    <g><rect x={-90} y={-270} width={180} height={150} rx={8} fill="#a9d6ea" {...J} strokeWidth={7} /><circle cx={40} cy={-226} r={24} fill="#fbe2a0" stroke={L} strokeWidth={3} /><path d="M-86 -150 Q0 -200 86 -150 L86 -124 L-86 -124 Z" fill="#a9c77f" /></g>
    <Ps id="p5ri1" a={a} x={-178} y={280 - b(0)} s={1.22} tunica="#5f8fb0" faixa={null} cabeloTipo="curto" cabelo="#2f2018" barba="curta" expr="sorri" incl={-10} maoE={[-84, -190]} maoD={[62, -130]} />
    <Vo id="p5ri2" a={a} x={178} y={286 - b(1.4)} s={1.22} incl={11} maoE={[-62, -130]} maoD={[86, -196]} />
    <Ov id="p5ri3" a={a} x={0} y={262 - b(2.6)} s={1.42} expr="ri" incl={7 * s_(a * 6)} maoE={[-96, -130]} maoD={[96, -130]} />
    <Mesa x0={-270} x1={270} y0={128} alt={92} />
    <g transform="translate(-6 128) scale(0.62)"><Bolo /></g><g transform="translate(-170 132) scale(0.7)"><Xicara a={a} /></g><g transform="translate(172 132) scale(0.7)"><Xicara a={a} cor="#e8a24a" /></g>
    {[[-200, -190, -14], [190, -200, 12], [150, -96, -8]].map(([x, y, r], i) => <text key={i} x={x} y={y - b(i) * 2} transform={`rotate(${r} ${x} ${y})`} fontFamily={FONTE.titulo} fontSize={66} fill="#c8503f" stroke="#fffaf0" strokeWidth={10} paintOrder="stroke" textAnchor="middle">HA!</text>)}
  </g>;
};
const Paz5: React.FC<{ a: number }> = ({ a }) => {
  const bal = 3 * s_(a * 2.1);
  return <g>
    <rect x={-280} y={-320} width={560} height={640} fill="#cfe8ee" /><Sol2 x={90} y={-200} r={46} /><Nuvem2 x={-80} y={-130 + 4 * s_(a)} s={0.7} />
    <path d="M-300 70 Q-90 -10 90 60 T300 40 L300 340 L-300 340 Z" fill="#c9dcae" {...J} />
    <path d="M-300 130 Q0 100 300 140 L300 214 Q0 180 -300 210 Z" fill="#9fcbe0" {...J} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-190 + i * 150 + 20 * s_(a * 1.6 + i)} ${150 + (i % 2) * 22} q22 -10 44 0`} fill="none" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" />)}
    <path d="M-300 214 Q0 184 300 218 L300 340 L-300 340 Z" fill="#a9c77f" {...J} />
    <Arvore2 x={-240} y={262} s={1.05} seed={5} /><Arvore2 x={240} y={262} s={1.05} seed={9} />
    <g transform={`rotate(${bal} 0 -60)`}>
      <path d="M-222 -8 L-160 58 M222 -8 L160 58" stroke={L} strokeWidth={7} fill="none" />
      <path d="M-168 52 Q0 116 168 52 Q100 190 0 194 Q-100 190 -168 52 Z" fill="#c9a04a" {...J} />
      <g transform="translate(96 126) rotate(-72) scale(0.98)"><Ov id="p5paz" a={a} x={0} y={0} expr="reza" maoE={[-22, -96]} maoD={[22, -96]} /></g>
      <path d="M-168 52 Q-100 150 -10 144 Q90 136 168 52 Q130 204 0 210 Q-130 204 -168 52 Z" fill="#e8836a" {...J} />
      <path d="M-110 138 Q-50 172 0 176 M20 174 Q90 160 122 122" stroke="#fbeed4" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
    {[0, 1, 2].map((i) => { const t = (a * 0.45 + i / 3) % 1; return <text key={i} x={-90 - t * 70} y={20 - t * 160} fontFamily={FONTE.titulo} fontSize={50 + t * 40} fill="#4f7397" opacity={1 - Math.max(0, t - 0.7) / 0.3}>z</text>; })}
    <Tufos pts={[[-120, 296], [130, 300]]} /><Flores2 pts={[[-190, 300], [40, 306], [200, 296]]} /><Pedra2 x={90} y={290} s={0.7} />
  </g>;
};
/** cartão = foto viva com moldura branca. id único por uso */
export const Cartao: React.FC<{ a: number; n: 0 | 1 | 2; id: string }> = ({ a, n, id }) => <g>
  <rect x={-304} y={-344} width={608} height={688} rx={30} fill="#fffaf0" {...J} strokeWidth={7} />
  <clipPath id={`p5c${id}`}><rect x={-280} y={-320} width={560} height={640} rx={16} /></clipPath>
  <g clipPath={`url(#p5c${id})`}>{n === 0 ? <Abraco5 a={a} /> : n === 1 ? <Risada5 a={a} /> : <Paz5 a={a} />}</g>
  <rect x={-280} y={-320} width={560} height={640} rx={16} fill="none" stroke={L} strokeWidth={5} />
</g>;

/** pergaminho e pena de Paulo */
export const PenaEscrita: React.FC = () => <g><path d="M0 0 C6 -40 30 -100 96 -160 C108 -108 80 -54 26 -26 Z" fill="#fffaf0" {...J} /><path d="M0 0 C24 -48 56 -100 92 -152" fill="none" stroke={L} strokeWidth={3} /></g>;
export const Vela: React.FC = () => <g><path d="M-34 0 L34 0 L28 -20 L-28 -20 Z" fill="#c98a4e" {...J} /><path d="M-15 -20 L-15 -92 L15 -92 L15 -20 Z" fill="#fbf1d6" {...J} /><path d="M0 -92 q-20 -22 0 -52 q20 30 0 52 z" fill="#fbd064" {...J} strokeWidth={3.4} /></g>;
export const Pessoa = Pessoa2;
