// Kit QUADRINHO do ep. 24: página de papel, quadros com moldura, retícula, balões, caixas de narrador, onomatopeias e objetos.
// Personagens são os do canal (Ovelha2 / Pessoa2). Coordenadas em 1920x1080 (página).
import React from "react";
import { Img, staticFile } from "remotion";
import { Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { JESUS2, MARTA2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { WORDS } from "./tempos";

export const K = "#1d1310", R = "#c8321c", L = "#3b2416", CR = "#fffdf6", AM = "#ffe27a", VD = "#3f8f58", AZ = "#2f7f83";
export type Pt = [number, number];
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
export const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const lp = (A: Pt, D: Pt, k: number): Pt => [lerp(A[0], D[0], k), lerp(A[1], D[1], k)];
export const suave = (a: number, t0: number, t1: number) => { const k = k01(a, t0, t1); return k * k * (3 - 2 * k); };
export const pop = (a: number, t: number, d = 13, s = 230) => (a < t ? 0 : mola(a, t, { damping: d, stiffness: s }));
/** boca de quem está falando o bloco agora (0..1) */
export const boca = (bloco: string, a: number, t0 = 0, t1 = 999) => { if (a < t0 || a > t1) return 0; const w = WORDS.words.find((x) => x.block === bloco && a >= x.start && a <= x.end); return w ? 0.25 + 0.65 * Math.abs(Math.sin((a - w.start) * 14)) : 0; };
/** câmera: [t, zoom, cx, cy]; chega em 0,3 s e segue num empurrãozinho lento */
export const camera = (a: number, ks: [number, number, number, number][], anda = 0.014) => {
  let i = 0; while (i < ks.length - 1 && a >= ks[i + 1][0]) i++;
  const c = ks[i], p = ks[Math.max(0, i - 1)], u = i ? k01(a, c[0], c[0] + 0.3) : 1, e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const z = lerp(p[1] * (1 + anda * (i ? c[0] - p[0] : 0)), c[1], e) * (1 + anda * Math.max(0, a - c[0]));
  return `translate(960 540) scale(${z}) translate(${-lerp(p[2], c[2], e)} ${-lerp(p[3], c[3], e)})`;
};

// ------------------------------------------------------------------ papel, retícula, quadros
const Ret: React.FC<{ id: string; cor: string; tam: number; r: number }> = ({ id, cor, tam, r }) => <pattern id={id} width={tam} height={tam} patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx={tam / 2} cy={tam / 2} r={r} fill={cor} /></pattern>;
export const DefsHq: React.FC = () => (
  <defs>
    <Ret id="rA" cor="#e39a2c" tam={22} r={6.5} /><Ret id="rB" cor="#3d8f95" tam={20} r={5.5} /><Ret id="rC" cor="#a93320" tam={22} r={6} /><Ret id="rD" cor="#d9b98a" tam={24} r={5} /><Ret id="rV" cor="#6f9a52" tam={22} r={6} /><Ret id="rR" cor="#7a62b8" tam={22} r={6} /><Ret id="rM" cor="#8a6a3c" tam={22} r={6} />
    <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#fff" stopOpacity={1} /></linearGradient>
    <mask id="mS"><rect width={1920} height={1080} fill="url(#gS)" /></mask>
    <filter id="sil" colorInterpolationFilters="sRGB"><feColorMatrix values="0 0 0 0 0.114  0 0 0 0 0.075  0 0 0 0 0.063  0 0 0 1 0" /></filter>
  </defs>
);
export const Papel: React.FC = () => <g><rect x={-1900} y={-1000} width={5800} height={3100} fill="#fbf3df" /><rect x={-1900} y={-1000} width={5800} height={3100} fill="url(#rD)" opacity={0.35} /></g>;
export const Raios: React.FC<{ cx: number; cy: number; cor: string; n?: number; g?: number; r?: number }> = ({ cx, cy, cor, n = 26, g = 0, r = 2200 }) => <g fill={cor} transform={`rotate(${g} ${cx} ${cy})`}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, b = a + (Math.PI / n) * (i % 3 ? 0.9 : 1.3); return <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r} L${cx + Math.cos(b) * r} ${cy + Math.sin(b) * r} Z`} />; })}</g>;
export type Tom = "amar" | "azul" | "verm" | "verde" | "roxo" | "lama" | "papel";
const TOM: Record<Tom, [string, string, string]> = { amar: ["#ffd34f", "#ffbf2e", "rA"], azul: ["#7cc7c4", "#6ab9b7", "rB"], verm: ["#ec6f4e", "#dd5638", "rC"], verde: ["#9ecb7d", "#8cbd69", "rV"], roxo: ["#b9a5ea", "#a78fe0", "rR"], lama: ["#d5bf86", "#c6ad70", "rM"], papel: ["#fbeecb", "#f5e2b2", "rD"] };
/** fundo do quadro: cor chapada + raios (opcional) + retícula embaixo */
export const Cor: React.FC<{ t: Tom; raio?: Pt; g?: number; chao?: number; ct?: string }> = ({ t, raio, g = 0, chao, ct = "#e9c988" }) => { const [c, r, p] = TOM[t]; return <g><rect width={1920} height={1080} fill={c} />{raio && <Raios cx={raio[0]} cy={raio[1]} cor={r} g={g} />}<rect width={1920} height={1080} fill={`url(#${p})`} mask="url(#mS)" opacity={0.75} />{chao !== undefined && <path d={`M-20 ${chao} Q500 ${chao - 26} 960 ${chao} T1940 ${chao - 6} V1200 H-20 Z`} fill={ct} stroke={K} strokeWidth={7} />}</g>; };
export const quad = (x0: number, y0: number, x1: number, y1: number, i0 = 0, i1 = 0): Pt[] => [[x0 + Math.max(0, i0), y0], [x1 + Math.max(0, i1), y0], [x1 - Math.max(0, -i1), y1], [x0 - Math.max(0, -i0), y1]];
/** quadro com moldura; `k` = entrada (0 fora → 1 no lugar) */
export const Quadro: React.FC<{ id: string; p: Pt[]; k?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ id, p, k = 1, dx = 0, dy = -900, children }) => {
  if (k <= 0) return null;
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length, d = "M" + p.map((q) => q.join(" ")).join(" L") + " Z";
  return <g transform={`translate(${dx * (1 - k)} ${dy * (1 - k)}) rotate(${(1 - k) * 9} ${cx} ${cy})`}><path d={d} fill={K} transform="translate(10 12)" /><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><path d={d} fill="none" stroke={K} strokeWidth={10} strokeLinejoin="round" /></g>;
};

// ------------------------------------------------------------------ letras
const larg = (t: string, tam: number) => [...t.replace(/\*/g, "")].reduce((v, c) => v + (" .,:;!I“”'1".includes(c) ? 0.24 : /[MW]/.test(c) ? 0.6 : 0.455), 0) * tam;
const Rica: React.FC<{ t: string; cd: string }> = ({ t, cd }) => <>{t.split("*").map((p, i) => (i % 2 ? <tspan key={i} fill={cd}>{p}</tspan> : p))}</>;
export const Balao: React.FC<{ x: number; y: number; w: number; h: number; txt: string[]; tam: number; ponta: Pt; grito?: boolean; cor?: string; cd?: string; s?: number; rot?: number }> = ({ x, y, w, h, txt, tam, ponta, grito, cor = K, cd = R, s = 1, rot = 0 }) => {
  if (s <= 0.02) return null;
  const n = 34, d = grito ? "M" + Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = i % 2 ? 0.86 : 1.14 + ((i * 7) % 5) * 0.025; return `${x + Math.cos(a) * w * 0.5 * k} ${y + Math.sin(a) * h * 0.5 * k}`; }).join(" L") + "Z" : `M${x - w / 2} ${y} a${w / 2} ${h / 2} 0 1 1 ${w} 0 a${w / 2} ${h / 2} 0 1 1 ${-w} 0Z`;
  const a = Math.atan2(ponta[1] - y, ponta[0] - x), bx = x + Math.cos(a) * w * 0.3, by = y + Math.sin(a) * h * 0.3, px = -Math.sin(a) * 28, py = Math.cos(a) * 28, c = `M${bx + px} ${by + py} L${ponta[0]} ${ponta[1]} L${bx - px} ${by - py} Z`;
  return <g strokeLinejoin="round" transform={`translate(${ponta[0]} ${ponta[1]}) rotate(${rot}) scale(${s}) translate(${-ponta[0]} ${-ponta[1]})`}><path d={c} fill="#fff" stroke={K} strokeWidth={14} /><path d={d} fill="#fff" stroke={K} strokeWidth={14} /><path d={d} fill={CR} /><path d={c} fill={CR} />{txt.map((t, i) => <text key={i} x={x} y={y + (i - (txt.length - 1) / 2) * tam * 0.98 + tam * 0.34} fontFamily="Lon" fontSize={tam} fill={cor} textAnchor="middle"><Rica t={t} cd={cd} /></text>)}</g>;
};
/** caixa do narrador (centro em x,y); `*palavra*` em vermelho */
export const Narra: React.FC<{ a: number; t: number; x: number; y: number; txt: string | string[]; tam?: number; rot?: number; fundo?: string; cor?: string; cd?: string; refe?: string }> = ({ a, t, x, y, txt, tam = 74, rot = -1.5, fundo = AM, cor = K, cd = R, refe }) => {
  const k = pop(a, t, 13, 240); if (k <= 0.02) return null;
  const l = Array.isArray(txt) ? txt : [txt], w = Math.max(...l.map((q) => larg(q, tam))) + tam * 0.9, h = l.length * tam * 1.04 + tam * 0.4, tr = Math.min(50, tam * 0.6), wr = refe ? larg(refe, tr) + tr * 0.9 : 0;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lerp(0.7, 1, k)} ${k})`}><rect x={-w / 2 + 9} y={-h / 2 + 11} width={w} height={h} fill={K} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fundo} stroke={K} strokeWidth={8} />{l.map((q, i) => <text key={i} y={(i - (l.length - 1) / 2) * tam * 1.04 + tam * 0.36} fontFamily="Lon" fontSize={tam} fill={cor} textAnchor="middle"><Rica t={q} cd={cd} /></text>)}
    {refe && <g transform={`translate(${w / 2 - wr / 2 + tr * 0.3} ${-h / 2 - tr * 0.42}) rotate(2)`}><rect x={-wr / 2} y={-tr * 0.68} width={wr} height={tr * 1.32} fill={R} stroke={K} strokeWidth={tr * 0.12} /><text y={tr * 0.34} fontFamily="Lon" fontSize={tr} fill={CR} textAnchor="middle">{refe}</text></g>}</g>;
};
/** palavra de impacto */
export const Pam: React.FC<{ x: number; y: number; txt: string; tam: number; s: number; rot?: number; cor?: string; fundo?: string; r?: number }> = ({ x, y, txt, tam, s, rot = -7, cor = CR, fundo = R, r = 1 }) => {
  if (s <= 0.02) return null; const n = 40, rx = (larg(txt, tam) / 2 + tam * 0.62) * r, ry = tam * 0.98 * r;
  const d = "M" + Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = i % 2 ? 0.84 : 1.1 + ((i * 11) % 7) * 0.035; return `${Math.cos(a) * rx * k} ${Math.sin(a) * ry * k}`; }).join(" L") + "Z";
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round"><path d={d} fill={K} transform="translate(12 16)" /><path d={d} fill={fundo} stroke={K} strokeWidth={12} /><path d={d} fill="none" stroke="#ffd34f" strokeWidth={9} transform="scale(0.88)" /><text x={7} y={tam * 0.36 + 9} fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={K} stroke={K} strokeWidth={16}>{txt}</text><text y={tam * 0.36} fontFamily="Lon" fontSize={tam} textAnchor="middle" fill={cor}>{txt}</text></g>;
};
/** título do item: faixa inclinada com o número */
export const Titulo: React.FC<{ a: number; t: number; n: number; txt: string; x?: number; y?: number; tam?: number }> = ({ a, t, n, txt, x = 960, y = 112, tam = 112 }) => {
  const k = pop(a, t, 14, 240); if (k <= 0.02) return null; const w = larg(txt, tam) + tam * 2.1;
  return <g transform={`translate(${x} ${y}) rotate(-1.6) scale(${lerp(1.5, 1, k)})`} opacity={c01(k * 3)}><path d={`M${-w / 2} -76 L${w / 2} -86 L${w / 2 - 10} 80 L${-w / 2 + 12} 84 Z`} fill={K} transform="translate(12 14)" /><path d={`M${-w / 2} -76 L${w / 2} -86 L${w / 2 - 10} 80 L${-w / 2 + 12} 84 Z`} fill={CR} stroke={K} strokeWidth={10} strokeLinejoin="round" /><text x={tam * 0.62} y={tam * 0.36} fontFamily="Lon" fontSize={tam} fill={K} textAnchor="middle"><Rica t={txt} cd={R} /></text><g transform={`translate(${-w / 2 + 40} 0) rotate(-6)`}><circle r={98} fill={K} cx={8} cy={10} /><circle r={98} fill={R} stroke={K} strokeWidth={10} /><circle r={82} fill="none" stroke="#ffd34f" strokeWidth={7} /><text y={58} fontFamily="Lon" fontSize={164} fill={CR} textAnchor="middle">{n}</text></g></g>;
};
/** risquinhos de velocidade */
export const Vel: React.FC<{ x: number; y: number; w: number; h: number; n?: number; op?: number; a?: number }> = ({ x, y, w, h, n = 9, op = 1, a = 0 }) => <g stroke={K} strokeLinecap="round" opacity={op}>{Array.from({ length: n }, (_, i) => { const d = ((i * 47) % 100) / 100, e = 0.45 + ((i * 31) % 50) / 90; return <path key={i} d={`M${x + ((d * w + a * 900) % w) * 0.5} ${y + (i / n) * h} h${w * e * 0.6}`} strokeWidth={5 + (i % 3) * 4} />; })}</g>;

// ------------------------------------------------------------------ elenco
export const O: React.FC<Ovelha2Props & { x: number; y: number; s: number; rot?: number; sy?: number; esp?: boolean }> = ({ x, y, s, rot = 0, sy = 1, esp, ...p }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esp ? -s : s} ${s * sy})`}><Ovelha2 {...p} /></g>;
export type Vis = Omit<Pessoa2Props, "id">;
export const P: React.FC<Pessoa2Props & { x: number; y: number; s: number; esp?: boolean; rot?: number; sy?: number; bravo?: number; listras?: boolean; nemes?: boolean; sujo?: boolean; children?: React.ReactNode }> = ({ x, y, s, esp, rot = 0, sy = 1, bravo = 0, listras, nemes, sujo, children, ...p }) => {
  const dx = (p.vira ?? 0) * 10, inc = p.incl ?? 0;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${esp ? -s : s} ${s * sy})`}>
    <Pessoa2 {...p} />
    {listras && <g fill="none" strokeWidth={13}>{[[-122, 50, "#f0b93a"], [-94, 56, "#4b9aa6"], [-66, 62, "#8cb85c"], [-40, 67, "#f0b93a"]].map(([yy, w, c], i) => <path key={i} d={`M${-(w as number)} ${yy} Q0 ${(yy as number) + 11} ${w} ${yy}`} stroke={c as string} />)}</g>}
    {sujo && <g fill="#6b4a2a" opacity={0.55}><path d="M-50 -60 q14 -16 30 -4 q4 16 -12 18 q-18 2 -18 -14 Z" /><path d="M22 -100 q12 -10 22 0 q2 14 -10 14 q-14 0 -12 -14 Z" /><path d="M4 -40 q16 -10 28 4 q-2 14 -16 12 q-14 -2 -12 -16 Z" /></g>}
    <g transform={`rotate(${inc} 0 -246)`}>
      {nemes && <g stroke={L} strokeLinejoin="round"><path d="M-55 -298 C-64 -350 -34 -374 0 -374 C34 -374 64 -350 55 -298 C48 -326 26 -340 0 -341 C-26 -340 -48 -326 -55 -298 Z" fill="#f2bd3a" strokeWidth={4} /><g fill="none" stroke="#2f66a8" strokeWidth={8}><path d="M-50 -330 C-34 -352 34 -352 50 -330" /><path d="M-36 -358 C-20 -366 20 -366 36 -358" />{[-1, 1].map((l) => <path key={l} d={`M${l * 60} -290 l${l * 16} -4 M${l * 60} -262 l${l * 21} -4 M${l * 58} -236 l${l * 26} -4`} />)}</g><circle cx={0} cy={-346} r={9} fill={R} strokeWidth={3.4} /></g>}
      {sujo && <path d="M-40 -276 q10 -8 18 2 q-6 10 -18 -2 Z" fill="#6b4a2a" opacity={0.6} />}
      {bravo > 0.05 && <g transform={`translate(${dx} 0)`} stroke={L} strokeLinecap="round" strokeLinejoin="round"><path d={`M-34 -324 L-10 -311 M34 -324 L10 -311`} strokeWidth={7} fill="none" /><ellipse cx={0} cy={-262} rx={15 * bravo} ry={12 * bravo} fill="#7a2320" strokeWidth={4} /><path d={`M${-11 * bravo} -267 h${22 * bravo}`} stroke="#fff" strokeWidth={5 * bravo} /><path d="M30 -342 l9 -7 l-1 9 l9 1 l-8 6" stroke={R} strokeWidth={4.4} fill="none" /></g>}
    </g>
    {children}
  </g>;
};
export const IRMAO: Vis = { tunica: "#5f94a8", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3f2718", pele: PELE.morena, barba: "curta" };
export const MAE: Vis = MARTA2;
export const PRIMO: Vis = { tunica: "#8aa65a", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#a35c30", pele: PELE.clara, barba: "nenhuma" };
export const JESUS: Vis = JESUS2;
export const PAULO: Vis = { tunica: "#a0805a", faixa: "#5a3a22", manto: { tipo: "capa", cor: "#5f7a8f", cor2: "#4d6679" }, cabeloTipo: "nenhum", barba: "curta", barbaCor: "#2f221b", pele: PELE.media };
export const BRAVO: Vis = { tunica: "#a9402c", faixa: "#3a2218", cabeloTipo: "curto", cabelo: "#1f1511", pele: PELE.media, barba: "cheia", larg: 1.1 };
export const FOFOCA: Vis = { mulher: true, tunica: "#8f6bb0", faixa: "#edbd4f", cabeloTipo: "longo", cabelo: "#6b3a1e", pele: PELE.clara };
export const VELHO: Vis = { tunica: "#d9bd8a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#efe8da", barba: "longa", pele: PELE.clara };
export const FILHO: Vis = { tunica: "#e6b03c", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2a18", pele: PELE.media };
export const SUJO: Vis = { ...FILHO, tunica: "#b09468", faixa: "#6b4a2a" };
export const PAI: Vis = { tunica: "#2f7f83", faixa: "#d8a94a", manto: { tipo: "capa", cor: "#d8a94a", cor2: "#b98a34" }, cabeloTipo: "curto", cabelo: "#efe8da", barba: "longa", pele: PELE.media };
export const JOSE: Vis = { tunica: "#e2694a", faixa: "#8f6bb0", cabeloTipo: "curto", cabelo: "#3f2718", pele: PELE.morena, manto: { tipo: "xale", cor: "#4b9aa6" } };
export const JOSE_EG: Vis = { tunica: "#fffaf0", faixa: "#f2bd3a", cabeca: "veu", cabecaCor: "#f2bd3a", cabecaCor2: "#2f66a8", cabelo: "#f2bd3a", pele: PELE.morena, manto: { tipo: "xale", cor: "#2f66a8" } };
export const IRM: Vis[] = [{ ...IRMAO, tunica: "#7f9a58" }, { ...BRAVO, tunica: "#9a7348", larg: 1 }, { ...IRMAO, tunica: "#b5774d", cabelo: "#6b3a1e" }];

// ------------------------------------------------------------------ objetos (origem no centro/base; traço L de 4)
const S = { stroke: L, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Carteira: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform="translate(0 -74) scale(0.86) rotate(-5)" {...S}><g transform={`translate(0 ${lerp(26, 0, k)}) rotate(5)`}><rect x={-36} y={-46} width={72} height={44} rx={3} fill="#a9cf95" /><circle cx={0} cy={-27} r={10} fill="#dcefcf" strokeWidth={3} /></g><path d="M-50 -22 H50 V24 Q50 32 42 32 H-42 Q-50 32 -50 24 Z" fill="#a4623a" /><path d="M22 -4 H54 V18 H22 Q14 7 22 -4 Z" fill="#c98552" /><circle cx={32} cy={7} r={4.5} fill="#f0c768" strokeWidth={2.6} /></g>;
export const Prato: React.FC<{ a: number; seco?: boolean; vazio?: boolean }> = ({ a, seco, vazio }) => <g {...S}><ellipse cx={0} cy={4} rx={62} ry={15} fill={CR} /><ellipse cx={0} cy={1} rx={42} ry={9} fill="#e9dcc0" strokeWidth={2.6} />{!vazio && <><path d="M-34 0 Q-38 -34 0 -36 Q38 -34 34 0 Q0 8 -34 0 Z" fill="#d99a55" /><path d="M-14 -28 l8 12 M4 -31 l8 12" fill="none" strokeWidth={3} />{!seco && [-16, 6, 26].map((x, i) => <path key={i} d={`M${x} -46 q${8 * Math.sin(a * 4 + i)} -10 0 -20 q${-8 * Math.sin(a * 4 + i)} -10 0 -20`} fill="none" strokeWidth={3} opacity={0.5} />)}</>}</g>;
/** rede entre duas árvores com o folgado dormindo. Origem = chão no meio; vai de -480 a 480. */
export const Rede: React.FC<{ a: number; id: string; acorda?: number }> = ({ a, id, acorda = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((l) => <g key={l} stroke={L} strokeWidth={5}><path d={`M${l * 430 - 30} 6 Q${l * 440 - 14} -260 ${l * 452 - 20} -560 L${l * 452 + 20} -560 Q${l * 440 + 20} -260 ${l * 430 + 34} 6 Z`} fill="#a37450" />{[[-90, -600, 96], [60, -640, 116], [130, -560, 84], [-10, -540, 96]].map(([x, y, r], i) => <circle key={i} cx={l * 452 + x * l} cy={y + Math.sin(a * 1.3 + i) * 3} r={r} fill={i % 2 ? "#9dbb7c" : "#86a968"} />)}</g>)}
    <g transform={`rotate(${Math.sin(a * 1.9) * 2.6 * (1 - acorda * 0.7)} 0 -420)`}><path d="M-436 -390 L-330 -262 M436 -390 L330 -262" stroke={L} strokeWidth={8} fill="none" /><path d="M-338 -276 Q-210 -210 0 -196 Q210 -210 338 -276 Q200 -120 0 -112 Q-200 -120 -338 -276 Z" fill="#c9a04a" stroke={L} strokeWidth={5} /><g transform="translate(236 -168) rotate(-76) scale(1.22)"><Pessoa2 id={id} {...PRIMO} expr={acorda > 0.5 ? "espanto" : "olhos-fechados"} maoE={[-30, -150]} maoD={[34, -168]} /></g><path d="M-338 -276 Q-230 -176 -40 -170 Q200 -166 338 -276 Q230 -66 0 -58 Q-230 -66 -338 -276 Z" fill="#e8c25e" stroke={L} strokeWidth={5} /><path d="M-250 -196 Q-120 -96 -20 -62 M-120 -174 Q-30 -120 60 -62 M40 -170 Q90 -130 150 -82 M180 -188 Q206 -160 228 -126" stroke="#c0713c" strokeWidth={12} fill="none" opacity={0.75} /></g>
  </g>
);
export const Zzz: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g fontFamily="Lon" fill={K}>{[0, 1, 2].map((i) => { const t = (a * 0.6 + i / 3) % 1; return <text key={i} x={x + t * 110 * s + Math.sin(t * 7) * 14} y={y - t * 190 * s} fontSize={(50 + t * 60) * s} opacity={t < 0.12 ? t / 0.12 : 1 - k01(t, 0.7, 1)} transform={`rotate(${-12 + t * 16} ${x} ${y})`}>Z</text>; })}</g>;
export const Livro: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} {...S}><path d="M-104 -52 L0 -40 L104 -52 L112 52 L0 66 L-112 52 Z" fill="#8f3a26" /><path d="M-96 -58 C-60 -72 -24 -66 0 -48 L0 54 C-28 38 -64 36 -102 46 Z" fill={CR} /><path d="M96 -58 C60 -72 24 -66 0 -48 L0 54 C28 38 64 36 102 46 Z" fill={CR} /><path d="M-82 -36 q34 -10 64 4 M-84 -16 q34 -10 66 4 M-86 4 q36 -10 68 4 M82 -36 q-34 -10 -64 4 M84 -16 q-34 -10 -66 4 M86 4 q-36 -10 -68 4" fill="none" strokeWidth={3.4} opacity={0.55} /></g>;
export const Moeda: React.FC<{ x: number; y: number; g?: number; s?: number }> = ({ x, y, g = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${g * 40}) scale(${s * Math.max(0.18, Math.abs(Math.cos(g)))} ${s})`} {...S}><circle r={24} fill="#f3c13f" /><circle r={15} fill="#e0a52c" strokeWidth={2.6} /></g>;
/** vaso (base na origem, ~190 de altura): q = 0 inteiro → 1 em cacos no chão */
export const Vaso: React.FC<{ q?: number; fita?: boolean }> = ({ q = 0, fita }) => {
  if (q <= 0.01) return <g {...S}><path d="M-34 0 C-92 -44 -84 -118 -32 -148 L-34 -176 L34 -176 L32 -148 C84 -118 92 -44 34 0 Z" fill="#d9793f" /><ellipse cx={0} cy={-176} rx={42} ry={11} fill="#a9552a" /><path d="M-72 -92 Q0 -70 72 -92" fill="none" stroke="#a9552a" strokeWidth={8} />{fita && <><path d="M-46 -122 L-12 -60 L-30 -34 M44 -128 L20 -86 L42 -44" fill="none" strokeWidth={3.4} />{[[-24, -84, 24], [34, -86, -34], [-28, -40, -20]].map(([x, y, r], i) => <rect key={i} x={-30} y={-10} width={60} height={20} transform={`translate(${x} ${y}) rotate(${r})`} fill={CR} strokeWidth={3} />)}</>}</g>;
  return <g {...S}>{[["M-40 0 L-20 -50 L22 -34 L30 4 Z", -150, 0.2], ["M-30 0 L-34 -42 L10 -62 L36 -8 Z", 120, 0.5], ["M-24 0 L0 -40 L28 -20 L20 4 Z", -40, 0.9], ["M-26 2 L-14 -30 L24 -36 L30 0 Z", 190, 0.7], ["M-20 0 L4 -34 L22 -6 Z", 30, 1.1], ["M-18 0 L-8 -30 L20 -14 L14 2 Z", -220, 0.6]].map(([d, x, h], i) => <path key={i} d={d as string} fill={i % 2 ? "#d9793f" : "#c4632e"} transform={`translate(${(x as number) * q} ${-Math.sin(Math.min(1, q) * Math.PI) * 210 * (h as number) - 60 * (1 - q)}) rotate(${q * (i % 2 ? 200 : -160) + i * 30})`} />)}</g>;
};
export const Nuvinha: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S} fill={CR}>{[-1, 1].map((l) => [0, 1].map((i) => { const t = (a * 1.3 + i / 2 + (l > 0 ? 0.25 : 0)) % 1; return <path key={`${l}${i}`} opacity={1 - k01(t, 0.7, 1)} transform={`translate(${l * (54 + t * 80)} ${-t * 90}) scale(${0.5 + t})`} d="M-26 12 a18 18 0 0 1 2 -34 a24 24 0 0 1 42 -4 a18 18 0 0 1 8 36 Z" />; }))}</g>;
export const Conta: React.FC<{ h: number }> = ({ h }) => <g {...S}><path d={`M-62 0 H62 V${h} ${Array.from({ length: 6 }, (_, i) => `L${62 - (i + 0.5) * 20.7} ${h + 14} L${62 - (i + 1) * 20.7} ${h}`).join(" ")} Z`} fill={CR} /><text y={34} fontFamily="Lon" fontSize={34} fill={R} stroke="none" textAnchor="middle">CONTA</text>{Array.from({ length: Math.max(0, Math.floor((h - 50) / 30)) }, (_, i) => <path key={i} d={`M-46 ${58 + i * 30} h${44 - (i % 3) * 8} M22 ${58 + i * 30} h26`} stroke={i % 2 ? L : R} fill="none" strokeWidth={6} />)}</g>;
export const Saco: React.FC<{ cor?: string }> = ({ cor = "#c79a5e" }) => <g {...S}><path d="M-52 0 C-82 -40 -62 -92 -18 -104 L18 -104 C62 -92 82 -40 52 0 Z" fill={cor} /><path d="M-18 -104 L-30 -132 L30 -132 L18 -104 Z" fill={cor} /><path d="M-22 -104 H22" stroke="#6b4329" strokeWidth={9} /><path d="M-36 -34 q10 14 26 14 M30 -62 q6 18 -2 34" fill="none" strokeWidth={3} opacity={0.6} /></g>;
export const Coracao: React.FC<{ cor?: string }> = ({ cor = "#e0483a" }) => <g {...S}><path d="M0 62 C-96 0 -84 -66 -42 -66 C-18 -66 -4 -50 0 -36 C4 -50 18 -66 42 -66 C84 -66 96 0 0 62 Z" fill={cor} /><path d="M-52 -34 q6 -16 20 -16" stroke="#fff" fill="none" strokeWidth={8} opacity={0.8} /></g>;
export const Porco: React.FC<{ a: number }> = ({ a }) => <g {...S}>{[-54, -22, 30, 58].map((x, i) => <path key={i} d={`M${x - 11} -30 L${x - 9} 0 H${x + 9} L${x + 11} -30 Z`} fill="#e78f8f" />)}<path d="M84 -78 q26 -8 16 -24 q-14 -8 -14 8" fill="none" strokeWidth={5} /><ellipse cx={0} cy={-70} rx={92} ry={54} fill="#f4a9a9" /><g transform={`translate(-84 -84) rotate(${Math.sin(a * 6) * 5})`}><path d="M-26 -40 L-38 -70 L-4 -52 Z M20 -48 L38 -72 L40 -38 Z" fill="#e78f8f" /><circle r={50} fill="#f7b5b5" /><ellipse cx={-14} cy={10} rx={25} ry={18} fill="#e78f8f" /><circle cx={-22} cy={10} r={4} fill={L} stroke="none" /><circle cx={-6} cy={10} r={4} fill={L} stroke="none" /><circle cx={-24} cy={-16} r={5.5} fill={L} stroke="none" /><circle cx={12} cy={-16} r={5.5} fill={L} stroke="none" /></g></g>;
export const Cerca: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => <g transform={`translate(${x} ${y})`} {...S} strokeWidth={5}>{[-104, -56].map((h) => <rect key={h} x={0} y={h} width={w} height={20} fill="#b07a4c" />)}{Array.from({ length: Math.ceil(w / 110) }, (_, i) => <path key={i} d={`M${i * 110 + 20} 0 V-124 l14 -14 l14 14 V0 Z`} fill="#c08a58" />)}</g>;
export const Casa: React.FC<{ porta?: React.ReactNode }> = ({ porta }) => <g {...S} strokeWidth={7}><rect x={210} y={-720} width={70} height={150} fill="#a86a44" /><rect x={-360} y={-470} width={720} height={470} fill="#f7e3bb" /><path d="M-430 -450 L0 -760 L430 -450 Z" fill="#c8432c" /><path d="M-350 -496 L350 -496 M-250 -566 H250 M-150 -640 H150" stroke="#9a2f1c" strokeWidth={6} fill="none" /><rect x={-120} y={-370} width={240} height={370} fill="#4a2a18" />{porta}<path d="M-120 0 V-370 H120 V0" fill="none" strokeWidth={14} stroke="#8a5631" />{[-1, 1].map((l) => <g key={l}><rect x={l * 240 - 66} y={-330} width={132} height={130} fill="#ffe08a" /><path d={`M${l * 240} -330 V-200 M${l * 240 - 66} -265 H${l * 240 + 66}`} fill="none" /></g>)}</g>;
export const Cartao: React.FC<{ n: number; cor: string; ct?: string }> = ({ n, cor, ct = K }) => <g {...S}><rect x={-40} y={-116} width={80} height={110} rx={10} fill={cor} /><text y={-34} fontFamily="Lon" fontSize={86} fill={ct} stroke="none" textAnchor="middle">{n}</text></g>;
export const Pena: React.FC = () => <g transform="rotate(24)" {...S}><path d="M0 6 L10 -60" strokeWidth={6} fill="none" /><path d="M10 -60 C30 -104 58 -112 70 -124 C68 -96 52 -58 16 -48 Z" fill={CR} /></g>;

// ------------------------------------------------------------------ celular (um só) com telas reais do app
export const TELAS = ["jose_topo", "jose_vinte", "jose_curvam", "quiz_q", "quiz_ok", "mapa_jose", "pers_jose"] as const;
export type Tela = (typeof TELAS)[number];
/** centro em (x,y); tela 440x880. quadros: [t, tela] (a nova desliza por cima); toques: [t, x, y] em 0..1 */
export const Celular: React.FC<{ a: number; id: string; x: number; y: number; s?: number; rot?: number; quadros: [number, Tela][]; toques?: [number, number, number][] }> = ({ a, id, x, y, s = 1, rot = 4, quadros, toques = [] }) => {
  let i = 0; while (i < quadros.length - 1 && a >= quadros[i + 1][0]) i++;
  const k = i ? suave(a, quadros[i][0], quadros[i][0] + 0.24) : 1, at = quadros[i][1], an = i ? quadros[i - 1][1] : null;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-242} y={-462} width={484} height={924} rx={58} fill={K} transform="translate(14 16)" /><rect x={-242} y={-462} width={484} height={924} rx={58} fill="#4a3a78" stroke={K} strokeWidth={10} /><clipPath id={id}><rect x={-220} y={-440} width={440} height={880} rx={40} /></clipPath>
    <g clipPath={`url(#${id})`}><foreignObject x={-220} y={-440} width={440} height={880}><div style={{ position: "relative", width: 440, height: 880, overflow: "hidden", background: "#fff" }}>{TELAS.map((t) => <Img key={t} src={staticFile(`episodios/24-ajudar-todo-mundo/app/${t}.png`)} style={{ position: "absolute", width: 440, height: 880, left: 0, top: 0, opacity: t === at || (t === an && k < 1) ? 1 : 0, zIndex: t === at ? 2 : 1, transform: `translateX(${t === at ? 440 * (1 - k) : -150 * k}px)` }} />)}</div></foreignObject>
      {toques.map(([t, u, v], q) => { const e = k01(a, t, t + 0.4); return e > 0 && e < 1 ? <circle key={q} cx={-220 + u * 440} cy={-440 + v * 880} r={22 + 40 * e} fill="#5a3ca0" opacity={0.45 * (1 - e)} /> : null; })}</g>
    <rect x={-220} y={-440} width={440} height={880} rx={40} fill="none" stroke={K} strokeWidth={6} /></g>;
};

/** celular "por dentro": telas altas do app rolando sob o cabeçalho. rol(a) = px css do topo da imagem; fixa = tela inteira parada */
export type Dentro = { t: number; img: string; alto: number; rol?: (a: number) => number; fixa?: boolean };
export const CelularDentro: React.FC<{ a: number; id: string; x: number; y: number; s?: number; rot?: number; telas: Dentro[]; toques?: [number, number, number][] }> = ({ a, id, x, y, s = 1, rot = 0, telas, toques = [] }) => {
  let i = 0; while (i < telas.length - 1 && a >= telas[i + 1].t) i++;
  const k = i ? suave(a, telas[i].t, telas[i].t + 0.26) : 1, e = 440 / 390, img = (n: string) => staticFile(`episodios/24-ajudar-todo-mundo/app/${n}.png`);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-242} y={-462} width={484} height={924} rx={58} fill={K} transform="translate(12 12)" /><rect x={-242} y={-462} width={484} height={924} rx={58} fill="#4a3a78" stroke={K} strokeWidth={8} /><clipPath id={id}><rect x={-220} y={-440} width={440} height={880} rx={40} /></clipPath>
    <g clipPath={`url(#${id})`}><foreignObject x={-220} y={-440} width={440} height={880}><div style={{ position: "relative", width: 440, height: 880, overflow: "hidden", background: "#fff" }}>
      {telas.map((q, j) => <div key={j} style={{ position: "absolute", left: 0, top: 0, width: 440, height: 880, overflow: "hidden", background: "#fff", opacity: j === i || (j === i - 1 && k < 1) ? 1 : 0, zIndex: j === i ? 2 : 1, transform: `translateX(${j === i ? 440 * (1 - k) : -150 * k}px)` }}>
        <Img src={img(q.img)} style={{ position: "absolute", left: 0, width: 440, height: q.alto * e, top: q.fixa ? 0 : (64 - (q.rol?.(a) ?? 0)) * e }} />{!q.fixa && <Img src={img("cab")} style={{ position: "absolute", left: 0, top: 0, width: 440, height: 64 * e }} />}</div>)}</div></foreignObject>
      {toques.map(([t, u, v], q) => { const z = k01(a, t, t + 0.45); return z > 0 && z < 1 ? <circle key={q} cx={-220 + u * 440} cy={-440 + v * 880} r={18 + 46 * z} fill="#5a3ca0" opacity={0.55 * (1 - z)} /> : null; })}</g>
    <rect x={-220} y={-440} width={440} height={880} rx={40} fill="none" stroke={K} strokeWidth={5} /></g>;
};
