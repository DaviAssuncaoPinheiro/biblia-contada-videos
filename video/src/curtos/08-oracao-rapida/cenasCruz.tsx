// Curto 08 — MÓDULO CRUZ (item 3, Lc 23:39-43): E1 ("Três: Jesus, lembra-te de mim. Um ladrão, na cruz, nos últimos minutos de vida.")
// · E2 ("E Jesus respondeu: hoje mesmo você vai estar comigo no paraíso."). Faixa: T.E1 − 0,17 até T.O1 − 0,17. ids SVG com prefixo "x8".
// Tudo ancorado na fala (w/T/TF). RITMO CALMO: 5 planos, 1–2 coisas animando por vez, letreiro um por vez.
// BOM GOSTO: nada de sangue, feridas ou pregos — braços abertos, rostos serenos/cansados, luz dourada.
// O único "golpe" é o PARAÍSO: clarão dourado suave + o jardim abrindo (sem tremor).
//   x1  "Três:"  carimbo "3" cai e voa pro slot 3 do rastreador. Colina ao entardecer em contraluz: 3 cruzes em silhueta,
//       a do centro com aro dourado; o sol baixo atrás dela, céu laranja escurecendo, pássaros.
//   x2  "Jesus, lembra-te de mim."  plano médio: Jesus na cruz do centro (aura dourada suave, olhos fechados) e o LADRÃO na da
//       direita (barba curta, cabelo desgrenhado) vira a cabeça pra Jesus e fala. Balão JESUS, / LEMBRA-TE DE MIM + cronômetro de
//       bolso dourado dando 1 volta ("2 s"). Etiqueta LC 23:42.
//   x3  "Um ladrão, na cruz, nos últimos minutos de vida."  close do ladrão cansado (pálpebras pesadas), o sol afunda no horizonte,
//       a ampulheta ao lado escorre os últimos grãos. Letreiro ÚLTIMOS MINUTOS / DE VIDA.
//   x4  "E Jesus respondeu: hoje mesmo"  close suave de Jesus: levanta a cabeça, vira o rosto pro ladrão e abre os olhos (olhar doce),
//       fala. Letreiro HOJE MESMO entra em "hoje".
//   x5  "você vai estar comigo no paraíso."  o ladrão (medo → paz). Em "comigo" uma luz acende atrás dele; em "paraíso" (HIT suave)
//       o disco dourado abre com o jardim (árvores, flores, riacho, luz), clarão dourado; ele fecha os olhos sorrindo, a ampulheta
//       para e brilha. Letreiro … NO PARAÍSO, etiqueta LC 23:43. Fica resolvido para o corte seco.
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, L, JESUS2 } from "./comum";
import type { Plano, Pt } from "./comum";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Nuvem2, Morro2, Tufos, Passaros2 } from "../../estilo/v2/cenario2";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Cintila, Glow } from "./elenco";
import { Cruz, Ladrao, Ampulheta, CronometroBolso, Paraiso } from "./elenco_cruz";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - io(c01((a - t) / d));
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO; aqui INICIO = 0) */
const fr = (t: number) => q(t + INICIO);
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixCor = (c1: string, c2: string, t: number) => {
  const [r1, g1, b1] = hex(c1), [r2, g2, b2] = hex(c2);
  const h = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  return `#${h(mix(r1, r2, t))}${h(mix(g1, g2, t))}${h(mix(b1, b2, t))}`;
};

// ------------------------------------------------------------------ marcas na fala
const X = {
  tres: w("E1", "Três"), jesus: w("E1", "Jesus"), lembra: w("E1", "lembra-te"), de: w("E1", "de"), mim: w("E1", "mim"),
  um: w("E1", "Um"), ladrao: w("E1", "ladrão"), na: w("E1", "na"), cruz: w("E1", "cruz"),
  nos: w("E1", "nos"), ultimos: w("E1", "últimos"), minutos: w("E1", "minutos"), de2: w("E1", "de", 2), vida: w("E1", "vida"),
};
const Y = {
  e: w("E2", "E"), jesus: w("E2", "Jesus"), respondeu: w("E2", "respondeu"), hoje: w("E2", "hoje"), mesmo: w("E2", "mesmo"),
  voce: w("E2", "você"), vai: w("E2", "vai"), estar: w("E2", "estar"), comigo: w("E2", "comigo"), no: w("E2", "no"), paraiso: w("E2", "paraíso"),
};
// inícios dos planos
const S1 = T.E1 - 0.17, S2 = X.jesus - 0.06, S3 = X.um - 0.06, S4 = T.E2 - 0.06, S5 = Y.voce - 0.08;
const FIM = T.O1 - 0.17;
/** o "golpe" suave do módulo */
const HIT = Y.paraiso;
/** o entardecer avança ao longo do módulo (0 → 1) */
const tarde = (a: number) => ir(a, S1, FIM, 0, 1, lin);

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (visual dos curtos 06/07; ícones do curto 08)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO = 0.5, CHEGA = 0.78; // o carimbo "3" fica VOO s e chega ao rastreador em CHEGA s
const ACENDE3 = X.tres + CHEGA;

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);

/** ícones dos slots: 0 = mãozinha saindo da água · 1 = cabeça baixa · 2 = cruz */
const IconeSlot: React.FC<{ i: number; cor: string }> = ({ i, cor }) => (
  <g stroke={cor} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {i === 0 && (
      <g>
        {[-7, -2.3, 2.4, 7].map((x, j) => <path key={j} d={`M${x} -2 L${x} ${[-14, -18, -17, -12][j]}`} strokeWidth={4.4} />)}
        <path d="M-9 -2 L-14 -9" strokeWidth={4.4} />
        <rect x={-9.5} y={-5} width={19} height={14} rx={6} fill={cor} strokeWidth={0} />
        <path d="M-19 11 q4.75 -5 9.5 0 q4.75 5 9.5 0 q4.75 -5 9.5 0 q4.75 5 9.5 0" strokeWidth={4} />
      </g>
    )}
    {i === 1 && (
      <g>
        <path d="M-17 17 C-16 3 16 3 17 17" strokeWidth={4.6} />
        <circle cx={5} cy={-5} r={9.5} fill={cor} strokeWidth={0} />
        <path d="M-14 -14 L-8 -9" strokeWidth={3} opacity={0.8} />
      </g>
    )}
    {i === 2 && <path d="M0 -19 L0 19 M-12 -7 L12 -7" strokeWidth={6} />}
  </g>
);

const Rastreador: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(195 330) rotate(-2) translate(-195 -330)" filter="url(#tintaFixa)">
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
    <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
    {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
    {SLOT_X.map((x, i) => {
      const feito = i < 2;
      const ativo = i === 2 && a >= ACENDE3;
      // o "3" balança esperando até o carimbo chegar
      const espera = i === 2 && !ativo ? Math.sin(a * 7) * 7 : 0;
      const pop = ativo ? 0.6 + 0.4 * pk(a, ACENDE3, 0.4) : 1;
      const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
      const fundo = feito ? VERDE : ativo ? VERM : "#e6d7b8";
      const corI = feito || ativo ? "#fffaf0" : "#a8977a";
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          <IconeSlot i={i} cor={corI} />
          {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
        </g>
      );
    })}
  </g>
);

/** carimbo grande "3": cai, amassa e assenta em X.tres; em +VOO voa pro slot 3 do rastreador */
const Carimbo3: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = X.tres;
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[2], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 110;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.9} />
      <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
      <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
      <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={VERM}>3</text>
      {[0, 1, 2, 3, 4].map((i) => {
        const g = -Math.PI / 2 + (i - 2) * 0.42;
        return <g key={i} transform={`translate(${f1(Math.cos(g) * (r - 11))} ${f1(Math.sin(g) * (r - 11))})`}><Cintila r={9} cor={VERM} /></g>;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ letreiro de papel (cada parte pode entrar depois: `on`; `ps` = pulo de destaque por linha)
type Parte = { t: string; cor?: string; on?: boolean };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; ps?: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, ps = [], rot = -2, sq = [1, 1] }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0 * sq[0])} ${f1(k0 * sq[1])})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={TINTA} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
      {linhas.map((l, i) => {
        const k = (ks[i] ?? 0) * (1 + (ps[i] ?? 0));
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${k.toFixed(3)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA} opacity={p.on === false ? 0 : 1}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};
const OURO_TXT = "#c47f12";

/** balão de fala liso, duas linhas (centro na origem; cauda até `cauda`) */
const BalaoFala: React.FC<{ l1: string; l2: string; k2: number; w: number; h: number; tam: number; cauda: Pt }> = ({ l1, l2, k2, w: bw, h: bh, tam, cauda }) => {
  const bx = cauda[0] > 0 ? bw * 0.18 : -bw * 0.18;
  return (
    <g strokeLinejoin="round">
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.42} fill={TINTA} opacity={0.2} transform="translate(9 12)" />
      <path d={`M${f1(bx - 34)} ${f1(bh / 2 - 8)} L${cauda[0]} ${cauda[1]} L${f1(bx + 30)} ${f1(bh / 2 - 8)} Z`} fill="#fffaf0" stroke={L} strokeWidth={6} />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.42} fill="#fffaf0" stroke={L} strokeWidth={6} />
      <path d={`M${f1(bx - 28)} ${f1(bh / 2 - 3)} L${f1(bx + 24)} ${f1(bh / 2 - 3)}`} stroke="#fffaf0" strokeWidth={10} />
      <text y={f1(-bh * 0.1)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={TINTA} letterSpacing={2}>{l1}</text>
      {k2 > 0.001 && (
        <g transform={`translate(0 ${f1(bh * 0.28)}) scale(${f1(k2)})`}>
          <text y={f1(tam * 0.1)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VERM} letterSpacing={2}>{l2}</text>
        </g>
      )}
    </g>
  );
};

// ================================================================== CENÁRIO COMUM: céu do entardecer
/** céu laranja que escurece com `p` (0 → 1); sol em (sx, sy); raios girando devagar */
const CeuTarde: React.FC<{ id: string; a: number; p: number; sol: Pt; solR?: number; raios?: number }> = ({ id, a, p, sol, solR = 120, raios = 1 }) => {
  const c0 = mixCor("#c97a68", "#5a4270", p), c1 = mixCor("#eda05f", "#c06a60", p), c2 = mixCor("#f8c27a", "#ea9262", p), c3 = mixCor("#fde3a8", "#f6bd7e", p);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-200} x2={0} y2={1500} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor={c0} /><stop offset={0.35} stopColor={c1} /><stop offset={0.68} stopColor={c2} /><stop offset={1} stopColor={c3} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}ceu)`} />
      {raios > 0 && (
        <g opacity={f1((0.16 - 0.08 * p) * raios)}>
          {Array.from({ length: 16 }, (_, i) => {
            const g = ((i / 16) * 360 + a * 2.2) * (Math.PI / 180), d = 0.05;
            return <path key={i} d={`M${sol[0]} ${sol[1]} L${f1(sol[0] + Math.cos(g - d) * 1800)} ${f1(sol[1] + Math.sin(g - d) * 1800)} L${f1(sol[0] + Math.cos(g + d) * 1800)} ${f1(sol[1] + Math.sin(g + d) * 1800)} Z`} fill="#fff4cf" />;
          })}
        </g>
      )}
      <Glow id={`${id}solG`} cx={sol[0]} cy={sol[1]} rx={solR * 4.2} ry={solR * 4.2} cor={mixCor("#fff0bd", "#ffc98a", p)} op={0.85} miolo={0.25} />
      <circle cx={sol[0]} cy={sol[1]} r={solR} fill={mixCor("#fff2c6", "#ffd9a0", p)} stroke={mixCor("#f3c77a", "#e89a5a", p)} strokeWidth={5} />
    </g>
  );
};
/** nuvens finas e pássaros atravessando (o que mexe no céu) */
const CeuVivo: React.FC<{ a: number; t0: number; p: number; ys?: [number, number, number] }> = ({ a, t0, p, ys = [520, 400, 820] }) => {
  const u = a - t0;
  const nc = mixCor("#fbd6a8", "#d99088", p), nl = mixCor("#b9735a", "#7a4a5a", p);
  return (
    <g>
      <Nuvem2 x={160 + u * 16} y={ys[0]} s={1.25} cor={nc} linha={nl} sw={3} op={0.85} />
      <Nuvem2 x={940 - u * 12} y={ys[1]} s={1.0} cor={nc} linha={nl} sw={3} op={0.8} espelha />
      <Nuvem2 x={820 - u * 9} y={ys[2]} s={0.7} cor={nc} linha={nl} sw={3} op={0.7} />
      <g transform={`translate(${f1(u * 30)} ${f1(-u * 4)})`}><Passaros2 pts={[[120, ys[0] + 150, 1.1], [176, ys[0] + 126, 0.8], [212, ys[0] + 166, 0.7]]} cor="#6b4434" /></g>
    </g>
  );
};
/** véu do entardecer sobre o cenário (escurece e esfria com p) */
const Veu: React.FC<{ p: number; k?: number }> = ({ p, k = 1 }) => (
  <rect x={-300} y={-300} width={1680} height={2520} fill={mixCor("#f0b47e", "#6c4a7e", p)} opacity={f1((0.14 + 0.2 * p) * k)} style={{ mixBlendMode: "multiply" }} />
);

/** crucificado: cruz + pessoa de braços abertos (pés em x,fy; escala s). Pessoa = children (já com id). */
const cruzDe = (x: number, fy: number, s: number, base: number) => ({
  x, topo: fy - 430 * s, base, larg: 38 * s, travY: fy - 236 * s, trav0: x - 214 * s, trav1: x + 214 * s, travA: 34 * s, pe: fy - 4 * s,
});
const BRACOS = { maoE: [-170, -236] as Pt, maoD: [170, -236] as Pt };
const NaCruz: React.FC<{ x: number; fy: number; s: number; base: number; resp?: number; children: React.ReactNode }> = ({ x, fy, s, base, resp = 1, children }) => (
  <g>
    <g filter="url(#t2)"><Cruz {...cruzDe(x, fy, s, base)} sw={Math.min(5, 4 * s + 1)} /></g>
    <g transform={`translate(${x} ${fy}) scale(${f1(s)} ${(s * resp).toFixed(3)})`} filter="url(#t2)">{children}</g>
  </g>
);

/** aura dourada suave atrás da cabeça de Jesus (centro c) */
const Aura: React.FC<{ id: string; a: number; c: Pt; r: number; k?: number }> = ({ id, a, c, r, k = 1 }) => (
  <g opacity={k}>
    <Glow id={`${id}au`} cx={c[0]} cy={c[1]} rx={r * 2.3} ry={r * 2.3} cor="#fff1b8" op={0.85} miolo={0.3} />
    <g opacity={0.28}>
      {Array.from({ length: 12 }, (_, i) => {
        const g = (i / 12) * Math.PI * 2 + a * 0.18, d = 0.08, R = r * 3.4;
        return <path key={i} d={`M${c[0]} ${c[1]} L${f1(c[0] + Math.cos(g - d) * R)} ${f1(c[1] + Math.sin(g - d) * R)} L${f1(c[0] + Math.cos(g + d) * R)} ${f1(c[1] + Math.sin(g + d) * R)} Z`} fill="#fff6d8" />;
      })}
    </g>
  </g>
);

// ================================================================== x1 — "Três:" a colina em contraluz, 3 cruzes
const SOL1 = (a: number): Pt => [540, ir(a, S1, S2, 980, 1010, lin)];
const SilDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <filter id={`${id}sil`} x="-15%" y="-10%" width="130%" height="120%" colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="0.07 0 0 0 0.36  0 0.07 0 0 0.2  0 0 0.06 0 0.15  0 0 0 1 0" result="sil" />
      <feMorphology in="SourceAlpha" operator="erode" radius={2} result="er" />
      <feComposite in="SourceAlpha" in2="er" operator="out" result="borda" />
      <feGaussianBlur in="borda" stdDeviation={1.2} result="bordaB" />
      <feFlood floodColor="#ffcf73" floodOpacity={0.9} />
      <feComposite in2="bordaB" operator="in" result="aro0" />
      <feComposite in="aro0" in2="SourceAlpha" operator="in" result="aro" />
      <feMerge><feMergeNode in="sil" /><feMergeNode in="aro" /></feMerge>
    </filter>
  </defs>
);
const cenaColina = (a: number) => {
  const p = tarde(a);
  const sol = SOL1(a);
  const resp = 1 + 0.006 * Math.sin(a * 1.6);
  return (
    <g>
      <CeuTarde id="x8c1" a={a} p={p} sol={sol} solR={135} />
      <CeuVivo a={a} t0={S1} p={p} ys={[560, 430, 860]} />
      <Morro2 longe d="M-260 1180 C40 1100 260 1090 460 1140 C660 1180 860 1100 1340 1150 L1340 1700 L-260 1700 Z" cor={mixCor("#e5a77e", "#c58a78", p)} />
      <Morro2 longe d="M-260 1290 C100 1230 300 1260 560 1290 C760 1310 980 1250 1340 1280 L1340 1800 L-260 1800 Z" cor={mixCor("#cf8f6c", "#b07a6c", p)} />
      {/* aura dourada atrás da cruz do centro */}
      <Glow id="x8c1au" cx={540} cy={905} rx={230} ry={230} cor="#fff4c0" op={0.9} miolo={0.35} />
      <SilDefs id="x8c1" />
      <g filter="url(#x8c1sil)">
        <NaCruz x={300} fy={1170} s={0.4} base={1420}><Ladrao id="x8c1L1" {...BRACOS} expr="olhos-fechados" incl={-10} /></NaCruz>
        <NaCruz x={780} fy={1170} s={0.4} base={1420}><Ladrao id="x8c1L2" {...BRACOS} expr="triste" incl={-8} vira={-0.6} /></NaCruz>
        <NaCruz x={540} fy={1092} s={0.5} base={1420} resp={resp}><Pessoa2 id="x8c1J" {...JESUS2} aureola={false} {...BRACOS} expr="olhos-fechados" incl={9} /></NaCruz>
      </g>
      {/* o morro da cruz (na frente, contraluz) */}
      <Morro2 d="M-300 1560 C0 1470 260 1250 540 1236 C820 1250 1080 1470 1380 1560 L1380 2300 L-300 2300 Z" cor={mixCor("#93603f", "#74485a", p)} />
      <Tufos pts={[[170, 1520, 1.2], [330, 1400, 1], [760, 1390, 1], [920, 1500, 1.3], [470, 1270, 0.8], [620, 1272, 0.8]]} cor="#4a2c22" sw={3.4} />
      <path d="M-300 1640 C200 1560 860 1560 1380 1640" stroke="#c98a62" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
      <Veu p={p} k={0.6} />
    </g>
  );
};
const camColina: Plano["cam"] = (a) => [ir(a, S1, S2, 1.0, 1.06, lin), 540, ir(a, S1, S2, 1000, 1040, lin)];
const hudColina = (a: number) => (
  <g>
    <Carimbo3 a={a} x={540} y={640} r={140} rot={-10} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== x2 — "Jesus, lembra-te de mim." plano médio
const J2 = { x: 370, fy: 1500, s: 1.5 };
const L2 = { x: 862, fy: 1565, s: 1.36 };
const cabeca = (x: number, fy: number, s: number, incl = 0): Pt => [x + Math.sin((incl * Math.PI) / 180) * 52 * s, fy - 298 * s];
/** boca falando: abre e fecha */
const bocaFala = (a: number, t0: number, t1: number) => (a >= t0 && a <= t1 ? 0.5 + 0.5 * Math.sin((a - t0) * 26) : 0);

const cenaMedio = (a: number) => {
  const p = tarde(a);
  const vira = ir(a, X.jesus - 0.1, X.jesus + 0.3, 0.15, -0.9, io);
  const incl = ir(a, X.jesus - 0.1, X.jesus + 0.35, 7, -11, io);
  const falando = a >= X.jesus - 0.02 && a <= X.mim + 0.55;
  const expr: Pessoa2Props["expr"] = falando ? "clama" : "triste";
  const respL = 1 + 0.01 * Math.sin(a * 2.4 + 1);
  const respJ = 1 + 0.006 * Math.sin(a * 1.6);
  // Jesus ouve: no "mim" entreabre os olhos
  const ouve = a >= X.mim + 0.15;
  const jInc = ir(a, X.mim + 0.1, X.mim + 0.6, 9, 6, io);
  const cJ = cabeca(J2.x, J2.fy, J2.s, jInc);
  return (
    <g>
      <CeuTarde id="x8c2" a={a} p={p} sol={[770, ir(a, S2, S3, 1270, 1310, lin)]} solR={110} />
      <CeuVivo a={a} t0={S2 - 1} p={p} ys={[520, 380, 760]} />
      <Morro2 longe d="M-260 1330 C40 1270 260 1260 460 1300 C660 1330 860 1280 1340 1310 L1340 1800 L-260 1800 Z" cor={mixCor("#d9967a", "#b98070", p)} />
      <Aura id="x8c2" a={a} c={cJ} r={150} />
      {/* o ladrão (atrás) */}
      <NaCruz x={L2.x} fy={L2.fy} s={L2.s} base={2100} resp={respL}>
        <Ladrao id="x8c2L" {...BRACOS} expr={expr} boca={falando ? bocaFala(a, X.jesus, X.mim + 0.5) : undefined} vira={vira} incl={incl} cansado={falando ? 0 : 0.5} vento={Math.sin(a * 2.2)} piscar={!falando && pisca(a, 2)} />
      </NaCruz>
      {/* Jesus (centro) */}
      <NaCruz x={J2.x} fy={J2.fy} s={J2.s} base={2100} resp={respJ}>
        <Pessoa2 id="x8c2J" {...JESUS2} {...BRACOS} expr={ouve ? "calmo" : "olhos-fechados"} incl={jInc} vira={ouve ? ir(a, X.mim + 0.15, X.mim + 0.6, 0, 0.3, io) : 0} piscar={ouve && pisca(a, 4)} />
      </NaCruz>
      <Morro2 d="M-300 1650 C200 1590 800 1600 1380 1650 L1380 2300 L-300 2300 Z" cor={mixCor("#9a6446", "#7a4c52", p)} />
      <Tufos pts={[[120, 1640, 1.3], [640, 1630, 1.1], [1000, 1650, 1.3]]} cor="#4a2c22" sw={3.4} />
      <Veu p={p} k={0.5} />
    </g>
  );
};
const camMedio: Plano["cam"] = (a) => [ir(a, S2, S3, 1.0, 1.05, lin), ir(a, S2, S3, 560, 600, lin), 1000];
const hudMedio = (a: number) => {
  const k = pk(a, X.jesus - 0.04, 0.32) * some(a, S3 - 0.12, 0.12);
  const kc = pk(a, X.jesus + 0.02, 0.32) * some(a, S3 - 0.1, 0.12);
  const volta = ir(a, X.jesus, X.mim + 0.45, 0, 1, lin);
  const bal = 1 + 0.012 * Math.sin(a * 5);
  return (
    <g>
      {k > 0.001 && (
        <g transform={`translate(690 ${f1(690 + Math.sin(a * 3) * 4)}) rotate(-2) scale(${f1(k * bal)})`} filter="url(#t2)">
          <BalaoFala l1="JESUS," l2="LEMBRA-TE DE MIM" k2={pk(a, X.lembra - 0.06, 0.28)} w={620} h={220} tam={66} cauda={[140, 315]} />
        </g>
      )}
      {kc > 0.001 && (
        <g transform={`translate(${f1(470)} ${f1(530)}) rotate(${f1(-6 + 3 * Math.sin(a * 8) * (volta < 1 ? 1 : 0))}) scale(${f1(kc * 1.05)})`} filter="url(#t2)">
          <CronometroBolso volta={volta} txt="2 s" kTxt={pk(a, X.lembra + 0.05, 0.3)} />
        </g>
      )}
      <Etiqueta texto="LC 23:42" de={fr(X.lembra + 0.1)} x={230} y={640} tam={54} rot={-3} />
      <Rastreador a={a} />
    </g>
  );
};

// ================================================================== x3 — "Um ladrão, na cruz, nos últimos minutos de vida." close do ladrão
const L3 = { x: 640, fy: 1700, s: 2.3 };
const AMP3: Pt = [215, 790];
const cenaCloseLadrao = (a: number) => {
  const p = tarde(a);
  const sol: Pt = [250, ir(a, S3, S4, 1150, 1335, lin)];
  const caindoOlhos = ir(a, X.vida - 0.1, X.vida + 0.4, 0, 1, io);
  const cansado = mix(0.55, 0.85, ir(a, S3, X.vida, 0, 1, lin));
  const incl = ir(a, S3, S4, -6, -12, lin);
  const resp = 1 + 0.012 * Math.sin(a * 2.2);
  return (
    <g>
      <CeuTarde id="x8c3" a={a} p={p} sol={sol} solR={115} />
      <CeuVivo a={a} t0={S3 - 2} p={p} ys={[560, 380, 900]} />
      <Morro2 longe d="M-260 1300 C40 1250 260 1240 460 1280 C660 1310 860 1260 1340 1290 L1340 1800 L-260 1800 Z" cor={mixCor("#d48e72", "#a97268", p)} />
      <Veu p={p} k={0.35} />
      <NaCruz x={L3.x} fy={L3.fy} s={L3.s} base={2300} resp={resp}>
        <Ladrao id="x8c3L" {...BRACOS} expr={caindoOlhos > 0.5 ? "olhos-fechados" : "triste"} vira={-0.3} incl={incl} cansado={cansado} vento={Math.sin(a * 2.1)}
          piscar={caindoOlhos < 0.5 && pisca(a, 1)} />
      </NaCruz>
      <Veu p={p} k={0.45} />
      <g transform={`translate(${AMP3[0]} ${f1(AMP3[1] + Math.sin(a * 2) * 8)}) rotate(${f1(Math.sin(a * 1.4) * 3)}) scale(1.1)`} filter="url(#t2)">
        <Ampulheta id="x8a3" a={a} cima={ir(a, S3, S4, 0.2, 0.05, lin)} caindo={1} />
      </g>
    </g>
  );
};
const camCloseLadrao: Plano["cam"] = (a) => [ir(a, S3, S4, 1.16, 1.26, lin), ir(a, S3, S4, 560, 520, lin), ir(a, S3, S4, 1000, 960, lin)];
const hudCloseLadrao = (a: number) => (
  <g>
    <Letreiro x={660} y={470} tam={76} linhas={[[{ t: "ÚLTIMOS MINUTOS" }], [{ t: "DE " }, { t: "VIDA", cor: VERM }]]}
      ks={[pk(a, X.ultimos - 0.06, 0.32) * some(a, S4 - 0.1, 0.1), pk(a, X.de2 - 0.06, 0.3)]} />
    <Rastreador a={a} />
  </g>
);

// ================================================================== x4 — "E Jesus respondeu: hoje mesmo" close suave de Jesus
const J4 = { x: 500, fy: 1745, s: 2.5 };
const cenaCloseJesus = (a: number) => {
  const p = tarde(a);
  const vira = ir(a, Y.jesus - 0.05, Y.respondeu + 0.3, 0, 0.75, io);
  const incl = ir(a, Y.jesus - 0.05, Y.respondeu + 0.35, 9, 3, io);
  const abre = a >= Y.respondeu + 0.15;
  const fala = a >= Y.hoje - 0.03;
  const resp = 1 + 0.006 * Math.sin(a * 1.6);
  const cJ = cabeca(J4.x, J4.fy, J4.s, incl);
  return (
    <g>
      <CeuTarde id="x8c4" a={a} p={p} sol={[1000, 1420]} solR={120} raios={0.6} />
      <CeuVivo a={a} t0={S4 - 3} p={p} ys={[600, 420, 880]} />
      <Veu p={p} k={0.35} />
      <Aura id="x8c4" a={a} c={cJ} r={210} k={0.9 + 0.1 * Math.sin(a * 2)} />
      <NaCruz x={J4.x} fy={J4.fy} s={J4.s} base={2300} resp={resp}>
        <Pessoa2 id="x8c4J" {...JESUS2} {...BRACOS} expr={fala ? "fala" : abre ? "calmo" : "olhos-fechados"} boca={fala ? bocaFala(a, Y.hoje, Y.mesmo + 0.3) : undefined}
          vira={vira} incl={incl} piscar={abre && !fala && pisca(a, 3)} />
      </NaCruz>
      {/* cintilas suaves na aura */}
      {[[-240, -120], [230, -180], [180, 170], [-200, 150]].map(([dx, dy], i) => (
        <g key={i} transform={`translate(${f1(cJ[0] + dx)} ${f1(cJ[1] + dy)}) rotate(${f1(a * 30 + i * 40)})`} opacity={f1(0.35 + 0.5 * Math.abs(Math.sin(a * 2.4 + i * 1.7)))}><Cintila r={18} cor="#fff6d8" /></g>
      ))}
      <Veu p={p} k={0.3} />
    </g>
  );
};
const camCloseJesus: Plano["cam"] = (a) => [ir(a, S4, S5, 1.02, 1.1, lin), ir(a, S4, S5, 520, 580, io), 1000];
const letreiroHoje = (a: number) => (
  <Letreiro x={640} y={455} tam={94} linhas={[[{ t: "HOJE MESMO" }], [{ t: "NO " }, { t: "PARAÍSO", cor: OURO_TXT, on: a >= HIT - 0.04 }]]}
    ks={[pk(a, Y.hoje - 0.06, 0.32), pk(a, Y.no - 0.04, 0.3)]} ps={[0, 0.12 * bump(a, HIT, 0.04, 0.35)]} />
);
const hudCloseJesus = (a: number) => (
  <g>
    {letreiroHoje(a)}
    <Rastreador a={a} />
  </g>
);

// ================================================================== x5 — "você vai estar comigo no paraíso." o ladrão: medo → paz, o paraíso abre
const L5 = { x: 610, fy: 1670, s: 2.1 };
const PAR: Pt = [600, 900];
const AMP5: Pt = [175, 850];
const cenaParaiso = (a: number) => {
  const p = tarde(a);
  const abre = ir(a, HIT - 0.06, HIT + 0.55, 0, 1, sai);
  const luzinha = ir(a, Y.comigo - 0.05, HIT - 0.05, 0, 1, io) * (1 - abre);
  const paz = a >= HIT + 0.12;
  const vira = paz ? ir(a, HIT + 0.12, HIT + 0.6, -0.55, 0, io) : -0.55;
  const incl = paz ? ir(a, HIT + 0.12, HIT + 0.7, -10, -3, io) : -10;
  const sobe = 12 * bump(a, HIT + 0.05, 0.06, 0.4);
  const resp = 1 + 0.012 * Math.sin(a * 2.2);
  const parada = ir(a, HIT - 0.05, HIT + 0.25, 0, 1, io);
  return (
    <g>
      <CeuTarde id="x8c5" a={a} p={p} sol={[960, 1500]} solR={110} raios={0.4} />
      <CeuVivo a={a} t0={S5 - 4} p={p} ys={[560, 380, 860]} />
      <Morro2 longe d="M-260 1320 C40 1270 260 1260 460 1300 C660 1330 860 1280 1340 1310 L1340 1800 L-260 1800 Z" cor={mixCor("#d48e72", "#a97268", p)} />
      <Veu p={p} k={0.5} />
      {/* em "comigo" uma luz acende atrás dele */}
      {luzinha > 0.01 && <Glow id="x8c5lz" cx={PAR[0]} cy={PAR[1]} rx={160 + 260 * luzinha} ry={160 + 260 * luzinha} cor="#fff0b0" op={0.9 * luzinha} miolo={0.3} />}
      <Paraiso id="x8c5p" c={PAR} r={480} k={abre} a={a} />
      <NaCruz x={L5.x} fy={L5.fy - sobe} s={L5.s} base={2300} resp={resp}>
        <Ladrao id="x8c5L" {...BRACOS} expr={paz ? "olhos-fechados" : "clama"} vira={vira} incl={incl} cansado={0} vento={Math.sin(a * 2.1) * (1 + abre)}
          piscar={!paz && pisca(a, 2)} />
      </NaCruz>
      {/* a luz do paraíso esquenta o ladrão */}
      {abre > 0.01 && <rect x={-300} y={-300} width={1680} height={2520} fill="#ffd77a" opacity={f1(0.16 * abre)} style={{ mixBlendMode: "screen" }} />}
      <g transform={`translate(${AMP5[0]} ${f1(AMP5[1] + Math.sin(a * 2) * 8 * (1 - parada))}) rotate(${f1(Math.sin(a * 1.4) * 3 * (1 - parada))}) scale(${f1(1.0 + 0.08 * bump(a, HIT + 0.1, 0.06, 0.4))})`} filter="url(#t2)">
        <Ampulheta id="x8a5" a={a} cima={ir(a, S5, HIT, 0.06, 0.035, lin)} caindo={1 - parada} brilho={parada} />
      </g>
    </g>
  );
};
const camParaiso: Plano["cam"] = (a) => [ir(a, S5, FIM, 1.0, 1.05, lin) + 0.025 * bump(a, HIT, 0.04, 0.6), 560, ir(a, S5, FIM, 980, 950, lin)];
const hudParaiso = (a: number) => {
  const clarao = 0.42 * bump(a, HIT, 0.03, 0.5);
  return (
    <g>
      {letreiroHoje(a)}
      <Etiqueta texto="LC 23:43" de={fr(HIT + 0.2)} x={868} y={700} tam={54} rot={3} />
      <Rastreador a={a} />
      {clarao > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff1c4" opacity={f1(clarao)} />}
    </g>
  );
};

// ================================================================== planos
export const PLANOS_CRUZ: Plano[] = [
  // 1 · "Três:" — carimbo 3 → slot 3; colina ao entardecer em contraluz, 3 cruzes
  { de: S1, cam: camColina, cena: cenaColina, hud: hudColina },
  // 2 · "Jesus, lembra-te de mim." — plano médio; o ladrão vira pra Jesus; balão + cronômetro 2 s; LC 23:42
  { de: S2, cam: camMedio, cena: cenaMedio, hud: hudMedio },
  // 3 · "Um ladrão, na cruz, nos últimos minutos de vida." — close do ladrão; sol afunda; ampulheta; ÚLTIMOS MINUTOS / DE VIDA
  { de: S3, cam: camCloseLadrao, cena: cenaCloseLadrao, hud: hudCloseLadrao },
  // 4 · "E Jesus respondeu: hoje mesmo" — close suave de Jesus virando o rosto; HOJE MESMO
  { de: S4, cam: camCloseJesus, cena: cenaCloseJesus, hud: hudCloseJesus },
  // 5 · "você vai estar comigo no paraíso." — HIT suave: o paraíso abre atrás do ladrão; ampulheta para; LC 23:43
  { de: S5, flash: false, cam: camParaiso, cena: cenaParaiso, hud: hudParaiso },
];
