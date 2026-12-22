// Ep. 26 — peças da PARTE 2 (item 1, "Quem manda lá"): dedo apontado, rua com carro, irmã da igreja, tribunal de mármore, balança, martelo, escadinha.
import React from "react";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Sol2 } from "../../estilo/v2/cenario2";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** braço com o indicador apontando para +x; origem = ponta do dedo */
export const Dedo: React.FC<{ manga: string; pele?: string }> = ({ manga, pele = PELE.media }) => <g>
  <path d="M-900 -74 L-236 -62 L-236 66 L-900 92 Z" fill={manga} {...J} strokeWidth={7} />
  <path d="M-262 -70 L-214 -68 L-214 72 L-262 74 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  <path d="M-214 -56 C-170 -66 -130 -52 -116 -30 L-20 -28 C6 -26 6 16 -20 18 L-108 20 C-92 30 -94 52 -114 54 C-104 68 -116 82 -138 80 L-214 70 Z" fill={pele} {...J} strokeWidth={7} />
  <path d="M-116 20 L-160 16 M-114 54 L-156 48 M-116 -30 Q-148 -26 -160 -6" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
</g>;

/** motorista nervoso */
export const MOTORISTA: Partial<Pessoa2Props> = { tunica: "#e8913f", faixa: null, cabeloTipo: "cacheado", cabelo: "#2a1a12", barba: "cheia", pele: PELE.morena, larg: 1.1 };
/** irmã de coque */
export const IRMA: Partial<Pessoa2Props> = { mulher: true, tunica: "#8a6aa6", faixa: null, cabeloTipo: "curto", cabelo: "#8d857c", pele: PELE.clara };
export const Coque2: React.FC = () => <g><circle cy={-372} r={34} fill="#8d857c" {...J} strokeWidth={4} /><path d="M-20 -382 q20 -14 40 0 M-22 -366 q22 -8 44 2" fill="none" stroke={L} strokeWidth={2.6} opacity={0.45} /><path d="M14 -396 l24 -16" stroke={L} strokeWidth={5} /><circle cx={40} cy={-414} r={7} fill="#f2c94c" stroke={L} strokeWidth={3} /></g>;
/** gola branca + broche + Bíblia debaixo do braço esquerdo (lado -x) */
export const FrenteIrma: React.FC = () => <g>
  <path d="M-32 -240 Q-30 -200 0 -212 Q30 -200 32 -240 L14 -236 L0 -228 L-14 -236 Z" fill="#fffaf0" {...J} strokeWidth={3.6} /><circle cy={-206} r={7} fill="#f2c94c" stroke={L} strokeWidth={3} />
  <g transform="translate(-44 -158) rotate(-12)"><rect x={-30} y={-38} width={60} height={78} rx={6} fill="#5a3320" {...J} strokeWidth={4} /><path d="M24 -32 L24 34" stroke="#fbeed4" strokeWidth={7} /><path d="M-6 -22 v30 M-17 -12 h22" stroke="#f2c94c" strokeWidth={5} /></g>
  <path d="M-52 -214 Q-84 -170 -56 -132" fill="none" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M-52 -214 Q-84 -170 -56 -132" fill="none" stroke="#8a6aa6" strokeWidth={22} strokeLinecap="round" /><circle cx={-48} cy={-128} r={13} fill={PELE.clara} {...J} strokeWidth={4} />
</g>;

/** rua de cidade, de dia: prédios coloridos, calçada, faixa de pedestre */
export const Rua: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1100} fill="#bfe3ee" /><Sol2 x={1780} y={150} r={62} />
  <g filter="url(#t2)">
    {[["#f3b56b", -80, 330, 300], ["#f6d9a0", 250, 420, 260], ["#e99a86", 540, 260, 330], ["#b9d6a5", 900, 380, 300], ["#f6d9a0", 1230, 300, 280], ["#a9c9dd", 1540, 400, 460]].map(([c, x, y, w], i) => <g key={i}>
      <rect x={x as number} y={y as number} width={w as number} height={800 - (y as number)} fill={c as string} {...J} />
      <rect x={(x as number) - 12} y={(y as number) - 22} width={(w as number) + 24} height={28} fill="#c8694a" {...J} />
      {[0, 1].map((r) => [0, 1, 2].map((k) => { const wx = (x as number) + 34 + k * (((w as number) - 110) / 2); return <g key={`${r}${k}`}><rect x={wx} y={(y as number) + 50 + r * 120} width={46} height={70} rx={20} fill="#dcf0f5" {...J} strokeWidth={4} /><rect x={wx - 6} y={(y as number) + 120 + r * 120} width={58} height={12} fill="#fffaf0" {...J} strokeWidth={3} /></g>; }))}
    </g>)}
    <path d="M-300 800 L2220 800 L2220 868 L-300 868 Z" fill="#e8d9bd" {...J} />
    <path d="M-300 868 L2220 868 L2220 1400 L-300 1400 Z" fill="#a9a1a4" {...J} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${60 + i * 120} 884 L${130 + i * 120} 884 L${60 + i * 120} 1100 L${-30 + i * 120} 1100 Z`} fill="#fffaf0" />)}
    <path d="M880 990 L2220 990" stroke="#f7d24a" strokeWidth={14} strokeDasharray="90 60" />
    <g transform={`translate(760 800) rotate(${1.5 * s_(a * 2)})`}><path d="M-9 0 L-9 -250 L9 -250 L9 0 Z" fill="#8a7a6a" {...J} /><rect x={-42} y={-390} width={84} height={150} rx={22} fill="#4a5568" {...J} />{["#e2453a", "#f7d24a", "#7fb36a"].map((c, i) => <circle key={c} cy={-356 + i * 44} r={17} fill={c} stroke={L} strokeWidth={4} />)}</g>
  </g>
</g>;
/** carro colorido grande: a porta começa no peitoril y=0; o motorista é desenhado ANTES (sai pela janela). Origem = peitoril, na frente da janela */
export const CarroGrande: React.FC<{ a: number }> = ({ a }) => <g filter="url(#t2)">
  <path d="M170 0 C190 -200 240 -300 380 -310 L640 -310 L700 0 L640 0 L596 -256 L386 -256 C300 -250 260 -160 240 0 Z" fill="#46b3a8" {...J} strokeWidth={7} />
  <path d="M240 0 C260 -160 300 -250 386 -256 L596 -256 L640 0 Z" fill="#dcf0f5" opacity={0.75} />
  <path d="M-330 40 Q-320 0 -250 0 L760 0 L760 250 L-300 250 Q-360 240 -352 160 Z" fill="#46b3a8" {...J} strokeWidth={7} />
  <path d="M-300 44 L760 44" stroke="#8fd6cd" strokeWidth={16} /><path d="M140 4 L140 250" stroke={L} strokeWidth={5} opacity={0.55} /><rect x={180} y={80} width={84} height={22} rx={11} fill="#fffaf0" {...J} />
  <ellipse cx={-318} cy={106} rx={28} ry={46} fill="#fff3b0" {...J} />
  {[-160, 520].map((x) => <g key={x} transform={`translate(${x} 258)`}><circle r={108} fill="#3a3236" {...J} strokeWidth={7} /><circle r={48} fill="#e8e0d4" {...J} /><g transform={`rotate(${a * 40})`}><path d="M-44 0 L44 0 M0 -44 L0 44" stroke={L} strokeWidth={5} /></g></g>)}
</g>;

/** balança dourada; incl em graus. Origem = pé */
export const Balanca: React.FC<{ incl: number; coracao?: number }> = ({ incl, coracao = 0 }) => {
  const r = (incl * Math.PI) / 180, p = (l: number) => [l * 230 * Math.cos(r), -360 + l * 230 * Math.sin(r)];
  return <g>
    <path d="M-110 0 Q0 -46 110 0 Z M-16 -24 L-12 -360 L12 -360 L16 -24 Z" fill="#f2c94c" {...J} strokeWidth={6} />
    <path d={`M${p(-1)[0]} ${p(-1)[1]} L${p(1)[0]} ${p(1)[1]}`} stroke={L} strokeWidth={26} strokeLinecap="round" /><path d={`M${p(-1)[0]} ${p(-1)[1]} L${p(1)[0]} ${p(1)[1]}`} stroke="#f2c94c" strokeWidth={15} strokeLinecap="round" /><circle cy={-366} r={26} fill="#f2c94c" {...J} />
    {[-1, 1].map((l) => { const [x, y] = p(l); return <g key={l} transform={`translate(${x} ${y})`}><path d="M0 0 L-90 170 M0 0 L90 170 M0 0 L0 170" stroke={L} strokeWidth={4} fill="none" /><path d="M-106 170 L106 170 Q80 224 0 224 Q-80 224 -106 170 Z" fill="#f2c94c" {...J} />
      {l < 0 && coracao > 0 && <g transform={`translate(0 120) scale(${coracao})`}><path d="M0 -28 C-20 -64 -76 -40 -48 4 L0 48 L48 4 C76 -40 20 -64 0 -28 Z" fill="#e2604a" {...J} /></g>}
      {l > 0 && <g transform="translate(0 150)"><path d="M-46 -34 L46 -30 L42 20 L-50 16 Z" fill="#fffaf0" {...J} /><path d="M-30 -18 L28 -16 M-30 -2 L22 0" stroke={L} strokeWidth={4} opacity={0.5} /></g>}
    </g>; })}
  </g>;
};
/** martelo de juiz; origem = cabeça batendo na base; rot levanta */
export const Martelo: React.FC<{ rot: number }> = ({ rot }) => <g>
  <path d="M-110 8 L110 8 L124 44 L-124 44 Z" fill="#8b5a35" {...J} />
  <g transform={`translate(210 -10) rotate(${rot}) translate(-210 10)`}><path d="M10 -52 L250 -26 L248 2 L8 -18 Z" fill="#c98a4e" {...J} /><g transform="translate(0 -40)"><rect x={-58} y={-58} width={116} height={106} rx={18} fill="#a86b3c" {...J} strokeWidth={6} /><path d="M-58 -30 L58 -30 M-58 20 L58 20" stroke="#f2c94c" strokeWidth={12} /></g></g>
</g>;

/** tribunal claro de mármore creme: janelas altas com sol, colunas, piso xadrez */
export const Tribunal26: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-300} y={-300} width={2520} height={1120} fill="#f6ead0" />
  <g filter="url(#t2)">
    {[260, 660, 1260, 1660].map((x) => <g key={x}>
      <path d={`M${x - 120} 650 L${x - 120} 220 A120 120 0 0 1 ${x + 120} 220 L${x + 120} 650 Z`} fill="#bfe3f0" {...J} strokeWidth={8} />
      <ellipse cx={x - 20 + 14 * s_(a * 0.7 + x)} cy={330} rx={70} ry={24} fill="#fffaf0" /><path d={`M${x} 102 L${x} 650 M${x - 120} 290 L${x + 120} 290 M${x - 120} 470 L${x + 120} 470`} stroke="#fffaf0" strokeWidth={10} />
      <path d={`M${x - 140} 650 L${x + 140} 650 L${x + 140} 678 L${x - 140} 678 Z`} fill="#fbf4e2" {...J} />
    </g>)}
    {[60, 460, 1460, 1860].map((x) => <g key={x}>
      <path d={`M${x - 44} 90 L${x + 44} 90 L${x + 52} 790 L${x - 52} 790 Z`} fill="#fbf4e2" {...J} />
      <path d={`M${x - 16} 110 L${x - 20} 770 M${x + 18} 110 L${x + 22} 770`} stroke="#ddcba4" strokeWidth={9} />
      <path d={`M${x - 78} 40 L${x + 78} 40 L${x + 56} 100 L${x - 56} 100 Z M${x - 70} 780 L${x + 70} 780 L${x + 80} 822 L${x - 80} 822 Z`} fill="#eeddb6" {...J} />
    </g>)}
    <path d="M-300 -40 L2220 -40 L2220 40 L-300 40 Z" fill="#eeddb6" {...J} />
  </g>
  <rect x={-300} y={815} width={2520} height={600} fill="#e9d6b0" /><path d="M-300 815 L2220 815" stroke={L} strokeWidth={6} />
  {Array.from({ length: 4 }, (_, r) => Array.from({ length: 16 }, (_, i) => { if ((i + r) % 2) return null; const ys = [815, 865, 940, 1050, 1220], f = (x: number, y: number) => 960 + (x - 960) * (1 + (y - 815) * 0.0022), x0 = -640 + i * 200; return <path key={`${r}-${i}`} d={`M${f(x0, ys[r])} ${ys[r]} L${f(x0 + 200, ys[r])} ${ys[r]} L${f(x0 + 200, ys[r + 1])} ${ys[r + 1]} L${f(x0, ys[r + 1])} ${ys[r + 1]} Z`} fill="#f7ecd2" />; }))}
  {[260, 660, 1260, 1660].map((x, i) => <path key={x} d={`M${x - 100} 300 L${x + 100} 300 L${x + 420 + 14 * s_(a * 0.8 + i)} 1100 L${x + 130} 1100 Z`} fill="#fff3bc" opacity={0.2} />)}
</g>;
/** mesa de juiz enorme e a cadeira alta (origem = centro do chão). Tampo em y=-290; cadeira até y=-690 */
export const CadeiraJuiz: React.FC<{ luz?: number }> = ({ luz = 0 }) => <g>
  {luz > 0 && <ellipse cy={-470} rx={290} ry={330} fill="#fff6b8" opacity={luz} filter="url(#bri2)" />}
  <g filter="url(#t2)"><path d="M-160 -230 L-160 -590 Q-150 -700 0 -704 Q150 -700 160 -590 L160 -230 Z" fill="#a86b3c" {...J} strokeWidth={7} /><path d="M-112 -260 L-112 -576 Q-104 -650 0 -654 Q104 -650 112 -576 L112 -260 Z" fill="#c8503f" {...J} />
    {[-156, 156].map((x) => <circle key={x} cx={x} cy={-606} r={28} fill="#f2c94c" {...J} />)}<circle cy={-712} r={24} fill="#f2c94c" {...J} />
    {[[-60, -560], [0, -590], [60, -560], [-34, -480], [34, -480]].map(([x, y]) => <circle key={x + "," + y} cx={x} cy={y} r={9} fill="#f2c94c" stroke={L} strokeWidth={3} />)}</g>
  {luz > 0 && <ellipse cy={-460} rx={120} ry={200} fill="#fffbe0" opacity={0.72 * luz} filter="url(#bri2)" />}
</g>;
export const MesaJuiz: React.FC = () => <g filter="url(#t2)">
  <path d="M-520 -246 L520 -246 L520 0 L-520 0 Z" fill="#b9793f" {...J} strokeWidth={7} /><path d="M-556 -292 L556 -292 L544 -240 L-544 -240 Z" fill="#fbf4e2" {...J} strokeWidth={7} />
  {[-340, 0, 340].map((x) => <path key={x} d={`M${x - 130} -206 L${x + 130} -206 L${x + 130} -40 L${x - 130} -40 Z`} fill="#c98a4e" {...J} />)}
  <circle cy={-124} r={50} fill="#f2c94c" {...J} /><path d="M0 -156 L0 -94 M-30 -140 L30 -140 M-30 -140 l-12 24 h24 Z M30 -140 l-12 24 h24 Z" stroke={L} strokeWidth={5} fill="none" />
  <path d="M-550 0 L550 0 L570 34 L-570 34 Z" fill="#8b5a35" {...J} />
</g>;
/** suporte (tinteiro) da caneta; a ponta da pena fica em (0,-46) */
export const Suporte: React.FC = () => <g><path d="M-62 0 L62 0 L46 -30 Q0 -58 -46 -30 Z" fill="#4a5568" {...J} /><ellipse cy={-38} rx={26} ry={8} fill="#2f2733" {...J} strokeWidth={4} /><path d="M-40 -14 L40 -14" stroke="#f2c94c" strokeWidth={8} /></g>;
/** pedestal de mármore; topo em y=0, desce até `alt` */
export const Pedestal: React.FC<{ alt: number }> = ({ alt }) => <g><path d={`M-70 16 L70 16 L60 ${alt} L-60 ${alt} Z`} fill="#fbf4e2" {...J} /><path d={`M-22 40 L-20 ${alt - 30} M22 40 L20 ${alt - 30}`} stroke="#ddcba4" strokeWidth={9} /><path d={`M-100 -10 L100 -10 L86 24 L-86 24 Z M-90 ${alt - 20} L90 ${alt - 20} L100 ${alt + 16} L-100 ${alt + 16} Z`} fill="#eeddb6" {...J} /></g>;
