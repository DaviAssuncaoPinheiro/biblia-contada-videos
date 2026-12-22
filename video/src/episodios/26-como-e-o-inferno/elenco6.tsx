// Ep. 26 — PARTE 6: peças do item 4 (João 3:16). Post-it, escadinha, camiseta/caneca/carro, manjedoura, estradas, chaves.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Arvore2, Ceu2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { ChaveOuro } from "./kit26";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const txt = (t: string, y: number, tam: number, cor = "#c8392b", x = 0) => <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={tam} fill={cor} textAnchor="middle">{t}</text>;

/** post-it "? ? ?" de 680 de largura, centro (0,0). canto 0..1 levanta o canto de baixo à esquerda */
export const PostIt: React.FC<{ canto?: number }> = ({ canto = 0 }) => <g filter="url(#t2)">
  <path d={`M-340 -80 L336 -90 L344 76 L${-280 + 80 * canto} 84 L-336 ${84 - 70 * canto} Z`} fill="#f7d24a" {...J} strokeWidth={6} />
  {canto > 0.02 && <path d={`M${-280 + 80 * canto} 84 L-336 ${84 - 70 * canto} L${-336 + 96 * canto} ${84 - 74 * canto} Z`} fill="#fbe58c" {...J} strokeWidth={5} />}
  <path d="M-60 -96 L62 -100 L64 -70 L-58 -66 Z" fill="#fffaf0" opacity={0.75} stroke={L} strokeWidth={3} />
  {txt("? ? ?", 58, 170)}
</g>;

/** escadinha de madeira: degrau de cima em y, centro x, desce até 1200 */
export const Escadinha: React.FC<{ x: number; y: number }> = ({ x, y }) => <g filter="url(#t2)">
  {[-1, 1].map((l) => <path key={l} d={`M${x + l * 92} ${y} L${x + l * 150} 1200 L${x + l * 118} 1200 L${x + l * 64} ${y} Z`} fill="#c98a4e" {...J} />)}
  {[0, 1, 2, 3].map((i) => { const yy = y + i * 76, w = 120 + i * 13; return <path key={i} d={`M${x - w} ${yy} L${x + w} ${yy - 3} L${x + w + 3} ${yy + 26} L${x - w - 2} ${yy + 28} Z`} fill="#e0b073" {...J} />; })}
</g>;

/** fundo de parque claro */
export const Parque: React.FC<{ id: string }> = ({ id }) => <g>
  <Ceu2 id={id} /><Sol2 x={1660} y={200} r={70} /><Nuvem2 x={420} y={300} s={1.1} /><Nuvem2 x={1300} y={170} s={0.8} />
  <Morro2 id={`${id}a`} longe d="M-200 700 Q460 520 1040 660 T2200 600 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
  <g filter="url(#t2)"><Arvore2 x={170} y={820} s={1.35} /><Arvore2 x={1780} y={800} s={1.2} seed={8} /></g>
  <Morro2 id={`${id}b`} d="M-200 880 Q560 790 1100 860 T2200 830 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <Tufos pts={[[120, 990], [430, 920], [1500, 950], [1820, 1010]]} /><Flores2 pts={[[300, 1020], [1620, 1030]]} />
</g>;

/** caneca grande, base em (0,0), ≈ 560 de largura */
export const CanecaG: React.FC<{ a: number }> = ({ a }) => <g filter="url(#t2)">
  <ellipse cy={6} rx={320} ry={28} fill={L} opacity={0.16} />
  <path d="M250 -400 C440 -420 440 -130 244 -120 L244 -185 C360 -200 360 -350 250 -336 Z" fill="#8fc0d6" {...J} strokeWidth={7} />
  <path d="M-270 -470 L270 -470 L250 -50 Q240 0 180 0 L-180 0 Q-240 0 -250 -50 Z" fill="#a9d2df" {...J} strokeWidth={8} />
  <ellipse cy={-470} rx={270} ry={46} fill="#fffaf0" {...J} strokeWidth={8} /><ellipse cy={-466} rx={232} ry={30} fill="#8a5631" stroke={L} strokeWidth={4} />
  <path d="M-222 -340 L222 -346 L216 -110 L-216 -106 Z" fill="#fffaf0" {...J} />
  {txt("JOÃO", -240, 130)}{txt("3:16", -128, 130)}
  {[-90, 20, 120].map((x, i) => <path key={x} d={`M${x} -520 q${30 * s_(a * 4 + i)} -40 0 -76 q${-30 * s_(a * 4 + i)} -36 0 -72`} fill="none" stroke="#fffaf0" strokeWidth={18} strokeLinecap="round" opacity={0.9} />)}
</g>;

/** traseira de um carro amarelo com adesivo, rodas em y = 0, ≈ 1100 de largura */
export const Traseira: React.FC<{ a: number }> = ({ a }) => <g transform={`translate(0 ${3 * s_(a * 30)})`} filter="url(#t2)">
  <ellipse cy={6} rx={620} ry={26} fill={L} opacity={0.18} />
  {[-1, 1].map((l) => <rect key={l} x={l * 420 - 75} y={-150} width={150} height={150} rx={44} fill="#4a3c36" {...J} strokeWidth={7} />)}
  <path d="M-400 -470 Q-370 -730 -250 -740 L250 -740 Q370 -730 400 -470 Z" fill="#f2c25a" {...J} strokeWidth={8} />
  <path d="M-328 -490 Q-304 -690 -218 -694 L218 -694 Q304 -690 328 -490 Z" fill="#cfe8f0" {...J} /><path d="M-260 -520 L-190 -660 M-205 -520 L-165 -600" stroke="#fffaf0" strokeWidth={16} strokeLinecap="round" />
  <path d="M-530 -100 L-520 -420 Q-500 -490 -420 -490 L420 -490 Q500 -490 520 -420 L530 -100 Q530 -70 490 -70 L-490 -70 Q-530 -70 -530 -100 Z" fill="#f2b23c" {...J} strokeWidth={8} />
  {[-1, 1].map((l) => <path key={l} d={`M${l * 505} -430 L${l * 400} -430 L${l * 400} -320 L${l * 510} -310 Z`} fill="#e2604a" {...J} />)}
  <path d="M-560 -150 L560 -150 L552 -80 L-552 -80 Z" fill="#c3ced3" {...J} strokeWidth={7} />
  <g transform="rotate(-2 0 -300)"><path d="M-340 -385 L340 -385 L340 -215 L-340 -215 Z" fill="#fffaf0" {...J} strokeWidth={7} />{txt("JOÃO 3:16", -256, 130)}<path d="M268 -350 c-12 -18 -36 -4 -20 18 l20 22 l20 -22 c16 -22 -8 -36 -20 -18 Z" fill="#e2604a" stroke={L} strokeWidth={3} /></g>
</g>;

/** quadrinho bordado na parede, centro (0,0) */
export const Bordado: React.FC = () => <g filter="url(#t2)">
  <path d="M-90 -300 L0 -392 L90 -300" fill="none" stroke={L} strokeWidth={8} /><circle cy={-392} r={14} fill="#c3ced3" {...J} />
  <rect x={-430} y={-300} width={860} height={600} rx={26} fill="#a86b3c" {...J} strokeWidth={8} /><rect x={-376} y={-246} width={752} height={492} fill="#fdf3da" {...J} />
  <rect x={-348} y={-218} width={696} height={436} fill="none" stroke="#7fa35e" strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
  {txt("JOÃO", -30, 190)}{txt("3:16", 140, 190)}
  {[[-300, -170], [300, -170], [-300, 170], [300, 170]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={18 * Math.cos((g * Math.PI) / 180)} cy={18 * Math.sin((g * Math.PI) / 180)} r={14} fill="#e2705a" stroke={L} strokeWidth={3} />)}<circle r={11} fill="#f6d27a" stroke={L} strokeWidth={3} /></g>)}
</g>;

/** manjedoura com o bebê enfaixado; chão em (0,0), ≈ 520 de largura */
export const Manjedoura: React.FC<{ a: number }> = ({ a }) => <g filter="url(#t2)">
  <ellipse cy={6} rx={300} ry={24} fill={L} opacity={0.16} />
  {[-1, 1].map((l) => <g key={l}><path d={`M${l * 230} -210 L${l * 100} 0 L${l * 140} 0 L${l * 262} -200 Z M${l * 120} -200 L${l * 250} 0 L${l * 212} 0 L${l * 90} -190 Z`} fill="#a86b3c" {...J} /></g>)}
  {Array.from({ length: 17 }, (_, i) => { const x = -256 + i * 32; return <path key={i} d={`M${x} -220 l${-20 + (i % 3) * 14} ${-58 - (i % 4) * 14} l24 40 l14 ${-52} l8 60 Z`} fill="#f2cf6a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />; })}
  <g transform={`translate(0 ${-322 + 3 * s_(a * 2.4)}) rotate(-7)`}>
    <circle cx={-128} cy={-30} r={110} fill="#f8dc8f" stroke="#c99538" strokeWidth={5} />
    <path d="M-110 -70 C0 -100 180 -60 186 -6 C180 44 20 66 -96 42 Z" fill="#fffaf0" {...J} strokeWidth={5} />
    <path d="M-30 -82 q34 60 6 134 M50 -78 q34 54 4 128 M122 -58 q18 40 0 94" fill="none" stroke="#d9bd8a" strokeWidth={9} />
    <circle cx={-118} cy={-22} r={72} fill="#ecbd96" {...J} strokeWidth={5} />
    <path d="M-176 -62 Q-124 -120 -62 -62 Q-112 -82 -176 -62 Z" fill="#fffaf0" {...J} />
    <path d="M-154 -26 q14 12 28 0 M-104 -26 q14 12 28 0 M-124 4 q10 8 20 0" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
    <circle cx={-158} cy={-4} r={11} fill="#f2b7a6" opacity={0.8} /><circle cx={-76} cy={-4} r={11} fill="#f2b7a6" opacity={0.8} />
  </g>
  <path d="M-290 -250 L290 -250 L232 -150 L-232 -150 Z" fill="#c98a4e" {...J} strokeWidth={6} /><path d="M-268 -212 L268 -212 M-244 -176 L244 -176" stroke="#8a5631" strokeWidth={5} />
</g>;

/** as duas estradas: esquerda desce pro barranco cinza; direita sobe pro morro iluminado */
export const Estradas: React.FC<{ a: number; id: string }> = ({ a, id }) => <g>
  <Ceu2 id={id} /><Nuvem2 x={560} y={170} s={1} />
  <ellipse cx={1600} cy={420} rx={520} ry={380} fill="#fff1b8" opacity={0.95} filter="url(#bri2)" /><Sol2 x={1640} y={200} r={76} />
  <Morro2 id={`${id}a`} longe d="M-200 620 Q300 500 760 640 Q1200 420 1700 470 T2200 520 L2200 1300 L-200 1300 Z" cor="#cfe0b0" />
  <Morro2 id={`${id}b`} d="M-200 700 L260 690 Q700 720 960 800 Q1300 560 1760 600 L2200 620 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    {/* barranco cinza */}
    <path d="M-300 690 L250 682 L400 760 L330 830 L440 900 L360 980 L470 1300 L-300 1300 Z" fill="#b7b1ac" {...J} strokeWidth={6} />
    <path d="M-300 790 L220 780 L330 850 L250 930 L340 1020 L300 1300 L-300 1300 Z" fill="#978f8b" {...J} />
    <path d="M-40 830 l60 40 l-20 70 M160 800 l30 90 M60 990 l80 30 l10 80" fill="none" stroke={L} strokeWidth={4} opacity={0.45} />
    <path d="M1010 1300 C1060 1040 940 940 760 880 C620 832 480 810 340 790 L372 744 C560 756 800 800 960 870 C1140 960 1260 1060 1330 1300 Z" fill="#d8cfc4" {...J} />
    <path d="M960 872 C1100 780 1300 680 1640 596 L1700 616 C1440 720 1250 840 1150 970 Z" fill="#fbe6ae" {...J} />
    <path d="M986 884 C1120 792 1320 692 1650 604" fill="none" stroke="#fffaf0" strokeWidth={10} strokeDasharray="34 30" strokeLinecap="round" />
    <Arvore2 x={1820} y={640} s={0.95} seed={8} />
    <g transform="translate(560 760)"><path d="M-9 0 L-9 -130 L9 -130 L9 0 Z" fill="#a86b3c" {...J} /><g transform={`rotate(${2 * s_(a * 3)} 0 -130)`}><path d="M0 -270 L86 -124 L-86 -124 Z" fill="#f7d24a" {...J} strokeWidth={8} /><path d="M0 -222 L0 -178" stroke={L} strokeWidth={16} strokeLinecap="round" /><circle cy={-148} r={9} fill={L} /></g></g>
  </g>
  <Flores2 pts={[[1420, 880], [1560, 960], [1780, 860], [1660, 760], [1330, 720], [1880, 980]]} />
  <Tufos pts={[[620, 940], [740, 1020], [1500, 1040], [1400, 800]]} />
</g>;

/** braço de Jesus (coordenadas locais da Pessoa2) por cima de quem ele carrega */
export const BracoColo: React.FC<{ l: -1 | 1; pele: string }> = ({ l, pele }) => {
  const d = l < 0 ? "M-47 -212 C-104 -178 -106 -104 -52 -82 Q-14 -68 30 -80" : "M48 -212 C100 -186 112 -120 84 -96 Q72 -86 58 -84", mx = l < 0 ? 36 : 52, my = l < 0 ? -81 : -83;
  return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={36} /><path d={d} stroke="#fffaf0" strokeWidth={28} /><circle cx={mx} cy={my} r={14} fill={pele} stroke={L} strokeWidth={4} /></g>;
};

/** chave de papelão que DOBRA. Origem = argola; aponta pra baixo. dobra em graus */
export const ChaveMole: React.FC<{ dobra: number }> = ({ dobra }) => <g>
  <rect x={-15} y={44} width={30} height={196} rx={8} fill="#c9a06a" {...J} strokeWidth={5.5} />
  <g transform={`translate(0 234) rotate(${dobra})`}><path d="M-14 -4 L14 -4 L14 40 L46 40 L46 62 L14 62 L14 80 L62 80 L62 104 L-14 104 Z" fill="#c9a06a" {...J} strokeWidth={5.5} /></g>
  <circle r={52} fill="none" stroke={L} strokeWidth={36} /><circle r={52} fill="none" stroke="#c9a06a" strokeWidth={25} />
  <path d="M-34 20 L-6 36 L-14 50 L-42 34 Z" fill="#fff8e0" stroke={L} strokeWidth={2.6} />
</g>;

/** molho: aro na mão (origem) com a chave grande e duas pequenas balançando */
export const Molho: React.FC<{ a: number; s?: number; brilho?: number }> = ({ a, s = 1, brilho = 0 }) => <g transform={`scale(${s})`}>
  {brilho > 0 && <circle cy={190} r={300} fill="#fff1b8" opacity={0.9 * brilho} filter="url(#bri2)" />}
  <circle cy={26} r={40} fill="none" stroke={L} strokeWidth={17} /><circle cy={26} r={40} fill="none" stroke="#d9a02e" strokeWidth={9} />
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 30} 52) rotate(${-l * 34 + 6 * s_(a * 3 + l)}) translate(0 26)`}><ChaveOuro s={0.52} /></g>)}
  <g transform={`translate(0 62) rotate(${5 * s_(a * 2.6)}) translate(0 46)`}><ChaveOuro s={1} /></g>
</g>;
