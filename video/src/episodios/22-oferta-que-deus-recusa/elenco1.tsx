// Ep. 22 — peças da PARTE 1 (gancho H1–H4), Estilo Mascote v2.
// Igreja22 (igreja de dia com luz dourada de vitral e poeira na luz), Altar22, Salva22 (salva de madeira que "cospe"),
// Urna22 (caixa de ofertas com fenda lateral, como máquina), BalaoPensa22, Bolso22 (bolso do paletó, local da OvelhaTerno),
// LinhasMov (linhas de movimento), VarreEnvelope (envelope gigante que limpa a tela entre planos),
// PalcoShow (palco de igreja moderna: telão, refletores, banda e plateia; as luzes acendem/apagam uma a uma).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, laPath } from "../../estilo/v2/base";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import { TERNO } from "../18-nunca-te-conheci/terno";
import { Defs3, Holofote, Microfone, OvelhaCostas, PalcoFundo } from "../18-nunca-te-conheci/elenco3";
import { EnvelopeOferta } from "./elenco1_envelope";

const L = "#3b2416";
const T_ = COR.tinta;
type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ================================================================== igreja de dia
const CORES_VIT = ["#a9c6df", "#e9c46a", "#dc8f72", "#b3cb94", "#c7b4dc"];
const Vitral: React.FC<{ x: number; top?: number; w?: number; h?: number }> = ({ x, top = 110, w = 230, h = 430 }) => {
  const r = w / 2;
  const d = `M${x - r} ${top + h} L${x - r} ${top + r} A${r} ${r} 0 0 1 ${x + r} ${top + r} L${x + r} ${top + h} Z`;
  return (
    <g>
      <path d={`M${x - r - 26} ${top + h + 20} L${x - r - 26} ${top + r} A${r + 26} ${r + 26} 0 0 1 ${x + r + 26} ${top + r} L${x + r + 26} ${top + h + 20} Z`} fill="#e6cc9c" stroke={L} strokeWidth={4} />
      <path d={d} fill="#a9c6df" stroke={L} strokeWidth={4} />
      {Array.from({ length: 4 }, (_, i) => Array.from({ length: 3 }, (_, j) => (
        <rect key={`${i}${j}`} x={x - r + j * (w / 3)} y={top + r - 30 + i * ((h - r + 30) / 4)} width={w / 3} height={(h - r + 30) / 4} fill={CORES_VIT[(i * 2 + j) % 5]} stroke={L} strokeWidth={3} opacity={0.92} />
      )))}
      <path d={`M${x - r} ${top + r} A${r} ${r} 0 0 1 ${x + r} ${top + r} Z`} fill="#e9c46a" stroke={L} strokeWidth={3} />
      <path d={`M${x} ${top + 18} L${x} ${top + r} M${x - r * 0.7} ${top + r * 0.4} L${x} ${top + r} L${x + r * 0.7} ${top + r * 0.4}`} stroke={L} strokeWidth={3} />
      <circle cx={x} cy={top + r * 0.62} r={22} fill="#dc8f72" stroke={L} strokeWidth={3} />
    </g>
  );
};

/** Interior de igreja de dia: parede quente, vitrais, lambri, piso e fachos DOURADOS na diagonal com poeira flutuando.
 *  `vit` = x dos vitrais · `luz` 0..1 força dos fachos · `frio` 0..1 esfria (depois do golpe). Cobre −400…2320 (sobra p/ câmera). */
export const Igreja22: React.FC<{ a: number; vit?: number[]; luz?: number; frio?: number; pil?: number[] }> = ({ a, vit = [560, 1700], luz = 1, frio = 0, pil = [-220, 2240] }) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1240} fill="#f3dfb8" />
    <path d="M-400 56 L2320 56" stroke="#dcc08e" strokeWidth={18} />
    {/* pilastras */}
    {pil.map((x) => (
      <g key={x}>
        <rect x={x - 46} y={40} width={92} height={620} fill="#ead2a6" stroke={L} strokeWidth={4} />
        <Fio d={`M${x - 26} 70 L${x - 26} 640`} sw={3} op={0.3} cor={L} />
      </g>
    ))}
    {vit.map((x) => <Vitral key={x} x={x} />)}
    {/* lambri */}
    <path d="M-400 640 L2320 640 L2320 830 L-400 830 Z" fill="#b98a5c" stroke={L} strokeWidth={4} />
    {Array.from({ length: 17 }, (_, i) => <rect key={i} x={-370 + i * 160} y={664} width={130} height={142} rx={8} fill="none" stroke={L} strokeWidth={3} opacity={0.4} />)}
    <path d="M-400 830 L2320 830 L2320 1400 L-400 1400 Z" fill="#d9b98c" stroke={L} strokeWidth={4} />
    <path d="M-400 900 C500 910 1300 890 2320 905" stroke="#c49d6d" strokeWidth={10} fill="none" opacity={0.6} />
    {/* fachos dourados na diagonal (de cada vitral até o chão, à esquerda) */}
    {luz > 0 && vit.map((x) => (
      <g key={`f${x}`} opacity={luz}>
        <path d={`M${x - 100} 560 L${x + 100} 560 L${x - 300} 1180 L${x - 760} 1180 Z`} fill="#ffe6a0" opacity={0.42} filter="url(#bri2)" />
        <path d={`M${x - 50} 560 L${x + 40} 560 L${x - 380} 1180 L${x - 600} 1180 Z`} fill="#fff3cf" opacity={0.36} filter="url(#bri2)" />
        <ellipse cx={x - 480} cy={1010} rx={300} ry={60} fill="#ffe9b0" opacity={0.35} filter="url(#bri2)" />
      </g>
    ))}
    {/* poeira na luz */}
    {luz > 0 && vit.map((x, j) => Array.from({ length: 10 }, (_, i) => {
      const k = ((i * 0.137 + a * (0.05 + (i % 3) * 0.02) + j * 0.31) % 1);
      const yy = 1100 - k * 560;
      const xx = x - 60 - (1100 - yy) * -0.05 - (yy - 560) * 0.72 + 70 * Math.sin(i * 2.3) + 18 * Math.sin(a * 0.9 + i);
      return <circle key={`p${j}${i}`} cx={xx} cy={yy} r={2.6 + (i % 3) * 1.4} fill="#fff8dc" opacity={0.85 * luz * Math.sin(Math.PI * k)} />;
    }))}
    {frio > 0 && <rect x={-400} y={-300} width={2720} height={1700} fill="#6c7896" opacity={0.3 * frio} style={{ mixBlendMode: "multiply" }} />}
  </g>
);

/** Altar de madeira com toalha branca e cruz dourada. Origem = meio do tampo (a salva pousa em y 0). */
export const Altar22: React.FC<{ w?: number }> = ({ w = 440 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 + 18} 0 L${w / 2 - 18} 0 L${w / 2 - 28} 320 L${-w / 2 + 28} 320 Z`} fill="#a8703f" stroke={L} strokeWidth={5} />
    <Fio d={`M${-w / 2 + 50} 60 L${-w / 2 + 56} 300 M${w / 2 - 50} 60 L${w / 2 - 56} 300`} sw={3} op={0.35} cor={L} />
    <path d={`M${-w / 2 - 8} -14 L${w / 2 + 8} -16 L${w / 2 + 12} 10 L${-w / 2 - 12} 12 Z`} fill="#fbf6ea" stroke={L} strokeWidth={5} />
    <path d="M-96 8 L96 6 L86 196 L0 230 L-86 196 Z" fill="#fbf6ea" stroke={L} strokeWidth={4.5} />
    <path d="M-86 196 L0 230 L86 196" stroke="#e0b24a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M0 54 L0 164 M-34 92 L34 92" stroke="#d9a53e" strokeWidth={12} strokeLinecap="round" />
    <path d="M0 54 L0 164 M-34 92 L34 92" stroke={L} strokeWidth={2.4} strokeLinecap="round" opacity={0.4} />
  </g>
);

/** Salva de madeira (prato de ofertas com feltro vermelho). Origem = base do pé. `ss` = [sx, sy] squash; `mola` 0..1 = linhas de "boing". */
export const Salva22: React.FC<{ ss?: Pt; mola?: number }> = ({ ss = [1, 1], mola = 0 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={6} cy={4} rx={110} ry={10} fill={L} opacity={0.18} />
    <g transform={`scale(${ss[0]} ${ss[1]})`}>
      <path d="M-46 -24 L46 -24 L56 0 L-56 0 Z" fill="#8a5129" stroke={L} strokeWidth={4.5} />
      <path d="M-126 -72 C-118 -30 -70 -20 0 -20 C70 -20 118 -30 126 -72 Z" fill="#9a5c32" stroke={L} strokeWidth={5} />
      <Fio d="M-96 -52 C-60 -38 -20 -34 20 -36 M40 -44 C70 -48 92 -56 104 -62" sw={2.6} op={0.4} cor={L} />
      <ellipse cx={0} cy={-72} rx={126} ry={30} fill="#b87a45" stroke={L} strokeWidth={5} />
      <ellipse cx={0} cy={-72} rx={102} ry={20} fill="#a8473a" stroke={L} strokeWidth={3.4} />
      <Fio d="M-70 -78 q30 -10 60 -8" sw={3} op={0.35} cor="#f0b0a0" />
    </g>
    {mola > 0.02 && (
      <g stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={mola}>
        <path d="M-70 -128 q-14 -22 -4 -44" /><path d="M0 -140 q-12 -26 0 -52" /><path d="M70 -128 q14 -22 4 -44" />
      </g>
    )}
  </g>
);

/** Caixa de ofertas que funciona "como máquina": fenda de latão no LADO ESQUERDO (x ≈ −176, y −470…−330), lâmpada em cima.
 *  Origem = chão. `mastiga` 0..1 sacode · `incha` 0..1 incha antes de cuspir · `lamp` 0..1 lâmpada acesa · `boca` 0..1 fenda abre. */
export const URNA_FENDA: Pt = [-176, -400];
export const Urna22: React.FC<{ a: number; mastiga?: number; incha?: number; lamp?: number; boca?: number }> = ({ a, mastiga = 0, incha = 0, lamp = 0, boca = 0 }) => {
  const dx = mastiga * 9 * Math.sin(a * 62), r = mastiga * 3.2 * Math.sin(a * 47 + 1);
  const sx = 1 + 0.08 * incha + 0.04 * mastiga * Math.sin(a * 38), sy = 1 + 0.06 * incha - 0.04 * mastiga * Math.sin(a * 38);
  return (
    <g strokeLinejoin="round">
      <ellipse cx={6} cy={4} rx={170} ry={14} fill={L} opacity={0.16} />
      {/* pedestal */}
      <path d="M-120 -40 L120 -40 L130 0 L-130 0 Z" fill="#7d4a26" stroke={L} strokeWidth={5} />
      <path d="M-46 -262 L46 -262 L40 -40 L-40 -40 Z" fill="#8a5129" stroke={L} strokeWidth={5} />
      <Fio d="M-20 -240 L-16 -60" sw={3} op={0.35} cor="#f0c897" />
      <g transform={`translate(${dx} 0) rotate(${r} 0 -262) translate(0 -262) scale(${sx} ${sy}) translate(0 262)`}>
        {/* caixa */}
        <path d="M-172 -560 L172 -562 L170 -262 L-170 -260 Z" fill="#b07a46" stroke={L} strokeWidth={5.5} />
        <path d="M-140 -530 L140 -532 L138 -292 L-138 -290 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.4} />
        <Fio d="M-150 -420 C-60 -414 60 -418 150 -412 M-150 -340 C-40 -346 60 -340 150 -344" sw={2.6} op={0.3} cor={L} />
        {/* tampa */}
        <path d="M-190 -588 L190 -590 L184 -558 L-184 -556 Z" fill="#8a5129" stroke={L} strokeWidth={5} />
        {/* lâmpada */}
        <path d="M-26 -590 L26 -590 L22 -604 L-22 -604 Z" fill="#7c7c84" stroke={L} strokeWidth={4} />
        {lamp > 0.05 && <ellipse cx={0} cy={-626} rx={70} ry={60} fill={Math.sin(a * 24) > 0 ? "#ffd56a" : "#ff8a6a"} opacity={0.6 * lamp} filter="url(#bri2)" />}
        <path d="M-22 -604 C-24 -640 24 -640 22 -604 Z" fill={lamp > 0.05 ? (Math.sin(a * 24) > 0 ? "#ffe28a" : "#ff9c7c") : "#d9dce4"} stroke={L} strokeWidth={4} />
        {/* placa OFERTAS */}
        <rect x={-120} y={-512} width={240} height={64} rx={10} fill="#e3b450" stroke={L} strokeWidth={4.5} />
        <text x={0} y={-466} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={L} letterSpacing={3}>OFERTAS</text>
        {/* coração entalhado */}
        <path transform="translate(0 -360) scale(1.9)" d="M0 16 C-30 -2 -27 -28 -11 -28 C-4 -28 0 -22 0 -17 C0 -22 4 -28 11 -28 C27 -28 30 -2 0 16 Z" fill="#c2513a" stroke={L} strokeWidth={2.6} />
        {/* fenda de latão no lado esquerdo */}
        <rect x={-194 - 8 * boca} y={-478 - 10 * boca} width={34 + 8 * boca} height={156 + 20 * boca} rx={14} fill="#e3b450" stroke={L} strokeWidth={4.5} />
        <rect x={-184} y={-468 - 8 * boca} width={14 + 4 * boca} height={136 + 16 * boca} rx={7} fill="#2a1b15" />
      </g>
    </g>
  );
};

/** Balão de pensamento (nuvem de lóbulos) com texto; `k` 0..1 = entrada (pop); `cauda` = ponta das bolinhas (relativa ao centro). */
export const BalaoPensa22: React.FC<{ k: number; w?: number; h?: number; cauda: Pt; linhas: [string, string][]; tam?: number; a?: number }> = ({ k, w = 460, h = 200, cauda, linhas, tam = 70, a = 0 }) => {
  if (k <= 0.01) return null;
  const nuvem = laPath(0, 0, w / 2, h / 2, 13, 21, 0.25);
  const bol = [0.82, 0.6, 0.38].map((f, i) => ({ x: cauda[0] * f, y: cauda[1] * f, r: 12 + i * 9 }));
  return (
    <g transform={`scale(${k}) rotate(${1.5 * Math.sin(a * 2.2)})`}>
      {bol.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={COR.papelClaro} stroke={T_} strokeWidth={5} opacity={c01(k * 3 - i * 0.6)} />)}
      <path d={nuvem} transform="translate(10 12)" fill={T_} opacity={0.22} />
      <path d={nuvem} fill={COR.papelClaro} stroke={T_} strokeWidth={6} />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} letterSpacing={2}>
        {linhas.map(([t, c], i) => <tspan key={i} fill={c}>{t}</tspan>)}
      </text>
    </g>
  );
};

/** Bolso do paletó da OvelhaTerno, em coordenadas LOCAIS dela (desenhar com o mesmo transform). O `dentro` fica atrás da frente do bolso. */
export const BOLSO: Pt = [52, -86];
export const Bolso22: React.FC<{ dentro?: React.ReactNode }> = ({ dentro }) => (
  <g strokeLinejoin="round">
    {dentro}
    <path d="M32 -86 L72 -88 C73 -76 72 -62 70 -50 C58 -46 44 -46 34 -50 C32 -62 31 -74 32 -86 Z" fill={TERNO.pano} />
    <path d="M31 -90 L73 -92 L73 -84 L31 -82 Z" fill={TERNO.panoS} stroke={L} strokeWidth={2.6} />
  </g>
);

/** linhas de movimento atrás de um objeto (direção contrária à velocidade) */
export const LinhasMov: React.FC<{ p: Pt; v: Pt; n?: number; comp?: number; esp?: number; op?: number; sw?: number }> = ({ p, v, n = 3, comp = 1, esp = 46, op = 1, sw = 6 }) => {
  const sp = Math.hypot(v[0], v[1]);
  if (sp < 300 || op <= 0.01) return null;
  const ux = -v[0] / sp, uy = -v[1] / sp, px = -uy, py = ux;
  const len = Math.min(220, sp * 0.09) * comp;
  return (
    <g stroke={T_} strokeWidth={sw} strokeLinecap="round" opacity={op * Math.min(1, (sp - 300) / 600)}>
      {Array.from({ length: n }, (_, i) => {
        const o = (i - (n - 1) / 2) * esp, x0 = p[0] + ux * 120 + px * o, y0 = p[1] + uy * 120 + py * o;
        const l = len * (i % 2 ? 0.7 : 1);
        return <line key={i} x1={x0} y1={y0} x2={x0 + ux * l} y2={y0 + uy * l} />;
      })}
    </g>
  );
};

/** Envelope GIGANTE que atravessa a tela (coordenadas de tela) e limpa a imagem para o próximo plano: o corte acontece em `tc`. */
export const VarreEnvelope: React.FC<{ a: number; tc: number; dur?: number; n?: number | string }> = ({ a, tc, dur = 0.34, n }) => {
  const p = (a - (tc - dur / 2)) / dur;
  if (p < 0 || p > 1) return null;
  const x = 960 + 2500 * (0.5 - p) * 1.0, y = 540 + 60 * Math.sin(p * Math.PI) - 30;
  return (
    <g>
      <g stroke={T_} strokeWidth={22} strokeLinecap="round" opacity={0.5}>
        {[-300, 0, 300].map((o) => <line key={o} x1={x + 1050} y1={y + o} x2={x + 1050 + 700} y2={y + o + 40} />)}
      </g>
      <g transform={`translate(${x} ${y})`} filter="url(#t2)"><EnvelopeOferta s={9.2} rot={-6 + 10 * p} amassa={-0.25} n={n} sombra={false} /></g>
    </g>
  );
};

// ================================================================== palco (item 4 do gancho)
/** Guitarra (origem no corpo; braço para a direita/cima) */
const Guitarra: React.FC = () => (
  <g strokeLinejoin="round" transform="rotate(-28)">
    <path d="M30 -10 L196 -14 L198 6 L30 10 Z" fill="#7a4a2b" stroke={L} strokeWidth={4} />
    <path d="M190 -20 L236 -24 L238 12 L192 14 Z" fill="#3a2a22" stroke={L} strokeWidth={4} />
    <path d="M-62 -4 C-66 -44 -28 -58 -4 -40 C14 -54 48 -46 46 -8 C50 26 22 52 -10 48 C-46 54 -62 30 -62 -4 Z" fill="#c8392b" stroke={L} strokeWidth={4.5} />
    <circle cx={2} cy={0} r={12} fill="#2a1b15" />
    <Fio d="M-30 0 L232 -6" sw={1.6} op={0.7} cor="#f4e6c6" />
  </g>
);
/** Teclado no pedestal (origem = chão no meio) */
const Teclado: React.FC<{ a: number; toca: number }> = ({ a, toca }) => (
  <g strokeLinejoin="round">
    <path d="M-80 0 L-10 -150 M80 0 L10 -150" stroke="#2a2230" strokeWidth={10} strokeLinecap="round" />
    <rect x={-150} y={-176} width={300} height={40} rx={6} fill="#2e2a35" stroke={L} strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => {
      const bate = toca > 0 && Math.sin(a * 14 + i * 2.1) > 0.7;
      return <rect key={i} x={-142 + i * 20.4} y={-170 + (bate ? 3 : 0)} width={18} height={26} rx={2} fill={bate ? "#e9dcc4" : "#fbf6ea"} stroke={L} strokeWidth={1.6} />;
    })}
  </g>
);

export type LuzesPalco = { spots: number[]; led: number; casa: number; musica: number; maos: number; corPalco?: number };
const COR_SPOT = ["#c79bf0", "#8fc0f5", "#f2d79a", "#f0a0c8"];
/** Palco de igreja moderna (1920 × 1080). spots[i] 0..1 liga cada refletor; led = telão; casa = luz geral; musica 0..1 = banda tocando;
 *  maos 0..1 = onda de mãos levantadas na plateia (da esquerda para a direita); plateia = mostrar as fileiras da frente. */
export const PalcoShow: React.FC<{ a: number; l: LuzesPalco; plateia?: boolean; frenteS?: number }> = ({ a, l, plateia = true, frenteS = 1 }) => {
  const { spots, led, casa, musica, maos } = l;
  const bob = (k: number, f = 4.2) => musica * Math.abs(Math.sin(a * f + k)) * 10;
  const varre = (i: number) => 960 + (i - 1.5) * 380 + 220 * Math.sin(a * (0.9 + i * 0.17) + i * 1.3) * musica;
  return (
    <g>
      <Defs3 />
      <PalcoFundo luz={0.15 + 0.6 * casa} />
      {/* banho roxo/azul */}
      <rect x={-100} y={-100} width={2120} height={1300} fill="#5a3a9a" opacity={0.18 + 0.12 * casa} style={{ mixBlendMode: "screen" }} />
      {/* telão */}
      <g filter="url(#t2)">
        <rect x={560} y={150} width={800} height={360} rx={14} fill="#1d1730" stroke={L} strokeWidth={6} />
        {led > 0.02 && (
          <g opacity={led}>
            <rect x={572} y={162} width={776} height={336} rx={8} fill="#4b2f86" />
            <ellipse cx={960} cy={330} rx={380} ry={170} fill="#9d73e0" opacity={0.45 + 0.15 * Math.sin(a * 3)} filter="url(#bri2)" />
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${600 + i * 90} 162 L${600 + i * 90} 498`} stroke="#6a4bb0" strokeWidth={3} opacity={0.5} />)}
            <g transform={`translate(960 330) scale(${1.15 + 0.04 * Math.sin(a * 3)})`}><EnvelopeOferta a={a} brilho={0.9} n={4} sombra={false} /></g>
          </g>
        )}
        {/* treliça com os refletores */}
        <path d="M200 96 L1720 96 M200 120 L1720 120" stroke="#3a3142" strokeWidth={8} />
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${200 + i * 52} 96 L${226 + i * 52} 120`} stroke="#3a3142" strokeWidth={4} />)}
        {[420, 760, 1160, 1500].map((x, i) => (
          <g key={x} transform={`translate(${x} 128)`}>
            <path d="M-22 -8 L22 -8 L28 38 L-28 38 Z" fill="#2e2a35" stroke={L} strokeWidth={4} />
            <ellipse cx={0} cy={38} rx={26} ry={9} fill={spots[i] > 0.05 ? COR_SPOT[i] : "#4a4452"} stroke={L} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* banda */}
      <g filter="url(#t2)">
        <g transform={`translate(600 ${846 - bob(0) * 0.6}) scale(1.12)`}>
          <Ovelha2 id="gtr" expr={musica > 0.5 ? "ri" : "feliz"} incl={musica * 8 * Math.sin(a * 4.2)} maoE={[-30 + 10 * Math.sin(a * 22) * musica, -84]} maoD={[104, -150]} objFrente={<g transform="translate(-20 -80)"><Guitarra /></g>} />
        </g>
        <g transform={`translate(1340 ${846 - bob(1.3) * 0.5}) scale(1.08)`}>
          <Ovelha2 id="tec" expr={musica > 0.5 ? "doce" : "feliz"} incl={-5 * musica * Math.sin(a * 3.1)} maoE={[-46, -96 + bob(2, 14) * 0.6]} maoD={[46, -96 + bob(3, 13) * 0.6]} />
          <g transform="translate(0 12)"><Teclado a={a} toca={musica} /></g>
        </g>
        <g transform={`translate(960 ${850 - bob(0.6) * 0.4}) scale(1.22)`}>
          <path d="M18 0 L18 -232" stroke="#2a2230" strokeWidth={6} />
          <Pessoa2 id="cant" mulher tunica="#3f9a8f" faixa={null} cabeloTipo="longo" cabelo="#5a3420" barba="nenhuma" pele={PELE.media}
            expr={musica > 0.3 ? "fala" : "sorri"} boca={musica > 0.3 ? 0.3 + 0.6 * Math.abs(Math.sin(a * 7)) : 0} incl={4 * Math.sin(a * 2) * musica}
            maoE={[-110, -300 + 10 * Math.sin(a * 3)]} maoD={[30, -236]} />
          <g transform="translate(22 -236) rotate(-38)"><Microfone luz={casa} /></g>
        </g>
      </g>
      {/* refletores (cones) */}
      {[420, 760, 1160, 1500].map((x, i) => spots[i] > 0.02 && (
        <Holofote key={x} x0={x} x1={varre(i)} y1={900} r={250} op={spots[i] * 0.62} cor={COR_SPOT[i]} />
      ))}
      {/* plateia de costas, com a onda de mãos */}
      {plateia && [0, 1].map((fila) => {
        const n = fila ? 8 : 10, y = fila ? 1010 : 930, s = (fila ? 1.25 : 1.0) * frenteS;
        return (
          <g key={fila} filter="url(#plat3)">
            {Array.from({ length: n }, (_, i) => {
              const x = (fila ? 40 : 0) + ((1920 - (fila ? 80 : 0)) * (i + 0.5)) / n + ((i * 37 + fila * 11) % 40) - 20;
              const onda = c01(maos * 1.6 - (x / 1920) * 0.6);
              const br = onda * (0.85 + 0.15 * Math.sin(a * 3 + i));
              const pul = musica * Math.abs(Math.sin(a * 4.2 + i * 0.8)) * 6;
              return (
                <g key={i} transform={`translate(${x} ${y + ((i * 53 + fila * 7) % 26) - pul}) scale(${s})`}>
                  <OvelhaCostas cor={["#efe4d2", "#e2d3bb", "#d6c3a6", "#f4ebdc", "#6e5a50", "#e8dcc6", "#cdb89a"][(i + fila * 3) % 7]} bracos={br} palma={br > 0.5 ? 0.6 + 0.4 * Math.sin(a * 5 + i) : 0} />
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={-100} y={-100} width={2120} height={1300} fill="#0c0912" opacity={0.55 * (1 - Math.max(casa, Math.max(...spots) * 0.6, led * 0.5))} />
    </g>
  );
};
