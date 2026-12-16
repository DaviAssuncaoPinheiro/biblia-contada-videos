// EP. 02 · peças auxiliares das CENAS 3 e 6 (motor: casa de máquinas dele/dela, Muques em atividade, lupa, odômetro, divisória).
// Tudo função pura do tempo `a` (s). Nada aqui é do ep. 01.
import React from "react";
import { C, Expr, FONTE, Massa, Pt, Risco, SW, SWD, c01, lerp, mola, piscar, respira, useUid } from "../../base";
import { h01, hE } from "../../fx";
import { Muque } from "../../personagens/muque";
import { ComidaEsteira } from "../../cenarios/casaMaquinas";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/* ------------------------------------------------------------------ LUPA (acessório do Glóbi na cena 3) */
/** Lupa de detetive: cabo na origem (mão), lente acima. `rot` gira tudo em volta da mão. */
export const Lupa: React.FC<{ rot?: number; a?: number; s?: number }> = ({ rot = 0, a = 0, s = 1 }) => (
  <g transform={`rotate(${f1(rot)}) scale(${s})`}>
    <path d="M0 10 L0 -46" stroke={C.linha} strokeWidth={22} strokeLinecap="round" />
    <path d="M0 10 L0 -46" stroke="#a8572a" strokeWidth={12} strokeLinecap="round" />
    <path d="M-3 4 L-3 -38" stroke="#e08a52" strokeWidth={3.5} strokeLinecap="round" />
    <rect x={-10} y={-60} width={20} height={18} rx={4} fill="#c9a24a" stroke={C.linha} strokeWidth={SWD} />
    <circle cx={0} cy={-106} r={50} fill="#c9a24a" stroke={C.linha} strokeWidth={SW} />
    <circle cx={0} cy={-106} r={39} fill="#bdf0ff" stroke={C.linha} strokeWidth={3} />
    <circle cx={0} cy={-106} r={39} fill="#fff" opacity={0.25 + 0.1 * Math.sin(a * 3)} />
    <path d="M-24 -116 A26 26 0 0 1 -8 -134" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={16} cy={-90} r={4} fill="#fff" opacity={0.8} />
  </g>
);

/* ------------------------------------------------------------------ APITO (acessório do Glóbi na cena 6: o "personal") */
/** apito pendurado num cordão (origem = ponto do cordão no pescoço). `sopra` 0…1 leva o apito à boca (dy). */
export const Apito: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <Massa d="M-16 -12 L18 -12 A14 14 0 0 1 18 16 L-4 16 A14 14 0 0 1 -16 -12 Z" cor="#ffc93c" sombra="#e09a12" luz={4} brilho={[-6, -6, 7, 3, 0]} sw={3.4} />
    <rect x={14} y={-14} width={18} height={12} rx={3} fill="#ffc93c" stroke={C.linha} strokeWidth={3} />
    <circle cx={2} cy={4} r={5} fill={C.linha} />
  </g>
);

/* ------------------------------------------------------------------ ODÔMETRO (crachá de kcal) */
/** Crachá escuro com "KCAL" e `n` tambores rolando. Origem = centro. `valor` contínuo (o último dígito rola). */
export const Odometro: React.FC<{ valor: number; n?: number; tam?: number; cor?: string; rotulo?: string; treme?: number; a?: number }> = ({ valor, n = 4, tam = 1, cor = "#ff8a2a", rotulo = "KCAL", treme = 0, a = 0 }) => {
  const id = useUid("odo");
  const dw = 44, H = 62, w = n * dw + 16;
  const v = Math.max(0, valor);
  const tx = treme * Math.sin(a * 70) * 2, ty = treme * Math.cos(a * 57) * 1.5;
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) scale(${tam})`}>
      <Massa d={`M${-w / 2 - 20} -58 L${w / 2 + 20} -58 A16 16 0 0 1 ${w / 2 + 36} -42 L${w / 2 + 36} 42 A16 16 0 0 1 ${w / 2 + 20} 58 L${-w / 2 - 20} 58 A16 16 0 0 1 ${-w / 2 - 36} 42 L${-w / 2 - 36} -42 A16 16 0 0 1 ${-w / 2 - 20} -58 Z`}
        cor="#3a2430" sombra="#24141c" luz={8} brilho={[-w / 2, -48, 40, 6, 0]} corBrilho="#8a6a7a" opBrilho={0.5} />
      <text x={-w / 2 - 14} y={-30} fontFamily={FONTE.titulo} fontSize={26} fill={cor} letterSpacing={2}>{rotulo}</text>
      <circle cx={w / 2 + 14} cy={-38} r={7} fill={cor} opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 6))} />
      <rect x={-w / 2} y={-20} width={w} height={H} rx={8} fill="#1a0e12" stroke={C.linha} strokeWidth={4} />
      <clipPath id={id}><rect x={-w / 2 + 8} y={-18} width={w - 16} height={H - 4} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: n }, (_, i) => {
          const k = n - 1 - i, unid = Math.pow(10, k);
          const base = Math.floor(v / unid) % 10, resto = v % unid;
          const rola = k === 0 ? v % 1 : c01((resto - (unid - 1)) / 1);
          const pos = base + rola, d0 = Math.floor(pos) % 10, fr = pos - Math.floor(pos);
          const cx = -w / 2 + 8 + i * dw + dw / 2;
          return (
            <g key={i}>
              <rect x={cx - dw / 2 + 2} y={-18} width={dw - 4} height={H - 4} fill={k === 0 ? "#fff0e0" : "#fffaf0"} />
              <g transform={`translate(0 ${f1(-fr * (H - 4))})`}>
                {[0, 1].map((j) => <text key={j} x={cx} y={30 + j * (H - 4)} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={44} fill={k === 0 ? "#d02a1a" : C.linha}>{(d0 + j) % 10}</text>)}
              </g>
              <rect x={cx - dw / 2 + 2} y={-18} width={dw - 4} height={12} fill="#000" opacity={0.22} />
              <rect x={cx - dw / 2 + 2} y={H - 34} width={dw - 4} height={12} fill="#000" opacity={0.22} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ DIVISÓRIA EM ZIGUE-ZAGUE */
/** pontos da divisória (x central `x`, dentes de `amp`, período `per`) de y −40 a 1120 */
export const ziguePts = (x: number, amp = 30, per = 120): Pt[] => {
  const pts: Pt[] = [];
  for (let y = -60, i = 0; y <= 1140; y += per / 2, i++) pts.push([x + (i % 2 ? amp : -amp), y]);
  return pts;
};
export const ziguePath = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ");
/** área à esquerda/direita da divisória (para clipPath) */
export const zigueLado = (pts: Pt[], lado: -1 | 1) => {
  const borda = lado < 0 ? -400 : 2400;
  return `M${borda} -100 L${ziguePath(pts).slice(1)} L${borda} 1200 Z`;
};
/** a divisória desenhada: faixa branca com contorno + rebites */
export const Divisoria: React.FC<{ pts: Pt[] }> = ({ pts }) => {
  const d = ziguePath(pts);
  return (
    <g>
      <path d={d} stroke={C.linha} strokeWidth={34} fill="none" strokeLinejoin="miter" />
      <path d={d} stroke="#fff4d6" strokeWidth={20} fill="none" strokeLinejoin="miter" />
      <path d={d} stroke="#ffc93c" strokeWidth={5} fill="none" strokeDasharray="10 16" strokeLinejoin="miter" />
    </g>
  );
};

/* ------------------------------------------------------------------ POEIRA de pouso */
export const Poeira: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; cor?: string; seed?: number }> = ({ a, t, x, y, tam = 1, cor = "#f6d3b8", seed = 3 }) => {
  const s = a - t;
  if (s < 0 || s > 0.7) return null;
  const p = s / 0.7;
  return (
    <g opacity={1 - p * p}>
      {Array.from({ length: 6 }, (_, i) => {
        const lado = i % 2 ? 1 : -1, k = Math.floor(i / 2);
        const dx = lado * (40 + k * 38 + 120 * (1 - Math.pow(1 - p, 2))) * tam, dy = -(10 + k * 12 + 40 * p) * tam;
        const r = (18 + k * 6) * tam * (0.6 + 0.8 * p);
        return <circle key={i} cx={f1(x + dx)} cy={f1(y + dy)} r={f1(r)} fill={cor} stroke={C.linha} strokeWidth={3} opacity={0.85} />;
      })}
      {[-1, 1].map((l) => <Risco key={l} d={`M${x + l * 60 * tam} ${y - 30 * tam} l${l * 40 * tam * (0.5 + p)} ${-20 * tam}`} sw={4} op={1 - p} />)}
    </g>
  );
};

/* ------------------------------------------------------------------ MUQUE EM ATIVIDADE */
export type Atv = "flexa" | "corre" | "polichinelo" | "joinha" | "danca" | "aponta" | "carrega" | "aquece" | "dorme" | "boceja" | "parado" | "acena";
export type MuqueCfg = { x: number; y: number; s: number; atv: Atv; seed?: number; chama?: number; fase?: number; vira?: number; expr?: Expr; olhar?: Pt };

/** Muque fazendo uma atividade em loop. Pés na origem. */
export const MuqueAtivo: React.FC<{ a: number; atv: Atv; seed?: number; chama?: number; fase?: number; vira?: number; expr?: Expr; olhar?: Pt; sq?: Pt; boca?: number; pisca?: number }> = ({
  a, atv, seed = 0, chama = 1, fase = 0, vira, expr, olhar, sq = [1, 1], boca, pisca,
}) => {
  const t = a + fase;
  let hop = 0, sx = 1, sy = respira(t, seed, 0.02, 2.4);
  let p: React.ComponentProps<typeof Muque> = { a: t, seed, chama, vira, expr, olhar };
  switch (atv) {
    case "flexa": {
      const k = 0.5 + 0.5 * Math.sin(t * 3.2);
      p = { ...p, forca: 0.55 + 0.45 * k, chama: chama * (1 + 0.25 * k), expr: expr ?? (k > 0.6 ? "determinado" : "ri") };
      sy *= 1 + 0.03 * k;
      break;
    }
    case "corre": p = { ...p, corre: true, suor: true, vel: 1.1 }; break;
    case "polichinelo": {
      const ph = t * Math.PI * 2 * 1.3, k = 0.5 - 0.5 * Math.cos(ph);
      p = { ...p, maoE: [lerp(-100, -128, k), lerp(-92, -318, k)], maoD: [lerp(100, 128, k), lerp(-92, -318, k)], passo: k * 0.9, fechaE: 0.2, fechaD: 0.2, expr: expr ?? "ri" };
      hop = -Math.abs(Math.sin(ph)) * 26;
      const ch = Math.max(0, Math.cos(ph * 2)) ; sx = 1 + 0.06 * ch; sy *= 1 - 0.06 * ch;
      break;
    }
    case "joinha": p = { ...p, joinha: true, expr: expr ?? (Math.sin(t * 0.9) > 0.3 ? "piscadinha" : "feliz") }; hop = -Math.abs(Math.sin(t * 3)) * 6; break;
    case "danca": {
      const g = Math.sin(t * 4.4);
      p = { ...p, vira: 0.45 * g, incl: 9 * g, maoE: [-110, g > 0 ? -280 : -150], maoD: [110, g > 0 ? -150 : -280], fechaE: 0.3, fechaD: 0.3, passo: 0.3 * g, expr: expr ?? "ri" };
      hop = -Math.abs(Math.cos(t * 4.4)) * 14;
      break;
    }
    case "aponta": p = { ...p, maoE: [-150, -300], dedoE: true, fechaE: 0.9, maoD: [92, -110], expr: expr ?? "fala", boca: 0.25 + 0.5 * Math.abs(Math.sin(t * 9)) * (Math.sin(t * 1.3) > 0 ? 1 : 0), vira: vira ?? -0.3 }; break;
    case "carrega": {
      const ph = t * Math.PI * 2;
      p = { ...p, maoE: [-60, -330], maoD: [60, -330], fechaE: 0.8, fechaD: 0.8, passo: 0.5 * Math.sin(ph), expr: expr ?? "determinado", suor: true,
        objD: <g transform="translate(-60 -14)"><ComidaEsteira tipo={(seed % 3)} s={1.3} /></g> };
      hop = -Math.abs(Math.sin(ph)) * 8;
      break;
    }
    case "aquece": { const g = Math.sin(t * 2.2); p = { ...p, incl: 16 * g, maoE: [-60, -320], maoD: [70, -120], fechaE: 0.3, expr: expr ?? "feliz" }; break; }
    case "dorme": p = { ...p, chama: chama, dorme: true, expr: expr ?? "sono", pisca: 1, maoE: [-80, -70], maoD: [80, -70] }; sy = respira(t, seed, 0.04, 1.6); break;
    case "boceja": {
      const c = (t % 4.2) / 4.2, bo = c > 0.55 && c < 0.85 ? Math.sin(((c - 0.55) / 0.3) * Math.PI) : 0;
      p = { ...p, expr: expr ?? "sono", boca: bo * 0.9, maoD: bo > 0.1 ? [40, -230] : [100, -92], maoE: [-100, -92 + bo * 20] };
      sy *= 1 + 0.05 * bo;
      break;
    }
    case "acena": { const g = Math.sin(t * 9); p = { ...p, maoD: [130 + 18 * g, -300], fechaD: 0, expr: expr ?? "ri" }; break; }
    default: break;
  }
  if (boca !== undefined) p.boca = boca;
  if (pisca !== undefined) p.pisca = pisca;
  return (
    <g transform={`translate(0 ${f1(hop)})`}>
      <Muque {...p} s={[sx * sq[0], sy * sq[1]]} sombra={hop > -4} />
    </g>
  );
};

/** grupo de Muques ordenados por profundidade (y) */
export const Muques: React.FC<{ a: number; lista: MuqueCfg[]; chamaK?: number }> = ({ a, lista, chamaK = 1 }) => (
  <g>
    {lista.map((m, i) => ({ m, i })).sort((u, v) => u.m.y - v.m.y).map(({ m, i }) => {
      return (
        <g key={i} transform={`translate(${f1(m.x)} ${f1(m.y)}) scale(${m.s})`}>
          <MuqueAtivo a={a} atv={m.atv} seed={m.seed ?? i + 1} chama={(m.chama ?? 1) * chamaK} fase={m.fase ?? h01(i, 4) * 3} vira={m.vira} expr={m.expr} olhar={m.olhar} />
        </g>
      );
    })}
  </g>
);

/** traços de vento (sopro) saindo de (x,y) na direção `ang` (graus). `k` 0…1 intensidade. */
export const Sopro: React.FC<{ a: number; x: number; y: number; ang?: number; k?: number; tam?: number }> = ({ a, x, y, ang = 0, k = 1, tam = 1 }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${ang}) scale(${tam})`} opacity={c01(k * 2)}>
      {[0, 1, 2, 3].map((i) => {
        const p = ((a * 2.6 + i * 0.27) % 1);
        const xx = 20 + p * 360, yy = (i - 1.5) * 26 + Math.sin(p * 6 + i) * 8;
        return (
          <g key={i} opacity={Math.sin(p * Math.PI)}>
            <path d={`M${f1(xx)} ${f1(yy)} q40 -14 80 0 q22 8 16 22 q-8 10 -18 0`} fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
            <path d={`M${f1(xx)} ${f1(yy)} q40 -14 80 0 q22 8 16 22 q-8 10 -18 0`} fill="none" stroke="#e8f7ff" strokeWidth={4.5} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

/** texto de onomatopeia que pula (mola) e treme */
export const Onoma: React.FC<{ a: number; t: number; texto: string; x: number; y: number; tam?: number; cor?: string; rot?: number; dur?: number }> = ({ a, t, texto, x, y, tam = 70, cor = C.amarelo, rot = -8, dur = 0.9 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const m = mola(a, t, 16, 7), fora = 1 - c01((s - dur + 0.18) / 0.18);
  const j = Math.sin(a * 60) * 2;
  return (
    <g transform={`translate(${f1(x + j)} ${f1(y)}) rotate(${rot}) scale(${Math.round(m * fora * 100) / 100})`}>
      <text x={0} y={tam * 0.35} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={C.linha} strokeWidth={tam * 0.14} paintOrder="stroke" strokeLinejoin="round">{texto}</text>
    </g>
  );
};

export { hE, piscar };
