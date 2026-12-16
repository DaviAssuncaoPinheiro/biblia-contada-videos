// ELENCO do ep. 17 — parte 2: Tentador (Mt 4), Jesus no deserto, pedra→pão, Caim: criatura "pecado à porta" + porta,
// Paulo/Timóteo, peças da Ovelha (sofá, celular, amiga, cochicho), verbos, exército, banho distante (modesto).
// Mesmas regras de elenco.tsx: origem no chão (pés), escala 1 = escala do JESUS, `id` único por instância, dentro de filter #tinta.
//
// EXPORTS
//   Tentador17 {expr: falso|fala|ri|irritado|derrotado, oferece 0..1, pedra, capa, fase, olho, boca}  (a Sombra dos eps. 5–7, de vendedor)
//   JesusDeserto {pose: firme|rolo|fala|calmo, brilho}  · RoloEscrito {abre, brilho, texto}  · PedraPao {k 0..1}
//   CriaturaPorta {fase, olhos, bote, brilho}  · PortaGrande {aberta, tranca, treme, a, fresta}
//   PAULO17/PauloEscreve {escreve, a} · TIMOTEO (preset)/TimoteoLe {k} · CartaFoge {k, w}
//   Sofa {parte: tras|frente} · OvelhaSofa {levanta 0..1, celular, a} · CelularTela {a, brilho} · LuzTela · OvelhaAmiga · Cachecol · BalaoCochicho
//   VERBOS17 · SeloVerbo {n, texto, k}  (+ CarimboGrande do kit do ep. 4 para o carimbo animado)
//   Exercito {fase, n, gap} · BanhoDistante {a, cabeca, vapor}
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { JESUS, Ovelha, OvelhaProps, Pessoa, PessoaProps, Pt } from "../../estilo/personagens";
import { Raios } from "../../estilo/pecas";
import { Sombra, SOMBRA } from "../05-teste-dinamica/elenco";
import { Celular, PAULO } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Pena } from "../16-frases-que-nao-estao-na-biblia/elenco3";
import { Raiva } from "../10-oracao-que-deus-nao-ouve/elenco";
import { MaoAbertaEm, shade } from "./elenco";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (h1: string, h2: string, k: number) => {
  const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
  const ch = (s: number) => Math.round(lerp((a >> s) & 255, (b >> s) & 255, k));
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
};

// =====================================================================================================================
// 6. O TENTADOR (Mateus 4) — a Sombra dos eps. 5, 6 e 7, agora "vendedor": capinha roxa e medalhão
// =====================================================================================================================
export type ExprTentador = "falso" | "fala" | "ri" | "irritado" | "derrotado";
/** O Tentador. Pés (ponta do rabo de fumaça) na origem; já vem na escala do ep. 5 (1.15× a Sombra) → cabeça em y≈−310,
 *  chifres até ≈−368. Ao lado de Jesus (escala 1) fica um pouco mais baixo, como no ep. 5.
 *  expr: falso (sorriso de vendedor: um olho meio fechado, sobrancelha erguida) · fala (use `boca` 0..1) · ri · irritado · derrotado
 *  (encolhe, chifres murcham, suor). oferece 0..1: estica a mão direita oferecendo `pedra` (padrão: Pedra→Pão com k = pedraK).
 *  maoE/maoD (coord. da Sombra, sem a escala) sobrescrevem. fase = tempo×5 para o rabo ondular. capa: capinha roxa (padrão true). */
export const Tentador17: React.FC<{
  expr?: ExprTentador; oferece?: number; pedra?: boolean; pedraK?: number; capa?: boolean; fase?: number; olho?: Pt; boca?: number; maoE?: Pt; maoD?: Pt; a?: number;
}> = ({ expr = "falso", oferece = 0, pedra = true, pedraK = 0, capa = true, fase = 0, olho, boca, maoE, maoD, a = 0 }) => {
  const k = c01(oferece);
  const der = expr === "derrotado";
  const sExpr = ({ falso: "sonso", fala: "sonso", ri: "ri", irritado: "bravo", derrotado: "medo" } as const)[expr];
  const mD: Pt = maoD ?? (der ? [96, -20] : expr === "irritado" ? [140, -110] : [lerp(120, 196, k), lerp(-60, -150, k)]);
  const mE: Pt = maoE ?? (der ? [-96, -20] : expr === "irritado" ? [-140, -110] : [lerp(-120, -156, k), lerp(-60, -176, k)]);
  const ol: Pt = olho ?? (der ? [0, 6] : [10, 0]);
  const sq: [number, number] = der ? [1.08, 0.84] : [1, 1];
  return (
    <g transform={`scale(${1.15 * sq[0]} ${1.15 * sq[1]})`}>
      {capa && (
        <g strokeLinejoin="round">
          <path d={`M-84 -214 C-120 -150 ${-134 - k * 10} -70 ${-128} -12 C-90 -2 -60 -10 -40 -30 L40 -30 C60 -10 90 -2 128 -12 C${134 + k * 10} -70 120 -150 84 -214 Z`} fill="#4e3b63" stroke={T} strokeWidth={5} />
          <path d="M-104 -120 C-116 -80 -122 -44 -120 -16 M104 -120 C116 -80 122 -44 120 -16" stroke="#6a5487" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      )}
      <Sombra expr={sExpr} olho={ol} boca={boca ?? (expr === "fala" ? 0.6 : undefined)} maoE={mE} maoD={mD} fase={fase} chifre={der ? 38 : 0} suor={der}
        garraE={expr === "irritado"} garraD={expr === "irritado"} />
      {capa && (
        <g strokeLinejoin="round">
          <path d="M-70 -206 C-40 -186 40 -186 70 -206 L64 -190 C36 -172 -36 -172 -64 -190 Z" fill="#6a5487" stroke={T} strokeWidth={4} opacity={0} />
          <path d="M-16 -96 L0 -76 L16 -96" stroke={T} strokeWidth={4} fill="none" />
          <circle cx={0} cy={-70} r={13} fill={COR.ouro} stroke={T} strokeWidth={4} />
          <path d="M-5 -74 l10 0 M0 -79 l0 10" stroke="#8a6a2a" strokeWidth={2.4} />
        </g>
      )}
      {pedra && k > 0.05 && !der && (
        <g transform={`translate(${mD[0] + 6} ${mD[1] - 36}) scale(${0.75 * Math.min(1, k * 1.5)})`}><PedraPao k={pedraK} /></g>
      )}
      {expr === "irritado" && <g transform="translate(84 -262)"><Raiva a={a} s={0.6} /></g>}
      {der && <path d="M-110 -290 q-8 -14 0 -26 M110 -290 q8 -14 0 -26" stroke={T} strokeWidth={3} fill="none" opacity={0.6} />}
    </g>
  );
};

// =====================================================================================================================
// 7. JESUS NO DESERTO + "ESTÁ ESCRITO"
// =====================================================================================================================
/** rolo "ESTÁ ESCRITO" (horizontal): origem = centro; abre 0..1 desenrola; brilho 0..1 = raios de gravura dourados + texto vermelho.
 *  ref: linha pequena embaixo (ex.: "DT 8:3"). */
/** só o brilho do rolo (halo + raios), para desenhar ATRÁS de quem segura o rolo. Origem = centro do rolo. */
export const HaloRolo: React.FC<{ w?: number; brilho?: number }> = ({ w = 420, brilho = 1 }) => (brilho > 0 ? (
  <g opacity={c01(brilho)}>
    <ellipse rx={w * 0.66} ry={w * 0.5} fill="#fff1c4" opacity={0.55} />
    <Raios cx={0} cy={0} de={0} ate={359} n={56} r0={w * 0.42} r1={w * 0.95} op={0.6} achata={0.62} cor={COR.ouro2} />
  </g>
) : null);
export const RoloEscrito: React.FC<{ abre?: number; brilho?: number; texto?: string; ref_?: string; w?: number; halo?: boolean }> = ({ abre = 1, brilho = 0, texto = "ESTÁ ESCRITO", ref_ = "", w = 420, halo = true }) => {
  const k = c01(abre), hw = (w / 2) * Math.max(0.08, k), h = 120;
  return (
    <g strokeLinejoin="round">
      {halo && <HaloRolo w={w} brilho={brilho} />}
      <clipPath id={`rolo${w}`}><rect x={-hw} y={-h} width={hw * 2} height={h * 2} /></clipPath>
      <path d={`M${-hw} ${-h / 2} L${hw} ${-h / 2 - 4} L${hw} ${h / 2} L${-hw} ${h / 2 + 4} Z`} fill="#f4e6c4" stroke={T} strokeWidth={5} />
      <g clipPath={`url(#rolo${w})`}>
        <text x={0} y={ref_ ? 10 : 18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={w * 0.13} fill={brilho > 0.3 ? COR.verm : T} letterSpacing={2}>{texto}</text>
        {ref_ && <text x={0} y={44} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill={T}>{ref_}</text>}
      </g>
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * hw} 0)`}>
          <rect x={-14} y={-h / 2 - 18} width={28} height={h + 36} rx={12} fill="#d9c49a" stroke={T} strokeWidth={5} />
          <rect x={-8} y={-h / 2 - 34} width={16} height={18} rx={4} fill={COR.couro} stroke={T} strokeWidth={3.5} />
          <rect x={-8} y={h / 2 + 16} width={16} height={18} rx={4} fill={COR.couro} stroke={T} strokeWidth={3.5} />
        </g>
      ))}
    </g>
  );
};

export type PoseJesus = "calmo" | "firme" | "rolo" | "fala";
/** Jesus no deserto = preset JESUS (escala 1, pés na origem). pose: calmo · fala (`boca`) · firme (mão direita erguida, palma
 *  aberta: "está escrito"; olhar firme) · rolo (segura o RoloEscrito aberto na frente do peito; `brilho` acende o rolo).
 *  Demais props de Pessoa passam direto (expr, olho, piscar…). */
export const JesusDeserto: React.FC<Partial<Pre> & { id: string; pose?: PoseJesus; brilho?: number; abre?: number; ref_?: string }> = ({ pose = "calmo", brilho = 0, abre = 1, ref_, ...r }) => {
  const P: Record<PoseJesus, Partial<Pre>> = {
    calmo: { expr: "calmo" },
    fala: { expr: "fala" },
    firme: { expr: "fala", boca: 0.35, maoD: [92, -338], maoE: [-62, -128], olho: [-10, 0] },
    rolo: { expr: "calmo", maoE: [-150, -214], maoD: [150, -214], olho: [0, 6] },
  };
  const q = { ...JESUS, ...P[pose], ...r } as Pre;
  return (
    <g>
      {pose === "rolo" && <g transform="translate(0 -214)"><HaloRolo w={300} brilho={brilho} /></g>}
      <Pessoa id={r.id} {...q} />
      {pose === "firme" && <MaoAbertaEm at={q.maoD as Pt} rot={8} s={0.9} />}
      {pose === "firme" && <path d="M134 -380 l16 -14 M144 -352 l22 -4 M120 -404 l4 -20" stroke={COR.ouro2} strokeWidth={5} strokeLinecap="round" />}
      {pose === "rolo" && (
        <g>
          <g transform="translate(0 -214)"><RoloEscrito abre={abre} brilho={brilho} w={300} ref_={ref_} halo={false} /></g>
          <circle cx={-150} cy={-214} r={15} fill={COR.pele} stroke={T} strokeWidth={4} />
          <circle cx={150} cy={-214} r={15} fill={COR.pele} stroke={T} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

// =====================================================================================================================
// 8. PEDRA → PÃO (morph)
// =====================================================================================================================
const PEDRA_D = [-50, 20, -60, -20, -20, -44, 10, -40, 46, -36, 60, -8, 52, 20, 30, 34, -30, 34, -50, 20];
const PAO_D = [-60, 20, -66, -24, -30, -46, 0, -46, 30, -46, 66, -24, 60, 20, 30, 32, -30, 32, -60, 20];
/** Pedra (ep. 5) que vira Pão (ep. 5): k 0 = pedra cinza, 1 = pão dourado. Origem = centro; ~120×80. s = escala.
 *  No meio (k≈0.5) solta 4 brilhinhos. Use no Tentador (prop pedraK) ou solta na areia. */
export const PedraPao: React.FC<{ k?: number; s?: number }> = ({ k = 0, s = 1 }) => {
  const t = c01(k);
  const v = PEDRA_D.map((p, i) => lerp(p, PAO_D[i], t));
  const d = `M${v[0]} ${v[1]} C${v[2]} ${v[3]} ${v[4]} ${v[5]} ${v[6]} ${v[7]} C${v[8]} ${v[9]} ${v[10]} ${v[11]} ${v[12]} ${v[13]} C${v[14]} ${v[15]} ${v[16]} ${v[17]} ${v[18]} ${v[19]} Z`.replace(/(\d+\.\d{2})\d+/g, "$1");
  const sp = Math.sin(Math.PI * t);
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill={mix("#a39a8c", "#d79a52", t)} stroke={T} strokeWidth={5} />
      <path d="M-30 -10 q12 -10 26 -6 M10 4 q14 -4 22 6" stroke={T} strokeWidth={2.4} fill="none" opacity={0.6 * (1 - t)} />
      <path d="M-30 -24 q8 14 4 28 M0 -30 q8 14 4 30 M30 -24 q8 14 4 26" stroke={T} strokeWidth={3} fill="none" opacity={c01(t * 1.6 - 0.5)} />
      <path d="M-40 -28 C-30 -38 -14 -42 0 -42" stroke="#f0c784" strokeWidth={5} fill="none" opacity={c01(t * 2 - 1)} />
      {sp > 0.15 && [[-74, -40], [70, -50], [-20, -74], [40, 40]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${sp})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill={COR.ouro} stroke={T} strokeWidth={2.4} />
      ))}
    </g>
  );
};

// =====================================================================================================================
// 9. "O PECADO ESTÁ À PORTA" (Gn 4:7): criatura de sombra agachada + PORTA grande
// =====================================================================================================================
const CR = { corpo: "#2f2735", luz: "#4c3f57", olho: "#f3df72", garra: "#efe5d2" };
/** Criatura agachada (fofa-assustadora): sombra redonda de gato, olhos amarelos de fenda, garrinhas claras, fumacinha nas costas.
 *  Origem = chão sob o centro; ~330 de largura × 200 de altura; olha para +x.
 *  fase = tempo em s (respira ~0.8 Hz, rabo e fumaça mexem) · olhos 0..1 (0 fechados, 1 abertos) · bote 0..1 (levanta o traseiro e
 *  avança a cabeça, pronta pra pular) · brilho 0..1 (halo nos olhos). Nada de sangue nem dente grande. */
export const CriaturaPorta: React.FC<{ fase?: number; olhos?: number; bote?: number; brilho?: number }> = ({ fase = 0, olhos = 1, bote = 0, brilho = 0.6 }) => {
  const r = Math.sin(fase * Math.PI * 2 * 0.8);
  const b = c01(bote);
  const sy = 1 + r * 0.045, sx = 1 - r * 0.02;
  const rabo = Math.sin(fase * 2.3) * 12;
  const corpo = `M-160 0 C-180 -40 ${-150 + b * 10} ${-120 - b * 40} ${-60} ${-160 - b * 30} C-10 -190 50 -180 ${90 + b * 20} ${-150 + b * 10} C${150 + b * 24} -130 ${170 + b * 24} -70 ${150 + b * 20} -20 L${150 + b * 20} 0 Z`;
  const ex = 72 + b * 22, ey = -116 + b * 12;
  const ab = c01(olhos);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={6} rx={180} ry={14} fill={T} opacity={0.22} />
      {/* rabo */}
      <path d={`M-150 -30 C-220 -40 -250 ${-110 + rabo} -210 ${-150 + rabo} C-190 ${-170 + rabo} -170 ${-150 + rabo} -186 ${-130 + rabo}`} stroke={T} strokeWidth={22} fill="none" />
      <path d={`M-150 -30 C-220 -40 -250 ${-110 + rabo} -210 ${-150 + rabo} C-190 ${-170 + rabo} -170 ${-150 + rabo} -186 ${-130 + rabo}`} stroke={CR.corpo} strokeWidth={12} fill="none" />
      <g transform={`scale(${sx} ${sy})`}>
        {/* fumacinha nas costas */}
        {[[-90, -168], [-30, -186], [30, -184]].map(([x, y], i) => {
          const t = (fase * 0.6 + i * 0.33) % 1;
          return <path key={i} d={`M${x} ${y - t * 40} q-10 -12 0 -22 q10 -10 0 -20`} stroke={CR.luz} strokeWidth={7 * (1 - t)} fill="none" opacity={1 - t} />;
        })}
        <path d={corpo} fill={CR.corpo} stroke={T} strokeWidth={5.5} />
        {/* pelo arrepiado nas costas */}
        <path d={`M-120 -126 l-6 -18 l14 8 l2 -20 l12 14 l8 -18 l8 18 l14 -12 l0 18 l16 -8`} fill={CR.corpo} stroke={T} strokeWidth={4} />
        <path d="M-120 -110 C-100 -150 -50 -172 0 -170" stroke={CR.luz} strokeWidth={10} fill="none" />
        {/* orelhas */}
        <path d={`M${40 + b * 14} ${-172 + b * 8} L${54 + b * 14} ${-222 + b * 8} L${80 + b * 14} ${-168 + b * 8} Z`} fill={CR.corpo} stroke={T} strokeWidth={4.5} />
        <path d={`M${104 + b * 18} ${-154 + b * 10} L${136 + b * 18} ${-196 + b * 10} L${136 + b * 18} ${-140 + b * 10} Z`} fill={CR.corpo} stroke={T} strokeWidth={4.5} />
        {/* olhos */}
        {brilho > 0 && ab > 0.1 && <g opacity={brilho * ab}><circle cx={ex} cy={ey} r={30} fill={CR.olho} opacity={0.25} /><circle cx={ex + 46} cy={ey + 4} r={28} fill={CR.olho} opacity={0.25} /></g>}
        {[[ex, ey, 15], [ex + 46, ey + 4, 13]].map(([x, y, rr], i) => (
          ab > 0.08 ? (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={rr} ry={rr * 0.8 * ab} fill={CR.olho} stroke={T} strokeWidth={3.4} />
              <ellipse cx={x + 3} cy={y} rx={2.8} ry={rr * 0.7 * ab} fill={T} />
              <path d={`M${x - rr - 2} ${y - rr * 0.6} L${x + rr} ${y - rr * 0.2}`} stroke={T} strokeWidth={4} />
            </g>
          ) : <path key={i} d={`M${x - rr} ${y} q${rr} 6 ${rr * 2} 0`} stroke={CR.olho} strokeWidth={4} fill="none" />
        ))}
        {/* sorrisinho */}
        <path d={`M${ex - 4} ${ey + 34} q24 16 52 2`} stroke={T} strokeWidth={4} fill="none" />
        <path d={`M${ex + 10} ${ey + 40} l3 6 l3 -5 M${ex + 28} ${ey + 42} l3 6 l3 -6`} stroke={CR.garra} strokeWidth={2.6} fill="none" />
      </g>
      {/* patas da frente com garrinhas */}
      {[[60 + b * 30, 0], [126 + b * 30, 0]].map(([x], i) => (
        <g key={i} transform={`translate(${x} 0)`}>
          <path d="M-26 0 C-28 -30 -18 -44 0 -44 C18 -44 26 -30 26 0 Z" fill={CR.corpo} stroke={T} strokeWidth={4.5} />
          {[-14, 0, 14].map((g) => <path key={g} d={`M${g} -2 q6 4 4 12`} stroke={CR.garra} strokeWidth={5} fill="none" />)}
        </g>
      ))}
      <path d="M-120 0 C-120 -24 -90 -30 -74 -12 L-74 0 Z" fill={CR.corpo} stroke={T} strokeWidth={4.5} />
    </g>
  );
};

/** Porta grande de madeira (tábuas, duas barras de ferro, argola, tranca), no batente de pedra. Origem = soleira no centro;
 *  vão 300×520 (batente até y≈−600). aberta 0..1 (folha gira na dobradiça da esquerda, mostra o escuro) · tranca 0..1 (1 = barra
 *  no lugar; 0 = barra tirada e encostada) · treme 0..1 com `a` (tempo): a folha sacode como se batessem do outro lado
 *  (+ risquinhos de batida) · fresta 0..1: dois olhinhos brilhando na fresta de baixo. */
export const PortaGrande: React.FC<{ aberta?: number; tranca?: number; treme?: number; a?: number; fresta?: number; w?: number; h?: number }> = ({ aberta = 0, tranca = 0, treme = 0, a = 0, fresta = 0, w = 300, h = 520 }) => {
  const ab = c01(aberta);
  const fl = w * (1 - 0.86 * ab);
  const sh = treme * (Math.sin(a * 55) * 4 + Math.sin(a * 31) * 2);
  const rot = treme * Math.sin(a * 41) * 0.6;
  const tabuas = 5;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* batente de pedra */}
      <path d={`M${-w / 2 - 54} 4 L${-w / 2 - 54} ${-h - 40} C${-w / 2 - 54} ${-h - 110} ${w / 2 + 54} ${-h - 110} ${w / 2 + 54} ${-h - 40} L${w / 2 + 54} 4 Z`} fill="#b9ad98" stroke={T} strokeWidth={7} />
      {[[-w / 2 - 40, -120], [-w / 2 - 44, -300], [w / 2 + 20, -200], [w / 2 + 18, -420], [-w / 2 - 30, -470]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l24 -2 l2 26 l-24 2 Z`} fill="none" stroke={T} strokeWidth={2.4} opacity={0.5} />)}
      {/* vão escuro */}
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0 Z`} fill="#1f1820" stroke={T} strokeWidth={6} />
      {ab > 0.05 && <path d={`M${-w / 2 + fl} 0 L${w / 2} 0 L${w / 2} ${-h} L${-w / 2 + fl} ${-h}`} fill="none" stroke="#3a2f3e" strokeWidth={3} opacity={0.6} />}
      {/* folha */}
      <g transform={`translate(${sh} 0) rotate(${rot} ${-w / 2} 0)`}>
        <path d={`M${-w / 2} 0 L${-w / 2} ${-h} L${-w / 2 + fl} ${-h + ab * 26} L${-w / 2 + fl} ${-ab * 14} Z`} fill="#8a5a34" stroke={T} strokeWidth={6} />
        {Array.from({ length: tabuas - 1 }, (_, i) => {
          const x = -w / 2 + (fl * (i + 1)) / tabuas;
          return <path key={i} d={`M${x} ${-h + 4 + ab * 26 * ((i + 1) / tabuas)} L${x} ${-4 - ab * 14 * ((i + 1) / tabuas)}`} stroke={T} strokeWidth={3} />;
        })}
        <path d={`M${-w / 2 + fl * 0.2} ${-h + 60} q4 30 0 60 M${-w / 2 + fl * 0.62} ${-h + 300} q-4 26 0 50 M${-w / 2 + fl * 0.85} ${-h + 120} q3 20 0 40`} stroke="#5f3a20" strokeWidth={3} fill="none" />
        {/* barras de ferro com rebites */}
        {[-h * 0.82, -h * 0.2].map((y, i) => (
          <g key={i}>
            <path d={`M${-w / 2} ${y} L${-w / 2 + fl} ${y + ab * 20}`} stroke={T} strokeWidth={22} />
            <path d={`M${-w / 2} ${y} L${-w / 2 + fl} ${y + ab * 20}`} stroke="#5d5a5e" strokeWidth={13} />
            {Array.from({ length: 5 }, (_, j) => <circle key={j} cx={-w / 2 + (fl * (j + 0.5)) / 5} cy={y + ab * 20 * ((j + 0.5) / 5)} r={3.6} fill="#9a979c" stroke={T} strokeWidth={1.6} />)}
          </g>
        ))}
        {/* argola (maçaneta) */}
        {ab < 0.7 && (
          <g transform={`translate(${-w / 2 + fl * 0.84} ${-h * 0.48})`}>
            <circle r={9} fill="#5d5a5e" stroke={T} strokeWidth={3.4} />
            <path d={`M-18 4 A18 22 0 1 0 18 4`} transform={`rotate(${treme * Math.sin(a * 23) * 20})`} fill="none" stroke={T} strokeWidth={9} />
            <path d={`M-18 4 A18 22 0 1 0 18 4`} transform={`rotate(${treme * Math.sin(a * 23) * 20})`} fill="none" stroke="#8a878c" strokeWidth={4} />
          </g>
        )}
      </g>
      {/* tranca */}
      {(() => {
        const tk = c01(tranca);
        const y = -h * 0.55;
        if (tk > 0.5 && ab < 0.1) {
          return (
            <g>
              {[-w / 2 - 6, w / 2 + 6].map((x, i) => <path key={i} d={`M${x - 16} ${y - 26} L${x + 16} ${y - 26} L${x + 16} ${y + 26} L${x - 16} ${y + 26}`} fill="#5d5a5e" stroke={T} strokeWidth={4} />)}
              <path d={`M${-w / 2 - 40} ${y - 14 + sh * 0.3} L${w / 2 + 40} ${y - 14 - sh * 0.3} L${w / 2 + 40} ${y + 16} L${-w / 2 - 40} ${y + 16} Z`} fill="#6b4226" stroke={T} strokeWidth={5} />
              <path d={`M${-w / 2 - 30} ${y} L${w / 2 + 30} ${y}`} stroke="#8a5a34" strokeWidth={3} />
            </g>
          );
        }
        return tk > 0 ? <g transform={`translate(${w / 2 + 90} 0) rotate(-12)`}><path d="M-14 0 L14 0 L14 -360 L-14 -360 Z" fill="#6b4226" stroke={T} strokeWidth={5} /></g> : null;
      })()}
      {/* fresta de baixo */}
      {fresta > 0 && ab < 0.1 && (
        <g opacity={c01(fresta)}>
          <path d={`M${-w / 2 + 6} -2 L${w / 2 - 6} -2`} stroke="#120d14" strokeWidth={12} />
          <ellipse cx={-28} cy={-2} rx={8} ry={3.4} fill={CR.olho} /><ellipse cx={14} cy={-2} rx={8} ry={3.4} fill={CR.olho} />
        </g>
      )}
      {treme > 0.2 && <g stroke={T} strokeWidth={5} opacity={treme}><path d={`M${w / 2 + 70} ${-h * 0.5} l34 -10 M${w / 2 + 70} ${-h * 0.42} l40 4 M${w / 2 + 66} ${-h * 0.58} l28 -24`} /><path d={`M${-w / 2 - 70} ${-h * 0.5} l-34 -10 M${-w / 2 - 70} ${-h * 0.42} l-40 4`} /></g>}
      {/* soleira */}
      <path d={`M${-w / 2 - 70} 0 L${w / 2 + 70} 0 L${w / 2 + 60} 18 L${-w / 2 - 60} 18 Z`} fill="#a39a8c" stroke={T} strokeWidth={5} />
    </g>
  );
};

// =====================================================================================================================
// 10. PAULO escrevendo + TIMÓTEO recebendo "FOGE"
// =====================================================================================================================
export const PAULO17: Pre = PAULO;
export const TIMOTEO: Pre = { tunica: "#a9b6a0", manto: { cor: "#6d6aa0", tipo: "xale" }, cabelo: "#4a3020", barba: "nenhuma", cabeloTipo: "curto", pele: "#e6ae86" };

/** carta (rolo vertical) "FOGE" — origem = centro; k 0..1 revela a palavra (escala e tinta); ref embaixo. */
export const CartaFoge: React.FC<{ k?: number; w?: number; ref_?: string; texto?: string }> = ({ k = 1, w = 200, ref_ = "2 TM 2:22", texto = "FOGE" }) => {
  const h = w * 1.25;
  const kk = c01(k);
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 4} L${w / 2 + 4} ${h / 2} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill="#f2e3c0" stroke={T} strokeWidth={5} />
      <rect x={-w / 2 - 14} y={-h / 2 - 22} width={w + 28} height={24} rx={11} fill="#d9c49a" stroke={T} strokeWidth={4.5} />
      <rect x={-w / 2 - 14} y={h / 2 - 2} width={w + 28} height={24} rx={11} fill="#d9c49a" stroke={T} strokeWidth={4.5} />
      <path d={`M${-w / 2 + 22} ${-h / 2 + 30} l${w * 0.6} -2 M${-w / 2 + 22} ${-h / 2 + 50} l${w * 0.7} -2`} stroke={T} strokeWidth={2.4} strokeDasharray="8 5" opacity={0.6} />
      <g transform={`translate(0 ${h * 0.08}) scale(${0.5 + 0.5 * kk})`} opacity={kk}>
        <text x={0} y={w * 0.12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={w * 0.36} fill={COR.verm} letterSpacing={2}>{texto}</text>
        <path d={`M${-w * 0.36} ${w * 0.2} Q0 ${w * 0.26} ${w * 0.36} ${w * 0.18}`} stroke={COR.verm} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <text x={0} y={h / 2 - 16} textAnchor="middle" fontFamily={FONTE.mao} fontSize={w * 0.13} fill={T}>{ref_}</text>
    </g>
  );
};

/** estante alta de escrever (pupitre) com o rolo; origem = chão. Topo inclinado em y≈−230. */
export const Pupitre: React.FC<{ escreve?: number }> = ({ escreve = 1 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-10 0 L10 0 L8 -210 L-8 -210 Z" fill="#7a4a2a" stroke={T} strokeWidth={4.5} />
    <path d="M-60 0 L60 0 L50 -18 L-50 -18 Z" fill="#6b3f24" stroke={T} strokeWidth={4.5} />
    <path d="M-110 -206 L100 -250 L108 -226 L-104 -184 Z" fill="#8a5530" stroke={T} strokeWidth={5} />
    <path d="M-96 -214 L86 -252 L90 -240 L-92 -200 Z" fill="#f2e3c0" stroke={T} strokeWidth={3.5} />
    {[0, 1, 2].map((i) => {
      const kk = c01(escreve * 3 - i);
      return kk > 0 ? <path key={i} d={`M${-80 + i * 4} ${-212 - i * 0 + i * 0} l${f1(130 * kk)} ${f1(-27 * kk)}`} transform={`translate(0 ${-6 + i * -1})`} stroke={T} strokeWidth={2.4} strokeDasharray="7 4" opacity={0.75} /> : null;
    })}
    <path d="M70 -262 C66 -280 92 -282 90 -264 Z" fill="#2f2a2e" stroke={T} strokeWidth={3} />
  </g>
);

/** Paulo de pé escrevendo no pupitre (que fica à direita dele). Origem = pés de Paulo. escreve 0..1 (linhas aparecem);
 *  a = tempo (a pena rabisca). Pena na mão direita. expr/olho passam direto. */
export const PauloEscreve: React.FC<Partial<Pre> & { id: string; escreve?: number; a?: number }> = ({ escreve = 1, a = 0, ...r }) => {
  const mao: Pt = [128 + Math.sin(a * 9) * 6, -236 + Math.cos(a * 13) * 3];
  return (
    <g>
      <Pessoa {...PAULO17} expr="fala" boca={0.15} olho={[10, 6]} maoE={[-64, -120]} maoD={mao} {...r} />
      <g transform="translate(170 0)"><Pupitre escreve={escreve} /></g>
      <g transform={`translate(${mao[0] + 6} ${mao[1] + 4})`}><Pena rot={34} s={0.55} /></g>
      <circle cx={mao[0]} cy={mao[1]} r={15} fill={COR.pele} stroke={T} strokeWidth={4} />
    </g>
  );
};
/** Timóteo (jovem, sem barba) lendo a carta "FOGE" aberta no peito. k 0..1 = revela FOGE (passe expr "surpresa" na hora). */
export const TimoteoLe: React.FC<Partial<Pre> & { id: string; k?: number }> = ({ k = 1, ...r }) => (
  <g>
    <Pessoa {...TIMOTEO} expr="calmo" olho={[0, 6]} maoE={[-70, -168]} maoD={[70, -168]} {...r} />
    <g transform="translate(0 -160) rotate(-3)"><CartaFoge k={k} w={112} /></g>
    <circle cx={-70} cy={-168} r={15} fill={r.pele ?? TIMOTEO.pele} stroke={T} strokeWidth={4} />
    <circle cx={70} cy={-168} r={15} fill={r.pele ?? TIMOTEO.pele} stroke={T} strokeWidth={4} />
  </g>
);

// =====================================================================================================================
// 11. OVELHA ("você"): sofá da madrugada, celular, amiga, cochicho
// =====================================================================================================================
/** Sofá da madrugada (azul apagado), em DUAS camadas para a Ovelha sentar no meio: parte "tras" (encosto + almofadas) antes da
 *  Ovelha, parte "frente" (assento + braços + pés) depois. Origem = chão no centro; assento em y≈−150; w = 620.
 *  afunda 0..1: o assento afunda onde a ovelha está (x = afundaX). */
export const Sofa: React.FC<{ parte: "tras" | "frente"; w?: number; cor?: string; afunda?: number; afundaX?: number }> = ({ parte, w = 620, cor = "#6f7f99", afunda = 1, afundaX = 0 }) => {
  const c2 = shade(cor, 0.82), c3 = shade(cor, 1.12);
  const x0 = -w / 2, x1 = w / 2;
  if (parte === "tras") return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x0 + 40} -150 C${x0 + 30} -330 ${x1 - 30} -330 ${x1 - 40} -150 Z`} fill={cor} stroke={T} strokeWidth={5.5} />
      <path d={`M${x0 + 80} -280 C${x0 + 200} -306 ${x1 - 200} -306 ${x1 - 80} -280`} stroke={c3} strokeWidth={8} fill="none" />
      {[-1, 1].map((l) => <path key={l} d={`M${l * 8} -160 C${l * 10} -220 ${l * 14} -270 ${l * 4} -296`} stroke={T} strokeWidth={2.4} fill="none" opacity={0.6} />)}
      {[[-w * 0.26, -278], [w * 0.26, -278], [-w * 0.26, -200], [w * 0.26, -200]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={4} fill={c2} stroke={T} strokeWidth={2} /><path d={`M${x - 8} ${y - 6} l16 12 M${x + 8} ${y - 6} l-16 12`} stroke={T} strokeWidth={1.6} opacity={0.4} /></g>)}
      {/* almofadinha e manta */}
      <path d={`M${x1 - 150} -160 C${x1 - 170} -230 ${x1 - 90} -250 ${x1 - 70} -196 C${x1 - 64} -170 ${x1 - 120} -150 ${x1 - 150} -160 Z`} fill="#c9a46a" stroke={T} strokeWidth={4} />
      <path d={`M${x1 - 136} -196 l40 -10`} stroke="#8a6a3a" strokeWidth={3} strokeDasharray="5 5" />
    </g>
  );
  const af = c01(afunda) * 14;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[x0 + 50, x1 - 50].map((x, i) => <path key={i} d={`M${x - 12} -24 L${x + 12} -24 L${x + 8} 0 L${x - 8} 0 Z`} fill="#5a3a24" stroke={T} strokeWidth={4} />)}
      <path d={`M${x0 + 20} -160 L${afundaX - 90} -160 C${afundaX - 40} ${-160 + af} ${afundaX + 40} ${-160 + af} ${afundaX + 90} -160 L${x1 - 20} -160 L${x1 - 14} -22 L${x0 + 14} -22 Z`} fill={cor} stroke={T} strokeWidth={5.5} />
      <path d={`M${x0 + 40} -104 L${x1 - 40} -104`} stroke={T} strokeWidth={2.4} opacity={0.5} />
      <path d="M0 -160 L0 -104" stroke={T} strokeWidth={2.4} opacity={0.5} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d={`M${-w / 2 - 30} -22 L${-w / 2 - 34} -190 C${-w / 2 - 36} -236 ${-w / 2 + 34} -236 ${-w / 2 + 34} -190 L${-w / 2 + 30} -22 Z`} fill={c2} stroke={T} strokeWidth={5.5} />
          <path d={`M${-w / 2 - 20} -196 C${-w / 2 - 14} -222 ${-w / 2 + 16} -222 ${-w / 2 + 22} -196`} stroke={c3} strokeWidth={6} fill="none" />
        </g>
      ))}
    </g>
  );
};

/** celular com a tela acesa (feed rolando com `a`); origem = centro; ~116×220 (ep. 5). brilho 0..1 */
export const CelularTela: React.FC<{ a?: number; brilho?: number; s?: number }> = ({ a = 0, brilho = 1, s = 1 }) => {
  const off = (a * 60) % 70;
  return (
    <g transform={`scale(${s})`}>
      <Celular>
        <clipPath id="celtela"><rect x={-48} y={-92} width={96} height={180} rx={8} /></clipPath>
        <g clipPath="url(#celtela)">
          <rect x={-48} y={-92} width={96} height={180} fill={mix("#f6edd8", "#d7ecf6", brilho)} />
          {[0, 1, 2, 3].map((i) => {
            const y = -96 + i * 70 - off;
            return <g key={i}><rect x={-38} y={y + 8} width={76} height={40} rx={6} fill={["#e9a07a", "#8fadc0", "#9fae80", "#d6a13e"][i % 4]} stroke={T} strokeWidth={2} /><path d={`M-38 ${y + 58} l60 0`} stroke={T} strokeWidth={3} opacity={0.6} /></g>;
          })}
        </g>
      </Celular>
    </g>
  );
};
/** luz azulada da tela batendo no rosto: cone do celular (de) até o rosto (ate), mais um "lavado" no rosto. k 0..1. */
export const LuzTela: React.FC<{ de: Pt; ate: Pt; k?: number; r?: number; id?: string }> = ({ de, ate, k = 1, r = 70, id = "luztela" }) => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return (
    <g opacity={c01(k)} style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id={`${id}r`}><stop offset="0" stopColor="#d6f0ff" stopOpacity={0.42} /><stop offset="0.6" stopColor="#c4e6fa" stopOpacity={0.2} /><stop offset="1" stopColor="#bfe3f5" stopOpacity={0} /></radialGradient>
        <linearGradient id={`${id}l`} x1={de[0]} y1={de[1]} x2={ate[0]} y2={ate[1]} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#d8f0fb" stopOpacity={0.45} /><stop offset="1" stopColor="#bfe3f5" stopOpacity={0.05} /></linearGradient>
      </defs>
      <path d={`M${de[0] + nx * 16} ${de[1] + ny * 16} L${ate[0] + nx * r} ${ate[1] + ny * r} L${ate[0] - nx * r} ${ate[1] - ny * r} L${de[0] - nx * 16} ${de[1] - ny * 16} Z`} fill={`url(#${id}l)`} />
      <ellipse cx={ate[0]} cy={ate[1]} rx={r * 1.3} ry={r * 1.15} fill={`url(#${id}r)`} />
    </g>
  );
};

/** Ovelha no sofá de madrugada, mexendo no celular, e se levantando. Origem = chão no centro do sofá.
 *  levanta 0..1: 0 sentada afundada (olhar na tela, tédio) → 0.5 se ergue → 1 de pé no chão à frente do sofá (x +240).
 *  celular: mostra o celular na mão com luz no rosto (padrão true; some ao levantar se `largaCelular`). a = tempo (feed rola, pisca). */
export const OvelhaSofa: React.FC<Partial<OvelhaProps> & { levanta?: number; celular?: boolean; largaCelular?: boolean; a?: number; w?: number }> = ({ levanta = 0, celular = true, largaCelular = true, a = 0, w = 620, ...r }) => {
  const k = c01(levanta);
  const x = lerp(0, 250, Math.pow(k, 1.2)), y = lerp(-96, 0, k) - Math.sin(Math.PI * k) * 60;
  const naFrente = k > 0.35;
  const temCel = celular && !(largaCelular && k > 0.6);
  const pisca = (Math.floor(a * 30) % 113) < 4;
  const mE: Pt = r.maoE ?? (k < 0.2 ? [-36, -92] : [-96, -150]);
  const mD: Pt = r.maoD ?? (k < 0.2 ? [32, -84] : [98, -160]);
  const ov = (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(Math.PI * k) * 6})`}>
      <Ovelha id="ovsofa" expr={k < 0.2 ? "tedio" : k < 0.7 ? "surpresa" : "feliz"} olho={k < 0.2 ? [0, 6] : [6, 0]} piscar={pisca}
        maoE={mE} maoD={mD} {...r} />
      {/* celular por cima da Ovelha (o pano de pastor cobriria a mão) */}
      {temCel && k < 0.6 && <g>
        <g transform={`translate(${mD[0] - 4} ${mD[1] - 30}) rotate(${k < 0.2 ? -12 : -6}) scale(${k < 0.2 ? 0.42 : 0.5})`}><CelularTela a={a} /></g>
        <circle cx={mD[0]} cy={mD[1]} r={12.5} fill={COR.casco} stroke={T} strokeWidth={4} />
      </g>}
      {temCel && k < 0.2 && <LuzTela de={[mD[0] - 4, mD[1] - 70]} ate={[0, -196]} r={62} k={1 - k * 5} />}
    </g>
  );
  return (
    <g>
      <Sofa parte="tras" w={w} />
      {!naFrente && ov}
      <Sofa parte="frente" w={w} afunda={1 - k} afundaX={0} />
      {naFrente && ov}
    </g>
  );
};

/** cachecol (verde listrado) para a OvelhaAmiga — coord. da Ovelha; balanco (graus) mexe a ponta. */
export const Cachecol: React.FC<{ cor?: string; cor2?: string; balanco?: number }> = ({ cor = "#5f8a62", cor2 = "#e8dcc0", balanco = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-62 -142 C-30 -124 30 -124 62 -142 L60 -118 C30 -100 -30 -100 -60 -118 Z" fill={cor} stroke={T} strokeWidth={4.4} />
    <path d="M-40 -130 l0 22 M-14 -124 l0 22 M14 -124 l0 22 M40 -130 l0 22" stroke={cor2} strokeWidth={6} />
    <g transform={`rotate(${balanco} 30 -116)`}>
      <path d="M22 -118 L44 -118 L52 -40 L26 -36 Z" fill={cor} stroke={T} strokeWidth={4.4} />
      <path d="M26 -90 L48 -92 M28 -64 L50 -66" stroke={cor2} strokeWidth={6} />
      <path d="M28 -36 l-2 12 M36 -37 l0 12 M44 -38 l2 12 M50 -39 l4 11" stroke={T} strokeWidth={3} />
    </g>
  </g>
);
/** gorro de lã (verde, combina com o Cachecol) — coord. da Ovelha (cobre a faixa da túnica) */
export const Gorro: React.FC<{ cor?: string; cor2?: string }> = ({ cor = "#5f8a62", cor2 = "#e8dcc0" }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-56 -236 C-60 -300 60 -300 56 -236 Z" fill={cor} stroke={T} strokeWidth={4.4} />
    <path d="M-30 -284 q4 22 2 44 M0 -290 l0 50 M30 -284 q-4 22 -2 44" stroke={T} strokeWidth={2} fill="none" opacity={0.45} />
    <path d="M-62 -244 C-30 -258 30 -258 62 -244 L60 -226 C30 -240 -30 -240 -60 -226 Z" fill={cor2} stroke={T} strokeWidth={4.2} />
    <circle cx={0} cy={-298} r={13} fill={cor2} stroke={T} strokeWidth={4} />
  </g>
);
/** Ovelha amiga (a "conta pra alguém"): túnica clara (sem o pano de pastor) + cachecol verde. Mesmas props da Ovelha. */
export const OvelhaAmiga: React.FC<OvelhaProps & { balanco?: number }> = ({ balanco = 0, ...p }) => (
  <g>
    <Ovelha roupa="tunica" id="ovamiga" {...p} />
    <Cachecol balanco={balanco} />
    <Gorro />
  </g>
);

/** balão de cochicho (borda tracejada, letra pequena); origem = centro; cauda = ponta (relativa). k 0..1 entra. */
export const BalaoCochicho: React.FC<{ texto?: string; w?: number; h?: number; cauda?: Pt; k?: number; tam?: number }> = ({ texto = "psiu… preciso te contar", w = 360, h = 130, cauda = [-110, 120], k = 1, tam = 40 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`scale(${0.6 + 0.4 * c01(k)})`} opacity={c01(k * 2)} strokeLinejoin="round">
      <path d={`M${-w / 2} 0 C${-w / 2} ${-h * 0.62} ${w / 2} ${-h * 0.62} ${w / 2} 0 C${w / 2} ${h * 0.5} ${cauda[0] * 0.2 + 30} ${h * 0.5} ${cauda[0] * 0.3 + 10} ${h * 0.46} L${cauda[0]} ${cauda[1]} L${cauda[0] * 0.3 - 30} ${h * 0.42} C${-w / 2} ${h * 0.5} ${-w / 2} ${h * 0.3} ${-w / 2} 0 Z`}
        fill={COR.papelClaro} stroke={T} strokeWidth={4.5} strokeDasharray="14 9" />
      <text x={0} y={tam * 0.32} textAnchor="middle" fontFamily={FONTE.mao} fontSize={tam} fill={T}>{texto}</text>
      <path d={`M${w / 2 + 14} -30 q10 -6 18 -2 M${w / 2 + 16} -4 q10 0 18 6`} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );
};

// =====================================================================================================================
// 12. OS 4 VERBOS
// =====================================================================================================================
/** os 4 verbos do episódio (na ordem dos itens) */
export const VERBOS17 = ["LEVANTA", "CORRE", "RESPONDE", "CONTA"] as const;
/** Selo do verbo (mesmo desenho do Letreiro do canal: selo preto com número + faixa de papel com rabo), centrado na origem.
 *  k 0..1 = entrada (mola por fora). Para o carimbo vermelho animado no meio da tela use
 *  <CarimboGrande texto="CORRE" a={a} de={t} s={0.8}/> (kit do ep. 4) — já existe. */
export const SeloVerbo: React.FC<{ n: number | string; texto: string; k?: number; tam?: number }> = ({ n, texto, k = 1, tam = 64 }) => {
  const larg = 64 + texto.length * tam * 0.48;
  const W = 100 + larg + 30;
  return (
    <g transform={`translate(${-W / 2} 0) scale(${0.7 + 0.3 * c01(k)})`} opacity={c01(k * 1.5)}>
      <path d={`M0 ${-tam * 0.85} L${tam * 1.6} ${-tam * 0.9} L${tam * 1.66} ${tam * 0.85} L-4 ${tam * 0.9} Z`} fill={T} />
      <text x={tam * 0.82} y={tam * 0.55} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam * 1.5} fill={COR.papel}>{n}</text>
      <path d={`M${tam * 1.74} ${-tam * 0.68} L${tam * 1.74 + larg} ${-tam * 0.76} L${tam * 1.74 + larg - 30} 0 L${tam * 1.74 + larg + 4} ${tam * 0.66} L${tam * 1.74} ${tam * 0.72} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      <text x={tam * 1.74 + 22} y={tam * 0.34} fontFamily={FONTE.titulo} fontSize={tam} fill={T} letterSpacing={1}>{texto}</text>
    </g>
  );
};

// =====================================================================================================================
// 13. EXÉRCITO marchando ao longe
// =====================================================================================================================
/** Fila de soldados (silhuetas de tinta com elmo, escudo redondo e lança) marchando para +x. Origem = chão do 1º soldado (o da
 *  frente, à direita); os outros vêm atrás (−x) a cada `gap`. Cada soldado ~110 px. fase = tempo×2 (passos); estandarte na frente.
 *  cor: silhueta (padrão tinta clara do fundo). Mova o x por fora (~40 px/s parece "ao longe"). */
export const Exercito: React.FC<{ fase?: number; n?: number; gap?: number; cor?: string; estandarte?: boolean; poeira?: boolean }> = ({ fase = 0, n = 10, gap = 66, cor = "#4a3c3a", estandarte = true, poeira = true }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {poeira && Array.from({ length: n }, (_, i) => {
      const t = (fase * 0.5 + i * 0.37) % 1;
      return <ellipse key={`p${i}`} cx={-i * gap - 20 - t * 40} cy={-6 - t * 14} rx={14 + t * 22} ry={6 + t * 8} fill="#d8c49a" opacity={0.5 * (1 - t)} />;
    })}
    {Array.from({ length: n }, (_, i) => {
      const ph = fase * Math.PI * 2 + i * 0.9;
      const s = Math.sin(ph), bob = Math.abs(Math.cos(ph)) * 4;
      const x = -i * gap;
      return (
        <g key={i} transform={`translate(${x} ${-bob})`}>
          <path d={`M-4 -34 L${-4 - s * 12} 0 M4 -34 L${4 + s * 12} 0`} stroke={cor} strokeWidth={9} />
          <path d="M-18 -34 L-12 -82 L12 -82 L18 -34 Z" fill={cor} />
          <circle cx={0} cy={-94} r={12} fill={cor} />
          <path d="M-14 -98 C-14 -116 14 -116 14 -98 Z" fill={cor} />
          <path d="M-2 -114 C4 -126 16 -124 18 -114" stroke={COR.verm} strokeWidth={5} fill="none" />
          <path d="M22 -10 L30 -150" stroke={cor} strokeWidth={4} />
          <path d="M30 -150 l-5 -14 l9 -2 Z" fill={cor} stroke={cor} strokeWidth={3} />
          <ellipse cx={10} cy={-62} rx={13} ry={17} fill={shade(cor, 1.35)} stroke={cor} strokeWidth={4} />
          <circle cx={10} cy={-62} r={3} fill={cor} />
        </g>
      );
    })}
    {estandarte && (
      <g transform="translate(46 -4)">
        <path d="M0 0 L0 -190" stroke={cor} strokeWidth={5} />
        <path d={`M0 -186 C24 ${-192 + Math.sin(fase * 4) * 6} 44 ${-176 + Math.sin(fase * 4 + 1) * 6} 64 ${-182 + Math.sin(fase * 4 + 2) * 6} L64 -140 C44 -134 24 -150 0 -144 Z`} fill={COR.verm} stroke={T} strokeWidth={3} />
      </g>
    )}
  </g>
);

// =====================================================================================================================
// 2. BATE-SEBA — só "banho ao longe": terraço da casa vizinha com toldo e biombo, vapor, cabeça com véu e jarro. Modesto.
// =====================================================================================================================
/** Casa vizinha vista de longe, com o terraço coberto por TOLDO e BIOMBO de pano (ninguém aparece: no máximo a silhueta de uma
 *  cabeça com véu e um jarro acima do biombo). Origem = base da casa no centro; ~560×640 na escala 1 (use s≈0.5 "ao longe").
 *  a = tempo (vapor sobe) · cabeca 0..1 (quanto a cabeça com véu aparece acima do biombo; 0 = nada) · jarro 0..1 · vapor 0..1 ·
 *  luz: janela acesa 0..1 (entardecer). */
export const BanhoDistante: React.FC<{ a?: number; cabeca?: number; jarro?: number; vapor?: number; luz?: number }> = ({ a = 0, cabeca = 1, jarro = 1, vapor = 1, luz = 0.6 }) => {
  const topo = -330, bTop = topo - 120;
  const veu = "#6f7f9a";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* casa */}
      <path d={`M-270 0 L-270 ${topo} L270 ${topo} L270 0 Z`} fill="#dcc7a2" stroke={T} strokeWidth={6} />
      <path d={`M-280 ${topo} L280 ${topo} L280 ${topo - 34} L-280 ${topo - 34} Z`} fill="#cbb48c" stroke={T} strokeWidth={5.5} />
      {[[-170, -220], [-30, -220], [120, -220]].map(([x, y], i) => (
        <g key={i}><path d={`M${x - 30} ${y + 60} L${x - 30} ${y} C${x - 30} ${y - 40} ${x + 30} ${y - 40} ${x + 30} ${y} L${x + 30} ${y + 60} Z`} fill={i === 1 ? mix("#3a2f2a", "#f2c46a", luz) : "#3a2f2a"} stroke={T} strokeWidth={4.5} /><path d={`M${x} ${y - 30} L${x} ${y + 60}`} stroke={T} strokeWidth={3} /></g>
      ))}
      <path d="M150 0 L150 -110 C150 -150 210 -150 210 -110 L210 0 Z" fill="#6b4226" stroke={T} strokeWidth={4.5} />
      <path d="M-250 -60 l40 -4 M-120 -40 l30 2 M60 -80 l34 -2" stroke={T} strokeWidth={2.4} opacity={0.5} />
      {/* biombo (3 painéis em zigue-zague) */}
      {[[-200, -120], [-120, -40], [-40, 40]].map(([xa, xb], i) => {
        const dy = i % 2 ? 10 : 0;
        return (
          <g key={i}>
            <path d={`M${xa} ${topo - 34 + dy} L${xa} ${bTop + dy} L${xb} ${bTop - (i % 2 ? 0 : 10)} L${xb} ${topo - 34 - (i % 2 ? 0 : 10)} Z`} fill="#efe4cc" stroke={T} strokeWidth={5} />
            <path d={`M${xa + 8} ${bTop + 14 + dy} L${xb - 8} ${bTop + 4 - (i % 2 ? 0 : 10) + 10} M${xa + 8} ${topo - 50 + dy} L${xb - 8} ${topo - 50 - (i % 2 ? 0 : 10)}`} stroke={COR.verm} strokeWidth={5} />
          </g>
        );
      })}
      {/* cabeça com véu (silhueta, sem rosto) e jarro — atrás do topo do biombo */}
      <clipPath id="banhoClip"><rect x={-300} y={-900} width={600} height={900 + bTop + 2} /></clipPath>
      <g clipPath="url(#banhoClip)">
        {cabeca > 0 && (
          <g transform={`translate(-100 ${bTop + 44 - 50 * c01(cabeca)})`}>
            <path d="M-26 0 C-30 -40 -14 -58 4 -58 C24 -58 34 -40 30 0 C40 10 46 30 40 50 L-40 50 C-44 30 -36 10 -26 0 Z" fill={veu} stroke={T} strokeWidth={4} />
            <path d="M-20 -26 C-8 -40 14 -40 24 -26" stroke={shade(veu, 0.8)} strokeWidth={4} fill="none" />
          </g>
        )}
        {jarro > 0 && (
          <g transform={`translate(-38 ${bTop + 30 - 44 * c01(jarro)}) rotate(-35)`}>
            <path d="M-10 -40 L10 -40 L12 -30 C34 -22 34 10 16 22 L-16 22 C-34 10 -34 -22 -12 -30 Z" fill="#b8693a" stroke={T} strokeWidth={4} />
            <path d="M-12 -46 L12 -46 L10 -40 L-10 -40 Z" fill="#8a4c2c" stroke={T} strokeWidth={3} />
          </g>
        )}
      </g>
      {/* vapor */}
      {vapor > 0 && [-170, -110, -50, 10].map((x, i) => {
        const t = (a * 0.35 + i * 0.27) % 1;
        const y = bTop - 10 - t * 160, sw = Math.sin(a * 2 + i) * 10;
        return (
          <path key={i} d={`M${x} ${y} q${-14 + sw} -20 0 -40 q${14 + sw} -20 0 -40`} fill="none" stroke={COR.la} strokeWidth={10} opacity={vapor * 0.9 * Math.sin(Math.PI * t)} />
        );
      })}
      {/* toldo de pano listrado (por cima, alto: a cabeça com véu aparece entre o toldo e o biombo) */}
      <path d={`M-230 ${topo - 34} L-230 ${bTop - 120} M90 ${topo - 34} L90 ${bTop - 100}`} stroke={T} strokeWidth={10} />
      <path d={`M-230 ${topo - 34} L-230 ${bTop - 120} M90 ${topo - 34} L90 ${bTop - 100}`} stroke={COR.couro} strokeWidth={5} />
      <g transform="translate(0 -50)">
      <path d={`M-250 ${bTop - 80} L110 ${bTop - 60} L120 ${bTop - 22} Q90 ${bTop - 6} 60 ${bTop - 24} Q30 ${bTop - 8} 0 ${bTop - 26} Q-30 ${bTop - 10} -60 ${bTop - 30} Q-90 ${bTop - 14} -120 ${bTop - 34} Q-150 ${bTop - 18} -180 ${bTop - 38} Q-210 ${bTop - 22} -244 ${bTop - 42} Z`} fill="#d9b06a" stroke={T} strokeWidth={5} />
      {[-190, -110, -30, 50].map((x, i) => <path key={i} d={`M${x} ${bTop - 76 + i * 4} L${x + 30} ${bTop - 74 + i * 4} L${x + 30} ${bTop - 24 + (i % 2) * 4} L${x} ${bTop - 30} Z`} fill={COR.verm} opacity={0.8} />)}
      </g>
      {/* palmeirinha no vaso, na outra ponta do terraço */}
      <g transform={`translate(210 ${topo - 34})`}>
        <path d="M0 -10 C4 -60 -6 -100 6 -140" stroke={T} strokeWidth={10} fill="none" /><path d="M0 -10 C4 -60 -6 -100 6 -140" stroke="#8a6142" strokeWidth={5} fill="none" />
        {[-60, -20, 20, 60, 100, 150].map((g, i) => <path key={i} d={`M6 -140 q${Math.cos((g * Math.PI) / 180) * 40} ${Math.sin((g * Math.PI) / 180) * 20 - 30} ${Math.cos((g * Math.PI) / 180) * 70} ${Math.sin((g * Math.PI) / 180) * 30 + 10}`} stroke={T} strokeWidth={9} fill="none" />)}
        {[-60, -20, 20, 60, 100, 150].map((g, i) => <path key={`f${i}`} d={`M6 -140 q${Math.cos((g * Math.PI) / 180) * 40} ${Math.sin((g * Math.PI) / 180) * 20 - 30} ${Math.cos((g * Math.PI) / 180) * 70} ${Math.sin((g * Math.PI) / 180) * 30 + 10}`} stroke={COR.salvia} strokeWidth={4.5} fill="none" />)}
        <path d="M-22 0 L22 0 L18 -24 L-18 -24 Z" fill="#c46a3a" stroke={T} strokeWidth={4} />
      </g>
    </g>
  );
};

export { SOMBRA };
