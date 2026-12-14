// Curto 04 — VOCÊ (a ovelha é quem assiste): N2b · N6 · N8a · F1a
// Regras: tudo ancorado na fala (M/T); a ovelha sempre viva (respira, pisca, olhar dirigido); luz conta a emoção.
//   N2b  quarto à noite, chuva na janela, abraçada à Bíblia; o celular acende (momento difícil); ela olha pra você e diz "sim".
//   N6   tela dividida VISITAR (guarda-chuva, bate na porta, o sol volta e ela vai embora) | MORAR (dentro, lareira, tranca);
//        depois close: "você mora ou só visita?" com enquete.
//   N8a  bifurcação CAMINHO × ATALHO; pega o atalho (X), escorrega, fica pendurada e cobra o céu: "SEGURA AÍ!".
//   F1a  manhã dourada, caminho entre morros, ela anda tranquila com um anjo ao lado; "A PROMESSA É SUA INTEIRA".
import { React, Easing, COR, FONTE, Etiqueta, Ov, Ps, ANJO2, Brilhos, Quadro, ir, q, pk, amassa, balanco, tremor, M, T, VERM, L, st, w } from "./comum";
import type { Plano, Pt } from "./comum";
import { acao } from "../../estilo/dinamica";
import type { Expr2 } from "../../estilo/v2/ovelha2";
import { Lagrima } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Nuvem2, Morro2, Caminho2, Arvore2, Tufos, Flores2, Pedra2, Passaros2 } from "../../estilo/v2/cenario2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
/** pulso 0→1→0 em volta de t (sobe em `up`, desce em `dn`) */
const bump = (a: number, t: number, up = 0.1, dn = 0.25) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** relâmpago: dois clarões rápidos e um resto que apaga */
const relampago = (a: number, ts: number[]) => Math.max(0, ...ts.map((t) => {
  const u = a - t;
  if (u < 0 || u > 0.5) return 0;
  return u < 0.05 ? u / 0.05 : u < 0.1 ? 0.35 : u < 0.14 ? 0.9 : Math.max(0, 0.9 * (1 - (u - 0.14) / 0.36));
}));
const estrela = (x: number, y: number, R: number) =>
  `M${x} ${y - R} Q${x + R * 0.18} ${y - R * 0.18} ${x + R} ${y} Q${x + R * 0.18} ${y + R * 0.18} ${x} ${y + R} Q${x - R * 0.18} ${y + R * 0.18} ${x - R} ${y} Q${x - R * 0.18} ${y - R * 0.18} ${x} ${y - R} Z`;

// ------------------------------------------------------------------ filtros e degradês (ids com prefixo "vc")
const DefsV: React.FC = () => (
  <defs>
    {[3, 6, 12, 24, 40, 70].map((s) => (
      <filter key={s} id={`vcb${s}`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={s} /></filter>
    ))}
    {([["Q", "#ffc982", 0.5], ["F", "#ffcf7a", 0.85], ["D", "#fff1c4", 0.7], ["T", "#dfe6ff", 0.45]] as [string, string, number][]).map(([k, c, o]) => (
      <filter key={k} id={`vcrim${k}`} x="-35%" y="-35%" width="170%" height="170%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dy={-4} result="d" />
        <feGaussianBlur in="d" stdDeviation={10} result="b" />
        <feFlood floodColor={c} floodOpacity={o} />
        <feComposite in2="b" operator="in" result="g" />
        <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    ))}
  </defs>
);

/** chuva: riscos inclinados que descem em loop dentro de [x0,x1]×[y0,y1] */
const Chuva: React.FC<{ a: number; x0: number; x1: number; y0: number; y1: number; n?: number; ang?: number; vel?: number; comp?: number; op?: number; corC?: string; sw?: number; sem?: number }> = ({
  a, x0, x1, y0, y1, n = 60, ang = 14, vel = 1900, comp = 70, op = 0.55, corC = "#cfdcff", sw = 3, sem = 1,
}) => {
  if (op <= 0.01) return null;
  const H = y1 - y0 + comp, dx = Math.tan((ang * Math.PI) / 180);
  return (
    <g stroke={corC} strokeWidth={sw} strokeLinecap="round" opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const v = vel * (0.8 + 0.4 * hs(i, sem + 2));
        const y = y0 - comp + ((hs(i, sem) * H + a * v) % H);
        const x = x0 + hs(i, sem + 1) * (x1 - x0 + 200) - 100 - (y - y0) * dx;
        const c = comp * (0.6 + 0.6 * hs(i, sem + 3));
        return <path key={i} d={`M${x.toFixed(1)} ${y.toFixed(1)} l${(-c * dx).toFixed(1)} ${c.toFixed(1)}`} opacity={0.5 + 0.5 * hs(i, sem + 4)} />;
      })}
    </g>
  );
};
/** respingos no chão (anéis que abrem) */
const Respingos: React.FC<{ a: number; x0: number; x1: number; y: number; n?: number; op?: number; sem?: number }> = ({ a, x0, x1, y, n = 14, op = 0.7, sem = 5 }) => {
  if (op <= 0.01) return null;
  return (
    <g fill="none" stroke="#dfe8ff" strokeWidth={2.4} opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const per = 0.5 + 0.4 * hs(i, sem), u = ((a + hs(i, sem + 1) * per) % per) / per;
        const k = Math.floor((a + hs(i, sem + 1) * per) / per);
        const x = x0 + hs(i * 7 + k, sem + 2) * (x1 - x0), yy = y + hs(i * 3 + k, sem + 3) * 60;
        return <ellipse key={i} cx={x} cy={yy} rx={4 + 22 * u} ry={1.5 + 5 * u} opacity={1 - u} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ objetos
/** Bíblia aberta vista de frente (origem = centro da lombada). `brilho` acende as páginas. */
const Biblia: React.FC<{ w?: number; h?: number; brilho?: number; capa?: string }> = ({ w = 190, h = 118, brilho = 0, capa = "#8f3a2c" }) => {
  const m = w / 2;
  return (
    <g>
      {brilho > 0.01 && <ellipse cx={0} cy={0} rx={w * 0.62} ry={h * 0.62} fill="#ffe7a6" opacity={0.7 * brilho} filter="url(#vcb12)" />}
      {/* capa por trás */}
      <path d={`M${-m - 8} ${-h / 2 + 8} Q${-m / 2} ${-h / 2 - 4} -2 ${-h / 2 + 10} L2 ${-h / 2 + 10} Q${m / 2} ${-h / 2 - 4} ${m + 8} ${-h / 2 + 8} L${m + 8} ${h / 2 + 10} Q${m / 2} ${h / 2} 2 ${h / 2 + 14} L-2 ${h / 2 + 14} Q${-m / 2} ${h / 2} ${-m - 8} ${h / 2 + 10} Z`} fill={capa} {...st} strokeWidth={3.4} />
      {/* páginas */}
      {[-1, 1].map((l) => (
        <path key={l} d={`M0 ${-h / 2 + 8} Q${l * m * 0.5} ${-h / 2 - 6} ${l * m} ${-h / 2 + 2} L${l * m} ${h / 2 + 2} Q${l * m * 0.5} ${h / 2 - 8} 0 ${h / 2 + 8} Z`}
          fill={cor("#fbf3df", "#fff6d8", brilho)} {...st} strokeWidth={3} />
      ))}
      {/* linhas de texto */}
      <g stroke="#6b5444" strokeWidth={2.2} strokeLinecap="round" opacity={0.55}>
        {[-1, 1].map((l) => [0, 1, 2, 3, 4, 5].map((i) => {
          const y = -h / 2 + 18 + i * (h - 30) / 6, x0 = l * 12, x1 = l * (m - 12) * (i === 5 ? 0.6 : 1);
          return <path key={`${l}${i}`} d={`M${x0} ${y + 3} Q${(x0 + x1) / 2} ${y - 3} ${x1} ${y}`} fill="none" />;
        }))}
      </g>
      {/* "91" no alto da página direita */}
      <text x={m * 0.5} y={-h / 2 + 2} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={VERM} opacity={0.9}>91</text>
      {/* fita marcadora */}
      <path d={`M2 ${h / 2 + 6} L6 ${h / 2 + 38} L12 ${h / 2 + 30} L16 ${h / 2 + 40} L14 ${h / 2 + 8}`} fill="#d9a548" {...st} strokeWidth={2.4} />
    </g>
  );
};

/** coração partido (ícone de notícia ruim) */
const CoracaoPartido: React.FC<{ s?: number; abre?: number }> = ({ s = 1, abre = 0 }) => (
  <g transform={`scale(${s})`} {...st} strokeWidth={4 / s}>
    <g transform={`translate(${-3 * abre} ${2 * abre}) rotate(${-8 * abre} 0 30)`}>
      <path d="M0 30 C-44 0 -40 -36 -16 -36 C-6 -36 0 -28 0 -22 L-8 -8 L6 2 L-6 14 Z" fill="#d8604a" />
    </g>
    <g transform={`translate(${3 * abre} ${2 * abre}) rotate(${8 * abre} 0 30)`}>
      <path d="M0 -22 C0 -28 6 -36 16 -36 C40 -36 44 0 0 30 L-6 14 L6 2 L-8 -8 Z" fill="#d8604a" />
    </g>
    <path d="M-24 -20 C-28 -12 -26 -4 -22 2" stroke="#fbd3c8" strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);

/** celular deitado na coberta (origem = centro); `luz` acende a tela */
const Fone: React.FC<{ luz: number; treme: number; a: number }> = ({ luz, treme, a }) => {
  const j = treme > 0 ? 3 * treme * Math.sin(a * 90) : 0;
  return (
    <g transform={`translate(${j} 0) rotate(-14) scale(1 0.62)`}>
      {luz > 0.01 && <rect x={-90} y={-130} width={180} height={260} rx={60} fill="#cfe0ff" opacity={0.55 * luz} filter="url(#vcb24)" />}
      <rect x={-52} y={-96} width={104} height={192} rx={20} fill="#3a3346" {...st} strokeWidth={4} />
      <rect x={-42} y={-84} width={84} height={162} rx={10} fill={cor("#26243a", "#eef3ff", luz)} />
      {luz > 0.3 && <g opacity={c01((luz - 0.3) / 0.4)}>
        <rect x={-34} y={-62} width={68} height={40} rx={8} fill="#ffffff" stroke="#c9cfe6" strokeWidth={2} />
        <circle cx={-18} cy={-42} r={10} fill="#d8604a" />
        <path d="M-2 -50 L24 -50 M-2 -36 L16 -36" stroke="#8b8fa8" strokeWidth={4} strokeLinecap="round" />
      </g>}
    </g>
  );
};
/** cartão de notificação que salta do celular */
const Notificacao: React.FC<{ a: number; t: number; k: number }> = ({ a, t, k }) => {
  if (k <= 0.01) return null;
  const tr = a > t ? 4 * Math.exp(-(a - t) * 5) * Math.sin((a - t) * 50) : 0;
  return (
    <g transform={`rotate(${-4 + tr}) scale(${k})`}>
      <rect x={-118} y={-92} width={236} height={184} rx={34} fill="#000" opacity={0.25} transform="translate(8 10)" />
      <rect x={-118} y={-92} width={236} height={184} rx={34} fill="#fbf7ff" {...st} strokeWidth={5} />
      <g transform="translate(0 6)"><CoracaoPartido s={1.75} abre={ir(a, t + 0.15, t + 0.45, 0, 1)} /></g>
      {/* selo de alerta */}
      <g transform="translate(104 -80)">
        <circle r={30} fill={VERM} {...st} strokeWidth={4} />
        <text y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#fff">!</text>
      </g>
      {/* rabicho do balão apontando o celular */}
      <path d="M-30 90 L-48 128 L4 92" fill="#fbf7ff" {...st} strokeWidth={5} />
    </g>
  );
};

/** lamparina de mesa (origem = base); chama tremula */
const Lampiao: React.FC<{ a: number; luz?: number }> = ({ a, luz = 1 }) => {
  const f = 1 + 0.06 * Math.sin(a * 11) + 0.04 * Math.sin(a * 17.3);
  return (
    <g>
      <circle cx={0} cy={-80} r={90 * f} fill="#ffd27a" opacity={0.5 * luz} filter="url(#vcb24)" />
      <path d="M-40 0 C-44 -18 -30 -30 0 -30 C30 -30 44 -18 40 0 Z" fill="#c9893f" {...st} />
      <path d="M-22 -30 C-30 -60 -26 -96 -14 -118 L14 -118 C26 -96 30 -60 22 -30 Z" fill="#fff4d6" opacity={0.55} {...st} strokeWidth={3.2} />
      <g transform={`translate(0 -52) scale(${1 / f} ${f})`}>
        <path d="M0 -44 C12 -26 16 -12 10 -2 C6 4 -6 4 -10 -2 C-16 -12 -12 -26 0 -44 Z" fill="#f6a23e" {...st} strokeWidth={2.6} />
        <path d="M0 -26 C6 -16 8 -8 4 -2 C2 0 -2 0 -4 -2 C-8 -8 -4 -16 0 -26 Z" fill="#fff1b8" />
      </g>
      <path d="M-16 -118 L16 -118 L12 -128 L-12 -128 Z" fill="#8f5a32" {...st} strokeWidth={3} />
    </g>
  );
};

// ------------------------------------------------------------------ a ovelha viva
type OviP = {
  a: number; x: number; y: number; s: number; id: string; expr: Expr2; olho?: Pt; vira?: number; incl?: number; orelha?: number; lagrima?: number;
  maoE?: Pt; maoD?: Pt; sentada?: boolean; passo?: number; ss?: Pt; rot?: number; esp?: boolean; pulo?: number; boca?: number; reacao?: boolean;
  objPeito?: React.ReactNode; objFrente?: React.ReactNode; objD?: React.ReactNode; objE?: React.ReactNode; rim?: string; resp?: number; k?: number;
};
/** Ov com respiração (squash leve), tremor de tinta e luz de recorte opcional */
const Ovi: React.FC<OviP> = ({ a, ss = [1, 1], resp = 1, rim, ...p }) => {
  const br = Math.sin(a * Math.PI * 2 * 0.32) * resp;
  const s2: Pt = [ss[0] * (1 + 0.007 * br), ss[1] * (1 + 0.013 * br)];
  const ov = <g filter="url(#t2)"><Ov a={a} {...p} ss={s2} /></g>;
  return rim ? <g filter={`url(#vcrim${rim})`}>{ov}</g> : ov;
};

// ================================================================== 1 · N2b — o quarto, à noite
const Q = { ox: 560, oy: 1432, s: 2.3 };
const JAN = { x0: 322, x1: 798, y0: 300, y1: 846 };
const janelaD = (enc = 0) => {
  const { x0, x1, y1 } = JAN, y0 = JAN.y0 + enc, r = (x1 - x0) / 2, ya = y0 + r * 0.82;
  return `M${x0 + enc} ${y1 - enc} L${x0 + enc} ${ya} C${x0 + enc} ${y0} ${x1 - enc} ${y0} ${x1 - enc} ${ya} L${x1 - enc} ${y1 - enc} Z`;
};

const Quarto: React.FC<{ a: number; quente: number; raio: number }> = ({ a, quente, raio }) => {
  const { x0, x1, y0, y1 } = JAN, xm = (x0 + x1) / 2;
  return (
    <g>
      <defs>
        <linearGradient id="vcParede" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#232746" /><stop offset={1} stopColor="#3b3c63" /></linearGradient>
        <linearGradient id="vcCeuN" x1={0} y1={y0} x2={0} y2={y1} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#141a36" /><stop offset={1} stopColor="#34406e" /></linearGradient>
        <clipPath id="vcJan"><path d={janelaD(14)} /></clipPath>
        <radialGradient id="vcLamp" cx={985} cy={1120} r={900} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#ffbe6a" stopOpacity={0.85} /><stop offset={0.35} stopColor="#f59a4a" stopOpacity={0.35} /><stop offset={1} stopColor="#f59a4a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="vcColcha" x1={0} y1={1380} x2={0} y2={1780} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#ffffff" stopOpacity={0} /><stop offset={1} stopColor="#0d0b1c" stopOpacity={0.45} /></linearGradient>
      </defs>
      {/* parede de tijolinho */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#vcParede)" />
      <g stroke="#5a5c86" strokeWidth={3} opacity={0.35} fill="none">
        {Array.from({ length: 22 }, (_, r) => <path key={r} d={`M-300 ${120 + r * 80} L1380 ${120 + r * 80}`} />)}
        {Array.from({ length: 22 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
          const x = -120 + c * 190 + (r % 2) * 95;
          return <path key={`${r}-${c}`} d={`M${x} ${120 + r * 80} L${x} ${200 + r * 80}`} />;
        }))}
      </g>
      {/* janela: céu de tempestade, morros, chuva, relâmpago */}
      <g clipPath="url(#vcJan)">
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#vcCeuN)" />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#c9d4ff" opacity={0.75 * raio} />
        {[[420, 420, 1.3], [700, 500, 1.1], [540, 360, 0.9]].map(([x, y, s], i) => (
          <Nuvem2 key={i} x={x + 14 * Math.sin(a * 0.25 + i)} y={y} s={s} cor={cor("#3b4370", "#aab4e6", raio)} linha="#1b2140" sw={3} />
        ))}
        <path d={`M${x0} 760 C420 700 520 740 600 712 C680 690 740 730 ${x1} 700 L${x1} ${y1} L${x0} ${y1} Z`} fill="#1f2645" />
        <Casinhas a={a} />
        <Chuva a={a} x0={x0} x1={x1} y0={y0} y1={y1} n={46} ang={12} vel={1500} comp={60} op={0.6} corC="#b8c6f2" sw={2.6} />
        {/* gotas escorrendo no vidro */}
        <g fill="#cfdcff" opacity={0.7}>
          {Array.from({ length: 9 }, (_, i) => {
            const per = 2.2 + 1.5 * hs(i, 3), u = ((a + hs(i, 4) * per) % per) / per;
            const x = x0 + 30 + hs(i, 5) * (x1 - x0 - 60), y = mix(y0 + 120, y1, Easing.in(Easing.quad)(u));
            return <g key={i}><path d={`M${x} ${y - 40 * u} L${x} ${y}`} stroke="#cfdcff" strokeWidth={2} opacity={0.5} /><ellipse cx={x} cy={y} rx={5} ry={7} /></g>;
          })}
        </g>
      </g>
      {/* moldura de madeira */}
      <g fill="none" stroke={L} strokeLinejoin="round">
        <path d={janelaD(0)} strokeWidth={30} stroke="#5d4038" />
        <path d={janelaD(0)} strokeWidth={5} />
        <path d={janelaD(14)} strokeWidth={4} />
        <path d={`M${xm} ${y0 + 14} L${xm} ${y1} M${x0} 600 L${x1} 600`} strokeWidth={14} stroke="#5d4038" />
        <path d={`M${xm - 7} ${y0 + 14} L${xm - 7} ${y1} M${xm + 7} ${y0 + 14} L${xm + 7} ${y1} M${x0} 593 L${x1} 593 M${x0} 607 L${x1} 607`} strokeWidth={3} />
        <path d={`M${x0 - 34} ${y1} L${x1 + 34} ${y1} L${x1 + 24} ${y1 + 26} L${x0 - 24} ${y1 + 26} Z`} fill="#6e4c40" strokeWidth={4} />
      </g>
      {/* cortinas amarradas */}
      {[-1, 1].map((l) => {
        const xb = l < 0 ? x0 - 40 : x1 + 40, sw = 6 * Math.sin(a * 0.8 + l);
        return (
          <g key={l}>
            <path d={`M${xb - l * 30} 270 C${xb + l * 40} 420 ${xb - l * 30 + sw} 560 ${xb + l * 8} 640 C${xb - l * 40} 760 ${xb + l * 20} 880 ${xb + l * 30} 960 L${xb + l * 110} 960 C${xb + l * 70} 840 ${xb + l * 90} 720 ${xb + l * 60} 640 C${xb + l * 110} 520 ${xb + l * 100} 380 ${xb + l * 90} 270 Z`}
              fill="#6c5a8e" {...st} />
            <path d={`M${xb + l * 40} 300 C${xb + l * 60} 420 ${xb + l * 40} 560 ${xb + l * 34} 630 M${xb + l * 60} 680 C${xb + l * 50} 780 ${xb + l * 60} 880 ${xb + l * 70} 950`} stroke={L} strokeWidth={3} opacity={0.4} fill="none" />
            <path d={`M${xb - l * 2} 628 C${xb + l * 30} 650 ${xb + l * 70} 650 ${xb + l * 80} 632`} stroke="#c9a55a" strokeWidth={10} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d="M200 270 L920 270" stroke="#5d4038" strokeWidth={12} strokeLinecap="round" />
      {/* luz da janela no chão/parede (luar frio) */}
      <path d={`M${x0} ${y1} L${x1} ${y1} L${x1 + 220} 1500 L${x0 + 40} 1500 Z`} fill="#8fa4ff" opacity={0.08 + 0.25 * raio} filter="url(#vcb40)" style={{ mixBlendMode: "screen" }} />
      {/* criado-mudo + lamparina */}
      <g {...st}>
        <path d="M884 1262 L1066 1262 L1060 1760 L890 1760 Z" fill="#6b4a3e" />
        <path d="M872 1236 L1080 1236 L1080 1266 L872 1266 Z" fill="#7d5848" />
        <rect x={906} y={1300} width={140} height={110} rx={8} fill="#5d4036" />
        <circle cx={976} cy={1355} r={9} fill="#d9a548" />
      </g>
      <g transform="translate(982 1238) scale(1.25)" filter="url(#t2)"><Lampiao a={a} luz={0.8 + 0.4 * quente} /></g>
      {/* cama: cabeceira, colchão, travesseiro */}
      <g {...st}>
        <path d="M40 1020 C40 960 160 960 160 1020 L160 1780 L40 1780 Z" fill="#6b4a3e" />
        <path d="M66 1040 C70 1000 130 1000 134 1040 L134 1360 L66 1360 Z" fill="#7d5848" strokeWidth={3} />
        <path d="M150 1352 L900 1352 L900 1410 L150 1410 Z" fill="#d7cde4" />
        <path d="M170 1356 C150 1290 196 1252 260 1262 C330 1250 392 1262 400 1300 C412 1350 380 1372 300 1370 C230 1376 176 1380 170 1356 Z" fill="#e8e2f2" />
        <path d="M210 1300 q50 -14 110 -4" fill="none" strokeWidth={3} opacity={0.4} />
      </g>
    </g>
  );
};
/** casinhas acesas lá longe, na janela */
const Casinhas: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {[[400, 744, 1], [470, 730, 0.8], [690, 724, 0.9]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-26 0 L-26 -30 L0 -50 L26 -30 L26 0 Z" fill="#2a3256" stroke="#151a33" strokeWidth={3} strokeLinejoin="round" />
        <rect x={-8} y={-26} width={14} height={14} fill="#ffd27a" opacity={0.7 + 0.3 * Math.sin(a * 2 + i * 2)} />
      </g>
    ))}
  </g>
);
/** colcha de retalhos por cima das pernas, caindo na frente da cama */
const Colcha: React.FC = () => {
  const d = "M130 1398 C300 1380 700 1384 912 1396 L930 1790 C860 1810 760 1786 690 1804 C600 1822 500 1796 420 1812 C330 1826 240 1800 120 1806 Z";
  const cores = ["#a85a48", "#c9934c", "#6f8a7a", "#9a6a86", "#b87a52", "#7d7aa0"];
  return (
    <g>
      <clipPath id="vcColchaC"><path d={d} /></clipPath>
      <g clipPath="url(#vcColchaC)">
        <rect x={100} y={1370} width={860} height={480} fill="#a85a48" />
        {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
          <rect key={`${r}-${c}`} x={110 + c * 120 + (r % 2) * 30} y={1392 + r * 90} width={120} height={90} fill={cores[(r * 3 + c * 2) % cores.length]} />
        )))}
        <g stroke="#f6e3c4" strokeWidth={3} strokeDasharray="10 9" opacity={0.6} fill="none">
          {Array.from({ length: 5 }, (_, r) => <path key={r} d={`M100 ${1392 + r * 90} L960 ${1392 + r * 90}`} />)}
          {Array.from({ length: 5 }, (_, r) => Array.from({ length: 8 }, (_, c) => <path key={`${r}-${c}`} d={`M${110 + c * 120 + (r % 2) * 30} ${1392 + r * 90} l0 90`} />))}
        </g>
        <rect x={100} y={1370} width={860} height={480} fill="url(#vcColcha)" />
      </g>
      <path d={d} fill="none" {...st} strokeWidth={5} />
      <path d="M300 1500 q20 120 -10 260 M620 1480 q-16 140 10 300" stroke={L} strokeWidth={3} opacity={0.35} fill="none" />
    </g>
  );
};

/** cena 1 completa (a = segundos) */
const cenaQuarto = (a: number) => {
  const squeeze = acao(a, M.agarrou + 0.05, 0, 1, { prep: 0.18, dur: 0.16, recuo: 0.25, sobra: 0.1, assenta: 0.5 }) * (1 - ir(a, M.agarrou + 0.9, M.agarrou + 1.4, 0, 1));
  const olhaFone = ir(a, M.momento - 0.05, M.momento + 0.2, 0, 1) * (1 - ir(a, M.conhece - 0.12, M.conhece + 0.1, 0, 1));
  const ergue = acao(a, M.conhece, 0, 1, { prep: 0.15, dur: 0.16, recuo: 0.2, sobra: 0.15, assenta: 0.4 });
  const volta = ir(a, M.frase + 0.35, M.frase + 0.75, 0, 1); // olha a Bíblia de novo, no fim
  const acena = bump(a, M.conhece + 0.2, 0.12, 0.2) + bump(a, M.conhece + 0.62, 0.12, 0.22);
  const brilho = ir(a, M.salmoN2b - 0.05, M.salmoN2b + 0.35, 0, 1) * (1 - 0.5 * ir(a, M.momento, M.momento + 0.3, 0, 1)) + 0.6 * volta;
  const luzF = ir(a, M.momento - 0.08, M.momento + 0.05, 0, 1) * (1 - ir(a, M.conhece + 0.4, M.conhece + 0.9, 0, 1) * 0.85);
  const treme = c01(1 - (a - M.momento) / 0.7) * (a >= M.momento ? 1 : 0);
  const quente = ir(a, M.conhece - 0.1, M.conhece + 0.9, 0, 1);
  const raio = relampago(a, [T.N2b + 0.55, M.dificil + 0.02]) * 0.7;
  // expressão
  const fecha = a > M.agarrou + 0.05 && a < M.agarrou + 0.62;
  const expr: Expr2 = a < M.momento ? (fecha ? "reza" : "triste") : a < M.conhece + 0.05 ? "triste" : volta > 0.5 ? "doce" : "feliz";
  const olho: Pt = [mix(mix(4, 0, ergue), -30, olhaFone), mix(mix(18, -4, ergue), 12, olhaFone) + 8 * acena + 14 * volta];
  const lag = a < M.conhece ? 0.25 + 0.25 * ir(a, M.momento, M.dificil + 0.3, 0, 1) : 0.35 - 0.35 * volta;
  const maoX = mix(76, 64, squeeze), maoY = mix(-88, -98, squeeze);
  const bib = (
    <g transform={`translate(0 ${mix(-78, -88, squeeze) - 8 * volta}) scale(${mix(1, 0.94, squeeze)}) rotate(${-4 + 2 * Math.sin(a * 0.9)})`}>
      <Biblia w={150} h={96} brilho={c01(brilho)} />
    </g>
  );
  // lágrima que rola em "difícil"
  const lt = a - (M.dificil - 0.05);
  const lagr = lt > 0 && lt < 1.3 ? (() => {
    const inch = c01(lt / 0.22), desce = Easing.in(Easing.quad)(c01((lt - 0.22) / 0.55)), cai = c01((lt - 0.77) / 0.5);
    const x = mix(-30, -46, desce), y = mix(-176, -136, desce) + 120 * cai * cai;
    return <g opacity={1 - cai} transform={`translate(${x} ${y}) scale(${0.2 * Easing.out(Easing.back(2))(inch)})`}><Lagrima /></g>;
  })() : null;
  const ns = 0.03 * acena;
  return (
    <>
      <DefsV />
      <Quarto a={a} quente={quente} raio={raio} />
      {/* celular na colcha */}
      <Colcha />
      <g transform="translate(286 1440)"><Fone a={a} luz={luzF} treme={treme} /></g>
      {treme > 0.05 && <g stroke="#e6ecff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={treme}>
        <path d="M210 1392 q-14 26 0 52 M190 1380 q-22 38 0 76 M362 1392 q14 26 0 52 M382 1380 q22 38 0 76" />
      </g>}
      {/* ovelha sentada na cama, abraçada à Bíblia */}
      <Ovi a={a} x={Q.ox} y={Q.oy} s={Q.s} id="vcq" sentada rim="Q" expr={expr} olho={olho} vira={mix(0, -0.35, olhaFone)}
        incl={mix(4, -2, ergue) + 3 * volta + 4 * acena} orelha={c01(0.45 + 0.3 * olhaFone - 0.3 * ergue + balanco(a, [M.agarrou + 0.1, M.momento + 0.05, M.conhece + 0.1], 0.07, 2.4, 3))}
        lagrima={lag} maoE={[-maoX, maoY]} maoD={[maoX, maoY]} ss={[1 + 0.02 * squeeze + ns * 0.4, 1 - 0.025 * squeeze - ns]} objPeito={bib}
        objFrente={lagr ? <g transform={`translate(0 18) rotate(${mix(4, -2, ergue)} 0 -134)`}>{lagr}</g> : undefined} />
      {/* luz: multiply frio à esquerda, quente da lamparina por cima */}
      <defs>
        <linearGradient id="vcLuzQ" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#8d92c8" /><stop offset={0.55} stopColor="#d9d4ee" /><stop offset={1} stopColor="#fff1dc" /></linearGradient>
        <radialGradient id="vcVinQ" cx={560} cy={1040} r={1150} gradientUnits="userSpaceOnUse"><stop offset={0.4} stopColor="#0d0b1c" stopOpacity={0} /><stop offset={1} stopColor="#0d0b1c" stopOpacity={0.7} /></radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#vcLuzQ)" style={{ mixBlendMode: "multiply" }} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#vcLamp)" opacity={0.55 + 0.3 * quente} style={{ mixBlendMode: "screen" }} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#b9c6ff" opacity={0.18 * raio} style={{ mixBlendMode: "screen" }} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#vcVinQ)" />
      {/* luz das páginas no rosto */}
      <ellipse cx={Q.ox} cy={Q.oy - 330} rx={230} ry={200} fill="#ffdc96" opacity={0.3 * c01(brilho)} filter="url(#vcb40)" style={{ mixBlendMode: "screen" }} />
      {/* brilho da tela do celular no rosto quando acende */}
      {luzF > 0.01 && <ellipse cx={420} cy={1180} rx={220} ry={260} fill="#cfe0ff" opacity={0.18 * luzF} filter="url(#vcb40)" style={{ mixBlendMode: "screen" }} />}
      <g transform="translate(300 1190)"><Notificacao a={a} t={M.momento} k={pk(a, M.momento - 0.02, 0.32) * (1 - ir(a, M.conhece + 0.05, M.conhece + 0.3, 0, 1))} /></g>
      {/* brilhinhos acolhedores quando ela diz "sim" */}
      <Brilhos a={a} cor="#ffe9b0" pts={([[300, 1000, 18], [830, 930, 22], [250, 1220, 14], [880, 1180, 16]] as [number, number, number][]).map(([x, y, r], i) => [x, y, r * pk(a, M.conhece + 0.3 + i * 0.1, 0.35)] as [number, number, number])} />
    </>
  );
};

// ================================================================== 2 · N6 — VISITAR | MORAR
/** ciclo de caminhada: passo (−1..1), quique (0..1) e balanço dos braços */
const anda = (a: number, f = 1.7, k = 1) => {
  const ph = a * Math.PI * 2 * (f / 2);
  return { passo: Math.sin(ph) * k, quica: Math.abs(Math.sin(ph)) * k, braco: Math.cos(ph) * k };
};
/** guarda-chuva preso no casco (origem = mão). `aberto` 0..1, `ang` inclinação */
const GuardaChuva: React.FC<{ aberto: number; ang: number; a: number; chuva: number }> = ({ aberto, ang, a, chuva }) => {
  const R = mix(26, 150, aberto), H = mix(150, 66, aberto);
  const topo = -200;
  const gom = 6;
  return (
    <g transform={`rotate(${ang})`}>
      <path d={`M0 0 L0 ${topo}`} stroke={L} strokeWidth={7} strokeLinecap="round" />
      <path d={`M0 0 L0 ${topo}`} stroke="#8f5a32" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M0 6 C0 26 -22 30 -24 14" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" />
      <path d="M0 6 C0 26 -22 30 -24 14" fill="none" stroke="#8f5a32" strokeWidth={3.4} strokeLinecap="round" />
      <g transform={`translate(0 ${topo})`}>
        {/* cúpula com gomos e barra ondulada */}
        <path d={`M${-R} 0 C${-R} ${-H * 1.25} ${R} ${-H * 1.25} ${R} 0 ` + Array.from({ length: gom }, (_, i) => {
          const x1 = R - (2 * R * (i + 1)) / gom, xm = (R - (2 * R * (i + 0.5)) / gom);
          return `Q${xm} ${-H * 0.22} ${x1} 0`;
        }).join(" ") + " Z"} fill="#c9503c" {...st} strokeWidth={4.5} />
        {Array.from({ length: gom - 1 }, (_, i) => {
          const x = R - (2 * R * (i + 1)) / gom;
          return <path key={i} d={`M0 ${-H * 0.94} Q${x * 0.6} ${-H * 0.7} ${x} 0`} fill="none" stroke={L} strokeWidth={3} opacity={0.55} />;
        })}
        <path d={`M${-R * 0.7} ${-H * 0.55} Q${-R * 0.4} ${-H * 0.95} 0 ${-H * 0.96}`} fill="none" stroke="#f2a08e" strokeWidth={6} strokeLinecap="round" opacity={0.8 * aberto} />
        <path d={`M0 ${-H * 0.94} L0 ${-H * 0.94 - 22}`} stroke={L} strokeWidth={6} strokeLinecap="round" />
        {/* respingos na cúpula */}
        {chuva > 0.05 && aberto > 0.6 && <g fill="none" stroke="#dfe8ff" strokeWidth={3} strokeLinecap="round" opacity={chuva}>
          {[0, 1, 2, 3].map((i) => {
            const per = 0.32 + 0.1 * i, u = ((a + i * 0.13) % per) / per, x = (-0.6 + 0.4 * i) * R, y = -H * (1 - Math.abs(x / R) ** 2) * 0.95;
            return <path key={i} d={`M${x - 8 - 10 * u} ${y - 6 - 14 * u} l-6 -6 M${x + 8 + 10 * u} ${y - 6 - 14 * u} l6 -6`} opacity={1 - u} />;
          })}
        </g>}
      </g>
    </g>
  );
};

/** casinha vista de fora (é a mesma casa do MORAR) */
const Casa: React.FC<{ a: number; sol: number; bate: number }> = ({ a, sol, bate }) => {
  const parede = cor("#9d9182", "#f1e0b8", sol), telha = cor("#7d4a40", "#c0654a", sol), mad = cor("#6e4a34", "#8f5a32", sol);
  const sh = bate * 4 * Math.sin(a * 70);
  return (
    <g {...st}>
      <path d="M600 1430 L600 930 L1160 930 L1160 1430 Z" fill={parede} strokeWidth={5} />
      <g stroke={L} strokeWidth={3} opacity={0.25} fill="none">
        {[1010, 1090, 1170, 1250, 1330].map((y, i) => <path key={y} d={`M600 ${y} L1160 ${y} ` + [0, 1, 2, 3, 4].map((c) => `M${640 + c * 120 + (i % 2) * 60} ${y} l0 -80`).join(" ")} />)}
      </g>
      <path d="M552 948 L880 640 L1210 948 L1180 972 L880 690 L580 972 Z" fill={telha} strokeWidth={5} />
      <path d="M600 946 L880 690 L1160 946 Z" fill={parede} strokeWidth={4} />
      <circle cx={880} cy={850} r={44} fill={cor("#4b4a5e", "#ffe6a6", 0.5 + 0.5 * sol)} strokeWidth={5} />
      <path d="M836 850 L924 850 M880 806 L880 894" strokeWidth={4} />
      {/* janela acesa (lá dentro é quentinho) */}
      <circle cx={1020} cy={1130} r={120} fill="#ffcf7a" opacity={0.35} filter="url(#vcb24)" style={{ mixBlendMode: "screen" }} />
      <path d="M950 1060 L1090 1060 L1090 1200 L950 1200 Z" fill="#ffd98a" strokeWidth={5} />
      <path d="M1020 1060 L1020 1200 M950 1130 L1090 1130" strokeWidth={6} stroke={mad} />
      <path d="M940 1204 L1100 1204 L1094 1222 L946 1222 Z" fill={mad} />
      {/* porta (treme quando ela bate) */}
      <g transform={`translate(${sh} 0)`}>
        <path d="M652 1432 L652 1110 C652 1010 828 1010 828 1110 L828 1432 Z" fill={mad} strokeWidth={5} />
        <path d="M694 1432 L694 1110 M740 1432 L740 1060 M786 1432 L786 1110" strokeWidth={3} opacity={0.45} />
        <circle cx={800} cy={1270} r={10} fill="#d9a548" strokeWidth={3} />
        <path d="M720 1180 C720 1160 760 1160 760 1180 C760 1196 720 1196 720 1180 Z" fill="none" stroke="#d9a548" strokeWidth={6} />
      </g>
      <path d="M630 1432 L850 1432 L860 1452 L620 1452 Z" fill="#b9ab96" strokeWidth={4} />
    </g>
  );
};

/** mundo do VISITAR (coordenadas de tela cheia 1080×1920) */
const Visitar: React.FC<{ a: number; sol: number; raio: number; bate: number }> = ({ a, sol, raio, bate }) => {
  const chuva = 1 - sol;
  const vento = Math.sin(a * 2.2) * 0.5 + Math.sin(a * 3.7) * 0.5;
  return (
    <g>
      <defs>
        <linearGradient id="vcCeuV" x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={cor("#343a58", "#8ec3de", sol)} /><stop offset={0.55} stopColor={cor("#5b5f7c", "#cfe6e4", sol)} /><stop offset={1} stopColor={cor("#8a8796", "#f7ecd0", sol)} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#vcCeuV)" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#e9eeff" opacity={0.55 * raio} />
      {/* sol voltando */}
      {sol > 0.01 && <g transform={`translate(230 ${mix(640, 430, sol)}) rotate(${a * 12}) scale(${mix(0.6, 1, sol)})`} opacity={sol}>
        <circle r={210} fill="#fff3c8" opacity={0.6} filter="url(#vcb40)" />
        <g stroke={L} strokeWidth={5} strokeLinecap="round">{Array.from({ length: 14 }, (_, i) => { const t = (i / 14) * Math.PI * 2; return <path key={i} d={`M${Math.cos(t) * 100} ${Math.sin(t) * 100} L${Math.cos(t) * (i % 2 ? 122 : 140)} ${Math.sin(t) * (i % 2 ? 122 : 140)}`} />; })}</g>
        <circle r={80} fill="#fbe2a0" stroke={L} strokeWidth={5} />
      </g>}
      {/* nuvens de tempestade que abrem */}
      {[[160, 360, 2.2, -1], [520, 300, 2.6, 1], [860, 420, 2.3, 1], [330, 560, 1.8, -1], [760, 620, 1.6, 1]].map(([x, y, s, d], i) => (
        <Nuvem2 key={i} x={x + 18 * Math.sin(a * 0.4 + i) + d * 700 * Easing.in(Easing.cubic)(sol)} y={y} s={s} cor={cor("#545a78", "#fffaf0", sol)} linha={cor("#2a2f48", L, sol)} sw={4} espelha={i % 2 === 1} />
      ))}
      {/* relâmpago */}
      {raio > 0.3 && <path d="M780 180 L730 330 L776 330 L710 520" fill="none" stroke="#fffbe8" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={raio} />}
      {/* morros e chão */}
      <Morro2 d="M-300 1260 C0 1180 260 1220 480 1190 C700 1160 900 1210 1380 1170 L1380 1500 L-300 1500 Z" cor={cor("#56635a", "#b5c99a", sol)} longe />
      <Casa a={a} sol={sol} bate={bate} />
      <Morro2 id="vcChaoV" d="M-300 1430 C100 1410 500 1440 1380 1420 L1380 2300 L-300 2300 Z" cor={cor("#5f7350", "#9dbb7c", sol)}>
        <Caminho2 d="M640 1430 L850 1430 C900 1600 980 1800 1100 2000 L380 2000 C520 1800 600 1600 640 1430 Z" cor={cor("#9c9180", "#efdcae", sol)} />
      </Morro2>
      {/* poças */}
      {[[260, 1560, 120], [840, 1640, 90], [160, 1760, 70]].map(([x, y, r], i) => (
        <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.22} fill={cor("#4f5878", "#a9d4ec", sol)} stroke={L} strokeWidth={3} />
          <path d={`M${x - r * 0.5} ${y - 2} q${r * 0.3} -6 ${r * 0.6} 0`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} /></g>
      ))}
      <Tufos pts={[[80, 1450, 1.3], [520, 1460, 1.2], [960, 1480, 1.4], [300, 1700, 1.5]].map(([x, y, s]) => [x + 6 * vento * chuva, y, s] as [number, number, number])} />
      <Chuva a={a} x0={-100} x1={1180} y0={-100} y1={1900} n={120} ang={16 + 4 * vento} vel={2300} comp={80} op={0.6 * chuva} corC="#d6e0ff" sw={3.2} sem={3} />
      <Respingos a={a} x0={0} x1={1080} y={1450} n={20} op={0.8 * chuva} />
    </g>
  );
};

/** dentro da casa (MORAR): chão em y=0, largura 540; `f` escala tudo (1 = meia tela, 2 = tela cheia) */
const Dentro: React.FC<{ a: number; fogo: number; tranca: number }> = ({ a, fogo, tranca }) => {
  const fl = 1 + 0.05 * Math.sin(a * 13) + 0.04 * Math.sin(a * 21.7);
  return (
    <g>
      <defs>
        <linearGradient id="vcParDentro" x1={0} y1={-1600} x2={0} y2={0} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#c98f5a" /><stop offset={1} stopColor="#efc98e" /></linearGradient>
        <radialGradient id="vcFogoLuz" cx={470} cy={-130} r={560} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#ffd27a" stopOpacity={0.9} /><stop offset={0.45} stopColor="#ffb04f" stopOpacity={0.35} /><stop offset={1} stopColor="#ffb04f" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-40} y={-1700} width={640} height={1720} fill="url(#vcParDentro)" />
      {/* vigas e lambri */}
      <g {...st}>
        <path d="M-40 -300 L600 -300 L600 -280 L-40 -280 Z" fill="#a8744a" strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-20 + i * 90} -280 L${-20 + i * 90} 0`} strokeWidth={2.4} opacity={0.3} fill="none" />)}
      </g>
      {/* quadrinho e prateleira */}
      <g {...st} transform="translate(250 -560)">
        <path d="M-70 -60 L70 -60 L70 60 L-70 60 Z" fill="#8f5a32" strokeWidth={4} />
        <path d="M-56 -46 L56 -46 L56 46 L-56 46 Z" fill="#fbf3df" strokeWidth={3} />
        <path d="M-30 20 L0 -24 L30 20 Z M-12 20 L-12 2 L12 2 L12 20" fill="none" strokeWidth={4} stroke={VERM} />
        <path d="M-14 -10 C-14 -26 4 -26 0 -14 C-4 -26 14 -26 14 -10 C14 0 0 8 0 8 C0 8 -14 0 -14 -10 Z" transform="translate(0 -4) scale(0.6)" fill={VERM} strokeWidth={4} />
      </g>
      {/* porta com a tranca por dentro */}
      <g {...st}>
        <path d="M20 0 L20 -330 C20 -420 176 -420 176 -330 L176 0 Z" fill="#8f5a32" strokeWidth={5} />
        <path d="M58 0 L58 -330 M98 0 L98 -372 M138 0 L138 -330" strokeWidth={3} opacity={0.45} />
        <path d="M8 -196 L30 -196 L30 -168 L8 -168 Z M166 -196 L188 -196 L188 -168 L166 -168 Z" fill="#5d4036" strokeWidth={3} />
        <g transform={`translate(${mix(-180, 0, tranca)} 0)`}>
          <path d="M0 -206 L196 -206 L196 -160 L0 -160 Z" fill="#c9934c" strokeWidth={5} />
          <path d="M20 -183 L176 -183" strokeWidth={3} opacity={0.4} />
        </g>
      </g>
      {/* lareira */}
      <g {...st}>
        <path d="M330 0 L330 -360 L600 -360 L600 0 Z" fill="#b9a58c" strokeWidth={5} />
        {[-60, -130, -200, -270, -340].map((y, i) => <path key={y} d={`M330 ${y} L600 ${y} ` + [0, 1, 2].map((c) => `M${370 + c * 80 + (i % 2) * 40} ${y} l0 -70`).join(" ")} strokeWidth={3} opacity={0.35} fill="none" />)}
        <path d="M310 -380 L620 -380 L620 -350 L310 -350 Z" fill="#8f5a32" strokeWidth={5} />
        <path d="M376 0 L376 -170 C376 -250 560 -250 560 -170 L560 0 Z" fill="#3b2a26" strokeWidth={5} />
        <path d="M400 -8 L540 -30 M400 -30 L540 -8" stroke="#6b4a32" strokeWidth={16} strokeLinecap="round" />
      </g>
      {/* fogo */}
      <g transform={`translate(468 -20) scale(${0.85 * fl * (0.6 + 0.4 * fogo)} ${fl * (0.55 + 0.45 * fogo)})`}>
        <path d="M0 -150 C34 -110 50 -70 28 -30 C16 -14 -16 -14 -28 -30 C-46 -62 -30 -84 -22 -104 C-12 -92 -8 -84 -6 -76 C-6 -104 -4 -128 0 -150 Z" fill="#f29a3a" {...st} />
        <path d={`M${-40} -24 C-56 -50 -46 -70 -40 ${-86 - 8 * Math.sin(a * 9)} C-30 -62 -20 -50 -16 -30 Z`} fill="#e9783a" {...st} strokeWidth={3} />
        <path d={`M${40} -24 C56 -50 48 -66 42 ${-80 - 8 * Math.cos(a * 8)} C32 -60 22 -48 16 -30 Z`} fill="#e9783a" {...st} strokeWidth={3} />
        <path d="M2 -98 C18 -76 24 -56 12 -36 C4 -28 -8 -28 -14 -38 C-20 -52 -10 -62 -4 -72 C-2 -80 0 -88 2 -98 Z" fill="#fde7a0" />
      </g>
      {/* faíscas */}
      <g fill="#ffe7a0">
        {[0, 1, 2, 3, 4].map((i) => {
          const per = 1.1 + 0.3 * i, u = ((a + i * 0.37) % per) / per;
          return <circle key={i} cx={468 + 30 * Math.sin(u * 7 + i * 2) + (i - 2) * 12} cy={-110 - 180 * u} r={3.4 * (1 - u)} opacity={fogo * (1 - u)} />;
        })}
      </g>
      {/* chão de tábua e tapete */}
      <path d="M-40 0 L600 0 L600 700 L-40 700 Z" fill="#a8744a" {...st} strokeWidth={5} />
      <g stroke={L} strokeWidth={2.4} opacity={0.3}>{[40, 90, 150, 220].map((y) => <path key={y} d={`M-40 ${y} L600 ${y}`} />)}</g>
      <ellipse cx={270} cy={30} rx={230} ry={52} fill="#b8432e" {...st} strokeWidth={4} />
      <ellipse cx={270} cy={30} rx={190} ry={38} fill="none" stroke="#edbd4f" strokeWidth={5} strokeDasharray="14 10" />
      {/* luz quente da lareira */}
      <rect x={-40} y={-1700} width={640} height={2400} fill="url(#vcFogoLuz)" opacity={0.45 + 0.35 * fogo} style={{ mixBlendMode: "screen" }} />
    </g>
  );
};

/** letreiro HABITAR ≠ VISITAR (o "≠" desenhado) */
const LetreiroHabitar: React.FC<{ a: number; y: number }> = ({ a, y }) => {
  const k0 = pk(a, M.habitar - 0.1, 0.3), k1 = pk(a, M.visitar - 0.6, 0.25), k2 = pk(a, M.visitar - 0.08, 0.3);
  if (k0 <= 0.001) return null;
  const wd = 920, h = 160;
  return (
    <g transform={`translate(540 ${y}) rotate(-1.5) scale(${k0})`} filter="url(#tintaFixa)">
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.tinta} opacity={0.22} transform="translate(8 12)" />
      <path d={`M${-wd / 2 - 6} ${-h / 2 + 5} L${wd / 2 + 2} ${-h / 2 - 5} L${wd / 2 + 8} ${h / 2 + 2} L${-wd / 2 - 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
      <text x={-70} y={38} textAnchor="end" fontFamily={FONTE.titulo} fontSize={112} fill="#3f7a52" letterSpacing={1.5}>HABITAR</text>
      <g transform={`scale(${k1})`} stroke={VERM} strokeWidth={13} strokeLinecap="round">
        <path d="M-34 -14 L34 -14 M-34 18 L34 18 M18 -44 L-18 48" />
      </g>
      <g transform={`translate(70 0) scale(${k2})`}>
        <text x={0} y={38} textAnchor="start" fontFamily={FONTE.titulo} fontSize={112} fill={VERM} letterSpacing={1.5}>VISITAR</text>
      </g>
    </g>
  );
};
/** etiqueta de painel que pipoca */
const Tag: React.FC<{ x: number; y: number; txt: string; k: number; fundo: string; corT?: string; rot?: number; tam?: number }> = ({ x, y, txt, k, fundo, corT = COR.papelClaro, rot = -3, tam = 70 }) => {
  if (k <= 0.001) return null;
  const w = txt.length * tam * 0.52 + tam * 0.9, h = tam * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#tintaFixa)">
      <path d={`M${-w / 2 - 4} ${-h / 2 + 3} L${w / 2 + 2} ${-h / 2 - 2} L${w / 2 + 5} ${h / 2 + 1} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill={COR.tinta} opacity={0.25} transform="translate(6 8)" />
      <path d={`M${-w / 2 - 4} ${-h / 2 + 3} L${w / 2 + 2} ${-h / 2 - 2} L${w / 2 + 5} ${h / 2 + 1} L${-w / 2 - 2} ${h / 2 + 4} Z`} fill={fundo} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={corT} letterSpacing={1}>{txt}</text>
    </g>
  );
};

// tempos do N6
const W = { deus6: w("N6", "Deus"), so6: w("N6", "só"), e6: w("N6", "É", 2) };
const N6 = {
  chega: T.N6 - 0.2, para: M.aperta - 0.35, bate1: M.aperta, bate2: M.aperta + 0.22, sol0: M.aperta + 0.42, sol1: W.e6 + 0.1,
  fecha0: W.e6 - 0.15, vira: W.e6 + 0.05, div0: W.e6 - 0.22, div1: W.e6 + 0.2,
};
const X_PORTA = 500; // onde ela para, diante da porta

const cenaVisitarMorar = (a: number) => {
  const sol = ir(a, N6.sol0, N6.sol1, 0, 1, suave);
  const raio = relampago(a, [W.deus6 + 0.05]);
  const sp = ir(a, N6.div0, N6.div1, 0, 1, suave); // divide a tela
  const xd = mix(1080, 540, sp);
  // ovelha do VISITAR
  const vai = a >= N6.vira;
  const xo = a < N6.para ? mix(40, X_PORTA, Easing.out(Easing.quad)(c01((a - N6.chega) / (N6.para - N6.chega))))
    : vai ? mix(X_PORTA, 0, Easing.in(Easing.quad)(c01((a - N6.vira) / 1.2))) : X_PORTA;
  const andando = a < N6.para || vai;
  const w = anda(a, 1.9, andando ? 1 : 0);
  const bate = Math.max(bump(a, N6.bate1, 0.08, 0.14), bump(a, N6.bate2, 0.08, 0.14));
  const tremeP = Math.max(bump(a, N6.bate1 + 0.02, 0.01, 0.2), bump(a, N6.bate2 + 0.02, 0.01, 0.2));
  const aberto = 1 - ir(a, N6.fecha0, N6.fecha0 + 0.3, 0, 1, suave);
  const olhaCeu = ir(a, N6.sol0, N6.sol0 + 0.2, 0, 1) * (1 - ir(a, N6.vira - 0.1, N6.vira + 0.1, 0, 1));
  const expr: Expr2 = a < N6.sol0 + 0.05 ? (bate > 0.2 ? "fala" : "medo") : a < N6.vira ? "surpresa" : "feliz";
  const vento = Math.sin(a * 2.2) * 0.5 + Math.sin(a * 3.7) * 0.5;
  const chuva = 1 - sol;
  const s = 1.36;
  const maoD: Pt = vai ? [64 + 10 * w.braco, -64] : a > N6.para - 0.1 && a < N6.sol0 + 0.1 ? [mix(96, 118, bate), mix(-150, -156, bate)] : [64 + 12 * w.braco, -66];
  const ov = (
    <Ovi a={a} x={xo} y={1452 - 14 * w.quica} s={s} id="vcv" expr={expr} esp={vai} k={2}
      olho={[olhaCeu > 0.3 ? 8 : 26, olhaCeu > 0.3 ? -34 : -6]} vira={0.5} passo={w.passo * 0.8} reacao={a > N6.bate1 - 0.1 && a < N6.sol0}
      orelha={c01(0.55 * chuva + balanco(a, [N6.bate1, N6.bate2, N6.sol0 + 0.1], 0.08, 2.6, 3) + 0.08 * vento * chuva)}
      maoE={vai ? [mix(-104, -84, aberto < 0.5 ? 1 : 0), mix(-186, -100, ir(a, N6.vira, N6.vira + 0.3, 0, 1))] : [-104, -186 + (andando ? 6 * w.braco : 0)]} maoD={maoD}
      objE={<GuardaChuva a={a} aberto={aberto} ang={(vai ? mix(4, 118, ir(a, N6.vira, N6.vira + 0.35, 0, 1)) + 8 * w.braco : 18) + (aberto > 0.5 ? 7 * vento * chuva : 0)} chuva={chuva} />} />
  );
  const fogo = ir(a, W.e6 - 0.1, M.morar + 0.1, 0.55, 1);
  const tranca = acao(a, M.morar - 0.05, 0, 1, { prep: 0.1, dur: 0.12, recuo: 0.05, sobra: 0.04, assenta: 0.2 });
  return (
    <>
      <DefsV />
      <defs>
        <clipPath id="vcClipE"><rect x={-300} y={-300} width={xd + 300} height={2520} /></clipPath>
        <clipPath id="vcClipD"><rect x={xd} y={-300} width={1380} height={2520} /></clipPath>
      </defs>
      <g clipPath="url(#vcClipE)">
        <g transform={`translate(${-250 * sp} 0)`}>
          <Visitar a={a} sol={sol} raio={raio} bate={tremeP} />
          {ov}
          {/* TOC TOC */}
          {[N6.bate1, N6.bate2].map((t, i) => {
            const k = pk(a, t, 0.18) * (1 - ir(a, t + 0.5, t + 0.7, 0, 1));
            return k > 0.01 && <g key={i} transform={`translate(${720 + i * 60} ${1000 - i * 70}) rotate(${i ? 10 : -8}) scale(${k})`}>
              <text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">TOC</text>
            </g>;
          })}
          {/* sombra azulada de tempestade por cima de tudo */}
          <rect x={-300} y={-300} width={1680} height={2520} fill="#5b6290" opacity={0.28 * chuva} style={{ mixBlendMode: "multiply" }} />
        </g>
      </g>
      {sp > 0.001 && <g clipPath="url(#vcClipD)">
        <g transform={`translate(${xd} 1452)`}>
          <Dentro a={a} fogo={fogo} tranca={tranca} />
          <Ovi a={a} x={280} y={16} s={1.32} id="vcm" sentada rim="F" expr={a < M.morar + 0.3 ? "feliz" : "doce"} olho={[6, 14]} incl={-4 + 2 * Math.sin(a * 1.3)}
            orelha={0.1} maoE={[-62, -86]} maoD={[62, -86]} objPeito={<g transform="translate(0 -74) rotate(-4)"><Biblia w={130} h={84} brilho={0.4} /></g>} k={3} />
        </g>
      </g>}
      {/* divisória de papel rasgado */}
      {sp > 0.001 && <g transform={`translate(${xd} 0)`}>
        <path d={"M-14 -100 " + Array.from({ length: 40 }, (_, i) => `L${(i % 2 ? 12 : -12) + 6 * hs(i, 2)} ${-100 + i * 56}`).join(" ") + " L30 2200 L30 -100 Z"} fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      </g>}
    </>
  );
};

/** close no MORAR: ela olha pra você */
const cenaPergunta = (a: number) => {
  const fogo = 1;
  const pensa = ir(a, M.pensa - 0.15, M.pensa + 0.15, 0, 1) * (1 - ir(a, M.voceN6 - 0.2, M.voceN6 + 0.05, 0, 1));
  const abre = acao(a, M.voceN6, 0, 1, { prep: 0.15, dur: 0.14, recuo: 0.15, sobra: 0.12, assenta: 0.4 }) * (1 - ir(a, M.mora + 0.3, M.mora + 0.6, 0, 1));
  const olhaE = ir(a, M.mora - 0.1, M.mora + 0.05, 0, 1) * (1 - ir(a, W.so6 - 0.12, W.so6 + 0.02, 0, 1));
  const olhaD = ir(a, W.so6 - 0.12, W.so6 + 0.02, 0, 1) * (1 - ir(a, M.visita + 0.55, M.visita + 0.75, 0, 1));
  const fim = ir(a, M.visita + 0.55, M.visita + 0.8, 0, 1);
  const expr: Expr2 = a < M.pensa - 0.1 ? "feliz" : pensa > 0.5 ? "firme" : a > M.visita + 0.6 ? "surpresa" : "fala";
  const boca = expr === "fala" ? 0.2 : undefined;
  const olho: Pt = [mix(mix(mix(0, 16, pensa), -30, olhaE), 30, olhaD), mix(mix(mix(0, -26, pensa), 22, olhaE), 22, olhaD) - 6 * fim];
  const maoD: Pt = [mix(mix(60, 24, pensa), 106, abre), mix(mix(-84, -138, pensa), -132, abre)];
  const maoE: Pt = [mix(-60, -106, abre), mix(-84, -132, abre)];
  return (
    <>
      <DefsV />
      <g transform="translate(0 1470) scale(2)" filter="url(#vcb6)"><Dentro a={a} fogo={fogo} tranca={1} /></g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#3b2416" opacity={0.18} />
      <Ovi a={a} x={560} y={1490} s={2.5} id="vcp" sentada rim="F" expr={expr} boca={boca} olho={olho} vira={mix(0, -0.25, olhaE) + mix(0, 0.25, olhaD)}
        incl={mix(0, -6, pensa) + 7 * fim + 3 * Math.sin(a * 1.1)} orelha={c01(0.1 + balanco(a, [M.voceN6 + 0.05, M.visita + 0.6], 0.1, 2.4, 3))} maoE={maoE} maoD={maoD} k={4} />
    </>
  );
};
/** enquete MORO | SÓ VISITO com marcador que pisca entre as duas */
const Enquete: React.FC<{ a: number }> = ({ a }) => {
  const k0 = pk(a, M.mora - 0.12, 0.3), k1 = pk(a, W.so6 - 0.1, 0.3);
  if (k0 <= 0.001) return null;
  const marca = a > M.visita + 0.45 ? (Math.floor((a - M.visita - 0.45) / 0.42) % 2) : -1;
  const op = (i: number, x: number, txt: string, k: number, icone: React.ReactNode) => {
    if (k <= 0.001) return null;
    const sel = marca === i, pul = sel ? 1.06 : 1;
    return (
      <g transform={`translate(${x} 1310) rotate(${i ? 2 : -2}) scale(${k * pul})`}>
        {sel && <rect x={-232} y={-86} width={464} height={172} rx={62} fill="#ffe08a" opacity={0.7} filter="url(#vcb12)" />}
        <rect x={-212} y={-70} width={424} height={140} rx={56} fill="#000" opacity={0.25} transform="translate(6 10)" />
        <rect x={-212} y={-70} width={424} height={140} rx={56} fill={COR.papelClaro} stroke={sel ? VERM : COR.tinta} strokeWidth={sel ? 11 : 6} />
        <g transform="translate(-140 4)">{icone}</g>
        <text x={36} y={27} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={txt.length > 5 ? 64 : 80} fill={COR.tinta}>{txt}</text>
      </g>
    );
  };
  const casa = (
    <g {...st} strokeWidth={5}>
      <path d="M-40 34 L-40 -6 L0 -40 L40 -6 L40 34 Z" fill="#f1e0b8" />
      <path d="M-50 0 L0 -46 L50 0" fill="none" stroke={VERM} strokeWidth={9} />
      <path d="M-12 34 L-12 6 L12 6 L12 34" fill="#8f5a32" />
      <circle cx={0} cy={-58} r={20} fill="#ffcf7a" opacity={0.6} stroke="none" filter="url(#vcb6)" />
    </g>
  );
  const gc = <g transform="scale(0.42) translate(30 120)"><GuardaChuva a={a} aberto={1} ang={-10} chuva={0} /></g>;
  return <>{op(0, 290, "MORO", k0, casa)}{op(1, 790, "SÓ VISITO", k1, gc)}</>;
};

// ================================================================== 3 · N8a — CAMINHO × ATALHO, pendurada
/** céu de dia (vertical) com nuvens andando */
const CeuDia: React.FC<{ a: number; y1?: number; id: string; topo?: string; meio?: string; base?: string }> = ({ a, y1 = 1200, id, topo = "#8fc3e0", meio = "#cfe6e6", base = "#f8eed2" }) => (
  <g>
    <defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={y1} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor={topo} /><stop offset={0.6} stopColor={meio} /><stop offset={1} stopColor={base} /></linearGradient></defs>
    <rect x={-400} y={-400} width={1880} height={y1 + 1300} fill={`url(#${id})`} />
    {[[180, 380, 1.5], [820, 300, 1.8], [520, 560, 1.1], [980, 640, 1.2]].map(([x, y, s], i) => <Nuvem2 key={i} x={x + ((a * (10 + 4 * i)) % 300) - 60} y={y} s={s} espelha={i % 2 === 1} />)}
  </g>
);
/** placa em forma de seta (origem = poste); dir −1 esquerda, 1 direita */
const PlacaSeta: React.FC<{ txt: string; dir: number; corT: string; fundo: string; tam?: number; rot?: number }> = ({ txt, dir, corT, fundo, tam = 70, rot = 0 }) => {
  const w = txt.length * tam * 0.52 + 70, h = tam * 1.45;
  const x0 = -dir * 26, x1 = dir * (w - 26), xp = x1 + dir * h * 0.42;
  return (
    <g transform={`rotate(${rot})`}>
      <path d={`M${x0} ${-h / 2} L${x1} ${-h / 2} L${xp} 0 L${x1} ${h / 2} L${x0} ${h / 2} Z`} fill="#000" opacity={0.2} transform="translate(6 9)" />
      <path d={`M${x0} ${-h / 2} L${x1} ${-h / 2} L${xp} 0 L${x1} ${h / 2} L${x0} ${h / 2} Z`} fill={fundo} {...st} strokeWidth={5} />
      <path d={`M${x0 + dir * 12} ${-h / 2 + 14} L${x1 - dir * 10} ${-h / 2 + 14} M${x0 + dir * 12} ${h / 2 - 12} L${x1 - dir * 20} ${h / 2 - 12}`} stroke={L} strokeWidth={2.4} opacity={0.3} fill="none" />
      <text x={(x0 + x1) / 2} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={corT} letterSpacing={1}>{txt}</text>
      <circle cx={0} cy={0} r={7} fill="#5d4036" {...st} strokeWidth={2.5} />
    </g>
  );
};
/** X vermelho de pincel (carimbado) */
const XVermelho: React.FC<{ k: number; s?: number }> = ({ k, s = 1 }) => {
  if (k <= 0.001) return null;
  return (
    <g transform={`scale(${s * k})`} strokeLinecap="round">
      <path d="M-120 -100 C-60 -40 40 50 120 110 M115 -110 C50 -40 -40 40 -110 110" stroke="#fffaf0" strokeWidth={56} opacity={0.9} fill="none" />
      <path d="M-120 -100 C-60 -40 40 50 120 110 M115 -110 C50 -40 -40 40 -110 110" stroke={VERM} strokeWidth={36} fill="none" />
      <path d="M-104 -96 C-60 -52 -20 -20 10 6" stroke="#e98a74" strokeWidth={8} fill="none" opacity={0.7} />
    </g>
  );
};
const N8 = { pula: M.escolhe + 0.08, pousa: M.errado + 0.16, x: M.errado - 0.02, corre: M.errado + 0.3, troca: T.N8 + 1.66 };

const cenaBifurcacao = (a: number) => {
  const hop = c01((a - N8.pula) / (N8.pousa - N8.pula));
  const run = c01((a - N8.corre) / (N8.troca - N8.corre));
  const xo = a < N8.pula ? 540 : a < N8.pousa ? mix(540, 730, suave(hop)) : mix(730, 1260, Easing.in(Easing.quad)(run));
  const pulo = a >= N8.pula && a < N8.pousa ? 120 * Math.sin(Math.PI * hop) : 0;
  const prep = acao(a, N8.pula, 0, 1, { prep: 0.14, dur: 0.06, recuo: 0.6, sobra: 0, assenta: 0.1 });
  const ss = amassa(a, [N8.pousa], 0.18, 0.3);
  const ssP: Pt = a < N8.pula ? [1 + 0.06 * Math.max(0, -prep), 1 - 0.1 * Math.max(0, -prep)] : ss;
  const correndo = a >= N8.corre;
  const wk = anda(a, 3.2, correndo ? 1 : 0);
  const olhaE = ir(a, M.sabe - 0.1, M.sabe + 0.1, 0, 1) * (1 - ir(a, W8.gente - 0.1, W8.gente + 0.08, 0, 1));
  const olhaD = ir(a, W8.gente - 0.1, W8.gente + 0.08, 0, 1) * (1 - ir(a, M.escolhe - 0.08, M.escolhe + 0.05, 0, 1));
  const expr: Expr2 = a < M.escolhe - 0.05 ? (olhaD > 0.5 ? "surpresa" : "firme") : a < N8.x + 0.05 ? "ri" : "medo";
  const kx = pk(a, N8.x, 0.22);
  const vento = Math.sin(a * 1.6);
  return (
    <>
      <DefsV />
      <CeuDia a={a} id="vcCeuB" y1={1100} />
      <Sol2Mini x={880} y={420} a={a} />
      <Morro2 d="M-300 1060 C0 960 260 1000 480 960 C700 930 900 990 1380 950 L1380 1300 L-300 1300 Z" cor="#c6d6ad" longe />
      <Arvore2 x={130} y={1040} s={0.5} longe seed={2} />
      <Arvore2 x={930} y={1010} s={0.45} longe seed={5} />
      <Morro2 id="vcChaoB" d="M-300 1120 C100 1080 600 1110 1380 1090 L1380 2300 L-300 2300 Z" cor="#9dbb7c">
        {/* tronco do caminho, ramo do CAMINHO (sobe sinuoso) e ramo do ATALHO (reto pra direita) */}
        <Caminho2 d="M360 1960 C430 1640 470 1380 505 1200 L585 1200 C620 1380 690 1640 770 1960 Z" />
        <Caminho2 d="M505 1206 C420 1170 290 1150 250 1110 C220 1080 280 1060 360 1050 L372 1058 C320 1070 300 1084 318 1102 C360 1136 470 1160 560 1196 Z" />
        <Caminho2 d="M560 1190 C720 1176 940 1170 1400 1176 L1400 1262 C940 1250 720 1240 590 1216 Z" cor="#e8cf98" />
      </Morro2>
      <Flores2 pts={[[220, 1260, 1.3], [300, 1320, 1.1], [180, 1400, 1.2], [880, 1390, 1.2], [960, 1330, 1]]} />
      <Tufos pts={[[110, 1180, 1.2], [420, 1160, 1], [700, 1290, 1.2], [860, 1160, 1], [1000, 1460, 1.4]]} />
      <Pedra2 x={980} y={1230} s={1.2} />
      <Pedra2 x={770} y={1215} s={0.8} />
      {/* poste e placas */}
      <g {...st}>
        <path d="M534 1205 L534 590 L556 590 L556 1205 Z" fill="#8f5a32" strokeWidth={5} />
        <path d="M520 600 L570 600" strokeWidth={5} />
      </g>
      <g transform={`translate(545 650) rotate(${-2 + 1.5 * Math.sin(a * 1.3)})`}><PlacaSeta txt="CAMINHO" dir={-1} corT="#3f7a52" fundo="#f3e2bd" /></g>
      <g transform={`translate(545 772) rotate(${5 + 2 * Math.sin(a * 1.7 + 1) + 6 * bump(a, N8.x, 0.02, 0.4)})`}>
        <PlacaSeta txt="ATALHO" dir={1} corT={VERM} fundo="#ead2a4" rot={3} />
        <g transform="translate(190 0)"><XVermelho k={kx} s={0.95} /></g>
      </g>
      {/* poeira do pouso */}
      {a > N8.pousa && a < N8.pousa + 0.6 && [-1, 1].map((l) => {
        const u = (a - N8.pousa) / 0.6;
        return <circle key={l} cx={730 + l * (60 + 90 * u)} cy={1482 - 20 * u} r={18 + 26 * u} fill="#f3e6c8" opacity={0.8 * (1 - u)} {...st} strokeWidth={3} />;
      })}
      <Ovi a={a} x={xo} y={1482 - 16 * wk.quica} s={1.65} id="vcb" expr={expr} ss={ssP} pulo={pulo} passo={wk.passo * 0.9}
        olho={[mix(mix(0, -24, olhaE), 26, olhaD) + (expr === "ri" ? 0 : 0), mix(0, -34, Math.max(olhaE, olhaD))]} vira={correndo ? 0.6 : mix(mix(0, -0.4, olhaE), 0.4, olhaD) + (expr === "ri" ? 0.25 : 0)}
        incl={expr === "ri" ? 8 : 0} reacao={a > N8.x && a < N8.x + 0.6}
        orelha={c01(balanco(a, [N8.pula, N8.pousa], 0.15, 2.6, 3) + 0.05 * vento)}
        maoE={a < M.escolhe - 0.05 ? (olhaE > 0.5 ? [-30, -150] : [-70, -62]) : [-104 + 20 * wk.braco, -120 - 20 * wk.braco]} maoD={a < M.escolhe - 0.05 ? (olhaD > 0.5 ? [30, -150] : [70, -62]) : [104 - 20 * wk.braco, -120 + 20 * wk.braco]} k={5} />
    </>
  );
};
/** solzinho de canto, com raios girando */
const Sol2Mini: React.FC<{ x: number; y: number; a: number; r?: number }> = ({ x, y, a, r = 70 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 2.6} fill="#fff3c8" opacity={0.55} filter="url(#vcb40)" />
    <g transform={`rotate(${a * 10})`} stroke={L} strokeWidth={5} strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2, r0 = r + 18, r1 = r + (i % 2 ? 38 : 54); return <path key={i} d={`M${Math.cos(t) * r0} ${Math.sin(t) * r0} L${Math.cos(t) * r1} ${Math.sin(t) * r1}`} />; })}
    </g>
    <circle r={r} fill="#fbe2a0" stroke={L} strokeWidth={5} />
  </g>
);

// --- pendurada no barranco
const BORDA: Pt = [570, 820];
const rampaY = (x: number) => 560 + (x + 200) * (BORDA[1] - 560) / (BORDA[0] + 200);
const N8b = { de: N8.troca, chega: N8.troca + 0.3, agarra: N8.troca + 0.42 };
/** balão de fala com rabicho (origem = centro) */
const Balao: React.FC<{ txt: string; k: number; tam?: number; cauda: Pt; rot?: number }> = ({ txt, k, tam = 92, cauda, rot = 0 }) => {
  if (k <= 0.001) return null;
  const w = txt.length * tam * 0.5 + 90, h = tam * 1.6;
  const rx = w / 2, ry = h / 2;
  return (
    <g transform={`rotate(${rot}) scale(${k})`}>
      <path d={`M${-rx * 0.15} ${ry * 0.8} L${cauda[0]} ${cauda[1]} L${rx * 0.12} ${ry * 0.86} Z`} fill="#fffaf0" {...st} strokeWidth={6} />
      <ellipse rx={rx} ry={ry} fill="#000" opacity={0.2} transform="translate(8 10)" />
      <ellipse rx={rx} ry={ry} fill="#fffaf0" {...st} strokeWidth={6} />
      <path d={`M${-rx * 0.15 + 4} ${ry * 0.78} L${rx * 0.12 - 4} ${ry * 0.82}`} stroke="#fffaf0" strokeWidth={10} />
      <text y={tam * 0.35} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={VERM} letterSpacing={1}>{txt}</text>
    </g>
  );
};
const cenaBarranco = (a: number) => {
  const sl = c01((a - N8b.de) / (N8b.chega - N8b.de));
  const pend = a >= N8b.agarra;
  const s = 1.7;
  const hand: Pt = [-120, -200];
  const BASE = 18;
  const fall = c01((a - N8b.chega) / (N8b.agarra - N8b.chega));
  const swing = pend ? BASE + 11 * Math.exp(-(a - N8b.agarra) * 1.6) * Math.sin((a - N8b.agarra) * 5.5) + 2.5 * Math.sin(a * 2.1) : 0;
  const cobra = acao(a, M.cobra, 0, 1, { prep: 0.15, dur: 0.12, recuo: 0.2, sobra: 0.15, assenta: 0.35 });
  const sacode = bump(a, W8.segurar, 0.08, 0.25) + bump(a, W8.deus + 0.05, 0.08, 0.2);
  const boca = a > M.cobra && a < W8.fim ? 0.25 + 0.6 * Math.abs(Math.sin((a - M.cobra) * 15)) : undefined;
  const expr: Expr2 = !pend ? "medo" : a < M.cobra - 0.05 ? "medo" : a < W8.fim ? "fala" : "firme";
  const pes: Pt = pend ? [BORDA[0] - hand[0] * s, BORDA[1] - hand[1] * s] : [mix(90, BORDA[0] + 20, sl), rampaY(mix(90, BORDA[0] + 20, sl))];
  const pesF: Pt = !pend && a >= N8b.chega ? [mix(BORDA[0] + 20, pes[0], fall), mix(BORDA[1], BORDA[1] - hand[1] * s, fall * fall)] : pes;
  const pf: Pt = !pend && a >= N8b.chega ? [mix(BORDA[0] + 30, BORDA[0] - hand[0] * s, fall), mix(BORDA[1], BORDA[1] - hand[1] * s, fall * fall)] : pesF;
  const ssJ = pend ? amassa(a, [N8b.agarra], -0.14, 0.35) : ([1, 1] as Pt);
  const kb = pk(a, M.cobra - 0.05, 0.3);
  const dt = a - N8b.agarra;
  return (
    <>
      <DefsV />
      <CeuDia a={a} id="vcCeuP" y1={1900} topo="#86bddc" meio="#c4e0e6" base="#e9eccf" />
      <defs><linearGradient id="vcRocha" x1={0} y1={700} x2={0} y2={2000} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#d4ab82" /><stop offset={1} stopColor="#94694e" /></linearGradient></defs>
      {/* vale lá embaixo, longe */}
      <Morro2 d="M500 1180 C640 1150 760 1190 900 1160 C1000 1140 1100 1170 1300 1150 L1300 2300 L500 2300 Z" cor="#cdbfa6" longe />
      <Morro2 d="M560 1520 C700 1500 860 1530 1300 1500 L1300 2300 L560 2300 Z" cor="#b9cba0" longe />
      <path d="M700 1620 C800 1600 860 1640 980 1610 C1060 1590 1120 1610 1300 1600" stroke="#a9d4ec" strokeWidth={14} fill="none" strokeLinecap="round" />
      {[[760, 1560], [840, 1575], [1000, 1555], [1080, 1570]].map(([x, y], i) => <Arvore2 key={i} x={x} y={y} s={0.16} longe seed={i + 2} />)}
      <Passaros2 pts={[[860, 1080, 0.9], [910, 1110, 0.7], [960, 1060, 0.8]].map(([x, y, s], i) => [x + 30 * Math.sin(a + i), y + 10 * Math.sin(a * 2 + i), s] as [number, number, number])} cor="#8a6c58" />
      {/* rampa e barranco */}
      <g {...st}>
        <path d={`M-400 ${rampaY(-400)} L${BORDA[0]} ${BORDA[1]} C${BORDA[0] + 10} 880 ${BORDA[0] - 40} 960 ${BORDA[0] - 30} 1060 C${BORDA[0] - 20} 1200 ${BORDA[0] - 90} 1320 ${BORDA[0] - 60} 1460 C${BORDA[0] - 40} 1600 ${BORDA[0] - 110} 1760 ${BORDA[0] - 80} 2300 L-400 2300 Z`} fill="url(#vcRocha)" strokeWidth={6} />
        {/* pedras encravadas, rachaduras e raízes */}
        {[[120, 1180, 1.6], [420, 1320, 1.2], [260, 1560, 1.9], [560, 1700, 1.3], [80, 1820, 1.5], [500, 1080, 1]].map(([x, y, k], i) => (
          <path key={i} d={`M${x - 40 * k} ${y} C${x - 44 * k} ${y - 26 * k} ${x - 10 * k} ${y - 34 * k} ${x + 10 * k} ${y - 28 * k} C${x + 40 * k} ${y - 30 * k} ${x + 46 * k} ${y - 4 * k} ${x + 36 * k} ${y + 8 * k} C${x + 10 * k} ${y + 16 * k} ${x - 30 * k} ${y + 14 * k} ${x - 40 * k} ${y} Z`} fill={i % 2 ? "#b48d6a" : "#a98263"} strokeWidth={4} />
        ))}
        <path d="M600 980 l-30 60 l20 30 l-24 70 M330 1380 l-20 50 l24 40 M150 1640 l30 40 l-10 60" fill="none" strokeWidth={3.4} opacity={0.5} />
        <path d={`M${BORDA[0] - 40} ${BORDA[1] + 28} C${BORDA[0] - 30} 900 ${BORDA[0] - 60} 930 ${BORDA[0] - 50} 990 M${BORDA[0] - 110} ${BORDA[1] + 14} C${BORDA[0] - 100} 880 ${BORDA[0] - 130} 900 ${BORDA[0] - 120} 940`} fill="none" stroke="#7a5236" strokeWidth={5} />
        <path d={`M-400 ${rampaY(-400) + 70} L${BORDA[0] - 40} ${BORDA[1] + 60} M-400 ${rampaY(-400) + 300} L${BORDA[0] - 50} ${BORDA[1] + 260} M-400 ${rampaY(-400) + 560} L${BORDA[0] - 60} ${BORDA[1] + 520} M-400 ${rampaY(-400) + 820} L${BORDA[0] - 70} ${BORDA[1] + 800}`} fill="none" strokeWidth={3} opacity={0.35} />
        <path d={`M-400 ${rampaY(-400) - 4} L${BORDA[0] + 6} ${BORDA[1] - 4} L${BORDA[0] - 4} ${BORDA[1] + 30} L-400 ${rampaY(-400) + 34} Z`} fill="#8fb06e" strokeWidth={5} />
      </g>
      <Tufos pts={[[-20, rampaY(-20) - 2, 1.3], [200, rampaY(200) - 2, 1.1], [420, rampaY(420) - 2, 1.2], [470, rampaY(470) - 2, 1]]} />
      {/* rastro de poeira do escorregão */}
      {a < N8b.agarra + 0.4 && Array.from({ length: 6 }, (_, i) => {
        const t0 = N8b.de + i * 0.05, u = (a - t0) / 0.5;
        if (u < 0 || u > 1) return null;
        const x = mix(90, BORDA[0], c01((t0 - N8b.de) / (N8b.chega - N8b.de)));
        return <circle key={i} cx={x - 30} cy={rampaY(x) - 20 - 40 * u} r={16 + 30 * u} fill="#f3e6c8" opacity={0.85 * (1 - u)} {...st} strokeWidth={3} />;
      })}
      {/* pedrinhas caindo da borda */}
      {pend && [0, 1, 2, 3].map((i) => {
        const t = dt - i * 0.12;
        if (t < 0 || t > 1.4) return null;
        return <g key={i} transform={`translate(${BORDA[0] - 10 + i * 18 + 30 * t} ${BORDA[1] + 20 + 900 * t * t}) rotate(${t * 300})`}><Pedra2 x={0} y={0} s={0.4 + 0.15 * (i % 2)} cor="#b99a7a" /></g>;
      })}
      {/* ovelha */}
      {pend ? (
        <g transform={`rotate(${swing} ${BORDA[0]} ${BORDA[1]})`}>
          <Ovi a={a} x={pf[0]} y={pf[1]} s={s} id="vcp2" expr={expr} boca={boca} ss={ssJ} reacao={a < M.cobra + 0.6 || sacode > 0.3}
            olho={a < M.cobra - 0.05 ? [0, 22] : a < W8.fim ? [20, -34] : [0, 0]} vira={a < M.cobra - 0.05 ? 0 : a < W8.fim ? 0.35 : 0} incl={a < W8.fim && a > M.cobra ? -6 + 4 * sacode : 4}
            passo={0.7 * Math.sin(a * 13)} orelha={c01(0.2 + balanco(a, [N8b.agarra, M.cobra], 0.2, 2.6, 2.5))}
            maoE={hand} maoD={[mix(70, 92 + 12 * sacode, cobra), mix(-40, -240 - 8 * sacode, cobra)]} k={6} />
        </g>
      ) : (
        <Ovi a={a} x={pf[0]} y={pf[1]} s={s} id="vcp2" expr="medo" reacao rot={-10 + 20 * fall} olho={[18, -10]}
          maoE={[-116, -170 + 30 * Math.sin(a * 20)]} maoD={[116, -180 - 30 * Math.sin(a * 20)]} passo={0.5} orelha={0.1} k={6} />
      )}
      {/* gotas de suor */}
      {pend && a > N8b.agarra + 0.05 && [0, 1].map((i) => {
        const u = ((dt + i * 0.4) % 0.8) / 0.8;
        return <g key={i} transform={`translate(${pf[0] + (i ? 120 : -110) + (i ? 20 : -20) * u} ${pf[1] - 470 + 40 * u}) scale(0.16)`} opacity={1 - u}><Lagrima /></g>;
      })}
      <g transform="translate(640 460)"><Balao txt="SEGURA AÍ!" k={kb} cauda={[100, 210]} rot={-3 + 3 * sacode} /></g>
    </>
  );
};
const W8 = { gente: w("N8", "gente"), deus: w("N8", "Deus"), segurar: w("N8", "segurar?"), fim: w("N8", "segurar?") + 0.55 };

// ================================================================== 4 · F1a — manhã dourada, o caminho, o anjo ao lado
const WF = { voce: w("F1", "você"), caminho: w("F1", "caminho"), deus: w("F1", "Deus"), deu: w("F1", "deu,") };
/** coisas da beira do caminho vindo na direção da câmera (dá a sensação de andar) */
const Beira: React.FC<{ a: number; vel: number }> = ({ a, vel }) => {
  const itens = Array.from({ length: 16 }, (_, i) => {
    const z = (((hs(i, 21) + a * vel) % 1) + 1) % 1, e = z * z;
    const lado = i % 2 ? 1 : -1;
    return { i, z, e, lado, tipo: i % 4 };
  }).sort((p, q2) => p.z - q2.z);
  return (
    <g>
      {itens.map(({ i, e, lado, tipo, z }) => {
        const y = mix(980, 2060, e), x = 540 + lado * mix(60, 700, e) * (0.9 + 0.3 * hs(i, 22)), s = mix(0.15, 2.2, e);
        const op = c01(z / 0.12);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
            {tipo === 0 && <Flores2 pts={[[0, 0, 1], [16, 6, 0.8], [-14, 8, 0.9]]} cor={i % 3 ? "#d8604a" : "#c98aa0"} />}
            {tipo === 1 && <Tufos pts={[[0, 0, 1.2], [18, 4, 1]]} />}
            {tipo === 2 && <Pedra2 x={0} y={0} s={0.8} />}
            {tipo === 3 && <Flores2 pts={[[0, 0, 1]]} cor="#f0c768" />}
          </g>
        );
      })}
    </g>
  );
};
const cenaCaminho = (a: number) => {
  const luz = ir(a, M.promessaF - 0.1, M.emF - 0.2, 0, 1, Easing.inOut(Easing.quad));
  const anjo = ir(a, WF.deus - 0.15, WF.deu + 0.2, 0, 1, suave);
  const brilhaCam = ir(a, M.caminhoF - 0.1, M.caminhoF + 0.9, 0, 1, Easing.linear);
  const wk = anda(a, 1.5, 1);
  const wa = anda(a + 0.2, 1.5, 1);
  const olhaAnjo = ir(a, WF.deu - 0.05, WF.deu + 0.2, 0, 1) * (1 - ir(a, M.sua - 0.15, M.sua + 0.05, 0, 1));
  const olhaVoce = ir(a, M.sua - 0.15, M.sua + 0.05, 0, 1);
  const expr: Expr2 = a > M.sua - 0.05 ? "ri" : "feliz";
  const s = mix(1.95, 2.1, ir(a, T.F1 - 0.2, M.emF, 0, 1, Easing.linear));
  const yo = 1500;
  return (
    <>
      <DefsV />
      <defs>
        <linearGradient id="vcCeuF" x1={0} y1={0} x2={0} y2={980} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#a9cadb" /><stop offset={0.5} stopColor="#f7d9ae" /><stop offset={1} stopColor="#ffe9b4" />
        </linearGradient>
        <radialGradient id="vcSolF" cx={540} cy={930} r={900} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#fff6d6" stopOpacity={1} /><stop offset={0.3} stopColor="#ffd98a" stopOpacity={0.6} /><stop offset={1} stopColor="#ffc867" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={1500} fill="url(#vcCeuF)" />
      {/* sol nascendo atrás dos morros, raios girando */}
      <clipPath id="vcCeuClip"><rect x={-400} y={-400} width={1880} height={1395} /></clipPath>
      <g clipPath="url(#vcCeuClip)"><g transform={`translate(540 940) rotate(${a * 6})`} opacity={0.5 + 0.5 * luz}>
        {Array.from({ length: 16 }, (_, i) => {
          const t = (i / 16) * 360;
          return <path key={i} d="M-34 -150 L34 -150 L120 -1300 L-120 -1300 Z" transform={`rotate(${t})`} fill="#fff4cf" opacity={(0.1 + 0.07 * Math.sin(a * 1.5 + i)) * (0.6 + 0.8 * luz)} />;
        })}
      </g></g>
      <circle cx={540} cy={930} r={130 + 10 * luz} fill="#fff1c0" opacity={0.85} filter="url(#vcb40)" />
      <circle cx={540} cy={930} r={96} fill="#fde7a8" stroke={L} strokeWidth={5} />
      {[[200, 420, 1.4], [860, 330, 1.7], [700, 560, 1]].map(([x, y, sc], i) => <Nuvem2 key={i} x={x + ((a * (8 + 3 * i)) % 200) - 60} y={y} s={sc} cor="#fff6e0" espelha={i % 2 === 0} />)}
      <Passaros2 pts={[[300, 640, 1], [340, 610, 0.8], [380, 650, 0.7]].map(([x, y, sc], i) => [x + 40 * Math.sin(a * 0.6) + a * 20 - 1600, y + 8 * Math.sin(a * 3 + i), sc] as [number, number, number]).map(([x, y, sc]) => [((x % 1300) + 1300) % 1300 - 100, y, sc] as [number, number, number])} />
      {/* morros em camadas */}
      <Morro2 d="M-300 960 C-100 880 140 900 300 930 C420 950 470 940 540 950 C640 940 760 900 900 910 C1060 920 1200 880 1380 900 L1380 1200 L-300 1200 Z" cor="#e5d3a6" longe />
      <Morro2 d="M-300 1010 C-60 920 180 960 400 1000 L460 1010 L-300 1200 Z" cor="#c6cf9a" longe />
      <Morro2 d="M1380 1000 C1160 920 900 950 690 1000 L620 1010 L1380 1200 Z" cor="#c6cf9a" longe />
      <Arvore2 x={150} y={1010} s={0.42} longe seed={3} />
      <Arvore2 x={940} y={1000} s={0.5} longe seed={7} />
      <Morro2 id="vcChaoF" d="M-300 1000 C200 990 400 1000 540 990 C700 1000 900 990 1380 1000 L1380 2300 L-300 2300 Z" cor="#a9c486">
        <Caminho2 d="M528 990 L552 990 C600 1100 640 1250 700 1400 C770 1580 860 1760 960 2100 L120 2100 C260 1760 380 1580 440 1400 C490 1250 510 1100 528 990 Z" cor="#f1dcaa" />
        {/* luz correndo pelo caminho em "caminho" */}
        {brilhaCam > 0 && brilhaCam < 1 && <ellipse cx={540} cy={mix(1000, 1900, brilhaCam)} rx={mix(40, 380, brilhaCam)} ry={mix(16, 120, brilhaCam)} fill="#fff3c6" opacity={0.9 * Math.sin(Math.PI * brilhaCam)} filter="url(#vcb24)" />}
        <path d="M540 1000 C570 1200 620 1400 700 1600 C760 1760 800 1880 840 2100" stroke="#fff6dc" strokeWidth={10} fill="none" opacity={0.25 + 0.3 * luz} strokeLinecap="round" filter="url(#vcb6)" />
      </Morro2>
      <Beira a={a} vel={0.16} />
      {/* árvores perto, nas bordas */}
      <Arvore2 x={-40} y={1260} s={1.25} seed={4} />
      <Arvore2 x={1130} y={1230} s={1.15} seed={9} cor="#a8c486" />
      {/* anjo: aparece em "Deus", meio transparente, guardando */}
      {anjo > 0.01 && <g opacity={anjo}>
        <ellipse cx={790} cy={1110} rx={260} ry={330} fill="#fff6d6" opacity={0.6} filter="url(#vcb40)" />
        <g opacity={0.62} filter="url(#t2)">
          <Ps a={a} x={790} y={1440 - 10 * wa.quica} s={1.5 * mix(0.9, 1, anjo)} id="vcanjo" {...ANJO2} expr="sorri" olho={[-16, 10]} vira={-0.25}
            maoE={[-122, -236]} maoD={[70, -130]} k={7} />
        </g>
        <Brilhos a={a} cor="#fff3c6" pts={([[660, 820, 16], [930, 900, 20], [880, 1180, 14], [700, 1060, 12]] as [number, number, number][]).map(([x, y, r], i) => [x, y - 20 * ((a * 0.5 + i * 0.3) % 1), r * (0.6 + 0.4 * anjo)] as [number, number, number])} />
      </g>}
      {/* ovelha andando em direção à câmera */}
      <Ovi a={a} x={505} y={yo - 18 * wk.quica} s={s} id="vcf" rim="D" expr={expr} passo={wk.passo * 0.9}
        olho={[mix(0, 30, olhaAnjo) * (1 - olhaVoce), mix(-4, -26, olhaAnjo) * (1 - olhaVoce)]} vira={0.3 * olhaAnjo}
        incl={2 * Math.sin(a * Math.PI * 1.5) + 6 * olhaAnjo} orelha={c01(0.1 + 0.05 * Math.sin(a * 3))}
        maoE={[-68 - 8 * wk.braco, -64 + 14 * wk.braco]} maoD={[68 - 8 * wk.braco, -64 - 14 * wk.braco]} k={8} />
      {/* a luz cresce em "a promessa é sua inteira" */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#vcSolF)" opacity={0.05 + 0.35 * luz} style={{ mixBlendMode: "screen" }} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#ffe2a0" opacity={0.12 * luz} style={{ mixBlendMode: "screen" }} />
      <Brilhos a={a} cor="#fff6d6" pts={([[180, 760, 20], [900, 700, 24], [260, 1100, 16], [960, 1220, 18], [520, 640, 14]] as [number, number, number][]).map(([x, y, r], i) => [x, y, r * pk(a, M.sua + i * 0.08, 0.35)] as [number, number, number])} />
    </>
  );
};

// ================================================================== planos
export const PLANOS_VOCE: Plano[] = [
  // 1 · "Se você já se agarrou no Salmo 91 num momento difícil, conhece essa frase."
  {
    de: T.N2b, fundo: "nenhum",
    cam: (a) => {
      const p0 = ir(a, T.N2b, M.conhece - 0.2, 0, 1, Easing.linear);
      const p1 = ir(a, M.conhece - 0.15, M.conhece + 0.5, 0, 1, suave);
      const p2 = ir(a, M.frase + 0.3, T.N3 - 0.2, 0, 1, suave);
      const z = mix(mix(1.0, 1.08, p0), 1.22, p1);
      const [tx, ty] = tremor(a, [M.momento], 5, 0.4);
      return [mix(z, 1.38, p2), mix(mix(545, 560, p1), 560, p2) + tx, mix(mix(990, 1040, p0), 1000, p1) + 130 * p2 + ty];
    },
    hud: (a) => (
      <>
        {a >= M.salmoN2b - 0.1 && a < M.conhece - 0.1 && <Etiqueta texto="SALMO 91" de={q(M.salmoN2b - 0.1)} x={540} y={330} tam={64} rot={-3} cor={COR.papelClaro} fundo={VERM} />}
        <Quadro x={540} y={440} rot={-1.5} k={pk(a, M.conhece - 0.1, 0.3)} larg={760} linhas={[
          { t: "VOCÊ CONHECE", tam: 96 },
          { t: "ESSA FRASE", tam: 132, cor: VERM, k: pk(a, M.frase - 0.25, 0.3) },
        ]} />
      </>
    ),
    cena: cenaQuarto,
  },
  // placeholders (substituídos abaixo)
  // 2 · "Habitar não é visitar Deus quando aperta. É morar." — VISITAR em tela cheia; em "É morar" a tela se divide
  {
    de: T.N6 - 0.2, fundo: "nenhum",
    cam: (a) => {
      const [tx, ty] = tremor(a, [N6.bate1, N6.bate2], 6, 0.25);
      const p = ir(a, T.N6 - 0.2, N6.div0, 0, 1, Easing.linear), d = ir(a, N6.div0, N6.div1, 0, 1, suave);
      return [mix(mix(1.0, 1.06, p), 1.0, d), mix(540, 560, p) * (1 - d) + 540 * d + tx, mix(1000, 1040, p) * (1 - d) + 960 * d + ty];
    },
    hud: (a) => {
      const sp = ir(a, N6.div0, N6.div1, 0, 1, suave);
      return (
        <>
          <LetreiroHabitar a={a} y={350} />
          <Tag x={mix(540, 270, sp)} y={560} txt="VISITAR" k={pk(a, N6.div1 - 0.1, 0.3)} fundo="#6f8ea6" rot={-4} />
          <Tag x={810} y={560} txt="MORAR" k={pk(a, M.morar - 0.05, 0.3)} fundo="#3f7a52" rot={3} />
        </>
      );
    },
    cena: cenaVisitarMorar,
  },
  // 3 · "Então pensa: você mora, ou só visita?" — close nela, dentro de casa; enquete
  {
    de: M.entao - 0.1, fundo: "nenhum",
    cam: (a, de) => {
      const p = ir(a, de, M.voceN6, 0, 1, suave), p2 = ir(a, M.voceN6, T.N7 - 0.2, 0, 1, Easing.linear);
      return [mix(1.0, 1.42, p) + 0.06 * p2, mix(540, 556, p), mix(1000, 1110, p)];
    },
    hud: (a) => (
      <>
        <Quadro x={540} y={330} rot={-2} k={pk(a, M.voceN6 - 0.1, 0.3)} linhas={[{ t: "E VOCÊ?", tam: 130, cor: VERM }]} />
        <Enquete a={a} />
      </>
    ),
    cena: cenaPergunta,
  },
  // 4 · "Sabe quando a gente escolhe errado..." — bifurcação; ela pega o ATALHO (X vermelho)
  {
    de: T.N8 - 0.2, fundo: "nenhum",
    cam: (a, de) => {
      const [tx, ty] = tremor(a, [N8.x], 12, 0.35);
      const p = ir(a, de, M.escolhe, 0, 1, Easing.linear), r = ir(a, N8.corre, N8.troca, 0, 1, Easing.in(Easing.quad));
      return [mix(1.0, 1.05, p) + 0.04 * r, 540 + 90 * r + tx, mix(1000, 1030, p) + ty];
    },
    cena: cenaBifurcacao,
  },
  // 5 · "...e depois cobra Deus pra segurar?" — escorrega, fica pendurada e aponta pro céu: "SEGURA AÍ!"
  {
    de: N8.troca, fundo: "nenhum", flash: false,
    cam: (a, de, ate) => {
      const [tx, ty] = tremor(a, [N8b.agarra], 16, 0.4);
      const p = ir(a, N8b.agarra, ate, 0, 1, Easing.out(Easing.quad));
      return [mix(1.0, 1.12, p), mix(540, 590, p) + tx, mix(940, 930, p) + ty];
    },
    cena: cenaBarranco,
  },
  // 6 · "Mas se você está no caminho que Deus te deu, a promessa é sua inteira" — manhã dourada, com o anjo
  {
    de: T.F1 - 0.2, fundo: "nenhum",
    cam: (a, de) => {
      const p = ir(a, de, M.emF, 0, 1, Easing.linear), l = ir(a, M.promessaF - 0.1, M.emF, 0, 1, suave);
      return [mix(1.04, 1.1, p) - 0.04 * l, mix(560, 580, p), mix(1120, 1080, p)];
    },
    hud: (a) => (
      <Quadro x={540} y={400} rot={1.5} k={pk(a, M.promessaF - 0.12, 0.3)} larg={820} linhas={[
        { t: "A PROMESSA É", tam: 96 },
        { t: "SUA INTEIRA", tam: 138, cor: VERM, k: pk(a, M.sua - 0.1, 0.3) },
      ]} />
    ),
    cena: cenaCaminho,
  },
];
void estrela;
