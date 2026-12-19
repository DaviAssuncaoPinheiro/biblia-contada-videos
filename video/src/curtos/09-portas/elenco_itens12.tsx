// Curto 09 — peças SÓ do módulo ITENS 1–2 (ids SVG com prefixo "i9"). Estilo Mascote v2: linha #3b2416, cor chapada, url(#t2).
//   CarimboVoa (número que cai e voa pro rastreador) · NuvemRaiva · MarcaRaiva · Bufo (fumacinha de "hmpf")
//   JanelaPorDoSol (A2: o sol se pondo, céu laranja → roxo) · ParedeQuarto · PeCama (pé da cama em primeiro plano)
//   Bau (baú que tranca com cadeado, treme e vaza fumaça) · CaixaMagoa
//   Cena do Paulo: ParedePedra · MesaPaulo · LamparinaAcesa · CartaPaulo (escrita + carimbo PERDOEI + brilho) · MoedasVantagem · MaoLuz · PAULO9
// `a` = tempo (s). Brilhos são Glow (gradiente radial), nunca blur em forma pequena dentro de url(#t2).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { Lamparina2 } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { FumacaRoxa } from "./elenco_portas";
import type { Pt } from "./comum";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const VERM = COR.verm;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const io = (t: number) => { const u = c01(t); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const sino = (t: number) => Math.sin(Math.PI * c01(t));
const fr = (v: number) => v - Math.floor(v);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
export const corMix = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
/** cor em 3 paradas: t 0 → c0, .5 → c1, 1 → c2 */
const cor3 = (c0: string, c1: string, c2: string, t: number) => (t < 0.5 ? corMix(c0, c1, t / 0.5) : corMix(c1, c2, (t - 0.5) / 0.5));
const back = (t: number) => { const k = 2.2, u = c01(t) - 1; return 1 + (k + 1) * u * u * u + k * u * u; };
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const MAD = "#b07a4e", MAD2 = "#8f5c38", MAD3 = "#c99363", LATAO = "#d9aa4a", LATAO_C = "#f6d68a";

// ================================================================== CARIMBO DE NÚMERO (cai, amassa e voa pro rastreador)
/**
 * Selo redondo vermelho com o número. Cai grande em `t − .14`, assenta em `t`, fica `voo` s e voa até `para` (slot do RASTREADOR),
 * chegando em `t + chega` já do tamanho do slot (e some). HUD (fora da câmera).
 */
export const CarimboVoa: React.FC<{ a: number; t: number; n: string; x: number; y: number; para: Pt; r?: number; rot?: number; voo?: number; chega?: number }> = ({
  a, t, n, x, y, para, r = 120, rot = -10, voo = 0.2, chega = 0.42,
}) => {
  if (a < t - 0.14 || a > t + chega) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - voo) / (chega - voo)));
  const tx = mix(x, para[0], v), ty = mix(y, para[1], v) - Math.sin(v * Math.PI) * 110;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.9 ? 1 - (v - 0.9) / 0.1 : 1);
  const resp = c01((kk - 0.26) / 0.3);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op}>
      {resp > 0 && resp < 1 && v < 0.05 && Array.from({ length: 9 }, (_, i) => {
        const g = (i / 9) * Math.PI * 2 + 0.3, d = r * 1.08 + 70 * eo(resp);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d)} r={f1(9 * (1 - resp) + 3)} fill={VERM} opacity={1 - resp} />;
      })}
      <g filter="url(#tintaFixa)">
        <circle r={r} fill="#fffaf0" opacity={0.94} />
        <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
        <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
        <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={VERM}>{n}</text>
        {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={f1((hs(i, 31) - 0.5) * r * 1.6)} cy={f1((hs(i, 32) - 0.5) * r * 1.6)} r={f1(2 + 3 * hs(i, 33))} fill="#fffaf0" />)}
      </g>
    </g>
  );
};

// ================================================================== RAIVA (nuvenzinha rabiscada, 💢, bufo)
const NUV_R = "M-112 30 C-142 28 -148 -8 -120 -22 C-128 -58 -86 -76 -62 -58 C-50 -98 6 -102 18 -66 C34 -94 90 -86 96 -52 C128 -62 152 -32 134 -6 C154 10 142 40 112 38 Z";
/** Nuvenzinha de raiva rabiscada (≈ 300×150), com rabisco embolado dentro e raiozinho piscando. Origem = centro. k = pop. */
export const NuvemRaiva: React.FC<{ a: number; k?: number; s?: number; id?: string }> = ({ a, k = 1, s = 1, id = "i9nr" }) => {
  if (k <= 0.001) return null;
  const bob = Math.sin(a * 2.4) * 5, inc = Math.sin(a * 1.7) * 3;
  const pisca = Math.sin(a * 13) > 0.35 ? 1 : 0.15;
  const rab = Array.from({ length: 46 }, (_, i) => {
    const t = i / 45, ang = t * Math.PI * 2 * 5 + a * 5;
    return `${i ? "L" : "M"}${f1(-64 + 128 * t + Math.cos(ang) * 24)} ${f1(-14 + Math.sin(ang) * 20 + Math.sin(t * 9) * 4)}`;
  }).join(" ");
  return (
    <g transform={`translate(0 ${f1(bob)}) rotate(${f1(inc)}) scale(${f1(s * back(k))})`}>
      <g filter="url(#t2)">
        {/* raiozinho */}
        <path d="M24 26 L-4 78 L14 78 L0 126 L44 60 L24 60 L36 26 Z" fill="#f6d24a" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={pisca} />
        {/* gotinhas de chuva brava */}
        {[0, 1, 2].map((i) => {
          const ph = fr(a * 1.8 + i * 0.37);
          return <path key={i} d={`M${-70 + i * 36} ${f1(44 + ph * 70)} l-6 18`} stroke="#8fb6d9" strokeWidth={5} strokeLinecap="round" opacity={1 - ph} />;
        })}
        <path d={NUV_R} fill="#6b6478" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <clipPath id={`${id}c`}><path d={NUV_R} /></clipPath>
        <g clipPath={`url(#${id}c)`}>
          <path d="M-160 14 C-60 34 70 34 160 6 L160 80 L-160 80 Z" fill="#544d63" />
          <path d="M-90 -50 C-74 -64 -50 -66 -36 -56" stroke="#9893ad" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        <path d={rab} stroke="#231b2b" strokeWidth={5.5} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** símbolo de raiva 💢 (≈ 64 px). Origem = centro. */
export const MarcaRaiva: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${f1(s)})`}>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`rotate(${i * 90})`}>
        <path d="M7 -28 C8 -14 13 -8 28 -7" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d="M7 -28 C8 -14 13 -8 28 -7" stroke="#e0453a" strokeWidth={6.5} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** fumacinha de bufo ("hmpf"): 3 bolinhas que saem na direção `dir` (graus) e somem em .7 s depois de `t`. */
export const Bufo: React.FC<{ a: number; t: number; dir?: number; s?: number }> = ({ a, t, dir = 0, s = 1 }) => {
  const u = (a - t) / 0.7;
  if (u <= 0 || u >= 1) return null;
  const r = (dir * Math.PI) / 180;
  return (
    <g transform={`scale(${s})`}>
      {[0, 1, 2].map((i) => {
        const v = c01(u * 1.3 - i * 0.15), d = 20 + 90 * eo(v) + i * 26;
        const rr = (10 + 12 * v) * (1 - i * 0.18);
        return v > 0 && v < 1 ? (
          <circle key={i} cx={f1(Math.cos(r + (i - 1) * 0.25) * d)} cy={f1(Math.sin(r + (i - 1) * 0.25) * d - 10 * v)} r={f1(rr)} fill="#fffaf0" stroke={L} strokeWidth={3} opacity={1 - v} />
        ) : null;
      })}
    </g>
  );
};

// ================================================================== PAREDE DO QUARTO (papel azul de estrelinhas)
export const ParedeQuarto: React.FC<{ id: string; x?: number; y?: number; w?: number; h?: number; base?: string }> = ({ id, x = -300, y = -300, w = 1680, h = 1900, base = "#b7c2d8" }) => (
  <g>
    <defs>
      <pattern id={`${id}pp`} width={130} height={150} patternUnits="userSpaceOnUse">
        <path d="M32 24 Q34 34 44 36 Q34 38 32 48 Q30 38 20 36 Q30 34 32 24 Z" fill="#eef2f8" opacity={0.75} />
        <path d="M97 102 Q98.5 109.5 106 111 Q98.5 112.5 97 120 Q95.5 112.5 88 111 Q95.5 109.5 97 102 Z" fill="#eef2f8" opacity={0.6} />
        <circle cx={97} cy={36} r={3.2} fill="#eef2f8" opacity={0.6} />
        <circle cx={32} cy={111} r={3.2} fill="#eef2f8" opacity={0.6} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={base} />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}pp)`} />
  </g>
);

// ================================================================== JANELA DO PÔR DO SOL (A2)
/** vidro da janela grande do A2 (coordenadas de TELA): x 170–770, y 300–820. Horizonte dos morros ≈ y 700. */
export const JP = { x: 170, y: 300, w: 600, h: 520, solX: 400, horizonte: 720 } as const;
/**
 * Janela grande do quarto com o sol se pondo. `k` 0..1 = céu (0 dourado · .5 laranja-rosa no "pôr" · 1 noite roxa);
 * `solY` = y do centro do sol (some atrás dos morros). parte: "ceu" (o que se vê pelo vidro), "moldura" (moldura + peitoril + vaso), "cortina".
 */
export const JanelaPorDoSol: React.FC<{ a: number; k: number; solY: number; id: string; parte: "ceu" | "moldura" | "cortina" }> = ({ a, k, solY, id, parte }) => {
  const { x, y, w, h } = JP;
  if (parte === "ceu") {
    const topo = cor3("#f6b062", "#d4607e", "#272452", k), meio = cor3("#fbcf7a", "#ef8a6a", "#463567", k), base = cor3("#ffe7a2", "#f9b064", "#5e4580", k);
    const noite = c01((k - 0.55) / 0.4);
    const corSol = corMix("#ffd75e", "#ff8f4a", c01(k * 1.7));
    const longe = cor3("#e7a580", "#b86a7c", "#4a3f72", k), perto = cor3("#bf7a62", "#8c4f66", "#2f2a55", k), linha = cor3("#8a6c58", "#6e4a58", "#1f1c3d", k);
    const nuv = cor3("#ffe3c4", "#f6a39a", "#4f4274", k);
    return (
      <g>
        <defs>
          <clipPath id={`${id}v`}><rect x={x} y={y} width={w} height={h} /></clipPath>
          <linearGradient id={`${id}g`} x1={0} y1={y} x2={0} y2={y + h} gradientUnits="userSpaceOnUse">
            <stop offset={0} stopColor={topo} /><stop offset={0.62} stopColor={meio} /><stop offset={1} stopColor={base} />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${id}v)`}>
          <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
          {/* estrelas e lua (de noite) */}
          {noite > 0.01 && (
            <g opacity={noite}>
              {Array.from({ length: 16 }, (_, i) => {
                const sx = x + 20 + hs(i, 41) * (w - 40), sy = y + 16 + hs(i, 42) * 300, tw = 0.45 + 0.55 * Math.abs(Math.sin(a * (1.4 + hs(i, 43)) + i));
                return hs(i, 44) > 0.7
                  ? <path key={i} d={`M${f1(sx)} ${f1(sy - 9)} Q${f1(sx + 1.6)} ${f1(sy - 1.6)} ${f1(sx + 9)} ${f1(sy)} Q${f1(sx + 1.6)} ${f1(sy + 1.6)} ${f1(sx)} ${f1(sy + 9)} Q${f1(sx - 1.6)} ${f1(sy + 1.6)} ${f1(sx - 9)} ${f1(sy)} Q${f1(sx - 1.6)} ${f1(sy - 1.6)} ${f1(sx)} ${f1(sy - 9)} Z`} fill="#fdf3cf" opacity={tw} />
                  : <circle key={i} cx={f1(sx)} cy={f1(sy)} r={f1(2 + 2 * hs(i, 45))} fill="#fdf3cf" opacity={tw} />;
              })}
              <g transform={`translate(${x + w - 120} ${y + 92})`}>
                <Glow id={`${id}lg`} rx={90} cor="#dfe6ff" op={0.35} />
                <path d="M6 -36 A36 36 0 1 0 32 16 A28 28 0 1 1 6 -36 Z" fill="#fdf3cf" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
              </g>
            </g>
          )}
          {/* sol (com carinha preocupada olhando pra baixo) */}
          <g transform={`translate(${JP.solX} ${f1(solY)})`}>
            <Glow id={`${id}sg`} rx={240} cor={corMix("#fff0b0", "#ffb070", k)} op={0.75 * (1 - noite)} />
            <g filter="url(#t2)">
              <g transform={`rotate(${f1(a * 12)})`}>
                {Array.from({ length: 12 }, (_, i) => {
                  const g = (i / 12) * Math.PI * 2, r0 = 92, r1 = i % 2 ? 118 : 132;
                  return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)}`} stroke={L} strokeWidth={13} strokeLinecap="round" />;
                })}
                {Array.from({ length: 12 }, (_, i) => {
                  const g = (i / 12) * Math.PI * 2, r0 = 92, r1 = i % 2 ? 118 : 132;
                  return <path key={`c${i}`} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)}`} stroke={corSol} strokeWidth={6} strokeLinecap="round" />;
                })}
              </g>
              <circle r={78} fill={corSol} stroke={L} strokeWidth={5} />
              <path d="M-44 -26 q14 -24 40 -28" stroke="#fff6d8" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
              {/* rostinho preocupado */}
              <path d="M-38 -12 L-14 -22 M38 -12 L14 -22" stroke={L} strokeWidth={4} strokeLinecap="round" />
              <ellipse cx={-22} cy={6} rx={6} ry={7.5} fill={L} /><ellipse cx={22} cy={6} rx={6} ry={7.5} fill={L} />
              <circle cx={-24} cy={4} r={2} fill="#fff" /><circle cx={20} cy={4} r={2} fill="#fff" />
              <ellipse cx={-42} cy={22} rx={10} ry={6} fill="#f08a6b" opacity={0.6} /><ellipse cx={42} cy={22} rx={10} ry={6} fill="#f08a6b" opacity={0.6} />
              <path d="M-10 36 q10 -8 20 0" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          </g>
          {/* nuvens compridas */}
          <g filter="url(#t2)">
            {[[x + 470, y + 120, 1, 0], [x + 150, y + 250, 0.8, 1]].map(([cx, cy, s, j]) => {
              const dx = Math.sin(a * 0.3 + j) * 10;
              return (
                <path key={j} transform={`translate(${f1(cx + dx)} ${cy}) scale(${s})`} d="M-120 18 C-140 18 -142 -6 -122 -10 C-120 -30 -92 -36 -76 -24 C-66 -46 -30 -48 -18 -28 C-4 -42 26 -40 32 -20 C52 -30 82 -24 86 -6 C112 -10 128 6 118 18 Z"
                  fill={nuv} stroke={linha} strokeWidth={3.4} strokeLinejoin="round" />
              );
            })}
          </g>
          {/* morros longe */}
          <path d={`M${x - 10} ${y + 410} C${x + 90} ${y + 372} ${x + 190} ${y + 392} ${x + 280} ${y + 380} C${x + 380} ${y + 366} ${x + 470} ${y + 396} ${x + w + 10} ${y + 374} L${x + w + 10} ${y + h + 10} L${x - 10} ${y + h + 10} Z`}
            fill={longe} stroke={linha} strokeWidth={2.6} strokeLinejoin="round" />
          {/* morro perto com casinhas da vila */}
          <g filter="url(#t2)">
            <path d={`M${x - 10} ${y + 450} C${x + 120} ${y + 424} ${x + 260} ${y + 446} ${x + 380} ${y + 430} C${x + 470} ${y + 420} ${x + 540} ${y + 440} ${x + w + 10} ${y + 432} L${x + w + 10} ${y + h + 10} L${x - 10} ${y + h + 10} Z`}
              fill={perto} stroke={linha} strokeWidth={3} strokeLinejoin="round" />
            {[[x + 90, y + 440, 1], [x + 170, y + 446, 0.8], [x + 480, y + 432, 0.9]].map(([hx, hy, s], i) => (
              <g key={i} transform={`translate(${hx} ${hy}) scale(${s})`}>
                <path d="M-30 6 L-30 -30 L0 -54 L30 -30 L30 6 Z" fill={cor3("#f0d6b0", "#c98f8f", "#3d3666", k)} stroke={linha} strokeWidth={3} strokeLinejoin="round" />
                <path d="M-36 -26 L0 -58 L36 -26" fill="none" stroke={cor3("#b8573e", "#8a3f50", "#2a2448", k)} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
                <rect x={-8} y={-22} width={16} height={16} fill={corMix(cor3("#8a6650", "#6a4a55", "#3a3460", k), "#ffd27a", noite)} stroke={linha} strokeWidth={2.4} />
                {noite > 0.2 && <Glow id={`${id}cj${i}`} cx={0} cy={-14} rx={30} cor="#ffd27a" op={0.6 * noite} />}
              </g>
            ))}
            <g transform={`translate(${x + w - 70} ${y + 440})`}>
              <path d="M-4 0 L-4 -40 M4 0 L4 -40" stroke={linha} strokeWidth={3} />
              <path d="M0 -150 C22 -120 26 -70 18 -40 C8 -34 -8 -34 -18 -40 C-26 -70 -22 -120 0 -150 Z" fill={cor3("#7f9c6c", "#6a6a6a", "#262450", k)} stroke={linha} strokeWidth={3} strokeLinejoin="round" />
            </g>
          </g>
          {/* reflexo no vidro */}
          <path d={`M${x + 60} ${y + 200} L${x + 170} ${y + 50} M${x + 100} ${y + 240} L${x + 210} ${y + 90} M${x + 420} ${y + 500} L${x + 540} ${y + 340}`} stroke="#ffffff" strokeWidth={8} opacity={0.14} strokeLinecap="round" />
        </g>
      </g>
    );
  }
  if (parte === "moldura") {
    const xm = x + w / 2, yh = y + h * 0.46;
    return (
      <g filter="url(#t2)">
        <path d={`M${x - 22} ${y - 22} L${x + w + 22} ${y - 22} L${x + w + 22} ${y + h + 22} L${x - 22} ${y + h + 22} Z M${x} ${y} L${x} ${y + h} L${x + w} ${y + h} L${x + w} ${y} Z`} fill="#efe4cc" fillRule="evenodd" {...st()} />
        <rect x={xm - 8} y={y} width={16} height={h} fill="#efe4cc" {...st(3.4)} />
        <rect x={x} y={yh - 8} width={w} height={16} fill="#efe4cc" {...st(3.4)} />
        <circle cx={xm + 18} cy={yh + 30} r={6} fill="#d9b25a" stroke={L} strokeWidth={2.4} />
        {/* peitoril */}
        <rect x={x - 46} y={y + h + 16} width={w + 92} height={28} rx={7} fill="#e6d6b6" {...st()} />
        {/* vasinho de suculenta */}
        <g transform={`translate(${x + w * 0.8} ${y + h + 16})`}>
          <path d="M-22 0 L-17 -32 L17 -32 L22 0 Z" fill="#c97b63" {...st(3.4)} />
          {[-16, -6, 6, 16].map((dx, i) => <path key={i} d={`M0 -32 Q${dx} ${-56 - (i % 2) * 10} ${dx * 1.3} ${-62 - (i % 2) * 12}`} stroke="#6f9a5c" strokeWidth={11} strokeLinecap="round" fill="none" />)}
          {[-16, -6, 6, 16].map((dx, i) => <path key={`l${i}`} d={`M0 -32 Q${dx} ${-56 - (i % 2) * 10} ${dx * 1.3} ${-62 - (i % 2) * 12}`} stroke={L} strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.6} />)}
        </g>
      </g>
    );
  }
  // cortinas + varão (a cor escurece com a noite)
  const cc = cor3("#eea08a", "#c97f86", "#5d4f80", k), laco = cor3("#f2cf86", "#d9a77a", "#8a7aa8", k);
  const sway = 6 * Math.sin(a * 0.8);
  const lado = (l: -1 | 1) => {
    const xe = l < 0 ? x - 22 : x + w + 22, xi = xe - l * 110;
    const yt = y - 50, ya = y + h * 0.62, yb = y + h + 160;
    const d = `M${xe + l * 40} ${yt} L${xi} ${yt} C${xi + l * 8} ${y + h * 0.3} ${xe - l * 14 + sway} ${ya - 44} ${xe - l * 4} ${ya} C${xe - l * 12} ${ya + 70} ${xe - l * 46} ${yb - 60} ${xe - l * 62} ${yb} Q${xe + l * 2} ${yb + 16} ${xe + l * 58} ${yb - 4} C${xe + l * 50} ${ya + 70} ${xe + l * 44} ${ya + 24} ${xe + l * 42} ${ya} C${xe + l * 46} ${y + h * 0.3} ${xe + l * 42} ${yt + 46} ${xe + l * 40} ${yt} Z`;
    return (
      <g key={l}>
        <path d={d} fill={cc} {...st()} />
        <path d={`M${xi + l * 34} ${yt + 12} C${xi + l * 38} ${y + h * 0.3} ${xe - l * 4} ${ya - 56} ${xe + l * 8} ${ya - 8} M${xe + l * 16} ${yt + 12} C${xe + l * 20} ${y + h * 0.3} ${xe + l * 22} ${ya - 56} ${xe + l * 20} ${ya - 6} M${xe - l * 4} ${ya + 24} C${xe - l * 12} ${ya + 90} ${xe - l * 28} ${yb - 70} ${xe - l * 30} ${yb + 2}`}
          stroke={L} strokeWidth={2.6} fill="none" opacity={0.38} strokeLinecap="round" />
        <path d={`M${xe - l * 20} ${ya - 8} Q${xe + l * 18} ${ya + 12} ${xe + l * 50} ${ya - 4}`} stroke={laco} strokeWidth={12} fill="none" strokeLinecap="round" />
        <circle cx={xe + l * 50} cy={ya - 4} r={9} fill={laco} {...st(2.8)} />
      </g>
    );
  };
  return (
    <g filter="url(#t2)">
      {lado(-1)}{lado(1)}
      <path d={`M${x - 120} ${y - 78} L${x + w + 120} ${y - 78}`} stroke={L} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${x - 120} ${y - 78} L${x + w + 120} ${y - 78}`} stroke="#c9a55a" strokeWidth={8} strokeLinecap="round" />
      <circle cx={x - 126} cy={y - 78} r={13} fill="#c9a55a" {...st(3)} /><circle cx={x + w + 126} cy={y - 78} r={13} fill="#c9a55a" {...st(3)} />
    </g>
  );
};

// ================================================================== PÉ DA CAMA (primeiro plano do A2, coordenadas de TELA)
/** Pé de cama de madeira em primeiro plano à direita: colunas em x 650 e 1150, painel com topo em arco (y ≈ 1130), chão em 1560; manta caindo por cima. */
export const PE_CAMA = { topo: 1130, x0: 650, x1: 1150, chao: 1560 } as const;
export const PeCama: React.FC<{ a: number }> = ({ a }) => {
  const { topo, x0, x1, chao } = PE_CAMA;
  const balanca = Math.sin(a * 1.3) * 3;
  return (
    <g filter="url(#t2)">
      <ellipse cx={(x0 + x1) / 2} cy={chao + 6} rx={330} ry={26} fill="#1c1626" opacity={0.35} />
      {/* painel */}
      <path d={`M${x0} ${chao - 40} L${x0} ${topo + 40} C${x0 + 140} ${topo - 26} ${x1 - 140} ${topo - 26} ${x1} ${topo + 40} L${x1} ${chao - 40} Z`} fill={MAD} {...st()} />
      <path d={`M${x0 + 40} ${chao - 80} L${x0 + 40} ${topo + 70} C${x0 + 160} ${topo + 18} ${x1 - 160} ${topo + 18} ${x1 - 40} ${topo + 70} L${x1 - 40} ${chao - 80} Z`} fill={MAD3} {...st(3.4)} />
      {[x0 + 130, x0 + 230, x0 + 330].map((xx) => <path key={xx} d={`M${xx} ${topo + 60} L${xx} ${chao - 90}`} stroke={L} strokeWidth={2.6} opacity={0.3} />)}
      {/* coraçãozinho entalhado */}
      <path d={`M${x0 + 250} ${topo + 132} c-14 -14 -36 -4 -30 14 c4 12 22 22 30 30 c8 -8 26 -18 30 -30 c6 -18 -16 -28 -30 -14 Z`} fill="#d8ac7c" {...st(3)} />
      {/* manta caindo por cima do pé */}
      <path d={`M${x0 + 30} ${topo + 8} C${x0 + 120} ${topo - 50} ${x1 - 160} ${topo - 60} ${x1 + 40} ${topo - 20} L${x1 + 60} ${topo + 120} C${x1 - 40} ${topo + 150 + balanca} ${x1 - 120} ${topo + 110} ${x1 - 170} ${topo + 150} C${x1 - 220} ${topo + 178} ${x1 - 280} ${topo + 120} ${x1 - 330} ${topo + 96} C${x0 + 110} ${topo + 80} ${x0 + 60} ${topo + 60} ${x0 + 30} ${topo + 8} Z`}
        fill="#8fa3c0" {...st()} />
      <path d={`M${x0 + 80} ${topo + 20} C${x0 + 200} ${topo - 10} ${x1 - 200} ${topo - 16} ${x1 + 20} ${topo + 10}`} stroke="#fff6e4" strokeWidth={3} strokeDasharray="9 8" fill="none" opacity={0.7} />
      <path d={`M${x1 - 330} ${topo + 96} L${x1 - 300} ${topo + 40} M${x1 - 170} ${topo + 150} L${x1 - 150} ${topo + 60}`} stroke={L} strokeWidth={2.6} opacity={0.35} />
      {/* colunas */}
      {[x0, x1].map((xx) => (
        <g key={xx}>
          <rect x={xx - 30} y={topo - 30} width={60} height={chao - topo + 30} rx={10} fill={MAD2} {...st()} />
          <rect x={xx - 38} y={topo - 46} width={76} height={24} rx={8} fill={MAD3} {...st()} />
          <circle cx={xx} cy={topo - 66} r={24} fill={MAD3} {...st()} />
          <path d={`M${xx - 10} ${topo} L${xx - 10} ${chao - 20}`} stroke={L} strokeWidth={2.4} opacity={0.3} />
        </g>
      ))}
    </g>
  );
};

// ================================================================== BAÚ (B1)
/**
 * Baú de madeira com cintas de latão, de frente. Origem = meio da base (no chão); frente 330×200 (y −200..0); tampa fechada até y ≈ −300.
 * `tampa` 0 = aberta (tampa em pé atrás, boca escura à mostra) → 1 = fechada. `dentro` vai entre a boca e a frente (cai lá dentro).
 * `cadeado` 0..1 = cadeado pipoca e a alça estala. `treme` 0..1 = chacoalha. `vaza` 0..1 = luz roxa pela fresta + fumaça roxa.
 */
export const Bau: React.FC<{ a: number; tampa?: number; cadeado?: number; treme?: number; vaza?: number; dentro?: React.ReactNode; id?: string }> = ({
  a, tampa = 1, cadeado = 0, treme = 0, vaza = 0, dentro, id = "i9bau",
}) => {
  const t = c01(tampa);
  const tr = c01(treme);
  const jx = tr * (Math.sin(a * 61) * 4 + Math.sin(a * 37) * 2), rot = tr * Math.sin(a * 47) * 1.8;
  const pulo = tr * Math.pow(Math.max(0, Math.sin(a * 8.5)), 6) * 12;
  const W = 165;
  const tampaAberta = t < 0.5 && (
    <g transform={`translate(0 -232) scale(1 ${f1(1 - 2 * t)}) translate(0 232)`}>
      <path d={`M${-W + 12} -232 L${-W - 4} -410 C${-W + 40} -432 ${W - 40} -432 ${W + 4} -410 L${W - 12} -232 Z`} fill={MAD2} {...st()} />
      <path d={`M${-W + 34} -248 L${-W + 22} -392 C${-W + 60} -408 ${W - 60} -408 ${W - 22} -392 L${W - 34} -248 Z`} fill="#7a4a2c" {...st(3)} />
      {[-104, 104].map((bx) => <path key={bx} d={`M${bx - 13} -236 L${bx * 1.04 - 13} -418 L${bx * 1.04 + 13} -418 L${bx + 13} -236 Z`} fill={LATAO} {...st(3)} />)}
    </g>
  );
  const boca = t < 0.6 && (
    <g>
      <path d={`M${-W} -200 L${W} -200 L${W - 14} -234 L${-W + 14} -234 Z`} fill="#2a1d24" {...st()} />
      <Glow id={`${id}bi`} cx={0} cy={-214} rx={120} ry={24} cor="#7a55c0" op={0.35} />
    </g>
  );
  const fechada = t >= 0.5 && (
    <g transform={`translate(0 ${f1(-196 - pulo)}) scale(1 ${f1(eo((t - 0.5) * 2))}) translate(0 196)`}>
      <path d={`M${-W - 6} -196 L${-W - 6} -244 C${-W - 6} -312 ${W + 6} -312 ${W + 6} -244 L${W + 6} -196 Z`} fill={MAD3} {...st()} />
      <path d={`M${-W + 20} -286 C${-60} -306 60 -306 ${W - 20} -286`} stroke="#e8b886" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={`M${-W - 6} -214 L${W + 6} -214`} stroke={L} strokeWidth={2.6} opacity={0.4} />
      {[-104, 104].map((bx) => (
        <g key={bx}>
          <path d={`M${bx - 13} -196 L${bx - 13} -282 C${bx - 13} -292 ${bx + 13} -294 ${bx + 13} -284 L${bx + 13} -196 Z`} fill={LATAO} {...st(3)} />
          <circle cx={bx} cy={-226} r={4} fill={LATAO_C} stroke={L} strokeWidth={2} /><circle cx={bx} cy={-262} r={4} fill={LATAO_C} stroke={L} strokeWidth={2} />
        </g>
      ))}
      {/* lingueta do fecho */}
      <path d="M-22 -232 L22 -232 L20 -178 Q0 -166 -20 -178 Z" fill={LATAO} {...st(3.4)} />
      <circle cx={0} cy={-186} r={8} fill="none" stroke={L} strokeWidth={5} />
    </g>
  );
  const ck = c01(cadeado);
  return (
    <g transform={`translate(${f1(jx)} 0) rotate(${f1(rot)} 0 0)`}>
      <ellipse cx={0} cy={6} rx={200} ry={18} fill="#1c1626" opacity={0.3} />
      <g filter="url(#t2)">
        {tampaAberta}
        {boca}
      </g>
      {dentro}
      {/* luz roxa vazando pela fresta da tampa */}
      {vaza > 0.01 && t >= 0.5 && (
        <g>
          <Glow id={`${id}vz`} cx={0} cy={-200} rx={260} ry={60 + pulo * 3} cor="#9a6ad8" op={0.55 * vaza} />
          <rect x={-W} y={f1(-202 - pulo)} width={W * 2} height={f1(4 + pulo)} fill="#c9a6ff" opacity={0.9 * vaza} />
        </g>
      )}
      <g filter="url(#t2)">
        {/* frente */}
        <rect x={-W} y={-200} width={W * 2} height={200} rx={10} fill={MAD} {...st()} />
        <path d={`M${-W} -134 L${W} -134 M${-W} -68 L${W} -68`} stroke={L} strokeWidth={2.6} opacity={0.4} />
        <path d={`M${-W + 30} -170 q40 -6 80 0 M${W - 120} -100 q40 6 80 0 M${-W + 60} -40 q40 -6 70 2`} stroke={L} strokeWidth={2.2} fill="none" opacity={0.3} />
        {[-104, 104].map((bx) => (
          <g key={bx}>
            <rect x={bx - 13} y={-200} width={26} height={200} fill={LATAO} {...st(3)} />
            {[-176, -100, -24].map((ry) => <circle key={ry} cx={bx} cy={ry} r={4} fill={LATAO_C} stroke={L} strokeWidth={2} />)}
          </g>
        ))}
        {[-1, 1].map((l) => <path key={l} d={`M${l * W} -200 L${l * (W - 34)} -200 L${l * W} -166 Z M${l * W} 0 L${l * (W - 34)} 0 L${l * W} -34 Z`} fill={LATAO} {...st(3)} />)}
        {/* espelho da fechadura */}
        <path d="M-26 -176 L26 -176 L26 -112 Q0 -98 -26 -112 Z" fill={LATAO} {...st(3.4)} />
        <path d="M0 -158 a8 8 0 1 1 -0.1 0 Z M-4 -150 L-6 -128 L6 -128 L4 -150 Z" fill="#2a1d24" />
        {vaza > 0.01 && <Glow id={`${id}fe`} cx={0} cy={-142} rx={34} ry={30} cor="#b48cff" op={0.8 * vaza} />}
        {fechada}
      </g>
      {/* cadeado (pipoca e estala) */}
      {ck > 0.01 && (
        <g transform={`translate(0 -140) scale(${f1(back(ck))}) translate(0 140)`} filter="url(#t2)">
          <path d={`M-22 ${f1(-150 - 16 * (1 - eo(ck * 1.6)))} L-22 -192 C-22 -226 22 -226 22 -192 L22 ${f1(-150 - 16 * (1 - eo(ck * 1.6)))}`} fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
          <path d={`M-22 ${f1(-150 - 16 * (1 - eo(ck * 1.6)))} L-22 -192 C-22 -226 22 -226 22 -192 L22 ${f1(-150 - 16 * (1 - eo(ck * 1.6)))}`} fill="none" stroke="#c9c2b6" strokeWidth={8} strokeLinecap="round" />
          <rect x={-40} y={-160} width={80} height={70} rx={14} fill="#e0a83a" {...st()} />
          <path d="M-30 -150 L-30 -102" stroke="#f6d68a" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
          <path d="M0 -136 a7 7 0 1 1 -0.1 0 Z M-3.5 -130 L-5 -112 L5 -112 L3.5 -130 Z" fill={L} />
          {/* estalo "clic" */}
          {ck < 1 && [0, 1, 2, 3].map((i) => {
            const g = -Math.PI / 2 + (i - 1.5) * 0.6;
            return <path key={i} d={`M${f1(Math.cos(g) * 62)} ${f1(-170 + Math.sin(g) * 62)} L${f1(Math.cos(g) * 92)} ${f1(-170 + Math.sin(g) * 92)}`} stroke={L} strokeWidth={5} strokeLinecap="round" opacity={sino(ck)} />;
          })}
        </g>
      )}
      {/* fumaça roxa saindo */}
      {vaza > 0.01 && (
        <g>
          <FumacaRoxa a={a} x={-90} y={-206 - pulo} k={vaza} s={0.8} n={5} sobe={260} espalha={60} id={`${id}f1`} />
          <FumacaRoxa a={a + 1.3} x={86} y={-206 - pulo} k={vaza} s={0.7} n={4} sobe={230} espalha={50} id={`${id}f2`} />
          <FumacaRoxa a={a + 0.6} x={0} y={-130} k={vaza * 0.8} s={0.5} n={4} sobe={160} espalha={20} id={`${id}f3`} />
        </g>
      )}
    </g>
  );
};

/** Caixa de papelão escrita MÁGOA (≈ 180×150). Origem = centro. `treme` 0..1 chacoalha e solta fiapos roxos pela tampa. */
export const CaixaMagoa: React.FC<{ a: number; treme?: number; s?: number; rot?: number; id?: string }> = ({ a, treme = 0, s = 1, rot = 0, id = "i9cx" }) => {
  const tr = c01(treme);
  const jx = tr * Math.sin(a * 53) * 3, jr = tr * Math.sin(a * 41) * 3;
  const aba = 6 + tr * 10 * Math.abs(Math.sin(a * 9));
  return (
    <g transform={`translate(${f1(jx)} 0) rotate(${f1(rot + jr)}) scale(${f1(s)})`}>
      {tr > 0.05 && <Glow id={`${id}g`} cx={0} cy={-60} rx={120} ry={50} cor="#9a6ad8" op={0.5 * tr} />}
      <g filter="url(#t2)">
        {/* abas de cima */}
        <path d={`M-86 -48 L-96 ${f1(-70 - aba)} L-6 ${f1(-74 - aba * 0.4)} L-2 -48 Z`} fill="#b98a56" {...st(3.4)} />
        <path d={`M86 -48 L96 ${f1(-68 - aba * 0.8)} L6 ${f1(-74 - aba)} L2 -48 Z`} fill="#c99a62" {...st(3.4)} />
        <path d="M-80 -50 L80 -50 L74 -60 L-74 -60 Z" fill="#3a2440" />
        <rect x={-88} y={-50} width={176} height={116} rx={6} fill="#d2a86e" {...st()} />
        <path d="M-88 -36 L88 -36" stroke={L} strokeWidth={2.4} opacity={0.35} />
        <path d="M-60 52 q20 -4 40 2 M30 -28 q20 4 34 0" stroke={L} strokeWidth={2.2} fill="none" opacity={0.3} />
        {/* etiqueta */}
        <g transform="rotate(-4 0 10)">
          <rect x={-70} y={-22} width={140} height={60} rx={5} fill="#fffaf0" {...st(3.4)} />
          <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={42} fill="#6b3d8a" letterSpacing={1}>MÁGOA</text>
        </g>
      </g>
      {tr > 0.05 && <FumacaRoxa a={a} x={0} y={-66} k={tr * 0.9} s={0.5} n={4} sobe={120} espalha={70} id={`${id}f`} />}
    </g>
  );
};

// ================================================================== CENA DO PAULO (B2)
/** Paulo: careca com barba cheia, túnica creme e capa terracota. (Pessoa2; as costeletas vão por cima com `CabeloPaulo`.) */
export const PAULO9: Omit<Pessoa2Props, "id"> = {
  tunica: "#ece0c4", faixa: "#8a5631", manto: { tipo: "capa", cor: "#a65a3c", cor2: "#8a4630" }, cabeloTipo: "nenhum", barba: "cheia", barbaCor: "#6e5242", pele: PELE.media,
};
/** costeletas de cabelo (coords locais da Pessoa2, por cima da cabeça careca) */
export const CabeloPaulo: React.FC<{ incl?: number }> = ({ incl = 0 }) => (
  <g transform={`rotate(${incl} 0 -246)`}>
    {[-1, 1].map((l) => (
      <path key={l} transform={`scale(${l} 1)`} d="M40 -330 C52 -326 60 -314 58 -300 C57 -290 52 -284 47 -282 C44 -294 40 -306 33 -316 C34 -322 36 -327 40 -330 Z" fill="#8a6a54" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    ))}
    <path d="M-26 -340 q26 -12 52 0" stroke="#fff6e4" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Parede de pedra (tela cheia) com janelinha em arco à esquerda (noite e lua) e prateleira de rolos à direita. */
export const ParedePedra: React.FC<{ a: number; id: string }> = ({ a, id }) => {
  const rows = Array.from({ length: 13 }, (_, r) => r);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={1700} fill="#d6b487" />
      <g filter="url(#t2)">
        {rows.map((r) => {
          const y = -60 + r * 104, off = r % 2 ? 90 : 0;
          return Array.from({ length: 9 }, (_, c) => {
            const x = -180 + c * 180 + off, sh = hs(r * 9 + c, 5);
            return <rect key={`${r}-${c}`} x={x + 4} y={y + 4} width={172} height={96} rx={16} fill={sh > 0.66 ? "#dcbd92" : sh > 0.33 ? "#d0ad7e" : "#d6b487"} stroke="#8a6c58" strokeWidth={2.6} opacity={0.9} />;
          });
        })}
      </g>
      {/* janelinha em arco */}
      <g>
        <defs>
          <clipPath id={`${id}jv`}><path d="M110 780 L110 520 C110 430 330 430 330 520 L330 780 Z" /></clipPath>
          <linearGradient id={`${id}jg`} x1={0} y1={440} x2={0} y2={780} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#1b2148" /><stop offset={1} stopColor="#3a4a82" /></linearGradient>
        </defs>
        <g clipPath={`url(#${id}jv)`}>
          <rect x={100} y={420} width={240} height={380} fill={`url(#${id}jg)`} />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={f1(125 + hs(i, 81) * 190)} cy={f1(470 + hs(i, 82) * 230)} r={f1(1.8 + 2 * hs(i, 83))} fill="#fdf3cf" opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 1.5 + i))} />)}
          <g transform="translate(262 530)">
            <Glow id={`${id}lu`} rx={80} cor="#dfe6ff" op={0.3} />
            <path d="M6 -30 A30 30 0 1 0 27 14 A24 24 0 1 1 6 -30 Z" fill="#fdf3cf" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          </g>
          <path d="M100 740 C160 720 250 735 340 712 L340 800 L100 800 Z" fill="#2b3566" stroke="#1f2650" strokeWidth={3} />
        </g>
        <g filter="url(#t2)">
          <path d="M84 800 L84 516 C84 404 356 404 356 516 L356 800 Z M110 780 L330 780 L330 520 C330 430 110 430 110 520 Z" fill="#c9a77a" fillRule="evenodd" {...st()} />
          <path d="M220 432 L220 780 M110 610 L330 610" stroke="#8a6c58" strokeWidth={8} strokeLinecap="round" />
          <path d="M220 432 L220 780 M110 610 L330 610" stroke="#a88a66" strokeWidth={4} strokeLinecap="round" />
          <rect x={64} y={796} width={312} height={30} rx={8} fill="#c9a77a" {...st()} />
        </g>
      </g>
      {/* prateleira com rolos */}
      <g filter="url(#t2)">
        <rect x={590} y={800} width={290} height={22} rx={5} fill={MAD3} {...st()} />
        <path d="M620 822 L620 860 L652 822 Z M840 822 L840 860 L872 822 Z" fill={MAD2} {...st(3)} />
        {[[640, 770], [700, 770], [670, 736]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 24} y={y - 26} width={98} height={52} rx={26} fill="#f0dcb0" {...st(3.4)} />
            <ellipse cx={x - 24 + 10} cy={y} rx={10} ry={26} fill="#e3c894" {...st(3)} />
            <path d={`M${x + 20} ${y - 26} L${x + 20} ${y + 26}`} stroke="#b8573e" strokeWidth={6} />
          </g>
        ))}
        <path d="M800 800 C780 800 776 760 790 744 L790 726 L818 726 L818 744 C832 760 828 800 808 800 Z" fill="#c97b63" {...st(3.4)} />
      </g>
    </g>
  );
};

/** Mesa: tampo visto de cima (y 1150–1250) e frente (1250 pra baixo). parte "tampo" | "frente". */
export const MesaPaulo: React.FC<{ parte: "tampo" | "frente" }> = ({ parte }) =>
  parte === "tampo" ? (
    <g filter="url(#t2)">
      <path d="M-120 1150 L1200 1150 L1200 1252 L-120 1252 Z" fill="#a87048" {...st()} />
      <path d="M-100 1176 q300 -6 600 2 t600 -2 M-80 1214 q320 6 640 -2 t620 4" stroke={L} strokeWidth={2.4} fill="none" opacity={0.25} />
    </g>
  ) : (
    <g>
      {/* chão de pedra (aparece embaixo da escrivaninha) */}
      <rect x={-300} y={1500} width={1700} height={700} fill="#a88a6a" />
      <g filter="url(#t2)">
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 8 }, (_, c) => {
          const y = 1540 + r * 120, x = -260 + c * 230 + (r % 2 ? 115 : 0), sh = hs(r * 8 + c, 41);
          return <rect key={`${r}-${c}`} x={x} y={y} width={222} height={112} rx={18} fill={sh > 0.6 ? "#b3946f" : sh > 0.3 ? "#a3845f" : "#ab8c68"} stroke="#7a5e48" strokeWidth={2.6} opacity={0.9} />;
        }))}
      </g>
      <rect x={-300} y={1520} width={1700} height={90} fill="#3a2418" opacity={0.28} />
      {/* frente da escrivaninha: dois painéis entalhados */}
      <g filter="url(#t2)">
        <rect x={-120} y={1250} width={1320} height={262} fill="#8a5230" {...st()} />
        <rect x={-120} y={1250} width={1320} height={22} fill="#c4875a" {...st(3.4)} />
        {[[-60, 470], [520, 1110]].map(([x0, x1], i) => (
          <g key={i}>
            <rect x={x0} y={1300} width={x1 - x0} height={160} rx={14} fill="#7a4626" {...st(3.4)} />
            <rect x={x0 + 18} y={1316} width={x1 - x0 - 36} height={128} rx={10} fill="none" stroke="#a7683e" strokeWidth={3} />
          </g>
        ))}
        <rect x={-130} y={1500} width={1340} height={34} rx={6} fill="#6e3f22" {...st()} />
      </g>
      {/* cesto de rolos e jarro no chão */}
      <g filter="url(#t2)">
        <g transform="translate(110 1800)">
          {[[-40, -150, -12], [0, -170, 4], [40, -146, 16]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect x={-20} y={-10} width={40} height={130} rx={20} fill="#f0dcb0" {...st(3.4)} />
              <ellipse cx={0} cy={-8} rx={20} ry={9} fill="#e3c894" {...st(3)} />
              <path d="M-20 40 L20 40" stroke="#b8573e" strokeWidth={6} />
            </g>
          ))}
          <path d="M-110 -70 L110 -70 L90 40 L-90 40 Z" fill="#c9a062" {...st()} />
          {[-40, -10, 20].map((y) => <path key={y} d={`M${-104 + (y + 70) * 0.18} ${y} L${104 - (y + 70) * 0.18} ${y}`} stroke={L} strokeWidth={2.6} opacity={0.4} />)}
          <rect x={-118} y={-84} width={236} height={22} rx={10} fill="#b88a4e" {...st(3.4)} />
        </g>
        <g transform="translate(790 1790)">
          <path d="M-30 -170 L30 -170 L26 -140 C80 -120 92 -20 52 20 L-52 20 C-92 -20 -80 -120 -26 -140 Z" fill="#c97b63" {...st()} />
          <rect x={-40} y={-184} width={80} height={20} rx={8} fill="#b8674f" {...st(3.4)} />
          <path d="M-70 -70 Q0 -50 70 -70" stroke="#f0dcb0" strokeWidth={6} fill="none" />
        </g>
      </g>
    </g>
  );

/** Lamparina de barro acesa (grande), chama tremulando. Origem = base. */
export const LamparinaAcesa: React.FC<{ a: number; s?: number; id: string }> = ({ a, s = 2.4, id }) => {
  const fl = 1 + 0.08 * Math.sin(a * 17) + 0.05 * Math.sin(a * 29);
  const sw = Math.sin(a * 11) * 3;
  return (
    <g>
      <Glow id={`${id}g`} cx={0} cy={-44 * s} rx={110 * s} ry={90 * s} cor="#ffd98a" op={0.7} miolo={0.3} />
      <g transform={`scale(${s})`} filter="url(#t2)">
        <Lamparina2 />
        <g transform={`translate(0 -18) scale(${f1(1.1 * fl)} ${f1(1.25 * fl)}) translate(0 18)`}>
          <path d={`M0 -46 C${f1(12 + sw)} -32 13 -22 0 -18 C-13 -22 ${f1(-10 + sw)} -32 0 -46 Z`} fill="#f7a83a" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
          <path d={`M0 -36 C${f1(5 + sw * 0.5)} -29 6 -24 0 -22 C-6 -24 -5 -29 0 -36 Z`} fill="#fff0b0" />
        </g>
      </g>
      <Glow id={`${id}c`} cx={0} cy={-34 * s} rx={22 * s} ry={28 * s} cor="#fff6cf" op={0.85} />
    </g>
  );
};

/** quadrilátero da carta em cima da mesa (tela) */
export const CARTA = { p: [[172, 1166], [446, 1160], [464, 1248], [156, 1252]] as Pt[], centro: [310, 1206] as Pt, carimbo: [318, 1212] as Pt } as const;
/** Carta (pergaminho em cima da mesa). `escrito` 0..1 revela as linhas; `perdoei` 0..1 pipoca o carimbo vermelho; `brilho` 0..1 = luz dourada. */
export const CartaPaulo: React.FC<{ a: number; escrito: number; perdoei: number; brilho: number; id: string }> = ({ a, escrito, perdoei, brilho, id }) => {
  const P = CARTA.p;
  const d = `M${P.map((p) => `${p[0]} ${p[1]}`).join(" L")} Z`;
  const linhas = [0, 1, 2, 3].map((i) => {
    const y0 = 1180 + i * 17, x0 = 190 - i * 4, x1 = 425 + i * 4 - (i === 3 ? 90 : 0);
    const n = 14;
    return Array.from({ length: n + 1 }, (_, j) => `${j ? "L" : "M"}${f1(mix(x0, x1, j / n))} ${f1(y0 + Math.sin(j * 2.3 + i) * 3)}`).join(" ");
  });
  const kb = c01(brilho);
  return (
    <g>
      {kb > 0.01 && (
        <g>
          <Glow id={`${id}g`} cx={CARTA.centro[0]} cy={CARTA.centro[1]} rx={340} ry={200} cor="#ffd36b" op={0.75 * kb} miolo={0.3} />
          <g transform={`translate(${CARTA.centro[0]} ${CARTA.centro[1]}) rotate(${f1(a * 14)})`} opacity={0.5 * kb}>
            {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M-12 -60 L0 -230 L12 -60 Z" fill="#fff1b8" />)}
          </g>
        </g>
      )}
      <g filter="url(#t2)">
        <path d={d} fill={corMix("#f4e1b9", "#fff4cf", kb)} {...st()} />
        {/* rolinhos nas pontas */}
        <path d="M152 1160 C136 1180 136 1236 152 1258 C166 1252 170 1170 160 1158 Z" fill="#ead29e" {...st(3.4)} />
        <path d="M450 1154 C468 1170 476 1236 468 1254 C456 1250 446 1168 442 1156 Z" fill="#ead29e" {...st(3.4)} />
        {linhas.map((ln, i) => {
          const k = c01(escrito * 4 - i);
          return k > 0.001 ? <path key={i} d={ln} pathLength={1} strokeDasharray={`${f1(k)} 1`} stroke="#5a3a2a" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75} /> : null;
        })}
      </g>
      {/* carimbo PERDOEI */}
      {perdoei > 0.001 && (
        <g transform={`translate(${CARTA.carimbo[0]} ${CARTA.carimbo[1]}) rotate(-7) scale(${f1(back(perdoei))})`} filter="url(#tintaFixa)">
          <rect x={-112} y={-30} width={224} height={60} rx={12} fill="none" stroke={VERM} strokeWidth={8} />
          <rect x={-102} y={-21} width={204} height={42} rx={7} fill="none" stroke={VERM} strokeWidth={2.6} />
          <text x={0} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={VERM} letterSpacing={3}>PERDOEI</text>
          {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={f1((hs(i, 91) - 0.5) * 220)} cy={f1((hs(i, 92) > 0.5 ? -1 : 1) * 29)} r={f1(2 + 2 * hs(i, 93))} fill="#f4e1b9" />)}
        </g>
      )}
      {kb > 0.05 && [0, 1, 2, 3, 4].map((i) => {
        const ph = fr(a * 0.7 + i / 5), x = 190 + hs(i, 7) * 260, y = 1180 - ph * 180;
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 90 + i * 40)})`} opacity={kb * sino(ph)}><Cintila r={10 + 6 * hs(i, 8)} cor="#fff1b8" /></g>;
      })}
    </g>
  );
};

/** Pilha de moedas de ouro com etiqueta VANTAGEM. Origem = base da pilha (no tampo). `brilho` pisca. */
export const MoedasVantagem: React.FC<{ a: number; tomba?: number }> = ({ a, tomba = 0 }) => (
  <g>
    <Glow id="i9mvg" cx={0} cy={-40} rx={120} ry={70} cor="#ffd36b" op={0.45 + 0.15 * Math.sin(a * 5)} />
    <g filter="url(#t2)" transform={`rotate(${f1(tomba * 8)})`}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${f1(Math.sin(i * 2.1) * 5)} ${-i * 15})`}>
          <path d="M-46 0 L-46 -12 A46 15 0 0 1 46 -12 L46 0 A46 15 0 0 1 -46 0 Z" fill="#c98a1a" {...st(3.4)} />
          <ellipse cx={0} cy={-12} rx={46} ry={15} fill="#f2c14e" {...st(3.4)} />
          {i === 3 && <ellipse cx={0} cy={-12} rx={26} ry={8} fill="none" stroke="#c98a1a" strokeWidth={3} />}
        </g>
      ))}
      {/* etiqueta amarrada */}
      <path d="M-6 -60 Q-10 -80 -4 -98" stroke={L} strokeWidth={3} fill="none" />
      <g transform="translate(-6 -128) rotate(-5)">
        <path d="M-96 -30 L96 -30 L96 30 L-96 30 Z" fill="#fffaf0" {...st(3.4)} />
        <circle cx={0} cy={22} r={5} fill="none" stroke={L} strokeWidth={3} />
        <text x={0} y={10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={L} letterSpacing={1}>VANTAGEM</text>
      </g>
    </g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${-30 + i * 50} ${-60 - i * 10}) rotate(${f1(a * 80 + i * 50)})`} opacity={Math.abs(Math.sin(a * 3 + i * 1.7))}><Cintila r={12} cor="#fff8d0" /></g>)}
  </g>
);

/** Mão de luz dourada (palma aberta, dedos pra +x). Origem = centro da palma (≈ 150 de largura). */
export const MaoLuz: React.FC<{ k?: number; id: string }> = ({ k = 1, id }) => (
  <g opacity={c01(k)}>
    <Glow id={`${id}g`} rx={190} ry={150} cor="#ffd36b" op={0.85} miolo={0.35} />
    <g filter="url(#t2)">
      {[[-26, 0.9], [-9, 1], [8, 0.96], [24, 0.82]].map(([y, s], i) => (
        <g key={i}>
          <path d={`M20 ${y} L${f1(20 + 66 * s)} ${y}`} stroke="#c98a1a" strokeWidth={24} strokeLinecap="round" />
          <path d={`M20 ${y} L${f1(20 + 66 * s)} ${y}`} stroke="#fff1b8" strokeWidth={15} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-10 -30 C-40 -54 -66 -50 -70 -36" stroke="#c98a1a" strokeWidth={24} strokeLinecap="round" fill="none" />
      <path d="M-10 -30 C-40 -54 -66 -50 -70 -36" stroke="#fff1b8" strokeWidth={15} strokeLinecap="round" fill="none" />
      <ellipse cx={0} cy={0} rx={46} ry={42} fill="#fff1b8" stroke="#c98a1a" strokeWidth={5} />
      <path d="M-56 -8 L-120 -4 M-56 14 L-110 22 M-50 -28 L-104 -40" stroke="#fff1b8" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
    </g>
  </g>
);

/**
 * Rastro roxo GROSSO da Sombra rastejando pelo chão (vem do vão da porta). `k` 0..1 = quanto já avançou de (x0,y0) a (x1,y1).
 * Fumaça escura com miolo roxo e contorno brilhante; um halo roxo embaixo deixa visível no escuro.
 */
export const RastroRoxo: React.FC<{ a: number; k: number; x0: number; y0: number; x1: number; y1: number; op?: number; id: string }> = ({ a, k, x0, y0, x1, y1, op = 1, id }) => {
  const u = eo(k);
  if (u < 0.01 || op < 0.01) return null;
  const hx = mix(x0, x1, u), hy = mix(y0, y1, u);
  const N = Math.max(4, Math.round((hx - x0) / 34));
  const bolas = Array.from({ length: N + 1 }, (_, i) => {
    const t = i / N, x = mix(x0, hx, t), y = mix(y0, hy, t);
    const r = mix(30, 62, Math.min(1, t * 1.6)) * (t > 0.9 ? 0.85 : 1) + 6 * Math.sin(a * 6 + i * 1.7);
    return { x: x + 4 * Math.sin(a * 4 + i), y: y - r * 0.55 + 5 * Math.sin(a * 5 + i * 0.9), r };
  });
  return (
    <g opacity={op}>
      <g style={{ mixBlendMode: "screen" }}>
        <Glow id={`${id}h`} cx={(x0 + hx) / 2} cy={(y0 + hy) / 2 - 30} rx={(hx - x0) / 2 + 120} ry={120} cor="#a35cff" op={0.75} />
      </g>
      <g filter="url(#t2)">
        {bolas.map((b, i) => <circle key={`c${i}`} cx={f1(b.x)} cy={f1(b.y)} r={f1(b.r + 5)} fill="#c79bff" />)}
        {bolas.map((b, i) => <circle key={`d${i}`} cx={f1(b.x)} cy={f1(b.y)} r={f1(b.r)} fill="#2a1640" />)}
        {bolas.map((b, i) => (i % 2 ? <circle key={`m${i}`} cx={f1(b.x - b.r * 0.15)} cy={f1(b.y - b.r * 0.3)} r={f1(b.r * 0.5)} fill="#6a34b0" opacity={0.85} /> : null))}
        {/* garrinhas na ponta */}
        {[-1, 0, 1].map((j) => (
          <path key={j} d={`M${f1(hx + 40)} ${f1(hy - 30 + j * 22)} q34 ${f1(-6 + j * 4)} 58 ${f1(8 + j * 10)} q-30 -2 -56 ${f1(6 - j * 2)} Z`} fill="#2a1640" stroke="#c79bff" strokeWidth={3} strokeLinejoin="round" />
        ))}
      </g>
      <FumacaRoxa a={a} x={(x0 + hx) / 2} y={hy - 40} k={0.8} s={0.7} n={5} sobe={160} espalha={(hx - x0) * 0.6 + 40} id={`${id}f`} />
    </g>
  );
};
