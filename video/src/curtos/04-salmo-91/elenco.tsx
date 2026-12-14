// Curto 04 — elenco novo: o TENTADOR (diabo, v2), a GARRA com tesoura e o cenário do PINÁCULO do templo / JERUSALÉM.
// Dono: módulo Templo. Mesmo traço do v2: linha marrom #3b2416 uniforme, cor chapada, cabeça grande, filter="url(#t2)" no grupo vivo.
// Reaproveitáveis (módulo Resposta: N7, N8, F2): Tentador2, Garra, MaoT, CenaPinaculo (+ PIN), Pinaculo, Jerusalem, CeuAlto.
import { React, L } from "./comum";
import type { Pt } from "./comum";
import { manga } from "../../estilo/v2/base";
import { Nuvem2, Passaros2, Morro2, Cipreste2 } from "../../estilo/v2/cenario2";

const SW = 4;
const f1 = (n: number) => n.toFixed(1);
/** paleta do Tentador */
export const TT = {
  roxo: "#4e3b80", roxo2: "#372a5f", roxo3: "#6c57a6", pele: "#e2604d", pele2: "#c0463a", mao: "#e2604d", unha: "#c0463a",
  olho: "#fffaf0", brilho: "#fff3a6", chifre: "#f4e8cc", boca: "#6e1f2c", ouro: "#e3b150",
} as const;

export type ExprT = "sorri" | "fala" | "bravo" | "recua";

// ------------------------------------------------------------------ mão (origem = punho; dedos para +x)
/**
 * Mão do Tentador: luvinha redonda + 3 dedos gordinhos + polegar (sem garras). Origem no punho, dedos apontando pra +x.
 * `l` = lado (+1 polegar pra cima / -1 pra baixo). `dedo` = indicador esticado (aponta). `fecha` 0..1 = dedos dobrados (segura).
 */
export const MaoT: React.FC<{ l?: number; dedo?: boolean; fecha?: number; cor?: string }> = ({ l = 1, dedo, fecha = 0, cor = TT.mao }) => {
  const ds: [Pt, Pt][] = [-1, 0, 1].map((k, i) => {
    const fd = dedo && i !== 0 ? 1 : dedo ? 0 : fecha;
    const b: Pt = [14, k * 7];
    const comp = dedo && i === 0 ? 30 : 19 - Math.abs(k) * 2;
    return [b, [14 + comp * (1 - 0.62 * fd), k * 8 + fd * 9]];
  });
  const ordem = l > 0 ? ds : ds.slice().reverse();
  const reta = ([b, p]: [Pt, Pt]) => `M${f1(b[0])} ${f1(b[1])} L${f1(p[0])} ${f1(p[1])}`;
  const pol = `M6 ${-l * 9} Q12 ${-l * 19} 21 ${-l * 20}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {ordem.map((d, i) => <path key={`o${i}`} d={reta(d)} stroke={L} strokeWidth={17} />)}
      <path d={pol} stroke={L} strokeWidth={16} />
      <ellipse cx={8} cy={0} rx={16} ry={15} fill={cor} stroke={L} strokeWidth={SW} />
      {ordem.map((d, i) => <path key={`f${i}`} d={reta(d)} stroke={cor} strokeWidth={9.6} />)}
      <path d={pol} stroke={cor} strokeWidth={8.6} />
      <path d="M0 -7 q5 -4 11 -3" stroke="#fff" strokeWidth={2.4} opacity={0.35} />
    </g>
  );
};

// ------------------------------------------------------------------ rosto
/** pálpebra de cima: fração do olho coberta e inclinação (+ = canto de dentro mais baixo: ar maroto/bravo) */
const PALP: Record<ExprT, { f: number; incl: number }> = {
  sorri: { f: 0.4, incl: 7 },
  fala: { f: 0.2, incl: 3 },
  bravo: { f: 0.46, incl: 12 },
  recua: { f: 0, incl: -4 },
};
/** sobrancelha: [y da ponta de fora, y da ponta de dentro] (relativo a −318) — cada lado pode ser diferente */
const SOBR: Record<ExprT, [[number, number], [number, number]]> = {
  sorri: [[-36, -30], [-38, -28]],
  fala: [[-44, -40], [-34, -26]], // esquerda erguida (debochada)
  bravo: [[-40, -24], [-40, -24]],
  recua: [[-30, -44], [-30, -44]],
};
const OY = -316; // linha dos olhos

const OlhoT: React.FC<{ id: string; x: number; l: number; sx: number; expr: ExprT; piscar: number; olhar: number }> = ({ id, x, l, sx, expr, piscar, olhar }) => {
  const rx = 16.5 * sx, ry = 19.5;
  const c = PALP[expr];
  const f = c.f + (1 - c.f) * Math.min(1, Math.max(0, piscar));
  if (f > 0.9) {
    // fechado: arquinho feliz (sorri/fala) ou traço apertado
    const feliz = expr === "sorri" || expr === "fala";
    return <path d={`M${f1(x - rx)} ${OY + 2} Q${f1(x)} ${OY + (feliz ? -14 : 6)} ${f1(x + rx)} ${OY + 2}`} stroke={L} strokeWidth={4.6} fill="none" strokeLinecap="round" />;
  }
  const cid = `${id}ol${l > 0 ? "d" : "e"}`;
  const pr = expr === "recua" ? 6.5 : 10;
  const px = x + olhar * 5.5, py = OY + 3;
  const topo = OY - ry, yl = topo + f * 2 * ry;
  const xo = x + l * rx, xi = x - l * rx; // fora / dentro
  const lid = `M${f1(xo - l * 4)} ${f1(topo - 6)} L${f1(xi + l * 4)} ${f1(topo - 6)} L${f1(xi + l * 2)} ${f1(yl + c.incl / 2)} L${f1(xo - l * 2)} ${f1(yl - c.incl / 2)} Z`;
  return (
    <g>
      <clipPath id={cid}><ellipse cx={x} cy={OY} rx={rx} ry={ry} /></clipPath>
      <ellipse cx={x} cy={OY} rx={rx} ry={ry} fill="#fffaf0" />
      <g clipPath={`url(#${cid})`}>
        <circle cx={px} cy={py} r={pr} fill="#2b1a12" />
        <circle cx={px - 3.6} cy={py - 4.4} r={pr * 0.36} fill="#fff" />
        <circle cx={px + 3.4} cy={py + 3.2} r={pr * 0.15} fill="#fff" />
        {f > 0.02 && <path d={lid} fill={TT.pele} />}
        {f > 0.02 && <path d={`M${f1(xi + l * 2)} ${f1(yl + c.incl / 2)} L${f1(xo - l * 2)} ${f1(yl - c.incl / 2)}`} stroke={L} strokeWidth={4.2} />}
      </g>
      <ellipse cx={x} cy={OY} rx={rx} ry={ry} fill="none" stroke={L} strokeWidth={SW} />
    </g>
  );
};

const BocaT: React.FC<{ expr: ExprT; boca: number }> = ({ expr, boca }) => {
  const y = -278;
  if (expr === "sorri" || (expr === "fala" && boca < 0.2)) return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M-20 ${y - 4} Q-2 ${y + 11} 19 ${y - 5} Q24 ${y - 8} 25 ${y - 14}`} fill="none" stroke={L} strokeWidth={4.2} />
      <path d={`M3 ${y + 2.2} L7 ${y + 9} L11 ${y + 1}`} fill="#fffaf0" stroke={L} strokeWidth={2.4} />
    </g>
  );
  if (expr === "fala") {
    const k = 6 + 14 * Math.min(1, boca);
    return (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d={`M-19 ${y - 4} Q2 ${y - 1} 21 ${y - 8} Q10 ${y + k} -3 ${y + k * 0.85} Q-15 ${y + k * 0.55} -19 ${y - 4} Z`} fill={TT.boca} stroke={L} strokeWidth={3.6} />
        {boca > 0.35 && <ellipse cx={1} cy={y + k * 0.62} rx={7} ry={2.6 + boca * 1.6} fill="#ef8f9a" />}
        <path d={`M5 ${y - 2.6} L8.5 ${y + 4.5} L12 ${y - 4}`} fill="#fffaf0" stroke={L} strokeWidth={2.2} />
      </g>
    );
  }
  if (expr === "bravo") return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-19 ${y - 5} Q0 ${y - 10} 19 ${y - 5} L17 ${y + 8} Q0 ${y + 4} -17 ${y + 8} Z`} fill="#fffaf0" stroke={L} strokeWidth={3.6} />
      <path d={`M-17 ${y + 1} Q0 ${y - 2} 17 ${y + 1}`} stroke={L} strokeWidth={2.2} fill="none" />
    </g>
  );
  // recua: boquinha tremida
  return (
    <path d={`M-14 ${y} q3.5 -6 7 0 q3.5 6 7 0 q3.5 -6 7 0 q3.5 6 7 0`} fill="none" stroke={L} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
  );
};

// ------------------------------------------------------------------ corpo
const CABECA = { cy: -318, rx: 74, ry: 68 };
const MANTO = "M-36 -246 C-58 -240 -68 -220 -68 -196 C-70 -136 -80 -76 -90 -20 C-62 -4 -30 -2 0 -5 C30 -2 62 -4 90 -20 C80 -76 70 -136 68 -196 C68 -220 58 -240 36 -246 Z";

/** O Tentador (diabinho), pés na origem, altura ≈ 390 até o alto da cabeça (chifres até ≈ 425). `id` único por instância.
 *  expr: sorri (maroto) · fala (use `boca` 0..1) · bravo · recua (perdeu: olho arregalado, chifres e orelhas murcham, suor).
 *  maoE/maoD = posição da mão (parado ≈ [∓58, -132]; apontando pra baixo ≈ [120, -170] + dedoD; segurando algo no peito ≈ [∓40, -200]).
 *  Mão acima de y −250 (ou com objeto) passa na frente da cabeça. vira −1..1 vira o rosto. piscar 0..1 fecha os olhos. objE/objD: objeto preso na mão (desenhado na frente do corpo, por baixo dos dedos).
 *  Extras opcionais: dedoE/dedoD (indicador esticado), fechaE/fechaD (dedos dobrados), rabo (−1..1 balanço do rabo), incl (inclina a cabeça, graus), olhar (−1..1 pupila). */
export const Tentador2: React.FC<{
  id: string; expr?: ExprT; maoE?: Pt; maoD?: Pt; vira?: number; piscar?: number; boca?: number; objD?: React.ReactNode; objE?: React.ReactNode;
  dedoE?: boolean; dedoD?: boolean; fechaE?: number; fechaD?: number; rabo?: number; incl?: number; olhar?: number;
}> = ({ id, expr = "sorri", maoE = [-58, -132], maoD = [58, -132], vira = 0, piscar = 0, boca = 0.6, objD, objE, dedoE, dedoD, fechaE = 0, fechaD = 0, rabo = 0, incl = 0, olhar = 0 }) => {
  const murcha = expr === "recua" ? 1 : 0;
  const dx = vira * 14;
  const sxE = 1 - 0.25 * Math.max(0, -vira), sxD = 1 - 0.25 * Math.max(0, vira);
  const exE = -27 * (1 - 0.12 * Math.max(0, -vira)), exD = 27 * (1 - 0.12 * Math.max(0, vira));
  /** parte: "tudo" (mão por baixo da manga), "manga" ou "mao" — segurando objeto: manga atrás do objeto, só a mão por cima */
  const braco = (l: number, mao: Pt, dedo?: boolean, fecha = 0, parte: "tudo" | "manga" | "mao" = "tudo") => {
    const omb: Pt = [l * 44, -224];
    const sobe = mao[1] < omb[1] - 10;
    const m = manga(omb, mao, sobe ? 0.16 : 0.1, l, 13, 22);
    const maoG = <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}><MaoT l={l * (Math.abs(m.ang) > 90 ? -1 : 1)} dedo={dedo} fecha={fecha} /></g>;
    if (parte === "mao") return maoG;
    return (
      <g>
        {parte === "tudo" && maoG}
        <path d={m.d} fill={TT.roxo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M${f1(m.punhoA[0])} ${f1(m.punhoA[1])} L${f1(m.punhoB[0])} ${f1(m.punhoB[1])}`} stroke={L} strokeWidth={13} strokeLinecap="round" />
        <path d={`M${f1(m.punhoA[0])} ${f1(m.punhoA[1])} L${f1(m.punhoB[0])} ${f1(m.punhoB[1])}`} stroke={TT.roxo3} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  };
  const objs = <g>{objE && <g transform={`translate(${maoE[0]} ${maoE[1]})`}>{objE}</g>}{objD && <g transform={`translate(${maoD[0]} ${maoD[1]})`}>{objD}</g>}</g>;
  const bracos = <g>{braco(-1, maoE, dedoE, fechaE)}{braco(1, maoD, dedoD, fechaD)}</g>;
  const naFrente = maoE[1] < -250 || maoD[1] < -250 || !!objE || !!objD;
  const ra = rabo * 14;
  const chifre = (l: number) => (
    <g transform={`translate(${l * 40 + dx * 0.3} -372) rotate(${l * (16 + murcha * 34)}) scale(${l} 1)`}>
      <path d="M-13 8 C-15 -8 -10 -26 4 -40 C8 -42 11 -40 11 -35 C10 -20 13 -6 14 8 C4 13 -5 13 -13 8 Z" fill={TT.chifre} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M6 -32 C5 -20 8 -8 10 6 C12 -8 11 -22 9 -34 Z" fill="#d8c49a" />
    </g>
  );
  const orelha = (l: number) => (
    <g transform={`translate(${l * 68 - dx * 0.3} -316) rotate(${l * murcha * 28}) scale(${l} 1)`}>
      <path d="M-4 -14 C12 -20 30 -30 42 -36 C38 -18 26 2 -2 14 Z" fill={TT.pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M4 -6 C14 -12 24 -18 32 -24 C28 -12 20 -2 6 6 Z" fill={TT.pele2} opacity={0.7} />
    </g>
  );
  const { cy, rx, ry } = CABECA;
  return (
    <g>
      <ellipse cx={4} cy={3} rx={96} ry={12} fill={L} opacity={0.14} />
      {/* rabo (atrás do manto) */}
      <g transform={`rotate(${ra} 30 -70)`} strokeLinecap="round" fill="none">
        <path d="M24 -64 C78 -60 108 -34 102 -4 C98 16 112 28 130 20" stroke={L} strokeWidth={14} />
        <path d="M24 -64 C78 -60 108 -34 102 -4 C98 16 112 28 130 20" stroke={TT.pele} strokeWidth={6.5} />
        <g transform="translate(134 17) rotate(-28)"><path d="M-4 -2 C2 -16 14 -18 22 -12 C28 -6 26 4 30 10 C20 8 10 12 2 16 C4 8 0 4 -4 -2 Z" fill={TT.pele} stroke={L} strokeWidth={3.6} strokeLinejoin="round" /></g>
      </g>
      {/* pezinhos */}
      {[-1, 1].map((l) => (
        <ellipse key={l} cx={l * 30} cy={-8} rx={26} ry={13} fill={TT.pele} stroke={L} strokeWidth={SW} />
      ))}
      {/* gola alta de vilão (atrás da cabeça) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d="M-34 -232 C-60 -250 -84 -276 -96 -308 C-76 -296 -58 -290 -40 -292 C-46 -272 -44 -252 -28 -238 Z" fill={TT.roxo3} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-40 -246 C-58 -262 -74 -280 -84 -298 C-70 -290 -58 -287 -46 -288 C-50 -272 -48 -258 -40 -246 Z" fill={TT.roxo2} opacity={0.8} />
        </g>
      ))}
      {/* manto */}
      <g>
        <path d={MANTO} fill={TT.roxo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <clipPath id={`${id}mt`}><path d={MANTO} /></clipPath>
        <g clipPath={`url(#${id}mt)`}>
          <path d="M28 -250 C44 -170 56 -100 70 -10 L120 -10 L120 -250 Z" fill="#1b1028" opacity={0.16} />
          <path d="M-8 -246 C-10 -160 -14 -80 -18 0 L18 0 C14 -80 10 -160 8 -246 Z" fill={TT.roxo3} opacity={0.55} />
          <path d="M-36 -128 C-44 -90 -52 -56 -62 -22 M36 -128 C44 -90 52 -56 62 -22" stroke={L} strokeWidth={2.6} opacity={0.32} fill="none" strokeLinecap="round" />
          <path d="M-72 -150 C-24 -139 24 -139 72 -150 L72 -134 C24 -123 -24 -123 -72 -134 Z" fill={TT.roxo2} stroke={L} strokeWidth={3} strokeLinejoin="round" />
        </g>
        <circle cx={0} cy={-137} r={9} fill={TT.ouro} stroke={L} strokeWidth={3} />
        <path d="M-3.5 -141 l5 5" stroke="#fff6d0" strokeWidth={2} strokeLinecap="round" />
      </g>
      {!naFrente && bracos}
      {/* cabeça */}
      <g transform={`rotate(${incl} 0 -240) translate(0 -240) scale(1.12) translate(0 240)`}>
        {chifre(-1)}{chifre(1)}
        {orelha(-1)}{orelha(1)}
        <clipPath id={`${id}cb`}><ellipse cx={0} cy={cy} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill={TT.pele} />
        <g clipPath={`url(#${id}cb)`}>
          <ellipse cx={-22 + dx} cy={cy + 6} rx={rx} ry={ry + 6} fill={TT.pele2} opacity={0.42} transform="translate(46 4)" />
          <ellipse cx={-22 + dx * 0.6} cy={cy - 6} rx={rx * 0.92} ry={ry * 0.95} fill={TT.pele} />
          <ellipse cx={-34} cy={cy - 44} rx={20} ry={9} fill="#fff" opacity={0.22} transform={`rotate(-24 -34 ${cy - 44})`} />
        </g>
        <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill="none" stroke={L} strokeWidth={SW} />
        {/* topetinho */}
        <path d={`M-12 ${cy - ry + 2} C-10 ${cy - ry - 16} 6 ${cy - ry - 20} 14 ${cy - ry - 10} C6 ${cy - ry - 12} 0 ${cy - ry - 6} 2 ${cy - ry + 3}`} fill={TT.pele} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        {expr === "bravo" && <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill="#b0303a" opacity={0.14} />}
        <g transform={`translate(${dx} 0)`}>
          <g opacity={0.6}><ellipse cx={-46} cy={-288} rx={11} ry={6.5} fill="#ff9d8c" /><ellipse cx={46} cy={-288} rx={11} ry={6.5} fill="#ff9d8c" /></g>
          <OlhoT id={id} x={exE} l={-1} sx={sxE} expr={expr} piscar={piscar} olhar={olhar} />
          <OlhoT id={id} x={exD} l={1} sx={sxD} expr={expr} piscar={piscar} olhar={olhar} />
          {[[-1, exE], [1, exD]].map(([l, x], i) => {
            const [fo, di] = SOBR[expr][i];
            return <path key={i} d={`M${f1(x + l * 15)} ${OY + fo} Q${f1(x + l * 2)} ${OY + Math.min(fo, di) - 4} ${f1(x - l * 12)} ${OY + di}`} stroke={L} strokeWidth={expr === "bravo" ? 7 : 6} fill="none" strokeLinecap="round" />;
          })}
          <path d="M-5 -297 q5 4 10 0" stroke={L} strokeWidth={3.2} fill="none" strokeLinecap="round" />
          <g transform={`translate(${vira * 5} 0)`}><BocaT expr={expr} boca={boca} /></g>
          {expr === "recua" && <path d="M60 -356 q8 12 0 18 q-8 -6 0 -18 z" fill="#bfdcea" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />}
          {expr === "bravo" && <path d="M50 -370 l9 -9 M57 -363 l11 -3 M45 -377 l2 -11" stroke="#b8432e" strokeWidth={3.6} strokeLinecap="round" />}
        </g>
      </g>
      {naFrente && (objE || objD) ? (
        <g>
          {/* braço que segura: manga atrás do objeto, mão por cima (dedos agarrando a borda) */}
          {objE ? braco(-1, maoE, dedoE, fechaE, "manga") : braco(-1, maoE, dedoE, fechaE)}
          {objD ? braco(1, maoD, dedoD, fechaD, "manga") : braco(1, maoD, dedoD, fechaD)}
          {objs}
          {objE && braco(-1, maoE, dedoE, fechaE, "mao")}
          {objD && braco(1, maoD, dedoD, fechaD, "mao")}
        </g>
      ) : naFrente && bracos}
    </g>
  );
};

// ------------------------------------------------------------------ garra com tesoura
const rotP = ([x, y]: Pt, g: number): Pt => { const r = (g * Math.PI) / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
const ACO = "#d3d9e0", ACO2 = "#9aa5b3", ACO3 = "#f4f7fa";
const PIVO: Pt = [-12, 0];
/** uma metade da tesoura (lâmina de cima + cabo de baixo), no referencial do parafuso */
const MeiaTesoura: React.FC<{ cima: boolean }> = ({ cima }) => (
  <g transform={cima ? undefined : "scale(1 -1)"}>
    {/* cabo + anel */}
    <path d="M6 3 C-14 6 -34 12 -52 20" stroke={L} strokeWidth={17} strokeLinecap="round" fill="none" />
    <path d="M6 3 C-14 6 -34 12 -52 20" stroke={cima ? ACO2 : "#8793a2"} strokeWidth={9} strokeLinecap="round" fill="none" />
    <ellipse cx={-80} cy={28} rx={31} ry={22} fill="none" stroke={L} strokeWidth={19} transform="rotate(-14 -80 28)" />
    <ellipse cx={-80} cy={28} rx={31} ry={22} fill="none" stroke={cima ? ACO2 : "#8793a2"} strokeWidth={11} transform="rotate(-14 -80 28)" />
    <path d="M-104 20 q10 -12 26 -12" stroke={ACO3} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    {/* lâmina */}
    <path d="M-14 4 L176 1 C160 -6 118 -17 64 -21 C30 -23 2 -18 -14 -10 Z" fill={ACO} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M4 -1 L166 -0.5" stroke={ACO3} strokeWidth={3.4} strokeLinecap="round" />
    <path d="M20 -15 C70 -18 120 -12 160 -4" stroke={ACO2} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
/** Garra do Tentador segurando uma tesoura. Origem = ponto de corte (vértice das lâminas); lâminas apontam pra +x; braço vem de -x.
 *  abre 0..1 = tesoura aberta. `braco` = comprimento da manga pra trás (px). */
export const Garra: React.FC<{ abre?: number; braco?: number }> = ({ abre = 0.5, braco = 520 }) => {
  const g = Math.max(0, Math.min(1, abre)) * 17;
  const anelA = rotP([-80, 28], -g), anelB = rotP([-80, -28], g); // A = anel de baixo (dedos), B = de cima (polegar)
  const P = (p: Pt): Pt => [p[0] + PIVO[0], p[1] + PIVO[1]];
  const a = P(anelA), b = P(anelB);
  const palma: Pt = [-168, 4];
  const m = manga([-168 - braco, 70], [-150, 8], 0.08, 1, 40, 34);
  // dedo: do nó (na palma) desce pelo anel e a ponta sai do outro lado, curvada, com unha
  const dedo = (de: Pt, meio: Pt, ponta: Pt) => `M${f1(de[0])} ${f1(de[1])} Q${f1(meio[0] - 6)} ${f1(meio[1] - 14)} ${f1(meio[0])} ${f1(meio[1])} Q${f1(meio[0] + 4)} ${f1(meio[1] + 12)} ${f1(ponta[0])} ${f1(ponta[1])}`;
  const dedos: [Pt, Pt, Pt][] = [
    [[palma[0] + 26, palma[1] + 2], [a[0] + 10, a[1] + 6], [a[0] + 24, a[1] + 34]],
    [[palma[0] + 20, palma[1] + 16], [a[0] - 8, a[1] + 10], [a[0] + 2, a[1] + 40]],
    [[palma[0] + 8, palma[1] + 26], [a[0] - 26, a[1] + 8], [a[0] - 22, a[1] + 38]],
  ];
  const polegar: [Pt, Pt, Pt] = [[palma[0] + 14, palma[1] - 18], [b[0] - 4, b[1] - 2], [b[0] + 14, b[1] - 30]];
  // arcos da frente dos anéis (desenhados por cima dos dedos: o dedo "passa por dentro")
  const arcoA = <g transform={`translate(${PIVO[0]} ${PIVO[1]}) rotate(${-g}) rotate(-14 -80 28)`}><path d="M-111 30 A31 22 0 0 0 -49 30" fill="none" stroke={L} strokeWidth={19} strokeLinecap="round" /><path d="M-111 30 A31 22 0 0 0 -49 30" fill="none" stroke={ACO2} strokeWidth={11} strokeLinecap="round" /></g>;
  const arcoB = <g transform={`translate(${PIVO[0]} ${PIVO[1]}) rotate(${g}) scale(1 -1) rotate(-14 -80 28)`}><path d="M-111 26 A31 22 0 0 0 -49 26" fill="none" stroke={L} strokeWidth={19} strokeLinecap="round" /><path d="M-111 26 A31 22 0 0 0 -49 26" fill="none" stroke="#8793a2" strokeWidth={11} strokeLinecap="round" /></g>;
  const C = TT.mao;
  return (
    <g>
      {/* manga */}
      <path d={m.d} fill={TT.roxo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M${f1(m.punhoA[0])} ${f1(m.punhoA[1])} L${f1(m.punhoB[0])} ${f1(m.punhoB[1])}`} stroke={L} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${f1(m.punhoA[0])} ${f1(m.punhoA[1])} L${f1(m.punhoB[0])} ${f1(m.punhoB[1])}`} stroke={TT.roxo2} strokeWidth={8} strokeLinecap="round" />
      {/* tesoura */}
      <g transform={`translate(${PIVO[0]} ${PIVO[1]})`}>
        <g transform={`rotate(${g})`}><MeiaTesoura cima={false} /></g>
        <g transform={`rotate(${-g})`}><MeiaTesoura cima /></g>
        <circle r={10} fill="#e9edf1" stroke={L} strokeWidth={SW} />
        <path d="M-6 -3 L6 3" stroke={L} strokeWidth={2.6} strokeLinecap="round" />
      </g>
      {/* mão: palma, polegar no anel de cima, dedos longos no de baixo */}
      <g strokeLinecap="round" fill="none">
        {dedos.map(([d0, d1, d2], i) => <path key={`o${i}`} d={dedo(d0, d1, d2)} stroke={L} strokeWidth={26} />)}
        <path d={dedo(...polegar)} stroke={L} strokeWidth={26} />
        <ellipse cx={palma[0]} cy={palma[1]} rx={38} ry={31} fill={C} stroke={L} strokeWidth={SW} transform={`rotate(-12 ${palma[0]} ${palma[1]})`} />
        {dedos.map(([d0, d1, d2], i) => <path key={`f${i}`} d={dedo(d0, d1, d2)} stroke={C} strokeWidth={17} />)}
        <path d={dedo(...polegar)} stroke={C} strokeWidth={17} />
        <path d={`M${palma[0] - 24} ${palma[1] - 4} q12 -12 30 -10 M${palma[0] + 4} ${palma[1] + 4} q6 4 12 2`} stroke={L} strokeWidth={2.4} opacity={0.4} />
        {arcoA}{arcoB}
      </g>
    </g>
  );
};

// ================================================================== CENÁRIO: JERUSALÉM e o PINÁCULO do templo
const hs4 = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const LONGE = "#8a6c58";
const PEDRA = { topo: "#f6ead0", frente: "#ecd9ae", lado: "#d2b884", junta: "#b99a68", ouro: "#e3b150", ouro2: "#c18a33" } as const;

/** casinha vista de cima (cubo de teto chato). Base da frente centrada em (x,y). */
const Casinha: React.FC<{ x: number; y: number; w: number; h: number; d: number; sw: number; ln: string; tom?: number }> = ({ x, y, w, h, d, sw, ln, tom = 0 }) => {
  const dx = d * 0.45, x0 = x - w / 2, x1 = x + w / 2;
  const fr = ["#f1e0b8", "#ecd5a6", "#f4e6c6", "#e8cfa0"][tom % 4];
  return (
    <g strokeLinejoin="round" stroke={ln} strokeWidth={sw}>
      <path d={`M${f1(x1)} ${f1(y)} L${f1(x1)} ${f1(y - h)} L${f1(x1 + dx)} ${f1(y - h - d)} L${f1(x1 + dx)} ${f1(y - d)} Z`} fill="#cfb27e" />
      <path d={`M${f1(x0)} ${f1(y - h)} L${f1(x1)} ${f1(y - h)} L${f1(x1 + dx)} ${f1(y - h - d)} L${f1(x0 + dx)} ${f1(y - h - d)} Z`} fill="#fbf2da" />
      <rect x={x0} y={y - h} width={w} height={h} fill={fr} />
      {w > 14 && <rect x={x - w * 0.12} y={y - h * 0.55} width={w * 0.24} height={h * 0.55} fill="#7a5238" stroke="none" />}
    </g>
  );
};

/** muralha em anel (elipse), metade de trás ou da frente; ameias em cima */
const Anel: React.FC<{ rx: number; ry: number; alt: number; parte: "tras" | "frente"; sw: number; ln: string }> = ({ rx, ry, alt, parte, sw, ln }) => {
  const N = 40, a0 = parte === "tras" ? Math.PI : 0;
  const base: Pt[] = [], topo: Pt[] = [];
  for (let i = 0; i <= N; i++) { const g = a0 + (Math.PI * i) / N; base.push([rx * Math.cos(g), ry * Math.sin(g)]); topo.push([rx * Math.cos(g), ry * Math.sin(g) - alt]); }
  const pt = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
  const d = `M${base.map(pt).join(" L")} L${topo.slice().reverse().map(pt).join(" L")} Z`;
  const top = `M${topo.map(pt).join(" L")}`;
  const torres = [0.12, 0.38, 0.62, 0.88].map((u) => { const g = a0 + Math.PI * u; return [rx * Math.cos(g), ry * Math.sin(g)] as Pt; });
  return (
    <g>
      <path d={d} fill={parte === "tras" ? "#dcc597" : "#ead8b0"} stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
      <path d={top} fill="none" stroke={ln} strokeWidth={sw * 3.6} strokeDasharray="7 7" />
      <path d={top} fill="none" stroke={parte === "tras" ? "#dcc597" : "#ead8b0"} strokeWidth={sw * 1.8} strokeDasharray="7 7" transform="translate(0 1)" />
      {torres.map(([x, y], i) => <Casinha key={i} x={x} y={y + 4} w={34} h={alt + 26} d={22} sw={sw} ln={ln} tom={2} />)}
    </g>
  );
};

/** posição do canto do pináculo dentro de <Jerusalem/> (coordenadas locais, antes do scale) */
export const JER = { pin: [318, -128] as Pt };

/**
 * Jerusalém vista do alto (3/4): morros, muralha em anel com torres, casinhas de teto chato e o TEMPLO branco e dourado
 * sobre a esplanada (lado direito), com o pináculo (canto alto da esplanada) em JER.pin. Centro em (x,y), ≈ 1500 x 900 em s=1.
 * `longe` = linha fina lavada (use quando pequena, lá embaixo). `marca` 0..1 = brilho dourado pulsando no pináculo.
 */
export const Jerusalem: React.FC<{ x: number; y: number; s?: number; longe?: boolean; marca?: number; a?: number }> = ({ x, y, s = 1, longe, marca = 0, a = 0 }) => {
  const ln = longe ? LONGE : L, sw = longe ? 2.6 : 3.2;
  const casas = React.useMemo(() => {
    const out: { x: number; y: number; w: number; h: number; d: number; t: number }[] = [];
    for (let i = 0; i < 150; i++) {
      const g = hs4(i, 1) * Math.PI * 2, r = Math.sqrt(hs4(i, 2)) * 0.92;
      const cx = Math.cos(g) * 560 * r - 40, cy = Math.sin(g) * 250 * r + 40;
      if (cx > 40 && cx < 470 && cy > -190 && cy < 40) continue; // esplanada do templo
      out.push({ x: cx, y: cy, w: 34 + hs4(i, 3) * 30, h: 22 + hs4(i, 4) * 26, d: 16 + hs4(i, 5) * 12, t: i });
    }
    return out.sort((p, q) => p.y - q.y);
  }, []);
  const frente = casas.filter((c) => c.y >= -20), tras = casas.filter((c) => c.y < -20);
  // esplanada do templo: retângulo em 3/4 (frente em y=40, fundo em y=-170), x 60..470
  const E = { x0: 60, x1: 470, yf: 40, yb: -150, h: 96, dx: 70 };
  const topo = `M${E.x0} ${E.yf - E.h} L${E.x1} ${E.yf - E.h} L${E.x1 + E.dx} ${E.yb - E.h} L${E.x0 + E.dx} ${E.yb - E.h} Z`;
  const pk2 = marca * (0.75 + 0.25 * Math.sin(a * 7));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* morros em volta */}
      <Morro2 d="M-900 -120 C-640 -260 -360 -250 -120 -300 C160 -350 460 -300 700 -250 C820 -226 900 -200 980 -180 L980 600 L-900 600 Z" cor="#c9c990" longe />
      <Morro2 d="M-900 120 C-620 40 -400 80 -200 60 C40 30 300 70 560 90 C720 100 860 140 980 170 L980 600 L-900 600 Z" cor="#d8cc98" longe />
      <path d="M560 -240 C620 -100 640 60 600 200 C590 300 640 400 700 600 L780 600 C720 400 690 300 700 200 C730 60 700 -100 640 -240 Z" fill="#a9bb7c" opacity={0.8} />
      {[[640, -120], [690, 40], [650, 190], [720, 330], [-760, 40], [-700, 220], [760, -60]].map(([cx, cy], i) => <Cipreste2 key={i} x={cx} y={cy} s={0.42} longe cor="#8fa774" />)}
      <ellipse cx={-30} cy={60} rx={640} ry={300} fill="#e4d2a4" stroke={ln} strokeWidth={sw} />
      <Anel rx={620} ry={290} alt={34} parte="tras" sw={sw} ln={ln} />
      {tras.map((c, i) => <Casinha key={i} x={c.x} y={c.y} w={c.w} h={c.h} d={c.d} sw={sw} ln={ln} tom={c.t} />)}
      {/* esplanada + templo */}
      <g strokeLinejoin="round" stroke={ln} strokeWidth={sw}>
        <path d={`M${E.x1} ${E.yf} L${E.x1} ${E.yf - E.h} L${E.x1 + E.dx} ${E.yb - E.h} L${E.x1 + E.dx} ${E.yb + 10} Z`} fill={PEDRA.lado} />
        <rect x={E.x0} y={E.yf - E.h} width={E.x1 - E.x0} height={E.h} fill={PEDRA.frente} />
        {[0.33, 0.66].map((u) => <path key={u} d={`M${E.x0} ${E.yf - E.h * u} L${E.x1} ${E.yf - E.h * u}`} strokeWidth={sw * 0.6} opacity={0.5} />)}
        <path d={topo} fill={PEDRA.topo} />
        {/* pórticos (colunatas) no fundo e na direita */}
        <path d={`M${E.x0 + E.dx} ${E.yb - E.h} L${E.x1 + E.dx} ${E.yb - E.h} L${E.x1 + E.dx} ${E.yb - E.h - 30} L${E.x0 + E.dx} ${E.yb - E.h - 30} Z`} fill="#fbf4e2" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${E.x0 + E.dx + 12 + i * 34} ${E.yb - E.h} l0 -26`} strokeWidth={sw * 0.7} />)}
        <path d={`M${E.x0 + E.dx - 4} ${E.yb - E.h - 30} L${E.x1 + E.dx + 4} ${E.yb - E.h - 30}`} stroke={PEDRA.ouro2} strokeWidth={sw * 2} />
        {/* pátio interno */}
        <path d={`M${E.x0 + 100} ${E.yf - E.h - 40} L${E.x1 - 70} ${E.yf - E.h - 40} L${E.x1 - 40} ${E.yb - E.h + 26} L${E.x0 + 130} ${E.yb - E.h + 26} Z`} fill="#fdf7e8" />
        {/* santuário: branco e dourado */}
        <path d="M330 -210 L330 -330 L362 -352 L362 -232 Z" fill="#e8dcc0" />
        <rect x={230} y={-330} width={100} height={120} fill="#fffaf0" />
        <path d="M230 -330 L330 -330 L362 -352 L262 -352 Z" fill={PEDRA.ouro} />
        <rect x={262} y={-300} width={36} height={90} fill={PEDRA.ouro} />
        <path d="M226 -330 L334 -330" stroke={PEDRA.ouro2} strokeWidth={sw * 2.4} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${236 + i * 18} -332 l0 -12`} stroke={PEDRA.ouro2} strokeWidth={sw * 1.2} />)}
        {/* pináculo: torre no canto da esplanada */}
        <path d={`M${E.x1} ${E.yf - E.h} L${E.x1} ${E.yf - E.h - 84} L${E.x1 + 18} ${E.yf - E.h - 96} L${E.x1 + 18} ${E.yf - E.h - 12} Z`} fill={PEDRA.lado} />
        <rect x={E.x1 - 40} y={E.yf - E.h - 84} width={40} height={84} fill="#f6e8c6" />
        <path d={`M${E.x1 - 40} ${E.yf - E.h - 84} L${E.x1} ${E.yf - E.h - 84} L${E.x1 + 18} ${E.yf - E.h - 96} L${E.x1 - 22} ${E.yf - E.h - 96} Z`} fill={PEDRA.ouro} />
      </g>
      {pk2 > 0.01 && (
        <g transform={`translate(${JER.pin[0]} ${JER.pin[1]})`}>
          <circle r={70} fill="#fff1b8" opacity={0.7 * pk2} filter="url(#bri2)" />
          <path d={`M0 ${-40 * pk2} Q4 -4 ${40 * pk2} 0 Q4 4 0 ${40 * pk2} Q-4 4 ${-40 * pk2} 0 Q-4 -4 0 ${-40 * pk2} Z`} fill="#fff7d8" stroke={L} strokeWidth={2.4} />
        </g>
      )}
      {frente.map((c, i) => <Casinha key={i} x={c.x} y={c.y} w={c.w} h={c.h} d={c.d} sw={sw} ln={ln} tom={c.t} />)}
      <Anel rx={620} ry={290} alt={34} parte="frente" sw={sw} ln={ln} />
    </g>
  );
};

/** céu limpo do alto: degradê, sol, nuvens que andam devagar com `a`. Cobre -400..2320 em y. */
export const CeuAlto: React.FC<{ a?: number; sol?: boolean }> = ({ a = 0, sol = true }) => (
  <g>
    <defs>
      <linearGradient id="pinCeu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fc3de" /><stop offset="0.42" stopColor="#c6e1e6" /><stop offset="0.62" stopColor="#f4ecd2" /><stop offset="1" stopColor="#efe2bf" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pinCeu)" />
    <ellipse cx={420} cy={520} rx={620} ry={180} fill="#fff" opacity={0.3} filter="url(#nev2)" />
    {sol && (
      <g>
        <circle cx={880} cy={330} r={200} fill="#fff3c8" opacity={0.55} filter="url(#nev2)" />
        <circle cx={880} cy={330} r={62} fill="#fbe2a0" stroke={L} strokeWidth={5} />
        <path d="M848 312 q18 -28 50 -30" stroke="#fff8e0" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    )}
    <Nuvem2 x={1350 - ((a * 9 + 700) % 1900)} y={560} s={1.25} />
    <Nuvem2 x={-300 + ((a * 6 + 500) % 1800)} y={800} s={0.8} espelha op={0.95} />
  </g>
);

/** onde ficam as coisas na <CenaPinaculo/> (coordenadas 1080x1920, sem câmera) */
export const PIN = { chao: 1356, borda: 772, jesus: [270, 1356] as Pt, tentador: [610, 1356] as Pt, escala: 1.55 } as const;

/** só a torre do pináculo: piso (topo em y≈chao), muro de pedras claras com friso dourado descendo até y 2300, quina em x=borda. */
export const Pinaculo: React.FC<{ borda?: number; chao?: number }> = ({ borda = PIN.borda, chao = PIN.chao }) => {
  const yt = chao - 38, yf = chao + 40, yb = 2400;
  const fr = `M-300 ${yf} L${borda} ${yf} L${borda - 60} ${yb} L-300 ${yb} Z`;
  const lado = `M${borda} ${yf} L${borda + 50} ${yf - 26} L${borda + 26} ${yb} L${borda - 60} ${yb} Z`;
  const fiadas: number[] = [];
  for (let y = yf + 34, h = 64; y < yb; y += h, h = Math.max(20, h * 0.9)) fiadas.push(y);
  const xq = (y: number) => borda - ((y - yf) / (yb - yf)) * 60;
  return (
    <g strokeLinejoin="round">
      {/* muro da frente */}
      <path d={fr} fill={PEDRA.frente} stroke={L} strokeWidth={SW} />
      <clipPath id="pinFr"><path d={fr} /></clipPath>
      <g clipPath="url(#pinFr)" stroke={PEDRA.junta} strokeWidth={3} fill="none" strokeLinecap="round">
        {fiadas.map((y, i) => <path key={i} d={`M-300 ${y} L${f1(xq(y))} ${y}`} />)}
        {fiadas.map((y, i) => {
          const y0 = i ? fiadas[i - 1] : yf + 4, w = Math.max(60, 170 * Math.pow(0.9, i));
          return Array.from({ length: 24 }, (_, k) => { const x = -300 + (k + (i % 2) * 0.5) * w; return x < xq(y) - 10 ? <path key={`${i}-${k}`} d={`M${f1(x)} ${f1(y0)} L${f1(x)} ${f1(y)}`} /> : null; });
        })}
        <path d={`M-300 ${yf + 90} L${borda} ${yf + 90}`} stroke="#fff6e0" strokeWidth={10} opacity={0.35} />
        <path d={`M${borda - 40} ${yf} L${borda - 100} ${yb}`} stroke="#1b1028" strokeWidth={60} opacity={0.06} />
      </g>
      {/* lado da quina (sombra) */}
      <path d={lado} fill={PEDRA.lado} stroke={L} strokeWidth={SW} />
      <clipPath id="pinLd"><path d={lado} /></clipPath>
      <g clipPath="url(#pinLd)" stroke={PEDRA.junta} strokeWidth={2.6}>{fiadas.map((y, i) => <path key={i} d={`M${borda - 80} ${y - 14} L${borda + 60} ${y - 30}`} />)}</g>
      {/* friso dourado */}
      <path d={`M-300 ${yf} L${borda} ${yf} L${borda + 50} ${yf - 26} L${borda + 50} ${yf - 8} L${borda} ${yf + 20} L-300 ${yf + 20} Z`} fill={PEDRA.ouro} stroke={L} strokeWidth={SW} />
      <path d={`M-300 ${yf + 8} L${borda - 6} ${yf + 8}`} stroke="#fbe7a8" strokeWidth={3} opacity={0.8} />
      {/* piso (topo) */}
      <path d={`M-300 ${yt} L${borda + 50} ${yt} L${borda + 50} ${yf - 26} L${borda} ${yf} L-300 ${yf} Z`} fill={PEDRA.topo} stroke={L} strokeWidth={SW} />
      {[-120, 60, 240, 420, 600].map((x, i) => <path key={i} d={`M${x} ${yt + 4} L${x - 14} ${yf - 4}`} stroke={PEDRA.junta} strokeWidth={2.6} opacity={0.7} />)}
      <path d={`M-300 ${chao + 2} L${borda + 20} ${chao + 2}`} stroke={PEDRA.junta} strokeWidth={2.4} opacity={0.5} />
      {/* pedrinhas soltas perto da borda */}
      {[[borda - 70, chao + 22, 0.5], [borda - 30, chao + 30, 0.36], [borda - 140, chao + 28, 0.3]].map(([x, y, s], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-34 0 C-38 -20 -16 -30 2 -26 C24 -30 38 -14 34 0 Z" fill="#d6c4a0" stroke={L} strokeWidth={6} />
      ))}
    </g>
  );
};

/** parapeito + coluna do pórtico (lado esquerdo, atrás dos personagens): diz "templo" e dá escala. */
const Portico: React.FC<{ chao: number }> = ({ chao }) => {
  const yt = chao - 38;
  return (
    <g strokeLinejoin="round" stroke={L} strokeWidth={SW}>
      {/* mureta de trás com ameias */}
      <path d={`M-300 ${yt} L-300 ${yt - 96} ${Array.from({ length: 9 }, (_, i) => { const x = -300 + i * 70; return `L${x} ${yt - 96} L${x} ${yt - 128} L${x + 40} ${yt - 128} L${x + 40} ${yt - 96}`; }).join(" ")} L330 ${yt - 96} L330 ${yt} Z`} fill={PEDRA.frente} />
      <path d={`M-300 ${yt - 50} L330 ${yt - 50}`} stroke={PEDRA.junta} strokeWidth={2.6} />
      <path d={`M330 ${yt - 96} L360 ${yt - 112} L360 ${yt - 10} L330 ${yt}`} fill={PEDRA.lado} />
      {/* colunas */}
      {[-90, 70].map((x) => (
        <g key={x}>
          <rect x={x - 30} y={-300} width={60} height={yt - 96 + 300} fill="#f8eed6" />
          <path d={`M${x - 12} -300 L${x - 12} ${yt - 100} M${x + 10} -300 L${x + 10} ${yt - 100}`} stroke={PEDRA.junta} strokeWidth={2.6} opacity={0.6} />
          <rect x={x - 42} y={yt - 120} width={84} height={24} fill={PEDRA.ouro} />
        </g>
      ))}
    </g>
  );
};

/**
 * Cena completa do alto do pináculo (1080x1920): céu limpo, Jerusalém pequenina lá embaixo (à direita, com névoa), nuvem e pássaros
 * ABAIXO da borda (sensação de altura), pórtico à esquerda e o piso de pedra. Borda/abismo: piso até x=PIN.borda (772), pés em y=PIN.chao (1356); à direita de 772 é o abismo.
 * Personagens: Jesus em PIN.jesus (270,1356), Tentador em PIN.tentador (610,1356, perto da borda), escala ≈ PIN.escala (1.55). Desenhe-os entre `fundo` e `frente` se usar as partes.
 */
export const CenaPinaculo: React.FC<{ a: number; sol?: boolean; children?: React.ReactNode }> = ({ a, sol = true, children }) => (
  <g>
    <CeuAlto a={a} sol={sol} />
    {/* horizonte: Monte das Oliveiras ao longe */}
    <Morro2 d="M-300 1060 C-60 980 220 1000 460 960 C700 920 940 960 1400 1020 L1400 2400 L-300 2400 Z" cor="#cfd6b0" longe />
    <Morro2 d="M-300 1150 C40 1100 380 1130 640 1100 C880 1080 1100 1110 1400 1140 L1400 2400 L-300 2400 Z" cor="#dcd5a8" longe />
    <g opacity={0.95}><Jerusalem x={1010} y={1660} s={0.46} longe /></g>
    <rect x={-300} y={1080} width={1700} height={1400} fill="#eef3f2" opacity={0.36} />
    {(() => { const bx = 1250 - ((a * 45 + 300) % 1600); return <Passaros2 pts={[[bx, 1290, 0.9], [bx + 60, 1320, 0.7], [bx - 40, 1335, 0.6]]} cor="#6b5a4c" />; })()}
    <Nuvem2 x={1350 - ((a * 14 + 400) % 1900)} y={1480} s={0.9} op={0.92} />
    <Portico chao={PIN.chao} />
    <Pinaculo />
    {children}
  </g>
);
