// Ep. 31 — PARTE 7: peças do final (sala/cozinha de dia, carimbo, telefone grande com a conversa, balão de pensamento).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Sol2, Nuvem2 } from "../../estilo/v2/cenario2";
import { J27 } from "./kit31";

const L = M.linha, s_ = Math.sin;

export const Coracao7: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 40 C-62 2 -50 -46 -24 -46 C-9 -46 0 -34 0 -24 C0 -34 9 -46 24 -46 C50 -46 62 2 0 40 Z" fill="#e2574a" {...J27} strokeWidth={6} /></g>;

/** interior de dia: parede listrada, janela com sol, chão de madeira; `cozinha` troca os enfeites */
export const Sala7: React.FC<{ a: number; cozinha?: boolean }> = ({ a, cozinha }) => <g>
  <rect x={-200} y={-200} width={2400} height={1500} fill={cozinha ? "#dcead8" : "#fbe6c0"} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 860`} stroke={cozinha ? "#cbdfc6" : "#f5d8a0"} strokeWidth={30} />)}
  <g filter="url(#t2)">
    <g transform="translate(330 300)"><rect x={-200} y={-200} width={400} height={400} rx={18} fill="#bfe3ef" {...J27} strokeWidth={10} /><Sol2 x={70} y={-80} r={48} /><Nuvem2 x={-70 + 14 * s_(a * 0.6)} y={20} s={0.5} /><path d="M0 -200 L0 200 M-200 0 L200 0" stroke={L} strokeWidth={9} /><path d="M-230 214 L230 214" stroke="#c98f5a" strokeWidth={26} strokeLinecap="round" /></g>
    {cozinha ? <g transform="translate(330 660)"><path d="M-240 0 L240 0" stroke="#a9713f" strokeWidth={22} strokeLinecap="round" />{[-170, -50, 70].map((x, i) => <g key={x} transform={`translate(${x} -48)`}><path d="M-34 -30 L34 -30 L28 36 L-28 36 Z" fill={["#e2705a", "#e0a53a", "#6f93b8"][i]} {...J27} /></g>)}<circle cx={180} cy={-60} r={52} fill="#fffaf0" {...J27} /><circle cx={180} cy={-60} r={30} fill="none" stroke="#9fc4d4" strokeWidth={6} /></g>
      : <g transform="translate(1800 820)">{[-40, 0, 36].map((r, i) => <path key={i} d={`M0 -90 q${r - 40} -120 ${r * 2} -${190 - i * 20} q${30} 90 ${-r * 2} ${190 - i * 20}`} fill="#7fa36b" {...J27} />)}<path d="M-70 -100 L70 -100 L52 40 L-52 40 Z" fill="#c8674c" {...J27} strokeWidth={6} /></g>}
  </g>
  <rect x={-200} y={860} width={2400} height={440} fill="#d9a566" /><path d="M-200 860 L2200 860" stroke={L} strokeWidth={6} />{[960, 1050].map((y) => <path key={y} d={`M-200 ${y} L2200 ${y}`} stroke="#c08b52" strokeWidth={6} />)}
</g>;

/** carimbo de madeira; origem = o cabo (na mão), base 92 abaixo */
export const Carimbo7: React.FC = () => <g><path d="M-22 6 L-16 52 L16 52 L22 6 Z" fill="#b9793f" {...J27} strokeWidth={5} /><circle cy={0} r={32} fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M-66 50 L66 50 L70 78 L-70 78 Z" fill="#8a5631" {...J27} strokeWidth={5} /><path d="M-72 78 L72 78 L70 94 L-70 94 Z" fill="#c8392b" {...J27} strokeWidth={5} /></g>;

/** TELEFONE grande (640×900, centro na origem) com a conversa com a MÃE */
export const Fone7: React.FC<{ a: number; n: number; enviado: number; azul: boolean; digitando: number; aperto: number }> = ({ a, n, enviado, azul, digitando, aperto }) => {
  const NOME = "MARIA", txt = NOME.slice(0, Math.min(5, n)), cor = n > 5, foi = enviado > 0;
  return <g>
    <rect x={-336} y={-466} width={672} height={932} rx={76} fill="#2f2a3a" {...J27} strokeWidth={9} />
    <rect x={-308} y={-436} width={616} height={872} rx={50} fill="#f1e8d2" stroke={L} strokeWidth={5} />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-240 + (i % 4) * 160 + (i % 8 > 3 ? 80 : 0)} cy={-240 + Math.floor(i / 4) * 80} r={8} fill="#e2d3ad" />)}
    <path d="M-308 -386 Q-308 -436 -258 -436 L258 -436 Q308 -436 308 -386 L308 -296 L-308 -296 Z" fill="#4f8a6c" stroke={L} strokeWidth={5} />
    <g transform="translate(-212 -366)"><circle r={54} fill="#fbe0c4" {...J27} /><path d="M-52 -4 C-56 -74 56 -74 52 -4 C30 -40 -30 -40 -52 -4 Z" fill="#cfc7b8" {...J27} /><circle cx={-17} cy={4} r={6} fill={L} /><circle cx={17} cy={4} r={6} fill={L} /><path d="M-18 24 q18 16 36 0" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
    <text x={-126} y={-338} fontFamily={FONTE.titulo} fontSize={86} fill="#fffaf0">MÃE</text>
    {foi && <g transform={`translate(270 ${-40 - 80 * enviado}) scale(${0.6 + 0.4 * enviado})`}><path d="M-430 -130 L0 -130 L24 -150 L10 -112 L10 40 Q10 66 -18 66 L-430 66 Q-456 66 -456 40 L-456 -104 Q-456 -130 -430 -130 Z" fill="#d6f2bd" {...J27} strokeWidth={6} />
      <text x={-420} y={-24} fontFamily={FONTE.titulo} fontSize={108} fill={L}>MARIA</text><Coracao7 x={-86} y={-58} s={1.05} />
      {[0, 30].map((d) => <path key={d} d={`M${-118 + d} 30 l18 18 l34 -40`} fill="none" stroke={azul ? "#2f9be0" : "#8d8478"} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />)}</g>}
    {digitando > 0 && <g transform={`translate(-280 110) scale(${digitando})`}><path d="M0 -52 L380 -52 Q404 -52 404 -28 L404 40 Q404 64 380 64 L0 64 L-20 82 L-8 48 L-8 -28 Q-8 -52 0 -52 Z" fill="#fffaf0" {...J27} strokeWidth={6} /><text x={20} y={28} fontFamily={FONTE.titulo} fontSize={62} fill="#4f8a6c">digitando</text>{[0, 1, 2].map((i) => <circle key={i} cx={306 + i * 30} cy={20 - 14 * Math.max(0, s_(a * 11 - i))} r={9} fill="#4f8a6c" />)}</g>}
    <rect x={-292} y={208} width={478} height={104} rx={52} fill="#fffaf0" {...J27} strokeWidth={5} />
    {!foi && <g><text x={-258} y={288} fontFamily={FONTE.titulo} fontSize={82} fill={L}>{txt}</text>{cor && <Coracao7 x={36} y={262} s={0.78} />}{Math.floor(a * 3) % 2 === 0 && <path d={`M${-250 + txt.length * 44 + (cor ? 86 : 0)} 228 l0 64`} stroke="#4f8a6c" strokeWidth={7} />}</g>}
    <g transform={`translate(246 260) scale(${1 - 0.16 * aperto})`}><circle r={56} fill="#4f8a6c" {...J27} strokeWidth={6} /><path d="M-22 -28 L32 0 L-22 28 L-10 0 Z" fill="#fffaf0" {...J27} strokeWidth={4} /></g>
    {Array.from({ length: 2 }, (_, r) => Array.from({ length: 9 }, (_, i) => <rect key={`${r}-${i}`} x={-290 + i * 65 + r * 6} y={336 + r * 46} width={55} height={38} rx={9} fill={!foi && n > 0 && n <= 6 && (i + r * 9) === (n * 7) % 18 ? "#f2c94c" : "#fffaf0"} stroke={L} strokeWidth={3} />))}
  </g>;
};
