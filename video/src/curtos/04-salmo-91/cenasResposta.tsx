// Curto 04 — RESPOSTA: N7 (Jesus responde com Dt 6:16), N8b (FÉ riscada × carimbo TESTE), F2 (a Bíblia furada do diabo,
// a ovelha mostra a tira, loop pra página do quadro 0). Cenário do pináculo e o Tentador vêm de elenco.tsx (módulo Templo).
import { React, Easing, T, M, ir, pk, q, Ov, Ps, Quadro, Etiqueta, Brilhos, JESUS2, COR, FONTE, VERM, L, DURACAO, tremor, amassa, balanco } from "./comum";
import type { Plano, Pt } from "./comum";
import { w, W } from "./comum";
const VERS7 = w("N7", "versículo:");
// palavras repetidas no bloco (o M de comum pega a 1ª ocorrência)
const ISSO2 = w("N8", "Isso", 2), SABE2 = w("F2", "sabe", 2);
/** "É" de "É teste." = a palavra logo antes de "teste." (não depende da contagem de "e/é/É" no bloco) */
const E_TESTE = (() => { const i = W.words.findIndex((x) => x.block === "N8" && x.text === "teste."); return W.words[i - 1].start; })();
import { Tira } from "./pagina";
import { GANCHO } from "./cenasTemplo";
import { INICIO } from "./comum";
import { Tentador2, CenaPinaculo, PIN, TT } from "./elenco";
import type { ExprT } from "./elenco";
import { acao, congela } from "../../estilo/dinamica";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";

const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const S = PIN.escala;
const [JX, CHAO] = PIN.jesus;
const TX = PIN.tentador[0];
const PERG = "#f6e7c4", PERG2 = "#e6cf9f", MADEIRA = "#8a5631", OURO_ = "#e3b150";

// ------------------------------------------------------------------ Tentador posicionado (pisca sozinho)
type TentP = React.ComponentProps<typeof Tentador2>;
const Tent: React.FC<Omit<TentP, "piscar"> & { x: number; y: number; s?: number; a: number; ss?: [number, number]; rot?: number; piscar?: number; op?: number }> = ({ x, y, s = S, a, ss = [1, 1], rot = 0, piscar, op = 1, ...p }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s * ss[0]} ${s * ss[1]})`} filter="url(#t2)" opacity={op}>
    <Tentador2 piscar={piscar ?? (pisca(a, 3) ? 1 : 0)} {...p} />
  </g>
);
/** boca falando (0..1), irregular */
const falaB = (a: number) => c01(0.45 + 0.4 * Math.sin(a * 17) + 0.25 * Math.sin(a * 29 + 1));

// ------------------------------------------------------------------ rolo de pergaminho (Deuteronômio), centro na origem
/** rolo com dois bastões verticais; `abre` 0..1 desenrola a partir do centro. w = largura aberta, h = altura do papel. */
const Rolo: React.FC<{ abre: number; w: number; h: number; children?: React.ReactNode; sw?: number; id: string }> = ({ abre, w, h, children, sw = 4, id }) => {
  const k = c01(abre), half = (w / 2) * k, r = h * 0.075;
  const bastao = (x: number) => (
    <g transform={`translate(${f1(x)} 0)`}>
      <rect x={-r} y={-h / 2 - r * 0.4} width={r * 2} height={h + r * 0.8} rx={r} fill={PERG2} stroke={L} strokeWidth={sw} />
      <path d={`M${-r * 0.4} ${-h / 2 + r} L${-r * 0.4} ${h / 2 - r}`} stroke="#fff6e0" strokeWidth={sw * 0.8} opacity={0.7} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={-r * 0.45} y={l > 0 ? h / 2 + r * 0.2 : -h / 2 - r * 1.6} width={r * 0.9} height={r * 1.4} fill={MADEIRA} stroke={L} strokeWidth={sw} />
          <ellipse cx={0} cy={l * (h / 2 + r * 1.9)} rx={r * 0.95} ry={r * 0.62} fill={OURO_} stroke={L} strokeWidth={sw} />
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <rect x={-half + 6} y={-h / 2 + 14} width={half * 2} height={h} fill="rgba(43,29,23,0.18)" />
      <clipPath id={`${id}c`}><rect x={-half} y={-h / 2} width={half * 2} height={h} /></clipPath>
      <rect x={-half} y={-h / 2} width={half * 2} height={h} fill={PERG} stroke={L} strokeWidth={sw} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.08} fill="#fff8e6" opacity={0.6} />
        <rect x={-w / 2} y={h / 2 - h * 0.08} width={w} height={h * 0.08} fill="#d9bd88" opacity={0.45} />
        {children}
      </g>
      {bastao(-half - r * 0.6)}{bastao(half + r * 0.6)}
    </g>
  );
};

// ------------------------------------------------------------------ balão de fala do Tentador
const Balao: React.FC<{ x: number; y: number; w: number; h: number; px: number; py: number; k: number; children?: React.ReactNode; rot?: number }> = ({ x, y, w, h, px, py, k, children, rot = 0 }) => {
  if (k <= 0.001) return null;
  const bx = x - w / 2, by = y - h / 2;
  const cx = mix(x, px, 0.5);
  const d = `M${bx + 30} ${by} L${bx + w - 30} ${by} Q${bx + w} ${by} ${bx + w} ${by + 30} L${bx + w} ${by + h - 30} Q${bx + w} ${by + h} ${bx + w - 30} ${by + h} L${cx + 26} ${by + h} L${px} ${py} L${cx - 18} ${by + h} L${bx + 30} ${by + h} Q${bx} ${by + h} ${bx} ${by + h - 30} L${bx} ${by + 30} Q${bx} ${by} ${bx + 30} ${by} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(${-x} ${-y})`} filter="url(#t2)">
      <path d={d} fill="rgba(43,29,23,0.2)" transform="translate(7 9)" />
      <path d={d} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {children}
    </g>
  );
};

// ------------------------------------------------------------------ pergaminho grande (letreiro da citação), hud
const PergCitacao: React.FC<{ a: number; t0: number }> = ({ a, t0 }) => {
  const k = pk(a, t0, 0.3), abre = ir(a, t0 + 0.05, t0 + 0.45, 0.08, 1, Easing.out(Easing.cubic));
  if (k <= 0.001) return null;
  const imp = M.prova; // "à prova": batida
  const hit = acao(a, imp + 0.02, 0, 1, { prep: 0.12, dur: 0.08, recuo: 0.3, sobra: 0.25, assenta: 0.35 });
  const ln = (t: number) => ({ op: c01((a - (t - 0.06)) / 0.12), dy: 14 * (1 - c01((a - (t - 0.06)) / 0.18)) });
  const l1 = ln(M.naoPonha), l2a = ln(M.senhor - 0.05), l2b = ln(M.senhor + 0.6), l3 = ln(M.prova - 0.22);
  const s3 = 1 + 0.18 * (1 - c01((a - (M.prova - 0.16)) / 0.22)) * (a > M.prova - 0.16 ? 1 : 0);
  return (
    <g transform={`translate(540 470) scale(${0.92 * k})`} filter="url(#tintaFixa)">
      <Rolo id="rspPerg" abre={abre} w={900} h={400} sw={6}>
        <text x={0} y={-82} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={112} fill={COR.tinta} letterSpacing={2} opacity={l1.op} transform={`translate(0 ${l1.dy})`}>NÃO PONHA</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={80} fill={COR.tinta} letterSpacing={1.5}>
          <tspan opacity={l2a.op}>O SENHOR, </tspan><tspan opacity={l2b.op}>SEU DEUS,</tspan>
        </text>
        <g transform={`translate(0 ${118 + l3.dy}) scale(${s3 * (1 + 0.06 * hit)})`} opacity={l3.op}>
          <text x={0} y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={136} fill={VERM} letterSpacing={3}>À PROVA.</text>
        </g>
        <path d="M-300 -30 L300 -30" stroke={VERM} strokeWidth={3} opacity={0.35 * l1.op} />
      </Rolo>
    </g>
  );
};

// ------------------------------------------------------------------ Bíblia do diabo (aberta), centro na origem
const BW = 236, BH = 156;
/** buracos recortados (página esquerda e direita, coords do livro): tiras cortadas + furos redondos de queijo */
const FUROS: { x: number; y: number; w: number; h: number; r: number; rot: number }[] = [
  { x: -62, y: -44, w: 84, h: 15, r: 5, rot: -1 }, { x: -50, y: 6, w: 64, h: 15, r: 5, rot: 1.5 }, { x: -84, y: 28, w: 34, h: 34, r: 17, rot: 0 },
  { x: -40, y: 50, w: 70, h: 14, r: 5, rot: -2 }, { x: -90, y: -16, w: 24, h: 24, r: 12, rot: 0 }, { x: -30, y: -20, w: 18, h: 18, r: 9, rot: 0 },
  { x: 58, y: -40, w: 92, h: 15, r: 5, rot: 1 }, { x: 44, y: 4, w: 36, h: 36, r: 18, rot: 0 }, { x: 80, y: 8, w: 30, h: 14, r: 5, rot: -2 },
  { x: 60, y: 44, w: 80, h: 15, r: 5, rot: -1 }, { x: 94, y: -10, w: 16, h: 16, r: 8, rot: 0 }, { x: 28, y: 26, w: 16, h: 16, r: 8, rot: 0 },
];
const furoD = (f: (typeof FUROS)[number]) => {
  const { x, y, w, h } = f;
  if (w === h) { // furo redondo meio irregular
    const n = 9;
    return "M" + Array.from({ length: n }, (_, i) => { const g = (i / n) * Math.PI * 2, rr = (w / 2) * (0.88 + 0.2 * hs(i, x + y)); return `${f1(x + Math.cos(g) * rr)} ${f1(y + Math.sin(g) * rr)}`; }).join(" L") + " Z";
  }
  return `M${f1(x - w / 2)} ${f1(y - h / 2 + 1)} L${f1(x + w / 2)} ${f1(y - h / 2 - 1)} L${f1(x + w / 2 + 2)} ${f1(y + h / 2)} L${f1(x - w / 2 - 1)} ${f1(y + h / 2 + 1)} Z`;
};
/** giro 0 = capas pra câmera (ele lê de trás) · 1 = páginas pra câmera (mostra os buracos) */
const BibliaT: React.FC<{ giro: number; id: string }> = ({ giro, id }) => {
  const sx = Math.cos(Math.PI * c01(giro));
  const frente = sx < 0;
  const ax = Math.max(0.04, Math.abs(sx));
  const capa = "#6b2f2a", capa2 = "#4f201d";
  if (!frente) {
    // costas: as duas capas abertas em V raso, com o miolo de páginas aparecendo em cima
    return (
      <g transform={`scale(${ax} 1)`} strokeLinejoin="round">
        <path d={`M${-BW / 2 + 4} ${-BH / 2 + 6} Q0 ${-BH / 2 + 22} ${BW / 2 - 4} ${-BH / 2 + 6} L${BW / 2 - 4} ${-BH / 2 + 18} Q0 ${-BH / 2 + 34} ${-BW / 2 + 4} ${-BH / 2 + 18} Z`} fill="#fbf3df" stroke={L} strokeWidth={3} />
        <path d={`M${-BW / 2} ${-BH / 2 + 14} L-4 ${-BH / 2 + 26} L-4 ${BH / 2 + 10} L${-BW / 2} ${BH / 2 - 4} Z`} fill={capa2} stroke={L} strokeWidth={4} />
        <path d={`M${BW / 2} ${-BH / 2 + 14} L4 ${-BH / 2 + 26} L4 ${BH / 2 + 10} L${BW / 2} ${BH / 2 - 4} Z`} fill={capa} stroke={L} strokeWidth={4} />
        <rect x={-7} y={-BH / 2 + 22} width={14} height={BH - 8} rx={5} fill={capa2} stroke={L} strokeWidth={3.4} />
        <g transform="translate(62 18)">
          <path d="M-5 -34 L5 -34 L5 -14 L22 -14 L22 -4 L5 -4 L5 30 L-5 30 L-5 -4 L-22 -4 L-22 -14 L-5 -14 Z" fill={OURO_} stroke={L} strokeWidth={2.6} />
        </g>
        <path d={`M${BW / 2 - 14} ${-BH / 2 + 22} L${BW / 2 - 14} ${BH / 2 - 10}`} stroke={OURO_} strokeWidth={3} opacity={0.7} />
        <path d={`M${-BW / 2 + 14} ${-BH / 2 + 22} L${-BW / 2 + 14} ${BH / 2 - 10}`} stroke={OURO_} strokeWidth={3} opacity={0.5} />
      </g>
    );
  }
  // frente: duas páginas abertas, cheias de buracos de verdade (máscara: o manto aparece por trás)
  const pg = (l: number) => `M0 ${-BH / 2 + 8} Q${l * BW * 0.25} ${-BH / 2 - 4} ${l * (BW / 2 - 2)} ${-BH / 2 + 2} L${l * (BW / 2 - 2)} ${BH / 2 - 6} Q${l * BW * 0.25} ${BH / 2 - 14} 0 ${BH / 2} Z`;
  const linhas: string[] = [];
  [-1, 1].forEach((l) => { for (let i = 0; i < 9; i++) { const y = -BH / 2 + 22 + i * 14.5; linhas.push(`M${l * 12} ${f1(y)} L${l * (BW / 2 - 14 - (i === 8 ? 40 : 0))} ${f1(y - 3)}`); } });
  return (
    <g transform={`scale(${ax} 1)`} strokeLinejoin="round">
      <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-BW} y={-BH} width={BW * 2} height={BH * 2}>
        <rect x={-BW} y={-BH} width={BW * 2} height={BH * 2} fill="#fff" />
        {FUROS.map((f, i) => <path key={i} d={furoD(f)} transform={`rotate(${f.rot} ${f.x} ${f.y})`} fill="#000" />)}
      </mask>
      <g mask={`url(#${id}m)`}>
        <path d={`M${-BW / 2 - 8} ${-BH / 2 + 6} L0 ${-BH / 2 + 12} L${BW / 2 + 8} ${-BH / 2 + 6} L${BW / 2 + 8} ${BH / 2 + 4} L0 ${BH / 2 + 12} L${-BW / 2 - 8} ${BH / 2 + 4} Z`} fill={capa} stroke={L} strokeWidth={4} />
        {[-1, 1].map((l) => <path key={l} d={pg(l)} fill="#fbf3df" stroke={L} strokeWidth={3.4} />)}
        <path d={linhas.join(" ")} stroke="#7a6350" strokeWidth={3} strokeLinecap="round" opacity={0.75} />
        <path d={`M0 ${-BH / 2 + 8} L0 ${BH / 2}`} stroke={L} strokeWidth={3} />
        <path d={`M-2 ${-BH / 2 + 10} Q-20 0 -2 ${BH / 2 - 2}`} stroke="#c9a874" strokeWidth={6} fill="none" opacity={0.5} />
      </g>
      {/* bordas dos recortes: papel cortado (fio de tinta + luz embaixo) */}
      {FUROS.map((f, i) => (
        <g key={i} transform={`rotate(${f.rot} ${f.x} ${f.y})`}>
          <clipPath id={`${id}f${i}`}><path d={furoD(f)} /></clipPath>
          <path d={furoD(f)} fill="none" stroke="#1b1028" strokeWidth={7} opacity={0.45} transform="translate(0 3)" clipPath={`url(#${id}f${i})`} />
          <path d={furoD(f)} fill="none" stroke="#fffaf0" strokeWidth={2.2} transform="translate(0 1.5)" />
          <path d={furoD(f)} fill="none" stroke={L} strokeWidth={2.6} />
        </g>
      ))}
    </g>
  );
};

// ------------------------------------------------------------------ carimbo
const CarimboObj: React.FC<{ s?: number; sq?: number }> = ({ s = 1, sq = 0 }) => (
  // origem = base da borracha (encosta no papel); cabo pra cima
  <g transform={`scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.18)})`} strokeLinejoin="round" stroke={L} strokeWidth={6}>
    <rect x={-300} y={-40} width={600} height={40} rx={6} fill={VERM} />
    <rect x={-320} y={-110} width={640} height={74} rx={14} fill="#a8794f" />
    <path d="M-300 -96 L300 -96" stroke="#d2a77a" strokeWidth={6} opacity={0.8} />
    <path d="M-60 -110 C-60 -170 -40 -200 -46 -240 L46 -240 C40 -200 60 -170 60 -110 Z" fill="#8a5631" />
    <ellipse cx={0} cy={-268} rx={92} ry={56} fill="#6f4426" />
    <path d="M-54 -290 q30 -22 70 -12" stroke="#b07a4c" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
const Marca: React.FC<{ k: number; txt: string; w: number; h: number; tam: number }> = ({ k, txt, w, h, tam }) => {
  if (k <= 0.001) return null;
  return (
    <g opacity={k} filter="url(#tinta)">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke={VERM} strokeWidth={16} />
      <rect x={-w / 2 + 22} y={-h / 2 + 22} width={w - 44} height={h - 44} rx={10} fill="none" stroke={VERM} strokeWidth={5} />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VERM} letterSpacing={10}>{txt}</text>
      {/* falhas de tinta */}
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(hs(i, 3) - 0.5) * w * 0.95} cy={(hs(i, 4) - 0.5) * h * 0.9} r={2 + hs(i, 5) * 6} fill="#f6edd8" opacity={0.85} />)}
    </g>
  );
};
/** nuvenzinhas de poeira que se espalham do ponto (x,y) */
const Poeirada: React.FC<{ a: number; t: number; x: number; y: number; larg: number; n?: number; cor?: string }> = ({ a, t, x, y, larg, n = 10, cor = "#efe2c6" }) => {
  const p = (a - t) / 0.7;
  if (p < 0 || p > 1) return null;
  const e = Easing.out(Easing.cubic)(p);
  return (
    <g filter="url(#t2)">
      {Array.from({ length: n }, (_, i) => {
        const l = i % 2 ? 1 : -1, u = hs(i, 9);
        const px = x + l * (larg / 2 + e * (60 + 140 * u)), py = y - e * (20 + 60 * hs(i, 7)) + (u - 0.5) * 40;
        const r = (18 + 22 * hs(i, 8)) * (0.6 + 0.8 * e);
        return <circle key={i} cx={px} cy={py} r={r} fill={cor} stroke={L} strokeWidth={3} opacity={1 - p} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ resmungo (símbolos de xingamento) e fumaça
const Resmungo: React.FC<{ a: number; x: number; y: number; k: number }> = ({ a, x, y, k }) => {
  if (k <= 0.001) return null;
  const j = (i: number) => 3 * Math.sin(a * 23 + i * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} filter="url(#t2)">
      <path d="M-120 -60 Q-140 -110 -80 -112 Q-60 -150 0 -132 Q50 -160 90 -118 Q150 -120 132 -64 Q160 -20 110 0 Q90 40 30 20 Q-10 44 -50 18 Q-120 30 -116 -20 Q-150 -40 -120 -60 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {[[-150, 40, 14], [-176, 70, 9]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#fffaf0" stroke={L} strokeWidth={4} />)}
      {/* espiral */}
      <path transform={`translate(${-70 + j(1)} -56)`} d="M0 0 C6 -6 14 0 10 8 C4 18 -14 14 -16 0 C-18 -18 4 -28 20 -18 C34 -8 30 14 18 24" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* raio */}
      <path transform={`translate(${-6 + j(2)} -60)`} d="M6 -40 L-14 2 L0 2 L-8 36 L20 -8 L6 -8 Z" fill="#f3c24a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* # */}
      <path transform={`translate(${62 + j(3)} -58)`} d="M-8 -22 L-14 22 M8 -22 L2 22 M-20 -8 L18 -8 M-22 8 L16 8" stroke={VERM} strokeWidth={6} strokeLinecap="round" />
      {/* ! */}
      <path transform={`translate(${104 + j(4)} -62)`} d="M0 -24 L0 8" stroke={L} strokeWidth={8} strokeLinecap="round" />
      <circle cx={104 + j(4)} cy={-38} r={5} fill={L} />
    </g>
  );
};
const Fumaca: React.FC<{ a: number; t: number; x: number; y: number; s?: number }> = ({ a, t, x, y, s = 1 }) => {
  const p = (a - t) / 0.8;
  if (p < 0 || p > 1) return null;
  const e = Easing.out(Easing.cubic)(p);
  return (
    <g filter="url(#t2)" opacity={1 - p * p}>
      {Array.from({ length: 9 }, (_, i) => {
        const g = (i / 9) * Math.PI * 2 + 0.3, rr = (40 + 110 * e) * s;
        return <circle key={i} cx={x + Math.cos(g) * rr * 0.8} cy={y + Math.sin(g) * rr * 0.6 - 60 * e * s} r={(46 + 40 * hs(i, 2)) * s * (0.5 + 0.7 * e)} fill={i % 2 ? "#8f7fab" : "#b3a6c8"} stroke={L} strokeWidth={4} />;
      })}
      <circle cx={x} cy={y - 40 * e * s} r={70 * s * (0.6 + 0.6 * e)} fill="#c9bedb" stroke={L} strokeWidth={4} />
    </g>
  );
};

// ------------------------------------------------------------------ enquadramento do quadro 0 (H1): página do Salmo 91
/** mesmo lugar/escala/rotação da página no primeiro quadro do vídeo (H1, cenasTemplo) */
export const PAG0 = { x: 540, y: 1035, s: 0.9, rot: -3 } as const; // = PG de cenasTemplo (câmera do quadro 0: [1, 540, 960])

/** o mesmo fundo do gancho (FundoGancho de cenasTemplo, sem os raios): papel quente, luz no centro, vinheta roxa */
const FundoLoop: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="rspVin" cx={540} cy={980} r={1150} gradientUnits="userSpaceOnUse">
        <stop offset={0.3} stopColor="#2f2140" stopOpacity={0} /><stop offset={1} stopColor="#2f2140" stopOpacity={0.62} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#ecdcb8" />
    <circle cx={540} cy={1000} r={620} fill="#fff6de" opacity={0.6} filter="url(#nev2)" />
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#rspVin)" />
  </g>
);

// ================================================================== PLANOS
const DE_N7 = T.N7 - 0.2, DE_N8b = M.foiN8 - 0.1, DE_F2 = T.F2 - 0.2;
const T_PAG = DURACAO - 0.9;

// N7 · Jesus ergue a mão (o Tentador para no meio da frase)
const T_MAO = w("N7", "nem") + 0.02; // a mão sobe no "nem" e já está erguida no "discutiu"
const jesusMao = (a: number): Pt => {
  const k = acao(a, T_MAO, 0, 1, { prep: 0.25, dur: 0.16, recuo: 0.15, sobra: 0.1, assenta: 0.4 });
  return [mix(66, 104, k), mix(-128, -262, k)];
};
const BLA = "BLÁ BLÁ BLÁ BLÁ";

export const PLANOS_RESPOSTA: Plano[] = [
  // 1 · "E Jesus nem discutiu." — dois no pináculo; o Tentador tagarela; Jesus ergue a mão aberta; o Tentador congela no meio da frase
  {
    de: DE_N7,
    fundo: "nenhum",
    cam: (a, de) => [ir(a, de, M.respondeu, 1.12, 1.2), ir(a, de, M.respondeu, 450, 430), ir(a, de, M.respondeu, 1080, 1070)],
    cena: (a) => {
      const T_PARA = M.discutiu - 0.02;
      const para = a >= T_PARA;
      const ap = para ? T_PARA : a; // o Tentador congela
      const susto = acao(a, T_PARA + 0.02, 0, 1, { prep: 0.04, dur: 0.08, recuo: 0, sobra: 0.3, assenta: 0.3 });
      const nChar = Math.floor(c01((ap - DE_N7 + 0.15) / 1.8) * BLA.length);
      const txt = BLA.slice(0, Math.max(1, nChar)) + (para ? "—" : "");
      const balK = pk(a, DE_N7 - 0.05, 0.25) * (1 - ir(a, M.respondeu - 0.25, M.respondeu, 0, 1));
      const gest = Math.sin(ap * 6.5);
      return (
        <CenaPinaculo a={a}>
          <Ps id="jn7a" x={JX} y={CHAO} s={S} a={a} k={2} {...JESUS2} expr="calmo" vira={0.35} olho={[14, 0]} maoD={jesusMao(a)} maoE={[-66, -128]} />
          {/* palma aberta: brilho suave quando ela para */}
          {a > T_MAO && <circle cx={JX + 104 * S} cy={CHAO - 262 * S} r={60 + 10 * Math.sin(a * 5)} fill="#fff3c4" opacity={0.55 * c01((a - T_MAO) / 0.3)} filter="url(#bri2)" />}
          <Tent id="rspT1" x={TX} y={CHAO} a={a} expr="fala" boca={para ? 0.85 : falaB(a)} vira={-0.55} olhar={para ? -1 : -0.4}
            maoD={[mix(116, 128, (gest + 1) / 2), -186 + 8 * gest]} dedoD maoE={para ? [-62, -212] : [-64 + 6 * gest, -196 - 12 * gest]}
            incl={para ? -4 - 3 * susto : 4 * Math.sin(ap * 4)} rabo={para ? 0.2 : Math.sin(ap * 3)} ss={[1 - 0.03 * susto, 1 + 0.04 * susto]} />
          <Balao x={TX + 30} y={CHAO - 820} w={460} h={130} px={TX - 20} py={CHAO - 720} k={balK} rot={2}>
            <text x={TX + 30} y={CHAO - 820 + 22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={COR.tinta} letterSpacing={2}>{txt}</text>
          </Balao>
          {para && a < M.respondeu && <path d={`M${TX + 70} ${CHAO - 700} l14 -30 M${TX + 92} ${CHAO - 680} l28 -14 M${TX + 50} ${CHAO - 710} l2 -32`} stroke={L} strokeWidth={6} strokeLinecap="round" opacity={c01((a - T_PARA) / 0.1)} filter="url(#t2)" />}
        </CenaPinaculo>
      );
    },
  },
  // 2 · "Respondeu com outro versículo:" — perto de Jesus; o rolo de Deuteronômio aparece nas mãos e desenrola
  {
    de: M.respondeu - 0.08, flash: false, fundo: "nenhum",
    cam: (a, de) => [ir(a, de, M.naoPonha, 1.62, 1.74), ir(a, de, M.naoPonha, 360, 372), ir(a, de, M.naoPonha, 1050, 1040)],
    cena: (a) => {
      const aparece = pk(a, M.respondeu - 0.02, 0.3);
      const abre = ir(a, M.outro - 0.1, VERS7 + 0.2, 0.06, 1, Easing.out(Easing.cubic));
      const half = 104 * abre + 12;
      const titK = c01((a - VERS7) / 0.2);
      return (
        <CenaPinaculo a={a}>
          <Tent id="rspT2" x={TX + 20} y={CHAO} a={a} expr="fala" boca={0.85} vira={-0.55} olhar={-1} maoD={[128, -186]} dedoD maoE={[-62, -212]} incl={-6} rabo={0.2} />
          <Ps id="jn7b" x={JX} y={CHAO} s={S} a={a} k={2} {...JESUS2} expr={a > VERS7 ? "fala" : "calmo"} boca={0}
            vira={0.15} olho={[6, 10]} maoE={[-half, -168]} maoD={[half, -168]}
            frente={aparece > 0.01 ? (
              <g transform={`translate(0 -168) scale(${aparece})`} filter="url(#t2)">
                <Rolo id="rspRolo" abre={abre} w={210} h={112} sw={3.4}>
                  <text x={0} y={-22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={VERM} letterSpacing={1} opacity={titK}>DEUTERONÔMIO</text>
                  <path d="M-80 -8 L80 -8" stroke={VERM} strokeWidth={1.6} opacity={0.4 * titK} />
                  {[8, 22, 36].map((y, i) => <path key={i} d={`M-78 ${y} L${78 - i * 22} ${y}`} stroke="#7a6350" strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />)}
                </Rolo>
              </g>
            ) : undefined} />
          {a > VERS7 && <Brilhos a={a} pts={[[JX - 150, CHAO - 470, 16], [JX + 170, CHAO - 430, 20], [JX + 40, CHAO - 560, 12]].map(([x, y, r], i) => [x, y, r * pk(a, VERS7 + i * 0.08, 0.3)] as [number, number, number])} />}
        </CenaPinaculo>
      );
    },
  },
  // 3 · "não ponha o Senhor, seu Deus, à prova." — a citação grande num pergaminho; no "prova" o Tentador recua, capuz murcha
  {
    de: M.naoPonha - 0.1, fundo: "nenhum",
    cam: (a, de) => {
      const [tx, ty] = tremor(a, [M.prova + 0.02], 10, 0.35);
      return [ir(a, de, DE_N7 + 7.3, 1.02, 1.07), 500 + tx, 900 + ty];
    },
    hud: (a) => (
      <>
        <PergCitacao a={a} t0={M.naoPonha - 0.1} />
        {a > M.naoPonha + 0.2 && <Etiqueta texto="MATEUS 4:7 · DEUTERONÔMIO 6:16" de={q(M.naoPonha + 0.2)} x={540} y={1612} tam={44} rot={-1.5} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const rec = acao(a, M.prova + 0.02, 0, 1, { prep: 0.18, dur: 0.14, recuo: 0.1, sobra: 0.12, assenta: 0.5 });
      const recua = a >= M.prova - 0.05;
      const suor = a > M.senhor + 0.1;
      const treme = a > M.senhor && !recua ? 2.5 * Math.sin(a * 40) : 0;
      const bal = balanco(a, [M.prova + 0.16], 9, 2.4, 3);
      return (
        <CenaPinaculo a={a}>
          <Ps id="jn7c" x={JX} y={CHAO} s={S} a={a} k={2} {...JESUS2} expr="fala" boca={a < 73.0 ? falaB(a) * 0.6 : 0} vira={0.3} olho={[12, 0]}
            maoE={[-116, -168]} maoD={[116, -168]}
            frente={<g transform="translate(0 -168)" filter="url(#t2)"><Rolo id="rspRolo3" abre={1} w={210} h={112} sw={3.4}>
              <text x={0} y={-22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={VERM} letterSpacing={1}>DEUTERONÔMIO</text>
              {[8, 22, 36].map((y, i) => <path key={i} d={`M-78 ${y} L${78 - i * 22} ${y}`} stroke="#7a6350" strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />)}
            </Rolo></g>} />
          {/* luz quente do versículo empurrando */}
          {a > M.prova - 0.1 && <ellipse cx={JX + 200} cy={CHAO - 280} rx={220 * (0.6 + 0.4 * rec)} ry={120} fill="#fff1b8" opacity={0.5 * (1 - c01((a - M.prova) / 0.9))} filter="url(#nev2)" />}
          <Tent id="rspT3" x={TX + 20 + 60 * rec + treme} y={CHAO} a={a} expr={recua ? "recua" : "fala"} boca={0.85} vira={-0.55} olhar={recua ? -0.5 : -1}
            maoD={recua ? [96 + bal, -300 - bal * 2] : [128, -186]} dedoD={!recua} maoE={recua ? [-110, -290 + bal * 2] : [-62, -212]}
            incl={recua ? 8 + bal * 0.6 : -6} rabo={recua ? -0.6 + 0.04 * bal : 0.2} rot={recua ? 3 + bal * 0.4 : 0}
            ss={recua ? [1 + 0.04 * (1 - rec), 0.96 + 0.04 * rec] : [1, 1]} piscar={suor && !recua ? 0 : undefined} />
          {suor && !recua && <path d={`M${TX + 90} ${CHAO - 600} q9 14 0 20 q-9 -6 0 -20 z`} fill="#bfdcea" stroke={L} strokeWidth={3} transform={`translate(0 ${((a - M.senhor) * 60) % 50})`} filter="url(#t2)" />}
        </CenaPinaculo>
      );
    },
  },

  // 4 · "Foi isso que o diabo propôs. Isso não é fé. É teste." — o Tentador na beira apontando o abismo (callback do PULA);
  //     FÉ aparece e é riscada; carimbo TESTE cai em cima (hit-stop, tremor, poeira)
  {
    de: DE_N8b, fundo: "nenhum",
    cam: (a, de) => {
      const [tx, ty] = tremor(a, [M.teste], 22, 0.5);
      const p = ir(a, ISSO2 - 0.2, M.fe, 0, 1, suave);
      return [mix(ir(a, de, ISSO2, 1.34, 1.42), 1.14, p) + 0.04 * ir(a, M.teste, M.teste + 0.6, 1, 0), mix(690, 640, p) + tx, mix(1160, 990, p) + ty];
    },
    hud: (a) => {
      const pulaK = pk(a, M.propos - 0.08, 0.3) * (1 - ir(a, ISSO2 - 0.1, ISSO2 + 0.1, 0, 1));
      const feK = pk(a, M.fe - 0.08, 0.3);
      const risca = ir(a, M.fe + 0.22, M.fe + 0.42, 0, 1, Easing.out(Easing.quad));
      const FY = 410;
      const desce = ir(a, E_TESTE, M.teste, 0, 1, Easing.in(Easing.cubic));
      const bateu = a >= M.teste;
      const tl = congela(a, [M.teste], 3);
      const sobe = bateu ? ir(tl, M.teste + 0.04, M.teste + 0.26, 0, 1, Easing.in(Easing.quad)) : 0;
      const sq = bateu ? Math.max(0, 1 - (a - M.teste) / 0.12) : 0;
      const yS = bateu ? mix(FY, -700, sobe) : mix(-700, FY, desce);
      const [hx, hy] = tremor(a, [M.teste], 14, 0.45);
      return (
        <g transform={`translate(${hx} ${hy})`}>
          {pulaK > 0.01 && <Quadro x={850} y={1180} rot={6} k={pulaK} fundo="#fffaf0" linhas={[{ t: "PULA?", tam: 96, cor: VERM }]} />}
          {/* FÉ riscada (some debaixo do carimbo) */}
          {feK > 0.01 && (
            <g transform={`translate(540 ${FY}) scale(${feK}) rotate(-3)`} opacity={bateu ? 0.18 : 1} filter="url(#tintaFixa)">
              <text x={0} y={80} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={250} fill="#fffaf0" stroke={COR.tinta} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round" letterSpacing={8}>FÉ</text>
              {risca > 0 && (
                <path d={`M-200 -20 L${f1(-200 + 400 * risca)} ${f1(-20 + 46 * risca)}`} stroke={VERM} strokeWidth={30} strokeLinecap="round" />
              )}
              {risca > 0.6 && <path d={`M-180 50 L${f1(-180 + 380 * c01((risca - 0.6) / 0.4))} ${f1(50 - 70 * c01((risca - 0.6) / 0.4))}`} stroke={VERM} strokeWidth={24} strokeLinecap="round" />}
            </g>
          )}
          {/* sombra do carimbo chegando */}
          {a > E_TESTE && !bateu && (() => { const sp = c01((a - E_TESTE) / (M.teste - E_TESTE)); return <ellipse cx={540} cy={FY + 20} rx={360 * (0.4 + 0.6 * sp)} ry={70 * (0.4 + 0.6 * sp)} fill={COR.tinta} opacity={0.3 * sp} filter="url(#bri2)" />; })()}
          {/* a marca TESTE */}
          {bateu && <g transform={`translate(540 ${FY}) rotate(-7) scale(${1 + 0.06 * sq})`}><Marca k={1} txt="TESTE" w={780} h={250} tam={170} /></g>}
          {bateu && <Poeirada a={a} t={M.teste} x={540} y={FY + 110} larg={700} n={12} />}
          {bateu && a < M.teste + 0.08 && <rect x={0} y={0} width={1080} height={1920} fill="#fffaf0" opacity={0.45 * (1 - (a - M.teste) / 0.08)} />}
          {/* o carimbo (desce acelerando, amassa, sobe) */}
          {(desce > 0 || bateu) && sobe < 1 && <g transform={`translate(540 ${yS + 125}) rotate(-7)`} filter="url(#t2)"><CarimboObj s={1.25} sq={sq} /></g>}
        </g>
      );
    },
    cena: (a) => {
      const bateu = a >= M.teste;
      const pulo = bateu ? acao(a, M.teste + 0.02, 0, 1, { prep: 0.01, dur: 0.1, recuo: 0, sobra: 0.4, assenta: 0.4 }) * (1 - ir(a, M.teste + 0.3, M.teste + 0.55, 0, 1)) : 0;
      const aponta = acao(a, M.diaboN8 - 0.05, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.2, sobra: 0.1, assenta: 0.4 });
      const fala = a > M.foiN8 && a < M.propos + 0.6;
      const ri = a > M.fe && !bateu;
      const x = 662;
      return (
        <CenaPinaculo a={a}>
          {/* pedrinha que cai no "propôs" */}
          {a > M.propos && a < M.propos + 1.4 && (() => { const t = a - M.propos; return <path transform={`translate(${790 + 30 * t} ${CHAO + 20 + 420 * t * t}) rotate(${t * 300}) scale(0.45)`} d="M-34 0 C-38 -20 -16 -30 2 -26 C24 -30 38 -14 34 0 Z" fill="#d6c4a0" stroke={L} strokeWidth={6} filter="url(#t2)" />; })()}
          <Tent id="rspT4" x={x} y={CHAO - 70 * pulo} a={a} expr={bateu ? "recua" : ri ? "sorri" : fala ? "fala" : "sorri"} boca={falaB(a)} vira={0.35} olhar={bateu ? -0.8 : 0.6}
            maoD={[mix(70, 140, aponta), mix(-140, -112, aponta) + 6 * Math.sin(a * 5)]} dedoD maoE={bateu ? [-96, -300] : [-40, -214]} fechaE={bateu ? 0 : 0.6}
            incl={bateu ? -10 * (1 - c01((a - M.teste) / 0.6)) : 6 + 3 * Math.sin(a * 2.2)} rabo={Math.sin(a * 2.6) * 0.8}
            ss={bateu ? amassa(a, [M.teste + 0.02, M.teste + 0.5], 0.16, 0.3) : [1, 1]} />
        </CenaPinaculo>
      );
    },
  },

  // 5 · "O diabo também sabe versículo." — o Tentador, convencido, lê uma Bíblia de nariz em pé, dedo em riste
  {
    de: DE_F2, fundo: "nenhum",
    cam: (a, de) => [ir(a, de, M.eleSo, 1.5, 1.6), ir(a, de, M.eleSo, 500, 500), ir(a, de, M.eleSo, 1050, 1040)],
    cena: (a) => {
      const dedo = acao(a, M.versiculoF, 0, 1, { prep: 0.2, dur: 0.14, recuo: 0.2, sobra: 0.12, assenta: 0.4 });
      return (
        <CenaPinaculo a={a}>
          <Tent id="rspT5" x={500} y={CHAO} a={a} expr="fala" boca={a > M.diaboF - 0.1 ? falaB(a) : 0} piscar={0.55} vira={-0.2} olhar={0.6}
            incl={-7 + 3 * Math.sin(a * 2.4)} maoE={[-92, -160]} fechaE={0.55}
            maoD={[mix(70, 92, dedo), mix(-200, -306, dedo)]} dedoD={dedo > 0.3} rabo={Math.sin(a * 2.2) * 0.7}
            objE={<g transform="translate(92 -10) rotate(-4) scale(0.86)"><BibliaT giro={0} id="rspB1" /></g>} />
          {a > M.versiculoF && <Brilhos a={a} pts={[[500 + 92 * S + 30, CHAO - 306 * S - 50, 16 * pk(a, M.versiculoF + 0.05, 0.3)]]} />}
        </CenaPinaculo>
      );
    },
  },
  // 6 · "Ele só não lê inteiro." — ele vira a Bíblia pra mostrar: cheia de buracos recortados; cai um pedaço; o rosto murcha
  {
    de: M.eleSo - 0.08, flash: false, fundo: "nenhum",
    cam: (a, de) => {
      const p = ir(a, M.naoLe - 0.15, M.naoLe + 0.25, 0, 1, suave);
      return [mix(1.6, 1.86, p) + 0.02 * ir(a, de, M.agora, 0, 1), 500, mix(1040, 1010, p)];
    },
    cena: (a) => {
      const giro = ir(a, M.eleSo - 0.02, M.eleSo + 0.34, 0, 1, Easing.inOut(Easing.cubic));
      const murcha = a >= M.inteiroF;
      const desc = acao(a, M.inteiroF + 0.02, 0, 1, { prep: 0.08, dur: 0.18, recuo: 0, sobra: 0.15, assenta: 0.4 });
      const BY = -184 + 10 * desc;
      // emenda com o plano anterior: a mão esquerda segurava o livro e a direita estava erguida
      const ab = ir(a, M.eleSo - 0.08, M.eleSo + 0.14, 0, 1, Easing.out(Easing.cubic));
      const mE: Pt = [mix(-92, -114, ab), mix(-160, BY + 10, ab)], mD: Pt = [mix(92, 114, ab), mix(-306, BY + 10, ab)];
      const bc: Pt = [0, mix(-170, BY, ab)], bs = mix(0.86, 1, ab), br = mix(-4, 0, ab) + (murcha ? 4 * desc : 0);
      // pedaço que cai de um buraco
      const tq = a - (M.naoLe + 0.1);
      return (
        <CenaPinaculo a={a}>
          <Tent id="rspT6" x={500} y={CHAO} a={a} expr={murcha ? "recua" : "sorri"} piscar={murcha ? 0 : 0.5} vira={murcha ? 0.1 : -0.1}
            olhar={murcha ? 0.2 : 0} incl={murcha ? 6 * desc : -7}
            maoE={mE} maoD={mD} fechaE={mix(0.5, 0.4, ab)} fechaD={0.4 * ab} dedoD={ab < 0.4} rabo={murcha ? -0.7 : Math.sin(a * 2.2) * 0.6}
            ss={murcha ? [1 + 0.03 * desc, 1 - 0.04 * desc] : [1, 1]}
            objE={<g transform={`translate(${f1(bc[0] - mE[0])} ${f1(bc[1] - mE[1])}) rotate(${f1(br)}) scale(${bs})`}><BibliaT giro={giro} id="rspB2" /></g>} />
          {tq > 0 && tq < 1.6 && (
            <g transform={`translate(${500 + (60 + 40 * Math.sin(tq * 5)) * S * 0.5 + 40} ${CHAO + (BY + 20) * S + 520 * tq * tq + 40 * tq}) rotate(${20 * Math.sin(tq * 7)}) scale(${S * 0.32})`} filter="url(#t2)">
              <Tira marca={0} />
            </g>
          )}
          {murcha && a < M.agora && <path d={`M${500 + 50 * S} ${CHAO - 360 * S} q8 13 0 19 q-8 -6 0 -19 z`} fill="#bfdcea" stroke={L} strokeWidth={2.6} transform={`translate(0 ${(a - M.inteiroF) * 30})`} filter="url(#t2)" />}
        </CenaPinaculo>
      );
    },
  },
  // 7 · "Agora você sabe o pedaço que ele cortou." — a ovelha pula na frente e mostra a tira (texto legível, grifo);
  //     o Tentador recua resmungando e some numa fumaça
  {
    de: M.agora - 0.1, fundo: "nenhum",
    cam: (a, de) => [ir(a, de, T_PAG, 1.3, 1.38), ir(a, M.voceF, M.cortou + 0.4, 500, 620), ir(a, de, T_PAG, 1040, 1030)],
    cena: (a) => {
      // ovelha: pula da direita e pousa no meio
      const t0 = M.agora - 0.08, t1 = M.voceF + 0.25;
      const p = c01((a - t0) / (t1 - t0));
      const ox = mix(1240, 630, Easing.out(Easing.quad)(p)), oyJ = -170 * 4 * p * (1 - p);
      const pousa = amassa(a, [t1], 0.2, 0.38);
      const ergue = acao(a, SABE2 - 0.05, 0, 1, { prep: 0.18, dur: 0.16, recuo: 0.2, sobra: 0.12, assenta: 0.5 });
      const OS = 1.96;
      const hy = mix(-82, -100, ergue);
      const tiraB = ir(a, M.pedacoF - 0.1, M.pedacoF + 0.25, 0, 1) * (1 - 0.5 * ir(a, M.pedacoF + 0.4, M.cortou, 0, 1)) + 0.7 * pk(a, M.cortou, 0.3) * (1 - ir(a, M.cortou + 0.3, M.cortou + 0.8, 0, 1));
      // tentador: recua pra esquerda encolhendo, resmunga e some
      const sai = Easing.out(Easing.cubic)(c01((a - M.agora + 0.05) / 1.1)) * 0.8 + 0.2 * c01((a - M.agora - 1.05) / 0.75);
      const some = a >= M.cortou + 0.05;
      const tx = mix(480, 220, sai);
      const kR = pk(a, M.voceF, 0.3) * (some ? 0 : 1);
      return (
        <CenaPinaculo a={a}>
          {!some && (
            <Tent id="rspT7" x={tx} y={CHAO - 10 * Math.abs(Math.sin(a * 9)) * sai} s={S * mix(1, 0.86, sai)} a={a} expr={a > M.voceF ? "bravo" : "recua"} vira={0.5} olhar={0.8}
              maoE={[-100, -170]} maoD={[60, -150]} fechaE={0.6} fechaD={0.3} incl={-4 + 3 * Math.sin(a * 14) * sai}
              objE={<g transform="translate(66 22) rotate(-70) scale(0.82)"><BibliaT giro={0} id="rspB3" /></g>} rabo={-0.8} />
          )}
          <Fumaca a={a} t={M.cortou + 0.02} x={tx} y={CHAO - 250} s={1.4} />
          {/* ovelha com a tira na frente do peito, virada pra câmera */}
          <g filter="url(#t2)">
            <Ov x={ox} y={CHAO + 60 + oyJ} s={OS} a={a} k={1} ss={pousa} expr={a > M.cortou ? "ri" : "feliz"} olho={[0, 6]} incl={-3 + 2 * Math.sin(a * 3)}
              maoE={[-146, hy + 10]} maoD={[146, hy + 10]} orelha={0.05 + 0.05 * balanco(a, [t1], 1, 2.2, 3)}
              objFrente={<g transform={`translate(0 ${hy}) rotate(${-2 + 1.5 * Math.sin(a * 2.5)}) scale(0.5)`}><Tira marca={1} brilho={0.45 * tiraB} /></g>} />
          </g>
          <Brilhos a={a} pts={a > M.pedacoF ? [[ox - 330, CHAO - 260, 22], [ox + 340, CHAO - 300, 18], [ox + 260, CHAO - 120, 14], [ox - 280, CHAO - 80, 12]].map(([x, y, r], i) => [x, y, r * pk(a, M.pedacoF + i * 0.07, 0.3)] as [number, number, number]) : []} />
          <Resmungo a={a} x={tx + 90} y={CHAO - 700} k={kR} />
        </CenaPinaculo>
      );
    },
  },
  // 8 · (respiro → loop) o mesmo gancho do quadro 0 (cenasTemplo.GANCHO), tocado no tempo local t = a − DURACAO − INICIO
  //     (de −1,3 a −0,4): o Tentador já cortando, Jesus ao lado, letreiro; o último quadro emenda no primeiro (a = −0,4)
  {
    de: T_PAG, fundo: "nenhum",
    cam: (a, de, ate) => GANCHO.cam!(a - DURACAO - INICIO, de, ate),
    cena: (a) => GANCHO.cena(a - DURACAO - INICIO),
    hud: (a) => GANCHO.hud(a - DURACAO - INICIO),
  },
];
void ([] as ExprT[]); void TT; void Etiqueta; void FundoLoop;
