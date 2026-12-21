// Elenco da parte 3 (Q4 horóscopo) do ep. 23 — Estilo Mascote v2.
// Signos (medalhões desenhados em traço, sem fonte de zodíaco), jornal "HORÓSCOPO", tenda de adivinho com bola de cristal,
// placa PROIBIDO, corvo agoureiro, luneta de astrólogo, estrelas que formam "HA HA", cartões de signo caindo e Bíblia com luz.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { c01 } from "./elenco3_raiva";

const L = M.linha;

// ------------------------------------------------------------------ signos
const GLIFOS: string[] = [
  "M-14 12 C-26 -2 -22 -22 -8 -22 C0 -22 2 -10 0 0 C-2 -10 0 -22 8 -22 C22 -22 26 -2 14 12 M0 0 L0 24", // áries
  "M-18 -22 C-16 -6 16 -6 18 -22 M0 8 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0", // touro
  "M-14 -20 C-6 -14 6 -14 14 -20 M-14 20 C-6 14 6 14 14 20 M-7 -14 L-7 14 M7 -14 L7 14", // gêmeos
  "M-8 4 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M-1 4 C0 -18 20 -22 22 -4 C23 10 14 16 14 24", // leão
  "M-22 14 L22 14 M-22 24 L22 24 M-14 14 C-14 -18 14 -18 14 14", // libra
  "M-12 -24 C4 -12 4 12 -12 24 M12 -24 C-4 -12 -4 12 12 24 M-16 0 L16 0", // peixes
];
const COR_SIGNO = ["#f3c97a", "#e5a3a0", "#a8c7d8", "#b9d39a", "#d8b4e0", "#f6d58d"];
/** medalhão de signo (origem = centro, raio ~38) */
export const Signo3: React.FC<{ i: number; r?: number }> = ({ i, r = 38 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <circle r={r} fill={COR_SIGNO[i % 6]} stroke={L} strokeWidth={4} />
    <circle r={r - 7} fill="none" stroke={L} strokeWidth={1.8} opacity={0.35} strokeDasharray="2 6" />
    <g transform={`scale(${r / 38})`}><path d={GLIFOS[i % 6]} fill="none" stroke={L} strokeWidth={4.4} /></g>
  </g>
);
/** cartão de signo caindo como papel: `d` = tempo desde o início da queda */
export const CartaSigno3: React.FC<{ d: number; i: number; x: number; y0: number; v: number; fase?: number }> = ({ d, i, x, y0, v, fase = 0 }) => {
  if (d < 0) return null;
  const y = y0 + v * d, sw = Math.sin(d * 2.6 + fase), px = x + sw * 90;
  const rot = sw * 26 + Math.cos(d * 5 + fase) * 6, flip = Math.abs(Math.cos(d * 2.6 + fase * 0.5)) * 0.5 + 0.5;
  return (
    <g transform={`translate(${px} ${y}) rotate(${rot}) scale(${flip} 1)`} strokeLinejoin="round">
      <path d="M-46 -58 L46 -62 L50 58 L-44 62 Z" fill="#fff6e0" stroke={L} strokeWidth={4.5} />
      <g transform="translate(0 -4)"><Signo3 i={i} r={32} /></g>
      <Fio d="M-30 40 L30 38" sw={3} op={0.4} cor={L} />
    </g>
  );
};

// ------------------------------------------------------------------ jornal HORÓSCOPO (origem = centro; ~300 x 250)
export const Jornal3: React.FC<{ a: number; w?: number; h?: number; marca?: boolean }> = ({ a, w = 300, h = 250 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2} ${-h / 2 - 2} L${w / 2 + 4} ${h / 2} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill="#f3ead2" stroke={L} strokeWidth={5} />
    <path d={`M${-w / 2 + 8} ${-h / 2 + 12} L${w / 2 - 6} ${-h / 2 + 8} L${w / 2 - 6} ${-h / 2 + 62} L${-w / 2 + 8} ${-h / 2 + 66} Z`} fill={L} />
    <text x={0} y={-h / 2 + 52} fontFamily={FONTE.titulo} fontSize={46} fill="#fffaf0" textAnchor="middle" letterSpacing={2}>HORÓSCOPO</text>
    {[0, 1, 2].map((c) => [0, 1].map((r) => (
      <g key={`${c}${r}`} transform={`translate(${-w / 3 + c * (w / 3)} ${-h / 2 + 112 + r * 76})`}>
        <Signo3 i={c + r * 3} r={25} />
      </g>
    )))}
    <path d={`M${-w / 2 + 20} ${h / 2 - 22} L${w / 2 - 20} ${h / 2 - 24} M${-w / 2 + 20} ${h / 2 - 40} L${w / 2 - 60} ${h / 2 - 42}`} stroke={L} strokeWidth={3} opacity={0.3} strokeLinecap="round" />
    {/* brilhinhos dos signos */}
    {[[-w / 3, -h / 2 + 100], [w / 3, -h / 2 + 176], [0, -h / 2 + 100]].map(([x, y], i) => {
      const k = 0.4 + 0.6 * Math.abs(Math.sin(a * 3.4 + i * 2));
      const R = 12 * k;
      return <path key={i} d={`M${x + 28} ${y - 30 - R} Q${x + 28 + R * 0.2} ${y - 30 - R * 0.2} ${x + 28 + R} ${y - 30} Q${x + 28 + R * 0.2} ${y - 30 + R * 0.2} ${x + 28} ${y - 30 + R} Q${x + 28 - R * 0.2} ${y - 30 + R * 0.2} ${x + 28 - R} ${y - 30} Q${x + 28 - R * 0.2} ${y - 30 - R * 0.2} ${x + 28} ${y - 30 - R} Z`} fill="#fff7d8" stroke={L} strokeWidth={2.2} />;
    })}
  </g>
);

// ------------------------------------------------------------------ adivinho, bola de cristal, placa, corvo
export const ADIV3: Partial<Pessoa2Props> = {
  tunica: "#7b5aa6", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#5f4a8c", cor2: "#4a3870" }, cabeca: "turbante", cabecaCor: "#e7d3f0", barba: "longa", barbaCor: "#d8d2c8", pele: PELE.morena,
};
export const CLIENTE3: Partial<Pessoa2Props> = { mulher: true, tunica: "#c98fa8", faixa: "#8a5631", cabeloTipo: "longo", cabelo: "#4a2f1e", pele: PELE.media };
export const ASTRO3 = (i: number): Partial<Pessoa2Props> => ([
  { tunica: "#4f5f8f", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.morena },
  { tunica: "#7a5a9a", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#e7d3f0", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.media },
  { tunica: "#3f7f86", faixa: "#edbd4f", cabeca: "turbante", cabecaCor: "#fdf6e6", barba: "curta", barbaCor: "#5a3923", pele: PELE.clara },
] as Partial<Pessoa2Props>[])[i % 3];

/** bola de cristal em pedestal (origem = base; ~150 de altura); `brilho` 0..1 */
export const BolaCristal3: React.FC<{ a: number; brilho?: number }> = ({ a, brilho = 0.6 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={-84} rx={150} ry={130} fill="#d9b4ff" opacity={0.4 * brilho} filter="url(#bri2)" />
    <path d="M-44 0 L-30 -28 L30 -28 L44 0 Z" fill="#8a5631" stroke={L} strokeWidth={4.5} />
    <path d="M-30 -28 L-22 -40 L22 -40 L30 -28 Z" fill="#c08350" stroke={L} strokeWidth={4} />
    <circle cx={0} cy={-84} r={50} fill="#cfe4ff" stroke={L} strokeWidth={4.5} />
    <circle cx={0} cy={-84} r={44} fill="#b79bf0" opacity={0.55} />
    <g opacity={0.8}>
      {[0, 1, 2].map((i) => {
        const g = a * 1.6 + i * 2.1, x = Math.cos(g) * 22, y = -84 + Math.sin(g * 1.3) * 18;
        return <path key={i} d={`M${x} ${y - 7} L${x + 2.4} ${y - 2.4} L${x + 7} ${y} L${x + 2.4} ${y + 2.4} L${x} ${y + 7} L${x - 2.4} ${y + 2.4} L${x - 7} ${y} L${x - 2.4} ${y - 2.4} Z`} fill="#fffaf0" />;
      })}
    </g>
    <path d="M-30 -104 q8 -16 24 -18" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
  </g>
);
/** mesinha do adivinho com toalha roxa (origem = centro do pé; ~ 330 x 150) */
export const MesaAdiv3: React.FC = () => (
  <g strokeLinejoin="round">
    <ellipse cx={4} cy={6} rx={190} ry={14} fill={L} opacity={0.16} />
    <path d="M-170 -150 L170 -150 L180 0 L-180 0 Z" fill="#7b5aa6" stroke={L} strokeWidth={5} />
    <path d="M-170 -150 L170 -150 L172 -126 L-172 -126 Z" fill="#edbd4f" stroke={L} strokeWidth={4} />
    {[-110, -40, 40, 110].map((x, i) => <path key={i} d={`M${x} -100 l5 12 l13 2 l-10 9 l3 13 l-11 -7 l-11 7 l3 -13 l-10 -9 l13 -2 z`} fill="#edbd4f" stroke={L} strokeWidth={2.4} />)}
  </g>
);
/** placa de pergaminho PROIBIDO (origem = centro; ~ 360 x 230) */
export const PlacaProibido3: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-170 -100 L170 -106 L176 100 L-166 106 Z" fill="#f6e7c0" stroke={L} strokeWidth={5.5} />
    {[-1, 1].map((s) => <rect key={s} x={-186} y={s > 0 ? 86 : -118} width={372} height={30} rx={15} fill="#c08350" stroke={L} strokeWidth={5} />)}
    <g transform="translate(-120 0)">
      <circle r={52} fill="none" stroke="#b4452f" strokeWidth={12} />
      <circle cx={0} cy={4} r={20} fill="#b79bf0" stroke={L} strokeWidth={4} />
      <path d="M-37 -37 L37 37" stroke="#b4452f" strokeWidth={12} />
    </g>
    <text x={64} y={22} fontFamily={FONTE.titulo} fontSize={60} fill="#b4452f" textAnchor="middle" letterSpacing={2}>PROIBIDO</text>
  </g>
);
/** corvo agoureiro de perfil (olha para a esquerda); origem = pés */
export const Corvo3: React.FC<{ asa?: number }> = ({ asa = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-6 0 L-6 12 M8 0 L8 12" stroke="#e8a04a" strokeWidth={4} />
    <path d="M34 -14 L62 -4 L40 2 Z" fill="#2a2433" stroke={L} strokeWidth={3} />
    <path d="M-34 -16 C-30 -50 20 -62 38 -38 C46 -26 40 -4 24 2 C0 10 -30 6 -34 -16 Z" fill="#3c3548" stroke={L} strokeWidth={4} />
    <g transform={`rotate(${asa} 0 -30)`}><path d="M-10 -34 C-34 -70 -70 -60 -64 -40 C-50 -22 -26 -18 0 -22 Z" fill="#2f2840" stroke={L} strokeWidth={3.6} /></g>
    <path d="M-62 -6 L-92 -14 L-86 6 Z" fill="#2f2840" stroke={L} strokeWidth={3.4} />
    <path d="M30 -44 L50 -32 L36 -30 Z" fill="#e8a04a" stroke={L} strokeWidth={2.6} />
    <circle cx={22} cy={-38} r={4.5} fill="#fffaf0" stroke={L} strokeWidth={2} /><circle cx={23} cy={-38} r={2} fill={L} />
  </g>
);

// ------------------------------------------------------------------ astrólogo: luneta (origem = pivô; aponta para cima à direita, `ang` em graus)
export const Luneta3: React.FC<{ ang: number; tripe?: boolean }> = ({ ang, tripe = true }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {tripe && <path d="M0 0 L-46 130 M0 0 L46 130 M0 0 L0 134" stroke={L} strokeWidth={9} />}
    {tripe && <path d="M0 0 L-46 130 M0 0 L46 130 M0 0 L0 134" stroke="#a86b3c" strokeWidth={4} />}
    <g transform={`rotate(${ang})`}>
      <rect x={-20} y={-18} width={170} height={36} rx={8} fill="#c9a24a" stroke={L} strokeWidth={4.5} />
      <rect x={110} y={-24} width={50} height={48} rx={8} fill="#8a5631" stroke={L} strokeWidth={4.5} />
      <rect x={-34} y={-12} width={20} height={24} rx={5} fill="#8a5631" stroke={L} strokeWidth={4} />
      <path d="M20 -10 L20 10 M60 -10 L60 10" stroke={L} strokeWidth={3} opacity={0.5} />
    </g>
    <circle r={9} fill="#8a5631" stroke={L} strokeWidth={4} />
  </g>
);

// ------------------------------------------------------------------ "HA HA" com estrelas
const GL: Record<string, string[]> = {
  H: ["X...X", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  A: [".XXX.", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
};
const PONTOS_HAHA: [number, number][] = (() => {
  const out: [number, number][] = [];
  const cel = 36, letras = ["H", "A", " ", "H", "A"];
  const larg = letras.reduce((s, l) => s + (l === " " ? 80 : 5 * cel + 34), 0) - 34;
  let x0 = 1020 - larg / 2;
  for (const l of letras) {
    if (l === " ") { x0 += 80; continue; }
    GL[l].forEach((lin, r) => [...lin].forEach((c, k) => { if (c === "X") out.push([x0 + k * cel, 190 + r * cel]); }));
    x0 += 5 * cel + 34;
  }
  return out;
})();
const srnd = (i: number, s: number) => { const r = Math.sin((i + 1) * 78.233 * s) * 43758.5453; return r - Math.floor(r); };
/** estrelas que saem de lugares aleatórios e formam "HA HA" entre t0 e t1; depois pulsam (risada) */
export const EstrelasHaHa3: React.FC<{ a: number; t0: number; t1: number }> = ({ a, t0, t1 }) => {
  const p = c01((a - t0) / (t1 - t0)), e = p * p * (3 - 2 * p);
  const riso = a > t1 ? Math.abs(Math.sin((a - t1) * 7)) * Math.exp(-(a - t1) * 1.1) : 0;
  return (
    <g>
      {PONTOS_HAHA.map(([tx, ty], i) => {
        const sx = srnd(i, 1.3) * 1920, sy = 40 + srnd(i, 2.1) * 520;
        const x = sx + (tx - sx) * e, y = sy + (ty - sy) * e + Math.sin(i + a * 4) * (1 - e) * 10;
        const r = (12 + (i % 3) * 1.6) * (1 + riso * 0.35) * (0.8 + 0.2 * Math.abs(Math.sin(a * 5 + i)));
        return <path key={i} d={`M${x} ${y - r} Q${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z`} fill="#fdf3cf" stroke={L} strokeWidth={1.6} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ luz sobre a Bíblia (a "mão de Deus": só luz)
export const LuzBiblia3: React.FC<{ a: number; k: number; x: number; y: number }> = ({ a, k, x, y }) => {
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      <path d={`M${x - 90} ${-200} L${x + 90} ${-200} L${x + 330} ${y + 60} L${x - 330} ${y + 60} Z`} fill="#fff3c4" opacity={0.5} filter="url(#bri2)" />
      <ellipse cx={x} cy={y} rx={420} ry={260} fill="#ffe9a8" opacity={0.55} filter="url(#bri2)" />
      <g transform={`rotate(${a * 5} ${x} ${y})`} stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" opacity={0.7}>
        {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2; return <path key={i} d={`M${x + Math.cos(g) * 200} ${y + Math.sin(g) * 130} L${x + Math.cos(g) * (300 + 40 * (i % 2))} ${y + Math.sin(g) * (190 + 30 * (i % 2))}`} />; })}
      </g>
    </g>
  );
};
/** Bíblia aberta grande (centro na origem, ~ 520 x 300) */
export const BibliaGrande3: React.FC<{ a: number }> = ({ a }) => (
  <g strokeLinejoin="round">
    <path d="M-270 -120 L0 -96 L270 -120 L284 130 L0 156 L-284 130 Z" fill="#6e3b22" stroke={L} strokeWidth={5.5} />
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1)`}>
        <path d="M0 -100 C80 -146 190 -146 252 -116 L252 112 C190 86 80 88 0 132 Z" fill="#fbf6ea" stroke={L} strokeWidth={5} />
        <Fio d="M36 -76 L206 -92 M36 -48 L206 -64 M36 -20 L206 -36 M36 8 L206 -8 M36 36 L206 20 M36 64 L170 52" sw={3} op={0.4} cor={L} />
      </g>
    ))}
    <path d="M4 132 L12 214 L-6 196 L-20 218 L-12 134 Z" fill="#c8392b" stroke={L} strokeWidth={3} />
    <g transform={`translate(0 ${-20 + Math.sin(a * 2.4) * 4})`}>
      <path d="M-14 -10 L14 -10 M0 -26 L0 26" stroke="#dcaa48" strokeWidth={9} strokeLinecap="round" />
    </g>
  </g>
);
