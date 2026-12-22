// Ep. 25 — peças da PARTE 6 (Agar): deserto de dia em paralaxe, fonte do caminho (Gn 16:7), Agar andando/sentada e as vistas de cima.
import React from "react";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Flores2, Morro2, Nuvem2, Palmeira2, Passaros2, Pedra2, Sol2, Tenda2, Tufos } from "../../estilo/v2/cenario2";
import { Trouxa } from "../21-anjo-da-guarda/elenco_item1";
import { Ps } from "../14-trombetas-nao-sao-o-fim/comum";
import { AGAR_PRE, Barriga } from "./kit25";

const L = M.linha;
const s_ = Math.sin;
type Pt = [number, number];
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const mod = (x: number, p: number) => ((x % p) + p) % p;

/** perfil de duna que rola (desl em px) */
export const dunaY = (x: number, y: number, amp: number, per: number, desl: number) => y + amp * s_(((x + desl) / per) * Math.PI * 2) + amp * 0.45 * s_(((x + desl) / (per * 0.47)) * Math.PI * 2 + 1.7);
const duna = (y: number, amp: number, per: number, desl: number) => `M-320 1400 ${Array.from({ length: 66 }, (_, i) => { const x = -320 + i * 40; return `L${x} ${dunaY(x, y, amp, per, desl).toFixed(1)}`; }).join(" ")} L2280 1400 Z`;
/** crista iluminada + marcas de vento de uma duna */
const Riscos: React.FC<{ y: number; amp: number; per: number; desl: number; baixo?: number; op?: number }> = ({ y, amp, per, desl, baixo = 34, op = 0.3 }) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({ length: 9 }, (_, i) => { const x = mod(i * 283 - desl, 2400) - 240, yy = dunaY(x, y, amp, per, desl) + baixo + (i % 3) * 22; return <path key={i} d={`M${x} ${yy} q50 ${-12 - (i % 2) * 5} 112 ${4 + (i % 3) * 4}`} stroke="#b9854f" strokeWidth={4} opacity={op} />; })}
  </g>
);

/** palmeira seca: tronco inclinado e folhas caídas cor de palha */
export const PalmaSeca: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={4} rx={90} ry={12} fill={L} opacity={0.14} />
    <path d="M-20 2 C-6 -90 -16 -190 26 -300 L50 -294 C16 -196 30 -90 22 2 Z" fill="#a5784d" {...J} />
    {[-40, -90, -140, -190, -240].map((yy) => <path key={yy} d={`M${-8 + (yy < -190 ? 14 : 0)} ${yy} l30 -6`} stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.5} />)}
    {[[-1, -20], [-1, 26], [1, -30], [1, 16], [-1, 62], [1, 58]].map(([l, r], i) => (
      <path key={i} d="M0 0 C36 -40 104 -30 128 46 C96 4 50 -4 0 8 Z" fill={i % 2 ? "#c9a056" : "#b98a48"} {...J} strokeWidth={4}
        transform={`translate(38 -300) scale(${l} 1) rotate(${r + 2.5 * s_(a * 2 + i)})`} />
    ))}
    <circle cx={38} cy={-298} r={13} fill="#8a5631" {...J} strokeWidth={4} />
  </g>
);
const Arbusto: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * s_(a * 2.6 + x)})`} fill="none" stroke="#8a5631" strokeWidth={5} strokeLinecap="round">
    <path d="M0 0 L-6 -40 M-3 -20 L-36 -48 M-24 -38 L-26 -62 M0 -14 L30 -46 M18 -32 L44 -34 M-6 -40 L6 -70 M-1 -52 L-20 -72 M0 0 L-34 -16 M0 0 L38 -14" />
  </g>
);
export const Lagarto: React.FC<{ x: number; y: number; s?: number; a: number; esp?: boolean }> = ({ x, y, s = 1, a, esp }) => (
  <g transform={`translate(${x} ${y}) scale(${esp ? -s : s} ${s})`}>
    <path d={`M-30 -8 C-60 -6 -72 ${4 + 4 * s_(a * 5)} -96 ${-6 + 8 * s_(a * 5)}`} fill="none" stroke={L} strokeWidth={12} strokeLinecap="round" />
    <path d={`M-30 -8 C-60 -6 -72 ${4 + 4 * s_(a * 5)} -96 ${-6 + 8 * s_(a * 5)}`} fill="none" stroke="#9ab86a" strokeWidth={5} strokeLinecap="round" />
    <path d="M-22 -4 l-10 14 M12 -4 l10 14" stroke={L} strokeWidth={7} strokeLinecap="round" />
    <path d="M-36 -10 C-24 -28 14 -26 28 -30 C44 -42 62 -30 58 -18 C52 -6 30 -8 18 -2 C-4 4 -30 2 -36 -10 Z" fill="#9ab86a" {...J} strokeWidth={4} />
    <circle cx={46} cy={-27} r={4.4} fill={L} /><circle cx={44.5} cy={-28.5} r={1.4} fill="#fff" />
  </g>
);

const SOLA = "M0 -16 C10 -16 12 -6 10 2 C9 12 6 17 0 17 C-6 17 -9 12 -10 2 C-12 -6 -10 -16 0 -16 Z";
/** pegadas em linha: de p0 (perto) a p1 (longe), encolhendo */
export const Pegadas: React.FC<{ p0: Pt; p1: Pt; n: number; s0?: number; s1?: number; curva?: number }> = ({ p0, p1, n, s0 = 1.6, s1 = 0.3, curva = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const t = i / n, k = 1 - Math.pow(1 - t, 1.5), s = s0 + (s1 - s0) * k;
      const x = p0[0] + (p1[0] - p0[0]) * k + curva * s_(k * Math.PI), y = p0[1] + (p1[1] - p0[1]) * k;
      const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0] + curva * Math.PI * Math.cos(k * Math.PI)) * 180) / Math.PI + 90;
      return <g key={i} transform={`translate(${x} ${y + (i % 2 ? 1 : -1) * 13 * s}) rotate(${ang}) scale(${s * 1.15} ${s})`}><path d={SOLA} fill="#c4935a" /><path d="M-8 6 C-6 15 6 15 8 6" fill="none" stroke="#f8e2b4" strokeWidth={3} strokeLinecap="round" /></g>;
    })}
  </g>
);

/** DESERTO DE DIA em 3 camadas de duna. `rola` = quanto a câmera andou (px); tendas = x das tendas de Abraão bem longe */
export const Deserto6: React.FC<{ a: number; rola?: number; horiz?: number; tendas?: number; palma?: number | null; sol?: Pt }> = ({ a, rola = 0, horiz = 640, tendas, palma = 1600, sol = [1520, 210] }) => (
  <g>
    <Ceu2 tipo="dia" id="p6ceu" />
    <Sol2 x={sol[0]} y={sol[1]} r={78} halo={1} />
    <g opacity={0.95}><Nuvem2 x={mod(1000 + a * 14 - rola * 0.05, 2300) - 160} y={230} s={1.15} /><Nuvem2 x={mod(300 + a * 9 - rola * 0.05, 2300) - 160} y={360} s={0.75} espelha /><Nuvem2 x={mod(1800 + a * 11, 2300) - 160} y={430} s={0.55} /></g>
    <Passaros2 pts={[[mod(700 + a * 60, 2100), 300, 1.1], [mod(760 + a * 60, 2100), 330, 0.85], [mod(640 + a * 60, 2100), 338, 0.7]]} />
    <Morro2 d={duna(horiz, 46, 1100, rola * 0.12)} cor="#f4dcb2" longe />
    {tendas !== undefined && <g transform={`translate(${tendas} ${dunaY(tendas, horiz, 46, 1100, rola * 0.12) + 16})`}><Tenda2 x={0} y={0} s={0.42} /><Tenda2 x={96} y={8} s={0.3} cor="#ead2a2" /><Tenda2 x={-88} y={6} s={0.26} />
      <path d={`M30 -84 q${8 + 4 * s_(a * 2)} -18 -2 -34 q-10 -16 4 -32`} fill="none" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" /></g>}
    <Morro2 d={duna(horiz + 110, 58, 1300, rola * 0.35 + 420)} cor="#efca8e" />
    <Riscos y={horiz + 110} amp={58} per={1300} desl={rola * 0.35 + 420} />
    {palma !== null && <PalmaSeca x={mod(palma - rola * 0.35, 2600) - 100} y={dunaY(mod(palma - rola * 0.35, 2600) - 100, horiz + 110, 58, 1300, rola * 0.35 + 420) + 46} s={0.95} a={a} />}
    <Morro2 d={duna(horiz + 280, 34, 1700, rola + 900)} cor="#f3d49a" />
    <Riscos y={horiz + 280} amp={34} per={1700} desl={rola + 900} baixo={60} op={0.28} />
  </g>
);
/** pedras, capim seco e arbustos do primeiro plano */
export const Frente6: React.FC<{ a: number; rola?: number; y?: number }> = ({ a, rola = 0, y = 1040 }) => (
  <g>
    {[120, 760, 1480, 2060].map((x, i) => { const xx = mod(x - rola * 1.25, 2500) - 200; return <g key={i}><ellipse cx={xx} cy={y + 30 + (i % 2) * 20} rx={70} ry={11} fill={L} opacity={0.14} /><Pedra2 x={xx} y={y + 28 + (i % 2) * 20} s={1.3 + 0.5 * (i % 3)} cor="#d9a86c" /></g>; })}
    <Tufos pts={[0, 1, 2, 3, 4].map((i) => [mod(330 + i * 470 - rola * 1.25, 2500) - 200, y + 4 + (i % 2) * 50, 1.7] as [number, number, number])} cor="#8a6a34" sw={4.5} />
    <Arbusto x={mod(1720 - rola * 1.25, 2500) - 200} y={y - 6} s={1.25} a={a} />
  </g>
);

export const Gota: React.FC<{ x: number; y: number; s?: number; op?: number }> = ({ x, y, s = 1, op = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -16 C8 -4 12 2 12 8 C12 16 6 20 0 20 C-6 20 -12 16 -12 8 C-12 2 -8 -4 0 -16 Z" fill="#cbe8f4" stroke={L} strokeWidth={3.4} opacity={op} />;

// ------------------------------------------------------------------ Agar
type AgarProps = Partial<Pessoa2Props> & { id: string; a: number; x: number; y: number; s: number; rot?: number; maoB?: boolean };
/** braço direito dobrado com a mão na barriga (por cima dela) */
const BRACO = "M42 -220 C76 -196 82 -138 28 -122";
const MaoBarriga: React.FC = () => <g><path d={BRACO} fill="none" stroke={L} strokeWidth={33} strokeLinecap="round" /><path d={BRACO} fill="none" stroke="#d08a5a" strokeWidth={24} strokeLinecap="round" /><path d="M36 -138 q4 8 2 17" fill="none" stroke={L} strokeWidth={3.4} strokeLinecap="round" /><ellipse cx={15} cy={-119} rx={17} ry={13} fill={PELE.escura} {...J} strokeWidth={4} /><path d="M5 -125 l-7 2 M5 -117 l-7 3" stroke={L} strokeWidth={3} strokeLinecap="round" /></g>;
/** alça da trouxa descendo do ombro esquerdo pro lado das costas */
const Alca: React.FC = () => <g fill="none" strokeLinecap="round"><path d="M-30 -240 C-44 -212 -50 -184 -56 -160" stroke={L} strokeWidth={17} /><path d="M-30 -240 C-44 -212 -50 -184 -56 -160" stroke="#8a5631" strokeWidth={10} /></g>;
/** Agar em pé: trouxa nas costas, barriga, mão direita na barriga (maoB) */
export const Agar: React.FC<AgarProps & { trouxa?: boolean }> = ({ trouxa = true, maoB = true, maoD, ...p }) => (
  <Ps {...AGAR_PRE} maoD={maoD ?? (maoB ? [56, -160] : [66, -128])} {...p}
    atras={trouxa ? <g transform="translate(-66 -150) rotate(-14) scale(1.25)"><Trouxa /></g> : undefined}
    frente={<>{trouxa && <Alca />}<Barriga />{maoB && <MaoBarriga />}</>} />
);
/** Agar sentada (pés na origem). `cai` baixa a cabeça */
export const AgarSentada: React.FC<Partial<Pessoa2Props> & { id: string; x: number; y: number; s: number; piscar?: boolean }> = ({ id, x, y, s, ...p }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="translate(-74 -30) rotate(-20) scale(1.2)"><Trouxa /></g>
    <clipPath id={`p6s${id}`}><rect x={-200} y={-600} width={400} height={516} /></clipPath>
    <g transform="translate(0 66)"><g clipPath={`url(#p6s${id})`}><Pessoa2 id={id} {...AGAR_PRE} maoE={[-42, -120]} maoD={[54, -156]} {...p} /></g></g>
    <path d="M-60 -46 C-96 -40 -118 -16 -104 0 C-70 12 70 12 104 0 C118 -16 96 -40 60 -46 Z" fill="#d08a5a" {...J} />
    <path d="M-70 -28 q26 8 44 24 M70 -28 q-26 8 -44 24 M0 -20 l0 24" fill="none" stroke={L} strokeWidth={2.8} strokeLinecap="round" opacity={0.45} />
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 100} cy={2} rx={20} ry={11} fill={PELE.escura} {...J} strokeWidth={4} />)}
    <g transform="translate(0 66)"><Barriga /><MaoBarriga /></g>
  </g>
);

// ------------------------------------------------------------------ fonte no caminho do deserto
/** origem = centro da água. `luz` 0..1 acende o brilho; `flor` 0..1 abre as flores em volta */
export const Fonte6: React.FC<{ a: number; luz?: number; flor?: number }> = ({ a, luz = 0, flor = 0 }) => (
  <g>
    <g transform="translate(-430 -20)"><Palmeira2 x={0} y={0} s={1.5} /></g>
    <g>
      {[[-270, -40, 2.4], [-180, -80, 3.2], [-70, -92, 2.2], [240, -50, 1.8]].map(([x, y, s], i) => <Pedra2 key={i} x={x} y={y} s={s} cor={i % 2 ? "#cbb493" : "#b9a080"} />)}
      <path d={`M-180 -130 C-160 -110 -168 -76 -150 ${-52 + 3 * s_(a * 9)}`} fill="none" stroke="#7fc0dc" strokeWidth={20} strokeLinecap="round" />
      <path d="M-178 -126 C-160 -108 -166 -80 -152 -58" fill="none" stroke="#e8f7fc" strokeWidth={6} strokeLinecap="round" strokeDasharray="14 18" strokeDashoffset={-a * 90} />
      <ellipse cx={0} cy={0} rx={300} ry={84} fill="#c9a36c" {...J} />
      <ellipse cx={0} cy={-4} rx={266} ry={66} fill="#7fc0dc" {...J} />
      <ellipse cx={20} cy={8} rx={200} ry={42} fill="#9bd2e6" />
      {[0, 1, 2].map((i) => { const p = (a * 0.7 + i / 3) % 1; return <ellipse key={i} cx={-140} cy={-22} rx={20 + p * 120} ry={6 + p * 30} fill="none" stroke="#e8f7fc" strokeWidth={4} opacity={1 - p} />; })}
      <path d={`M40 ${-16 + 3 * s_(a * 4)} q22 -8 44 0 M110 ${20 + 3 * s_(a * 3)} q20 -7 40 0 M-40 ${30 + 2 * s_(a * 5)} q20 -7 40 0`} stroke="#e8f7fc" strokeWidth={5} fill="none" strokeLinecap="round" />
      {luz > 0 && <><ellipse cx={0} cy={-4} rx={250} ry={60} fill="#fff6c4" opacity={0.55 * luz} filter="url(#bri2)" />
        {[[-120, -10], [30, -30], [150, 6], [-20, 24], [90, 34], [-200, 6]].map(([x, y], i) => { const k = luz * Math.max(0, s_(a * 6 + i * 1.7)); return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -26 Q3 -3 26 0 Q3 3 0 26 Q-3 3 -26 0 Q-3 -3 0 -26 Z" fill="#fffdf0" />; })}</>}
      {[[-300, 18, 1.7], [250, 46, 2], [290, -8, 1.4]].map(([x, y, s], i) => <Pedra2 key={i} x={x} y={y} s={s} cor="#cbb493" />)}
      {[-262, -240, 268, 292].map((x, i) => <g key={x} transform={`translate(${x} ${-6 + (i % 2) * 12}) rotate(${4 * s_(a * 2 + i) + (i < 2 ? -6 : 6)})`}><path d="M0 0 q-6 -60 -2 -110" stroke="#6f9a5a" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-2} cy={-106} rx={8} ry={24} fill="#a86b3c" {...J} strokeWidth={3} /></g>)}
      <Tufos pts={[[-330, 36, 1.8], [-230, 66, 1.4], [220, 82, 1.6], [330, 30, 1.8]]} cor="#5f7a45" sw={5} op={1} />
    </g>
    {flor > 0 && [[-380, 70], [-300, 100], [-200, 112], [-90, 122], [60, 124], [180, 112], [310, 90], [390, 48], [-420, 20], [420, 104]].map(([x, y], i) => {
      const k = Math.max(0, Math.min(1, flor * 1.8 - (i % 5) * 0.16)); const e = k < 1 ? k * (1 + 0.5 * s_(k * Math.PI)) : 1;
      return k > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${e * 1.7})`}><Tufos pts={[[0, 2, 0.8]]} cor="#5f7a45" sw={3} op={1} /><Flores2 pts={[[0, 0, 1]]} cor={["#e2705a", "#b98ac4", "#fffaf0"][i % 3]} /></g> : null;
    })}
  </g>
);

/** coluna de luz quente descendo em (x, y = chão), com raios e poeirinha dourada */
export const LuzCeu: React.FC<{ a: number; x: number; y: number; k: number; w?: number }> = ({ a, x, y, k, w = 420 }) => k <= 0 ? null : (
  <g>
    <path d={`M${x - w * 0.22} -300 L${x + w * 0.22} -300 L${x + w * 0.9 * k} ${y} L${x - w * 0.9 * k} ${y} Z`} fill="#fff3b4" opacity={0.5 * k} />
    {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${x + i * 30} -300 L${x + i * w * 0.42 - 26 + 18 * s_(a * 2 + i)} ${y} L${x + i * w * 0.42 + 26 + 18 * s_(a * 2 + i)} ${y} Z`} fill="#fffbe0" opacity={0.3 * k} />)}
    <ellipse cx={x} cy={y - 260} rx={w * 0.7} ry={380} fill="#fff1b8" opacity={0.6 * k} filter="url(#bri2)" />
    <ellipse cx={x} cy={y} rx={w * 0.95 * k} ry={w * 0.16} fill="#fff6c4" opacity={0.75 * k} />
    {Array.from({ length: 22 }, (_, i) => { const p = (a * (0.16 + (i % 4) * 0.04) + i * 0.137) % 1; return <circle key={i} cx={x + ((i * 97) % (w * 1.4)) - w * 0.7 + 14 * s_(a * 2 + i)} cy={y - 40 - p * 760} r={4 + (i % 3) * 3} fill="#fffdf0" stroke="#e8b44a" strokeWidth={2} opacity={k * s_(p * Math.PI)} />; })}
  </g>
);
