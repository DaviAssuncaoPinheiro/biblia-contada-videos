// Anúncio V2 — elenco da abertura (estilo mascote v2: linha marrom #3b2416, cor chapada, carinhas simples).
// Passarinho, Lírio, nuvem com palavra, carimbo, Bíblia aberta, raios do Pai, calendário "AMANHÃ", notinha de canto.
// Todos com a origem no ponto indicado; tudo é função do tempo `a` (sem estado).
import React from "react";
import { FONTE, COR } from "../../estilo/tintaPapel";
import { L, OURO, c01, mix, hs, Easing } from "./comum";
import type { Pt } from "./comum";

const SW = 4;

// ------------------------------------------------------------------ PASSARINHO (olha pra +x; centro do corpo na origem; ≈ 120 de largura)
export type PassarinhoProps = {
  a: number; cor?: string; barriga?: string; asaCor?: string;
  /** batida de asa: >0 = voando (batidas por segundo); 0 = asa fechada */
  voo?: number; fase?: number; bico?: number; olhosFechados?: boolean; pernas?: boolean; pisca?: boolean;
};
export const Passarinho: React.FC<PassarinhoProps> = ({ a, cor = "#e9a25f", barriga = "#fff2dc", asaCor, voo = 0, fase = 0, bico = 0, olhosFechados, pernas, pisca }) => {
  const ac = asaCor ?? escurece(cor);
  // ângulo da asa: voando vai de −70° (em cima) a +35° (embaixo)
  const ciclo = voo > 0 ? Math.sin((a * voo + fase) * Math.PI * 2) : 0;
  const ang = voo > 0 ? mix(-62, 34, (ciclo + 1) / 2) : 14;
  const sy = voo > 0 ? 0.75 + 0.35 * Math.abs(ciclo) : 1;
  const corpo = "M-38 6 C-40 -24 -14 -40 10 -38 C34 -36 46 -16 42 6 C38 28 16 36 -6 34 C-26 32 -37 22 -38 6 Z";
  const ab = c01(bico) * 9;
  return (
    <g>
      {/* rabo */}
      <path d="M-30 2 L-66 -16 L-60 4 L-68 20 L-30 14 Z" fill={ac} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {pernas && (
        <g stroke={L} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-8 32 L-10 48 M-16 50 L-4 50" /><path d="M8 32 L8 48 M2 50 L16 50" />
        </g>
      )}
      {/* asa de trás (aparece quando bate) */}
      {voo > 0 && <g transform={`translate(2 -12) rotate(${-ang * 0.8 - 8}) scale(1 ${sy})`}><path d="M0 0 C-6 -18 -2 -44 14 -58 C24 -40 22 -14 10 4 Z" fill={escurece(ac)} stroke={L} strokeWidth={SW} strokeLinejoin="round" /></g>}
      <path d={corpo} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-20 14 C-12 30 14 32 30 18 C20 26 -6 28 -20 14 Z" fill={barriga} />
      <ellipse cx={4} cy={14} rx={24} ry={14} fill={barriga} />
      <path d="M-2 26 q6 4 12 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.35} strokeLinecap="round" />
      {/* bico */}
      <path d={`M38 -14 L58 ${-8 - ab * 0.2} L40 -4 Z`} fill="#f0a040" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {ab > 0.5 && <path d={`M40 -3 L56 ${-2 + ab} L38 4 Z`} fill="#e88a30" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />}
      {/* olho e bochecha */}
      {olhosFechados || pisca ? <path d="M16 -16 q6 6 12 0" stroke={L} strokeWidth={3.6} fill="none" strokeLinecap="round" />
        : <g><ellipse cx={22} cy={-16} rx={5.6} ry={6.6} fill={L} /><circle cx={20.4} cy={-18.4} r={2} fill="#fff" /></g>}
      <ellipse cx={28} cy={0} rx={7} ry={4.4} fill="#f2a18f" opacity={0.85} />
      {/* asa da frente */}
      <g transform={`translate(-6 -6) rotate(${ang}) scale(1 ${sy})`}>
        <path d="M0 0 C6 -16 26 -24 44 -14 C40 2 22 12 2 10 Z" fill={ac} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M14 -6 q8 -6 18 -4 M10 2 q8 -2 16 0" stroke={L} strokeWidth={2.2} fill="none" opacity={0.45} strokeLinecap="round" />
      </g>
    </g>
  );
};
const escurece = (hex: string, k = 0.82) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.round(v * k).toString(16).padStart(2, "0");
  return `#${f((n >> 16) & 255)}${f((n >> 8) & 255)}${f(n & 255)}`;
};
export const CORES_PASSARINHO: [string, string][] = [["#e9a25f", "#fff2dc"], ["#8fb3d9", "#fff7ea"], ["#d9776a", "#fff2dc"], ["#f2c45a", "#fff7ea"]];

/** notinha musical desenhada (centro na origem) */
export const Notinha: React.FC<{ k: number; rot?: number }> = ({ k, rot = 0 }) => k <= 0.01 ? null : (
  <g transform={`rotate(${rot}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <path d="M-6 18 L-6 -26 L18 -32 L18 10" stroke={L} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-6 -26 L18 -32 L18 -22 L-6 -16 Z" fill={L} />
    <ellipse cx={-13} cy={19} rx={9} ry={7} fill={L} transform="rotate(-20 -13 19)" />
    <ellipse cx={11} cy={11} rx={9} ry={7} fill={L} transform="rotate(-20 11 11)" />
  </g>
);

// ------------------------------------------------------------------ LÍRIO DO CAMPO (base do caule na origem; altura ≈ 300·s)
export type LirioProps = { a: number; h?: number; cor?: string; miolo?: string; fase?: number; balanco?: number; rosto?: "dorme" | "sorri" | null; folhas?: boolean };
export const Lirio: React.FC<LirioProps> = ({ a, h = 300, cor = "#fbf3ff", miolo = "#c7b3f0", fase = 0, balanco = 1, rosto = null, folhas = true }) => {
  const ang = Math.sin(a * 1.5 + fase) * 4 * balanco + Math.sin(a * 2.7 + fase * 2) * 1.2 * balanco;
  const topo: Pt = [Math.sin((ang * Math.PI) / 180) * h, -Math.cos((ang * Math.PI) / 180) * h];
  const cx = topo[0] * 0.35;
  return (
    <g>
      {/* caule */}
      <path d={`M0 0 Q${cx} ${-h * 0.55} ${topo[0]} ${topo[1]}`} stroke={L} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M0 0 Q${cx} ${-h * 0.55} ${topo[0]} ${topo[1]}`} stroke="#7da05c" strokeWidth={7} fill="none" strokeLinecap="round" />
      {folhas && [[-1, 0.32], [1, 0.5]].map(([l, t], i) => {
        const p: Pt = [cx * t * 1.6, -h * t];
        return <path key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${l * 38 + ang * 0.6}) scale(${l} 1)`} d="M0 0 C14 -20 46 -28 70 -20 C48 -6 22 4 0 0 Z" fill="#8fb06c" stroke={L} strokeWidth={SW} strokeLinejoin="round" />;
      })}
      {/* flor: trombeta aberta virada pra cima, 5 pétalas visíveis */}
      <g transform={`translate(${topo[0]} ${topo[1]}) rotate(${ang * 1.4})`}>
        <path d="M0 6 C-26 -6 -58 -26 -70 -58 C-44 -52 -20 -40 -4 -20 Z" fill={miolo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M0 6 C26 -6 58 -26 70 -58 C44 -52 20 -40 4 -20 Z" fill={miolo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M0 8 C-22 -8 -44 -40 -40 -84 C-18 -66 -6 -40 -2 -14 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M0 8 C22 -8 44 -40 40 -84 C18 -66 6 -40 2 -14 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <g stroke={L} strokeWidth={3} strokeLinecap="round">
          <path d="M0 -8 L-12 -66 M0 -8 L0 -74 M0 -8 L12 -66" />
        </g>
        <circle cx={-12} cy={-68} r={6} fill="#f0b24a" stroke={L} strokeWidth={2.6} />
        <circle cx={0} cy={-77} r={6} fill="#f0b24a" stroke={L} strokeWidth={2.6} />
        <circle cx={12} cy={-68} r={6} fill="#f0b24a" stroke={L} strokeWidth={2.6} />
        <path d="M0 12 C-14 0 -18 -30 0 -60 C18 -30 14 0 0 12 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M0 -6 L0 -46" stroke={miolo} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        {/* cálice com carinha */}
        <ellipse cx={0} cy={14} rx={20} ry={15} fill="#9dbb7c" stroke={L} strokeWidth={SW} />
        {rosto && (
          <g>
            {rosto === "dorme" ? <path d="M-11 12 q4 4 8 0 M3 12 q4 4 8 0" stroke={L} strokeWidth={2.8} fill="none" strokeLinecap="round" />
              : <g><circle cx={-7} cy={11} r={2.8} fill={L} /><circle cx={7} cy={11} r={2.8} fill={L} /></g>}
            <path d="M-5 19 q5 5 10 0" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <ellipse cx={-13} cy={18} rx={4} ry={2.6} fill="#f2a18f" opacity={0.8} /><ellipse cx={13} cy={18} rx={4} ry={2.6} fill="#f2a18f" opacity={0.8} />
          </g>
        )}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ NUVEM COM PALAVRA (centro na origem; ≈ 420 × 220)
/** k = entrada (0..1, com volta); some = 0..1 a luz desfaz (clareia, sobe, abre em tufos e some) */
export const NuvemPalavra: React.FC<{ a: number; texto: string; k: number; some?: number; tam?: number; larg?: number; seed?: number }> = ({ a, texto, k, some = 0, tam = 76, larg = 1, seed = 1 }) => {
  if (k <= 0.001 || some >= 1) return null;
  const s = c01(some);
  const cor = mixCor("#6f6488", "#f4eefc", s);
  const linha = mixCor("#3b2f4e", "#cfc4e6", s);
  const bob = Math.sin(a * 1.6 + seed) * 6;
  const cs: [number, number, number][] = [[-150 * larg, 24, 62], [-80 * larg, -30, 80], [10, -52, 86], [100 * larg, -24, 76], [160 * larg, 22, 58], [0, 30, 82], [-90 * larg, 40, 60], [90 * larg, 40, 62]];
  return (
    <g transform={`translate(0 ${bob - 40 * s}) scale(${k * (1 + 0.15 * s)})`} opacity={1 - Easing.in(Easing.quad)(s)}>
      {/* gotinhas */}
      {s < 0.3 && Array.from({ length: 5 }, (_, i) => {
        const x = (-120 + i * 60) * larg, u = ((a * 1.3 + hs(i, seed)) % 1);
        return <path key={i} d={`M${x} ${100 + u * 90} l-4 14`} stroke="#8fa6c8" strokeWidth={6} strokeLinecap="round" opacity={(1 - u) * (1 - s / 0.3)} />;
      })}
      <g>
        {cs.map(([x, y, r], i) => <circle key={`l${i}`} cx={x + s * (x * 0.5)} cy={y + s * (y * 0.4)} r={r + 4} fill={linha} />)}
        {cs.map(([x, y, r], i) => <circle key={`c${i}`} cx={x + s * (x * 0.5)} cy={y + s * (y * 0.4)} r={r - 2} fill={cor} />)}
      </g>
      <text x={0} y={tam * 0.36 + 4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#ffffff" stroke={linha} strokeWidth={10} paintOrder="stroke" letterSpacing={2} opacity={1 - s * 1.6}>{texto}</text>
    </g>
  );
};
const mixCor = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (sh: number) => Math.round(mix((pa >> sh) & 255, (pb >> sh) & 255, c01(t))).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};

// ------------------------------------------------------------------ CARIMBO (centro na origem): bate com amassa
export const Carimbo: React.FC<{ a: number; t: number; texto: string; tam?: number; rot?: number; cor?: string }> = ({ a, t, texto, tam = 84, rot = -6, cor = COR.verm }) => {
  if (a < t - 0.12) return null;
  const u = a - (t - 0.12);
  // desce grande (0 → 0,12) · amassa (0,12 → 0,2) · assenta
  const s = u < 0.12 ? mix(1.9, 1, Easing.in(Easing.quad)(u / 0.12)) : 1;
  const am = u >= 0.12 && u < 0.32 ? Math.sin(((u - 0.12) / 0.2) * Math.PI) * 0.12 : 0;
  const op = c01(u / 0.08);
  const larg = texto.length * tam * 0.52 + tam * 1.1, alt = tam * 1.45;
  return (
    <g transform={`rotate(${rot}) scale(${s * (1 + am)} ${s * (1 - am)})`} opacity={op}>
      <rect x={-larg / 2 + 8} y={-alt / 2 + 10} width={larg} height={alt} rx={16} fill={L} opacity={0.18} />
      <rect x={-larg / 2} y={-alt / 2} width={larg} height={alt} rx={16} fill="#fff7ea" stroke={cor} strokeWidth={9} />
      <rect x={-larg / 2 + 12} y={-alt / 2 + 12} width={larg - 24} height={alt - 24} rx={10} fill="none" stroke={cor} strokeWidth={3.5} />
      <text x={0} y={tam * 0.35} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} letterSpacing={3}>{texto}</text>
    </g>
  );
};

// ------------------------------------------------------------------ CALENDÁRIO "AMANHÃ" (folhinha que voa; centro na origem)
export const FolhaCalendario: React.FC<{ a: number; texto?: string }> = ({ a, texto = "AMANHÃ" }) => {
  const flap = Math.sin(a * 9) * 0.25;
  return (
    <g transform={`scale(${1} ${1 - Math.abs(flap) * 0.6}) skewX(${flap * 30})`}>
      <rect x={-112} y={-82} width={224} height={170} rx={14} fill="#fffaf0" stroke={L} strokeWidth={SW + 1} />
      <path d="M-112 -40 L112 -40 L112 -68 Q112 -82 98 -82 L-98 -82 Q-112 -82 -112 -68 Z" fill="#d9776a" stroke={L} strokeWidth={SW + 1} strokeLinejoin="round" />
      {[-60, -20, 20, 60].map((x) => <circle key={x} cx={x} cy={-82} r={7} fill="#fffaf0" stroke={L} strokeWidth={3} />)}
      <text x={0} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={L} letterSpacing={2}>{texto}</text>
      <path d="M-70 60 L70 60" stroke={L} strokeWidth={3} opacity={0.3} strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------ RAIOS DO PAI (luz dourada que desce do céu; vértice em (0,0))
export const Raios: React.FC<{ a: number; k: number; larg?: number; alt?: number; n?: number; id?: string }> = ({ a, k, larg = 900, alt = 1500, n = 7, id = "rai" }) => {
  if (k <= 0.001) return null;
  return (
    <g opacity={k}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset={0} stopColor="#fff3c4" stopOpacity={0.85} />
          <stop offset={1} stopColor="#f6d27a" stopOpacity={0} />
        </linearGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.5) / n - 0.5, w0 = 14, w1 = (larg / n) * (0.42 + 0.2 * Math.sin(a * 1.4 + i * 2.1));
        const x1 = u * larg * 1.2;
        return <path key={i} d={`M${-w0 + u * 40} 0 L${w0 + u * 40} 0 L${x1 + w1} ${alt} L${x1 - w1} ${alt} Z`} fill={`url(#${id})`} opacity={0.55 + 0.25 * Math.sin(a * 2 + i)} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ BÍBLIA ABERTA (centro da lombada na origem; ≈ 560 × 300); `vira` = 0..n páginas virando
export const BibliaGrande: React.FC<{ a: number; vira?: number; brilho?: number }> = ({ a, vira = 0, brilho = 0 }) => {
  const pg = vira % 1; // página que está virando
  const virando = vira > 0 && vira < Math.floor(vira) + 1 && pg > 0.001;
  const lado = "M0 -6 C-80 -34 -200 -30 -272 -8 L-272 150 C-200 130 -80 128 0 156 Z";
  const linhas = (l: number) => <g stroke={L} strokeWidth={3.2} strokeLinecap="round" opacity={0.28}>{[20, 46, 72, 98].map((y, i) => <path key={i} d={`M${l * 40} ${y} Q${l * 130} ${y - 12} ${l * (230 - (i === 3 ? 60 : 0))} ${y - 6}`} fill="none" />)}</g>;
  const kx = Math.cos(pg * Math.PI); // 1 → −1
  return (
    <g>
      {brilho > 0 && <ellipse cx={0} cy={-60} rx={420} ry={300} fill="#fff3c4" opacity={0.6 * brilho} filter="url(#nev2)" />}
      {/* capa */}
      <path d="M0 4 C-90 -22 -210 -18 -292 6 L-292 174 C-210 152 -90 150 0 176 C90 150 210 152 292 174 L292 6 C210 -18 90 -22 0 4 Z" fill="#7a3a2a" stroke={L} strokeWidth={SW + 1} strokeLinejoin="round" />
      <path d={lado} fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d={lado} transform="scale(-1 1)" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {linhas(-1)}{linhas(1)}
      {virando && (
        <g transform={`scale(${kx} 1)`}>
          <path d="M0 -6 C80 -40 200 -40 272 -16 L272 142 C200 122 80 120 0 156 Z" fill={kx > 0 ? "#fffaf0" : "#f6ecd6"} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        </g>
      )}
      <path d="M0 -6 L0 156" stroke={L} strokeWidth={3} />
      <path d="M-6 150 L-6 214 L6 200 L18 214 L18 150" fill="#b8432e" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {brilho > 0 && <g opacity={brilho}>{[[-160, -60, 14], [120, -90, 18], [10, -150, 22], [200, -20, 10], [-60, -120, 12]].map(([x, y, r], i) => {
        const R = r * (0.6 + 0.4 * Math.abs(Math.sin(a * 3 + i)));
        return <path key={i} d={`M${x} ${y - R} Q${x + R * 0.2} ${y - R * 0.2} ${x + R} ${y} Q${x + R * 0.2} ${y + R * 0.2} ${x} ${y + R} Q${x - R * 0.2} ${y + R * 0.2} ${x - R} ${y} Q${x - R * 0.2} ${y - R * 0.2} ${x} ${y - R} Z`} fill={OURO} stroke={L} strokeWidth={2.4} />;
      })}</g>}
    </g>
  );
};

/** estrelinha de 4 pontas (brilho) centrada na origem */
export const Cintila: React.FC<{ r: number; cor?: string; linha?: string }> = ({ r, cor = OURO, linha = L }) => (
  <path d={`M0 ${-r} Q${r * 0.2} ${-r * 0.2} ${r} 0 Q${r * 0.2} ${r * 0.2} 0 ${r} Q${-r * 0.2} ${r * 0.2} ${-r} 0 Q${-r * 0.2} ${-r * 0.2} 0 ${-r} Z`} fill={cor} stroke={linha} strokeWidth={2.4} strokeLinejoin="round" />
);
