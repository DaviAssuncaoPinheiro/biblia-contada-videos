// Cenários do ep. 18 "Ansiedade é falta de fé? Não." — ESTILO MASCOTE v2, horizontal 1920×1080.
// Linha única #3b2416, cor chapada creme/terrosa, profundidade em camadas (perto = linha cheia, longe = lavado).
// Pré-render em PNG:  cd video && node tools/fundos.mjs Fundos18 ep18   → public/ep18/fundos/<nome>.png  (<F n="nome" />)
//
// LUZ: interiores e chão de exteriores são desenhados nas cores "de dia" e tingidos por feColorMatrix (Tinge).
// O que se vê por janelas e o céu ficam fora do tingimento. Peças vivas (chama, nuvem na lua, poeira, fresta, cobertor)
// estão exportadas no fim e usam as MESMAS coordenadas de tela dos PNG (constantes Q18, P18, C18, ...).
// Ao vivo: precisa de <TintaDefs/> + <Defs2/> no svg raiz (filtros t2, nev2, bri2).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2, Fio } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Arvore2, Ceu2, Cipreste2, Estrelas2, Flores2, Lua2, Massa, Morro2, Muralha2, Nuvem2, Passaros2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { Abajur, CriadoMudo, Janela } from "../../curtos/05-celular-na-cama/cenarios";

type Pt = [number, number];
type Ret = { x: number; y: number; w: number; h: number };
const L = M.linha;
const LONGE = "#8a6c58";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
/** hash determinístico 0..1 */
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const st = (sw = SW, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const poly = (pts: Pt[]) => `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
const estrela = (x: number, y: number, R: number) =>
  `M${f1(x)} ${f1(y - R)} Q${f1(x + R * 0.18)} ${f1(y - R * 0.18)} ${f1(x + R)} ${f1(y)} Q${f1(x + R * 0.18)} ${f1(y + R * 0.18)} ${f1(x)} ${f1(y + R)} Q${f1(x - R * 0.18)} ${f1(y + R * 0.18)} ${f1(x - R)} ${f1(y)} Q${f1(x - R * 0.18)} ${f1(y - R * 0.18)} ${f1(x)} ${f1(y - R)} Z`;

// paleta
const MAD = "#b07a4e", MAD2 = "#8f5c38", MAD3 = "#c99363", MADC = "#d8ac7c";
const LENCOL = "#f8f0e0", LENCOL2 = "#ecdfc8", FRONHA = "#fffaf0";
const OURO = "#e3b150";

// ================================================================== LUZ
type Mat = [number, number, number];
/** matrizes de tingimento (multiplica R, G, B) */
export const TINT18 = {
  noite: [0.52, 0.56, 0.82] as Mat,
  paz: [0.98, 0.84, 0.68] as Mat,
  escuro: [0.4, 0.46, 0.78] as Mat,
  fora: [0.44, 0.5, 0.82] as Mat,
  palacio: [0.58, 0.54, 0.74] as Mat,
  cela: [0.8, 0.74, 0.74] as Mat,
};
const mixM = (a: Mat, b: Mat, k: number): Mat => [0, 1, 2].map((i) => mix(a[i], b[i], c01(k))) as Mat;
/** grupo tingido (feColorMatrix) + tremor de tinta t2 */
const Tinge: React.FC<{ id: string; m: Mat; t2?: boolean; children: React.ReactNode }> = ({ id, m, t2 = true, children }) => {
  const g = t2 ? <g filter="url(#t2)">{children}</g> : <>{children}</>;
  if (m.every((v) => Math.abs(v - 1) < 0.004)) return g;
  return (
    <g>
      <defs>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`${m[0].toFixed(3)} 0 0 0 0  0 ${m[1].toFixed(3)} 0 0 0  0 0 ${m[2].toFixed(3)} 0 0  0 0 0 1 0`} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{g}</g>
    </g>
  );
};
/** brilho redondo (gradiente radial) */
const Brilho: React.FC<{ id: string; x: number; y: number; r: number; corB: string; op?: number; ry?: number }> = ({ id, x, y, r, corB, op = 1, ry }) => (
  <g>
    <defs>
      <radialGradient id={id}><stop offset={0} stopColor={corB} stopOpacity={1} /><stop offset={0.45} stopColor={corB} stopOpacity={0.45} /><stop offset={1} stopColor={corB} stopOpacity={0} /></radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={op} />
  </g>
);
const Tela: React.FC<{ children: React.ReactNode }> = ({ children }) => <g style={{ mixBlendMode: "screen" }}>{children}</g>;
/** feixe de luz (polígono borrado) */
const Feixe: React.FC<{ pts: Pt[]; corF: string; op: number; id: string }> = ({ pts, corF, op, id }) => {
  const ys = pts.map((p) => p[1]);
  return (
    <g>
      <defs><linearGradient id={id} x1={0} y1={Math.min(...ys)} x2={0} y2={Math.max(...ys)} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor={corF} stopOpacity={1} /><stop offset={1} stopColor={corF} stopOpacity={0.15} /></linearGradient></defs>
      <path d={poly(pts)} fill={`url(#${id})`} opacity={op} filter="url(#bri2)" />
    </g>
  );
};
/** escurece o topo/bordas (vinheta suave, só em camadas atrás dos personagens) */
const Topo: React.FC<{ id: string; op?: number; h?: number; corV?: string }> = ({ id, op = 0.35, h = 520, corV = "#141a36" }) => (
  <g>
    <defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={h} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor={corV} stopOpacity={op} /><stop offset={1} stopColor={corV} stopOpacity={0} /></linearGradient></defs>
    <rect x={-40} y={-40} width={2000} height={h + 40} fill={`url(#${id})`} />
  </g>
);

// ================================================================== CHÃO EM PERSPECTIVA
/** Piso visto de frente. Colunas fogem para (vx, vy). tipo: tábua, ladrilho (xadrez) ou pedra (lajes). */
const Piso: React.FC<{ y0: number; vx?: number; vy?: number; corP?: string; cor2?: string; passo?: number; tipo?: "tabua" | "ladrilho" | "pedra"; seed?: number; prof?: number }> = ({
  y0, vx = 960, vy = 300, corP = "#c89a6a", cor2, passo = 96, tipo = "tabua", seed = 1, prof = 9,
}) => {
  const y1 = 1140;
  const X = (xi: number, y: number) => vx + xi * ((y - vy) / (y0 - vy));
  const n = Math.ceil((2600 * (y0 - vy)) / (y1 - vy) / passo) + 2;
  const xs = Array.from({ length: 2 * n + 1 }, (_, i) => (i - n) * passo);
  // linhas de profundidade (fileiras): y_k = vy + (y0-vy)·prof/(prof-k)
  const rows: number[] = [];
  for (let k = 0; k < prof; k++) { const y = vy + ((y0 - vy) * prof) / (prof - k); if (y > y1 + 200) break; rows.push(y); }
  rows.push(y1 + 200);
  if (tipo === "tabua") {
    return (
      <g>
        <rect x={-40} y={y0} width={2000} height={y1 - y0} fill={corP} />
        {xs.slice(0, -1).map((xi, i) => (i % 3 === 1 ? <path key={`t${i}`} d={poly([[X(xi, y0), y0], [X(xi + passo, y0), y0], [X(xi + passo, y1), y1], [X(xi, y1), y1]])} fill="#000" opacity={0.04} /> : null))}
        <path d={xs.map((xi) => `M${f1(X(xi, y0))} ${y0} L${f1(X(xi, y1))} ${y1}`).join(" ")} stroke={L} strokeWidth={2.6} opacity={0.4} />
        <path d={xs.slice(0, -1).map((xi, i) => {
          let s = "";
          for (let j = 0; j < 2; j++) { const y = y0 + 24 + hs(i + seed * 50, j) * (y1 - y0 - 40); s += `M${f1(X(xi, y))} ${f1(y)} L${f1(X(xi + passo, y))} ${f1(y)} `; }
          return s;
        }).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.32} />
        <path d={xs.slice(0, -1).map((xi, i) => { const y = y0 + 40 + hs(i, 7 + seed) * (y1 - y0 - 80), xc = X(xi + passo / 2, y), wd = passo * 0.22 * ((y - vy) / (y0 - vy)); return `M${f1(xc - wd)} ${f1(y)} q${f1(wd)} -7 ${f1(wd * 2)} 0`; }).join(" ")} stroke={L} strokeWidth={2} opacity={0.22} fill="none" />
      </g>
    );
  }
  const quads: React.ReactNode[] = [];
  rows.slice(0, -1).forEach((ya, r) => {
    const yb = rows[r + 1];
    const off = tipo === "pedra" && r % 2 ? passo / 2 : 0;
    xs.slice(0, -1).forEach((xi, c) => {
      const xa = xi + off, xb = xi + off + passo;
      const fill = tipo === "ladrilho" ? ((c + r) % 2 === 0 ? corP : cor2 ?? cor(corP, "#000000", 0.12)) : cor(corP, hs(c, r + seed) > 0.5 ? "#ffffff" : "#5a4030", 0.06 + hs(c + 3, r) * 0.08);
      quads.push(<path key={`${r}-${c}`} d={poly([[X(xa, ya), ya], [X(xb, ya), ya], [X(xb, yb), yb], [X(xa, yb), yb]])} fill={fill} />);
    });
  });
  const linhasV = rows.slice(0, -1).map((ya, r) => {
    const yb = rows[r + 1], off = tipo === "pedra" && r % 2 ? passo / 2 : 0;
    return xs.map((xi) => `M${f1(X(xi + off, ya))} ${f1(ya)} L${f1(X(xi + off, yb))} ${f1(yb)}`).join(" ");
  }).join(" ");
  return (
    <g>
      <rect x={-40} y={y0} width={2000} height={y1 - y0} fill={corP} />
      {quads}
      <path d={linhasV} stroke={L} strokeWidth={2.4} opacity={tipo === "pedra" ? 0.38 : 0.3} />
      <path d={rows.slice(1, -1).map((y) => `M-40 ${f1(y)} L1960 ${f1(y)}`).join(" ")} stroke={L} strokeWidth={2.4} opacity={tipo === "pedra" ? 0.38 : 0.3} />
    </g>
  );
};
/** rodapé */
const Rodape: React.FC<{ y: number; h?: number; corR?: string }> = ({ y, h = 30, corR = "#efe4cc" }) => (
  <g>
    <rect x={-40} y={y - h} width={2000} height={h} fill={corR} {...st()} />
    <path d={`M-40 ${y - h + 9} L1960 ${y - h + 9}`} stroke={L} strokeWidth={2.2} opacity={0.4} />
  </g>
);

// ================================================================== QUARTO DA OVELHA
/** Cama de solteiro vista dos pés. Origem = centro do travesseiro. Ver CAMA18. */
export const CAMA18 = {
  /** borda de cima do cobertor (local); a cabeça deitada fica logo acima, sobre o travesseiro */
  linhaCobertor: 80,
  /** frente do colchão (o cobertor cai daqui até a barra) */
  frenteColchao: 260,
  barra: 352,
  /** pés da cama no chão (local) */
  chao: 414,
  /** meia-largura do colchão no fundo (y −45) e na frente (y 260) */
  meiaFundo: 270, meiaFrente: 330,
} as const;
const hwM = (y: number) => 270 + ((Math.min(y, 260) + 45) / 305) * 60;

const CamaFundo: React.FC = () => (
  <g>
    {/* postes da cabeceira (descem até o chão da parede) */}
    {[-1, 1].map((l) => (
      <g key={l}>
        <rect x={l * 300 - 24} y={-236} width={48} height={388} rx={8} fill={MAD} {...st()} />
        <rect x={l * 300 - 31} y={-246} width={62} height={20} rx={8} fill={MAD3} {...st()} />
        <circle cx={l * 300} cy={-266} r={22} fill={MAD3} {...st()} />
        <Fio d={`M${l * 300 - 9} -210 L${l * 300 - 9} 130 M${l * 300 + 9} -190 q4 40 0 80`} sw={2.2} op={0.3} cor={L} />
      </g>
    ))}
    {/* painel em arco com ripas */}
    <path d="M-276 40 L-276 -150 C-200 -158 -110 -228 0 -228 C110 -228 200 -158 276 -150 L276 40 Z" fill={MAD} {...st()} />
    <path d="M-248 34 L-248 -130 C-178 -138 -98 -198 0 -198 C98 -198 178 -138 248 -130 L248 34 Z" fill={MAD3} {...st(3.4)} />
    {[[-166, -150], [-84, -182], [0, -196], [84, -182], [166, -150]].map(([x, y]) => <path key={x} d={`M${x} ${y + 6} L${x} 34`} stroke={L} strokeWidth={2.8} opacity={0.42} />)}
    {/* lua e estrela entalhadas */}
    <path d="M-8 -186 A22 22 0 1 0 14 -152 A17 17 0 1 1 -8 -186 Z" fill={MADC} {...st(2.6)} />
    <path d={estrela(30, -178, 9)} fill={MADC} {...st(2.2)} />
    {/* colchão + lençol */}
    <path d={poly([[-270, -45], [270, -45], [330, 260], [-330, 260]])} fill={LENCOL} {...st()} />
    <path d={poly([[-330, 260], [330, 260], [334, 334], [-334, 334]])} fill={LENCOL2} {...st()} />
    <Fio d="M-200 120 q30 50 14 120 M180 110 q-24 60 -6 140" sw={2.4} op={0.25} cor={L} />
    {/* travesseiro */}
    <path d="M-124 -44 Q0 -62 124 -44 Q136 0 124 46 Q0 60 -124 46 Q-136 0 -124 -44 Z" fill={FRONHA} {...st()} />
    <path d="M-110 30 Q0 42 110 30" stroke="#c9b8a0" strokeWidth={3} fill="none" strokeDasharray="7 7" />
    {[[-80, -22], [-30, -30], [30, -28], [84, -20], [-56, 4], [56, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#a9bad1" opacity={0.7} />)}
    <Fio d="M-90 -30 q14 10 4 26 M96 -18 q-10 8 -4 20" sw={2.4} op={0.3} cor={L} />
  </g>
);

const QUILT = ["#f2e0bd", "#9fb4d4", "#e9c46a", "#e2a48c", "#a3b98d"];
/** cobertor + estrado (a parte da cama que passa NA FRENTE da ovelha deitada). Origem = centro do travesseiro. */
const CamaFrenteLocal: React.FC<{ id: string; puxa?: number; corpo?: boolean }> = ({ id, puxa = 0, corpo = true }) => {
  const Y0 = CAMA18.linhaCobertor + puxa, Y1 = CAMA18.frenteColchao, YH = CAMA18.barra;
  const hb = (y: number) => hwM(y) + 12;
  const xD = hb(Y1) + 4;
  const onda = (() => {
    const n = 8; let s = "";
    for (let i = 1; i <= n; i++) { const xx = mix(xD, -xD, i / n), xc = mix(xD, -xD, (i - 0.5) / n); s += ` Q${f1(xc)} ${f1(YH + (i % 2 ? 14 : -4))} ${f1(xx)} ${f1(YH)}`; }
    return s;
  })();
  const d = `M${f1(-hb(Y0))} ${Y0} Q0 ${Y0 - 8} ${f1(hb(Y0))} ${Y0} L${f1(hb(Y1))} ${Y1} L${f1(xD)} ${YH}${onda} L${f1(-hb(Y1))} ${Y1} Z`;
  const cols = Array.from({ length: 12 }, (_, i) => -1.1 + i * 0.2);
  const rowsS = [Y0, mix(Y0, Y1, 0.36), mix(Y0, Y1, 0.7), Y1];
  const rowsD = [Y1, (Y1 + YH) / 2, YH + 16];
  const X = (u: number, y: number) => (y <= Y1 ? u * hb(y) : u * (hb(Y1) + 3));
  const quads: React.ReactNode[] = [];
  [rowsS, rowsD].forEach((rows, ri) => rows.slice(0, -1).forEach((y0, r) => cols.slice(0, -1).forEach((u, c) => {
    const y1 = rows[r + 1], u1 = cols[c + 1], rr = r + ri * 3;
    const idx = (c + rr) % 2 === 0 ? 0 : 1 + ((((Math.floor((c - rr) / 2)) % 4) + 4) % 4);
    quads.push(<path key={`${ri}-${r}-${c}`} d={poly([[X(u, y0), y0], [X(u1, y0), y0], [X(u1, y1), y1], [X(u, y1), y1]])} fill={QUILT[idx]} />);
    if (idx === 0) { const yc = (y0 + y1) / 2, xc = X((u + u1) / 2, yc); quads.push(<path key={`s${ri}-${r}-${c}`} d={estrela(xc, yc, 7)} fill="#fff6e4" opacity={0.85} />); }
  })));
  const pontos = [...rowsS.slice(1, -1), ...rowsD.slice(1, -1)].map((y) => `M${f1(X(-1.2, y))} ${f1(y)} L${f1(X(1.2, y))} ${f1(y)}`)
    .concat(cols.map((u) => `M${f1(X(u, Y0))} ${f1(Y0)} L${f1(X(u, Y1))} ${Y1} L${f1(X(u, YH + 16))} ${YH + 16}`));
  return (
    <g>
      <ellipse cx={0} cy={CAMA18.chao} rx={392} ry={20} fill="#2a1d30" opacity={0.22} />
      <rect x={-346} y={330} width={692} height={48} rx={8} fill={MAD} {...st()} />
      <Fio d="M-320 352 q150 -6 300 0 M40 350 q140 6 280 0" sw={2.2} op={0.3} cor={L} />
      <path d={`M-342 376 L-336 ${CAMA18.chao} L-306 ${CAMA18.chao} L-302 376 Z M342 376 L336 ${CAMA18.chao} L306 ${CAMA18.chao} L302 376 Z`} fill={MAD2} {...st()} />
      <clipPath id={`${id}cb`}><path d={d} /></clipPath>
      <g clipPath={`url(#${id}cb)`}>
        {quads}
        <path d={pontos.join(" ")} stroke="#fff6e4" strokeWidth={2.6} strokeDasharray="8 7" opacity={0.6} fill="none" />
        {/* sombra do caimento */}
        <rect x={-500} y={Y1} width={1000} height={140} fill="#4a3a5a" opacity={0.16} />
        {/* volume do corpo debaixo do cobertor */}
        {corpo && <path d={`M-150 ${Y0 + 24} C-176 ${Y0 + 70} -168 ${Y1 - 50} -140 ${Y1 - 4} L-400 ${Y1} L-400 ${Y0} Z M150 ${Y0 + 24} C176 ${Y0 + 70} 168 ${Y1 - 50} 140 ${Y1 - 4} L400 ${Y1} L400 ${Y0} Z`} fill="#3a2a4a" opacity={0.1} />}
        {corpo && <Fio d={`M-150 ${Y0 + 24} C-176 ${Y0 + 70} -168 ${Y1 - 50} -140 ${Y1 - 4} M150 ${Y0 + 24} C176 ${Y0 + 70} 168 ${Y1 - 50} 140 ${Y1 - 4} M-60 ${Y1 - 16} q30 14 60 0 q30 14 60 0`} sw={2.8} op={0.32} cor={L} />}
        {!corpo && <Fio d={`M-160 ${Y0 + 50} q40 60 20 130 M120 ${Y0 + 40} q-20 70 6 140`} sw={2.6} op={0.25} cor={L} />}
        {/* dobra de lençol por cima */}
        <path d={poly([[-hb(Y0) - 6, Y0 - 10], [hb(Y0) + 6, Y0 - 10], [hb(Y0 + 28) + 2, Y0 + 28], [-hb(Y0 + 28) - 2, Y0 + 28]])} fill={LENCOL} />
        <path d={`M${f1(-hb(Y0 + 28))} ${Y0 + 28} L${f1(hb(Y0 + 28))} ${Y0 + 28}`} stroke={L} strokeWidth={3} />
        <path d={`M${f1(-hb(Y0 + 15) + 12)} ${Y0 + 15} L${f1(hb(Y0 + 15) - 12)} ${Y0 + 15}`} stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="7 7" />
      </g>
      <path d={d} fill="none" {...st()} />
    </g>
  );
};

/** quadrinho de paisagem com ovelhinha (pendurado na parede). Origem = centro. */
const QuadroPaisagem: React.FC<{ id: string; w?: number; h?: number }> = ({ id, w = 230, h = 168 }) => {
  const x0 = -w / 2, y0 = -h / 2, b = 16;
  return (
    <g>
      <path d={`M${-w * 0.26} ${y0 + 4} L0 ${y0 - 40} L${w * 0.26} ${y0 + 4}`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.7} />
      <circle cx={0} cy={y0 - 40} r={5} fill="#9a8a7a" stroke={L} strokeWidth={2} />
      <rect x={x0} y={y0} width={w} height={h} rx={9} fill="#c08a4e" {...st()} />
      <clipPath id={`${id}f`}><rect x={x0 + b} y={y0 + b} width={w - 2 * b} height={h - 2 * b} rx={3} /></clipPath>
      <g clipPath={`url(#${id}f)`}>
        <rect x={x0} y={y0} width={w} height={h} fill="#cfe3ea" />
        <circle cx={w * 0.22} cy={-h * 0.14} r={16} fill="#fbe2a0" stroke={L} strokeWidth={2.4} />
        <path d={`M${x0} ${h * 0.06} Q${-w * 0.2} ${-h * 0.14} ${w * 0.05} ${h * 0.04} Q${w * 0.3} ${-h * 0.1} ${-x0} ${h * 0.08} L${-x0} ${-y0} L${x0} ${-y0} Z`} fill="#bcd39a" stroke={L} strokeWidth={2.4} />
        <path d={`M${x0} ${h * 0.26} Q0 ${h * 0.12} ${-x0} ${h * 0.24} L${-x0} ${-y0} L${x0} ${-y0} Z`} fill="#a6c478" stroke={L} strokeWidth={2.4} />
        <ellipse cx={-w * 0.12} cy={h * 0.17} rx={16} ry={11} fill="#fffaf0" stroke={L} strokeWidth={2.2} />
        <circle cx={-w * 0.12 - 14} cy={h * 0.13} r={6} fill="#fffaf0" stroke={L} strokeWidth={2} />
        <path d={`M${w * 0.28} ${h * 0.18} L${w * 0.28} ${h * 0.02}`} stroke={L} strokeWidth={3} /><circle cx={w * 0.28} cy={-h * 0.02} r={13} fill="#8fb06c" stroke={L} strokeWidth={2.4} />
      </g>
      <rect x={x0 + b} y={y0 + b} width={w - 2 * b} height={h - 2 * b} rx={3} fill="none" {...st(3)} />
    </g>
  );
};

/** porta de quarto (batente + folha almofadada + maçaneta à esquerda) */
const PortaQuarto: React.FC<{ p: Ret; corP?: string }> = ({ p, corP = MAD3 }) => {
  const { x, y, w, h } = p, b = 22;
  return (
    <g>
      <path d={`M${x - b} ${y + h} L${x - b} ${y - b} L${x + w + b} ${y - b} L${x + w + b} ${y + h} L${x + w} ${y + h} L${x + w} ${y} L${x} ${y} L${x} ${y + h} Z`} fill="#efe4cc" {...st()} />
      <rect x={x} y={y} width={w} height={h} fill={corP} {...st()} />
      {[[0.12, 0.07, 0.36], [0.12, 0.52, 0.4]].map(([px, py, ph], i) => (
        <g key={i}>
          <rect x={x + w * px} y={y + h * py} width={w * 0.76} height={h * ph} rx={6} fill={cor(corP, "#ffffff", 0.12)} {...st(3)} />
          <rect x={x + w * px + 12} y={y + h * py + 12} width={w * 0.76 - 24} height={h * ph - 24} rx={4} fill="none" stroke={L} strokeWidth={2.2} opacity={0.35} />
        </g>
      ))}
      <Fio d={`M${x + w * 0.5} ${y + h * 0.1} q6 40 0 80 M${x + w * 0.3} ${y + h * 0.6} q-6 30 0 60`} sw={2} op={0.25} cor={L} />
      <circle cx={x + 30} cy={y + h * 0.5} r={11} fill="#d9b25a" {...st(3)} />
      <path d={`M${x + 30} ${y + h * 0.5 + 18} l0 12`} stroke={L} strokeWidth={3} strokeLinecap="round" />
      {[0.15, 0.82].map((k) => <rect key={k} x={x + w - 6} y={y + h * k} width={12} height={30} rx={3} fill="#c9a55a" {...st(2.4)} />)}
    </g>
  );
};

/** estante baixa com livros e planta (embaixo da janela) */
const Estante: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 340 }) => {
  const h = 116, yt = y - h;
  const livros = (y0: number, x0: number, x1: number, sd: number) => {
    const out: React.ReactNode[] = []; let xx = x0, i = 0;
    while (xx < x1 - 20) { const lw = 18 + hs(i, sd) * 12, lh = 30 + hs(i, sd + 1) * 14; out.push(<rect key={i} x={xx} y={y0 - lh} width={lw} height={lh} rx={3} fill={["#8fa3c0", "#c97b63", "#e2b65a", "#9db48a", "#b59ac9", "#e2a48c"][Math.floor(hs(i, sd + 2) * 6)]} {...st(2.6)} />); xx += lw + 2; i++; if (hs(i, sd + 3) > 0.8) xx += 26; }
    return out;
  };
  return (
    <g>
      <rect x={x} y={yt} width={w} height={h} rx={6} fill={MAD} {...st()} />
      <rect x={x + 12} y={yt + 22} width={w - 24} height={40} fill="#6e4630" {...st(3)} />
      <rect x={x + 12} y={yt + 68} width={w - 24} height={40} fill="#6e4630" {...st(3)} />
      {livros(yt + 62, x + 20, x + w - 20, 3)}
      {livros(yt + 108, x + 20, x + w - 60, 9)}
      <rect x={x - 10} y={yt - 4} width={w + 20} height={22} rx={7} fill={MAD3} {...st()} />
      {/* em cima: livros deitados, potinho e planta pendente */}
      <rect x={x + 30} y={yt - 22} width={90} height={18} rx={3} fill="#c97b63" {...st(2.6)} />
      <rect x={x + 38} y={yt - 38} width={76} height={16} rx={3} fill="#8fa3c0" {...st(2.6)} />
      <path d={`M${x + 160} ${yt - 4} L${x + 156} ${yt - 40} L${x + 186} ${yt - 40} L${x + 182} ${yt - 4} Z`} fill="#f3e2bd" {...st(2.6)} />
      <circle cx={x + 171} cy={yt - 48} r={9} fill="#f2c14e" stroke={L} strokeWidth={2.2} />
      <g transform={`translate(${x + w - 60} ${yt - 4})`}>
        <path d="M-26 0 L-22 -34 L22 -34 L26 0 Z" fill="#d98a62" {...st(3)} />
        <path d="M-28 -34 L28 -34" stroke={L} strokeWidth={6} strokeLinecap="round" />
        {[[-22, 70], [-6, 100], [14, 60], [26, 90]].map(([dx, len], i) => <path key={i} d={`M${dx * 0.4} -34 C${dx} -10 ${dx * 1.3} ${len * 0.5} ${dx * 1.1} ${len}`} stroke="#5f7a45" strokeWidth={3} fill="none" />)}
        {[[-22, 70], [-6, 100], [14, 60], [26, 90]].flatMap(([dx, len], i) => [0.3, 0.62, 0.95].map((t, j) => (
          <ellipse key={`${i}-${j}`} cx={dx * (0.5 + 0.7 * t)} cy={-34 + (len + 34) * t} rx={10} ry={7} fill={j % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.2} transform={`rotate(${(i % 2 ? 30 : -30) + j * 10} ${dx * (0.5 + 0.7 * t)} ${-34 + (len + 34) * t})`} />
        )))}
        {[-18, -4, 10, 22].map((dx, i) => <ellipse key={i} cx={dx} cy={-50 - (i % 2) * 8} rx={11} ry={16} fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={2.4} transform={`rotate(${dx * 1.4} ${dx} ${-50 - (i % 2) * 8})`} />)}
      </g>
    </g>
  );
};

/** tapete oval de retalhos */
const TapeteOval: React.FC<{ x: number; y: number; rx?: number; ry?: number }> = ({ x, y, rx = 250, ry = 62 }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={rx + 6} ry={ry + 4} fill="#2a1d30" opacity={0.12} />
    {["#c97b63", "#f2e3c2", "#7d9c9a", "#e9c46a", "#f2e3c2", "#c97b63"].map((c, i) => (
      <ellipse key={i} cx={x} cy={y} rx={rx * (1 - i * 0.15)} ry={ry * (1 - i * 0.15)} fill={c} {...st(i === 0 ? SW : 2.4)} />
    ))}
  </g>
);
const Chinelos: React.FC<{ x: number; y: number; c?: string; r?: number }> = ({ x, y, c = "#8fa3c0", r = -8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {[-24, 24].map((dx) => (
      <g key={dx}>
        <ellipse cx={dx} cy={0} rx={19} ry={36} fill={c} {...st(3)} />
        <path d={`M${dx - 18} -4 Q${dx} -26 ${dx + 18} -4 L${dx + 19} 8 Q${dx} -8 ${dx - 19} 8 Z`} fill={cor(c, "#ffffff", 0.45)} {...st(2.4)} />
      </g>
    ))}
  </g>
);

/** relógio digital de cabeceira. Origem = centro da base (apoiado no tampo). */
const SEG: Record<string, string> = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg" };
const digito = (ch: string, x: number, y: number, s: number) => {
  const P: Record<string, [number, number, number, number]> = { a: [2, 0, 16, 0], b: [18, 2, 18, 16], c: [18, 20, 18, 34], d: [2, 36, 16, 36], e: [0, 20, 0, 34], f: [0, 2, 0, 16], g: [2, 18, 16, 18] };
  return (SEG[ch] ?? "").split("").map((k) => { const [a, b, c, d] = P[k]; const sk = (yy: number) => -yy * 0.12; return `M${f1(x + (a + sk(b)) * s)} ${f1(y + b * s)} L${f1(x + (c + sk(d)) * s)} ${f1(y + d * s)}`; }).join(" ");
};
export const RelogioCriado: React.FC<{ hora?: string; brilho?: number }> = ({ hora = "03:12", brilho = 1 }) => {
  const s = 0.86, dig = hora.replace(":", "");
  const xs = [-48, -24, 6, 30];
  const segs = dig.split("").map((c, i) => digito(c, xs[i], -50, s)).join(" ");
  return (
    <g>
      <path d="M-62 0 L-58 -66 Q-58 -74 -50 -74 L50 -74 Q58 -74 58 -66 L62 0 Z" fill="#5a4a5e" {...st()} />
      <rect x={-52} y={-64} width={104} height={50} rx={7} fill="#1d1a26" {...st(3)} />
      <g style={{ mixBlendMode: "screen" }}><ellipse cx={0} cy={-40} rx={90} ry={50} fill="#ff6a4a" opacity={0.25 * brilho} filter="url(#bri2)" /></g>
      <path d={segs} stroke="#ff7a52" strokeWidth={4.6} strokeLinecap="round" fill="none" opacity={brilho} />
      <circle cx={1} cy={-44} r={2.6} fill="#ff7a52" opacity={brilho} /><circle cx={-1} cy={-31} r={2.6} fill="#ff7a52" opacity={brilho} />
      <rect x={-44} y={-6} width={14} height={8} rx={2} fill="#3b2f40" /><rect x={30} y={-6} width={14} height={8} rx={2} fill="#3b2f40" />
    </g>
  );
};

type LayQ = { cx: number; cy: number; parede: number; jan: Ret; criadoX: number; porta?: Ret; quadro?: Pt; estante?: Pt; tapete?: Pt; chinelos?: Pt };
/** Coordenadas de TELA do quarto da ovelha (quartoMadrugada / quartoMadrugadaPaz). */
export const Q18 = {
  cx: 800, cy: 590, parede: 740,
  /** origem da cama = centro do travesseiro */
  cama: [800, 590] as Pt,
  /** borda de cima do cobertor: pescoço/queixo da ovelha deitada (use a CabecaDeitada com origem aqui) */
  linhaCobertor: 670,
  colchao: { fundo: 545, frente: 850, barra: 942 },
  chaoCama: 1004,
  jan: { x: 110, y: 170, w: 290, h: 330 },
  criadoX: 1290, topoCriado: 490,
  /** centro da base do relógio digital (03:12) no tampo do criado-mudo */
  relogio: [1235, 490] as Pt,
  abajur: [1352, 490] as Pt,
  porta: { x: 1570, y: 250, w: 262, h: 490 },
  /** pés da sentinela de luz, de guarda na frente da porta */
  sentinela: [1700, 800] as Pt,
  /** chão livre para a ovelha de joelhos ao lado da cama (pés/joelhos) */
  ajoelhar: [1300, 930] as Pt,
  quadro: [800, 212] as Pt,
  estante: [90, 740] as Pt,
  tapete: [1330, 905] as Pt,
  chinelos: [1505, 958] as Pt,
} as const;
/** noiteQuarto: quarto escuro centrado (para a metade "de madrugada" da tela dividida) */
export const QN18 = {
  cx: 960, cy: 610, parede: 760,
  cama: [960, 610] as Pt,
  linhaCobertor: 690,
  chaoCama: 1024,
  jan: { x: 820, y: 104, w: 280, h: 270 },
  criadoX: 1360, topoCriado: 510,
  relogio: [1305, 510] as Pt,
  abajur: [1422, 510] as Pt,
  quadro: [560, 380] as Pt,
} as const;

const Quarto: React.FC<{ id: string; lay: LayQ; m: Mat; paz?: boolean; escuro?: boolean }> = ({ id, lay, m, paz, escuro }) => {
  const J = lay.jan;
  const topoCriado = lay.parede - 250;
  const corFeixe = paz ? "#ffcf6a" : "#9fb4ff";
  return (
    <g>
      {/* parede (papel de parede de estrelinhas) */}
      <Tinge id={`${id}T1`} m={m}>
        <defs>
          <pattern id={`${id}pp`} width={120} height={140} patternUnits="userSpaceOnUse">
            <path d={estrela(30, 34, 10)} fill="#eef2f8" opacity={0.75} />
            <path d={estrela(90, 104, 7)} fill="#eef2f8" opacity={0.6} />
            <circle cx={90} cy={34} r={3} fill="#eef2f8" opacity={0.6} />
            <circle cx={30} cy={104} r={3} fill="#eef2f8" opacity={0.6} />
          </pattern>
        </defs>
        <rect x={-40} y={-40} width={2000} height={lay.parede + 40} fill="#c6cbd8" />
        <rect x={-40} y={-40} width={2000} height={lay.parede + 40} fill={`url(#${id}pp)`} />
        <rect x={-40} y={-10} width={2000} height={34} fill="#efe4cc" {...st()} />
        <rect x={-40} y={24} width={2000} height={40} fill="#3a3550" opacity={0.08} />
      </Tinge>
      <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={0} id={`${id}J`} parte="ceu" />
      <Tinge id={`${id}T2`} m={m}>
        <Janela x={J.x} y={J.y} w={J.w} h={J.h} k={0} id={`${id}J`} parte="moldura" corCortina="#8fa3c0" />
        {lay.quadro && <g transform={`translate(${lay.quadro[0]} ${lay.quadro[1]})`}><QuadroPaisagem id={`${id}Q`} /></g>}
        {lay.porta && <PortaQuarto p={lay.porta} />}
        <Piso y0={lay.parede} vx={lay.cx} vy={300} />
        <Rodape y={lay.parede} />
        {lay.estante && <Estante x={lay.estante[0]} y={lay.estante[1]} />}
        {lay.tapete && <TapeteOval x={lay.tapete[0]} y={lay.tapete[1]} />}
        {lay.chinelos && <Chinelos x={lay.chinelos[0]} y={lay.chinelos[1]} />}
        <g transform={`translate(${lay.criadoX} ${lay.parede})`}><CriadoMudo w={220} h={250} /></g>
        <g transform={`translate(${lay.criadoX + 62} ${topoCriado})`}><Abajur parte="objeto" corBase="#6f9c97" /></g>
      </Tinge>
      {/* luz da janela (no chão e na parede, por baixo da cama) */}
      <Tela>
        <Feixe id={`${id}fx`} pts={[[J.x, J.y], [J.x + J.w, J.y], [J.x + J.w + 560, 1100], [J.x + 160, 1100]]} corF={corFeixe} op={escuro ? 0.12 : paz ? 0.3 : 0.2} />
        <Brilho id={`${id}lu`} x={J.x + J.w * 0.6} y={J.y + J.h * 0.4} r={300} corB={paz ? "#ffd98a" : "#c9d6ff"} op={paz ? 0.45 : 0.3} />
      </Tela>
      {!paz && <Topo id={`${id}tp`} op={escuro ? 0.45 : 0.3} />}
      {paz && (
        <g>
          <g transform={`translate(${lay.criadoX + 62} ${topoCriado})`} filter="url(#t2)"><Abajur parte="luz" aceso={0.8} id={`${id}ab`} /></g>
          <Tela>
            <Brilho id={`${id}g1`} x={lay.porta ? lay.porta.x + lay.porta.w / 2 : 1600} y={560} r={420} corB="#ffd98a" op={0.4} />
            <Brilho id={`${id}g2`} x={960} y={520} r={900} ry={600} corB="#ffcf80" op={0.16} />
          </Tela>
        </g>
      )}
      {/* cama inteira (arrumada); a CamaFrente ao vivo repete o cobertor por cima da ovelha */}
      <Tinge id={`${id}T3`} m={m}>
        <g transform={`translate(${lay.cx} ${lay.cy})`}>
          <CamaFundo />
          <CamaFrenteLocal id={`${id}C`} corpo={false} />
        </g>
      </Tinge>
      <g transform={`translate(${lay.criadoX - 55} ${topoCriado})`} filter="url(#t2)"><RelogioCriado brilho={paz ? 0.75 : 1} /></g>
    </g>
  );
};

// ================================================================== PALÁCIO (Davi à noite)
export const P18 = {
  parede: 820,
  /** almofada onde Davi senta (centro da base) */
  almofada: [800, 918] as Pt,
  mesa: { x0: 990, x1: 1330, topo: 752 },
  /** lamparina de barro (base) e ponta do pavio (onde vai a ChamaLamparina) */
  lamparina: [1262, 752] as Pt,
  chama: [1262, 723] as Pt,
  janela: { x: 1370, y: 140, w: 300, h: 460 },
  harpa: [540, 872] as Pt,
  lua: [1590, 250] as Pt,
} as const;
const LamparinaBarro: React.FC = () => (
  <g>
    <path d="M-45 -21 C-45 -30 -15 -30 0 -27 C15 -30 33 -30 42 -24 C60 -36 75 -21 60 -9 C51 -3 42 -6 39 -12 C33 0 -33 3 -45 -21 Z" fill={M.faixa} {...st()} />
    <path d="M-30 0 L24 0" stroke={L} strokeWidth={SW} strokeLinecap="round" />
    <path d="M-30 -18 q16 6 34 2" stroke="#fff" strokeWidth={3} fill="none" opacity={0.3} />
    <path d="M0 -27 L0 -31" stroke="#2a1b15" strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Rolo: React.FC<{ x: number; y: number; w?: number; r?: number; c?: string }> = ({ x, y, w = 110, r = 13, c = "#f4e1b9" }) => (
  <g>
    <rect x={x - w / 2} y={y - 2 * r} width={w} height={2 * r} rx={r} fill={c} {...st(3.4)} />
    <ellipse cx={x + w / 2 - r * 0.6} cy={y - r} rx={r * 0.5} ry={r} fill={cor(c, "#000", 0.15)} {...st(2.6)} />
    <path d={`M${x - w / 2 + 14} ${y - r - 4} L${x + w / 2 - 26} ${y - r - 4}`} stroke={L} strokeWidth={2} opacity={0.35} />
    <rect x={x - 6} y={y - 2 * r - 1} width={10} height={2 * r + 2} fill="#c2513a" {...st(2.2)} />
  </g>
);
const Tapecaria: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const cx = x + w / 2, cy = y + h * 0.46;
  return (
    <g>
      <path d={`M${x - 26} ${y - 6} L${x + w + 26} ${y - 6}`} stroke={L} strokeWidth={13} strokeLinecap="round" />
      <path d={`M${x - 26} ${y - 6} L${x + w + 26} ${y - 6}`} stroke="#c9a55a" strokeWidth={6} strokeLinecap="round" />
      <rect x={x} y={y} width={w} height={h} fill="#b2493a" {...st()} />
      <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} fill="none" stroke={OURO} strokeWidth={8} />
      <rect x={x + 34} y={y + 34} width={w - 68} height={h - 68} fill="#3e5878" {...st(3)} />
      <path d={Array.from({ length: Math.floor((w - 40) / 26) }, (_, i) => `M${x + 22 + i * 26} ${y + h - 10} l8 12 l8 -12`).join(" ")} stroke={OURO} strokeWidth={3} fill="none" />
      <path d={`M${cx} ${cy - 120} L${cx + 82} ${cy} L${cx} ${cy + 120} L${cx - 82} ${cy} Z`} fill="#b2493a" {...st(3)} />
      <path d={`M${cx} ${cy - 84} L${cx + 56} ${cy} L${cx} ${cy + 84} L${cx - 56} ${cy} Z`} fill={OURO} {...st(2.6)} />
      <path d={estrela(cx, cy, 30)} fill="#fff1c8" {...st(2.4)} />
      {[-1, 1].flatMap((l) => [-1, 1].map((k) => <path key={`${l}${k}`} d={estrela(cx + l * (w / 2 - 66), cy + k * (h / 2 - 90), 13)} fill={OURO} {...st(2)} />))}
      {Array.from({ length: Math.floor(w / 16) }, (_, i) => <path key={i} d={`M${x + 8 + i * 16} ${y + h} l0 22`} stroke={OURO} strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};
const Harpa: React.FC = () => (
  <g>
    <path d="M-58 0 C-70 -40 -60 -86 -40 -98 L48 -98 C66 -86 70 -40 58 0 Z" fill="#c98a4b" {...st()} />
    <ellipse cx={0} cy={-52} rx={16} ry={18} fill="#6b4329" {...st(3)} />
    <path d="M-44 -94 C-70 -150 -84 -220 -60 -290 C-50 -306 -34 -302 -36 -286 C-52 -230 -40 -160 -24 -98" fill="#d9a05e" {...st()} />
    <path d="M44 -94 C60 -150 70 -210 56 -270 C52 -286 66 -294 74 -280 C88 -214 76 -150 30 -98" fill="#d9a05e" {...st()} />
    <path d="M-56 -270 C-20 -262 30 -262 62 -256" stroke={L} strokeWidth={16} strokeLinecap="round" fill="none" />
    <path d="M-56 -270 C-20 -262 30 -262 62 -256" stroke="#c98a4b" strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M-30 -262 L-22 -96 M-14 -261 L-8 -96 M2 -261 L6 -96 M18 -260 L20 -96 M34 -259 L32 -96" stroke="#f6e8c6" strokeWidth={2.4} />
    <path d="M-30 -262 L-22 -96 M-14 -261 L-8 -96 M2 -261 L6 -96 M18 -260 L20 -96 M34 -259 L32 -96" stroke={L} strokeWidth={1} opacity={0.5} />
    <path d="M-40 -30 L40 -30" stroke={L} strokeWidth={6} strokeLinecap="round" /><path d="M-40 -30 L40 -30" stroke={OURO} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);
const VistaJerusalem: React.FC<{ id: string; v: Ret; lua: Pt }> = ({ id, v, lua }) => {
  const casas: [number, number, number, number][] = [];
  for (let i = 0; i < 13; i++) casas.push([v.x - 20 + i * 28 + hs(i, 2) * 10, v.y + v.h - 70 - hs(i, 3) * 70 + (i % 3) * 18, 30 + hs(i, 4) * 24, 30 + hs(i, 5) * 40]);
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><path d={`M${v.x} ${v.y + v.h} L${v.x} ${v.y + v.w / 2} A${v.w / 2} ${v.w / 2} 0 0 1 ${v.x + v.w} ${v.y + v.w / 2} L${v.x + v.w} ${v.y + v.h} Z`} /></clipPath>
        <linearGradient id={`${id}n`} x1={0} y1={v.y} x2={0} y2={v.y + v.h} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#141b38" /><stop offset={0.7} stopColor="#34407a" /><stop offset={1} stopColor="#56619a" /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={v.x} y={v.y} width={v.w} height={v.h} fill={`url(#${id}n)`} />
        {Array.from({ length: 18 }, (_, i) => { const sx = v.x + hs(i, 1) * v.w, sy = v.y + hs(i, 2) * v.h * 0.55, r = 2 + hs(i, 3) * 6; return r > 6 ? <path key={i} d={estrela(sx, sy, r)} fill="#fdf3cf" /> : <circle key={i} cx={sx} cy={sy} r={r * 0.4} fill="#fdf3cf" opacity={0.8} />; })}
        <Lua2 x={lua[0]} y={lua[1]} r={44} />
        <path d={`M${v.x - 10} ${v.y + v.h - 120} C${v.x + 80} ${v.y + v.h - 160} ${v.x + 200} ${v.y + v.h - 130} ${v.x + v.w + 10} ${v.y + v.h - 170} L${v.x + v.w + 10} ${v.y + v.h} L${v.x - 10} ${v.y + v.h} Z`} fill="#28305e" stroke="#1a2142" strokeWidth={2.6} />
        {casas.map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h + 80} fill={i % 2 ? "#3a4478" : "#323c6e"} stroke="#1a2142" strokeWidth={2.4} />
            {hs(i, 7) > 0.35 && <rect x={x + w * 0.3} y={y + h * 0.3} width={8} height={10} rx={2} fill="#ffd27a" opacity={0.9} />}
          </g>
        ))}
        <g transform={`translate(${v.x + v.w * 0.62} ${v.y + v.h - 90})`}>
          <rect x={-30} y={-90} width={60} height={110} fill="#3e4a80" stroke="#1a2142" strokeWidth={2.4} />
          <path d="M-36 -90 L0 -122 L36 -90 Z" fill="#3e4a80" stroke="#1a2142" strokeWidth={2.4} />
          <rect x={-6} y={-60} width={12} height={16} rx={3} fill="#ffd27a" />
        </g>
      </g>
    </g>
  );
};
const PalacioNoiteC: React.FC<{ id?: string }> = ({ id = "pn" }) => {
  const W = P18.janela, r = W.w / 2, ay = W.y + r;
  const arco = (e: number) => `M${W.x - e} ${W.y + W.h} L${W.x - e} ${ay} A${r + e} ${r + e} 0 0 1 ${W.x + W.w + e} ${ay} L${W.x + W.w + e} ${W.y + W.h} Z`;
  const yP = P18.parede, mt = P18.mesa;
  return (
    <g>
      <VistaJerusalem id={`${id}V`} v={W} lua={P18.lua} />
      <Tinge id={`${id}T`} m={TINT18.palacio}>
        {/* parede de reboco com fiadas de pedra */}
        <path d={`M-40 -40 L1960 -40 L1960 ${yP} L-40 ${yP} Z ${arco(0)}`} fill="#ead7b0" fillRule="evenodd" />
        <path d={Array.from({ length: 9 }, (_, r2) => { const y = 120 + r2 * 64; if (y > 640) return ""; let s = `M-40 ${y} L1960 ${y} `; for (let x = (r2 % 2) * 90 - 40; x < 1960; x += 180) s += `M${x} ${y} L${x} ${y + 64} `; return s; }).join(" ")} stroke={L} strokeWidth={2.2} opacity={0.16} />
        {/* friso do teto */}
        <rect x={-40} y={-10} width={2000} height={64} fill="#c97b63" {...st()} />
        <path d={Array.from({ length: 50 }, (_, i) => `M${-40 + i * 42} 54 l21 -30 l21 30`).join(" ")} fill={OURO} {...st(2.4)} />
        <rect x={-40} y={54} width={2000} height={16} fill="#3e5878" {...st(3)} />
        {/* barrado (parte baixa da parede) */}
        <rect x={-40} y={640} width={2000} height={yP - 640} fill="#d9bd8a" {...st()} />
        <path d={Array.from({ length: 48 }, (_, i) => `M${-40 + i * 44} 660 l22 22 l22 -22`).join(" ")} stroke="#b47543" strokeWidth={4} fill="none" />
        {/* janela em arco: moldura de pedra, peitoril, cortinas */}
        <path d={`${arco(30)} ${arco(0)}`} fill="#f3e6c8" fillRule="evenodd" {...st()} />
        <path d={arco(14)} fill="none" stroke={L} strokeWidth={2.4} opacity={0.4} />
        <path d={`M${W.x + W.w / 2 - 22} ${W.y - 32} L${W.x + W.w / 2 + 22} ${W.y - 32} L${W.x + W.w / 2 + 14} ${W.y + 2} L${W.x + W.w / 2 - 14} ${W.y + 2} Z`} fill={OURO} {...st(3)} />
        <rect x={W.x - 56} y={W.y + W.h} width={W.w + 112} height={30} rx={6} fill="#efe0bf" {...st()} />
        {[1, -1].map((l) => (
          <g key={l} transform={l < 0 ? `translate(${2 * (W.x + W.w / 2)} 0) scale(-1 1)` : undefined}>
            <path d={`M${W.x - 130} 96 L${W.x + 24} 96 C${W.x + 10} 240 ${W.x - 20} 400 ${W.x - 36} 466 C${W.x - 20} 530 ${W.x - 10} 600 ${W.x - 6} 660 Q${W.x - 70} 676 ${W.x - 140} 660 C${W.x - 150} 560 ${W.x - 120} 500 ${W.x - 112} 466 C${W.x - 140} 360 ${W.x - 140} 200 ${W.x - 130} 96 Z`} fill="#7a5da0" {...st()} />
            <Fio d={`M${W.x - 80} 110 C${W.x - 76} 240 ${W.x - 72} 380 ${W.x - 70} 460 M${W.x - 30} 112 C${W.x - 36} 250 ${W.x - 44} 380 ${W.x - 52} 456 M${W.x - 74} 490 C${W.x - 78} 560 ${W.x - 84} 610 ${W.x - 90} 662 M${W.x - 40} 500 C${W.x - 36} 560 ${W.x - 30} 610 ${W.x - 28} 664`} sw={2.6} op={0.4} cor={L} />
            <path d={`M${W.x - 120} 462 Q${W.x - 72} 486 ${W.x - 28} 466`} stroke={OURO} strokeWidth={10} strokeLinecap="round" fill="none" />
            <circle cx={W.x - 34} cy={488} r={9} fill={OURO} {...st(2.4)} />
          </g>
        ))}
        <path d={`M${W.x - 100} 106 C${W.x - 40} 112 ${W.x + 60} 190 ${W.x + 150} 186 C${W.x + 240} 190 ${W.x + 340} 112 ${W.x + W.w + 100} 106 L${W.x + W.w + 100} 92 L${W.x - 100} 92 Z`} fill="#7a5da0" {...st()} />
        <path d={`M${W.x - 120} 82 L${W.x + W.w + 120} 82`} stroke={L} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${W.x - 120} 82 L${W.x + W.w + 120} 82`} stroke="#c9a55a" strokeWidth={7} strokeLinecap="round" />
        {/* tapeçaria e harpa encostada */}
        <Tapecaria x={150} y={150} w={300} h={420} />
        <g transform={`translate(${P18.harpa[0]} ${P18.harpa[1]}) rotate(-7)`}><Harpa /></g>
        {/* chão de lajes + tapete */}
        <Piso y0={yP} vx={960} vy={380} corP="#cdb894" passo={150} tipo="pedra" prof={7} />
        <path d={poly([[430, 862], [1480, 862], [1620, 1100], [290, 1100]])} fill="#a8443a" {...st()} />
        <path d={poly([[470, 880], [1440, 880], [1562, 1100], [350, 1100]])} fill="none" stroke={OURO} strokeWidth={7} />
        <path d={poly([[500, 896], [1410, 896], [1520, 1100], [392, 1100]])} fill="#3e5878" opacity={0.25} />
        {[0.22, 0.5, 0.78].map((u) => { const x = mix(470, 1440, u) + (u - 0.5) * 60; return <path key={u} d={`M${x} 920 L${x + 46} 960 L${x} 1000 L${x - 46} 960 Z`} fill={OURO} {...st(2.6)} />; })}
        {/* almofada do rei */}
        <g transform={`translate(${P18.almofada[0]} ${P18.almofada[1]})`}>
          <ellipse cx={0} cy={4} rx={150} ry={22} fill="#2a1d30" opacity={0.2} />
          <path d="M-150 -6 C-150 -52 -90 -66 0 -66 C90 -66 150 -52 150 -6 C150 12 90 16 0 16 C-90 16 -150 12 -150 -6 Z" fill="#7a5da0" {...st()} />
          <path d="M-130 -30 C-60 -44 60 -44 130 -30" stroke={OURO} strokeWidth={5} fill="none" />
          <Fio d="M-80 -50 q20 10 40 0 M40 -52 q20 10 40 0" sw={2.4} op={0.4} cor={L} />
          {[-1, 1].map((l) => <g key={l}><path d={`M${l * 150} -8 l${l * 10} 16`} stroke={L} strokeWidth={3} /><path d={`M${l * 162} 6 l${l * 6} 22 l${-l * 14} 0 Z`} fill={OURO} {...st(2.4)} /></g>)}
        </g>
        {/* mesinha com pergaminhos */}
        <rect x={mt.x0 + 20} y={mt.topo + 22} width={mt.x1 - mt.x0 - 40} height={30} fill={MAD2} {...st()} />
        {[mt.x0 + 30, mt.x1 - 56].map((x) => <path key={x} d={`M${x} ${mt.topo + 50} L${x + 4} 904 L${x + 26} 904 L${x + 30} ${mt.topo + 50} Z`} fill={MAD} {...st()} />)}
        <rect x={mt.x0} y={mt.topo} width={mt.x1 - mt.x0} height={24} rx={6} fill={MAD3} {...st()} />
        <Fio d={`M${mt.x0 + 20} ${mt.topo + 10} q100 -4 200 0`} sw={2} op={0.35} cor={L} />
        <Rolo x={1060} y={mt.topo} w={100} />
        <Rolo x={1070} y={mt.topo - 26} w={86} r={12} c="#efd9ad" />
        <path d={`M1120 ${mt.topo} L1130 ${mt.topo - 4} L1210 ${mt.topo - 6} L1214 ${mt.topo} Z`} fill="#f4e1b9" {...st(2.6)} />
        <path d={`M1180 ${mt.topo} L1176 ${mt.topo - 30} L1200 ${mt.topo - 30} L1196 ${mt.topo} Z`} fill="#4a4060" {...st(2.6)} />
        <path d={`M1192 ${mt.topo - 30} C1200 ${mt.topo - 60} 1220 ${mt.topo - 90} 1236 ${mt.topo - 104} C1226 ${mt.topo - 80} 1212 ${mt.topo - 56} 1196 ${mt.topo - 32} Z`} fill="#fff6e4" {...st(2.4)} />
        <g transform={`translate(${P18.lamparina[0]} ${P18.lamparina[1]})`}><LamparinaBarro /></g>
        {/* palmeira no vaso */}
        <g transform="translate(1800 912)">
          <path d="M-70 0 C-80 -40 -76 -96 -60 -110 L60 -110 C76 -96 80 -40 70 0 Z" fill="#c97b63" {...st()} />
          <path d="M-66 -110 L66 -110" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M-62 -110 L62 -110" stroke="#d98a62" strokeWidth={4} strokeLinecap="round" />
          <path d="M-50 -60 q50 14 100 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.4} />
          {[[-150, 0.9], [-120, 1], [-90, 1.1], [-60, 1], [-30, 0.9], [-170, 0.7], [-10, 0.7]].map(([a, s], i) => (
            <path key={i} d="M0 0 C40 -30 110 -30 160 6 C108 -6 50 -2 0 0 Z" fill={i % 2 ? "#8fb06c" : "#7da05c"} {...st(3.4)} transform={`translate(0 -112) rotate(${a}) scale(${s})`} />
          ))}
        </g>
      </Tinge>
      {/* luz: lamparina (quente) e luar entrando pela janela */}
      <Tela>
        <Feixe id={`${id}fx`} pts={[[W.x, W.y + W.h], [W.x + W.w, W.y + W.h], [W.x + W.w + 160, 1100], [W.x - 260, 1100]]} corF="#9fb4ff" op={0.16} />
        <Brilho id={`${id}lp`} x={P18.chama[0]} y={P18.chama[1]} r={560} corB="#ffb75c" op={0.55} />
        <Brilho id={`${id}lp2`} x={P18.chama[0]} y={P18.chama[1]} r={180} corB="#ffe3a0" op={0.6} />
      </Tela>
      <Topo id={`${id}tp`} op={0.22} h={300} />
    </g>
  );
};

/** bloco de pedra irregular (contorno arredondado com raios sorteados) */
const rochaPath = (cx: number, cy: number, rx: number, ry: number, seed: number, n = 9) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, k = 0.78 + hs(i, seed) * 0.32; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] as Pt; });
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${f1(mid(pts[n - 1], pts[0])[0])} ${f1(mid(pts[n - 1], pts[0])[1])}`;
  for (let i = 0; i < n; i++) { const m = mid(pts[i], pts[(i + 1) % n]); d += ` Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1(m[0])} ${f1(m[1])}`; }
  return d + " Z";
};
// ================================================================== CAVERNA NO DESERTO (Davi fugindo)
export const C18 = {
  /** centro da base da fogueira (use <Fogueira2 x y s={1.1}/>) */
  fogo: [1020, 905] as Pt,
  /** pedra chata onde Davi senta: centro do tampo */
  assento: [740, 842] as Pt,
  /** chão da caverna (pés) */
  chao: 900,
  lua: [1430, 250] as Pt,
} as const;
const CavernaDesertoC: React.FC<{ id?: string }> = ({ id = "cv" }) => {
  const abertura = "M300 820 C280 640 320 470 410 340 C510 200 700 116 920 96 C1120 80 1340 104 1520 180 C1680 250 1780 390 1816 560 C1836 660 1846 740 1856 820 Z";
  // anel = a boca aumentada (pedra mais clara em volta da abertura)
  const anel = "M230 840 C200 640 240 440 340 290 C460 130 680 40 920 20 C1140 4 1380 30 1580 116 C1760 194 1870 360 1900 560 C1916 670 1920 760 1930 840 Z";
  const [fx, fy] = C18.fogo;
  return (
    <g>
      <Ceu2 tipo="noite" id={`${id}c`} />
      <Estrelas2 n={80} seed={7} y1={640} />
      <Lua2 x={C18.lua[0]} y={C18.lua[1]} r={56} />
      <Tinge id={`${id}T1`} m={[0.36, 0.42, 0.76]}>
        {/* mesas e dunas lá fora */}
        <Morro2 longe cor="#d9c4a2" d="M260 640 L420 640 L440 600 L640 596 L660 640 C800 630 900 650 1000 640 L1030 590 L1240 584 L1262 630 C1400 640 1560 630 1700 640 L1720 600 L1900 596 L1940 640 L1940 760 L260 760 Z" />
        <Morro2 cor="#e6cf9c" d="M260 700 C500 670 700 690 900 710 C1100 680 1400 676 1600 700 C1760 690 1860 700 1940 696 L1940 820 L260 820 Z" />
        <Tufos pts={[[600, 712, 0.6], [1300, 700, 0.6], [1640, 706, 0.5]]} op={0.6} />
      </Tinge>
      {/* rocha da caverna (moldura) e chão */}
      <Tinge id={`${id}T2`} m={[0.64, 0.52, 0.56]}>
        <path d={`M-40 -40 L1960 -40 L1960 1120 L-40 1120 Z ${anel}`} fill="#9a7a62" fillRule="evenodd" {...st()} />
        <clipPath id={`${id}rk`}><path d={`M-40 -40 L1960 -40 L1960 1120 L-40 1120 Z ${anel}`} clipRule="evenodd" fillRule="evenodd" /></clipPath>
        <g clipPath={`url(#${id}rk)`}>
          {[[110, 110, 170, 90], [500, 10, 230, 80], [1520, 40, 200, 80], [1850, 300, 130, 110], [70, 470, 130, 100], [1890, 620, 100, 80], [250, 270, 110, 70], [1180, -20, 180, 60], [1760, 140, 90, 60]].map(([x, y, rx, ry], i) => (
            <g key={i}>
              <path d={rochaPath(x, y, rx, ry, i + 3)} fill={i % 2 ? "#a8876a" : "#8f6f58"} {...st(3)} />
              <path d={`M${x - rx * 0.5} ${y - ry * 0.3} q${rx * 0.3} ${-ry * 0.25} ${rx * 0.6} ${-ry * 0.1}`} stroke="#c9a57f" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          ))}
          <path d="M-40 140 C200 120 420 60 700 40 M-40 330 C120 300 240 250 330 210 M1700 140 C1780 200 1860 240 1960 250 M1820 440 C1860 450 1900 456 1960 458" stroke={L} strokeWidth={3} fill="none" opacity={0.35} />
          <path d="M180 60 l30 60 l-20 50 M900 10 l-14 30 l24 24 M1640 40 l20 40 l-30 40 M200 380 l-30 50 l20 40" stroke={L} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
        </g>
        {/* anel interno da boca (pedra mais clara, onde o fogo bate) */}
        <path d={`${anel} ${abertura}`} fill="#c4a07c" fillRule="evenodd" {...st(3)} />
        <clipPath id={`${id}an`}><path d={`${anel} ${abertura}`} clipRule="evenodd" fillRule="evenodd" /></clipPath>
        <g clipPath={`url(#${id}an)`}>
          <path d="M330 600 C360 460 420 360 520 270 M700 150 C800 120 900 110 1000 104 M1560 230 C1660 300 1730 400 1770 520" stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} />
        </g>
        <path d={abertura} fill="none" {...st()} />
        {/* pedregulhos na boca da caverna */}
        <path d="M-40 640 C40 560 180 560 260 620 C330 670 360 760 340 860 L-40 860 Z" fill="#b99878" {...st()} />
        <path d="M1700 700 C1760 640 1880 630 1960 660 L1960 880 L1690 880 C1680 800 1684 740 1700 700 Z" fill="#b99878" {...st()} />
        <Fio d="M40 640 q60 -20 120 10 M1740 690 q60 -20 120 0" sw={2.6} op={0.4} cor={L} />
        {/* chão da caverna (sobe nas laterais) */}
        <path d="M-40 1120 L-40 780 C120 790 260 806 420 812 C700 822 1300 822 1600 810 C1760 802 1860 790 1960 776 L1960 1120 Z" fill="#dcc196" {...st()} />
        <path d="M-40 1120 L-40 900 C200 960 500 1000 960 1010 C1400 1000 1700 960 1960 900 L1960 1120 Z" fill="#cdb084" opacity={0.6} />
        <Fio d="M200 880 q120 -10 240 6 M1300 900 q160 -10 300 4 M600 1010 q140 -10 280 0 M1180 1040 q100 -8 200 0" sw={2.6} op={0.3} cor={L} />
        <Pedra2 x={190} y={1000} s={1.4} cor="#b9a58a" /><Pedra2 x={1720} y={1020} s={1.6} cor="#b9a58a" /><Pedra2 x={1500} y={880} s={0.8} cor="#c4b094" />
        {/* pedra chata (assento de Davi) */}
        <path d={`M${C18.assento[0] - 120} 902 C${C18.assento[0] - 126} 866 ${C18.assento[0] - 100} 842 ${C18.assento[0] - 40} 840 L${C18.assento[0] + 60} 838 C${C18.assento[0] + 110} 840 ${C18.assento[0] + 126} 866 ${C18.assento[0] + 118} 902 Z`} fill="#c4b094" {...st()} />
        <Fio d={`M${C18.assento[0] - 80} 860 q60 -6 120 0`} sw={2.4} op={0.4} cor={L} />
        {/* lança encostada, cântaro, funda e bolsa */}
        <path d="M360 880 L470 470" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M360 880 L470 470" stroke="#a37450" strokeWidth={5} strokeLinecap="round" />
        <path d="M470 470 L462 430 L492 448 Z" fill="#cfd6dc" {...st(3)} />
        <g transform="translate(500 900)">
          <path d="M-34 0 C-50 -20 -46 -60 -22 -72 L-16 -92 L16 -92 L22 -72 C46 -60 50 -20 34 0 Z" fill="#c97b63" {...st()} />
          <path d="M-20 -92 L20 -92" stroke={L} strokeWidth={8} strokeLinecap="round" />
          <path d="M-30 -40 q30 10 60 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.4} />
        </g>
        <g transform="translate(590 930)">
          <path d="M-40 0 C-50 -30 -30 -50 0 -48 C30 -50 50 -30 40 0 Z" fill="#a37450" {...st()} />
          <path d="M-36 -36 C-10 -60 40 -70 70 -40" stroke={L} strokeWidth={3} fill="none" />
        </g>
        {/* manto enrolado (cama de pastor) */}
        <g transform="translate(1310 940)">
          <rect x={-110} y={-44} width={220} height={44} rx={22} fill="#b8734a" {...st()} />
          <ellipse cx={100} cy={-22} rx={14} ry={22} fill="#8f5a32" {...st(3)} />
          <path d="M-60 -44 L-60 0 M20 -44 L20 0" stroke="#e8cfa0" strokeWidth={6} />
        </g>
        {/* lugar da fogueira: pedras em roda e cinza */}
        <ellipse cx={fx} cy={fy + 2} rx={96} ry={22} fill="#4a3a3a" opacity={0.5} />
        {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + 0.2, x = fx + Math.cos(a) * 92, y = fy + Math.sin(a) * 22; return Math.sin(a) > -0.3 ? <ellipse key={i} cx={x} cy={y} rx={22} ry={13} fill="#b0a08a" {...st(3)} /> : <ellipse key={i} cx={x} cy={y} rx={18} ry={10} fill="#a39484" {...st(2.6)} />; })}
      </Tinge>
      {/* cantos de baixo mais escuros (o fogo ilumina o meio) */}
      <Brilho id={`${id}e1`} x={-80} y={1120} r={520} ry={340} corB="#1d1424" op={0.55} />
      <Brilho id={`${id}e2`} x={2000} y={1120} r={520} ry={340} corB="#1d1424" op={0.55} />
      {/* luz do fogo (a chama viva Fogueira2 entra por cima) */}
      <Tela>
        <Brilho id={`${id}f1`} x={fx} y={fy - 80} r={820} ry={560} corB="#ff9f4a" op={0.5} />
        <Brilho id={`${id}f2`} x={fx} y={fy - 30} r={300} ry={160} corB="#ffd27a" op={0.4} />
      </Tela>
    </g>
  );
};

// ================================================================== CÉU NO DESERTO (voo da pomba)
export const D18 = {
  /** ninho na pedra do penhasco (centro do fundo do ninho, onde a pomba pousa) */
  ninho: [1512, 548] as Pt,
  chao: 930,
  lua: [1180, 210] as Pt,
} as const;
const CeuDesertoC: React.FC<{ id?: string }> = ({ id = "cd" }) => {
  const [nx, ny] = D18.ninho;
  return (
    <g>
      <Ceu2 tipo="noite" id={`${id}c`} />
      <Brilho id={`${id}lb`} x={D18.lua[0]} y={D18.lua[1]} r={520} corB="#5d6aa6" op={0.5} />
      <Estrelas2 n={110} seed={11} y1={760} />
      <Lua2 x={D18.lua[0]} y={D18.lua[1]} r={78} />
      <g filter="url(#t2)">
        <Nuvem2 x={360} y={290} s={1.7} cor="#8a95c6" linha="#3a4478" op={0.9} />
        <Nuvem2 x={1720} y={150} s={1.2} cor="#8a95c6" linha="#3a4478" espelha op={0.85} />
        <Nuvem2 x={820} y={520} s={1.0} cor="#7e89bb" linha="#3a4478" op={0.75} />
      </g>
      <Tinge id={`${id}T`} m={TINT18.fora}>
        <Morro2 longe cor="#d9c4a2" d="M-40 790 L200 790 L220 750 L420 746 L440 790 C600 780 760 800 900 790 L920 760 L1080 756 L1100 790 L1960 780 L1960 900 L-40 900 Z" />
        <Morro2 cor="#e6cf9c" d="M-40 860 C300 820 600 846 900 870 C1100 850 1200 846 1300 850 L1300 1120 L-40 1120 Z" />
        <Morro2 cor="#dcc28e" d="M-40 960 C300 930 700 950 1300 960 L1300 1120 L-40 1120 Z" />
        {/* acácia solitária ao longe (escala) */}
        <g transform="translate(700 858)">
          <path d="M-4 0 L-2 -40 L-20 -60 M-2 -40 L18 -62" stroke={LONGE} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-60 -60 C-50 -80 50 -84 64 -62 C40 -56 -40 -54 -60 -60 Z" fill="#9db48a" stroke={LONGE} strokeWidth={2.6} />
        </g>
        <Tufos pts={[[200, 960, 1.1], [520, 1010, 1], [1000, 980, 1.2]]} />
        {/* pedra da esquerda */}
        <path d="M-40 1120 L-40 700 C40 676 120 688 180 724 C240 770 270 860 286 1120 Z" fill="#c9a57f" {...st()} />
        <Fio d="M-20 760 q80 -10 150 20 M-20 860 q100 -10 220 20" sw={2.6} op={0.35} cor={L} />
        {/* penhasco da direita com a saliência do ninho */}
        <path d={`M1220 1120 C1230 960 1270 830 1310 730 C1340 650 1352 600 1390 ${ny + 10} L${nx + 140} ${ny + 2} C${nx + 180} ${ny - 30} ${nx + 200} 470 ${nx + 236} 420 C${nx + 280} 360 ${nx + 340} 330 1960 316 L1960 1120 Z`} fill="#c9a57f" {...st()} />
        <path d={`M1390 ${ny + 10} L${nx + 140} ${ny + 2} L${nx + 130} ${ny + 34} C${nx + 40} ${ny + 46} ${nx - 60} ${ny + 46} 1384 ${ny + 40} Z`} fill="#b08c68" {...st(3)} />
        <Fio d={`M1300 760 C1400 750 1600 760 1960 740 M1260 900 C1500 880 1700 890 1960 880 M${nx + 260} 420 C${nx + 330} 430 ${nx + 400} 420 1960 416 M1340 660 C1500 650 1700 640 1960 630`} sw={2.6} op={0.35} cor={L} />
        <path d="M1460 640 l20 40 l-14 40 M1700 700 l-16 50 l20 30 M1800 480 l20 40" stroke={L} strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
        <Tufos pts={[[1420, ny + 8, 0.8], [nx + 120, ny + 2, 0.7], [nx + 300, 400, 0.8]]} cor="#6f7a45" />
        {/* ninho */}
        <g transform={`translate(${nx} ${ny})`}>
          <path d="M-62 -8 C-60 18 -30 26 0 26 C30 26 60 18 62 -8 C40 -22 -40 -22 -62 -8 Z" fill="#a37450" {...st()} />
          <path d="M-56 -4 q20 10 40 2 M-20 8 q24 8 50 -2 M10 -2 q20 8 44 -4 M-50 12 q30 6 52 0" stroke="#e8cfa0" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d="M-60 -10 C-36 -20 36 -20 60 -10" stroke={L} strokeWidth={3} fill="none" />
          <path d="M-70 -12 l-16 -6 M66 -10 l18 -8 M-40 -18 l-6 -12 M34 -18 l10 -12" stroke={L} strokeWidth={3} strokeLinecap="round" />
        </g>
      </Tinge>
      <Tela><Brilho id={`${id}lc`} x={D18.lua[0] + 200} y={500} r={700} corB="#9fb4ff" op={0.12} /></Tela>
    </g>
  );
};

// ================================================================== BANHEIRO (a mãe no chão)
export const B18 = {
  parede: 800,
  /** porta fechada (a mãe senta encostada nela; pés/quadril no chão em ~ (780, 880)) */
  porta: { x: 640, y: 300, w: 280, h: 500 },
  sentar: [780, 880] as Pt,
  /** base da torneira (do elenco) na borda de trás da pia */
  torneira: [1310, 600] as Pt,
  pia: { cx: 1310, topo: 600 },
  espelho: { x: 1200, y: 230, w: 220, h: 270 },
  basculante: { x: 1000, y: 110, w: 190, h: 110 },
  toalha: [1630, 470] as Pt,
} as const;
const BanheiroC: React.FC<{ id?: string }> = ({ id = "bn" }) => {
  const P = B18.porta, E = B18.espelho, Bc = B18.basculante, yP = B18.parede;
  return (
    <g>
      {/* vidro fosco da basculante (lá fora: noite) */}
      <rect x={Bc.x} y={Bc.y} width={Bc.w} height={Bc.h} fill="#3a4778" />
      <circle cx={Bc.x + Bc.w * 0.7} cy={Bc.y + Bc.h * 0.35} r={46} fill="#dfe6ff" opacity={0.35} filter="url(#bri2)" />
      <Tinge id={`${id}T`} m={[0.56, 0.6, 0.82]}>
        {/* parede pintada + azulejo */}
        <rect x={-40} y={-40} width={2000} height={520} fill="#efe2c6" />
        <defs>
          <pattern id={`${id}az`} x={0} y={490} width={66} height={62} patternUnits="userSpaceOnUse">
            <rect width={66} height={62} fill="#d6e6e0" />
            <path d="M0 0 L66 0 M0 0 L0 62" stroke={L} strokeWidth={2.4} opacity={0.32} />
            <path d="M10 50 L22 38" stroke="#fff" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
          </pattern>
        </defs>
        <rect x={-40} y={490} width={2000} height={yP - 490} fill={`url(#${id}az)`} />
        <rect x={-40} y={470} width={2000} height={22} fill="#7fa3c4" {...st()} />
        <path d={Array.from({ length: 70 }, (_, i) => `M${-40 + i * 30} 492 l15 -22 l15 22`).join(" ")} stroke="#fff6e4" strokeWidth={2.6} fill="none" opacity={0.7} />
        {/* cortina do box à esquerda */}
        <path d="M-40 110 L540 110" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M-40 110 L540 110" stroke="#cfd6dc" strokeWidth={7} strokeLinecap="round" />
        <path d={`M-40 120 L500 120 C506 300 470 520 490 ${yP - 10} ${Array.from({ length: 9 }, (_, i) => { const x1 = 490 - ((i + 1) * 530) / 9, xm = x1 + 530 / 18; return `Q${f1(xm)} ${yP + 6} ${f1(x1)} ${yP - 10}`; }).join(" ")} Z`} fill="#bcd6e6" {...st()} />
        <clipPath id={`${id}co`}><path d={`M-40 120 L500 120 C506 300 470 520 490 ${yP} L-40 ${yP} Z`} /></clipPath>
        <g clipPath={`url(#${id}co)`}>
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-20 + (i % 8) * 66 + (Math.floor(i / 8) % 2) * 33} cy={170 + Math.floor(i / 8) * 130} r={10} fill="#fffaf0" opacity={0.8} />)}
          <path d="M60 124 C70 360 50 560 60 800 M170 124 C186 360 166 560 176 800 M290 124 C300 360 286 560 296 800 M400 124 C416 360 400 560 410 800" stroke={L} strokeWidth={2.6} fill="none" opacity={0.3} />
        </g>
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-10 + i * 62} cy={112} r={9} fill="none" stroke={L} strokeWidth={3} />)}
        {/* porta fechada */}
        <path d={`M${P.x - 20} ${yP} L${P.x - 20} ${P.y - 20} L${P.x + P.w + 20} ${P.y - 20} L${P.x + P.w + 20} ${yP} L${P.x + P.w} ${yP} L${P.x + P.w} ${P.y} L${P.x} ${P.y} L${P.x} ${yP} Z`} fill="#f6efe0" {...st()} />
        <rect x={P.x} y={P.y} width={P.w} height={P.h - 6} fill="#d9b48a" {...st()} />
        <rect x={P.x + 30} y={P.y + 34} width={P.w - 60} height={190} rx={6} fill="#e3c39b" {...st(3)} />
        <rect x={P.x + 30} y={P.y + 260} width={P.w - 60} height={190} rx={6} fill="#e3c39b" {...st(3)} />
        <Fio d={`M${P.x + 100} ${P.y + 60} q8 50 0 120 M${P.x + 180} ${P.y + 300} q-8 40 0 100`} sw={2.2} op={0.28} cor={L} />
        <path d={`M${P.x + P.w - 34} ${P.y + 250} l-36 0`} stroke={L} strokeWidth={12} strokeLinecap="round" /><path d={`M${P.x + P.w - 34} ${P.y + 250} l-36 0`} stroke="#d9d2c4" strokeWidth={6} strokeLinecap="round" />
        <circle cx={P.x + P.w - 30} cy={P.y + 250} r={12} fill="#d9d2c4" {...st(3)} />
        <rect x={P.x + P.w - 40} y={P.y + 270} width={20} height={30} rx={4} fill="#d9d2c4" {...st(2.4)} />
        {/* interruptor */}
        <rect x={P.x + P.w + 50} y={530} width={40} height={60} rx={6} fill="#fffaf0" {...st(3)} />
        <rect x={P.x + P.w + 63} y={546} width={14} height={26} rx={3} fill="#e6dccb" {...st(2.2)} />
        {/* basculante */}
        <rect x={Bc.x - 16} y={Bc.y - 16} width={Bc.w + 32} height={Bc.h + 32} rx={5} fill="none" stroke="#efe4cc" strokeWidth={16} />
        <rect x={Bc.x - 24} y={Bc.y - 24} width={Bc.w + 48} height={Bc.h + 48} rx={7} fill="none" {...st()} />
        <rect x={Bc.x - 8} y={Bc.y - 8} width={Bc.w + 16} height={Bc.h + 16} fill="none" {...st(3)} />
        {[0.33, 0.66].map((k) => <path key={k} d={`M${Bc.x} ${Bc.y + Bc.h * k} L${Bc.x + Bc.w} ${Bc.y + Bc.h * k}`} stroke="#efe4cc" strokeWidth={8} />)}
        {[0.33, 0.66].map((k) => <path key={`l${k}`} d={`M${Bc.x} ${Bc.y + Bc.h * k} L${Bc.x + Bc.w} ${Bc.y + Bc.h * k}`} stroke={L} strokeWidth={2.4} opacity={0.6} />)}
        {/* espelho e prateleira */}
        <rect x={E.x - 18} y={E.y - 18} width={E.w + 36} height={E.h + 36} rx={20} fill="#efe4cc" {...st()} />
        <rect x={E.x} y={E.y} width={E.w} height={E.h} rx={10} fill="#a9c3d6" {...st(3)} />
        <path d={`M${E.x + 30} ${E.y + 120} L${E.x + 110} ${E.y + 30} M${E.x + 50} ${E.y + 170} L${E.x + 150} ${E.y + 60} M${E.x + 140} ${E.y + 240} L${E.x + 200} ${E.y + 170}`} stroke="#fff" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
        <rect x={E.x + 4} y={528} width={E.w - 8} height={14} rx={4} fill="#dfe9ee" {...st(3)} />
        <g transform={`translate(${E.x + 40} 528)`}>
          <path d="M-16 0 L-14 -40 L14 -40 L16 0 Z" fill="#9db48a" {...st(2.6)} />
          <path d="M-6 -40 L-12 -84 M4 -40 L10 -80" stroke={L} strokeWidth={7} strokeLinecap="round" />
          <path d="M-6 -40 L-12 -84" stroke="#e2a48c" strokeWidth={3} strokeLinecap="round" /><path d="M4 -40 L10 -80" stroke="#8fa3c0" strokeWidth={3} strokeLinecap="round" />
        </g>
        <g transform={`translate(${E.x + 150} 528)`}>
          <rect x={-18} y={-56} width={36} height={56} rx={8} fill="#f2c14e" {...st(2.6)} />
          <rect x={-6} y={-74} width={12} height={18} fill="#fffaf0" {...st(2.4)} />
        </g>
        {/* pia de coluna */}
        <g>
          <path d="M1276 676 L1290 806 L1330 806 L1344 676 Z" fill="#fbf7ee" {...st()} />
          <ellipse cx={1310} cy={810} rx={46} ry={10} fill="#fbf7ee" {...st(3)} />
          <path d="M1166 600 L1454 600 C1454 646 1400 682 1310 682 C1220 682 1166 646 1166 600 Z" fill="#fbf7ee" {...st()} />
          <path d="M1160 590 L1460 590 L1460 604 L1160 604 Z" fill="#fffdf6" {...st(3)} />
          <path d="M1200 626 C1240 650 1380 650 1420 626" stroke={L} strokeWidth={2.4} fill="none" opacity={0.35} />
          <rect x={1400} y={572} width={36} height={18} rx={8} fill="#f2e3c2" {...st(2.4)} />
        </g>
        {/* toalha */}
        <g transform={`translate(${B18.toalha[0]} ${B18.toalha[1]})`}>
          <path d="M-100 0 L100 0" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M-100 0 L100 0" stroke="#cfd6dc" strokeWidth={6} strokeLinecap="round" />
          <path d="M-80 -6 L80 -6 L84 220 Q0 232 -84 220 Z" fill="#e2a48c" {...st()} />
          <path d="M-82 170 Q0 180 82 170 M-82 190 Q0 200 83 190" stroke="#fff6e4" strokeWidth={8} fill="none" />
          <Fio d="M-40 20 q8 80 -4 160 M40 30 q-6 70 4 150" sw={2.4} op={0.3} cor={L} />
        </g>
        {/* chão de ladrilho */}
        <Piso y0={yP} vx={960} vy={330} corP="#ece3d2" cor2="#c9c6be" passo={110} tipo="ladrilho" prof={8} />
        <Rodape y={yP} h={18} corR="#cfe6e2" />
        {/* tapetinho da pia e cesto de roupa */}
        <path d="M1180 868 L1440 868 Q1470 868 1478 900 L1490 940 Q1494 960 1470 960 L1150 960 Q1126 960 1130 940 L1142 900 Q1150 868 1180 868 Z" fill="#e8b4a0" {...st()} />
        <path d="M1170 888 L1450 888 M1160 940 L1460 940" stroke="#fff6e4" strokeWidth={4} strokeDasharray="10 10" />
        <g transform="translate(330 900)">
          <ellipse cx={0} cy={6} rx={96} ry={14} fill="#2a1d30" opacity={0.18} />
          <path d="M-90 -150 L90 -150 L76 0 L-76 0 Z" fill="#d9b48a" {...st()} />
          <path d="M-86 -110 L86 -110 M-83 -70 L83 -70 M-80 -32 L80 -32 M-40 -150 L-36 0 M0 -150 L0 0 M40 -150 L36 0" stroke={L} strokeWidth={2.4} opacity={0.35} />
          <path d="M-80 -150 C-60 -190 -10 -176 10 -160 C30 -196 80 -180 84 -150 Z" fill="#8fa3c0" {...st(3)} />
          <rect x={-100} y={-162} width={200} height={16} rx={7} fill="#c99363" {...st(3)} />
        </g>
      </Tinge>
      {/* fresta de luz por baixo da porta (corredor aceso) */}
      <Tela>
        <path d={`M${P.x + 10} ${yP + 2} L${P.x + P.w - 10} ${yP + 2} L${P.x + P.w + 120} 920 L${P.x - 120} 920 Z`} fill="#ffcf7a" opacity={0.28} filter="url(#bri2)" />
        <Feixe id={`${id}bx`} pts={[[Bc.x, Bc.y + Bc.h], [Bc.x + Bc.w, Bc.y + Bc.h], [Bc.x + 40, 1100], [Bc.x - 420, 1100]]} corF="#9fb4ff" op={0.14} />
      </Tela>
      <rect x={P.x + 4} y={yP - 7} width={P.w - 8} height={6} rx={2} fill="#ffe3a0" />
      <Topo id={`${id}tp`} op={0.3} h={420} />
    </g>
  );
};

// ================================================================== ESTRADA AO ENTARDECER
export const E18 = {
  /** linha da estrada no primeiro plano (pés de quem anda nela) */
  chao: 940,
  /** árvore grande da direita (base do tronco) e a sombra onde todos sentam */
  arvore: [1650, 900] as Pt,
  sombra: [1560, 920] as Pt,
  sol: [700, 600] as Pt,
} as const;
/** escala todos os números de um path (só para paths absolutos ou relativos sem arcos) */
const esc = (d: string, k: number) => d.replace(/-?\d+(\.\d+)?/g, (m) => f1(parseFloat(m) * k));
/** árvore de copa redonda GRANDE com a linha na espessura certa (Arvore2 engrossa a linha quando escala) */
const ArvoreGrande: React.FC<{ x: number; y: number; s?: number; seed?: number; corC?: string; corT?: string }> = ({ x, y, s = 2, seed = 3, corC = "#9dbb7c", corT = "#a37450" }) => {
  let q = seed * 9301 + 49297;
  const rnd = () => { q = (q * 9301 + 49297) % 233280; return q / 233280; };
  const cs: [number, number, number][] = [[0, -190 * s, 70 * s]];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + rnd() * 0.4, d = (62 + rnd() * 26) * s; cs.push([Math.cos(a) * d * 1.3, -190 * s + Math.sin(a) * d * 0.7, (40 + rnd() * 20) * s]); }
  const folhas = Array.from({ length: 16 }, (_, i) => { const [cx, cy, r] = cs[1 + (i % 9)]; return `M${f1(cx - r * 0.4 + hs(i, seed) * r * 0.3)} ${f1(cy - r * 0.2 + hs(i, seed + 1) * r * 0.5)} q${f1(14)} -14 30 -4`; }).join(" ");
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={esc("M-24 2 C-16 -34 -26 -70 -12 -104 L-40 -134 L-28 -146 L-2 -122 L4 -160 L20 -158 L18 -118 L44 -140 L54 -128 L26 -98 C34 -64 22 -32 30 2 Z", s)} fill={corT} {...st()} />
      <Fio d={esc("M-6 -20 C-2 -50 -8 -74 0 -96 M12 -30 q4 -20 0 -40", s)} sw={2.6} op={0.4} cor={L} />
      <Massa cs={cs} fill={corC} sw={SW} linha={L} />
      <path d={folhas} stroke={L} strokeWidth={2.8} fill="none" strokeLinecap="round" opacity={0.5} />
      {cs.slice(1, 6).map(([cx, cy, r], i) => <ellipse key={i} cx={cx - r * 0.25} cy={cy - r * 0.35} rx={r * 0.35} ry={r * 0.2} fill="#ffffff" opacity={0.18} />)}
    </g>
  );
};
const EstradaTardeC: React.FC<{ id?: string }> = ({ id = "et" }) => (
  <g>
    <Ceu2 tipo="tarde" id={`${id}c`} />
    <Brilho id={`${id}s`} x={E18.sol[0]} y={E18.sol[1]} r={520} ry={360} corB="#ffd9a0" op={0.6} />
    <g filter="url(#t2)">
      <Sol2 x={E18.sol[0]} y={E18.sol[1]} r={74} n={16} cor="#fcd68a" />
      <Nuvem2 x={1180} y={200} s={1.4} cor="#fff3e2" /><Nuvem2 x={1640} y={330} s={0.9} cor="#fff3e2" espelha op={0.92} /><Nuvem2 x={360} y={380} s={0.8} cor="#fff3e2" op={0.85} espelha />
      <Passaros2 pts={[[980, 360, 0.9], [1040, 336, 0.7], [1090, 370, 0.6]]} />
      <Morro2 longe cor="#c8b3c6" d="M-40 640 C200 590 420 600 620 630 C820 600 1000 590 1200 615 C1400 590 1700 584 1960 610 L1960 760 L-40 760 Z" />
      <Vila2 x={1280} y={650} s={0.36} />
      <Cipreste2 x={1110} y={660} s={0.45} longe /><Cipreste2 x={1460} y={656} s={0.5} longe />
      <Morro2 cor="#c9b48a" d="M-40 690 C300 650 600 660 900 680 C1200 660 1600 650 1960 670 L1960 900 L-40 900 Z" />
      <Arvore2 x={260} y={705} s={0.55} seed={5} cor="#a8b878" /><Arvore2 x={420} y={700} s={0.42} seed={9} cor="#a8b878" />
      <Morro2 id={`${id}ch`} cor="#d6bf86" d="M-40 760 C400 740 900 744 1960 750 L1960 1120 L-40 1120 Z">
        <path d="M780 742 C820 760 840 790 760 830 C640 890 460 960 300 1120 L1500 1120 C1300 990 1060 900 1000 840 C950 790 900 760 860 742 Z" fill="#efdcae" />
      </Morro2>
      <path d="M780 742 C820 760 840 790 760 830 C640 890 460 960 300 1120 M860 742 C900 760 950 790 1000 840 C1060 900 1300 990 1500 1120" stroke={L} strokeWidth={3} fill="none" opacity={0.5} />
      <Fio d="M820 800 q-30 20 -80 30 M700 900 q40 -10 90 -4 M900 960 q60 6 120 -2 M620 1040 q70 -6 140 2" sw={2.6} op={0.3} cor={L} />
      {/* sombra e árvore grande */}
      <ellipse cx={E18.sombra[0]} cy={E18.sombra[1]} rx={360} ry={56} fill="#5a4a3a" opacity={0.2} />
      <ArvoreGrande x={E18.arvore[0]} y={E18.arvore[1]} s={2.2} seed={12} />
      <Pedra2 x={220} y={980} s={1.4} /><Pedra2 x={1220} y={880} s={0.8} /><Pedra2 x={1840} y={1010} s={1.1} />
      <Tufos pts={[[120, 880, 1], [520, 830, 0.9], [1120, 820, 0.8], [1360, 960, 1.1], [80, 1060, 1.3], [1880, 920, 1.1]]} />
      <Flores2 pts={[[150, 1000, 1.2], [260, 1060, 1.1], [1380, 1040, 1.2], [1260, 960, 1]]} cor="#e58a7a" />
    </g>
    <Tela><Brilho id={`${id}q`} x={E18.sol[0]} y={E18.sol[1] + 100} r={900} ry={400} corB="#ffb870" op={0.18} /></Tela>
  </g>
);

// ================================================================== GETSÊMANI
export const G18 = {
  /** pedra grande onde Jesus ora: centro do tampo (ele ajoelha à esquerda, em ~ (900, 920)) */
  pedra: [1080, 772] as Pt,
  ajoelhar: [880, 930] as Pt,
  /** discípulos dormindo ao fundo (chão do meio) */
  discipulos: [470, 800] as Pt,
  chao: 930,
  lua: [1450, 230] as Pt,
  luaR: 104,
} as const;
/** lua cheia (Páscoa é lua cheia) */
export const LuaCheia: React.FC<{ x: number; y: number; r?: number; halo?: number }> = ({ x, y, r = 100, halo = 1 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.6} fill="#c9d6ff" opacity={0.22 * halo} filter="url(#nev2)" />
    <circle cx={x} cy={y} r={r * 1.35} fill="#e6ecff" opacity={0.25 * halo} filter="url(#bri2)" />
    <circle cx={x} cy={y} r={r} fill="#fdf3cf" stroke={L} strokeWidth={SW} />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} fill="#e9dcb0" opacity={0.8} />
    <circle cx={x + r * 0.32} cy={y + r * 0.18} r={r * 0.14} fill="#e9dcb0" opacity={0.8} />
    <circle cx={x + r * 0.05} cy={y + r * 0.5} r={r * 0.1} fill="#e9dcb0" opacity={0.8} />
    <circle cx={x + r * 0.42} cy={y - r * 0.42} r={r * 0.08} fill="#e9dcb0" opacity={0.8} />
    <path d={`M${x - r * 0.62} ${y - r * 0.42} q${r * 0.2} ${-r * 0.3} ${r * 0.56} ${-r * 0.36}`} stroke="#fffbe8" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
/** oliveira retorcida, copa em tufos separados (como oliveira de verdade). Base em (x,y). */
const Oliveira: React.FC<{ x: number; y: number; s?: number; espelha?: boolean; seed?: number; longe?: boolean }> = ({ x, y, s = 1, espelha, seed = 1, longe }) => {
  const ln = longe ? LONGE : L, sw = (longe ? 3 : SW) / s;
  const tufos: [number, number, number][] = [[-170, -340, 1], [-40, -430, 1.15], [110, -400, 1.05], [200, -300, 0.85], [-230, -250, 0.75], [30, -300, 0.8]];
  const galhos = "M-46 -276 C-80 -300 -120 -320 -160 -330 M54 -290 C80 -330 100 -370 110 -392 M10 -270 C0 -320 -20 -380 -40 -420 M60 -280 C120 -290 170 -296 196 -300 M-50 -250 C-120 -250 -180 -250 -226 -246 M20 -260 C24 -280 28 -292 30 -300";
  return (
    <g transform={`translate(${x} ${y}) scale(${espelha ? -s : s} ${s})`}>
      <path d={galhos} stroke={ln} strokeWidth={22 / s + 2} strokeLinecap="round" fill="none" />
      <path d={galhos} stroke="#9a7a5e" strokeWidth={22 / s - 6} strokeLinecap="round" fill="none" />
      <path d="M-104 4 C-70 -6 -44 -50 -60 -104 C-78 -164 -40 -214 -62 -276 L-30 -290 C-18 -238 -24 -196 2 -164 C22 -206 8 -256 40 -298 L70 -288 C46 -246 54 -192 42 -140 C30 -86 56 -36 110 4 Z" fill="#9a7a5e" stroke={ln} strokeWidth={sw} strokeLinejoin="round" />
      <ellipse cx={-6} cy={-80} rx={14} ry={32} fill="#5a4030" stroke={ln} strokeWidth={sw * 0.7} />
      <path d="M-40 -20 C-20 -60 -30 -110 -10 -150 M30 -30 C10 -80 26 -130 20 -200 M-50 -180 C-40 -220 -50 -250 -44 -270" stroke={ln} strokeWidth={sw * 0.6} fill="none" opacity={0.5} />
      {tufos.map(([tx, ty, k], i) => {
        const cs: [number, number, number][] = [[tx, ty, 46 * k], [tx - 44 * k, ty + 12 * k, 32 * k], [tx + 46 * k, ty + 10 * k, 34 * k], [tx - 18 * k, ty - 30 * k, 30 * k], [tx + 22 * k, ty - 26 * k, 30 * k], [tx, ty + 22 * k, 34 * k]];
        return (
          <g key={i}>
            <Massa cs={cs} fill={i % 2 ? "#b2c19a" : "#a6b78f"} sw={sw} linha={ln} />
            <ellipse cx={tx - 8 * k} cy={ty - 22 * k} rx={34 * k} ry={14 * k} fill="#e4ead2" opacity={0.4} />
            <path d={`M${tx - 40 * k} ${ty + 4 * k} q${12 * k} ${-12 * k} ${26 * k} -2 M${tx + 6 * k} ${ty - 10 * k} q${12 * k} ${-12 * k} ${26 * k} -2 M${tx - 14 * k} ${ty + 26 * k} q${12 * k} ${-10 * k} ${24 * k} 0`} stroke={ln} strokeWidth={sw * 0.7} fill="none" strokeLinecap="round" opacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};
const GetsemaniC: React.FC<{ id?: string }> = ({ id = "gs" }) => {
  const [px, py] = G18.pedra;
  return (
    <g>
      <Ceu2 tipo="noite" id={`${id}c`} />
      <Estrelas2 n={70} seed={19} y1={600} />
      <LuaCheia x={G18.lua[0]} y={G18.lua[1]} r={G18.luaR} />
      <g filter="url(#t2)"><Nuvem2 x={1780} y={420} s={0.9} cor="#7e89bb" linha="#3a4478" op={0.7} espelha /><Nuvem2 x={1040} y={150} s={0.8} cor="#7e89bb" linha="#3a4478" op={0.6} /></g>
      <Tinge id={`${id}T`} m={TINT18.fora}>
        {/* Jerusalém lá longe */}
        <Morro2 longe cor="#d2c8b4" d="M-40 640 C120 590 300 560 560 556 C800 560 960 600 1100 640 L1100 760 L-40 760 Z" />
        <Vila2 x={560} y={566} s={0.5} />
        <g transform="translate(640 520)">
          <rect x={-70} y={-70} width={140} height={74} fill="#f6e8c6" stroke={LONGE} strokeWidth={2.6} />
          <path d="M-80 -70 L80 -70 L80 -84 L-80 -84 Z" fill="#ead8b0" stroke={LONGE} strokeWidth={2.6} />
          <path d="M-44 4 L-44 -56 M-16 4 L-16 -56 M16 4 L16 -56 M44 4 L44 -56" stroke={LONGE} strokeWidth={2.6} />
        </g>
        <Muralha2 x={540} y={620} s={0.7} />
        <Morro2 longe cor="#b8bfa0" d="M-40 690 C300 660 700 670 1100 690 C1400 670 1700 664 1960 680 L1960 800 L-40 800 Z" />
        {[150, 300, 820, 1240, 1380, 1660].map((x, i) => <Arvore2 key={x} x={x} y={712 + (i % 2) * 8} s={0.32 + (i % 3) * 0.04} seed={i + 2} cor="#a9b694" longe />)}
        {/* chão do jardim */}
        <Morro2 cor="#a9b48a" d="M-40 790 C400 770 900 776 1300 790 C1600 780 1800 784 1960 790 L1960 1120 L-40 1120 Z" />
        <Fio d="M520 820 C620 860 760 880 860 940 C920 980 960 1040 980 1120" sw={3} op={0.35} cor={L} />
        {/* pedra grande da oração */}
        <path d={`M${px - 200} 934 C${px - 214} 870 ${px - 180} ${py + 8} ${px - 100} ${py} L${px + 90} ${py - 6} C${px + 170} ${py} ${px + 210} 850 ${px + 200} 934 Z`} fill="#c4b49c" {...st()} />
        <path d={`M${px - 160} ${py + 30} C${px - 60} ${py + 16} ${px + 60} ${py + 14} ${px + 170} ${py + 24}`} stroke="#e0d4bc" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        <Fio d={`M${px - 120} 880 q40 -20 90 -10 M${px + 60} 900 q40 -12 90 0 M${px + 20} ${py + 50} l-16 40`} sw={2.6} op={0.4} cor={L} />
        <Pedra2 x={px + 240} y={936} s={0.9} cor="#c4b49c" /><Pedra2 x={300} y={1010} s={1.3} cor="#c4b49c" /><Pedra2 x={1500} y={1030} s={1.2} cor="#c4b49c" />
        <path d="M-40 1120 L-40 990 C300 1010 700 1030 960 1028 C1300 1030 1600 1000 1960 980 L1960 1120 Z" fill="#97a37a" />
        <Tufos pts={[[620, 900, 1], [760, 1000, 1.1], [1320, 920, 1], [1460, 960, 1.1], [100, 1060, 1.3], [1100, 1060, 1.2], [420, 1040, 1.2], [1700, 1050, 1.3], [880, 1070, 1.1]]} cor="#5f6a45" />
        <Flores2 pts={[[480, 1060, 1], [1250, 1050, 1], [1620, 1000, 0.9]]} cor="#c9b8e0" />
        {/* oliveiras do primeiro plano */}
        <Oliveira x={130} y={1000} s={1.25} seed={3} />
        <Oliveira x={1840} y={1010} s={1.1} espelha seed={8} />
      </Tinge>
      <Tela>
        <Brilho id={`${id}lc`} x={G18.lua[0] - 200} y={700} r={760} ry={360} corB="#9fb4ff" op={0.18} />
        <Brilho id={`${id}lp`} x={px} y={py + 40} r={260} ry={110} corB="#c9d6ff" op={0.2} />
      </Tela>
      {/* luzinhas nas casas de Jerusalém */}
      {[[470, 548], [520, 536], [610, 552], [690, 540], [730, 556], [585, 506]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#ffd27a" opacity={0.9} />)}
    </g>
  );
};

// ================================================================== CELA ROMANA (Paulo preso)
export const R18 = {
  parede: 840,
  /** banco onde Paulo senta (centro do assento) e mesa onde escreve */
  banco: [700, 768] as Pt,
  mesa: { x0: 880, x1: 1200, topo: 706 },
  /** porta (o soldado fica de guarda em ~ (1430, 880), ou na frente dela) */
  porta: { x: 1520, y: 320, w: 270, h: 520 },
  guarda: [1430, 880] as Pt,
  janela: { x: 880, y: 140, w: 180, h: 116 },
  /** onde o feixe de luz da janelinha cai (chão) */
  luzChao: [720, 960] as Pt,
} as const;
const CelaRomanaC: React.FC<{ id?: string }> = ({ id = "cr" }) => {
  const J = R18.janela, P = R18.porta, yP = R18.parede, mt = R18.mesa;
  const blocos: React.ReactNode[] = [];
  for (let r = 0; r < 11; r++) {
    const y = 60 + r * 72; if (y >= yP) break;
    let x = -40 - (r % 2) * 70, i = 0;
    while (x < 1960) { const w = 120 + hs(i, r) * 70; blocos.push(<rect key={`${r}-${i}`} x={x + 3} y={y + 3} width={w - 6} height={Math.min(66, yP - y - 3)} rx={8} fill={cor("#d2c3a5", hs(i, r + 9) > 0.5 ? "#ffffff" : "#8a7a60", 0.05 + hs(i + 4, r) * 0.12)} stroke={L} strokeWidth={2.6} opacity={1} />); x += w; i++; }
  }
  return (
    <g>
      {/* céu claro pela janelinha */}
      <rect x={J.x} y={J.y} width={J.w} height={J.h} fill="#d3e6e0" />
      <Nuvem2 x={J.x + 120} y={J.y + 50} s={0.4} sw={3} />
      <Tinge id={`${id}T`} m={TINT18.cela}>
        <path d={`M-40 0 L1960 0 L1960 ${yP} L-40 ${yP} Z M${J.x} ${J.y} L${J.x} ${J.y + J.h} L${J.x + J.w} ${J.y + J.h} L${J.x + J.w} ${J.y} Z`} fill="#b8a98e" fillRule="evenodd" />
        <clipPath id={`${id}pw`}><path d={`M-40 0 L1960 0 L1960 ${yP} L-40 ${yP} Z M${J.x - 30} ${J.y - 30} L${J.x - 30} ${J.y + J.h + 30} L${J.x + J.w + 30} ${J.y + J.h + 30} L${J.x + J.w + 30} ${J.y - 30} Z`} fillRule="evenodd" clipRule="evenodd" /></clipPath>
        <g clipPath={`url(#${id}pw)`}>{blocos}</g>
        <path d="M300 200 l20 30 l-10 30 M1300 400 l-14 30 l20 24 M200 600 l24 20" stroke={L} strokeWidth={2.6} fill="none" opacity={0.45} strokeLinecap="round" />
        {/* vigas do teto */}
        <rect x={-40} y={-10} width={2000} height={64} fill={MAD2} {...st()} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={40 + i * 240} y={40} width={56} height={34} rx={4} fill={MAD} {...st(3)} />)}
        <Fio d="M100 24 q300 -8 600 0 M1000 30 q300 6 600 -2" sw={2.2} op={0.35} cor={L} />
        {/* janelinha alta: vão fundo na parede grossa + grades */}
        <path d={`M${J.x - 30} ${J.y - 30} L${J.x + J.w + 30} ${J.y - 30} L${J.x + J.w + 30} ${J.y + J.h + 30} L${J.x - 30} ${J.y + J.h + 30} Z M${J.x} ${J.y} L${J.x} ${J.y + J.h} L${J.x + J.w} ${J.y + J.h} L${J.x + J.w} ${J.y} Z`} fill="#a8987c" fillRule="evenodd" {...st()} />
        <path d={`M${J.x - 30} ${J.y + J.h + 30} L${J.x} ${J.y + J.h} L${J.x + J.w} ${J.y + J.h} L${J.x + J.w + 30} ${J.y + J.h + 30} Z`} fill="#c9bb9e" {...st(3)} />
        {[0.25, 0.5, 0.75].map((k) => <g key={k}><path d={`M${J.x + J.w * k} ${J.y} L${J.x + J.w * k} ${J.y + J.h}`} stroke={L} strokeWidth={13} /><path d={`M${J.x + J.w * k} ${J.y} L${J.x + J.w * k} ${J.y + J.h}`} stroke="#6f6a72" strokeWidth={6} /></g>)}
        {/* argola com corrente na parede */}
        <g transform="translate(400 430)">
          <rect x={-16} y={-10} width={32} height={20} rx={4} fill="#6f6a72" {...st(3)} />
          <circle cx={0} cy={26} r={20} fill="none" stroke={L} strokeWidth={10} /><circle cx={0} cy={26} r={20} fill="none" stroke="#8a8590" strokeWidth={4} />
          {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={6 + i * 4} cy={56 + i * 24} rx={8} ry={13} fill="none" stroke={L} strokeWidth={7} />)}
          {Array.from({ length: 5 }, (_, i) => <ellipse key={`c${i}`} cx={6 + i * 4} cy={56 + i * 24} rx={8} ry={13} fill="none" stroke="#8a8590" strokeWidth={3} />)}
        </g>
        {/* nicho com lamparina apagada */}
        <path d="M1240 430 L1240 340 Q1300 290 1360 340 L1360 430 Z" fill="#9a8a70" {...st()} />
        <path d="M1240 430 L1360 430 L1350 416 L1250 416 Z" fill="#c9bb9e" {...st(2.6)} />
        <g transform="translate(1300 416)"><LamparinaBarro /></g>
        {/* porta pesada com ferragens */}
        <path d={`M${P.x - 40} ${yP} L${P.x - 40} ${P.y - 40} L${P.x + P.w + 40} ${P.y - 40} L${P.x + P.w + 40} ${yP} L${P.x + P.w} ${yP} L${P.x + P.w} ${P.y} L${P.x} ${P.y} L${P.x} ${yP} Z`} fill="#c9bb9e" {...st()} />
        <path d={`M${P.x - 40} ${P.y - 40} L${P.x + P.w + 40} ${P.y - 40}`} stroke={L} strokeWidth={3} />
        <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="#9a6a44" {...st()} />
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${P.x + ((i + 1) * P.w) / 5} ${P.y} L${P.x + ((i + 1) * P.w) / 5} ${yP}`} stroke={L} strokeWidth={2.8} opacity={0.55} />)}
        {[0.16, 0.56, 0.86].map((k) => (
          <g key={k}>
            <rect x={P.x - 6} y={P.y + P.h * k} width={P.w + 12} height={22} rx={4} fill="#5e5a64" {...st(3)} />
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={P.x + 18 + i * ((P.w - 36) / 5)} cy={P.y + P.h * k + 11} r={4} fill="#8a8590" stroke={L} strokeWidth={1.8} />)}
          </g>
        ))}
        <rect x={P.x + P.w / 2 - 50} y={P.y + 110} width={100} height={70} rx={6} fill="#2a2228" {...st(3)} />
        {[-25, 0, 25].map((dx) => <path key={dx} d={`M${P.x + P.w / 2 + dx} ${P.y + 110} L${P.x + P.w / 2 + dx} ${P.y + 180}`} stroke="#6f6a72" strokeWidth={6} />)}
        <circle cx={P.x + 40} cy={P.y + P.h * 0.45} r={22} fill="none" stroke={L} strokeWidth={10} /><circle cx={P.x + 40} cy={P.y + P.h * 0.45} r={22} fill="none" stroke="#8a8590" strokeWidth={4} />
        {/* chão de lajes, esteira e cântaro */}
        <Piso y0={yP} vx={960} vy={340} corP="#bdb09a" passo={170} tipo="pedra" prof={7} />
        <path d="M40 940 L400 940 L430 1016 L0 1016 Z" fill="#d9bd8a" {...st()} />
        <path d={Array.from({ length: 12 }, (_, i) => `M${50 + i * 30} 944 L${10 + i * 36} 1012`).join(" ")} stroke={L} strokeWidth={2.2} opacity={0.35} />
        <path d="M90 936 C90 910 170 900 270 906 C330 910 350 926 346 940 Z" fill="#8a7a9a" {...st(3)} />
        <g transform="translate(500 900)">
          <path d="M-40 0 C-60 -30 -52 -80 -24 -96 L-18 -120 L18 -120 L24 -96 C52 -80 60 -30 40 0 Z" fill="#c97b63" {...st()} />
          <path d="M-22 -120 L22 -120" stroke={L} strokeWidth={9} strokeLinecap="round" />
          <path d="M28 -92 C60 -90 64 -50 40 -36" stroke={L} strokeWidth={6} fill="none" /><path d="M28 -92 C60 -90 64 -50 40 -36" stroke="#c97b63" strokeWidth={2} fill="none" />
        </g>
        {/* banco */}
        <rect x={R18.banco[0] - 150} y={R18.banco[1]} width={300} height={26} rx={6} fill={MAD3} {...st()} />
        {[-130, 104].map((dx) => <path key={dx} d={`M${R18.banco[0] + dx} ${R18.banco[1] + 26} L${R18.banco[0] + dx - 4} 880 L${R18.banco[0] + dx + 22} 880 L${R18.banco[0] + dx + 26} ${R18.banco[1] + 26} Z`} fill={MAD} {...st()} />)}
        {/* mesa de madeira com rolos, tinteiro e pena */}
        <path d={poly([[mt.x0 + 10, mt.topo - 20], [mt.x1 - 10, mt.topo - 20], [mt.x1, mt.topo], [mt.x0, mt.topo]])} fill={MADC} {...st()} />
        <rect x={mt.x0} y={mt.topo} width={mt.x1 - mt.x0} height={26} rx={4} fill={MAD3} {...st()} />
        {[mt.x0 + 16, mt.x1 - 46].map((x) => <path key={x} d={`M${x} ${mt.topo + 26} L${x + 2} 894 L${x + 28} 894 L${x + 30} ${mt.topo + 26} Z`} fill={MAD} {...st()} />)}
        <path d={`M${mt.x0 + 26} 850 L${mt.x1 - 26} 850`} stroke={L} strokeWidth={10} strokeLinecap="round" /><path d={`M${mt.x0 + 26} 850 L${mt.x1 - 26} 850`} stroke={MAD2} strokeWidth={4} strokeLinecap="round" />
        <Rolo x={mt.x1 - 80} y={mt.topo - 4} w={96} r={12} />
        <Rolo x={mt.x1 - 74} y={mt.topo - 28} w={80} r={11} c="#efd9ad" />
        <path d={`M${mt.x1 - 160} ${mt.topo - 4} L${mt.x1 - 164} ${mt.topo - 30} L${mt.x1 - 138} ${mt.topo - 30} L${mt.x1 - 142} ${mt.topo - 4} Z`} fill="#4a4060" {...st(2.6)} />
      </Tinge>
      {/* feixe de luz da janelinha */}
      <Tela>
        <Feixe id={`${id}fx`} pts={[[J.x, J.y], [J.x + J.w, J.y], [R18.luzChao[0] + 280, 1060], [R18.luzChao[0] - 220, 1060]]} corF="#ffe9b0" op={0.42} />
        <Brilho id={`${id}lc`} x={R18.luzChao[0]} y={R18.luzChao[1]} r={300} ry={70} corB="#ffe9b0" op={0.45} />
        <Brilho id={`${id}lj`} x={J.x + J.w / 2} y={J.y + J.h / 2} r={200} corB="#fff6dc" op={0.5} />
      </Tela>
      <Topo id={`${id}tp`} op={0.25} h={360} corV="#2a1d30" />
    </g>
  );
};

// ================================================================== MESA / PAPEL (cartas do gancho)
export const M18 = {
  /** folha de papel grande no centro (área livre para as 3 cartas e cartões) */
  papel: { x: 300, y: 140, w: 1320, h: 820 },
  centro: [960, 540] as Pt,
} as const;
const MesaPapelC: React.FC<{ id?: string }> = ({ id = "mp" }) => {
  const Pp = M18.papel;
  return (
    <g>
      <g filter="url(#t2)">
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <rect x={-40} y={-40 + i * 134} width={2000} height={134} fill={i % 2 ? "#b98557" : "#c08c5c"} stroke={L} strokeWidth={3} />
            <Fio d={`M${-40 + hs(i, 1) * 400} ${20 + i * 134} q300 ${-10 + hs(i, 2) * 20} 700 0 M${900 + hs(i, 3) * 300} ${50 + i * 134} q300 ${-10 + hs(i, 4) * 20} 800 4`} sw={2.4} op={0.3} cor={L} />
            {hs(i, 5) > 0.5 && <ellipse cx={200 + hs(i, 6) * 1500} cy={i * 134 + 30} rx={22} ry={9} fill="none" stroke={L} strokeWidth={2.4} opacity={0.35} />}
            <path d={`M${300 + hs(i, 7) * 1300} ${-40 + i * 134} L${300 + hs(i, 7) * 1300} ${94 + i * 134}`} stroke={L} strokeWidth={2.6} opacity={0.5} />
          </g>
        ))}
        {/* folha grande */}
        <g transform={`rotate(-0.8 ${M18.centro[0]} ${M18.centro[1]})`}>
          <rect x={Pp.x + 14} y={Pp.y + 18} width={Pp.w} height={Pp.h} fill="#3a2416" opacity={0.25} />
          <rect x={Pp.x} y={Pp.y} width={Pp.w} height={Pp.h} fill="#f6ead0" {...st()} />
          <rect x={Pp.x} y={Pp.y} width={Pp.w} height={Pp.h} fill="#fffaf0" opacity={0.4} filter="url(#ag2)" />
          {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${f1(Pp.x + 20 + hs(i, 1) * (Pp.w - 40))} ${f1(Pp.y + 20 + hs(i, 2) * (Pp.h - 40))} l${f1(6 + hs(i, 3) * 14)} ${f1(-3 + hs(i, 4) * 6)}`} stroke="#c9b48a" strokeWidth={2} opacity={0.45} strokeLinecap="round" />)}
          <path d={`M${Pp.x + Pp.w - 70} ${Pp.y} L${Pp.x + Pp.w} ${Pp.y + 70} L${Pp.x + Pp.w - 60} ${Pp.y + 60} Z`} fill="#e6d3ab" {...st(3)} />
        </g>
      </g>
      <g filter="url(#t2)">
        {/* tinteiro e pena (canto de cima à direita) */}
        <g transform="translate(1770 170)">
          <ellipse cx={0} cy={0} rx={62} ry={62} fill="#2a2a3a" opacity={0.25} transform="translate(8 10)" />
          <circle cx={0} cy={0} r={56} fill="#4a4060" {...st()} />
          <circle cx={0} cy={0} r={30} fill="#1d1a26" {...st(3)} />
          <path d="M-30 -36 q10 -10 26 -12" stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />
          <path d="M10 -6 C40 40 60 120 50 230 C30 150 16 70 4 -4 Z" fill="#fff6e4" {...st(3)} />
          <path d="M8 -4 C26 60 40 140 48 226" stroke={L} strokeWidth={2.4} fill="none" />
          <path d="M18 60 l-14 8 M26 100 l-16 10 M34 140 l-16 10 M22 60 l14 -2 M30 100 l16 -2" stroke={L} strokeWidth={2} opacity={0.4} />
        </g>
        {/* xícara de chá (embaixo à direita) */}
        <g transform="translate(1790 900)">
          <circle cx={6} cy={10} r={86} fill="#2a2a3a" opacity={0.2} />
          <circle cx={0} cy={0} r={84} fill="#fffaf0" {...st()} />
          <circle cx={0} cy={0} r={54} fill="#8fa3c0" {...st()} />
          <circle cx={0} cy={0} r={40} fill="#c98a4b" {...st(3)} />
          <path d="M-20 -16 q10 -10 26 -8" stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} strokeLinecap="round" />
          <path d="M50 -24 C84 -30 90 10 54 18" stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M50 -24 C84 -30 90 10 54 18" stroke="#8fa3c0" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        {/* raminho de oliveira (embaixo à esquerda) */}
        <g transform="translate(150 930) rotate(-24)">
          <path d="M-90 0 C-30 -10 30 -6 100 -20" stroke="#6f6a45" strokeWidth={5} fill="none" strokeLinecap="round" />
          {Array.from({ length: 8 }, (_, i) => { const x = -70 + i * 22, y = -4 - i * 1.6; return <ellipse key={i} cx={x} cy={y + (i % 2 ? 14 : -14)} rx={18} ry={7} fill="#9fb08a" {...st(2.4)} transform={`rotate(${i % 2 ? 30 : -30} ${x} ${y + (i % 2 ? 14 : -14)})`} />; })}
          <circle cx={104} cy={-22} r={9} fill="#5e5a74" {...st(2.4)} />
        </g>
        {/* dois livrinhos à esquerda */}
        <g transform="translate(150 520) rotate(8)">
          <rect x={-90} y={-130} width={170} height={240} rx={8} fill="#8f3427" {...st()} />
          <rect x={-70} y={-110} width={130} height={200} rx={4} fill="none" stroke={OURO} strokeWidth={3} />
          <path d="M-90 -120 L-90 100" stroke={L} strokeWidth={8} />
        </g>
      </g>
    </g>
  );
};

// ================================================================== DIA NA RUA (tela dividida: "de dia")
export const DR18 = {
  /** calçada: pés de quem está na rua */
  calcada: 850,
  centro: [960, 850] as Pt,
} as const;
const Predio: React.FC<{ x: number; w: number; h: number; c: string; base: number; janelas?: number; toldo?: string; porta?: boolean }> = ({ x, w, h, c, base, janelas = 2, toldo, porta = true }) => {
  const y = base - h;
  const rows = Math.max(1, Math.floor((h - 140) / 110));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={c} {...st()} />
      <rect x={x - 8} y={y - 16} width={w + 16} height={20} rx={4} fill={cor(c, "#ffffff", 0.35)} {...st()} />
      {Array.from({ length: rows }, (_, r) => Array.from({ length: janelas }, (_, j) => {
        const jw = Math.min(64, (w - 40) / janelas - 30), jx = x + ((j + 0.5) * w) / janelas - jw / 2, jy = y + 40 + r * 110;
        return (
          <g key={`${r}-${j}`}>
            <rect x={jx} y={jy} width={jw} height={70} rx={4} fill="#a9cde3" {...st(3)} />
            <path d={`M${jx + jw / 2} ${jy} L${jx + jw / 2} ${jy + 70} M${jx} ${jy + 34} L${jx + jw} ${jy + 34}`} stroke={L} strokeWidth={2.6} />
            <path d={`M${jx + 8} ${jy + 26} L${jx + 20} ${jy + 10}`} stroke="#fff" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
            <rect x={jx - 6} y={jy + 70} width={jw + 12} height={10} rx={3} fill="#fffaf0" {...st(2.4)} />
          </g>
        );
      }))}
      {toldo && (
        <g>
          <path d={`M${x + 10} ${base - 150} L${x + w - 10} ${base - 150} L${x + w + 6} ${base - 100} L${x - 6} ${base - 100} Z`} fill="#fffaf0" {...st()} />
          <clipPath id={`tld${x}`}><path d={`M${x + 10} ${base - 150} L${x + w - 10} ${base - 150} L${x + w + 6} ${base - 100} L${x - 6} ${base - 100} Z`} /></clipPath>
          <g clipPath={`url(#tld${x})`}>{Array.from({ length: Math.ceil(w / 40) + 1 }, (_, i) => <rect key={i} x={x - 6 + i * 40} y={base - 160} width={20} height={70} fill={toldo} />)}</g>
          <path d={`M${x + 10} ${base - 150} L${x + w - 10} ${base - 150} L${x + w + 6} ${base - 100} L${x - 6} ${base - 100} Z`} fill="none" {...st()} />
          <rect x={x + 24} y={base - 94} width={w - 48} height={80} rx={4} fill="#cfe3ea" {...st(3)} />
        </g>
      )}
      {porta && !toldo && <path d={`M${x + w / 2 - 30} ${base} L${x + w / 2 - 30} ${base - 96} Q${x + w / 2} ${base - 116} ${x + w / 2 + 30} ${base - 96} L${x + w / 2 + 30} ${base} Z`} fill="#8a5631" {...st(3)} />}
    </g>
  );
};
const DiaRuaC: React.FC<{ id?: string }> = ({ id = "dr" }) => {
  const b = 770;
  return (
    <g>
      <Ceu2 tipo="dia" id={`${id}c`} />
      <g filter="url(#t2)">
        <Sol2 x={1640} y={150} r={68} />
        <Nuvem2 x={360} y={200} s={1.3} /><Nuvem2 x={1100} y={140} s={0.9} espelha /><Nuvem2 x={1900} y={330} s={0.8} />
        <Passaros2 pts={[[760, 250, 0.8], [810, 230, 0.6]]} />
        {/* prédios ao fundo (lavados) */}
        {[[60, 140, 420], [520, 160, 380], [1300, 150, 440], [1700, 180, 400]].map(([x, w, h], i) => (
          <g key={i}><rect x={x} y={b - 60 - h} width={w} height={h} fill="#dfe7ea" stroke={LONGE} strokeWidth={2.6} />
            {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M${x + 20} ${b - 30 - h + r * 60} L${x + w - 20} ${b - 30 - h + r * 60}`} stroke={LONGE} strokeWidth={2.4} opacity={0.6} strokeDasharray="22 14" />)}
          </g>
        ))}
        {/* sobrados coloridos */}
        <Predio x={-20} w={260} h={360} c="#f2c9a8" base={b} janelas={2} />
        <Predio x={240} w={220} h={300} c="#cfe2c8" base={b} janelas={2} toldo="#c2513a" />
        <Predio x={460} w={280} h={420} c="#f6e3a8" base={b} janelas={3} />
        <Predio x={740} w={240} h={330} c="#c9dbe9" base={b} janelas={2} toldo="#7fa3c4" />
        <Predio x={980} w={260} h={390} c="#f2d0c4" base={b} janelas={2} />
        <Predio x={1240} w={220} h={300} c="#e7dcc4" base={b} janelas={2} toldo="#9db48a" />
        <Predio x={1460} w={260} h={440} c="#d9cce6" base={b} janelas={3} />
        <Predio x={1720} w={240} h={340} c="#f2c9a8" base={b} janelas={2} />
        {/* calçada, meio-fio, rua */}
        <rect x={-40} y={b} width={2000} height={DR18.calcada + 10 - b} fill="#e6dcc8" {...st()} />
        <path d={Array.from({ length: 34 }, (_, i) => `M${-40 + i * 60} ${b} L${-60 + i * 62} ${DR18.calcada + 10}`).join(" ")} stroke={L} strokeWidth={2.2} opacity={0.25} />
        <rect x={-40} y={DR18.calcada + 10} width={2000} height={22} fill="#cfc4ae" {...st()} />
        <rect x={-40} y={DR18.calcada + 32} width={2000} height={300} fill="#a49c98" {...st()} />
        <path d={Array.from({ length: 12 }, (_, i) => `M${-20 + i * 180} 1000 L${70 + i * 180} 1000`).join(" ")} stroke="#fffaf0" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
        {/* poste, árvore, placa de ônibus */}
        <g transform="translate(300 846)">
          <path d="M0 0 L0 -380" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 0 L0 -380" stroke="#5e6a72" strokeWidth={7} strokeLinecap="round" />
          <path d="M0 -380 C0 -410 30 -420 60 -410" stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M0 -380 C0 -410 30 -420 60 -410" stroke="#5e6a72" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M40 -414 L84 -414 L76 -396 L48 -396 Z" fill="#fbe2a0" {...st(3)} />
        </g>
        <Arvore2 x={1560} y={846} s={1.15} seed={7} />
        <rect x={1520} y={830} width={80} height={20} rx={4} fill="#b8a98e" {...st(3)} />
        <g transform="translate(560 846)">
          <path d="M0 0 L0 -230" stroke={L} strokeWidth={10} /><path d="M0 0 L0 -230" stroke="#9aa4ab" strokeWidth={4} />
          <circle cx={0} cy={-250} r={34} fill="#3e5878" {...st()} />
          <rect x={-16} y={-262} width={32} height={22} rx={5} fill="#fffaf0" {...st(2.4)} />
        </g>
        <Tufos pts={[[1490, 846, 0.7], [1640, 846, 0.7]]} cor="#6f8a45" />
      </g>
    </g>
  );
};

// ================================================================== CÉU DE GLÓRIA ("a minha graça te basta")
export const GL18 = { luz: [960, 300] as Pt } as const;
const CeuGloriaC: React.FC<{ id?: string }> = ({ id = "cg" }) => {
  const [lx, ly] = GL18.luz;
  return (
    <g>
      <Ceu2 tipo="gloria" id={`${id}c`} />
      <g opacity={0.5}>
        {Array.from({ length: 22 }, (_, i) => { const t0 = (i / 22) * Math.PI * 2, t1 = t0 + (Math.PI / 22) * 0.9, R = 2400; return <path key={i} d={`M${lx} ${ly} L${f1(lx + Math.cos(t0) * R)} ${f1(ly + Math.sin(t0) * R)} L${f1(lx + Math.cos(t1) * R)} ${f1(ly + Math.sin(t1) * R)} Z`} fill="#f6c860" opacity={0.5} />; })}
      </g>
      <Brilho id={`${id}g`} x={lx} y={ly} r={760} corB="#fff6d8" op={0.95} />
      <Brilho id={`${id}g2`} x={lx} y={ly} r={300} corB="#ffffff" op={0.85} />
      <g filter="url(#t2)">
        <Nuvem2 x={170} y={290} s={1.6} cor="#fff8e6" linha="#c9a06a" sw={3.6} />
        <Nuvem2 x={1760} y={330} s={1.5} cor="#fff8e6" linha="#c9a06a" sw={3.6} espelha />
        <Nuvem2 x={440} y={560} s={0.8} cor="#fff8e6" linha="#c9a06a" sw={3} op={0.85} espelha />
        <Nuvem2 x={1500} y={600} s={0.7} cor="#fff8e6" linha="#c9a06a" sw={3} op={0.85} />
        {[[-60, 40, 1.9], [330, 76, 2.2], [760, 60, 2.0], [1180, 80, 2.3], [1600, 50, 2.0], [1980, 70, 2.1]].map(([x, dy, s], i) => <Nuvem2 key={i} x={x} y={930 + dy} s={s} cor="#fff8e6" linha="#c9a06a" sw={3.6} espelha={i % 2 === 1} />)}
        <rect x={-40} y={1020} width={2000} height={100} fill="#fff8e6" />
        {Array.from({ length: 14 }, (_, i) => { const x = 120 + hs(i, 1) * 1680, y = 120 + hs(i, 2) * 640; if (Math.hypot(x - lx, y - ly) < 330) return null; return <path key={i} d={estrela(x, y, 8 + hs(i, 3) * 12)} fill="#f2c14e" stroke={L} strokeWidth={2} opacity={0.85} />; })}
      </g>
    </g>
  );
};

// ================================================================== REGISTRO
export const QuartoMadrugada: React.FC<{ id?: string }> = ({ id = "qm" }) => <Quarto id={id} lay={Q18} m={TINT18.noite} />;
export const QuartoMadrugadaPaz: React.FC<{ id?: string }> = ({ id = "qp" }) => <Quarto id={id} lay={Q18} m={TINT18.paz} paz />;
export const NoiteQuarto: React.FC<{ id?: string }> = ({ id = "nq" }) => <Quarto id={id} lay={QN18} m={TINT18.escuro} escuro />;
export const PalacioNoite = PalacioNoiteC;
export const CavernaDeserto = CavernaDesertoC;
export const CeuDeserto = CeuDesertoC;
export const Banheiro = BanheiroC;
export const EstradaTarde = EstradaTardeC;
export const Getsemani = GetsemaniC;
export const CelaRomana = CelaRomanaC;
export const MesaPapel = MesaPapelC;
export const DiaRua = DiaRuaC;
export const CeuGloria = CeuGloriaC;

/** nome do fundo → componente (desenha 1920×1080 em coordenadas de tela) */
export const CENARIOS18: Record<string, React.FC<{ id?: string }>> = {
  quartoMadrugada: QuartoMadrugada,
  quartoMadrugadaPaz: QuartoMadrugadaPaz,
  palacioNoite: PalacioNoite,
  cavernaDeserto: CavernaDeserto,
  ceuDeserto: CeuDeserto,
  banheiro: Banheiro,
  estradaTarde: EstradaTarde,
  getsemani: Getsemani,
  celaRomana: CelaRomana,
  mesaPapel: MesaPapel,
  diaRua: DiaRua,
  noiteQuarto: NoiteQuarto,
  ceuGloria: CeuGloria,
};
export const NOMES18: string[] = Object.keys(CENARIOS18);

/** cenário ao vivo pelo nome (svg 1920×1080 com os filtros) */
export const Cenario18: React.FC<{ n: string; id?: string; children?: React.ReactNode }> = ({ n, id, children }) => {
  const C = CENARIOS18[n];
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <TintaDefs ferver={false} /><Defs2 />
      {C && <C id={id ?? n} />}
      {children}
    </svg>
  );
};

export const Fundos18: React.FC<{ nomes: string[] }> = ({ nomes }) => {
  const f = useCurrentFrame();
  const n = nomes[Math.min(f, nomes.length - 1)];
  return <AbsoluteFill><Cenario18 n={n} /></AbsoluteFill>;
};

// ================================================================== PEÇAS VIVAS (por cima do PNG, mesmas coordenadas)

/** Cobertor + estrado da cama da ovelha, para pôr POR CIMA da ovelha deitada (mesma posição/luz do PNG).
 *  `cena` escolhe o quarto; `k` 0 = luz de madrugada (azul) → 1 = luz de paz (dourada) — só no quartoMadrugada.
 *  `puxa` (px) desce a borda do cobertor; `corpo` desenha o volume do corpo debaixo do cobertor. */
export const CamaFrente: React.FC<{ cena?: "quartoMadrugada" | "noiteQuarto"; k?: number; puxa?: number; corpo?: boolean; id?: string }> = ({ cena = "quartoMadrugada", k = 0, puxa = 0, corpo = true, id = "cf18" }) => {
  const lay = cena === "noiteQuarto" ? QN18 : Q18;
  const m = cena === "noiteQuarto" ? TINT18.escuro : mixM(TINT18.noite, TINT18.paz, k);
  return (
    <Tinge id={`${id}T`} m={m}>
      <g transform={`translate(${lay.cx} ${lay.cy})`}><CamaFrenteLocal id={id} puxa={puxa} corpo={corpo} /></g>
    </Tinge>
  );
};

/** Chama da lamparina com brilho. (x, y) = ponta do pavio (padrão: lamparina do palacioNoite). `a` = tempo (s). */
export const ChamaLamparina: React.FC<{ a: number; x?: number; y?: number; s?: number; brilho?: number }> = ({ a, x = P18.chama[0], y = P18.chama[1], s = 1, brilho = 1 }) => {
  const fl = 1 + 0.1 * Math.sin(a * 13) + 0.06 * Math.sin(a * 21 + 1), sk = 6 * Math.sin(a * 7.3) + 3 * Math.sin(a * 11.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Tela>
        <circle cx={0} cy={-20} r={150 * (0.95 + 0.05 * fl)} fill="#ffb75c" opacity={0.35 * brilho} filter="url(#nev2)" />
        <circle cx={0} cy={-18} r={46} fill="#ffe3a0" opacity={0.5 * brilho} filter="url(#bri2)" />
      </Tela>
      <g transform={`scale(1 ${f1(fl)}) skewX(${f1(sk)})`} filter="url(#t2)">
        <path d="M0 -46 C12 -32 16 -14 0 0 C-16 -14 -12 -32 0 -46 Z" fill="#f2a83c" stroke={L} strokeWidth={3.2} strokeLinejoin="round" />
        <path d="M0 -30 C5 -22 6 -10 0 -4 C-6 -10 -5 -22 0 -30 Z" fill="#fde7a0" />
      </g>
    </g>
  );
};

/** Nuvem que passa na frente da lua (Getsêmani: "a lua some atrás de nuvem"). `k` 0 = nuvem à esquerda, 1 = lua coberta.
 *  Desenha também o escurecimento do halo. Padrão: lua do getsemani. */
export const LuaNuvem: React.FC<{ a?: number; k: number; x?: number; y?: number; r?: number }> = ({ a = 0, k, x = G18.lua[0], y = G18.lua[1], r = G18.luaR }) => {
  const kk = c01(k), e = kk * kk * (3 - 2 * kk);
  const nx = x - r * 3.4 + e * r * 3.5 + 6 * Math.sin(a * 0.6);
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.4} fill="#141b38" opacity={0.35 * e} filter="url(#nev2)" />
      <g filter="url(#t2)">
        <Nuvem2 x={nx} y={y + r * 0.15} s={r / 46} cor="#6f7aae" linha="#2a3463" />
        <Nuvem2 x={nx - r * 1.3} y={y + r * 0.6} s={r / 70} cor="#636ea2" linha="#2a3463" espelha />
      </g>
    </g>
  );
};

/** estrelas que piscam (por cima de qualquer céu noturno) */
export const EstrelasPisca: React.FC<{ a: number; n?: number; seed?: number; y1?: number; x0?: number; x1?: number }> = ({ a, n = 14, seed = 5, y1 = 560, x0 = 0, x1 = 1920 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + hs(i, seed) * (x1 - x0), y = 30 + hs(i, seed + 1) * (y1 - 30), s = 6 + hs(i, seed + 2) * 8;
      const tw = c01(0.5 + 0.5 * Math.sin(a * (1.6 + hs(i, seed + 3) * 2.4) + i * 1.7));
      return <path key={i} d={estrela(x, y, s * (0.7 + 0.5 * tw))} fill="#fdf3cf" opacity={0.3 + 0.7 * tw} />;
    })}
  </g>
);

/** poeirinha brilhando no feixe da janelinha da cela */
export const PoeiraFeixe: React.FC<{ a: number; n?: number }> = ({ a, n = 26 }) => {
  const J = R18.janela;
  return (
    <Tela>
      {Array.from({ length: n }, (_, i) => {
        const u = (hs(i, 1) + a * (0.015 + hs(i, 2) * 0.02)) % 1;
        const yy = mix(J.y + J.h, 1040, u), cx = mix(J.x + J.w / 2, R18.luzChao[0] + 30, u) + (hs(i, 3) - 0.5) * mix(J.w, 460, u) + 10 * Math.sin(a * 0.8 + i);
        const op = Math.sin(u * Math.PI) * (0.5 + 0.5 * Math.sin(a * 2 + i * 1.3));
        return <circle key={i} cx={cx} cy={yy} r={2 + hs(i, 4) * 3} fill="#fff6d0" opacity={op} />;
      })}
    </Tela>
  );
};

/** luz extra na fresta da porta do banheiro (k 0..1; pode virar dourada com `dourada`) */
export const FrestaLuz: React.FC<{ a: number; k?: number; dourada?: number }> = ({ a, k = 1, dourada = 0 }) => {
  const P = B18.porta, yP = B18.parede, c = cor("#ffcf7a", "#ffd24a", dourada), fl = 0.9 + 0.1 * Math.sin(a * 3);
  return (
    <g>
      <Tela>
        <path d={`M${P.x + 10} ${yP + 2} L${P.x + P.w - 10} ${yP + 2} L${P.x + P.w + 160} 960 L${P.x - 160} 960 Z`} fill={c} opacity={0.35 * k * fl} filter="url(#bri2)" />
        <path d={`M${P.x + P.w - 2} ${P.y + 10} L${P.x + P.w + 2} ${P.y + 10} L${P.x + P.w + 2} ${yP} L${P.x + P.w - 2} ${yP} Z`} fill={c} opacity={0.7 * k * dourada} filter="url(#bri2)" />
      </Tela>
      <rect x={P.x + 4} y={yP - 7} width={P.w - 8} height={6} rx={2} fill="#fff1c8" opacity={k} />
    </g>
  );
};
