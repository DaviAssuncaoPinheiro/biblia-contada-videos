// Ep. 25 — peças da PARTE 5 (a nuvem de testemunhas): pista de corrida ao ar livre, ovelha correndo, arquibancada de nuvem, galeria. Tudo de dia.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { laPath } from "../../estilo/v2/base";
import { Ceu2, Flores2, Nuvem2, Sol2, Arvore2, Tufos } from "../../estilo/v2/cenario2";
import { M, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { ABRAAO2, DAVI2, MOISES2, PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { c01, lerp, Ov, Ps, Pt } from "./comum";

export const L = M.linha;
const s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ gente
type Pre = Omit<Pessoa2Props, "id">;
export const ABEL5: Pre = { tunica: "#8fae74", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#6a4a2e", barba: "nenhuma", pele: PELE.media };
export const NOE5: Pre = { tunica: "#7fa3b8", faixa: "#8a5631", manto: { tipo: "capa", cor: "#b8734a", cor2: "#9c5c38" }, cabeloTipo: "curto", cabelo: "#e6e0d4", barba: "cheia", barbaCor: "#f1ece2", pele: PELE.media };
export const SARA5: Pre = { mulher: true, tunica: "#c98a9a", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fdf0dc", cabecaCor2: "#a9677a", cabelo: "#cfc6b6", pele: PELE.morena };
export const RAABE5: Pre = { mulher: true, tunica: "#e0a24e", faixa: "#b8432e", cabeca: "veu", cabecaCor: "#c2513a", cabecaCor2: "#f0c768", cabelo: "#2e1d14", pele: PELE.escura };
export const ABRAAO5 = ABRAAO2, MOISES5 = MOISES2, DAVI5 = DAVI2;

// ------------------------------------------------------------------ pista ao ar livre
/** céu, morros, arvoredo, cerca com bandeirinhas e a pista de terra. `off` = quanto o mundo já andou (px). Chão dos pés ≈ y 920. */
export const Pista: React.FC<{ a: number; off?: number; id: string; sol?: boolean }> = ({ a, off = 0, id, sol = true }) => {
  const rol = (x: number, vel: number, per: number) => ((((x - off * vel) % per) + per) % per) - 400;
  return (
    <g>
      <Ceu2 id={`p5ceu${id}`} />
      {sol && <Sol2 x={1780} y={130} r={56} />}
      {[[200, 330, 1.2], [900, 190, 0.8], [1500, 400, 1], [2300, 250, 1.3]].map(([x, y, s], i) => <Nuvem2 key={i} x={rol(x + a * 14, 0.05, 2720)} y={y} s={s} />)}
      <g filter="url(#t2)">
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${rol(i * 1000, 0.14, 3000)} 0)`}><path d="M-60 720 Q240 470 560 620 Q800 520 1060 720 Z" fill="#b9d39a" stroke="#8a6c58" strokeWidth={3} strokeLinejoin="round" /></g>)}
        <rect x={-300} y={690} width={2520} height={120} fill="#a9c77f" /><path d="M-300 690 L2220 690" stroke={L} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => <Arvore2 key={i} x={rol(150 + i * 560, 0.35, 2800)} y={720} s={0.62 + (i % 2) * 0.16} seed={4 + i} longe />)}
        {/* cerca com bandeirinhas */}
        {Array.from({ length: 12 }, (_, i) => { const x = rol(i * 240, 0.62, 2880); return <g key={i} transform={`translate(${x} 0)`}><path d="M-9 790 L-9 650 L9 650 L9 790 Z" fill="#c98a4e" {...J} strokeWidth={3.6} /><path d="M9 668 Q124 706 231 668" fill="none" stroke={L} strokeWidth={3.4} />{[0, 1, 2, 3].map((j) => { const bx = 36 + j * 50, by = 668 + 19 * s_(Math.PI * ((bx - 9) / 222)); return <path key={j} d={`M${bx - 16} ${by} L${bx + 16} ${by} L${bx + 3 * s_(a * 4 + i + j)} ${by + 40} Z`} fill={["#d8604a", "#f0c768", "#7fa3c4", "#fffaf0"][(i + j) % 4]} stroke={L} strokeWidth={3} strokeLinejoin="round" />; })}</g>; })}
        <path d="M-300 752 L2220 752" stroke={L} strokeWidth={15} /><path d="M-300 752 L2220 752" stroke="#c98a4e" strokeWidth={8} />
      </g>
      {/* pista */}
      <rect x={-300} y={790} width={2520} height={270} fill="#d98a5c" /><path d="M-300 790 L2220 790 M-300 1060 L2220 1060" stroke={L} strokeWidth={5} />
      <path d="M-300 822 L2220 822 M-300 1020 L2220 1020" stroke="#fffaf0" strokeWidth={9} />
      <path d="M-300 916 L2220 916" stroke="#fffaf0" strokeWidth={8} strokeDasharray="70 60" strokeDashoffset={off % 130} opacity={0.75} />
      {Array.from({ length: 36 }, (_, i) => <ellipse key={i} cx={rol(i * 79, 1, 2844)} cy={840 + ((i * 67) % 160)} rx={6 + (i % 3) * 3} ry={3.4} fill="#b96f47" opacity={0.7} />)}
      <rect x={-300} y={1060} width={2520} height={340} fill="#8fb36a" />
      <Tufos pts={Array.from({ length: 16 }, (_, i) => [rol(i * 170, 1.2, 2720), 1076, 1.6] as [number, number, number])} />
      <Flores2 pts={Array.from({ length: 9 }, (_, i) => [rol(60 + i * 310, 1.2, 2790), 1084, 1.3] as [number, number, number])} />
    </g>
  );
};

// ------------------------------------------------------------------ ovelha de faixa na testa
export const FaixaTesta: React.FC<{ a: number; incl?: number; vento?: number }> = ({ a, incl = 0, vento = 0 }) => (
  <g transform={`rotate(${incl} 0 -134)`}>
    {[0, 1].map((i) => <path key={i} d={`M-62 -226 q${-26 - vento * 22} ${2 + i * 14 + 9 * vento * s_(a * 17 + i * 2)} ${-42 - vento * 36} ${16 + i * 16 - vento * 8 + 10 * vento * s_(a * 15 + i)}`} fill="none" stroke={L} strokeWidth={17} strokeLinecap="round" />)}
    {[0, 1].map((i) => <path key={i} d={`M-62 -226 q${-26 - vento * 22} ${2 + i * 14 + 9 * vento * s_(a * 17 + i * 2)} ${-42 - vento * 36} ${16 + i * 16 - vento * 8 + 10 * vento * s_(a * 15 + i)}`} fill="none" stroke="#e2453a" strokeWidth={10} strokeLinecap="round" />)}
    <path d="M-67 -236 C-36 -250 36 -250 67 -236 L66 -214 C36 -228 -36 -228 -66 -214 Z" fill="#e2453a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-60 -226 C-34 -238 34 -238 60 -226" fill="none" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" />
    <circle cx={-62} cy={-226} r={9} fill="#e2453a" stroke={L} strokeWidth={3.4} />
  </g>
);
export const Gota: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => <path d="M0 -16 q13 19 0 27 q-13 -8 0 -27 z" fill="#bfdcea" stroke={L} strokeWidth={3} strokeLinejoin="round" opacity={op} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} />;

/** ovelha correndo de lado (para a direita): pernas em ciclo, braços balançando, suor e poeira. `ph` = fase do passo. */
export const OvelhaCorre: React.FC<{ id: string; a: number; x: number; y: number; s: number; ph: number; expr?: Ovelha2Props["expr"]; olho?: Pt; vira?: number; incl?: number; suor?: boolean; poeira?: boolean; maoD?: Pt; lagrima?: number }> = ({ id, a, x, y, s, ph, expr = "firme", olho = [14, 0], vira = 0.7, incl = 3, suor = true, poeira = true, maoD }) => {
  const sobe = 22 + 15 * Math.abs(s_(ph)), rot = 7;
  const perna = (l: number) => {
    const f = ph + (l > 0 ? Math.PI : 0), hx = l * 14 + 62 * s_(f), hy = -Math.max(0, c_(f)) * 50 - 4, qx = l * 16, qy = -36 - sobe, jx = (qx + hx) / 2 + 24, jy = (qy + hy) / 2 + 2;
    const d = `M${qx} ${qy} Q${jx} ${jy} ${hx} ${hy - 10}`;
    return <g><path d={d} fill="none" stroke={L} strokeWidth={31} strokeLinecap="round" /><path d={d} fill="none" stroke={l > 0 ? M.la : "#efe3cd"} strokeWidth={23} strokeLinecap="round" /><g transform={`translate(${hx} ${hy}) rotate(${-24 * c_(f) + 8})`}><path d="M-18 -12 C-18 -24 20 -24 22 -10 C22 1 12 3 0 3 C-12 3 -18 0 -18 -12 Z" fill={M.casco} {...J} strokeWidth={4} /></g></g>;
  };
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx={98 * s} ry={13 * s} fill={L} opacity={0.18} />
      {poeira && [0, 1, 2, 3].map((i) => { const p = (ph / (Math.PI * 2) * 1.6 + i / 4) % 1; return <circle key={i} cx={x - (56 + p * 190) * s} cy={y - (6 + p * 44 + (i % 2) * 8) * s} r={(9 + p * 20) * s} fill="#f4dcb8" stroke={L} strokeWidth={3} opacity={0.9 * (1 - p)} />; })}
      {poeira && [-150, -100, -52].map((dy, i) => <path key={i} d={`M${x - (112 + ((a * 260 + i * 37) % 60)) * s} ${y + dy * s} l${-58 * s} 0`} stroke={L} strokeWidth={4.5} strokeLinecap="round" opacity={0.45} />)}
      <g filter="url(#t2)">
        <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot} 0 -70)`}>{perna(-1)}{perna(1)}</g>
        <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot} 0 -70) translate(0 ${-sobe})`}>
          <clipPath id={`p5c${id}`}><rect x={-600} y={-600} width={1200} height={572} /><path d={laPath(0, -78, 75, 60, 12, 3)} transform="translate(0 -78) scale(1.045) translate(0 78)" /><rect x={28} y={-40} width={46} height={28} /></clipPath>
          <g clipPath={`url(#p5c${id})`}>
            <Ov id={`p5o${id}`} a={a} x={0} y={0} s={1} expr={expr} vira={vira} olho={olho} incl={incl} orelha={-0.25 + 0.3 * s_(ph * 2)}
              maoE={[-92, -96 - 46 * s_(ph)]} maoD={maoD ?? [92, -100 + 46 * s_(ph)]} objFrente={<FaixaTesta a={a} incl={incl} vento={1} />} />
          </g>
          {suor && [0, 1, 2].map((i) => { const p = (a * 1.7 + i / 3) % 1; return <Gota key={i} x={-58 - p * 90} y={-236 - 40 * s_(p * Math.PI) + i * 24 + p * 50} rot={60} s={1.1 - p * 0.4} op={1 - p * p} />; })}
        </g>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ coisas de torcida
export const Pipoca5: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {[[-26, -44], [-10, -54], [10, -50], [26, -42], [-18, -38], [2, -40], [18, -56]].map(([x, y], i) => <path key={i} d={laPath(x, y, 14, 12, 6, i + 2)} fill={i % 3 ? "#fff6d8" : "#fbe2a0"} stroke={L} strokeWidth={3} />)}
    <path d="M-36 -36 L36 -36 L26 32 L-26 32 Z" fill="#fffaf0" {...J} strokeWidth={4} />
    {[-22, 0, 22].map((x) => <path key={x} d={`M${x - 6} -34 L${x + 6} -34 L${x * 0.74 + 4} 30 L${x * 0.74 - 4} 30 Z`} fill="#e2453a" />)}
    <path d="M-36 -36 L36 -36 L26 32 L-26 32 Z" fill="none" {...J} strokeWidth={4} />
  </g>
);
export const Pipoquinha: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path d={laPath(0, 0, 17, 15, 6, 4)} fill="#fff6d8" stroke={L} strokeWidth={3} transform={`translate(${x} ${y}) scale(${s})`} />;
export const Binoculo: React.FC = () => (
  <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 22} 0)`}><circle r={24} fill="#3f4a63" {...J} /><circle r={14} fill="#a9d6ea" stroke={L} strokeWidth={3.4} /><path d="M-7 -5 q4 -6 11 -5" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>)}<path d="M-8 -6 L8 -6" stroke={L} strokeWidth={9} /></g>
);

// ------------------------------------------------------------------ nuvem
const NUVEM = (cx: number, cy: number, w: number, h: number, n: number, seed: number) => Array.from({ length: n }, (_, i) => [cx - w / 2 + (w * i) / (n - 1), cy + 14 * s_(i * 2.3 + seed), h * (0.8 + 0.35 * Math.abs(s_(i * 1.7 + seed))) * (i === 0 || i === n - 1 ? 0.75 : 1)] as const);
/** nuvem fofa em faixa (almofada de arquibancada) */
export const Banco: React.FC<{ y: number; w: number; h: number; n?: number; seed?: number; cor?: string; cx?: number }> = ({ y, w, h, n = 11, seed = 1, cor = "#fffaf0", cx = 0 }) => {
  const cs = NUVEM(cx, y, w, h, n, seed);
  return (
    <g>
      <g fill={L} stroke={L} strokeWidth={9}>{cs.map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} />)}<rect x={cx - w / 2} y={y} width={w} height={h * 0.7} /></g>
      <g fill={cor}>{cs.map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} />)}<rect x={cx - w / 2} y={y} width={w} height={h * 0.7} /></g>
      {cs.filter((_, i) => i % 2).map(([x, yy, r], i) => <path key={i} d={`M${x - r * 0.5} ${yy + r * 0.3} q${r * 0.45} ${r * 0.45} ${r} 0`} fill="none" stroke="#c9d9e2" strokeWidth={7} strokeLinecap="round" />)}
    </g>
  );
};

/** arquibancada de nuvem com 7 testemunhas. Origem = centro; largura ≈ 1360. `susto` = plateia desfeita; `foi` = quem já desceu (some) */
export const Arquibancada: React.FC<{ a: number; id: string; torce?: number; susto?: boolean }> = ({ a, id, torce = 1, susto }) => {
  const pula = (i: number) => -torce * 14 * Math.abs(s_(a * 5 + i * 1.7));
  const P = (i: number, pre: Pre, x: number, y: number, extra: Partial<Pessoa2Props> & { frente?: React.ReactNode } = {}) => (
    <Ps key={i} id={`p5a${id}${i}`} a={a} k={i} x={x} y={y + pula(i)} s={1} {...pre} expr={susto ? "espanto" : "sorri"} vira={x > 0 ? -0.45 : -0.2} incl={2.5 * s_(a * 3 + i)} {...extra} />
  );
  return (
    <g>
      <g opacity={0.95}><Banco y={-150} w={1180} h={96} n={9} seed={5} cor="#eaf4f8" /></g>
      {P(0, ABEL5, -450, 50, { maoE: [-44, -150], maoD: [44, -150], frente: <g transform="translate(0 -152)"><Pipoca5 /></g> })}
      {P(1, SARA5, -150, 40, { maoE: [-92, -290 - 20 * s_(a * 9)], maoD: [66, -128], expr: susto ? "espanto" : "fala" })}
      {P(2, MOISES5, 150, 40, susto ? {} : { maoE: [-30, -298], maoD: [30, -298], frente: <g transform="translate(0 -298)"><Binoculo /></g> })}
      {P(3, DAVI5, 450, 50, { maoE: [-76, -300 - 24 * s_(a * 11)], maoD: [76, -300 + 24 * s_(a * 11)], expr: susto ? "espanto" : "clama" })}
      <Banco y={-50} w={1220} h={74} seed={2} />
      {P(4, NOE5, -310, 290, { maoE: [-30, -298], maoD: [30, -298], expr: susto ? "espanto" : "calmo", frente: susto ? undefined : <g transform="translate(0 -298)"><Binoculo /></g> })}
      {P(5, ABRAAO5, 0, 296, { maoE: [-44, -150], maoD: [44, -150], frente: <g transform="translate(0 -152)"><Pipoca5 /></g> })}
      {P(6, RAABE5, 310, 290, { maoE: [-66, -128], maoD: [96, -300 - 18 * s_(a * 10)], frente: susto ? undefined : <g transform={`translate(104 ${-308 - 18 * s_(a * 10)}) rotate(${12 * s_(a * 10)})`}><path d="M0 0 L0 -96" stroke={L} strokeWidth={8} /><path d="M2 -96 L70 -76 L2 -52 Z" fill="#7fa3c4" {...J} /></g> })}
      <Banco y={170} w={1280} h={84} n={12} seed={9} />
      <Banco y={232} w={1040} h={62} n={9} seed={4} cor="#eef6f9" />
    </g>
  );
};

// ------------------------------------------------------------------ chegada
/** pórtico de chegada com faixa quadriculada. Pés em y; centro em x */
export const Portico: React.FC<{ x: number; y: number; w?: number; h?: number; a: number }> = ({ x, y, w = 360, h = 520, a }) => (
  <g transform={`translate(${x} ${y})`} filter="url(#t2)">
    {[-1, 1].map((l) => <g key={l}><path d={`M${(l * w) / 2 - 15} 0 L${(l * w) / 2 - 15} ${-h} L${(l * w) / 2 + 15} ${-h} L${(l * w) / 2 + 15} 0 Z`} fill="#c98a4e" {...J} /><circle cx={(l * w) / 2} cy={-h - 14} r={17} fill="#f0c768" {...J} /><path d={`M${(l * w) / 2} ${-h - 30} l0 -46`} stroke={L} strokeWidth={6} /><path d={`M${(l * w) / 2} ${-h - 76} q34 ${6 + 6 * s_(a * 5 + l)} 62 ${16} q-30 8 -62 16 Z`} fill="#d8604a" {...J} strokeWidth={3.6} /></g>)}
    <g transform={`translate(${-w / 2 + 15} ${-h + 10})`}>
      <rect width={w - 30} height={96} fill="#fffaf0" />
      {Array.from({ length: 24 }, (_, i) => { const n = 12, lw = (w - 30) / n; return (i % n + Math.floor(i / n)) % 2 ? <rect key={i} x={(i % n) * lw} y={Math.floor(i / n) * 48} width={lw} height={48} fill={L} /> : null; })}
      <rect width={w - 30} height={96} fill="none" {...J} />
    </g>
  </g>
);
export const Medalha5: React.FC<{ a: number; k?: number; i?: number }> = ({ a, k = 1, i = 0 }) => k <= 0 ? null : (
  <g transform={`translate(0 -196) scale(${k})`}>
    <path d="M-34 -44 L0 8 L34 -44" fill="none" stroke={L} strokeWidth={16} strokeLinejoin="round" /><path d="M-34 -44 L0 8 L34 -44" fill="none" stroke="#4b7fa6" strokeWidth={9} strokeLinejoin="round" />
    <circle cy={22} r={26} fill="#f0c768" {...J} strokeWidth={4} /><circle cy={22} r={15} fill="#fbe2a0" stroke={L} strokeWidth={2.6} />
    <path d="M0 11 l3.4 7.4 8 .8 -6 5.4 1.8 8 -7.2 -4.2 -7.2 4.2 1.8 -8 -6 -5.4 8 -.8 z" fill="#c98a2e" />
    <path d="M14 4 l12 -12 M22 16 l16 -4" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * s_(a * 8 + i)} />
  </g>
);
export const Bastao: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-62} y={-14} width={124} height={28} rx={13} fill="#f0c768" {...J} /><path d="M-34 -14 L-34 14 M34 -14 L34 14" stroke="#c2513a" strokeWidth={11} /><path d="M-18 -6 L18 -6" stroke="#fff6d8" strokeWidth={5} strokeLinecap="round" /></g>;
export const Pegada: React.FC<{ x: number; y: number; op?: number }> = ({ x, y, op = 1 }) => <g transform={`translate(${x} ${y}) rotate(84)`} opacity={op}><ellipse rx={10} ry={18} fill="#8a4a2c" /><ellipse cy={26} rx={7} ry={6} fill="#8a4a2c" /></g>;

// ------------------------------------------------------------------ galeria
/** quadro grande na beira da pista (moldura dourada em cavalete). (x,y) = centro do topo; w×h; `luz` 0..1 */
export const Quadro5: React.FC<{ id: string; x: number; y: number; w: number; h: number; k: number; luz: number; children: React.ReactNode }> = ({ id, x, y, w, h, k, luz, children }) => (
  <g transform={`translate(${x} ${y + h}) scale(${k}) translate(0 ${-h})`}>
    <path d={`M${-w * 0.32} ${h - 20} L${-w * 0.42} ${h + 130} M${w * 0.32} ${h - 20} L${w * 0.42} ${h + 130}`} stroke={L} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${-w * 0.32} ${h - 20} L${-w * 0.42} ${h + 130} M${w * 0.32} ${h - 20} L${w * 0.42} ${h + 130}`} stroke="#a86b3c" strokeWidth={16} strokeLinecap="round" />
    <rect x={-w / 2 - 22} y={-22} width={w + 44} height={h + 44} rx={14} fill="#b9793f" {...J} strokeWidth={6} />
    <rect x={-w / 2 - 9} y={-9} width={w + 18} height={h + 18} rx={8} fill="#dcaa48" stroke={L} strokeWidth={3.4} />
    <clipPath id={`p5q${id}`}><rect x={-w / 2} y={0} width={w} height={h} /></clipPath>
    <g clipPath={`url(#p5q${id})`}>{children}{luz < 1 && <rect x={-w / 2} y={0} width={w} height={h} fill="#f4e6c6" opacity={0.62 * (1 - luz)} />}</g>
    <rect x={-w / 2} y={0} width={w} height={h} fill="none" stroke={L} strokeWidth={5} />
    {[[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([i, j], n) => <circle key={n} cx={i * (w / 2 + 6)} cy={j * h + (j ? 6 : -6)} r={12} fill="#f0c768" stroke={L} strokeWidth={3.4} />)}
  </g>
);
export const Cordeiro5: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <path d={laPath(6, 0, 50, 32, 10, 5)} fill="#fff7ea" {...J} strokeWidth={4} />
    {[14, 34].map((x) => <path key={x} d={`M${x} 26 l2 26`} stroke={L} strokeWidth={11} strokeLinecap="round" />)}
    <g transform={`translate(-34 -22) rotate(${6 * s_(a * 3)})`}>
      {[-1, 1].map((l) => <ellipse key={l} cx={l * 27} cy={-2} rx={15} ry={8} fill="#f2b7a6" stroke={L} strokeWidth={3.4} transform={`rotate(${l * 24} ${l * 27} -2)`} />)}
      <path d={laPath(0, 0, 25, 24, 9, 8)} fill="#fff7ea" {...J} strokeWidth={4} />
      <path d="M-14 -2 q5 -7 10 0 M4 -2 q5 -7 10 0" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M-4 9 L4 9 L0 14 Z" fill={L} />
    </g>
  </g>
);
/** girafa: só pescoço e cabeça (espiando) */
export const Girafa: React.FC<{ a: number; f?: number; i?: number }> = ({ a, f = 1, i = 0 }) => (
  <g transform={`scale(${f} 1) rotate(${4 * s_(a * 2.2 + i)})`}>
    <path d="M-20 40 L-12 -86 L20 -86 L24 40 Z" fill="#f0c768" {...J} strokeWidth={4} />
    {[[-4, -60], [8, -34], [-6, -6], [10, 18]].map(([x, y], n) => <circle key={n} cx={x} cy={y} r={8} fill="#c98a4e" />)}
    <path d="M-8 -116 L-12 -140 M14 -118 L18 -142" stroke={L} strokeWidth={6} /><circle cx={-12} cy={-142} r={6} fill="#8a5631" /><circle cx={18} cy={-144} r={6} fill="#8a5631" />
    <ellipse cx={-22} cy={-108} rx={15} ry={8} fill="#f0c768" stroke={L} strokeWidth={3} />
    <path d="M-14 -96 C-16 -126 20 -128 24 -104 C50 -102 56 -74 30 -74 C10 -72 -12 -76 -14 -96 Z" fill="#f0c768" {...J} strokeWidth={4} />
    <circle cx={6} cy={-102} r={4.6} fill={L} /><circle cx={42} cy={-88} r={3} fill={L} />
  </g>
);
export const Elefante: React.FC<{ a: number; f?: number }> = ({ a, f = 1 }) => (
  <g transform={`scale(${f} 1)`}>
    {[-26, 18].map((x) => <rect key={x} x={x} y={-20} width={22} height={38} rx={8} fill="#a9b6c4" {...J} strokeWidth={4} />)}
    <ellipse cx={-4} cy={-38} rx={48} ry={36} fill="#a9b6c4" {...J} strokeWidth={4} />
    <path d={`M38 -56 C76 -54 70 -16 66 -2 q${4 + 4 * s_(a * 3)} 12 16 2`} fill="none" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d={`M38 -56 C76 -54 70 -16 66 -2 q${4 + 4 * s_(a * 3)} 12 16 2`} fill="none" stroke="#a9b6c4" strokeWidth={12} strokeLinecap="round" />
    <circle cx={36} cy={-58} r={28} fill="#a9b6c4" {...J} strokeWidth={4} /><ellipse cx={18} cy={-54} rx={17} ry={24} fill="#bcc7d3" {...J} strokeWidth={4} /><circle cx={46} cy={-64} r={4} fill={L} />
  </g>
);
/** arca de Noé com porta, janelas, casinha e rampa. Origem = centro da base */
export const Arca5: React.FC = () => (
  <g>
    <path d="M-150 -150 L-150 -240 L0 -300 L150 -240 L150 -150 Z" fill="#d9a066" {...J} /><path d="M-176 -232 L0 -306 L176 -232" fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /><path d="M-176 -232 L0 -306 L176 -232" fill="none" stroke="#b8432e" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    {[-86, 0, 86].map((x) => <g key={x}><rect x={x - 22} y={-216} width={44} height={46} rx={20} fill="#6b3f24" {...J} strokeWidth={4} /></g>)}
    <path d="M-260 -156 L260 -156 C250 -60 190 0 130 0 L-130 0 C-190 0 -250 -60 -260 -156 Z" fill="#a86b3c" {...J} strokeWidth={5.5} />
    <path d="M-250 -114 L250 -114 M-226 -70 L226 -70 M-188 -30 L188 -30" stroke={L} strokeWidth={3.4} opacity={0.6} />
    <path d="M-270 -168 L270 -168 L262 -146 L-262 -146 Z" fill="#c98a4e" {...J} />
  </g>
);

export { COR, FONTE, c01, lerp };
