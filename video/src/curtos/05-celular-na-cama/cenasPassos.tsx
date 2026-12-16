// Curto 05 — PASSOS: L1 · P1 · P2 (T.L1−0,17 → T.V1−0,15) e P3 · P3b (T.P3−0,15 → T.F1−0,2). Prefixo de ids: "ps".
// Costura: rastreador "1 · 2 · 3" (cartão de papel, canto sup. esq.) em todos os planos; carimbo grande na entrada de cada passo,
// que voa pro rastreador e acende o passo. O "?" dourado fica pequeno no canto sup. dir. pulsando até P3, quando voa e vira a LUZ de Deus.
//   ps1  L1   o Terceiro agarrado ao travesseiro do meio; 3 cartas caem; um casco puxa ele pela perna (estica) e ele sai voando.
//   ps2  P1   close do Carneiro: carimbo "1"; a aliança se desenha nos olhos e vira óculos de aliança; o Terceiro tenta chamar, leva "ting".
//   ps3  P1   "como Jó fez": Jó aparece numa nuvem com os mesmos óculos, mão no peito e joinha; etiqueta JÓ 31:1.
//   ps4  P1   Sala: o Terceiro é jogado na caminha, cobertorzinho, carrega; "fora": a porta fecha (BAM) e a fresta de luz some.
//   ps5  P2   carimbo "2"; casal deitado de frente, conversando e rindo sob o abajur; relógio 10 MIN + ampulheta.
//   ps6  P2   um cobertor só cai e cobre os dois; eles se aproximam; calor, corações, termômetro sobe; EC 4:11.
//   ps7  P2   tela dividida: casal quentinho | Carneiro sozinho com o celular, azul, tremendo, gelo e nuvem de neve.
//   ps8  P3   carimbo "3"; o "?" voa do canto e se abre em LUZ na cabeceira; o Terceiro pede "eu!" e é ignorado; DEUS.
//   ps9  P3   casal ajoelhado de mãos dadas orando; "apagar": o abajur apaga (CLIC) e a luz dourada fica.
//   ps10 P3b  cordão de três dobras (ELE creme · ELA coral · DEUS dourado) se trança; EC 4:12.
//   ps11 P3b  o Terceiro tenta cortar (a tesoura quebra) e puxar (o cordão segura); cai sentado; "3 DOBRAS NÃO ROMPEM".
import { React, Easing, T, w, ir, pk, q, Etiqueta, FONTE, COR, VERM, TINTA, VERDE, DOURADO, INICIO, tremor } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import {
  Carneiro, Ovelhinha, CabecaDeitada, MaoCasco, Terceiro, Jo, OculosAlianca, Alianca, InterrogacaoDourada, LuzDeus, Cordao3, Coracao, Calor, Gelo,
  Relogio10, Ampulheta, Tesoura, Cintila, CelularMao, QuartoFrente, Sala, CeuDourado, NaLuz, FIOS, geoTerceiro,
} from "./elenco";
import type { ExprCasal, ExprTer } from "./elenco";
import { acao, congela, arco, QuadroImpacto } from "../../estilo/dinamica";
import { Nuvem2 } from "../../estilo/v2/cenario2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const io = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entraE = Easing.in(Easing.cubic);
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.1, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - io((a - t) / dn));
/** piscada (4 quadros a cada ~3,6 s, defasada por k) */
const pisca = (a: number, k = 0) => (Math.floor((a + 40) * 30) + k * 41) % 109 < 4;
/** respiração (escala vertical, pivô nos pés) */
const resp = (a: number, k = 0, amp = 0.012) => 1 + amp * Math.sin(a * 2.3 + k);
/** boca de quem conversa (0..1) */
const conversa = (a: number, k = 0) => 0.25 + 0.6 * Math.abs(Math.sin(a * 13 + k)) * (0.6 + 0.4 * Math.sin(a * 3.1 + k));
/** câmera com tremor */
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 14): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};
/** ponto da cena → tela (mesma trava da câmera da Montagem) */
const naTela = ([z, x, y]: Cam, [px, py]: Pt): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [540 + (px - cx) * z, 960 + (py - cy) * z];
};
/** Etiqueta usa quadros absolutos do vídeo (o vídeo começa em a = −INICIO) */
const qa = (t: number) => q(t + INICIO);

// ------------------------------------------------------------------ marcas na fala
const M = {
  tres: w("L1", "Três"), passos: w("L1", "passos"), tirar: w("L1", "tirar"), cama: w("L1", "cama"),
  um: w("P1", "Um"), alianca: w("P1", "aliança"), olhos: w("P1", "olhos"), como: w("P1", "como"), jo: w("P1", "Jó"), fez: w("P1", "fez"),
  oCel: w("P1", "O"), celular: w("P1", "celular"), dorme: w("P1", "dorme"), fora: w("P1", "fora"), quarto: w("P1", "quarto"),
  dois: w("P2", "Dois"), ultimos: w("P2", "últimos"), minutos: w("P2", "minutos"), voces: w("P2", "vocês"),
  se: w("P2", "Se"), dois2: w("P2", "dois", 2), dormem: w("P2", "dormem"), juntos: w("P2", "juntos"), aquecem: w("P2", "aquecem"),
  mas: w("P2", "Mas"), um2: w("P2", "um"), sozinho: w("P2", "sozinho"), como2: w("P2", "como"), aquecer: w("P2", "aquecer"),
  tres3: w("P3", "três"), terceiro: w("P3", "terceiro"), na: w("P3", "na"), cama3: w("P3", "cama"), deus: w("P3", "Deus"),
  orem: w("P3", "Orem"), juntos3: w("P3", "juntos"), apagar: w("P3", "apagar"), luz: w("P3", "luz"),
  cordao: w("P3b", "cordão"), tresB: w("P3b", "três"), dobras: w("P3b", "dobras"), nao: w("P3b", "não"), rompe: w("P3b", "rompe"), com: w("P3b", "com"), facil: w("P3b", "facilidade"),
};
const S1 = T.L1 - 0.17; // início do módulo (trecho 1)
const S2 = T.P3 - 0.15; // início do trecho 2 (depois do CTA)

// ------------------------------------------------------------------ rastreador "1 · 2 · 3" (hud, canto superior esquerdo)
const SLOT_X = [118, 195, 272], SLOT_Y = 330;
const CARIMBOS = [M.um, M.dois, M.tres3];
const VOO = 0.85, CHEGA = 1.15; // o carimbo fica `VOO` s e chega ao rastreador em `CHEGA` s
const ACENDE = CARIMBOS.map((t) => t + CHEGA);
const CARTAS_VOAM = M.cama + 0.15; // as 3 cartas do L1 voam pro rastreador
const RASTRO_IN = CARTAS_VOAM + 0.3;
const FIM_CHECK = M.facil + 0.55; // o 3º passo ganha o visto

const Visto: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0 L-3 9 L13 -9" stroke={TINTA} strokeWidth={9} />
    <path d="M-12 0 L-3 9 L13 -9" stroke="#fffaf0" strokeWidth={4.4} />
  </g>
);

const Rastreador: React.FC<{ a: number }> = ({ a }) => {
  const kIn = a >= S2 ? 1 : pk(a, RASTRO_IN, 0.4);
  if (kIn <= 0.001) return null;
  const festa = bump(a, FIM_CHECK, 0.05, 0.4);
  return (
    <g transform={`translate(195 330) rotate(-2) scale(${f1(kIn * (1 + 0.08 * festa))}) translate(-195 -330)`} filter="url(#tintaFixa)">
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
      {SLOT_X.map((x, i) => {
        const aceso = a >= ACENDE[i];
        const feito = i < 2 ? a >= ACENDE[i + 1] : a >= FIM_CHECK;
        const ativo = aceso && !feito;
        const pop = aceso ? 0.6 + 0.4 * pk(a, ACENDE[i], 0.4) : 1;
        const pul = ativo ? 1.12 + 0.05 * Math.sin(a * 6) : 1;
        const fundo = feito ? VERDE : ativo ? VERM : "#e6d7b8";
        const corN = aceso ? "#fffaf0" : "#a8977a";
        return (
          <g key={i} transform={`translate(${x} ${SLOT_Y}) scale(${f1(pop * pul)})`}>
            {ativo && <circle r={40 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={6} opacity={0.75} />}
            <circle r={30} fill={fundo} stroke={TINTA} strokeWidth={4.5} />
            <text y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corN}>{i + 1}</text>
            {feito && <g transform="translate(22 -22)"><circle r={13} fill={VERDE} stroke={TINTA} strokeWidth={3} /><Visto s={0.75} /></g>}
          </g>
        );
      })}
    </g>
  );
};

/** carimbo grande do número do passo: cai, amassa e assenta em t; em t+VOO voa pro rastreador */
const CarimboPasso: React.FC<{ a: number; n: number; x: number; y: number; r?: number; rot?: number }> = ({ a, n, x, y, r = 130, rot = -10 }) => {
  const t = CARIMBOS[n - 1];
  if (a < t - 0.14 || a > t + CHEGA) return null;
  const kk = c01((a - (t - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(2.4, 0.88, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.88, 1.06, (kk - 0.28) / 0.32) : mix(1.06, 1, (kk - 0.6) / 0.4);
  const sq = 0.16 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const v = io(c01((a - t - VOO) / (CHEGA - VOO)));
  const tx = mix(x, SLOT_X[n - 1], v), ty = mix(y, SLOT_Y, v) - Math.sin(v * Math.PI) * 120;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.92 ? 1 - (v - 0.92) / 0.08 : 1);
  return (
    <g>
      <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op} filter="url(#tintaFixa)">
        <circle r={r} fill="#fffaf0" opacity={0.88} />
        <circle r={r} fill="none" stroke={VERM} strokeWidth={14} />
        <circle r={r - 22} fill="none" stroke={VERM} strokeWidth={5} />
        <text y={-r * 0.5} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.3} fill={VERM} letterSpacing={4}>PASSO</text>
        <text y={r * 0.52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.25} fill={VERM}>{n}</text>
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={f1((hs(i, n) - 0.5) * r * 1.6)} cy={f1((hs(i, n + 3) - 0.5) * r * 1.6)} r={f1(2 + hs(i, n + 7) * 5)} fill="#fffaf0" opacity={0.6} />)}
      </g>
      <QuadroImpacto a={a} t={t} x={x} y={y} r={r * 1.5} />
    </g>
  );
};

/** o "?" dourado pequeno no canto superior direito (loop aberto), pulsando */
const INTERR: Pt = [930, 330];
const InterrCanto: React.FC<{ a: number }> = ({ a }) => (
  <g transform={`translate(${INTERR[0]} ${f1(INTERR[1] + Math.sin(a * 2.2) * 6)}) rotate(${f1(Math.sin(a * 1.3) * 5)})`}>
    <InterrogacaoDourada k={1} a={a} s={0.32 * (1 + 0.05 * Math.sin(a * 4.4))} />
  </g>
);

// ------------------------------------------------------------------ letreiros
type Parte = { t: string; cor?: string };
/** letreiro de papel com linhas de partes coloridas; ks = entrada de cada linha (0..1) */
const Letreiro: React.FC<{ x?: number; y: number; linhas: Parte[][]; tam: number; ks: number[]; rot?: number }> = ({ x = 540, y, linhas, tam, ks, rot = -2 }) => {
  const k0 = ks[0] ?? 0;
  if (k0 <= 0.001) return null;
  const largs = linhas.map((l, i) => l.reduce((s, p) => s + p.t.length, 0) * tam * 0.5 * (i === 0 ? 1 : c01((ks[i] ?? 0) * 1.5)));
  const nVis = 1 + linhas.slice(1).reduce((s, _, i) => s + c01((ks[i + 1] ?? 0) * 1.5), 0);
  const wd = Math.max(...largs) + tam * 0.9, lh = tam * 1.08, h = lh * nVis + tam * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k0)})`} filter="url(#tintaFixa)">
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
/** etiqueta de painel pipocando */
const Tag: React.FC<{ x: number; y: number; txt: string; k: number; fundo: string; corT?: string; rot?: number; tam?: number }> = ({ x, y, txt, k, fundo, corT = "#fffaf0", rot = -3, tam = 56 }) => {
  if (k <= 0.001) return null;
  const wd = txt.length * tam * 0.52 + tam * 0.9, h = tam * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k)})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={TINTA} opacity={0.25} transform="translate(6 8)" />
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={fundo} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={corT} letterSpacing={1}>{txt}</text>
    </g>
  );
};
/** onomatopeia em tinta (CLIC, BAM, TING) */
const Onoma: React.FC<{ x: number; y: number; txt: string; k: number; cor?: string; rot?: number; tam?: number }> = ({ x, y, txt, k, cor = "#fffaf0", rot = -8, tam = 72 }) => {
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f1(k)})`}>
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={TINTA} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{txt}</text>
    </g>
  );
};
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - io(c01((a - t) / d));

/** hud comum: rastreador + "?" no canto (até P3) */
const hudBase = (a: number, interr = true) => (
  <g>
    {interr && <InterrCanto a={a} />}
    <Rastreador a={a} />
  </g>
);

// ------------------------------------------------------------------ peças desenhadas aqui
/** termômetro de papel (centro do bulbo na origem). nivel 0..1. */
const Termometro: React.FC<{ nivel: number; s?: number }> = ({ nivel, s = 1 }) => {
  const n = c01(nivel), alt = 230, topo = -40 - alt * n;
  const corL = n > 0.55 ? "#e8574d" : n > 0.3 ? "#f08a6b" : "#7fb8e6";
  return (
    <g transform={`scale(${s})`}>
      <rect x={-22} y={-300} width={44} height={290} rx={22} fill="#fffaf0" stroke={TINTA} strokeWidth={5} />
      <rect x={-9} y={f1(topo)} width={18} height={f1(-topo)} fill={corL} />
      <circle r={38} fill={corL} stroke={TINTA} strokeWidth={5} />
      <circle cx={-11} cy={-11} r={9} fill="#fff" opacity={0.55} />
      {[0.25, 0.5, 0.75].map((u) => <path key={u} d={`M22 ${f1(-40 - alt * u)} l14 0`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};

/** colcha de retalhos solta (a que cai do alto em P2): mesma silhueta do cobertor da cama de frente */
const Colcha: React.FC<{ onda: number }> = ({ onda }) => {
  const top = (x: number) => 1112 + Math.sin(x * 0.012 + onda) * 14 * c01(Math.abs(onda) / 2 + 0.3);
  const xs = Array.from({ length: 9 }, (_, i) => mix(160, 920, i / 8));
  const d = `M${xs.map((x) => `${f1(x)} ${f1(top(x))}`).join(" L")} L950 1560 L130 1560 Z`;
  const cores = ["#c98a5a", "#7d9c6a", "#e2b65a", "#c97b63", "#8fa3c0", "#e8c39a"];
  return (
    <g filter="url(#t2)">
      <clipPath id="psColC"><path d={d} /></clipPath>
      <path d={d} fill="#e2b65a" />
      <g clipPath="url(#psColC)">
        {Array.from({ length: 10 }, (_, i) => Array.from({ length: 6 }, (_, j) => (
          <rect key={`${i}-${j}`} x={110 + i * 86} y={1090 + j * 80} width={86} height={80} fill={cores[(i * 2 + j * 3) % cores.length]} stroke={TINTA} strokeWidth={1.6} strokeDasharray="6 5" opacity={0.95} />
        )))}
      </g>
      <path d={d} fill="none" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** coração que sobe e some (ciclo) */
const CoracoesSobem: React.FC<{ a: number; x: number; y: number; k: number; n?: number; alt?: number; s?: number }> = ({ a, x, y, k, n = 4, alt = 320, s = 0.45 }) => {
  if (k <= 0.01) return null;
  return (
    <g opacity={k}>
      {Array.from({ length: n }, (_, i) => {
        const ph = (a * 0.55 + i / n) % 1;
        const xx = x + Math.sin(ph * 6 + i * 2) * 40 + (i - (n - 1) / 2) * 50;
        return <g key={i} transform={`translate(${f1(xx)} ${f1(y - ph * alt)}) scale(${f1(s * (0.6 + 0.5 * Math.sin(ph * Math.PI)))})`} opacity={Math.sin(ph * Math.PI)}><Coracao /></g>;
      })}
    </g>
  );
};

/** medalhão redondo com conteúdo recortado */
const Medalhao: React.FC<{ id: string; r: number; borda: string; fundo: string; children: React.ReactNode }> = ({ id, r, borda, fundo, children }) => (
  <g>
    <circle r={r + 6} fill={TINTA} opacity={0.2} transform="translate(5 7)" />
    <circle r={r} fill={fundo} />
    <clipPath id={id}><circle r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke={TINTA} strokeWidth={9} />
    <circle r={r} fill="none" stroke={borda} strokeWidth={5} />
  </g>
);

/** fundo de noite dourada (cena do cordão) */
const FundoCordao: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <defs>
      <radialGradient id="psCdG" cx={540} cy={960} r={1100} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#5b4a63" /><stop offset={0.55} stopColor="#2f2a48" /><stop offset={1} stopColor="#1d1a30" />
      </radialGradient>
      <radialGradient id="psCdL" cx={540} cy={960} r={560} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#ffe9a8" stopOpacity={0.55} /><stop offset={0.5} stopColor="#f2c14e" stopOpacity={0.18} /><stop offset={1} stopColor="#f2c14e" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#psCdG)" />
    <g transform={`rotate(${f1(a * 4)} 540 960)`} opacity={0.16}>
      {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)} 540 960)`} d="M540 960 L480 -700 L600 -700 Z" fill="#ffe9a8" />)}
    </g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#psCdL)" />
    {Array.from({ length: 26 }, (_, i) => {
      const x = hs(i, 1) * 1080, y = 260 + hs(i, 2) * 1400, tw = Math.abs(Math.sin(a * 1.8 + i * 1.7));
      return <g key={i} transform={`translate(${f1(x)} ${f1(y)})`} opacity={0.25 + 0.6 * tw}><Cintila r={4 + 7 * tw} cor="#fff3c4" /></g>;
    })}
  </g>
);

// ================================================================== ps1 — L1 "Três passos pra tirar ele da cama."
const P1 = { trav: [540, 1035] as Pt, sT: 0.8 };
const SOLTA = M.cama + 0.02; // ele se solta do travesseiro
const esticaL1 = (a: number) => {
  if (a < M.tirar) return 1;
  if (a < SOLTA) return mix(1, 2.05, sai(c01((a - M.tirar) / (SOLTA - M.tirar - 0.08)))) + 0.05 * Math.sin(a * 40) * c01((a - M.tirar) / 0.2);
  return mix(2.05, 1, sai(c01((a - SOLTA) / 0.25)));
};
/** pés do Terceiro enquanto agarrado (mãos no travesseiro) */
const pesL1 = (a: number): Pt => {
  const g = geoTerceiro("pe", esticaL1(a));
  return [P1.trav[0], P1.trav[1] + 30 + (-g.yt + 40) * P1.sT];
};
const cenaL1 = (a: number) => {
  const aa = congela(a, [SOLTA], 3);
  const E = esticaL1(aa);
  const g = geoTerceiro("pe", E);
  const preso = aa < SOLTA;
  // voo depois de soltar: cai pra baixo-esquerda girando
  const [fx, fy, fang] = arco(aa, SOLTA, SOLTA + 0.6, pesL1(SOLTA - 0.01), [180, 2300], -160, entraE);
  const [px, py] = preso ? pesL1(aa) : [fx, fy];
  const rotT = preso ? Math.sin(aa * 9) * 2 * c01((aa - M.tirar) / 0.2) : (fang - 90) * 0.8;
  const expr: ExprTer = aa < M.passos ? "maroto" : aa < M.tirar ? "sonso" : preso ? "esforco" : "susto";
  const maos: Pt = [0, g.yt - 40];
  // casco que puxa (vem de baixo, agarra o pé em M.tirar e puxa)
  const chegaM = ir(aa, M.tirar - 0.3, M.tirar, 1, 0, sai);
  const maoY = preso ? py + 18 + chegaM * 700 : mix(py + 18, 2600, io(c01((aa - SOLTA) / 0.35)));
  const maoX = preso ? px : mix(px, 300, c01((aa - SOLTA) / 0.3));
  // reação do casal
  const reageE: ExprCasal = aa < M.tirar ? "desconfia" : preso ? "surpresa" : "ri";
  const reageD: ExprCasal = aa < M.tirar ? "desconfia" : preso ? "medo" : "ri";
  const riK = preso ? 0 : bump(aa, SOLTA + 0.3, 0.1, 0.6);
  return (
    <g>
      <QuartoFrente a={a} luz="tela" cobertor="dois" travesseiros={["esq", "meio", "dir"]} id="psQ1"
        naCama={
          <g filter="url(#t2)">
            <g transform={`translate(335 1112) rotate(${f1(riK * 6 * Math.sin(aa * 20))})`}>
              <CabecaDeitada quem="ele" id="psH1e" vista="lado" virado="frente" lado={1} expr={reageE} luzTela={0.5} olhar={[3, preso ? 2 : 3]} piscar={pisca(a, 1)} boca={riK * 0.6} camada="cabeca" />
            </g>
            <g transform={`translate(745 1112) rotate(${f1(-riK * 6 * Math.sin(aa * 20 + 1))})`}>
              <CabecaDeitada quem="ela" id="psH1a" vista="lado" virado="frente" lado={-1} expr={reageD} luzTela={0.5} olhar={[-3, preso ? 2 : 3]} piscar={pisca(a, 2)} boca={riK * 0.6} camada="cabeca" />
            </g>
          </g>
        }
        naFrente={
          <g>
            {/* casco que puxa */}
            {aa > M.tirar - 0.32 && aa < SOLTA + 0.4 && (
              <g transform={`translate(${f1(maoX)} ${f1(maoY)}) scale(0.62)`} filter="url(#t2)"><MaoCasco quem="ele" rot={0} aberta={preso && aa > M.tirar ? 0 : 0.7} braco={1300} luzTela={0.6} /></g>
            )}
            {/* o Terceiro */}
            <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(rotT)}) scale(${P1.sT})`} filter="url(#t2)">
              <Terceiro id="psT1" expr={expr} touca brilho={0.55} estica={E} a={a} pisca={pisca(a, 3)}
                olhar={aa < M.tres ? [0, 0] : aa < M.tirar ? [2, -4] : [0, 3]}
                maoE={preso ? [maos[0] - 98, maos[1] + 22] : [-110, g.yt - 30]} maoD={preso ? [maos[0] + 98, maos[1] + 22] : [110, g.yt - 30]} rabo={Math.sin(a * 6)} sombra={false} />
            </g>
            {/* "boing" do travesseiro e estrelinhas quando solta */}
            {aa >= SOLTA && aa < SOLTA + 0.5 && (
              <g stroke={TINTA} strokeWidth={5} strokeLinecap="round" opacity={1 - c01((aa - SOLTA) / 0.5)}>
                {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 110} 1010 l${l * 40} -30 M${540 + l * 120} 1050 l${l * 48} 0`} />)}
              </g>
            )}
          </g>
        }
      />
    </g>
  );
};
/** as 3 cartas que caem (hud) e depois voam pro rastreador */
const CartasL1: React.FC<{ a: number }> = ({ a }) => {
  const ts = [M.tres - 0.04, M.tres + 0.14, M.passos - 0.02];
  const pos: Pt[] = [[290, 690], [540, 670], [790, 690]];
  const rots = [-9, 3, 10];
  return (
    <g>
      {ts.map((t, i) => {
        if (a < t) return null;
        const u = c01((a - t) / 0.32);
        const y0 = mix(-260, pos[i][1], entraE(u));
        const [sx, sy] = u >= 1 ? [1 + 0.12 * Math.exp(-9 * (a - t - 0.32)) * Math.cos((a - t - 0.32) * 30), 1 - 0.12 * Math.exp(-9 * (a - t - 0.32)) * Math.cos((a - t - 0.32) * 30)] : [1, 1];
        const v = io(c01((a - CARTAS_VOAM - i * 0.06) / 0.35));
        const x = mix(pos[i][0], SLOT_X[i], v), y = mix(y0 + Math.sin(a * 2.6 + i) * 6 * u, SLOT_Y, v) - Math.sin(v * Math.PI) * 90;
        const s = mix(1, 0.32, v), op = v > 0.9 ? 1 - (v - 0.9) / 0.1 : 1;
        const rot = rots[i] * (1 - v) + (1 - u) * 30 * (i % 2 ? 1 : -1);
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * sx)} ${f1(s * sy)})`} opacity={op} filter="url(#tintaFixa)">
            <rect x={-72} y={-92} width={150} height={190} rx={14} fill={TINTA} opacity={0.25} transform="translate(8 10)" />
            <rect x={-75} y={-95} width={150} height={190} rx={14} fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} />
            <rect x={-60} y={-80} width={120} height={160} rx={8} fill="none" stroke={VERM} strokeWidth={3} strokeDasharray="10 7" />
            <text y={44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={i === 2 ? VERM : TINTA}>{i + 1}</text>
          </g>
        );
      })}
    </g>
  );
};
const hudL1 = (a: number) => (
  <g>
    {hudBase(a)}
    <Letreiro y={470} tam={118} linhas={[[{ t: "3 ", cor: VERM }, { t: "PASSOS" }]]} ks={[pk(a, M.passos - 0.08, 0.32) * some(a, CARTAS_VOAM - 0.12, 0.16)]} />
    <CartasL1 a={a} />
  </g>
);
const camL1: Plano["cam"] = (a) => {
  const z = ir(a, S1, M.um, 1.12, 1.2) + 0.05 * bump(a, M.passos, 0.06, 0.4) + 0.04 * bump(a, M.tirar + 0.1, 0.1, 0.4);
  return camT(z, 540, 1100, a, [SOLTA], 18);
};

// ================================================================== ps2 — P1 "Um: faz uma aliança com os olhos,"
const P2C = { x: 540, y: 1580, s: 3.15 }; // Carneiro em close (sentado)
const OLHO_Y = -189; // linha dos olhos (local, antes da escala do Carneiro)
const ANEL_FIM = M.alianca + 0.36; // o anel termina de se desenhar
const VIRA_OCULOS = M.olhos - 0.12; // anel vira óculos
const TING = M.olhos + 0.38;
/** colcha da frente (close) */
const ColchaClose: React.FC<{ a: number }> = ({ a }) => {
  const d = `M-200 ${f1(1405 + Math.sin(a * 1.4) * 4)} C120 1370 360 1430 560 1400 C760 1372 940 1420 1280 1395 L1280 2200 L-200 2200 Z`;
  const cores = ["#c98a5a", "#7d9c6a", "#e2b65a", "#c97b63", "#8fa3c0"];
  return (
    <g filter="url(#t2)">
      <clipPath id="psCC"><path d={d} /></clipPath>
      <path d={d} fill="#e2b65a" />
      <g clipPath="url(#psCC)">
        {Array.from({ length: 9 }, (_, i) => Array.from({ length: 5 }, (_, j) => (
          <rect key={`${i}-${j}`} x={-200 + i * 170} y={1370 + j * 150} width={170} height={150} fill={cores[(i + j * 2) % 5]} stroke={TINTA} strokeWidth={2.4} strokeDasharray="10 8" />
        )))}
      </g>
      <path d={d} fill="none" stroke={TINTA} strokeWidth={6} />
    </g>
  );
};
const cenaAlianca = (a: number) => {
  const aa = congela(a, [M.um, TING], 3);
  const kAnel = ir(aa, M.alianca - 0.05, ANEL_FIM, 0, 1, io);
  const vira = ir(aa, VIRA_OCULOS - 0.1, VIRA_OCULOS + 0.12, 0, 1, io);
  const expr: ExprCasal = aa < M.um + 0.05 ? "fala" : aa < M.alianca - 0.1 ? "firme" : aa < VIRA_OCULOS ? "surpresa" : "firme";
  const olharAnel: Pt = kAnel > 0 && kAnel < 1 ? [Math.cos(kAnel * Math.PI * 2 - Math.PI / 2) * 4, Math.sin(kAnel * Math.PI * 2 - Math.PI / 2) * 3] : [0, 0];
  const piscaFirme = aa > M.olhos && aa < M.olhos + 0.12;
  const nod = acao(aa, M.olhos, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.3, sobra: 0.2, assenta: 0.35 }) - (aa > M.olhos + 0.6 ? 1 : 0) * 0;
  const incl = aa < M.olhos ? Math.sin(aa * 1.7) * 2 : 3 * Math.sin(Math.PI * c01((aa - M.olhos) / 0.4)) * (1 - 0 * nod);
  const desvia = ir(aa, TING - 0.25, TING - 0.1, 0, -0.18) * (1 - ir(aa, TING + 0.4, TING + 0.6, 0, 1));
  // Terceiro tentando chamar (sobe pela direita, leva o "ting" e afunda)
  const sobe = ir(aa, M.olhos + 0.02, M.olhos + 0.28, 0, 1, sai) * (1 - ir(aa, TING + 0.1, TING + 0.4, 0, 1, entraE));
  const exprT: ExprTer = aa < TING ? "maroto" : "susto";
  const brT = aa < TING ? 0.9 : 0.2;
  return (
    <g>
      <defs><filter id="psBl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={7} /></filter></defs>
      <g filter="url(#psBl)"><QuartoFrente a={a} luz="abajur" cobertor="um" travesseiros={["esq", "dir"]} id="psQ2" /></g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#2a1d30" opacity={0.18} />
      <g transform={`translate(${P2C.x} ${P2C.y}) scale(${P2C.s} ${f1(P2C.s * resp(a, 0, 0.008))})`} filter="url(#t2)">
        <Carneiro id="psE2" pose="sentado" expr={expr} incl={incl} vira={desvia} olhar={aa > TING - 0.3 && aa < TING + 0.5 ? [-3, 0] : olharAnel}
          piscar={piscaFirme || (aa < M.alianca && pisca(a, 5))} reacao={aa > M.um && aa < M.um + 0.3} boca={aa < M.um + 0.05 ? 0.5 : 0} />
        <g transform={`scale(1.05) rotate(${f1(incl)} 0 -150) translate(${f1(desvia * 14)} 0)`}>
          {kAnel > 0 && vira < 1 && (
            <g transform={`translate(0 ${OLHO_Y}) scale(${f1(1 - 0.25 * vira)} ${f1(1 - 0.5 * vira)})`} opacity={1 - vira}>
              <Alianca r={58} inclina={0.52} desenha={kAnel} a={a} />
            </g>
          )}
          {vira > 0 && (
            <g transform={`translate(0 ${OLHO_Y}) scale(${f1(0.6 + 0.4 * pk(aa, VIRA_OCULOS, 0.3))})`} opacity={c01(vira * 2)}>
              <OculosAlianca r={21} desenha={1} a={a} />
            </g>
          )}
        </g>
      </g>
      {/* "ting!": brilho na lente */}
      {aa > TING - 0.05 && aa < TING + 0.5 && (
        <g transform={`translate(${P2C.x + 31 * 1.05 * P2C.s} ${P2C.y + OLHO_Y * 1.05 * P2C.s - 40}) rotate(${f1(a * 90)})`} opacity={1 - c01((aa - TING) / 0.5)}>
          <Cintila r={70 * (1 - 0.5 * c01((aa - TING) / 0.5))} cor="#fff6c4" />
        </g>
      )}
      <ColchaClose a={a} />
      {sobe > 0.01 && (
        <g transform={`translate(${f1(905 + 40 * (1 - sobe))} ${f1(1700 - 330 * sobe)}) rotate(${f1(-12 + (aa > TING ? 25 * c01((aa - TING) / 0.3) : 0))}) scale(1.05)`} filter="url(#t2)">
          <Terceiro id="psT2" expr={exprT} touca brilho={brT} a={a} pisca={pisca(a, 4)} maoD={[118, -270 + Math.sin(a * 18) * 22]} maoE={[-96, -200]} olhar={[-4, -2]} sombra={false} />
        </g>
      )}
      {/* raio de luz da tela batendo na lente e voltando */}
      {aa > TING - 0.2 && aa < TING + 0.2 && <path d="M880 1440 L700 1040" stroke="#bfeaff" strokeWidth={22} strokeLinecap="round" opacity={0.5 * (1 - Math.abs(aa - TING) / 0.2)} />}
    </g>
  );
};
const hudAlianca = (a: number) => (
  <g>
    {hudBase(a)}
    <CarimboPasso a={a} n={1} x={830} y={520} r={120} rot={-12} />
    <Onoma x={860} y={1180} txt="TING!" k={pk(a, TING, 0.25) * some(a, TING + 0.45)} cor={DOURADO} rot={10} tam={80} />
  </g>
);
const camAlianca: Plano["cam"] = (a) => camT(ir(a, M.um - 0.12, M.como, 1.0, 1.06) + 0.06 * bump(a, M.alianca, 0.08, 0.6) + 0.04 * bump(a, M.olhos, 0.05, 0.4), 540, 940, a, [M.um], 16);

// ================================================================== ps3 — P1 "como Jó fez."
const cenaJo = (a: number) => {
  const sobeJ = acao(a, M.jo - 0.08, 520, 0, { prep: 0.06, dur: 0.16, recuo: 0, sobra: 0.12, assenta: 0.4 });
  const joinha = a > M.fez - 0.05;
  const exprE: ExprCasal = a < M.jo + 0.1 ? "firme" : "feliz";
  return (
    <g>
      <CeuDourado a={a} id="psCd3" cy={820} />
      <g filter="url(#t2)">
        <Nuvem2 x={310} y={1450} s={2.9} cor="#fff8e6" linha="#c9a06a" sw={4} />
        <Nuvem2 x={790} y={1460} s={2.7} cor="#fff8e6" linha="#c9a06a" sw={4} espelha />
      </g>
      {/* Carneiro com os óculos de aliança, aponta pro Jó */}
      <g transform={`translate(300 1420) scale(2.15 ${f1(2.15 * resp(a, 1))})`} filter="url(#t2)">
        <Carneiro id="psE3" expr={exprE} vira={0.18} olhar={[3, 0]} maoD={a > M.jo ? [118, -170] : [62, -40]} piscar={pisca(a, 6)} />
        <g transform="scale(1.05)"><g transform={`translate(${f1(0.18 * 14)} ${OLHO_Y})`}><OculosAlianca r={21} a={a} /></g></g>
      </g>
      {/* Jó sobe da nuvem */}
      {a > M.jo - 0.1 && (
        <g transform={`translate(790 ${f1(1430 + sobeJ * 1.3)}) scale(1.62 ${f1(1.62 * resp(a, 2))})`} filter="url(#t2)">
          <Jo maoNoPeito joinha={joinha} expr={joinha ? "sorri" : "calmo"} vira={-0.15} piscar={pisca(a, 7)} />
          <g transform="translate(-2 -298)"><OculosAlianca r={16} a={a + 1} /></g>
        </g>
      )}
      <g filter="url(#t2)"><Nuvem2 x={790} y={1495} s={2.2} cor="#fffdf3" linha="#c9a06a" sw={4} /></g>
      {/* poeirinha de nuvem quando ele chega */}
      {a > M.jo && a < M.jo + 0.5 && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${f1(790 + l * (90 + 200 * c01((a - M.jo) / 0.5)))} 1470)`} opacity={1 - c01((a - M.jo) / 0.5)}><Nuvem2 x={0} y={0} s={0.5} cor="#fffdf3" linha="#c9a06a" sw={3} /></g>
      ))}
    </g>
  );
};
const hudJo = (a: number) => {
  const pj: Pt = [790 + 1.62 * 92, 1430 - 1.62 * 210];
  return (
    <g>
      {hudBase(a)}
      <Etiqueta texto="JÓ 31:1" de={qa(M.jo + 0.05)} x={790} y={720} tam={64} rot={-3} />
      {a > M.fez - 0.05 && a < M.fez + 0.4 && (
        <g stroke={TINTA} strokeWidth={6} strokeLinecap="round" opacity={1 - c01((a - M.fez) / 0.4)}>
          {[0, 1, 2, 3, 4].map((i) => { const g = -Math.PI * (0.2 + i * 0.15); const r0 = 70 + 40 * c01((a - M.fez) / 0.4); return <line key={i} x1={f1(pj[0] + Math.cos(g) * r0)} y1={f1(pj[1] + Math.sin(g) * r0)} x2={f1(pj[0] + Math.cos(g) * (r0 + 40))} y2={f1(pj[1] + Math.sin(g) * (r0 + 40))} />; })}
        </g>
      )}
    </g>
  );
};

// ================================================================== ps4 — P1 "O celular dorme fora do quarto."
const POUSO = M.celular + 0.3;
const FECHA = M.fora + 0.2; // a porta bate
const cenaSala = (a: number) => {
  const aa = congela(a, [FECHA], 3);
  const porta = 1 - ir(aa, M.fora - 0.02, FECHA, 0, 1, entraE);
  const cob = ir(aa, M.dorme - 0.05, M.dorme + 0.3, 0.1, 0.85, sai);
  const led = ir(aa, M.dorme + 0.15, M.dorme + 0.3, 0, 1);
  const voando = aa < POUSO;
  const [vx, vy, vang] = arco(aa, M.oCel - 0.05, POUSO, [300, 760], [790, 968], 260, (x) => x);
  const sq = aa >= POUSO ? 1 - 0.28 * Math.exp(-7 * (aa - POUSO)) * Math.cos((aa - POUSO) * 22) : 1;
  const exprT: ExprTer = voando ? "susto" : aa < FECHA ? "abandonado" : aa < FECHA + 0.35 ? "susto" : "abandonado";
  const olharT: Pt = aa < FECHA + 0.4 ? [-4, -1] : [0, 2];
  const maoE: Pt = aa > POUSO + 0.2 && aa < FECHA ? [-120, -230 + Math.sin(aa * 9) * 12] : [-90, -120];
  const terc = (dentro: boolean) => (
    <g transform={`translate(${f1(dentro ? 790 : vx)} ${f1(dentro ? 968 : vy)}) rotate(${f1(dentro ? 0 : (vang + 90) * 0.6 + aa * 300)}) scale(${f1(0.62 * (2 - sq))} ${f1(0.62 * sq)})`} filter="url(#t2)">
      <Terceiro id="psT4" expr={exprT} pernas="sentado" touca carrega={led > 0.5} brilho={0.5} a={a} fio={false} olhar={olharT} maoE={maoE} maoD={[96, -120]}
        lagrima={aa > FECHA + 0.35 ? 1 : 0.5} pisca={pisca(a, 8)} sombra={false} />
    </g>
  );
  return (
    <Sala a={a} luz="noite" porta={porta} cobertorCaminha={cob} led={led} id="psSa"
      naCaminha={!voando ? terc(true) : null}
      naFrente={
        <g>
          {voando && aa > M.oCel - 0.05 && terc(false)}
          {/* BAM da porta */}
          {aa > FECHA && aa < FECHA + 0.45 && (
            <g stroke={TINTA} strokeWidth={7} strokeLinecap="round" opacity={1 - c01((aa - FECHA) / 0.45)}>
              {[-0.6, -0.2, 0.2, 0.6].map((g, i) => <line key={i} x1={370} y1={f1(920 + g * 300)} x2={f1(370 + 60 + 40 * c01((aa - FECHA) / 0.3))} y2={f1(920 + g * 360)} />)}
            </g>
          )}
        </g>
      }
    />
  );
};
const hudSala = (a: number) => (
  <g>
    {hudBase(a)}
    <Onoma x={470} y={760} txt="BAM!" k={pk(a, FECHA, 0.22) * some(a, FECHA + 0.6)} rot={-10} tam={96} />
    <Letreiro y={1320} tam={96} linhas={[[{ t: "CELULAR" }], [{ t: "DORME NA SALA", cor: VERM }]]} ks={[pk(a, M.celular - 0.06, 0.32), pk(a, M.fora - 0.06, 0.32)]} />
  </g>
);
const camSala: Plano["cam"] = (a) => {
  const k = ir(a, FECHA + 0.15, M.dois - 0.2, 0, 1, io);
  return camT(mix(1.07, 1.32, k) + 0.04 * bump(a, POUSO, 0.05, 0.3), mix(560, 760, k), mix(1000, 980, k), a, [FECHA], 20);
};

// ================================================================== ps5/ps6 — P2 quarto de frente, luz de abajur
const JUNTA = M.juntos; // o cobertor único assenta e eles estão juntinhos
const xsCasal = (a: number): [number, number] => {
  const k = ir(a, M.dois2, JUNTA, 0, 1, io);
  return [mix(335, 408, k), mix(745, 672, k)];
};
const Casal2: React.FC<{ a: number; xs: [number, number]; eExpr: ExprCasal; aExpr: ExprCasal; bE: number; bA: number; inclE?: number; inclA?: number; id: string; luz?: number }> = ({ a, xs, eExpr, aExpr, bE, bA, inclE = 0, inclA = 0, id, luz = 0 }) => (
  <g filter="url(#t2)">
    <g transform={`translate(${f1(xs[0])} 1112)`}>
      <CabecaDeitada quem="ele" id={`${id}e`} vista="lado" virado="frente" lado={1} expr={eExpr} boca={bE} incl={16 + inclE} piscar={pisca(a, 9)} luzTela={luz} camada="cabeca" />
    </g>
    <g transform={`translate(${f1(xs[1])} 1112)`}>
      <CabecaDeitada quem="ela" id={`${id}a`} vista="lado" virado="frente" lado={-1} expr={aExpr} boca={bA} incl={-16 + inclA} piscar={pisca(a, 10)} luzTela={luz} camada="cabeca" />
    </g>
  </g>
);
const cenaConversa = (a: number) => {
  const aa = congela(a, [M.dois], 3);
  // quem fala: ele, depois ela ri, depois os dois riem no "vocês"
  const falaE = aa < M.ultimos - 0.1 || (aa > M.minutos + 0.4 && aa < M.voces - 0.1);
  const riA = aa > M.ultimos - 0.1 && aa < M.minutos + 0.4;
  const riTodos = aa > M.voces - 0.05;
  const eExpr: ExprCasal = riTodos ? "ri" : falaE ? "fala" : "feliz";
  const aExpr: ExprCasal = riTodos || riA ? "ri" : "feliz";
  const kRel = pk(aa, M.ultimos - 0.06, 0.35);
  const kAmp = pk(aa, M.minutos - 0.05, 0.35);
  const giraAmp = ir(aa, M.minutos + 0.05, M.minutos + 0.4, 0, 180, io);
  const riBob = (k: number) => (riTodos || (k === 1 && riA) ? 4 * Math.sin(aa * 22 + k) : 0);
  return (
    <QuartoFrente a={a} luz="abajur" cobertor="dois" travesseiros={["esq", "dir"]} abajurAceso={1} id="psQ5"
      naCama={<Casal2 a={a} xs={[335, 745]} eExpr={eExpr} aExpr={aExpr} bE={falaE ? conversa(aa) : riTodos ? 0.6 : 0} bA={riA || riTodos ? 0.55 + 0.3 * Math.abs(Math.sin(aa * 14)) : 0} inclE={riBob(0)} inclA={riBob(1)} id="psH5" />}
      naFrente={
        <g>
          {kRel > 0.001 && (
            <g transform={`translate(540 700) scale(${f1(kRel * 0.95)}) rotate(${f1(Math.sin(aa * 2) * 3)})`} filter="url(#t2)">
              <Relogio10 txt="10" sub="MIN" k={ir(aa, M.ultimos, M.dois2, 1, 0.72, (x) => x)} a={a} />
            </g>
          )}
          {kAmp > 0.001 && (
            <g transform={`translate(775 720) scale(${f1(kAmp * 0.8)}) rotate(${f1(giraAmp)})`} filter="url(#t2)">
              <Ampulheta k={giraAmp < 90 ? 0.9 : ir(aa, M.minutos + 0.4, M.se, 0.05, 0.5, (x) => x)} a={a} />
            </g>
          )}
          {aa > M.voces - 0.1 && (
            <g filter="url(#t2)">
              <g transform={`translate(540 ${f1(980 - 120 * sai(c01((aa - M.voces) / 0.6)))}) scale(${f1(0.7 * pk(aa, M.voces - 0.05, 0.35))})`}><Coracao /></g>
              {[[-90, 0.3], [80, 0.5]].map(([dx, d], i) => (
                <g key={i} transform={`translate(${540 + dx} ${f1(1010 - 90 * sai(c01((aa - M.voces - d) / 0.6)))}) scale(${f1(0.35 * pk(aa, M.voces + d, 0.3))})`}><Coracao /></g>
              ))}
            </g>
          )}
        </g>
      }
    />
  );
};
const hudConversa = (a: number) => (
  <g>
    {hudBase(a)}
    <CarimboPasso a={a} n={2} x={540} y={540} r={125} rot={8} />
  </g>
);
const camConversa: Plano["cam"] = (a) => camT(ir(a, M.dois - 0.2, M.se, 1.26, 1.36) + 0.05 * bump(a, M.dois, 0.05, 0.4) + 0.03 * bump(a, M.voces, 0.08, 0.5), 540, 1010, a, [M.dois], 14);

const cenaCobertor = (a: number) => {
  const xs = xsCasal(a);
  const pousou = a >= JUNTA;
  const u = c01((a - (M.dois2 - 0.15)) / (JUNTA - M.dois2 + 0.15));
  const dy = mix(-1250, 0, entraE(u));
  const kQ = ir(a, M.aquecem - 0.1, M.aquecem + 0.7, 0, 1);
  const aExpr: ExprCasal = a < M.dois2 ? "feliz" : a < JUNTA + 0.2 ? "surpresa" : "doce";
  const eExpr: ExprCasal = a < M.dois2 ? "feliz" : a < JUNTA + 0.2 ? "surpresa" : a < M.aquecem + 0.4 ? "doce" : "dorme";
  return (
    <QuartoFrente a={a} luz="abajur" cobertor={pousou ? "um" : "dois"} travesseiros={["esq", "dir"]} abajurAceso={1} id="psQ6"
      naCama={<Casal2 a={a} xs={xs} eExpr={eExpr} aExpr={aExpr} bE={0} bA={0} inclE={a > JUNTA ? 4 : 0} inclA={a > JUNTA ? -6 : 0} id="psH6" />}
      naFrente={
        <g>
          {!pousou && a > M.dois2 - 0.15 && (
            <NaLuz id="psNl6" luz="abajur" forca={0.85}>
              <g transform={`translate(0 ${f1(dy)})`}><Colcha onda={a * 7} /></g>
            </NaLuz>
          )}
          {/* poeira de pouso */}
          {a > JUNTA && a < JUNTA + 0.5 && [-1, 1].map((l) => (
            <g key={l} transform={`translate(${f1(540 + l * (430 + 120 * c01((a - JUNTA) / 0.5)))} 1500)`} opacity={1 - c01((a - JUNTA) / 0.5)} filter="url(#t2)"><Nuvem2 x={0} y={0} s={0.7} cor="#f6e6c8" sw={3} /></g>
          ))}
          {kQ > 0.01 && <g transform="translate(540 1112)" opacity={kQ}><Calor a={a} n={5} alt={280} larg={360} /></g>}
          <CoracoesSobem a={a} x={540} y={1060} k={kQ} n={3} alt={330} />
          <g transform={`translate(905 820) scale(${f1(0.8 * pk(a, M.aquecem - 0.15, 0.35))})`} filter="url(#t2)">
            {a > M.aquecem - 0.15 && <Termometro nivel={ir(a, M.aquecem, M.aquecem + 0.8, 0.2, 0.92)} />}
          </g>
        </g>
      }
    />
  );
};
const hudCobertor = (a: number) => (
  <g>
    {hudBase(a)}
    <Etiqueta texto="EC 4:11" de={qa(M.dois2)} x={560} y={445} tam={62} rot={-3} />
  </g>
);
const camCobertor: Plano["cam"] = (a) => camT(ir(a, M.se - 0.05, M.mas, 1.3, 1.22) + 0.04 * bump(a, JUNTA, 0.05, 0.4), 540, 1020, a, [JUNTA], 10);

// ================================================================== ps7 — P2 "Mas um sozinho, como vai se aquecer?" (tela dividida)
const DIV = 540;
const cenaDividida = (a: number) => {
  const sl = ir(a, M.mas - 0.05, M.um2 + 0.05, 0, 1, sai); // painel frio entra
  const xd = mix(1080, DIV, sl); // borda do painel frio
  const frio = ir(a, M.sozinho, M.aquecer + 0.4, 0.3, 1);
  const treme = (0.6 + 1.6 * frio) * (a > M.sozinho ? 1 : 0.3);
  const jx = Math.sin(a * 71) * 2.5 * treme, jy = Math.cos(a * 57) * 1.5 * treme;
  const kNuvem = pk(a, M.aquecer - 0.05, 0.35);
  const eExpr: ExprCasal = a < M.como2 ? "triste" : a < M.aquecer ? "sono" : "medo";
  // painel quente (esquerda): o casal juntinho
  const cxQ = mix(540, 270, sl);
  return (
    <g>
      <defs>
        <clipPath id="psDvE"><rect x={-300} y={-300} width={xd + 300} height={2520} /></clipPath>
        <clipPath id="psDvD"><rect x={xd} y={-300} width={1380} height={2520} /></clipPath>
        <radialGradient id="psGeada" cx={810} cy={1000} r={620} gradientUnits="userSpaceOnUse">
          <stop offset={0.6} stopColor="#e6f6ff" stopOpacity={0} /><stop offset={1} stopColor="#e6f6ff" stopOpacity={0.42} />
        </radialGradient>
      </defs>
      <g clipPath="url(#psDvE)">
        <g transform={`translate(${f1(cxQ)} 1060) scale(${f1(mix(1, 1.25, sl))}) translate(-540 -1075)`}>
          <QuartoFrente a={a} luz="abajur" cobertor="um" travesseiros={["esq", "dir"]} abajurAceso={1} id="psQ7e"
            naCama={<Casal2 a={a} xs={[408, 672]} eExpr="dorme" aExpr="doce" bE={0} bA={0} inclE={4} inclA={-6} id="psH7" />}
            naFrente={
              <g>
                <g transform="translate(540 1112)"><Calor a={a} n={4} alt={260} larg={300} /></g>
                <CoracoesSobem a={a} x={540} y={1050} k={1} n={3} alt={300} />
                <g transform="translate(372 830) scale(0.6)" filter="url(#t2)"><Termometro nivel={0.92} /></g>
              </g>
            }
          />
        </g>
      </g>
      {sl > 0.001 && (
        <g clipPath="url(#psDvD)">
          <g transform={`translate(${f1(xd - DIV)} 0)`}>
            <g transform="translate(810 1060) scale(1.55) translate(-335 -1090)">
              <QuartoFrente a={a} luz="tela" cobertor="dois" travesseiros={["esq"]} id="psQ7d"
                naCama={
                  <g transform={`translate(${f1(335 + jx)} ${f1(1112 + jy)})`} filter="url(#t2)">
                    <CabecaDeitada quem="ele" id="psH7s" vista="lado" virado="frente" lado={1} expr={eExpr} luzTela={1} piscar={pisca(a, 11)} olhar={[3, -2]}
                      bracoFora={[78, -96]} segura={<g transform="rotate(-18) scale(0.62)"><CelularMao id="psCm7" rola={a * 120} brilho={0.7} /></g>} />
                  </g>
                }
                naFrente={
                  <g>
                    {/* gelo e geada */}
                    {[[200, 930, 22, 0.0], [195, 1170, 20, 0.25], [470, 1210, 26, 0.5], [270, 1260, 18, 0.15], [478, 905, 16, 0.4]].map(([x, y, r, d], i) => (
                      <g key={i} transform={`translate(${x} ${y}) scale(${f1(pk(a, M.sozinho + d, 0.35) * (1 + 0.25 * frio))})`} filter="url(#t2)"><Gelo r={r} a={a} n={i % 2 ? 2 : 1} /></g>
                    ))}
                    {/* risquinhos de tremedeira dos dois lados da cabeça */}
                    {a > M.sozinho && (
                      <g stroke={TINTA} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.85}>
                        {[-1, 1].map((l) => [0, 1].map((j) => (
                          <path key={`${l}${j}`} d={`M${f1(335 + l * (92 + j * 14) + Math.sin(a * 60 + j) * 2)} ${1000 + j * 6} q${l * 8} 18 0 36`} />
                        )))}
                      </g>
                    )}
                    {/* nuvenzinha de neve em cima dele */}
                    {kNuvem > 0.001 && (
                      <g transform={`translate(${f1(330 + Math.sin(a * 3) * 6)} 872) scale(${f1(kNuvem)})`}>
                        {Array.from({ length: 6 }, (_, i) => {
                          const ph = (a * 0.8 + i / 6) % 1;
                          return <g key={i} transform={`translate(${f1(-60 + i * 24 + Math.sin(a * 3 + i) * 8)} ${f1(10 + ph * 170)})`} opacity={Math.sin(ph * Math.PI)}><Gelo r={9} a={a + i} /></g>;
                        })}
                        <g filter="url(#t2)"><Nuvem2 x={0} y={0} s={0.95} cor="#c9d3e3" sw={4} /></g>
                      </g>
                    )}
                    <g transform="translate(468 905) scale(0.5)" filter="url(#t2)"><Termometro nivel={ir(a, M.aquecer - 0.05, M.aquecer + 0.4, 0.3, 0.04)} /></g>
                  </g>
                }
              />
            </g>
            <rect x={540} y={-300} width={900} height={2520} fill="url(#psGeada)" />
          </g>
          {/* divisória de papel rasgado */}
          <g filter="url(#tintaFixa)">
            <path d={`M${f1(xd - 10)} -100 ${Array.from({ length: 30 }, (_, i) => `L${f1(xd + (i % 2 ? 12 : -10))} ${i * 72}`).join(" ")} L${f1(xd - 10)} 2100 L${f1(xd + 14)} 2100 L${f1(xd + 14)} -100 Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
          </g>
        </g>
      )}
    </g>
  );
};
const hudDividida = (a: number) => (
  <g>
    {hudBase(a)}
    <Tag x={270} y={480} txt="JUNTOS" k={pk(a, M.mas - 0.02, 0.3)} fundo="#e08a4b" rot={-4} />
    <Tag x={810} y={480} txt="SOZINHO" k={pk(a, M.sozinho - 0.06, 0.3)} fundo="#4f78b8" rot={3} />
  </g>
);
const camDividida: Plano["cam"] = (a) => camT(ir(a, M.mas, M.aquecer + 1, 1.0, 1.04) + 0.03 * bump(a, M.aquecer, 0.08, 0.5), 540, 960, a, [M.aquecer], 6);

// ================================================================== ps8 — P3 "E o três: o terceiro que tem que estar na cama é Deus."
const ABRE = M.cama3; // o "?" chega na cabeceira e começa a abrir
const LUZ_C: Pt = [540, 845]; // luz de Deus sobre a cabeceira (cena)
const VOO_INI = M.terceiro + 0.3;
const camDeus = (a: number): Cam => {
  const k = ir(a, M.terceiro, ABRE + 0.2, 0, 1, io);
  return camT(mix(1.04, 1.2, k) + 0.04 * bump(a, M.tres3, 0.05, 0.4) + 0.04 * bump(a, M.deus, 0.05, 0.6) + ir(a, M.deus, M.orem, 0, 0.03), 540, mix(1000, 1010, k), a, [M.tres3], 12);
};
const luzDeusK = (a: number) => ir(a, ABRE + 0.05, ABRE + 0.55, 0, 1, sai);
const CasalSentado: React.FC<{ a: number; olhaCima: number; maos: number; expr: ExprCasal; camada: "corpo" | "bracos"; luzD: number }> = ({ a, olhaCima, maos, expr, camada, luzD }) => {
  const s = 1.45, y = 1112 + 60 * s;
  const meio = 540;
  const maoEle: Pt = [mix(40, (meio - 4 - 395) / (s * 1.05), maos), -56];
  const maoEla: Pt = [mix(-40, (meio + 4 - 685) / s, maos), -56];
  const ol: Pt = [0, -4 * olhaCima];
  return (
    <NaLuz id={`psNl8${camada}`} luz="abajur" para="dourada" k={luzD} forca={0.35}>
      <g transform={`translate(395 ${y}) scale(${s} ${f1(s * resp(a, 3))})`} filter="url(#t2)">
        <Carneiro id={`psE8${camada}`} pose="sentado" expr={expr} vira={0.22 * (1 - olhaCima)} incl={-4 * olhaCima} olhar={olhaCima > 0.5 ? ol : [3, 0]} maoD={maoEle} maoE={[-40, -56]} piscar={pisca(a, 12)} camada={camada} />
      </g>
      <g transform={`translate(685 ${y}) scale(${s} ${f1(s * resp(a, 4))})`} filter="url(#t2)">
        <Ovelhinha id={`psO8${camada}`} pose="sentado" expr={expr} vira={-0.22 * (1 - olhaCima)} incl={4 * olhaCima} olhar={olhaCima > 0.5 ? ol : [-3, 0]} maoE={maoEla} maoD={[40, -56]} piscar={pisca(a, 13)} camada={camada} />
      </g>
    </NaLuz>
  );
};
const cenaDeus = (a: number) => {
  const aa = congela(a, [M.tres3, M.deus], 3);
  const olha = ir(aa, VOO_INI + 0.1, ABRE - 0.1, 0, 1, io);
  const luzD = ir(aa, ABRE, M.deus + 0.3, 0, 1);
  const expr: ExprCasal = aa < M.tres3 + 0.2 ? "feliz" : aa < VOO_INI ? "desconfia" : aa < ABRE + 0.15 ? "surpresa" : "doce";
  const maos = ir(aa, M.deus - 0.1, M.deus + 0.35, 0, 1, io);
  const kL = luzDeusK(aa);
  return (
    <QuartoFrente a={a} luz="abajur" para="dourada" k={luzD * 0.85} janela="lua" cobertor="um" travesseiros={["esq", "dir"]} abajurAceso={1} id="psQ8"
      naCama={
        <g>
          {kL > 0 && <g transform={`translate(${LUZ_C[0]} ${LUZ_C[1]})`}><LuzDeus a={a} k={kL} r={190} /></g>}
          <CasalSentado a={aa} olhaCima={olha} maos={maos} expr={expr} camada="corpo" luzD={luzD} />
        </g>
      }
      naFrente={
        <g>
          <CasalSentado a={aa} olhaCima={olha} maos={maos} expr={expr} camada="bracos" luzD={luzD} />
          {maos > 0.9 && <g transform={`translate(540 ${f1(1090 - 60 * sai(c01((aa - M.deus - 0.35) / 0.6)))}) scale(${f1(0.45 * pk(aa, M.deus + 0.3, 0.35))})`} filter="url(#t2)"><Coracao /></g>}
        </g>
      }
    />
  );
};
const hudDeus = (a: number) => {
  const aa = congela(a, [M.tres3, M.deus], 3);
  const cam = camDeus(a);
  const alvo = naTela(cam, LUZ_C);
  const zc = cam[0];
  // voo do "?": canto → cabeceira
  const u = c01((aa - VOO_INI) / (ABRE - VOO_INI));
  const [vx, vy, vang] = arco(aa, VOO_INI, ABRE, INTERR, alvo, 160, io);
  const voando = aa >= VOO_INI && aa < ABRE + 0.5;
  const abre = c01((aa - ABRE) / 0.45);
  const sQ = mix(0.32, 0.75 * zc, io(u)) * (1 + 0.6 * abre);
  // o Terceiro pede "eu!" pela direita
  const entraT = ir(aa, M.terceiro - 0.08, M.terceiro + 0.12, 0, 1, sai) * (1 - ir(aa, M.na - 0.05, M.na + 0.3, 0, 1, entraE));
  const exprT: ExprTer = aa < VOO_INI + 0.25 ? "feliz" : aa < M.na - 0.1 ? "sonso" : "abandonado";
  const kDeus = pk(aa, M.deus - 0.07, 0.35);
  return (
    <g>
      <Rastreador a={a} />
      <CarimboPasso a={a} n={3} x={540} y={600} r={125} rot={-8} />
      {aa < VOO_INI && <InterrCanto a={a} />}
      {voando && (
        <g transform={`translate(${f1(vx)} ${f1(vy)}) rotate(${f1(u < 1 ? (vang - 60) * 0.25 * Math.sin(u * Math.PI) : abre * 200)})`} opacity={1 - abre}>
          <InterrogacaoDourada k={1} a={a} s={sQ} />
        </g>
      )}
      {/* rastro de brilhos do voo */}
      {aa > VOO_INI && aa < ABRE + 0.3 && [0.06, 0.12, 0.18, 0.24].map((d, i) => {
        const [bx, by] = arco(aa - d, VOO_INI, ABRE, INTERR, alvo, 160, io);
        return <g key={i} transform={`translate(${f1(bx)} ${f1(by)})`} opacity={0.8 - i * 0.18}><Cintila r={16 - i * 3} cor="#fff3c4" /></g>;
      })}
      {entraT > 0.001 && (
        <g transform={`translate(${f1(mix(1260, 985, entraT))} 1330) rotate(-16) scale(0.78)`} filter="url(#t2)">
          <Terceiro id="psT8" expr={exprT} brilho={0.5} a={a} touca pisca={pisca(a, 14)} olhar={aa < VOO_INI ? [-3, -2] : [-4, -5]}
            maoD={[96, -250]} maoE={aa < VOO_INI + 0.3 ? [-40, -190] : [-110, -150]} sombra={false} />
        </g>
      )}
      <Tag x={900} y={1050} txt="EU!" k={pk(aa, M.terceiro + 0.05, 0.25) * some(aa, VOO_INI + 0.35)} fundo="#4f9fd8" rot={8} tam={58} />
      {/* DEUS */}
      {kDeus > 0.001 && (
        <g transform={`translate(540 520) rotate(-3) scale(${f1(kDeus)})`}>
          <ellipse rx={330} ry={120} fill="#fff3c4" opacity={0.55} filter="url(#bri2)" />
          <text y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={200} fill={TINTA} opacity={0.3} transform="translate(9 12)" stroke={TINTA} strokeWidth={26} strokeLinejoin="round">DEUS</text>
          <text y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={200} fill={DOURADO} stroke={TINTA} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round" letterSpacing={8}>DEUS</text>
          <text y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={200} fill="none" stroke="#fff6d8" strokeWidth={4} letterSpacing={8} opacity={0.7} transform="translate(-4 -5)">DEUS</text>
          {[[-250, -90, 0], [260, -70, 1.3], [-200, 110, 2.6], [230, 110, 3.9]].map(([x, y, ph], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 40 + i * 20)})`} opacity={0.4 + 0.6 * Math.abs(Math.sin(a * 3 + ph))}><Cintila r={22} cor="#fff6c4" /></g>
          ))}
        </g>
      )}
      {aa > ABRE && aa < ABRE + 0.6 && (
        <g transform={`translate(${f1(alvo[0])} ${f1(alvo[1])})`} opacity={1 - c01((aa - ABRE) / 0.6)}>
          <circle r={f1(60 + 360 * sai(c01((aa - ABRE) / 0.6)))} fill="none" stroke="#fff3c4" strokeWidth={f1(26 * (1 - c01((aa - ABRE) / 0.6)) + 2)} />
          {Array.from({ length: 10 }, (_, i) => { const g = (i / 10) * Math.PI * 2 + 0.3, r = 90 + 300 * sai(c01((aa - ABRE) / 0.6)); return <g key={i} transform={`translate(${f1(Math.cos(g) * r)} ${f1(Math.sin(g) * r)})`}><Cintila r={20} cor="#fff3c4" /></g>; })}
        </g>
      )}
    </g>
  );
};

// ================================================================== ps9 — P3 "Orem juntos antes de apagar a luz."
const CLIC = M.apagar + 0.05;
const cenaOram = (a: number) => {
  const apaga = ir(a, CLIC, CLIC + 0.12, 0, 1);
  const s = 2.1, yP = 1560;
  const xE = 385, xA = 695;
  const maoE: Pt = [(540 - 6 - xE) / (s * 1.05), -62];
  const maoA: Pt = [(540 + 6 - xA) / s, -62];
  const aperta = bump(a, M.juntos3 + 0.1, 0.08, 0.35);
  const sussurro = (k: number) => (a > M.orem && a < M.luz + 0.5 ? 0.12 + 0.18 * Math.abs(Math.sin(a * 9 + k)) : 0);
  const brilhoK = 0.55 + 0.45 * apaga;
  return (
    <g>
      <QuartoFrente a={a} luz="abajur" para="escuro" k={apaga} janela="lua" cobertor="um" travesseiros={["esq", "dir"]} abajurAceso={1 - apaga} id="psQ9"
        naCama={<g transform={`translate(${LUZ_C[0]} ${LUZ_C[1]})`}><LuzDeus a={a} k={1} r={190 * (1 + 0.15 * apaga)} /></g>}
        naFrente={
          <g>
            {/* halo dourado sobre o casal */}
            <ellipse cx={540} cy={1330} rx={430} ry={330} fill="url(#t3ouro)" opacity={0.55 * brilhoK} />
            <NaLuz id="psNl9" luz="abajur" para="escuro" k={apaga * 0.6} forca={0.55}>
              <g transform={`translate(${xE} ${yP}) scale(${s} ${f1(s * resp(a, 5))})`} filter="url(#t2)">
                <Carneiro id="psE9" pose="ajoelhado" expr="reza" vira={0.12} incl={2} maoD={[maoE[0], maoE[1] + aperta * 6]} maoE={[-6, -84]} boca={sussurro(0)} />
              </g>
              <g transform={`translate(${xA} ${yP}) scale(${s} ${f1(s * resp(a, 6))})`} filter="url(#t2)">
                <Ovelhinha id="psO9" pose="ajoelhado" expr="reza" vira={-0.12} incl={-2} maoE={[maoA[0], maoA[1] + aperta * 6]} maoD={[6, -84]} boca={sussurro(1.3)} />
              </g>
            </NaLuz>
            {/* luz dourada por cima (suave) */}
            <ellipse cx={540} cy={1250} rx={360} ry={260} fill="url(#t3ouro)" opacity={0.22 * brilhoK} style={{ mixBlendMode: "screen" }} />
            {a > M.juntos3 && <g transform={`translate(540 ${f1(1380 - 110 * sai(c01((a - M.juntos3 - 0.1) / 0.7)))}) scale(${f1(0.42 * pk(a, M.juntos3 + 0.1, 0.35) * (1 - c01((a - M.juntos3 - 1.2) / 0.3)))})`} filter="url(#t2)"><Coracao cor={DOURADO} /></g>}
            {[[300, 1050, 0], [790, 1080, 1.5], [420, 900, 2.7], [680, 930, 4.1], [540, 1180, 5.3]].map(([x, y, ph], i) => (
              <g key={i} transform={`translate(${x} ${f1(y - ((a * 30 + ph * 40) % 120))})`} opacity={(0.3 + 0.5 * Math.abs(Math.sin(a * 2 + ph))) * brilhoK}><Cintila r={12} cor="#fff3c4" /></g>
            ))}
          </g>
        }
      />
    </g>
  );
};
const hudOram = (a: number) => (
  <g>
    <Rastreador a={a} />
    <Onoma x={935} y={760} txt="CLIC" k={pk(a, CLIC, 0.22) * some(a, CLIC + 0.7)} rot={8} tam={80} />
  </g>
);
const camOram: Plano["cam"] = (a) => camT(ir(a, M.orem - 0.1, T.P3b, 1.06, 1.12) + 0.03 * bump(a, CLIC, 0.05, 0.4), 540, 1080, a, [CLIC], 6);

// ================================================================== ps10/ps11 — P3b cordão de três dobras
const CORDAO: Pt = [540, 980];
const SNIP = M.rompe; // a tesoura fecha no cordão
const PUXA = M.com - 0.02; // ele agarra e puxa
const SOLTA_C = M.facil + 0.3; // o cordão volta e ele é arremessado
const SENTA = SOLTA_C + 0.38; // cai sentado
const tranca = (a: number) => ir(a, M.cordao - 0.05, M.dobras + 0.35, 0, 1, io);
const puxaC = (a: number) => {
  if (a < SNIP - 0.02) return 0;
  if (a < PUXA) return 0.7 * Math.exp(-6 * (a - SNIP));
  if (a < SOLTA_C) return ir(a, PUXA, PUXA + 0.2, 0.2, 1);
  return Math.exp(-5 * (a - SOLTA_C));
};
/** posição dos pés do Terceiro (cena) */
const T11 = { x: 765, y: 1425, s: 0.92, sentaX: 880, sentaY: 1430 };
const pesT11 = (a: number): Pt => {
  if (a < SOLTA_C) return [mix(1250, T11.x, sai(c01((a - (M.nao - 0.1)) / 0.4))), T11.y];
  const [x, y] = arco(a, SOLTA_C, SENTA, [T11.x, T11.y - 60], [T11.sentaX, T11.sentaY], 150, (x) => x);
  return [x, y];
};
const cenaCordao = (a: number) => {
  const aa = congela(a, [SNIP, SENTA], 4);
  const kT = tranca(aa);
  const pu = puxaC(aa);
  const desce = aa >= PUXA && aa < SOLTA_C ? 26 * c01((aa - PUXA) / 0.15) : aa >= SOLTA_C ? 26 * Math.exp(-6 * (aa - SOLTA_C)) * Math.cos((aa - SOLTA_C) * 30) : 0;
  const brilhoC = bump(aa, SOLTA_C + 0.05, 0.05, 0.6);
  // medalhões (ELE · ELA · DEUS)
  const meds: { x: number; cor: string; txt: string; t: number; c: React.ReactNode }[] = [
    { x: 300, cor: FIOS.ele, txt: "ELE", t: T.P3b + 0.05, c: <g transform="translate(0 205) scale(1.05)"><Carneiro id="psE10" expr="feliz" piscar={pisca(a, 15)} /></g> },
    { x: 540, cor: FIOS.ela, txt: "ELA", t: T.P3b + 0.2, c: <g transform="translate(0 200) scale(1.05)"><Ovelhinha id="psO10" expr="feliz" piscar={pisca(a, 16)} /></g> },
    { x: 780, cor: FIOS.deus, txt: "DEUS", t: T.P3b + 0.35, c: <LuzDeus a={a} k={1} r={60} /> },
  ];
  const kMed = some(aa, M.nao - 0.12, 0.2);
  // Terceiro (P3b, a partir de "não")
  const emCena = aa > M.nao - 0.12;
  const [px, py] = pesT11(aa);
  const sentado = aa >= SENTA;
  const sq = sentado ? 1 - 0.3 * Math.exp(-7 * (aa - SENTA)) * Math.cos((aa - SENTA) * 24) : 1;
  const voo = aa >= SOLTA_C && !sentado;
  const exprT: ExprTer = aa < SNIP - 0.05 ? "maroto" : aa < PUXA ? (aa < SNIP + 0.15 ? "susto" : "bravo") : aa < SOLTA_C ? "esforco" : sentado && aa > SENTA + 0.35 ? "abandonado" : "susto";
  const puxando = aa >= PUXA - 0.05 && aa < SOLTA_C;
  const estT = puxando ? 1 + 0.22 * c01((aa - PUXA) / 0.2) : 1;
  const comTesoura = aa < SNIP + 0.25;
  const abreT = aa < M.nao + 0.15 ? 0.35 : aa < SNIP - 0.08 ? ir(aa, M.nao + 0.15, M.nao + 0.3, 0.35, 1) : ir(aa, SNIP - 0.08, SNIP, 1, 0.05, entraE);
  const quebra = ir(aa, SNIP + 0.02, SNIP + 0.2, 0, 1, sai);
  const sT = T11.s;
  const loc = (wx: number, wy: number): Pt => [(wx - px) / sT, (wy - py) / sT];
  const ergue = ir(aa, M.nao + 0.1, SNIP - 0.1, 0, 1, io); // a tesoura sobe até o cordão
  const maoTes = loc(mix(px + 100, px - 18, ergue), mix(py - 190, 1062 - 14 * c01((aa - SNIP + 0.1) / 0.1), ergue));
  const yC = CORDAO[1] + desce * 0.5 + 6;
  const maoD: Pt = comTesoura ? maoTes : puxando ? loc(805, yC) : voo ? [80, -300] : [118, -130];
  const maoE: Pt = puxando ? loc(712, yC) : voo ? [-80, -300] : comTesoura ? [-100, -170] : [-118, -130];
  const incT = puxando ? 9 + Math.sin(aa * 50) * 2.5 : voo ? 30 * Math.sin(c01((aa - SOLTA_C) / 0.38) * Math.PI) : sentado ? -8 : 0;
  // tesoura voa longe depois de quebrar
  const [tx, ty, tang] = arco(aa, SNIP + 0.25, SNIP + 0.9, [px - 18, 1010], [1300, 260], 260, (x) => x);
  return (
    <g>
      <FundoCordao a={a} />
      {kMed > 0.001 && meds.map((m, i) => {
        const k = pk(aa, m.t, 0.35) * kMed;
        if (k <= 0.001) return null;
        return (
          <g key={i} transform={`translate(${m.x} ${f1(700 + Math.sin(a * 2 + i) * 5)}) scale(${f1(k)})`} filter="url(#t2)">
            <Medalhao id={`psMd${i}`} r={78} borda={m.cor} fundo={i === 2 ? "#3b3458" : "#f6edd8"}>{m.c}</Medalhao>
            <g transform="translate(0 128)">
              <text y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={m.cor} stroke={TINTA} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>{m.txt}</text>
            </g>
            <path d={`M0 ${86} L0 ${200 + (i - 1) * 6}`} stroke={m.cor} strokeWidth={6} strokeDasharray="4 10" strokeLinecap="round" opacity={0.6 * (1 - kT)} />
          </g>
        );
      })}
      {/* o cordão */}
      <g transform={`translate(${CORDAO[0]} ${f1(CORDAO[1] + desce * 0.5)})`} filter="url(#t2)">
        {brilhoC > 0.01 && <ellipse rx={520} ry={90} fill="url(#t3ouro)" opacity={0.9 * brilhoC} />}
        <Cordao3 tranca={kT} larg={880} puxa={pu} a={a} grossura={24} />
      </g>
      {/* brilhos que correm pela trança quando fecha */}
      {kT > 0.2 && kT < 1 && <g transform={`translate(${f1(CORDAO[0] - 440 + 880 * kT)} ${CORDAO[1]})`} opacity={0.9}><Cintila r={34} cor="#fff6c4" /></g>}
      {/* o Terceiro */}
      {emCena && (
        <g transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(incT)}) scale(${f1(sT * (2 - sq))} ${f1(sT * sq)})`} filter="url(#t2)">
          {sentado && <ellipse cx={0} cy={72} rx={130} ry={20} fill="#0d0b18" opacity={0.55} />}
          <Terceiro id="psT11" expr={exprT} pernas={sentado ? "sentado" : "pe"} estica={estT} brilho={0.45} a={a} pisca={pisca(a, 17)} touca
            passo={aa < M.nao + 0.3 ? Math.abs(Math.sin(aa * 14)) : 0} maoD={maoD} maoE={maoE} olhar={aa < SOLTA_C ? [-3, -4] : [0, 0]}
            objD={comTesoura ? <g transform={`rotate(-90) scale(0.62)`}><Tesoura abre={abreT} quebrada={quebra} /></g> : undefined} sombra={!voo && !sentado} />
        </g>
      )}
      {!comTesoura && aa < SNIP + 0.9 && (
        <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(tang + aa * 900)}) scale(0.62)`} filter="url(#t2)"><Tesoura abre={0.2} quebrada={1} /></g>
      )}
      {aa > SENTA && aa < SENTA + 0.5 && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${f1(T11.sentaX + l * (80 + 140 * c01((aa - SENTA) / 0.5)))} ${T11.sentaY + 60})`} opacity={1 - c01((aa - SENTA) / 0.5)} filter="url(#t2)"><Nuvem2 x={0} y={0} s={0.55} cor="#d9d2e8" sw={3} /></g>
      ))}
      {/* estrelinhas de tontura */}
      {sentado && aa > SENTA + 0.1 && [0, 1, 2].map((i) => {
        const g = aa * 5 + (i * Math.PI * 2) / 3;
        return <g key={i} transform={`translate(${f1(T11.sentaX - 20 + Math.cos(g) * 95)} ${f1(T11.sentaY - 330 * sT + Math.sin(g) * 22)})`}><Cintila r={20} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};
const hudCordao = (a: number) => {
  const aa = congela(a, [SNIP, SENTA], 4);
  return (
    <g>
      <Rastreador a={a} />
      <Etiqueta texto="EC 4:12" de={qa(M.cordao - 0.05)} x={400} y={1215} tam={62} rot={-3} />
      <Letreiro y={500} tam={104} linhas={[[{ t: "3 DOBRAS" }], [{ t: "NÃO ROMPEM", cor: VERM }]]} ks={[pk(a, M.nao - 0.08, 0.32), pk(a, SNIP - 0.06, 0.3)]} />
      <QuadroImpacto a={a} t={SNIP} x={T11.x - 18} y={CORDAO[1]} r={130} />
      <Onoma x={700} y={1250} txt="TOIN!" k={pk(aa, SOLTA_C, 0.22) * some(aa, SOLTA_C + 0.55)} cor={DOURADO} rot={-8} tam={78} />
    </g>
  );
};
const camCordao: Plano["cam"] = (a) => {
  const k = ir(a, M.nao - 0.1, M.nao + 0.4, 0, 1, io);
  return camT(mix(ir(a, T.P3b - 0.1, M.dobras, 1.0, 1.07), 1.03, k) + 0.04 * bump(a, M.dobras, 0.06, 0.4) + 0.05 * bump(a, SNIP, 0.04, 0.35), 540, mix(960, 1010, k), a, [SNIP, SENTA], 18);
};

// ================================================================== planos
export const PLANOS_PASSOS: Plano[] = [
  // ---- trecho 1: L1 · P1 · P2
  { de: S1, cena: cenaL1, hud: hudL1, cam: camL1 },
  { de: M.um - 0.12, cena: cenaAlianca, hud: hudAlianca, cam: camAlianca },
  { de: M.como - 0.05, cena: cenaJo, hud: hudJo, cam: (a) => camT(ir(a, M.como - 0.05, M.oCel, 1.04, 1.1) + 0.04 * bump(a, M.fez, 0.05, 0.35), 540, 1050, a, [], 0) },
  { de: M.oCel - 0.05, cena: cenaSala, hud: hudSala, cam: camSala },
  { de: M.dois - 0.2, cena: cenaConversa, hud: hudConversa, cam: camConversa },
  { de: M.se - 0.05, flash: false, cena: cenaCobertor, hud: hudCobertor, cam: camCobertor },
  { de: M.mas - 0.05, flash: false, cena: cenaDividida, hud: hudDividida, cam: camDividida },
  // ---- trecho 2: P3 · P3b
  { de: S2, cena: cenaDeus, hud: hudDeus, cam: (a) => camDeus(a) },
  { de: M.orem - 0.07, cena: cenaOram, hud: hudOram, cam: camOram },
  { de: T.P3b - 0.1, cena: cenaCordao, hud: hudCordao, cam: camCordao },
  { de: M.nao - 0.08, flash: false, cena: cenaCordao, hud: hudCordao, cam: camCordao },
];
