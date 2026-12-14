// Curto 03 — cenas da ovelha ("você"): o loop da última oração (3 vezes, cada uma num enquadramento) e o item 3.
// Regra de luz: SÓ O FUNDO escurece (multiply + vinheta). A ovelha fica clara, com luz de recorte (filtro ov3rim)
// e uma poça de luz no chão. Luar diagonal pela janela nos planos "a última"; luz de cima no item 3, que vira o
// feixe quente do Espírito (bordas macias, raios que respiram, poeira subindo) e enche o quarto no fim.
import { React, Easing, COR, FONTE, Etiqueta, Ov, Brilhos, ir, q, pk, Lagrima, Quadro, M, T, VERM, VERDE, Cabec, w } from "./comum";
import type { Plano, Pt } from "./comum";
import { acao, balanco, amassa } from "../../estilo/dinamica";
import type { Expr2 } from "../../estilo/v2/ovelha2";

const K = 1920 / 1080; // escala do fundo (1920x1080 → altura 1920)
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const L = "#3b2416";
const AGUA = "#bfe0f0";
const LUAR = "#b4c8ff", OURO = "#ffdc8e";

// ovelha no chão do quarto: mesma marca em todos os planos (pés em OY), escala grande
const OX = 540, OY = 1445, OS = 2.65;
const MAO_JOELHO: Pt = [-58, -80];

// ------------------------------------------------------------------ filtros (ids próprios deste módulo)
const Defs3: React.FC<{ rim: string; rimK: number }> = ({ rim, rimK }) => (
  <defs>
    <filter id="ov3rim" x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
      <feOffset in="SourceAlpha" dy={-5} result="d" />
      <feGaussianBlur in="d" stdDeviation={11} result="b" />
      <feFlood floodColor={rim} floodOpacity={rimK} />
      <feComposite in2="b" operator="in" result="g" />
      <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    {[4, 8, 16, 30, 46].map((s) => (
      <filter key={s} id={`ov3b${s}`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={s} /></filter>
    ))}
    <radialGradient id="ov3vinQ" cx={540} cy={1050} r={1150} gradientUnits="userSpaceOnUse">
      <stop offset={0.35} stopColor="#7a4a1c" stopOpacity={0} /><stop offset={1} stopColor="#5a3412" stopOpacity={0.75} />
    </radialGradient>
    <radialGradient id="ov3vin" cx={540} cy={1120} r={1250} gradientUnits="userSpaceOnUse">
      <stop offset={0.22} stopColor="#120f26" stopOpacity={0} />
      <stop offset={0.7} stopColor="#120f26" stopOpacity={0.55} />
      <stop offset={1} stopColor="#0b0a1a" stopOpacity={0.9} />
    </radialGradient>
  </defs>
);

// ------------------------------------------------------------------ quarto à noite (só o fundo)
/** escurece o fundo, pinta a janela de noite (lua, estrelas) e acende a lamparina fraca. `cx` = o mesmo do plano. */
const Noite: React.FC<{ a: number; cx: number; esc: number; quente?: number }> = ({ a, cx, esc, quente = 0 }) => {
  const bx = (x: number) => 540 + (x - cx) * K, by = (y: number) => y * K;
  const x0 = bx(301), x1 = bx(519), y0 = by(178), y1 = by(519), ya = by(246), xm = bx(409.5), ym = by(359.5);
  const vid = `M${x0} ${y1} L${x0} ${ya} A${(x1 - x0) / 2} ${ya - y0} 0 0 1 ${x1} ${ya} L${x1} ${y1} Z`;
  const lx = x0 + (x1 - x0) * 0.7, ly = y0 + (y1 - y0) * 0.27, lr = 36;
  const fx = bx(900), fy = by(326);
  const noite = 1;
  return (
    <g>
      <defs>
        <linearGradient id="ov3vid" x1={0} y1={y0} x2={0} y2={y1} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#17204a" /><stop offset={1} stopColor="#3b5290" />
        </linearGradient>
      </defs>
      {esc > 0.001 && <rect x={-400} y={-400} width={1880} height={2720} fill={cor("#5b5f9c", "#e9b979", quente)} opacity={esc} style={{ mixBlendMode: "multiply" }} />}
      {esc > 0.001 && <rect x={-400} y={-400} width={1880} height={2720} fill="url(#ov3vin)" opacity={esc} />}
      {/* janela de noite */}
      <g opacity={noite}>
        <path d={vid} fill="url(#ov3vid)" />
        <circle cx={lx} cy={ly} r={lr * 2.4} fill="#c9d8ff" opacity={0.35} filter="url(#ov3b16)" />
        <path d={`M${lx} ${ly - lr} A${lr} ${lr} 0 1 0 ${lx} ${ly + lr} A${lr * 0.62} ${lr} 0 1 1 ${lx} ${ly - lr} Z`} fill="#f6efcf" stroke={L} strokeWidth={3} strokeLinejoin="round" transform={`rotate(-18 ${lx} ${ly})`} />
        {[[0.2, 0.42, 7], [0.36, 0.2, 5], [0.86, 0.6, 6], [0.15, 0.78, 4], [0.62, 0.86, 5]].map(([u, v, r], i) => {
          const R = r * (0.6 + 0.4 * Math.abs(Math.sin(a * 2.1 + i * 1.9)));
          const sx = x0 + (x1 - x0) * u, sy = y0 + (y1 - y0) * v;
          return <path key={i} d={`M${sx} ${sy - R} Q${sx} ${sy} ${sx + R} ${sy} Q${sx} ${sy} ${sx} ${sy + R} Q${sx} ${sy} ${sx - R} ${sy} Q${sx} ${sy} ${sx} ${sy - R} Z`} fill="#fff6d6" />;
        })}
        <g fill="none" stroke={L} strokeWidth={8} strokeLinecap="round">
          <path d={vid} strokeLinejoin="round" />
          <path d={`M${xm} ${y0 + 2} L${xm} ${y1} M${x0} ${ym} L${x1} ${ym}`} />
        </g>
      </g>
      {/* lamparina da parede: chama fraca que tremula */}
      <circle cx={fx} cy={fy} r={70 + 6 * Math.sin(a * 9)} fill="#ffcf7a" opacity={0.45 * noite} filter="url(#ov3b16)" style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/** luar: faixa diagonal da janela até o chão em volta da ovelha + desenho da janela projetado no chão */
const Luar: React.FC<{ a: number; cx: number; k: number; alvo: number }> = ({ a, cx, k, alvo }) => {
  if (k <= 0.005) return null;
  const bx = (x: number) => 540 + (x - cx) * K, by = (y: number) => y * K;
  const x0 = bx(301), x1 = bx(519), y0 = by(250), y1 = by(519);
  const py = OY - 70, ph = 150, pw = 470, sk = 150; // mancha no chão (paralelogramo)
  const p = [[alvo - pw / 2 - sk * 0.2, py], [alvo + pw / 2 - sk * 0.2, py], [alvo + pw / 2 + sk, py + ph], [alvo - pw / 2 + sk, py + ph]];
  const lerp = (u: number, v: number): Pt => { // ponto (u,v) dentro do paralelogramo
    const top: Pt = [mix(p[0][0], p[1][0], u), py], bot: Pt = [mix(p[3][0], p[2][0], u), py + ph];
    return [mix(top[0], bot[0], v), mix(top[1], bot[1], v)];
  };
  const vidro = (u0: number, u1: number, v0: number, v1: number) => [lerp(u0, v0), lerp(u1, v0), lerp(u1, v1), lerp(u0, v1)].map((q2) => q2.join(" ")).join(" L");
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={k}>
      <defs>
        <linearGradient id="ov3lg" x1={x1} y1={y0} x2={alvo} y2={py + ph} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor={LUAR} stopOpacity={0.55} /><stop offset={0.6} stopColor={LUAR} stopOpacity={0.28} /><stop offset={1} stopColor={LUAR} stopOpacity={0.4} />
        </linearGradient>
      </defs>
      <path d={`M${x0} ${y0} L${x1} ${y0 - 40} L${p[1][0] + 40} ${p[1][1]} L${p[2][0]} ${p[2][1]} L${p[3][0]} ${p[3][1]} L${x0} ${y1} Z`} fill="url(#ov3lg)" filter="url(#ov3b30)" />
      <g fill="#cbd9ff" opacity={0.75} filter="url(#ov3b8)">
        <path d={`M${vidro(0, 0.47, 0, 0.45)} Z`} /><path d={`M${vidro(0.53, 1, 0, 0.45)} Z`} />
        <path d={`M${vidro(0, 0.47, 0.55, 1)} Z`} /><path d={`M${vidro(0.53, 1, 0.55, 1)} Z`} />
      </g>
      <Poeira a={a} n={14} sem={3} f={(u, v) => [mix(mix(x0, x1, 0.6), lerp(0.5, 0.5)[0], v) + (u - 0.5) * mix(220, 420, v), mix(mix(y0, y1, 0.5), py, v)]} cor="#e3ebff" />
    </g>
  );
};

/** grãos de poeira na luz: `f(u, v)` leva (largura 0..1, comprimento 0..1) ao ponto; v sobe devagar */
const Poeira: React.FC<{ a: number; n: number; sem: number; f: (u: number, v: number) => Pt; cor: string; vel?: number }> = ({ a, n, sem, f, cor: c, vel = 0.035 }) => (
  <g fill={c}>
    {Array.from({ length: n }, (_, i) => {
      const v = 1 - (((hs(i, sem) + a * vel * (0.5 + hs(i, sem + 1))) % 1) + 1) % 1;
      const u = hs(i, sem + 2) + 0.05 * Math.sin(a * 0.7 + i * 2.3);
      const [x, y] = f(u, v);
      const r = 2.2 + 3.6 * hs(i, sem + 3);
      const op = (0.45 + 0.55 * Math.abs(Math.sin(a * 1.6 + i * 2.7))) * Math.sin(Math.PI * c01(v)) ;
      const xx = x + 10 * Math.sin(a * 0.9 + i);
      return <g key={i} opacity={op}><circle cx={xx} cy={y} r={r * 2.6} opacity={0.35} filter="url(#ov3b4)" /><circle cx={xx} cy={y} r={r * 0.8} /></g>;
    })}
  </g>
);

/** feixe de luz de cima: bordas macias, núcleo, raios que respiram, poça no chão e poeira subindo.
 *  `desce` 0→1 = a luz descendo do alto até o chão; `quente` 0 = luz fria da noite · 1 = ouro. */
const Facho: React.FC<{ a: number; id: string; x?: number; larg: number; k: number; desce?: number; quente: number; base?: number }> = ({ a, id, x = OX, larg, k, desce = 1, quente, base = OY + 30 }) => {
  if (k <= 0.005) return null;
  const topo = -420, l0 = larg * 0.38, l1 = larg;
  const f = desce * 1.32;
  const op = (t: number) => (t <= f - 0.32 ? 1 - 0.25 * t : t >= f ? 0 : (1 - 0.25 * t) * (1 - (t - (f - 0.32)) / 0.32));
  const fora = cor("#8fa8ff", "#ffc867", quente), meio = cor("#c9d6ff", "#ffe6a6", quente), dentro = cor("#eef2ff", "#fffaf0", quente);
  const poly = (w0: number, w1: number, dx = 0) => `M${x - w0 + dx} ${topo} L${x + w0 + dx} ${topo} L${x + w1 + dx * 1.6} ${base} L${x - w1 + dx * 1.6} ${base} Z`;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={k}>
      <defs>
        <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1={0} y1={topo} x2={0} y2={base + 140}>
          {Array.from({ length: 17 }, (_, i) => <stop key={i} offset={i / 16} stopColor="#fff" stopOpacity={c01(op(i / 16))} />)}
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-500} y={-600} width={2080} height={3000}>
          <rect x={-500} y={-600} width={2080} height={3000} fill={`url(#${id}g)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
        <path d={poly(l0 * 1.25, l1 * 1.3)} fill={fora} opacity={0.42} filter="url(#ov3b46)" />
        <path d={poly(l0, l1)} fill={meio} opacity={0.5} filter="url(#ov3b30)" />
        <path d={poly(l0 * 0.42, l1 * 0.45)} fill={dentro} opacity={0.6} filter="url(#ov3b16)" />
        {Array.from({ length: 7 }, (_, i) => {
          const u = i / 6 - 0.5, br = 0.5 + 0.5 * Math.sin(a * (0.7 + 0.15 * i) + i * 1.9);
          return <path key={i} d={poly(7 + 5 * hs(i, 4), 22 + 30 * hs(i, 5), u * l0 * 1.5)} fill={dentro} opacity={0.12 + 0.3 * br} filter="url(#ov3b8)" />;
        })}
        <ellipse cx={x} cy={base - 30} rx={l1 * 1.15} ry={95} fill={meio} opacity={0.75} filter="url(#ov3b30)" />
      </g>
      <g mask={`url(#${id}m)`} style={{ mixBlendMode: "normal" }}>
        <Poeira a={a} n={34} sem={11} cor="#fffbea" f={(u, v) => { const y = mix(topo + 200, base - 40, v); const wy = mix(l0, l1, (y - topo) / (base - topo)); return [x + (u - 0.5) * wy * 1.5, y]; }} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ a ovelha ("você")
/** soluço: puxadas rápidas de ar, irregulares (0..1) */
const soluco = (a: number, t0: number) => {
  if (a < t0) return 0;
  const ph = (a - t0) * 1.7 + 0.22 * Math.sin(a * 1.3);
  const n = Math.floor(ph), f = ph - n;
  const amp = 0.55 + 0.45 * hs(n, 7);
  return c01((a - t0) / 0.3) * amp * (f < 0.15 ? Easing.out(Easing.quad)(f / 0.15) : Math.exp(-(f - 0.15) * 6));
};
type Choro = { t0: number; t1: number; per: number; lado?: number };
type OvP = {
  a: number; x?: number; y?: number; s?: number; expr: Expr2; olho: Pt; incl?: number; orelha?: number; vira?: number; boca?: number;
  maoE: Pt; maoD: Pt; sob?: number; sobT0?: number; cai?: Choro; sobe?: Choro; rim: string; rimK: number; ss?: Pt; luz?: number;
};
/** lágrimas: momento de cada uma (com variação) e o lado do rosto */
const gotas = (c: Choro, a: number, dur: number) => {
  const out: { k: number; t: number; lado: number }[] = [];
  for (let k = 0; ; k++) {
    const t = c.t0 + k * c.per + (k ? (hs(k, 5) - 0.5) * c.per * 0.6 : 0);
    if (t > c.t1 || t > a) break;
    if (a - t < dur) out.push({ k, t, lado: (c.lado ?? -1) * (k % 2 ? -1 : 1) * (hs(k, 8) > 0.85 ? -1 : 1) });
  }
  return out;
};
const T_INCHA = 0.22, T_ESCORRE = 0.62, T_CAI = 1.0, T_FIM = 1.45;

const Ovelhinha: React.FC<OvP> = ({ a, x = OX, y = OY, s = OS, expr, olho, incl = 0, orelha = 0, vira = 0, boca, maoE, maoD, sob = 0, sobT0 = 0, cai, sobe, rim, rimK, ss = [1, 1], luz = 0 }) => {
  const Ls = sob > 0 ? sob * soluco(a, sobT0) : 0;
  const br = Math.sin(a * Math.PI * 2 * 0.3);
  const sx = ss[0] * (1 + 0.008 * br - 0.016 * Ls), sy = ss[1] * (1 + 0.012 * br + 0.03 * Ls);
  const inc = incl + Ls * 2.6;
  const mE: Pt = [maoE[0] - Ls * 2, maoE[1] - Ls * 8], mD: Pt = [maoD[0] + Ls * 2, maoD[1] - Ls * 8];
  const or = c01(orelha + Ls * 0.14);
  const dx = vira * 16;
  // cabeça → corpo (sentada: +18 e inclinação em volta do pescoço) → chão (escala do corpo)
  const cab = (p: Pt): Pt => {
    const r = (inc * Math.PI) / 180, X = p[0], Y = p[1] + 134;
    return [X * Math.cos(r) - Y * Math.sin(r), X * Math.sin(r) + Y * Math.cos(r) - 134 + 18];
  };
  const olhoX = (l: number) => (l < 0 ? -25 * (1 - 0.16 * Math.max(0, -vira)) : 25 * (1 - 0.16 * Math.max(0, vira))) + dx;
  const ini = (l: number): Pt => [olhoX(l) + l * 4, -178];
  const borda = (l: number): Pt => [l * 45 + dx * 0.5, -146];
  // parte no rosto (acompanha cabeça e soluço)
  const noRosto: React.ReactNode[] = [];
  const noChao: React.ReactNode[] = [];
  if (cai) for (const g of gotas(cai, a, T_FIM)) {
    const u = a - g.t, l = g.lado;
    if (u < T_ESCORRE) {
      const inch = c01(u / T_INCHA), k = inch < 1 ? Easing.out(Easing.back(2.2))(inch) : 1;
      const e = Easing.in(Easing.quad)(c01((u - T_INCHA) / (T_ESCORRE - T_INCHA)));
      const p0 = ini(l), p1 = borda(l);
      const px = mix(p0[0], p1[0], e) + l * 5 * Math.sin(Math.PI * e), py = mix(p0[1], p1[1], e);
      noRosto.push(<g key={g.k} transform={`translate(${px} ${py}) scale(${k * (1 - 0.1 * e)} ${k * (1 + 0.25 * e)})`}><Lagrima s={0.18} /></g>);
    } else if (u < T_CAI) {
      const r = cab(borda(l)), R: Pt = [r[0] * sx, r[1] * sy], E: Pt = [l * (112 + 34 * hs(g.k, 9)), 4];
      const p = (u - T_ESCORRE) / (T_CAI - T_ESCORRE);
      const px = mix(R[0], E[0], Math.pow(p, 0.75)), py = mix(R[1], E[1], p * p);
      const vx = (E[0] - R[0]) * 0.75 * Math.pow(Math.max(p, 0.05), -0.25), vy = (E[1] - R[1]) * 2 * p;
      const ang = (Math.atan2(-vx, vy) * 180) / Math.PI;
      noChao.push(<g key={g.k} transform={`translate(${px} ${py}) rotate(${ang}) scale(0.92 1.3)`}><Lagrima s={0.18} /></g>);
    } else {
      const p = (u - T_CAI) / (T_FIM - T_CAI), E: Pt = [l * (112 + 34 * hs(g.k, 9)), 4];
      noChao.push(
        <g key={g.k} opacity={1 - p} fill="none" stroke={L} strokeLinecap="round">
          <ellipse cx={E[0]} cy={E[1]} rx={4 + 20 * Easing.out(Easing.quad)(p)} ry={1.5 + 5 * Easing.out(Easing.quad)(p)} stroke="#d6ecf6" strokeWidth={2.4} />
          {[-1, 0, 1].map((j) => {
            const dxj = j * 12 + 3, hh = 16 - Math.abs(j) * 5;
            return <circle key={j} cx={E[0] + dxj * p} cy={E[1] - 4 * hh * p * (1 - p)} r={2.4 * (1 - p * 0.5)} fill={AGUA} stroke={L} strokeWidth={0.9} />;
          })}
        </g>,
      );
    }
  }
  if (sobe) for (const g of gotas(sobe, a, T_INCHA + 1.75)) {
    const u = a - g.t, l = g.lado;
    if (u < T_INCHA) {
      const k = Easing.out(Easing.back(2.2))(c01(u / T_INCHA));
      const p0 = ini(l);
      noRosto.push(<g key={g.k} transform={`translate(${p0[0]} ${p0[1]}) scale(${k})`}><Lagrima s={0.18} luz={0.3} /></g>);
    } else {
      const p = c01((u - T_INCHA) / 1.5), e = Easing.inOut(Easing.sin)(p);
      const r = cab(ini(l)), R: Pt = [r[0] * sx, r[1] * sy];
      const E: Pt = [l * (95 + 70 * hs(g.k, 3)), -335 - 30 * hs(g.k, 4)];
      const px = mix(R[0], E[0], Easing.out(Easing.quad)(p)) + 14 * Math.sin(p * Math.PI * 2 + g.k), py = mix(R[1], E[1], e);
      const sc = mix(0.18, 0.28, p) * (1 - 0.8 * c01((p - 0.8) / 0.2)), op = c01(p / 0.08) * (1 - c01((p - 0.86) / 0.14));
      const est = c01((u - T_INCHA - 1.5 * 0.8) / 0.25), estR = 16 * Math.sin(Math.PI * est);
      noChao.push(
        <g key={g.k} opacity={op}>
          <circle cx={px} cy={py} r={22 + 22 * p} fill="#ffe9a6" opacity={0.85 * c01((p - 0.12) / 0.25)} filter="url(#ov3b8)" />
          <circle cx={px - 14 * Math.cos(p * 9 + g.k)} cy={py + 30} r={2.6} fill="#fffbe8" />
          <g transform={`translate(${px} ${py}) rotate(${180 + 14 * Math.cos(p * Math.PI * 2 + g.k)})`}><Lagrima s={sc} luz={1} /></g>
        </g>,
      );
      if (est > 0 && est < 1) noChao.push(
        <path key={`e${g.k}`} d={`M${E[0]} ${E[1] - estR} Q${E[0]} ${E[1]} ${E[0] + estR} ${E[1]} Q${E[0]} ${E[1]} ${E[0]} ${E[1] + estR} Q${E[0]} ${E[1]} ${E[0] - estR} ${E[1]} Q${E[0]} ${E[1]} ${E[0]} ${E[1] - estR} Z`} fill="#fff7d6" stroke="#d6a246" strokeWidth={1.4} />,
      );
    }
  }
  const frente = noRosto.length ? <g transform={`translate(0 18) rotate(${inc} 0 -134)`}>{noRosto}</g> : undefined;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* poça de luz no chão em volta dela */}
      <ellipse cx={0} cy={0} rx={150} ry={30} fill={rim} opacity={0.35 * rimK} filter="url(#ov3b16)" style={{ mixBlendMode: "screen" }} />
      <g filter="url(#ov3rim)">
        <g filter="url(#t2)">
          <Ov a={a} x={0} y={0} s={1} ss={[sx, sy]} id="ov3" sentada expr={expr} olho={olho} vira={vira} incl={inc} orelha={or} boca={boca} maoE={mE} maoD={mD} objFrente={frente} />
        </g>
      </g>
      {/* luz batendo por cima (aditiva, leve) */}
      {luz > 0.01 && <ellipse cx={0} cy={-210} rx={110} ry={90} fill={rim} opacity={0.22 * luz} filter="url(#ov3b30)" style={{ mixBlendMode: "screen" }} />}
      {noChao}
    </g>
  );
};

/** gemidos: meias-luas macias (fitas que afinam nas pontas) que saem dela e sobem, abrindo, para a luz */
const Gemidos: React.FC<{ a: number; t0: number; per: number; x?: number; y0?: number; y1?: number; k?: number }> = ({ a, t0, per, x = OX, y0 = OY - OS * 175, y1 = 470, k = 1 }) => {
  if (a < t0 || k <= 0.01) return null;
  const dur = 2.2;
  const n = Math.floor((a - t0) / per);
  return (
    <g opacity={k}>
      {Array.from({ length: n + 1 }, (_, i) => {
        const u = a - (t0 + i * per);
        if (u < 0 || u > dur) return null;
        const p = u / dur, e = Easing.out(Easing.cubic)(p);
        const yy = mix(y0, y1, e), rx = mix(250, 430, e), ry = rx * 0.26, th = mix(30, 9, p);
        const op = c01(p / 0.12) * (1 - c01((p - 0.6) / 0.4));
        const xx = x + 14 * Math.sin(a * 1.6 + i * 2.3), ond = 10 * Math.sin(a * 3.2 + i);
        const d = `M${xx - rx} ${yy} Q${xx - rx * 0.5} ${yy - 2 * ry + ond} ${xx} ${yy - 2 * ry * 0.98} Q${xx + rx * 0.5} ${yy - 2 * ry - ond} ${xx + rx} ${yy}`
          + ` Q${xx + rx * 0.5} ${yy - 2 * ry - ond + th * 2} ${xx} ${yy - 2 * ry * 0.98 + th * 2} Q${xx - rx * 0.5} ${yy - 2 * ry + ond + th * 2} ${xx - rx} ${yy} Z`;
        return (
          <g key={i} opacity={op}>
            <path d={d} fill="#ffd877" opacity={0.75} filter="url(#ov3b8)" />
            <path d={d} fill="#fffaee" stroke="#d6a246" strokeWidth={3} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

/** "?" que pipoca e boia */
const Duvida: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const k = pk(a, t, 0.4);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y + 8 * Math.sin((a - t) * 3)}) rotate(${14 + 6 * Math.sin((a - t) * 2.4)}) scale(${k})`}>
      <text textAnchor="middle" y={55} fontFamily={FONTE.titulo} fontSize={170} fill={VERM} stroke={COR.papelClaro} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round">?</text>
    </g>
  );
};

// ------------------------------------------------------------------ tempos extras
const W2 = { hoje2: w("P2d", "hoje"), quem3: w("P3a", "quem"), ouve3: w("P3c", "ouve") };

export const PLANOS_OVELHA: Plano[] = [
  // 2 · "E a última é a que você fez hoje, sem perceber." — plano aberto: o quarto escuro, a ovelha sozinha no luar
  {
    de: M.eH - 0.1, fundo: "quarto", cx: 700,
    cam: (a, de) => [ir(a, de, de + 3.3, 1.0, 1.07), 540, ir(a, de, de + 3.3, 960, 975)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.eH - 0.05, 0.3)} larg={800} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.voceH - 0.1, 0.3) },
        { t: "SEM PERCEBER", tam: 92, k: pk(a, M.perceber - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const ergue = acao(a, M.perceber + 0.05, 0, 1, { prep: 0.2, dur: 0.16, recuo: 0.3, sobra: 0.15, assenta: 0.5 });
      return (
        <>
          <Defs3 rim={LUAR} rimK={0.75} />
          <Noite a={a} cx={700} esc={0.78} />
          <Luar a={a} cx={700} k={1} alvo={OX} />
          <Ovelhinha a={a} expr="triste" olho={[mix(2, 18, ergue), mix(18, -16, ergue)]} incl={mix(5, -6, ergue)} vira={0.25 * ergue}
            orelha={0.5 - 0.25 * ergue + balanco(a, [M.voceH, M.perceber + 0.1], 0.08, 2.4, 3)} maoE={MAO_JOELHO} maoD={[58, -80]}
            cai={{ t0: M.hoje - 0.15, t1: M.hoje, per: 1, lado: -1 }} rim={LUAR} rimK={0.75} />
          <Duvida a={a} t={M.perceber + 0.05} x={880} y={860} />
        </>
      );
    },
  },
  // 8 · "Mas a última é diferente de todas." — plano fechado, mais escuro; um fio de luz quente avisa que é diferente
  {
    de: M.mas1d - 0.1, fundo: "quarto", cx: 700,
    cam: (a, de) => [ir(a, de, de + 2.8, 1.3, 1.37), 540, ir(a, de, de + 2.8, 940, 925)],
    hud: (a) => (
      <Quadro x={540} y={470} rot={2} k={pk(a, M.mas1d, 0.3)} linhas={[
        { t: "A ÚLTIMA É", tam: 92 },
        { t: "DIFERENTE", tam: 140, cor: VERM, k: pk(a, M.diferente - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const olha = acao(a, M.diferente + 0.05, 0, 1, { prep: 0.18, dur: 0.14, recuo: 0.2, sobra: 0.2 });
      const fio = ir(a, M.diferente - 0.15, M.diferente + 0.6, 0, 1);
      return (
        <>
          <Defs3 rim={cor(LUAR, OURO, fio)} rimK={0.7 + 0.2 * fio} />
          <Noite a={a} cx={700} esc={0.88} />
          <Luar a={a} cx={700} k={0.75} alvo={OX} />
          <Facho a={a} id="ov3f2" larg={150} k={0.75 * fio} desce={fio} quente={1} />
          <Ovelhinha a={a} expr="triste" olho={[mix(6, 0, olha), mix(20, -22, olha)]} incl={mix(6, 1, olha)}
            orelha={0.75 - 0.2 * olha + balanco(a, [M.diferente + 0.1], 0.1, 2.4, 3)} maoE={[-22, -58]} maoD={[22, -58]}
            rim={cor(LUAR, OURO, fio)} rimK={0.7 + 0.2 * fio} luz={fio} />
        </>
      );
    },
  },
  // 13 · "E agora a última, a que você fez hoje sem perceber." — close no rosto: olha o luar, enxuga o olho, a lágrima cai
  {
    de: T.P2d - 0.12, fundo: "quarto", cx: 700,
    cam: (a, de, ate) => [ir(a, de, ate, 1.72, 1.56), ir(a, de, ate, 520, 540), ir(a, de, ate, 850, 880)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.ultima2 - 0.1, 0.3)} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.fez2 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const limpa = acao(a, W2.hoje2 - 0.05, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.2, sobra: 0.1 }) * (1 - ir(a, M.perceber2 - 0.1, M.perceber2 + 0.3, 0, 1));
      const baixa = ir(a, M.perceber2 - 0.1, M.perceber2 + 0.35, 0, 1);
      return (
        <>
          <Defs3 rim={LUAR} rimK={0.85} />
          <Noite a={a} cx={700} esc={0.82} />
          <Luar a={a} cx={700} k={1} alvo={OX} />
          <Ovelhinha a={a} expr="triste" vira={mix(-0.45, -0.2, baixa)} olho={[mix(-24, -8, baixa), mix(-18, 14, baixa)]} incl={mix(-5, 3, baixa)}
            orelha={0.4 + 0.15 * baixa + balanco(a, [W2.hoje2 + 0.1], 0.08, 2.4, 3)}
            maoE={MAO_JOELHO} maoD={[mix(58, 28, limpa), mix(-80, -168, limpa)]}
            cai={{ t0: M.perceber2 - 0.2, t1: M.perceber2, per: 1, lado: -1 }} rim={LUAR} rimK={0.85} luz={0.3} />
        </>
      );
    },
  },
  // 15 · item 3: "Terceira: a oração de quem não tem mais palavras. Só chora." — tenta falar, não sai; desaba no choro
  {
    de: T.P3a - 0.2, fundo: "quarto", cx: 700,
    cam: (a, de) => {
      const p = ir(a, M.palavras - 0.3, M.chora + 0.3, 0, 1, suave);
      return [1.06 + 0.04 * ir(a, de, M.palavras, 0, 1) + 0.18 * p, 540, mix(995, 940, p)];
    },
    hud: (a) => <Cabec a={a} t={T.P3a - 0.15} n="3" l1="QUEM NÃO TEM PALAVRAS" l2="SÓ CHORA" t2={M.soP - 0.1} tam2={140} />,
    cena: (a) => {
      const tenta = ir(a, W2.quem3 - 0.15, W2.quem3 + 0.1, 0, 1) * (1 - ir(a, M.palavras - 0.1, M.palavras + 0.15, 0, 1));
      const desaba = acao(a, M.palavras + 0.15, 0, 1, { prep: 0.15, dur: 0.18, recuo: 0.25, sobra: 0.15, assenta: 0.5 });
      const chora = a >= M.soP;
      const maos = acao(a, M.soP + 0.05, 0, 1, { prep: 0.18, dur: 0.14, recuo: 0.2, sobra: 0.14 });
      return (
        <>
          <Defs3 rim={LUAR} rimK={0.8} />
          <Noite a={a} cx={700} esc={0.86} />
          <Luar a={a} cx={700} k={0.35} alvo={OX} />
          <Facho a={a} id="ov3f4" larg={430} k={0.55} quente={0} />
          <Ovelhinha a={a} expr={chora ? "chora" : tenta > 0.3 ? "medo" : "triste"}
            olho={[3 * Math.sin(a * 31) * tenta, tenta > 0.3 ? -6 : mix(14, 22, desaba)]} incl={mix(2, 8, desaba) - 3 * tenta}
            orelha={mix(0.45, 0.85, desaba) + balanco(a, [M.palavras + 0.2, M.soP + 0.1], 0.1, 2.2, 3)}
            maoE={[mix(-58, -30, maos), mix(-80, -112, maos)]} maoD={[mix(58, 30, maos), mix(-80, -112, maos)]}
            sob={chora ? 1 : 0} sobT0={M.soP + 0.05} cai={{ t0: M.soP + 0.02, t1: 99, per: 0.36, lado: -1 }} rim={LUAR} rimK={0.8} luz={0.4} />
        </>
      );
    },
  },
  // 16 · "Romanos oito diz que quando você não sabe orar, o próprio Espírito intercede com gemidos que não dá pra explicar."
  {
    de: T.P3b - 0.12, fundo: "quarto", cx: 700,
    cam: (a, de) => {
      const p = ir(a, M.espirito - 0.3, M.gemidos + 0.5, 0, 1, suave);
      return [mix(1.22 + 0.05 * ir(a, de, M.espirito - 0.3, 0, 1), 1.0, p), 540, mix(950, 960, p)];
    },
    hud: (a) => (
      <>
        <Quadro x={540} y={420} rot={-1.5} k={pk(a, M.espirito - 0.2, 0.3)} larg={800} linhas={[
          { t: "O PRÓPRIO ESPÍRITO", tam: 78 },
          { t: "INTERCEDE", tam: 128, cor: VERDE, k: pk(a, M.intercede - 0.1, 0.3) },
        ]} />
        {a > M.oito && <Etiqueta texto="ROMANOS 8:26" de={q(M.oito)} x={320} y={594} tam={56} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const desce = ir(a, M.espirito - 0.25, M.intercede + 0.6, 0, 1, Easing.inOut(Easing.quad));
      const aquece = ir(a, M.intercede - 0.1, M.gemidos + 0.4, 0, 1);
      const ergue = acao(a, M.intercede + 0.25, 0, 1, { prep: 0.25, dur: 0.3, recuo: 0.2, sobra: 0.08, assenta: 0.6 });
      const rim = cor(LUAR, OURO, aquece);
      return (
        <>
          <Defs3 rim={rim} rimK={0.8 + 0.15 * aquece} />
          <Noite a={a} cx={700} esc={0.86 - 0.12 * aquece} />
          <Luar a={a} cx={700} k={0.35 * (1 - desce)} alvo={OX} />
          <Facho a={a} id="ov3f5a" larg={430} k={0.55 * (1 - desce)} quente={0} />
          <Facho a={a} id="ov3f5b" larg={mix(300, 360, aquece)} k={1} desce={desce} quente={1} />
          <Gemidos a={a} t0={M.gemidos - 0.05} per={0.62} />
          <Ovelhinha a={a} expr="chora" olho={[0, mix(20, -24, ergue)]} incl={mix(8, -3, ergue)} vira={0}
            orelha={mix(0.85, 0.55, ergue)} maoE={[-30, -112]} maoD={[30, -112]}
            sob={1 - 0.45 * ergue} sobT0={T.P3b - 0.5} cai={{ t0: T.P3b - 0.1, t1: M.gemidos, per: 0.42, lado: 1 }} rim={rim} rimK={0.8 + 0.15 * aquece} luz={0.4 + 0.6 * desce} />
        </>
      );
    },
  },
  // 17 · "Seu choro já é oração. E Deus ouve choro." — mãos pro alto, as lágrimas sobem na luz, o quarto se enche de luz
  {
    de: T.P3c - 0.12, fundo: "quarto", cx: 700,
    cam: (a, de) => [ir(a, de, de + 4.4, 1.0, 1.07), 540, ir(a, de, de + 4.4, 960, 905)],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, T.P3c - 0.05, 0.3)} linhas={[
        { t: "SEU CHORO", tam: 104 },
        { t: "JÁ É ORAÇÃO", tam: 132, cor: VERDE, k: pk(a, M.oracao3 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const maos = acao(a, M.oracao3 + 0.05, 0, 1, { prep: 0.3, dur: 0.18, recuo: 0.22, sobra: 0.14, assenta: 0.55 });
      const enche = ir(a, M.deus3 - 0.15, M.choro2 + 0.1, 0, 1, Easing.inOut(Easing.quad));
      const paz = a >= W2.ouve3;
      const pula = amassa(a, [W2.ouve3], 0.06, 0.4);
      return (
        <>
          <Defs3 rim={OURO} rimK={0.95} />
          <Noite a={a} cx={700} esc={mix(0.74, 0.3, enche)} quente={enche} />
          <rect x={-400} y={-400} width={1880} height={2720} fill="#ffd98a" opacity={0.26 * enche} style={{ mixBlendMode: "screen" }} />
          <rect x={-400} y={-400} width={1880} height={2720} fill="url(#ov3vinQ)" opacity={0.6 * enche} />
          <Facho a={a} id="ov3f6b" larg={1250} k={0.7 * enche} quente={1} />
          <Facho a={a} id="ov3f6" larg={mix(360, 460, enche)} k={1} quente={1} />
          <Gemidos a={a} t0={T.P3c - 0.6} per={0.62} k={1 - enche} />
          <Ovelhinha a={a} expr={paz ? "doce" : "chora"} olho={[0, -24]} incl={mix(-3, 0, maos)} ss={pula}
            orelha={mix(0.55, 0.1, maos) + balanco(a, [M.oracao3 + 0.1, W2.ouve3], 0.14, 2.2, 3)}
            maoE={[mix(-30, -94, maos), mix(-112, -214, maos)]} maoD={[mix(30, 94, maos), mix(-112, -214, maos)]}
            sob={1 - c01(maos)} sobT0={T.P3c - 0.5}
            sobe={{ t0: M.choro - 0.05, t1: W2.ouve3 - 0.35, per: 0.3, lado: -1 }} rim={OURO} rimK={0.95} luz={1} />
          <Brilhos a={a} pts={a > W2.ouve3 ? [[300, 860, 20], [800, 820, 24], [230, 1180, 16], [860, 1140, 18], [540, 700, 14]].map(([x, y, r], i) => [x, y, r * pk(a, W2.ouve3 + i * 0.08, 0.35)] as [number, number, number]) : []} />
        </>
      );
    },
  },
];
