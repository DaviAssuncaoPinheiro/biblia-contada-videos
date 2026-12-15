// CORPO EM GUERRA — OBJETOS (props). Estilo vinil: Massa (base + sombra em crescente + brilho), linha única C.linha.
// Escala coerente com personagens de ~300 de altura. Tudo animável por props (função do tempo `a` quando há
// movimento contínuo: pingos, bolhas, chama). Origem de cada objeto anotada no comentário.
import React from "react";
import { C, FONTE, Massa, Pt, Risco, SW, SWD, c01, entrada, lerp, mola, saida, suave, useUid } from "./base";
import { Vapor, bolota, caminho, circ, clarear, estrelaFofa, fita, hE, h01, largTexto, mistura } from "./fx";

const n1 = (v: number) => Math.round(v * 10) / 10;
const rad = (g: number) => (g * Math.PI) / 180;

/** paleta extra dos objetos */
export const CP = {
  ferrugem: "#d2652b", ferrugemS: "#9a3d17", ferrugemB: "#ffb27a", ferrugemE: "#6e2a10",
  ferro: "#7d8592", ferroS: "#525866", ferroB: "#c3c9d3",
  quente: "#ff8a2a", quenteS: "#d4501c", quenteB: "#ffe08a",
  pao: "#eba14a", paoS: "#c4772a", paoB: "#ffd99a", paoMiolo: "#f8dca6",
  carneH: "#7a3f25", carneHS: "#55281a", carneHB: "#b06a45",
  queijo: "#ffc93c", queijoS: "#e09a12",
  tomate: "#e5333f", tomateS: "#a81d2e",
  alface: "#8fdc5a", alfaceS: "#4f9e36", alfaceB: "#d6f7a6",
  batata: "#ffd24a", batataS: "#e0a020", batataB: "#fff3b0", batataT: "#c9822a",
  madeira: "#b07a45", madeiraS: "#7d5128", madeiraB: "#e3b07a",
  vidro: "#dff6ff",
} as const;

/** gota pendurada que estica, forma bulbo e solta (ciclo por `a`). Desenha no espaço do mundo (gravidade pra baixo). */
const PingoPendurado: React.FC<{ x: number; y: number; a: number; L: number; larg: number; cor: string; sombra: string; brilho: string; seed: number; per?: number; glow?: string; sw?: number }> = ({
  x, y, a, L, larg, cor, sombra, brilho, seed, per = 1.5, glow, sw = SWD,
}) => {
  if (L < 2) return null;
  const off = h01(seed, 3) * per, q = (((a + off) / per) % 1 + 1) % 1;
  const estica = q < 0.75 ? q / 0.75 : 1;
  const Lq = L * (0.75 + 0.35 * estica);
  const rb = larg * (0.45 + 0.25 * estica);
  const wob = Math.sin(a * 3 + seed) * larg * 0.25;
  const pts: Pt[] = [[x, y - larg * 0.4], [x + wob * 0.4, y + Lq * 0.45], [x + wob, y + Lq]];
  const cai = q > 0.75 ? (q - 0.75) / 0.25 : -1;
  const yc = y + Lq + rb + (cai > 0 ? 700 * Math.pow(cai * per * 0.25, 2) + 30 * cai : 0);
  return (
    <g>
      {glow && <path d={fita(pts, (u) => lerp(larg, larg * 0.4, u) * 1.6)} fill={glow} filter="url(#glowP)" opacity={0.7} />}
      <path d={fita(pts, (u) => lerp(larg, larg * 0.38, u))} fill={cor} stroke={C.linha} strokeWidth={sw} strokeLinejoin="round" />
      {cai < 0 && <g><circle cx={x + wob} cy={y + Lq + rb * 0.7} r={rb} fill={cor} stroke={C.linha} strokeWidth={sw} /><circle cx={x + wob - rb * 0.35} cy={y + Lq + rb * 0.4} r={rb * 0.28} fill={brilho} /></g>}
      {cai >= 0 && cai < 1 && (
        <g opacity={1 - c01((cai - 0.45) / 0.55)}>
          <ellipse cx={x + wob} cy={yc} rx={rb * 0.8} ry={rb * 1.25} fill={cor} stroke={C.linha} strokeWidth={sw} />
          <circle cx={x + wob - rb * 0.25} cy={yc - rb * 0.4} r={rb * 0.25} fill={brilho} />
        </g>
      )}
      <path d={`M${x - larg * 0.2} ${y + 2} Q${x - larg * 0.15 + wob * 0.3} ${y + Lq * 0.4} ${x + wob * 0.5 - larg * 0.12} ${y + Lq * 0.7}`} stroke={brilho} strokeWidth={Math.max(1.5, larg * 0.16)} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d={`M${x + larg * 0.25} ${y + Lq * 0.2} Q${x + larg * 0.2 + wob * 0.3} ${y + Lq * 0.55} ${x + wob + larg * 0.1} ${y + Lq * 0.85}`} stroke={sombra} strokeWidth={Math.max(1.5, larg * 0.14)} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/* ================================================================== PNEU */
/** PNEU — borracha com banda de rodagem (blocos/sulcos), espessura 3/4, aro de metal + calota com 5 parafusos.
 *  Origem no centro (Ø ≈ 270). `gira` = graus (roda). `derrete` 0..1: a borracha amolece, ondula, cede pra baixo,
 *  escorre em fios com gotas e some (0,78→1); o metal enferruja (0,15→0,65), ganha manchas, furos (0,4→),
 *  lascas (0,6→), a calota cai (0,8→) e o aro racha, sobrando só o arco quebrado. */
export const Pneu: React.FC<{ derrete?: number; gira?: number; a?: number; seed?: number }> = ({ derrete = 0, gira = 0, a = 0, seed = 1 }) => {
  const idM = useUid("pm");
  const d = c01(derrete);
  const R0 = 132, RI = 82, RH = 60;
  const borr = 1 - c01((d - 0.75) / 0.22);
  const esp = (R0 - RI) * (1 - 0.45 * suave(c01(d / 0.75))) * (0.35 + 0.65 * borr);
  const ond = d * 10, sag = d * 30;
  const N = 168, NB = 30;
  const contorno = (sulco = true) => {
    const pts: string[] = [];
    for (let j = 0; j < N; j++) {
      const th = (j / N) * Math.PI * 2;
      const fase = ((((th * 180) / Math.PI - gira) / 360) * NB % 1 + 1) % 1;
      const bloco = sulco && fase > 0.6 ? 8.5 * (1 - d * 0.85) : 0;
      const r = RI + esp - bloco + ruido2(th * 3 + a * 0.7, seed) * ond;
      const sn = Math.sin(th);
      pts.push(`${n1(Math.cos(th) * r * (1 + d * 0.05))} ${n1(sn * r + sag * Math.pow(Math.max(0, sn), 2.5))}`);
    }
    return "M" + pts.join(" L") + " Z";
  };
  const furo = circ(0, 0, RI - 3, false);
  const ru = suave(c01((d - 0.15) / 0.5));
  const mBase = mistura(C.metal, CP.ferrugem, ru), mS = mistura(C.metalS, CP.ferrugemS, ru), mB = mistura(C.metalB, CP.ferrugemB, ru);
  // aro: lascas (mordidas) e rachadura
  const lasc = c01((d - 0.58) / 0.3);
  const gap = 140 * suave(c01((d - 0.8) / 0.2));
  const mordidas = [20, 95, 160, 215, 280, 330].map((g, i) => ({ g, w: hE(i, seed, 10, 20), p: hE(i, seed + 1, 7, 15) * c01(lasc * 1.4 - i * 0.12) }));
  const rOut = (g: number) => {
    let r = RI;
    for (const m of mordidas) { const dd = Math.abs(((g - m.g + 540) % 360) - 180); if (dd < m.w) r -= m.p * (1 - dd / m.w) * (Math.floor(dd / 3) % 2 ? 0.6 : 1); }
    return r;
  };
  let aro: string;
  if (gap < 0.5) {
    const pts = Array.from({ length: 96 }, (_, j) => { const g = (j / 96) * 360; return `${n1(Math.cos(rad(g)) * rOut(g))} ${n1(Math.sin(rad(g)) * rOut(g))}`; });
    aro = "M" + pts.join(" L") + " Z " + circ(0, 0, RH, false);
  } else {
    const g0 = 300 + gap / 2, g1 = 300 + 360 - gap / 2, M = 80;
    const ext: string[] = [], inn: string[] = [];
    for (let j = 0; j <= M; j++) { const g = lerp(g0, g1, j / M); ext.push(`${n1(Math.cos(rad(g)) * rOut(g % 360))} ${n1(Math.sin(rad(g)) * rOut(g % 360))}`); }
    for (let j = M; j >= 0; j--) { const g = lerp(g0, g1, j / M); inn.push(`${n1(Math.cos(rad(g)) * RH)} ${n1(Math.sin(rad(g)) * RH)}`); }
    const zig = (g: number, s: number) => [0.3, 0.55, 0.8].map((u, i) => { const r = lerp(RI, RH, u), gg = g + (i % 2 ? s * 6 : -s * 2); return `${n1(Math.cos(rad(gg)) * r)} ${n1(Math.sin(rad(gg)) * r)}`; });
    aro = "M" + ext.join(" L") + " L" + zig(g1, 1).join(" L") + " L" + inn.join(" L") + " L" + zig(g0, -1).reverse().join(" L") + " Z";
  }
  const furos = [[40, 72, 7, 0.42], [150, 70, 6, 0.5], [250, 71, 6.5, 0.46], [100, 36, 8, 0.55], [200, 40, 7, 0.62], [320, 30, 6, 0.6], [10, 46, 5, 0.68]].map(([g, r, s, th], i) => ({
    x: Math.cos(rad(g)) * r, y: Math.sin(rad(g)) * r, r: s * suave(c01((d - th) / 0.25)) * (1 + 0.1 * Math.sin(a * 2 + i)), i,
  })).filter((f) => f.r > 0.4);
  const manchas = Array.from({ length: 9 }, (_, i) => ({ g: hE(i, seed + 4, 0, 360), r: hE(i, seed + 5, 20, 76), s: hE(i, seed + 6, 7, 16), op: c01((d - hE(i, seed + 7, 0.05, 0.4)) / 0.2) }));
  const calotaQ = c01((d - 0.8) / 0.14);
  const calotaOp = 1 - calotaQ;
  const fios = Array.from({ length: 7 }, (_, k) => {
    const g = 28 + k * 21 + hE(k, seed + 8, -6, 6), sn = Math.sin(rad(g));
    const r = RI + esp, px = Math.cos(rad(g)) * r * (1 + d * 0.05), py = sn * r + sag * Math.pow(sn, 2.5) - 4;
    const L = hE(k, seed + 9, 26, 95) * suave(c01((d - 0.05) / 0.5)) * borr;
    return { px, py, L, larg: hE(k, seed + 10, 11, 20) * (0.45 + 0.55 * borr), k };
  });
  return (
    <g>
      {/* espessura (lado de trás) */}
      {borr > 0 && <g opacity={borr} transform={`translate(15 9)`}><Massa d={contorno() + " " + furo} cor={C.borrachaS} sombra="#17151b" luz={8} brilho={null} /></g>}
      {/* metal: aro + calota (gira) com furos */}
      <mask id={idM} maskUnits="userSpaceOnUse" x={-200} y={-200} width={400} height={400}>
        <rect x={-200} y={-200} width={400} height={400} fill="#fff" />
        <g transform={`rotate(${n1(gira)})`}>{furos.map((f) => <path key={f.i} d={bolota(f.x, f.y, f.r, 7, 0.25, f.i)} fill="#000" />)}</g>
      </mask>
      <g mask={`url(#${idM})`}>
        <g transform={`rotate(${n1(gira)})`}>
          <Massa d={aro} cor={mBase} sombra={mS} luz={9} brilho={[-46, -52, 20, 7, -40]} corBrilho={mB} opBrilho={0.9}>
            {manchas.map((m, i) => m.op > 0 && <path key={i} d={bolota(Math.cos(rad(m.g)) * m.r, Math.sin(rad(m.g)) * m.r, m.s, 7, 0.3, i)} fill={CP.ferrugemS} opacity={m.op * (1 - ru * 0.5)} />)}
            <circle r={(RI + RH) / 2} fill="none" stroke={mS} strokeWidth={4} />
          </Massa>
        </g>
        {calotaOp > 0 && (
          <g transform={`translate(${n1(calotaQ * 14)} ${n1(entrada(calotaQ) * 70)}) rotate(${n1(gira + calotaQ * 50)})`} opacity={calotaOp}>
            <Massa d={circ(0, 0, RH - 3)} cor={mBase} sombra={mS} luz={10} brilho={[-22, -26, 16, 8, -40]} corBrilho={mB} opBrilho={0.9}>
              {manchas.slice(0, 5).map((m, i) => m.op > 0 && <path key={i} d={bolota(Math.cos(rad(m.g + 40)) * m.r * 0.5, Math.sin(rad(m.g + 40)) * m.r * 0.5, m.s * 0.8, 7, 0.3, i + 9)} fill={CP.ferrugemS} opacity={m.op} />)}
            </Massa>
            <circle r={44} fill="none" stroke={mS} strokeWidth={3.5} />
            <circle r={44} fill="none" stroke={mB} strokeWidth={2} transform="translate(-1.5 -1.5)" opacity={0.7} />
            {Array.from({ length: 5 }, (_, i) => {
              const g = (i / 5) * Math.PI * 2, x = Math.cos(g) * 29, y = Math.sin(g) * 29;
              const cai = c01((d - 0.6 - i * 0.04) / 0.15);
              return (
                <g key={i} transform={`translate(${n1(x)} ${n1(y + cai * 0)})`} opacity={1 - cai}>
                  <polygon points={Array.from({ length: 6 }, (_, j) => `${n1(Math.cos(j * 1.047) * 8)},${n1(Math.sin(j * 1.047) * 8)}`).join(" ")} fill={mistura(C.metal, CP.ferrugem, ru * 0.8)} stroke={C.linha} strokeWidth={2.6} />
                  <circle r={3.2} fill={mS} />
                  <circle cx={-2.6} cy={-2.6} r={1.8} fill="#fff" opacity={0.8} />
                </g>
              );
            })}
            <Massa d={circ(0, 0, 13)} cor={mB} sombra={mS} luz={4} brilho={[-4, -5, 4, 2.5, -40]} sw={SWD} />
          </g>
        )}
      </g>
      {/* contorno queimado dos furos */}
      <g transform={`rotate(${n1(gira)})`}>
        {furos.map((f) => <path key={f.i} d={bolota(f.x, f.y, f.r + 1, 7, 0.25, f.i)} fill="none" stroke={CP.ferrugemE} strokeWidth={3} />)}
      </g>
      {/* borracha (frente) */}
      {borr > 0 && (
        <g opacity={c01(borr * 1.4)}>
          <Massa d={contorno() + " " + furo} cor={mistura(C.borracha, "#2e2a33", d * 0.4)} sombra={C.borrachaS} luz={13} brilho={[-72, -78, 38, 11, -42]} corBrilho={C.borrachaB} opBrilho={0.7}>
            <g transform={`rotate(${n1(gira)})`} opacity={1 - d * 0.8}>
              <circle r={RI + esp * 0.42} fill="none" stroke={C.borrachaB} strokeWidth={3} opacity={0.45} />
              {Array.from({ length: 10 }, (_, i) => {
                const g0 = i * 36 + 6, r = RI + esp * 0.66;
                return <path key={i} d={`M${n1(Math.cos(rad(g0)) * r)} ${n1(Math.sin(rad(g0)) * r)} A${r} ${r} 0 0 1 ${n1(Math.cos(rad(g0 + 18)) * r)} ${n1(Math.sin(rad(g0 + 18)) * r)}`} stroke={C.borrachaB} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />;
              })}
            </g>
            {/* reflexo úmido escorrendo quando amolece */}
            {d > 0.1 && <path d={`M-100 20 Q-96 60 -70 92`} stroke={C.borrachaB} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 * d} />}
          </Massa>
          {/* sulcos da banda vistos na borda de cima */}
          <g opacity={1 - d}>
            {Array.from({ length: 9 }, (_, i) => {
              const g = 200 + i * 17 + ((gira % (360 / NB)) + 360 / NB) % (360 / NB), r = RI + esp - 4;
              return <line key={i} x1={n1(Math.cos(rad(g)) * r)} y1={n1(Math.sin(rad(g)) * r)} x2={n1(Math.cos(rad(g)) * (r - 12))} y2={n1(Math.sin(rad(g)) * (r - 12))} stroke={C.linha} strokeWidth={3} strokeLinecap="round" />;
            })}
          </g>
        </g>
      )}
      {/* fios de borracha escorrendo */}
      {d > 0.05 && borr > 0.05 && fios.map((f) => <PingoPendurado key={f.k} x={f.px} y={f.py} a={a} L={f.L} larg={f.larg} cor={C.borracha} sombra={C.borrachaS} brilho={C.borrachaB} seed={seed * 10 + f.k} per={hE(f.k, seed, 1.2, 2)} />)}
      {/* lascas de ferrugem caindo */}
      {d > 0.55 && Array.from({ length: 6 }, (_, i) => {
        const per = hE(i, seed + 11, 0.9, 1.5), off = h01(i, seed + 12) * per, q = (((a + off) / per) % 1 + 1) % 1;
        const g = hE(i, seed + 13, 0, 360), x0 = Math.cos(rad(g)) * 70, y0 = Math.sin(rad(g)) * 70;
        return <g key={i} transform={`translate(${n1(x0 + q * 20 * (i % 2 ? 1 : -1))} ${n1(y0 + 260 * q * q)}) rotate(${n1(q * 400 + i * 50)})`} opacity={(1 - q) * c01((d - 0.55) / 0.15)}><path d="M-7 -4 L6 -6 L8 3 L-3 6 Z" fill={CP.ferrugem} stroke={C.linha} strokeWidth={2.2} strokeLinejoin="round" /></g>;
      })}
    </g>
  );
};
const ruido2 = (x: number, seed: number) => {
  const i = Math.floor(x), f = x - i, h = (n: number) => { const v = Math.sin((n + seed * 131.7) * 127.1) * 43758.5453; return v - Math.floor(v); };
  return lerp(h(i), h(i + 1), suave(f)) * 2 - 1;
};

/* ================================================================== PARAFUSO */
/** Parafuso sextavado com arruela e rosca. Origem no centro (altura ≈ 125). `derrete` 0..1: enferruja,
 *  a rosca amolece, a ponta encurta pingando ferrugem. */
export const Parafuso: React.FC<{ derrete?: number; a?: number; seed?: number }> = ({ derrete = 0, a = 0, seed = 2 }) => {
  const d = c01(derrete);
  const ru = suave(c01(d / 0.6));
  const cor = mistura(C.metal, CP.ferrugem, ru), som = mistura(C.metalS, CP.ferrugemS, ru), bri = mistura(C.metalB, CP.ferrugemB, ru);
  const fim = 52 - 46 * suave(c01((d - 0.2) / 0.8));
  const haste = caminho([[-15, -30], [-15, fim * 0.5], [-14 + Math.sin(a * 3) * d * 2, fim], [-6, fim + 10 - d * 6], [0, fim + 13 - d * 8], [6, fim + 10 - d * 6], [14 + Math.sin(a * 3 + 1) * d * 2, fim], [15, fim * 0.5], [15, -30]], true, 0.4);
  return (
    <g>
      <Massa d={haste} cor={cor} sombra={som} luz={6} brilho={[-8, 0, 3, 24, 0]} corBrilho={bri} opBrilho={0.9}>
        {Array.from({ length: 10 }, (_, i) => {
          const y = -26 + i * 9;
          if (y > fim - 4) return null;
          return <path key={i} d={`M-16 ${y + 5} L16 ${y - 3}`} stroke={som} strokeWidth={3.4} opacity={1 - d * 0.7} />;
        })}
        {Array.from({ length: 4 }, (_, i) => <path key={"m" + i} d={bolota(hE(i, seed, -10, 10), hE(i, seed + 1, -20, fim - 6), hE(i, seed + 2, 4, 7), 6, 0.3, i)} fill={CP.ferrugemS} opacity={c01((d - i * 0.08) / 0.2) * 0.8} />)}
      </Massa>
      {d > 0.15 && <PingoPendurado x={0} y={fim + 8} a={a} L={14 + 26 * d} larg={9} cor={CP.ferrugem} sombra={CP.ferrugemS} brilho={CP.ferrugemB} seed={seed} per={1.3} />}
      {/* arruela */}
      <Massa d="M-40 -38 L40 -38 Q44 -38 44 -34 L44 -30 Q44 -26 40 -26 L-40 -26 Q-44 -26 -44 -30 L-44 -34 Q-44 -38 -40 -38 Z" cor={cor} sombra={som} luz={3} brilho={null} sw={SWD} />
      {/* cabeça sextavada */}
      <Massa d={`M-34 -64 Q-36 -64 -36 -60 L-36 -42 Q-36 -38 -32 -38 L32 -38 Q36 -38 36 -42 L36 -60 Q36 -64 32 -64 Z`} cor={cor} sombra={som} luz={6} brilho={[-24, -58, 8, 3, 0]} corBrilho={bri} opBrilho={0.9}>
        <rect x={-13} y={-66} width={26} height={30} fill={bri} opacity={0.35} />
        <path d={bolota(18, -50, 7, 6, 0.3, seed)} fill={CP.ferrugemS} opacity={c01(d / 0.3)} />
      </Massa>
      <Risco d="M-13 -62 L-13 -40 M13 -62 L13 -40" sw={2.6} />
    </g>
  );
};

/* ================================================================== FRASCO */
/** Frasco de laboratório (Erlenmeyer) com ácido verde emissivo borbulhando, ondinha na superfície, etiqueta "HCl".
 *  Origem na base (altura ≈ 215). `vapor` 0..1 = vapor verde saindo do gargalo. `nivel` 0..1. */
export const Frasco: React.FC<{ a?: number; vapor?: number; nivel?: number; seed?: number; rotulo?: string; inclina?: number }> = ({ a = 0, vapor = 0, nivel = 0.62, seed = 3, rotulo = "HCl", inclina = 0 }) => {
  const id = useUid("fr");
  const vidro = "M-24 -204 L-24 -140 Q-24 -132 -30 -122 L-80 -30 Q-92 -4 -66 0 L66 0 Q92 -4 80 -30 L30 -122 Q24 -132 24 -140 L24 -204 Z";
  const yS = -10 - nivel * 150;
  const onda = (k: number) => Array.from({ length: 21 }, (_, i) => { const x = -100 + i * 10; return `${x} ${n1(yS + Math.sin(x * 0.07 + a * 5 + k) * 3.5 + inclina * x * 0.25)}`; }).join(" L");
  const liq = `M-100 10 L${onda(0)} L100 10 Z`;
  return (
    <g>
      <clipPath id={id}><path d={vidro} /></clipPath>
      {/* luz do ácido (emissivo) */}
      <g filter="url(#glow)" opacity={0.75}><path d={vidro} fill={C.acidoBrilho} clipPath={`url(#${id})`} transform="translate(0 0)" /></g>
      <g clipPath={`url(#${id})`}>
        <rect x={-100} y={-220} width={200} height={230} fill={CP.vidro} opacity={0.35} />
        <path d={liq} fill={C.acido} />
        <path d={liq} fill={C.acidoS} transform="translate(14 12)" opacity={0.7} />
        <path d={`M${onda(0)}`} fill="none" stroke={C.acidoB} strokeWidth={6} />
        <path d={`M${onda(0)}`} fill="none" stroke={C.linha} strokeWidth={2.5} opacity={0.6} transform="translate(0 -3)" />
        {/* bolhas dentro */}
        {Array.from({ length: 9 }, (_, i) => {
          const per = hE(i, seed, 0.8, 1.6), q = (((a + h01(i, seed + 1) * per) / per) % 1 + 1) % 1;
          const x = hE(i, seed + 2, -55, 55) * (1 - q * 0.3) + Math.sin(a * 5 + i) * 4, y = -6 - q * (-yS - 10), r = hE(i, seed + 3, 3, 8) * (0.6 + q * 0.5);
          return <g key={i}><circle cx={n1(x)} cy={n1(y)} r={n1(r)} fill={C.acidoB} opacity={0.5} stroke={C.acidoEscuro} strokeWidth={1.6} /><circle cx={n1(x - r * 0.3)} cy={n1(y - r * 0.3)} r={n1(r * 0.3)} fill="#fff" /></g>;
        })}
        {/* reflexo do vidro */}
        <path d="M-60 -30 Q-58 -60 -26 -118" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-14 -196 L-14 -150" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
        <circle cx={-66} cy={-14} r={4} fill="#fff" opacity={0.8} />
        {/* marcas de medida */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${34 + i * 9} ${-50 - i * 22} l14 0`} stroke={C.linha} strokeWidth={2.4} strokeLinecap="round" opacity={0.6} />)}
      </g>
      <path d={vidro} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      {/* boca do frasco */}
      <Massa d="M-31 -214 Q-31 -220 -25 -220 L25 -220 Q31 -220 31 -214 L31 -206 Q31 -200 25 -200 L-25 -200 Q-31 -200 -31 -206 Z" cor={CP.vidro} sombra="#a9cfe0" luz={3} brilho={[-14, -214, 8, 2, 0]} sw={SWD + 0.6} />
      {/* bolhas estourando na boca (fervura) */}
      {/* etiqueta */}
      <g transform="rotate(-4 0 -62)">
        <Massa d="M-40 -86 L40 -86 Q46 -86 46 -80 L46 -44 Q46 -38 40 -38 L-40 -38 Q-46 -38 -46 -44 L-46 -80 Q-46 -86 -40 -86 Z" cor={C.branco} sombra="#e6dccf" luz={4} brilho={null} sw={SWD + 0.6} />
        <text x={8} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={C.linha}>{rotulo}</text>
        <path d="M-36 -52 L-24 -76 L-12 -52 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-24 -70 L-24 -61" stroke={C.linha} strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={-24} cy={-56.5} r={1.6} fill={C.linha} />
      </g>
      {vapor > 0 && <Vapor a={a} x={0} y={-226} cor={C.acidoB} n={9} alt={170} larg={40} tam={0.5} int={vapor * 0.85} brilha seed={seed + 30} voltas={1.3} />}
    </g>
  );
};

/* ================================================================== COLHER */
/** Colher de metal, vertical, concha pra baixo. Origem na ponta do cabo (topo); comprimento ≈ 180.
 *  `derrete` 0..1: a concha some de baixo pra cima com borda irregular chiando (verde) e pingando metal. */
export const Colher: React.FC<{ derrete?: number; a?: number; seed?: number }> = ({ derrete = 0, a = 0, seed = 4 }) => {
  const id = useUid("col");
  const d = c01(derrete);
  const forma = caminho([[0, -4], [11, 1], [13, 14], [9, 42], [6, 80], [5.5, 100], [14, 108], [24, 124], [26, 144], [20, 166], [8, 178], [0, 180], [-8, 178], [-20, 166], [-26, 144], [-24, 124], [-14, 108], [-5.5, 100], [-6, 80], [-9, 42], [-13, 14], [-11, 1]], true, 0.9);
  const yc = 184 - d * 90;
  const largEm = (y: number) => (y < 100 ? lerp(24, 11, y / 100) : y > 180 ? 0 : 2 * 25.5 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 142) / 38, 2))));
  const corte = `M-60 -30 L60 -30 L60 ${yc} ` + Array.from({ length: 13 }, (_, i) => { const x = 60 - i * 10; return `L${x} ${n1(yc + Math.sin(x * 0.3 + a * 7) * 3 + (i % 2 ? -3 : 2) * d)}`; }).join(" ") + " Z";
  const w = largEm(yc - 2);
  return (
    <g>
      <clipPath id={id}><path d={corte} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <Massa d={forma} cor={C.metal} sombra={C.metalS} luz={7} brilho={[-5, 40, 3, 30, 4]} corBrilho={C.metalB} opBrilho={0.95}>
          <ellipse cx={3} cy={146} rx={17} ry={27} fill={C.metalS} opacity={0.55} />
          <ellipse cx={-7} cy={134} rx={5} ry={12} fill="#fff" opacity={0.85} />
          {d > 0.05 && <rect x={-40} y={yc - 26} width={80} height={30} fill={mistura(C.metalS, C.acidoS, 0.5)} opacity={0.5 * c01(d * 3)} />}
        </Massa>
      </g>
      {d > 0.02 && w > 2 && (
        <g>
          <ellipse cx={0} cy={yc} rx={w / 2 + 8} ry={8} fill={C.acidoBrilho} filter="url(#glowP)" opacity={0.9} />
          {[[-0.12, 1, 10], [0.3, 0.5, 7]].map(([u, k, lg], i) => <PingoPendurado key={i} x={u * w} y={yc - 3} a={a} L={(10 + 26 * d) * k} larg={lg * Math.min(1, w / 30 + 0.3)} cor={C.metal} sombra={C.metalS} brilho={C.metalB} seed={seed * 7 + i} per={i ? 1.7 : 1.1} sw={2.6} />)}
          {Array.from({ length: 4 }, (_, i) => { const q = ((a * 2.2 + i * 0.27) % 1); return <circle key={i} cx={n1((h01(i, seed) - 0.5) * w)} cy={n1(yc - 4 - q * 28)} r={2.4 + q * 2.5} fill="none" stroke={C.acidoB} strokeWidth={1.8} opacity={1 - q} />; })}
        </g>
      )}
    </g>
  );
};

/* ================================================================== BARRA DE FERRO */
/** Barra de ferro escrita "FERRO". Origem no centro (onde a mão segura); 270 × 56.
 *  `derrete` 0..1: esquenta (cinza → laranja emissivo), as pontas entortam pra baixo (Dalí), afinam e pingam metal derretido. */
export const BarraFerro: React.FC<{ derrete?: number; a?: number; seed?: number; texto?: string }> = ({ derrete = 0, a = 0, seed = 5, texto = "FERRO" }) => {
  const id = useUid("bf");
  const d = c01(derrete);
  const dob = suave(c01((d - 0.22) / 0.78));
  const sag = 125 * dob, Lh = 135 * (1 - 0.22 * dob), W = 56;
  const N = 27;
  const pts: Pt[] = Array.from({ length: N }, (_, i) => {
    const u = (i / (N - 1)) * 2 - 1, x = u * Lh, ax = Math.abs(u);
    const cai = sag * Math.pow(ax, 1.9), puxa = sag * 0.32 * Math.pow(ax, 3);
    return [x - Math.sign(u) * puxa + Math.sin(a * 2 + i) * d * 2, cai + ruido2(i * 0.7 + a, seed) * d * 3];
  });
  const larg = (u: number) => { const ax = Math.abs(u * 2 - 1); return W * (1 - 0.42 * d * Math.pow(ax, 2.2)); };
  const k = suave(c01(d * 1.9));
  const cor = mistura(CP.ferro, CP.quente, k), som = mistura(CP.ferroS, CP.quenteS, k), bri = mistura(CP.ferroB, CP.quenteB, k);
  const corpo = fitaCap(pts, larg, lerp(0.22, 0.9, d));
  const meio = caminho(pts, false);
  const topo = caminho(pts.map((p) => [p[0], p[1] - W * 0.3 * (1 - 0.3 * d)] as Pt), false);
  const ini = pts[0], fim = pts[N - 1];
  return (
    <g>
      {d > 0.12 && <path d={corpo} fill="#ffb347" filter="url(#glow)" opacity={0.9 * c01((d - 0.12) * 2.2)} />}
      <Massa d={corpo} cor={cor} sombra={som} luz={9} brilho={null}>
        <path d={topo} stroke={bri} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
        {d > 0.2 && Array.from({ length: 5 }, (_, i) => <path key={i} d={bolota(hE(i, seed, -110, 110), hE(i, seed + 1, -10, 14) + sag * 0.4 * Math.pow(Math.abs(hE(i, seed, -1, 1)), 2), hE(i, seed + 2, 8, 14), 7, 0.35, i, a)} fill={CP.quenteB} opacity={0.55 * c01((d - 0.2) * 2)} />)}
      </Massa>
      <path id={id} d={meio} fill="none" />
      <text fontFamily={FONTE.titulo} fontSize={38} letterSpacing={4} fill={som} stroke={mistura(som, C.linha, 0.4)} strokeWidth={1.5} dy={13}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{texto}</textPath>
      </text>
      <text fontFamily={FONTE.titulo} fontSize={38} letterSpacing={4} fill={bri} opacity={0.55} dy={11} dx={-1.5}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{texto}</textPath>
      </text>
      {/* rebites nas pontas quando fria */}
      {d < 0.4 && [-1, 1].map((l) => <circle key={l} cx={l * (Lh - 22)} cy={l < 0 ? ini[1] * 0 : fim[1] * 0} r={4.5} fill={som} opacity={1 - d * 2.5} />)}
      {/* metal derretido pingando das pontas e da barriga */}
      {d > 0.28 && [ini, fim, pts[5], pts[N - 6], pts[Math.floor(N / 2) + 3]].map((p, i) => (
        <PingoPendurado key={i} x={p[0] + (i === 0 ? 6 : i === 1 ? -6 : 0)} y={p[1] + larg(i === 0 ? 0 : i === 1 ? 1 : 0.5) * 0.38} a={a} L={(i < 2 ? 30 : 12) * c01((d - 0.28) / 0.4) + (i < 2 ? 20 : 8) * d} larg={i < 2 ? 15 : 10} cor={CP.quente} sombra={CP.quenteS} brilho={CP.quenteB} seed={seed * 13 + i} per={hE(i, seed, 0.9, 1.4)} glow="#ffb347" />
      ))}
    </g>
  );
};
/** fita com tampa ajustável (capK pequeno = ponta reta) */
const fitaCap = (pts: Pt[], larg: (u: number) => number, capK: number) => {
  const n = pts.length, E: Pt[] = [], D: Pt[] = [];
  const dir = (i: number): Pt => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(n - 1, i + 1)]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; };
  for (let i = 0; i < n; i++) { const [dx, dy] = dir(i), w = larg(i / (n - 1)) / 2, p = pts[i]; E.push([p[0] - dy * w, p[1] + dx * w]); D.push([p[0] + dy * w, p[1] - dx * w]); }
  const [ax, ay] = dir(0), [bx, by] = dir(n - 1), w0 = larg(0) / 2, w1 = larg(1) / 2;
  return caminho([...E, [pts[n - 1][0] + bx * w1 * capK, pts[n - 1][1] + by * w1 * capK], ...D.reverse(), [pts[0][0] - ax * w0 * capK, pts[0][1] - ay * w0 * capK]], true, capK < 0.5 ? 0.55 : 1);
};

/* ================================================================== HAMBÚRGUER */
type Camada = { nome: string; y: number; w: number; h: number; cor: string; corB: string; alvo: [number, number, number, number, number]; desenho: React.ReactNode };
const camadasHamb = (a: number): Camada[] => [
  {
    nome: "paoBaixo", y: -20, w: 230, h: 40, cor: CP.pao, corB: CP.paoB, alvo: [0, 18, -6, 10, 0],
    desenho: (
      <g>
        <Massa d="M-112 -12 C-112 8 -100 20 -80 20 L80 20 C100 20 112 8 112 -12 Q112 -20 104 -20 L-104 -20 Q-112 -20 -112 -12 Z" cor={CP.pao} sombra={CP.paoS} luz={8} brilho={[-70, -2, 22, 5, -5]} corBrilho={CP.paoB}>
          <rect x={-112} y={-21} width={224} height={8} fill={CP.paoMiolo} />
        </Massa>
      </g>
    ),
  },
  {
    nome: "carne", y: -58, w: 246, h: 44, cor: CP.carneH, corB: CP.carneHB, alvo: [178, -30, 18, 130, 1],
    desenho: (
      <Massa d={bolota(0, 0, 122, 14, 0.04, 3, 0, 23)} cor={CP.carneH} sombra={CP.carneHS} luz={8} brilho={[-60, -10, 26, 5, -4]} corBrilho={CP.carneHB}>
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={hE(i, 2, -100, 100)} cy={hE(i, 3, -10, 12)} r={hE(i, 4, 2, 4)} fill={CP.carneHS} />)}
        {[-60, -10, 40, 90].map((x, i) => <path key={"g" + i} d={`M${x - 20} -16 L${x + 6} 14`} stroke="#3b1a0f" strokeWidth={5} opacity={0.45} strokeLinecap="round" />)}
      </Massa>
    ),
  },
  {
    nome: "queijo", y: -82, w: 240, h: 14, cor: CP.queijo, corB: "#fff0b0", alvo: [-178, -50, -22, 120, 0],
    desenho: (
      <Massa d={`M-120 -7 L120 -7 L116 6 L98 5 C96 ${16 + Math.sin(a * 3) * 2} 88 ${22 + Math.sin(a * 3) * 2} 84 6 L30 6 C28 14 20 14 18 6 L-50 6 C-54 ${24 + Math.sin(a * 2.4) * 2} -66 ${24 + Math.sin(a * 2.4) * 2} -70 6 L-116 6 Z`} cor={CP.queijo} sombra={CP.queijoS} luz={5} brilho={[-40, -4, 30, 2.5, 0]} corBrilho="#fff0b0" sw={SWD + 0.8}>
        <circle cx={40} cy={-1} r={3.5} fill={CP.queijoS} /><circle cx={-20} cy={0} r={2.5} fill={CP.queijoS} />
      </Massa>
    ),
  },
  {
    nome: "tomate", y: -93, w: 220, h: 16, cor: CP.tomate, corB: "#ff9b9b", alvo: [175, -185, 26, 90, 1],
    desenho: (
      <g>
        {[-52, 52].map((x) => (
          <Massa key={x} d={bolota(x, 0, 56, 10, 0.03, x, 0, 9)} cor={CP.tomate} sombra={CP.tomateS} luz={4} brilho={[x - 26, -3, 12, 2.5, 0]} corBrilho="#ff9b9b" sw={SWD + 0.8}>
            {[-28, -10, 10, 28].map((dx, i) => <ellipse key={i} cx={x + dx} cy={1} rx={4} ry={2.2} fill="#ffd0a8" />)}
          </Massa>
        ))}
      </g>
    ),
  },
  {
    nome: "alface", y: -104, w: 260, h: 20, cor: CP.alface, corB: CP.alfaceB, alvo: [-185, -190, -18, 100, 0],
    desenho: (
      <Massa d={caminho([...Array.from({ length: 14 }, (_, i) => [-128 + i * 19.7, -6 + (i % 2 ? -5 : 3) + Math.sin(a * 4 + i) * 1.5] as Pt), [130, 4], ...Array.from({ length: 14 }, (_, i) => [128 - i * 19.7, 10 + (i % 2 ? 7 : 0) + Math.sin(a * 4 + i * 1.3) * 1.5] as Pt), [-132, 2]], true, 0.8)} cor={CP.alface} sombra={CP.alfaceS} luz={5} brilho={[-60, -6, 30, 3, 0]} corBrilho={CP.alfaceB} sw={SWD + 1}>
        {[-90, -30, 30, 90].map((x, i) => <path key={i} d={`M${x} 10 q6 -8 14 -12`} stroke={CP.alfaceS} strokeWidth={2.4} fill="none" />)}
      </Massa>
    ),
  },
  {
    nome: "paoCima", y: -158, w: 240, h: 94, cor: CP.pao, corB: CP.paoB, alvo: [18, -235, 14, 80, 0],
    desenho: (
      <Massa d="M-118 38 C-122 -12 -80 -48 0 -48 C80 -48 122 -12 118 38 Q118 46 110 46 L-110 46 Q-118 46 -118 38 Z" cor={CP.pao} sombra={CP.paoS} luz={14} brilho={[-52, -26, 34, 12, -18]} corBrilho={CP.paoB}>
        {[[-60, -18, -20], [-26, -32, 10], [14, -36, -14], [50, -24, 25], [80, -6, -30], [-86, 6, 30], [-36, 0, -5], [2, -10, 40], [40, 4, -25], [-6, 18, 10], [74, 22, 15]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={7} ry={4} transform={`rotate(${r} ${x} ${y})`} fill="#fff4d6" stroke={CP.paoS} strokeWidth={1.6} />
        ))}
        <rect x={-120} y={38} width={240} height={10} fill={CP.paoMiolo} />
      </Massa>
    ),
  },
];

/** Hambúrguer: pão com gergelim, alface, tomate, queijo derretendo, carne, pão. Origem na base (240 × 210).
 *  `desmonta` 0..1: camadas saem em arco girando, em cascata (a carne gira 400°). `dissolve` 0..1: cada camada
 *  encolhe e vira bolhas que sobem e estouram. `a` = tempo (queijo/alface balançam, bolhas). */
export const Hamburguer: React.FC<{ desmonta?: number; dissolve?: number; a?: number; seed?: number }> = ({ desmonta = 0, dissolve = 0, a = 0, seed = 6 }) => {
  const cams = camadasHamb(a);
  const pos = cams.map((c, i) => {
    const kl = c01((desmonta - (cams.length - 1 - i) * 0.08) / 0.6), k = saida(kl);
    const [dx, dy, rot, h, flips] = c.alvo;
    const kd = c01((dissolve - i * 0.05) / 0.85);
    return { x: dx * k, y: c.y + dy * k - h * 4 * kl * (1 - kl), rot: rot * k + Math.sin(kl * Math.PI) * rot * 0.6, flip: Math.cos(kl * Math.PI * 2 * flips), kd, esc: 1 - 0.65 * suave(kd), op: 1 - c01((kd - 0.55) / 0.4) };
  });
  return (
    <g>
      {cams.map((c, i) => pos[i].op > 0 && (
        <g key={c.nome} transform={`translate(${n1(pos[i].x)} ${n1(pos[i].y)}) rotate(${n1(pos[i].rot)}) scale(${n1(pos[i].esc * 1000) / 1000} ${n1(pos[i].esc * (Math.abs(pos[i].flip) < 0.08 ? 0.08 * Math.sign(pos[i].flip || 1) : pos[i].flip) * 1000) / 1000})`} opacity={pos[i].op}>{c.desenho}</g>
      ))}
      {dissolve > 0 && cams.map((c, i) => (
        <g key={"b" + i}>
          {Array.from({ length: 14 }, (_, j) => {
            const th = hE(j, seed + i, 0, 0.6), bp = c01((pos[i].kd - th) / 0.4);
            if (bp <= 0 || bp >= 1) return null;
            const bx = pos[i].x + hE(j, seed + i + 1, -0.5, 0.5) * c.w * pos[i].esc + Math.sin(a * 4 + j) * 5;
            const by = pos[i].y + hE(j, seed + i + 2, -0.5, 0.5) * c.h - bp * hE(j, seed + i + 3, 50, 120);
            const r = hE(j, seed + i + 4, 7, 18) * Math.sin(Math.min(1, bp / 0.85) * Math.PI * 0.5);
            if (bp > 0.85) { const e = (bp - 0.85) / 0.15; return <circle key={j} cx={n1(bx)} cy={n1(by)} r={n1(r * (1 + e))} fill="none" stroke={c.corB} strokeWidth={3 * (1 - e)} />; }
            return <g key={j}><circle cx={n1(bx)} cy={n1(by)} r={n1(r)} fill={c.cor} fillOpacity={0.75} stroke={C.linha} strokeWidth={2.4} /><circle cx={n1(bx - r * 0.35)} cy={n1(by - r * 0.35)} r={n1(r * 0.28)} fill="#fff" opacity={0.85} /></g>;
          })}
        </g>
      ))}
    </g>
  );
};

/* ================================================================== BATATA / ALFACE */
/** Batata frita (palito 26 × 140, levemente torto, pontas tostadas). Origem no centro. `curva` = barriga (px). */
export const Batata: React.FC<{ curva?: number; comp?: number; seed?: number }> = ({ curva = 6, comp = 140, seed = 7 }) => {
  const L = comp / 2;
  const pts: Pt[] = Array.from({ length: 7 }, (_, i) => { const u = i / 6; return [curva * Math.sin(u * Math.PI) + hE(i, seed, -1, 1), -L + u * comp]; });
  const corpo = fitaCap(pts, (u) => 26 * (0.94 + 0.06 * Math.sin(u * 9 + seed)), 0.25);
  return (
    <Massa d={corpo} cor={CP.batata} sombra={CP.batataS} luz={6} brilho={[-6 + curva * 0.5, -10, 3, 40, 0]} corBrilho={CP.batataB} opBrilho={0.9}>
      <rect x={-30} y={-L - 10} width={60} height={20} fill={CP.batataT} opacity={0.8} />
      <rect x={-30} y={L - 9} width={60} height={20} fill={CP.batataT} opacity={0.7} />
      {[0.3, 0.55, 0.75].map((u, i) => <circle key={i} cx={curva * Math.sin(u * Math.PI) + hE(i, seed + 2, -6, 6)} cy={-L + u * comp} r={1.8} fill={CP.batataT} />)}
    </Massa>
  );
};

/** Folha de alface ondulada com nervuras. Origem no centro (≈ 180 × 130). `a` = tremula. */
export const Alface: React.FC<{ a?: number; seed?: number }> = ({ a = 0, seed = 8 }) => {
  const pts: Pt[] = Array.from({ length: 30 }, (_, i) => {
    const g = (i / 30) * Math.PI * 2, babado = 1 + 0.09 * (i % 2 ? 1 : -1) + 0.03 * Math.sin(a * 5 + i);
    const base = g > Math.PI * 0.35 && g < Math.PI * 0.65 ? 0.55 : 1;
    return [Math.cos(g) * 90 * babado * base, Math.sin(g) * 62 * babado * (g > 0 && g < Math.PI ? 0.9 : 1) - 6];
  });
  return (
    <g>
      <Massa d={caminho(pts, true, 0.85)} cor={CP.alface} sombra={CP.alfaceS} luz={10} brilho={[-40, -32, 26, 10, -20]} corBrilho={CP.alfaceB}>
        <path d={`M0 60 Q-6 10 ${4 + Math.sin(a * 3) * 2} -62`} stroke={CP.alfaceB} strokeWidth={8} fill="none" strokeLinecap="round" />
        {[-40, -10, 20].map((y, i) => <g key={i}><path d={`M${-2 - i} ${y + 20} Q-30 ${y} -62 ${y - 8}`} stroke={CP.alfaceS} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={`M${2 - i} ${y + 20} Q30 ${y} 62 ${y - 8}`} stroke={CP.alfaceS} strokeWidth={3} fill="none" strokeLinecap="round" /></g>)}
      </Massa>
      <Massa d="M-9 52 Q-10 70 -4 80 L6 80 Q10 70 9 52 Z" cor={CP.alfaceB} sombra={CP.alfaceS} luz={3} brilho={null} sw={SWD} />
    </g>
  );
};

/* ================================================================== RELÓGIO */
/** Relógio de parede (Ø 230). Origem no centro. `horas` (ex.: 3,5 = 3h30): minuteiro = horas×360°.
 *  `rapido` 0..1 = timelapse: rastro dos ponteiros, tremidinha e risquinhos de movimento. */
export const Relogio: React.FC<{ horas?: number; rapido?: number; a?: number; cor?: string; corS?: string }> = ({ horas = 10.2, rapido = 0, a = 0, cor = C.globi, corS = C.globiS }) => {
  const gM = (horas % 1) * 360, gH = (horas % 12) * 30;
  const tr: Pt = [Math.sin(a * 53) * 3 * rapido, Math.cos(a * 41) * 2 * rapido];
  const setor = (g: number, ab: number, r: number) => { const a0 = rad(g - 90 - ab), a1 = rad(g - 90); return `M0 0 L${n1(Math.cos(a0) * r)} ${n1(Math.sin(a0) * r)} A${r} ${r} 0 0 1 ${n1(Math.cos(a1) * r)} ${n1(Math.sin(a1) * r)} Z`; };
  return (
    <g transform={`translate(${n1(tr[0])} ${n1(tr[1])})`}>
      {/* pino na parede */}
      <path d="M-14 -112 L0 -128 L14 -112" fill="none" stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-130} r={6} fill={C.metal} stroke={C.linha} strokeWidth={3} />
      <Massa d={circ(0, 0, 112)} cor={cor} sombra={corS} luz={14} brilho={[-62, -70, 26, 10, -40]} />
      <Massa d={circ(0, 0, 88)} cor={C.branco} sombra="#e3d8cc" luz={8} brilho={null} sw={SW * 0.9} />
      {Array.from({ length: 60 }, (_, i) => {
        const g = rad(i * 6), grande = i % 15 === 0, med = i % 5 === 0, r1 = grande ? 66 : med ? 72 : 78;
        return <line key={i} x1={n1(Math.cos(g) * r1)} y1={n1(Math.sin(g) * r1)} x2={n1(Math.cos(g) * 82)} y2={n1(Math.sin(g) * 82)} stroke={C.linha} strokeWidth={grande ? 6 : med ? 4 : 1.8} strokeLinecap="round" />;
      })}
      {[["12", 0, -44], ["3", 47, 11], ["6", 0, 62], ["9", -47, 11]].map(([t, x, y]) => <text key={t as string} x={x as number} y={y as number} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={C.linha}>{t}</text>)}
      {rapido > 0 && <path d={setor(gM, 40 + 130 * rapido, 74)} fill={C.linha} opacity={0.16 * rapido} />}
      {rapido > 0 && <path d={setor(gH, 30 * rapido, 50)} fill={C.linha} opacity={0.12 * rapido} />}
      <g transform={`rotate(${n1(gH)})`}><path d="M-7 10 L-5 -46 Q0 -54 5 -46 L7 10 Z" fill={C.linha} /><path d="M-2 0 L-2 -40" stroke={cor} strokeWidth={2.5} strokeLinecap="round" /></g>
      <g transform={`rotate(${n1(gM)})`}><path d="M-4.5 14 L-3 -70 Q0 -76 3 -70 L4.5 14 Z" fill={C.linha} /></g>
      <circle r={9} fill={cor} stroke={C.linha} strokeWidth={3.5} />
      <circle cx={-2.5} cy={-2.5} r={2.5} fill="#fff" />
      {/* vidro */}
      <path d="M-62 -40 A74 74 0 0 1 -30 -70" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M-70 -14 A74 74 0 0 1 -68 -26" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      {rapido > 0.2 && [-1, 1].map((l) => (
        <g key={l} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={rapido}>
          <path d={`M${l * 130} -40 q${l * 12} 40 0 80`} fill="none" />
          <path d={`M${l * 150} -24 q${l * 8} 24 0 48`} fill="none" />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== PLACA DE OBRA */
/** Placa de obra amarela com borda zebrada, rebites e lâmpada de alerta piscando. Origem no chão (centro); 480 × 360.
 *  Texto padrão "OBRA PERMANENTE" / "DESDE O SEU NASCIMENTO". */
export const PlacaObra: React.FC<{ a?: number; titulo?: string; sub?: string; pisca?: boolean }> = ({ a = 0, titulo = "OBRA PERMANENTE", sub = "· DESDE O SEU NASCIMENTO ·", pisca = true }) => {
  const id = useUid("po");
  const X = -240, Y = -360, W = 480, H = 210, b = 22;
  const on = !pisca || Math.floor(a * 2.4) % 2 === 0;
  const moldura = `M${X} ${Y + 18} Q${X} ${Y} ${X + 18} ${Y} L${X + W - 18} ${Y} Q${X + W} ${Y} ${X + W} ${Y + 18} L${X + W} ${Y + H - 18} Q${X + W} ${Y + H} ${X + W - 18} ${Y + H} L${X + 18} ${Y + H} Q${X} ${Y + H} ${X} ${Y + H - 18} Z`;
  const miolo = `M${X + b} ${Y + b} L${X + W - b} ${Y + b} L${X + W - b} ${Y + H - b} L${X + b} ${Y + H - b} Z`;
  return (
    <g>
      {[-150, 150].map((x) => <Massa key={x} d={`M${x - 13} ${Y + H - 10} L${x + 13} ${Y + H - 10} L${x + 13} 0 L${x - 13} 0 Z`} cor={CP.madeira} sombra={CP.madeiraS} luz={6} brilho={[x - 6, -80, 3, 40, 0]} corBrilho={CP.madeiraB} />)}
      <ellipse cx={0} cy={4} rx={220} ry={14} fill="#3a0d1f" opacity={0.2} />
      <clipPath id={id}><path d={moldura} /></clipPath>
      <Massa d={moldura} cor={C.amarelo} sombra={C.amareloS} luz={10} brilho={null}>
        <g clipPath={`url(#${id})`}>
          {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${X - 60 + i * 36} ${Y + H + 10} l70 ${-H - 20} l18 0 l-70 ${H + 20} Z`} fill={C.linha} />)}
        </g>
      </Massa>
      <Massa d={miolo} cor={C.amarelo} sombra={C.amareloS} luz={7} brilho={[X + 80, Y + 46, 40, 8, -8]} corBrilho={C.amareloB} sw={SW * 0.9}>
        <rect x={X + b} y={Y + H - b - 22} width={W - 2 * b} height={22} fill={C.amareloS} opacity={0.35} />
      </Massa>
      <text x={0} y={Y + 108} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={largTexto(titulo, "lon") * 52 > 400 ? 400 / largTexto(titulo, "lon") : 52} fill={C.linha} letterSpacing={2}>{titulo}</text>
      <text x={0} y={Y + 152} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={23} fill={C.linha} letterSpacing={1}>{sub}</text>
      {[[X + 36, Y + 36], [X + W - 36, Y + 36], [X + 36, Y + H - 36], [X + W - 36, Y + H - 36]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={7} fill={C.metal} stroke={C.linha} strokeWidth={2.6} /><path d={`M${x - 4} ${y} L${x + 4} ${y}`} stroke={C.linha} strokeWidth={2} /></g>)}
      {/* lâmpada de alerta (emissivo) */}
      <g transform={`translate(${X + W - 40} ${Y - 4})`}>
        {on && <circle cx={0} cy={-22} r={46} fill="#ffb02e" filter="url(#glow)" opacity={0.9} />}
        <Massa d="M-22 0 L-22 -20 A22 24 0 0 1 22 -20 L22 0 Z" cor={on ? "#ffb02e" : "#c97a1c"} sombra={on ? "#ff8a2a" : "#9a5a12"} luz={5} brilho={[-8, -26, 6, 4, -30]} corBrilho="#fff6c2" sw={SWD + 0.8} />
        <Massa d="M-28 -2 L28 -2 L28 6 L-28 6 Z" cor={C.linha} sombra={C.linha} brilho={null} sw={SWD} />
        {on && [-50, -20, 20, 50].map((g, i) => <line key={i} x1={Math.sin(rad(g)) * 34} y1={-22 - Math.cos(rad(g)) * 34} x2={Math.sin(rad(g)) * 48} y2={-22 - Math.cos(rad(g)) * 48} stroke={C.linha} strokeWidth={4} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/* ================================================================== BABADOR / TALHERES */
/** Garfo (vertical, dentes pra cima). Origem no centro; 170 de comprimento. */
export const Garfo: React.FC = () => (
  <Massa d="M-20 -85 L-20 -50 Q-20 -30 -6 -24 L-5 70 Q0 80 5 70 L6 -24 Q20 -30 20 -50 L20 -85 L14 -85 L14 -52 L8 -52 L8 -85 L2.5 -85 L2.5 -52 L-2.5 -52 L-2.5 -85 L-8 -85 L-8 -52 L-14 -52 L-14 -85 Z" cor={C.metal} sombra={C.metalS} luz={5} brilho={[-3, 20, 2, 30, 0]} corBrilho={C.metalB} opBrilho={0.95} sw={SWD + 0.8} />
);
/** Faca (vertical, lâmina pra cima). Origem no centro; 170 de comprimento. */
export const Faca: React.FC = () => (
  <g>
    <Massa d="M-10 -16 L-10 -70 Q-10 -88 6 -88 Q14 -60 12 -16 Z" cor={C.metal} sombra={C.metalS} luz={4} brilho={[-3, -50, 2, 26, 0]} corBrilho={C.metalB} opBrilho={0.95} sw={SWD + 0.8} />
    <Massa d="M-12 -18 L12 -18 L11 72 Q0 84 -11 72 Z" cor={CP.madeira} sombra={CP.madeiraS} luz={5} brilho={[-5, 20, 2.5, 28, 0]} corBrilho={CP.madeiraB} sw={SWD + 0.8} />
    {[0, 30].map((y) => <circle key={y} cx={0} cy={y + 6} r={3} fill={C.metal} stroke={C.linha} strokeWidth={1.6} />)}
  </g>
);

/** Babador escrito "EU" (com cordinhas). Origem no meio do decote (topo); 200 × 210.
 *  `talheres` 0..1: garfo e faca aparecem dos lados (pop) apontados pra cima/dentro — "comer a si mesmo". */
export const Babador: React.FC<{ texto?: string; a?: number; talheres?: number }> = ({ texto = "EU", a = 0, talheres = 0 }) => {
  const forma = "M-80 -10 L-40 -10 A40 34 0 0 0 40 -10 L80 -10 C98 32 106 84 100 124 C94 176 54 200 0 200 C-54 200 -94 176 -100 124 C-106 84 -98 32 -80 -10 Z";
  const bal = Math.sin(a * 3) * 6;
  const tal = c01(talheres);
  return (
    <g>
      {/* cordinhas */}
      {[-1, 1].map((l) => <path key={l} d={`M${l * 62} -8 Q${l * 70} -46 ${l * (40 + bal)} -60 Q${l * 20} -70 ${l * (8 + bal * 0.5)} -54`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />)}
      {[-1, 1].map((l) => <path key={"c" + l} d={`M${l * 62} -8 Q${l * 70} -46 ${l * (40 + bal)} -60 Q${l * 20} -70 ${l * (8 + bal * 0.5)} -54`} fill="none" stroke={C.globi} strokeWidth={4} strokeLinecap="round" />)}
      <Massa d={forma} cor={C.branco} sombra="#e3d8cc" luz={12} brilho={[-56, 30, 14, 34, 14]}>
        <path d={forma} fill="none" stroke={C.globi} strokeWidth={7} strokeDasharray="1 13" strokeLinecap="round" transform="translate(0 96) scale(0.86) translate(0 -96)" />
        <circle cx={58} cy={150} r={5} fill="#c98a4a" opacity={0.6} /><circle cx={68} cy={160} r={3} fill="#c98a4a" opacity={0.6} />
      </Massa>
      <text x={0} y={140} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={98} fill={C.globi} stroke={C.linha} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke" letterSpacing={4}>{texto}</text>
      {tal > 0 && (
        <g>
          <g transform={`translate(${n1(lerp(-200, -150, saida(tal)))} 90) rotate(${n1(lerp(-60, 24, saida(tal)))}) scale(${n1(mola(tal * 1.2, 0, 10, 5) * 100) / 100})`}><Garfo /></g>
          <g transform={`translate(${n1(lerp(200, 150, saida(tal)))} 90) rotate(${n1(lerp(60, -24, saida(tal)))}) scale(${n1(mola(tal * 1.2, 0.05, 10, 5) * 100) / 100})`}><Faca /></g>
        </g>
      )}
    </g>
  );
};

/* ================================================================== ÍCONE DE REFEIÇÃO */
/** Medalhão de refeição (café / almoço / jantar). Origem no centro (Ø 170 + rótulo embaixo).
 *  `aceso` 0..1: do cinza apagado para cor + aro de luz + pulinho. */
export const IconeRefeicao: React.FC<{ tipo: "cafe" | "almoco" | "jantar"; aceso?: number; a?: number; rotulo?: boolean }> = ({ tipo, aceso = 1, a = 0, rotulo = true }) => {
  const k = c01(aceso);
  const corA = tipo === "cafe" ? "#ffb347" : tipo === "almoco" ? C.amarelo : "#6b5bd6";
  const corS = tipo === "cafe" ? "#e0822a" : tipo === "almoco" ? C.amareloS : "#4a3aa8";
  const cor = mistura("#8f8796", corA, k), som = mistura("#6d6878", corS, k);
  const pulo = 1 + 0.18 * Math.sin(Math.PI * k) * (k < 1 ? 1 : 0);
  const nome = tipo === "cafe" ? "CAFÉ" : tipo === "almoco" ? "ALMOÇO" : "JANTAR";
  return (
    <g transform={`scale(${n1(pulo * 100) / 100})`}>
      {k > 0 && <circle r={96} fill={corA} filter="url(#glow)" opacity={0.7 * k} />}
      {k > 0 && Array.from({ length: 12 }, (_, i) => { const g = rad(i * 30 + a * 20); return <line key={i} x1={n1(Math.cos(g) * 96)} y1={n1(Math.sin(g) * 96)} x2={n1(Math.cos(g) * (106 + 8 * k))} y2={n1(Math.sin(g) * (106 + 8 * k))} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={k} />; })}
      <Massa d={circ(0, 0, 84)} cor={cor} sombra={som} luz={12} brilho={[-40, -46, 20, 9, -40]} />
      <g>
        {tipo === "cafe" && (
          <g transform="translate(-6 12)">
            {[-14, 6].map((x, i) => <path key={i} d={`M${x} -40 q-8 -10 0 -20 q8 -10 0 -20`} fill="none" stroke={C.branco} strokeWidth={5} strokeLinecap="round" opacity={0.9} transform={`translate(0 ${Math.sin(a * 4 + i) * 3})`} />)}
            <path d="M28 -22 q24 0 22 18 q-2 16 -24 14" fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
            <path d="M28 -22 q24 0 22 18 q-2 16 -24 14" fill="none" stroke={C.branco} strokeWidth={6} strokeLinecap="round" />
            <Massa d="M-36 -32 L32 -32 L28 16 Q26 30 12 30 L-16 30 Q-30 30 -32 16 Z" cor={C.branco} sombra="#e3d8cc" luz={6} brilho={[-20, -14, 4, 10, 0]} sw={SW * 0.9} />
            <ellipse cx={-2} cy={-30} rx={32} ry={5} fill="#6b3a1e" stroke={C.linha} strokeWidth={3} />
          </g>
        )}
        {tipo !== "cafe" && (
          <g transform="translate(0 14)">
            {tipo === "almoco" ? (
              <g transform="translate(36 -44)">{Array.from({ length: 8 }, (_, i) => <line key={i} x1={Math.cos(rad(i * 45)) * 16} y1={Math.sin(rad(i * 45)) * 16} x2={Math.cos(rad(i * 45)) * 23} y2={Math.sin(rad(i * 45)) * 23} stroke={C.linha} strokeWidth={3.5} strokeLinecap="round" />)}<circle r={12} fill={mistura("#c9c2cf", "#fff3a0", k)} stroke={C.linha} strokeWidth={3} /></g>
            ) : (
              <g transform="translate(32 -46)"><path d="M6 -16 A17 17 0 1 0 14 12 A13 13 0 1 1 6 -16 Z" fill={mistura("#c9c2cf", "#fff3a0", k)} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" /><g transform="translate(-30 -6)"><path d={estrelaFofa(7)} fill={mistura("#c9c2cf", "#fff3a0", k)} stroke={C.linha} strokeWidth={2} /></g></g>
            )}
            <Massa d="M-52 0 A52 20 0 1 1 52 0 A52 20 0 1 1 -52 0 Z" cor={C.branco} sombra="#e3d8cc" luz={6} brilho={null} sw={SW * 0.9} />
            <ellipse cx={0} cy={-2} rx={34} ry={11} fill="none" stroke="#e3d8cc" strokeWidth={3} />
            {tipo === "almoco" ? <path d={bolota(0, -8, 22, 8, 0.12, 2, 0, 10)} fill={CP.carneH} stroke={C.linha} strokeWidth={3} /> : <path d={bolota(0, -8, 22, 8, 0.15, 5, 0, 9)} fill={CP.alface} stroke={C.linha} strokeWidth={3} />}
            <g transform="translate(-66 -8) rotate(-8) scale(0.36)"><Garfo /></g>
            <g transform="translate(66 -8) rotate(8) scale(0.36)"><Faca /></g>
          </g>
        )}
      </g>
      {k < 1 && <circle r={82} fill="#8f8796" opacity={(1 - k) * 0.45} />}
      {rotulo && <text x={0} y={128} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={30} fill={k > 0.5 ? C.branco : "#d8d2e6"} stroke={C.linha} strokeWidth={8} strokeLinejoin="round" paintOrder="stroke">{nome}</text>}
    </g>
  );
};

/* ================================================================== PLACAR / BALANÇA */
const Tijolo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Massa d="M-20 -30 Q-20 -34 -16 -34 L16 -34 Q20 -34 20 -30 L20 -2 Q20 2 16 2 L-16 2 Q-20 2 -20 -2 Z" cor="#ffd6c9" sombra="#e8a796" luz={5} brilho={[-10, -26, 5, 3, 0]} sw={SWD + 0.6} />
    <circle cx={4} cy={-16} r={7} fill="#8b4fc0" stroke={C.linha} strokeWidth={2.2} />
    <circle cx={2} cy={-18} r={2} fill="#fff" opacity={0.8} />
  </g>
);
const GotaMini: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -40 C6 -28 18 -18 18 -6 A18 16 0 0 1 -18 -6 C-18 -18 -6 -28 0 -40 Z" fill={C.acidoBrilho} filter="url(#glowP)" opacity={0.8} />
    <Massa d="M0 -40 C6 -28 18 -18 18 -6 A18 16 0 0 1 -18 -6 C-18 -18 -6 -28 0 -40 Z" cor={C.acido} sombra={C.acidoS} luz={4} brilho={[-6, -18, 3, 6, 20]} corBrilho={C.acidoB} sw={SWD + 0.6} />
    <circle cx={-5} cy={-10} r={2.2} fill={C.linha} /><circle cx={5} cy={-10} r={2.2} fill={C.linha} />
    <path d="M-5 -3 L-2 0 L1 -3 L4 0" fill="none" stroke={C.linha} strokeWidth={1.8} strokeLinejoin="round" />
  </g>
);

/** Balança-placar "RECONSTRÓI ▲ vs DESTRÓI ▼". Origem no chão (centro); ≈ 520 × 420.
 *  `lado` −1..1: >0 o prato da RECONSTRUÇÃO (esquerda) pesa e desce. `a` = balancinho. */
export const PlacarBalanca: React.FC<{ lado?: number; a?: number; esq?: string; dir?: string }> = ({ lado = 0, a = 0, esq = "RECONSTRÓI", dir = "DESTRÓI" }) => {
  const PIV: Pt = [0, -330], L = 220;
  const ang = -lado * 13 + Math.sin(a * 2.6) * 1.2;
  const pontas = [-1, 1].map((l) => [PIV[0] + Math.cos(rad(ang)) * L * l, PIV[1] + Math.sin(rad(ang)) * L * l] as Pt);
  const Prato: React.FC<{ p: Pt; l: number }> = ({ p, l }) => {
    const py = p[1] + 110;
    const corT = l < 0 ? "#3fbf6a" : C.verm;
    return (
      <g>
        <path d={`M${p[0]} ${p[1]} L${p[0] - 70} ${py} M${p[0]} ${p[1]} L${p[0] + 70} ${py}`} stroke={C.linha} strokeWidth={4} />
        <circle cx={p[0]} cy={p[1]} r={7} fill={C.metal} stroke={C.linha} strokeWidth={3} />
        {l < 0 ? <g><Tijolo x={p[0] - 28} y={py} /><Tijolo x={p[0] + 14} y={py} /><Tijolo x={p[0] - 7} y={py - 34} s={0.95} /></g> : <g><GotaMini x={p[0] - 20} y={py} /><GotaMini x={p[0] + 22} y={py} s={0.85} /></g>}
        <Massa d={`M${p[0] - 82} ${py - 2} L${p[0] + 82} ${py - 2} Q${p[0] + 70} ${py + 30} ${p[0]} ${py + 30} Q${p[0] - 70} ${py + 30} ${p[0] - 82} ${py - 2} Z`} cor={C.metal} sombra={C.metalS} luz={6} brilho={[p[0] - 40, py + 6, 18, 4, 0]} corBrilho={C.metalB} />
        {/* plaquinha */}
        <g transform={`translate(${p[0]} ${py + 58})`}>
          <Massa d="M-92 -22 Q-92 -28 -86 -28 L86 -28 Q92 -28 92 -22 L92 22 Q92 28 86 28 L-86 28 Q-92 28 -92 22 Z" cor={C.branco} sombra="#e3d8cc" luz={4} brilho={null} sw={SWD + 1} />
          <text x={10} y={9} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={largTexto(l < 0 ? esq : dir, "lon") * 28 > 140 ? 140 / largTexto(l < 0 ? esq : dir, "lon") : 28} fill={C.linha}>{l < 0 ? esq : dir}</text>
          <path d={l < 0 ? "M-82 8 L-70 -12 L-58 8 Z" : "M-82 -10 L-58 -10 L-70 10 Z"} fill={corT} stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
        </g>
      </g>
    );
  };
  return (
    <g>
      <ellipse cx={0} cy={4} rx={130} ry={14} fill="#3a0d1f" opacity={0.2} />
      <Massa d="M-90 0 L90 0 L60 -40 L-60 -40 Z" cor={C.roxo} sombra="#26112f" luz={6} brilho={[-40, -30, 18, 3, 0]} corBrilho="#7a5a90" />
      <Massa d={`M-12 -40 L12 -40 L10 ${PIV[1]} L-10 ${PIV[1]} Z`} cor={C.metal} sombra={C.metalS} luz={6} brilho={[-5, -180, 2, 90, 0]} corBrilho={C.metalB} />
      <g transform={`rotate(${n1(ang)} ${PIV[0]} ${PIV[1]})`}>
        <Massa d={`M${-L - 10} ${PIV[1] - 9} L${L + 10} ${PIV[1] - 9} Q${L + 16} ${PIV[1]} ${L + 10} ${PIV[1] + 9} L${-L - 10} ${PIV[1] + 9} Q${-L - 16} ${PIV[1]} ${-L - 10} ${PIV[1] - 9} Z`} cor={C.amarelo} sombra={C.amareloS} luz={5} brilho={[-100, PIV[1] - 4, 60, 2.5, 0]} corBrilho={C.amareloB} />
      </g>
      {pontas.map((p, i) => <Prato key={i} p={p} l={i ? 1 : -1} />)}
      {/* VS no pivô */}
      <g transform={`translate(${PIV[0]} ${PIV[1]})`}>
        <Massa d={circ(0, 0, 34)} cor={C.globi} sombra={C.globiS} luz={6} brilho={[-12, -16, 8, 4, -30]} corBrilho={C.globiB} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={C.branco} stroke={C.linha} strokeWidth={5} paintOrder="stroke">VS</text>
      </g>
    </g>
  );
};

/* ================================================================== BALÃO DE FALA */
/** Balão de fala fofo (borda de bolinhas), texto Montserrat (ou à mão), rabicho até `rabo` (relativo ao centro).
 *  Origem no centro do balão. Entra com pop (mola + squash) a partir do rabicho em `t`. `icone` "musculo" = bíceps. */
export const BalaoFala: React.FC<{ texto: string; a?: number; t?: number; rabo?: Pt; tam?: number; fonte?: "mon" | "mao"; cor?: string; icone?: "musculo"; larg?: number }> = ({
  texto, a = 99, t = -99, rabo = [-120, 140], tam = 40, fonte = "mon", cor = C.branco, icone, larg,
}) => {
  const linhas = texto.split("\n");
  const fam = fonte === "mon" ? FONTE.legenda : FONTE.mao;
  const tl = Math.max(...linhas.map((l) => largTexto(l, fonte === "mon" ? "mon" : "cav"))) * tam;
  const ic = icone ? tam * 1.9 : 0;
  const W = larg ?? tl + ic + tam * 1.6, H = linhas.length * tam * 1.2 + tam * 1.3;
  const s = a - t, m = t < -90 ? 1 : mola(a, t, 13, 6.5);
  if (m <= 0.001) return null;
  const sq = t < -90 ? 0 : Math.exp(-6 * s) * Math.sin(s * 20) * 0.12;
  const pts: Pt[] = Array.from({ length: 22 }, (_, i) => {
    const g = (i / 22) * Math.PI * 2, c = Math.cos(g), sn = Math.sin(g);
    const k = 1 + (i % 2 ? 0.035 : -0.015);
    return [Math.sign(c) * Math.pow(Math.abs(c), 0.7) * (W / 2) * k, Math.sign(sn) * Math.pow(Math.abs(sn), 0.7) * (H / 2) * k];
  });
  const corpo = caminho(pts, true, 1);
  const ga = Math.atan2(rabo[1], rabo[0]);
  const bx = Math.cos(ga) * W * 0.3, by = Math.sin(ga) * H * 0.3, perp: Pt = [-Math.sin(ga), Math.cos(ga)], bw = Math.min(W, H) * 0.16;
  const cauda = `M${n1(bx + perp[0] * bw)} ${n1(by + perp[1] * bw)} Q${n1(bx + rabo[0] * 0.35 + perp[0] * bw * 0.2)} ${n1(by + rabo[1] * 0.35 + perp[1] * bw * 0.2)} ${n1(rabo[0])} ${n1(rabo[1])} Q${n1(bx + rabo[0] * 0.45 - perp[0] * bw * 0.6)} ${n1(by + rabo[1] * 0.45 - perp[1] * bw * 0.6)} ${n1(bx - perp[0] * bw)} ${n1(by - perp[1] * bw)} Z`;
  const ox = rabo[0] * (1 - m), oy = rabo[1] * (1 - m);
  return (
    <g transform={`translate(${n1(ox)} ${n1(oy)}) scale(${n1(m * (1 + sq) * 1000) / 1000} ${n1(m * (1 - sq) * 1000) / 1000})`}>
      <path d={cauda} fill={C.linha} stroke={C.linha} strokeWidth={SW * 2} strokeLinejoin="round" />
      <Massa d={corpo} cor={cor} sombra={mistura(cor, C.linha, 0.12)} luz={10} brilho={[-W * 0.32, -H * 0.24, W * 0.08, H * 0.07, -25]} />
      <path d={cauda} fill={mistura(cor, C.linha, 0.05)} />
      {linhas.map((l, i) => (
        <text key={i} x={-ic / 2} y={(i - (linhas.length - 1) / 2) * tam * 1.2 + tam * 0.36} textAnchor="middle" fontFamily={fam} fontWeight={fonte === "mon" ? 800 : undefined} fontSize={tam} fill={C.linha}>{l}</text>
      ))}
      {icone === "musculo" && (
        <g transform={`translate(${n1(W / 2 - tam * 1.35)} ${n1(tam * 0.35)}) scale(${n1((tam / 40) * 0.9 * 100) / 100}) rotate(${n1(Math.sin(a * 6) * 5)})`}>
          <Massa d="M-34 18 C-36 4 -22 -6 -6 -4 C0 -18 8 -30 4 -40 C2 -48 14 -54 22 -48 C30 -42 30 -30 22 -24 L20 -16 C30 -12 36 0 32 12 C28 24 12 28 -2 26 L-30 26 Q-34 24 -34 18 Z" cor={C.pele} sombra={C.peleS} luz={5} brilho={[0, -2, 8, 5, -20]} corBrilho={C.peleB} sw={SWD + 0.6} />
          <Risco d="M2 4 Q10 -4 18 2" sw={2.6} />
          <Risco d="M10 -46 Q14 -40 12 -34" sw={2.2} />
        </g>
      )}
    </g>
  );
};

/* ================================================================== SETA À MÃO */
/** Seta à mão de `de` até `ate` (coords absolutas), barriga `curva`, contorno escuro + miolo colorido,
 *  `prog` 0..1 desenha o traço (dashoffset) e a ponta pula no fim. */
export const Seta: React.FC<{ de: Pt; ate: Pt; curva?: number; cor?: string; sw?: number; prog?: number; contorno?: boolean }> = ({ de, ate, curva = 0.25, cor = C.amarelo, sw = 9, prog = 1, contorno = true }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2, dx = ate[0] - de[0], dy = ate[1] - de[1];
  const c: Pt = [mx - dy * curva, my + dx * curva];
  const d = `M${n1(de[0])} ${n1(de[1])} Q${n1(c[0])} ${n1(c[1])} ${n1(ate[0])} ${n1(ate[1])}`;
  const L = Math.hypot(dx, dy) * (1 + Math.abs(curva) * 0.8) + 10;
  const p = c01(prog), ang = Math.atan2(ate[1] - c[1], ate[0] - c[0]);
  const pc = c01((p - 0.85) / 0.15), k = pc > 0 ? 0.6 + 0.4 * saida(pc) + 0.2 * Math.sin(pc * Math.PI) : 0;
  const cab = `M${n1(ate[0] + Math.cos(ang + 2.55) * sw * 4.2 * k)} ${n1(ate[1] + Math.sin(ang + 2.55) * sw * 4.2 * k)} L${n1(ate[0])} ${n1(ate[1])} L${n1(ate[0] + Math.cos(ang - 2.55) * sw * 4.2 * k)} ${n1(ate[1] + Math.sin(ang - 2.55) * sw * 4.2 * k)}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {contorno && <path d={d} stroke={C.linha} strokeWidth={sw * 2.1} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />}
      <path d={d} stroke={cor} strokeWidth={sw} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {k > 0 && contorno && <path d={cab} stroke={C.linha} strokeWidth={sw * 2.1} />}
      {k > 0 && <path d={cab} stroke={cor} strokeWidth={sw} />}
    </g>
  );
};

export { clarear };
