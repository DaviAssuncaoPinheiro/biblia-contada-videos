// Ep. 18 — peças da PARTE 5 (item 4 "CONHECER", objeção e final na porta). Estilo Mascote v2: traço #3b2416, cor chapada.
// Voce (a Ovelha "você" posicionada, sem terno por padrão), Lupa, FolhaFrase (as duas frases de Jesus no papel),
// Quarto5 (quarto à noite/amanhecer), FioLuz (fio de luz da oração),
// Buraco5 (fundo + boca da frente), Casinha5 (casa com janela acesa), Raios5 (leque de raios de glória), Pasto5 (pasto v2).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { SS } from "../../estilo/dinamica";
import { Fio } from "../../estilo/v2/base";
import { Arvore2, Ceu2, Cipreste2, Estrelas2, Flores2, Lua2, Morro2, Nuvem2, Sol2, TipoCeu, Tufos } from "../../estilo/v2/cenario2";
import { Em, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Cama, Coberta } from "../15-deus-guarda-suas-lagrimas/elenco";
import { OvelhaTerno, OvelhaTernoProps } from "./terno";
import { OURO } from "./porta";

const L = "#3b2416";
type Pt = [number, number];
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const c01 = (x: number) => lim(x, 0, 1);
const f1 = (n: number) => n.toFixed(1);

/** a Ovelha "você" posicionada (mesmo contrato do Ov: `olho` em px vira olhar + vira). Sem terno e sem crachá por padrão (item 4 e final). */
export const Voce: React.FC<Omit<OvelhaTernoProps, "olhar"> & { x: number; y: number; s?: number; ss?: Pt; rot?: number; esp?: boolean; a: number; k?: number; olho?: Pt; pulo?: number }> = ({
  x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 3, olho = [0, 0], pulo = 0, vira, terno = 0, cracha = false, ...p
}) => (
  <Em x={x} y={y - pulo * s} s={s} rot={rot} espelho={esp}><SS s={ss}>
    <OvelhaTerno piscar={pisca(a, k)} olhar={[lim(olho[0] * 0.16, -3.5, 3.5), lim(olho[1] * 0.16, -3.5, 3.5)]} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} terno={terno} cracha={cracha} {...p} />
  </SS></Em>
);

/** lupa; origem = ponta do cabo (a mão), a lente fica para cima e para a direita */
export const Lupa: React.FC<{ r?: number }> = ({ r = 52 }) => (
  <g transform={`translate(${r * 1.9} ${-r * 1.9})`}>
    <path d={`M${-r * 0.72} ${r * 0.72} L${-r * 1.9} ${r * 1.9}`} stroke={L} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${-r * 0.72} ${r * 0.72} L${-r * 1.9} ${r * 1.9}`} stroke="#8a5631" strokeWidth={15} strokeLinecap="round" />
    <circle r={r} fill="#e4f2f4" fillOpacity={0.55} stroke={L} strokeWidth={17} />
    <circle r={r} fill="none" stroke="#d9a441" strokeWidth={8} />
    <path d={`M${-r * 0.55} ${-r * 0.2} q${r * 0.15} ${-r * 0.35} ${r * 0.5} ${-r * 0.42}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

const opW = (a: number, t: number) => c01((a - t + 0.03) / 0.12);
/**
 * Folha de papel com as duas frases (centro na origem, 1200 × 600). Linha 1 "VOCÊS NÃO ME CONHECERAM" (palavra por palavra em `w1`),
 * riscada em `risca`; linha 2 "EU NUNCA CONHECI VOCÊS" (palavras em `w2`), "EU" vermelho com círculo à mão.
 */
export const FolhaFrase: React.FC<{ a: number; w1: number[]; w2: number[]; risca: number }> = ({ a, w1, w2, risca }) => {
  const p1 = ["VOCÊS ", "NÃO ", "ME ", "CONHECERAM"], p2 = ["EU ", "NUNCA ", "CONHECI ", "VOCÊS"];
  const kR = c01((a - risca) / 0.24);
  const kEu = c01((a - w2[0] - 0.12) / 0.3);
  const y1 = -95, y2 = 175;
  // círculo à mão em volta do "EU" (desenhado progressivamente)
  const circ = Array.from({ length: 41 }, (_, i) => {
    const t = (i / 40) * kEu * Math.PI * 2.15 - 2.3;
    return `${i ? "L" : "M"}${f1(-468 + Math.cos(t) * 104)} ${f1(y2 - 40 + Math.sin(t) * 78)}`;
  }).join(" ");
  return (
    <g>
      <path d="M-608 -296 L604 -306 L612 300 L-600 308 Z" transform="translate(14 16)" fill={L} opacity={0.22} />
      <path d="M-608 -296 L604 -306 L612 300 L-600 308 Z" fill="#fbf3df" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-560 -222 L560 -228 M-560 30 L560 26" stroke="#c9b28c" strokeWidth={3} opacity={0.7} />
      <text x={0} y={y1} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={96} textLength={1060} lengthAdjust="spacing">
        {p1.map((t, i) => <tspan key={i} fill={kR > 0 ? "#7d6a5c" : L} fillOpacity={opW(a, w1[i])}>{t}</tspan>)}
      </text>
      {kR > 0 && (
        <path d={`M-560 ${y1 - 30} Q${-560 + 560 * kR} ${y1 - 44} ${-560 + 1130 * kR} ${y1 - 34}`} stroke={COR.verm} strokeWidth={17} fill="none" strokeLinecap="round" />
      )}
      <text x={0} y={y2} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={116} textLength={1100} lengthAdjust="spacing">
        {p2.map((t, i) => <tspan key={i} fill={i === 0 ? COR.verm : L} fillOpacity={opW(a, w2[i])}>{t}</tspan>)}
      </text>
      {kEu > 0 && <path d={circ} stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {/* estouro curto quando o "EU" entra */}
      {a >= w2[0] && a < w2[0] + 0.3 && (
        <g stroke={COR.verm} strokeWidth={9 * (1 - (a - w2[0]) / 0.3)} strokeLinecap="round">
          {Array.from({ length: 9 }, (_, i) => {
            const g = (i / 9) * Math.PI * 2, r0 = 120 + (a - w2[0]) * 220, r1 = r0 + 44;
            return <line key={i} x1={-468 + Math.cos(g) * r0} y1={y2 - 40 + Math.sin(g) * r0 * 0.75} x2={-468 + Math.cos(g) * r1} y2={y2 - 40 + Math.sin(g) * r1 * 0.75} />;
          })}
        </g>
      )}
    </g>
  );
};

/** quarto (cenário de fundo, coordenadas de tela): parede, chão, janela à direita (céu noite → amanhecer com `dia`), cama azul. */
export const Quarto5: React.FC<{ id: string; dia: number }> = ({ id, dia }) => {
  const jx = 1330, jy = 200, jw = 370, jh = 430;
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1030} fill="#eadcbd" />
      <rect x={-200} y={640} width={2320} height={190} fill="#d8be93" />
      <path d="M-200 640 L2120 640" stroke={L} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <path key={i} d={`M${i * 200 - 60} 650 L${i * 200 - 60} 826`} stroke={L} strokeWidth={2.4} opacity={0.25} />)}
      <rect x={-200} y={826} width={2320} height={500} fill="#b98a5c" />
      <path d="M-200 826 L2120 826" stroke={L} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-200 ${880 + i * 70} L2120 ${880 + i * 70}`} stroke={L} strokeWidth={2.4} opacity={0.22} />)}
      {/* janela */}
      <defs><clipPath id={`${id}jan`}><rect x={jx} y={jy} width={jw} height={jh} /></clipPath></defs>
      <g clipPath={`url(#${id}jan)`}>
        <g opacity={1 - dia}>
          <g transform={`translate(${jx} ${jy}) scale(${jw / 1920} ${jh / 1080})`}><Ceu2 tipo="noite" id={`${id}cn`} /></g>
          <Estrelas2 n={14} seed={8} y1={jy + 260} />
          <Lua2 x={jx + 250} y={jy + 110} r={44} />
        </g>
        {dia > 0 && <g opacity={dia}>
          <g transform={`translate(${jx} ${jy}) scale(${jw / 1920} ${jh / 1080})`}><Ceu2 tipo="aurora" id={`${id}ca`} /></g>
          <Sol2 x={jx + 120} y={jy + 330} r={46} n={12} />
        </g>}
        <path d={`M${jx - 10} ${jy + 340} C${jx + 80} ${jy + 300} ${jx + 200} ${jy + 320} ${jx + jw + 10} ${jy + 300} L${jx + jw + 10} ${jy + jh} L${jx - 10} ${jy + jh} Z`} fill={dia > 0.5 ? "#9fb383" : "#34406a"} stroke={L} strokeWidth={2.6} />
      </g>
      <rect x={jx} y={jy} width={jw} height={jh} fill="none" stroke="#a37450" strokeWidth={22} />
      <rect x={jx - 11} y={jy - 11} width={jw + 22} height={jh + 22} fill="none" stroke={L} strokeWidth={4.5} />
      <rect x={jx + 11} y={jy + 11} width={jw - 22} height={jh - 22} fill="none" stroke={L} strokeWidth={3} />
      <path d={`M${jx + jw / 2} ${jy} L${jx + jw / 2} ${jy + jh} M${jx} ${jy + jh * 0.48} L${jx + jw} ${jy + jh * 0.48}`} stroke="#a37450" strokeWidth={14} />
      <path d={`M${jx + jw / 2 - 7} ${jy + 10} L${jx + jw / 2 - 7} ${jy + jh - 10} M${jx + jw / 2 + 7} ${jy + 10} L${jx + jw / 2 + 7} ${jy + jh - 10}`} stroke={L} strokeWidth={2.6} opacity={0.7} />
      <path d={`M${jx - 40} ${jy + jh + 8} L${jx + jw + 40} ${jy + jh + 8} L${jx + jw + 30} ${jy + jh + 34} L${jx - 30} ${jy + jh + 34} Z`} fill="#a37450" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* cortinas */}
      {[-1, 1].map((l) => (
        <path key={l} d={l < 0 ? `M${jx - 70} ${jy - 40} L${jx + 40} ${jy - 40} C${jx + 10} ${jy + 140} ${jx + 20} ${jy + 330} ${jx - 20} ${jy + jh + 60} L${jx - 80} ${jy + jh + 60} C${jx - 60} ${jy + 300} ${jx - 80} ${jy + 120} ${jx - 70} ${jy - 40} Z`
          : `M${jx + jw + 70} ${jy - 40} L${jx + jw - 40} ${jy - 40} C${jx + jw - 10} ${jy + 140} ${jx + jw - 20} ${jy + 330} ${jx + jw + 20} ${jy + jh + 60} L${jx + jw + 80} ${jy + jh + 60} C${jx + jw + 60} ${jy + 300} ${jx + jw + 80} ${jy + 120} ${jx + jw + 70} ${jy - 40} Z`}
          fill="#c98f6e" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      ))}
      <path d={`M${jx - 100} ${jy - 44} L${jx + jw + 100} ${jy - 44}`} stroke={L} strokeWidth={10} strokeLinecap="round" />
      {/* quadrinho na parede */}
      <g transform="translate(300 330) rotate(-2)">
        <rect x={-90} y={-70} width={180} height={140} fill="#f6edd8" stroke="#a37450" strokeWidth={12} />
        <rect x={-96} y={-76} width={192} height={152} fill="none" stroke={L} strokeWidth={4} />
        <path d="M-60 40 L-20 -10 L10 20 L30 0 L64 40 Z" fill="#b5c793" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={40} cy={-30} r={14} fill="#f2c94c" stroke={L} strokeWidth={3} />
      </g>
      {/* cama */}
      <g transform="translate(1010 985) scale(1.05)"><Cama w={700} /><Coberta w={700} cor="#7fa3c4" /></g>
    </g>
  );
};

/** fio de luz dourada (bezier p0→c1→c2→p1) desenhado até `k` (0..1), com leve ondulação e uma faísca na ponta */
export const FioLuz: React.FC<{ p0: Pt; c1: Pt; c2: Pt; p1: Pt; k: number; a: number; larg?: number; op?: number }> = ({ p0, c1, c2, p1, k, a, larg = 1, op = 1 }) => {
  if (k <= 0) return null;
  const B = (t: number): Pt => {
    const u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0], u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1]];
  };
  const n = 48, pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.min(1, k);
    const [x, y] = B(t), [x2, y2] = B(Math.min(1, t + 0.01));
    const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1;
    const o = Math.sin(t * 26 - a * 7) * 7 * Math.sin(Math.PI * t);
    pts.push([x - (dy / d) * o, y + (dx / d) * o]);
  }
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${f1(x)} ${f1(y)}`).join(" ");
  const [hx, hy] = B(Math.min(1, k));
  return (
    <g opacity={op}>
      <path d={d} stroke={OURO.luz} strokeWidth={30 * larg} fill="none" strokeLinecap="round" opacity={0.55} filter="url(#bri2)" />
      <path d={d} stroke="#f2c94c" strokeWidth={9 * larg} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#fffbe8" strokeWidth={3.2 * larg} fill="none" strokeLinecap="round" />
      {k < 1 && <g>
        <circle cx={hx} cy={hy} r={34 * larg} fill={OURO.luz} opacity={0.8} filter="url(#bri2)" />
        <path d={`M${hx} ${hy - 22 * larg} L${hx + 5} ${hy - 5} L${hx + 22 * larg} ${hy} L${hx + 5} ${hy + 5} L${hx} ${hy + 22 * larg} L${hx - 5} ${hy + 5} L${hx - 22 * larg} ${hy} L${hx - 5} ${hy - 5} Z`} fill="#fffbe8" stroke="#d9a441" strokeWidth={2} />
      </g>}
    </g>
  );
};

/** buraco no chão: `parte` "fundo" (boca escura, desenhar antes de quem cai) e "frente" (a beirada da frente, desenhar depois). Centro na boca. */
export const Buraco5: React.FC<{ rx?: number; ry?: number; parte: "fundo" | "frente"; chao: string }> = ({ rx = 130, ry = 38, parte, chao }) =>
  parte === "fundo" ? (
    <g>
      <ellipse rx={rx} ry={ry} fill="#4a301f" stroke={L} strokeWidth={5} />
      <ellipse cx={0} cy={6} rx={rx * 0.8} ry={ry * 0.62} fill="#2e1d13" />
    </g>
  ) : (
    <g>
      <path d={`M${-rx - 2} 0 A${rx + 2} ${ry + 2} 0 0 0 ${rx + 2} 0 L${rx + 60} 0 L${rx + 60} 420 L${-rx - 60} 420 L${-rx - 60} 0 Z`} fill={chao} />
      <path d={`M${-rx} 0 A${rx} ${ry} 0 0 0 ${rx} 0`} fill="none" stroke={L} strokeWidth={5} />
      <Fio d={`M${-rx * 0.6} ${ry + 14} q${rx * 0.3} 8 ${rx * 0.6} 4 M${rx * 0.2} ${ry + 22} q${rx * 0.2} 6 ${rx * 0.4} 0`} sw={2.6} op={0.5} cor={L} />
    </g>
  );

/** casinha com a janela acesa (base no chão, centro; janela em (−8, −118)) */
export const Casinha5: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <g>
    <path d="M-120 0 L-120 -170 L120 -170 L120 0 Z" fill="#e9dcc0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-150 -160 L0 -280 L150 -160 Z" fill="#b8673f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-110 -170 L0 -258 L110 -170" fill="none" stroke={L} strokeWidth={2.4} opacity={0.4} />
    <rect x={44} y={-92} width={50} height={92} rx={6} fill="#8a5631" stroke={L} strokeWidth={4} />
    {luz > 0 && <rect x={-90} y={-170} width={100} height={110} fill={OURO.luz} opacity={0.55 * luz} filter="url(#bri2)" />}
    <rect x={-72} y={-150} width={64} height={64} fill={luz > 0 ? "#ffd77a" : "#34406a"} stroke={L} strokeWidth={4} />
    <path d="M-40 -150 L-40 -86 M-72 -118 L-8 -118" stroke={L} strokeWidth={3.4} />
  </g>
);

/** leque de raios de glória (cunhas claras) girando; origem = centro */
export const Raios5: React.FC<{ r?: number; n?: number; ang?: number; cor?: string; op?: number }> = ({ r = 1400, n = 18, ang = 0, cor = "#fff1c0", op = 0.55 }) => (
  <g transform={`rotate(${ang})`} opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const g0 = (i / n) * Math.PI * 2, g1 = g0 + (Math.PI / n) * 0.9;
      return <path key={i} d={`M0 0 L${f1(Math.cos(g0) * r)} ${f1(Math.sin(g0) * r)} L${f1(Math.cos(g1) * r)} ${f1(Math.sin(g1) * r)} Z`} fill={cor} />;
    })}
  </g>
);

/** pasto v2 (tela inteira): céu, sol, nuvens, 3 morros, árvore, tufos e flores. `sol` = altura do sol (y). */
export const Pasto5: React.FC<{ id: string; tipo: TipoCeu; sol?: number; solX?: number }> = ({ id, tipo, sol = 660, solX = 1180 }) => (
  <g>
    <Ceu2 tipo={tipo} id={`${id}c`} />
    <Sol2 x={solX} y={sol} r={78} cor={tipo === "aurora" ? "#fbd38a" : "#fbe2a0"} />
    <Nuvem2 x={380} y={230} s={1.1} cor={tipo === "aurora" ? "#fde7d6" : "#fffaf0"} />
    <Nuvem2 x={1660} y={170} s={0.8} espelha cor={tipo === "aurora" ? "#fde7d6" : "#fffaf0"} />
    <Morro2 longe d="M-100 720 C200 640 460 660 700 690 C960 640 1240 620 1500 670 C1700 640 1860 650 2020 680 L2020 1200 L-100 1200 Z" cor={tipo === "aurora" ? "#cdd0b6" : "#cfe0b8"} />
    <Cipreste2 x={1700} y={668} s={0.7} longe />
    <Cipreste2 x={1760} y={672} s={0.55} longe />
    <Morro2 d="M-100 820 C300 770 700 780 1000 810 C1300 790 1600 760 2020 790 L2020 1200 L-100 1200 Z" cor={tipo === "aurora" ? "#b7c492" : "#b9d08f"} />
    <Arvore2 x={210} y={800} s={0.95} seed={4} />
    <Morro2 d="M-100 900 C400 875 900 885 1300 905 C1600 895 1800 880 2020 890 L2020 1200 L-100 1200 Z" cor={tipo === "aurora" ? "#c9d49c" : "#c8dc9a"}>
      <Tufos pts={[[120, 1010], [470, 1060, 1.2], [1180, 1040], [1700, 1010, 1.1], [1860, 1070]]} />
      <Flores2 pts={[[90, 1050, 0.9], [1240, 1066, 0.8], [1780, 1040, 0.9]]} />
    </Morro2>
  </g>
);
