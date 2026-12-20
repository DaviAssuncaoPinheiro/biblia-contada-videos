// Ep. 20 — ELENCO DO ITEM 3 ("quem quebrou": Josias). Peças só desta parte (ids SVG com prefixo "i3"). Estilo Mascote v2.
//   JOSIAS_MENINO / JOSIAS2 / HILQUIAS2 / SAFA2 / REIS_ANTIGOS   presets de Pessoa2 (Josias = túnica laranja + capa vermelha, menino e adulto)
//   CoroaGrande    coroa grande demais (gag do rei de 8 anos). Coordenadas da Pessoa2: base da faixa em (0,0).
//   Peitoral       peitoral do sacerdote (12 pedras), por cima da Pessoa2.
//   RoloVelho      rolo fechado deitado; `poeira` 0..1 (coberto de pó e teia), `brilho` 0..1.
//   RoloAberto     rolo que desenrola pra baixo, seguro pelo rolete de cima (origem); `desce` 0..1.
//   Rasgo          a túnica rasgando no peito (coordenadas da Pessoa2); `k` 0..1.
//   SalaTrono      sala do trono do palácio (areia e ouro, estandartes, tapete vermelho, janela dourada).
//   FundoTemplo    templo dourado por dentro: pedra, colunas, janela alta com raio de luz e poeira no ar; nicho, candelabro, véu escuro (`sombrio`).
//   Poeira         grãos de poeira boiando dentro de um raio de luz.  NuvemPo  baforada de pó (sopro / desabamento).
//   RetratoRei     quadro de parede com o busto de um rei (o avô Manassés). `torto` = graus (pivô no prego).
//   Silhueta       desenha os filhos chapados numa cor só (fila de reis em silhueta).
//   Entulho        monte de pedras do altar derrubado.
import React from "react";
import { Easing } from "remotion";
import { Pessoa2, PELE, CRIANCA2, REI2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { L } from "./comum";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
export const hs3 = (i: number, k = 0) => { const v = Math.sin(i * 91.7 + k * 271.3 + 0.3) * 43758.5453; return v - Math.floor(v); };
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;

// ================================================================== PRESETS
const CAPA_JOSIAS = { tipo: "capa" as const, cor: "#b8432e", cor2: "#9a3626" };
/** Josias aos 8 anos (sem coroa: a coroa grande é desenhada à parte) */
export const JOSIAS_MENINO: Pre = { ...CRIANCA2, tunica: "#f0a868", faixa: "#edbd4f", manto: CAPA_JOSIAS, cabelo: "#4a2f1e", pele: PELE.media };
/** Josias adulto: rei jovem, barba curta, a mesma túnica laranja e capa vermelha */
export const JOSIAS2: Pre = { tunica: "#f0a868", faixa: "#edbd4f", manto: CAPA_JOSIAS, cabeca: "coroa", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.media };
/** Hilquias, o sumo sacerdote: túnica branca, faixa azul, turbante, barba longa grisalha */
export const HILQUIAS2: Pre = { tunica: "#f6f1e6", faixa: "#5f86ad", manto: { tipo: "xale", cor: "#5f86ad" }, cabeca: "turbante", cabecaCor: "#fffaf0", barba: "longa", barbaCor: "#e6e0d4", pele: PELE.media };
/** Safã, o escriba: túnica azul-acinzentada, touca creme, barba curta */
export const SAFA2: Pre = { tunica: "#8fa6b8", faixa: "#6b4a2e", cabeca: "touca", cabecaCor: "#efe2c2", cabecaCor2: "#6b4a2e", barba: "curta", cabelo: "#3a2418", pele: PELE.morena };
/** reis antes de Josias (vão em silhueta) */
export const REIS_ANTIGOS: Pre[] = [
  { ...REI2, barba: "longa", larg: 1.12 },
  { ...REI2, barba: "cheia", larg: 1.0 },
  { ...REI2, barba: "curta", larg: 1.08, manto: { tipo: "faixa", cor: "#000000" } },
  { ...REI2, barba: "cheia", larg: 0.96 },
];

// ================================================================== COROA GRANDE (gag)
/** coroa grande demais. Coordenadas da Pessoa2; base da faixa em (0,0), largura ±70 (a cabeça tem ±52). */
export const CoroaGrande: React.FC<{ brilho?: number }> = ({ brilho = 0 }) => (
  <g>
    {brilho > 0.01 && <ellipse cx={0} cy={-40} rx={110} ry={70} fill="#ffe27a" opacity={0.6 * brilho} filter="url(#bri2)" />}
    <path d="M-70 0 L-78 -64 L-46 -36 L-23 -80 L0 -42 L23 -80 L46 -36 L78 -64 L70 0 C32 9 -32 9 -70 0 Z" fill="#edbd4f" stroke={L} strokeWidth={4.6} strokeLinejoin="round" />
    <path d="M-68 -18 C-30 -10 30 -10 68 -18" stroke="#c99538" strokeWidth={4} fill="none" strokeLinecap="round" />
    {([[-78, -64], [-23, -80], [23, -80], [78, -64]] as Pt[]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#f6d77a" stroke={L} strokeWidth={3.4} />)}
    <circle cx={0} cy={-26} r={8} fill="#b8432e" stroke={L} strokeWidth={3} />
    <circle cx={-38} cy={-24} r={6} fill="#4f7397" stroke={L} strokeWidth={3} />
    <circle cx={38} cy={-24} r={6} fill="#4f7397" stroke={L} strokeWidth={3} />
    <path d="M-52 -50 L-44 -30" stroke="#fff6d0" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** brilho de 4 pontas (estrelinha) com centro em (0,0) */
export const Estrelinha: React.FC<{ r?: number; cor?: string }> = ({ r = 20, cor = "#fff6cf" }) => (
  <path transform={`scale(${f1(r / 10)})`} d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z" fill={cor} stroke={L} strokeWidth={10 / r * 2.2} strokeLinejoin="round" />
);

// ================================================================== SACERDOTE
/** peitoral do sumo sacerdote (12 pedras), coordenadas da Pessoa2 */
export const Peitoral: React.FC = () => {
  const cores = ["#b8432e", "#5f9a6c", "#4f7397", "#d9a441"];
  return (
    <g>
      <rect x={-30} y={-222} width={60} height={60} rx={6} fill="#e2b54e" stroke={L} strokeWidth={3.6} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={-17 + (i % 3) * 17} cy={-209 + Math.floor(i / 3) * 12} r={4.6} fill={cores[(i + Math.floor(i / 3)) % 4]} stroke={L} strokeWidth={1.8} />
      ))}
    </g>
  );
};

// ================================================================== ROLOS
/** rolo fechado, deitado, centro (0,0). poeira 0..1 = coberto de pó cinza + teia; brilho 0..1 = aura dourada */
export const RoloVelho: React.FC<{ poeira?: number; brilho?: number; w?: number }> = ({ poeira = 0, brilho = 0, w = 150 }) => {
  const hw = w / 2;
  return (
    <g>
      {brilho > 0.01 && <ellipse rx={hw + 60} ry={70} fill="#ffe08a" opacity={0.75 * brilho} filter="url(#bri2)" />}
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={l * (hw + 4) - 9} y={-40} width={18} height={80} rx={7} fill="#8a5631" stroke={L} strokeWidth={4} />
          <circle cx={l * (hw + 4)} cy={-44} r={8} fill="#a8703e" stroke={L} strokeWidth={3.4} />
          <circle cx={l * (hw + 4)} cy={44} r={8} fill="#a8703e" stroke={L} strokeWidth={3.4} />
        </g>
      ))}
      <rect x={-hw} y={-28} width={w} height={56} rx={22} fill="#f1dcae" stroke={L} strokeWidth={4.4} />
      <path d={`M${-hw + 14} -10 H${hw - 14} M${-hw + 14} 8 H${hw - 30}`} stroke={L} strokeWidth={2.4} opacity={0.3} strokeLinecap="round" />
      <rect x={-12} y={-30} width={24} height={60} fill="#b8432e" stroke={L} strokeWidth={3.4} />
      {poeira > 0.01 && (
        <g opacity={poeira}>
          <rect x={-hw - 4} y={-34} width={w + 8} height={68} rx={26} fill="#9d9183" opacity={0.85} />
          {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={f1(-hw + hs3(i, 1) * w)} cy={f1(-26 + hs3(i, 2) * 52)} r={f1(3 + 4 * hs3(i, 3))} fill="#7d7266" />)}
          {/* teia no canto */}
          <g stroke="#f4efe6" strokeWidth={2.2} fill="none" opacity={0.85}>
            <path d={`M${hw + 16} -52 L${hw - 40} 30 M${hw + 16} -52 L${hw - 60} -10 M${hw + 16} -52 L${hw - 10} 40`} />
            <path d={`M${hw - 4} -22 Q${hw - 14} -14 ${hw - 22} -26 M${hw - 18} 6 Q${hw - 32} 0 ${hw - 40} -10 M${hw - 8} 14 Q${hw - 20} 22 ${hw - 34} 16`} />
          </g>
        </g>
      )}
    </g>
  );
};

/** rolo aberto pendurado: rolete de cima na origem, a folha desce até `desce`×comp (px). */
export const RoloAberto: React.FC<{ desce?: number; w?: number; comp?: number; brilho?: number }> = ({ desce = 1, w = 110, comp = 200, brilho = 0 }) => {
  const hw = w / 2, h = Math.max(8, comp * c01(desce));
  const nl = Math.floor((h - 20) / 18);
  return (
    <g>
      {brilho > 0.01 && <ellipse cx={0} cy={h / 2} rx={hw + 50} ry={h / 2 + 50} fill="#ffe08a" opacity={0.6 * brilho} filter="url(#bri2)" />}
      <rect x={-hw} y={0} width={w} height={h} fill="#f4e1b9" stroke={L} strokeWidth={4} />
      {Array.from({ length: Math.max(0, nl) }, (_, i) => (
        <path key={i} d={`M${-hw + 14} ${18 + i * 18} H${hw - 14 - (i % 3) * 12}`} stroke="#8a6c4d" strokeWidth={3} opacity={0.55} strokeLinecap="round" />
      ))}
      {[0, h].map((y, i) => (
        <g key={i}>
          <rect x={-hw - 12} y={y - 9} width={w + 24} height={18} rx={9} fill="#8a5631" stroke={L} strokeWidth={4} />
          <circle cx={-hw - 14} cy={y} r={8} fill="#a8703e" stroke={L} strokeWidth={3} />
          <circle cx={hw + 14} cy={y} r={8} fill="#a8703e" stroke={L} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// ================================================================== RASGO NA TÚNICA
/** a túnica rasga em V do pescoço ao peito (coordenadas da Pessoa2). k 0..1 */
export const Rasgo: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#f7ecd4" }) => {
  if (k <= 0.01) return null;
  const fim = -238 + 96 * c01(k * 1.5);
  const ys: number[] = [];
  for (let y = -238; y < fim; y += 12) ys.push(y);
  ys.push(fim);
  const larg = (y: number) => (6 + 26 * c01(k)) * (1 - (y + 238) / 100) + 1;
  const esq = ys.map((y, i) => [-larg(y) - (i % 2 ? 5 : 0), y] as Pt);
  const dir = ys.map((y, i) => [larg(y) + (i % 2 ? 0 : 5), y] as Pt).reverse();
  const d = "M" + [...esq, ...dir].map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L") + " Z";
  return (
    <g>
      <path d={d} fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
      <path d={`M-2 -232 L-2 ${f1(fim - 8)}`} stroke={L} strokeWidth={2.4} opacity={0.25} />
    </g>
  );
};

// ================================================================== SALA DO TRONO
export const SalaTrono: React.FC<{ a: number; id: string; chao?: number; cx?: number }> = ({ a, id, chao = 1250, cx = 540 }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#d9ae6e" />
    <g fill="none" stroke={L} strokeWidth={3} opacity={0.16}>
      {Array.from({ length: 11 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}${c}`} x={-80 + c * 280 + (r % 2) * 140} y={60 + r * 112} width={270} height={104} rx={8} />
      )))}
    </g>
    {/* janela alta atrás do trono, céu dourado */}
    <g transform={`translate(${cx} 520)`}>
      <path d="M-130 230 V-40 C-130 -190 130 -190 130 -40 V230 Z" fill="#fff0c4" stroke={L} strokeWidth={7} />
      <path d="M-130 120 C-60 96 40 110 130 84 L130 230 L-130 230 Z" fill="#f6cf7e" />
      <path d="M0 -168 V230 M-130 40 H130" stroke={L} strokeWidth={6} />
      <path d="M-150 236 H150" stroke={L} strokeWidth={12} strokeLinecap="round" />
      <path d="M-150 236 H150" stroke="#c99a5c" strokeWidth={6} strokeLinecap="round" />
    </g>
    <Glow id={`${id}jn`} cx={cx} cy={520} rx={520 + 10 * Math.sin(a * 2)} ry={560} cor="#ffe7a8" op={0.5} miolo={0.2} />
    {/* estandartes */}
    {[cx - 380, cx + 380].map((x, i) => (
      <g key={i} transform={`translate(${x} 360) rotate(${f1(1.2 * Math.sin(a * 1.3 + i))} 0 0)`}>
        <path d="M-64 0 H64 V500 L0 450 L-64 500 Z" fill="#b8432e" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-50 14 H50 V478 L0 436 L-50 478 Z" fill="none" stroke="#edbd4f" strokeWidth={4} />
        <circle cx={0} cy={170} r={36} fill="#edbd4f" stroke={L} strokeWidth={4} />
        <path d="M-14 170 l14 -18 l14 18 l-14 18 Z" fill="#b8432e" stroke={L} strokeWidth={3} />
        <rect x={-80} y={-14} width={160} height={18} rx={9} fill="#8a5631" stroke={L} strokeWidth={4} />
      </g>
    ))}
    {/* chão + tapete */}
    <rect x={-300} y={chao} width={1680} height={1200} fill="#a8763f" />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g stroke={L} strokeWidth={3} opacity={0.25}>
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-260 + i * 200} ${chao} L${-560 + i * 270} ${chao + 700}`} />)}
    </g>
    <path d={`M${cx - 150} ${chao} L${cx + 150} ${chao} L${cx + 330} 1940 L${cx - 330} 1940 Z`} fill="#a8352a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${cx - 126} ${chao + 6} L${cx - 290} 1940 M${cx + 126} ${chao + 6} L${cx + 290} 1940`} stroke="#edbd4f" strokeWidth={5} />
    {/* degrau */}
    <rect x={cx - 280} y={chao - 30} width={560} height={34} rx={8} fill="#c99a5c" stroke={L} strokeWidth={5} />
  </g>
);

// ================================================================== TEMPLO DOURADO
export type Raio = { x0: number; x1: number; xb0: number; xb1: number };
/** grãos de poeira boiando dentro do raio de luz (topo em y=-300, base em `chao`) */
export const Poeira: React.FC<{ a: number; raio: Raio; chao: number; y0: number; y1: number; n?: number; k?: number; seed?: number }> = ({ a, raio, chao, y0, y1, n = 22, k = 1, seed = 1 }) => {
  if (k <= 0.01) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const v = (hs3(i, seed + 1) + a * 0.03 * (0.5 + hs3(i, seed + 2))) % 1;
        const y = y0 + v * (y1 - y0);
        const f = (y + 300) / (chao + 300);
        const xl = raio.x0 + (raio.xb0 - raio.x0) * f, xr = raio.x1 + (raio.xb1 - raio.x1) * f;
        const x = xl + (0.1 + 0.8 * hs3(i, seed)) * (xr - xl) + 12 * Math.sin(a * 0.8 + i * 1.7);
        const r = 2.4 + 3.4 * hs3(i, seed + 3);
        const op = k * (0.45 + 0.45 * Math.sin(a * 2.1 + i * 2.3)) * Math.sin(Math.PI * v);
        return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill="#fff6d6" opacity={f1(Math.max(0, op))} />;
      })}
    </g>
  );
};

/** baforada de pó: n bolotas saindo de (x,y) na direção `dir` (graus), entre t e t+dur. Cor de poeira. */
export const NuvemPo: React.FC<{ a: number; t: number; x: number; y: number; dir?: number; abre?: number; dist?: number; r?: number; n?: number; dur?: number; cor?: string; seed?: number }> = ({
  a, t, x, y, dir = 180, abre = 70, dist = 220, r = 34, n = 12, dur = 1.1, cor = "#d8c6a4", seed = 3,
}) => {
  const u = (a - t) / dur;
  if (u <= 0 || u >= 1) return null;
  const e = eo(u);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const g = ((dir + (hs3(i, seed) - 0.5) * abre) * Math.PI) / 180;
        const d = dist * (0.45 + 0.55 * hs3(i, seed + 1)) * e;
        const rr = r * (0.5 + 0.7 * hs3(i, seed + 2)) * (0.5 + 0.9 * e);
        return <circle key={i} cx={f1(x + Math.cos(g) * d)} cy={f1(y + Math.sin(g) * d - 30 * e * hs3(i, seed + 4))} r={f1(rr)} fill={cor} stroke={L} strokeWidth={2.6} strokeOpacity={0.35} opacity={f1(0.9 * (1 - u))} />;
      })}
    </g>
  );
};

/** candelabro de sete braços (menorá) dourado; base em (0,0), altura ≈ 230 */
export const Candelabro: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <ellipse cx={0} cy={-150} rx={170} ry={120} fill="#ffd77a" opacity={0.35} filter="url(#bri2)" />
    <path d="M-50 0 L50 0 L24 -26 L-24 -26 Z" fill="#d9a441" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-8} y={-190} width={16} height={166} fill="#e2b54e" stroke={L} strokeWidth={4} />
    {[1, 2, 3].map((k) => (
      <path key={k} d={`M${-k * 36} -190 C${-k * 36} ${-190 + k * 46} ${k * 36} ${-190 + k * 46} ${k * 36} -190`} fill="none" stroke={L} strokeWidth={14} />
    ))}
    {[1, 2, 3].map((k) => (
      <path key={k} d={`M${-k * 36} -190 C${-k * 36} ${-190 + k * 46} ${k * 36} ${-190 + k * 46} ${k * 36} -190`} fill="none" stroke="#e2b54e" strokeWidth={7} />
    ))}
    {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
      <g key={k} transform={`translate(${k * 36} -192)`}>
        <rect x={-11} y={-6} width={22} height={10} rx={3} fill="#d9a441" stroke={L} strokeWidth={3} />
        <path d={`M0 ${f1(-34 - 3 * Math.sin(a * 9 + k))} C8 -20 8 -10 0 -6 C-8 -10 -8 -20 0 ${f1(-34 - 3 * Math.sin(a * 9 + k))} Z`} fill="#f2a83c" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M0 -22 C3 -16 3 -12 0 -9 C-3 -12 -3 -16 0 -22 Z" fill="#fde7a0" />
      </g>
    ))}
  </g>
);

/**
 * Templo por dentro, dourado (OURO_ANTIGO): parede de blocos de pedra, colunas, janela alta com o raio de luz e poeira.
 * nicho [x,y] = canto esquecido com prateleira, jarros e teia (base do nicho em y). candelabro [x,y] = menorá.
 * sombrio 0..1 = véu escuro avermelhado (o canto dos altares do avô). luz 0..1 = força do raio.
 */
export const FundoTemplo: React.FC<{ a: number; id: string; chao?: number; colunas?: number[]; raio?: Raio | null; luz?: number; sombrio?: number; candelabro?: Pt | null; nicho?: Pt | null; poeira?: number }> = ({
  a, id, chao = 1260, colunas = [90, 990], raio = { x0: 640, x1: 860, xb0: 260, xb1: 700 }, luz = 1, sombrio = 0, candelabro = null, nicho = null, poeira = 1,
}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#cf9b55" />
    <rect x={-300} y={-300} width={1680} height={2520} fill="#d9a441" opacity={0.25} />
    <g fill="none" stroke={L} strokeWidth={3} opacity={0.2}>
      {Array.from({ length: 12 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}${c}`} x={-100 + c * 300 + (r % 2) * 150} y={-40 + r * 110} width={290} height={102} rx={6} />
      )))}
    </g>
    {/* friso dourado */}
    <rect x={-300} y={300} width={1680} height={34} fill="#e8bf62" stroke={L} strokeWidth={5} />
    <g stroke={L} strokeWidth={3} opacity={0.4}>{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-280 + i * 80} 306 l20 22 l20 -22`} fill="none" />)}</g>
    {nicho && (
      <g transform={`translate(${nicho[0]} ${nicho[1]})`}>
        <path d="M-120 0 V-200 C-120 -280 120 -280 120 -200 V0 Z" fill="#8f6534" stroke={L} strokeWidth={6} />
        <path d="M-120 0 V-200 C-120 -280 120 -280 120 -200 V0 Z" fill="#3b2416" opacity={0.18} />
        <rect x={-136} y={-8} width={272} height={24} rx={6} fill="#b5844a" stroke={L} strokeWidth={5} />
        {/* jarros */}
        <path d="M-96 -8 C-112 -50 -104 -90 -84 -100 L-84 -116 L-62 -116 L-62 -100 C-42 -90 -34 -50 -50 -8 Z" fill="#b06a42" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M62 -8 C50 -36 54 -60 70 -66 L70 -78 L88 -78 L88 -66 C104 -60 108 -36 96 -8 Z" fill="#c07d4c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {/* teias */}
        <g stroke="#fbf5ea" strokeWidth={2.2} fill="none" opacity={0.7}>
          <path d="M-118 -200 L-60 -228 M-118 -200 L-70 -186 M-118 -200 L-96 -150 M-98 -214 Q-92 -200 -100 -186 M-80 -222 Q-74 -200 -86 -178" />
          <path d="M118 -200 L64 -232 M118 -200 L76 -176 M104 -214 Q96 -200 102 -186" />
        </g>
      </g>
    )}
    {/* janela alta + raio de luz */}
    {raio && (
      <g>
        <g transform={`translate(${(raio.x0 + raio.x1) / 2} 150)`}>
          <path d="M-90 120 V-30 C-90 -120 90 -120 90 -30 V120 Z" fill="#fff4cf" stroke={L} strokeWidth={7} />
          <path d="M0 -110 V120 M-90 30 H90" stroke={L} strokeWidth={5} />
        </g>
        <path d={`M${raio.x0} 260 L${raio.x1} 260 L${raio.xb1} ${chao + 60} L${raio.xb0} ${chao + 60} Z`} fill="#fff3c8" opacity={0.26 * luz} />
        <path d={`M${raio.x0 + 50} 260 L${raio.x1 - 50} 260 L${raio.xb1 - 90} ${chao + 60} L${raio.xb0 + 90} ${chao + 60} Z`} fill="#fffbe8" opacity={0.18 * luz} />
      </g>
    )}
    {/* colunas */}
    {colunas.map((x, i) => (
      <g key={i}>
        <rect x={x - 66} y={340} width={132} height={chao - 340} fill="#e9c98f" stroke={L} strokeWidth={5} />
        {[-36, -12, 12, 36].map((dx) => <path key={dx} d={`M${x + dx} 380 V${chao - 40}`} stroke={L} strokeWidth={2.6} opacity={0.28} />)}
        <rect x={x - 92} y={334} width={184} height={48} rx={8} fill="#e8bf62" stroke={L} strokeWidth={5} />
        <path d={`M${x - 92} 382 C${x - 110} 392 ${x - 110} 412 ${x - 88} 410 M${x + 92} 382 C${x + 110} 392 ${x + 110} 412 ${x + 88} 410`} stroke={L} strokeWidth={4} fill="#e8bf62" />
        <rect x={x - 86} y={chao - 40} width={172} height={40} rx={6} fill="#e8bf62" stroke={L} strokeWidth={5} />
      </g>
    ))}
    {/* chão de lajes */}
    <rect x={-300} y={chao} width={1680} height={1200} fill="#a7733d" />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g stroke={L} strokeWidth={3} opacity={0.26}>
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-260 + i * 200} ${chao} L${-560 + i * 270} ${chao + 700}`} />)}
      <path d={`M-300 ${chao + 80} H1380 M-300 ${chao + 200} H1380`} />
    </g>
    {raio && <ellipse cx={(raio.xb0 + raio.xb1) / 2} cy={chao + 40} rx={(raio.xb1 - raio.xb0) / 2 + 40} ry={50} fill="#fff1c4" opacity={0.35 * luz} />}
    {candelabro && <g transform={`translate(${candelabro[0]} ${candelabro[1]}) scale(1.2)`} filter="url(#t2)"><Candelabro a={a} /></g>}
    {raio && <Poeira a={a} raio={raio} chao={chao} y0={300} y1={chao} n={26} k={luz * poeira} seed={7} />}
    {sombrio > 0.01 && <rect x={-300} y={-300} width={1680} height={2520} fill="#3a1a1e" opacity={0.5 * sombrio} />}
    <defs>
      <radialGradient id={`${id}vn`} cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stopColor="#2a160e" stopOpacity={0} /><stop offset="1" stopColor="#2a160e" stopOpacity={0.4} />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}vn)`} />
  </g>
);

// ================================================================== RETRATO DO AVÔ
/** quadro de parede com o busto de um rei. Centro (0,0), w × h por fora. torto = graus (pivô no prego). */
export const RetratoRei: React.FC<{ p: Pre; id: string; w?: number; h?: number; torto?: number; expr?: Pessoa2Props["expr"]; fundo?: string }> = ({ p, id, w = 200, h = 250, torto = 0, expr = "firme", fundo = "#5b4a63" }) => {
  const iw = w - 36, ih = h - 36, s = ih / 250, ty = 1.1 * ih + 4;
  return (
    <g transform={`rotate(${f1(torto)} 0 ${-h / 2 - 40})`}>
      <path d={`M${-w * 0.3} ${-h / 2 + 6} L0 ${-h / 2 - 40} L${w * 0.3} ${-h / 2 + 6}`} stroke={L} strokeWidth={3.4} fill="none" />
      <circle cx={0} cy={-h / 2 - 40} r={6} fill="#a58a5e" stroke={L} strokeWidth={2.6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#b98a3e" stroke={L} strokeWidth={5} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={6} fill="none" stroke="#e3bd6a" strokeWidth={4} />
      {([[-1, -1], [1, -1], [-1, 1], [1, 1]] as Pt[]).map(([sx, sy], i) => <circle key={i} cx={sx * (w / 2 - 4)} cy={sy * (h / 2 - 4)} r={11} fill="#e3bd6a" stroke={L} strokeWidth={3.4} />)}
      <clipPath id={`${id}cl`}><rect x={-iw / 2} y={-ih / 2} width={iw} height={ih} rx={5} /></clipPath>
      <g clipPath={`url(#${id}cl)`}>
        <rect x={-w} y={-h} width={w * 2} height={h * 2} fill={fundo} />
        <circle cx={-iw * 0.25} cy={-ih * 0.25} r={iw * 0.5} fill="#ffffff" opacity={0.1} />
        <g transform={`translate(0 ${f1(ty)}) scale(${f1(s)})`}><Pessoa2 {...p} id={`${id}p`} expr={expr} /></g>
      </g>
      <path d={`M${-iw * 0.42} ${-ih * 0.12} L${-iw * 0.12} ${-ih * 0.42}`} stroke="#ffffff" strokeWidth={6} opacity={0.22} strokeLinecap="round" />
    </g>
  );
};

// ================================================================== SILHUETA
export const Silhueta: React.FC<{ id: string; cor?: string; op?: number; children: React.ReactNode }> = ({ id, cor = "#3d2c3e", op = 1, children }) => (
  <g>
    <defs>
      <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
        <feFlood floodColor={cor} />
        <feComposite in2="SourceAlpha" operator="in" />
      </filter>
    </defs>
    <g filter={`url(#${id})`} opacity={op}>{children}</g>
  </g>
);

// ================================================================== ENTULHO
/** monte de pedras do altar derrubado; base no centro (0,0), largura ≈ 340. k 0..1 = assenta (sobe do chão) */
export const Entulho: React.FC<{ k?: number; seed?: number }> = ({ k = 1, seed = 5 }) => {
  const pedras = Array.from({ length: 11 }, (_, i) => {
    const x = -150 + (i / 10) * 300 + (hs3(i, seed) - 0.5) * 30;
    const alto = 1 - Math.abs(x) / 190;
    const y = -12 - alto * 46 * hs3(i, seed + 1) - (i % 3 === 0 ? 30 * alto : 0);
    const r = 24 + 18 * hs3(i, seed + 2);
    return { x, y: y * k, r, rot: hs3(i, seed + 3) * 90, cor: i % 2 ? "#8b7d70" : "#9b8d7f" };
  });
  return (
    <g>
      <ellipse cx={0} cy={6} rx={200} ry={18} fill={L} opacity={0.2} />
      {pedras.map((p, i) => (
        <g key={i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.rot)})`}>
          <path d={`M${-p.r} ${-p.r * 0.2} L${-p.r * 0.5} ${-p.r * 0.8} L${p.r * 0.6} ${-p.r * 0.7} L${p.r} ${p.r * 0.1} L${p.r * 0.4} ${p.r * 0.7} L${-p.r * 0.7} ${p.r * 0.6} Z`} fill={p.cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** lasca de pedra solta (voando) */
export const Lasca: React.FC<{ r?: number; cor?: string }> = ({ r = 18, cor = "#9b8d7f" }) => (
  <path d={`M${-r} ${-r * 0.2} L${-r * 0.4} ${-r * 0.9} L${r * 0.7} ${-r * 0.6} L${r} ${r * 0.2} L${r * 0.2} ${r * 0.8} L${-r * 0.8} ${r * 0.5} Z`} fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
);
