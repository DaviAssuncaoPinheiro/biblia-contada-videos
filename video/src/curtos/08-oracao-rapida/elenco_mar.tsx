// Curto 08 — ELENCO DO MAR (Mt 14:22-33): mar em tempestade de noite, Pedro afundando, Jesus sobre as águas, as mãos,
// o barco dos discípulos, a PLACA das 3 palavras e o cronômetro. Visual v2: linha única #3b2416, cor chapada, cabeça grande.
// API completa em episodios/curto-08-oracao-rapida/elenco_api.md. Folha de verificação: dev/folhaMar.tsx (FolhaMar).
// Precisa de <TintaDefs/> + <Defs2/> no svg raiz (a Montagem já põe).
//
// Coordenadas: MarTempestade e MaosClose em coordenadas de TELA 1080×1920 (com sangria pra câmera: x −360..1440, y −400..2300).
// Personagens e objetos: coordenadas LOCAIS (origem indicada em cada peça), o módulo posiciona com translate/scale.
// As peças JÁ TRAZEM filter="url(#t2)" (tremor de tinta) onde precisa: não embrulhe de novo.
// Ids de SVG começam com "mr" (ou com o `id` que você passar).
import React from "react";
import { Pt, laPath, manga } from "../../estilo/v2/base";
import { Massa } from "../../estilo/v2/cenario2";
import { Pessoa2, PEDRO2, JESUS2, PELE } from "../../estilo/v2/pessoa2";
import type { ExprP2 } from "../../estilo/v2/pessoa2";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, q: Pt, t: number): Pt => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
const seg = (k: number, a: number, b: number) => c01((k - a) / (b - a));
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const io = (t: number) => { const x = c01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const sino = (t: number) => Math.sin(Math.PI * c01(t));
const fr = (v: number) => v - Math.floor(v);
const rad = (d: number) => (d * Math.PI) / 180;
/** hash determinístico 0..1 */
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const st = (sw = SW, ln: string = L) => ({ stroke: ln, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
/** volta com overshoot (pop) */
const back = (t: number) => { const k = 2.2, u = c01(t) - 1; return 1 + (k + 1) * u * u * u + k * u * u; };
const estrela4 = (R: number) =>
  `M0 ${f1(-R)} Q${f1(R * 0.18)} ${f1(-R * 0.18)} ${f1(R)} 0 Q${f1(R * 0.18)} ${f1(R * 0.18)} 0 ${f1(R)} Q${f1(-R * 0.18)} ${f1(R * 0.18)} ${f1(-R)} 0 Q${f1(-R * 0.18)} ${f1(-R * 0.18)} 0 ${f1(-R)} Z`;
const GOTA = "M0 -9 q8 12 0 18 q-8 -6 0 -18 z";

export const MAR_COR = {
  espuma: "#f3ead6", espumaS: "#d9d6d4", chuva: "#d4e2f6", gota: "#cfe6f5", ouro: "#f2c14e", ouroL: "#fff1b8", ouroE: "#c99538",
  raio: "#fff3a6", clarao: "#cfe0ff", boca: "#7a3327", lingua: "#e98c7c",
} as const;

// ================================================================== PALETAS (tempestade ↔ calma)
const NOITE = {
  ceu: ["#121733", "#262955", "#4a4877"], nuvem: ["#58557f", "#423f6a", "#2e2b50", "#221f3e"], nuvemL: ["#706d98", "#5a5786", "#43406a", "#353158"],
  mar: ["#4a6590", "#3a557f", "#2d466e", "#243b60", "#1d3154", "#182a4a"], face: "#7fa0c8", linhaLonge: "#5d5170",
};
const CALMA = {
  ceu: ["#6a86b8", "#d8a9b8", "#fbd5a2"], nuvem: ["#f3d6cf", "#e5c0c4", "#c9a7bd", "#a993b2"], nuvemL: ["#fff0e4", "#f7dcd8", "#e3c6d2", "#c8b3c9"],
  mar: ["#a9c3d6", "#93b3cc", "#7fa2c2", "#6e93b6", "#6186aa", "#567b9e"], face: "#cfe2ee", linhaLonge: "#8a6c58",
};
const pal = (calma: number) => ({
  ceu: NOITE.ceu.map((c, i) => cor(c, CALMA.ceu[i], calma)),
  nuvem: NOITE.nuvem.map((c, i) => cor(c, CALMA.nuvem[i], calma)),
  nuvemL: NOITE.nuvemL.map((c, i) => cor(c, CALMA.nuvemL[i], calma)),
  mar: NOITE.mar.map((c, i) => cor(c, CALMA.mar[i], calma)),
  face: cor(NOITE.face, CALMA.face, calma),
  linhaLonge: cor(NOITE.linhaLonge, CALMA.linhaLonge, calma),
});

// ================================================================== ONDAS
type Banda = { base: number; A: number; lam: number; v: number; ph: number; cor: string; espuma: number; lw: number; linha?: string; face?: string };
/** superfície de uma banda de ondas: cristas pontudas (vento da direita, ondas andam pra esquerda) */
const ondaY = (x: number, b: Banda, a: number) => {
  const u = ((x + b.v * a) / b.lam) * Math.PI + b.ph;
  const env = 0.72 + 0.28 * Math.sin((x + b.v * a * 0.6) / (b.lam * 2.3) + b.ph * 1.7);
  const pico = Math.pow(1 - Math.abs(Math.sin(u)), 1.5);
  const liso = 0.5 + 0.5 * Math.cos(2 * u);
  return b.base - b.A * env * (0.62 * pico + 0.38 * liso);
};
const X0 = -380, X1 = 1460, FUNDO = 2320;

const BandaMar: React.FC<{ b: Banda; a: number; x0?: number; x1?: number; fundo?: number }> = ({ b, a, x0 = X0, x1 = X1, fundo = FUNDO }) => {
  const passo = Math.max(6, Math.min(14, b.lam / 22));
  const pts: string[] = [];
  for (let x = x0; x <= x1 + 0.1; x += passo) pts.push(`${f1(x)} ${f1(ondaY(x, b, a))}`);
  const sup = `M${pts.join(" L")}`;
  // cristas
  const n0 = Math.floor((x0 + b.v * a) / b.lam - b.ph / Math.PI) - 1, n1 = Math.ceil((x1 + b.v * a) / b.lam - b.ph / Math.PI) + 1;
  const cristas: number[] = [];
  for (let n = n0; n <= n1; n++) cristas.push((n + b.ph / Math.PI) * b.lam - b.v * a);
  const caps: string[] = [];
  const pingos: [number, number, number][] = [];
  const faces: string[] = [];
  const brilhos: string[] = [];
  if (b.espuma > 0.25) {
    cristas.forEach((xc, k) => {
      if (xc < x0 - b.lam || xc > x1 + b.lam) return;
      const yc = ondaY(xc, b, a);
      const w = b.lam * (0.16 + 0.05 * hs(k, 2)) * (0.6 + 0.4 * b.espuma);
      const h = (b.A * 0.2 + 4) * (0.5 + 0.5 * b.espuma);
      const n = 6, xa = xc - w * 1.15;
      const xsC = Array.from({ length: n + 1 }, (_, j) => xa + (2 * w * j) / n);
      const topo = xsC.map((x) => `${f1(x)} ${f1(ondaY(x, b, a) - 1.5)}`);
      let d = `M${topo.join(" L")}`;
      const fundoC = xsC.map((x, j) => { const t = (j / n) * 2 - 1; return [x, ondaY(x, b, a) + h * (1 - t * t) * (0.8 + 0.35 * hs(k * 9 + j, 4))] as Pt; }).reverse();
      fundoC.forEach((p, j) => {
        if (j === 0) { d += ` L${f1(p[0])} ${f1(p[1])}`; return; }
        const q = fundoC[j - 1];
        d += ` Q${f1((p[0] + q[0]) / 2)} ${f1(Math.max(p[1], q[1]) + h * 0.45)} ${f1(p[0])} ${f1(p[1])}`;
      });
      caps.push(d + " Z");
      if (b.A > 40) [0, 1].forEach((j) => pingos.push([xc - w * (0.2 + j * 0.45), yc - b.A * (0.14 + 0.1 * j), (b.A * 0.045 + 3) * b.espuma]));
      if (b.A > 24) {
        const fx = xc - w * 0.9, fy = yc + b.A * 0.42;
        faces.push(`M${f1(fx)} ${f1(fy)} q${f1(-b.lam * 0.12)} ${f1(b.A * 0.28)} ${f1(-b.lam * 0.3)} ${f1(b.A * 0.36)}`);
      }
    });
  } else {
    // mar calmo: risquinhos de onda claros
    cristas.forEach((xc, k) => {
      const x = xc + (hs(k, 5) - 0.5) * b.lam * 0.5, y = ondaY(xc, b, a) + 10 + b.lam * 0.05 * hs(k, 6), s2 = b.lam / 300;
      brilhos.push(`M${f1(x - 30 * s2)} ${f1(y)} q${f1(10 * s2)} ${f1(-8 * s2)} ${f1(20 * s2)} 0 q${f1(10 * s2)} ${f1(8 * s2)} ${f1(20 * s2)} 0 q${f1(10 * s2)} ${f1(-8 * s2)} ${f1(20 * s2)} 0`);
    });
  }
  return (
    <g>
      <path d={`${sup} L${x1} ${fundo} L${x0} ${fundo} Z`} fill={b.cor} />
      {faces.length > 0 && <path d={faces.join(" ")} fill="none" stroke={b.face ?? "#8fb0d6"} strokeWidth={b.lw * 0.8} strokeLinecap="round" opacity={0.45} />}
      <path d={sup} fill="none" {...st(b.lw, b.linha ?? L)} />
      {caps.length > 0 && <path d={caps.join(" ")} fill={MAR_COR.espuma} {...st(b.lw * 0.8, b.linha ?? L)} />}
      {pingos.map(([x, y, r], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={MAR_COR.espuma} stroke={b.linha ?? L} strokeWidth={b.lw * 0.6} />)}
      {brilhos.length > 0 && <path d={brilhos.join(" ")} fill="none" stroke="#fffaf0" strokeWidth={b.lw * 0.8} strokeLinecap="round" opacity={0.8} />}
    </g>
  );
};

/** chuva diagonal (cai pra baixo-esquerda). y0..y1 = faixa coberta (tela). */
const Chuva: React.FC<{ a: number; n: number; comp: number; lw: number; op: number; vel: number; seed: number; y0?: number; y1?: number; corC?: string }> = ({ a, n, comp, lw, op, vel, seed, y0 = -400, y1 = 2300, corC = MAR_COR.chuva }) => {
  if (n < 1 || op < 0.01) return null;
  const H = y1 - y0;
  let d = "";
  for (let i = 0; i < n; i++) {
    const t = fr(hs(i, seed) + (a * vel) / H);
    const y = y0 + t * H, x = -200 + hs(i, seed + 1) * 1900 - 0.32 * t * H;
    const c = comp * (0.7 + 0.6 * hs(i, seed + 2));
    d += `M${f1(x)} ${f1(y)} l${f1(-0.32 * c)} ${f1(c)} `;
  }
  return <path d={d} stroke={corC} strokeWidth={lw} strokeLinecap="round" opacity={op} fill="none" />;
};

// ================================================================== RAIO
/** Raio em zigue-zague (amarelo-branco) do ponto (x, y0) até (x+desvio, y1), em coordenadas de quem chama. k 0..1 = intensidade. */
export const RaioCeu: React.FC<{ k?: number; x?: number; y0?: number; y1?: number; desvio?: number; larg?: number; seed?: number; galhos?: boolean; id?: string }> = ({
  k = 1, x = 0, y0 = 0, y1 = 600, desvio = -60, larg = 20, seed = 3, galhos = true, id = "mrRaio",
}) => {
  if (k <= 0.01) return null;
  const n = 7;
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const j = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * (26 + 30 * hs(i, seed));
    return [x + desvio * t + j, mix(y0, y1, t) + (i > 0 && i < n ? (hs(i, seed + 4) - 0.5) * 30 : 0)];
  });
  const d = `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")}`;
  const gs: string[] = [];
  if (galhos) [2, 4].forEach((i, g) => {
    const p = pts[i], s = g ? 1 : -1, h = (y1 - y0) / n;
    gs.push(`M${f1(p[0])} ${f1(p[1])} L${f1(p[0] + s * 50)} ${f1(p[1] + h * 0.5)} L${f1(p[0] + s * 34)} ${f1(p[1] + h * 0.8)} L${f1(p[0] + s * 76)} ${f1(p[1] + h * 1.3)}`);
  });
  const dg = gs.join(" ");
  return (
    <g opacity={c01(k * 1.3)}>
      <Glow id={`${id}g`} cx={x + desvio * 0.5} cy={mix(y0, y1, 0.5)} rx={340} ry={(y1 - y0) * 0.75} cor={MAR_COR.clarao} op={0.55 * k} miolo={0.25} />
      <g filter="url(#t2)" fill="none" strokeLinejoin="miter" strokeLinecap="round">
        <path d={dg} stroke={L} strokeWidth={larg * 0.5 + 8} />
        <path d={d} stroke={L} strokeWidth={larg + 9} />
        <path d={dg} stroke={MAR_COR.raio} strokeWidth={larg * 0.5} />
        <path d={d} stroke={MAR_COR.raio} strokeWidth={larg} />
        <path d={d} stroke="#ffffff" strokeWidth={larg * 0.38} />
      </g>
    </g>
  );
};

// ================================================================== MAR EM TEMPESTADE
export type MarTempestadeProps = {
  a: number;
  /** 0 = tempestade de noite … 1 = mar calmo amanhecendo */
  calma?: number;
  /** 0..1 intensidade do relâmpago (raio + clarão no céu + reflexo no mar) */
  raio?: number;
  /** "fundo" = céu, nuvens, raio, mar até o fundo, chuva de trás · "frente" = onda(s) da frente + chuva grossa + borrifo · "chuva" = só a chuva da frente */
  parte?: "fundo" | "frente" | "tudo" | "chuva";
  id?: string;
  /** y do horizonte na tela (padrão 860; close do quadro 0 = 960) */
  horizonte?: number;
  /** y da base da onda da frente (padrão 1640). As cristas sobem até ≈ frente − 150. */
  frente?: number;
  /** 0..1 a onda da frente cresce e sobe ~280 px (onda grande que passa na frente) */
  onda?: number;
  /** multiplicador da chuva (padrão 1; já some sozinha com calma) */
  chuva?: number;
  /** x do raio na tela (padrão 230) e y onde ele começa (padrão horizonte − 560) */
  raioX?: number; raioY?: number;
};

export const MarTempestade: React.FC<MarTempestadeProps> = ({
  a, calma = 0, raio = 0, parte = "tudo", id = "mrMar", horizonte = 860, frente = 1640, onda = 0, chuva = 1, raioX = 230, raioY,
}) => {
  const P = pal(calma);
  const H = horizonte, dyC = H - 860;
  const forte = 1 - 0.85 * c01(calma);
  const ch = chuva * (1 - c01(calma * 1.4));
  const ry0 = raioY ?? H - 560;
  const fundo = () => {
    const bandas: Banda[] = [
      { base: H + 6, A: 10 * forte + 2, lam: 120, v: 40, ph: 0.3, cor: P.mar[0], espuma: 0.6 * forte, lw: 2.6, linha: P.linhaLonge, face: P.face },
      { base: H + 70, A: 22 * forte + 3, lam: 200, v: 70, ph: 1.2, cor: P.mar[1], espuma: 0.8 * forte, lw: 3, face: P.face },
      { base: H + 190, A: 44 * forte + 4, lam: 320, v: 110, ph: 2.1, cor: P.mar[2], espuma: forte, lw: 3.6, face: P.face },
      { base: H + 380, A: 70 * forte + 5, lam: 460, v: 150, ph: 0.6, cor: P.mar[3], espuma: forte, lw: 4, face: P.face },
      { base: H + 640, A: 96 * forte + 6, lam: 600, v: 190, ph: 1.7, cor: P.mar[4], espuma: forte, lw: 4.5, face: P.face },
    ];
    const nuvens: { c: [number, number, number, number]; n: number; camada: number }[] = [
      { c: [-80, 650, 280, 92], n: 13, camada: 0 }, { c: [330, 672, 250, 82], n: 12, camada: 0 }, { c: [720, 640, 290, 96], n: 13, camada: 0 }, { c: [1130, 660, 270, 88], n: 12, camada: 0 },
      { c: [80, 480, 330, 130], n: 14, camada: 1 }, { c: [580, 450, 350, 140], n: 15, camada: 1 }, { c: [1060, 490, 330, 128], n: 14, camada: 1 },
      { c: [-160, 250, 360, 170], n: 14, camada: 2 }, { c: [300, 220, 380, 175], n: 15, camada: 2 }, { c: [780, 240, 380, 180], n: 15, camada: 2 }, { c: [1230, 260, 330, 175], n: 14, camada: 2 },
      { c: [-60, 20, 420, 200], n: 15, camada: 3 }, { c: [520, -10, 460, 210], n: 16, camada: 3 }, { c: [1120, 30, 420, 200], n: 15, camada: 3 },
    ];
    const abre = c01(calma);
    return (
      <g>
        <defs>
          <linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={P.ceu[0]} /><stop offset="0.6" stopColor={P.ceu[1]} /><stop offset="1" stopColor={P.ceu[2]} />
          </linearGradient>
        </defs>
        <rect x={X0 - 40} y={-420} width={X1 - X0 + 80} height={H + 440} fill={`url(#${id}ceu)`} />
        {calma > 0.02 && <Glow id={`${id}sol`} cx={640} cy={H} rx={700} ry={360} cor="#fff0c4" op={0.75 * calma} miolo={0.3} />}
        {/* nuvens pesadas em camadas (longe = clara e fina, perto = escura e cheia) */}
        <g filter="url(#t2)">
          {nuvens.map(({ c: [cx, cy, rx, ry], n, camada }, i) => {
            const dx = Math.sin(a * 0.25 + i) * 14 + a * (6 + camada * 4) * (1 - abre) + (cx - 540) * 0.5 * abre;
            const yy = cy + dyC * (camada === 3 ? 0.2 : camada === 2 ? 0.5 : 1) - abre * 120 * (camada / 3);
            const lw = camada === 0 ? 2.6 : camada === 1 ? 3.2 : 4;
            const linha = camada === 0 ? P.linhaLonge : L;
            return (
              <g key={i} opacity={1 - abre * (camada >= 2 ? 0.75 : 0.35)}>
                <path d={laPath(cx + dx, yy, rx, ry, n, 40 + i, 0.3)} fill={P.nuvem[camada]} {...st(lw, linha)} />
                <path d={laPath(cx + dx - rx * 0.08, yy - ry * 0.3, rx * 0.72, ry * 0.5, Math.max(7, n - 5), 70 + i, 0.3)} fill={P.nuvemL[camada]} opacity={0.55} />
              </g>
            );
          })}
          {/* rajadas de vento (riscos) */}
          {forte > 0.4 && (
            <path d={[0, 1, 2].map((i) => {
              const x = fr(0.2 + i * 0.37 - a * 0.18) * 1500 - 200, y = H - 300 + i * 70;
              return `M${f1(x)} ${f1(y)} q-60 -18 -120 0 q-40 12 -70 -6`;
            }).join(" ")} fill="none" stroke={P.nuvemL[1]} strokeWidth={3.4} strokeLinecap="round" opacity={0.5 * forte} />
          )}
        </g>
        {/* clarão do raio no céu (sem estourar a tela) */}
        {raio > 0.01 && (
          <g>
            <rect x={X0 - 40} y={-420} width={X1 - X0 + 80} height={H + 440} fill={MAR_COR.clarao} opacity={0.42 * raio} style={{ mixBlendMode: "screen" }} />
            <RaioCeu k={raio} x={raioX} y0={ry0} y1={H - 6} id={`${id}r`} />
          </g>
        )}
        {/* mar em camadas */}
        <g filter="url(#t2)">
          {bandas.map((b, i) => <BandaMar key={i} b={b} a={a} />)}
        </g>
        {raio > 0.01 && (
          <g>
            <Glow id={`${id}rf`} cx={raioX - 30} cy={H + 60} rx={300} ry={90} cor={MAR_COR.clarao} op={0.6 * raio} />
            <rect x={X0 - 40} y={H} width={X1 - X0 + 80} height={FUNDO - H} fill={MAR_COR.clarao} opacity={0.1 * raio} style={{ mixBlendMode: "screen" }} />
          </g>
        )}
        <Chuva a={a} n={Math.round(110 * ch)} comp={70} lw={3} op={0.4} vel={1500} seed={11} />
      </g>
    );
  };
  const chuvaFrente = <Chuva a={a} n={Math.round(56 * ch)} comp={120} lw={5} op={0.55} vel={2300} seed={23} />;
  const frenteEl = () => {
    const oo = c01(onda);
    const base = frente - 280 * io(oo) + Math.sin(a * 1.4) * 26 * forte;
    const b: Banda = { base, A: 120 * forte + 8 + 90 * oo, lam: 560 + 120 * oo, v: 260, ph: 0.9, cor: cor("#21375f", "#5f86ab", calma), espuma: 0.5 + 0.5 * forte, lw: 5, face: P.face };
    const b2: Banda = { base: base + 200, A: 70 * forte + 6, lam: 420, v: 320, ph: 2.4, cor: cor("#1a2c4f", "#557a9e", calma), espuma: forte, lw: 5, face: P.face };
    // borrifo das cristas da frente
    const spray = Array.from({ length: 14 }, (_, i) => {
      const t = fr(a * 1.1 + hs(i, 5));
      const x0 = hs(i, 6) * 1300 - 110;
      const y0 = ondaY(x0, b, a);
      return { x: x0 - 140 * t, y: y0 - 120 * t * (1 - t) * (1 + hs(i, 7)) - 10, r: (5 + 6 * hs(i, 8)) * (1 - t * 0.6), op: (1 - t) * forte };
    });
    return (
      <g>
        <g filter="url(#t2)">
          <BandaMar b={b} a={a} />
          <BandaMar b={b2} a={a} />
        </g>
        {spray.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={MAR_COR.espuma} stroke={L} strokeWidth={2.6} opacity={s.op} />)}
      </g>
    );
  };
  return (
    <g>
      {(parte === "fundo" || parte === "tudo") && fundo()}
      {(parte === "frente" || parte === "tudo") && frenteEl()}
      {(parte === "frente" || parte === "tudo" || parte === "chuva") && chuvaFrente}
    </g>
  );
};

// ================================================================== PEDAÇOS DE ÁGUA
/** Respingo radial (gotas saindo do centro + anel). Origem = centro. k 0 → 1 = estoura e assenta (some em k 1). */
export const Respingo: React.FC<{ k: number; r?: number; n?: number; seed?: number; cor?: string; lw?: number; anel?: boolean }> = ({ k, r = 160, n = 14, seed = 1, cor: cr = MAR_COR.gota, lw = 3.4, anel = true }) => {
  if (k <= 0.001 || k >= 0.999) return null;
  const e = eo(k), op = 1 - Math.pow(c01(k), 2.2);
  return (
    <g opacity={op}>
      {anel && <ellipse rx={r * 0.95 * e} ry={r * 0.32 * e} fill="none" stroke={MAR_COR.espuma} strokeWidth={lw * 2.2 * (1 - k)} />}
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * 360 + (hs(i, seed) - 0.5) * 22;
        const dist = r * (0.25 + 0.85 * e) * (0.7 + 0.5 * hs(i, seed + 1));
        const sz = (1.1 + 0.9 * hs(i, seed + 2)) * (1.4 - 0.7 * k);
        return (
          <g key={i} transform={`rotate(${f1(ang)}) translate(${f1(dist)} 0) rotate(90) scale(${f1(sz)})`}>
            <path d={GOTA} fill={cr} stroke={L} strokeWidth={lw / sz} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

/** Ondas de som douradas (grito/oração) saindo da origem na direção `dir` (graus; −90 = pra cima). k 0..1 = força. */
export const OndaSom: React.FC<{ a: number; k?: number; dir?: number; abre?: number; alcance?: number; n?: number; cor?: string; lw?: number }> = ({
  a, k = 1, dir = -90, abre = 40, alcance = 260, n = 3, cor: cr = MAR_COR.ouro, lw = 4,
}) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`rotate(${dir})`} fill="none" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const t = fr(a * 1.8 + i / n);
        const r = 30 + t * alcance, h = rad(abre * (0.7 + 0.3 * t));
        const d = `M${f1(r * Math.cos(-h))} ${f1(r * Math.sin(-h))} A${f1(r)} ${f1(r)} 0 0 1 ${f1(r * Math.cos(h))} ${f1(r * Math.sin(h))}`;
        const op = k * sino(t) * 1.1;
        return (
          <g key={i} opacity={c01(op)}>
            <path d={d} stroke={L} strokeWidth={lw * 3.4} />
            <path d={d} stroke={cr} strokeWidth={lw * 1.8} />
          </g>
        );
      })}
    </g>
  );
};

/** Gota d'água solta. Origem = centro. */
export const GotaMar: React.FC<{ s?: number; lw?: number; op?: number }> = ({ s = 1, lw = 2.6, op = 1 }) => (
  <path d={GOTA} transform={`scale(${s})`} fill={MAR_COR.gota} stroke={L} strokeWidth={lw / s} strokeLinejoin="round" opacity={op} />
);

/** anel de espuma (lóbulos) em volta de um corpo na linha d'água: x0..x1, y(x) */
const AnelEspuma: React.FC<{ x0: number; x1: number; y: (x: number) => number; r?: number; seed?: number; lw?: number; a: number }> = ({ x0, x1, y, r = 9, seed = 1, lw = 3, a }) => {
  const n = Math.max(3, Math.round((x1 - x0) / (r * 1.3)));
  const cs: [number, number, number][] = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    const rr = r * (0.75 + 0.45 * hs(i, seed)) * (1 - 0.35 * Math.pow(Math.abs((i / n) * 2 - 1), 2)) * (0.9 + 0.12 * Math.sin(a * 6 + i));
    return [x, y(x) + rr * 0.15, rr];
  });
  return <Massa cs={cs} fill={MAR_COR.espuma} sw={lw} />;
};

// ================================================================== MÃOS
/** Mão aberta (estilo v2). Origem = punho; os dedos apontam pra +x. `lado` 1 = polegar em +y. `abre` 0 = dedos juntos … 1 = bem abertos. */
export const MaoAberta: React.FC<{ pele: string; lw?: number; abre?: number; lado?: number; molhada?: number; curva?: number }> = ({ pele, lw = 3, abre = 1, lado = 1, molhada = 0, curva = 0 }) => {
  const spread = [-34, -11, 11, 32].map((d) => d * (0.35 + 0.65 * abre));
  const comp = [21, 26, 25, 20].map((c) => c * (1 - 0.3 * curva));
  const W = 9.6;
  const dedos = spread.map((ang, i) => {
    const y0 = (i - 1.5) * 7.4 * lado;
    const s0: Pt = [26, y0];
    const aa = rad(ang * lado);
    const e: Pt = [s0[0] + comp[i] * Math.cos(aa), s0[1] + comp[i] * Math.sin(aa)];
    const m: Pt = [(s0[0] + e[0]) / 2 + curva * 6 * Math.sin(aa) * -1, (s0[1] + e[1]) / 2 + curva * 6];
    return { d: `M${f1(s0[0])} ${f1(s0[1])} Q${f1(m[0])} ${f1(m[1])} ${f1(e[0])} ${f1(e[1])}`, e };
  });
  const polegar = `M12 ${f1(lado * 9)} Q20 ${f1(lado * 22)} ${f1(26 + 4 * abre)} ${f1(lado * (24 + 6 * abre))}`;
  const ds = [...dedos.map((d) => d.d), polegar];
  return (
    <g>
      <g fill="none" stroke={L} strokeWidth={W + 2 * lw} strokeLinecap="round">{ds.map((d, i) => <path key={i} d={d} />)}</g>
      <ellipse cx={17} cy={0} rx={18 + lw} ry={16.5 + lw} fill={L} />
      <g fill="none" stroke={pele} strokeWidth={W} strokeLinecap="round">{ds.map((d, i) => <path key={i} d={d} />)}</g>
      <ellipse cx={17} cy={0} rx={18} ry={16.5} fill={pele} />
      <path d={`M7 ${f1(-lado * 4)} q9 ${f1(lado * 7)} 18 ${f1(lado * 4)} M10 ${f1(lado * 8)} q6 ${f1(-lado * 2)} 12 ${f1(-lado * 8)}`} fill="none" stroke={L} strokeWidth={lw * 0.6} strokeLinecap="round" opacity={0.35} />
      {molhada > 0.01 && (
        <g fill="#ffffff" opacity={0.75 * molhada}>
          {dedos.map((d, i) => <ellipse key={i} cx={d.e[0] - 6} cy={d.e[1] - 2.4} rx={3.2} ry={1.6} />)}
          <ellipse cx={22} cy={-7 * lado} rx={5} ry={2.2} />
        </g>
      )}
    </g>
  );
};

/** Braço de Jesus descendo (manga creme larga + mão aberta + luz dourada). Origem = punho; dedos pra +x; a manga vai até −comp. */
export const BracoJesus: React.FC<{ a?: number; abre?: number; brilho?: number; comp?: number; lw?: number; pele?: string; id?: string; lado?: number }> = ({
  a = 0, abre = 1, brilho = 1, comp = 260, lw = 2, pele = PELE.media, id = "mrBj", lado = -1,
}) => {
  const manga = `M${-comp} -17 C${-comp * 0.6} -18 -40 -20 -6 -25 C-2 -10 -2 10 -6 25 C-40 20 ${-comp * 0.6} 18 ${-comp} 17 Z`;
  return (
    <g>
      {brilho > 0.01 && (
        <g>
          <Glow id={`${id}g`} cx={24} cy={0} rx={150} ry={130} cor={MAR_COR.ouro} op={0.75 * brilho} miolo={0.3} />
          {[0, 1, 2, 3, 4].map((i) => {
            const ang = i * 72 + a * 30, t = 0.5 + 0.5 * Math.sin(a * 3 + i * 1.7);
            return <g key={i} transform={`rotate(${f1(ang)} 30 0) translate(${f1(30 + 70 + 18 * t)} 0) rotate(${f1(-ang)})`} opacity={brilho * (0.5 + 0.5 * t)}><path d={estrela4(5 + 4 * t)} fill={MAR_COR.ouroL} /></g>;
          })}
        </g>
      )}
      <g filter="url(#t2)">
        <rect x={-comp - 12} y={-64} width={comp + 120} height={128} fill="none" />
        <MaoAberta pele={pele} lw={lw} abre={abre} lado={lado} />
        <path d={manga} fill="#fffaf0" {...st(lw)} />
        <path d={`M${-comp * 0.8} -6 C${-comp * 0.5} -6 -80 -9 -30 -12 M${-comp * 0.7} 8 C${-comp * 0.4} 8 -90 10 -40 12`} fill="none" {...st(lw * 0.6)} opacity={0.35} />
        <ellipse cx={-4} cy={0} rx={5} ry={23} fill="#efe3c8" {...st(lw)} />
        <path d="M-15 -23 C-12 -8 -12 8 -15 23" fill="none" stroke={MAR_COR.ouro} strokeWidth={lw * 1.4} opacity={0.9} />
      </g>
    </g>
  );
};

// ================================================================== PEDRO NA ÁGUA (close do peito pra cima)
export type ExprPedro = "pavor" | "grita" | "alivio" | "sorri";
const P_TUN = PEDRO2.tunica as string, P_FAIXA = "#8a5631", P_CAB = PEDRO2.cabelo as string, P_PELE = PELE.morena;
const TUN = "M-28 -244 C-44 -242 -54 -234 -56 -220 C-56 -196 -50 -170 -48 -156 C-56 -108 -68 -62 -74 -28 C-44 -16 44 -16 74 -28 C68 -62 56 -108 48 -156 C50 -170 56 -196 56 -220 C54 -234 44 -242 28 -244 C16 -236 -16 -236 -28 -244 Z";
const ROSTO = "M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z";
const BARBA_MOLHADA = "M-53 -300 C-52 -287 -44 -277 -31 -277 C-19 -277 -10 -283 0 -279 C10 -283 19 -277 31 -277 C44 -277 52 -287 53 -300 C57 -272 46 -252 24 -244 L16 -232 L8 -242 L0 -229 L-8 -242 L-16 -232 L-24 -244 C-46 -252 -57 -272 -53 -300 Z";
/** cabelo curto molhado: mechas grudadas apontando pra baixo na testa */
const CABELO_MOLHADO = (() => {
  const fio: Pt[] = [[56, -298], [47, -326], [41, -303], [31, -330], [21, -309], [9, -334], [-1, -311], [-13, -333], [-23, -307], [-35, -328], [-45, -301], [-50, -320], [-56, -296]];
  let d = "M-56 -296 C-64 -348 -32 -366 0 -366 C32 -366 64 -348 56 -298";
  for (let i = 1; i < fio.length; i++) {
    const p = fio[i - 1], q = fio[i];
    d += ` Q${f1((p[0] + q[0]) / 2 + 2)} ${f1((p[1] + q[1]) / 2 + (q[1] > p[1] ? -4 : 4))} ${q[0]} ${q[1]}`;
  }
  return d + " Z";
})();

/** Pontos de referência do PedroNaAgua em coordenadas LOCAIS (mesma escala da Pessoa2: pés na origem, cabeça em y −298). */
export const PEDRO_AGUA = {
  rosto: [0, -298] as Pt, olhos: -300, boca: [0, -262] as Pt, topo: -366, queixo: -230,
  ombroD: [52, -224] as Pt, ombroE: [-52, -224] as Pt,
  /** y local da linha d'água: agua 0 = cintura (−150) … 1 = queixo (−246) */
  linhaAgua: (agua: number) => mix(-150, -246, c01(agua)),
  /** posição local da mão direita para `braco` 0..1 (0 = embaixo d'água junto do quadril, 1 = erguida acima da cabeça) */
  mao: (braco: number): Pt => {
    const k = io(braco), ang = rad(mix(77, -74, k)), len = mix(98, 168, k);
    return [52 + Math.cos(ang) * len, -224 + Math.sin(ang) * len];
  },
  /** mão erguida (braco 1) e a ponta dos dedos */
  maoErguida: [98, -385] as Pt, dedosErguida: [112, -440] as Pt,
  /** largura do corpo na linha d'água (±) */
  meiaLargura: 62,
} as const;

export type PedroNaAguaProps = {
  a: number;
  /** 0 = água na cintura … 1 = água no queixo */
  agua?: number;
  /** 0 = braço direito embaixo … 1 = erguido com a mão aberta pra fora da água */
  braco?: number;
  expr?: ExprPedro;
  /** 0..1 cabelo/barba pingando, roupa escura de molhada */
  molhado?: number;
  /** deslocamento das pupilas (px locais, ±4) — só em "pavor" */
  olhar?: Pt;
  id?: string;
  /** espessura do traço LOCAL (padrão 3 → ~10 px na escala 3,2 do close; use 4 em plano médio) */
  lw?: number;
  /** força a mão direita num ponto local (ex.: segurando a mão de Jesus) */
  alvo?: Pt;
  /** 0..1 balanço automático do corpo (padrão 1) */
  balanca?: number;
  /** risquinhos de susto em volta da cabeça (padrão: pavor/grita) */
  susto?: boolean;
};

export const PedroNaAgua: React.FC<PedroNaAguaProps> = ({
  a, agua = 0.3, braco = 1, expr = "pavor", molhado = 1, olhar = [0, 1], id = "mrPd", lw = 3, alvo, balanca = 1, susto,
}) => {
  const yw0 = PEDRO_AGUA.linhaAgua(agua);
  const yw = (x: number) => yw0 + 3.2 * Math.sin(x / 21 + a * 5.2) + 1.8 * Math.sin(x / 8.5 - a * 7.3);
  const bob = balanca * 4 * Math.sin(a * 2.3), rot = balanca * 1.8 * Math.sin(a * 1.7 + 0.6), incl = balanca * 3 * Math.sin(a * 1.3 + 2) + (expr === "grita" ? -4 : 0);
  const { ombroD, ombroE } = PEDRO_AGUA;
  const maoD = alvo ?? PEDRO_AGUA.mao(braco);
  const maoE: Pt = [-100 + 6 * Math.sin(a * 6.2), Math.min(-128, yw0 - 9) + 5 * Math.cos(a * 6.2)];
  const tun = cor(P_TUN, "#5f8a82", 0.45 * molhado);
  const cab = cor(P_CAB, "#3a2416", 0.4 * molhado);
  const sw = lw, dsw = lw * 0.65;
  const bracoD = manga(ombroD, maoD, 0.1, 1, 15, 19);
  const bracoE = manga(ombroE, maoE, 0.14, -1, 15, 19);
  const assusta = susto ?? (expr === "pavor" || expr === "grita");

  // ---------- rosto
  const olhos = (() => {
    if (expr === "pavor") return [-20, 20].map((x) => (
      <g key={x}>
        <ellipse cx={x} cy={-300} rx={10.5} ry={13} fill="#ffffff" stroke={L} strokeWidth={sw * 0.85} />
        <circle cx={x + olhar[0]} cy={-300 + olhar[1]} r={4.8} fill={L} />
        <circle cx={x + olhar[0] - 1.5} cy={-302 + olhar[1]} r={1.6} fill="#fff" />
      </g>
    ));
    if (expr === "grita") return [-1, 1].map((l) => <path key={l} d={`M${l * 30} -308 L${l * 14} -300 L${l * 30} -292`} fill="none" {...st(sw)} />);
    if (expr === "alivio") return [-1, 1].map((l) => <path key={l} d={`M${l * 12 - 8 * (l > 0 ? 0 : 2)} -300 q8 7 16 0`} fill="none" {...st(sw)} />);
    return [-1, 1].map((l) => <path key={l} d={`M${l * 20 - 8} -296 q8 -11 16 0`} fill="none" {...st(sw)} />);
  })();
  const sobr = (() => {
    if (expr === "sorri") return [-1, 1].map((l) => <path key={l} d={`M${l * 30} -318 Q${l * 20} -324 ${l * 10} -320`} fill="none" {...st(sw * 0.8)} />);
    if (expr === "alivio") return [-1, 1].map((l) => <path key={l} d={`M${l * 31} -316 Q${l * 20} -322 ${l * 9} -322`} fill="none" {...st(sw * 0.8)} />);
    // preocupada: ponta de dentro bem levantada
    const y = expr === "pavor" ? -322 : -318;
    return [-1, 1].map((l) => <path key={l} d={`M${l * 34} ${y + 6} Q${l * 22} ${y - 1} ${l * 9} ${y - 10}`} fill="none" {...st(sw * 0.85)} />);
  })();
  const boca = (() => {
    const dentes = (w: number, y: number) => <path d={`M${-w} ${y} Q0 ${y - 3} ${w} ${y} L${w - 1} ${y + 4} Q0 ${y + 2} ${-w + 1} ${y + 4} Z`} fill="#ffffff" />;
    if (expr === "pavor") return (
      <g>
        <path d="M-12 -274 Q0 -279 12 -274 Q15 -258 9 -249 Q0 -244 -9 -249 Q-15 -258 -12 -274 Z" fill={MAR_COR.boca} {...st(sw * 0.85)} />
        <ellipse cx={0} cy={-252} rx={6.5} ry={3.4} fill={MAR_COR.lingua} />
        {dentes(9, -273)}
      </g>
    );
    if (expr === "grita") return (
      <g>
        <path d="M-18 -276 Q0 -283 18 -276 Q17 -252 8 -244 Q0 -240 -8 -244 Q-17 -252 -18 -276 Z" fill={MAR_COR.boca} {...st(sw * 0.85)} />
        <ellipse cx={0} cy={-249} rx={9} ry={4.5} fill={MAR_COR.lingua} />
        {dentes(14, -275)}
      </g>
    );
    if (expr === "alivio") return <path d="M-11 -270 Q0 -266 11 -270 Q8 -256 0 -256 Q-8 -256 -11 -270 Z" fill={MAR_COR.boca} {...st(sw * 0.8)} />;
    return (
      <g>
        <path d="M-15 -272 Q0 -267 15 -272 Q12 -252 0 -252 Q-12 -252 -15 -272 Z" fill={MAR_COR.boca} {...st(sw * 0.8)} />
        {dentes(11, -271)}
      </g>
    );
  })();

  // ---------- corpo inteiro (desenhado 2×: embaixo d'água apagado, em cima recortado)
  const fig = (
    <g transform={`translate(0 ${f1(bob)}) rotate(${f1(rot)} 0 -150)`}>
      <g filter="url(#t2)">
        <path d="M-14 -258 L-15 -234 L15 -234 L14 -258 Z" fill={P_PELE} {...st(sw)} />
        <g transform="scale(1.08 1)">
          <path d={TUN} fill={tun} {...st(sw)} />
          <path d="M-22 -240 C-12 -228 12 -228 22 -240" fill="none" {...st(dsw)} opacity={0.8} />
          <path d="M-60 -168 C-25 -156 25 -156 60 -168 L60 -151 C26 -139 -26 -139 -60 -151 Z" fill={P_FAIXA} {...st(sw)} />
          <path d="M-30 -226 C-34 -206 -36 -190 -34 -176 M26 -228 C30 -208 30 -192 28 -178 M-4 -222 C-4 -206 -2 -192 -4 -180" fill="none" stroke={L} strokeWidth={dsw} strokeLinecap="round" opacity={0.35} />
          {molhado > 0.01 && <path d="M-40 -232 q8 -4 16 -2 M30 -234 q8 0 14 6" fill="none" stroke="#ffffff" strokeWidth={sw * 0.9} strokeLinecap="round" opacity={0.45 * molhado} />}
        </g>
        {/* braço esquerdo batendo na água */}
        <g transform={`translate(${f1(maoE[0])} ${f1(maoE[1])}) rotate(${f1(Math.max(bracoE.ang, 172) + 14 * Math.sin(a * 6.2))})`}><MaoAberta pele={P_PELE} lw={sw} abre={0.75} lado={-1} molhada={molhado} /></g>
        <path d={bracoE.d} fill={tun} {...st(sw)} />
        {/* cabeça */}
        <g transform={`rotate(${f1(incl)} 0 -246)`}>
          {[-1, 1].map((l) => <ellipse key={l} cx={l * 52} cy={-296} rx={7} ry={10} fill={P_PELE} {...st(sw)} />)}
          <path d={ROSTO} fill={P_PELE} {...st(sw)} />
          <path d={BARBA_MOLHADA} fill={cab} {...st(sw)} />
          <path d="M-24 -252 C-20 -242 -14 -236 -8 -233 M24 -252 C20 -242 14 -236 8 -233" fill="none" stroke="#f6dcbc" strokeWidth={dsw} strokeLinecap="round" opacity={0.45} />
          <g opacity={0.5}><ellipse cx={-36} cy={-286} rx={7} ry={4} fill="#f2b7a6" /><ellipse cx={36} cy={-286} rx={7} ry={4} fill="#f2b7a6" /></g>
          {olhos}
          {sobr}
          <path d="M-4 -289 q4 5 8 0" fill="none" {...st(sw * 0.75)} />
          {boca}
          <path d={CABELO_MOLHADO} fill={cab} {...st(sw)} />
          {molhado > 0.01 && <path d="M-34 -352 q14 -9 30 -9 M18 -358 q12 2 20 10" fill="none" stroke="#ffffff" strokeWidth={sw * 0.9} strokeLinecap="round" opacity={0.5 * molhado} />}
          {/* gotas no rosto (água + suor) */}
          {(expr === "pavor" || expr === "grita") && [[-44, -318, 0.9], [44, -282, 0.75], [-38, -268, 0.6]].map(([x, y, s], i) => (
            <path key={i} d={GOTA} transform={`translate(${x} ${f1(y + 4 * fr(a * 0.7 + i * 0.3))}) scale(${s})`} fill={MAR_COR.gota} stroke={L} strokeWidth={(sw * 0.6) / s} strokeLinejoin="round" />
          ))}
          {assusta && [-1, 1].map((l) => (
            <path key={l} d={`M${l * 66} -344 l${l * 14} -14 M${l * 74} -318 l${l * 19} -4 M${l * 54} -366 l${l * 7} -17`} fill="none" {...st(sw)} />
          ))}
        </g>
        {/* braço direito erguido */}
        <g transform={`translate(${f1(maoD[0])} ${f1(maoD[1])}) rotate(${f1(bracoD.ang - 8)}) translate(-4 0)`}><MaoAberta pele={P_PELE} lw={sw} abre={1} lado={1} molhada={molhado} /></g>
        <path d={bracoD.d} fill={tun} {...st(sw)} />
      </g>
    </g>
  );
  // ---------- recortes na linha d'água
  const xs: number[] = []; for (let x = -320; x <= 320; x += 10) xs.push(x);
  const linha = xs.map((x) => `${x} ${f1(yw(x))}`).join(" L");
  const acima = `M-320 -1000 L320 -1000 L${linha.split(" L").reverse().join(" L")} Z`;
  const abaixo = `M-320 400 L320 400 L${linha.split(" L").reverse().join(" L")} Z`;
  // braço saindo da água quando o ombro está submerso
  const saidaBraco = (() => {
    if (ombroD[1] + bob < yw0 - 6) return null;
    const t = c01((ombroD[1] - yw0) / Math.max(1, ombroD[1] - maoD[1]));
    return mixP(ombroD, maoD, t);
  })();
  // gotas pingando
  const fontes: Pt[] = [[52, -298], [-52, -296], [47, -300], [16, -232], [-16, -232], [0, -229]];
  if (braco > 0.5 || alvo) fontes.push([maoD[0] - 4, maoD[1] + 6], mixP(ombroD, maoD, 0.55));
  const pingos = molhado > 0.01 ? fontes.map((p, i) => {
    const t = fr(a * 1.5 + hs(i, 7));
    const y = p[1] + bob + 70 * t * t;
    if (p[1] + bob > yw0 - 6 || y > yw0) return null;
    return <path key={i} d={GOTA} transform={`translate(${f1(p[0] + 2)} ${f1(y + 6)}) scale(${f1(0.6 + 0.2 * hs(i, 2))})`} fill={MAR_COR.gota} stroke={L} strokeWidth={sw} strokeLinejoin="round" opacity={(1 - t) * molhado} />;
  }) : null;
  // respingos saltando em volta
  const salpicos = Array.from({ length: 9 }, (_, i) => {
    const t = fr(a * 1.4 + hs(i, 3)), lado = i % 2 ? 1 : -1;
    const x = lado * (52 + 50 * t * (0.5 + hs(i, 2))), y = yw0 - 4 * (24 + 26 * hs(i, 4)) * t * (1 - t);
    return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(4.6 * (1 - 0.5 * t))} fill={MAR_COR.espuma} stroke={L} strokeWidth={sw * 0.6} opacity={1 - t * t * t} />;
  });
  const anel = (ph: number, frente: boolean) => {
    const t = fr(a * 0.6 + ph);
    const rx = 80 + 150 * t, ry = 9 + 14 * t;
    return <path d={`M${-rx} ${f1(yw0 + 4)} A${f1(rx)} ${f1(ry)} 0 0 ${frente ? 0 : 1} ${rx} ${f1(yw0 + 4)}`} fill="none" stroke={MAR_COR.espuma} strokeWidth={sw * 1.2} strokeLinecap="round" opacity={0.7 * (1 - t)} />;
  };
  return (
    <g>
      <defs>
        <clipPath id={`${id}ac`}><path d={acima} /></clipPath>
        <clipPath id={`${id}ab`}><path d={abaixo} /></clipPath>
      </defs>
      {anel(0, false)}{anel(0.5, false)}
      <g clipPath={`url(#${id}ab)`} opacity={0.16}>{fig}</g>
      <g clipPath={`url(#${id}ab)`}>
        <path d={xs.map((x, i) => `${i ? "L" : "M"}${x} ${f1(yw(x) + 26)}`).join(" ")} fill="none" stroke={MAR_COR.espuma} strokeWidth={sw} opacity={0.25} />
      </g>
      <g clipPath={`url(#${id}ac)`}>{fig}</g>
      <g filter="url(#t2)">
        <AnelEspuma a={a} x0={-84} x1={84} y={yw} r={9.5} seed={3} lw={sw} />
        {saidaBraco && <AnelEspuma a={a} x0={saidaBraco[0] - 26} x1={saidaBraco[0] + 26} y={yw} r={8} seed={5} lw={sw} />}
        <AnelEspuma a={a} x0={maoE[0] - 26} x1={maoE[0] + 30} y={yw} r={8} seed={8} lw={sw} />
      </g>
      {anel(0.25, true)}{anel(0.75, true)}
      {salpicos}
      {pingos}
    </g>
  );
};

// ================================================================== PEDRO DE CORPO INTEIRO SOBRE A ÁGUA (afundando)
/** profundidade local de afundamento: afunda 0 = pés na superfície · .5 = joelhos · 1 = cintura */
export const afundaPedro = (afunda: number) => 150 * c01(afunda);

export const PedroAndandoAgua: React.FC<{
  a: number; afunda?: number; olhaOnda?: number; expr?: ExprP2; id?: string; molhado?: number; balanca?: number;
}> = ({ a, afunda = 0, olhaOnda = 0, expr, id = "mrPa", balanca = 1 }) => {
  const d = afundaPedro(afunda) + balanca * 3 * Math.sin(a * 2.4);
  const ex: ExprP2 = expr ?? (afunda > 0.55 ? "clama" : afunda > 0.12 || olhaOnda > 0.35 ? "espanto" : "calmo");
  const k = Math.max(c01(afunda * 1.3), olhaOnda * 0.45);
  const w = Math.sin(a * 5) * 10 * k;
  const maoE = mixP([-66, -128], [-118, -214 + w], k), maoD = mixP([66, -128], [120, -200 - w], k);
  const vira = -0.75 * olhaOnda, incl = -5 * olhaOnda + balanca * 2 * Math.sin(a * 1.9);
  const sup = (x: number) => 2.5 * Math.sin(x / 18 + a * 5);
  const xs: number[] = []; for (let x = -260; x <= 260; x += 10) xs.push(x);
  const linha = xs.map((x) => `${x} ${f1(sup(x))}`).join(" L");
  const rev = linha.split(" L").reverse().join(" L");
  const fig = (
    <g transform={`translate(0 ${f1(d)}) rotate(${f1(balanca * 2 * Math.sin(a * 1.6) * (0.4 + k))} 0 -150)`} filter="url(#t2)">
      <Pessoa2 id={id} {...PEDRO2} expr={ex} vira={vira} incl={incl} maoE={maoE} maoD={maoD} />
    </g>
  );
  const anel = (ph: number, frente: boolean, base = 1) => {
    const t = fr(a * 0.7 + ph);
    const rx = (60 + 130 * t) * base, ry = (8 + 12 * t) * base;
    return <path d={`M${f1(-rx)} 2 A${f1(rx)} ${f1(ry)} 0 0 ${frente ? 0 : 1} ${f1(rx)} 2`} fill="none" stroke={MAR_COR.espuma} strokeWidth={3.4} strokeLinecap="round" opacity={0.75 * (1 - t)} />;
  };
  return (
    <g>
      <defs>
        <clipPath id={`${id}ac`}><path d={`M-260 -900 L260 -900 L${rev} Z`} /></clipPath>
        <clipPath id={`${id}ab`}><path d={`M-260 300 L260 300 L${rev} Z`} /></clipPath>
      </defs>
      {anel(0, false)}{anel(0.5, false)}
      <g clipPath={`url(#${id}ab)`} opacity={0.22}>{fig}</g>
      <g clipPath={`url(#${id}ac)`}>{fig}</g>
      <g filter="url(#t2)">
        {afunda > 0.03
          ? <AnelEspuma a={a} x0={-74} x1={74} y={sup} r={9} seed={4} lw={3.4} />
          : [-28, 28].map((x) => <AnelEspuma key={x} a={a} x0={x - 22} x1={x + 22} y={(xx) => sup(xx) + 6} r={6} seed={x} lw={3} />)}
      </g>
      {anel(0.25, true)}{anel(0.75, true)}
    </g>
  );
};

// ================================================================== JESUS SOBRE A ÁGUA
/** mão direita do JesusNaAgua em coordenadas locais (Pessoa2: pés na origem) */
export const maoJesusAgua = (estende = 0, puxa = 0): Pt => mixP(mixP([66, -128], [150, -132], eo(estende)), [140, -212], eo(puxa));

export const JesusNaAgua: React.FC<{ a: number; estende?: number; puxa?: number; brilho?: number; expr?: ExprP2; id?: string; maoE?: Pt; vento?: number }> = ({
  a, estende = 0, puxa = 0, brilho = 1, expr = "calmo", id = "mrJs", maoE, vento = 1,
}) => {
  const maoD = maoJesusAgua(estende, puxa);
  const me: Pt = maoE ?? [-72 + 3 * Math.sin(a * 2), -136];
  const sk = vento * 1.6 * Math.sin(a * 2.1);
  const ond = (i: number) => Math.sin(a * 4 + i * 0.9) * 9 * vento;
  // ponta da faixa vermelha voando pro lado do vento (esquerda)
  const fita = `M-28 -232 C${-70} ${-226 + ond(0)} ${-110} ${-206 + ond(1)} ${-150} ${-210 + ond(2)} L${-156} ${-188 + ond(2)} C${-114} ${-184 + ond(1)} ${-74} ${-202 + ond(0)} -34 -208 Z`;
  const barra = `M-62 -96 C-70 -66 ${-88 + ond(3) * 0.5} -42 ${-108 + ond(4)} -24 C${-94} ${-18} -80 -20 -72 -28 Z`;
  const ripples = [0, 1, 2].map((i) => {
    const t = fr(a * 0.5 + i / 3), rx = 50 + 190 * t, ry = 9 + 20 * t;
    return <ellipse key={i} cx={0} cy={2} rx={rx} ry={ry} fill="none" stroke={MAR_COR.ouro} strokeWidth={4} opacity={brilho * 0.85 * (1 - t)} />;
  });
  return (
    <g>
      {brilho > 0.01 && (
        <g>
          <Glow id={`${id}au`} cx={0} cy={-210} rx={250} ry={300} cor={MAR_COR.ouro} op={0.55 * brilho} miolo={0.35} />
          <Glow id={`${id}pe`} cx={0} cy={4} rx={200} ry={40} cor={MAR_COR.ouroL} op={0.8 * brilho} />
          {ripples}
        </g>
      )}
      <g transform={`skewX(${f1(sk)})`} filter="url(#t2)">
        <path d={fita} fill="#c2513a" {...st()} />
        <path d={barra} fill="#fffaf0" {...st()} />
        <Pessoa2 id={id} {...JESUS2} expr={expr} maoD={maoD} maoE={me} />
      </g>
      {brilho > 0.01 && [0, 1, 2, 3, 4, 5].map((i) => {
        const t = 0.5 + 0.5 * Math.sin(a * 2.6 + i * 1.3), ang = rad(i * 60 + a * 12);
        return <g key={i} transform={`translate(${f1(Math.cos(ang) * 175)} ${f1(-210 + Math.sin(ang) * 215)})`} opacity={brilho * t}><path d={estrela4(6 + 6 * t)} fill={MAR_COR.ouroL} /></g>;
      })}
    </g>
  );
};

// ================================================================== CLOSE DAS MÃOS (tela cheia)
/** Pedro agarrado: no referencial do pulso do Pedro (dedos dele pra +x). Jesus chega pelo lado −y e fecha os dedos no pulso. */
const PegaPulso: React.FC<{ lw: number; a: number }> = ({ lw, a }) => {
  const dir: Pt = [0.82, -0.57];
  const pa: Pt = [-17, -33];
  const fim: Pt = [pa[0] + dir[0] * 240, pa[1] + dir[1] * 240];
  const nx = -dir[1], ny = dir[0];
  const w0 = 25, w1 = 19;
  const mangaD = `M${f1(pa[0] + dir[0] * 16 + nx * w0)} ${f1(pa[1] + dir[1] * 16 + ny * w0)} L${f1(fim[0] + nx * w1)} ${f1(fim[1] + ny * w1)} L${f1(fim[0] - nx * w1)} ${f1(fim[1] - ny * w1)} L${f1(pa[0] + dir[0] * 16 - nx * w0)} ${f1(pa[1] + dir[1] * 16 - ny * w0)} Z`;
  const pele = PELE.media;
  const dedos = [-36, -27, -18, -9].map((x, i) => `M${x - 2} -30 C${x} -14 ${x + 2} 2 ${x + 1 + i * 0.5} ${15 - Math.abs(i - 1.5) * 1.5}`);
  const polegar = "M-26 -34 C-36 -26 -44 -20 -50 -10";
  return (
    <g>
      <Glow id="mrPgG" cx={-14} cy={-10} rx={110} ry={90} cor={MAR_COR.ouro} op={0.7} miolo={0.3} />
      <g filter="url(#t2)">
        <rect x={-90} y={-250} width={320} height={290} fill="none" />
        <path d={mangaD} fill="#fffaf0" {...st(lw)} />
        <ellipse cx={pa[0] + dir[0] * 16} cy={pa[1] + dir[1] * 16} rx={6} ry={25} transform={`rotate(${f1((Math.atan2(dir[1], dir[0]) * 180) / Math.PI)} ${f1(pa[0] + dir[0] * 16)} ${f1(pa[1] + dir[1] * 16)})`} fill="#efe3c8" {...st(lw)} />
        <path d={polegar} fill="none" stroke={L} strokeWidth={9.6 + 2 * lw} strokeLinecap="round" />
        <ellipse cx={pa[0]} cy={pa[1]} rx={21 + lw} ry={17 + lw} transform={`rotate(-30 ${pa[0]} ${pa[1]})`} fill={L} />
        <path d={polegar} fill="none" stroke={pele} strokeWidth={9.6} strokeLinecap="round" />
        <ellipse cx={pa[0]} cy={pa[1]} rx={21} ry={17} transform={`rotate(-30 ${pa[0]} ${pa[1]})`} fill={pele} />
        {dedos.map((d, i) => (
          <g key={i} fill="none" strokeLinecap="round">
            <path d={d} stroke={L} strokeWidth={9.2 + 2 * lw} />
            <path d={d} stroke={pele} strokeWidth={9.2} />
          </g>
        ))}
        <path d="M-40 -6 L-6 -4 M-40 6 L-6 7" fill="none" stroke={L} strokeWidth={lw * 0.6} opacity={0.3} />
        <path d={`M${pa[0] + 10} ${pa[1] - 6} q8 4 10 12`} fill="none" stroke={L} strokeWidth={lw * 0.6} opacity={0.35} />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const t = 0.5 + 0.5 * Math.sin(a * 4 + i * 1.6), ang = rad(i * 90 + 30 + a * 20);
        return <g key={i} transform={`translate(${f1(-14 + Math.cos(ang) * 70)} ${f1(-10 + Math.sin(ang) * 60)})`} opacity={t}><path d={estrela4(4 + 3 * t)} fill={MAR_COR.ouroL} /></g>;
      })}
    </g>
  );
};

/** Antebraço do Pedro saindo da água (referencial do pulso: dedos pra +x, braço vai pra −x). */
const AntebracoPedro: React.FC<{ lw: number; a: number; abre: number; molhado?: number }> = ({ lw, a, abre, molhado = 1 }) => {
  const pele = P_PELE, tun = cor(P_TUN, "#5f8a82", 0.45 * molhado);
  return (
    <g filter="url(#t2)">
      <rect x={-145} y={-56} width={230} height={112} fill="none" />
      <path d="M-120 0 L-2 0" stroke={L} strokeWidth={30 + 2 * lw} strokeLinecap="round" />
      <path d="M-120 0 L-2 0" stroke={pele} strokeWidth={30} strokeLinecap="round" />
      <MaoAberta pele={pele} lw={lw} abre={abre} lado={1} molhada={molhado} />
      <path d="M-130 -17 L-46 -18 C-42 -8 -42 8 -46 19 L-130 18 Z" fill={tun} {...st(lw)} />
      <path d="M-110 -6 L-60 -7 M-104 8 L-62 9" fill="none" stroke={L} strokeWidth={lw * 0.6} opacity={0.35} />
      <path d="M-56 -12 q-10 4 -30 3" fill="none" stroke="#fff" strokeWidth={lw} strokeLinecap="round" opacity={0.4 * molhado} />
      <path d="M-36 -10 q10 -2 18 0" fill="none" stroke="#fff" strokeWidth={lw} strokeLinecap="round" opacity={0.6 * molhado} />
      {[0, 1, 2].map((i) => {
        const t = fr(a * 1.3 + i / 3);
        return <path key={i} d={GOTA} transform={`translate(${f1(-30 - i * 22 - 30 * t)} ${f1(18 + 4 * i)}) rotate(90) scale(0.55)`} fill={MAR_COR.gota} stroke={L} strokeWidth={lw / 0.55} opacity={(1 - t) * molhado} />;
      })}
    </g>
  );
};

/** Pontos do MaosClose em coordenadas de TELA (variante A; a B é espelhada e girada) */
export const MAOS_CLOSE = {
  /** pulso do Pedro (toque 0) e quando é puxado (toque 1) */
  pulsoPedro: [600, 1180] as Pt, pulsoPedroPuxado: [600, 1110] as Pt,
  /** centro do agarrão (toque 1): onde sai o respingo */
  pega: [616, 1199] as Pt,
  /** pulso de Jesus em toque 0 e em toque .8 (quase tocando) */
  pulsoJesus0: [60, 250] as Pt, pulsoJesus8: [332, 590] as Pt,
  /** superfície da água de onde sai o braço do Pedro */
  agua: 1600,
  escala: 6,
} as const;

export const MaosClose: React.FC<{ a: number; toque?: number; id?: string; variante?: "A" | "B"; raio?: number; estouro?: number; calma?: number }> = ({
  a, toque = 0, id = "mrMc", variante = "A", raio = 0, estouro, calma = 0,
}) => {
  const t = c01(toque);
  const pega = t >= 0.8;
  const est = estouro ?? (t >= 0.999 ? 0.3 : 0);
  const S = MAOS_CLOSE.escala, lw = 1.9;
  const sobe = eo(seg(t, 0.8, 1));
  const pw: Pt = [600 + 6 * Math.sin(a * 2), mix(1180, 1110, sobe) + 8 * Math.sin(a * 2.6)];
  // (escala 6: a mão tem ≈ 330 px; o antebraço some na água em y ≈ 1600)
  const pAng = -100 + 3 * Math.sin(a * 1.9) + 4 * sobe;
  const kk = c01(t / 0.8);
  const jw: Pt = mixP(MAOS_CLOSE.pulsoJesus0, MAOS_CLOSE.pulsoJesus8, io(kk) * 0.6 + kk * 0.4);
  const jAng = mix(48, 54, kk) + 2 * Math.sin(a * 1.5);
  const pr = rad(pAng);
  const pega0: Pt = [pw[0] + Math.cos(pr) * -15 * S, pw[1] + Math.sin(pr) * -15 * S];
  const bandaAgua: Banda = { base: MAOS_CLOSE.agua + 20, A: 34, lam: 300, v: 140, ph: 0.4, cor: cor("#1d3154", "#5d80a6", calma), espuma: 1, lw: 8, face: "#7fa0c8" };
  // ponto onde o antebraço cruza a água
  const dA = (pw[1] - MAOS_CLOSE.agua) / Math.sin(pr);
  const cruz: Pt = [pw[0] - dA * Math.cos(pr), MAOS_CLOSE.agua];
  const yAgua = (x: number) => ondaY(x, bandaAgua, a);
  const cena = (
    <g>
      <MarTempestade a={a} calma={calma} raio={raio} parte="fundo" horizonte={800} id={`${id}m`} raioX={variante === "B" ? 860 : 820} chuva={0.8} />
      <rect x={-400} y={-400} width={1880} height={2700} fill="#0b1030" opacity={0.3 * (1 - calma)} />
      {/* luz dourada vinda do alto */}
      <g style={{ mixBlendMode: "screen" }} opacity={0.6}>
        {[-14, -4, 6, 16].map((d, i) => {
          const ang = rad(52 + d), ang2 = rad(52 + d + 5);
          return <path key={i} d={`M-200 -260 L${f1(-200 + Math.cos(ang) * 2600)} ${f1(-260 + Math.sin(ang) * 2600)} L${f1(-200 + Math.cos(ang2) * 2600)} ${f1(-260 + Math.sin(ang2) * 2600)} Z`} fill={MAR_COR.ouro} opacity={0.12 + 0.05 * Math.sin(a * 2 + i)} />;
        })}
      </g>
      <Glow id={`${id}gl`} cx={pega ? pega0[0] - 120 : jw[0] + 80} cy={pega ? pega0[1] - 180 : jw[1] + 60} rx={620} ry={680} cor={MAR_COR.ouro} op={0.45} miolo={0.25} />
      {/* braço do Pedro */}
      <g transform={`translate(${f1(pw[0])} ${f1(pw[1])}) rotate(${f1(pAng)}) scale(${S})`}>
        <AntebracoPedro lw={lw} a={a} abre={pega ? 0.55 : 1} />
        {pega && <PegaPulso lw={lw} a={a} />}
      </g>
      {/* mão de Jesus descendo */}
      {!pega && (
        <g transform={`translate(${f1(jw[0])} ${f1(jw[1])}) rotate(${f1(jAng)}) scale(${S})`}>
          <BracoJesus a={a} lw={lw} abre={0.75 + 0.25 * kk} comp={300} id={`${id}bj`} lado={-1} />
        </g>
      )}
      {/* água da frente (de onde sai o braço) */}
      <g filter="url(#t2)"><BandaMar b={bandaAgua} a={a} /></g>
      <g filter="url(#t2)"><AnelEspuma a={a} x0={cruz[0] - 120} x1={cruz[0] + 120} y={yAgua} r={22} seed={9} lw={7} /></g>
      {/* agarrão: respingo + faíscas */}
      {est > 0.001 && (
        <g transform={`translate(${f1(pega0[0])} ${f1(pega0[1])})`}>
          <g transform="scale(2.6)"><Respingo k={est} r={150} n={16} seed={4} lw={3} anel={false} /></g>
          {Array.from({ length: 10 }, (_, i) => {
            const ang = rad(i * 36 + 12), d = 120 + 330 * eo(est) * (0.7 + 0.5 * hs(i, 9));
            return <g key={i} transform={`translate(${f1(Math.cos(ang) * d)} ${f1(Math.sin(ang) * d)})`} opacity={1 - c01(est) ** 2}><path d={estrela4(16 + 14 * hs(i, 3))} fill={MAR_COR.ouroL} stroke={MAR_COR.ouroE} strokeWidth={3} /></g>;
          })}
        </g>
      )}
      <MarTempestade a={a} calma={calma} parte="chuva" id={`${id}m`} chuva={0.9} />
    </g>
  );
  if (variante === "B") return <g transform="translate(540 1040) rotate(18) scale(-1.12 1.12) translate(-540 -1000)">{cena}</g>;
  return cena;
};

// ================================================================== BARCO DOS DISCÍPULOS
const DISC = [
  { tun: "#c96a52", cab: "#3f2718", pele: PELE.morena, barba: true, x: -118, rot: -8 },
  { tun: "#7fa3c4", cab: "#6b4329", pele: PELE.media, barba: true, x: -42, rot: 4 },
  { tun: "#e6c06a", cab: "#2a1c14", pele: PELE.escura, barba: false, x: 38, rot: -5 },
  { tun: "#9fb681", cab: "#8a5a32", pele: PELE.clara, barba: true, x: 112, rot: 9 },
];
/** Barquinho de pesca com vela rasgada e 4 discípulos assustados. Origem = centro do casco na linha d'água (largura ≈ 380·s). */
export const BarcoDiscipulos: React.FC<{ a: number; balanco?: number; s?: number; id?: string; vela?: boolean }> = ({ a, balanco = 1, s = 1, id = "mrBc", vela = true }) => {
  const rot = balanco * 7 * Math.sin(a * 1.5), dy = balanco * 6 * Math.sin(a * 1.5 + 1);
  const fl = Math.sin(a * 6) * 10 * balanco;
  const casco = "M-190 -50 C-150 -40 150 -40 190 -50 C176 -6 140 24 100 28 L-100 28 C-140 24 -176 -6 -190 -50 Z";
  return (
    <g transform={`scale(${s})`}>
      <defs><clipPath id={`${id}cl`}><rect x={-400} y={-600} width={800} height={612} /></clipPath></defs>
      <g clipPath={`url(#${id}cl)`}>
        <g transform={`translate(0 ${f1(dy)}) rotate(${f1(rot)})`} filter="url(#t2)">
          {vela && (
            <g>
              <path d="M-6 -40 L14 -300" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M-6 -40 L14 -300" stroke="#a37450" strokeWidth={5} strokeLinecap="round" />
              <path d={`M18 -290 C${80 + fl} -250 ${118 + fl} -180 ${112 + fl * 0.6} -112 L96 -98 L84 -116 L70 -92 L52 -110 L38 -86 L22 -104 L6 -84 Z`} fill="#efe2c2" {...st()} />
              <path d="M48 -214 L62 -196 L54 -184 L70 -168 L58 -156" fill="none" {...st(3)} />
              <path d="M50 -212 L66 -190 L60 -180 L74 -164 L62 -150 L46 -164 L54 -178 L42 -196 Z" fill="#2d3a5a" opacity={0.9} />
              <path d={`M${112 + fl * 0.6} -112 q20 18 ${8 + fl} 46 q-10 16 ${-6 + fl * 0.5} 30`} fill="none" stroke="#efe2c2" strokeWidth={12} strokeLinecap="round" />
              <path d={`M${112 + fl * 0.6} -112 q20 18 ${8 + fl} 46 q-10 16 ${-6 + fl * 0.5} 30`} fill="none" {...st(3)} />
              <path d="M14 -296 L-150 -46 M14 -296 L170 -48" stroke={L} strokeWidth={2.4} opacity={0.6} />
            </g>
          )}
          {DISC.map((p, i) => {
            const bob = Math.sin(a * 3 + i) * 3;
            return (
              <g key={i} transform={`translate(${p.x} ${f1(-44 + bob)}) rotate(${p.rot + Math.sin(a * 2.2 + i) * 3})`}>
                <path d="M-36 10 C-36 -26 -22 -38 0 -38 C22 -38 36 -26 36 10 Z" fill={p.tun} {...st()} />
                <circle cx={0} cy={-66} r={29} fill={p.pele} {...st()} />
                {p.barba && <path d="M-29 -64 C-26 -46 -14 -36 0 -35 C14 -36 26 -46 29 -64 C20 -56 10 -54 0 -56 C-10 -54 -20 -56 -29 -64 Z" fill={p.cab} {...st(3.4)} />}
                <path d="M-29 -70 C-32 -94 -14 -100 0 -100 C14 -100 32 -94 29 -70 C22 -82 10 -86 0 -84 C-12 -86 -22 -82 -29 -70 Z" fill={p.cab} {...st(3.4)} />
                <circle cx={-10} cy={-68} r={4.2} fill={L} /><circle cx={10} cy={-68} r={4.2} fill={L} />
                <circle cx={-11} cy={-69.5} r={1.4} fill="#fff" /><circle cx={9} cy={-69.5} r={1.4} fill="#fff" />
                <path d="M-16 -80 l9 -4 M16 -80 l-9 -4" fill="none" {...st(3)} />
                <ellipse cx={0} cy={-52} rx={4.6} ry={5.8} fill={MAR_COR.boca} stroke={p.barba ? "#f6dcbc" : L} strokeWidth={2.4} />
                <path d={GOTA} transform="translate(30 -88) scale(0.6)" fill={MAR_COR.gota} stroke={L} strokeWidth={4} />
              </g>
            );
          })}
          <path d={casco} fill="#b98557" {...st()} />
          <path d="M-176 -26 C-120 -18 120 -18 176 -26 M-150 0 C-100 6 100 6 150 0" stroke={L} strokeWidth={2.8} fill="none" opacity={0.5} strokeLinecap="round" />
          {DISC.map((p, i) => [-1, 1].map((l) => (
            <circle key={`${i}${l}`} cx={p.x + l * 24} cy={-46} r={10} fill={p.pele} {...st(3.4)} />
          )))}
        </g>
      </g>
      <g filter="url(#t2)">
        <AnelEspuma a={a} x0={-215} x1={215} y={(x) => 10 + 3 * Math.sin(x / 30 + a * 4) + (x * Math.sin(rad(rot))) * 0.25} r={12} seed={6} lw={3.4} />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const t = fr(a * 1.2 + i / 4), l = i % 2 ? 1 : -1;
        return <circle key={i} cx={f1(l * (200 + 80 * t))} cy={f1(-60 * 4 * t * (1 - t))} r={7 * (1 - 0.5 * t)} fill={MAR_COR.espuma} stroke={L} strokeWidth={2.6} opacity={(1 - t) * balanco} />;
      })}
    </g>
  );
};

// ================================================================== PLACA DAS 3 PALAVRAS
export type PlacaTresPalavrasProps = {
  a: number;
  /** título em 2 linhas: [linha de cima (escura), linha de baixo (vermelha)] */
  titulo: [string, string];
  /** 3 caixinhas: string = palavra, null = "?" */
  slots: (string | null)[];
  /** tempo (a) em que cada palavra entra com pop (sem número = já está lá) */
  entra?: number[];
  /** tempos dos pulos de cada "?" (um por caixinha) */
  pulsos?: number[];
  larg?: number;
  id?: string;
  /** cor da 2ª linha do título (padrão vermelho do Letreiro) */
  cor2?: string;
};
/** Altura total do cartão da placa (px) */
export const PLACA_ALTURA = 286;

export const PlacaTresPalavras: React.FC<PlacaTresPalavrasProps> = ({ a, titulo, slots, entra = [], pulsos = [], larg = 860, id = "mrPl", cor2 = COR.verm }) => {
  const W = larg, H = PLACA_ALTURA;
  const tam = 70;
  const fit = (s: string, max: number, w: number, k = 0.46) => Math.min(max, w / Math.max(1, s.length * k));
  const t1 = fit(titulo[0], tam, W - 80), t2 = fit(titulo[1], tam, W - 80);
  const pad = 32, gap = 20, bw = (W - 2 * pad - 2 * gap) / 3, bh = 92;
  const yb = H / 2 - 20 - bh / 2;
  const card = `M${-W / 2 - 6} ${-H / 2 + 5} L${W / 2 + 2} ${-H / 2 - 5} L${W / 2 + 8} ${H / 2 + 2} L${-W / 2 - 2} ${H / 2 + 8} Z`;
  return (
    <g transform="rotate(-2)">
      <g filter="url(#tintaFixa)">
        <path d={card} fill={COR.tinta} opacity={0.24} transform="translate(9 13)" />
        <path d={card} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
        <text x={0} y={-H / 2 + 20 + t1 * 0.84} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t1} fill={COR.tinta} letterSpacing={1.5}>{titulo[0]}</text>
        <text x={0} y={-H / 2 + 20 + t1 * 0.84 + t2 * 0.98} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t2} fill={cor2} letterSpacing={1.5}>{titulo[1]}</text>
      </g>
      {[0, 1, 2].map((i) => {
        const cx = -W / 2 + pad + bw / 2 + i * (bw + gap);
        const pal = slots[i] ?? null;
        const te = entra[i];
        const k = pal ? (te === undefined ? 1 : c01((a - te) / 0.3)) : 0;
        const kb = k > 0 ? back(k) : 0;
        const flash = pal && te !== undefined ? sino((a - te) / 0.6) : 0;
        // "?" pulsando + pulo
        const tp = pulsos[i];
        const pulo = tp === undefined ? 0 : (a < tp - 0.06 || a > tp + 0.4 ? 0 : a < tp ? eo((a - tp + 0.06) / 0.06) : 1 - io((a - tp) / 0.4));
        const pulsa = 1 + 0.06 * Math.sin(a * 5.2 + i * 1.4);
        const qOp = 1 - c01(k * 2.2);
        const fs = pal ? fit(pal, 66, bw - 30, 0.5) : 66;
        return (
          <g key={i} transform={`translate(${f1(cx)} ${f1(yb - 14 * pulo)})`}>
            {flash > 0.01 && <Glow id={`${id}f${i}`} rx={bw * 0.85} ry={bh * 1.3} cor={MAR_COR.ouro} op={flash} miolo={0.35} />}
            <g filter="url(#tintaFixa)" transform={`scale(${f1(1 + 0.08 * pulo)})`}>
              <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={20} fill={cor("#fffaf0", "#fff0bf", k)} stroke={COR.tinta} strokeWidth={6} />
              <path d={`M${-bw / 2 + 14} ${bh / 2 - 12} L${bw / 2 - 14} ${bh / 2 - 12}`} stroke={COR.tinta} strokeWidth={3} opacity={0.15} strokeLinecap="round" />
            </g>
            {qOp > 0.01 && (
              <g transform={`scale(${f1(pulsa * (1 + 0.35 * pulo))})`} opacity={qOp}>
                <text y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={MAR_COR.ouro} stroke={COR.tinta} strokeWidth={5} style={{ paintOrder: "stroke" }}>?</text>
              </g>
            )}
            {pal && k > 0.001 && (
              <g transform={`scale(${f1(kb)})`}>
                <text y={fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={COR.tinta} letterSpacing={1}>{pal}</text>
              </g>
            )}
            {flash > 0.01 && [0, 1, 2, 3].map((j) => {
              const ang = rad(j * 90 + 45), d = bw * 0.35 + 60 * c01((a - (te ?? 0)) / 0.6);
              return <g key={j} transform={`translate(${f1(Math.cos(ang) * d)} ${f1(Math.sin(ang) * d * 0.55)})`} opacity={flash}><path d={estrela4(12)} fill={MAR_COR.ouroL} stroke={MAR_COR.ouroE} strokeWidth={2.4} /></g>;
            })}
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== CRONÔMETRO
/** Cronômetro de bolso dourado. Origem = centro do mostrador (r 70; com a coroa, altura ≈ 230). `gira` 0 = parado … 1 = girando muito rápido. */
export const Cronometro: React.FC<{ a: number; gira?: number; texto?: string; s?: number; id?: string; corTexto?: string }> = ({ a, gira = 0, texto, s = 1, id = "mrCr", corTexto = COR.tinta }) => {
  const r = 70;
  const g = c01(gira);
  const ang = 40 + a * g * 1440;
  const treme = g > 0.4 ? Math.sin(a * 55) * 3 * g : 0;
  const ponteiro = (dg: number, comp: number, larg: number, c: string) => {
    const x = Math.sin(rad(dg)) * comp, y = -Math.cos(rad(dg)) * comp;
    return (
      <g strokeLinecap="round">
        <path d={`M${f1(-x * 0.2)} ${f1(-y * 0.2)} L${f1(x)} ${f1(y)}`} stroke={L} strokeWidth={larg + 6} />
        <path d={`M${f1(-x * 0.2)} ${f1(-y * 0.2)} L${f1(x)} ${f1(y)}`} stroke={c} strokeWidth={larg} />
      </g>
    );
  };
  const rasto = (() => {
    if (g < 0.25) return null;
    const span = Math.min(300, 60 + 260 * g), a0 = rad(ang - span - 90), a1 = rad(ang - 90), R = r * 0.78;
    return <path d={`M0 0 L${f1(Math.cos(a0) * R)} ${f1(Math.sin(a0) * R)} A${R} ${R} 0 ${span > 180 ? 1 : 0} 1 ${f1(Math.cos(a1) * R)} ${f1(Math.sin(a1) * R)} Z`} fill="#c8372d" opacity={0.22 * g} />;
  })();
  const tw = texto ? Math.max(90, texto.length * 26 + 44) : 0;
  return (
    <g transform={`scale(${s}) rotate(${f1(treme)})`}>
      {texto && (
        <g filter="url(#t2)">
          <path d={`M${r * 0.55} ${r * 0.6} Q${r + 10} ${r + 20} ${r + 34} ${r + 30}`} fill="none" {...st(3)} />
          <g transform={`translate(${r + 30} ${r + 26}) rotate(8)`}>
            <path d={`M0 -30 L${tw} -34 L${tw + 4} 30 L2 34 L-18 2 Z`} fill={COR.papelClaro} {...st(4.5)} />
            <circle cx={2} cy={0} r={6} fill="none" {...st(3)} />
            <text x={tw / 2 + 8} y={17} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={corTexto} letterSpacing={1}>{texto}</text>
          </g>
        </g>
      )}
      <g filter="url(#t2)">
        <circle cx={0} cy={-r - 44} r={15} fill="none" stroke={L} strokeWidth={13} />
        <circle cx={0} cy={-r - 44} r={15} fill="none" stroke="#e9b949" strokeWidth={6} />
        <path d={`M-11 ${-r - 30} L11 ${-r - 30} L9 ${-r - 6} L-9 ${-r - 6} Z`} fill="#e9b949" {...st(3.4)} />
        <path d={`M-14 ${-r - 34} L14 ${-r - 34} L14 ${-r - 26} L-14 ${-r - 26} Z`} fill="#c18a33" {...st(3)} />
        {[-1, 1].map((l) => <g key={l} transform={`rotate(${l * 42})`}><path d={`M-7 ${-r - 26} L7 ${-r - 26} L7 ${-r - 8} L-7 ${-r - 8} Z`} fill="#c18a33" {...st(3)} /></g>)}
        <circle r={r + 16} fill="#e9b949" {...st()} />
        <circle r={r + 8} fill="none" stroke="#c18a33" strokeWidth={4} />
        <path d={`M${-r * 0.7} ${-r * 0.85} A${r + 10} ${r + 10} 0 0 1 ${r * 0.3} ${-r - 8}`} fill="none" stroke="#fff4c2" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        <circle r={r} fill="#fbf3e1" {...st(3.4)} />
        {Array.from({ length: 12 }, (_, i) => {
          const q = rad(i * 30), grande = i % 3 === 0;
          const r0 = grande ? r * 0.72 : r * 0.82;
          return <path key={i} d={`M${f1(Math.sin(q) * r0)} ${f1(-Math.cos(q) * r0)} L${f1(Math.sin(q) * r * 0.92)} ${f1(-Math.cos(q) * r * 0.92)}`} stroke={L} strokeWidth={grande ? 4.4 : 2.8} strokeLinecap="round" />;
        })}
        {rasto}
        {ponteiro(ang, r * 0.8, 5, "#c8372d")}
        <circle r={8} fill="#e9b949" {...st(3)} />
      </g>
      {g > 0.3 && (
        <g fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" opacity={g}>
          {[0, 1, 2].map((i) => {
            const q0 = rad(i * 120 + a * 400), q1 = q0 + rad(40), R = r + 34;
            return <path key={i} d={`M${f1(Math.cos(q0) * R)} ${f1(Math.sin(q0) * R)} A${R} ${R} 0 0 1 ${f1(Math.cos(q1) * R)} ${f1(Math.sin(q1) * R)}`} />;
          })}
        </g>
      )}
    </g>
  );
};

// ================================================================== QUADRO 0 (gancho e loop)
/** Enquadramento do QUADRO 0 (e do último quadro, para o loop). Tudo em coordenadas de tela. */
export const MAR_QUADRO0 = {
  /** horizonte do close e raio no céu (à esquerda, entra por baixo da placa) */
  horizonte: 960, raioX: 230, raioY: 380,
  /** PedroNaAgua: <g transform="translate(540 2040) scale(3.2)"> com agua .3, braco 1, expr "pavor", lw 3 */
  pedro: { x: 540, y: 2040, s: 3.2, agua: 0.3, braco: 1 },
  /** onda da frente (MarTempestade frente) */
  frente: 1660,
  /** placa no topo (HUD, fora da câmera): centro */
  placa: [540, 420] as Pt,
  /** câmera: empurra de 1,08 a 1,16 em volta de (540, 1100) */
  cam: { z0: 1.08, z1: 1.16, x: 540, y: 1100 },
} as const;
