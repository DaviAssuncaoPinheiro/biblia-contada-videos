// Ep. 19 — peças SÓ da parte 1 (gancho). Estilo Mascote v2 (linha #3b2416) + papel/carimbo do Tinta e Papel.
//  CarimboNaoTela {a, t, x, y, s, rot}   NÃO vermelho gigante batendo na tela (antecipação → golpe → respingos)
//  Faiscas {a, t, x, y, s}               faíscas do "clank" (carimbo quicando no papel escuro)
//  Lascas {a, t, x, y, s}                lascas de madeira voando (o cabo rachando)
//  TagX {a, t, x, y, texto, tam, rot}    etiqueta de papel com um ✗ vermelho desenhado à mão ao lado
//  MesaEsteira {c, x0, x1, yT, yF}       mesa-esteira (tampo inclinado, faixa da esteira andando com c, roletes)
//  LuzDeCima {x, y, w, op}               facho de luz dourada vindo do alto (Deus = luz, sem rosto)
//  AuraEscura {a, w, h, k}               fumacinha/halo escuro pulsando atrás do papel imperdoável
//  BibliaAberta {a, abre, e1, e2, sub1, sub2}  Bíblia gigante (abre 0..1; e1/e2 = escrita das páginas 0..1; sub = sublinhado 0..1)
//  BalaoPensa {k, a, palavras: [txt, t, verm][], w, h}  balão de pensamento com bolinhas (origem = centro do balão)
//  SuorNervoso {a, k}                    gotinhas de suor saltando (coordenadas da Ovelha2)
//  Interrogacao {a, t, x, y, s, rot}     "?" vermelho que pipoca
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { T2 } from "../../estilo/v2/base";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { pk } from "./comum";
import { Pena } from "../18-ansiedade-falta-de-fe/elenco_objetos";

const L = T2;
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (n: number) => n.toFixed(1);
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/* ------------------------------------------------------------------ NÃO na tela */
export const CarimboNaoTela: React.FC<{ a: number; t: number; x: number; y: number; s?: number; rot?: number }> = ({ a, t, x, y, s = 1, rot = -9 }) => {
  const pre = 0.1;
  if (a < t - pre) return null;
  const W = 560, cor = COR.verm;
  const corpo = (
    <g>
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill={COR.papelClaro} opacity={0.72} />
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill="none" stroke={cor} strokeWidth={17} strokeLinejoin="round" />
      <path d={`M${-W / 2 + 28} -102 L${W / 2 - 28} -110 L${W / 2 - 18} 102 L${-W / 2 + 18} 110 Z`} fill="none" stroke={cor} strokeWidth={6} />
      <text x={0} y={76} fontFamily={FONTE.titulo} fontSize={232} fill={cor} textAnchor="middle" letterSpacing={10}>NÃO</text>
      <path d="M-200 -40 l60 -6 M120 30 l70 -4 M-60 96 l40 -2" stroke={COR.papelClaro} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    </g>
  );
  if (a < t) {
    const k = (a - (t - pre)) / pre, e = k * k;
    return (
      <g>
        <ellipse cx={x} cy={y + 30} rx={300 * s * (0.4 + 0.6 * e)} ry={150 * s * (0.4 + 0.6 * e)} fill={COR.tinta} opacity={0.22 * e} />
        <g transform={`translate(${x} ${y - 120 * (1 - e)}) rotate(${rot - 12 * (1 - e)}) scale(${s * (1.55 - 0.4 * e)})`} opacity={0.12 + 0.5 * e} filter="url(#tinta)">{corpo}</g>
      </g>
    );
  }
  const d = a - t, sq = Math.exp(-d * 16) * Math.cos(d * 40);
  const k = mola(a, t, { damping: 10, stiffness: 420 });
  const sc = s * (1.15 - 0.15 * Math.min(k, 1.2));
  return (
    <g>
      <g fill={cor} filter="url(#tinta)">
        {[[-330, -120, 16], [310, -150, 12], [360, 90, 18], [-370, 110, 11], [-250, 170, 8], [220, 175, 9], [400, -40, 7], [-410, -10, 9]].map(([dx, dy, r], i) => {
          const kk = c01(d / 0.12);
          return <circle key={i} cx={x + dx * s * (0.7 + 0.3 * kk)} cy={y + dy * s * (0.7 + 0.3 * kk)} r={r * s * kk} opacity={0.9} />;
        })}
      </g>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(sc * (1 + 0.1 * sq)).toFixed(3)} ${(sc * (1 - 0.1 * sq)).toFixed(3)})`} filter="url(#tinta)">{corpo}</g>
    </g>
  );
};

/* ------------------------------------------------------------------ faíscas do clank */
export const Faiscas: React.FC<{ a: number; t: number; x: number; y: number; s?: number }> = ({ a, t, x, y, s = 1 }) => {
  const d = a - t;
  if (d < 0 || d > 0.42) return null;
  const p = d / 0.42;
  const n = 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* clarão branco no 1º quadro */}
      {d < 0.07 && <circle r={90} fill="#fffbe6" opacity={0.9} />}
      {Array.from({ length: n }, (_, i) => {
        const ang = Math.PI + (i / (n - 1)) * Math.PI + ((i * 37) % 7 - 3) * 0.05; // leque pra cima
        const v = 260 + ((i * 53) % 5) * 70;
        const r0 = 40 + v * p * 0.75, r1 = r0 + 70 * (1 - p) + 20;
        const g = 160 * p * p; // gravidade
        return (
          <g key={i} opacity={1 - p * p}>
            <path d={`M${f1(Math.cos(ang) * r0)} ${f1(Math.sin(ang) * r0 * 0.8 + g)} L${f1(Math.cos(ang) * r1)} ${f1(Math.sin(ang) * r1 * 0.8 + g)}`} stroke={L} strokeWidth={13} strokeLinecap="round" />
            <path d={`M${f1(Math.cos(ang) * r0)} ${f1(Math.sin(ang) * r0 * 0.8 + g)} L${f1(Math.cos(ang) * r1)} ${f1(Math.sin(ang) * r1 * 0.8 + g)}`} stroke={i % 3 ? "#ffd24a" : "#fff3b0"} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      })}
      {[[-150, -110], [140, -130], [-40, -190], [200, -40], [-210, -30]].map(([sx, sy], i) => {
        const k = c01(1 - p * 1.3) * (0.6 + 0.4 * Math.sin(d * 40 + i));
        return <path key={i} transform={`translate(${f1(sx * (0.6 + p))} ${f1(sy * (0.6 + p) + 120 * p * p)}) scale(${f1(k)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#fff3b0" {...st(3)} />;
      })}
    </g>
  );
};

/** lascas de madeira voando do cabo */
export const Lascas: React.FC<{ a: number; t: number; x: number; y: number; s?: number }> = ({ a, t, x, y, s = 1 }) => {
  const d = a - t;
  if (d < 0 || d > 0.6) return null;
  const p = d / 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-1, 1.0], [1, 0.8], [-1, 0.55], [1, 1.2], [1, 0.4]].map(([l, v], i) => {
        const px = l * (60 + 220 * v * p), py = -120 * v * p + 420 * p * p;
        return <path key={i} transform={`translate(${f1(px)} ${f1(py)}) rotate(${f1(l * 720 * p + i * 40)})`} d="M-14 -5 L16 -3 L12 5 L-16 4 Z" fill="#9a6438" {...st(3)} opacity={1 - p * p} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ etiqueta com ✗ desenhado */
export const TagX: React.FC<{ a: number; t: number; x: number; y: number; texto: string; tam?: number; rot?: number }> = ({ a, t, x, y, texto, tam = 80, rot = -3 }) => {
  if (a < t) return null;
  const k = mola(a, t, { damping: 9, stiffness: 320 });
  const wt = texto.length * tam * 0.52 + tam * 0.6;
  const wx = tam * 1.25;
  const w = wt + wx + 20, h = tam * 1.45;
  const x0 = -w / 2;
  const p1 = c01((a - t - 0.08) / 0.1), p2 = c01((a - t - 0.17) / 0.1);
  const xc = x0 + wt + 10 + wx / 2, r = tam * 0.42;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(1.5 - 0.5 * k).toFixed(3)})`} opacity={c01(k * 3)} filter="url(#tinta)">
      <path d={`M${x0 + 10} ${-h / 2 + 14} L${x0 + w + 12} ${-h / 2 + 8} L${x0 + w + 16} ${h / 2 + 14} L${x0 + 12} ${h / 2 + 18} Z`} fill={COR.tinta} opacity={0.25} />
      <path d={`M${x0} ${-h / 2 + 4} L${x0 + w} ${-h / 2 - 2} L${x0 + w + 4} ${h / 2 + 2} L${x0 + 2} ${h / 2 + 6} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
      <rect x={x0 + w / 2 - 50} y={-h / 2 - 22} width={100} height={34} rx={4} fill="#e9d9a8" opacity={0.85} transform={`rotate(${-rot * 2} ${x0 + w / 2} ${-h / 2})`} />
      <text x={x0 + 14 + wt / 2} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.tinta} textAnchor="middle" letterSpacing={2}>{texto}</text>
      <path d={`M${x0 + wt + 6} ${-h / 2 + 12} L${x0 + wt + 8} ${h / 2 - 8}`} stroke={COR.tinta} strokeWidth={3} opacity={0.35} strokeDasharray="8 8" />
      <g stroke={COR.verm} strokeWidth={tam * 0.2} strokeLinecap="round" fill="none">
        {p1 > 0 && <path d={`M${xc - r} ${-r} L${f1(xc - r + 2 * r * p1)} ${f1(-r + 2 * r * p1)}`} />}
        {p2 > 0 && <path d={`M${xc + r} ${-r} L${f1(xc + r - 2 * r * p2)} ${f1(-r + 2 * r * p2)}`} />}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ mesa-esteira */
/** Mesa vista um pouco de cima: tampo de yT (fundo) a yF (frente), de x0 a x1; frente com roletes girando. c = índice da esteira. */
export const MesaEsteira: React.FC<{ c: number; x0: number; x1: number; yT: number; yF: number; passo?: number }> = ({ c, x0, x1, yT, yF, passo = 330 }) => {
  const des = (-c * passo) % 90;
  const dx = 40; // inclinação das laterais
  const rolos = [] as number[];
  for (let x = x0 + 40; x < x1 + 60; x += 92) rolos.push(x);
  const giro = -c * 400;
  return (
    <g filter="url(#t2)">
      {/* pernas */}
      {[x0 + 60, x0 + 300, x1 - 40].map((x, i) => <rect key={i} x={x - 22} y={yF + 60} width={44} height={400} fill="#8c5b35" {...st(4)} />)}
      {/* sombra no chão */}
      <ellipse cx={(x0 + x1) / 2} cy={yF + 210} rx={(x1 - x0) * 0.55} ry={34} fill={L} opacity={0.1} />
      {/* tampo (esteira) */}
      <path d={`M${x0 + dx} ${yT} L${x1 + dx} ${yT} L${x1} ${yF} L${x0} ${yF} Z`} fill="#a8907a" {...st(5)} />
      <clipPath id="esteiraClip"><path d={`M${x0 + dx} ${yT} L${x1 + dx} ${yT} L${x1} ${yF} L${x0} ${yF} Z`} /></clipPath>
      <g clipPath="url(#esteiraClip)">
        {Array.from({ length: Math.ceil((x1 - x0) / 90) + 3 }, (_, i) => {
          const x = x0 - 90 + i * 90 + des;
          return <path key={i} d={`M${f1(x + dx)} ${yT} L${f1(x)} ${yF}`} stroke="#7d6a5a" strokeWidth={5} opacity={0.5} />;
        })}
        <rect x={x0} y={yT} width={x1 - x0 + 60} height={18} fill="#fff" opacity={0.12} />
      </g>
      {/* frente de madeira */}
      <path d={`M${x0 - 8} ${yF} L${x1 + 8} ${yF} L${x1 + 8} ${yF + 70} L${x0 - 8} ${yF + 70} Z`} fill="#b7844f" {...st(5)} />
      <path d={`M${x0} ${yF + 12} L${x1} ${yF + 12}`} stroke="#d9a86d" strokeWidth={5} opacity={0.7} />
      {rolos.map((x, i) => (
        <g key={i} transform={`translate(${x} ${yF + 38}) rotate(${f1(giro + i * 20)})`}>
          <circle r={22} fill="#d8cbb4" {...st(4)} />
          <path d="M-14 0 L14 0 M0 -14 L0 14" stroke={L} strokeWidth={3.4} strokeLinecap="round" />
          <circle r={4} fill={L} />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ luz de cima */
export const LuzDeCima: React.FC<{ x: number; y: number; w?: number; op?: number; id?: string }> = ({ x, y, w = 360, op = 0.5, id = "luzc" }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff6cf" stopOpacity={op} />
        <stop offset="70%" stopColor="#ffe9a3" stopOpacity={op * 0.55} />
        <stop offset="100%" stopColor="#ffe9a3" stopOpacity={0} />
      </linearGradient>
    </defs>
    <path d={`M${x - w * 0.32} -60 L${x + w * 0.32} -60 L${x + w / 2} ${y} L${x - w / 2} ${y} Z`} fill={`url(#${id})`} />
  </g>
);

/** halo escuro (fumaça) atrás do papel imperdoável */
export const AuraEscura: React.FC<{ a: number; w: number; h: number; k?: number }> = ({ a, w, h, k = 1 }) => (
  <g opacity={k}>
    <defs>
      <radialGradient id="auraEsc" cx="50%" cy="50%" r="50%">
        <stop offset="55%" stopColor="#2e2236" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#2e2236" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={0} cy={0} rx={w * 0.78 + 10 * Math.sin(a * 4)} ry={h * 0.72 + 8 * Math.sin(a * 4)} fill="url(#auraEsc)" />
    {[0, 1, 2, 3, 4].map((i) => {
      const ph = (a * 0.7 + i * 0.2) % 1;
      const x0 = (i - 2) * w * 0.22;
      const y0 = -h * 0.5 - ph * 150;
      const ond = 16 * Math.sin(a * 3 + i);
      return <path key={i} d={`M${f1(x0)} ${f1(y0 + 60)} q${f1(ond)} -30 0 -60 q${f1(-ond)} -30 0 -60`} stroke="#3b2a44" strokeWidth={9 * (1 - ph) + 2} strokeLinecap="round" fill="none" opacity={0.5 * Math.sin(ph * Math.PI)} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ Bíblia aberta gigante */
const ESQ = ["…mas quem falar", "contra o Espírito", "Santo, não lhe", "será perdoado,"];
const DIR = ["nem neste mundo", "nem no porvir."];
/** Bíblia aberta. Centro na origem; ≈ 1240×640 aberta. abre 0..1 (capa gira pela lombada). e1/e2 escrita 0..1. sub1/sub2 sublinhado vermelho. */
export const BibliaAberta: React.FC<{ a: number; abre: number; e1: number; e2: number; sub1?: number; sub2?: number; pena?: boolean }> = ({ a, abre, e1, e2, sub1 = 0, sub2 = 0, pena = true }) => {
  const W = 600, H = 600;
  const capa = "#8e3b2c", capa2 = "#6e2a1f";
  const ab = c01(abre);
  // capa fechada sobre a página direita, gira até a esquerda (scaleX 1 → −1 em volta da lombada x=0)
  const sx = 1 - 2 * ab;
  const pag = (l: number) => `M0 ${-H / 2 + 14} C${l * W * 0.3} ${-H / 2 - 18} ${l * W * 0.7} ${-H / 2 + 6} ${l * W} ${-H / 2 - 6} L${l * W} ${H / 2 - 4} C${l * W * 0.7} ${H / 2 + 10} ${l * W * 0.3} ${H / 2 - 14} 0 ${H / 2 + 14} Z`;
  // texto se escrevendo
  const nE = ESQ.length, totE = e1 * nE;
  const nD = DIR.length, totD = e2 * nD;
  let penaPt: [number, number] | null = null;
  const linhasE = ESQ.map((s, i) => {
    const k = c01(totE - i);
    if (k <= 0) return null;
    const y = -H / 2 + 150 + i * 96;
    if (k < 1) penaPt = [-W + 70 + 470 * k, y];
    return <text key={i} x={-W + 70} y={y} fontFamily={FONTE.mao} fontSize={64} fill={L} opacity={0.9}>{s.slice(0, Math.ceil(s.length * k))}</text>;
  });
  const linhasD = DIR.map((s, i) => {
    const k = c01(totD - i);
    if (k <= 0) return null;
    const y = -H / 2 + 230 + i * 190;
    if (k < 1) penaPt = [60 + 500 * k, y];
    return <text key={i} x={56} y={y} fontFamily={FONTE.mao} fontSize={76} fill={COR.verm2}>{s.slice(0, Math.ceil(s.length * k))}</text>;
  });
  const sub = (k: number, y: number) => k > 0 && (
    <path d={`M56 ${y} C${56 + 160 * k} ${y + 8} ${56 + 340 * k} ${y - 6} ${f1(56 + 500 * k)} ${y + 4}`} stroke={COR.verm} strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.9} />
  );
  return (
    <g strokeLinejoin="round">
      {/* sombra */}
      <ellipse cx={0} cy={H / 2 + 40} rx={W * 1.05} ry={40} fill={L} opacity={0.16} />
      {/* capa de trás */}
      <path d={`M${-W - 26 * ab} ${-H / 2 - 10} L${W + 26} ${-H / 2 - 10} L${W + 26} ${H / 2 + 26} L${-W - 26 * ab} ${H / 2 + 26} Z`} fill={capa2} {...st(5)} transform={ab < 0.5 ? `scale(${f1(0.5 + ab)} 1)` : undefined} />
      {/* páginas (bloco) */}
      {ab > 0.5 && <path d={pag(-1)} fill="#fbf3df" {...st(5)} />}
      <path d={pag(1)} fill="#fbf3df" {...st(5)} />
      {[0.25, 0.5].map((k) => <path key={k} d={`M${W * k} ${-H / 2 + 10} L${W * k} ${H / 2 - 6}`} stroke={L} strokeWidth={2} opacity={0.08} />)}
      <path d={`M0 ${-H / 2 + 14} L0 ${H / 2 + 14}`} stroke={L} strokeWidth={5} opacity={0.5} />
      {ab > 0.5 && <path d={`M-14 ${-H / 2 + 20} C-6 0 -6 0 -14 ${H / 2 + 10}`} stroke={L} strokeWidth={3} opacity={0.2} fill="none" />}
      {/* cabeçalho */}
      {ab > 0.9 && <text x={-W / 2} y={-H / 2 + 62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.verm} letterSpacing={3}>MATEUS 12</text>}
      {ab > 0.9 && linhasE}
      {ab > 0.9 && linhasD}
      {ab > 0.9 && sub(sub1, -H / 2 + 256)}
      {ab > 0.9 && sub(sub2, -H / 2 + 446)}
      {/* fita marcadora */}
      <path d={`M${W * 0.9} ${-H / 2 - 4} L${W * 0.9} ${H / 2 + 70} L${W * 0.93} ${H / 2 + 54} L${W * 0.96} ${H / 2 + 70} L${W * 0.96} ${-H / 2 - 6}`} fill={COR.verm} {...st(3.5)} opacity={ab > 0.9 ? 1 : 0} />
      {/* capa girando */}
      {ab < 0.999 && (
        <g transform={`scale(${f1(sx)} 1)`}>
          <path d={`M0 ${-H / 2 - 10} L${W + 26} ${-H / 2 - 10} L${W + 26} ${H / 2 + 26} L0 ${H / 2 + 26} Z`} fill={sx > 0 ? capa : capa2} {...st(5)} />
          {sx > 0.2 && (
            <g>
              <rect x={60} y={-H / 2 + 30} width={W - 70} height={H - 30} rx={10} fill="none" stroke="#e7bf55" strokeWidth={5} opacity={0.8} />
              <path d={`M${W / 2 + 20} -150 L${W / 2 + 20} 130 M${W / 2 - 70} -60 L${W / 2 + 110} -60`} stroke="#e7bf55" strokeWidth={22} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {pena && penaPt && <g transform={`translate(${f1((penaPt as [number, number])[0] + Math.sin(a * 30) * 3)} ${f1((penaPt as [number, number])[1] + Math.cos(a * 23) * 3)})`}><Pena s={1.1} rot={-22} /></g>}
    </g>
  );
};

/* ------------------------------------------------------------------ balão de pensamento */
export const BalaoPensa: React.FC<{ a: number; k: number; palavras: [string, number, boolean][]; w?: number; h?: number; cauda?: [number, number]; pontos?: boolean }> = ({
  a, k, palavras, w = 820, h = 380, cauda = [-520, 300], pontos = true,
}) => {
  if (k <= 0) return null;
  const n = 11;
  const pts = Array.from({ length: n }, (_, i) => {
    const ang = (i / n) * Math.PI * 2;
    return [Math.cos(ang) * w * 0.46, Math.sin(ang) * h * 0.42] as [number, number];
  });
  const algum = palavras.some(([, t]) => a >= t);
  // linhas: quebra em 2 metades
  const meio = Math.ceil(palavras.length / 2);
  const linhas = [palavras.slice(0, meio), palavras.slice(meio)];
  return (
    <g transform={`scale(${f1(k)})`}>
      {/* bolinhas da cauda */}
      {[0.82, 0.6, 0.4].map((f, i) => <circle key={i} cx={cauda[0] * f} cy={cauda[1] * f} r={[18, 28, 40][i]} fill={COR.papelClaro} {...st(5)} />)}
      <g>
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={h * 0.27} fill={COR.papelClaro} {...st(6)} />)}
        <ellipse cx={0} cy={0} rx={w * 0.47} ry={h * 0.43} fill={COR.papelClaro} />
        {pts.map(([x, y], i) => <circle key={`s${i}`} cx={x * 0.98} cy={y * 0.98} r={h * 0.27 - 4} fill={COR.papelClaro} />)}
      </g>
      {pontos && !algum && [0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={-6 * Math.max(0, Math.sin(a * 9 - i * 0.9))} r={18} fill={L} />)}
      {linhas.map((ln, li) => (
        <text key={li} x={0} y={li === 0 ? -24 : 96} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={li === 0 ? 100 : 112} letterSpacing={2}>
          {ln.map(([t, t0, verm], i) => {
            const vis = a >= t0;
            const b = vis ? Math.exp(-8 * (a - t0)) * Math.sin(Math.min(Math.PI, (a - t0) * 16)) : 0;
            const prev = i > 0 && a >= ln[i - 1][1] ? Math.exp(-8 * (a - ln[i - 1][1])) * Math.sin(Math.min(Math.PI, (a - ln[i - 1][1]) * 16)) : 0;
            return <tspan key={i} dy={f1(-18 * b + 18 * prev)} fill={verm ? COR.verm : COR.tinta} opacity={vis ? 1 : 0}>{t}</tspan>;
          })}
        </text>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ suor e "?" */
export const SuorNervoso: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const ph = (a * 1.4 + i * 0.29) % 1, l = i % 2 ? -1 : 1;
      const x = l * (70 + ph * 34 + i * 5), y = -238 + i * 14 + ph * ph * 70;
      return (
        <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${l * 25}) scale(${f1((0.95 + 0.3 * (1 - ph)) * k)})`} opacity={Math.sin(ph * Math.PI)}
          d="M0 -13 C5 -4 10 1 10 6 C10 11 5 14 0 14 C-5 14 -10 11 -10 6 C-10 1 -5 -4 0 -13 Z" fill="#9fd0ea" stroke={L} strokeWidth={3} strokeLinejoin="round" />
      );
    })}
  </g>
);

export const Interrogacao: React.FC<{ a: number; t: number; x: number; y: number; s?: number; rot?: number; cor?: string }> = ({ a, t, x, y, s = 1, rot = 10, cor = COR.verm }) => {
  const k = pk(a, t, 0.35);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${f1(y + 6 * Math.sin(a * 3 + x))}) rotate(${f1(rot + 5 * Math.sin(a * 2.3 + x))}) scale(${f1(s * k)})`} filter="url(#tinta)">
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={110} fill={cor} stroke={COR.tinta} strokeWidth={5} paintOrder="stroke">?</text>
    </g>
  );
};
