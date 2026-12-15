// CORPO EM GUERRA — EFEITOS (FX) e TIPOGRAFIA DE TELA.
// Regra: todo efeito é função pura do tempo `a` (s) e do instante de disparo `t` (s). Nada de Math.random:
// a variação vem de h01(i, seed) (hash determinístico). Timing de animação de verdade: antecipação, overshoot,
// amassa no contato, decaimento exponencial. Emissivos (ácido, faísca, flash) com cópia borrada (glow/glowP).
// Coordenadas em px da tela 1920x1080 (ou do mundo da câmera). `tam` escala o efeito (1 = escala de personagem ~300).
import React from "react";
import { C, FONTE, FPS, Pt, SW, SWD, c01, entrada, lerp, mola, ruido, saida, tremor, useUid } from "./base";
import { FALAS, Fala } from "./ep01/roteiro";

/* ================================================================== HELPERS (exportados: props.tsx usa) */
/** hash determinístico 0..1 por índice e semente */
export const h01 = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7 + 0.53) * 43758.5453; return v - Math.floor(v); };
/** hash num intervalo */
export const hE = (i: number, s: number, v0: number, v1: number) => v0 + (v1 - v0) * h01(i, s);
const n1 = (v: number) => Math.round(v * 10) / 10;
const P = (p: Pt) => `${n1(p[0])} ${n1(p[1])}`;

/** mistura duas cores #rrggbb */
export const mistura = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2), k = c01(t);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join("");
};
export const clarear = (c: string, t: number) => mistura(c, "#ffffff", t);
export const escurecer = (c: string, t: number) => mistura(c, C.linha, t);

/** curva suave (Catmull-Rom → Bézier) por uma lista de pontos */
export const caminho = (pts: Pt[], fechado = true, tens = 1) => {
  const n = pts.length;
  if (n < 2) return "";
  const Q = (i: number) => (fechado ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${P(Q(0))}`;
  const segs = fechado ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = Q(i - 1), p1 = Q(i), p2 = Q(i + 1), p3 = Q(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * tens, p1[1] + ((p2[1] - p0[1]) / 6) * tens];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * tens, p2[1] - ((p3[1] - p1[1]) / 6) * tens];
    d += ` C${P(c1)} ${P(c2)} ${P(p2)}`;
  }
  return d + (fechado ? " Z" : "");
};

/** faixa com largura variável em volta de uma linha central (fio, barra, jato). Pontas arredondadas. */
export const fita = (pts: Pt[], larg: (u: number) => number) => {
  const n = pts.length, E: Pt[] = [], D: Pt[] = [];
  const dir = (i: number): Pt => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  };
  for (let i = 0; i < n; i++) {
    const [dx, dy] = dir(i), w = larg(i / (n - 1)) / 2, p = pts[i];
    E.push([p[0] - dy * w, p[1] + dx * w]);
    D.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const [ax, ay] = dir(0), [bx, by] = dir(n - 1);
  const w0 = larg(0) / 2, w1 = larg(1) / 2;
  const capFim: Pt = [pts[n - 1][0] + bx * w1 * 0.9, pts[n - 1][1] + by * w1 * 0.9];
  const capIni: Pt = [pts[0][0] - ax * w0 * 0.9, pts[0][1] - ay * w0 * 0.9];
  return caminho([...E, capFim, ...D.reverse(), capIni], true);
};

/** bolota (forma orgânica fechada) */
export const bolota = (cx: number, cy: number, r: number, n = 9, amp = 0.12, seed = 0, fase = 0, ry?: number) =>
  caminho(Array.from({ length: n }, (_, i) => {
    const g = (i / n) * Math.PI * 2, k = 1 + amp * ruido(i * 1.7 + fase, seed);
    return [cx + Math.cos(g) * r * k, cy + Math.sin(g) * (ry ?? r) * k] as Pt;
  }));

/** círculo como path */
export const circ = (cx: number, cy: number, r: number, horario = true) =>
  `M${n1(cx - r)} ${n1(cy)} A${n1(r)} ${n1(r)} 0 1 ${horario ? 1 : 0} ${n1(cx + r)} ${n1(cy)} A${n1(r)} ${n1(r)} 0 1 ${horario ? 1 : 0} ${n1(cx - r)} ${n1(cy)} Z`;

/** pontos de estrela (polígono) */
export const estrelaPts = (n: number, rF: number, rD: number, rot = 0, irreg = 0, seed = 0) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const g = (i / (n * 2)) * Math.PI * 2 + (rot * Math.PI) / 180 - Math.PI / 2;
    const r = i % 2 ? rD : rF * (1 - irreg + irreg * 2 * h01(i, seed));
    return `${n1(Math.cos(g) * r)},${n1(Math.sin(g) * r)}`;
  }).join(" ");

/** estrela de 5 pontas fofinha (pontas arredondadas) como path */
export const estrelaFofa = (r: number, rot = 0) =>
  caminho(Array.from({ length: 10 }, (_, i) => {
    const g = (i / 10) * Math.PI * 2 - Math.PI / 2 + (rot * Math.PI) / 180, rr = i % 2 ? r * 0.48 : r;
    return [Math.cos(g) * rr, Math.sin(g) * rr] as Pt;
  }), true, 0.35);

/** Nuvem de bolas com contorno único na união + sombra só na borda de baixo/direita + brilhos.
 *  Base de espuma, fumaça, balão, vapor. */
export const Nuvem: React.FC<{ bolas: [number, number, number][]; cor: string; sombra?: string; brilho?: string; sw?: number; op?: number; linha?: string; nBrilho?: number }> = ({
  bolas, cor, sombra, brilho = "#fff", sw = SW, op = 1, linha = C.linha, nBrilho = 2,
}) => {
  const somb = sombra ?? mistura(cor, C.linha, 0.22);
  const topo = [...bolas].map((b, i) => [b[1] - b[2], i] as [number, number]).sort((x, y) => x[0] - y[0]).slice(0, nBrilho).map((x) => x[1]);
  return (
    <g opacity={op}>
      {sw > 0 && bolas.map(([x, y, r], i) => <circle key={"l" + i} cx={n1(x)} cy={n1(y)} r={n1(r)} fill={linha} />)}
      {bolas.map(([x, y, r], i) => <circle key={"s" + i} cx={n1(x)} cy={n1(y)} r={n1(Math.max(0, r - sw))} fill={somb} />)}
      {bolas.map(([x, y, r], i) => { const rr = Math.max(0, r - sw); return <circle key={"c" + i} cx={n1(x - rr * 0.1)} cy={n1(y - rr * 0.13)} r={n1(rr * 0.84)} fill={cor} />; })}
      {topo.map((i) => { const [x, y, r] = bolas[i]; return <ellipse key={"b" + i} cx={n1(x - r * 0.38)} cy={n1(y - r * 0.42)} rx={n1(r * 0.24)} ry={n1(r * 0.14)} transform={`rotate(-30 ${n1(x - r * 0.38)} ${n1(y - r * 0.42)})`} fill={brilho} opacity={0.8} />; })}
    </g>
  );
};

/** texto com contorno grosso + sombra dura (base dos títulos) */
const TextoGrosso: React.FC<{ x?: number; y?: number; tam: number; fonte?: string; peso?: number; contorno?: number; sombra?: number; anchor?: "middle" | "start" | "end"; cor?: string; ls?: number; children: React.ReactNode }> = ({
  x = 0, y = 0, tam, fonte = FONTE.titulo, peso, contorno = 0.17, sombra = 0.09, anchor = "middle", cor = C.branco, ls = 0, children,
}) => (
  <g>
    {sombra > 0 && (
      <text x={x + tam * sombra * 0.55} y={y + tam * sombra} textAnchor={anchor} fontFamily={fonte} fontWeight={peso} fontSize={tam} letterSpacing={ls}
        fill={C.linha} stroke={C.linha} strokeWidth={tam * contorno} strokeLinejoin="round">{children}</text>
    )}
    <text x={x} y={y} textAnchor={anchor} fontFamily={fonte} fontWeight={peso} fontSize={tam} letterSpacing={ls}
      fill={cor} stroke={C.linha} strokeWidth={tam * contorno} strokeLinejoin="round" paintOrder="stroke">{children}</text>
  </g>
);

const normP = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
/** largura estimada de texto (em em) — Montserrat 800 / Londrina */
export const largTexto = (s: string, fonte: "mon" | "lon" | "cav" = "mon") => {
  let w = 0;
  for (const ch of s) {
    if (ch === " ") w += 0.28;
    else if (/[.,:;!?'’…]/.test(ch)) w += 0.3;
    else if (/[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9]/.test(ch)) w += fonte === "mon" ? 0.76 : fonte === "lon" ? 0.56 : 0.5;
    else if (/[ilj]/.test(ch)) w += fonte === "mon" ? 0.3 : 0.25;
    else if (/[mw]/.test(ch)) w += fonte === "mon" ? 0.95 : 0.7;
    else w += fonte === "mon" ? 0.64 : fonte === "lon" ? 0.48 : 0.42;
  }
  return w;
};

/* ================================================================== RESPINGO */
/** Coroa de respingo no lago: cavidade → coroa sobe com dedos e gotinhas nas pontas → jato central →
 *  gotas voando em arco (esticadas pela velocidade) que AMASSAM ao cair + anéis de choque. Emissivo. */
export const Respingo: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; cor?: string; seed?: number; n?: number; jato?: boolean; brilha?: boolean }> = ({
  a, t, x, y, tam = 1, cor = C.acido, seed = 1, n = 18, jato = true, brilha = true,
}) => {
  const s = a - t;
  if (s < 0 || s > 2) return null;
  const k = tam, cS = mistura(cor, C.linha, 0.3), cB = clarear(cor, 0.6), cE = mistura(cor, C.linha, 0.55);
  // coroa
  const H = 175 * k;
  const h = H * saida(c01(s / 0.11)) * (1 - entrada(c01((s - 0.15) / 0.38)));
  const rx = 80 * k * (1 + 0.75 * saida(c01(s / 0.5)));
  const ry = rx * 0.26;
  const K = 5;
  const coroa = (esc: number, alt: number, sd: number, desloc: number) => {
    const pts: Pt[] = [[-rx * esc, 0]];
    for (let j = 0; j <= 2 * K; j++) {
      const u = j / (2 * K), xx = lerp(-rx * 1.28, rx * 1.28, u) * esc + desloc;
      const ponta = j % 2 === 1;
      const hh = h * alt * (ponta ? hE(j, seed + sd, 0.8, 1.05) : hE(j, seed + sd + 5, 0.5, 0.62));
      pts.push([xx + (ponta ? (u - 0.5) * h * 0.55 : 0), -hh]);
    }
    pts.push([rx * esc, 0], [rx * 0.6 * esc, ry], [0, ry * 1.12], [-rx * 0.6 * esc, ry]);
    return pts;
  };
  const tips = (esc: number, alt: number, sd: number, desloc: number) =>
    coroa(esc, alt, sd, desloc).filter((_, j) => j >= 1 && j <= 2 * K + 1 && (j - 1) % 2 === 1);
  const fr = coroa(1, 0.82, 0, 0), tr = coroa(0.9, 1.08, 9, rx * 0.04);
  // jato central (Worthington)
  const sj = c01((s - 0.26) / 0.72);
  const hj = jato ? 230 * k * Math.sin(Math.PI * sj) : 0;
  const larJ = 42 * k * (1 - sj * 0.35);
  // gotas
  const g = 2600 * k;
  const gotas = Array.from({ length: n }, (_, i) => {
    const deTip = i < K;
    const tp = deTip ? tips(1, 0.82, 0, 0)[i] : [hE(i, seed, -0.9, 0.9) * 80 * k, -hE(i, seed + 2, 60, 110) * k];
    const t0 = deTip ? 0.13 : hE(i, seed + 3, 0.03, 0.08);
    const ang = deTip ? -90 + (i / (K - 1) - 0.5) * 120 + hE(i, seed + 4, -12, 12) : -90 + hE(i, seed + 5, -72, 72);
    const v = (deTip ? hE(i, seed + 6, 380, 700) : hE(i, seed + 7, 650, 1250)) * k;
    const vx = Math.cos((ang * Math.PI) / 180) * v, vy = Math.sin((ang * Math.PI) / 180) * v;
    const r = (deTip ? hE(i, seed + 8, 10, 14) : hE(i, seed + 9, 6, 16)) * k;
    const yl = hE(i, seed + 10, -5, 45) * k; // pouso (frente do lago = mais embaixo)
    const x0 = tp[0], y0 = deTip ? -h * 0.9 : tp[1];
    const T = (-vy + Math.sqrt(Math.max(0, vy * vy - 2 * g * (y0 - yl)))) / g;
    const st = s - t0;
    return { st, x0, y0, vx, vy, r, yl, T };
  });
  const glowCor = cor === C.acido ? C.acidoBrilho : cB;
  const corpo = (
    <g>
      {/* parede de trás (vê-se por dentro da coroa) */}
      {h > 2 && <path d={caminho(tr)} fill={cE} stroke={C.linha} strokeWidth={SW * k} strokeLinejoin="round" />}
      {/* jato central */}
      {hj > 4 && (
        <g>
          <path d={fita([[0, 6 * k], [hE(1, seed, -6, 6) * k, -hj * 0.5], [0, -hj]], (u) => larJ * (1.4 - u * 0.9))} fill={cor} stroke={C.linha} strokeWidth={SW * k} />
          <circle cx={0} cy={-hj - larJ * 0.55} r={larJ * 0.75} fill={cor} stroke={C.linha} strokeWidth={SW * k} />
          <path d={`M${-larJ * 0.3} ${-hj * 0.2} L${-larJ * 0.2} ${-hj * 0.85}`} stroke={cB} strokeWidth={5 * k} strokeLinecap="round" opacity={0.8} />
        </g>
      )}
      {/* coroa da frente */}
      {h > 2 && (
        <g>
          <path d={caminho(fr)} fill={cS} />
          <path d={caminho(fr)} fill={cor} transform={`translate(${-7 * k} ${-9 * k}) scale(0.97)`} />
          <path d={caminho(fr)} fill="none" stroke={C.linha} strokeWidth={SW * k} strokeLinejoin="round" />
          {/* filetes de brilho subindo pela parede */}
          {[-0.55, -0.15, 0.3].map((u, i) => (
            <path key={i} d={`M${rx * u} ${-h * 0.12} Q${rx * u * 1.1} ${-h * 0.4} ${rx * u * 1.22} ${-h * 0.58}`} stroke={cB} strokeWidth={4.5 * k} fill="none" strokeLinecap="round" opacity={0.75} />
          ))}
          {/* gotinhas presas nas pontas (antes de soltar) */}
          {s < 0.16 && tips(1, 0.82, 0, 0).map((p, i) => <circle key={i} cx={p[0]} cy={p[1] - 8 * k} r={hE(i, seed + 8, 10, 14) * k} fill={cor} stroke={C.linha} strokeWidth={SWD * k} />)}
        </g>
      )}
    </g>
  );
  // anéis de choque na superfície
  const aneis = [0, 0.12, 0.3].map((d0, i) => {
    const p = c01((s - d0) / 0.75);
    if (p <= 0 || p >= 1) return null;
    const R = (70 + 380 * saida(p)) * k * (1 - i * 0.15);
    return (
      <g key={i} opacity={(1 - p) * 0.9}>
        <ellipse cx={0} cy={4 * k} rx={R} ry={R * 0.22} fill="none" stroke={cE} strokeWidth={(9 - i * 2) * k * (1 - p)} />
        <ellipse cx={0} cy={0} rx={R} ry={R * 0.22} fill="none" stroke={cB} strokeWidth={(7 - i * 2) * k * (1 - p)} />
      </g>
    );
  });
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      {aneis}
      {/* cavidade no instante do impacto */}
      {s < 0.2 && <ellipse cx={0} cy={0} rx={rx * 0.85} ry={ry * 0.9 * (1 - s / 0.2)} fill={cE} opacity={0.8} />}
      {brilha && h > 2 && <g opacity={0.7} filter="url(#glowP)" fill={glowCor}><path d={caminho(fr)} /><path d={caminho(tr)} /></g>}
      {corpo}
      {/* gotas voando */}
      {gotas.map((gt, i) => {
        if (gt.st < 0) return null;
        if (gt.st < gt.T) {
          const xx = gt.x0 + gt.vx * gt.st, yy = gt.y0 + gt.vy * gt.st + 0.5 * g * gt.st * gt.st;
          const vyy = gt.vy + g * gt.st, vel = Math.hypot(gt.vx, vyy), ang = (Math.atan2(vyy, gt.vx) * 180) / Math.PI;
          const e = Math.min(0.9, vel * 0.0009);
          return (
            <g key={i} transform={`translate(${n1(xx)} ${n1(yy)}) rotate(${n1(ang)})`}>
              {brilha && <ellipse rx={gt.r * (1 + e) * 1.6} ry={(gt.r / (1 + e * 0.7)) * 1.6} fill={glowCor} opacity={0.5} filter="url(#glowP)" />}
              <ellipse rx={gt.r * (1 + e)} ry={gt.r / (1 + e * 0.7)} fill={cor} stroke={C.linha} strokeWidth={SWD * k} />
              <ellipse cx={-gt.r * 0.2} cy={-gt.r * 0.3} rx={gt.r * 0.35} ry={gt.r * 0.2} fill="#fff" opacity={0.85} />
            </g>
          );
        }
        const p = (gt.st - gt.T) / 0.35;
        if (p > 1) return null;
        const xl = gt.x0 + gt.vx * gt.T;
        const sq = 1 + 1.4 * Math.exp(-5 * p) * (1 - p);
        return (
          <g key={i} transform={`translate(${n1(xl)} ${n1(gt.yl)})`} opacity={1 - p * p}>
            <ellipse rx={gt.r * 2.4 * (1 + p)} ry={gt.r * 0.55 * (1 + p)} fill="none" stroke={cB} strokeWidth={3 * k * (1 - p)} />
            <ellipse cy={-gt.r * 0.35 / sq} rx={gt.r * sq} ry={(gt.r / sq) * 0.9} fill={cor} stroke={C.linha} strokeWidth={SWD * k * 0.9} />
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== BOLHAS */
/** Bolhas subindo (balançando, crescendo) e estourando com "anelzinho" + 4 risquinhos.
 *  modo "superficie": domos que incham na superfície e estouram soltando 2 gotinhas. */
export const Bolhas: React.FC<{ a: number; x: number; y: number; larg?: number; alt?: number; n?: number; tam?: number; cor?: string; seed?: number; t?: number; ate?: number; vel?: number; modo?: "sobe" | "superficie" }> = ({
  a, x, y, larg = 200, alt = 260, n = 10, tam = 1, cor = C.acido, seed = 3, t = -99, ate = 1e9, vel = 1, modo = "sobe",
}) => {
  const cB = clarear(cor, 0.65), cS = mistura(cor, C.linha, 0.25);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const vida = (modo === "sobe" ? hE(i, seed, 1.3, 2.6) : hE(i, seed, 0.7, 1.4)) / vel;
        const off = h01(i, seed + 1) * vida;
        const c = Math.floor((a + off) / vida), nasc = c * vida - off, p = (a - nasc) / vida;
        if (nasc < t || nasc > ate) return null;
        const r0 = hE(i * 31 + c, seed + 2, 6, 17) * tam;
        const bx = x + (h01(i * 17 + c, seed + 3) - 0.5) * larg;
        if (modo === "superficie") {
          const cres = saida(c01(p / 0.75)), est = c01((p - 0.75) / 0.25), R = r0 * 1.5 * cres;
          return (
            <g key={i} transform={`translate(${n1(bx)} ${n1(y)})`}>
              {est === 0 ? (
                <g>
                  <path d={`M${-R} 0 A${R} ${R * (0.9 + 0.1 * Math.sin(a * 20 + i))} 0 0 1 ${R} 0 Z`} fill={cor} stroke={C.linha} strokeWidth={SWD * tam} strokeLinejoin="round" />
                  <ellipse cx={-R * 0.35} cy={-R * 0.55} rx={R * 0.22} ry={R * 0.13} fill="#fff" opacity={0.85} />
                </g>
              ) : (
                <g opacity={1 - est}>
                  <ellipse rx={R * (1 + est * 1.6)} ry={R * 0.3 * (1 + est * 1.6)} fill="none" stroke={cB} strokeWidth={4 * tam * (1 - est)} />
                  {[-1, 1].map((l) => <circle key={l} cx={l * R * (0.4 + est * 1.2)} cy={-R * 2.4 * est * (1.4 - est)} r={r0 * 0.3} fill={cor} stroke={C.linha} strokeWidth={2 * tam} />)}
                </g>
              )}
            </g>
          );
        }
        const sobe = p < 0.88 ? p / 0.88 : 1;
        const est = c01((p - 0.88) / 0.12);
        const by = y - alt * (sobe * 0.85 + 0.15 * saida(sobe));
        const r = r0 * (0.55 + 0.6 * sobe);
        const wx = Math.sin(a * hE(i, seed + 4, 3, 6) + i) * 7 * tam * sobe;
        const sx = 1 + 0.08 * Math.sin(a * 13 + i * 2), sy = 2 - sx;
        return (
          <g key={i} transform={`translate(${n1(bx + wx)} ${n1(by)})`}>
            {est === 0 ? (
              <g transform={`scale(${n1(sx * 100) / 100} ${n1(sy * 100) / 100})`}>
                <circle r={r} fill={cB} fillOpacity={0.4} stroke={C.linha} strokeWidth={SWD * tam * 0.9} />
                <circle r={r * 0.82} fill="none" stroke={cor} strokeWidth={r * 0.28} opacity={0.75} />
                <path d={`M${r * 0.35} ${r * 0.62} A${r * 0.72} ${r * 0.72} 0 0 0 ${r * 0.7} ${-r * 0.1}`} stroke={cS} strokeWidth={2.4 * tam} fill="none" strokeLinecap="round" />
                <ellipse cx={-r * 0.36} cy={-r * 0.38} rx={r * 0.28} ry={r * 0.18} transform={`rotate(-35 ${-r * 0.36} ${-r * 0.38})`} fill="#fff" opacity={0.9} />
              </g>
            ) : (
              <g opacity={1 - est}>
                <circle r={r * (1 + est * 0.9)} fill="none" stroke={cB} strokeWidth={3.4 * tam * (1 - est)} />
                {[0, 1, 2, 3].map((j) => {
                  const g = (j / 4) * Math.PI * 2 + 0.6, r1 = r * (1.25 + est * 0.8), r2 = r1 + 8 * tam;
                  return <line key={j} x1={Math.cos(g) * r1} y1={Math.sin(g) * r1} x2={Math.cos(g) * r2} y2={Math.sin(g) * r2} stroke={C.linha} strokeWidth={2.6 * tam} strokeLinecap="round" />;
                })}
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== VAPOR */
/** Vapor/fumaça em espiral: "cartões macios" (bolas sem contorno, sombra no pé) que nascem pequenos,
 *  sobem girando, crescem e somem. `int` = intensidade 0..1. `brilha` = emissivo (vapor de ácido). */
export const Vapor: React.FC<{ a: number; x: number; y: number; cor?: string; n?: number; alt?: number; larg?: number; tam?: number; int?: number; seed?: number; t?: number; ate?: number; vento?: number; voltas?: number; brilha?: boolean; vel?: number }> = ({
  a, x, y, cor = C.acidoB, n = 12, alt = 300, larg = 70, tam = 1, int = 1, seed = 5, t = -99, ate = 1e9, vento = 0, voltas = 1.1, brilha = false, vel = 1,
}) => {
  if (int <= 0) return null;
  const sombra = mistura(cor, C.linha, 0.18);
  const puffs = Array.from({ length: n }, (_, i) => {
    const vida = hE(i, seed, 1.7, 2.5) / vel, off = h01(i, seed + 1) * vida;
    const c = Math.floor((a + off) / vida), nasc = c * vida - off, p = (a - nasc) / vida;
    if (nasc < t || nasc > ate) return null;
    const fase = h01(i * 7 + c, seed + 2) * 6.28;
    const xx = x + Math.sin(p * Math.PI * 2 * voltas + fase) * larg * 0.5 * (0.25 + p) + vento * alt * p * p;
    const yy = y - alt * (p * 0.65 + 0.35 * saida(p));
    const r = tam * (12 + 34 * saida(p)) * hE(i * 3 + c, seed + 3, 0.8, 1.25);
    const op = Math.pow(Math.sin(Math.PI * Math.min(1, p * 1.15)), 0.8) * int;
    const rot = p * 60 + fase * 10;
    return { xx, yy, r, op, rot, i, c };
  }).filter(Boolean) as { xx: number; yy: number; r: number; op: number; rot: number; i: number; c: number }[];
  return (
    <g>
      {brilha && <g filter="url(#glowP)" opacity={0.55 * int}>{puffs.map((p) => <circle key={p.i} cx={n1(p.xx)} cy={n1(p.yy)} r={n1(p.r * 1.1)} fill={cor} opacity={p.op} />)}</g>}
      {puffs.map((p) => (
        <g key={p.i} transform={`translate(${n1(p.xx)} ${n1(p.yy)}) rotate(${n1(p.rot)})`} opacity={n1(p.op * 0.55 * 100) / 100}>
          <Nuvem sw={0} cor={cor} sombra={sombra} nBrilho={1} bolas={[[0, 0, p.r], [-p.r * 0.75, p.r * 0.25, p.r * 0.62], [p.r * 0.7, p.r * 0.3, p.r * 0.55]]} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== ESPUMA */
/** Espuma branca de neutralização: as bolas incham em cascata (mola), a palavra "PSSH" pula,
 *  bolhinhas espirram, vapor branco sobe e a espuma murcha em bolhinhas. */
export const Espuma: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; texto?: string; seed?: number; cor?: string; rotTexto?: number }> = ({
  a, t, x, y, tam = 1, texto = "PSSH!", seed = 7, cor = C.branco, rotTexto = -8,
}) => {
  const s = a - t;
  if (s < 0 || s > 1.8) return null;
  const N = 15, k = tam;
  const murcha = c01((s - 0.7) / 0.8);
  const bolas: [number, number, number][] = [];
  for (let i = 0; i < N; i++) {
    const g = i * 2.4 + seed, d = Math.sqrt(i / N) * 72 * k;
    const r0 = hE(i, seed, 20, 36) * k * (1 - (i / N) * 0.35);
    const m = mola(s, i * 0.018, 14, 7);
    const r = r0 * m * (1 - murcha * hE(i, seed + 1, 0.7, 1));
    if (r > 1) bolas.push([Math.cos(g) * d * (1 + murcha * 0.3), Math.sin(g) * d * 0.62 - murcha * 30 * k * h01(i, seed + 2), r]);
  }
  const voam = Array.from({ length: 14 }, (_, i) => {
    const ang = -Math.PI / 2 + hE(i, seed + 3, -1.5, 1.5), v = hE(i, seed + 4, 140, 360) * k;
    const st = s - hE(i, seed + 5, 0, 0.12);
    if (st < 0) return null;
    const dd = v * (1 - Math.exp(-3 * st)) / 3 * 3;
    const px = Math.cos(ang) * dd, py = Math.sin(ang) * dd - 40 * k * st;
    const r = hE(i, seed + 6, 4, 10) * k * (1 - c01((st - 0.5) / 0.6));
    if (r <= 0.5) return null;
    return <g key={i}><circle cx={n1(px)} cy={n1(py)} r={n1(r)} fill={cor} stroke={C.linha} strokeWidth={2.4 * k} /><circle cx={n1(px - r * 0.3)} cy={n1(py - r * 0.3)} r={n1(r * 0.25)} fill="#fff" /></g>;
  });
  const pt = mola(s, 0.04, 16, 6.5), opT = 1 - c01((s - 0.95) / 0.3);
  const tr = tremor(a, [t + 0.04], 6 * k, 0.4);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      <Vapor a={a} x={0} y={-20 * k} cor="#ffffff" n={7} alt={200 * k} larg={90 * k} tam={k * 1.2} t={t} ate={t + 0.5} int={0.85} seed={seed + 9} vel={1.6} />
      {voam}
      <Nuvem bolas={bolas} cor={cor} sombra="#cfe6ef" sw={SW * 0.9 * k} nBrilho={3} />
      {/* bolhinhas na superfície da espuma */}
      {bolas.slice(0, 6).map(([bx, by, r], i) => <circle key={i} cx={n1(bx + r * 0.3)} cy={n1(by + r * 0.15)} r={n1(r * 0.18)} fill="none" stroke="#b9d9e6" strokeWidth={2.2 * k} />)}
      {opT > 0 && s > 0.04 && (
        <g transform={`translate(${n1(tr[0] + 10 * k)} ${n1(-95 * k + tr[1] - 30 * k * saida(c01(s / 0.8)))}) rotate(${rotTexto}) scale(${n1(pt * 100) / 100})`} opacity={opT}>
          <TextoGrosso tam={62 * k} cor={C.mucoB} contorno={0.2} sombra={0.08}>{texto}</TextoGrosso>
          {[-1, 1].map((l) => (
            <g key={l} stroke={C.linha} strokeWidth={5 * k} strokeLinecap="round">
              <line x1={l * 105 * k} y1={-40 * k} x2={l * 128 * k} y2={-58 * k} />
              <line x1={l * 115 * k} y1={-12 * k} x2={l * 145 * k} y2={-16 * k} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* ================================================================== ESTRELA (quadro de impacto) */
/** Quadro de impacto (2–3 quadros, no lugar de fade): q0 estrela cheia + miolo de flash; q1 estrela vazada
 *  maior + raios; q2 só raios finos e estrelinhas. */
export const Estrela: React.FC<{ a: number; t: number; x: number; y: number; r?: number; cor?: string; quadros?: number; seed?: number; n?: number }> = ({
  a, t, x, y, r = 220, cor = C.amarelo, quadros = 3, seed = 2, n = 11,
}) => {
  const f = Math.floor((a - t) * FPS + 1e-6);
  if (f < 0 || f >= quadros) return null;
  const raios = (k: number, sw: number) => (
    <g stroke={C.linha} strokeWidth={sw} strokeLinecap="round">
      {Array.from({ length: 16 }, (_, i) => {
        const g = (i / 16) * Math.PI * 2 + h01(i, seed) * 0.2, r1 = r * (0.6 + 0.25 * k + 0.1 * h01(i, seed + 1)), r2 = r * (1.1 + 0.35 * k + 0.25 * h01(i, seed + 2));
        return <line key={i} x1={n1(Math.cos(g) * r1)} y1={n1(Math.sin(g) * r1)} x2={n1(Math.cos(g) * r2)} y2={n1(Math.sin(g) * r2)} />;
      })}
    </g>
  );
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${(seed * 37) % 30})`}>
      {f === 0 && (
        <g>
          <polygon points={estrelaPts(n, r, r * 0.42, 0, 0.18, seed)} fill={C.branco} stroke={C.linha} strokeWidth={SW * 1.6} strokeLinejoin="round" />
          <polygon points={estrelaPts(n, r * 0.62, r * 0.3, 8, 0.15, seed + 1)} fill={cor} />
          <circle r={r * 0.2} fill="#fff" />
        </g>
      )}
      {f === 1 && (
        <g>
          <polygon points={estrelaPts(n, r * 1.18, r * 0.55, 5, 0.18, seed)} fill="none" stroke={C.linha} strokeWidth={SW * 2.4} strokeLinejoin="round" />
          <polygon points={estrelaPts(n, r * 1.18, r * 0.55, 5, 0.18, seed)} fill="none" stroke={cor} strokeWidth={SW * 1.1} strokeLinejoin="round" />
          {raios(0.6, 12)}
        </g>
      )}
      {f >= 2 && (
        <g>
          {raios(1.2, 6)}
          {[0, 1, 2, 3].map((i) => {
            const g = i * 1.7 + seed, rr = r * 1.05;
            return <g key={i} transform={`translate(${n1(Math.cos(g) * rr)} ${n1(Math.sin(g) * rr)})`}><path d={estrelaFofa(r * 0.1, i * 20)} fill={cor} stroke={C.linha} strokeWidth={3} /></g>;
          })}
        </g>
      )}
    </g>
  );
};

/* ================================================================== FAÍSCAS */
/** Faíscas emissivas: riscos que saem rápido, caem com gravidade, esfriam (amarelo → laranja) e somem. */
export const Faiscas: React.FC<{ a: number; t: number; x: number; y: number; n?: number; tam?: number; ang?: number; abre?: number; vel?: number; cor?: string; seed?: number; g?: number }> = ({
  a, t, x, y, n = 16, tam = 1, ang = -90, abre = 140, vel = 1, cor = "#fff3a0", seed = 4, g = 1800,
}) => {
  const s = a - t;
  if (s < 0 || s > 1) return null;
  const linhas = Array.from({ length: n }, (_, i) => {
    const vida = hE(i, seed, 0.25, 0.6), st = s - hE(i, seed + 1, 0, 0.05);
    if (st < 0 || st > vida) return null;
    const an = ((ang + hE(i, seed + 2, -abre / 2, abre / 2)) * Math.PI) / 180, v = hE(i, seed + 3, 500, 1300) * vel * tam;
    const pos = (q: number): Pt => [Math.cos(an) * v * q, Math.sin(an) * v * q + 0.5 * g * tam * q * q];
    const p1 = pos(st), p0 = pos(Math.max(0, st - 0.055));
    const k = st / vida;
    return { p0, p1, k, w: hE(i, seed + 4, 5, 10) * tam * (1 - k * 0.6), i };
  }).filter(Boolean) as { p0: Pt; p1: Pt; k: number; w: number; i: number }[];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      {s < 0.1 && <circle r={60 * tam * (1 - s / 0.1)} fill={cor} filter="url(#glowP)" />}
      <g filter="url(#glowP)">
        {linhas.map((l) => <line key={l.i} x1={n1(l.p0[0])} y1={n1(l.p0[1])} x2={n1(l.p1[0])} y2={n1(l.p1[1])} stroke={mistura(cor, C.laranja, l.k)} strokeWidth={l.w * 2.4} strokeLinecap="round" />)}
      </g>
      {linhas.map((l) => <line key={l.i} x1={n1(l.p0[0])} y1={n1(l.p0[1])} x2={n1(l.p1[0])} y2={n1(l.p1[1])} stroke={mistura("#ffffff", C.laranja, l.k * 0.8)} strokeWidth={l.w} strokeLinecap="round" />)}
    </g>
  );
};

/* ================================================================== LINHAS DE VELOCIDADE */
/** Speed lines. "radial": linhas de foco em volta de um centro (fervem a 15 fps, cunhas finas).
 *  "paralelas": riscos correndo na direção `ang` (graus) numa faixa. */
export const LinhasVelocidade: React.FC<{ a: number; x?: number; y?: number; tipo?: "radial" | "paralelas"; r?: number; n?: number; cor?: string; op?: number; ang?: number; larg?: number; alt?: number; vel?: number; de?: number; ate?: number; seed?: number; esp?: number }> = ({
  a, x = 960, y = 540, tipo = "radial", r = 330, n = 46, cor = C.linha, op = 0.85, ang = 0, larg = 1920, alt = 1080, vel = 2400, de = -99, ate = 1e9, seed = 8, esp = 1,
}) => {
  if (a < de || a > ate) return null;
  const env = c01((a - de) / 0.12) * c01((ate - a) / 0.15);
  const q = Math.floor(a * 15);
  if (tipo === "radial") {
    return (
      <g opacity={op * env} fill={cor}>
        {Array.from({ length: n }, (_, i) => {
          const g = ((i + hE(i * 13 + q, seed, -0.35, 0.35)) / n) * Math.PI * 2;
          const r1 = r * hE(i * 7 + q, seed + 1, 1, 1.45), r2 = 1500, w = hE(i * 3 + q, seed + 2, 3, 13) * esp;
          const c = Math.cos(g), sn = Math.sin(g);
          return <polygon key={i} points={`${n1(x + c * r1)},${n1(y + sn * r1)} ${n1(x + c * r2 - sn * w * 2)},${n1(y + sn * r2 + c * w * 2)} ${n1(x + c * r2 + sn * w * 2)},${n1(y + sn * r2 - c * w * 2)}`} />;
        })}
      </g>
    );
  }
  const gr = (ang * Math.PI) / 180, cx = Math.cos(gr), cy = Math.sin(gr);
  return (
    <g opacity={op * env} stroke={cor} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const L = hE(i, seed, 120, 420), off = hE(i, seed + 1, -alt / 2, alt / 2), v = vel * hE(i, seed + 2, 0.7, 1.3);
        const span = larg + L * 2, pos = ((a * v + h01(i, seed + 3) * span) % span) - span / 2;
        const px = x + cx * pos - cy * off, py = y + cy * pos + cx * off;
        return <line key={i} x1={n1(px)} y1={n1(py)} x2={n1(px - cx * L)} y2={n1(py - cy * L)} strokeWidth={hE(i, seed + 4, 3, 9) * esp} />;
      })}
    </g>
  );
};

/* ================================================================== ONDAS DE SOM */
/** Ondas de grito saindo de um megafone: arcos ")" nascem a cada `periodo` s, crescem, afinam e somem.
 *  Contorno escuro + miolo colorido; pulam um pouco por quadro (energia). */
export const OndasSom: React.FC<{ a: number; t: number; ate: number; x: number; y: number; ang?: number; abre?: number; cor?: string; tam?: number; periodo?: number; alcance?: number }> = ({
  a, t, ate, x, y, ang = 0, abre = 70, cor = C.amarelo, tam = 1, periodo = 0.16, alcance = 300,
}) => {
  if (a < t) return null;
  const vida = 0.55, ondas: React.ReactNode[] = [];
  const i0 = Math.max(0, Math.floor((a - t - vida) / periodo)), i1 = Math.floor((Math.min(a, ate) - t) / periodo);
  for (let i = i0; i <= i1; i++) {
    const nasc = t + i * periodo, p = (a - nasc) / vida;
    if (p < 0 || p > 1) continue;
    const r = (30 + alcance * saida(p)) * tam, ab = (abre * (0.7 + 0.3 * p) * Math.PI) / 360;
    const j = ((Math.floor(a * 30) + i) % 3) * 2 * tam;
    const d = `M${n1(Math.cos(-ab) * (r + j))} ${n1(Math.sin(-ab) * (r + j))} A${n1(r + j)} ${n1(r + j)} 0 0 1 ${n1(Math.cos(ab) * (r + j))} ${n1(Math.sin(ab) * (r + j))}`;
    const w = 16 * tam * (1 - p * 0.75);
    ondas.push(
      <g key={i} opacity={1 - p * p}>
        <path d={d} fill="none" stroke={C.linha} strokeWidth={w + 8 * tam} strokeLinecap="round" />
        <path d={d} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" />
      </g>,
    );
  }
  return <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${ang})`}>{ondas}</g>;
};

/* ================================================================== ONDULAÇÃO */
/** Anéis concêntricos (impacto em gelatina/lago). `achata` = ry/rx (1 = círculo de frente, 0.25 = superfície). */
export const Ondulacao: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; n?: number; cor?: string; achata?: number; dur?: number; brilha?: boolean }> = ({
  a, t, x, y, tam = 1, n = 3, cor = C.mucoB, achata = 0.3, dur = 0.9, brilha = false,
}) => {
  const s = a - t;
  if (s < 0 || s > dur + n * 0.12) return null;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      {Array.from({ length: n }, (_, i) => {
        const p = c01((s - i * 0.12) / dur);
        if (p <= 0 || p >= 1) return null;
        const R = tam * (30 + 240 * saida(p)) * (1 - i * 0.12), w = tam * 9 * (1 - p);
        return (
          <g key={i} opacity={1 - p * p}>
            {brilha && <ellipse rx={R} ry={R * achata} fill="none" stroke={cor} strokeWidth={w * 2.5} filter="url(#glowP)" />}
            <ellipse cy={w * 0.5} rx={R} ry={R * achata} fill="none" stroke={mistura(cor, C.linha, 0.45)} strokeWidth={w} />
            <ellipse rx={R} ry={R * achata} fill="none" stroke={cor} strokeWidth={w * 0.8} />
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== TONTURA */
/** Estrelinhas girando em órbita elíptica (as de trás menores e mais escuras). */
export const Tontura: React.FC<{ a: number; x: number; y: number; r?: number; n?: number; vel?: number; tam?: number; op?: number; cor?: string }> = ({
  a, x, y, r = 70, n = 4, vel = 5, tam = 1, op = 1, cor = C.amarelo,
}) => {
  const it = Array.from({ length: n }, (_, i) => {
    const g = a * vel + (i / n) * Math.PI * 2, prof = Math.sin(g);
    return { i, px: Math.cos(g) * r, py: prof * r * 0.32, k: 0.75 + 0.3 * prof, prof };
  }).sort((p, q) => p.prof - q.prof);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} opacity={op}>
      <ellipse rx={r} ry={r * 0.32} fill="none" stroke={C.linha} strokeWidth={2.5 * tam} strokeDasharray={`${6 * tam} ${10 * tam}`} opacity={0.35} />
      {it.map((p) => (
        <g key={p.i} transform={`translate(${n1(p.px)} ${n1(p.py)}) rotate(${n1(a * 200 + p.i * 40)}) scale(${n1(p.k * tam * 100) / 100})`}>
          <path d={estrelaFofa(16)} fill={p.prof < 0 ? mistura(cor, C.linha, 0.3) : cor} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={-4} cy={-5} r={3} fill="#fff" opacity={0.85} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== FUMACINHA */
/** "POF": a nuvenzinha estoura (amassa → passa → assenta), ganha olhinhos X e boca tonta, sobe balançando
 *  como fantasminha e some. Espinhos/pedacinhos voam. Cômico, nada de nojo. */
export const Fumacinha: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; cor?: string; texto?: string; seed?: number; pedacos?: string }> = ({
  a, t, x, y, tam = 1, cor = "#e3d6f2", texto = "POF!", seed = 6, pedacos = C.microbio,
}) => {
  const s = a - t;
  if (s < 0 || s > 2.4) return null;
  const k = tam;
  const m = mola(s, 0, 13, 6);
  const sq = 1 + 0.35 * Math.exp(-7 * s) * Math.cos(s * 22);
  const sobe = s * 70 * k + 30 * k * saida(c01(s / 0.4));
  const dx = Math.sin(s * 4.5) * 14 * k;
  const op = 1 - c01((s - 1.6) / 0.8);
  const bolas: [number, number, number][] = [[0, 0, 42], [-38, 12, 30], [38, 10, 32], [-18, -26, 30], [20, -28, 28], [0, 24, 30], [-56, -6, 20], [58, -6, 20]].map(([bx, by, r], i) => [bx * k, by * k, r * k * (0.92 + 0.08 * Math.sin(a * 7 + i))] as [number, number, number]);
  const voam = Array.from({ length: 8 }, (_, i) => {
    const g = (i / 8) * Math.PI * 2 + hE(i, seed, -0.3, 0.3), v = hE(i, seed + 1, 160, 300) * k, st = s;
    if (st > 0.7) return null;
    const d = v * (1 - Math.exp(-4 * st)) / 4 * 3, py = Math.sin(g) * d + 300 * k * st * st;
    return <g key={i} transform={`translate(${n1(Math.cos(g) * d)} ${n1(py)}) rotate(${n1((g * 180) / Math.PI + 90 + st * 300)})`} opacity={1 - st / 0.7}><path d={`M-7 6 L0 -12 L7 6 Z`} transform={`scale(${k})`} fill={pedacos} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" /></g>;
  });
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} opacity={op}>
      {voam}
      {s < 0.12 && <circle r={90 * k * (0.5 + s / 0.12)} fill="none" stroke={C.branco} strokeWidth={10 * k * (1 - s / 0.12)} />}
      <g transform={`translate(${n1(dx)} ${n1(-sobe)}) scale(${n1(m * sq * 100) / 100} ${n1((m / sq) * 100) / 100}) rotate(${n1(Math.sin(s * 5) * 6)})`}>
        {/* rabinho de fantasma */}
        <path d={`M${-16 * k} ${40 * k} Q${-6 * k + Math.sin(s * 9) * 10 * k} ${78 * k} ${Math.sin(s * 9 + 1) * 14 * k} ${96 * k}`} fill="none" stroke={C.linha} strokeWidth={22 * k} strokeLinecap="round" />
        <path d={`M${-16 * k} ${40 * k} Q${-6 * k + Math.sin(s * 9) * 10 * k} ${78 * k} ${Math.sin(s * 9 + 1) * 14 * k} ${96 * k}`} fill="none" stroke={cor} strokeWidth={12 * k} strokeLinecap="round" />
        <Nuvem bolas={bolas} cor={cor} sombra={mistura(cor, C.linha, 0.2)} sw={SW * 0.9 * k} />
        {/* olhinhos X */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 17 * k} ${-6 * k}) rotate(${Math.sin(a * 12) * 8})`} stroke={C.linha} strokeWidth={4.5 * k} strokeLinecap="round">
            <line x1={-7 * k} y1={-7 * k} x2={7 * k} y2={7 * k} /><line x1={7 * k} y1={-7 * k} x2={-7 * k} y2={7 * k} />
          </g>
        ))}
        <path d={`M${-12 * k} ${16 * k} q${6 * k} ${-6 * k} ${12 * k} 0 q${6 * k} ${6 * k} ${12 * k} 0`} fill="none" stroke={C.linha} strokeWidth={3.6 * k} strokeLinecap="round" />
        <ellipse cx={-30 * k} cy={8 * k} rx={8 * k} ry={4.5 * k} fill={C.rosaBochecha} opacity={0.6} />
        <ellipse cx={30 * k} cy={8 * k} rx={8 * k} ry={4.5 * k} fill={C.rosaBochecha} opacity={0.6} />
      </g>
      {texto && s > 0.02 && s < 1.1 && (
        <g transform={`translate(${70 * k} ${-90 * k - s * 40 * k}) rotate(12) scale(${n1(mola(s, 0.02, 16, 7) * 100) / 100})`} opacity={1 - c01((s - 0.8) / 0.3)}>
          <TextoGrosso tam={44 * k} cor={C.branco} contorno={0.2} sombra={0.08}>{texto}</TextoGrosso>
        </g>
      )}
    </g>
  );
};

/* ================================================================== BRILHINHO */
/** "Tchan!": estrelinhas de 4 pontas pipocam em cascata (mola), giram e somem + cruz de reflexo no centro. */
export const Brilhinho: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; n?: number; raio?: number; cor?: string; seed?: number }> = ({
  a, t, x, y, tam = 1, n = 5, raio = 90, cor = "#fff7c2", seed = 9,
}) => {
  const s = a - t;
  if (s < 0 || s > 1.3) return null;
  const quatro = (r: number) => `M0 ${-r} Q${r * 0.14} ${-r * 0.14} ${r} 0 Q${r * 0.14} ${r * 0.14} 0 ${r} Q${-r * 0.14} ${r * 0.14} ${-r} 0 Q${-r * 0.14} ${-r * 0.14} 0 ${-r} Z`;
  const it = Array.from({ length: n }, (_, i) => {
    const st = s - i * 0.08;
    if (st < 0 || st > 0.7) return null;
    const g = hE(i, seed, 0, 6.28), d = i === 0 ? 0 : hE(i, seed + 1, 0.4, 1) * raio * tam;
    const r = (i === 0 ? 46 : hE(i, seed + 2, 16, 30)) * tam * mola(st, 0, 16, 7) * (1 - entrada(c01((st - 0.4) / 0.3)));
    return { i, px: Math.cos(g) * d, py: Math.sin(g) * d, r: Math.max(0, r), rot: st * 120 };
  }).filter(Boolean) as { i: number; px: number; py: number; r: number; rot: number }[];
  const cruz = c01(s / 0.15) * (1 - c01((s - 0.2) / 0.35));
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      {cruz > 0 && (
        <g opacity={cruz}>
          <g filter="url(#glowP)" fill={cor}><circle r={40 * tam} /></g>
          <rect x={-150 * tam * cruz} y={-2.5 * tam} width={300 * tam * cruz} height={5 * tam} rx={2.5 * tam} fill="#fff" />
          <rect x={-2.5 * tam} y={-110 * tam * cruz} width={5 * tam} height={220 * tam * cruz} rx={2.5 * tam} fill="#fff" />
        </g>
      )}
      {it.map((p) => (
        <g key={p.i} transform={`translate(${n1(p.px)} ${n1(p.py)}) rotate(${n1(p.rot)})`}>
          <path d={quatro(p.r * 1.25)} fill={cor} opacity={0.6} filter="url(#glowP)" />
          <path d={quatro(p.r)} fill="#fff" stroke={C.linha} strokeWidth={3 * tam} strokeLinejoin="round" />
          <path d={quatro(p.r * 0.45)} fill={C.amarelo} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== CONFETE */
/** Confete caindo: retângulos, bolinhas e serpentinas que viram (scale cos) e balançam. */
export const Confete: React.FC<{ a: number; t: number; x0?: number; x1?: number; y0?: number; n?: number; tam?: number; seed?: number; dur?: number; chao?: number; cores?: string[] }> = ({
  a, t, x0 = 100, x1 = 1820, y0 = -60, n = 60, tam = 1, seed = 11, dur = 3.5, chao = 1200, cores = [C.amarelo, C.acido, C.azul, C.globi, C.miolo, C.laranja, C.branco, C.muco],
}) => {
  const s = a - t;
  if (s < 0 || s > dur + 2) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const st = s - hE(i, seed, 0, dur * 0.6);
        if (st < 0) return null;
        const v = hE(i, seed + 1, 260, 520), yy = y0 + v * st + hE(i, seed + 2, -80, 0);
        if (yy > chao) return null;
        const xx = lerp(x0, x1, h01(i, seed + 3)) + Math.sin(st * hE(i, seed + 4, 2, 4) + i) * 40;
        const flip = Math.cos(st * hE(i, seed + 5, 6, 12) + i);
        const rot = st * hE(i, seed + 6, -200, 200) + i * 30;
        const cor = cores[i % cores.length], tipo = i % 5;
        return (
          <g key={i} transform={`translate(${n1(xx)} ${n1(yy)}) rotate(${n1(rot)}) scale(${n1(tam * 100) / 100} ${n1(flip * tam * 100) / 100})`}>
            {tipo < 3 && <rect x={-9} y={-5} width={18} height={10} rx={2} fill={cor} stroke={C.linha} strokeWidth={2.2} />}
            {tipo === 3 && <circle r={7} fill={cor} stroke={C.linha} strokeWidth={2.2} />}
            {tipo === 4 && <path d="M-16 0 q4 -8 8 0 q4 8 8 0 q4 -8 8 0 q4 8 8 0" fill="none" stroke={C.linha} strokeWidth={7} strokeLinecap="round" />}
            {tipo === 4 && <path d="M-16 0 q4 -8 8 0 q4 8 8 0 q4 -8 8 0 q4 8 8 0" fill="none" stroke={cor} strokeWidth={3.5} strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== VINHETA / FLASH */
/** Escurece as bordas. `int` 0..1 (0,5 = leve, 1 = dramático). */
export const Vinheta: React.FC<{ int?: number; cor?: string; raio?: number; w?: number; h?: number }> = ({ int = 0.6, cor = "#14040b", raio = 0.72, w = 1920, h = 1080 }) => {
  const id = useUid("vin");
  if (int <= 0) return null;
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r={`${raio * 100}%`}>
          <stop offset={`${Math.round(lerp(70, 35, c01(int)))}%`} stopColor={cor} stopOpacity={0} />
          <stop offset="100%" stopColor={cor} stopOpacity={Math.min(1, 0.95 * int)} />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </g>
  );
};

/** Tela de cor por N quadros (decai). `modo` "cheio" ou "borda" (só um aro de luz nas bordas). */
export const Flash: React.FC<{ a: number; t: number; quadros?: number; cor?: string; op?: number; w?: number; h?: number }> = ({ a, t, quadros = 3, cor = "#ffffff", op = 0.9, w = 1920, h = 1080 }) => {
  const f = (a - t) * FPS;
  if (f < -1e-6 || f >= quadros) return null;
  const k = Math.floor(f + 1e-6);
  return <rect width={w} height={h} fill={cor} opacity={op * (1 - k / quadros)} pointerEvents="none" />;
};

/* ================================================================== CHUVA DE ÁCIDO */
/** Gotas de ácido caindo (esticadas pela velocidade, com glow) que respingam ao tocar `chao`. */
export const Chuva: React.FC<{ a: number; x0?: number; x1?: number; y0?: number; chao?: number; n?: number; tam?: number; vel?: number; vento?: number; t?: number; ate?: number; seed?: number; cor?: string }> = ({
  a, x0 = 0, x1 = 1920, y0 = -80, chao = 900, n = 40, tam = 1, vel = 1, vento = 0.12, t = -99, ate = 1e9, seed = 13, cor = C.acido,
}) => {
  const items = Array.from({ length: n }, (_, i) => {
    const v = hE(i, seed, 1100, 1700) * vel, dist = chao - y0, queda = dist / v, vida = queda + 0.3;
    const off = h01(i, seed + 1) * vida, c = Math.floor((a + off) / vida), nasc = c * vida - off, st = a - nasc;
    if (nasc < t || nasc > ate) return null;
    const xb = lerp(x0, x1, h01(i * 13 + c, seed + 2)), r = hE(i, seed + 3, 6, 11) * tam;
    if (st < queda) {
      const yy = y0 + v * st, xx = xb + vento * v * st;
      return { i, cai: true, xx, yy, r, p: 0 };
    }
    return { i, cai: false, xx: xb + vento * v * queda, yy: chao, r, p: (st - queda) / 0.3 };
  }).filter(Boolean) as { i: number; cai: boolean; xx: number; yy: number; r: number; p: number }[];
  const ang = (Math.atan2(1, vento) * 180) / Math.PI;
  return (
    <g>
      <g filter="url(#glowP)" opacity={0.6}>
        {items.filter((d) => d.cai).map((d) => <ellipse key={d.i} cx={n1(d.xx)} cy={n1(d.yy)} rx={d.r * 3.2} ry={d.r * 1.2} transform={`rotate(${n1(ang)} ${n1(d.xx)} ${n1(d.yy)})`} fill={C.acidoBrilho} />)}
      </g>
      {items.map((d) => d.cai ? (
        <g key={d.i} transform={`translate(${n1(d.xx)} ${n1(d.yy)}) rotate(${n1(ang - 90)})`}>
          <path d={`M0 ${-d.r * 4.2} C${d.r * 0.5} ${-d.r * 1.5} ${d.r} ${-d.r * 0.4} ${d.r} ${d.r * 0.2} A${d.r} ${d.r} 0 0 1 ${-d.r} ${d.r * 0.2} C${-d.r} ${-d.r * 0.4} ${-d.r * 0.5} ${-d.r * 1.5} 0 ${-d.r * 4.2} Z`} fill={cor} stroke={C.linha} strokeWidth={2.6 * tam} strokeLinejoin="round" />
          <ellipse cx={-d.r * 0.35} cy={-d.r * 0.3} rx={d.r * 0.25} ry={d.r * 0.5} fill="#fff" opacity={0.8} />
        </g>
      ) : (
        <g key={d.i} transform={`translate(${n1(d.xx)} ${n1(d.yy)})`} opacity={1 - d.p}>
          <ellipse rx={d.r * (1.5 + d.p * 3)} ry={d.r * (0.4 + d.p * 0.8)} fill="none" stroke={clarear(cor, 0.5)} strokeWidth={3 * tam * (1 - d.p)} />
          {[-1, 1].map((l) => <circle key={l} cx={l * d.r * (0.5 + d.p * 2.5)} cy={-d.r * 5 * d.p * (1.3 - d.p)} r={d.r * 0.4} fill={cor} stroke={C.linha} strokeWidth={2 * tam} />)}
        </g>
      ))}
    </g>
  );
};

/* ================================================================== TIPOGRAFIA DE TELA */
/** Título de impacto: Londrina branca, contorno grosso, sombra dura. Entra com mola + squash e tremor;
 *  linhas entram em cascata; `destaque` (palavra ou lista) em `cor`. `sai` = instante de saída (encolhe com antecipação).
 *  Quebra de linha com "\n". */
export const TituloImpacto: React.FC<{ a: number; t: number; texto: string; destaque?: string | string[]; cor?: string; x?: number; y?: number; tam?: number; rot?: number; sai?: number; corBase?: string; atraso?: number }> = ({
  a, t, texto, destaque = [], cor = C.acido, x = 960, y = 200, tam = 110, rot = -3, sai, corBase = C.branco, atraso = 0.09,
}) => {
  if (a < t) return null;
  const dest = (Array.isArray(destaque) ? destaque : [destaque]).map(normP);
  const linhas = texto.split("\n");
  let fora = 1;
  if (sai !== undefined && a > sai - 0.1) {
    const p = (a - (sai - 0.1)) / 0.28;
    if (p >= 1) return null;
    fora = p < 0.35 ? 1 + 0.12 * Math.sin((p / 0.35) * Math.PI * 0.5) : 1.12 * (1 - entrada((p - 0.35) / 0.65));
  }
  const [tx, ty] = tremor(a, [t + 0.08], tam * 0.12, 0.45);
  return (
    <g transform={`translate(${n1(x + tx)} ${n1(y + ty)}) rotate(${rot}) scale(${n1(fora * 1000) / 1000})`}>
      {linhas.map((ln, li) => {
        const tl = t + li * atraso, s = a - tl;
        if (s < 0) return null;
        const m = mola(a, tl, 14, 7);
        const sq = Math.exp(-6 * s) * Math.sin(s * 24) * 0.22;
        const yy = (li - (linhas.length - 1) / 2) * tam * 1.02;
        const ws = ln.split(" ");
        return (
          <g key={li} transform={`translate(0 ${n1(yy)}) scale(${n1(m * (1 + sq) * 1000) / 1000} ${n1(m * (1 - sq) * 1000) / 1000})`}>
            <TextoGrosso tam={tam} contorno={0.2} sombra={0.1} cor={corBase} ls={tam * 0.02}>
              {ws.map((w, i) => <tspan key={i} fill={dest.includes(normP(w)) ? cor : undefined} dx={i ? tam * 0.12 : 0}>{w}</tspan>)}
            </TextoGrosso>
          </g>
        );
      })}
    </g>
  );
};

/** Carimbo inclinado: cai da câmera (escala 2,2 → 1), bate com squash e tremor, borrifos de tinta;
 *  textura de tinta falhada (máscara com furinhos). `icone` = nó desenhado à esquerda do texto (ex.: <Parafuso derrete={.7}/>). */
export const Carimbo: React.FC<{ a: number; t: number; texto: string; x: number; y: number; cor?: string; rot?: number; tam?: number; icone?: React.ReactNode; seed?: number; sai?: number }> = ({
  a, t, texto, x, y, cor = C.verm, rot = -12, tam = 1, icone, seed = 21, sai,
}) => {
  const id = useUid("car");
  const s = a - t;
  if (s < -0.12) return null;
  if (sai !== undefined && a > sai + 0.25) return null;
  const linhas = texto.split("\n"), fs = 64 * tam;
  const wt = Math.max(...linhas.map((l) => largTexto(l, "lon"))) * fs;
  const ic = icone ? 110 * tam : 0;
  const W = wt + ic + 70 * tam, H = linhas.length * fs * 1.02 + 46 * tam;
  // cai (−0,12 → 0) e bate
  const cai = s < 0 ? entrada(c01((s + 0.12) / 0.12)) : 1;
  const esc = s < 0 ? lerp(2.4, 1, cai) : 1 + 0.09 * Math.exp(-9 * s) * Math.cos(s * 30);
  const sq = s < 0 ? 1 : 1 + 0.06 * Math.exp(-10 * s) * Math.cos(s * 30 + 1);
  const op = s < 0 ? 0.25 + 0.75 * cai : 1;
  const [tx, ty] = tremor(a, [t], 14 * tam, 0.35);
  const fora = sai !== undefined && a > sai ? 1 - entrada(c01((a - sai) / 0.25)) : 1;
  return (
    <g transform={`translate(${n1(x + tx)} ${n1(y + ty)}) rotate(${rot}) scale(${n1(esc * sq * fora * 1000) / 1000} ${n1((esc / sq) * fora * 1000) / 1000})`} opacity={op}>
      <mask id={id} maskUnits="userSpaceOnUse" x={-W} y={-H} width={W * 2} height={H * 2}>
        <rect x={-W} y={-H} width={W * 2} height={H * 2} fill="#fff" />
        {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={n1(hE(i, seed, -W / 2, W / 2))} cy={n1(hE(i, seed + 1, -H / 2, H / 2))} r={n1(hE(i, seed + 2, 1, 5.5) * tam)} fill="#000" />)}
        {Array.from({ length: 6 }, (_, i) => <path key={"r" + i} d={`M${n1(hE(i, seed + 3, -W / 2, W / 2))} ${n1(-H / 2)} l${n1(hE(i, seed + 4, -30, 30))} ${n1(H)}`} stroke="#000" strokeWidth={2 * tam} opacity={0.6} />)}
      </mask>
      {/* sombra da tinta (leve) */}
      <g mask={`url(#${id})`}>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18 * tam} fill={cor} fillOpacity={0.1} stroke={cor} strokeWidth={10 * tam} />
        <rect x={-W / 2 + 14 * tam} y={-H / 2 + 14 * tam} width={W - 28 * tam} height={H - 28 * tam} rx={10 * tam} fill="none" stroke={cor} strokeWidth={4 * tam} />
        {linhas.map((l, i) => (
          <text key={i} x={ic / 2} y={(i - (linhas.length - 1) / 2) * fs * 1.02 + fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={cor} letterSpacing={2 * tam}>{l}</text>
        ))}
        {icone && <g transform={`translate(${n1(-W / 2 + 30 * tam + ic / 2)} 0) scale(${tam})`}>{icone}</g>}
      </g>
      {/* borrifos do impacto */}
      {s > 0 && s < 0.35 && Array.from({ length: 10 }, (_, i) => {
        const g = (i / 10) * Math.PI * 2 + 0.3, p = s / 0.35, rr = Math.max(W, H) * 0.55 + 60 * tam * saida(p);
        return <circle key={i} cx={n1(Math.cos(g) * rr * (W / Math.max(W, H)))} cy={n1(Math.sin(g) * rr * (H / Math.max(W, H)) * 1.6)} r={hE(i, seed + 5, 3, 8) * tam * (1 - p)} fill={cor} />;
      })}
    </g>
  );
};

/** Anotação à mão (Caveat Brush): o texto se escreve da esquerda pra direita, sublinhado tremido,
 *  e a seta se desenha (strokeDashoffset) até `alvo`; a ponta pula no fim. */
export const RotuloMao: React.FC<{ a: number; t: number; texto: string; x: number; y: number; alvo?: Pt; cor?: string; tam?: number; curva?: number; contorno?: boolean; sai?: number; rot?: number }> = ({
  a, t, texto, x, y, alvo, cor = C.branco, tam = 56, curva = 0.35, contorno = true, sai, rot = -4,
}) => {
  const id = useUid("rot");
  if (a < t) return null;
  const s = a - t;
  const w = largTexto(texto, "cav") * tam + 20;
  const escreve = saida(c01(s / 0.45));
  const fora = sai !== undefined ? 1 - c01((a - sai) / 0.25) : 1;
  if (fora <= 0) return null;
  let seta: React.ReactNode = null;
  if (alvo) {
    const ini: Pt = [x + (alvo[0] > x + w / 2 ? w / 2 + 10 : alvo[0] < x - w / 2 ? -w / 2 - 10 : 0), y + (alvo[1] > y ? tam * 0.35 : -tam * 0.9)];
    const fim: Pt = alvo;
    const mx = (ini[0] + fim[0]) / 2, my = (ini[1] + fim[1]) / 2, dx = fim[0] - ini[0], dy = fim[1] - ini[1];
    const c: Pt = [mx - dy * curva, my + dx * curva];
    const L = Math.hypot(dx, dy) * 1.25;
    const p = saida(c01((s - 0.3) / 0.35));
    const ang = Math.atan2(fim[1] - c[1], fim[0] - c[0]);
    const pc = mola(a, t + 0.65, 16, 7);
    const d = `M${n1(ini[0])} ${n1(ini[1])} Q${n1(c[0])} ${n1(c[1])} ${n1(fim[0])} ${n1(fim[1])}`;
    const cab = (k: number) => `M${n1(fim[0] + Math.cos(ang + 2.6) * 30 * k)} ${n1(fim[1] + Math.sin(ang + 2.6) * 30 * k)} L${n1(fim[0])} ${n1(fim[1])} L${n1(fim[0] + Math.cos(ang - 2.6) * 30 * k)} ${n1(fim[1] + Math.sin(ang - 2.6) * 30 * k)}`;
    seta = (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {contorno && <path d={d} stroke={C.linha} strokeWidth={15} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />}
        <path d={d} stroke={cor} strokeWidth={7} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
        {s > 0.65 && contorno && <path d={cab(pc)} stroke={C.linha} strokeWidth={15} />}
        {s > 0.65 && <path d={cab(pc)} stroke={cor} strokeWidth={7} />}
      </g>
    );
  }
  return (
    <g opacity={fora}>
      {seta}
      <clipPath id={id}><rect x={x - w / 2 - 20} y={y - tam * 1.4} width={(w + 40) * escreve} height={tam * 2.2} /></clipPath>
      <g clipPath={`url(#${id})`} transform={`rotate(${rot} ${x} ${y})`}>
        <text x={x} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={tam} fill={cor} stroke={contorno ? C.linha : "none"} strokeWidth={tam * 0.16} strokeLinejoin="round" paintOrder="stroke">{texto}</text>
        <path d={`M${x - w / 2 + 10} ${y + tam * 0.22} q${w * 0.25} ${-8} ${w * 0.5} ${2} t${w * 0.48} ${-4}`} fill="none" stroke={contorno ? C.linha : "none"} strokeWidth={11} strokeLinecap="round" />
        <path d={`M${x - w / 2 + 10} ${y + tam * 0.22} q${w * 0.25} ${-8} ${w * 0.5} ${2} t${w * 0.48} ${-4}`} fill="none" stroke={cor} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Contador grande. Dois modos:
 *  - `valores` + `tempos`: troca de rótulo rolando de baixo pra cima com overshoot ("DIA 1 → DIA 2 → DIA 3").
 *  - `de`→`ate` entre `t0` e `t1`: odômetro de verdade (cada dígito rola), tremendo enquanto corre, pop no fim
 *    ("pH 7,0 → 1,5"). `casas` decimais com vírgula. `corFim` = cor ao chegar. */
export const Contador: React.FC<{
  a: number; x: number; y: number; tam?: number; cor?: string; corFim?: string;
  valores?: string[]; tempos?: number[]; de?: number; ate?: number; t0?: number; t1?: number; casas?: number; prefixo?: string; sufixo?: string; t?: number;
}> = ({ a, x, y, tam = 160, cor = C.branco, corFim, valores, tempos, de = 0, ate = 0, t0 = 0, t1 = 1, casas = 0, prefixo = "", sufixo = "", t = -99 }) => {
  const id = useUid("cnt");
  if (a < t) return null;
  const ent = mola(a, t, 14, 7);
  const entS = t > -90 ? ent : 1;
  if (valores && tempos) {
    let i = 0;
    for (let j = 0; j < tempos.length; j++) if (a >= tempos[j]) i = j;
    const tc = tempos[i], p = c01((a - tc) / 0.28), m = i > 0 ? mola(a, tc, 15, 7.5) : 1;
    const H = tam * 1.25;
    const w = Math.max(...valores.map((v) => largTexto(v, "lon"))) * tam + tam;
    const [tx, ty] = tremor(a, tempos.slice(1), tam * 0.06, 0.3);
    const bump = i > 0 ? 1 + 0.15 * Math.exp(-8 * (a - tc)) * Math.sin(c01((a - tc) / 0.2) * Math.PI) : 1;
    return (
      <g transform={`translate(${n1(x + tx)} ${n1(y + ty)}) scale(${n1(entS * bump * 1000) / 1000})`}>
        <clipPath id={id}><rect x={-w / 2 - 40} y={-H * 0.92} width={w + 80} height={H * 1.25} /></clipPath>
        <g clipPath={`url(#${id})`}>
          {i > 0 && p < 1 && <g transform={`translate(0 ${n1(-H * saida(p))})`} opacity={1 - p}><TextoGrosso tam={tam} cor={cor}>{valores[i - 1]}</TextoGrosso></g>}
          <g transform={`translate(0 ${n1(H * (1 - m))})`}><TextoGrosso tam={tam} cor={i === valores.length - 1 && corFim ? corFim : cor}>{valores[i]}</TextoGrosso></g>
        </g>
      </g>
    );
  }
  // odômetro
  const p = c01((a - t0) / (t1 - t0));
  const pe = p < 1 ? 1 - Math.pow(1 - p, 2.2) : 1;
  const v = lerp(de, ate, pe);
  const esc = Math.pow(10, casas);
  const vi = Math.abs(v) * esc;
  const nInt = Math.max(1, String(Math.floor(Math.max(Math.abs(de), Math.abs(ate)))).length);
  const nSlots = nInt + casas;
  const dw = tam * 0.6, cw = tam * 0.28;
  const totalW = nSlots * dw + (casas ? cw : 0);
  const corrida = p > 0 && p < 1;
  const tr: Pt = corrida ? [Math.sin(a * 90) * tam * 0.03, Math.cos(a * 77) * tam * 0.03] : tremor(a, [t1], tam * 0.08, 0.35);
  const pop = 1 + (a > t1 ? 0.25 * Math.exp(-7 * (a - t1)) * Math.sin(c01((a - t1) / 0.18) * Math.PI) : 0);
  const corAt = corFim ? mistura(cor, corFim, p) : cor;
  const H = tam * 1.1;
  let xx = -totalW / 2;
  const slots: React.ReactNode[] = [];
  for (let k = nSlots - 1; k >= 0; k--) {
    if (casas && k === casas - 1) {
      slots.push(<g key="v" transform={`translate(${n1(xx + cw / 2)} 0)`}><TextoGrosso tam={tam} cor={corAt}>,</TextoGrosso></g>);
      xx += cw;
    }
    const unid = Math.pow(10, k);
    const base = Math.floor(vi / unid) % 10;
    const resto = vi % unid;
    const rola = k === 0 ? vi % 1 : c01(resto - (unid - 1));
    const pos = base + rola;
    const d0 = Math.floor(pos) % 10, fr = pos - Math.floor(pos);
    const oculto = k >= casas + 1 && vi < unid * (1 - 1e-9) && k !== casas;
    if (!oculto) {
      slots.push(
        <g key={k} transform={`translate(${n1(xx + dw / 2)} 0)`}>
          <g clipPath={`url(#${id})`}>
            <g transform={`translate(0 ${n1(-fr * H)})`}>
              <TextoGrosso tam={tam} cor={corAt} sombra={0.06}>{String(d0)}</TextoGrosso>
              {fr > 0.001 && <g transform={`translate(0 ${n1(H)})`}><TextoGrosso tam={tam} cor={corAt} sombra={0.06}>{String((d0 + 1) % 10)}</TextoGrosso></g>}
            </g>
          </g>
        </g>,
      );
    }
    xx += dw;
  }
  return (
    <g transform={`translate(${n1(x + tr[0])} ${n1(y + tr[1])}) scale(${n1(entS * pop * 1000) / 1000})`}>
      <clipPath id={id}><rect x={-dw * 0.75} y={-tam * 0.79} width={dw * 1.5} height={tam * 1.0} /></clipPath>
      {prefixo && <g transform={`translate(${n1(-totalW / 2 - tam * 0.12)} 0)`}><TextoGrosso tam={tam * 0.62} cor={corAt} anchor="end">{prefixo}</TextoGrosso></g>}
      {slots}
      {sufixo && <g transform={`translate(${n1(totalW / 2 + tam * 0.1)} 0)`}><TextoGrosso tam={tam * 0.5} cor={corAt} anchor="start">{sufixo}</TextoGrosso></g>}
    </g>
  );
};

/* ================================================================== LEGENDA */
const pesoPalavra = (w: string) => Math.max(2, w.length) + (/[.,:!?…]$/.test(w) ? 2 : 0);
/** quebra uma fala em blocos de 2–4 palavras (pontuação fecha bloco; nunca deixa 1 palavra sozinha no fim) */
export const blocosFala = (ws: string[], maxCh = 20) => {
  const bl: number[][] = [];
  let cur: number[] = [], ch = 0;
  ws.forEach((w, i) => {
    if (cur.length && (cur.length >= 4 || ch + w.length > maxCh)) { bl.push(cur); cur = []; ch = 0; }
    cur.push(i); ch += w.length + 1;
    if (/[.,:!?…]$/.test(w) && cur.length >= 2 && i < ws.length - 1) { bl.push(cur); cur = []; ch = 0; }
  });
  if (cur.length) bl.push(cur);
  for (let j = bl.length - 1; j > 0; j--) {
    if (bl[j].length === 1) {
      const ant = bl[j - 1], txt = [...ant, ...bl[j]].map((i) => ws[i]).join(" ");
      if (ant.length < 4 && txt.length <= maxCh + 6) { bl[j - 1] = [...ant, ...bl[j]]; bl.splice(j, 1); }
      else if (ant.length >= 3) { bl[j] = [ant[ant.length - 1], ...bl[j]]; bl[j - 1] = ant.slice(0, -1); }
    }
  }
  return bl;
};

/** Legenda-guia viral: blocos de 2–4 palavras, Montserrat 800 branca com contorno grosso e sombra dura;
 *  a palavra "falada" (tempo ∝ nº de letras, igual a `palavra()` do roteiro) cresce e fica amarela;
 *  `destaque` em verde-ácido. Cada bloco entra com pop curtinho. Centro em y≈900, máx. ~1300 px. */
export const Legenda: React.FC<{ a: number; falas?: Fala[]; y?: number; x?: number; tam?: number; maxLarg?: number; segura?: number }> = ({
  a, falas = FALAS, y = 900, x = 960, tam = 66, maxLarg = 1300, segura = 0.35,
}) => {
  const f = falas.find((q) => a >= q.de - 0.02 && a <= q.ate + segura);
  if (!f) return null;
  const ws = f.texto.split(/\s+/);
  const pesos = ws.map(pesoPalavra), tot = pesos.reduce((s, v) => s + v, 0);
  const ini: number[] = [];
  let acc = 0;
  for (const p of pesos) { ini.push(f.de + ((f.ate - f.de) * acc) / tot); acc += p; }
  let ativa = 0;
  for (let i = 0; i < ws.length; i++) if (a >= ini[i]) ativa = i;
  const blocos = blocosFala(ws);
  const bi = blocos.findIndex((b) => b.includes(ativa));
  const bloco = blocos[Math.max(0, bi)];
  const tb = ini[bloco[0]];
  const dest = (f.destaque ?? []).map(normP);
  const fim = a > f.ate ? c01((a - f.ate) / segura) : 0;
  const pop = mola(a, tb, 20, 11);
  const esc = lerp(0.72, 1, pop) * (1 - 0.15 * entrada(fim));
  const tamDe = (i: number) => {
    let g = 0;
    if (fim === 0 && i === ativa) g = mola(a, ini[i], 22, 10);
    else if (fim === 0 && i === ativa - 1) g = 1 - c01((a - ini[ativa]) / 0.08);
    return tam * (1 + 0.2 * g);
  };
  const largEst = bloco.reduce((s, i) => s + largTexto(ws[i], "mon") * tamDe(i), 0) + (bloco.length - 1) * tam * 0.28;
  const fit = Math.min(1, maxLarg / largEst);
  const tsp = (sombra: boolean) => bloco.map((i, j) => {
    const ehDest = dest.includes(normP(ws[i]));
    const cor = sombra ? undefined : i === ativa && fim === 0 ? (ehDest ? C.acido : C.amarelo) : ehDest ? C.acido : undefined;
    return <tspan key={i} fill={cor} fontSize={n1(tamDe(i))} dx={j ? n1(tam * 0.26) : 0}>{ws[i]}</tspan>;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${n1(esc * fit * 1000) / 1000})`} opacity={1 - fim}>
      <text x={tam * 0.05} y={tam * 0.36 + tam * 0.1} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={tam} fill={C.linha} stroke={C.linha} strokeWidth={tam * 0.26} strokeLinejoin="round">{tsp(true)}</text>
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={tam} fill={C.branco} stroke={C.linha} strokeWidth={tam * 0.26} strokeLinejoin="round" paintOrder="stroke">{tsp(false)}</text>
    </g>
  );
};

/* exportados auxiliares de texto (folhas usam) */
export { TextoGrosso };
