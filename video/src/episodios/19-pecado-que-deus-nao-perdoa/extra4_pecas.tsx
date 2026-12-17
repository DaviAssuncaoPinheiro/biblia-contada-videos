// Ep. 19 — PARTE 4: peças só desta parte (estilo Mascote v2: linha marrom #3b2416, cor chapada).
//  VilaDia {a}                       cenário vivo 1920x1080 (vila de dia, chão de terra y ≥ 800; personagens com pés em y ≈ 990–1010)
//  CEGO2 · Cego {...Ps, venda, fita} homem cego e mudo: venda escura nos olhos + "X" de fita na boca (Pessoa2 + sobreposição)
//  VendaSolta {a, k} · FitaSolta {lado}  pedaços que voam no "curar"
//  POVO2 (presets da multidão)
//  DiaboSombra {a, s}                sombra fofa-travessa (chifrinhos, olho amarelo, rabo de seta). Centro na origem, ≈ 160x150
//  Placa {texto, w, h, cor, cabo}    placa de madeira pintada (centro na origem; cabo = vareta pra baixo)
//  SolEnorme {a, k, r}               sol gigante (k 0..1 = mais claro/maior)
//  CoracaoPedra {k, cinza, pedra, racha, s}  coração v2 que esfria, vira pedra e racha (centro na origem, ≈ 80x70 em s=1)
//  Ecg {a, x0, x1, y, batidas, v}    fita de eletrocardiograma em papel quadriculado (a linha é escrita pela "caneta")
//  RostoClose {a, abre, torto, luz}  close extremo no rosto do fariseu (olhos arregalados refletindo a luz, sorriso torto)
//  Clarao {k, x, y}                  clarão dourado de tela cheia
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, Pt } from "../../estilo/v2/base";
import { Caminho2, Casa2, Ceu2, Cipreste2, Flores2, Morro2, Nuvem2, Palmeira2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { M } from "../../estilo/v2/ovelha2";
import { ANA2, MARTA2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { SS } from "../../estilo/dinamica";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Em, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { cl, f1, lerp, mixCor, st } from "../18-ansiedade-falta-de-fe/elenco_util";

const L = M.linha;
type Pre = Omit<Pessoa2Props, "id">;

/* ================================================================== CENÁRIO: VILA DE DIA */
export const VilaDia: React.FC<{ a: number; sol?: boolean }> = ({ a, sol = true }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <Ceu2 tipo="dia" id="vd4" />
    {sol && <Sol2 x={1660} y={160} r={62} />}
    <Nuvem2 x={360 + a * 7} y={150} s={1.15} />
    <Nuvem2 x={1120 + a * 5} y={110} s={0.8} espelha />
    <Nuvem2 x={840 + a * 4} y={250} s={0.55} op={0.85} />
    <Morro2 longe d="M-100 690 C200 610 520 626 820 664 C1100 612 1500 596 2020 664 L2020 1180 L-100 1180 Z" cor="#cbd9b3" />
    <Cipreste2 x={700} y={690} s={0.8} longe />
    <Vila2 x={1000} y={700} s={1.25} />
    <Cipreste2 x={1290} y={688} s={0.95} longe />
    <Morro2 d="M-100 760 C300 730 700 742 1000 752 C1300 740 1700 730 2020 750 L2020 1180 L-100 1180 Z" cor="#b9cf94" />
    {/* casas de perto */}
    <Casa2 x={-60} y={832} w={330} h={300} cor="#f1dfb6" />
    <path d="M200 832 L270 832 L270 700 Z" fill="#e2cb9a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <Casa2 x={250} y={826} w={190} h={200} cor="#ead2a2" porta={false} />
    <path d="M250 640 L440 640" stroke="#c96a52" strokeWidth={10} strokeLinecap="round" />
    <Casa2 x={1610} y={834} w={360} h={316} cor="#f3e4c2" />
    <Casa2 x={1480} y={830} w={150} h={180} cor="#e9d3a6" porta={false} />
    <Palmeira2 x={1420} y={836} s={1.05} />
    {/* toldo listrado na casa da direita */}
    <path d="M1650 610 L1880 610 L1860 660 L1670 660 Z" fill="#f6ead0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1674 + i * 40} 612 L${1690 + i * 38} 658 L${1710 + i * 38} 658 L${1696 + i * 40} 612 Z`} fill="#c96a52" opacity={0.9} />)}
    {/* chão de terra batida */}
    <Morro2 d="M-100 820 C400 800 1500 800 2020 822 L2020 1200 L-100 1200 Z" cor="#ecd8ab">
      <Caminho2 d="M760 820 C700 900 600 1000 520 1100 L1500 1100 C1400 1000 1240 900 1160 820 Z" cor="#f3e4c0" />
    </Morro2>
    <Tufos pts={[[90, 900, 1.2], [380, 880], [1540, 884], [1830, 912, 1.2], [260, 1040, 1.3], [1700, 1050, 1.3]]} />
    <Flores2 pts={[[60, 860], [120, 872, 0.8], [1780, 866], [1860, 874, 0.8]]} />
    <Pedra2 x={420} y={950} s={0.9} />
    <Pedra2 x={1560} y={980} s={1.1} />
    {/* cântaros na porta */}
    {[[150, 838, 1], [190, 842, 0.8]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-22 0 C-34 -20 -30 -52 -12 -60 L-12 -70 L12 -70 L12 -60 C30 -52 34 -20 22 0 Z" fill="#c98a4b" {...st()} />
        <path d="M-18 -40 q18 6 36 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.5} />
      </g>
    ))}
  </svg>
);

/* ================================================================== O CEGO E MUDO */
export const CEGO2: Pre = { tunica: "#cdb68d", faixa: "#8a5631", pele: PELE.morena, cabeloTipo: "curto", cabelo: "#3f2718", barba: "curta", barbaCor: "#3f2718", larg: 0.98 };

/** venda nos olhos (coordenadas da Pessoa2) */
const Venda: React.FC<{ a: number }> = ({ a }) => {
  const sw = Math.sin(a * 3.1) * 5;
  return (
    <g>
      <path d={`M58 -302 C70 -290 ${74 + sw} -270 ${80 + sw} -250 L${68 + sw} -248 C66 -266 60 -284 52 -294 Z`} fill="#2f2832" {...st(3.4)} />
      <path d={`M56 -300 C74 -294 ${86 + sw * 1.4} -280 ${98 + sw * 1.4} -262 L${88 + sw * 1.4} -256 C78 -272 66 -286 54 -292 Z`} fill="#3d3540" {...st(3.4)} />
      <path d="M-58 -318 C-30 -326 30 -326 58 -318 L58 -284 C30 -292 -30 -292 -58 -284 Z" fill="#3d3540" {...st(4)} />
      <Fio d="M-48 -306 C-20 -312 20 -312 48 -306 M-40 -296 C-14 -300 14 -300 40 -296" sw={2.4} op={0.45} cor="#c9bfd0" />
      <ellipse cx={58} cy={-301} rx={9} ry={11} fill="#2f2832" {...st(3.4)} />
    </g>
  );
};
/** "X" de fita na boca */
const FitaX: React.FC = () => (
  <g>
    {[-28, 28].map((r) => (
      <g key={r} transform={`translate(0 -263) rotate(${r})`}>
        <rect x={-25} y={-7} width={50} height={14} rx={2} fill="#efe3c4" {...st(3)} />
        <path d="M-19 -3 l0 6 M19 -3 l0 6" stroke={L} strokeWidth={1.8} opacity={0.5} />
      </g>
    ))}
  </g>
);

type PosP = { x: number; y: number; s?: number; ss?: Pt; rot?: number; esp?: boolean; a: number; k?: number; olho?: Pt };
/** o cego e mudo posicionado: venda/fita por cima da Pessoa2 (seguem a inclinação da cabeça) */
export const Cego: React.FC<Partial<Pessoa2Props> & PosP & { id: string; venda?: boolean; fita?: boolean; remendo?: boolean }> = ({
  x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 4, olho = [0, 0], vira, venda = true, fita = true, remendo = true, id, ...p
}) => {
  const v = vira ?? cl(olho[0] / 26, -1, 1) * 0.7, incl = p.incl ?? 0;
  return (
    <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}>
      <Pessoa2 id={id} {...CEGO2} piscar={venda ? false : pisca(a, k)} vira={v} {...p} expr={venda ? "calmo" : p.expr} />
      {remendo && (
        <g>
          <path d="M-40 -104 L-14 -108 L-12 -84 L-38 -80 Z" fill="#b39a6e" {...st(3)} />
          <path d="M-36 -100 l4 4 M-20 -104 l3 4 M-34 -86 l4 3" stroke={L} strokeWidth={2} opacity={0.6} />
          <path d="M20 -60 L40 -62 L42 -44 L22 -42 Z" fill="#d9c49c" {...st(3)} />
        </g>
      )}
      <g transform={`rotate(${incl} 0 -246)`}>
        {venda && <g transform={`translate(${f1(v * 3)} 0)`}><Venda a={a} /></g>}
        {fita && <g transform={`translate(${f1(v * 14)} 0)`}><FitaX /></g>}
      </g>
    </SS></Em>
  );
};
/** a venda solta no ar (centro na origem), k 0..1 = quanto já desenrolou */
export const VendaSolta: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => {
  const o = Math.sin(a * 9) * 10 * k;
  return (
    <g>
      <path d={`M-70 ${f1(-10 + o)} C-30 ${f1(-30 - o)} 30 ${f1(20 + o)} 70 ${f1(-6 - o)} L74 ${f1(22 - o)} C34 ${f1(48 + o)} -30 ${f1(-2 - o)} -66 ${f1(18 + o)} Z`} fill="#3d3540" {...st(4)} />
      <path d={`M70 ${f1(-6 - o)} C96 ${f1(-20 + o)} 116 ${f1(4 - o)} 132 ${f1(-10 + o)} L136 ${f1(4 + o)} C116 ${f1(18 - o)} 96 ${f1(-2 + o)} 74 ${f1(10 - o)} Z`} fill="#2f2832" {...st(3.4)} />
    </g>
  );
};
export const FitaSolta: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <path d="M-25 -7 C-10 -12 10 -2 25 -7 L25 7 C10 12 -10 2 -25 7 Z" fill="#efe3c4" {...st(3)} />
  </g>
);

/* ================================================================== MULTIDÃO */
export const POVO2: { pre: Pre; s: number }[] = [
  { pre: MARTA2, s: 1 },
  { pre: { tunica: "#9fb681", faixa: "#775638", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "cheia", barbaCor: "#4a2f1e", pele: PELE.morena, larg: 1.06 }, s: 1.04 },
  { pre: { tunica: "#d9bd8a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#efe2c4", cabecaCor2: "#b8734a", barba: "longa", barbaCor: "#e3ddd0", pele: PELE.media }, s: 0.98 },
  { pre: { tunica: "#f0a868", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "nenhuma" }, s: 0.7 },
  { pre: ANA2, s: 0.98 },
  { pre: { mulher: true, tunica: "#e6a86a", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f6ead0", cabecaCor2: "#c96a52", pele: PELE.escura, cabelo: "#2c1d14" }, s: 1 },
];

/* ================================================================== A SOMBRA (no balão do Belzebu) */
export const DiaboSombra: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => {
  const b = Math.sin(a * 4) * 4, w = Math.sin(a * 6);
  return (
    <g transform={`translate(0 ${f1(b)}) scale(${s})`}>
      <path d={`M54 20 C84 18 96 -10 ${f1(106 + w * 6)} -30`} stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M54 20 C84 18 96 -10 ${f1(106 + w * 6)} -30`} stroke="#3d2f4f" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M${f1(106 + w * 6)} -50 L${f1(122 + w * 6)} -24 L${f1(94 + w * 6)} -22 Z`} fill="#8f3427" {...st(3.4)} />
      {[-1, 1].map((l) => <path key={l} d={`M${l * 22} -66 C${l * 26} -88 ${l * 40} -100 ${l * 52} -104 C${l * 48} -90 ${l * 44} -76 ${l * 40} -62 Z`} fill="#8f3427" {...st(3.4)} />)}
      <path d={`M-62 52 C-74 10 -70 -50 -34 -70 C-12 -82 12 -82 34 -70 C70 -50 74 10 62 52 C50 ${f1(42 + w * 4)} 40 58 28 ${f1(48 - w * 3)} C16 60 2 46 -8 56 C-20 ${f1(46 + w * 3)} -34 62 -46 50 C-52 56 -58 56 -62 52 Z`} fill="#3d2f4f" {...st(4)} />
      <path d="M-40 -46 C-30 -60 -14 -66 0 -66" stroke="#6d5a86" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 30} -30 C${l * 24} -40 ${l * 6} -36 ${l * 4} -22 C${l * 14} -16 ${l * 26} -18 ${l * 30} -30 Z`} fill="#f2d36b" {...st(3)} />
          <circle cx={l * 15} cy={-26} r={4} fill={L} />
        </g>
      ))}
      <path d="M-26 0 C-14 14 14 14 26 0" fill="#1f1828" {...st(3.4)} />
      <path d="M-14 4 l4 8 l4 -7 M6 5 l4 7 l4 -8" fill="#fffaf0" stroke={L} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};

/* ================================================================== PLACA DE MADEIRA */
export const Placa: React.FC<{ texto: string; w?: number; h?: number; cor?: string; cabo?: number; tam?: number }> = ({ texto, w = 380, h = 170, cor = COR.verm, cabo = 0, tam }) => (
  <g>
    {cabo > 0 && <path d={`M-12 ${h / 2 - 10} L12 ${h / 2 - 10} L10 ${h / 2 + cabo} L-10 ${h / 2 + cabo} Z`} fill="#a37450" {...st()} />}
    <path d={`M${-w / 2} ${-h / 2 + 4} L${w / 2 - 2} ${-h / 2} L${w / 2 + 4} ${h / 2 - 2} L${-w / 2 + 2} ${h / 2 + 3} Z`} fill="#d3a46c" {...st(5)} />
    <Fio d={`M${-w / 2 + 16} ${-h * 0.16} C${-w * 0.1} ${-h * 0.2} ${w * 0.1} ${-h * 0.1} ${w / 2 - 16} ${-h * 0.18} M${-w / 2 + 20} ${h * 0.26} C${-w * 0.2} ${h * 0.22} ${w * 0.2} ${h * 0.3} ${w / 2 - 20} ${h * 0.24}`} sw={3} op={0.35} cor="#7a4e2a" />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => <circle key={i} cx={x * (w / 2 - 16)} cy={y * (h / 2 - 14)} r={5} fill="#6f6a66" stroke={L} strokeWidth={2} />)}
    <text x={0} y={(tam ?? h * 0.5) * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam ?? h * 0.5} fill={cor} stroke={mixCor(cor, "#000000", 0.35)} strokeWidth={2} letterSpacing={3}>{texto}</text>
  </g>
);

/* ================================================================== SOL ENORME */
export const SolEnorme: React.FC<{ a: number; k?: number; r?: number }> = ({ a, k = 0, r = 220 }) => {
  const R = r * (1 + 0.35 * k), n = 18;
  return (
    <g>
      <Brilho cx={0} cy={0} rx={R * 4.2} ry={R * 4.2} cor="#fff4c8" op={0.75 + 0.25 * k} />
      <g transform={`rotate(${f1(a * 9)})`}>
        {Array.from({ length: n }, (_, i) => {
          const g = (i / n) * Math.PI * 2, r0 = R * 1.14, r1 = R * (i % 2 ? 1.55 : 1.85) * (1 + 0.1 * Math.sin(a * 5 + i));
          const wv = 0.09;
          return <path key={i} d={`M${f1(Math.cos(g - wv) * r0)} ${f1(Math.sin(g - wv) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)} L${f1(Math.cos(g + wv) * r0)} ${f1(Math.sin(g + wv) * r0)} Z`} fill="#fbe2a0" {...st(5)} />;
        })}
      </g>
      <circle r={R} fill={mixCor("#fbe2a0", "#fffbea", k)} {...st(6)} />
      <path d={`M${-R * 0.55} ${-R * 0.32} q${R * 0.25} ${-R * 0.42} ${R * 0.72} ${-R * 0.44}`} stroke="#fffaf0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
    </g>
  );
};

/* ================================================================== CORAÇÃO QUE VIRA PEDRA */
const CORACAO = "M0 30 C-14 20 -40 4 -40 -14 C-40 -30 -27 -38 -16 -38 C-7 -38 -1 -31 0 -24 C1 -31 7 -38 16 -38 C27 -38 40 -30 40 -14 C40 4 14 20 0 30 Z";
const RACHA = "M0 -24 L-5 -12 L4 -2 L-6 9 L3 18 L0 30";
/** k = batida (0..1), cinza 0..1 (esfria), pedra 0..1 (textura de pedra), racha 0..1 (a racha abre; 1 = partido) */
export const CoracaoPedra: React.FC<{ k?: number; cinza?: number; pedra?: number; racha?: number; s?: number; id?: string }> = ({ k = 0, cinza = 0, pedra = 0, racha = 0, s = 1, id = "cp4" }) => {
  const cor = mixCor("#e0503f", pedra > 0 ? "#8d877c" : "#9b8f8c", cinza);
  const sx = 1 + 0.2 * k, sy = 1 + 0.1 * k - 0.04 * k * k;
  const gap = 3.2 * cl((racha - 0.6) / 0.4);
  const metade = (lado: number) => (
    <g transform={`translate(${f1(lado * gap)} ${f1(gap * 0.4)}) rotate(${f1(lado * gap * 1.6)} 0 30)`}>
      <clipPath id={`${id}${lado}`}><path d={lado < 0 ? `M-60 -60 L0 -60 ${RACHA.replace("M", "L")} L-60 60 Z` : `M60 -60 L0 -60 ${RACHA.replace("M", "L")} L60 60 Z`} /></clipPath>
      <g clipPath={`url(#${id}${lado})`}>
        <path d={CORACAO} fill={cor} />
        <path d="M-34 -4 C-30 10 -12 22 0 28 C10 22 26 12 34 0 C20 14 8 18 0 18 C-12 16 -26 8 -34 -4 Z" fill={mixCor(cor, "#3b2a26", 0.35)} opacity={0.55} />
        {pedra > 0 && (
          <g opacity={pedra}>
            <path d="M-30 -24 L-14 -12 L-24 4 M14 -30 L10 -12 L28 -4 M-8 6 L8 8 L4 22 M22 6 L30 -6" stroke={L} strokeWidth={1.8} fill="none" strokeLinejoin="round" opacity={0.6} />
            {[[-22, -18, 2], [18, -20, 1.6], [-14, 12, 1.4], [24, 2, 1.8], [6, -6, 1.2], [-30, -4, 1.3], [12, 16, 1.5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#5e5952" opacity={0.7} />)}
            <path d="M-36 -18 C-34 -30 -24 -36 -16 -35" stroke="#c9c3b8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
        )}
        {pedra < 1 && <g opacity={1 - pedra}>
          <ellipse cx={-21} cy={-20} rx={9} ry={6} transform="rotate(-35 -21 -20)" fill="#fff" opacity={0.85} />
          <circle cx={-9} cy={-28} r={2.8} fill="#fff" opacity={0.85} />
        </g>}
        <path d={CORACAO} fill="none" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      </g>
    </g>
  );
  return (
    <g transform={`scale(${f1(s * sx)} ${f1(s * sy)})`}>
      {metade(-1)}{metade(1)}
      {racha > 0 && (
        <path d={RACHA} stroke={L} strokeWidth={2.6} fill="none" strokeLinejoin="round" strokeLinecap="round"
          strokeDasharray="80" strokeDashoffset={f1(80 * (1 - cl(racha / 0.6)))} />
      )}
    </g>
  );
};

/* ================================================================== ELETROCARDIOGRAMA */
const g = (x: number, w: number) => Math.exp(-((x / w) ** 2));
const onda = (d: number) => 0.14 * g(d + 0.17, 0.03) - 0.16 * g(d + 0.03, 0.012) + 1 * g(d, 0.014) - 0.32 * g(d - 0.032, 0.014) + 0.26 * g(d - 0.23, 0.05);
/** fita de ECG: a "caneta" corre da esquerda pra direita a `v` px/s desde `t0`; batidas = [tempo, força]. */
export const Ecg: React.FC<{ a: number; t0: number; x0: number; x1: number; y: number; batidas: [number, number][]; v?: number; amp?: number; cor?: string; morto?: number }> = ({
  a, t0, x0, x1, y, batidas, v = 900, amp = 150, cor = "#c8372d", morto = 0,
}) => {
  const W = x1 - x0, hx = x0 + (((a - t0) * v) % W + W) % W;
  const val = (t: number) => batidas.reduce((s, [tb, f]) => s + f * onda(t - tb), 0);
  let d = "", novo = true;
  for (let x = x0; x <= x1; x += 4) {
    const dx = x <= hx ? hx - x : hx - x + W;
    if (dx < 26 && dx > 0) { novo = true; continue; }
    const t = a - dx / v;
    if (t < t0 + 0.02) { novo = true; continue; }
    const yy = y - amp * val(t);
    d += `${novo ? "M" : "L"}${x} ${f1(yy)} `;
    novo = false;
  }
  const yh = y - amp * val(a);
  const corL = mixCor(cor, "#6f6a66", morto);
  return (
    <g>
      <path d={`M${x0 - 40} ${y - 210} L${x1 + 40} ${y - 216} L${x1 + 44} ${y + 96} L${x0 - 36} ${y + 100} Z`} fill="#fbf1ea" {...st(5)} />
      <g stroke="#e9a9a0" strokeWidth={1.4} opacity={0.6}>
        {Array.from({ length: Math.floor((W + 60) / 40) + 1 }, (_, i) => <line key={`v${i}`} x1={x0 - 30 + i * 40} y1={y - 204} x2={x0 - 30 + i * 40} y2={y + 92} />)}
        {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1={x0 - 34} y1={y - 196 + i * 40} x2={x1 + 38} y2={y - 196 + i * 40} />)}
      </g>
      <path d={d} stroke={corL} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={hx} cy={yh} r={12} fill={corL} opacity={0.35} />
      <circle cx={hx} cy={yh} r={6} fill="#fffaf0" stroke={corL} strokeWidth={3} />
    </g>
  );
};

/* ================================================================== CLOSE NO ROSTO DO FARISEU */
const ROSTO = "M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z";
const BARBA = "M-53 -302 C-52 -288 -44 -278 -31 -278 C-19 -278 -10 -284 0 -280 C10 -284 19 -278 31 -278 C44 -278 52 -288 53 -302 C61 -262 42 -206 0 -192 C-42 -206 -61 -262 -53 -302 Z";
/** close extremo (preenche a tela). abre 0..1 = olhos arregalados · torto 0..1 = sorriso torto · luz 0..1 = reflexo dourado nos olhos */
export const RostoClose: React.FC<{ a: number; abre?: number; torto?: number; luz?: number; S?: number; cy?: number }> = ({ a, abre = 1, torto = 0, luz = 1, S = 11, cy = -282 }) => {
  const sw = 0.9, pele = PELE.media, barba = "#3a2a20";
  const olho = (x: number, l: number) => {
    const rx = lerp(6.2, 7.6, abre), ry = lerp(7.8, 10.6, abre);
    const y = -298 - (l > 0 ? 0.8 * torto : 0);
    return (
      <g key={x}>
        <path d={`M${x - 10} ${y - ry - 2.4} Q${x} ${y - ry - 6} ${x + 10} ${y - ry - 2.4}`} stroke={L} strokeWidth={0.7} fill="none" strokeLinecap="round" opacity={abre} />
        <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={L} />
        <circle cx={x - 2.4} cy={y - 3.6} r={2.5} fill="#fff" />
        <g transform={`translate(${x + 2.2} ${y + 3.4})`} opacity={luz}>
          <circle r={1.7} fill="#f8d36a" />
          {Array.from({ length: 8 }, (_, i) => { const gg = (i / 8) * Math.PI * 2 + a; return <line key={i} x1={Math.cos(gg) * 2.3} y1={Math.sin(gg) * 2.3} x2={Math.cos(gg) * 3.4} y2={Math.sin(gg) * 3.4} stroke="#f8d36a" strokeWidth={0.6} strokeLinecap="round" />; })}
        </g>
        {/* pálpebra de baixo (sobe do lado do sorriso torto) */}
        {l > 0 && torto > 0 && <path d={`M${x - 8} ${y + ry + 1.4 - 2.6 * torto} Q${x} ${y + ry - 2 * torto} ${x + 8} ${y + ry + 0.6 - 2.6 * torto}`} stroke={L} strokeWidth={0.6} fill="none" strokeLinecap="round" opacity={torto} />}
      </g>
    );
  };
  return (
    <g transform={`translate(960 540) scale(${S}) translate(0 ${-cy})`}>
      {/* touca dos lados */}
      <path d="M-52 -318 C-68 -290 -74 -256 -70 -226 C-60 -220 -46 -222 -40 -232 L-36 -316 Z" fill={M.panoS} stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M40 -320 C62 -296 74 -256 76 -210 C64 -202 48 -204 40 -214 L32 -316 Z" fill="#f8f3e6" stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <path d={ROSTO} fill={pele} stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <path d={BARBA} fill={barba} stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <g opacity={0.5}><ellipse cx={-36} cy={-288} rx={7} ry={4} fill={M.rosa} /><ellipse cx={36} cy={-288 - 1.2 * torto} rx={7} ry={4} fill={M.rosa} /></g>
      {olho(-20, -1)}{olho(20, 1)}
      {/* sobrancelhas de cara fechada */}
      <path d="M-31 -318 Q-21 -316 -11 -310" stroke={barba} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <path d={`M31 ${f1(-318 - 2 * torto)} Q21 ${f1(-316 - 1.5 * torto)} 11 -310`} stroke={barba} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-287} rx={5.4} ry={4} fill={mixCor(pele, "#b8745a", 0.45)} stroke={L} strokeWidth={0.6} />
      <ellipse cx={-1.6} cy={-288.6} rx={1.6} ry={1.1} fill="#fff" opacity={0.6} />
      {/* boca: reta → sorriso torto */}
      <path d="M-8 -264 L8 -264" stroke="#f6dcbc" strokeWidth={0.8} strokeLinecap="round" opacity={1 - cl(torto * 2)} />
      <path d="M-14 -263 L4 -263 q7 -1 12 -10" stroke="#f6dcbc" strokeWidth={1.1} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={cl(torto * 2)} />
      {/* touca da frente + faixa + filactério */}
      <path d="M-58 -310 C-64 -352 -36 -374 0 -374 C36 -374 64 -352 58 -310 C40 -326 -40 -326 -58 -310 Z" fill="#f8f3e6" stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M-60 -328 C-36 -344 36 -344 60 -328 L59 -311 C36 -327 -36 -327 -59 -311 Z" fill="#30507c" stroke={L} strokeWidth={sw} strokeLinejoin="round" transform="rotate(-3 0 -322)" />
      <path d="M-13 -318 L13 -318 L12 -342 L-12 -342 Z" fill="#2b2326" stroke={L} strokeWidth={sw * 0.8} strokeLinejoin="round" />
      <path d="M-7 -336 l8 0" stroke="#f6efe0" strokeWidth={0.6} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/* ================================================================== CLARÃO */
export const Clarao: React.FC<{ k: number; x?: number; y?: number }> = ({ k, x = 960, y = 540 }) =>
  k > 0.01 ? (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#fff6d6" opacity={0.6 * k} />
      <Brilho cx={x} cy={y} rx={1100} ry={900} cor="#ffe9a6" op={k} />
    </g>
  ) : null;
