// Ep. 19 — ELENCO DO MÓDULO FINAL (marca, objeção, final). Só o cenasFinal.tsx usa. ids SVG com prefixo "fn".
//   FundoPapel19   papel claro creme com brilho quente no centro e raios girando devagar (marca / CONFERE / M5 / O2b).
//   SeloMarca19    o selo "1 MARCA ?" do Hud19 (mesmo desenho, r = 62) que racha (`racha`) e se parte em 5 cacos (`quebra`).
//   CartaSonho19   nuvenzinha dourada com o sonho de José (pirâmides do Egito) ou o bilhete da mulher de Pilatos.
//   Visto19 / XVermelho19 / Corda19 / Lupa19 / Coracao19   peças de ação.
//   Escrita19      3 linhas de "texto" desenhado (mesmo padrão sempre: a nuvem e a página ficam IGUAIS).
//   OvelhaVelha19  Ovelha2 com barba branca, gorro de dormir colorido e óculos (opcional) — os "velhos" de At 2:17.
//   Sofa19 / Mesa19 / CelularF19 / IconeMsg19 (ícone verde GENÉRICO, sem logo) / IconeBiblia19 (ícone do app).
import React from "react";
import { Easing } from "remotion";
import { L, FONTE, DOURADO } from "./comum";
import { NuvemSonho19, mix } from "./elenco19";
import { Massa } from "../../estilo/v2/cenario2";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Fio } from "../../estilo/v2/base";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
export const VERM19 = "#c8392b";
export type Pt2 = [number, number];

// ================================================================== FUNDO DE PAPEL
export const FundoPapel19: React.FC<{ a: number; cx?: number; cy?: number; quente?: number }> = ({ a, cx = 540, cy = 960, quente = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={mix("#f6edd8", "#f7dcc0", quente)} />
    <ellipse cx={cx} cy={cy} rx={560} ry={720} fill={mix("#fbe6b8", "#ffd3a2", quente)} opacity={0.75} filter="url(#nev2)" />
    <g transform={`translate(${cx} ${cy}) rotate(${f1(a * 3)})`} opacity={0.2}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M0 -20 L1500 -140 L1500 140 L0 20 Z" fill="#fff8e6" />)}
    </g>
    {Array.from({ length: 17 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
      <circle key={`${r}-${c}`} cx={40 + c * 120 + (r % 2) * 60} cy={40 + r * 120} r={3} fill="#d9c7a3" opacity={0.5} />
    )))}
  </g>
);

// ================================================================== SELO "1 MARCA ?" (igual ao do Hud19)
const SeloDesenho: React.FC<{ q?: number }> = ({ q = 0 }) => (
  <g>
    <circle r={62} fill="#fffaf0" stroke={L} strokeWidth={6} />
    <circle r={50} fill="none" stroke={VERM19} strokeWidth={4} strokeDasharray="7 6" />
    <text x={0} y={-6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={VERM19}>1 MARCA</text>
    <g transform={`translate(0 20) rotate(${f1(q)}) translate(0 -20)`}>
      <text x={0} y={32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={L}>?</text>
    </g>
  </g>
);
const RACHAS = ["M6 -8 L22 -30 L16 -44 L30 -62", "M6 -8 L-18 -22 L-30 -16 L-62 -28", "M6 -8 L-4 18 L8 34 L-6 62", "M6 -8 L34 4 L44 22 L62 18", "M-18 -22 L-26 -48"];
/** selo centrado na origem (r = 62). `q` = graus do "?" balançando; `racha` 0..1 = rachaduras; `quebra` 0..1 = cacos voando. */
export const SeloMarca19: React.FC<{ q?: number; racha?: number; quebra?: number; id: string }> = ({ q = 0, racha = 0, quebra = 0, id }) => {
  if (quebra <= 0.001) {
    return (
      <g>
        <circle r={64} cx={7} cy={10} fill={L} opacity={0.16} />
        <SeloDesenho q={q} />
        {racha > 0.001 && RACHAS.map((d, i) => {
          const k = c01(racha * 1.7 - i * 0.18);
          return k > 0.001 ? <path key={i} d={d} fill="none" stroke={L} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray="100" strokeDashoffset={f1(100 * (1 - k))} /> : null;
        })}
      </g>
    );
  }
  const n = 5, k = eo(quebra);
  return (
    <g opacity={1 - c01((quebra - 0.45) / 0.55)}>
      {Array.from({ length: n }, (_, i) => {
        const a0 = (i / n) * Math.PI * 2 - 0.4, a1 = ((i + 1) / n) * Math.PI * 2 - 0.4, am = (a0 + a1) / 2;
        const R = 92;
        const d = `M6 -8 L${f1(Math.cos(a0) * R)} ${f1(Math.sin(a0) * R)} L${f1(Math.cos(am) * R * 1.25)} ${f1(Math.sin(am) * R * 1.25)} L${f1(Math.cos(a1) * R)} ${f1(Math.sin(a1) * R)} Z`;
        const dx = Math.cos(am) * 95 * k, dy = Math.sin(am) * 95 * k + 60 * k * k;
        return (
          <g key={i} transform={`translate(${f1(dx)} ${f1(dy)}) rotate(${f1((i % 2 ? 1 : -1) * 40 * k)})`}>
            <clipPath id={`${id}w${i}`}><path d={d} /></clipPath>
            <g clipPath={`url(#${id}w${i})`}><SeloDesenho q={q} /></g>
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== CARTINHAS DE SONHO (nuvenzinhas douradas)
const Estrela4: React.FC<{ x: number; y: number; r: number; cor?: string }> = ({ x, y, r, cor = "#fff7d8" }) => (
  <path d={`M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`} fill={cor} stroke={L} strokeWidth={3} strokeLinejoin="round" />
);
/** sonho de José: as pirâmides do Egito + a estrela da noite da fuga */
export const IconeEgito: React.FC = () => (
  <g>
    <path d="M-96 44 C-40 36 40 38 96 44 L96 80 L-96 80 Z" fill="#e0b56c" />
    <path d="M-74 44 L-22 -40 L30 44 Z" fill="#edcb85" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-22 -40 L30 44 L6 44 Z" fill="#c99a52" />
    <path d="M14 44 L48 -6 L82 44 Z" fill="#edcb85" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M48 -6 L82 44 L66 44 Z" fill="#c99a52" />
    <path d="M-96 44 H96" stroke={L} strokeWidth={4.5} strokeLinecap="round" />
    <Estrela4 x={56} y={-48} r={16} />
  </g>
);
/** o recado da mulher de Pilatos: bilhete com lacre vermelho */
export const IconeBilhete: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-62} y={-44} width={124} height={88} rx={6} fill="#fbf3dd" stroke={L} strokeWidth={4.5} />
    <path d="M-62 -44 L0 0 L62 -44" fill="none" stroke={L} strokeWidth={3} opacity={0.35} />
    <path d="M-42 6 H34 M-42 22 H20" stroke={L} strokeWidth={4} opacity={0.45} strokeLinecap="round" />
    <circle cx={40} cy={30} r={15} fill={VERM19} stroke={L} strokeWidth={3.4} />
  </g>
);
export const CartaSonho19: React.FC<{ tipo: "jose" | "pilatos"; id: string; brilho?: number }> = ({ tipo, id, brilho = 0 }) => (
  <g>
    {brilho > 0.01 && <ellipse rx={190} ry={140} fill="#ffe39a" opacity={0.7 * brilho} filter="url(#nev2)" />}
    <NuvemSonho19 x={0} y={0} rx={135} ry={95} cor="#fff3cc" tom={DOURADO} id={id}>
      <rect x={-200} y={-150} width={400} height={300} fill="#fff3cc" />
      <g transform="translate(0 -4) scale(0.9)">{tipo === "jose" ? <IconeEgito /> : <IconeBilhete />}</g>
    </NuvemSonho19>
  </g>
);

// ================================================================== MARCAS DE AÇÃO
/** visto verde que pipoca e se desenha. k 0..1 */
export const Visto19: React.FC<{ k: number; r?: number }> = ({ k, r = 34 }) => {
  if (k <= 0.001) return null;
  const s = Easing.out(Easing.back(2.2))(c01(k * 1.6));
  const kk = c01(k * 1.4 - 0.2);
  return (
    <g transform={`scale(${f1(s)})`}>
      <circle r={r} fill="#3f8a46" stroke={L} strokeWidth={Math.max(4, r * 0.1)} />
      {kk > 0.001 && <path d={`M${f1(-r * 0.45)} ${f1(r * 0.02)} L${f1(-r * 0.1)} ${f1(r * 0.36)} L${f1(r * 0.48)} ${f1(-r * 0.36)}`} fill="none" stroke="#fffaf0" strokeWidth={r * 0.22}
        strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray="100" strokeDashoffset={f1(100 * (1 - kk))} />}
    </g>
  );
};
/** X vermelho de pincel (2 traços). k 0..1 */
export const XVermelho19: React.FC<{ k: number; r?: number }> = ({ k, r = 130 }) => {
  if (k <= 0.001) return null;
  const tr = (d: string, kk: number) => kk <= 0.001 ? null : (
    <g>
      <path d={d} stroke={L} strokeWidth={r * 0.36} strokeLinecap="round" fill="none" pathLength={100} strokeDasharray="100" strokeDashoffset={f1(100 * (1 - kk))} />
      <path d={d} stroke={VERM19} strokeWidth={r * 0.25} strokeLinecap="round" fill="none" pathLength={100} strokeDasharray="100" strokeDashoffset={f1(100 * (1 - kk))} />
    </g>
  );
  return (
    <g>
      {tr(`M${-r} ${-r} Q${-r * 0.1} ${-r * 0.1} ${r} ${r}`, c01(k * 2))}
      {tr(`M${r} ${-r * 1.05} Q${r * 0.05} ${r * 0.1} ${-r * 1.02} ${r}`, c01(k * 2 - 1))}
    </g>
  );
};
/** corda de (x0,y0) até (x1,y1), revelada até `k`, com barriga `sag` (px). */
export const Corda19: React.FC<{ x0: number; y0: number; x1: number; y1: number; k?: number; sag?: number; op?: number }> = ({ x0, y0, x1, y1, k = 1, sag = 60, op = 1 }) => {
  if (k <= 0.001 || op <= 0.001) return null;
  const xe = x0 + (x1 - x0) * k, ye = y0 + (y1 - y0) * k;
  const d = `M${f1(x0)} ${f1(y0)} Q${f1((x0 + xe) / 2)} ${f1((y0 + ye) / 2 + sag * k)} ${f1(xe)} ${f1(ye)}`;
  return (
    <g opacity={op} fill="none" strokeLinecap="round">
      <path d={d} stroke={L} strokeWidth={17} />
      <path d={d} stroke="#d2ad72" strokeWidth={10} />
      <path d={d} stroke="#9c7440" strokeWidth={10} strokeDasharray="4 12" />
    </g>
  );
};
/** lupa: cabo em `h` (mão), lente em `c`, raio r */
export const Lupa19: React.FC<{ h: Pt2; c: Pt2; r?: number }> = ({ h, c, r = 62 }) => {
  const ang = Math.atan2(c[1] - h[1], c[0] - h[0]);
  const ex = c[0] - Math.cos(ang) * r, ey = c[1] - Math.sin(ang) * r;
  const d = `M${f1(h[0])} ${f1(h[1])} L${f1(ex)} ${f1(ey)}`;
  return (
    <g>
      <path d={d} stroke={L} strokeWidth={30} strokeLinecap="round" />
      <path d={d} stroke="#8a5631" strokeWidth={18} strokeLinecap="round" />
      <circle cx={c[0]} cy={c[1]} r={r} fill="#e4f2f4" fillOpacity={0.4} stroke={L} strokeWidth={18} />
      <circle cx={c[0]} cy={c[1]} r={r} fill="none" stroke="#d9a441" strokeWidth={9} />
      <path d={`M${f1(c[0] - r * 0.55)} ${f1(c[1] - r * 0.2)} q${f1(r * 0.15)} ${f1(-r * 0.35)} ${f1(r * 0.5)} ${f1(-r * 0.42)}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} />
    </g>
  );
};
/** coração apertado (aperta 0..1) */
export const Coracao19: React.FC<{ aperta: number }> = ({ aperta }) => (
  <g>
    <g transform={`scale(${f1(1 - 0.24 * aperta)} ${f1(1 + 0.12 * aperta)})`}>
      <path d="M0 22 C-34 0 -40 -26 -22 -34 C-10 -40 0 -30 0 -22 C0 -30 10 -40 22 -34 C40 -26 34 0 0 22 Z" fill="#e05a5a" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M-22 -22 q6 -6 12 -2" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
    {aperta > 0.15 && <g opacity={aperta}><Fio d="M-46 -20 l-12 -4 M-46 0 l-14 0 M46 -20 l12 -4 M46 0 l14 0" sw={3.6} op={1} cor={L} /></g>}
  </g>
);

// ================================================================== ESCRITA (linhas de texto desenhado, sempre o mesmo padrão)
const PADRAO = [[54, 80, 36, 60], [70, 44, 92], [40, 66, 58, 34]];
/** 3 linhas de "palavras" centradas na origem, largura ≈ `larg`. k = escreve (0..1); brilho = sublinhado dourado linha a linha. */
export const Escrita19: React.FC<{ larg?: number; esp?: number; k?: number; brilho?: number; sw?: number }> = ({ larg = 160, esp = 34, k = 1, brilho = 0, sw = 7 }) => (
  <g>
    {PADRAO.map((ws, i) => {
      const gap = 14, tot = ws.reduce((s, x) => s + x, 0) + gap * (ws.length - 1), sc = larg / tot;
      const y = (i - 1) * esp;
      let x = -larg / 2;
      const kb = c01(brilho * 3 - i);
      return (
        <g key={i}>
          {kb > 0.001 && <rect x={-larg / 2 - 8} y={y - esp * 0.32} width={(larg + 16) * kb} height={esp * 0.64} rx={esp * 0.3} fill={DOURADO} opacity={0.55} />}
          {ws.map((wd, j) => {
            const ww = wd * sc, x0 = x;
            x += ww + gap * sc;
            const ord = (PADRAO.slice(0, i).reduce((s, l) => s + l.length, 0) + j) / 11;
            const op = c01((k - ord) * 8);
            return op > 0.001 ? <path key={j} d={`M${f1(x0)} ${f1(y)} q${f1(ww / 4)} -5 ${f1(ww / 2)} 0 t${f1(ww / 2)} 0`} stroke={L} strokeWidth={sw} fill="none" strokeLinecap="round" opacity={op} /> : null;
          })}
        </g>
      );
    })}
  </g>
);

// ================================================================== OVELHA VELHA (barba branca + gorro colorido)
const GorroCor: React.FC<{ cor: string; listra: string }> = ({ cor, listra }) => (
  <g>
    <path d="M-62 -236 C-66 -282 -30 -312 10 -308 C40 -306 62 -290 70 -262 C76 -244 72 -234 66 -228 C30 -244 -30 -244 -62 -236 Z" fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M30 -304 C70 -316 110 -300 128 -262 C134 -246 128 -236 118 -238 C104 -262 84 -276 58 -280 Z" fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M60 -296 q30 -4 52 22" stroke={listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
    <circle cx={124} cy={-232} r={17} fill="#fffaf0" stroke={L} strokeWidth={4} />
    <path d="M-24 -300 q10 -6 22 -6 M-40 -282 q8 -8 18 -10" stroke={listra} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M-68 -244 C-30 -258 30 -258 72 -240 L70 -222 C30 -240 -30 -240 -66 -226 Z" fill={listra} stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);
export const OvelhaVelha19: React.FC<Ovelha2Props & { gorroCor?: string; listra?: string; oculos?: boolean }> = ({ gorroCor = "#c25a4a", listra = "#fbe3d0", oculos, objFrente, ...p }) => {
  const oy = p.sentada ? 18 : 0;
  return (
    <Ovelha2
      {...p}
      objFrente={
        <>
          <g transform={`translate(0 ${oy})`}>
            <GorroCor cor={gorroCor} listra={listra} />
            {/* barba branca: uma forma só, por baixo do nariz */}
            <path d="M-48 -171 C-54 -138 -34 -98 0 -82 C34 -98 54 -138 48 -171 C36 -162 20 -165 9 -171 C4 -167 -4 -167 -9 -171 C-20 -165 -36 -162 -48 -171 Z" fill="#ffffff" stroke={L} strokeWidth={4} strokeLinejoin="round" />
            <Fio d="M-26 -128 q7 9 15 4 M8 -118 q8 7 17 -2 M-6 -100 q6 5 12 0" sw={2.6} op={0.55} cor={L} />
            <Fio d="M-8 -160 q4 5 8 0 q4 5 8 0" sw={3} op={1} cor={L} />
            {oculos && (
              <g fill="none" stroke={L} strokeWidth={3.4}>
                <circle cx={-25} cy={-188} r={15} fill="#e4f2f4" fillOpacity={0.35} />
                <circle cx={25} cy={-188} r={15} fill="#e4f2f4" fillOpacity={0.35} />
                <path d="M-10 -190 q10 -6 20 0" />
              </g>
            )}
          </g>
          {objFrente}
        </>
      }
    />
  );
};

// ================================================================== MÓVEIS
/** sofá comprido (x0..x1), y = chão */
export const Sofa19: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
  const w = x1 - x0;
  return (
    <g>
      <ellipse cx={(x0 + x1) / 2} cy={y + 6} rx={w / 2 + 70} ry={18} fill={L} opacity={0.18} />
      <rect x={x0} y={y - 330} width={w} height={250} rx={44} fill="#7d5a8a" stroke={L} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={x0 + 22 + i * ((w - 44) / 3)} y={y - 310} width={(w - 44) / 3 - 10} height={200} rx={34} fill="#8f6b9c" stroke={L} strokeWidth={4} />)}
      <rect x={x0 - 10} y={y - 130} width={w + 20} height={100} rx={26} fill="#9a77a8" stroke={L} strokeWidth={6} />
      {[-1, 1].map((l) => <rect key={l} x={l < 0 ? x0 - 66 : x1 - 4} y={y - 230} width={70} height={210} rx={30} fill="#7d5a8a" stroke={L} strokeWidth={6} />)}
      {[x0 + 20, x1 - 40].map((x, i) => <rect key={i} x={x} y={y - 30} width={20} height={30} rx={4} fill="#5e3220" stroke={L} strokeWidth={4} />)}
    </g>
  );
};
/** mesa: tampo de x0 a x1 com a borda de cima em y */
export const Mesa19: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g>
    {[x0 + 40, x1 - 80].map((x, i) => <rect key={i} x={x} y={y + 30} width={40} height={520} fill="#93603f" stroke={L} strokeWidth={5} />)}
    <rect x={x0 + 20} y={y + 30} width={x1 - x0 - 40} height={54} fill="#a87452" stroke={L} strokeWidth={5} />
    <rect x={x0} y={y} width={x1 - x0} height={36} rx={10} fill="#b98560" stroke={L} strokeWidth={6} />
    <Fio d={`M${x0 + 30} ${y + 12} H${x1 - 120}`} sw={3} op={0.35} cor="#fff3d8" />
  </g>
);

// ================================================================== CELULAR + ÍCONES
/** celular de frente centrado na origem; `children` = tela (mesma origem), recortada */
export const CelularF19: React.FC<{ w: number; h: number; id: string; children?: React.ReactNode }> = ({ w, h, id, children }) => {
  const b = w * 0.05, r = w * 0.13;
  return (
    <g>
      <rect x={-w / 2 + 14} y={-h / 2 + 20} width={w} height={h} rx={r} fill="#0d0f20" opacity={0.3} />
      <rect x={-w / 2 - 6} y={-h * 0.2} width={10} height={90} rx={4} fill="#2e2230" stroke={L} strokeWidth={3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2e2230" stroke={L} strokeWidth={6} />
      <clipPath id={`${id}cp`}><rect x={-w / 2 + b} y={-h / 2 + b} width={w - 2 * b} height={h - 2 * b} rx={r - b} /></clipPath>
      <g clipPath={`url(#${id}cp)`}>{children}</g>
      <rect x={-w * 0.12} y={-h / 2 + b + 8} width={w * 0.24} height={w * 0.065} rx={w * 0.032} fill="#2e2230" />
    </g>
  );
};
/** ícone verde GENÉRICO de mensagens (balão quadrado com 3 pontinhos — NÃO é o logo do WhatsApp). 130 × 130 centrado. */
export const IconeMsg19: React.FC<{ badge?: string; cinza?: number }> = ({ badge, cinza = 0 }) => (
  <g>
    <rect x={-65} y={-65} width={130} height={130} rx={30} fill={mix("#43c260", "#8d9a90", cinza)} stroke={L} strokeWidth={5} />
    <path d="M-40 -32 H40 Q50 -32 50 -22 V16 Q50 26 40 26 H-4 L-26 46 L-22 26 H-40 Q-50 26 -50 16 V-22 Q-50 -32 -40 -32 Z" fill="#fff" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    {[-22, 0, 22].map((x) => <circle key={x} cx={x} cy={-3} r={7} fill={mix("#43c260", "#8d9a90", cinza)} />)}
    {badge && (
      <g transform="translate(56 -56)" opacity={1 - cinza}>
        <circle r={28} fill="#e8412f" stroke={L} strokeWidth={4} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill="#fff">{badge}</text>
      </g>
    )}
  </g>
);
/** ícone do app Bíblia Contada (quadrado preto com a Bíblia aberta em branco, como no print). 130 × 130 centrado. */
export const IconeBiblia19: React.FC = () => (
  <g>
    <rect x={-65} y={-65} width={130} height={130} rx={30} fill="#17151a" stroke={L} strokeWidth={5} />
    <g fill="none" stroke="#fff" strokeWidth={6.5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 -22 C-14 -32 -34 -32 -46 -26 V28 C-34 22 -14 22 0 32 Z" />
      <path d="M0 -22 C14 -32 34 -32 46 -26 V28 C34 22 14 22 0 32 Z" />
    </g>
  </g>
);
/** wallpaper escuro da tela do celular de madrugada, com hora */
export const TelaNoite19: React.FC<{ w: number; h: number; hora?: string }> = ({ w, h, hora = "3:12" }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#232a55" />
    <ellipse cx={0} cy={h * 0.32} rx={w * 0.9} ry={h * 0.3} fill="#3a3f78" opacity={0.6} />
    {[[-120, -300], [140, -340], [90, -180], [-150, -150], [30, 260], [-100, 330], [150, 300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#fdf3cf" opacity={0.7} />)}
    <text x={0} y={-h / 2 + 200} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill="#ffffff">{hora}</text>
  </g>
);

/** nuvenzinha de "z" de quem dorme */
export const Zs19: React.FC<{ a: number; x: number; y: number; s?: number; op?: number }> = ({ a, x, y, s = 1, op = 1 }) => (
  <g fill="#e9e3ff" stroke={L} strokeWidth={3} fontFamily={FONTE.titulo} opacity={op} paintOrder="stroke">
    {[0, 1, 2].map((i) => {
      const t = (((a * 0.6 + i / 3) % 1) + 1) % 1;
      return <text key={i} x={f1(x + 50 * t * s + i * 4)} y={f1(y - 130 * t * s)} opacity={Math.sin(t * Math.PI)} fontSize={(34 + 12 * i) * s}>z</text>;
    })}
  </g>
);

export { Massa };
