// Curto 07 — MÓDULO ITEM 3 / CEGO (Jo 9): E1 ("Três: um cego de nascença. Os discípulos perguntaram: quem pecou, ele ou os pais?")
// · E2 ("Jesus respondeu: nenhum dos dois. Fez lama, passou nos olhos, e ele enxergou.").
// Faixa: T.E1 − 0,17 até T.O1 − 0,17. Tudo ancorado na fala (w/T). ids SVG com prefixo "e7".
// RITMO CALMO (decupagem, seção RITMO): 5 planos, 1–2 coisas animando por vez, letreiro um por vez; tremor/hit-stop SÓ no "nenhum".
// O mundo do cego é SÉPIA (filtro e7sep); Jesus é a única cor até o "enxergou", quando a cor volta numa onda a partir dos olhos dele.
//   e71  "Três: um cego de nascença."  carimbo "3" cai e voa pro slot 3; rua de pedra de Jerusalém, o cego sentado na mureta com bengala
//        e tigela, olhos fechados; "nascença" = cai uma moedinha na tigela e ele vira o rosto pro som. Letreiro CEGO DE / NASCENÇA.
//   e72  "Os discípulos perguntaram:"  Pedro e João cochicham; "quem" = os dois viram e Pedro aponta. Letreiro QUEM / PECOU?
//   e73  "ele ou os pais?"  plano aberto: a SETA grande cai no cego ("ele", ele encolhe) e pula pros pais velhinhos na janela ("pais").
//   e74  "Jesus respondeu: nenhum dos dois."  Jesus entra entre eles e ergue a mão; o slot 3 vira o balãozinho de fala com auréola;
//        "nenhum" = HIT (hit-stop + tremor): a seta quebra em dois. Letreiro NENHUM / DOS DOIS + etiqueta JO 9:3.
//   e75  "Fez lama, passou nos olhos, e ele enxergou."  Jesus ajoelha, um gesto na terra, lama na ponta dos dedos; levanta e passa nos
//        olhos; "enxergou" = a lama vira cintila, os olhos abrem (estrelinhas), sorriso enorme, a cor volta numa onda. Letreiro ELE / ENXERGOU.
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, tremor, amassa, L, JESUS2, PELE } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela } from "../../estilo/dinamica";
import { Pessoa2, PEDRO2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props, ExprP2 } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Muralha2, Cipreste2, Flores2, Passaros2 } from "../../estilo/v2/cenario2";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Geazi } from "../06-anjo-na-casa/elenco_eliseu";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";

// ------------------------------------------------------------------ utilidades
type Pre = Omit<Pessoa2Props, "id">;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - suave(c01((a - t) / d));
/** quadro absoluto do vídeo (a Etiqueta conta em quadros; o vídeo começa em a = −INICIO) */
const fr = (t: number) => q(t + INICIO);
/** ponto num arco (pulo) de p0 a p1 */
const arco = (a: number, t0: number, t1: number, p0: Pt, p1: Pt, h: number, ease: (x: number) => number = suave): Pt => {
  const v = ir(a, t0, t1, 0, 1, ease);
  return [mix(p0[0], p1[0], v), mix(p0[1], p1[1], v) - h * Math.sin(Math.PI * v)];
};
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};

// ------------------------------------------------------------------ marcas da fala
const E = {
  tres: w("E1", "Três"), cego: w("E1", "cego"), nascenca: w("E1", "nascença"), os: w("E1", "Os"), discipulos: w("E1", "discípulos"),
  perguntaram: w("E1", "perguntaram"), quem: w("E1", "quem"), pecou: w("E1", "pecou"), ele1: w("E1", "ele"), ou: w("E1", "ou"), pais: w("E1", "pais"),
  jesus: w("E2", "Jesus"), respondeu: w("E2", "respondeu"), nenhum: w("E2", "nenhum"), dos: w("E2", "dos"), dois: w("E2", "dois"),
  fez: w("E2", "Fez"), lama: w("E2", "lama"), passou: w("E2", "passou"), olhos: w("E2", "olhos"), e: w("E2", "e"), ele2: w("E2", "ele"), enxergou: w("E2", "enxergou"),
};
// inícios dos planos
const P1 = T.E1 - 0.17, P2 = E.os - 0.06, P3 = E.ele1 - 0.16, P4 = E.jesus - 0.06, P5 = E.fez - 0.06;
const FIM = T.O1 - 0.17;
/** o único golpe do módulo */
const HIT = E.nenhum;
const ENX = E.enxergou;

// ------------------------------------------------------------------ sépia (o mundo do cego) — matriz: 22% da cor + luminância morna
const SEP_M = (() => {
  const s = 0.2, lum = [0.299, 0.587, 0.114], tint = [1.05, 0.96, 0.8], off = [0.035, 0.02, 0.0];
  const rows = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (1 - s) * tint[i] * lum[j] + (i === j ? s : 0)).concat([0, (1 - s) * off[i]]));
  return rows.map((r) => r.map((v) => v.toFixed(4)).join(" ")).join("  ") + "  0 0 0 1 0";
})();
const DefsSepia: React.FC = () => (
  <defs>
    <filter id="e7sep" filterUnits="userSpaceOnUse" x={-400} y={-400} width={1880} height={2720} colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values={SEP_M} />
    </filter>
  </defs>
);

// ------------------------------------------------------------------ rastreador 1·2·3 (hud; mesmo visual do curto 06: cartão creme y 280–382)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const VOO3 = 0.48, CHEGA3 = 0.8; // o carimbo "3" fica VOO3 s e chega ao slot 3 em CHEGA3 s
const ACENDE3 = E.tres + CHEGA3;
const BALAO3 = E.respondeu - 0.04; // o slot 3 vira o balãozinho de fala com auréola (Jesus responde)

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);
/** balãozinho de fala com auréola (a carta 3 do gancho: a resposta saiu da boca de Jesus) */
const BalaoAureola: React.FC<{ k: number; a: number }> = ({ k, a }) => (
  <g transform={`scale(${f1(k)}) rotate(${f1(3 * Math.sin(a * 4))})`}>
    <ellipse cx={0} cy={-31} rx={17} ry={6} fill="none" stroke={TINTA} strokeWidth={7} />
    <ellipse cx={0} cy={-31} rx={17} ry={6} fill="none" stroke={DOURADO} strokeWidth={4} />
    <path d="M-20 -10 C-20 -24 20 -24 20 -10 L20 3 C20 13 12 15 2 15 L-6 15 L-15 25 L-12 14 C-18 12 -20 8 -20 3 Z" fill="#fffaf0" stroke={TINTA} strokeWidth={3.4} strokeLinejoin="round" />
    {[-9, 0, 9].map((x) => <circle key={x} cx={x} cy={-3} r={3.2} fill={VERM} />)}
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
      // a carta "3" balança esperando até o carimbo chegar
      const espera = i === 2 && !ativo ? Math.sin(a * 7) * 7 : 0;
      const pop = ativo ? 0.6 + 0.4 * pk(a, ACENDE3, 0.4) : 1;
      const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) + 0.18 * bump(a, BALAO3 + 0.05, 0.05, 0.35) : 1;
      const fundo = feito ? VERDE : ativo ? VERM : "#e6d7b8";
      const corN = feito || ativo ? "#fffaf0" : "#a8977a";
      const kB = i === 2 ? pk(a, BALAO3, 0.4) : 0;
      const kN = 1 - c01((a - BALAO3) / 0.12);
      return (
        <g key={i} transform={`translate(${x} ${SLOT_Y}) rotate(${f1(espera)}) scale(${f1(pop * pul)})`}>
          {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
          <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
          {kN > 0.01 && <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corN} transform={`scale(${f1(kN)})`}>{i + 1}</text>}
          {kB > 0.01 && <BalaoAureola k={kB * 0.82} a={a} />}
          {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
        </g>
      );
    })}
    {/* cintilas quando o balão aparece */}
    {a > BALAO3 && a < BALAO3 + 0.55 && [0, 1, 2, 3, 4].map((i) => {
      const t = c01((a - BALAO3) / 0.55), g = -Math.PI / 2 + (i - 2) * 0.62;
      return <g key={i} transform={`translate(${f1(SLOT_X[2] + Math.cos(g) * (40 + 40 * t))} ${f1(SLOT_Y + Math.sin(g) * (40 + 40 * t))}) rotate(${f1(a * 200)})`} opacity={1 - t}><Cintila r={10} cor={DOURADO} /></g>;
    })}
  </g>
);

/** carimbo grande "3": cai, amassa e assenta em E.tres; em +VOO3 voa pro slot 3 */
const Carimbo3: React.FC<{ a: number; x: number; y: number; r?: number; rot?: number }> = ({ a, x, y, r = 140, rot = -10 }) => {
  const t = E.tres;
  if (a < t - 0.14 || a > t + CHEGA3) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.2, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = suave(c01((a - t - VOO3) / (CHEGA3 - VOO3)));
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

// ------------------------------------------------------------------ letreiro de papel (linhas de partes coloridas; ks = entrada de cada linha)
type Parte = { t: string; cor?: string };
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; rot?: number; sq?: [number, number] }> = ({ x = 540, y, linhas, tam, ks, rot = -2, sq = [1, 1] }) => {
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
        const k = ks[i] ?? 0;
        if (k <= 0.001) return null;
        const yb = -h / 2 + tam * 0.25 + lh * i + lh * 0.5;
        return (
          <g key={i} transform={`translate(0 ${f1(yb)}) scale(${f1(k)})`}>
            <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={1.5}>
              {l.map((p, j) => <tspan key={j} fill={p.cor ?? TINTA}>{p.t}</tspan>)}
            </text>
          </g>
        );
      })}
    </g>
  );
};
/** posição dos letreiros (à direita do rastreador, centro em y 380–470) */
const LX = 572, LY = 462, LT = 100;
const OURO_TXT = "#c47f12";

// ================================================================== CENÁRIO — rua de pedra de Jerusalém, de dia
const CHAO = 1400; // base das casas
const JAN = { x0: 760, x1: 940, y0: 920, y1: 1090 }; // janela dos pais (sobrado da direita)
const CEGO_POS = { x: 300, y: 1508, s: 1.3 }; // assento na mureta (baixa)
const TIGELA: Pt = [168, 1502];
const PEDRO_POS = { x: 760, y: 1690, s: 1.2 }, JOAO_POS = { x: 936, y: 1690, s: 1.2 };
/** olhos do cego no mundo (origem da onda de cor) */
const OLHOS_CEGO: Pt = [CEGO_POS.x, CEGO_POS.y + (-298 + 118) * CEGO_POS.s];

/** juntas de pedra (fileiras com juntas desencontradas) */
const pedras = (x0: number, x1: number, y0: number, y1: number, h = 52, wd = 104) => {
  let d = "";
  for (let y = y0 + h, r = 0; y < y1; y += h, r++) {
    d += `M${x0} ${y} L${x1} ${y} `;
    for (let x = x0 + (r % 2 ? wd / 2 : wd * 0.2); x < x1; x += wd) d += `M${f1(x)} ${y - h + 4} l0 ${h - 8} `;
  }
  return d;
};
const JUNTAS_E = pedras(-60, 340, 650, CHAO);
const JUNTAS_D = pedras(610, 1140, 668, CHAO, 54, 112);
/** calçamento: fileiras de paralelepípedos (crescem pra frente) */
const CALCADA = (() => {
  const out: { x: number; y: number; w: number; h: number; c: number }[] = [];
  let y = CHAO + 4;
  for (let j = 0; j < 13; j++) {
    const h = 20 + j * 6.5, wd = 64 + j * 15;
    for (let x = -120 + (j % 2) * wd * 0.5, i = 0; x < 1200; x += wd, i++) out.push({ x, y, w: wd, h, c: hs(i, j) });
    y += h;
  }
  return out;
})();

type PaisP = { exprM?: ExprP2; exprP?: ExprP2; maoM?: Pt; maoP?: Pt; encolhe?: number; aceno?: number };
const PAI: Pre = { tunica: "#9c8a70", faixa: null, cabeca: "touca", cabecaCor: "#d6c4a0", cabecaCor2: "#8d7a62", barba: "longa", barbaCor: "#f1ece2", cabelo: "#e8e2d6", pele: PELE.media };
const MAE: Pre = { mulher: true, tunica: "#b07c6a", faixa: null, cabeca: "veu", cabecaCor: "#e2cfac", cabecaCor2: "#8a6c55", cabelo: "#d4cdc1", pele: PELE.media };
const PAIS_S = 0.6, PAIS_Y = 985 + 0.6 * 298; // rostos em y ≈ 985

/** a janela dos pais velhinhos (interior escuro, os dois, venezianas abertas, floreira) */
const JanelaPais: React.FC<{ a: number; p: PaisP }> = ({ a, p }) => {
  const { x0, x1, y0, y1 } = JAN;
  const enc = (p.encolhe ?? 0) * 14;
  const acn = p.aceno ?? 0;
  return (
    <g strokeLinejoin="round">
      <defs><clipPath id="e7janCl"><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} /></clipPath></defs>
      {/* venezianas abertas */}
      {[[x0 - 46, x0], [x1, x1 + 46]].map(([a0, a1], i) => (
        <g key={i}>
          <path d={`M${a0} ${y0 - 4} L${a1} ${y0} L${a1} ${y1} L${a0} ${y1 + 4} Z`} fill="#5f8f8a" stroke={L} strokeWidth={4} />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${a0 + 7} ${y0 + 22 + k * 30} L${a1 - 7} ${y0 + 24 + k * 30}`} stroke={L} strokeWidth={2.4} opacity={0.45} />)}
        </g>
      ))}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#3e302b" stroke={L} strokeWidth={4} />
      <g clipPath="url(#e7janCl)">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#4a3a33" />
        <ellipse cx={(x0 + x1) / 2} cy={y0 + 40} rx={80} ry={50} fill="#6b5446" opacity={0.6} />
        <g transform={`translate(818 ${f1(PAIS_Y + enc)}) scale(${PAIS_S})`}>
          <Pessoa2 id="e7mae" {...MAE} expr={p.exprM ?? "calmo"} vira={0.35} piscar={pisca(a, 3)} maoE={p.maoM ?? [-60, -150]}
            maoD={acn > 0 ? [96 + 10 * Math.sin(a * 16) * acn, -270] : [60, -150]} />
          {[-1, 1].map((l) => <path key={l} d={`M${l * 34} -312 q${l * 8} -3 ${l * 12} 2 M${l * 38} -300 q${l * 6} -2 ${l * 9} 3`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.45} />)}
        </g>
        <g transform={`translate(888 ${f1(PAIS_Y + 6 + enc)}) scale(${PAIS_S})`}>
          <Pessoa2 id="e7pai" {...PAI} expr={p.exprP ?? "calmo"} vira={-0.35} piscar={pisca(a, 6)} maoE={p.maoP ?? [-60, -150]} maoD={[60, -150]} />
          <path d="M-14 -336 q14 -5 28 0 M-10 -328 q10 -4 20 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.4} />
        </g>
      </g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={L} strokeWidth={5} />
      {/* peitoril + floreira */}
      <rect x={x0 - 16} y={y1 - 4} width={x1 - x0 + 32} height={18} rx={4} fill="#e9d8b4" stroke={L} strokeWidth={4} />
      <Flores2 pts={[[x0 + 14, y1 + 36, 1], [x0 + 46, y1 + 34, 1.1], [x0 + 82, y1 + 37, 0.95], [x0 + 118, y1 + 34, 1.1], [x0 + 154, y1 + 36, 1]]} cor="#d8604a" />
      <path d={`M${x0 - 6} ${y1 + 14} L${x1 + 6} ${y1 + 14} L${x1 - 4} ${y1 + 52} L${x0 + 4} ${y1 + 52} Z`} fill="#b8704a" stroke={L} strokeWidth={4} />
      <path d={`M${x0 + 8} ${y1 + 30} L${x1 - 8} ${y1 + 30}`} stroke={L} strokeWidth={2.4} opacity={0.4} />
    </g>
  );
};

const Cenario: React.FC<{ a: number; pais: PaisP }> = ({ a, pais }) => (
  <g>
    <Ceu2 tipo="dia" id="e7ceu" />
    <Sol2 x={905} y={330} r={56} />
    <Nuvem2 x={170 + a * 5} y={470} s={1.0} />
    <Nuvem2 x={700 - a * 4} y={560} s={0.75} espelha />
    <Passaros2 pts={[[380 + ((a * 30) % 300), 560, 1], [430 + ((a * 30) % 300), 590, 0.8]]} />
    {/* longe: morro e a muralha de Jerusalém (aparecem pelo arco) */}
    <Morro2 longe d="M-200 1130 C60 1040 300 1010 520 1050 C760 1090 920 1020 1280 1060 L1280 1450 L-200 1450 Z" cor="#cfd8b8" />
    <Muralha2 x={470} y={1190} s={0.62} />
    <Cipreste2 x={575} y={1185} s={0.55} longe />
    {/* beco pelo arco: degraus subindo */}
    <path d={`M330 ${CHAO} L630 ${CHAO} L566 1190 L404 1190 Z`} fill="#eadcb9" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    {[1235, 1280, 1330, 1375].map((y, i) => <path key={y} d={`M${404 - i * 16} ${y} L${566 + i * 16} ${y}`} stroke={L} strokeWidth={2.6} opacity={0.4} />)}
    {/* casa da esquerda */}
    <g strokeLinejoin="round" filter="url(#t2)">
      <path d={`M-60 ${CHAO} L-60 650 L340 650 L340 ${CHAO} Z`} fill="#e9d6ae" stroke={L} strokeWidth={4} />
      <path d={JUNTAS_E} stroke={L} strokeWidth={2.4} opacity={0.2} fill="none" />
      <rect x={-70} y={626} width={420} height={30} rx={6} fill="#f3e5c4" stroke={L} strokeWidth={4} />
      <path d="M118 905 L118 832 Q164 776 210 832 L210 905 Z" fill="#4a3a33" stroke={L} strokeWidth={4} />
      <path d="M96 905 L232 905 L232 921 L96 921 Z" fill="#e9d8b4" stroke={L} strokeWidth={4} />
      {[[88, 118], [210, 240]].map(([p0, p1], i) => <path key={i} d={`M${p0} ${i ? 826 : 830} L${p1} ${i ? 830 : 826} L${p1} 905 L${p0} 905 Z`} fill="#6f93b8" stroke={L} strokeWidth={4} />)}
      {/* vaso pendurado */}
      <path d="M262 700 L262 740" stroke={L} strokeWidth={3} />
      <path d="M240 740 L284 740 L276 772 L248 772 Z" fill="#c9734a" stroke={L} strokeWidth={3.4} />
      <path d="M250 742 q-14 18 -8 40 M262 742 q2 22 -2 46 M274 742 q14 16 10 36" stroke="#5f8a4a" strokeWidth={5} fill="none" strokeLinecap="round" />
      {[[244, 784], [262, 792], [282, 780]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#d8604a" stroke={L} strokeWidth={2} />)}
    </g>
    {/* arco sobre o beco */}
    <path d="M330 640 L630 640 L630 880 Q480 716 330 880 Z" fill="#dcc59b" stroke={L} strokeWidth={4} strokeLinejoin="round" filter="url(#t2)" />
    <path d="M352 868 Q480 742 608 868" stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} />
    {/* sobrado da direita (pais) */}
    <g strokeLinejoin="round" filter="url(#t2)">
      <path d={`M610 ${CHAO} L610 668 L1140 668 L1140 ${CHAO} Z`} fill="#efdcb2" stroke={L} strokeWidth={4} />
      <path d={JUNTAS_D} stroke={L} strokeWidth={2.4} opacity={0.2} fill="none" />
      <rect x={600} y={644} width={560} height={30} rx={6} fill="#f6e9cb" stroke={L} strokeWidth={4} />
      {/* porta em arco com toldo listrado */}
      <path d={`M664 ${CHAO} L664 1262 Q716 1206 768 1262 L768 ${CHAO} Z`} fill="#8a5631" stroke={L} strokeWidth={4} />
      <path d={`M690 ${CHAO - 6} L690 1262 M716 ${CHAO - 6} L716 1240 M742 ${CHAO - 6} L742 1262`} stroke={L} strokeWidth={2.4} opacity={0.4} />
      <path d="M640 1196 L792 1196 L806 1232 L626 1232 Z" fill="#f6ead0" stroke={L} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${646 + i * 36} 1196 L${664 + i * 36} 1196 L${672 + i * 36} 1232 L${650 + i * 36} 1232 Z`} fill="#c8503a" stroke={L} strokeWidth={2.4} />)}
      {/* caixote de romãs */}
      <rect x={960} y={1336} width={130} height={66} rx={6} fill="#b98a5a" stroke={L} strokeWidth={4} />
      <path d="M966 1368 L1084 1368" stroke={L} strokeWidth={2.4} opacity={0.4} />
      {[[982, 1332], [1010, 1326], [1038, 1332], [1066, 1328], [996, 1312], [1052, 1310]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r={15} fill="#c83c3a" stroke={L} strokeWidth={3} /><path d={`M${x - 3} ${y - 14} l3 -5 l3 5`} stroke={L} strokeWidth={2} fill="#9a2c2a" /></g>
      ))}
    </g>
    {/* parreira subindo na quina */}
    <path d="M628 1400 C640 1300 618 1220 636 1140 C650 1080 632 1010 646 960" stroke="#6b4a2c" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[640, 1340], [626, 1270], [640, 1200], [630, 1130], [644, 1062], [638, 994], [652, 958]].map(([x, y], i) => (
      <ellipse key={i} cx={x + (i % 2 ? -14 : 14)} cy={y} rx={17} ry={11} transform={`rotate(${i % 2 ? 30 : -30} ${x + (i % 2 ? -14 : 14)} ${y})`} fill="#7fae5e" stroke={L} strokeWidth={2.6} />
    ))}
    <JanelaPais a={a} p={pais} />
    {/* calçamento de pedra */}
    <rect x={-300} y={CHAO} width={1680} height={800} fill="#d8c39a" />
    {CALCADA.map((s, i) => (
      <rect key={i} x={f1(s.x + 3)} y={f1(s.y + 2.5)} width={f1(s.w - 6)} height={f1(s.h - 5)} rx={f1(s.h * 0.42)}
        fill={s.c < 0.33 ? "#e3d0a8" : s.c < 0.66 ? "#d6bf94" : "#ccb489"} stroke={L} strokeWidth={2.4} strokeOpacity={0.32} />
    ))}
    <path d={`M-300 ${CHAO} L1380 ${CHAO}`} stroke={L} strokeWidth={4} />
  </g>
);

/** mureta baixa de pedra na frente (o cego senta em cima) */
const Mureta: React.FC = () => (
  <g strokeLinejoin="round" filter="url(#t2)">
    <ellipse cx={260} cy={1612} rx={420} ry={14} fill={L} opacity={0.14} />
    <path d="M-80 1608 L-80 1516 L576 1516 L576 1608 Z" fill="#d6bf95" stroke={L} strokeWidth={4} />
    <path d="M-80 1562 L576 1562" stroke={L} strokeWidth={2.6} opacity={0.35} />
    {[0, 1].map((r) => Array.from({ length: 8 }, (_, i) => <path key={`${r}${i}`} d={`M${-40 + i * 92 + (r % 2) * 46} ${1520 + r * 46} l0 38`} stroke={L} strokeWidth={2.6} opacity={0.35} />))}
    <rect x={-90} y={1492} width={684} height={30} rx={10} fill="#ecdab4" stroke={L} strokeWidth={4} />
    <ellipse cx={CEGO_POS.x} cy={1506} rx={86} ry={7} fill={L} opacity={0.16} />
  </g>
);

/** tigela de barro na mureta (moedas = quantas; tlim = pulo da moeda caindo) */
const Tigela: React.FC<{ moedas: number; tlim?: number }> = ({ moedas, tlim = 0 }) => (
  <g transform={`translate(${TIGELA[0]} ${f1(TIGELA[1] - 6 * tlim)})`} filter="url(#t2)">
    <ellipse cx={0} cy={0} rx={48} ry={8} fill={L} opacity={0.18} />
    <path d="M-44 -30 C-42 -4 -24 4 0 4 C24 4 42 -4 44 -30 Z" fill="#c9734a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-30} rx={44} ry={10} fill="#8a4a2e" stroke={L} strokeWidth={4} />
    {Array.from({ length: moedas }, (_, i) => <ellipse key={i} cx={-16 + i * 15} cy={-31 + (i % 2) * 3} rx={9} ry={4} fill="#efc35a" stroke={L} strokeWidth={2.2} />)}
    <path d="M-30 -18 q8 6 18 6" stroke="#f0a070" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ------------------------------------------------------------------ o cego (sentado na mureta)
const CEGO: Pre = {
  tunica: "#c4ad88", faixa: "#7a5a3c", cabeca: "touca", cabecaCor: "#a88f6c", cabecaCor2: "#7a5a3c", barba: "curta", barbaCor: "#4a2f1e",
  cabelo: "#4a2f1e", pele: PELE.media, manto: { tipo: "xale", cor: "#9b8462" },
};
const DY_C = 118; // corpo da Pessoa2 descido: a cintura fica no assento
type CegoP = {
  a: number; expr?: ExprP2; abre?: number; estrela?: number; brilho?: number; sorriso?: number; lama?: number; lamaVoa?: number;
  vira?: number; incl?: number; maoE?: Pt; maoD?: Pt; cai?: number; sq?: [number, number]; pula?: number;
};
const MAO_BENGALA: Pt = [74, -150];
/** cego sentado (origem = assento). Olhos de close do Geazi (abre 0 = fechados), lama nas pálpebras, sorriso enorme, bengala que cai. */
const CegoSentado: React.FC<CegoP> = ({ a, expr = "calmo", abre = 0, estrela = 0, brilho = 0, sorriso = 0, lama = 0, lamaVoa = 0, vira = 0, incl = 0, maoE = [-46, -124], maoD = MAO_BENGALA, cai = 0, sq = [1, 1], pula = 0 }) => {
  const { x, y, s } = CEGO_POS;
  const dx = vira * 10;
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  // bengala: segue a mão até soltar; depois tomba no chão
  const mB: Pt = cai > 0 ? [MAO_BENGALA[0], MAO_BENGALA[1] + DY_C] : [maoD[0], maoD[1] + DY_C];
  const chao: Pt = [mB[0] + 30, 96];
  const tomba = 74 * entra(c01(cai));
  const tun = CEGO.tunica as string, pele = CEGO.pele as string;
  return (
    <g transform={`translate(${x} ${f1(y - pula)}) scale(${f1(s * sq[0])} ${f1(s * sq[1])})`} filter="url(#t2)">
      <defs><clipPath id="e7cgCl"><rect x={-400} y={-700} width={800} height={708} /></clipPath></defs>
      {/* bengala (atrás da mão) */}
      <g transform={`rotate(${f1(tomba)} ${f1(chao[0])} ${chao[1]})`}>
        <path d={`M${f1(mB[0] - 4)} ${f1(mB[1] - 40)} L${f1(chao[0])} ${chao[1]}`} stroke={L} strokeWidth={13} strokeLinecap="round" />
        <path d={`M${f1(mB[0] - 4)} ${f1(mB[1] - 40)} L${f1(chao[0])} ${chao[1]}`} stroke="#a87a4e" strokeWidth={6} strokeLinecap="round" />
        <path d={`M${f1(mB[0] - 4)} ${f1(mB[1] - 40)} q-4 -22 -22 -18`} stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={`M${f1(mB[0] - 4)} ${f1(mB[1] - 40)} q-4 -22 -22 -18`} stroke="#a87a4e" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {/* pernas penduradas na frente da mureta */}
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={l < 0 ? -40 : 22} y={58} width={18} height={30} rx={8} fill={pele} stroke={L} strokeWidth={4} />
          <ellipse cx={l * 31} cy={92} rx={20} ry={10} fill={pele} stroke={L} strokeWidth={4} />
          <path d={`M${l * 31 - 10} 86 q10 8 20 0`} stroke="#7a5236" strokeWidth={4} fill="none" strokeLinecap="round" />
          <rect x={l < 0 ? -54 : 10} y={18} width={44} height={46} rx={14} fill={tun} stroke={L} strokeWidth={4} />
          <path d={`M${l * 31} 30 l0 26`} stroke={L} strokeWidth={2.4} opacity={0.35} />
        </g>
      ))}
      {/* colo */}
      <path d="M-70 -8 C-76 10 -74 26 -64 32 C-50 40 -14 38 -4 30 Q0 27 4 30 C14 38 50 40 64 32 C74 26 76 10 70 -8 Z" fill={tun} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-44 14 q8 -6 20 -2 M44 14 q-8 -6 -20 -2" stroke={L} strokeWidth={2.4} fill="none" opacity={0.35} />
      {/* corpo (cortado na cintura) */}
      <g clipPath="url(#e7cgCl)">
        <g transform={`translate(0 ${DY_C})`}>
          <Geazi id="e7cg" a={a} {...CEGO} expr={expr} vira={vira} incl={incl} maoE={maoE} maoD={maoD} olhos={{ abre, estrela, brilho }} />
          {/* remendo na túnica */}
          <g transform="translate(-30 -196) rotate(-8)"><rect x={-12} y={-11} width={24} height={22} rx={3} fill="#a6916c" stroke={L} strokeWidth={2.6} /><path d="M-8 -6 l16 0 M-8 0 l16 0 M-8 6 l16 0" stroke={L} strokeWidth={1.6} opacity={0.4} strokeDasharray="3 3" /></g>
          <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(dx)} 0)`}>
            {/* lama nas pálpebras */}
            {lama > 0.01 && [exE, exD].map((ex, i) => {
              const l = i ? 1 : -1;
              const v = lamaVoa;
              return (
                <g key={i} transform={`translate(${f1(ex + l * 34 * v)} ${f1(-297 - 30 * v + 70 * v * v)}) rotate(${f1(l * 90 * v)}) scale(${f1(0.72 * c01(lama) * (1 - 0.4 * v))})`} opacity={1 - c01(v * 1.4)}>
                  <path d="M-14 -2 C-14 -10 -4 -11 0 -9 C6 -12 15 -8 14 0 C14 7 6 9 0 8 C-7 10 -15 6 -14 -2 Z" fill="#9a7250" stroke={L} strokeWidth={3} strokeLinejoin="round" />
                  <circle cx={-5} cy={-3} r={3} fill="#c09a70" />
                </g>
              );
            })}
            {/* sorriso enorme */}
            {sorriso > 0.01 && (
              <g>
                <g opacity={0.55 * c01(sorriso)}><ellipse cx={-36} cy={-284} rx={11} ry={6.5} fill="#f08a8a" /><ellipse cx={36} cy={-284} rx={11} ry={6.5} fill="#f08a8a" /></g>
                <g transform={`translate(${f1(vira * 4)} -268) scale(${f1(sorriso)})`}>
                  <path d="M-20 -5 Q0 -1 20 -5 Q18 20 0 21 Q-18 20 -20 -5 Z" fill="#8a3a30" stroke={L} strokeWidth={3} strokeLinejoin="round" />
                  <path d="M-16 -3.6 Q0 0 16 -3.6 L15 2.4 Q0 5 -15 2.4 Z" fill="#fff" />
                  <ellipse cx={0} cy={13} rx={8} ry={4.5} fill="#e07a6a" />
                </g>
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ discípulos e Jesus
const JOAO2: Pre = { tunica: "#d9a55e", faixa: "#8a5631", manto: { tipo: "faixa", cor: "#5f86ad", cor2: "#4d7097" }, cabeloTipo: "cacheado", cabelo: "#4a2f1e", barba: "nenhuma", pele: PELE.clara };
type DiscP = Pre & { dy?: number; sq?: [number, number] };
/** Pedro (espelhado: olha pra esquerda; dedoD aponta pra esquerda) e João */
const Discipulos: React.FC<{ a: number; pedro?: DiscP; joao?: DiscP }> = ({ a, pedro = {}, joao = {} }) => {
  const { dy: dyP = 0, sq: sqP = [1, 1], ...pP } = pedro;
  const { dy: dyJ = 0, sq: sqJ = [1, 1], ...pJ } = joao;
  return (
    <g>
      <g transform={`translate(${JOAO_POS.x} ${f1(JOAO_POS.y + dyJ)}) scale(${f1(JOAO_POS.s * sqJ[0])} ${f1(JOAO_POS.s * sqJ[1])})`} filter="url(#t2)">
        <Pessoa2 id="e7jo" {...JOAO2} vira={-0.55} piscar={pisca(a, 9)} {...pJ} />
      </g>
      <g transform={`translate(${PEDRO_POS.x} ${f1(PEDRO_POS.y + dyP)}) scale(${f1(-PEDRO_POS.s * sqP[0])} ${f1(PEDRO_POS.s * sqP[1])})`} filter="url(#t2)">
        <Pessoa2 id="e7pe" {...PEDRO2} vira={0.45} piscar={pisca(a, 4)} {...pP} />
      </g>
    </g>
  );
};

/** Jesus (cor viva, fora do sépia). k = ajoelhado (0..1): o corpo desce e aparece o joelho na frente. */
const JesusEm: React.FC<{ x: number; y: number; s: number; k?: number; p?: Pre; espelha?: boolean }> = ({ x, y, s, k = 0, p = {}, espelha }) => {
  const drop = 100 * k;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(espelha ? -s : s)} ${f1(s)})`} filter="url(#t2)">
      <defs><clipPath id="e7jkCl"><rect x={-400} y={-900} width={800} height={900} /></clipPath></defs>
      {k > 0.01 && <ellipse cx={-6} cy={3} rx={100} ry={12} fill={L} opacity={0.14} />}
            {k > 0.01 && (
        <g opacity={c01(k * 3)}>
          <path d="M-64 -64 C-76 -40 -88 -18 -92 -2 C-56 7 56 7 92 -2 C88 -18 76 -40 64 -64 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-40 -30 q-8 14 -10 28 M36 -30 q8 14 10 28" stroke={L} strokeWidth={2.6} fill="none" opacity={0.4} />
          <ellipse cx={-62} cy={-2} rx={16} ry={8} fill={PELE.media} stroke={L} strokeWidth={3.4} />
        </g>
      )}
      <g clipPath={k > 0.01 ? "url(#e7jkCl)" : undefined}>
        <g transform={`translate(0 ${f1(drop)})`}><Pessoa2 id="e7J" {...JESUS2} {...p} /></g>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ a seta grande (aponta pra baixo; ponta na origem) — quebra em dois
const SETA_TODA = "M-30 -250 L30 -250 L30 -106 L80 -106 L0 0 L-80 -106 L-30 -106 Z";
const SETA_CIMA = "M-30 -250 L30 -250 L30 -176 L14 -162 L1 -180 L-13 -160 L-30 -172 Z";
const SETA_BAIXO = "M-30 -172 L-13 -160 L1 -180 L14 -162 L30 -176 L30 -106 L80 -106 L0 0 L-80 -106 L-30 -106 Z";
const PecaSeta: React.FC<{ d: string; brilho?: boolean }> = ({ d, brilho = true }) => (
  <g>
    <path d={d} fill={L} opacity={0.25} transform="translate(9 11)" />
    <path d={d} fill={VERM} stroke={L} strokeWidth={8} strokeLinejoin="round" />
    {brilho && <path d="M-15 -234 L-15 -186" stroke="#f08a6a" strokeWidth={8} strokeLinecap="round" opacity={0.85} />}
  </g>
);
/** t = segundos desde a quebra (<0 = inteira) */
const SetaGrande: React.FC<{ x: number; y: number; rot?: number; s?: number; t?: number }> = ({ x, y, rot = 0, s = 1, t = -1 }) => {
  if (s <= 0.01) return null;
  if (t < 0) return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`} filter="url(#t2)"><PecaSeta d={SETA_TODA} /></g>;
  const g = 2600, op = 1 - c01((t - 0.3) / 0.3);
  const c1: Pt = [-300 * t, -420 * t + 0.5 * g * t * t], c2: Pt = [260 * t, -160 * t + 0.5 * g * t * t];
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})`} opacity={op} filter="url(#t2)">
      <g transform={`translate(${f1(c1[0])} ${f1(c1[1])}) rotate(${f1(-200 * t)} 0 -212)`}><PecaSeta d={SETA_CIMA} /></g>
      <g transform={`translate(${f1(c2[0])} ${f1(c2[1])}) rotate(${f1(170 * t)} 0 -90)`}><PecaSeta d={SETA_BAIXO} brilho={false} /></g>
    </g>
  );
};
const SETA_ELE: Pt = [CEGO_POS.x, 1146], SETA_PAIS: Pt = [850, 914];
const SETA_IN = E.ele1 - 0.08, PULO0 = E.ou - 0.02, PULO1 = E.pais + 0.06;
/** posição da seta no tempo a (planos 3 e 4) */
const setaEm = (a: number): { x: number; y: number; rot: number; s: number } => {
  const s = pk(a, SETA_IN, 0.32);
  const cai = ir(a, SETA_IN, SETA_IN + 0.18, -160, 0, sai);
  if (a < PULO0) return { x: SETA_ELE[0], y: SETA_ELE[1] + cai - 16 * Math.abs(Math.sin((a - SETA_IN) * 7)), rot: 0, s };
  const [x, y] = arco(a, PULO0, PULO1, SETA_ELE, SETA_PAIS, 260, suave);
  const v = ir(a, PULO0, PULO1, 0, 1, suave);
  const hesita = a > E.respondeu && a < HIT ? 7 * Math.sin(a * 11) : 0;
  return { x, y: y - (v >= 1 ? 16 * Math.abs(Math.sin((a - PULO1) * 7)) : 0), rot: -38 * Math.sin(Math.PI * v) + hesita, s };
};

/** "?" de dúvida em cima da cabeça */
const Interroga: React.FC<{ x: number; y: number; k: number; a: number }> = ({ x, y, k, a }) => k <= 0.01 ? null : (
  <g transform={`translate(${x} ${f1(y + 4 * Math.sin(a * 5))}) rotate(${f1(8 * Math.sin(a * 3))}) scale(${f1(k)})`} filter="url(#t2)">
    <text y={28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill="#fffaf0" stroke={L} strokeWidth={8} paintOrder="stroke">?</text>
  </g>
);

/** o mundo do cego: cenário + mureta + tigela + cego + discípulos (tudo o que fica sépia) */
const Mundo: React.FC<{ a: number; pais?: PaisP; cego: CegoP; disc?: { pedro?: DiscP; joao?: DiscP } | null; moedas?: number; tlim?: number; extra?: React.ReactNode }> = ({ a, pais = {}, cego, disc, moedas = 2, tlim = 0, extra }) => (
  <g>
    <Cenario a={a} pais={pais} />
    <Mureta />
    <Tigela moedas={moedas} tlim={tlim} />
    <CegoSentado {...cego} />
    {extra}
    {disc && <Discipulos a={a} pedro={disc.pedro} joao={disc.joao} />}
  </g>
);
const Sepia: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#e7sep)">{children}</g>;

// ================================================================== e71 — "Três: um cego de nascença."
const MOEDA0 = E.nascenca + 0.28, MOEDA1 = MOEDA0 + 0.36; // moedinha voa e cai na tigela
const cena1 = (a: number) => {
  const ouve = ir(a, MOEDA1 - 0.06, MOEDA1 + 0.3, 0, 1, suave);
  const bate = 0;
  const cego: CegoP = {
    a, vira: mix(0.1 * Math.sin(a * 0.9), -0.55, ouve), incl: mix(3 * Math.sin(a * 1.1), -7, ouve), expr: ouve > 0.5 ? "sorri" : "calmo",
    maoE: [mix(-46, -66, ouve), mix(-124, -140, ouve)], cai: bate,
  };
  const voando = a >= MOEDA0 && a < MOEDA1;
  const [mx, my] = arco(a, MOEDA0, MOEDA1, [680, 1140], [TIGELA[0] + 8, TIGELA[1] - 34], 180, lin);
  const tlim = bump(a, MOEDA1, 0.02, 0.25);
  return (
    <g>
      <DefsSepia />
      <Sepia>
        <Mundo a={a} cego={cego} moedas={a >= MOEDA1 ? 3 : 2} tlim={tlim} extra={
          <g>
            {voando && <g transform={`translate(${f1(mx)} ${f1(my)}) rotate(${f1(a * 900)})`}><ellipse rx={11} ry={11 * Math.abs(Math.cos(a * 18))} fill="#efc35a" stroke={L} strokeWidth={2.6} /></g>}
            {a > MOEDA1 && a < MOEDA1 + 0.5 && (
              <g transform={`translate(${TIGELA[0]} ${TIGELA[1] - 56})`} opacity={1 - c01((a - MOEDA1) / 0.5)}>
                {[-1, 0, 1].map((i) => <path key={i} d={`M${i * 22} ${-6 - Math.abs(i) * -6} l${i * 10} -18`} stroke={L} strokeWidth={4} strokeLinecap="round" transform={`translate(0 ${f1(-20 * c01((a - MOEDA1) / 0.5))})`} />)}
              </g>
            )}
          </g>
        } />
      </Sepia>
    </g>
  );
};
const cam1: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.58, 1.66, lin), ir(a, de, ate, 340, 330, lin), 1330];
const letCego = (a: number) => (
  <Letreiro x={LX} y={LY} tam={LT} linhas={[[{ t: "CEGO DE" }], [{ t: "NASCENÇA", cor: VERM }]]}
    ks={[pk(a, E.cego - 0.08, 0.32) * some(a, P2 + 0.45, 0.18), pk(a, E.nascenca - 0.08, 0.32) * some(a, P2 + 0.45, 0.18)]} />
);
const hud1 = (a: number) => (
  <g>
    <Rastreador a={a} />
    {letCego(a)}
    <Carimbo3 a={a} x={540} y={720} r={140} rot={-10} />
  </g>
);

// ================================================================== e72 — "Os discípulos perguntaram:"
const VIRA2 = E.quem - 0.06; // os dois viram pro cego e Pedro aponta
const discEm2 = (a: number): { pedro: DiscP; joao: DiscP } => {
  const cochicho = a < VIRA2;
  const viu = ir(a, VIRA2, VIRA2 + 0.22, 0, 1, sai);
  const aponta = ir(a, VIRA2 + 0.05, VIRA2 + 0.3, 0, 1, sai);
  const aceno = cochicho ? 4 * Math.sin(a * 9) : 0; // Pedro concorda com a cabeça
  return {
    pedro: {
      expr: cochicho ? "calmo" : "firme", vira: cochicho ? -0.5 : mix(-0.5, 0.6, viu), incl: cochicho ? -4 + aceno : 0,
      maoD: [mix(66, 108, aponta), mix(-128, -262, aponta)], dedoD: aponta > 0.4, maoE: [-40, -170],
    },
    joao: {
      expr: cochicho ? "fala" : "triste", boca: cochicho ? Math.abs(Math.sin(a * 17)) : 0, vira: cochicho ? -0.7 : -0.6, incl: cochicho ? -12 : mix(-12, -2, viu),
      maoE: cochicho ? [-24, -266] : [mix(-24, -40, viu), mix(-266, -232, viu)], maoD: [62, -140], dy: cochicho ? 0 : 0,
    },
  };
};
const cena2 = (a: number) => {
  const disc = discEm2(a);
  return (
    <g>
      <DefsSepia />
      <Sepia>
        <Mundo a={a} cego={{ a, vira: -0.2, incl: 4 * Math.sin(a * 1.1) }} disc={disc} moedas={3} extra={null} />
      </Sepia>
      {/* cochicho: ondinhas saindo da boca de João pro ouvido de Pedro */}
      {a < VIRA2 && [0, 1, 2].map((i) => {
        const t = ((a * 1.8 + i / 3) % 1);
        return <path key={i} d={`M${f1(866 - 40 * t)} ${f1(1268 - 6 * t)} q-8 10 0 20`} stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={(1 - t) * 0.8} filter="url(#t2)" />;
      })}
      <Interroga x={PEDRO_POS.x + 10} y={1180} k={pk(a, E.quem - 0.02, 0.3)} a={a} />
      <Interroga x={JOAO_POS.x + 6} y={1172} k={pk(a, E.pecou - 0.04, 0.3)} a={a + 1} />
    </g>
  );
};
const cam2: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, VIRA2, ate, 0, 1, suave);
  return [mix(ir(a, de, VIRA2, 1.8, 1.86, lin), 1.74, p), mix(800, 700, p), 1362];
};
const letQuem = (a: number, fora = 99) => (
  <Letreiro x={LX} y={LY} tam={LT} linhas={[[{ t: "QUEM" }], [{ t: "PECOU?", cor: VERM }]]}
    ks={[pk(a, E.quem - 0.06, 0.32) * some(a, fora, 0.18), pk(a, E.pecou - 0.08, 0.32) * some(a, fora, 0.18)]} />
);
const hud2 = (a: number) => (
  <g>
    <Rastreador a={a} />
    {letCego(a)}
    {letQuem(a)}
  </g>
);

// ================================================================== e73 — "ele ou os pais?"
const cena3 = (a: number) => {
  const sP = setaEm(a);
  const ele = ir(a, E.ele1, E.ele1 + 0.22, 0, 1, sai); // o cego encolhe, cabeça baixa
  const pais = ir(a, E.pais - 0.02, E.pais + 0.2, 0, 1, sai);
  const [sx, sy] = amassa(a, [E.ele1 + 0.02], 0.1, 0.34);
  const pais2: PaisP = pais > 0
    ? { exprM: "espanto", exprP: "triste", maoM: [mix(-60, -24, pais), mix(-150, -262, pais)], encolhe: pais }
    : { exprM: "calmo", exprP: "calmo" };
  return (
    <g>
      <DefsSepia />
      <Sepia>
        <Mundo a={a} pais={pais2} moedas={3}
          cego={{ a, vira: mix(-0.2, 0.15, ele), incl: mix(2, 9, ele), expr: ele > 0.4 ? "triste" : "calmo", sq: [sx, sy], maoE: [-30, mix(-124, -150, ele)] }}
          disc={{ pedro: { expr: "firme", vira: 0.6, maoD: [108, -262], dedoD: true, maoE: [-40, -170] }, joao: { expr: "triste", vira: -0.6, incl: -2, maoE: [-40, -232] } }} />
      </Sepia>
      <SetaGrande x={sP.x} y={sP.y} rot={sP.rot} s={sP.s} />
    </g>
  );
};
const cam3: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.12, 1.17, lin), 556, 1063];
const hud3 = (a: number) => (
  <g>
    <Rastreador a={a} />
    {letQuem(a)}
  </g>
);

// ================================================================== e74 — "Jesus respondeu: nenhum dos dois."
const J4 = { x: 560, y: 1742, s: 1.42 };
const ERGUE = E.respondeu - 0.02;
const fala = (a: number, t0: number, t1: number) => (a >= t0 && a < t1 ? 0.35 + 0.65 * Math.abs(Math.sin((a - t0) * 17)) : 0);
const cena4 = (a: number) => {
  const aa = congela(a, [HIT], 3);
  const anda = ir(a, P4, ERGUE - 0.04, 0, 1, Easing.out(Easing.quad));
  const jx = mix(1210, J4.x, anda);
  const passos = anda * 4;
  const bob = anda < 1 ? -14 * Math.abs(Math.sin(passos * Math.PI)) : 0;
  const ergue = ir(aa, ERGUE, ERGUE + 0.26, 0, 1, sai);
  const empurra = bump(aa, HIT, 0.05, 0.3);
  const quebrou = a >= HIT;
  const sP = setaEm(Math.min(aa, HIT));
  const tq = aa - HIT;
  const ouve = ir(a, E.respondeu, E.respondeu + 0.3, 0, 1, suave);
  const susto = ir(a, HIT, HIT + 0.12, 0, 1, sai);
  const alivio = ir(aa, HIT + 0.25, HIT + 0.6, 0, 1, suave);
  const boca = fala(a, E.nenhum, E.dois + 0.55);
  const pais: PaisP = { exprM: alivio > 0.5 ? "calmo" : "espanto", exprP: alivio > 0.5 ? "calmo" : "triste", maoM: [mix(-24, -60, alivio), mix(-262, -150, alivio)], encolhe: 1 - alivio };
  const mao: Pt = [mix(66, 92 + 8 * empurra, ergue), mix(-128, -318 - 10 * empurra, ergue)];
  const maoW: Pt = [jx + mao[0] * J4.s, J4.y + mao[1] * J4.s];
  return (
    <g>
      <DefsSepia />
      <Sepia>
        <Mundo a={a} pais={pais} moedas={3}
          cego={{ a, vira: mix(0.15, 0.6, ouve), incl: mix(9, -4, ouve), expr: susto > 0.5 ? "espanto" : "triste", maoE: [-30, -150] }}
          disc={{
            pedro: { expr: quebrou ? "espanto" : "calmo", vira: mix(0.6, 0.2, ouve), maoD: [66, -128], maoE: [-66, -128], dy: -8 * bump(a, HIT + 0.02, 0.04, 0.25) },
            joao: { expr: quebrou ? "espanto" : "calmo", vira: -0.6, maoE: [-66, -128], dy: -8 * bump(a, HIT + 0.05, 0.04, 0.25) },
          }} />
      </Sepia>
      {/* Jesus (a única cor) */}
      <circle cx={jx} cy={J4.y - 230 * J4.s} r={260} fill="#ffe7a8" opacity={0.35} filter="url(#nev2)" />
      <JesusEm x={jx} y={J4.y + bob} s={J4.s} p={{ expr: boca > 0 ? "fala" : "calmo", boca: boca || undefined, vira: mix(-0.3, 0.35, ergue), maoD: mao, maoE: [-66, -128], incl: 3 * ergue }} />
      {/* onda dourada da mão no "nenhum" */}
      {quebrou && tq < 0.5 && <circle cx={maoW[0]} cy={maoW[1]} r={30 + 420 * sai(c01(tq / 0.5))} fill="none" stroke={DOURADO} strokeWidth={14 * (1 - c01(tq / 0.5))} opacity={0.9} />}
      <SetaGrande x={sP.x} y={sP.y} rot={sP.rot} s={sP.s} t={quebrou ? tq : -1} />
      {quebrou && tq < 0.45 && (
        <g transform={`translate(${sP.x} ${sP.y - 170})`}>
          <g transform={`rotate(${f1(a * 120)}) scale(${f1(1 + 2 * c01(tq / 0.45))})`} opacity={1 - c01(tq / 0.45)}><Cintila r={70} cor="#fff6d8" /></g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const g = (i / 6) * Math.PI * 2 + 0.3, r0 = 60 + 220 * sai(c01(tq / 0.45));
            return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} l${f1(Math.cos(g) * 40)} ${f1(Math.sin(g) * 40)}`} stroke={L} strokeWidth={7} strokeLinecap="round" opacity={1 - c01(tq / 0.45)} />;
          })}
        </g>
      )}
    </g>
  );
};
const cam4: Plano["cam"] = (a, de, ate) => camT(ir(a, de, ate, 1.28, 1.36, lin) + 0.04 * bump(a, HIT, 0.03, 0.4), 600, 1182, a, [HIT], 18);
const letNenhum = (a: number, fora = 99) => {
  const [sx, sy] = amassa(a, [HIT], 0.2, 0.34);
  return (
    <Letreiro x={LX} y={LY} tam={LT} sq={[sx, sy]} linhas={[[{ t: "NENHUM", cor: VERM }], [{ t: "DOS DOIS" }]]}
      ks={[pk(a, HIT - 0.06, 0.3) * some(a, fora, 0.18), pk(a, E.dos - 0.06, 0.3) * some(a, fora, 0.18)]} />
  );
};
const hud4 = (a: number) => (
  <g>
    <Rastreador a={a} />
    {letQuem(a, E.jesus + 0.15)}
    {letNenhum(a)}
    <Etiqueta texto="JO 9:3" de={fr(HIT + 0.14)} x={300} y={672} tam={60} rot={-3} />
    {bump(a, HIT, 0.02, 0.28) > 0.01 && <rect x={0} y={0} width={1080} height={1920} fill="#fff4d6" opacity={0.3 * bump(a, HIT, 0.02, 0.28)} />}
  </g>
);

// ================================================================== e75 — "Fez lama, passou nos olhos, e ele enxergou."
const J5 = { x: 470, y: 1668, s: 1.3 };
const AJOELHA = [P5 + 0.02, P5 + 0.22] as const;   // desce
const TERRA = [E.fez + 0.12, E.lama + 0.36] as const; // o gesto na terra
const LEVANTA = [E.lama + 0.4, E.passou + 0.14] as const; // sobe e leva a mão aos olhos
const ESFREGA = [E.passou + 0.2, E.olhos + 0.42] as const; // passa nos olhos
const TIRA = [E.e - 0.12, E.ele2 + 0.05] as const; // tira a mão
/** mão de Jesus nos olhos do cego (coords do corpo de Jesus) */
const MAO_OLHO: Pt = [(OLHOS_CEGO[0] + 26 - J5.x) / J5.s, (OLHOS_CEGO[1] - J5.y) / J5.s];
const cena5 = (a: number) => {
  const k = Math.min(ir(a, AJOELHA[0], AJOELHA[1], 0, 1, sai), 1 - ir(a, LEVANTA[0], LEVANTA[0] + 0.28, 0, 1, suave));
  const drop = 100 * k;
  const mexe = a > TERRA[0] && a < TERRA[1] ? 1 : 0;
  const maoTerra: Pt = [-84 + 8 * Math.sin(a * 24) * mexe, -drop - 14 + 4 * Math.cos(a * 24) * mexe];
  const sobe = ir(a, LEVANTA[0], LEVANTA[1], 0, 1, suave);
  const esfrega = a > ESFREGA[0] && a < ESFREGA[1] ? Math.sin((a - ESFREGA[0]) * 9) : 0;
  const tira = ir(a, TIRA[0], TIRA[1], 0, 1, suave);
  const maoOlho: Pt = [MAO_OLHO[0] - 10 + 14 * esfrega, MAO_OLHO[1] + 4];
  const repouso: Pt = [-66, -128];
  let maoE: Pt = sobe < 1 ? [mix(maoTerra[0], maoOlho[0], sobe), mix(maoTerra[1], maoOlho[1], sobe) - 40 * Math.sin(Math.PI * sobe)] : maoOlho;
  if (k < 0.01 && sobe <= 0) maoE = repouso;
  if (tira > 0) maoE = [mix(maoOlho[0], repouso[0], tira), mix(maoOlho[1], repouso[1], tira)];
  if (a < AJOELHA[1] - 0.08) maoE = [mix(repouso[0], maoTerra[0], ir(a, P5, AJOELHA[1] - 0.08, 0, 1, suave)), mix(repouso[1], maoTerra[1], ir(a, P5, AJOELHA[1] - 0.08, 0, 1, suave))];
  const kLama = pk(a, E.lama + 0.02, 0.3) * (1 - c01((a - ESFREGA[1]) / 0.15));
  const lamaOlho = ir(a, E.passou + 0.3, E.olhos + 0.2, 0, 1, suave);
  const lamaVoa = ir(a, ENX - 0.02, ENX + 0.45, 0, 1, lin);
  // os olhos abrem
  const abre = a < ENX ? 0 : Math.min(1.15, ir(a, ENX, ENX + 0.1, 0, 1.15, sai)) - 0.15 * ir(a, ENX + 0.1, ENX + 0.3, 0, 1, suave);
  const estrela = pk(a, ENX + 0.1, 0.35) * (1 - ir(a, ENX + 0.62, ENX + 0.8, 0, 1, suave));
  const brilho = bump(a, ENX + 0.04, 0.05, 0.6);
  const sorriso = ir(a, ENX + 0.06, ENX + 0.3, 0, 1, sai) * (1 + 0.1 * bump(a, ENX + 0.3, 0.06, 0.3));
  const viva = ir(a, ENX + 0.22, ENX + 0.5, 0, 1, sai);
  const pula = 26 * bump(a, ENX + 0.3, 0.12, 0.3);
  const cego: CegoP = {
    a, abre, estrela, brilho, sorriso, lama: lamaOlho, lamaVoa,
    expr: a >= ENX ? "sorri" : "calmo",
    vira: a < ENX ? mix(0.25, 0.1, sobe) : mix(0.1, -0.15, viva), incl: a < ENX ? mix(-4, -10, lamaOlho) + 2 * Math.sin(a * 1.4) : mix(-6, 4, viva),
    maoE: [mix(-30, -112, viva), mix(-150, -300, viva)], maoD: viva > 0 ? [mix(MAO_BENGALA[0], 112, viva), mix(MAO_BENGALA[1], -300, viva)] : MAO_BENGALA,
    cai: ir(a, ENX + 0.2, ENX + 0.55, 0, 1, lin), pula,
  };
  // a onda de cor
  const R = ir(a, ENX - 0.02, ENX + 0.95, 0, 2500, Easing.in(Easing.quad));
  const fe = c01((a - ENX) / 1.0);
  const disc = { pedro: { expr: (a > ENX + 0.4 ? "sorri" : "calmo") as ExprP2, vira: 0.5, maoE: [-66, -128] as Pt, maoD: [66, -128] as Pt }, joao: { expr: (a > ENX + 0.45 ? "sorri" : "calmo") as ExprP2, vira: -0.6 } };
  const pais: PaisP = a > ENX + 0.5 ? { exprM: "sorri", exprP: "sorri", aceno: ir(a, ENX + 0.55, ENX + 0.75, 0, 1, sai), maoM: [-30, -232] } : { exprM: "calmo", exprP: "calmo" };
  const mundo = <Mundo a={a} pais={pais} moedas={3} cego={cego} disc={disc} />;
  return (
    <g>
      <DefsSepia />
      {R > 1 && (
        <defs>
          <radialGradient id="e7gw" gradientUnits="userSpaceOnUse" cx={OLHOS_CEGO[0]} cy={OLHOS_CEGO[1]} r={f1(R)}>
            <stop offset={0} stopColor="#000" /><stop offset={0.84} stopColor="#000" /><stop offset={1} stopColor="#fff" />
          </radialGradient>
          <mask id="e7mw" maskUnits="userSpaceOnUse" x={-400} y={-400} width={1880} height={2720}>
            <rect x={-400} y={-400} width={1880} height={2720} fill="url(#e7gw)" />
          </mask>
        </defs>
      )}
      {R > 1 && mundo}
      {R < 2400 && <g mask={R > 1 ? "url(#e7mw)" : undefined}><Sepia>{mundo}</Sepia></g>}
      {/* frente da onda: anel dourado */}
      {R > 1 && fe < 1 && <circle cx={OLHOS_CEGO[0]} cy={OLHOS_CEGO[1]} r={f1(R * 0.92)} fill="none" stroke="#ffe7a0" strokeWidth={f1(60 * (1 - fe))} opacity={0.75 * (1 - fe)} filter="url(#bri2)" />}
      {/* a lama na terra (um montinho, sem nojeira) */}
      {a > TERRA[0] - 0.02 && (
        <g transform={`translate(${f1(J5.x - 92 * J5.s)} ${J5.y - 4}) scale(${f1(pk(a, TERRA[0] - 0.02, 0.3))})`} filter="url(#t2)">
          <ellipse rx={40} ry={12} fill="#6f4a30" stroke={L} strokeWidth={3.4} />
          <ellipse cx={-8} cy={-3} rx={10} ry={3} fill="#b08a62" />
        </g>
      )}
      {/* Jesus */}
      <JesusEm x={J5.x} y={J5.y} s={J5.s} k={k} p={{
        expr: a > ENX + 0.1 ? "sorri" : "calmo", vira: a < LEVANTA[0] ? -0.5 : a < TIRA[1] ? -0.65 : -0.35, incl: a < LEVANTA[0] ? -10 * k : -8, maoE, maoD: [60, -132],
        objE: kLama > 0.01 ? <g transform={`scale(${f1(kLama)})`}><circle cx={-12} cy={-8} r={10} fill="#8a6242" stroke={L} strokeWidth={2.6} /><circle cx={-15} cy={-11} r={3} fill="#b08a62" /></g> : undefined,
      }} />
      {/* poeirinha quando a mão toca a terra */}
      {a > TERRA[0] - 0.05 && a < TERRA[0] + 0.45 && [-1, 0, 1].map((i) => {
        const t = c01((a - TERRA[0] + 0.05) / 0.5);
        return <circle key={i} cx={J5.x - 84 * J5.s + i * 30 * t * 2} cy={J5.y - 10 - 26 * t} r={10 + 8 * t} fill="#e9dcc0" stroke={L} strokeWidth={2.4} opacity={(1 - t) * 0.9} />;
      })}
      {/* cintilas dos olhos abrindo */}
      {brilho > 0.02 && [-1, 1].map((l) => <g key={l} transform={`translate(${f1(OLHOS_CEGO[0] + l * 26)} ${f1(OLHOS_CEGO[1] - 30 * CEGO_POS.s * 0 - 4)}) rotate(${f1(a * 60)})`}><Cintila r={30 * brilho} cor="#fff6d8" /></g>)}
      {a > ENX && a < ENX + 0.9 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const t = c01((a - ENX) / 0.9), g = (i / 8) * Math.PI * 2 + 0.4, r = 110 + 300 * sai(t);
        return <g key={i} transform={`translate(${f1(OLHOS_CEGO[0] + Math.cos(g) * r)} ${f1(OLHOS_CEGO[1] + Math.sin(g) * r * 0.9)}) rotate(${f1(a * 180 + i * 40)})`} opacity={1 - t}><Cintila r={i % 2 ? 16 : 24} cor={i % 3 ? "#fff3c4" : DOURADO} /></g>;
      })}
    </g>
  );
};
const cam5: Plano["cam"] = (a, de) => {
  const close = ir(a, LEVANTA[0] - 0.05, E.olhos - 0.05, 0, 1, suave);
  const abre = ir(a, ENX + 0.08, ENX + 0.85, 0, 1, suave);
  const z0 = ir(a, de, LEVANTA[0], 1.86, 1.92, lin);
  const z = mix(mix(z0, 2.28, close) + ir(a, E.olhos, ENX, 0, 0.06, lin), 1.16, abre) + 0.05 * bump(a, ENX + 0.05, 0.05, 0.4) + ir(a, ENX + 0.85, FIM, 0, 0.03, lin);
  const x = mix(mix(384, 400, close), 520, abre);
  const y = mix(mix(1415, 1300, close), 1090, abre);
  return [z, x, y];
};
const letEnxergou = (a: number) => (
  <Letreiro x={LX} y={LY} tam={LT} linhas={[[{ t: "ELE" }], [{ t: "ENXERGOU", cor: OURO_TXT }]]}
    ks={[pk(a, E.ele2 - 0.08, 0.32), pk(a, ENX - 0.06, 0.32) * (1 + 0.1 * bump(a, ENX + 0.3, 0.05, 0.3))]} />
);
const hud5 = (a: number) => (
  <g>
    <Rastreador a={a} />
    {letNenhum(a, P5 + 0.32)}
    {letEnxergou(a)}
  </g>
);

// ================================================================== planos
export const PLANOS_CEGO: Plano[] = [
  // 1 · "Três: um cego de nascença." — carimbo 3 → slot 3; o cego na mureta (mundo sépia); moedinha na tigela
  { de: P1, fundo: "nenhum", cam: cam1, cena: cena1, hud: hud1 },
  // 2 · "Os discípulos perguntaram:" — Pedro e João cochicham; "quem" = viram e apontam; QUEM PECOU?
  { de: P2, flash: false, fundo: "nenhum", cam: cam2, cena: cena2, hud: hud2 },
  // 3 · "ele ou os pais?" — plano aberto; a seta cai no cego e pula pros pais na janela
  { de: P3, flash: false, fundo: "nenhum", cam: cam3, cena: cena3, hud: hud3 },
  // 4 · "Jesus respondeu: nenhum dos dois." — Jesus entra, mão erguida; slot 3 vira balão; NENHUM = HIT, a seta quebra
  { de: P4, flash: false, fundo: "nenhum", cam: cam4, cena: cena4, hud: hud4 },
  // 5 · "Fez lama, passou nos olhos, e ele enxergou." — ajoelha, lama, passa nos olhos; os olhos abrem e a cor volta em onda
  { de: P5, flash: false, fundo: "nenhum", cam: cam5, cena: cena5, hud: hud5 },
];
