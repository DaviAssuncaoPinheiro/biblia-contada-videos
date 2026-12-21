// Peças da PARTE 3 do ep. 22 (item 2 "A DE CAIM"), no traço v2 (linha #3b2416, cor chapada).
// Elenco: Caim, Abel, Adão e Eva (Pessoa2 com presets). Objetos: cesto de frutas, embrulho de primícias, altar de pedra,
// fumaça (sobe reta e dourada / cai e se espalha), luz de Deus (sem rosto) e feixe, pergaminho do Gn 4:4, pódio 1/2,
// Bíblia que folheia até Hebreus, coração (quente ou acorrentado) e o braço grande da balança.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha;
const SW = 4;
type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const f1 = (n: number) => n.toFixed(1);
/** mistura de duas cores hex */
export const mixCor = (c1: string, c2: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2), t = c01(k);
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};
const hash = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ================================================================== elenco (Pessoa2)
export const CAIM3 = { tunica: "#9b6a44", faixa: "#5c3b22", pele: PELE.morena, cabelo: "#2e2018", cabeloTipo: "curto", barba: "curta", barbaCor: "#2e2018" } as const;
export const ABEL3 = { tunica: "#f7efdc", faixa: "#b47543", pele: PELE.media, cabelo: "#9a6238", cabeloTipo: "curto", barba: "nenhuma" } as const;
export const ADAO3 = { tunica: "#b98a58", faixa: "#7a5232", pele: PELE.media, cabelo: "#5a3923", cabeloTipo: "longo", barba: "cheia" } as const;
export const EVA3 = { tunica: "#c99a66", faixa: "#7a5232", pele: PELE.clara, cabelo: "#6b4329", cabeloTipo: "longo", mulher: true } as const;

/** barra em zigue-zague + tufos: "roupa de pele" (coord. da Pessoa2, vai no `frente`) */
export const BarraPele: React.FC<{ cor?: string }> = ({ cor = "#7a5232" }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-72 -30 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10 l9 10 l9 -10" stroke={L} strokeWidth={3} opacity={0.7} />
    {[[-30, -120], [24, -96], [-14, -70], [34, -60]].map(([x, y], i) => <path key={i} d={`M${x - 6} ${y} q3 -7 6 0 q3 -7 6 0`} stroke={cor} strokeWidth={2.6} />)}
  </g>
);
/** braços cruzados por cima do peito (coord. da Pessoa2; vai no `frente`; use maoE/maoD escondidas atrás) */
export const BracosCruzados: React.FC<{ tunica: string; pele: string }> = ({ tunica, pele }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M-50 -206 C-36 -166 10 -160 50 -176" stroke={L} strokeWidth={40} fill="none" />
    <path d="M-50 -206 C-36 -166 10 -160 50 -176" stroke={tunica} strokeWidth={31} fill="none" />
    <path d="M52 -204 C40 -176 -6 -168 -48 -180" stroke={L} strokeWidth={40} fill="none" />
    <path d="M52 -204 C40 -176 -6 -168 -48 -180" stroke={tunica} strokeWidth={31} fill="none" />
    <path d="M20 -174 C10 -170 -8 -170 -20 -172" stroke={L} strokeWidth={2.6} opacity={0.4} fill="none" />
    <circle cx={56} cy={-176} r={13} fill={pele} stroke={L} strokeWidth={SW} />
    <circle cx={-54} cy={-182} r={13} fill={pele} stroke={L} strokeWidth={SW} />
  </g>
);

// ================================================================== ofertas
/** cesto de vime com frutas e legumes; origem = fundo do cesto (centro). ~150 x 120. */
export const Cesto3: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* frutas por trás da borda */}
    <path d="M-30 -96 C-46 -132 -20 -150 -6 -128 C-2 -150 30 -150 26 -118" fill="#7f9c5a" stroke={L} strokeWidth={3.4} />
    <g transform="translate(-36 -88) rotate(-25)"><path d="M0 0 L-10 -58 C-4 -66 6 -66 10 -58 Z" fill="#e48a3c" stroke={L} strokeWidth={3.4} /><path d="M-4 -60 l-8 -16 M2 -62 l2 -18 M6 -60 l10 -14" stroke="#5f7a45" strokeWidth={4} /></g>
    <circle cx={34} cy={-92} r={26} fill="#e9a23b" stroke={L} strokeWidth={3.4} />
    <path d="M28 -112 q4 -12 12 -14" stroke={L} strokeWidth={3} fill="none" />
    <path d="M22 -92 q6 -14 4 -26 M40 -90 q-2 -14 -6 -26" stroke={L} strokeWidth={2.2} opacity={0.4} fill="none" />
    <circle cx={-10} cy={-86} r={22} fill="#c84a36" stroke={L} strokeWidth={3.4} />
    <path d="M-12 -106 q2 -8 8 -10" stroke={L} strokeWidth={3} fill="none" /><path d="M-4 -112 q10 -8 18 0 q-10 6 -18 0 z" fill="#7f9c5a" stroke={L} strokeWidth={2.2} />
    <path d="M-18 -94 q-4 6 -2 12" stroke="#fff" strokeWidth={4} opacity={0.5} fill="none" />
    {[[54, -78], [64, -66], [46, -66], [56, -54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#7b4f8a" stroke={L} strokeWidth={2.6} />)}
    {/* cesto */}
    <path d="M-74 -78 C-70 -30 -56 -4 -40 0 L40 0 C56 -4 70 -30 74 -78 Z" fill="#c9965a" stroke={L} strokeWidth={SW} />
    <path d="M-70 -56 C-30 -48 30 -48 70 -56 M-64 -32 C-30 -24 30 -24 64 -32 M-54 -12 C-24 -6 24 -6 54 -12" stroke={L} strokeWidth={2.6} opacity={0.5} fill="none" />
    <path d="M-44 -76 L-36 -4 M-16 -78 L-12 -2 M14 -78 L12 -2 M42 -76 L36 -4" stroke={L} strokeWidth={2.4} opacity={0.35} fill="none" />
    <path d="M-80 -80 C-40 -92 40 -92 80 -80 C82 -72 78 -68 74 -68 C40 -78 -40 -78 -74 -68 C-80 -68 -82 -74 -80 -80 Z" fill="#b07c45" stroke={L} strokeWidth={SW} />
  </g>
);

/** embrulho de primícias: pano dourado amarrado em cima; origem = base (centro). brilho 0..1. ~110 x 120 */
export const Embrulho3: React.FC<{ s?: number; brilho?: number; a?: number; fita?: number }> = ({ s = 1, brilho = 0, a = 0, fita = 0 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {brilho > 0.01 && <ellipse cx={0} cy={-56} rx={120} ry={110} fill="#ffe7a0" opacity={0.75 * brilho} filter="url(#bri2)" />}
    <path d="M-58 -6 C-70 -40 -56 -78 -22 -88 L22 -88 C56 -78 70 -40 58 -6 C30 4 -30 4 -58 -6 Z" fill={mixCor("#e6bc5c", "#f6d77e", brilho)} stroke={L} strokeWidth={SW} />
    <path d="M-36 -70 C-46 -46 -46 -24 -38 -8 M0 -84 C-4 -56 -2 -28 2 -4 M34 -70 C44 -46 44 -24 36 -8" stroke={L} strokeWidth={2.6} opacity={0.35} fill="none" />
    <path d="M-44 -60 C-50 -44 -48 -30 -42 -20" stroke="#fff6d6" strokeWidth={7} opacity={0.6} fill="none" />
    {/* nó e pontas */}
    <path d="M-22 -88 C-30 -104 -40 -122 -28 -128 C-16 -132 -8 -112 -2 -96 Z" fill="#f0cb6c" stroke={L} strokeWidth={SW} />
    <path d="M22 -88 C30 -104 40 -122 28 -128 C16 -132 8 -112 2 -96 Z" fill="#f0cb6c" stroke={L} strokeWidth={SW} />
    <path d="M-26 -94 C-10 -86 10 -86 26 -94 L24 -82 C8 -76 -8 -76 -24 -82 Z" fill="#b47543" stroke={L} strokeWidth={3.4} />
    <circle cx={0} cy={-88} r={8} fill="#b47543" stroke={L} strokeWidth={3} />
    {fita > 0.01 && <g transform={`translate(30 -42) rotate(${-10 + 6 * Math.sin(a * 3)})`}><Fita1 s={0.95 * fita} /></g>}
    {brilho > 0.3 && [[-64, -100, 12], [66, -70, 10], [40, -130, 8]].map(([x, y, r], i) => {
      const R = r * (0.6 + 0.4 * Math.abs(Math.sin(a * 4 + i * 2))) * brilho;
      return <path key={i} d={`M${x} ${y - R} Q${x + R * 0.2} ${y - R * 0.2} ${x + R} ${y} Q${x + R * 0.2} ${y + R * 0.2} ${x} ${y + R} Q${x - R * 0.2} ${y + R * 0.2} ${x - R} ${y} Q${x - R * 0.2} ${y - R * 0.2} ${x} ${y - R} Z`} fill="#fff7d8" stroke={L} strokeWidth={2} />;
    })}
  </g>
);

// ================================================================== cenário
/** altar de pedras empilhadas; origem = base (centro); topo em y = -h. fogo 0..1 (chama pequena). */
export const Altar3: React.FC<{ w?: number; h?: number; fogo?: number; a?: number; cor?: string; seed?: number }> = ({ w = 250, h = 190, fogo = 0, a = 0, cor = "#c9b99c", seed = 1 }) => {
  const filas = 4, hf = h / filas;
  const pedras: React.ReactNode[] = [];
  for (let r = 0; r < filas; r++) {
    const larg = w * (1 - r * 0.07), n = 3 + (r % 2), y = -r * hf;
    for (let i = 0; i < n; i++) {
      const pw = larg / n, x = -larg / 2 + i * pw + pw / 2 + (r % 2 ? 0 : 4);
      const j = hash(seed * 31 + r * 7 + i) * 8;
      const tom = mixCor(cor, "#a89878", hash(seed * 13 + r * 5 + i) * 0.6);
      pedras.push(<path key={`${r}-${i}`} d={`M${f1(x - pw / 2 + 3)} ${f1(y - 2)} C${f1(x - pw / 2)} ${f1(y - hf * 0.6)} ${f1(x - pw / 2 + 8)} ${f1(y - hf - j * 0.3)} ${f1(x)} ${f1(y - hf - 2 - j * 0.4)} C${f1(x + pw / 2 - 8)} ${f1(y - hf - j * 0.3)} ${f1(x + pw / 2)} ${f1(y - hf * 0.6)} ${f1(x + pw / 2 - 3)} ${f1(y - 2)} Z`} fill={tom} stroke={L} strokeWidth={SW} strokeLinejoin="round" />);
    }
  }
  const fl = 1 + 0.12 * Math.sin(a * 17) + 0.06 * Math.sin(a * 29);
  return (
    <g>
      <ellipse cx={6} cy={4} rx={w * 0.62} ry={14} fill={L} opacity={0.16} />
      {pedras}
      <path d={`M${-w * 0.42} ${-h + 4} C${-w * 0.2} ${-h - 8} ${w * 0.2} ${-h - 8} ${w * 0.42} ${-h + 4}`} stroke={L} strokeWidth={2.6} opacity={0.35} fill="none" />
      {fogo > 0.01 && (
        <g transform={`translate(0 ${-h + 4}) scale(${fogo} ${fogo * fl})`}>
          <path d="M-40 0 C-50 -34 -22 -50 -16 -84 C2 -60 8 -70 6 -96 C30 -70 50 -40 40 0 Z" fill="#f0a24a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-18 0 C-24 -22 -8 -32 -4 -52 C8 -36 22 -24 18 0 Z" fill="#fbe08a" />
          <path d="M-46 2 L46 2" stroke={L} strokeWidth={8} strokeLinecap="round" />
          <path d="M-46 2 L46 2" stroke="#8a5631" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** cabana redonda de barro com teto de palha; origem = base (centro) */
export const Cabana3: React.FC<{ s?: number; longe?: boolean }> = ({ s = 1, longe }) => {
  const ln = longe ? "#8a6c58" : L, sw = longe ? 3 : SW;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={8} cy={4} rx={150} ry={12} fill={L} opacity={0.12} />
      <path d="M-120 0 L-116 -110 L116 -110 L120 0 Z" fill="#dcc097" stroke={ln} strokeWidth={sw} />
      <path d="M-26 0 L-26 -70 C-26 -96 26 -96 26 -70 L26 0 Z" fill="#6b4a32" stroke={ln} strokeWidth={sw} />
      <path d="M-90 -40 q10 -4 18 2 M60 -70 q12 -6 22 0 M70 -26 q8 -4 16 2" stroke={ln} strokeWidth={2.4} opacity={0.5} fill="none" />
      <path d="M-150 -96 C-120 -200 -40 -236 0 -238 C40 -236 120 -200 150 -96 C100 -84 -100 -84 -150 -96 Z" fill="#d6ad62" stroke={ln} strokeWidth={sw} />
      <path d="M-110 -120 C-80 -170 -40 -196 -10 -204 M-60 -100 C-40 -150 -10 -190 10 -214 M10 -96 C20 -150 30 -190 36 -214 M70 -104 C70 -150 64 -180 54 -204 M120 -110 C100 -150 80 -178 64 -196" stroke={ln} strokeWidth={2.4} opacity={0.45} fill="none" />
      <path d="M-150 -96 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12 l10 -12 l10 12" stroke={ln} strokeWidth={2.6} opacity={0.55} fill="none" />
    </g>
  );
};

/** canteiro arado (Caim é lavrador): fileiras de terra com brotos; origem = canto esquerdo do meio */
export const Canteiro3: React.FC<{ w?: number; filas?: number }> = ({ w = 520, filas = 4 }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {Array.from({ length: filas }, (_, i) => {
      const y = i * 26, x0 = i * 18;
      return (
        <g key={i}>
          <path d={`M${x0} ${y} C${x0 + w * 0.3} ${y - 6} ${x0 + w * 0.7} ${y - 6} ${x0 + w} ${y} C${x0 + w * 0.7} ${y + 12} ${x0 + w * 0.3} ${y + 12} ${x0} ${y} Z`} fill="#b98d5c" stroke="#8a6c58" strokeWidth={2.6} />
          {Array.from({ length: 7 }, (_, k) => <path key={k} d={`M${x0 + 40 + k * (w - 80) / 6} ${y - 2} q-6 -12 -12 -14 M${x0 + 40 + k * (w - 80) / 6} ${y - 2} q6 -12 12 -14`} stroke="#6f8f4a" strokeWidth={3} fill="none" />)}
        </g>
      );
    })}
  </g>
);

// ================================================================== fumaça
/**
 * Fumaça do altar; origem = topo do fogo. `de` = quando começa. `reta` 0..1: sobe reta e dourada (aceita).
 * `cai` 0..1: sobe pouco, desce e se espalha pelo chão para o lado `lado` (recusada). `chao` = y do chão (local).
 */
export const Fumaca3: React.FC<{ a: number; de: number; reta?: number; cai?: number; lado?: number; chao?: number; alt?: number; n?: number; s?: number }> = ({
  a, de, reta = 0, cai = 0, lado = -1, chao = 190, alt = 520, n = 15, s = 1,
}) => {
  if (a < de) return null;
  const ent = c01((a - de) / 0.5);
  const ps: [number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const vel = 0.42 + 0.1 * reta;
    const p = (((a - de) * vel + i / n) % 1 + 1) % 1;
    if (p > ent) continue; // na entrada, só os primeiros
    const r0 = 30 + 14 * hash(i);
    // sobe (ondulando menos quando reta)
    const ond = (1 - reta) * 40 * Math.sin(p * 7 + i * 1.3 + a * 1.2);
    const xs = ond + (1 - reta) * 60 * p * (hash(i + 4) - 0.5) + reta * 50 * (hash(i + 2) - 0.5);
    const ys = -alt * p * (1 + 0.25 * reta);
    // cai: sobe um pouco, faz a curva e escorre pelo chão
    const side = lado * (0.55 + 0.45 * hash(i + 9));
    const xc = side * (30 + 520 * Math.pow(p, 1.15)) + 10 * Math.sin(p * 9 + i);
    const yc = Math.min(chao - r0 * 0.6, -140 * p + 520 * p * p);
    const x = xs + (xc - xs) * cai, y = ys + (yc - ys) * cai;
    const nasce = p < 0.1 ? p / 0.1 : 1, some = 1 - Math.pow(p, 3);
    const r = r0 * (0.55 + 1.1 * p) * (1 + 0.5 * cai * p) * s * nasce * some * (1 + 0.45 * reta);
    if (r > 1) ps.push([x, y, r]);
  }
  const cor = cai > 0.01 ? mixCor("#f4ede0", "#9a96a0", cai) : mixCor("#f6f0e4", "#fde49a", reta);
  const lin = cai > 0.5 ? "#5e5258" : reta > 0.5 ? "#c99538" : "#9a8270";
  return (
    <g>
      {reta > 0.05 && <ellipse cx={0} cy={-alt * 0.55} rx={90} ry={alt * 0.6} fill="#ffe8a6" opacity={0.45 * reta} filter="url(#bri2)" />}
      <g opacity={0.92}>
        <g fill={lin}>{ps.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 3.5} />)}</g>
        <g fill={cor}>{ps.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
        <g fill="#fff" opacity={0.35}>{ps.map(([x, y, r], i) => <circle key={i} cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} />)}</g>
      </g>
    </g>
  );
};

// ================================================================== luz de Deus (sem rosto)
/** luz no céu: brilho largo + raios girando devagar + miolo claro. pulso 0..1 */
export const LuzCeu3: React.FC<{ a: number; x: number; y: number; r?: number; k?: number; pulso?: number }> = ({ a, x, y, r = 170, k = 1, pulso = 0 }) => {
  if (k < 0.01) return null;
  const R = r * (1 + 0.18 * pulso) * (0.6 + 0.4 * c01(k));
  return (
    <g opacity={c01(k * 1.3)}>
      <ellipse cx={x} cy={y} rx={R * 3.2} ry={R * 2.5} fill="#ffe39a" opacity={0.75} filter="url(#nev2)" />
      <g transform={`translate(${x} ${y}) rotate(${a * 7})`}>
        {Array.from({ length: 24 }, (_, i) => {
          const g = (i / 24) * Math.PI * 2, l = R * (1.9 + 0.7 * (i % 2)) * (1 + 0.15 * pulso);
          const d1 = 0.075;
          return <path key={i} d={`M${f1(Math.cos(g - d1) * R * 0.55)} ${f1(Math.sin(g - d1) * R * 0.55)} L${f1(Math.cos(g) * l)} ${f1(Math.sin(g) * l)} L${f1(Math.cos(g + d1) * R * 0.55)} ${f1(Math.sin(g + d1) * R * 0.55)} Z`} fill={i % 2 ? "#ffe9a8" : "#fff6d6"} opacity={0.85} />;
        })}
      </g>
      <circle cx={x} cy={y} r={R * 0.85} fill="#fff4c8" filter="url(#bri2)" />
      <circle cx={x} cy={y} r={R * 0.55} fill="#fffdf4" stroke="#f1c75e" strokeWidth={6} />
      <circle cx={x} cy={y} r={R * 0.4} fill="#ffffff" filter="url(#bri2)" />
    </g>
  );
};

/** feixe de luz do céu até o alvo; `k` 0..1 = quanto já desceu; base com mancha de luz no chão */
export const Feixe3: React.FC<{ de: Pt; ate: Pt; l0: number; l1: number; k: number; a: number; brilho?: number }> = ({ de, ate, l0, l1, k, a, brilho = 1 }) => {
  if (k < 0.01) return null;
  const kk = c01(k);
  const fim: Pt = [de[0] + (ate[0] - de[0]) * kk, de[1] + (ate[1] - de[1]) * kk];
  const lf = l0 + (l1 - l0) * kk;
  const quad = (ext: number) => `M${f1(de[0] - l0 / 2 - ext)} ${de[1]} L${f1(de[0] + l0 / 2 + ext)} ${de[1]} L${f1(fim[0] + lf / 2 + ext)} ${fim[1]} L${f1(fim[0] - lf / 2 - ext)} ${fim[1]} Z`;
  return (
    <g>
      <path d={quad(50)} fill="#ffe7a0" opacity={0.35 * brilho} filter="url(#bri2)" />
      <path d={quad(0)} fill="#fff1c0" opacity={0.55 * brilho} filter="url(#bri2)" />
      <path d={quad(-l0 * 0.28)} fill="#fffbea" opacity={0.6 * brilho} />
      {kk > 0.95 && <ellipse cx={fim[0]} cy={fim[1]} rx={lf * 0.8} ry={lf * 0.22} fill="#fff4cf" opacity={0.85 * brilho} filter="url(#bri2)" />}
      {/* poeirinha de luz flutuando no feixe */}
      {Array.from({ length: 12 }, (_, i) => {
        const p = ((a * 0.12 + hash(i * 3)) % 1);
        const y = de[1] + (fim[1] - de[1]) * (1 - p);
        const lx = l0 + (lf - l0) * (1 - p);
        const x = de[0] + (fim[0] - de[0]) * (1 - p) + (hash(i * 7) - 0.5) * lx * 0.8 + 6 * Math.sin(a * 2 + i);
        return <circle key={i} cx={x} cy={y} r={3 + 3 * hash(i * 11)} fill="#fffdf0" opacity={0.9 * Math.sin(p * Math.PI) * brilho} />;
      })}
    </g>
  );
};

// ================================================================== pergaminho do Gn 4:4
/** pergaminho; origem = centro. abre 0..1 (desenrola de cima pra baixo); acende1/2 0..1 (ABEL / OFERTA); seta 0..1; luz 0..1 */
export const Pergaminho3: React.FC<{ abre: number; acende1: number; acende2: number; seta: number; luz?: number; w?: number; h?: number; a?: number }> = ({
  abre, acende1, acende2, seta, luz = 0, w = 960, h = 600, a = 0,
}) => {
  const hh = h * c01(abre);
  const top = -h / 2;
  const marca = (x: number, y: number, txt: string, tam: number, k: number, num: string) => {
    const lw = txt.length * tam * 0.56 + 30;
    return (
      <g>
        {k > 0.01 && <path d={`M${f1(x - lw / 2)} ${y - tam * 0.62} L${f1(x - lw / 2 + lw * c01(k * 1.6))} ${y - tam * 0.66} L${f1(x - lw / 2 + lw * c01(k * 1.6))} ${y + tam * 0.2} L${f1(x - lw / 2)} ${y + tam * 0.24} Z`} fill="#f7d86b" opacity={0.85} />}
        {k > 0.4 && <ellipse cx={x} cy={y - tam * 0.2} rx={lw * 0.7} ry={tam * 0.9} fill="#ffe9a0" opacity={0.5 * c01((k - 0.4) * 2)} filter="url(#bri2)" />}
        <text x={x} y={y + tam * 0.12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={k > 0.3 ? COR.verm : "#7a6550"} letterSpacing={2}>{txt}</text>
        {k > 0.5 && (
          <g transform={`translate(${f1(x - lw / 2 - 20)} ${y - tam * 0.75}) scale(${Math.min(1.25, c01((k - 0.5) * 2.2) * 1.25)})`}>
            <circle r={34} fill={COR.verm} stroke={L} strokeWidth={SW} />
            <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill="#fff6e6">{num}</text>
          </g>
        )}
      </g>
    );
  };
  // linhas de texto ilegíveis (rabiscos de tinta)
  const linhas = [[-380, -170, 300], [-30, -170, 380], [-380, -96, 180], [190, -96, 190], [-380, 52, 330], [-380, 126, 420], [90, 126, 290], [-380, 200, 250], [-60, 200, 220]];
  const p1: Pt = [-150, -20], p2: Pt = [210, 92];
  const sp = c01(seta);
  const cx = (p1[0] + p2[0]) / 2 + 40, cy = (p1[1] + p2[1]) / 2 + 90;
  const bez = (t: number): Pt => [(1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * cx + t * t * p2[0], (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * cy + t * t * p2[1]];
  const pts = Array.from({ length: 20 }, (_, i) => bez((i / 19) * sp));
  const pe = bez(sp), pa = bez(Math.max(0, sp - 0.06));
  const ang = Math.atan2(pe[1] - pa[1], pe[0] - pa[0]);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {luz > 0.01 && <ellipse cx={0} cy={0} rx={w * 0.7} ry={h * 0.7} fill="#fff1c4" opacity={0.6 * luz} filter="url(#nev2)" />}
      <defs><clipPath id="perg3"><rect x={-w / 2 - 20} y={top} width={w + 40} height={hh + 4} /></clipPath></defs>
      <g clipPath="url(#perg3)">
        <path d={`M${-w / 2} ${top} L${w / 2} ${top} L${w / 2 - 8} ${h / 2} L${-w / 2 + 6} ${h / 2} Z`} fill={mixCor("#f3e4c0", "#fff6dc", luz)} stroke={L} strokeWidth={5} />
        <path d={`M${-w / 2 + 30} ${top + 30} L${w / 2 - 30} ${top + 30} L${w / 2 - 36} ${h / 2 - 26} L${-w / 2 + 34} ${h / 2 - 26} Z`} fill="none" stroke="#b9945a" strokeWidth={3} opacity={0.6} />
        <text x={0} y={top + 92} textAnchor="middle" fontFamily={FONTE.mao} fontSize={54} fill="#6b4a32">Gênesis 4</text>
        {linhas.map(([x, y, l], i) => <path key={i} d={`M${x} ${y} q${l * 0.25} -6 ${l * 0.5} 0 t${l * 0.5} 0`} stroke="#6b4a32" strokeWidth={9} opacity={0.32} fill="none" />)}
        {marca(-150, -2, "ABEL", 92, acende1, "1")}
        {marca(210, 110, "OFERTA", 92, acende2, "2")}
        {sp > 0.01 && (
          <g>
            <path d={`M${pts.map((p) => `${f1(p[0])} ${f1(p[1] + 30)}`).join(" L")}`} stroke={COR.verm} strokeWidth={10} fill="none" strokeDasharray="2 22" transform="translate(0 0)" />
            {sp > 0.9 && <path transform={`translate(${f1(pe[0])} ${f1(pe[1] + 30)}) rotate(${(ang * 180) / Math.PI})`} d="M6 0 L-22 -16 L-16 0 L-22 16 Z" fill={COR.verm} stroke={L} strokeWidth={3} />}
          </g>
        )}
      </g>
      {/* rolos (em cima e embaixo, o de baixo desce desenrolando) */}
      {[top, top + hh].map((y, i) => (
        <g key={i} transform={`translate(0 ${y})`}>
          <path d={`M${-w / 2 - 30} -22 L${w / 2 + 30} -22 C${w / 2 + 44} -22 ${w / 2 + 44} 22 ${w / 2 + 30} 22 L${-w / 2 - 30} 22 C${-w / 2 - 44} 22 ${-w / 2 - 44} -22 ${-w / 2 - 30} -22 Z`} fill="#d9bd88" stroke={L} strokeWidth={5} />
          <path d={`M${-w / 2 + 10} -8 L${w / 2 - 10} -8`} stroke="#fff3d2" strokeWidth={6} opacity={0.6} />
          {[-1, 1].map((l) => <circle key={l} cx={l * (w / 2 + 52)} cy={0} r={18} fill="#8a5631" stroke={L} strokeWidth={SW} />)}
        </g>
      ))}
      {a < 0 && null}
    </g>
  );
};

// ================================================================== pódio 1 / 2
/** pódio: bloco 1 (alto, x=0) e bloco 2 (baixo, x=+dx). origem = chão no centro do bloco 1. acende1/2 0..1 */
export const Podio3: React.FC<{ acende1: number; acende2: number; dx?: number; a?: number }> = ({ acende1, acende2, dx = 360 }) => {
  const bloco = (x: number, w: number, h: number, num: string, rot: string, k: number, tam: number) => (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0 Z`} fill={mixCor("#e6d3ad", "#f3cf6a", k)} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${-w / 2} ${-h} L${-w / 2 + 26} ${-h - 30} L${w / 2 + 26} ${-h - 30} L${w / 2 + 26} ${-30} L${w / 2} 0 L${w / 2} ${-h} Z`} fill={mixCor("#cdb88f", "#d9a944", k)} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${-w / 2} ${-h} L${w / 2} ${-h}`} stroke={L} strokeWidth={5} />
      <text x={0} y={-h + 150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={k > 0.5 ? COR.verm : "#8a6c58"}>{num}</text>
      <g transform={`translate(0 ${-h + 196}) rotate(-2)`}>
        <path d={`M${-w / 2 + 14} -34 L${w / 2 - 14} -38 L${w / 2 - 10} 30 L${-w / 2 + 10} 34 Z`} fill={COR.papelClaro} stroke={L} strokeWidth={4} />
        <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={COR.tinta} letterSpacing={1}>{rot}</text>
      </g>
    </g>
  );
  return (
    <g>
      <ellipse cx={dx / 2} cy={6} rx={dx + 140} ry={22} fill={L} opacity={0.16} />
      {bloco(dx, 300, 250, "2", "PRESENTE", acende2, 50)}
      {bloco(0, 300, 340, "1", "PESSOA", acende1, 58)}
    </g>
  );
};

// ================================================================== Bíblia que folheia (Gênesis → Hebreus)
/** Bíblia aberta; origem = centro da lombada. vira 0..3 (3 páginas passando); fe 0..1 acende "PELA FÉ". */
export const Biblia3: React.FC<{ vira: number; fe: number; w?: number; h?: number; a?: number }> = ({ vira, fe, w = 1080, h = 620 }) => {
  const pw = w / 2;
  const terminou = vira >= 2.999;
  const fr = vira % 1, flipping = !terminou && vira > 0;
  const linhas = (x0: number, n: number, seed: number) => Array.from({ length: n }, (_, i) => {
    const l = pw - 120 - 90 * hash(seed + i);
    return <path key={i} d={`M${x0} ${-h / 2 + 150 + i * 52} l${l} 0`} stroke="#6b4a32" strokeWidth={9} strokeLinecap="round" opacity={0.28} />;
  });
  const titE = terminou ? "Hebreus 11" : ["Gênesis 4", "Salmos", "Mateus"][Math.min(2, Math.floor(vira))];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {fe > 0.01 && <ellipse cx={pw / 2} cy={20} rx={360} ry={220} fill="#fff1c4" opacity={0.7 * fe} filter="url(#nev2)" />}
      {/* capa */}
      <path d={`M${-pw - 30} ${-h / 2 - 10} L${pw + 30} ${-h / 2 - 10} L${pw + 30} ${h / 2 + 30} L${-pw - 30} ${h / 2 + 30} Z`} fill="#7a3f2a" stroke={L} strokeWidth={5} />
      {/* páginas */}
      <path d={`M0 ${-h / 2 + 10} C${-pw * 0.4} ${-h / 2 - 16} ${-pw * 0.8} ${-h / 2 - 6} ${-pw} ${-h / 2} L${-pw} ${h / 2} C${-pw * 0.7} ${h / 2 - 8} ${-pw * 0.3} ${h / 2 - 4} 0 ${h / 2 + 16} Z`} fill="#f6ebd2" stroke={L} strokeWidth={4} />
      <path d={`M0 ${-h / 2 + 10} C${pw * 0.4} ${-h / 2 - 16} ${pw * 0.8} ${-h / 2 - 6} ${pw} ${-h / 2} L${pw} ${h / 2} C${pw * 0.7} ${h / 2 - 8} ${pw * 0.3} ${h / 2 - 4} 0 ${h / 2 + 16} Z`} fill={mixCor("#f6ebd2", "#fff7e0", fe)} stroke={L} strokeWidth={4} />
      <text x={-pw / 2} y={-h / 2 + 92} textAnchor="middle" fontFamily={FONTE.mao} fontSize={60} fill="#6b4a32">{titE}</text>
      {linhas(-pw + 60, 8, 3)}
      {linhas(60, terminou ? 3 : 8, 17)}
      {terminou && (
        <g>
          <path d={`M${60} ${-h / 2 + 352} l${300} 0 M60 ${-h / 2 + 404} l260 0`} stroke="#6b4a32" strokeWidth={9} strokeLinecap="round" opacity={0.28} />
          {fe > 0.01 && <path d={`M96 ${-h / 2 + 262 - 66} L${96 + 380 * c01(fe * 1.6)} ${-h / 2 + 258 - 66} L${96 + 380 * c01(fe * 1.6)} ${-h / 2 + 262 + 12} L96 ${-h / 2 + 266 + 12} Z`} fill="#f7d86b" opacity={0.9} />}
          <text x={280} y={-h / 2 + 262} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={fe > 0.3 ? COR.verm : "#7a6550"} letterSpacing={2}>PELA FÉ</text>
        </g>
      )}
      <path d={`M0 ${-h / 2 + 10} L0 ${h / 2 + 16}`} stroke={L} strokeWidth={4} opacity={0.5} />
      {/* página virando: da direita pra esquerda */}
      {flipping && (() => {
        const g = Math.cos(fr * Math.PI); // 1 (direita) → -1 (esquerda)
        const x = pw * g, lev = Math.sin(fr * Math.PI) * 60;
        return <path d={`M0 ${-h / 2 + 10} C${x * 0.4} ${-h / 2 - 16 - lev} ${x * 0.8} ${-h / 2 - 6 - lev} ${x} ${-h / 2 - lev} L${x} ${h / 2 - lev} C${x * 0.7} ${h / 2 - 8 - lev * 0.5} ${x * 0.3} ${h / 2 - 4} 0 ${h / 2 + 16} Z`} fill={g > 0 ? "#f1e3c4" : "#f6ebd2"} stroke={L} strokeWidth={4} />;
      })()}
      {/* fita marcadora */}
      <path d={`M${pw * 0.3} ${-h / 2 - 6} L${pw * 0.3} ${-h / 2 + 90} L${pw * 0.3 + 14} ${-h / 2 + 76} L${pw * 0.3 + 28} ${-h / 2 + 90} L${pw * 0.3 + 28} ${-h / 2 - 6} Z`} fill={COR.verm} stroke={L} strokeWidth={3} />
    </g>
  );
};

// ================================================================== coração (raio-X)
const HEART = "M0 70 C-60 30 -110 -10 -100 -60 C-90 -110 -30 -110 0 -66 C30 -110 90 -110 100 -60 C110 -10 60 30 0 70 Z";
/** coração; origem = centro. quente 0..1 (vermelho vivo com brilho dourado) · preso 0..1 (cinza, corrente em X e cadeado) */
export const Coracao3: React.FC<{ quente?: number; preso?: number; s?: number; a?: number }> = ({ quente = 0, preso = 0, s = 1, a = 0 }) => {
  const cor = preso > 0 ? mixCor("#c2513a", "#8c8790", preso) : "#c2513a";
  const elo = (x: number, y: number, ang: number, i: number) => (
    <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${ang + (i % 2 ? 90 : 0)})`}>
      <ellipse rx={17} ry={i % 2 ? 5 : 10} fill="none" stroke={L} strokeWidth={11} />
      <ellipse rx={17} ry={i % 2 ? 5 : 10} fill="none" stroke="#a7a4ab" strokeWidth={5} />
    </g>
  );
  const corrente = (ang: number) => {
    const r = (ang * Math.PI) / 180, n = 9;
    return Array.from({ length: n }, (_, i) => { const t = -128 + i * 32; return elo(Math.cos(r) * t, Math.sin(r) * t, ang, i); });
  };
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {quente > 0.01 && <circle r={170} fill="#ffd77a" opacity={0.55 * quente} filter="url(#bri2)" />}
      {quente > 0.01 && (
        <g transform={`rotate(${a * 10})`} opacity={0.6 * quente}>
          {Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2; return <path key={i} d={`M${f1(Math.cos(g - 0.08) * 120)} ${f1(Math.sin(g - 0.08) * 120)} L${f1(Math.cos(g) * 190)} ${f1(Math.sin(g) * 190)} L${f1(Math.cos(g + 0.08) * 120)} ${f1(Math.sin(g + 0.08) * 120)} Z`} fill="#fff1c4" />; })}
        </g>
      )}
      <path d={HEART} fill={cor} stroke={L} strokeWidth={7} />
      <path d="M-60 -70 C-74 -60 -78 -44 -72 -30" stroke={preso > 0.5 ? "#c9c6cc" : "#f3b2a8"} strokeWidth={9} fill="none" />
      {quente > 0.01 && <path d={HEART} fill="#ffcf6a" opacity={0.25 * quente} />}
      {preso > 0.01 && (
        <g opacity={c01(preso * 1.5)}>
          {corrente(35)}{corrente(-35)}
          <g transform={`translate(0 ${8 + 4 * Math.sin(a * 3)})`}>
            <path d="M-20 -6 L-20 -26 A20 20 0 0 1 20 -26 L20 -6" fill="none" stroke={L} strokeWidth={14} />
            <path d="M-20 -6 L-20 -26 A20 20 0 0 1 20 -26 L20 -6" fill="none" stroke="#9a979c" strokeWidth={6} />
            <path d="M-34 -8 L34 -10 L36 46 L-34 48 Z" fill="#b9a26a" stroke={L} strokeWidth={5} />
            <circle cx={0} cy={14} r={7} fill={L} /><path d="M0 16 L-3 32 L3 32 Z" fill={L} />
          </g>
        </g>
      )}
    </g>
  );
};

/** janela de raio-X redonda (azul-escuro com aro claro); origem = centro; abre 0..1 */
export const JanelaRX: React.FC<{ r: number; abre: number; id: string; children?: React.ReactNode }> = ({ r, abre, id, children }) => {
  if (abre < 0.01) return null;
  const R = r * Math.min(1.08, abre * 1.08) ;
  return (
    <g>
      <defs><clipPath id={id}><circle r={R} /></clipPath></defs>
      <circle r={R + 10} fill={L} />
      <circle r={R} fill="#18283f" />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-R} ${-R + i * (R / 4)} L${R} ${-R + i * (R / 4)}`} stroke="#5fa3c6" strokeWidth={1.6} opacity={0.18} />)}
        {children}
      </g>
      <circle r={R} fill="none" stroke="#9fd4ea" strokeWidth={6} opacity={0.9} />
    </g>
  );
};

// ================================================================== braço grande (close das mãos)
/** braço de manga larga vindo de `de` até a mão em `ate` (coords de tela); a mão segura algo por cima */
export const BracoGrande: React.FC<{ de: Pt; ate: Pt; manga: string; pele: string; larg?: number }> = ({ de, ate, manga, pele, larg = 90 }) => {
  const ang = Math.atan2(ate[1] - de[1], ate[0] - de[0]);
  const ux = Math.cos(ang), uy = Math.sin(ang);
  const punho: Pt = [ate[0] - ux * 70, ate[1] - uy * 70];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(punho[0])} ${f1(punho[1])}`} stroke={L} strokeWidth={larg + 10} />
      <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(punho[0])} ${f1(punho[1])}`} stroke={manga} strokeWidth={larg} />
      <path d={`M${f1(punho[0])} ${f1(punho[1])} L${f1(ate[0] - ux * 20)} ${f1(ate[1] - uy * 20)}`} stroke={L} strokeWidth={larg * 0.62 + 10} />
      <path d={`M${f1(punho[0])} ${f1(punho[1])} L${f1(ate[0] - ux * 20)} ${f1(ate[1] - uy * 20)}`} stroke={pele} strokeWidth={larg * 0.62} />
      <circle cx={ate[0]} cy={ate[1]} r={larg * 0.42} fill={pele} stroke={L} strokeWidth={5} />
      <path d={`M${f1(ate[0] - uy * larg * 0.3)} ${f1(ate[1] + ux * larg * 0.3 * -1)} q${f1(ux * 22)} ${f1(uy * 22 - 14)} ${f1(ux * 36)} ${f1(uy * 36)}`} stroke={L} strokeWidth={4} fill="none" opacity={0.7} />
      <path d={`M${f1(punho[0] - uy * larg * 0.5)} ${f1(punho[1] + ux * larg * 0.5)} L${f1(punho[0] + uy * larg * 0.5)} ${f1(punho[1] - ux * larg * 0.5)}`} stroke={L} strokeWidth={5} />
    </g>
  );
};

// ================================================================== I2c2: "o outro detalhe"
/** lupa; origem = centro da lente. r = raio */
export const Lupa3: React.FC<{ r?: number; rot?: number }> = ({ r = 90, rot = 35 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M${r * 0.92} ${-r * 0.16} L${r * 2.15} ${-r * 0.22} L${r * 2.15} ${r * 0.22} L${r * 0.92} ${r * 0.16} Z`} fill="#8a5631" stroke={L} strokeWidth={SW + 1} />
    <path d={`M${r * 1.2} ${-r * 0.08} L${r * 2.0} ${-r * 0.1}`} stroke="#c08a5a" strokeWidth={5} />
    <circle r={r} fill="#dff1f6" opacity={0.35} />
    <circle r={r} fill="none" stroke={L} strokeWidth={r * 0.2 + 8} />
    <circle r={r} fill="none" stroke="#c9a24a" strokeWidth={r * 0.2} />
    <path d={`M${-r * 0.55} ${-r * 0.25} A${r * 0.62} ${r * 0.62} 0 0 1 ${-r * 0.15} ${-r * 0.6}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" opacity={0.85} />
  </g>
);

/** fita de 1º lugar (roseta vermelha com 2 pontas); origem = centro. */
export const Fita1: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-14 10 L-30 70 L-16 62 L-8 76 L4 16 Z" fill="#b4452f" stroke={L} strokeWidth={SW} />
    <path d="M14 10 L30 70 L16 62 L8 76 L-4 16 Z" fill="#c2513a" stroke={L} strokeWidth={SW} />
    <path d={Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2, rr = i % 2 ? 30 : 38; return `${i ? "L" : "M"}${f1(Math.cos(g) * rr)} ${f1(Math.sin(g) * rr)}`; }).join(" ") + " Z"} fill="#c2513a" stroke={L} strokeWidth={SW} />
    <circle r={24} fill="#f3cf6a" stroke={L} strokeWidth={3.4} />
    <text y={10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill={COR.verm}>1º</text>
  </g>
);

/** fruta murcha (marrom, enrugada, folha caída); origem = centro */
export const FrutaMurcha3: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-20 4 C-24 -14 -10 -22 0 -16 C10 -22 24 -14 20 4 C16 18 -16 18 -20 4 Z" fill="#9c7a48" stroke={L} strokeWidth={3.4} />
    <path d="M-10 -4 q4 6 0 12 M6 -8 q-3 8 2 14 M-2 2 q3 3 6 0" stroke={L} strokeWidth={2} opacity={0.55} fill="none" />
    <path d="M0 -16 q2 -8 -2 -12" stroke={L} strokeWidth={3} fill="none" />
    <path d="M-2 -26 q-14 2 -18 14 q12 0 18 -14 z" fill="#8c8a52" stroke={L} strokeWidth={2.2} />
    <circle cx={10} cy={6} r={3} fill="#6d5634" opacity={0.6} />
  </g>
);

/** frutas boas penduradas numa copa (para a árvore carregada de Caim); coords absolutas */
export const FrutasBoas3: React.FC<{ pts: [number, number][]; a?: number }> = ({ pts, a = 0 }) => (
  <g strokeLinejoin="round">
    {pts.map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${3 * Math.sin(a * 2 + i)})`}>
        <circle r={15} fill={i % 3 === 1 ? "#e9a23b" : "#c84a36"} stroke={L} strokeWidth={3} />
        <path d="M-5 -6 q-3 4 -1 8" stroke="#fff" strokeWidth={3} opacity={0.5} fill="none" strokeLinecap="round" />
        <path d="M0 -15 q1 -6 5 -8" stroke={L} strokeWidth={2.6} fill="none" />
      </g>
    ))}
  </g>
);
