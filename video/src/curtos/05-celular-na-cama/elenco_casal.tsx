// Curto 05 — o CASAL (Carneiro = ele, Ovelhinha = ela). Mesma família da Ovelha2 (src/estilo/v2/ovelha2.tsx):
// linha #3b2416 espessura 4, cor chapada, cabeça grande, lã em lóbulos, olho de bolinha com brilho, bochecha rosa.
// Diferenças: estão DE PIJAMA (sem touca e sem faixa), franja/topete de lã no alto da cabeça.
//  - Carneiro: 2 chifrinhos enrolados (cor casco), pijama azul-petróleo listrado, 5% maior.
//  - Ovelhinha: lã creme-rosada, cílios, presilha de florzinha coral, pijama coral de bolinhas.
// Pés na origem (0,0), mesmas coordenadas da Ovelha2: centro da cabeça (0,−192), olhos y −189, ombros (±52,−116).
// Todo uso leva filter="url(#t2)" no grupo de fora e precisa de <TintaDefs/> + <Defs2/> no <svg>.
import React from "react";
import { Fio, Forma, Pt, Somb, curvaMembro, laPath } from "../../estilo/v2/base";

export type QuemCasal = "ele" | "ela";
export type ExprCasal = "feliz" | "ri" | "doce" | "fala" | "triste" | "surpresa" | "medo" | "firme" | "reza" | "sono" | "dorme" | "desconfia";
export type PoseCasal = "pe" | "sentado" | "ajoelhado" | "costas";
/** camada: "tudo" (padrão), "corpo" (sem os braços) ou "bracos" (só os braços + objetos) — p/ pôr o cobertor no meio */
export type CamadaCasal = "tudo" | "corpo" | "bracos";

const L = "#3b2416";
const SW = 4;
const CASCO = "#8a5631", CASCO_L = "#b98557", BOCA = "#7a3327", LINGUA = "#ee9a8e";
/** luz da tela (mesmo azul de comum.tsx) */
const AZUL_LUZ = "#7fd3ff";

/** paleta de cada um */
export const COR_CASAL = {
  ele: { la: "#fff7ea", rosa: "#f2b7a6", pij: "#2f6b78", pijS: "#1f4f5a", risca: "#8cc4c8", gola: "#e4f1ec", botao: "#e4f1ec" },
  ela: { la: "#fdeee6", rosa: "#f4a9a0", pij: "#ec8a6f", pijS: "#c9654e", risca: "#ffe6d6", gola: "#fff4e4", botao: "#fff4e4" },
} as const;
type Cores = (typeof COR_CASAL)[QuemCasal];

/** escala do Carneiro (aplicada dentro do componente) */
export const ESCALA_ELE = 1.05;
/** referências (coordenadas locais, antes da escala do Carneiro) */
export const CASAL_REF = {
  cabecaY: -192, // centro da cabeça
  olhosY: -189,
  bocaY: -166,
  topoY: -262, // topo do topete
  ombroY: -116, ombroX: 52,
  cinturaY: -40, // corte do "sentado"
  ajoelhadoDesce: 42, // no "ajoelhado" tudo acima do quadril desce isso
  alcance: 132, // a mão alcança no máximo isso a partir do ombro
} as const;
/** altura total em pé (px, escala 1, já com a escala do Carneiro; chifres incluídos) */
export const ALTURA_CASAL = { ele: Math.round(266 * ESCALA_ELE), ela: 262 } as const;

const ALCANCE = 132;
const alcanca = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALCANCE ? ate : [de[0] + (dx / d) * ALCANCE, de[1] + (dy / d) * ALCANCE];
};

// ------------------------------------------------------------------ formas fixas
const CABECA = laPath(0, -192, 64, 57, 13, 7, 0.2);
const FRANJA_ELE = laPath(0, -236, 46, 22, 9, 31, 0.35);
const FRANJA_ELA = laPath(-2, -235, 48, 22, 10, 17, 0.35);
const PUNHO = laPath(0, 0, 16, 13, 7, 2);
const TRONCO = "M-54 -132 C-74 -122 -82 -94 -80 -66 C-79 -52 -76 -42 -72 -34 C-34 -24 34 -24 72 -34 C76 -42 79 -52 80 -66 C82 -94 74 -122 54 -132 C28 -142 -28 -142 -54 -132 Z";
const CALCA = "M-64 -48 C-67 -34 -64 -22 -60 -12 C-44 -9 -22 -9 -8 -12 C-6 -20 -3 -26 0 -27 C3 -26 6 -20 8 -12 C22 -9 44 -9 60 -12 C64 -22 67 -34 64 -48 Z";
const JOELHOS = "M-70 -4 C-76 -26 -58 -44 -34 -44 C-18 -44 -6 -38 0 -30 C6 -38 18 -44 34 -44 C58 -44 76 -26 70 -4 C40 4 -40 4 -70 -4 Z";

/** estampa do pijama (vai recortada dentro da forma) */
const Estampa: React.FC<{ q: QuemCasal; c: Cores; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ q, c, x0 = -100, x1 = 100, y0 = -160, y1 = 20 }) => {
  if (q === "ele") {
    const xs: number[] = [];
    for (let x = x0; x <= x1; x += 15) xs.push(x);
    return <g stroke={c.risca} strokeWidth={3} opacity={0.8}>{xs.map((x) => <line key={x} x1={x} y1={y0} x2={x + 2} y2={y1} />)}</g>;
  }
  const pts: Pt[] = [];
  let r = 0;
  for (let y = y0; y <= y1; y += 22, r++) for (let x = x0 + (r % 2) * 13; x <= x1; x += 26) pts.push([x, y]);
  return <g fill={c.risca}>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.6} />)}</g>;
};

// ------------------------------------------------------------------ rosto
const ABERTOS = (e: ExprCasal) => !(e === "ri" || e === "doce" || e === "reza" || e === "dorme");

const Cilios: React.FC<{ x: number; y: number; lado: number; rx: number; ry: number; fechado?: "arco" | "u" }> = ({ x, y, lado, rx, ry, fechado }) => {
  if (fechado === "u") return <Fio d={`M${x + lado * 9} ${y} l${lado * 6} -3 M${x + lado * 7} ${y + 3} l${lado * 6} 2`} sw={2.6} op={1} cor={L} />;
  if (fechado === "arco") return <Fio d={`M${x + lado * 9} ${y + 2} l${lado * 6} -5 M${x + lado * 8} ${y - 3} l${lado * 4} -6`} sw={2.6} op={1} cor={L} />;
  return (
    <Fio d={`M${x + lado * rx * 0.35} ${y - ry * 0.92} l${lado * 2} -6 M${x + lado * rx * 0.85} ${y - ry * 0.62} l${lado * 5} -5 M${x + lado * rx * 1.05} ${y - ry * 0.15} l${lado * 6} -2`} sw={2.6} op={1} cor={L} />
  );
};

const Olho: React.FC<{ x: number; y: number; sx: number; expr: ExprCasal; olhar: Pt; lado: number; ela: boolean; luz: number; aperta?: boolean }> = ({ x, y, sx, expr, olhar, lado, ela, luz, aperta }) => {
  if (expr === "reza" || expr === "dorme") {
    return (
      <g>
        <Fio d={`M${x - 9 * sx} ${y - 1} q${9 * sx} 8 ${18 * sx} 0`} sw={4} op={1} cor={L} />
        {ela && <Cilios x={x} y={y} lado={lado} rx={8} ry={9} fechado="u" />}
      </g>
    );
  }
  if (expr === "ri" || expr === "doce") {
    return (
      <g>
        <Fio d={`M${x - 9 * sx} ${y + 3} q${9 * sx} -13 ${18 * sx} 0`} sw={4} op={1} cor={L} />
        {ela && <Cilios x={x} y={y} lado={lado} rx={8} ry={9} fechado="arco" />}
      </g>
    );
  }
  if (aperta) {
    // olho apertado (desconfia)
    return (
      <g>
        <path d={`M${x - 9 * sx} ${y + 1} Q${x} ${y - 5} ${x + 9 * sx} ${y + 1} Q${x} ${y + 6} ${x - 9 * sx} ${y + 1} Z`} fill={L} stroke={L} strokeWidth={2} strokeLinejoin="round" />
        <Fio d={`M${x - 11 * sx} ${y - 4} Q${x} ${y - 9} ${x + 11 * sx} ${y - 3}`} sw={3.6} op={1} cor={L} />
        {ela && <Fio d={`M${x + lado * 10} ${y - 3} l${lado * 6} -3`} sw={2.6} op={1} cor={L} />}
      </g>
    );
  }
  const grande = expr === "surpresa" || expr === "medo";
  const ry = grande ? 11.5 : expr === "firme" ? 8.4 : 9.6, rx = (grande ? 8.6 : ela ? 8 : 7.6) * sx;
  const [gx, gy] = olhar;
  const molhado = expr === "triste" || expr === "medo";
  const cx = x + gx, cy = y + gy;
  if (expr === "sono") {
    // pálpebra pesada: só a metade de baixo do olho
    return (
      <g>
        <path d={`M${cx - rx} ${cy - 1} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - 1} Z`} fill={L} />
        <circle cx={cx - 2 * sx} cy={cy + 3} r={1.8} fill="#fff" />
        {luz > 0.2 && <rect x={cx + 1} y={cy + 1} width={3.2} height={4} rx={1} fill={AZUL_LUZ} opacity={luz} />}
        <Fio d={`M${cx - rx - 3} ${cy - 2} Q${cx} ${cy - 5} ${cx + rx + 3} ${cy - 2}`} sw={4} op={1} cor={L} />
        {ela && <Fio d={`M${cx + lado * (rx + 2)} ${cy - 2} l${lado * 6} 1 M${cx + lado * (rx - 1)} ${cy} l${lado * 5} 4`} sw={2.6} op={1} cor={L} />}
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={L} />
      <circle cx={cx - 2.4 * sx} cy={cy - 3.4} r={molhado ? 3 : 2.3} fill="#fff" />
      {molhado && <circle cx={cx + 2.6 * sx} cy={cy + 3.6} r={1.7} fill="#fff" opacity={0.9} />}
      {luz > 0.2 && <rect x={cx + 0.6} y={cy - 0.5} width={3.6} height={5.2} rx={1.2} fill={AZUL_LUZ} opacity={luz} />}
      {expr === "firme" && <Fio d={`M${x - 10 * sx} ${y - 8} L${x + 10 * sx} ${y - 8}`} sw={3.4} op={1} cor={L} />}
      {ela && <Cilios x={cx} y={cy} lado={lado} rx={rx} ry={ry} />}
    </g>
  );
};

const Sobrancelha: React.FC<{ x: number; lado: number; expr: ExprCasal; ergue?: boolean; ele: boolean }> = ({ x, lado, expr, ergue, ele }) => {
  const fora = x + lado * 9, dentro = x - lado * 8, y = -207;
  const sw = ele ? 3.6 : 3;
  let d: string | null = null;
  if (expr === "triste" || expr === "medo") d = `M${fora} ${y + 3} Q${x} ${y - 2} ${dentro} ${y - 6}`;
  else if (expr === "firme") d = `M${fora} ${y - 4} Q${x} ${y - 1} ${dentro} ${y + 3}`;
  else if (expr === "surpresa") d = `M${fora} ${y - 3} Q${x} ${y - 9} ${dentro} ${y - 4}`;
  else if (expr === "desconfia") d = ergue ? `M${fora} ${y - 6} Q${x} ${y - 12} ${dentro} ${y - 5}` : `M${fora} ${y + 1} L${dentro} ${y + 4}`;
  else if (expr === "sono") d = `M${fora} ${y + 2} Q${x} ${y - 1} ${dentro} ${y}`;
  if (!d) return null;
  return <Fio d={d} sw={sw} op={0.9} cor={L} />;
};

const Focinho: React.FC<{ expr: ExprCasal; boca?: number }> = ({ expr, boca }) => {
  const y = -166;
  const aberta = (a: number) => {
    const h = 3 + 13 * a, w = 7 + 3 * a;
    return (
      <g>
        <path d={`M${-w} ${y} Q0 ${y + 3} ${w} ${y} Q${w - 1} ${y + h} 0 ${y + h} Q${-w + 1} ${y + h} ${-w} ${y} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />
        {a > 0.45 && <path d={`M-5 ${y + h - 2} Q0 ${y + h - 7} 5 ${y + h - 2} Q0 ${y + h} -5 ${y + h - 2} Z`} fill={LINGUA} />}
      </g>
    );
  };
  const corpo = () => {
    if (boca !== undefined && expr !== "ri" && expr !== "dorme") {
      if (boca > 0.12) return aberta(Math.min(1, boca));
      if (expr === "fala") return <Fio d={`M-10 ${y - 1} q5 7 10 0 q5 7 10 0`} sw={3.2} op={1} cor={L} />;
    }
    switch (expr) {
      case "ri": return (
        <g>
          <path d={`M-11 ${y} Q0 ${y + 4} 11 ${y} Q9 ${y + 15} 0 ${y + 15} Q-9 ${y + 15} -11 ${y} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M-6 ${y + 12} Q0 ${y + 6} 6 ${y + 12} Q0 ${y + 15} -6 ${y + 12} Z`} fill={LINGUA} />
        </g>
      );
      case "fala": return aberta(0.55);
      case "triste": return <Fio d={`M-8 ${y + 4} Q0 ${y - 3} 8 ${y + 4}`} sw={3.2} op={1} cor={L} />;
      case "medo": return <path d={`M-8 ${y + 5} Q-4 ${y - 3} 0 ${y + 1} Q4 ${y - 3} 8 ${y + 5} Q0 ${y + 10} -8 ${y + 5} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />;
      case "surpresa": return <ellipse cx={0} cy={y + 4} rx={5} ry={6.5} fill={BOCA} stroke={L} strokeWidth={3} />;
      case "firme": return <Fio d={`M-7 ${y + 2} L7 ${y + 2}`} sw={3.2} op={1} cor={L} />;
      case "reza": return <Fio d={`M-6 ${y} Q0 ${y + 5} 6 ${y}`} sw={3.2} op={1} cor={L} />;
      case "sono": return <Fio d={`M-6 ${y + 2} Q-3 ${y} 0 ${y + 2} Q3 ${y + 4} 6 ${y + 2}`} sw={3} op={1} cor={L} />;
      case "dorme": return <ellipse cx={0} cy={y + 3} rx={3.6} ry={4.2} fill={BOCA} stroke={L} strokeWidth={2.6} />;
      case "desconfia": return <Fio d={`M-9 ${y + 3} Q0 ${y + 3} 9 ${y - 2}`} sw={3.2} op={1} cor={L} />;
      default: return <Fio d={`M-10 ${y - 1} q5 7 10 0 q5 7 10 0`} sw={3.2} op={1} cor={L} />;
    }
  };
  const w = expr === "feliz" || expr === "doce" || (expr === "fala" && (boca ?? 1) <= 0.12);
  return (
    <g>
      <path d="M-7 -181 C-5 -184 5 -184 7 -181 C6 -176 3 -173 0 -173 C-3 -173 -6 -176 -7 -181 Z" fill={L} stroke={L} strokeWidth={2} strokeLinejoin="round" />
      <Fio d={`M0 -173 L0 ${w ? y - 1 : y - 4}`} sw={3} op={1} cor={L} />
      {corpo()}
    </g>
  );
};

/** chifre enrolado do Carneiro (lado direito; o esquerdo é espelhado) */
const Chifre: React.FC = () => {
  const d = "M26 -238 C38 -266 80 -270 96 -246 C110 -224 98 -200 78 -202 C62 -204 60 -224 74 -228 C84 -231 90 -222 85 -215";
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={L} strokeWidth={21} />
      <path d={d} stroke={CASCO} strokeWidth={13} />
      <path d="M44 -255 C60 -262 78 -260 90 -248" stroke={CASCO_L} strokeWidth={2.6} opacity={0.9} />
      {/* gomos do chifre */}
      <path d="M52 -266 l-2 12 M68 -268 l-2 12 M85 -262 l-6 10 M99 -244 l-10 4 M100 -224 l-11 -2" stroke={L} strokeWidth={2.4} opacity={0.55} />
    </g>
  );
};

/** presilha de florzinha coral */
const Flor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(14)`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={0} cy={-9} rx={6.6} ry={8.6} transform={`rotate(${a})`} fill="#f57b5f" stroke={L} strokeWidth={3} />
    ))}
    <circle r={5.6} fill="#f7cf62" stroke={L} strokeWidth={3} />
    <path d="M-16 10 l10 -2" stroke={L} strokeWidth={0} />
  </g>
);

type CabecaProps = { q: QuemCasal; id: string; expr: ExprCasal; vira: number; olhar: Pt; boca?: number; luz: number; costas?: boolean; orelha: number; piscar?: boolean };

/** Cabeça completa (coordenadas da Ovelha2: centro em (0,−192)). */
const Cabeca: React.FC<CabecaProps> = ({ q, id, expr: expr0, vira, olhar, boca, luz, costas, orelha, piscar }) => {
  const c = COR_CASAL[q], ele = q === "ele";
  const expr: ExprCasal = piscar && ABERTOS(expr0) ? "dorme" : expr0;
  const dx = vira * 16, dxF = vira * 4;
  const sxE = 1 - 0.26 * Math.max(0, -vira), sxD = 1 - 0.26 * Math.max(0, vira);
  const exE = -25 * (1 - 0.16 * Math.max(0, -vira)), exD = 25 * (1 - 0.16 * Math.max(0, vira));
  const cai = orelha * 22;
  const franja = ele ? FRANJA_ELE : FRANJA_ELA;
  const gid = `${id}gl`;
  return (
    <g>
      {luz > 0 && (
        <defs>
          <radialGradient id={gid} cx="0.5" cy="1" r="0.9">
            <stop offset="0" stopColor="#e6f8ff" stopOpacity={0.95} />
            <stop offset="0.55" stopColor={AZUL_LUZ} stopOpacity={0.35} />
            <stop offset="1" stopColor={AZUL_LUZ} stopOpacity={0} />
          </radialGradient>
        </defs>
      )}
      {/* brilho da tela em volta (de costas vira contraluz) */}
      {luz > 0 && <ellipse cx={0} cy={costas ? -190 : -150} rx={costas ? 92 : 86} ry={costas ? 80 : 60} fill={AZUL_LUZ} opacity={(costas ? 0.55 : 0.3) * luz} filter="url(#bri2)" />}
      {/* orelhas caídas */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${costas ? 0 : dxF * 0.6} 0) scale(${l} 1) rotate(${cai + 9} 52 -214) translate(52 -214) scale(0.86) translate(-52 214)`}>
          <path d="M50 -224 C68 -236 96 -220 104 -190 C108 -172 98 -160 86 -166 C68 -176 54 -196 48 -210 Z" fill={c.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          {!costas && <path d="M62 -214 C76 -216 92 -202 96 -184 C96 -176 90 -174 86 -178 C76 -186 66 -200 62 -214 Z" fill={c.rosa} />}
          {costas && <Fio d="M64 -210 C78 -204 90 -192 94 -180" sw={2.4} op={0.45} cor={L} />}
        </g>
      ))}
      {ele && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${costas ? 0 : dxF * 0.8} 0) scale(${l} 1) translate(30 -234) scale(0.7) translate(-30 234)`}><Chifre /></g>
      ))}
      <g transform={`translate(${costas ? 0 : dxF} 0)`}>
        <Forma id={`${id}r`} d={CABECA} fill={c.la} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d={costas ? "M-80 -170 C-40 -150 40 -150 80 -176 L80 -120 L-80 -120 Z" : "M-80 -152 C-40 -138 40 -138 80 -158 L80 -120 L-80 -120 Z"} op={costas ? 0.18 : 0.14} />
        </Forma>
      </g>
      {/* franja/topete de lã */}
      <g transform={`translate(${costas ? 0 : dx * 0.45} 0)`}>
        <Forma id={`${id}f`} d={franja} fill={c.la} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d="M-60 -226 C-20 -214 20 -214 60 -230 L60 -200 L-60 -200 Z" op={0.12} />
        </Forma>
        <Fio d={ele ? "M-14 -250 q6 -6 13 -2 M10 -246 q6 -5 12 0" : "M-16 -248 q6 -6 13 -2 M8 -246 q6 -5 12 0"} sw={2.4} op={0.6} cor={L} />
        {!ele && <Flor x={costas ? -30 : 30} y={-244} />}
      </g>
      {costas ? (
        // nuca: tufinhos de lã e a gola atrás
        <g>
          <Fio d="M-40 -150 q8 -8 18 -2 M-6 -146 q9 -8 18 -1 M24 -152 q8 -7 16 0 M-26 -184 q8 -7 16 -1 M12 -188 q8 -7 16 0" sw={2.6} op={0.55} cor={L} />
        </g>
      ) : (
        <g transform={`translate(${dx} 0)`}>
          <g opacity={ele ? 0.5 : 0.62}><ellipse cx={-43} cy={-174} rx={10} ry={6} fill={c.rosa} /><ellipse cx={43} cy={-174} rx={10} ry={6} fill={c.rosa} /></g>
          <Olho x={exE} y={-189} sx={sxE} expr={expr} olhar={olhar} lado={-1} ela={!ele} luz={luz} />
          <Olho x={exD} y={-189} sx={sxD} expr={expr} olhar={olhar} lado={1} ela={!ele} luz={luz} aperta={expr === "desconfia"} />
          <Sobrancelha x={exE} lado={-1} expr={expr} ergue ele={ele} />
          <Sobrancelha x={exD} lado={1} expr={expr} ele={ele} />
          <g transform={`translate(${vira * 6} 0)`}><Focinho expr={expr} boca={boca} /></g>
        </g>
      )}
      {/* luz da tela no rosto: tinge de azul (multiply) e acende de baixo (gradiente) */}
      {luz > 0 && !costas && (
        <g transform={`translate(${dxF} 0)`} clipPath={`url(#${id}r)`}>
          <rect x={-90} y={-260} width={180} height={140} fill={AZUL_LUZ} opacity={(costas ? 0.16 : 0.42) * luz} style={{ mixBlendMode: "multiply" }} />
          <path d="M-90 -262 L90 -262 L90 -214 C40 -200 -40 -200 -90 -214 Z" fill="#5b78b0" opacity={(costas ? 0.3 : 0.22) * luz} style={{ mixBlendMode: "multiply" }} filter="url(#sb2)" />
          {!costas && <ellipse cx={0} cy={-140} rx={80} ry={70} fill={`url(#${gid})`} opacity={0.8 * luz} style={{ mixBlendMode: "screen" }} />}
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ braço de pijama
const Casco: React.FC<{ r?: number }> = ({ r = 12 }) => (
  <g>
    <circle r={r} fill={CASCO} stroke={L} strokeWidth={SW} />
    <path d={`M${-r * 0.5} ${-r * 0.35} q${r * 0.4} ${-r * 0.4} ${r * 0.85} ${-r * 0.25}`} stroke={CASCO_L} strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

const qpt = (de: Pt, c: Pt, ate: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1]];
};

const Manga: React.FC<{ de: Pt; ate: Pt; lado: number; q: QuemCasal; luz: number }> = ({ de, ate, lado, q, luz }) => {
  const c = COR_CASAL[q];
  const { d, ang, c: k } = curvaMembro(de, ate, 0.14, lado);
  // normal média (para as listras paralelas)
  const vx = ate[0] - de[0], vy = ate[1] - de[1], m = Math.hypot(vx, vy) || 1, nx = -vy / m, ny = vx / m;
  const off = (o: number) => `M${de[0] + nx * o} ${de[1] + ny * o} Q${k[0] + nx * o} ${k[1] + ny * o} ${ate[0] + nx * o} ${ate[1] + ny * o}`;
  return (
    <g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={L} strokeWidth={36} />
        <path d={d} stroke={c.pij} strokeWidth={28} />
        {q === "ele"
          ? [-7, 7].map((o) => <path key={o} d={off(o)} stroke={c.risca} strokeWidth={2.8} opacity={0.8} />)
          : [0.3, 0.55, 0.8].map((t, i) => { const p = qpt(de, k, ate, t); return <circle key={t} cx={p[0] + nx * (i % 2 ? 5 : -5)} cy={p[1] + ny * (i % 2 ? 5 : -5)} r={4.4} fill={c.risca} stroke="none" />; })}
        {luz > 0 && <path d={d} stroke={AZUL_LUZ} strokeWidth={28} opacity={0.3 * luz} style={{ mixBlendMode: "multiply" }} />}
      </g>
      <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${ang - 90})`}>
        <g transform="translate(0 9)"><Casco r={12.5} /></g>
        <rect x={-17} y={-22} width={34} height={11} rx={5} fill={c.gola} stroke={L} strokeWidth={3.4} />
        <path d={PUNHO} fill={c.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform="translate(0 -4) scale(0.92)" />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ personagem inteiro
export type CasalProps = {
  /** obrigatório e único na tela (clipPaths) */
  id: string;
  expr?: ExprCasal;
  pose?: PoseCasal;
  maoE?: Pt; maoD?: Pt;
  vira?: number; incl?: number; olhar?: Pt;
  /** 0..1 abertura da boca (sincronia labial) */
  boca?: number;
  /** 0..1 luz azul de tela no rosto/frente */
  luzTela?: number;
  objD?: React.ReactNode; objE?: React.ReactNode;
  /** 0..1 orelhas caídas (tristeza, sono); negativo abre pra cima */
  orelha?: number;
  piscar?: boolean;
  /** risquinhos de susto */
  reacao?: boolean;
  camada?: CamadaCasal;
  /** sombra no chão (padrão: só em pé/ajoelhado) */
  sombra?: boolean;
};

const Pessoa: React.FC<CasalProps & { q: QuemCasal }> = ({
  q, id, expr = "feliz", pose = "pe", maoE, maoD, vira = 0, incl = 0, olhar = [0, 0], boca, luzTela = 0, objD, objE, orelha, piscar, reacao, camada = "tudo", sombra,
}) => {
  const c = COR_CASAL[q], ele = q === "ele";
  const costas = pose === "costas", sentado = pose === "sentado", ajoelhado = pose === "ajoelhado";
  const oy = ajoelhado ? CASAL_REF.ajoelhadoDesce : 0;
  const omb = (l: number): Pt => [l * 52, -116 + oy];
  const padrao = (l: number): Pt => (sentado ? [l * 62, -54] : ajoelhado ? [l * 10, -100 + oy] : [l * 70, -64]);
  const mE = alcanca(omb(-1), maoE ?? padrao(-1)), mD = alcanca(omb(1), maoD ?? padrao(1));
  const luz = luzTela;
  const orelhaV = orelha ?? (expr === "triste" || expr === "sono" ? 0.6 : expr === "medo" ? 0.9 : 0);
  const verCorpo = camada !== "bracos", verBracos = camada !== "corpo";
  const bracos = verBracos && (
    <g>
      <Manga de={omb(-1)} ate={mE} lado={-1} q={q} luz={luz} />
      <Manga de={omb(1)} ate={mD} lado={1} q={q} luz={luz} />
      {objE && <g transform={`translate(${mE[0]} ${mE[1]})`}>{objE}</g>}
      {objD && <g transform={`translate(${mD[0]} ${mD[1]})`}>{objD}</g>}
    </g>
  );
  const bracoNaFrente = !costas && (mE[1] < -124 + oy || mD[1] < -124 + oy);
  const temSombra = sombra ?? !sentado;
  const cut = `${id}cut`;
  const tronco = (
    <g transform={`translate(0 ${oy})`}>
      <Forma id={`${id}c`} d={TRONCO} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
        <Estampa q={q} c={c} />
        <Somb d="M30 -150 C70 -120 90 -80 86 -20 L110 -20 L110 -150 Z" op={0.18} />
        <Somb d="M-90 -50 C-40 -30 40 -30 90 -56 L90 -10 L-90 -10 Z" op={0.14} />
        {luz > 0 && !costas && <rect x={-90} y={-150} width={180} height={130} fill={AZUL_LUZ} opacity={0.34 * luz} style={{ mixBlendMode: "multiply" }} />}
      </Forma>
      {costas ? (
        <g>
          {/* gola de trás e costura do meio */}
          <path d="M-40 -134 C-20 -126 20 -126 40 -134 L40 -124 C20 -116 -20 -116 -40 -124 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <Fio d="M-30 -60 q14 -10 30 -4 M10 -96 q10 -6 22 -2" sw={2.4} op={0.4} cor={L} />
        </g>
      ) : ele ? (
        <g>
          {/* gola em V com debrum claro */}
          <path d="M-40 -136 C-34 -122 -18 -106 0 -96 C-4 -112 -6 -126 -8 -138 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M40 -136 C34 -122 18 -106 0 -96 C4 -112 6 -126 8 -138 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <Fio d="M0 -96 L1 -30" sw={3} op={0.9} cor={L} />
          {[-80, -60, -42].map((y) => <circle key={y} cx={-7} cy={y} r={4.4} fill={c.botao} stroke={L} strokeWidth={2.6} />)}
          {/* bolso com debrum */}
          <path d="M28 -104 L54 -106 L55 -82 C46 -78 36 -78 29 -82 Z" fill={c.pij} stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
          <path d="M28 -104 L54 -106 L54 -99 L28 -97 Z" fill={c.gola} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          {/* golinha redonda (bebê) com laço */}
          <path d="M-2 -132 C-14 -134 -34 -136 -46 -130 C-50 -116 -34 -104 -18 -108 C-8 -110 -2 -118 -2 -132 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M2 -132 C14 -134 34 -136 46 -130 C50 -116 34 -104 18 -108 C8 -110 2 -118 2 -132 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M0 -118 C-10 -126 -18 -118 -12 -110 C-8 -106 -2 -110 0 -114 C2 -110 8 -106 12 -110 C18 -118 10 -126 0 -118 Z" fill="#d95f49" stroke={L} strokeWidth={2.8} strokeLinejoin="round" />
          <circle cx={0} cy={-115} r={3.4} fill="#d95f49" stroke={L} strokeWidth={2.4} />
          {[-88, -66, -46].map((y) => <circle key={y} cx={0} cy={y} r={4.2} fill={c.botao} stroke={L} strokeWidth={2.6} />)}
        </g>
      )}
    </g>
  );
  const pernas = !sentado && (
    ajoelhado ? (
      <g>
        {/* joelhos dobrados no chão, solinhas dos cascos aparecendo atrás */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 66} -8) rotate(${l * 14})`}>
            <ellipse rx={15} ry={11} fill={CASCO} stroke={L} strokeWidth={SW} />
          </g>
        ))}
        <Forma id={`${id}p`} d={JOELHOS} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
          <Estampa q={q} c={c} y0={-60} y1={10} />
          <Somb d="M-80 -16 C-40 -4 40 -4 80 -18 L80 10 L-80 10 Z" op={0.16} />
        </Forma>
        <Fio d="M0 -30 L0 -6" sw={3} op={0.7} cor={L} />
      </g>
    ) : (
      <g>
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 32} 0)`}>
            <path d="M-17 -12 C-17 -24 17 -24 17 -12 C17 0 12 1 0 1 C-12 1 -17 0 -17 -12 Z" fill={CASCO} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-9 -14 q6 -5 13 -3" stroke={CASCO_L} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <Forma id={`${id}p`} d={CALCA} fill={c.pij} linha={L} sw={SW} peso={0} pig={false}>
          <Estampa q={q} c={c} y0={-60} y1={0} />
          <Somb d="M10 -60 C40 -50 60 -40 70 -10 L80 -10 L80 -60 Z" op={0.16} />
        </Forma>
        {/* barra das calças */}
        <Fio d="M-58 -20 C-42 -17 -24 -17 -10 -20 M10 -20 C24 -17 42 -17 58 -20" sw={2.6} op={0.6} cor={L} />
      </g>
    )
  );
  const rabo = costas && (
    <g transform={`translate(0 ${oy})`}>
      <path d={laPath(0, -44, 17, 13, 7, 5)} fill={c.la} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    </g>
  );
  const cabeca = (
    <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134)`}>
      <Cabeca q={q} id={id} expr={expr} vira={costas ? 0 : vira} olhar={olhar} boca={boca} luz={luz} costas={costas} orelha={orelhaV} piscar={piscar} />
      {reacao && <Fio d="M98 -276 l18 -14 M82 -298 l7 -22 M110 -250 l22 -4" sw={3.6} op={1} cor={L} />}
    </g>
  );
  const corpo = verCorpo && (
    <g>
      {temSombra && <ellipse cx={4} cy={3} rx={ajoelhado ? 92 : 80} ry={11} fill={L} opacity={0.14} />}
      {!ajoelhado && pernas}
      {sentado || ajoelhado ? (
        <>
          <clipPath id={cut}><rect x={-200} y={-400} width={400} height={400 + (sentado ? CASAL_REF.cinturaY : -16)} /></clipPath>
          <g clipPath={`url(#${cut})`}>{tronco}</g>
        </>
      ) : tronco}
      {ajoelhado && pernas}
      {rabo}
    </g>
  );
  return (
    <g transform={ele ? `scale(${ESCALA_ELE})` : undefined}>
      {costas && bracos}
      {corpo}
      {!costas && !bracoNaFrente && bracos}
      {verCorpo && cabeca}
      {bracoNaFrente && bracos}
    </g>
  );
};

/** ELE — carneiro de chifrinhos, pijama azul-petróleo listrado. Pés na origem. */
export const Carneiro: React.FC<CasalProps> = (p) => <Pessoa q="ele" {...p} />;
/** ELA — ovelhinha creme-rosada, cílios, florzinha, pijama coral de bolinhas. Pés na origem. */
export const Ovelhinha: React.FC<CasalProps> = (p) => <Pessoa q="ela" {...p} />;
/** atalho: o personagem pelo nome */
export const DoCasal: React.FC<CasalProps & { quem: QuemCasal }> = ({ quem, ...p }) => <Pessoa q={quem} {...p} />;

// ------------------------------------------------------------------ cabeça deitada no travesseiro
export type CabecaDeitadaProps = {
  quem: QuemCasal;
  id: string;
  /** "lado" = câmera na altura da cama (cabeça em pé no travesseiro); "cima" = câmera no teto */
  vista?: "lado" | "cima";
  /** "frente" = rosto aparece virado pro `lado`; "costas" = só nuca/lã/orelha; "cima" = rosto pro teto */
  virado?: "frente" | "costas" | "cima";
  /** −1 = rosto/corpo virado pra esquerda da tela, 1 = direita */
  lado?: number;
  expr?: ExprCasal;
  luzTela?: number;
  incl?: number;
  vira?: number;
  olhar?: Pt;
  boca?: number;
  piscar?: boolean;
  /** posição do casco do braço que sai do cobertor (sem isso, sem braço) */
  bracoFora?: Pt;
  /** de onde o braço sai (na borda do cobertor). Padrão: [lado·46, 0] */
  bracoDe?: Pt;
  /** objeto na mão do braço de fora */
  segura?: React.ReactNode;
  /** mostra o ombrinho de pijama sob o queixo */
  ombros?: boolean;
  camada?: "tudo" | "cabeca" | "braco";
};

/**
 * Só a cabeça (+ ombrinho e braço opcional) para pôr POR CIMA do travesseiro.
 * Origem = meio da borda do cobertor (y 0). Tudo abaixo de y 0 é cortado reto (o cobertor passa por cima).
 * Centro da cabeça ≈ (0, −64); topo ≈ y −134; largura ≈ ±70 (orelhas até ±100).
 * O braço (`bracoFora`) sai da borda do cobertor: use camada="cabeca" → cobertor → camada="braco".
 */
export const CabecaDeitada: React.FC<CabecaDeitadaProps> = ({
  quem, id, vista = "lado", virado = "cima", lado = 1, expr = "feliz", luzTela = 0, incl, vira, olhar, boca, piscar, bracoFora, bracoDe, segura, ombros = true, camada = "tudo",
}) => {
  const q = quem, c = COR_CASAL[q], ele = q === "ele";
  const s = ele ? ESCALA_ELE : 1;
  const costas = virado === "costas";
  const deCima = vista === "cima";
  const inclV = incl ?? (virado === "cima" ? 0 : virado === "frente" ? lado * (deCima ? 10 : 16) : -lado * (deCima ? 10 : 16));
  const viraV = vira ?? (virado === "frente" ? lado * (deCima ? 0.95 : 0.75) : 0);
  const orelha = virado === "cima" ? (deCima ? -2.4 : -0.9) : deCima ? -0.6 : 0.2;
  const olharV: Pt = olhar ?? (virado === "cima" && !deCima ? [0, -3] : virado === "frente" ? [lado * 2, 0] : [0, 0]);
  const cut = `${id}dc`, bc = `${id}bc`;
  const verCab = camada !== "braco", verBraco = camada !== "cabeca" && !!bracoFora;
  const de: Pt = bracoDe ?? [lado * 46, 0];
  return (
    <g>
      {verCab && (
        <g>
          <clipPath id={cut}><rect x={-300} y={-400} width={600} height={400} /></clipPath>
          <g clipPath={`url(#${cut})`} transform={`scale(${s})`}>
            {ombros && (
              <g>
                <path d={`M-84 20 C-82 -8 -58 -22 -30 -22 L30 -22 C58 -22 82 -8 84 20 Z`} fill={c.pij} stroke={L} strokeWidth={SW} strokeLinejoin="round" transform={`rotate(${inclV * 0.3} 0 0)`} />
                {!costas && (ele
                  ? <path d="M-26 -22 L0 -2 L26 -22" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" transform={`rotate(${inclV * 0.3} 0 0)`} />
                  : <path d="M-36 -20 C-30 -6 -12 -4 0 -14 C12 -4 30 -6 36 -20 Z" fill={c.gola} stroke={L} strokeWidth={3.4} strokeLinejoin="round" transform={`rotate(${inclV * 0.3} 0 0)`} />)}
              </g>
            )}
            <g transform={`rotate(${inclV} 0 -14) translate(0 128)`}>
              <Cabeca q={q} id={id} expr={expr} vira={costas ? 0 : viraV} olhar={olharV} boca={boca} luz={luzTela} costas={costas} orelha={orelha} piscar={piscar} />
            </g>
          </g>
        </g>
      )}
      {verBraco && bracoFora && (
        <g transform={`scale(${s})`}>
          <clipPath id={bc}>
            <path clipRule="evenodd" d={`M-2000 -2000 H2000 V2000 H-2000 Z M${de[0] - 60} 2 H${de[0] + 60} V300 H${de[0] - 60} Z`} />
          </clipPath>
          <g clipPath={`url(#${bc})`}>
            <Manga de={[de[0], de[1] + 16]} ate={[bracoFora[0] / s, bracoFora[1] / s]} lado={lado} q={q} luz={luzTela} />
          </g>
          {/* borda do cobertor por cima do começo da manga (dobrinha) */}
          {segura && <g transform={`translate(${bracoFora[0] / s} ${bracoFora[1] / s})`}>{segura}</g>}
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ casco grande (closes)
export type MaoCascoProps = {
  quem: QuemCasal;
  /** graus; 0 = casco pra cima e manga descendo */
  rot?: number;
  /** 0..1 abre as duas unhas do casco */
  aberta?: number;
  /** comprimento da manga (px, a partir do punho) */
  braco?: number;
  luzTela?: number;
  /** espelha (manga do outro lado) */
  espelha?: boolean;
};

/**
 * Casco GRANDE para close (≈ 3,5× o casco do corpo; ~96 de largura). Origem = centro do punho de lã.
 * Casco aponta pra −y (cima), manga desce pra +y até `braco`. Gira com `rot` em volta da origem.
 * Mãos dadas no lençol: ele rot≈62 vindo da esquerda, ela rot≈−62 vinda da direita, cascos se sobrepondo no meio.
 */
export const MaoCasco: React.FC<MaoCascoProps> = ({ quem, rot = 0, aberta = 0, braco = 260, luzTela = 0, espelha }) => {
  const c = COR_CASAL[quem];
  const ab = Math.max(0, Math.min(1, aberta));
  // casco fendido: duas metades formando um "mitene" redondo, fenda no meio; `aberta` afasta as metades
  const unha = (l: number) => (
    <g key={l} transform={`translate(${l * ab * 9} -14) rotate(${l * ab * 12} 0 -10)`}>
      <g transform={`scale(${l * 1.22} 1.22)`}>
        <path d="M1 -6 L2 -52 C10 -66 40 -62 48 -38 C52 -22 47 -10 38 -6 C26 -1 14 -1 1 -6 Z" fill={CASCO} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M14 -54 C24 -60 36 -54 40 -42" stroke={CASCO_L} strokeWidth={4.4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
  const manga = `M-44 20 C-46 ${braco * 0.5} -50 ${braco * 0.8} -52 ${braco} L52 ${braco} C50 ${braco * 0.8} 46 ${braco * 0.5} 44 20 Z`;
  const id = `mc${quem}${Math.round(rot)}${espelha ? "e" : ""}`;
  return (
    <g transform={`rotate(${rot}) scale(${espelha ? -1 : 1} 1)`}>
      <Forma id={id} d={manga} fill={c.pij} linha={L} sw={5} peso={0} pig={false}>
        <Estampa q={quem} c={c} x0={-70} x1={70} y0={10} y1={braco + 20} />
        <Somb d={`M20 0 C40 ${braco * 0.4} 46 ${braco * 0.7} 60 ${braco} L80 ${braco} L80 0 Z`} op={0.2} />
        {luzTela > 0 && <rect x={-80} y={0} width={160} height={braco} fill={AZUL_LUZ} opacity={0.35 * luzTela} style={{ mixBlendMode: "multiply" }} />}
      </Forma>
      <rect x={-50} y={14} width={100} height={26} rx={10} fill={c.gola} stroke={L} strokeWidth={5} />
      {unha(-1)}
      {unha(1)}
      <path d={laPath(0, 0, 52, 26, 10, 12, 0.3)} fill={c.la} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <Fio d="M-30 2 q10 -8 22 -2 M8 4 q10 -8 22 -2" sw={3} op={0.5} cor={L} />
    </g>
  );
};

/**
 * Close das mãos dadas no lençol. Origem = ponto onde os cascos se encontram.
 * `junta` 0..1: 0 = mãos afastadas (cada uma do seu lado), 1 = cascos encaixados (o dele por cima do dela).
 * Mangas descem pra baixo-esquerda (ele) e baixo-direita (ela). Largura total ≈ 700 com braco 300.
 */
export const MaosDadas: React.FC<{ junta?: number; braco?: number; luzTela?: number }> = ({ junta = 1, braco = 300, luzTela = 0 }) => {
  const j = Math.max(0, Math.min(1, junta));
  const d = 46 + (1 - j) * 190;
  return (
    <g>
      <g transform={`translate(${d} ${12 + (1 - j) * 30})`}><MaoCasco quem="ela" rot={-66 + j * 6} braco={braco} aberta={0.2 + 0.3 * j} luzTela={luzTela} /></g>
      <g transform={`translate(${-d} ${(1 - j) * 30})`}><MaoCasco quem="ele" rot={70 - j * 4} braco={braco} aberta={0.15} luzTela={luzTela} /></g>
    </g>
  );
};
