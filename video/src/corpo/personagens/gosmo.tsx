// GOSMO — o muco com bicarbonato. Uma gelatina azul-clara TRANSLÚCIDA em forma de pudim/gota, com bolhinhas subindo
// dentro e pontinhos brancos brilhando (o bicarbonato que apaga o ácido). Calmo, preguiçoso, invencível: vive com cara de
// sono e boceja enquanto o ácido quica nele. Segura um escudo redondo de gelatina com "HCO₃⁻".
// Pés (base do pudim) na origem; altura ≈ 200. `a` = tempo (s) para bolhas/brilhos/balanço.
// Também exporta: MuralhaMuco (a muralha/onda de gelatina da cena do escudo), EscudoMuco, CorpoGel, suaviza (helpers).
import React from "react";
import { C, Expr, FONTE, Mao, Membro, Pt, Risco, Rosto, SombraChao, SW, balanco, curva, piscar, useUid } from "../base";

/* ------------------------------------------------------------------ helpers (do grupo B) */
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
/** Catmull-Rom → Bézier: caminho suave passando pelos pontos (fechado ou aberto). */
export const suaviza = (pts: Pt[], fechado = true, tensao = 1) => {
  const n = pts.length;
  const P = (i: number) => (fechado ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  const segs = fechado ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * tensao, p1[1] + ((p2[1] - p0[1]) / 6) * tensao];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * tensao, p2[1] - ((p3[1] - p1[1]) / 6) * tensao];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return fechado ? d + " Z" : d;
};
/** mistura duas cores hex */
export const misturaCor = (c1: string, c2: string, t: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = h(c1), B = h(c2), k = Math.min(1, Math.max(0, t));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
};
/** estrelinha de 4 pontas (brilho) */
export const Brilhinho: React.FC<{ x: number; y: number; r: number; cor?: string; op?: number; rot?: number }> = ({ x, y, r, cor = "#fff", op = 1, rot = 0 }) => (
  <path transform={`translate(${f1(x)} ${f1(y)}) rotate(${rot})`} opacity={op} fill={cor}
    d={`M0 ${-r} Q${r * 0.18} ${-r * 0.18} ${r} 0 Q${r * 0.18} ${r * 0.18} 0 ${r} Q${-r * 0.18} ${r * 0.18} ${-r} 0 Q${-r * 0.18} ${-r * 0.18} 0 ${-r} Z`} />
);

const PALPEBRA = "#c4ecfb";
const SWD2 = 3.4; // pálpebra do Gosmo (mais clara que o corpo: lê bem sobre a gelatina)

/* ------------------------------------------------------------------ GELATINA (corpo translúcido reutilizável) */
/**
 * Massa de gelatina: corpo translúcido (op), borda interna mais escura, miolo claro, bolhas subindo, bicarbonato
 * piscando, reflexo grande e cáustica clara na base. `caixa` = [x0, y0, x1, y1] para espalhar bolhas/brilhos.
 */
export const CorpoGel: React.FC<{
  d: string; a: number; caixa: [number, number, number, number]; op?: number; seed?: number; nBolhas?: number; nBrilhos?: number;
  reflexo?: React.ReactNode; base?: boolean; sw?: number; luz?: number; borda?: number; children?: React.ReactNode;
}> = ({ d, a, caixa, op = 0.8, seed = 1, nBolhas = 7, nBrilhos = 9, reflexo, base = true, sw = SW, luz = 14, borda = 22, children }) => {
  const id = useUid("gel");
  const [x0, y0, x1, y1] = caixa, W = x1 - x0, H = y1 - y0;
  const bolhas = Array.from({ length: nBolhas }, (_, i) => {
    const vel = 0.16 + ((i * 37 + seed * 11) % 10) / 55;
    const ph = (a * vel + i * 0.618 + seed * 0.37) % 1;
    const bx = x0 + W * (0.12 + ((i * 0.381 + seed * 0.17) % 1) * 0.76) + Math.sin(a * 2.2 + i * 1.7) * W * 0.025;
    return { x: bx, y: y1 - H * 0.08 - ph * H * 0.85, r: (2.5 + ((i * 7) % 5) * 1.6) * Math.min(1, W / 200 + 0.4), op: Math.sin(ph * Math.PI) };
  });
  const brilhos = Array.from({ length: nBrilhos }, (_, i) => {
    const bx = x0 + W * (0.1 + ((i * 0.7548 + seed * 0.29) % 1) * 0.8), by = y0 + H * (0.15 + ((i * 0.5698 + seed * 0.41) % 1) * 0.75);
    const tw = 0.5 + 0.5 * Math.sin(a * (2.4 + (i % 4) * 0.7) + i * 2.1 + seed);
    return { x: bx + Math.sin(a * 0.9 + i) * 3, y: by + Math.cos(a * 0.8 + i * 1.3) * 3, r: (3 + (i % 3) * 1.6) * (0.55 + 0.6 * tw), tw };
  });
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      {/* corpo translúcido: sombra em crescente + cor + borda interna escura (gelatina escurece na borda) */}
      <g opacity={op}>
        <path d={d} fill={C.mucoS} />
        <g clipPath={`url(#${id})`}>
          <path d={d} fill={C.muco} transform={`translate(${-luz * 0.75} ${-luz})`} />
          <path d={d} fill="none" stroke={C.mucoS} strokeWidth={borda} opacity={0.55} />
          <path d={d} fill="none" stroke="#2f88bf" strokeWidth={borda * 0.35} opacity={0.35} />
        </g>
      </g>
      <g clipPath={`url(#${id})`}>
        {/* miolo mais claro (a luz atravessa) */}
        <ellipse cx={x0 + W * 0.42} cy={y0 + H * 0.5} rx={W * 0.3} ry={H * 0.3} fill={C.mucoB} opacity={0.28} />
        {/* cáustica: a base acende */}
        {base && <ellipse cx={x0 + W * 0.52} cy={y1 + H * 0.02} rx={W * 0.36} ry={H * 0.09} fill={C.mucoB} opacity={0.75} />}
        {base && <ellipse cx={x0 + W * 0.5} cy={y1 + H * 0.005} rx={W * 0.22} ry={H * 0.04} fill="#fff" opacity={0.7} />}
        {bolhas.map((b, i) => (
          <g key={i} opacity={0.85 * b.op}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={C.mucoB} fillOpacity={0.35} stroke="#fff" strokeWidth={1.8} />
            <circle cx={b.x - b.r * 0.35} cy={b.y - b.r * 0.35} r={b.r * 0.28} fill="#fff" />
          </g>
        ))}
        {brilhos.map((b, i) => (i % 3 === 0
          ? <circle key={i} cx={b.x} cy={b.y} r={b.r * 0.45} fill="#fff" opacity={0.5 + 0.5 * b.tw} />
          : <Brilhinho key={i} x={b.x} y={b.y} r={b.r} op={0.55 + 0.45 * b.tw} rot={a * 20 + i * 30} />))}
        {children}
        {reflexo}
      </g>
      {sw > 0 && <path d={d} fill="none" stroke={C.linha} strokeWidth={sw} strokeLinejoin="round" />}
    </g>
  );
};

/* ------------------------------------------------------------------ ESCUDO */
/** Escudo redondo de gelatina com "HCO₃⁻". Centro na origem; `r` raio; `rot` inclinação. */
export const EscudoMuco: React.FC<{ r?: number; a?: number; rot?: number; seed?: number; sx?: number }> = ({ r = 68, a = 0, rot = 0, seed = 3, sx = 1 }) => {
  const d = `M${-r} 0 A${r} ${r} 0 1 1 ${r} 0 A${r} ${r} 0 1 1 ${-r} 0 Z`;
  return (
    <g transform={`rotate(${f1(rot)}) scale(${sx} 1)`}>
      <CorpoGel d={d} a={a} caixa={[-r, -r, r, r]} op={0.86} seed={seed} nBolhas={4} nBrilhos={6} base={false} luz={r * 0.16} borda={r * 0.26}
        reflexo={<g>
          <path d={`M${-r * 0.72} ${-r * 0.12} A${r * 0.74} ${r * 0.74} 0 0 1 ${-r * 0.18} ${-r * 0.7}`} fill="none" stroke="#fff" strokeWidth={r * 0.13} strokeLinecap="round" opacity={0.9} />
          <circle cx={-r * 0.02} cy={-r * 0.76} r={r * 0.06} fill="#fff" opacity={0.9} />
          <path d={`M${r * 0.5} ${r * 0.55} A${r * 0.76} ${r * 0.76} 0 0 0 ${r * 0.74} ${r * 0.1}`} fill="none" stroke="#fff" strokeWidth={r * 0.05} strokeLinecap="round" opacity={0.6} />
        </g>} />
      {/* aro interno */}
      <circle r={r * 0.74} fill="none" stroke={C.linha} strokeWidth={SWD2} opacity={0.85} />
      <circle r={r * 0.74 - 4} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.5} strokeDasharray={`${r * 0.6} ${r * 0.25}`} />
      {/* HCO₃⁻ */}
      <text x={-r * 0.03} y={r * 0.15} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.44} fill="#fff" stroke={C.linha} strokeWidth={r * 0.075} paintOrder="stroke" strokeLinejoin="round">
        HCO<tspan fontSize={r * 0.28} dy={r * 0.09}>3</tspan><tspan fontSize={r * 0.3} dy={-r * 0.27}>−</tspan>
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ ROSTO SONOLENTO (pálpebra caída) */
/** olho de bolinha com pálpebra caída RECORTADA dentro do olho (nada de remendo de cor fora dele) */
const OlhoSono: React.FC<{ x: number; r: number; lid: number; olhar: Pt; lado: number }> = ({ x, r, lid, olhar, lado }) => {
  const id = useUid("os");
  const cx = x + olhar[0] * r * 0.2, cy = olhar[1] * r * 0.2;
  return (
    <g>
      <clipPath id={id}><ellipse cx={cx} cy={cy} rx={r * 1.0} ry={r * 1.24} /></clipPath>
      <ellipse cx={cx} cy={cy} rx={r * 0.92} ry={r * 1.15} fill={C.linha} />
      <ellipse cx={cx - r * 0.34} cy={Math.max(cy + r * 0.15, lid + r * 0.45)} rx={r * 0.28} ry={r * 0.22} fill="#fff" />
      <circle cx={cx + r * 0.32} cy={cy + r * 0.62} r={r * 0.13} fill="#fff" opacity={0.9} />
      <g clipPath={`url(#${id})`}>
        <path d={`M${x - r * 1.4} ${-r * 1.6} L${x + r * 1.4} ${-r * 1.6} L${x + r * 1.4} ${lid} Q${x} ${lid + r * 0.4} ${x - r * 1.4} ${lid} Z`} fill={PALPEBRA} />
      </g>
      <path d={`M${x - r * 1.0} ${lid + r * 0.06} Q${x} ${lid + r * 0.44} ${x + r * 1.0} ${lid + r * 0.06}`} fill="none" stroke={C.linha} strokeWidth={r * 0.3} strokeLinecap="round" />
      {/* cílio caído no canto de fora */}
      <path d={`M${x + lado * r * 0.98} ${lid + r * 0.08} l${lado * r * 0.34} ${r * 0.26}`} stroke={C.linha} strokeWidth={r * 0.22} strokeLinecap="round" />
    </g>
  );
};

/** olhos semicerrados com pálpebra clara + boquinha; usado no Gosmo e nos rostos da MuralhaMuco */
export const RostoSono: React.FC<{ tam?: number; dist?: number; pisca?: number; olhar?: Pt; vira?: number; queda?: number; boca?: "o" | "onda" | "sorri" | "nada"; bochecha?: boolean }> = ({
  tam = 14, dist = 2.9, pisca = 0, olhar = [0, 0.3], vira = 0, queda = 0.55, boca = "o", bochecha = true,
}) => {
  const r = tam, dx = r * dist * 0.5, sh = vira * r * 1.4, esq = 1 - Math.abs(vira) * 0.28;
  const xs = [sh - dx * esq, sh + dx * esq];
  const lid = -r * 1.25 + (r * 2.45) * Math.max(queda, pisca); // altura da borda da pálpebra
  return (
    <g>
      {bochecha && xs.map((x, i) => <ellipse key={i} cx={x + (i ? 1 : -1) * r * 0.5} cy={r * 1.55} rx={r * 0.95} ry={r * 0.5} fill={C.rosaBochecha} opacity={0.6} />)}
      {xs.map((x, i) => <OlhoSono key={i} x={x} r={r} lid={lid} olhar={olhar} lado={i ? 1 : -1} />)}
      <g transform={`translate(${sh * 1.15} ${r * 2.05})`}>
        {boca === "o" && <ellipse cx={0} cy={r * 0.1} rx={r * 0.3} ry={r * 0.34} fill={C.bocaDentro} stroke={C.linha} strokeWidth={r * 0.24} />}
        {boca === "onda" && <Risco d={`M${-r * 0.7} ${r * 0.1} q${r * 0.35} ${-r * 0.3} ${r * 0.7} 0 q${r * 0.35} ${r * 0.3} ${r * 0.7} 0`} sw={r * 0.26} />}
        {boca === "sorri" && <Risco d={`M${-r * 0.65} 0 Q0 ${r * 0.5} ${r * 0.65} 0`} sw={r * 0.26} />}
      </g>
    </g>
  );
};

/** Rosto de base sobre corpo TRANSLÚCIDO: as pálpebras de expressão (bravo, triste…) ficam recortadas dentro do olho,
 *  sem remendo de cor por fora. Mesmas props do Rosto. */
const COM_PALP: Expr[] = ["bravo", "determinado", "triste", "maroto", "nojo"];
export const RostoGel: React.FC<React.ComponentProps<typeof Rosto>> = (p) => {
  const idO = useUid("ro"), idF = useUid("rf");
  const expr = p.expr ?? "neutro";
  if (!COM_PALP.includes(expr)) return <Rosto {...p} />;
  const r = p.tam ?? 13, dist = p.dist ?? 2.6, vira = p.vira ?? 0, ol = p.olhar ?? [0, 0];
  const dx = r * dist * 0.5, sh = vira * r * 1.4, esq = 1 - Math.abs(vira) * 0.28;
  const xE = sh - dx * esq * (vira < 0 ? 0.85 : 1), xD = sh + dx * esq * (vira > 0 ? 0.85 : 1);
  const olhos = [xE, xD].map((x, i) => <ellipse key={i} cx={x + ol[0] * r * 0.22} cy={ol[1] * r * 0.2} rx={r * 1.0} ry={r * 1.26} />);
  return (
    <g>
      <clipPath id={idO}>{olhos}</clipPath>
      <mask id={idF}><rect x={-400} y={-400} width={800} height={800} fill="#fff" />{[xE, xD].map((x, i) => <ellipse key={i} cx={x + ol[0] * r * 0.22} cy={ol[1] * r * 0.2} rx={r * 1.0} ry={r * 1.26} fill="#000" />)}</mask>
      <g mask={`url(#${idF})`}><Rosto {...p} pele="none" /></g>
      <g clipPath={`url(#${idO})`}><Rosto {...p} pele={PALPEBRA} corBochecha={null} semBoca /></g>
    </g>
  );
};

/* ------------------------------------------------------------------ GOSMO */
export type GosmoProps = {
  expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; vira?: number; a?: number; seed?: number;
  maoE?: Pt; maoD?: Pt; fechaE?: number; fechaD?: number; dedoD?: boolean; dedoE?: boolean; passo?: number;
  s?: [number, number]; sombra?: boolean;
  escudo?: boolean; /** segura o escudo */ escudoLado?: 1 | -1; /** 1 = mão direita (padrão), −1 = mão esquerda */ escudoPos?: Pt; escudoRot?: number;
  boceja?: number; /** 0…1 bocejo */ ondula?: number | number[]; /** tempo(s) de impacto: balança como gelatina */
  zzz?: boolean; /** "z z z" saindo */ op?: number; /** opacidade do corpo (padrão 0.8) */
};

// contorno base do pudim (sentido horário a partir do meio da base)
const PUDIM: Pt[] = [
  [0, 1], [58, -1], [98, -12], [112, -50], [106, -102], [86, -146], [54, -178], [26, -194], [14, -210], [-2, -200], [-34, -192], [-72, -166], [-100, -124], [-112, -70], [-104, -20], [-58, -1],
];

export const Gosmo: React.FC<GosmoProps> = ({
  expr = "sono", olhar = [0, 0.2], pisca = 0, boca = 0, vira = 0, a = 0, seed = 1, maoE, maoD, fechaE = 0.4, fechaD = 0.4, dedoD, dedoE, passo = 0,
  s = [1, 1], sombra = true, escudo = false, escudoLado = 1, escudoPos, escudoRot = 0, boceja = 0, ondula, zzz = false, op = 0.8,
}) => {
  const evs = ondula === undefined ? [] : Array.isArray(ondula) ? ondula : [ondula];
  // balanço da gelatina: cisalhamento (topo vai e volta) + amassa vertical; idle tem um tremidinho leve
  const J = balanco(a, evs, 1, 2.4, 2.6) + 0.05 * Math.sin(a * 2.3 + seed);
  const Jv = balanco(a, evs.map((e) => e + 0.06), 0.13, 3.1, 3.0) + 0.012 * Math.sin(a * 2.3 + seed + 1.2);
  const B = Math.max(0, Math.min(1, boceja));
  const estica = 1 + B * 0.07;
  const sxv = 1 - Math.abs(vira) * 0.07;
  const deforma = (p: Pt, k = 1): Pt => {
    const h = Math.max(0, -p[1] / 200);
    const x = p[0] * sxv * (1 - Jv * 0.6 * h) * (1 - (estica - 1) * 0.5) + J * 30 * Math.pow(h, 1.4) * k + Math.sin(a * 7 + p[1] * 0.06) * 2.2 * h * Math.min(1, Math.abs(J) * 3) + passo * 6 * h;
    const y = p[1] * (1 + Jv * h) * estica;
    return [x, y];
  };
  const d = suaviza(PUDIM.map((p) => deforma(p)));
  const fc = deforma([vira * 30, -110]); // centro do rosto acompanha
  const oE = deforma([-88, -66]), oD = deforma([88, -66]);
  const escD = escudo && escudoLado === 1, escE = escudo && escudoLado === -1;
  const mE: Pt = maoE ?? (escE ? [-72, -86] : [-118 - B * 14, -28 - B * 130]);
  const mD: Pt = maoD ?? (escD ? [72, -86] : [118 + B * 14, -28 - B * 130]);
  const bE = curva(oE, mE, 0.14, 1), bD = curva(oD, mD, 0.14, -1);
  const ePos: Pt = escudoPos ?? (escE ? [mE[0] - 46, mE[1] - 4] : [mD[0] + 46, mD[1] - 4]);
  const eRot = escudoRot + balanco(a, evs, 9, 2.0, 3) + (escudo ? 3 * Math.sin(a * 1.7) : 0);
  const reflexo = (
    <g>
      {/* reflexo grande de gelatina (janela curva) */}
      <path d={`M${fc[0] - 74 - vira * 10} ${-120 * estica} Q${fc[0] - 70} ${-170 * estica} ${fc[0] - 20} ${-182 * estica}`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.92} />
      <ellipse cx={fc[0] + 8} cy={-184 * estica} rx={7} ry={5} fill="#fff" opacity={0.92} />
      <path d={`M${fc[0] - 90} ${-84} Q${fc[0] - 92} ${-64} ${fc[0] - 84} ${-48}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      {/* reflexo de borda à direita */}
      <path d={`M${fc[0] + 92} ${-60} Q${fc[0] + 98} ${-96} ${fc[0] + 80} ${-130}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45} />
    </g>
  );
  const fechado = pisca;
  // rosto
  let rosto: React.ReactNode;
  if (B > 0.04) {
    const h = 10 + B * 40, w = 18 + B * 18;
    rosto = (
      <g>
        {[-1, 1].map((l) => <Risco key={l} d={`M${l * 20 - 14} ${-2 + B * 2} Q${l * 20} ${8 * B + 4} ${l * 20 + 14} ${-2 + B * 2}`} sw={4.6} />)}
        {[-1, 1].map((l) => <Risco key={"s" + l} d={`M${l * 12} ${-18} Q${l * 22} ${-24 - B * 4} ${l * 32} ${-20}`} sw={3.6} />)}
        {[-1, 1].map((l) => <ellipse key={"b" + l} cx={l * 34} cy={20} rx={12} ry={6.5} fill={C.rosaBochecha} opacity={0.6} />)}
        <g transform={`translate(0 ${24 + h * 0.5})`}>
          <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill={C.bocaDentro} stroke={C.linha} strokeWidth={4.4} />
          <ellipse cx={0} cy={h * 0.28} rx={w * 0.3} ry={h * 0.17} fill={C.lingua} />
          <path d={`M${-w * 0.22} ${-h / 2 + 3} Q0 ${-h / 2 + 8} ${w * 0.22} ${-h / 2 + 3}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.8} />
        </g>
        {B > 0.65 && <path d={`M${30} ${6} q4 8 0 12 q-4 -4 0 -12 Z`} fill="#e9faff" stroke={C.linha} strokeWidth={2.2} opacity={(B - 0.65) / 0.35} />}
      </g>
    );
  } else if (expr === "sono") {
    rosto = <RostoSono tam={14} dist={2.9} pisca={fechado} olhar={olhar} vira={vira * 0.7} boca={boca > 0.05 ? "o" : "onda"} />;
    if (boca > 0.05) rosto = <g><RostoSono tam={14} dist={2.9} pisca={fechado} olhar={olhar} vira={vira * 0.7} boca="o" />
      <g transform={`translate(${vira * 14} ${30})`}><ellipse cx={0} cy={4} rx={8 + boca * 6} ry={4 + boca * 10} fill={C.bocaDentro} stroke={C.linha} strokeWidth={4} /></g></g>;
  } else rosto = <RostoGel expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={14} dist={2.9} vira={vira * 0.7} dentes={false} />;
  return (
    <g transform={`scale(${s[0]} ${s[1]})`}>
      {sombra && <SombraChao rx={108} op={0.2} />}
      {sombra && <ellipse cx={-6} cy={3} rx={70} ry={9} fill={C.mucoB} opacity={0.75} />}
      <CorpoGel d={d} a={a} caixa={[-110, -200 * estica, 110, 0]} op={op} seed={seed} reflexo={reflexo} />
      <g transform={`translate(${f1(fc[0])} ${f1(fc[1])})`}>{rosto}</g>
      {zzz && [0, 1, 2].map((i) => {
        const ph = (a * 0.45 + i / 3) % 1;
        return <text key={i} x={fc[0] + 70 + ph * 60 + Math.sin(ph * 6) * 8} y={-170 - ph * 60} fontFamily={FONTE.titulo} fontSize={22 + ph * 22} fill={C.mucoB} stroke={C.linha} strokeWidth={4} paintOrder="stroke" opacity={Math.sin(ph * Math.PI)}>z</text>;
      })}
      {/* braço esquerdo */}
      <Membro de={oE} ate={mE} larg={13} cor={C.muco} k={0.14} lado={1} sw={SW * 0.85} />
      {escE && <g transform={`translate(${f1(ePos[0])} ${f1(ePos[1])})`}><EscudoMuco r={66} a={a} rot={eRot} seed={seed + 5} /></g>}
      <Mao x={mE[0]} y={mE[1]} ang={escE ? 200 : bE.ang} r={14} cor={C.muco} sombra={C.mucoS} lado={-1} fecha={escE ? 0.9 : fechaE} dedo={dedoE} />
      {/* braço direito + escudo */}
      {escD && <g transform={`translate(${f1(ePos[0])} ${f1(ePos[1])})`}><EscudoMuco r={66} a={a} rot={eRot} seed={seed + 5} /></g>}
      <Membro de={oD} ate={mD} larg={13} cor={C.muco} k={0.14} lado={-1} sw={SW * 0.85} />
      <Mao x={mD[0]} y={mD[1]} ang={escD ? -20 : bD.ang} r={14} cor={C.muco} sombra={C.mucoS} lado={1} fecha={escD ? 0.9 : fechaD} dedo={dedoD} />
    </g>
  );
};

/* ------------------------------------------------------------------ MURALHA DE MUCO */
export type Impacto = { x: number; t: number; y?: number };
/**
 * Muralha/onda de gelatina azul translúcida. Base centrada na origem (x de −w/2 a w/2, chão em y=0, topo em −h).
 * `impactos`: cada {x, t} gera ondulações concêntricas na face + onda correndo na superfície a partir de x no tempo t.
 * `rostos`: n carinhas de sono embutidas (os Gosmos que formaram a muralha).
 */
export const MuralhaMuco: React.FC<{ w?: number; h?: number; a?: number; impactos?: Impacto[]; rostos?: number; seed?: number; op?: number }> = ({
  w = 900, h = 320, a = 0, impactos = [], rostos = 0, seed = 2, op = 0.76,
}) => {
  const passo = 30, n = Math.max(4, Math.round(w / passo));
  const sup = (x: number) => {
    let y = -h + 9 * Math.sin(x * 0.011 + a * 1.5 + seed) + 5 * Math.sin(x * 0.027 - a * 2.1);
    for (const im of impactos) {
      const dt = a - im.t;
      if (dt < 0 || dt > 3) continue;
      const dist = Math.abs(x - im.x), frente = dt * 380, amp = 30 * Math.exp(-1.5 * dt);
      y -= amp * Math.exp(-Math.pow((dist - frente) / 60, 2)) * Math.cos((dist - frente) * 0.05);
      y += amp * 0.9 * Math.exp(-Math.pow(dist / 55, 2)) * Math.exp(-3 * dt) * Math.cos(dt * 14);
    }
    return y;
  };
  const xs = Array.from({ length: n + 1 }, (_, i) => -w / 2 + (w * i) / n);
  const topo: Pt[] = xs.map((x, i) => [x, sup(x) + (i === 0 || i === n ? 44 : i === 1 || i === n - 1 ? 12 : 0)]);
  const dTopo = suaviza(topo, false);
  const d = `M${-w / 2} 0 L${f1(topo[0][0])} ${f1(topo[0][1])}` + dTopo.slice(dTopo.indexOf("C") - 1) + ` L${w / 2} 0 Z`;
  // reflexo: faixa clara seguindo a superfície
  const refl = suaviza(xs.slice(1, Math.ceil(n * 0.62)).map((x) => [x, sup(x) + 26] as Pt), false);
  const refl2 = suaviza(xs.slice(Math.ceil(n * 0.7), n - 1).map((x) => [x, sup(x) + 24] as Pt), false);
  const caixa: [number, number, number, number] = [-w / 2, -h, w / 2, 0];
  const nF = Math.max(0, rostos);
  return (
    <g>
      <ellipse cx={0} cy={4} rx={w * 0.52} ry={18} fill="#3a0d1f" opacity={0.16} />
      <CorpoGel d={d} a={a} caixa={caixa} op={op} seed={seed} nBolhas={Math.round(w / 55)} nBrilhos={Math.round(w / 32)} luz={18} borda={34}
        reflexo={<g>
          {/* fundo mais fundo = mais escuro (camadas, sem degradê) */}
          <path d={`M${-w / 2} ${-h * 0.28} Q0 ${-h * 0.36} ${w / 2} ${-h * 0.26} L${w / 2} 0 L${-w / 2} 0 Z`} fill={C.mucoS} opacity={0.22} />
          <path d={refl} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.85} />
          <path d={refl2} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} strokeDasharray="60 26" />
          {/* faixas de brilho inclinadas */}
          {[0.16, 0.22, 0.64].map((k, i) => (
            <path key={i} d={`M${-w / 2 + w * k} ${-h * 0.85} l${-h * 0.3} ${h * 0.85}`} stroke="#fff" strokeWidth={i === 1 ? 10 : 26} opacity={0.14} />
          ))}
          {/* ondulações concêntricas dos impactos */}
          {impactos.map((im, j) => {
            const dt = a - im.t;
            if (dt < 0 || dt > 1.8) return null;
            const iy = im.y ?? -h * 0.55;
            return (
              <g key={j}>
                {[0, 0.2, 0.4].map((atr, k) => {
                  const t = dt - atr;
                  if (t < 0) return null;
                  const r = 14 + t * 260, o = Math.max(0, 1 - t / 1.3);
                  return (
                    <g key={k} opacity={o}>
                      <ellipse cx={im.x} cy={iy} rx={r} ry={r * 0.82} fill="none" stroke="#fff" strokeWidth={9 * o + 2} />
                      <ellipse cx={im.x} cy={iy} rx={Math.max(1, r - 12)} ry={Math.max(1, (r - 12) * 0.82)} fill="none" stroke={C.mucoS} strokeWidth={6 * o + 1} />
                    </g>
                  );
                })}
                {dt < 0.25 && <circle cx={im.x} cy={iy} r={30 + dt * 120} fill="#fff" opacity={0.7 * (1 - dt / 0.25)} />}
              </g>
            );
          })}
        </g>}>
        {/* rostos de Gosmo embutidos */}
        {Array.from({ length: nF }, (_, i) => {
          const fx = -w / 2 + (w * (i + 0.5)) / nF, fy = -h * 0.42 + Math.sin(i * 2.1) * h * 0.06;
          return <g key={i} transform={`translate(${f1(fx)} ${f1(fy + Math.sin(a * 1.3 + i) * 3)})`}><RostoSono tam={11} dist={2.9} pisca={piscar(a, seed * 7 + i)} boca={i % 2 ? "onda" : "o"} queda={0.5 + (i % 3) * 0.08} /></g>;
        })}
      </CorpoGel>
      {/* lâmina de brilho na crista */}
      <path d={suaviza(xs.slice(2, n - 1).map((x) => [x, sup(x) + 6] as Pt), false)} fill="none" stroke={C.mucoB} strokeWidth={4} opacity={0.9} strokeLinecap="round" />
    </g>
  );
};
