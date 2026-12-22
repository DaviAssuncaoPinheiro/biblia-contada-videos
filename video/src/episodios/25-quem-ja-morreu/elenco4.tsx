// Ep. 25 — PARTE 4: peças do item 2 (álbum da vó, teatrinho de papel do rico e Lázaro, profetas, envelope, estante).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC, Ovelha2 } from "../../estilo/v2/ovelha2";
import { ABRAAO2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Arvore2, Flores2, Nuvem2, Palmeira2, Pedra2, Tufos } from "../../estilo/v2/cenario2";
import { RICO_A } from "../22-oferta-que-deus-recusa/elenco6";
import { VO_PRE } from "./kit25";

export const L = MASC.linha;
const s_ = Math.sin;
export const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Coracao: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op} d="M0 -8 C-12 -32 -46 -18 -30 8 L0 34 L30 8 C46 -18 12 -32 0 -8 Z" fill="#e2705a" {...J} />;

// ================================================================= ÁLBUM (visto de cima)
/** foto colada com cantoneiras; origem = canto superior esquerdo; o conteúdo usa coordenadas da foto */
export const Foto: React.FC<{ id: string; x: number; y: number; w: number; h: number; rot?: number; fundo: string; children: React.ReactNode }> = ({ id, x, y, w, h, rot = 0, fundo, children }) => (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) rotate(${rot}) translate(${-w / 2} ${-h / 2})`}>
    <rect x={-10} y={-6} width={w + 30} height={h + 46} fill={L} opacity={0.14} />
    <rect x={-18} y={-18} width={w + 36} height={h + 52} fill="#fffdf6" {...J} />
    <clipPath id={`p4f${id}`}><rect width={w} height={h} /></clipPath>
    <g clipPath={`url(#p4f${id})`}><rect width={w} height={h} fill={fundo} />{children}</g>
    <rect width={w} height={h} fill="none" stroke={L} strokeWidth={3.6} />
    {[[-18, -18, 0], [w + 18, -18, 90], [w + 18, h + 34, 180], [-18, h + 34, 270]].map(([cx, cy, g], i) => <path key={i} transform={`translate(${cx} ${cy}) rotate(${g})`} d="M-4 -4 L50 -4 L-4 50 Z" fill="#8b5a35" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />)}
  </g>
);
const Coque: React.FC<{ cor: string }> = ({ cor }) => <circle cx={0} cy={-372} r={29} fill={cor} {...J} strokeWidth={4} />;
const Flor: React.FC = () => <g>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={40 + 9 * Math.cos((g * Math.PI) / 180)} cy={-336 + 9 * s_((g * Math.PI) / 180)} r={7} fill="#e2705a" stroke={L} strokeWidth={2.4} />)}<circle cx={40} cy={-336} r={5} fill="#f6d27a" stroke={L} strokeWidth={2} /></g>;
/** vó em várias idades: origem = pés. `colo` = ovelhinha nos braços */
export const VoIdade: React.FC<{ id: string; idade: 1 | 2 | 3; colo?: boolean; extra?: Partial<Pessoa2Props> }> = ({ id, idade, colo, extra }) => {
  const cab = ["#4a2f1e", "#8d776a", "#f3efe8"][idade - 1];
  const roupa: Partial<Pessoa2Props> = idade === 1 ? { tunica: "#e2806a", manto: { tipo: "xale", cor: "#f6d27a" }, cabeloTipo: "longo" } : idade === 2 ? { tunica: "#8a9fd0", manto: { tipo: "xale", cor: "#f2b7a6" }, cabeloTipo: "curto" } : {};
  return (
    <g>
      {idade > 1 && <Coque cor={cab} />}
      <Pessoa2 id={`p4vi${id}`} {...VO_PRE} {...roupa} cabelo={cab} expr="sorri" {...(colo ? { maoE: [-52, -150], maoD: [52, -150] } : {})} {...extra} />
      <Flor />
      {colo && <g><g transform="translate(6 -62) scale(0.54)"><Ovelha2 id={`p4b${id}`} expr="doce" maoE={[-60, -90]} maoD={[60, -90]} /></g>
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 44} cy={-112} rx={20} ry={13} fill={PELE.clara} {...J} strokeWidth={4} transform={`rotate(${l * -24} ${l * 44} -112)`} />)}</g>}
    </g>
  );
};
/** fundos das fotos */
export const FundoJardim: React.FC<{ w: number; h: number }> = ({ w, h }) => <g><circle cx={w * 0.8} cy={h * 0.18} r={34} fill="#fbe2a0" stroke={L} strokeWidth={3} /><path d={`M-20 ${h * 0.72} Q${w * 0.3} ${h * 0.52} ${w * 0.6} ${h * 0.7} T${w + 30} ${h * 0.64} L${w + 30} ${h + 20} L-20 ${h + 20} Z`} fill="#a9c77f" stroke={L} strokeWidth={3} /><Flores2 pts={[[30, h - 20, 1], [w - 40, h - 36, 1.1], [w - 90, h - 8, 0.8], [84, h - 6, 0.8]]} /></g>;
export const FundoSala: React.FC<{ w: number; h: number }> = ({ w, h }) => <g>{Array.from({ length: Math.ceil(w / 52) }, (_, i) => <rect key={i} x={i * 52} y={0} width={22} height={h} fill="#fff" opacity={0.3} />)}<rect x={w * 0.66} y={h * 0.1} width={w * 0.24} height={h * 0.26} fill="#a9d6ea" {...J} strokeWidth={3.6} /><path d={`M${w * 0.78} ${h * 0.1} v${h * 0.26}`} stroke={L} strokeWidth={3} /></g>;

/** mesa vista de cima (toalha xadrez) + objetos */
export const MesaDeCima: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1680} fill="#fbe9d8" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 190} y={-300} width={95} height={1680} fill="#e0836a" opacity={0.34} />)}
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300} y={-300 + i * 190} width={2520} height={95} fill="#e0836a" opacity={0.34} />)}
    <g filter="url(#t2)">
      {/* xícara de café vista de cima */}
      <g transform="translate(1785 250)"><circle r={112} fill="#fffaf0" {...J} /><path d="M62 30 q62 6 56 56 q-30 24 -66 -18" fill="#7fa3c4" {...J} /><circle r={76} fill="#7fa3c4" {...J} /><circle r={58} fill="#6b3f24" {...J} /><path d={`M-26 -8 q${18 + 6 * s_(a * 2)} -26 40 -6 q16 18 -6 30`} fill="none" stroke="#c98a4e" strokeWidth={7} strokeLinecap="round" /></g>
      {/* óculos da vó */}
      <g transform="translate(120 900) rotate(-18)"><circle cx={-62} r={50} fill="#dff0f4" opacity={0.9} /><circle cx={62} r={50} fill="#dff0f4" opacity={0.9} /><circle cx={-62} r={50} fill="none" stroke={L} strokeWidth={10} /><circle cx={62} r={50} fill="none" stroke={L} strokeWidth={10} /><path d="M-12 -6 q12 -12 24 0 M-112 -6 q-40 -20 -26 -74 M112 -6 q40 -20 26 -74" fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" /></g>
      {/* ramo de flores secas */}
      <g transform="translate(130 420) rotate(24)"><path d="M0 130 Q-6 0 10 -110 M0 60 Q-40 30 -52 -30 M2 40 Q46 0 52 -60" fill="none" stroke="#6f8a50" strokeWidth={8} strokeLinecap="round" />{[[10, -116], [-54, -38], [54, -68]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={17 * Math.cos((g * Math.PI) / 180)} cy={17 * s_((g * Math.PI) / 180)} r={14} fill={i === 1 ? "#f0c768" : "#e2705a"} stroke={L} strokeWidth={3} />)}<circle r={9} fill="#fbe2a0" stroke={L} strokeWidth={2.4} /></g>)}</g>
      {/* biscoitos */}
      {[[1800, 800], [1738, 880], [1845, 900]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={46} fill="#e0a85c" {...J} />{[[-14, -10], [16, -4], [-4, 18]].map(([dx, dy], j) => <circle key={j} cx={dx} cy={dy} r={6} fill="#6b3f24" />)}</g>)}
    </g>
  </g>
);
/** capa + miolo do álbum: páginas x 300–958 e 962–1620, y 160–915 */
export const AlbumBase: React.FC = () => (
  <g filter="url(#t2)">
    <path d="M286 176 L1656 176 L1668 944 L274 944 Z" fill={L} opacity={0.18} />
    <path d="M272 144 L1650 140 L1656 926 L266 930 Z" fill="#8f3a26" {...J} strokeWidth={6} />
    <path d="M300 160 L958 172 L958 910 L300 902 Z" fill="#f1dcae" {...J} /><path d="M962 172 L1622 160 L1622 902 L962 910 Z" fill="#f1dcae" {...J} />
    <path d="M312 910 L950 918 M970 918 L1610 910" stroke="#d6bd86" strokeWidth={5} fill="none" />
    <path d="M936 176 L958 172 L958 910 L936 906 Z M962 172 L984 176 L984 906 L962 910 Z" fill={L} opacity={0.12} />
    <path d="M960 170 L960 912" stroke={L} strokeWidth={5} />
  </g>
);
/** braço de lã vindo de fora até o casco (x1,y1) */
export const BracoFora: React.FC<{ x0: number; y0: number; x1: number; y1: number; s?: number }> = ({ x0, y0, x1, y1, s = 1 }) => {
  const n = 34, cs = Array.from({ length: n }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t + 60 * s_(Math.PI * t), y0 + (y1 - y0) * t, (74 - 22 * t) * s] as const; });
  return (
    <g filter="url(#t2)">
      <g fill={L} stroke={L} strokeWidth={10}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g fill={MASC.la}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
      <g transform={`translate(${x1} ${y1}) rotate(${(Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI + 90}) scale(${s})`}><path d="M-46 30 L-40 -30 Q-36 -58 0 -58 Q36 -58 40 -30 L46 30 Q0 52 -46 30 Z" fill={MASC.casco} {...J} strokeWidth={5.5} /><path d="M0 -56 L0 -10" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
    </g>
  );
};

// ================================================================= LUCAS 16 — teatrinho de papel recortado
const Recorte: React.FC<{ d: string; fill: string }> = ({ d, fill }) => <g><path d={d} fill={L} opacity={0.14} transform="translate(10 12)" /><path d={d} fill="#fffaf0" stroke={L} strokeWidth={17} strokeLinejoin="round" /><path d={d} fill="#fffaf0" stroke="#fffaf0" strokeWidth={9} strokeLinejoin="round" /><path d={d} fill={fill} stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>;
/** cenário: vale seco à esquerda (chão y=850), abismo no meio (x 800–1180), jardim à direita (chão y=800). `moldura` = páginas do livro pop-up */
export const Lugar: React.FC<{ a: number; moldura?: boolean; children?: React.ReactNode }> = ({ a, moldura, children }) => (
  <g>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#f7e2b4" />
    <path d="M960 -300 L2220 -300 L2220 700 L1060 700 Z" fill="#bfe0ea" />
    <g filter="url(#t2)">
      {/* sol forte sobre o vale */}
      <g transform="translate(700 170)">{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * 25.7 + a * 8})`} d="M0 -104 L0 -140" stroke="#e8973a" strokeWidth={12} strokeLinecap="round" />)}<circle r={84} fill="#fbd26a" {...J} /></g>
      <Nuvem2 x={1420 + 14 * s_(a * 0.7)} y={180} s={1.2} /><Nuvem2 x={1790 - 10 * s_(a * 0.5)} y={330} s={0.8} />
      {/* mesas secas ao fundo */}
      <Recorte d="M-300 640 L-300 390 L-60 380 L20 470 L120 470 L170 360 L370 354 L430 500 L560 520 L640 430 L790 440 L880 640 Z" fill="#e8b27a" />
      <path d="M-200 450 L-40 448 M200 420 L360 416 M660 480 L780 484 M180 500 L380 496" stroke={L} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
      {/* morros do jardim */}
      <Recorte d="M1090 640 Q1230 420 1420 520 Q1570 380 1760 470 Q1900 420 2220 500 L2220 660 Z" fill="#b9d38c" />
      <Arvore2 x={1330} y={620} s={0.62} seed={5} longe /><Arvore2 x={1660} y={580} s={0.75} seed={9} longe />
      {/* abismo */}
      <path d="M780 640 L1200 640 L1240 1400 L720 1400 Z" fill="#c99467" />
      <path d="M850 690 L1130 690 L1100 1400 L880 1400 Z" fill="#a9714f" /><path d="M910 750 L1070 750 L1040 1400 L940 1400 Z" fill="#8a5a43" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${880 + i * 70} ${790 + i * 70} q40 -20 80 0`} stroke="#e8d3ae" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />)}
      {/* paredão e chão do vale */}
      <Recorte d="M-300 700 L300 690 L760 704 L830 730 L800 800 L850 860 L812 950 L860 1060 L830 1400 L-300 1400 Z" fill="#dc9d62" />
      <path d="M760 720 L740 820 L790 880 L750 960 L800 1100 M640 880 L680 960 L650 1040" stroke={L} strokeWidth={4} fill="none" opacity={0.45} />
      <path d="M90 790 l60 24 l-20 36 M150 814 l56 -10 M420 920 l70 -20 l40 30 M320 760 l30 30 l50 -6 M520 1000 l-50 30" stroke="#8a5631" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
      <Pedra2 x={90} y={900} s={2} cor="#c98d58" /><Pedra2 x={700} y={780} s={1.3} cor="#c98d58" />
      <g transform="translate(150 730)"><path d="M0 0 L-4 -90 M-2 -50 L-40 -84 M-2 -66 L34 -104 M-20 -68 L-22 -96 M18 -86 L44 -84" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M0 0 L-4 -90 M-2 -50 L-40 -84 M-2 -66 L34 -104" stroke="#a37450" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
      {/* jardim */}
      <Recorte d="M1180 672 Q1340 640 1580 668 Q1860 640 2220 664 L2220 1400 L1150 1400 L1190 1010 L1140 900 L1196 810 L1150 720 Z" fill="#9cc26e" />
      <path d="M1185 700 L1215 800 L1170 900 L1220 1010" stroke={L} strokeWidth={4} fill="none" opacity={0.4} />
      <path d={`M1900 690 Q1760 760 1840 850 Q1900 930 1760 1100 L1930 1100 Q2040 930 1960 840 Q1890 770 2000 690 Z`} fill="#8fcbdc" {...J} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${1846 + i * 16} ${790 + i * 100 + ((a * 30) % 40)} q18 -8 36 0`} stroke="#fffaf0" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <Palmeira2 x={1860} y={720} s={1.15} espelha />
      <Flores2 pts={[[1250, 870, 1.3], [1310, 990, 1.1], [1720, 900, 1.4], [1680, 1040, 1], [1490, 1060, 1.2], [2000, 930, 1.3]]} />
      <Tufos pts={[[1230, 760, 1.2], [1600, 780, 1], [1740, 720, 1.1], [1400, 960, 1.4]]} />
    </g>
    {/* calor tremulando */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 190} ${640 - ((a * 46 + i * 33) % 90)} q18 -22 0 -44 q-18 -22 0 -44`} stroke="#e8973a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />)}
    {children}
    {moldura && <g filter="url(#t2)">
      <path d="M-20 1012 Q500 962 960 1040 Q1420 962 1940 1012 L1940 1120 L-20 1120 Z" fill="#fbf1d6" {...J} strokeWidth={6} />
      <path d="M-20 1040 Q500 990 960 1064 Q1420 990 1940 1040 M960 1040 L960 1120" stroke={L} strokeWidth={3} fill="none" opacity={0.5} />
      {[[24, 0], [1896, 1]].map(([x, i]) => <path key={i} d={`M${x} 280 Q${x + (i ? -36 : 36)} 640 ${x} 1012`} stroke="#8f3a26" strokeWidth={46} fill="none" />)}
    </g>}
  </g>
);
export const RICO4: Pessoa2Props = { id: "p4rico", ...RICO_A };
export const Leque: React.FC<{ rot: number }> = ({ rot }) => <g transform={`rotate(${rot})`}><path d="M0 0 L0 -26" {...J} strokeWidth={8} /><path d="M0 -24 C-56 -30 -62 -100 0 -112 C62 -100 56 -30 0 -24 Z" fill="#d9b85c" {...J} /><path d="M0 -26 L0 -100 M0 -34 L-30 -86 M0 -34 L30 -86" stroke={L} strokeWidth={2.6} opacity={0.6} /></g>;
export const Gotas: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1].map((i) => { const p = (a * 1.1 + i * 0.5) % 1; return <path key={i} transform={`translate(${i ? 62 : -62} ${p * 42})`} opacity={1 - p * 0.6} d="M0 -12 q10 16 0 22 q-10 -6 0 -22 z" fill="#bfdcea" stroke={L} strokeWidth={2.4} />; })}</g>;
export const LAZARO: Omit<Pessoa2Props, "id"> = { tunica: "#e7d9b8", faixa: "#7da05c", cabeloTipo: "curto", cabelo: "#2a1d17", barba: "curta", pele: PELE.media };
/** Abraão com Lázaro ao lado, no jardim. origem = pés de Abraão */
export const AbraaoLazaro: React.FC<{ a: number; id: string; abr?: Partial<Pessoa2Props> }> = ({ a, id, abr }) => (
  <g>
    <g transform={`translate(118 -10) scale(0.92)`}><Pessoa2 id={`p4lz${id}`} {...LAZARO} expr="sorri" vira={-0.4} incl={-3 + 2 * s_(a * 2.2)} maoE={[-40, -150]} maoD={[66, -128]} /></g>
    <Pessoa2 id={`p4ab${id}`} {...ABRAAO2} expr="calmo" vira={-0.6} incl={1.5 * s_(a * 1.8)} {...abr} />
  </g>
);

// ================================================================= tábuas, pergaminho, envelope, Bíblia fechada
export const TabuasG: React.FC = () => (
  <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 40} 0) rotate(${l * 4})`}><path d="M-38 70 L-38 -40 C-38 -88 38 -88 38 -40 L38 70 Z" fill="#d8cdb8" {...J} /><path d="M-24 -38 L24 -38 M-24 -14 L22 -14 M-24 10 L24 10 M-24 34 L20 34" stroke={L} strokeWidth={4.5} strokeLinecap="round" opacity={0.55} /></g>)}</g>
);
/** rolo que desenrola para baixo; origem = centro do rolo de cima */
export const Rolo: React.FC<{ k: number; w?: number; h?: number }> = ({ k, w = 150, h = 190 }) => (
  <g>
    <path d={`M${-w / 2 + 8} 0 L${w / 2 - 8} 0 L${w / 2 - 8} ${24 + h * k} L${-w / 2 + 8} ${24 + h * k} Z`} fill="#fbf1d6" {...J} />
    {k > 0.3 && Array.from({ length: Math.floor((h * k) / 30) }, (_, i) => <path key={i} d={`M${-w / 2 + 28} ${34 + i * 30} L${w / 2 - 28 - (i % 3) * 14} ${34 + i * 30}`} stroke="#5c4a36" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
    {[0, 24 + h * k].map((y, i) => <g key={i} transform={`translate(0 ${y})`}><rect x={-w / 2 - 8} y={-13} width={w + 16} height={26} rx={13} fill="#e8d3a0" {...J} /><circle cx={-w / 2 - 14} r={9} fill="#8b5a35" {...J} /><circle cx={w / 2 + 14} r={9} fill="#8b5a35" {...J} /></g>)}
  </g>
);
export const Envelope: React.FC = () => (
  <g filter="url(#t2)">
    <path d="M-270 -170 L270 -170 L270 180 L-270 180 Z" fill="#fbeed4" {...J} strokeWidth={7} />
    <path d="M-270 180 L-60 10 M270 180 L60 10" {...J} fill="none" />
    <path d="M-270 -170 L0 40 L270 -170 Z" fill="#f1dcae" {...J} strokeWidth={6} />
    <circle cx={0} cy={34} r={44} fill="#b4452f" {...J} /><Coracao x={0} y={32} s={0.7} />
    <text x={0} y={148} fontFamily={FONTE.titulo} fontSize={104} fill={COR.verm} textAnchor="middle" letterSpacing={6}>RECADO</text>
  </g>
);
/** Bíblia fechada, em pé. origem = centro; 340×460 */
export const BibliaCapa: React.FC = () => (
  <g filter="url(#t2)">
    <path d="M150 -218 L186 -200 L186 244 L150 230 Z" fill="#fbf1d6" {...J} /><path d="M162 -200 L162 226 M174 -196 L174 232" stroke="#d6c39a" strokeWidth={4} />
    <path d="M-170 -230 L154 -230 L154 230 L-170 230 Z" fill="#7b4a2c" {...J} strokeWidth={7} />
    <path d="M-170 230 L-138 244 L186 244 L154 230 Z" fill="#6b3f24" {...J} />
    <path d="M-128 -230 L-128 230" stroke="#5a3219" strokeWidth={14} />
    <rect x={-104} y={-206} width={236} height={412} rx={8} fill="none" stroke="#dcaa48" strokeWidth={6} />
    <path d="M14 -124 L14 112 M-56 -52 L84 -52" stroke={L} strokeWidth={38} strokeLinecap="round" /><path d="M14 -124 L14 112 M-56 -52 L84 -52" stroke="#e7b94f" strokeWidth={23} strokeLinecap="round" />
    <path d="M60 244 L60 306 L74 290 L88 310 L88 244" fill="#b4452f" {...J} />
  </g>
);
