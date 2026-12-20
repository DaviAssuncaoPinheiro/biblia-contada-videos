// Ep. 20 — ELENCO COMPARTILHADO (Estilo Mascote v2). Todos os módulos de cena importam daqui; ninguém edita este arquivo além da base.
//   OvelhaFam      a família de ovelhas: papel "voce" (camiseta verde-água = o espectador), "pai" (camisa xadrez), "avo" (colete, óculos, boina),
//                  "bisavo" (paletó, óculos, chapéu), "tia" (vestido florido, lenço na cabeça, brincos), "filhote" (camiseta amarela; use escala ~0,7).
//                  Mesmos props da Ovelha2. Pés na origem, altura ≈ 300 (com chapéu ≈ 330).
//   Corrente20     corrente de elos ao longo de uma linha de pontos: `k` cresce do 1º ponto, `quebra`/`abre` parte num ponto, `estoura` explode tudo.
//   Grilhao20      argola de ferro (no tornozelo): `fecha` 0..1.
//   Retrato20      quadro de parede com uma ovelha da família (busto). `assombra` 0..1 = roxo + olhos acesos; `garrafa` = gag do item 1.
//   Sala20         fundo da sala da família (parede com papel listrado, rodapé, chão de taco, janela). `hora` 0 noite · 0,5 tarde · 1 dia; `sombrio` 0..1.
//   Sofa20         sofá (parte "fundo" atrás de quem senta, "frente" = braços/almofada da frente).
//   Cadeado20      cadeado com "?" (o laço "onde essa corrente para"); `abre` 0..1.
//   Hud20          rastreador dos 3 elos (VERSÍCULO / HERANÇA / QUEBRA) + cadeado "ONDE PARA ?" — estado único, igual em todos os módulos.
import React from "react";
import { Easing } from "remotion";
import { Ovelha2, Ovelha2Props, M as M2 } from "../../estilo/v2/ovelha2";
import { Fio } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";
import { w, T, L, DOURADO, CORRENTE, CORRENTE_S, CORRENTE_LUZ, BRILHO_MALDICAO, ROXO_MALDICAO, NOITE_SALA, PAREDE_DIA, PAREDE_TARDE, CAMISETA, CAMISETA_S } from "./comum";
import { pk } from "../07-juizo-final/fx";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
const hs = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
/** mistura duas cores #rrggbb (k 0..1) */
export const mix = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2), kk = c01(k);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * kk).toString(16).padStart(2, "0")).join("");
};
type Pt = [number, number];

// ================================================================== A FAMÍLIA DE OVELHAS
export type Papel = "voce" | "pai" | "avo" | "bisavo" | "tia" | "filhote";
const ROUPA: Record<Papel, { pano: string; panoS: string; det: string }> = {
  voce: { pano: CAMISETA, panoS: CAMISETA_S, det: "#e8fff9" },
  pai: { pano: "#c97f4e", panoS: "#a8623a", det: "#7a4429" },
  avo: { pano: "#8d8f99", panoS: "#6f717c", det: "#f3eee2" },
  bisavo: { pano: "#5d4a3e", panoS: "#47382f", det: "#efe6d2" },
  tia: { pano: "#d8708c", panoS: "#b9566f", det: "#ffe3a3" },
  filhote: { pano: "#f2c24f", panoS: "#d6a536", det: "#fff6d6" },
};
/** roupa do tronco (objPeito) */
const Peito: React.FC<{ papel: Papel; sentada?: boolean; id: string }> = ({ papel, sentada, id }) => {
  const r = ROUPA[papel];
  const d = sentada
    ? "M-92 -96 C-70 -124 -40 -132 0 -132 C40 -132 70 -124 92 -96 C100 -70 98 -46 92 -30 C40 -18 -40 -18 -92 -30 C-98 -46 -100 -70 -92 -96 Z"
    : "M-74 -104 C-56 -128 -30 -136 0 -136 C30 -136 56 -128 74 -104 C82 -82 82 -58 76 -40 C30 -30 -30 -30 -76 -40 C-82 -58 -82 -82 -74 -104 Z";
  const oy = sentada ? 4 : 0;
  return (
    <g>
      <clipPath id={`${id}rp`}><path d={d} /></clipPath>
      <path d={d} fill={r.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}rp)`}>
        {papel === "pai" && (
          <g opacity={0.5}>
            {Array.from({ length: 8 }, (_, i) => <rect key={`v${i}`} x={-104 + i * 28} y={-150} width={10} height={140} fill={r.det} />)}
            {Array.from({ length: 6 }, (_, i) => <rect key={`h${i}`} x={-110} y={-140 + i * 24} width={220} height={8} fill={r.det} />)}
          </g>
        )}
        {papel === "tia" && Array.from({ length: 14 }, (_, i) => (
          <g key={i} transform={`translate(${f1(-90 + (i % 5) * 44 + (Math.floor(i / 5) % 2) * 22)} ${f1(-124 + Math.floor(i / 5) * 32)})`}>
            {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={f1(5 * Math.cos((g * Math.PI) / 180))} cy={f1(5 * Math.sin((g * Math.PI) / 180))} r={4} fill={r.det} />)}
            <circle r={2.6} fill="#e98a3c" />
          </g>
        ))}
        {papel === "voce" && <path d="M-14 -92 c-10 -12 -26 0 -14 12 l14 12 l14 -12 c12 -12 -4 -24 -14 -12 z" fill={r.det} opacity={0.9} />}
        {papel === "filhote" && <path d="M-80 -86 C-30 -76 30 -76 80 -86 L80 -74 C30 -64 -30 -64 -80 -74 Z" fill="#e0573f" opacity={0.85} />}
        <path d={sentada ? "M-100 -50 C-40 -36 40 -36 100 -50 L100 -10 L-100 -10 Z" : "M-90 -56 C-40 -44 40 -44 90 -56 L90 -20 L-90 -20 Z"} fill="#2b2030" opacity={0.14} />
      </g>
      {/* gola / detalhes */}
      {(papel === "voce" || papel === "filhote") && <path d={`M-30 ${-130 + oy} C-16 ${-112 + oy} 16 ${-112 + oy} 30 ${-130 + oy}`} fill="none" stroke={r.panoS} strokeWidth={8} strokeLinecap="round" />}
      {papel === "pai" && (
        <g>
          <path d={`M-30 ${-132 + oy} L0 ${-106 + oy} L30 ${-132 + oy} L20 ${-116 + oy} L0 ${-98 + oy} L-20 ${-116 + oy} Z`} fill="#f3e7d2" stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
          {[-84, -62, -44].map((y) => <circle key={y} cx={0} cy={y + oy} r={3.8} fill="#f3e7d2" stroke={L} strokeWidth={2} />)}
        </g>
      )}
      {(papel === "avo" || papel === "bisavo") && (
        <g>
          <path d={`M-22 ${-134 + oy} L0 ${-108 + oy} L22 ${-134 + oy} L10 ${-60 + oy} L-10 ${-60 + oy} Z`} fill={r.det} stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
          {papel === "bisavo" && <path d={`M-9 ${-110 + oy} L9 ${-110 + oy} L5 ${-74 + oy} L0 ${-66 + oy} L-5 ${-74 + oy} Z`} fill="#8a2f2f" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />}
          {[-90, -72].map((y) => <circle key={y} cx={-30} cy={y + oy} r={3.6} fill={r.panoS} stroke={L} strokeWidth={2} />)}
        </g>
      )}
      {papel === "tia" && <path d={`M-34 ${-128 + oy} C-20 ${-100 + oy} 20 ${-100 + oy} 34 ${-128 + oy}`} fill="none" stroke="#f6e7a6" strokeWidth={6} strokeDasharray="1 11" strokeLinecap="round" />}
    </g>
  );
};
/** acessórios da cabeça (objFrente, já com a transformação da cabeça) */
const Cabeca: React.FC<{ papel: Papel; dx: number; balanco?: number }> = ({ papel, dx, balanco = 0 }) => {
  const oculos = papel === "avo" || papel === "bisavo";
  return (
    <g>
      {oculos && (
        <g transform={`translate(${f1(dx * 4)} 0)`}>
          {[-25, 25].map((x) => <circle key={x} cx={x} cy={-189} r={17} fill="#e6f2ff" fillOpacity={0.18} stroke={L} strokeWidth={3.4} />)}
          <path d="M-8 -191 q8 -6 16 0 M-42 -192 l-16 -6 M42 -192 l16 -6" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      )}
      {papel === "avo" && (
        <g transform={`rotate(${f1(-6 + balanco)} 0 -250)`}>
          <path d="M-70 -246 C-66 -288 -20 -300 24 -294 C62 -288 80 -268 74 -248 C40 -256 -30 -258 -70 -246 Z" fill="#6f717c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-74 -250 C-30 -262 40 -262 82 -246 L80 -236 C40 -250 -30 -250 -72 -238 Z" fill="#55575f" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
          <circle cx={-2} cy={-298} r={7} fill="#55575f" stroke={L} strokeWidth={3} />
        </g>
      )}
      {papel === "bisavo" && (
        <g transform={`rotate(${f1(balanco)} 0 -250)`}>
          <path d="M-92 -244 C-60 -256 60 -256 92 -244 C96 -236 86 -230 70 -232 C30 -240 -30 -240 -70 -232 C-86 -230 -96 -236 -92 -244 Z" fill="#3e322b" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-54 -246 C-56 -290 -40 -318 0 -318 C40 -318 56 -290 54 -246 C30 -252 -30 -252 -54 -246 Z" fill="#4a3c33" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-54 -262 C-30 -270 30 -270 54 -262 L54 -248 C30 -256 -30 -256 -54 -248 Z" fill="#8a2f2f" stroke={L} strokeWidth={3} />
        </g>
      )}
      {papel === "tia" && (
        <g>
          <path d="M-72 -226 C-80 -286 -36 -306 4 -304 C48 -302 82 -280 74 -226 C50 -246 -40 -248 -72 -226 Z" fill="#7d4fa6" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-44 + i * 18} cy={-276 + (i % 2) * 14} r={5} fill="#f3d36b" />)}
          <path d="M66 -236 C88 -228 98 -206 92 -186 C84 -196 76 -208 64 -214 Z" fill="#7d4fa6" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
          {[-1, 1].map((l) => <circle key={l} cx={l * 70} cy={-160} r={7} fill="#f3d36b" stroke={L} strokeWidth={2.4} />)}
        </g>
      )}
    </g>
  );
};
export type OvelhaFamProps = Ovelha2Props & { papel?: Papel; /** graus extras do chapéu/boina (balança no pulo) */ balanco?: number };
/** Ovelha da família. papel "voce" = o espectador (camiseta verde-água com coraçãozinho). */
export const OvelhaFam: React.FC<OvelhaFamProps> = ({ papel = "voce", balanco = 0, objPeito, objFrente, incl = 0, vira = 0, id = "of", ...p }) => {
  const oy = p.sentada ? 18 : 0;
  return (
    <Ovelha2
      {...p}
      id={id}
      incl={incl}
      vira={vira}
      objPeito={<><Peito papel={papel} sentada={p.sentada} id={id} />{objPeito}</>}
      objFrente={<><g transform={`translate(0 ${oy}) rotate(${incl} 0 -134)`}><Cabeca papel={papel} dx={vira} balanco={balanco} /></g>{objFrente}</>}
    />
  );
};

// ================================================================== CORRENTE
const comprimento = (pts: Pt[]) => {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return acc;
};
const noPonto = (pts: Pt[], acc: number[], s: number): { p: Pt; ang: number } => {
  let i = 1;
  while (i < pts.length - 1 && acc[i] < s) i++;
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
  const seg = acc[i] - acc[i - 1] || 1, t = c01((s - acc[i - 1]) / seg);
  return { p: [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t], ang: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI };
};
/** suaviza uma linha de pontos (Catmull-Rom → mais pontos) */
export const curva = (pts: Pt[], n = 10): Pt[] => {
  if (pts.length < 3) return pts;
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)) as Pt);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
/**
 * Corrente de elos ao longo de `pts` (use `curva(pts)` para ficar redonda). Coordenadas da cena.
 * k 0..1 = quanto da corrente já desceu (cresce a partir do 1º ponto). elo = tamanho do elo (px, padrão 34).
 * quebra 0..1 = posição do elo partido; abre 0..1 = as duas metades se afastam e o elo partido cai.
 * estoura 0..1 = TODOS os elos voam pra longe girando e somem (o "Não." do gancho).
 * brilho 0..1 = aura roxa da maldição por baixo. cor = cor do ferro (dourado quando a corrente é "boa", ex. rastreador).
 */
export const Corrente20: React.FC<{ pts: Pt[]; k?: number; elo?: number; quebra?: number; abre?: number; estoura?: number; brilho?: number; cor?: string; corS?: string; a?: number; seed?: number }> = ({
  pts, k = 1, elo = 34, quebra, abre = 0, estoura = 0, brilho = 0, cor = CORRENTE, corS = CORRENTE_S, a = 0, seed = 1,
}) => {
  const acc = comprimento(pts), tot = acc[acc.length - 1];
  const passo = elo * 0.78;
  const n = Math.max(0, Math.floor((tot * c01(k)) / passo));
  if (n === 0) return null;
  const sq = quebra !== undefined ? quebra * tot : Infinity;
  const els: React.ReactNode[] = [];
  const t = elo * 0.2;
  for (let i = 0; i < n; i++) {
    const s = i * passo + passo / 2;
    let { p: [x, y], ang } = noPonto(pts, acc, s);
    let rot = ang, op = 1;
    // balanço leve
    rot += 3 * Math.sin(a * 3 + i * 0.7) * (1 - estoura);
    if (quebra !== undefined && abre > 0) {
      const lado = s < sq ? -1 : 1;
      const perto = Math.abs(s - sq) < passo * 0.6;
      const rad = (ang * Math.PI) / 180;
      x += lado * abre * 46 * Math.cos(rad);
      y += lado * abre * 46 * Math.sin(rad) + (perto ? abre * abre * 260 : abre * 18 * (s < sq ? 0.3 : 1));
      if (perto) { rot += 160 * abre; op = 1 - c01((abre - 0.6) / 0.4); }
    }
    if (estoura > 0) {
      const vx = (hs(i, seed) - 0.5) * 900, vy = -260 - hs(i, seed + 3) * 520;
      const e = estoura;
      x += vx * e; y += vy * e + 1100 * e * e; rot += (hs(i, seed + 5) - 0.5) * 900 * e;
      op = 1 - c01((e - 0.55) / 0.45);
    }
    if (op <= 0.01) continue;
    const anel = i % 2 === 0;
    els.push(
      <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`} opacity={op}>
        {anel ? (
          <g>
            <ellipse rx={elo * 0.56} ry={elo * 0.34} fill="none" stroke={L} strokeWidth={t + 6} />
            <ellipse rx={elo * 0.56} ry={elo * 0.34} fill="none" stroke={cor} strokeWidth={t} />
            <path d={`M${f1(-elo * 0.36)} ${f1(-elo * 0.24)} q${f1(elo * 0.3)} ${f1(-elo * 0.12)} ${f1(elo * 0.6)} 0`} stroke={CORRENTE_LUZ} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        ) : (
          <g>
            <rect x={-elo * 0.5} y={-t * 0.75} width={elo} height={t * 1.5} rx={t * 0.75} fill={corS} stroke={L} strokeWidth={3.4} />
            <path d={`M${f1(-elo * 0.3)} ${f1(-t * 0.25)} h${f1(elo * 0.6)}`} stroke={CORRENTE_LUZ} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
          </g>
        )}
      </g>,
    );
  }
  const vis = pts.filter((_, i) => acc[i] <= tot * c01(k) + 1);
  return (
    <g>
      {brilho > 0.01 && estoura < 0.5 && vis.length > 1 && (
        <polyline points={vis.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")} fill="none" stroke={BRILHO_MALDICAO} strokeWidth={elo * 1.6} strokeLinecap="round" strokeLinejoin="round" opacity={brilho * (0.4 + 0.12 * Math.sin(a * 5)) * (1 - estoura * 2)} filter="url(#bri2)" />
      )}
      {els}
    </g>
  );
};

/** argola de ferro (grilhão) presa num tornozelo; centro (0,0). fecha 0..1 (aberta → fechada com estalo). */
export const Grilhao20: React.FC<{ fecha?: number; s?: number; brilho?: number; a?: number }> = ({ fecha = 1, s = 1, brilho = 0, a = 0 }) => {
  const k = c01(fecha);
  const ab = (1 - k) * 34;
  return (
    <g transform={`scale(${s})`}>
      {brilho > 0.01 && <ellipse rx={52} ry={26} fill={BRILHO_MALDICAO} opacity={brilho * (0.45 + 0.1 * Math.sin(a * 6))} filter="url(#bri2)" />}
      <g transform={`rotate(${f1(-ab)} -30 0)`}>
        <path d="M-32 -4 C-32 -22 32 -22 32 -4 L32 6 C32 -10 -32 -10 -32 6 Z" fill={CORRENTE_S} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <path d="M-34 -2 C-34 20 34 20 34 -2 L34 10 C34 30 -34 30 -34 10 Z" fill={CORRENTE} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-22 12 q22 8 44 0" stroke={CORRENTE_LUZ} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <circle cx={30} cy={4} r={7} fill={CORRENTE_S} stroke={L} strokeWidth={3} />
    </g>
  );
};

// ================================================================== RETRATO DE PAREDE
/**
 * Quadro de parede com uma ovelha da família (busto). Centro (0,0); w × h por fora da moldura (padrão 180 × 220).
 * assombra 0..1 = o retrato fica roxo e os olhos acendem (maldição). expr = cara da ovelha. oval = moldura oval.
 * garrafa 0..1 = gag do item 1 (uma garrafinha aparece na mão do retratado). rasga 0..1 = a foto rasga ao meio (casamento).
 */
export const Retrato20: React.FC<{ papel: Papel; w?: number; h?: number; assombra?: number; expr?: Ovelha2Props["expr"]; oval?: boolean; garrafa?: number; torto?: number; a?: number; id: string; fundo?: string; extra?: React.ReactNode }> = ({
  papel, w = 180, h = 220, assombra = 0, expr = "feliz", oval, garrafa = 0, torto = 0, a = 0, id, fundo = "#efe2c6", extra,
}) => {
  const iw = w - 34, ih = h - 34;
  const clip = oval ? <ellipse rx={iw / 2} ry={ih / 2} /> : <rect x={-iw / 2} y={-ih / 2} width={iw} height={ih} rx={6} />;
  const s = (ih / 220) * 0.62;
  const sy = ih * 0.62;
  const olhoY = sy - 189 * s, olhoX = 25 * s;
  return (
    <g transform={`rotate(${f1(torto)})`}>
      {/* fio do prego */}
      <path d={`M${-w * 0.28} ${-h / 2 + 6} L0 ${-h / 2 - 34} L${w * 0.28} ${-h / 2 + 6}`} stroke={L} strokeWidth={3} fill="none" />
      <circle cx={0} cy={-h / 2 - 34} r={5} fill="#a58a5e" stroke={L} strokeWidth={2.4} />
      {/* moldura */}
      {oval ? (
        <g><ellipse rx={w / 2} ry={h / 2} fill="#b98a3e" stroke={L} strokeWidth={5} /><ellipse rx={w / 2 - 8} ry={h / 2 - 8} fill="none" stroke="#e3bd6a" strokeWidth={4} /></g>
      ) : (
        <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#9a6a3a" stroke={L} strokeWidth={5} /><rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={5} fill="none" stroke="#c99a5c" strokeWidth={4} /></g>
      )}
      <clipPath id={`${id}rt`}>{clip}</clipPath>
      <g clipPath={`url(#${id}rt)`}>
        <rect x={-w} y={-h} width={w * 2} height={h * 2} fill={fundo} />
        <circle cx={-iw * 0.2} cy={-ih * 0.2} r={iw * 0.5} fill="#fff7e6" opacity={0.35} />
        <g transform={`translate(0 ${f1(sy)}) scale(${f1(s)})`}>
          <OvelhaFam id={`${id}o`} papel={papel} expr={assombra > 0.5 ? "firme" : expr} maoE={[-74, -70]} maoD={garrafa > 0.01 ? [70, -120 - 30 * eo(garrafa)] : [74, -70]}
            objD={garrafa > 0.01 ? <g transform={`scale(${f1(eo(garrafa))}) rotate(-10)`}><path d="M-12 -70 L-12 -40 C-26 -32 -28 -16 -28 0 L-28 40 L28 40 L28 0 C28 -16 26 -32 12 -40 L12 -70 Z" fill="#5f8f4c" stroke={L} strokeWidth={5} strokeLinejoin="round" /><rect x={-20} y={-6} width={40} height={26} fill="#f3e3b3" stroke={L} strokeWidth={3} /></g> : undefined} />
        </g>
        {extra}
        {assombra > 0.01 && (
          <g>
            <rect x={-w} y={-h} width={w * 2} height={h * 2} fill={ROXO_MALDICAO} opacity={0.62 * assombra} />
            {[-1, 1].map((l) => <ellipse key={l} cx={l * olhoX} cy={olhoY} rx={9 * s * 3.6} ry={6 * s * 3.6} fill={BRILHO_MALDICAO} opacity={assombra * (0.75 + 0.25 * Math.sin(a * 7 + l))} filter="url(#bri2)" />)}
            {[-1, 1].map((l) => <circle key={`c${l}`} cx={l * olhoX} cy={olhoY} r={5.5 * s * 2.6} fill="#f2dcff" opacity={assombra} />)}
          </g>
        )}
      </g>
      {/* vidro */}
      <path d={`M${-iw * 0.42} ${-ih * 0.1} L${-iw * 0.1} ${-ih * 0.42}`} stroke="#ffffff" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
    </g>
  );
};

// ================================================================== SALA DA FAMÍLIA
/**
 * Fundo da sala (cena 1080 × 1920): parede com papel listrado, rodapé, chão de taco a partir de `chao`, janela em `janela` [x,y].
 * hora 0 = noite (azul-arroxeado), 0,5 = fim de tarde (laranja), 1 = dia (creme quente). sombrio 0..1 = véu roxo da maldição + cantos escuros.
 * abajur [x,y] opcional = luminária de pé acesa.
 */
export const Sala20: React.FC<{ a: number; hora?: number; sombrio?: number; chao?: number; janela?: Pt | null; abajur?: Pt | null; id?: string }> = ({
  a, hora = 1, sombrio = 0, chao = 1380, janela = [860, 600], abajur = null, id = "s20",
}) => {
  const parede = hora < 0.5 ? mix(NOITE_SALA, PAREDE_TARDE, hora * 2) : mix(PAREDE_TARDE, PAREDE_DIA, (hora - 0.5) * 2);
  const listra = hora < 0.5 ? mix("#3a3158", "#dba57a", hora * 2) : mix("#dba57a", "#e8d1ab", (hora - 0.5) * 2);
  const ceu = hora < 0.5 ? mix("#141a3d", "#f0a36b", hora * 2) : mix("#f0a36b", "#bfe3f2", (hora - 0.5) * 2);
  const piso = hora < 0.5 ? mix("#3d2c2a", "#9a6542", hora * 2) : mix("#9a6542", "#b8814f", (hora - 0.5) * 2);
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill={parede} />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-300 + i * 80} y={-400} width={26} height={chao + 400} fill={listra} opacity={0.55} />)}
      {/* faixa de moldura na parede */}
      <rect x={-400} y={chao - 330} width={1880} height={16} fill={hora < 0.4 ? "#4a3f68" : "#c99a6a"} stroke={L} strokeWidth={3} opacity={0.9} />
      {janela && (
        <g transform={`translate(${janela[0]} ${janela[1]})`}>
          <clipPath id={`${id}jn`}><rect x={-130} y={-170} width={260} height={340} rx={10} /></clipPath>
          <g clipPath={`url(#${id}jn)`}>
            <rect x={-130} y={-170} width={260} height={340} fill={ceu} />
            {hora < 0.3 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-110 + hs(i, 4) * 220} cy={-150 + hs(i, 5) * 200} r={2 + hs(i, 6) * 2.5} fill="#fff6d0" opacity={0.6 + 0.4 * Math.sin(a * 2 + i)} />)}
            {hora < 0.3 && <circle cx={50} cy={-80} r={40} fill="#f7efc9" stroke={L} strokeWidth={3} />}
            {hora >= 0.3 && <circle cx={-30} cy={hora < 0.7 ? 60 : -60} r={46} fill={hora < 0.7 ? "#ffb066" : "#fff1b0"} opacity={0.9} />}
            <path d="M-130 110 C-80 80 -30 100 20 86 C70 72 100 90 130 80 L130 170 L-130 170 Z" fill={hora < 0.3 ? "#0e1330" : hora < 0.7 ? "#a8604a" : "#7fb069"} opacity={0.9} />
          </g>
          <rect x={-130} y={-170} width={260} height={340} rx={10} fill="none" stroke={L} strokeWidth={12} />
          <rect x={-130} y={-170} width={260} height={340} rx={10} fill="none" stroke="#efe2c6" strokeWidth={6} />
          <path d="M0 -170 V170 M-130 0 H130" stroke="#efe2c6" strokeWidth={8} />
          {[-1, 1].map((l) => (
            <path key={l} transform={`scale(${l} 1)`} d={`M-178 -200 C-150 -120 -${f1(172 - 6 * Math.sin(a * 0.8 + l))} 40 -160 210 L-122 210 C-132 60 -132 -80 -114 -200 Z`} fill={hora < 0.3 ? "#5b3f63" : "#b5563f"} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          ))}
          <rect x={-196} y={-214} width={392} height={18} rx={9} fill="#8a5a3a" stroke={L} strokeWidth={4} />
        </g>
      )}
      {/* rodapé e chão de taco */}
      <rect x={-400} y={chao - 26} width={1880} height={30} fill={hora < 0.4 ? "#3b2f4a" : "#8a5a3a"} stroke={L} strokeWidth={4} />
      <rect x={-400} y={chao} width={1880} height={1200} fill={piso} />
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 12 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-300 + c * 140 + (r % 2) * 70} y={chao + 8 + r * 46} width={132} height={40} rx={4} fill="none" stroke={L} strokeWidth={2.4} opacity={0.35} />
      )))}
      <rect x={-400} y={chao} width={1880} height={60} fill="#000" opacity={0.12} />
      {abajur && (
        <g transform={`translate(${abajur[0]} ${abajur[1]})`}>
          <circle cx={0} cy={-250} r={420} fill={`url(#${id}lz)`} opacity={hora < 0.6 ? 0.9 : 0.3} />
          <defs><radialGradient id={`${id}lz`}><stop offset="0" stopColor="#ffd98a" stopOpacity={0.7} /><stop offset="0.5" stopColor="#ffc56a" stopOpacity={0.22} /><stop offset="1" stopColor="#ffc56a" stopOpacity={0} /></radialGradient></defs>
          <path d="M-6 0 L-6 -230 L6 -230 L6 0 Z" fill="#6b4a33" stroke={L} strokeWidth={3} />
          <ellipse cx={0} cy={2} rx={46} ry={12} fill="#6b4a33" stroke={L} strokeWidth={3.4} />
          <path d="M-60 -230 L-38 -320 L38 -320 L60 -230 Z" fill="#f4d58d" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {sombrio > 0.01 && (
        <g>
          <rect x={-400} y={-400} width={1880} height={2720} fill={ROXO_MALDICAO} opacity={0.5 * sombrio} />
          <defs><radialGradient id={`${id}vg`} cx="0.5" cy="0.45" r="0.75"><stop offset="0.45" stopColor="#120c1c" stopOpacity={0} /><stop offset="1" stopColor="#120c1c" stopOpacity={0.85} /></radialGradient></defs>
          <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id}vg)`} opacity={sombrio} />
        </g>
      )}
    </g>
  );
};

/** sofá de 2 lugares, centro dos pés em (0,0), largura w. parte "fundo" = encosto e assento (desenhar ANTES de quem senta); "frente" = braços. */
export const Sofa20: React.FC<{ parte: "fundo" | "frente"; w?: number; cor?: string; corS?: string }> = ({ parte, w = 560, cor = "#9a5b4a", corS = "#7d463a" }) => {
  const h2 = w / 2;
  if (parte === "fundo") return (
    <g>
      <ellipse cx={0} cy={4} rx={h2 + 20} ry={16} fill={L} opacity={0.16} />
      <path d={`M${-h2 + 40} -300 C${-h2 + 40} -340 ${h2 - 40} -340 ${h2 - 40} -300 L${h2 - 30} -120 L${-h2 + 30} -120 Z`} fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M0 -326 L0 -130`} stroke={L} strokeWidth={3} opacity={0.4} />
      <rect x={-h2 + 20} y={-150} width={w - 40} height={110} rx={26} fill={corS} stroke={L} strokeWidth={5} />
      <path d={`M0 -146 L0 -44`} stroke={L} strokeWidth={3} opacity={0.4} />
      {[-1, 1].map((l) => <rect key={l} x={l * (h2 - 60) - 12} y={-42} width={24} height={42} rx={6} fill="#5a3526" stroke={L} strokeWidth={4} />)}
    </g>
  );
  return (
    <g>
      {[-1, 1].map((l) => (
        <path key={l} transform={`scale(${l} 1)`} d={`M${-h2 - 20} -200 C${-h2 - 46} -200 ${-h2 - 50} -160 ${-h2 - 40} -140 L${-h2 - 30} -40 L${-h2 + 40} -40 L${-h2 + 40} -170 C${-h2 + 40} -194 ${-h2 + 10} -204 ${-h2 - 20} -200 Z`} fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      ))}
    </g>
  );
};

// ================================================================== CADEADO
/** cadeado com "?" (o laço "onde essa corrente para"). Centro do corpo em (0,0), ~130 px. abre 0..1 = a alça solta e sobe. */
export const Cadeado20: React.FC<{ abre?: number; cor?: string; texto?: string; a?: number }> = ({ abre = 0, cor = "#c9a24a", texto = "?", a = 0 }) => (
  <g>
    <g transform={`translate(${f1(20 * eo(abre))} ${f1(-36 * eo(abre))}) rotate(${f1(18 * eo(abre))} 36 -40)`}>
      <path d="M-36 -40 L-36 -76 C-36 -120 36 -120 36 -76 L36 -40" fill="none" stroke={L} strokeWidth={24} strokeLinecap="round" />
      <path d="M-36 -40 L-36 -76 C-36 -120 36 -120 36 -76 L36 -40" fill="none" stroke="#9aa0ab" strokeWidth={14} strokeLinecap="round" />
    </g>
    <rect x={-62} y={-48} width={124} height={104} rx={18} fill={cor} stroke={L} strokeWidth={6} />
    <rect x={-50} y={-38} width={100} height={14} rx={7} fill="#ffffff" opacity={0.25} />
    <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill={L} transform={`rotate(${f1(3 * Math.sin(a * 3))})`}>{texto}</text>
  </g>
);

// ================================================================== HUD: rastreador dos 3 elos + cadeado "ONDE PARA ?"
/** quando cada coisa do rastreador acontece (absoluto, s) */
export const RASTRO = {
  aparece: w("H4", "três"),
  ativa: [w("I1a", "Um:"), w("I2a", "Dois:"), w("I3a", "Três:")] as [number, number, number],
  selo: w("H5", "corrente"),
  /** some no "Agora repara onde a corrente parou" (o módulo da marca assume o cadeado grande) */
  some: T.M1 - 0.15,
} as const;
export const ROTULO_RASTRO = ["VERSÍCULO", "HERANÇA", "QUEBRA"];
/** posições do HUD (para quem precisar voar algo até ele) */
export const HUD_POS = { elos: [[120, 300], [270, 300], [420, 300]] as Pt[], cadeado: [672, 300] as Pt } as const;
/**
 * HUD do ep. 20 (fora da câmera, coordenadas 1080 × 1920). Três elos de corrente ligados (x 120 / 270 / 420, y 300) com o número
 * dentro e o rótulo embaixo; o elo do item atual fica dourado e maior; o 3º aparece rachado quando ativa ("QUEBRA").
 * Cadeado "ONDE PARA ?" em (672, 300). `visivel` 0..1: o módulo passa 0 enquanto tiver placa/letreiro grande no topo (y < 420).
 * Fica escondido sozinho no CTA (Q1).
 */
export const Hud20: React.FC<{ a: number; visivel?: number }> = ({ a, visivel = 1 }) => {
  const noCTA = a >= T.Q1 - 0.2 && a < T.I2a - 0.15;
  const v = Math.min(visivel, noCTA ? 0 : 1, 1 - c01((a - RASTRO.some) / 0.25));
  const ap = pk(a, RASTRO.aparece, 0.35);
  if (v <= 0.001 || ap <= 0.001) return null;
  const atual = RASTRO.ativa.reduce((s, t, i) => (a >= t - 0.05 ? i : s), -1);
  const sk = pk(a, RASTRO.selo, 0.4);
  return (
    <g opacity={v}>
      {/* barrinhas entre os elos */}
      {[0, 1].map((i) => {
        const [x0] = HUD_POS.elos[i], [x1] = HUD_POS.elos[i + 1];
        const pop = pk(a, RASTRO.aparece + 0.1 + i * 0.12, 0.3);
        return <rect key={i} x={x0 + 48} y={292} width={(x1 - x0 - 96) * pop} height={16} rx={8} fill={CORRENTE_S} stroke={L} strokeWidth={3.4} />;
      })}
      {[0, 1, 2].map((i) => {
        const [x, y] = HUD_POS.elos[i];
        const ativa = i === atual, passou = atual > i;
        const kAt = c01((a - RASTRO.ativa[i]) / 0.3);
        const pop = pk(a, RASTRO.aparece + i * 0.12, 0.3);
        const s = (0.6 + 0.4 * ap) * (ativa ? 1 + 0.18 * eo(kAt) : 1) * pop;
        const cor = ativa ? DOURADO : passou ? "#b9ad98" : "#8d8698";
        const racha = i === 2 && ativa;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${f1(s)})`}>
            {ativa && <ellipse rx={74} ry={56} fill={DOURADO} opacity={0.3 + 0.1 * Math.sin(a * 4)} filter="url(#bri2)" />}
            <ellipse rx={56} ry={40} fill="none" stroke={L} strokeWidth={26} />
            <ellipse rx={56} ry={40} fill="none" stroke={cor} strokeWidth={16} strokeDasharray={racha ? `150 ${f1(14 + 10 * eo(kAt))} 400` : undefined} />
            <path d="M-34 -30 q30 -12 60 -4" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
            <text x={0} y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill="#ffffff" stroke={L} strokeWidth={8} paintOrder="stroke">{i + 1}</text>
            <text x={0} y={86} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#ffffff" stroke={L} strokeWidth={8} paintOrder="stroke" letterSpacing={1} opacity={atual === -1 || ativa ? 1 : 0.8}>{ROTULO_RASTRO[i]}</text>
            {passou && (
              <g transform="translate(38 -30)">
                <circle r={17} fill="#3f7a3a" stroke={L} strokeWidth={3.4} />
                <path d="M-8 0 L-2 7 L9 -7" fill="none" stroke="#fffaf0" strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        );
      })}
      {sk > 0.001 && (
        <g transform={`translate(${HUD_POS.cadeado[0]} ${HUD_POS.cadeado[1]}) rotate(-6) scale(${f1(sk * 0.62)})`}>
          <circle r={112} fill="#fffaf0" stroke={L} strokeWidth={8} />
          <circle r={96} fill="none" stroke="#c8392b" strokeWidth={5} strokeDasharray="9 8" />
          <g transform="translate(0 4) scale(0.72)"><Cadeado20 a={a} /></g>
          <text x={0} y={156} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#ffffff" stroke={L} strokeWidth={12} paintOrder="stroke" letterSpacing={1}>ONDE PARA</text>
        </g>
      )}
    </g>
  );
};

export { M2 as LA };
export const FioEp20 = Fio;
