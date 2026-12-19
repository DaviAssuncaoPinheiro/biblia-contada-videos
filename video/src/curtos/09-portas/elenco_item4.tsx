// Curto 09 — ELENCO só do ITEM 4 ("a casa limpa", Mt 12:43-45). ids SVG com prefixo "v9".
//   SalaLimpa (sala vazia e brilhando: piso espelhado, sofá com 3 almofadas alinhadas, vassoura encostada, janela de luz fria,
//   marca clara da cruz que tiraram da parede, porta à esquerda que abre pro escuro; `vazia` cobre os móveis com lençol e esfria tudo)
//   · Vassoura · CarimboNumero (selo redondo "4" que cai e voa pro rastreador) · LetreiroPergunta ("LIMPA" + "?" pulando)
// Estilo Mascote v2: linha marrom #3b2416, cor chapada, url(#t2). Luz NEUTRA-FRIA (casa sem Deus): branco, cinza-azulado, sem dourado.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { OlhosNoEscuro, Sombra } from "./elenco_portas";
import type { Pt } from "./comum";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const est4 = (R: number) => `M0 ${f1(-R)} Q${f1(R * 0.16)} ${f1(-R * 0.16)} ${f1(R)} 0 Q${f1(R * 0.16)} ${f1(R * 0.16)} 0 ${f1(R)} Q${f1(-R * 0.16)} ${f1(R * 0.16)} ${f1(-R)} 0 Q${f1(-R * 0.16)} ${f1(-R * 0.16)} 0 ${f1(-R)} Z`;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const st = (sw = 4, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
/** volta com overshoot */
const back = (t: number) => { const k = 2.2, u = c01(t) - 1; return 1 + (k + 1) * u * u * u + k * u * u; };

// paleta da sala (neutra-fria)
const PAREDE = "#d3d8dc", PAREDE2 = "#c7cdd3", LAMBRI = "#b7c2c6", LAMBRI2 = "#a3afb4", RODA = "#f5f4ee";
const SOFA = "#a5bcbd", SOFA2 = "#8ea7a9", SOFA3 = "#b9cdcc", ALMO = "#f3efe4", ALMO2 = "#d9d2c0";
const PISO = "#d8c29c", PISO2 = "#bfa67d", LENCOL = "#efeee9", LENCOL2 = "#d9d9d6";

// ------------------------------------------------------------------ geometria (coords de TELA, 1080×1920 com sangria)
export const SALA4 = {
  chao: 1180,
  porta: { x0: 40, x1: 220, y0: 560, y1: 1180 },
  janela: { x0: 470, x1: 730, y0: 380, y1: 800 },
  /** marca clara da cruz que tiraram da parede (centro do cruzamento) */
  cruz: [345, 608] as Pt,
  sofa: { x0: 316, x1: 804, topo: 872, cx: 560 },
  /** centro das 3 almofadas (a do meio é a que "ajeita") */
  almofadas: [[452, 962], [560, 958], [668, 962]] as Pt[],
  /** pé da vassoura encostada e topo do cabo */
  vassoura: [298, 1176] as Pt, vassouraTopo: [262, 768] as Pt,
  mesinha: [872, 1180] as Pt,
  /** o brilho do chão onde a câmera dá zoom em "Limpa?" (e onde aparecem os olhos no reflexo) */
  brilho: [430, 1500] as Pt,
  luminaria: [560, 300] as Pt,
  /** escala da Sombra refletida no piso ("Limpa?") */
  sombraReflexo: 0.62,
} as const;

// ================================================================== VASSOURA
/** Vassoura de palha. Origem = meio da ponta das cerdas (no chão); o cabo sobe pra −y (comprimento ≈ 420·s). `varre` 0..1 deforma as cerdas. */
export const Vassoura: React.FC<{ s?: number; dobra?: number }> = ({ s = 1, dobra = 0 }) => {
  const d = dobra * 26;
  return (
    <g transform={`scale(${s})`}>
      {/* cabo */}
      <path d="M0 -118 L0 -420" stroke={L} strokeWidth={17} strokeLinecap="round" />
      <path d="M0 -118 L0 -420" stroke="#c99a62" strokeWidth={10} strokeLinecap="round" />
      <path d="M-2 -150 L-2 -400" stroke="#e2bf8c" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <circle cx={0} cy={-424} r={7} fill="#c0503a" {...st(3)} />
      {/* cerdas em leque */}
      <path d={`M-22 -122 L22 -122 L${f1(52 + d)} -6 Q${f1(d)} 6 ${f1(-52 + d)} -6 Z`} fill="#e9c877" {...st()} />
      {[-36, -22, -8, 6, 20, 34].map((x, i) => <path key={i} d={`M${f1(x * 0.35)} -112 L${f1(x + d * 0.9)} -6`} stroke="#b8913f" strokeWidth={2.4} opacity={0.7} />)}
      {/* amarração */}
      <rect x={-26} y={-136} width={52} height={20} rx={5} fill="#c0503a" {...st(3.4)} />
      <path d="M-24 -126 L24 -126" stroke="#f1d6a8" strokeWidth={2.4} strokeDasharray="5 5" opacity={0.8} />
    </g>
  );
};

// ================================================================== ALMOFADA
/** almofada quadrada fofa (centro na origem, ~108 px), com o "golpe de caratê" em cima (bem arrumada) */
const Almofada: React.FC<{ fill?: string; listra?: string }> = ({ fill = ALMO, listra = "#9fb6c8" }) => (
  <g>
    <path d="M-50 -46 Q-12 -38 0 -54 Q12 -38 50 -46 Q58 0 50 46 Q0 56 -50 46 Q-58 0 -50 -46 Z" fill={fill} {...st()} />
    <path d="M-38 -30 Q0 -24 38 -30" stroke={listra} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-38 30 Q0 36 38 30" stroke={listra} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-50 -46 L-58 -54 M50 -46 L58 -54 M-50 46 L-58 54 M50 46 L58 54" stroke={L} strokeWidth={4} strokeLinecap="round" />
    <path d="M0 -50 Q-4 -30 0 -18" stroke={L} strokeWidth={2.6} fill="none" opacity={0.45} />
    <circle cx={0} cy={0} r={6} fill={ALMO2} stroke={L} strokeWidth={2.4} />
  </g>
);

// ================================================================== SALA LIMPA (e vazia)
export type SalaLimpaProps = {
  a: number;
  /** 0 = limpa e brilhando · 1 = VAZIA (lençóis nos móveis, luz cinza-fria, sem brilho) */
  vazia?: number;
  /** queda dos lençóis 0..1 (separado de `vazia` pra animar a queda) */
  lencol?: number;
  /** almofada do meio: 0 = torta · 1 = alinhada */
  ajeita?: number;
  /** porta da esquerda 0..1 (abre pro escuro com olhinhos) */
  porta?: number;
  /** olhinhos de brasa no escuro da porta 0..1 */
  olhosPorta?: number;
  /** escurece a sala 0..1 */
  escuro?: number;
  /** desenha a vassoura encostada */
  vassoura?: boolean;
  /** brilho que varre o chão (0..1 = posição; fora disso, nada) */
  varreBrilho?: number;
  /** olhos de brasa no reflexo do brilho do chão 0..1 */
  olhosReflexo?: number;
  /** tempo congelado dos brilhos (hit-stop): se dado, os brilhos usam este tempo */
  aBrilho?: number;
  id?: string;
};

/** os brilhos ✨ da sala limpa: [x, y, r, fase] */
const BRILHOS: [number, number, number, number][] = [
  [430, 1500, 34, 0], [640, 1380, 22, 1.3], [250, 1650, 26, 2.1], [820, 1560, 20, 0.7], [560, 1760, 28, 2.8], [140, 1450, 18, 1.9],
  [520, 470, 18, 0.4], [690, 640, 14, 2.4], [700, 905, 16, 1.1], [432, 912, 14, 2.9], [300, 1040, 14, 0.9], [890, 1000, 15, 1.6],
  [955, 1330, 18, 2.2], [360, 1260, 16, 3.3], [740, 1250, 14, 0.2],
];

export const SalaLimpa: React.FC<SalaLimpaProps> = ({
  a, vazia = 0, lencol, ajeita = 1, porta = 0, olhosPorta = 0, escuro = 0, vassoura = true, varreBrilho = -1, olhosReflexo = 0, aBrilho, id = "v9sl",
}) => {
  const vz = c01(vazia), lc = c01(lencol ?? vazia), po = c01(porta), es = c01(escuro);
  const ab = aBrilho ?? a;
  const P = SALA4.porta, J = SALA4.janela, FL = SALA4.chao;
  const brilhoK = 1 - vz;
  // ---------- porta da esquerda
  const portaG = (refl: boolean) => {
    const xr = mix(P.x1, P.x0 - 70, eo(po)), dy = 34 * Math.sin(Math.PI * 0.5 * po);
    return (
      <g>
        {/* batente */}
        <path d={`M${P.x0 - 22} ${P.y1} L${P.x0 - 22} ${P.y0 - 22} L${P.x1 + 22} ${P.y0 - 22} L${P.x1 + 22} ${P.y1} L${P.x1} ${P.y1} L${P.x1} ${P.y0} L${P.x0} ${P.y0} L${P.x0} ${P.y1} Z`} fill={RODA} {...st()} />
        {/* escuro atrás (só se abriu) */}
        {po > 0.003 && !refl && <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill="#120d1c" />}
        {po > 0.003 && !refl && <Glow id={`${id}pe`} cx={(P.x0 + P.x1) / 2} cy={P.y1 - 120} rx={140} ry={260} cor="#5b3f8f" op={0.55 * po} />}
        {po > 0.003 && !refl && olhosPorta > 0.01 && (
          <g transform={`translate(${f1((P.x0 + P.x1) / 2 + 20)} ${f1(P.y0 + 230)}) scale(.46)`}>
            <OlhosNoEscuro a={a} pares={1} acesos={c01(olhosPorta)} espalha={0} cabecas id={`${id}op`} />
          </g>
        )}
        {/* folha */}
        <path d={`M${P.x0} ${P.y0} L${f1(xr)} ${f1(P.y0 - dy)} L${f1(xr)} ${f1(P.y1 + dy * 0.5)} L${P.x0} ${P.y1} Z`} fill={cor("#cdd0ca", "#a9aeb4", po)} {...st()} />
        {po < 0.6 && (
          <g opacity={1 - po / 0.6}>
            <rect x={mix(P.x0, xr, 0.16)} y={P.y0 + 50} width={(xr - P.x0) * 0.68} height={210} rx={5} fill="none" stroke={L} strokeWidth={3} opacity={0.55} />
            <rect x={mix(P.x0, xr, 0.16)} y={P.y0 + 310} width={(xr - P.x0) * 0.68} height={250} rx={5} fill="none" stroke={L} strokeWidth={3} opacity={0.55} />
            <circle cx={xr - 22} cy={(P.y0 + P.y1) / 2 + 40} r={11} fill="#c9cdd2" {...st(3)} />
          </g>
        )}
      </g>
    );
  };
  // ---------- móveis (também refletidos no chão)
  const sofa = (refl: boolean) => {
    const S = SALA4.sofa;
    return (
      <g>
        <ellipse cx={S.cx} cy={FL + 4} rx={300} ry={22} fill="#2a2638" opacity={refl ? 0 : 0.34} />
        <ellipse cx={S.cx} cy={FL + 1} rx={250} ry={9} fill="#2a2638" opacity={refl ? 0 : 0.4} />
        {/* pés */}
        <path d="M346 1148 L350 1180 L364 1180 L368 1148 Z M752 1148 L756 1180 L770 1180 L774 1148 Z" fill="#8f7b62" {...st(3)} />
        {/* encosto */}
        <path d={`M${S.x0 + 34} 1040 L${S.x0 + 34} ${S.topo + 26} Q${S.x0 + 34} ${S.topo} ${S.x0 + 60} ${S.topo} L${S.x1 - 60} ${S.topo} Q${S.x1 - 34} ${S.topo} ${S.x1 - 34} ${S.topo + 26} L${S.x1 - 34} 1040 Z`} fill={SOFA} {...st()} />
        <path d={`M${S.x0 + 60} ${S.topo + 18} L${S.x1 - 60} ${S.topo + 18}`} stroke="#c4d6d5" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        <path d={`M${S.cx} ${S.topo + 10} L${S.cx} 1030`} stroke={L} strokeWidth={2.6} opacity={0.3} />
        {/* almofadas */}
        {!refl && SALA4.almofadas.map(([x, y], i) => {
          const tort = i === 1 ? 1 - c01(ajeita) : 0;
          return (
            <g key={i} transform={`translate(${f1(x + 30 * tort)} ${f1(y + 8 * tort)}) rotate(${f1(-21 * tort)})`}>
              <Almofada />
            </g>
          );
        })}
        {/* assento */}
        <path d={`M${S.x0 + 40} 1030 L${S.x1 - 40} 1030 Q${S.x1 - 30} 1062 ${S.x1 - 40} 1092 L${S.x0 + 40} 1092 Q${S.x0 + 30} 1062 ${S.x0 + 40} 1030 Z`} fill={SOFA3} {...st()} />
        <path d={`M${S.cx} 1032 L${S.cx} 1090`} stroke={L} strokeWidth={3} />
        {/* base */}
        <rect x={S.x0 + 8} y={1088} width={S.x1 - S.x0 - 16} height={62} rx={10} fill={SOFA2} {...st()} />
        {/* braços */}
        {[S.x0, S.x1 - 70].map((x, i) => (
          <g key={i}>
            <path d={`M${x} 1150 L${x} 980 Q${x} 952 ${x + 35} 952 Q${x + 70} 952 ${x + 70} 980 L${x + 70} 1150 Z`} fill={SOFA} {...st()} />
            <path d={`M${x + 12} 986 Q${x + 35} 966 ${x + 58} 986`} stroke="#c4d6d5" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
          </g>
        ))}
      </g>
    );
  };
  const mesinha = (refl: boolean) => {
    const [mx] = SALA4.mesinha;
    return (
      <g>
        {!refl && <ellipse cx={mx} cy={FL + 3} rx={70} ry={10} fill="#2a2638" opacity={0.3} />}
        <path d={`M${mx - 30} 1018 L${mx - 44} 1180 M${mx + 30} 1018 L${mx + 44} 1180 M${mx} 1018 L${mx} 1180`} stroke={L} strokeWidth={11} strokeLinecap="round" />
        <path d={`M${mx - 30} 1018 L${mx - 44} 1180 M${mx + 30} 1018 L${mx + 44} 1180 M${mx} 1018 L${mx} 1180`} stroke="#b9a184" strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={mx} cy={1014} rx={66} ry={16} fill="#cdb594" {...st()} />
        {!refl && (
          <g transform={`translate(${mx} 1004)`}>
            {/* vasinho com uma flor branca (só enfeite — nenhuma Bíblia, nenhuma luz) */}
            <path d="M0 -40 Q-4 -76 2 -104" stroke="#6f8a5a" strokeWidth={4} fill="none" />
            <path d="M2 -78 Q20 -90 26 -74 Q12 -70 2 -78 Z" fill="#8fb06c" stroke={L} strokeWidth={2.4} />
            <path d="M2 -104 C-14 -110 -16 -130 -4 -134 C0 -142 10 -142 12 -134 C22 -130 20 -110 2 -104 Z" fill="#fbfaf4" stroke={L} strokeWidth={2.6} />
            <path d="M-18 0 L-22 -44 L22 -44 L18 0 Z" fill="#e5e8ea" {...st(3.4)} />
            <path d="M-21 -32 L21 -32" stroke="#9fb6c8" strokeWidth={4} />
          </g>
        )}
      </g>
    );
  };
  const vassouraG = vassoura ? (() => {
    const [bx, by] = SALA4.vassoura, [tx, ty] = SALA4.vassouraTopo;
    const ang = (Math.atan2(tx - bx, -(ty - by)) * 180) / Math.PI;
    return <g><ellipse cx={bx} cy={by + 5} rx={58} ry={9} fill="#2a2638" opacity={0.3} /><g transform={`translate(${bx} ${by}) rotate(${f1(ang)})`}><Vassoura s={0.98} /></g></g>;
  })() : null;
  // ---------- lençóis (caem e cobrem o sofá e a mesinha)
  const lencois = lc > 0.001 ? (() => {
    const e = c01(lc), cai = 1 - eo(e), sq = 1 + 0.08 * Math.sin(Math.PI * c01((e - 0.6) / 0.4));
    const S = SALA4.sofa;
    const dSofa = `M${S.x0 - 12} 1182 C${S.x0 - 18} 1100 ${S.x0 - 14} 990 ${S.x0 + 4} 950 C${S.x0 + 20} 914 ${S.x0 + 60} 900 ${S.x0 + 90} 906
      C${S.x0 + 110} 872 ${S.x0 + 170} 868 ${S.x0 + 200} 890 C${S.x0 + 230} 866 ${S.x0 + 300} 862 ${S.x0 + 330} 888 C${S.x0 + 360} 866 ${S.x0 + 420} 872 ${S.x1 - 80} 904
      C${S.x1 - 40} 900 ${S.x1 - 10} 920 ${S.x1 + 6} 958 C${S.x1 + 18} 1000 ${S.x1 + 20} 1100 ${S.x1 + 14} 1182
      Q${S.x1 - 40} 1170 ${S.x1 - 90} 1184 Q${S.cx + 120} 1168 ${S.cx + 40} 1184 Q${S.cx - 40} 1170 ${S.cx - 120} 1184 Q${S.x0 + 70} 1170 ${S.x0 - 12} 1182 Z`;
    const [mx] = SALA4.mesinha;
    const dMesa = `M${mx - 76} 1182 C${mx - 80} 1100 ${mx - 74} 1030 ${mx - 50} 1006 C${mx - 30} 900 ${mx + 30} 900 ${mx + 50} 1006 C${mx + 74} 1030 ${mx + 80} 1100 ${mx + 76} 1182 Q${mx + 30} 1170 ${mx} 1184 Q${mx - 30} 1170 ${mx - 76} 1182 Z`;
    return (
      <g opacity={c01(e * 3)}>
        <g transform={`translate(0 ${f1(-420 * cai)}) translate(${S.cx} 1182) scale(${f1(1 / sq)} ${f1(sq * (1 - 0.25 * cai))}) translate(${-S.cx} -1182)`}>
          <path d={dSofa} fill={LENCOL} {...st()} />
          <path d={`M${S.x0 + 60} 960 Q${S.x0 + 50} 1060 ${S.x0 + 70} 1170 M${S.cx - 60} 930 Q${S.cx - 80} 1050 ${S.cx - 50} 1176 M${S.cx + 110} 930 Q${S.cx + 130} 1060 ${S.cx + 110} 1176 M${S.x1 - 50} 980 Q${S.x1 - 40} 1080 ${S.x1 - 56} 1172`}
            stroke={LENCOL2} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M${S.x0 + 60} 960 Q${S.x0 + 50} 1060 ${S.x0 + 70} 1170 M${S.cx - 60} 930 Q${S.cx - 80} 1050 ${S.cx - 50} 1176 M${S.cx + 110} 930 Q${S.cx + 130} 1060 ${S.cx + 110} 1176`}
            stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} />
        </g>
        <g transform={`translate(0 ${f1(-360 * cai)})`}>
          <path d={dMesa} fill={LENCOL} {...st()} />
          <path d={`M${mx - 30} 1030 Q${mx - 40} 1100 ${mx - 28} 1176 M${mx + 26} 1030 Q${mx + 36} 1100 ${mx + 24} 1176`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.35} />
        </g>
      </g>
    );
  })() : null;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}vi`} x1={0} y1={J.y0} x2={0} y2={J.y1} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor={cor("#cfe8f6", "#b9c2cc", vz)} /><stop offset={1} stopColor={cor("#f2f9fd", "#d3d6da", vz)} />
        </linearGradient>
        <linearGradient id={`${id}rf`} x1={0} y1={FL} x2={0} y2={FL + 640} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#fff" stopOpacity={1} /><stop offset={1} stopColor="#fff" stopOpacity={0} />
        </linearGradient>
        <mask id={`${id}rm`} maskUnits="userSpaceOnUse" x={-300} y={FL} width={1700} height={1000}>
          <rect x={-300} y={FL} width={1700} height={1000} fill={`url(#${id}rf)`} />
        </mask>
        <linearGradient id={`${id}fx`} x1={0} y1={J.y1} x2={0} y2={1700} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#ffffff" stopOpacity={0.55} /><stop offset={1} stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <g filter="url(#t2)">
        {/* ---------- parede */}
        <rect x={-300} y={-300} width={1700} height={FL + 300} fill={PAREDE} />
        <g opacity={0.7}>{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-300 + i * 72} y={-300} width={26} height={1200} fill={PAREDE2} />)}</g>
        <rect x={-300} y={150} width={1700} height={26} fill={RODA} {...st()} />
        {/* lambri */}
        <rect x={-300} y={900} width={1700} height={FL - 900} fill={LAMBRI} {...st()} />
        <path d={Array.from({ length: 30 }, (_, i) => `M${-290 + i * 60} 918 L${-290 + i * 60} ${FL - 34}`).join(" ")} stroke={LAMBRI2} strokeWidth={6} />
        <rect x={-300} y={888} width={1700} height={18} rx={4} fill={RODA} {...st()} />
        <rect x={-300} y={FL - 30} width={1700} height={30} fill={RODA} {...st()} />
        {/* luminária pendente APAGADA */}
        <g transform={`translate(${SALA4.luminaria[0]} ${SALA4.luminaria[1]})`}>
          <path d="M0 -320 L0 -40" stroke={L} strokeWidth={4} />
          <path d="M-70 30 Q-62 -40 0 -44 Q62 -40 70 30 Z" fill={cor("#e4e6e4", "#c4c8cc", vz)} {...st()} />
          <ellipse cx={0} cy={30} rx={70} ry={12} fill="#b9bcc0" {...st(3)} />
          <circle cx={0} cy={40} r={14} fill="#eef0f0" {...st(3)} />
        </g>
        {/* marca clara da cruz que tiraram (pregão + contorno pontilhado) */}
        {(() => {
          const [cx, cy] = SALA4.cruz;
          const d = `M${cx - 15} ${cy - 54} L${cx + 15} ${cy - 54} L${cx + 15} ${cy - 16} L${cx + 52} ${cy - 16} L${cx + 52} ${cy + 14} L${cx + 15} ${cy + 14} L${cx + 15} ${cy + 104} L${cx - 15} ${cy + 104} L${cx - 15} ${cy + 14} L${cx - 52} ${cy + 14} L${cx - 52} ${cy - 16} L${cx - 15} ${cy - 16} Z`;
          return (
            <g>
              <path d={d} fill="#f6f5f0" opacity={0.95} />
              <path d={d} fill="none" stroke="#b8b2a2" strokeWidth={2.6} strokeDasharray="7 7" opacity={0.6 + 0.4 * vz} />
              <circle cx={cx} cy={cy - 66} r={5} fill="#6e6a64" stroke={L} strokeWidth={2} />
            </g>
          );
        })()}
        {/* ---------- janela */}
        <path d={`M${J.x0 - 40} ${J.y0 - 34} L${J.x1 + 40} ${J.y0 - 34}`} stroke={L} strokeWidth={12} strokeLinecap="round" />
        <path d={`M${J.x0 - 40} ${J.y0 - 34} L${J.x1 + 40} ${J.y0 - 34}`} stroke="#b9bcc0" strokeWidth={6} strokeLinecap="round" />
        <rect x={J.x0 - 22} y={J.y0 - 22} width={J.x1 - J.x0 + 44} height={J.y1 - J.y0 + 44} rx={6} fill={RODA} {...st()} />
        <rect x={J.x0} y={J.y0} width={J.x1 - J.x0} height={J.y1 - J.y0} fill={`url(#${id}vi)`} {...st(3.4)} />
        {/* lá fora: céu claro com nuvem e um morro longe */}
        <g opacity={1 - 0.6 * vz}>
          <path d={`M${J.x0} ${J.y1 - 90} Q${J.x0 + 90} ${J.y1 - 150} ${J.x0 + 170} ${J.y1 - 110} Q${J.x1 - 40} ${J.y1 - 140} ${J.x1} ${J.y1 - 100} L${J.x1} ${J.y1} L${J.x0} ${J.y1} Z`} fill="#c7dcc4" stroke="#8a9a8a" strokeWidth={2.6} />
          <path d={`M${J.x0 + 40} ${J.y0 + 90} q20 -26 44 -10 q18 -18 40 2 q22 0 18 18 l-100 0 q-14 0 -2 -10 Z`} fill="#fbfdff" stroke="#9fb0bf" strokeWidth={2.4} />
        </g>
        <path d={`M${(J.x0 + J.x1) / 2} ${J.y0} L${(J.x0 + J.x1) / 2} ${J.y1} M${J.x0} ${(J.y0 + J.y1) / 2 - 20} L${J.x1} ${(J.y0 + J.y1) / 2 - 20}`} stroke={RODA} strokeWidth={14} />
        <path d={`M${(J.x0 + J.x1) / 2} ${J.y0} L${(J.x0 + J.x1) / 2} ${J.y1} M${J.x0} ${(J.y0 + J.y1) / 2 - 20} L${J.x1} ${(J.y0 + J.y1) / 2 - 20}`} stroke={L} strokeWidth={2.6} opacity={0.5} />
        {/* reflexo no vidro */}
        <path d={`M${J.x0 + 30} ${J.y0 + 150} L${J.x0 + 90} ${J.y0 + 40} M${J.x0 + 54} ${J.y0 + 170} L${J.x0 + 104} ${J.y0 + 80}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.7 * brilhoK} />
        <rect x={J.x0 - 40} y={J.y1 + 14} width={J.x1 - J.x0 + 80} height={22} rx={5} fill={RODA} {...st()} />
        {/* cortinas presas, simétricas */}
        {[-1, 1].map((l) => {
          const xb = l < 0 ? J.x0 - 46 : J.x1 + 46, xi = l < 0 ? J.x0 + 22 : J.x1 - 22;
          const d = `M${xb} ${J.y0 - 34} L${xi} ${J.y0 - 34} Q${mix(xb, xi, 0.55)} ${J.y0 + 160} ${mix(xb, xi, 0.25)} ${J.y0 + 250} Q${mix(xb, xi, 0.6)} ${J.y0 + 380} ${mix(xb, xi, 0.85)} ${J.y1 + 60} L${xb} ${J.y1 + 60} Z`;
          return (
            <g key={l}>
              <path d={d} fill={cor("#c5cfd6", "#aab1b8", vz)} {...st()} />
              <path d={`M${mix(xb, xi, 0.3)} ${J.y0 - 20} Q${mix(xb, xi, 0.3)} ${J.y0 + 120} ${mix(xb, xi, 0.15)} ${J.y0 + 240} M${mix(xb, xi, 0.4)} ${J.y0 + 270} Q${mix(xb, xi, 0.45)} ${J.y0 + 380} ${mix(xb, xi, 0.5)} ${J.y1 + 50}`} stroke={L} strokeWidth={2.6} fill="none" opacity={0.4} />
              <path d={`M${mix(xb, xi, 0.05)} ${J.y0 + 238} Q${mix(xb, xi, 0.3)} ${J.y0 + 262} ${mix(xb, xi, 0.42)} ${J.y0 + 246}`} stroke="#8fa3b5" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {portaG(false)}
        {/* ---------- chão espelhado */}
        <rect x={-300} y={FL} width={1700} height={1000} fill={cor(PISO, "#b9b6ad", vz)} {...st()} />
        <path d={Array.from({ length: 25 }, (_, i) => { const k = i - 12; return `M${f1(540 + k * 70)} ${FL} L${f1(540 + k * 70 * 2.7)} 2160`; }).join(" ")} stroke={cor(PISO2, "#a5a299", vz)} strokeWidth={3.4} />
        <path d={`M-300 ${FL + 110} L1400 ${FL + 110} M-300 ${FL + 270} L1400 ${FL + 270} M-300 ${FL + 480} L1400 ${FL + 480} M-300 ${FL + 740} L1400 ${FL + 740}`} stroke={cor(PISO2, "#a5a299", vz)} strokeWidth={2.6} opacity={0.8} />
      </g>
      {/* reflexo dos móveis no piso (espelho) */}
      <g mask={`url(#${id}rm)`} opacity={0.42 * (1 - 0.5 * vz)}>
        <g transform={`translate(0 ${2 * FL}) scale(1 -1)`}>
          {sofa(true)}
          {mesinha(true)}
          {portaG(true)}
          {vassouraG}
        </g>
      </g>
      {/* luz fria da janela batendo no chão + poeira parada nela */}
      <g opacity={0.9}>
        <path d={`M${J.x0 + 10} ${J.y1} L${J.x1 - 10} ${J.y1} L${J.x1 - 120} 1660 L${J.x0 - 250} 1660 Z`} fill={`url(#${id}fx)`} opacity={0.55 - 0.25 * vz} />
        <path d={`M${J.x0 - 60} 1250 L${J.x1 - 60} 1250 L${J.x1 - 120} 1520 L${J.x0 - 230} 1520 Z`} fill="#ffffff" opacity={0.22 * brilhoK} />
        {Array.from({ length: 26 }, (_, i) => {
          const u = hs(i, 81), v = hs(i, 82);
          const y = mix(J.y1 + 20, 1600, v), xl = mix(J.x0 + 10, J.x0 - 250, (y - J.y1) / (1660 - J.y1)), xr = mix(J.x1 - 10, J.x1 - 120, (y - J.y1) / (1660 - J.y1));
          const x = mix(xl, xr, u) + Math.sin(a * 0.4 + i) * 4;
          return <circle key={i} cx={f1(x)} cy={f1(y + Math.cos(a * 0.3 + i * 2) * 3)} r={f1(2 + 2.6 * hs(i, 83))} fill={cor("#ffffff", "#d8d4c8", vz)} opacity={0.45 + 0.35 * vz} />;
        })}
      </g>
      {/* ---------- móveis */}
      <g filter="url(#t2)">
        {sofa(false)}
        {mesinha(false)}
        {vassouraG}
      </g>
      {lencois && <g filter="url(#t2)">{lencois}</g>}
      {/* ---------- brilhos ✨ (somem quando fica vazia) */}
      {brilhoK > 0.01 && BRILHOS.map(([x, y, r, ph], i) => {
        const tw = 0.5 + 0.5 * Math.sin(ab * 3.2 + ph * 2.1);
        const s = (0.75 + 0.7 * tw) * brilhoK;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${f1(ab * 20 + ph * 30)}) scale(${f1(s)})`}>
            <Glow id={`${id}b${i}`} rx={r * 2.2} cor="#ffffff" op={0.6 * tw + 0.15} />
            <path d={est4(r)} fill="#ffffff" stroke="#7d8fa6" strokeWidth={2.2} strokeLinejoin="round" />
            <path d={est4(r * 0.42)} fill="#cfeaff" />
          </g>
        );
      })}
      {/* brilho que varre o chão ("limpa!") */}
      {varreBrilho >= 0 && varreBrilho <= 1 && (() => {
        const x = mix(-500, 1500, varreBrilho);
        return (
          <g opacity={Math.sin(Math.PI * varreBrilho)}>
            <path d={`M${f1(x - 60)} ${FL} L${f1(x + 40)} ${FL} L${f1(x - 160)} 2100 L${f1(x - 360)} 2100 Z`} fill="#ffffff" opacity={0.5} />
            <path d={`M${f1(x + 70)} ${FL} L${f1(x + 100)} ${FL} L${f1(x - 60)} 2100 L${f1(x - 120)} 2100 Z`} fill="#ffffff" opacity={0.4} />
          </g>
        );
      })()}
      {/* olhos de brasa no reflexo do brilho (de ponta-cabeça, bem fraquinhos) */}
      {olhosReflexo > 0.01 && (() => {
        // a SILHUETA da Sombra refletida no piso (de cabeça pra baixo, roxa, translúcida) — ela não está na sala, só no reflexo
        const k = c01(olhosReflexo), [rx] = SALA4.brilho, s = SALA4.sombraReflexo;
        const oy = FL + 468 * s; // altura dos olhos no reflexo
        return (
          <g>
            <clipPath id={`${id}rc`}><rect x={-300} y={FL + 2} width={1700} height={1000} /></clipPath>
            <g clipPath={`url(#${id}rc)`}>
              <Glow id={`${id}rg`} cx={rx} cy={FL + 300 * s} rx={300} ry={380} cor="#6a4c9a" op={0.55 * k} />
              <g opacity={0.62 * k} transform={`translate(${rx} ${FL}) scale(1 -1)`}>
                <Sombra a={a} pose="pe" s={s} olhos={1} sorriso={1} aura={0.6} id={`${id}rs`} />
              </g>
              <rect x={-300} y={FL} width={1700} height={1000} fill="#5b3f8f" opacity={0.12 * k} style={{ mixBlendMode: "multiply" }} />
              <g transform={`translate(${rx + 10} ${oy}) scale(1.9 -1.9)`} opacity={k}>
                <OlhosNoEscuro a={a} pares={1} acesos={k} espalha={0} cabecas={false} id={`${id}or`} />
              </g>
            </g>
          </g>
        );
      })()}
      {/* frio/vazio + escuro */}
      {vz > 0.01 && <rect x={-400} y={-400} width={1880} height={2720} fill="#3c4a70" opacity={0.26 * vz} style={{ mixBlendMode: "multiply" }} />}
      {es > 0.01 && <rect x={-400} y={-400} width={1880} height={2720} fill="#0d0b18" opacity={0.62 * es} />}
      {es > 0.01 && po > 0.01 && <Glow id={`${id}pg`} cx={(P.x0 + P.x1) / 2} cy={P.y1 - 160} rx={240} ry={380} cor="#6a4c9a" op={0.45 * es * po} />}
      {es > 0.01 && po > 0.01 && olhosPorta > 0.01 && (
        <g transform={`translate(${f1((P.x0 + P.x1) / 2 + 20)} ${f1(P.y0 + 230)}) scale(.46)`} opacity={es}>
          <OlhosNoEscuro a={a} pares={1} acesos={c01(olhosPorta)} espalha={0} cabecas={false} id={`${id}o2`} />
        </g>
      )}
    </g>
  );
};

// ================================================================== CARIMBO "4" (selo redondo que cai, treme e voa pro rastreador)
/** Selo redondo vermelho com o número. Cai em `bate` − .14, amassa e assenta; treme enquanto espera; em `voa` sai voando até `alvo`
 *  e chega em `chega` (encolhendo até o tamanho da portinha). Centro em (x, y). */
export const CarimboNumero: React.FC<{ a: number; n: string; x: number; y: number; r?: number; rot?: number; bate: number; voa: number; chega: number; alvo: Pt }> = ({
  a, n, x, y, r = 140, rot = -10, bate, voa, chega, alvo,
}) => {
  if (a < bate - 0.14 || a > chega + 0.04) return null;
  const kk = c01((a - (bate - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.3, 0.88, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.88, 1.06, (kk - 0.28) / 0.32) : mix(1.06, 1, (kk - 0.6) / 0.4);
  const sq = 0.13 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = (() => { const t = c01((a - voa) / (chega - voa)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; })();
  // tremor nervoso enquanto está assentado (antes de voar)
  const tr = a > bate && a < voa ? 1 : 0;
  const jx = tr * 5 * Math.sin(a * 71), jy = tr * 4 * Math.cos(a * 53), jr = tr * 3 * Math.sin(a * 47);
  const tx = mix(x, alvo[0], v) + jx, ty = mix(y, alvo[1], v) - Math.sin(v * Math.PI) * 110 + jy;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.9 ? 1 - (v - 0.9) / 0.1 : 1);
  const respingo = c01((kk - 0.26) / 0.25);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v) + jr)}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op}>
      {respingo > 0 && respingo < 1 && Array.from({ length: 10 }, (_, i) => {
        const g = (i * 36 + 10) * Math.PI / 180, d = r + 20 + 70 * eo(respingo);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d)} r={f1(7 * (1 - respingo) + 2)} fill={COR.verm} opacity={1 - respingo} />;
      })}
      <g filter="url(#tintaFixa)">
        <circle r={r} fill="#fffaf0" opacity={0.94} />
        <circle r={r} fill="none" stroke={COR.verm} strokeWidth={15} />
        <circle r={r - 24} fill="none" stroke={COR.verm} strokeWidth={5} />
        <text y={r * 0.47} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.32} fill={COR.verm}>{n}</text>
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={f1((hs(i, 91) - 0.5) * r * 1.6)} cy={f1((hs(i, 92) - 0.5) * r * 1.6)} r={f1(2 + 3 * hs(i, 93))} fill="#fffaf0" />)}
      </g>
    </g>
  );
};

// ================================================================== LETREIRO "LIMPA?" (o "?" pula)
/** Cartão creme torto no estilo do Letreiro9, com `txt` e um "?" vermelho que pula a partir de `pula`. Pipoca em `de`. */
export const LetreiroPergunta: React.FC<{ a: number; de: number; pula: number; txt: string; x?: number; y?: number; tam?: number; rot?: number }> = ({
  a, de, pula, txt, x = 540, y = 430, tam = 120, rot = -3,
}) => {
  if (a < de) return null;
  const k = back(c01((a - de) / 0.32));
  const t = tam, n = txt.length + 1;
  const wd = n * t * 0.54 + 90, h = t + 52;
  const card = `M${f1(-wd / 2 - 6)} ${f1(-h / 2 + 5)} L${f1(wd / 2 + 2)} ${f1(-h / 2 - 5)} L${f1(wd / 2 + 8)} ${f1(h / 2 + 2)} L${f1(-wd / 2 - 2)} ${f1(h / 2 + 8)} Z`;
  // o "?" pula: quiques que decaem, depois balança devagar
  const u = a - pula;
  const quique = u < 0 ? 0 : Math.abs(Math.sin(u * Math.PI * 3.2)) * 46 * Math.exp(-u * 1.6);
  const giro = u < 0 ? 0 : 14 * Math.sin(u * 9) * Math.exp(-u * 1.2) + 5 * Math.sin(a * 3);
  const sqz = u < 0 ? 1 : 1 + 0.16 * Math.exp(-u * 2) * Math.cos(u * Math.PI * 6.4);
  const xq = wd / 2 - 45 - t * 0.27;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${f1(k)})`}>
      <g filter="url(#tintaFixa)">
        <path d={card} fill={COR.tinta} opacity={0.24} transform="translate(9 13)" />
        <path d={card} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
        <text x={f1(xq - t * 0.36)} y={f1(t * 0.36)} textAnchor="end" fontFamily={FONTE.titulo} fontSize={t} fill={COR.tinta} letterSpacing={2}>{txt}</text>
      </g>
      <g transform={`translate(${f1(xq)} ${f1(t * 0.36 - quique)}) rotate(${f1(giro)}) scale(${f1(1 / sqz)} ${f1(sqz)})`} filter="url(#tintaFixa)">
        <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t * 1.15} fill={COR.verm}>?</text>
      </g>
    </g>
  );
};

// ================================================================== ESTALO (o estalar de dedos da Sombra)
/** estouro roxo-branco de um estalo de dedos (k 0..1 = progresso). Centro na origem. */
export const Estalo: React.FC<{ k: number; r?: number }> = ({ k, r = 90 }) => {
  if (k <= 0 || k >= 1) return null;
  const e = eo(k), op = 1 - c01((k - 0.35) / 0.65);
  return (
    <g opacity={op}>
      <Glow id="v9es" rx={r * 1.8 * (0.5 + e)} cor="#b79cff" op={0.7} />
      <circle r={r * (0.3 + 0.9 * e)} fill="none" stroke="#e6dcff" strokeWidth={8 * (1 - e) + 2} />
      {Array.from({ length: 8 }, (_, i) => {
        const g = (i * 45 + 22) * Math.PI / 180, r0 = r * (0.35 + 0.6 * e), r1 = r * (0.7 + 0.9 * e);
        return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)}`} stroke="#fff6e8" strokeWidth={9} strokeLinecap="round" />;
      })}
      <Cintila r={r * 0.5 * (1 - 0.5 * e)} cor="#ffffff" />
    </g>
  );
};
