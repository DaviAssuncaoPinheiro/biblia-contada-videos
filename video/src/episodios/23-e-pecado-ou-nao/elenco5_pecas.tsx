// Peças da PARTE 5 do ep. 23 (igreja que racha, apê com sacada, caixa de mudança, caixinha de aliança, "?" da dúvida, campo).
// Tudo ao vivo (SVG), estilo v2: traço #3b2416, cor chapada. Cada peça é função do tempo.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { Arvore2, Casa2, Ceu2, Morro2, Nuvem2, Tufos } from "../../estilo/v2/cenario2";

const L = M.linha;
type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ================================================================== IGREJA (fachada que racha ao meio)
/** zigue-zague da rachadura (x relativo ao centro 960) */
const ZIG: Pt[] = [[975, -200], [975, 120], [940, 220], [996, 340], [944, 470], [992, 600], [950, 760], [972, 900], [960, 1300]];
const zigPts = ZIG.map(([x, y]) => `${x},${y}`).join(" ");
const CorpoIgreja: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {/* torre */}
    <path d="M850 470 L850 190 L1070 190 L1070 470 Z" fill="#ecd9b0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M820 200 L960 40 L1100 200 Z" fill="#b0563f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M960 40 L960 -30 M930 -2 L990 -2" stroke={L} strokeWidth={9} strokeLinecap="round" />
    <rect x={925} y={230} width={70} height={110} rx={35} fill="#6b4a36" stroke={L} strokeWidth={4.5} />
    <path d="M925 290 L995 290" stroke={L} strokeWidth={3} opacity={0.5} />
    <g transform={`translate(960 232) rotate(${Math.sin(a * 5) * 3})`}><path d="M-16 0 Q-18 28 -22 36 L22 36 Q18 28 16 0 Z" fill="#dcaa48" stroke={L} strokeWidth={3.4} /></g>
    {/* nave */}
    <path d="M560 470 L560 900 L1360 900 L1360 470 L960 400 Z" fill="#f1e0b8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M540 480 L960 380 L1380 480" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
    <path d="M540 480 L960 380 L1380 480 L1380 506 L540 506 Z" fill="#b0563f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    {/* janelas */}
    {[640, 760, 1080, 1200].map((x, i) => (
      <g key={i}>
        <path d={`M${x} 700 L${x} 590 Q${x + 40} 530 ${x + 80} 590 L${x + 80} 700 Z`} fill={i % 2 ? "#e8a07a" : "#9fcbe0"} stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={`M${x + 40} 560 L${x + 40} 700 M${x} 640 L${x + 80} 640`} stroke={L} strokeWidth={3} />
      </g>
    ))}
    {/* porta */}
    <path d="M900 900 L900 740 Q960 660 1020 740 L1020 900 Z" fill="#8a5631" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M960 700 L960 900" stroke={L} strokeWidth={4} />
    <circle cx={945} cy={820} r={6} fill="#dcaa48" stroke={L} strokeWidth={2.5} /><circle cx={975} cy={820} r={6} fill="#dcaa48" stroke={L} strokeWidth={2.5} />
    {/* degraus */}
    <path d="M520 900 L1400 900 L1420 940 L500 940 Z" fill="#cdbfa6" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);
/** a igreja inteira; `sep` = px de afastamento das metades (0 = inteira); `racha` 0..1 = quanto da rachadura já apareceu */
export const Igreja5: React.FC<{ a: number; sep?: number; racha?: number; incl?: number }> = ({ a, sep = 0, racha = 0, incl = 0 }) => (
  <g>
    <defs>
      <clipPath id="igL5"><polygon points={`-200,-200 ${zigPts} -200,1300`} /></clipPath>
      <clipPath id="igR5"><polygon points={`2120,-200 ${zigPts} 2120,1300`} /></clipPath>
      <clipPath id="igS5"><polygon points="560,900 560,480 850,455 850,200 820,200 960,40 1100,200 1070,200 1070,455 1360,480 1360,900" /></clipPath>
    </defs>
    {sep > 2 && <g clipPath="url(#igS5)"><rect x={960 - sep - 20} y={30} width={sep * 2 + 40} height={915} fill="#fff1c9" opacity={0.85} /><rect x={960 - sep * 0.5} y={30} width={sep} height={915} fill="#ffe08a" opacity={0.7} filter="url(#bri2)" /></g>}
    <g transform={`translate(${-sep} 0) rotate(${-incl} 560 940)`}><g clipPath="url(#igL5)"><CorpoIgreja a={a} /></g>{sep > 2 && <g clipPath="url(#igS5)"><polyline points={zigPts} fill="none" stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>}</g>
    <g transform={`translate(${sep} 0) rotate(${incl} 1360 940)`}><g clipPath="url(#igR5)"><CorpoIgreja a={a} /></g>{sep > 2 && <g clipPath="url(#igS5)"><polyline points={zigPts} fill="none" stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>}</g>
    {racha > 0 && sep <= 2 && (
      <path d={ZIG.slice(1, 8).map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1100} strokeDashoffset={1100 * (1 - c01(racha))} />
    )}
  </g>
);

// ================================================================== APÊ (prédio com sacada) + chão
/** cenário do apê: céu, prédio com sacada, chão de calçada. Tia fica entre `PredioFundo5` e `PredioFrente5`. */
export const PredioFundo5: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="dia" id="ap5" />
    <Nuvem2 x={380 + Math.sin(a * 0.3) * 14} y={170} s={1.1} /><Nuvem2 x={1560 - Math.sin(a * 0.25) * 18} y={90} s={0.8} op={0.9} />
    <Morro2 d="M-200 760 C100 640 360 660 640 740 C800 780 900 780 1000 760 L1000 1000 L-200 1000 Z" cor="#bcd39e" longe />
    <Arvore2 x={210} y={880} s={1.25} seed={5} />
    {/* prédio */}
    <path d="M880 70 L1960 70 L1960 920 L880 920 Z" fill="#e8b99b" stroke={L} strokeWidth={5.5} strokeLinejoin="round" />
    <path d="M860 70 L1960 70" stroke={L} strokeWidth={14} strokeLinecap="round" />
    {[[1500, 150], [1730, 150], [1500, 390], [1730, 390]].map(([x, y], i) => (
      <g key={i}>
        <rect x={x} y={y} width={150} height={190} fill="#cfe4ef" stroke={L} strokeWidth={4.5} />
        <path d={`M${x + 75} ${y} L${x + 75} ${y + 190} M${x} ${y + 95} L${x + 150} ${y + 95}`} stroke={L} strokeWidth={3.4} />
        <rect x={x - 12} y={y + 190} width={174} height={16} rx={4} fill="#d9b98c" stroke={L} strokeWidth={4} />
      </g>
    ))}
    {/* porta térrea */}
    <path d="M980 920 L980 730 Q1050 660 1120 730 L1120 920 Z" fill="#8a5631" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={1100} cy={830} r={7} fill="#dcaa48" stroke={L} strokeWidth={3} />
    {/* porta de vidro da sacada (atrás da tia) */}
    <rect x={960} y={290} width={250} height={330} fill="#6f5a4c" stroke={L} strokeWidth={5} />
    <rect x={978} y={308} width={214} height={312} fill="#f2e6c9" stroke={L} strokeWidth={3} />
    <path d="M960 290 Q1000 400 975 620 L960 620 Z" fill="#e7a07a" stroke={L} strokeWidth={3.4} />
    <path d="M1210 290 Q1170 400 1195 620 L1210 620 Z" fill="#e7a07a" stroke={L} strokeWidth={3.4} />
    {/* laje da sacada */}
    <path d="M900 620 L1440 620 L1440 650 L900 650 Z" fill="#c9b79a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    {/* calçada */}
    <rect x={-200} y={920} width={2320} height={400} fill="#d9c39b" />
    <path d="M-200 920 L2120 920" stroke={L} strokeWidth={5} />
    <path d="M-200 1010 L2120 1010 M300 920 L180 1010 M900 920 L840 1010 M1500 920 L1560 1010" stroke={L} strokeWidth={3} opacity={0.3} />
    <Tufos pts={[[60, 925, 1], [420, 930, 1], [1740, 928, 1]]} />
  </g>
);
export const PredioFrente5: React.FC = () => (
  <g>
    {/* grade da sacada na frente das pernas da tia */}
    <path d="M900 545 L1440 545" stroke={L} strokeWidth={9} strokeLinecap="round" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${915 + i * 46} 550 L${915 + i * 46} 620`} stroke={L} strokeWidth={6} strokeLinecap="round" />)}
    <path d="M900 585 L1440 585" stroke={L} strokeWidth={5} />
  </g>
);

// ================================================================== caixa de mudança
export const Caixa5: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; s?: number; op?: number; planta?: boolean; texto?: string }> = ({ x, y, w = 170, h = 130, rot = 0, s = 1, op = 1, planta, texto = "FRÁGIL" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op} filter="url(#t2)">
    {planta && (
      <g>
        <path d={`M-14 ${-h / 2} q-30 -50 -62 -64 M0 ${-h / 2} q-6 -64 10 -96 M12 ${-h / 2} q30 -40 64 -52`} stroke="#5f8a62" strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={`M-30 ${-h / 2} L30 ${-h / 2} L22 ${-h / 2 - 34} L-22 ${-h / 2 - 34} Z`} fill="#c46a3a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
    )}
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill="#d6a56c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2 - 10} ${-h / 2 + 22} L${-w / 2 + 10} ${-h / 2 + 22} Z`} fill="#c08350" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d={`M-22 ${-h / 2} L-22 ${-h / 2 + 22} M22 ${-h / 2} L22 ${-h / 2 + 22}`} stroke={L} strokeWidth={3} />
    <rect x={-22} y={-h / 2} width={44} height={h * 0.55} fill="#e9d3a0" stroke={L} strokeWidth={3} opacity={0.9} />
    <text x={0} y={h * 0.26} fontFamily={FONTE.titulo} fontSize={30} fill={L} textAnchor="middle" opacity={0.7} letterSpacing={2}>{texto}</text>
  </g>
);

// ================================================================== alianças, caixinha, coração, faíscas
export const Alianca5: React.FC<{ x: number; y: number; r?: number; rot?: number; pedra?: boolean }> = ({ x, y, r = 18, rot = 0, pedra }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.62} fill="none" stroke={L} strokeWidth={r * 0.52 + 3} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.62} fill="none" stroke="#f0c768" strokeWidth={r * 0.52} />
    <path d={`M${-r * 0.5} ${-r * 0.5} q${r * 0.4} ${-r * 0.2} ${r * 0.9} 0`} stroke="#fffaf0" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.85} />
    {pedra && <path d={`M-6 ${-r * 0.7 - 2} l6 -9 l6 9 l-6 6 z`} fill="#cfe9f5" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />}
  </g>
);
/** caixinha de aliança. `abre` 0..1 (tampa), `a` p/ o brilho */
export const CaixinhaAlianca5: React.FC<{ x: number; y: number; s?: number; abre?: number; a: number; brilho?: number }> = ({ x, y, s = 1, abre = 0, a, brilho = 0 }) => {
  const lid = 1 - 2 * c01(abre); // 1 = fechada (cobre), -1 = aberta (para cima)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
      {brilho > 0 && <ellipse cx={0} cy={-20} rx={120} ry={80} fill="#fff3c4" opacity={0.45 * brilho} filter="url(#bri2)" />}
      <path d="M-78 -8 L78 -8 L84 62 L-84 62 Z" fill="#8f3427" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-78 -8 L78 -8" stroke="#dcaa48" strokeWidth={5} />
      <path d="M-78 -8 L-78 -42 L78 -42 L78 -8 Z" fill="#b4452f" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
      <path d="M0 -42 L0 -8" stroke={L} strokeWidth={3} opacity={0.5} />
      {abre > 0.25 && (
        <g>
          <Alianca5 x={-30} y={-26} r={20} pedra />
          <Alianca5 x={30} y={-26} r={20} />
        </g>
      )}
      <g transform={`translate(0 -42) scale(1 ${lid})`}>
        <path d="M-80 0 L80 0 L80 36 L-80 36 Z" fill="#8f3427" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-80 0 L80 0" stroke="#dcaa48" strokeWidth={5} />
        {lid < 0 && <path d="M-68 8 L68 8 L68 28 L-68 28 Z" fill="#e8c7a8" opacity={0.7} />}
      </g>
      {abre > 0.25 && [[-30, -44, 14], [32, -38, 11], [4, -66, 9]].map(([px, py, r], i) => {
        const k = 0.35 + 0.65 * Math.abs(Math.sin(a * 5 + i * 1.9)) * c01((abre - 0.2) * 3);
        const R = r * k * 1.6;
        return <path key={i} d={`M${px} ${py - R} Q${px + R * 0.18} ${py - R * 0.18} ${px + R} ${py} Q${px + R * 0.18} ${py + R * 0.18} ${px} ${py + R} Q${px - R * 0.18} ${py + R * 0.18} ${px - R} ${py} Q${px - R * 0.18} ${py - R * 0.18} ${px} ${py - R} Z`} fill="#fffaf0" stroke={L} strokeWidth={2.2} />;
      })}
    </g>
  );
};
export const Coracao5: React.FC<{ x: number; y: number; s?: number; cor?: string; rot?: number; op?: number }> = ({ x, y, s = 1, cor = "#d8604a", rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d="M0 40 C-60 0 -52 -42 -26 -42 C-10 -42 0 -30 0 -22 C0 -30 10 -42 26 -42 C52 -42 60 0 0 40 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-30 -22 q6 -10 16 -8" stroke="#fffaf0" strokeWidth={4.6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
/** coraçõezinhos que sobem a partir de `t0` */
export const ChuvaCoracao5: React.FC<{ a: number; t0: number; x: number; y: number; n?: number }> = ({ a, t0, x, y, n = 5 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const t = t0 + i * 0.16, p = (a - t) / 1.2;
      if (p < 0 || p > 1) return null;
      return <Coracao5 key={i} x={x + (i - (n - 1) / 2) * 56 + Math.sin(a * 4 + i) * 12} y={y - p * 190 - i * 10} s={0.34 + 0.12 * (i % 2)} op={1 - p * p} rot={(i - 2) * 9} />;
    })}
  </g>
);
export const Faisca5: React.FC<{ x: number; y: number; r?: number; op?: number }> = ({ x, y, r = 20, op = 1 }) => (
  <path d={`M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`} fill="#fffaf0" stroke={L} strokeWidth={2.4} opacity={op} />
);
/** estouro (poof) de estrelinhas e fumaça no instante t */
export const Poof5: React.FC<{ a: number; t: number; x: number; y: number; r?: number }> = ({ a, t, x, y, r = 130 }) => {
  const p = (a - t) / 0.7;
  if (p < 0 || p > 1) return null;
  return (
    <g opacity={1 - p * p}>
      <circle cx={x} cy={y} r={r * (0.35 + 0.6 * p)} fill="#fff3c4" opacity={0.45} filter="url(#bri2)" />
      {Array.from({ length: 9 }, (_, i) => {
        const ang = (i / 9) * Math.PI * 2 + 0.3, d = r * (0.5 + p * 1.1);
        return <Faisca5 key={i} x={x + Math.cos(ang) * d} y={y + Math.sin(ang) * d * 0.8} r={10 + (i % 3) * 5} />;
      })}
    </g>
  );
};

// ================================================================== "?" da dúvida
export const Interrog5: React.FC<{ x: number; y: number; s?: number; rot?: number; cor?: string }> = ({ x, y, s = 1, rot = 0, cor = "#6f8fbf" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <text x={4} y={8} fontFamily={FONTE.titulo} fontSize={330} fill={L} textAnchor="middle">?</text>
    <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={330} fill={cor} textAnchor="middle" stroke={L} strokeWidth={9} paintOrder="stroke">?</text>
  </g>
);

// ================================================================== campo (R7)
export const Campo5: React.FC<{ a: number; tipo?: "aurora" | "dia" | "gloria" }> = ({ a, tipo = "aurora" }) => (
  <g>
    <Ceu2 tipo={tipo} id="cp5" />
    <Nuvem2 x={420 + Math.sin(a * 0.3) * 16} y={190} s={1.15} /><Nuvem2 x={1460 - Math.sin(a * 0.25) * 20} y={120} s={0.9} op={0.9} />
    <Morro2 d="M-200 720 C100 600 420 610 760 690 C1100 770 1400 610 2120 640 L2120 1100 L-200 1100 Z" cor="#c3d6a4" longe />
    <Casa2 x={1560} y={720} w={150} h={110} longe /><Casa2 x={1740} y={730} w={120} h={90} longe cor="#ead3a4" />
    <Arvore2 x={1090} y={760} s={0.7} seed={8} longe />
    <Morro2 d="M-200 880 C200 810 600 830 1000 870 C1400 910 1700 840 2120 850 L2120 1200 L-200 1200 Z" cor="#a9c585" />
    <Tufos pts={[[120, 905, 1], [520, 930, 1], [900, 990, 1], [1500, 960, 1], [1810, 930, 1]]} />
  </g>
);
