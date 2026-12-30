// Curto 06 — o FILHO (Cordeirinho) e o leãozinho de pelúcia.
// Mesma família do casal do curto 05 (elenco_casal.tsx): linha #3b2416 espessura 4, cor chapada, lã em lóbulos,
// olho de bolinha com brilho, bochecha rosa. É o filhote da Ovelhinha: mesma lã creme-rosada, ~62% da altura dela,
// cabeça proporcionalmente MAIOR, olhos maiores e mais baixos, topetinho de lã com um cachinho,
// pijama azul-claro com estrelinhas amarelas e golinha creme.
//
// Coordenadas: o desenho é feito em "unidades de filhote" e reduzido por ESCALA_FILHO dentro do componente.
// Tudo o que é exportado (FILHO_REF, refDeitado) já está em px da tela na escala 1 do componente.
// Pés na origem (0,0) no Cordeirinho; centro da cabeça na origem no CordeirinhoDeitado.
// Todo uso leva filter="url(#t2)" no grupo de fora e precisa de <TintaDefs/> + <Defs2/> no <svg>.
import React from "react";
import { Fio, Forma, Pt, Somb, curvaMembro, laPath } from "../../estilo/v2/base";

const L = "#3b2416";
const SW = 4;
const CASCO = "#8a5631", CASCO_L = "#b98557", BOCA = "#7a3327", LINGUA = "#ee9a8e";

/** paleta do filho */
export const COR_FILHO = {
  la: "#fff1e8", rosa: "#f6a9a0", pij: "#a9d0ec", pijS: "#7fb1d8", estrela: "#f7d35c", gola: "#fff6e6", botao: "#f7d35c",
} as const;

/** o desenho é feito em unidades de filhote e reduzido por isto (altura final ≈ 162 = 62% da Ovelhinha) */
export const ESCALA_FILHO = 0.72;
const S = ESCALA_FILHO;

export type ExprFilho = "feliz" | "ri" | "dorme" | "sonho" | "reza" | "surpresa" | "medo" | "sono" | "boceja" | "fala";
export type PoseFilho = "pe" | "sentado" | "ajoelhado";

/** referências do Cordeirinho EM PÉ (px na escala 1, já reduzidas). Pés na origem. */
export const FILHO_REF = {
  altura: Math.round(232 * S), // topo do cachinho
  cabeca: [0, -150 * S] as Pt, // centro da cabeça
  olhosY: -144 * S,
  testa: [0, -186 * S] as Pt,
  ombroY: -86 * S, ombroX: 40 * S,
  cinturaY: -26 * S, // corte do "sentado"
  ajoelhadoDesce: 30 * S,
  alcance: 96 * S,
  /** mãos prontas (unidades do componente, já reduzidas): use em maoE/maoD */
  maos: {
    parado: [[-54 * S, -46 * S], [54 * S, -46 * S]] as [Pt, Pt],
    reza: [[-7 * S, -92 * S], [7 * S, -92 * S]] as [Pt, Pt],
    acena: [[-54 * S, -46 * S], [84 * S, -128 * S]] as [Pt, Pt],
    bracosAbertos: [[-90 * S, -120 * S], [90 * S, -120 * S]] as [Pt, Pt],
    abraco: [[-22 * S, -70 * S], [22 * S, -70 * S]] as [Pt, Pt], // abraçando algo no peito (objD = <Leaozinho/>)
    olhos: [[-30 * S, -146 * S], [30 * S, -146 * S]] as [Pt, Pt], // esfrega os olhos (sono)
  },
} as const;

const ALC = 96;
const alcanca = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALC ? ate : [de[0] + (dx / d) * ALC, de[1] + (dy / d) * ALC];
};

// ------------------------------------------------------------------ formas fixas (unidades de filhote)
const CABECA = laPath(0, 0, 64, 57, 13, 11, 0.2);
const TOPETE = laPath(0, -47, 38, 19, 8, 23, 0.35);
const CACHO = laPath(8, -68, 13, 11, 6, 5, 0.3);
const PUNHO = laPath(0, 0, 13, 10, 7, 2);
const TRONCO = "M-40 -102 C-58 -94 -64 -72 -62 -52 C-61 -42 -58 -33 -54 -26 C-28 -17 28 -17 54 -26 C58 -33 61 -42 62 -52 C64 -72 58 -94 40 -102 C20 -110 -20 -110 -40 -102 Z";
const CALCA = "M-50 -38 C-53 -26 -51 -16 -47 -8 C-34 -5 -18 -5 -6 -8 C-4 -14 -2 -18 0 -19 C2 -18 4 -14 6 -8 C18 -5 34 -5 47 -8 C51 -16 53 -26 50 -38 Z";
const JOELHOS = "M-56 -3 C-61 -21 -47 -35 -27 -35 C-14 -35 -5 -30 0 -24 C5 -30 14 -35 27 -35 C47 -35 61 -21 56 -3 C32 3 -32 3 -56 -3 Z";

/** estrela de 5 pontas (centro na origem) */
export const estrela5 = (x: number, y: number, r: number, rot = 0) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + rot, rr = i % 2 ? r * 0.48 : r;
    d += `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + "Z";
};

/** estampa de estrelinhas do pijama (recortada dentro da forma) */
const Estrelinhas: React.FC<{ x0?: number; x1?: number; y0?: number; y1?: number; r?: number; passo?: number }> = ({ x0 = -80, x1 = 80, y0 = -120, y1 = 10, r = 6.4, passo = 30 }) => {
  const pts: [number, number, number][] = [];
  let i = 0;
  for (let y = y0; y <= y1; y += passo * 0.82, i++) for (let x = x0 + (i % 2) * passo * 0.5; x <= x1; x += passo) pts.push([x, y, (i * 7 + x) % 3]);
  return (
    <g>
      {pts.map(([x, y, k], j) => (k === 2
        ? <circle key={j} cx={x} cy={y} r={2.2} fill={COR_FILHO.estrela} opacity={0.9} />
        : <path key={j} d={estrela5(x, y, r, k * 0.3)} fill={COR_FILHO.estrela} stroke={L} strokeWidth={1.3} strokeLinejoin="round" opacity={0.95} />))}
    </g>
  );
};

// ------------------------------------------------------------------ cabeça (centro na origem, unidades de filhote)
const FECHADOS: ExprFilho[] = ["dorme", "sonho", "reza", "ri", "boceja"];

const Olho: React.FC<{ x: number; sx: number; expr: ExprFilho; olhar: Pt; lado: number }> = ({ x, sx, expr, olhar, lado }) => {
  const y = 6;
  if (expr === "dorme" || expr === "reza" || expr === "sonho") {
    // arco pra baixo (fechado, dormindo) com cilinhos
    return (
      <g>
        <Fio d={`M${x - 10 * sx} ${y - 1} q${10 * sx} 9 ${20 * sx} 0`} sw={4} op={1} cor={L} />
        <Fio d={`M${x + lado * 10 * sx} ${y} l${lado * 5} 3`} sw={2.4} op={0.9} cor={L} />
      </g>
    );
  }
  if (expr === "ri") return <Fio d={`M${x - 10 * sx} ${y + 3} q${10 * sx} -14 ${20 * sx} 0`} sw={4} op={1} cor={L} />;
  if (expr === "boceja") return <Fio d={`M${x - lado * 10 * sx} ${y - 5} l${lado * 10 * sx} 5 l${-lado * 10 * sx} 5`} sw={3.8} op={1} cor={L} />;
  const grande = expr === "surpresa" || expr === "medo";
  const rx = (grande ? 10.5 : 9.6) * sx, ry = grande ? 13 : 11.6;
  const cx = x + olhar[0], cy = y + olhar[1];
  if (expr === "sono") {
    return (
      <g>
        <path d={`M${cx - rx} ${cy - 1} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - 1} Z`} fill={L} />
        <circle cx={cx - 2.4 * sx} cy={cy + 3} r={2} fill="#fff" />
        <Fio d={`M${cx - rx - 3} ${cy - 2} Q${cx} ${cy - 5} ${cx + rx + 3} ${cy - 2}`} sw={4} op={1} cor={L} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={L} />
      <circle cx={cx - 3 * sx} cy={cy - 4.2} r={3.4} fill="#fff" />
      <circle cx={cx + 3 * sx} cy={cy + 4.4} r={1.7} fill="#fff" opacity={0.9} />
    </g>
  );
};

const Boca: React.FC<{ expr: ExprFilho; boca?: number }> = ({ expr, boca }) => {
  const y = 30;
  const aberta = (a: number, larg = 1) => {
    const h = 3 + 12 * a, w = (6 + 3 * a) * larg;
    return (
      <g>
        <path d={`M${-w} ${y} Q0 ${y + 3} ${w} ${y} Q${w - 1} ${y + h} 0 ${y + h} Q${-w + 1} ${y + h} ${-w} ${y} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />
        {a > 0.45 && <path d={`M-4 ${y + h - 2} Q0 ${y + h - 6} 4 ${y + h - 2} Q0 ${y + h} -4 ${y + h - 2} Z`} fill={LINGUA} />}
      </g>
    );
  };
  if (boca !== undefined && boca > 0.12 && expr !== "dorme" && expr !== "boceja") return aberta(Math.min(1, boca));
  switch (expr) {
    case "ri": return aberta(0.75, 1.15);
    case "fala": return aberta(0.5);
    case "dorme": return <ellipse cx={0} cy={y + 3} rx={4.2} ry={5} fill={BOCA} stroke={L} strokeWidth={2.6} />;
    case "sonho": return <Fio d={`M-8 ${y - 1} q8 8 16 0`} sw={3.2} op={1} cor={L} />;
    case "reza": return <Fio d={`M-5 ${y} q5 4 10 0`} sw={3} op={1} cor={L} />;
    case "surpresa": return <ellipse cx={0} cy={y + 4} rx={5.4} ry={7} fill={BOCA} stroke={L} strokeWidth={3} />;
    case "medo": return <path d={`M-8 ${y + 5} Q-4 ${y - 2} 0 ${y + 2} Q4 ${y - 2} 8 ${y + 5} Q0 ${y + 10} -8 ${y + 5} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
    case "sono": return <Fio d={`M-6 ${y + 2} Q-3 ${y} 0 ${y + 2} Q3 ${y + 4} 6 ${y + 2}`} sw={3} op={1} cor={L} />;
    case "boceja": return (
      <g>
        <ellipse cx={0} cy={y + 8} rx={10} ry={13} fill={BOCA} stroke={L} strokeWidth={3} />
        <path d={`M-6 ${y + 15} Q0 ${y + 9} 6 ${y + 15} Q0 ${y + 20} -6 ${y + 15} Z`} fill={LINGUA} />
      </g>
    );
    default: return <Fio d={`M-9 ${y - 1} q4.5 7 9 0 q4.5 7 9 0`} sw={3.2} op={1} cor={L} />;
  }
};

const Sobr: React.FC<{ x: number; lado: number; expr: ExprFilho }> = ({ x, lado, expr }) => {
  const fora = x + lado * 9, dentro = x - lado * 8, y = -12;
  let d: string | null = null;
  if (expr === "medo") d = `M${fora} ${y + 3} Q${x} ${y - 2} ${dentro} ${y - 6}`;
  else if (expr === "surpresa") d = `M${fora} ${y - 4} Q${x} ${y - 10} ${dentro} ${y - 5}`;
  else if (expr === "sono") d = `M${fora} ${y + 3} Q${x} ${y} ${dentro} ${y + 1}`;
  if (!d) return null;
  return <Fio d={d} sw={3} op={0.9} cor={L} />;
};

export type CabecaFilhoProps = { id: string; expr?: ExprFilho; vira?: number; olhar?: Pt; boca?: number; piscar?: boolean; orelha?: number };

/** Cabeça do filho, centro na origem, em UNIDADES DE FILHOTE (raio ≈ 64×57; o cachinho vai até y −80). Sem a escala. */
const CabecaFilho: React.FC<CabecaFilhoProps> = ({ id, expr: expr0 = "feliz", vira = 0, olhar = [0, 0], boca, piscar, orelha = 0 }) => {
  const c = COR_FILHO;
  const expr: ExprFilho = piscar && !FECHADOS.includes(expr0) ? "dorme" : expr0;
  const dx = vira * 15, dxF = vira * 4;
  const sxE = 1 - 0.26 * Math.max(0, -vira), sxD = 1 - 0.26 * Math.max(0, vira);
  const exE = -24 * (1 - 0.16 * Math.max(0, -vira)), exD = 24 * (1 - 0.16 * Math.max(0, vira));
  const cai = orelha * 22;
  return (
    <g>
      {/* orelhinhas (um pouco caídas, de bebê) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${dxF * 0.6} 0) scale(${l} 1) rotate(${cai + 16} 50 -20) translate(50 -20) scale(0.78) translate(-50 20)`}>
          <path d="M50 -30 C68 -42 96 -26 104 4 C108 22 98 34 86 28 C68 18 54 -2 48 -16 Z" fill={c.la} stroke={L} strokeWidth={SW / 0.78} strokeLinejoin="round" />
          <path d="M62 -20 C76 -22 92 -8 96 10 C96 18 90 20 86 16 C76 8 66 -6 62 -20 Z" fill={c.rosa} />
        </g>
      ))}
      <g transform={`translate(${dxF} 0)`}>
        <Forma id={`${id}r`} d={CABECA} fill={c.la} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d="M-80 40 C-40 52 40 52 80 34 L80 70 L-80 70 Z" op={0.13} />
        </Forma>
      </g>
      {/* topetinho + cachinho */}
      <g transform={`translate(${dx * 0.45} 0)`}>
        <path d={CACHO} fill={c.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <Fio d="M4 -69 C2 -76 12 -78 14 -71 C15 -66 9 -64 8 -68" sw={2.4} op={0.7} cor={L} />
        <Forma id={`${id}f`} d={TOPETE} fill={c.la} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d="M-50 -40 C-20 -30 20 -30 50 -44 L50 -20 L-50 -20 Z" op={0.12} />
        </Forma>
        <Fio d="M-14 -56 q6 -6 13 -2 M8 -54 q6 -5 12 0" sw={2.4} op={0.6} cor={L} />
      </g>
      <g transform={`translate(${dx} 0)`}>
        <g opacity={0.7}><ellipse cx={-42} cy={24} rx={11} ry={6.6} fill={c.rosa} /><ellipse cx={42} cy={24} rx={11} ry={6.6} fill={c.rosa} /></g>
        <Olho x={exE} sx={sxE} expr={expr} olhar={olhar} lado={-1} />
        <Olho x={exD} sx={sxD} expr={expr} olhar={olhar} lado={1} />
        <Sobr x={exE} lado={-1} expr={expr} />
        <Sobr x={exD} lado={1} expr={expr} />
        <g transform={`translate(${vira * 6} 0)`}>
          <path d="M-6 15 C-4 12 4 12 6 15 C5 19 2 22 0 22 C-2 22 -5 19 -6 15 Z" fill={L} stroke={L} strokeWidth={2} strokeLinejoin="round" />
          <Fio d={`M0 22 L0 ${expr === "dorme" || expr === "surpresa" || expr === "boceja" ? 28 : 27}`} sw={2.8} op={1} cor={L} />
          <Boca expr={expr} boca={boca} />
        </g>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ braço de pijama (unidades de filhote)
const Casco: React.FC<{ r?: number }> = ({ r = 10 }) => (
  <g>
    <circle r={r} fill={CASCO} stroke={L} strokeWidth={SW} />
    <path d={`M${-r * 0.5} ${-r * 0.35} q${r * 0.4} ${-r * 0.4} ${r * 0.85} ${-r * 0.25}`} stroke={CASCO_L} strokeWidth={2.2} fill="none" strokeLinecap="round" />
  </g>
);

const qpt = (de: Pt, c: Pt, ate: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]];
};

const Manga: React.FC<{ de: Pt; ate: Pt; lado: number }> = ({ de, ate, lado }) => {
  const c = COR_FILHO;
  const { d, ang, c: k } = curvaMembro(de, ate, 0.14, lado);
  const p = qpt(de, k, ate, 0.5);
  return (
    <g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={L} strokeWidth={30} />
        <path d={d} stroke={c.pij} strokeWidth={22} />
      </g>
      <path d={estrela5(p[0], p[1], 5.6, 0.4)} fill={c.estrela} stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
      <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${ang - 90})`}>
        <g transform="translate(0 7)"><Casco r={10} /></g>
        <rect x={-13} y={-17} width={26} height={9} rx={4} fill={c.gola} stroke={L} strokeWidth={3} />
        <path d={PUNHO} fill={c.la} stroke={L} strokeWidth={3.4} strokeLinejoin="round" transform="translate(0 -3) scale(0.9)" />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ leãozinho de pelúcia
/**
 * Leãozinho de pelúcia (o bichinho do filho). Centro da CABEÇA na origem; cabeça+juba ≈ 76×72 (s=1).
 * `corpo`: desenha o corpinho sentado embaixo (≈ +60 de altura). `expr`: "feliz" (olhos de botão) | "dorme".
 * `gasto` 0..1: remendinho na juba (de tanto abraçar).
 */
export const Leaozinho: React.FC<{ s?: number; corpo?: boolean; expr?: "feliz" | "dorme"; rot?: number }> = ({ s = 1, corpo = false, expr = "feliz", rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {corpo && (
      <g>
        <path d="M30 46 C52 50 62 34 52 22" fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />
        <path d="M30 46 C52 50 62 34 52 22" fill="none" stroke="#f2b85a" strokeWidth={4} strokeLinecap="round" />
        <circle cx={52} cy={20} r={7} fill="#d9822e" stroke={L} strokeWidth={2.6} />
        <path d="M-30 24 C-36 50 -28 66 0 66 C28 66 36 50 30 24 C20 14 -20 14 -30 24 Z" fill="#f2b85a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <ellipse cx={0} cy={44} rx={15} ry={14} fill="#fbe2b0" />
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 17} cy={62} rx={12} ry={8} fill="#f2b85a" stroke={L} strokeWidth={3} />)}
        {[-1, 1].map((l) => <ellipse key={`b${l}`} cx={l * 30} cy={34} rx={9} ry={12} fill="#f2b85a" stroke={L} strokeWidth={3} transform={`rotate(${l * -20} ${l * 30} 34)`} />)}
      </g>
    )}
    {/* juba */}
    <path d={laPath(0, 0, 38, 36, 11, 41, 0.25)} fill="#d9822e" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <Fio d="M-26 -18 q6 -4 10 2 M16 -24 q6 -2 8 4 M24 10 q5 2 4 8 M-28 14 q-4 4 -2 8" sw={2} op={0.55} cor={L} />
    {/* orelhinhas */}
    {[-1, 1].map((l) => (
      <g key={l}>
        <circle cx={l * 18} cy={-20} r={8} fill="#f2b85a" stroke={L} strokeWidth={3} />
        <circle cx={l * 18} cy={-20} r={3.6} fill="#e8957a" />
      </g>
    ))}
    {/* carinha */}
    <ellipse cx={0} cy={2} rx={23} ry={21} fill="#f2b85a" stroke={L} strokeWidth={3} />
    <ellipse cx={0} cy={11} rx={11} ry={8} fill="#fbe2b0" />
    {expr === "dorme"
      ? <Fio d="M-13 -2 q4 4 8 0 M5 -2 q4 4 8 0" sw={2.6} op={1} cor={L} />
      : <g><circle cx={-9} cy={-1} r={3.6} fill={L} /><circle cx={9} cy={-1} r={3.6} fill={L} /><circle cx={-10} cy={-2.4} r={1.2} fill="#fff" /><circle cx={8} cy={-2.4} r={1.2} fill="#fff" /></g>}
    <path d="M-4 6 L4 6 L0 10 Z" fill="#7a3f2a" stroke={L} strokeWidth={2} strokeLinejoin="round" />
    <Fio d="M0 10 L0 13 M-5 14 q5 4 10 0" sw={2} op={0.9} cor={L} />
    <g opacity={0.6}><ellipse cx={-15} cy={9} rx={4.6} ry={3} fill="#ee9a8e" /><ellipse cx={15} cy={9} rx={4.6} ry={3} fill="#ee9a8e" /></g>
    {/* costura de pelúcia */}
    <path d="M-20 14 l3 3 M20 14 l-3 3" stroke={L} strokeWidth={1.6} opacity={0.6} />
  </g>
);

// ------------------------------------------------------------------ CORDEIRINHO (em pé / sentado / ajoelhado)
export type CordeirinhoProps = {
  /** obrigatório e único na tela (clipPaths) */
  id: string;
  expr?: ExprFilho;
  pose?: PoseFilho;
  /** posição do casco (px do componente, escala 1 — veja FILHO_REF.maos). Alcance máx. FILHO_REF.alcance do ombro. */
  maoE?: Pt; maoD?: Pt;
  vira?: number; incl?: number; olhar?: Pt;
  /** 0..1 abertura da boca (sincronia labial) */
  boca?: number;
  objD?: React.ReactNode; objE?: React.ReactNode;
  /** 0..1 orelhas caídas (negativo levanta) */
  orelha?: number;
  piscar?: boolean;
  /** risquinhos de susto */
  reacao?: boolean;
  /** "tudo" | "corpo" (sem braços) | "bracos" (só braços+objetos) — p/ pôr um cobertor no meio */
  camada?: "tudo" | "corpo" | "bracos";
  sombra?: boolean;
  /** troca cores (ex.: pijama do irmão) */
  cor?: Partial<Record<keyof typeof COR_FILHO, string>>;
};

/**
 * CORDEIRINHO — o filho. Pés na origem. Altura ≈ 167 (FILHO_REF.altura), ~62% da Ovelhinha; cabeça centro (0, −108).
 * Poses: "pe", "sentado" (cortado na cintura, pra pôr atrás de cobertor/sofá/cama), "ajoelhado" (desce FILHO_REF.ajoelhadoDesce).
 * Expressões: feliz · ri · dorme · sonho (sorri dormindo) · reza · surpresa · medo · sono · boceja · fala.
 * Ex.: orando ajoelhado → pose="ajoelhado" expr="reza" maoE/maoD = FILHO_REF.maos.reza (somar ajoelhadoDesce no y).
 */
export const Cordeirinho: React.FC<CordeirinhoProps> = ({
  id, expr = "feliz", pose = "pe", maoE, maoD, vira = 0, incl = 0, olhar = [0, 0], boca, objD, objE, orelha, piscar, reacao, camada = "tudo", sombra, cor,
}) => {
  const c = { ...COR_FILHO, ...cor };
  const sentado = pose === "sentado", ajoelhado = pose === "ajoelhado";
  const oy = ajoelhado ? 30 : 0;
  const omb = (l: number): Pt => [l * 40, -86 + oy];
  const padrao = (l: number): Pt => (sentado ? [l * 48, -44] : ajoelhado ? [l * 7, -92 + oy] : [l * 54, -46]);
  const conv = (p?: Pt): Pt | undefined => (p ? [p[0] / S, p[1] / S] : undefined);
  const mE = alcanca(omb(-1), conv(maoE) ?? padrao(-1)), mD = alcanca(omb(1), conv(maoD) ?? padrao(1));
  const orelhaV = orelha ?? (expr === "medo" ? 0.8 : expr === "sono" ? 0.5 : 0);
  const verCorpo = camada !== "bracos", verBracos = camada !== "corpo";
  const inv = 1 / S;
  const bracos = verBracos && (
    <g>
      <Manga de={omb(-1)} ate={mE} lado={-1} />
      <Manga de={omb(1)} ate={mD} lado={1} />
      {objE && <g transform={`translate(${mE[0]} ${mE[1]}) scale(${inv})`}>{objE}</g>}
      {objD && <g transform={`translate(${mD[0]} ${mD[1]}) scale(${inv})`}>{objD}</g>}
    </g>
  );
  const bracoNaFrente = mE[1] < -94 + oy || mD[1] < -94 + oy || (Math.abs(mE[0]) < 30 && Math.abs(mD[0]) < 30);
  const temSombra = sombra ?? !sentado;
  const cut = `${id}cut`;
  const tronco = (
    <g transform={`translate(0 ${oy})`}>
      <Forma id={`${id}c`} d={TRONCO} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
        <Estrelinhas />
        <Somb d="M26 -112 C56 -90 70 -60 66 -20 L90 -20 L90 -112 Z" op={0.16} />
        <Somb d="M-70 -40 C-30 -26 30 -26 70 -44 L70 -10 L-70 -10 Z" op={0.12} />
      </Forma>
      {/* golinha redonda creme + 3 botões de estrela */}
      <path d="M-2 -100 C-12 -102 -28 -104 -38 -99 C-41 -88 -28 -79 -15 -82 C-7 -84 -2 -90 -2 -100 Z" fill={c.gola} stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
      <path d="M2 -100 C12 -102 28 -104 38 -99 C41 -88 28 -79 15 -82 C7 -84 2 -90 2 -100 Z" fill={c.gola} stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
      {[-66, -48].map((y) => <path key={y} d={estrela5(0, y, 5.8)} fill={c.botao} stroke={L} strokeWidth={2} strokeLinejoin="round" />)}
    </g>
  );
  const pernas = !sentado && (
    ajoelhado ? (
      <g>
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 52} cy={-6} rx={12} ry={9} fill={CASCO} stroke={L} strokeWidth={SW} transform={`rotate(${l * 14} ${l * 52} -6)`} />)}
        <Forma id={`${id}p`} d={JOELHOS} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
          <Estrelinhas y0={-40} y1={6} r={5.6} />
          <Somb d="M-70 -14 C-30 -4 30 -4 70 -16 L70 10 L-70 10 Z" op={0.14} />
        </Forma>
        <Fio d="M0 -24 L0 -6" sw={2.8} op={0.7} cor={L} />
      </g>
    ) : (
      <g>
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 25} 0)`}>
            <path d="M-14 -10 C-14 -20 14 -20 14 -10 C14 0 10 1 0 1 C-10 1 -14 0 -14 -10 Z" fill={CASCO} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-7 -12 q5 -4 11 -2" stroke={CASCO_L} strokeWidth={2.2} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <Forma id={`${id}p`} d={CALCA} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
          <Estrelinhas y0={-40} y1={0} r={5.6} />
          <Somb d="M8 -40 C30 -32 46 -26 54 -8 L64 -8 L64 -40 Z" op={0.16} />
        </Forma>
        {/* punhos da calça */}
        <Fio d="M-46 -15 C-34 -12 -18 -12 -8 -15 M8 -15 C18 -12 34 -12 46 -15" sw={2.4} op={0.6} cor={L} />
      </g>
    )
  );
  const cabeca = (
    <g transform={`translate(0 ${oy}) rotate(${incl} 0 -100)`}>
      <g transform="translate(0 -150)">
        <CabecaFilho id={id} expr={expr} vira={vira} olhar={olhar} boca={boca} piscar={piscar} orelha={orelhaV} />
      </g>
      {reacao && <Fio d="M78 -214 l16 -12 M64 -234 l6 -20 M90 -190 l20 -4" sw={3.4} op={1} cor={L} />}
    </g>
  );
  const corpo = verCorpo && (
    <g>
      {temSombra && <ellipse cx={3} cy={3} rx={ajoelhado ? 76 : 62} ry={9} fill={L} opacity={0.14} />}
      {!ajoelhado && pernas}
      {sentado || ajoelhado ? (
        <>
          <clipPath id={cut}><rect x={-200} y={-400} width={400} height={400 + (sentado ? -26 : -12)} /></clipPath>
          <g clipPath={`url(#${cut})`}>{tronco}</g>
        </>
      ) : tronco}
      {ajoelhado && pernas}
      {/* rabinho */}
    </g>
  );
  return (
    <g transform={`scale(${S})`}>
      {corpo}
      {!bracoNaFrente && bracos}
      {verCorpo && cabeca}
      {bracoNaFrente && bracos}
    </g>
  );
};

// ------------------------------------------------------------------ CORDEIRINHO DEITADO (dormindo na caminha)
export type CordeirinhoDeitadoProps = {
  id: string;
  expr?: ExprFilho;
  /** 1 = o corpo (debaixo do cobertor) vai pra DIREITA da cabeça; −1 = pra esquerda */
  lado?: number;
  /** inclinação da cabeça (graus). Padrão: −lado·14 (o alto da cabeça tomba pro lado do travesseiro) */
  incl?: number;
  vira?: number;
  olhar?: Pt;
  boca?: number;
  piscar?: boolean;
  /** abraçado no leãozinho (padrão true) */
  leao?: boolean;
  /** desenha o travesseiro atrás da cabeça (padrão true; na CamaFilho/QuartoFilho a cama já tem o dela) */
  travesseiro?: boolean;
  /** desenha o cobertorzinho de retalhos (padrão true) */
  cobertor?: boolean;
  /** do centro da cabeça até a ponta dos pés do cobertor (px, escala 1). Padrão 330. */
  comprimento?: number;
  /** quanto o cobertor cai abaixo da borda (px, escala 1) — no QuartoFilho ele cobre a lateral do colchão. Padrão 62. */
  queda?: number;
  /** tempo (s): respiração suave (cobertor sobe/desce) */
  a?: number;
  /** "tudo" | "cabeca" (travesseiro+cabeça+ombrinho) | "cobertor" | "braco" (leãozinho + bracinho saindo do cobertor) */
  camada?: "tudo" | "cabeca" | "cobertor" | "braco";
};

/** geometria do CordeirinhoDeitado (px, escala 1; origem = centro da cabeça). Use p/ pôr a mão da mãe na testa. */
export const refDeitado = (lado = 1, incl?: number) => {
  const r = ((incl ?? -lado * 14) * Math.PI) / 180;
  const rot = (x: number, y: number): Pt => [(x * Math.cos(r) - (y - 30) * Math.sin(r)) * S, (x * Math.sin(r) + (y - 30) * Math.cos(r) + 30) * S];
  return {
    /** meio da testa (onde o casco da mãe pousa) — entre o topete e os olhos */
    testa: rot(0, -24),
    /** boca (de onde sai o Zzz) */
    boca: rot(0, 32),
    /** topo do cachinho */
    topo: rot(8, -82),
    /** borda de cima do cobertor (y), logo abaixo do queixo */
    cobertorY: 44 * S,
    /** centro da cabeça do leãozinho */
    leao: [lado * 92 * S, -2 * S] as Pt,
    /** meia-largura e meia-altura da cabeça */
    rx: 64 * S, ry: 57 * S,
  };
};

const RETALHOS = ["#f4dfa6", "#cfe0f2", "#f6c8b4", "#c8e0cc"];

/**
 * CORDEIRINHO DEITADO dormindo. Origem = CENTRO DA CABEÇA (no travesseiro). Cabeça de frente pra câmera, tombada pro
 * travesseiro, cobertorzinho de retalhos até o queixo, bracinho pra fora abraçando o leãozinho. Ver refDeitado().
 * Em close (mão da mãe na testa): escala ~2,5 + <MaoCasco quem="ela" rot≈−160/> com o casco sobre refDeitado().testa.
 */
export const CordeirinhoDeitado: React.FC<CordeirinhoDeitadoProps> = ({
  id, expr = "dorme", lado = 1, incl, vira, olhar, boca, piscar, leao = true, travesseiro = true, cobertor = true, comprimento = 330, queda = 62, a, camada = "tudo",
}) => {
  const c = COR_FILHO;
  const l = lado >= 0 ? 1 : -1;
  const inclV = incl ?? -l * 14;
  const resp = a === undefined ? 0 : Math.sin(a * 2.2);
  const comp = comprimento / S, qd = queda / S;
  const yC = 44; // borda do cobertor no queixo
  const h = 3 * resp;
  const verCab = camada === "tudo" || camada === "cabeca";
  const verCob = (camada === "tudo" || camada === "cobertor") && cobertor;
  const verBraco = camada === "tudo" || camada === "braco";
  // contorno do cobertor: dobra no pescoço → ombro → quadril → joelhos → pés; cai pela beira (queda) e volta
  const x0 = -l * 70, xf = l * comp;
  const yB = yC + qd;
  const topo = `M${x0} ${yC + 10} C${-l * 34} ${yC - 4} ${l * 10} ${yC - 14 - h} ${l * 64} ${yC - 18 - h} C${l * 120} ${yC - 22 - h} ${l * 150} ${yC - 8} ${l * comp * 0.5} ${yC - 4} C${l * comp * 0.66} ${yC - 2} ${l * comp * 0.72} ${yC - 18} ${l * comp * 0.84} ${yC - 18} C${l * comp * 0.94} ${yC - 18} ${xf} ${yC - 8} ${xf} ${yC + 8}`;
  const cob = `M${x0} ${yC + 10} C${-l * 34} ${yC - 4} ${l * 10} ${yC - 14 - h} ${l * 64} ${yC - 18 - h} C${l * 120} ${yC - 22 - h} ${l * 150} ${yC - 8} ${l * comp * 0.5} ${yC - 4} C${l * comp * 0.66} ${yC - 2} ${l * comp * 0.72} ${yC - 18} ${l * comp * 0.84} ${yC - 18} C${l * comp * 0.94} ${yC - 18} ${xf} ${yC - 8} ${xf} ${yC + 8} L${xf + l * 4} ${yB - 10} Q${xf + l * 4} ${yB} ${xf - l * 10} ${yB} L${x0 + l * 4} ${yB} Q${x0 - l * 12} ${yB} ${x0 - l * 12} ${yB - 14} L${x0 - l * 10} ${yC + 22} Q${x0 - l * 8} ${yC + 12} ${x0} ${yC + 10} Z`;
  const cid = `${id}cb`, mid = `${id}mk`, hid = `${id}hp`;
  // os retalhos começam no canto do lado da cabeça
  const xs = l > 0 ? x0 - 20 : xf - 20;
  const larg = Math.abs(xf - x0) + 60;
  const nC = Math.ceil(larg / 50), nL = Math.ceil((yB - yC + 40) / 50);
  const cobertorEl = verCob && (
    <g>
      <clipPath id={cid}><path d={cob} /></clipPath>
      <path d={cob} fill={RETALHOS[0]} />
      <g clipPath={`url(#${cid})`}>
        {Array.from({ length: nC }, (_, i) => Array.from({ length: nL }, (_, j) => {
          const k = (i + j) % 2 === 0 ? 0 : 1 + ((i * 3 + j) % 3);
          return <rect key={`${i}-${j}`} x={xs + i * 50} y={yC - 34 + j * 50} width={50} height={50} fill={RETALHOS[k]} />;
        }))}
        {Array.from({ length: nC }, (_, i) => Array.from({ length: nL }, (_, j) => ((i + j) % 2 === 0 ? <path key={`e${i}-${j}`} d={estrela5(xs + i * 50 + 25, yC - 34 + j * 50 + 25, 7)} fill="#fff6e4" opacity={0.85} /> : null)))}
        <path d={Array.from({ length: nC + 1 }, (_, i) => `M${xs + i * 50} ${yC - 60} l0 ${yB - yC + 80}`).join(" ") + Array.from({ length: nL + 1 }, (_, j) => ` M${xs} ${yC - 34 + j * 50} l${larg + 40} 0`).join("")} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="7 6" opacity={0.7} />
        {/* dobra de lençol: faixa branca que acompanha a borda de cima */}
        <path d={topo} fill="none" stroke="#fffaf0" strokeWidth={30} />
        {/* sombrinha da beirada (onde o cobertor dobra pra baixo) */}
        <rect x={Math.min(x0, xf) - 40} y={yC + 34} width={larg + 80} height={yB - yC} fill="#5a4a6a" opacity={0.1} />
        <Fio d={`M${l * 130} ${yC + 40} q${l * 10} 30 ${l * 2} ${Math.max(20, qd - 50)} M${l * comp * 0.7} ${yC + 36} q${-l * 8} 30 0 ${Math.max(20, qd - 50)}`} sw={2.6} op={0.3} cor={L} />
      </g>
      {/* costura da dobra */}
      <g clipPath={`url(#${cid})`}><path d={topo} fill="none" stroke={L} strokeWidth={3} opacity={0.7} transform="translate(0 15)" /></g>
      <path d={cob} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    </g>
  );
  // braço: sai de baixo do cobertor perto do pescoço e passa por baixo do queixo do leão (máscara esconde a raiz)
  const de: Pt = [l * 26, yC + 22], ate: Pt = [l * 136, yC - 8];
  const mb = curvaMembro(de, ate, 0.22, -l);
  const meio = qpt(de, mb.c, ate, 0.62);
  return (
    <g transform={`scale(${S})`}>
      {verCab && (
        <g>
          {travesseiro && (
            <g transform={`translate(${-l * 34} 26)`}>
              <path d="M-128 -4 Q-130 -40 -100 -46 Q0 -60 100 -46 Q130 -40 128 -4 Q130 36 100 50 Q0 62 -100 50 Q-130 36 -128 -4 Z" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M-110 30 Q0 44 110 30" stroke="#c9b8a0" strokeWidth={3} fill="none" strokeDasharray="7 7" />
            </g>
          )}
          {/* ombrinho de pijama sob o queixo */}
          <path d={`M-62 ${yC + 34} C-58 ${yC + 4} -32 ${yC - 10} 0 ${yC - 10} C32 ${yC - 10} 58 ${yC + 4} 62 ${yC + 34} Z`} fill={c.pij} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M-26 ${yC - 8} C-20 ${yC + 4} -8 ${yC + 6} 0 ${yC - 2} C8 ${yC + 6} 20 ${yC + 4} 26 ${yC - 8} Z`} fill={c.gola} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <g transform={`rotate(${inclV} 0 30)`}>
            <CabecaFilho id={id} expr={expr} vira={vira ?? l * 0.25} olhar={olhar ?? [0, 0]} boca={boca} piscar={piscar} orelha={-0.6} />
          </g>
        </g>
      )}
      {cobertorEl}
      {verBraco && leao && (
        <g>
          <defs>
            <clipPath id={hid}><rect x={l > 0 ? -400 : l * 60} y={-400} width={400 + 60} height={800} /></clipPath>
            <mask id={mid} maskUnits="userSpaceOnUse" x={-1000} y={-1000} width={2000} height={2000}>
              <rect x={-1000} y={-1000} width={2000} height={2000} fill="#fff" />
              <g clipPath={`url(#${hid})`}><path d={cob} fill="#000" /></g>
            </mask>
          </defs>
          {/* leãozinho aninhado junto da bochecha, por cima do cobertor */}
          <g transform={`translate(${l * 92} -2) rotate(${l * 10})`}><Leaozinho expr="feliz" /></g>
          {/* bracinho abraçando (sai de baixo do cobertor) */}
          <g mask={`url(#${mid})`}>
            <g fill="none" strokeLinecap="round"><path d={mb.d} stroke={L} strokeWidth={30} /><path d={mb.d} stroke={c.pij} strokeWidth={22} /></g>
            <path d={estrela5(meio[0], meio[1], 5.4, 0.3)} fill={c.estrela} stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
          </g>
          <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${mb.ang - 90})`}>
            <g transform="translate(0 7)"><Casco r={10} /></g>
            <rect x={-13} y={-17} width={26} height={9} rx={4} fill={c.gola} stroke={L} strokeWidth={3} />
            <path d={PUNHO} fill={c.la} stroke={L} strokeWidth={3.4} strokeLinejoin="round" transform="translate(0 -3) scale(0.9)" />
          </g>
        </g>
      )}
    </g>
  );
};
