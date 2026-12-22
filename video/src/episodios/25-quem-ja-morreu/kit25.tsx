// Kit do ep. 25: cozinha da mãe (de dia), vó (só em foto/lembrança e no reencontro), mãe, cadeira vazia, mesa do café, geladeira, balão, título.
// Estilo Mascote v2: traço #3b2416, cor chapada, tudo claro.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ps } from "../14-trombetas-nao-sao-o-fim/comum";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";

const L = M.linha;
type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ elenco
/** VÓ: cabelo branco em coque, vestido verde-água florido, colar de pérolas, flor no cabelo. Sempre sorrindo, corada. */
export const VO_PRE: Partial<Pessoa2Props> = { mulher: true, tunica: "#8fc0a9", faixa: null, manto: { tipo: "xale", cor: "#fbf0d8", cor2: "#e9d6ae" }, cabeloTipo: "curto", cabelo: "#f3efe8", pele: PELE.clara };
const CoqueVo: React.FC<{ dx?: number }> = ({ dx = 0 }) => <g><circle cx={dx} cy={-370} r={31} fill="#f3efe8" {...J} strokeWidth={4} /><path d={`M${dx - 17} -380 q17 -12 34 0 M${dx - 20} -366 q20 -8 40 2`} fill="none" stroke={L} strokeWidth={2.4} opacity={0.4} /></g>;
const EnfeiteVo: React.FC<{ dx?: number }> = ({ dx = 0 }) => <g>
  {[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={38 + dx + 8 * Math.cos((g * Math.PI) / 180)} cy={-336 + 8 * Math.sin((g * Math.PI) / 180)} r={6.5} fill="#e2705a" stroke={L} strokeWidth={2.4} />)}
  <circle cx={38 + dx} cy={-336} r={5} fill="#f6d27a" stroke={L} strokeWidth={2} />
  {[-24, -16, -8, 0, 8, 16, 24].map((x) => <circle key={x} cx={x} cy={-232 + 9 * (1 - (x / 24) ** 2)} r={4.6} fill="#fffdf6" stroke={L} strokeWidth={2} />)}
</g>;
type GenteProps = Partial<Pessoa2Props> & { id: string; x: number; y: number; s?: number; a: number; olho?: Pt; esp?: boolean; rot?: number; ss?: Pt; k?: number };
export const Vo: React.FC<GenteProps> = ({ vira = 0, ...p }) => <Ps {...VO_PRE} expr="sorri" {...p} vira={vira} atras={<CoqueVo dx={vira * 5} />} frente={<EnfeiteVo dx={vira * 3} />} />;

/** MÃE: cabelo castanho comprido, vestido mostarda, avental branco com bolso de coração */
export const MAE_PRE: Partial<Pessoa2Props> = { mulher: true, tunica: "#e0a24e", faixa: null, cabeloTipo: "longo", cabelo: "#6b4329", pele: PELE.media };
const Avental: React.FC = () => <g>
  <path d="M-30 -206 L30 -206 L34 -158 C46 -110 50 -76 52 -44 C24 -34 -24 -34 -52 -44 C-50 -76 -46 -110 -34 -158 Z" fill="#fffaf0" {...J} strokeWidth={3.6} />
  <path d="M-30 -206 L-26 -238 M30 -206 L26 -238 M-34 -158 L-50 -164 M34 -158 L50 -164" stroke={L} strokeWidth={5} fill="none" />
  <path d="M-52 -44 q13 11 26 0 q13 11 26 0 q13 11 26 0 q13 11 26 0" fill="none" stroke="#e2705a" strokeWidth={4} />
  <path d="M0 -96 C-14 -112 -24 -96 -14 -84 L0 -70 L14 -84 C24 -96 14 -112 0 -96 Z" fill="#e2705a" stroke={L} strokeWidth={3} />
</g>;
/** maoE/maoD altas passam na frente do avental só se `semAvental` = false e a mão estiver fora do peito; use objD/objE para objetos */
export const Mae: React.FC<GenteProps & { semAvental?: boolean }> = ({ semAvental, ...p }) => <Ps {...MAE_PRE} {...p} frente={semAvental ? undefined : <Avental />} />;

// ------------------------------------------------------------------ foto da vó
/** porta-retrato da vó. Origem = centro. w×h da moldura; `pe` desenha o pezinho; `brilho` 0..1 reflexo que passa no vidro */
export const FotoVo: React.FC<{ id: string; w?: number; h?: number; rot?: number; s?: number; pe?: boolean; brilho?: number }> = ({ id, w = 210, h = 256, rot = 0, s = 1, pe, brilho = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {pe && <path d={`M${-w * 0.2} ${h / 2 - 6} L${-w * 0.32} ${h / 2 + 26} L${w * 0.32} ${h / 2 + 26} L${w * 0.2} ${h / 2 - 6} Z`} fill="#8b5a35" {...J} />}
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={14} fill="#b9793f" {...J} strokeWidth={5.5} />
    <rect x={-w / 2 - 9} y={-h / 2 - 9} width={w + 18} height={h + 18} rx={8} fill="#dcaa48" stroke={L} strokeWidth={3} />
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j], n) => <circle key={n} cx={i * (w / 2 + 6)} cy={j * (h / 2 + 6)} r={9} fill="#f0c768" stroke={L} strokeWidth={3} />)}
    <clipPath id={`fv${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
    <g clipPath={`url(#fv${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#dcebe4" />
      <circle cx={0} cy={-h * 0.06} r={h * 0.46} fill="#f6edd2" />
      <g transform={`translate(0 ${h / 2 + 226 * (h / 256) * 1.02}) scale(${(h / 256) * 1.22})`}>
        <CoqueVo /><Pessoa2 id={`fvp${id}`} {...VO_PRE} expr="sorri" /><EnfeiteVo />
      </g>
      {brilho > 0 && brilho < 1 && <path d={`M${-w + brilho * w * 2.4} ${-h / 2} l${w * 0.28} 0 l${-w * 0.5} ${h} l${-w * 0.28} 0 Z`} fill="#fff" opacity={0.55} />}
    </g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={L} strokeWidth={4} />
  </g>
);

// ------------------------------------------------------------------ cadeira vazia (o objeto plantado: volta no final)
/** cadeira de madeira com almofada de crochê, VISTA DE FRENTE. Pés em (0,0); altura ≈ 400. NUNCA se mexe sozinha. `laco` = fita com coração */
export const CadeiraVazia: React.FC<{ s?: number; luz?: number }> = ({ s = 1, luz = 0 }) => (
  <g transform={`scale(${s})`}>
    {luz > 0 && <ellipse cx={0} cy={-210} rx={230} ry={280} fill="#fff1b8" opacity={luz * 0.85} filter="url(#bri2)" />}
    <ellipse cx={0} cy={2} rx={122} ry={15} fill={L} opacity={0.16} />
    <path d="M-92 -160 L-98 0 L-78 0 L-72 -160 Z M92 -160 L98 0 L78 0 L72 -160 Z" fill="#a86b3c" {...J} />
    <path d="M-88 -400 Q-92 -290 -86 -176 L-64 -176 Q-68 -290 -64 -400 Z M88 -400 Q92 -290 86 -176 L64 -176 Q68 -290 64 -400 Z" fill="#b9793f" {...J} />
    <path d="M-94 -404 Q0 -446 94 -404 L88 -340 Q0 -374 -88 -340 Z" fill="#c98a4e" {...J} />
    <path d="M0 -404 C-13 -420 -27 -404 -14 -388 L0 -374 L14 -388 C27 -404 13 -420 0 -404 Z" fill="#8b5a35" stroke={L} strokeWidth={3} />
    {[-36, 0, 36].map((x) => <path key={x} d={`M${x - 8} -352 L${x - 8} -178 L${x + 8} -178 L${x + 8} -352 Z`} fill="#c98a4e" stroke={L} strokeWidth={3.4} />)}
    <path d="M-106 -186 L106 -186 L116 -150 L-116 -150 Z" fill="#b9793f" {...J} />
    <path d="M-98 -198 Q0 -226 98 -198 Q112 -180 98 -170 Q0 -160 -98 -170 Q-112 -180 -98 -198 Z" fill="#e8836a" {...J} />
    {[-66, -33, 0, 33, 66].map((x) => <circle key={x} cx={x} cy={-190 + Math.abs(x) * 0.04} r={8} fill="#fbeed4" stroke={L} strokeWidth={2.2} />)}
  </g>
);

// ------------------------------------------------------------------ coisas de mesa (origem = centro da base)
export const Xicara: React.FC<{ a: number; cor?: string; s?: number; vapor?: boolean }> = ({ a, cor = "#7fa3c4", s = 1, vapor = true }) => (
  <g transform={`scale(${s})`}>
    {vapor && [-14, 8].map((x, i) => <path key={i} d={`M${x} ${-76} q${9 * Math.sin(a * 2.4 + i)} -18 0 -34 q${-9 * Math.sin(a * 2.4 + i)} -16 0 -30`} fill="none" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.75} />)}
    <ellipse cx={0} cy={0} rx={62} ry={12} fill="#fffaf0" {...J} />
    <path d="M36 -48 Q66 -50 62 -28 Q58 -10 32 -14" fill="none" stroke={L} strokeWidth={13} /><path d="M36 -48 Q66 -50 62 -28 Q58 -10 32 -14" fill="none" stroke={cor} strokeWidth={5.5} />
    <path d="M-42 -62 L42 -62 Q42 -6 16 -4 L-16 -4 Q-42 -6 -42 -62 Z" fill={cor} {...J} /><ellipse cx={0} cy={-62} rx={42} ry={9} fill="#6b3f24" {...J} strokeWidth={4} />
    <path d="M-22 -34 q22 12 44 0" stroke="#fffaf0" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);
/** bolo de fubá com furo no meio e uma fatia tirada, no prato */
export const Bolo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={130} ry={18} fill="#fffaf0" {...J} />
    <path d="M-104 -70 Q-104 -108 0 -108 Q104 -108 104 -70 L98 -8 Q0 12 -98 -8 Z" fill="#edb84c" {...J} />
    <path d="M-104 -70 Q-104 -108 0 -108 Q104 -108 104 -70 Q104 -46 84 -56 Q66 -38 46 -52 Q22 -34 0 -50 Q-24 -34 -46 -52 Q-68 -38 -84 -56 Q-104 -46 -104 -70 Z" fill="#fff4d6" {...J} />
    <ellipse cx={0} cy={-84} rx={28} ry={9} fill="#b9793f" {...J} strokeWidth={3.6} />
  </g>
);
export const Garrafa25: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M38 -150 Q84 -140 78 -86 Q72 -58 38 -62" fill="none" stroke={L} strokeWidth={17} /><path d="M38 -150 Q84 -140 78 -86 Q72 -58 38 -62" fill="none" stroke="#c2513a" strokeWidth={8} />
    <path d="M-42 -168 L42 -168 L46 0 L-46 0 Z" fill="#d8604a" {...J} /><path d="M-36 -168 L-28 -206 L28 -206 L36 -168 Z" fill="#fffaf0" {...J} /><path d="M-44 -96 L44 -96" stroke="#fbeed4" strokeWidth={12} />
    <path d="M-28 -150 L-28 -112" stroke="#f3a48f" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** mesa comprida em primeiro plano, toalha xadrez. y0 = tampo; vai até o pé da tela */
export const Mesa: React.FC<{ x0: number; x1: number; y0: number; alt?: number; cor?: string }> = ({ x0, x1, y0, alt = 150, cor = "#d8604a" }) => {
  const n = Math.round((x1 - x0) / 62), dx = (x1 - x0) / n;
  return (
    <g>
      <path d={`M${x0 + 34} ${y0 + 24} L${x0 + 30} 1300 L${x0 + 66} 1300 L${x0 + 76} ${y0 + 24} Z M${x1 - 34} ${y0 + 24} L${x1 - 30} 1300 L${x1 - 66} 1300 L${x1 - 76} ${y0 + 24} Z`} fill="#a86b3c" {...J} />
      <clipPath id={`mt${Math.round(x0)}${Math.round(y0)}`}><path d={`M${x0} ${y0 + 18} L${x1} ${y0 + 18} L${x1} ${y0 + alt} ${Array.from({ length: n }, (_, i) => `Q${x1 - dx * (i + 0.5)} ${y0 + alt + 26} ${x1 - dx * (i + 1)} ${y0 + alt}`).join(" ")} Z`} /></clipPath>
      <g clipPath={`url(#mt${Math.round(x0)}${Math.round(y0)})`}>
        <rect x={x0} y={y0} width={x1 - x0} height={alt + 60} fill="#fffaf0" />
        {Array.from({ length: Math.ceil(n / 2) }, (_, i) => <rect key={i} x={x0 + i * dx * 2} y={y0} width={dx} height={alt + 60} fill={cor} opacity={0.42} />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x={x0} y={y0 + 18 + i * 62} width={x1 - x0} height={31} fill={cor} opacity={0.42} />)}
      </g>
      <path d={`M${x0} ${y0 + 18} L${x1} ${y0 + 18} L${x1} ${y0 + alt} ${Array.from({ length: n }, (_, i) => `Q${x1 - dx * (i + 0.5)} ${y0 + alt + 26} ${x1 - dx * (i + 1)} ${y0 + alt}`).join(" ")} Z`} fill="none" {...J} strokeWidth={5} />
      <path d={`M${x0 - 6} ${y0 + 22} L${x0 + 50} ${y0 - 16} L${x1 - 50} ${y0 - 16} L${x1 + 6} ${y0 + 22} Z`} fill="#fbe9d8" {...J} strokeWidth={5} />
    </g>
  );
};

/** geladeira antiga azul, pés em (0,0), altura ≈ 640. abre 0..1 abre a porta de baixo (luz + comida dentro) */
export const Geladeira: React.FC<{ s?: number; abre?: number; a?: number }> = ({ s = 1, abre = 0, a = 0 }) => {
  const sx = 1 - 1.5 * c01(abre);
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={2} rx={170} ry={16} fill={L} opacity={0.16} />
      <path d="M-150 -600 Q-150 -640 -110 -640 L110 -640 Q150 -640 150 -600 L150 -14 L-150 -14 Z" fill="#8fbfc9" {...J} strokeWidth={5.5} /><path d="M-120 -14 L-120 0 M120 -14 L120 0" stroke={L} strokeWidth={16} />
      <path d="M-150 -452 L150 -452" stroke={L} strokeWidth={5} />
      <path d="M-126 -560 L-126 -492" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" /><path d="M-126 -560 L-126 -492" stroke={L} strokeWidth={18} strokeLinecap="round" opacity={0.001} />
      {abre > 0.02 && <g>
        <rect x={-134} y={-436} width={268} height={406} fill="#fff8dc" stroke={L} strokeWidth={4} />
        <path d="M-134 -300 L134 -300 M-134 -164 L134 -164" stroke="#8fbfc9" strokeWidth={8} />
        <g transform="translate(-60 -304) scale(0.55)"><Bolo /></g><path d="M46 -304 L46 -380 L62 -396 L84 -396 L100 -380 L100 -304 Z" fill="#fffaf0" {...J} strokeWidth={4} /><path d="M46 -350 L100 -350" stroke="#7fa3c4" strokeWidth={14} />
        <g transform="translate(-10 -168)"><path d="M-96 0 Q-90 -62 0 -62 Q90 -62 96 0 Z" fill="#c98a4e" {...J} strokeWidth={4} /><path d="M-70 -44 Q0 -88 70 -44" fill="#8b5a35" {...J} strokeWidth={4} /><circle cx={0} cy={-76} r={12} fill="#e2453a" stroke={L} strokeWidth={3} /></g>
        {[-84, -34, 16, 66].map((x, i) => <circle key={i} cx={x + 10} cy={-58} r={26} fill={["#e2705a", "#9ab86a", "#e8a24a", "#e2705a"][i]} {...J} strokeWidth={4} />)}
      </g>}
      <g transform={`translate(150 0) scale(${sx} 1) translate(-150 0)`}>
        <path d="M-150 -448 L150 -448 L150 -18 L-150 -18 Z" fill={sx < 0 ? "#dbeef0" : "#9fcdd6"} {...J} strokeWidth={5} />
        {sx > 0 && <><path d="M-122 -410 L-122 -300" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d="M-122 -410 L-122 -300" stroke="#fffaf0" strokeWidth={11} strokeLinecap="round" />
          <circle cx={20} cy={-380} r={14} fill="#e2705a" stroke={L} strokeWidth={3} /><path d="M52 -300 L118 -304 L122 -226 L56 -222 Z" fill="#fff3b0" stroke={L} strokeWidth={3} /><path d="M66 -284 L106 -286 M66 -266 L108 -268 M66 -248 L96 -250" stroke={L} strokeWidth={3} opacity={0.6} /></>}
      </g>
      {/* pinguim */}
      <g transform={`translate(70 -640) rotate(${1.2 * Math.sin(a * 1.6)})`}><path d="M-26 0 Q-34 -76 0 -80 Q34 -76 26 0 Z" fill="#3f4a63" {...J} strokeWidth={4} /><path d="M-14 0 Q-20 -50 0 -52 Q20 -50 14 0 Z" fill="#fffaf0" /><circle cx={-8} cy={-58} r={3.4} fill="#fffaf0" /><circle cx={8} cy={-58} r={3.4} fill="#fffaf0" /><path d="M-7 -50 L7 -50 L0 -41 Z" fill="#f0a43a" stroke={L} strokeWidth={2} /></g>
    </g>
  );
};

// ------------------------------------------------------------------ cozinha
/** COZINHA DA MÃE, de manhã. Chão a partir de y = 800. `cadeira` = cadeira vazia encostada na parede do fundo (x=1010).
 * `retrato` = foto da vó na parede; `gel` = geladeira à direita; `vento` 0..1 sopra a cortina para dentro. */
export const Cozinha: React.FC<{ a: number; cadeira?: boolean; retrato?: boolean; gel?: boolean; vento?: number; luz?: number }> = ({ a, cadeira = false, retrato = true, gel = true, vento = 0, luz = 0 }) => {
  const b = Math.sin(a * 1.2) * 6 + vento * (70 + 34 * Math.sin(a * 13));
  return (
    <g>
      <rect x={-300} y={-300} width={2520} height={1110} fill="#fbe8bf" />
      {/* azulejos */}
      <rect x={-300} y={560} width={2520} height={240} fill="#fdf6e4" />
      {Array.from({ length: 42 }, (_, i) => <g key={i} transform={`translate(${-270 + i * 60} 0)`}>
        {[590, 650, 710, 770].map((y, j) => ((i + j) % 2 ? <path key={j} d={`M0 ${y - 20} L20 ${y} L0 ${y + 20} L-20 ${y} Z`} fill="#8fbfc9" opacity={0.75} /> : <circle key={j} cx={0} cy={y} r={6} fill="#e8a24a" opacity={0.7} />))}</g>)}
      <path d="M-300 560 L2220 560" stroke={L} strokeWidth={5} /><path d="M-300 548 L2220 548" stroke="#d8604a" strokeWidth={12} opacity={0.75} />
      {/* chão xadrez */}
      <rect x={-300} y={800} width={2520} height={520} fill="#e9c795" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 15 }, (_, i) => { const h0 = [0, 60, 140, 250, 400], y0 = 800 + h0[r], y1 = 800 + h0[r + 1], f = (x: number, y: number) => 960 + (x - 960) * (1 + (y - 800) * 0.0011); if ((i + r) % 2) return null; const x0 = -500 + i * 200; return <path key={`${r}${i}`} d={`M${f(x0, y0)} ${y0} L${f(x0 + 200, y0)} ${y0} L${f(x0 + 200, y1)} ${y1} L${f(x0, y1)} ${y1} Z`} fill="#d59d66" opacity={0.6} />; }))}
      <path d="M-300 800 L2220 800" stroke={L} strokeWidth={5} />
      {/* janela com manhã lá fora */}
      <g filter="url(#t2)">
        <clipPath id="jan25"><rect x={150} y={130} width={420} height={370} /></clipPath>
        <g clipPath="url(#jan25)"><rect x={150} y={130} width={420} height={370} fill="#a9d6ea" /><circle cx={480} cy={215} r={46} fill="#fbe2a0" stroke={L} strokeWidth={4} />
          <ellipse cx={270 + ((a * 9) % 340)} cy={240} rx={70} ry={24} fill="#fffaf0" /><ellipse cx={230 + ((a * 9) % 340)} cy={252} rx={44} ry={18} fill="#fffaf0" />
          <path d="M120 430 Q260 330 400 410 T640 390 L640 540 L120 540 Z" fill="#a9c77f" stroke={L} strokeWidth={4} /><path d="M120 470 Q300 420 640 470 L640 540 L120 540 Z" fill="#8fb36a" stroke={L} strokeWidth={4} /></g>
        <rect x={150} y={130} width={420} height={370} fill="none" stroke={L} strokeWidth={20} /><rect x={150} y={130} width={420} height={370} fill="none" stroke="#fffaf0" strokeWidth={11} /><path d="M360 130 L360 500" stroke={L} strokeWidth={15} /><path d="M360 130 L360 500" stroke="#fffaf0" strokeWidth={7} />
        <rect x={124} y={500} width={472} height={24} fill="#c98a4e" {...J} />
        {[210, 300, 500].map((x, i) => <g key={i} transform={`translate(${x} 500)`}><path d="M-26 -44 L26 -44 L20 0 L-20 0 Z" fill="#c46a3a" {...J} strokeWidth={4} />{[-14, 0, 14].map((d, j) => <path key={j} d={`M0 -44 q${d} -26 ${d * 1.6 + 2 * Math.sin(a * 1.7 + j + i)} -${46 + j * 6}`} stroke="#6f9a5a" strokeWidth={8} fill="none" strokeLinecap="round" />)}{i !== 1 && <circle cx={0} cy={-96} r={11} fill="#e2705a" stroke={L} strokeWidth={3} />}</g>)}
        <path d={`M112 104 L262 104 Q${232 + b} 250 ${190 + b * 1.5} 420 L${120 + b * 1.2} 430 Q104 260 112 104 Z`} fill="#f7f0dc" {...J} strokeWidth={4} /><path d={`M608 104 L458 104 Q${488 + b} 250 ${530 + b * 0.8} 420 L${602 + b * 0.8} 430 Q616 260 608 104 Z`} fill="#f7f0dc" {...J} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={150 + i * 26 + b * 0.5} cy={170 + i * 52} r={8} fill="#e2705a" opacity={0.8} /><circle cx={570 - i * 22 + b * 0.4} cy={170 + i * 52} r={8} fill="#e2705a" opacity={0.8} /></g>)}
        <rect x={90} y={86} width={540} height={22} rx={10} fill="#8b5a35" {...J} strokeWidth={4} />
      </g>
      {/* retrato da vó na parede */}
      {retrato && <g filter="url(#t2)" transform="translate(860 280)"><path d="M0 -186 L-50 -130 M0 -186 L50 -130" stroke={L} strokeWidth={3} /><circle cx={0} cy={-188} r={6} fill={L} /><FotoVo id="parede" w={170} h={206} /></g>}
      {/* prateleira com potes */}
      <g filter="url(#t2)">
        <path d="M1090 330 L1500 330 L1500 350 L1090 350 Z" fill="#b9793f" {...J} strokeWidth={4} /><path d="M1130 350 L1130 384 L1160 350 M1460 350 L1460 384 L1430 350" fill="none" stroke={L} strokeWidth={5} />
        {[["#e8a24a", "CAFÉ"], ["#fffaf0", "AÇÚCAR"], ["#9ab86a", "ARROZ"], ["#e2705a", "FEIJÃO"]].map(([c, t], i) => <g key={i} transform={`translate(${1142 + i * 98} 330)`}><path d="M-38 -84 L38 -84 L40 0 L-40 0 Z" fill={c} {...J} strokeWidth={4} /><rect x={-42} y={-102} width={84} height={20} rx={6} fill="#8b5a35" {...J} strokeWidth={4} /><rect x={-34} y={-58} width={68} height={28} fill="#fffaf0" stroke={L} strokeWidth={2.4} /><text x={0} y={-37} fontFamily={FONTE.titulo} fontSize={18} fill={L} textAnchor="middle">{t}</text></g>)}
      </g>
      {/* bancada com filtro de barro */}
      <g filter="url(#t2)">
        <path d="M1110 640 L1490 640 L1490 802 L1110 802 Z" fill="#c98a4e" {...J} /><path d="M1096 616 L1504 616 L1504 642 L1096 642 Z" fill="#f1e2c0" {...J} /><path d="M1300 642 L1300 802" stroke={L} strokeWidth={4} /><circle cx={1280} cy={716} r={8} fill="#f0c768" stroke={L} strokeWidth={3} /><circle cx={1320} cy={716} r={8} fill="#f0c768" stroke={L} strokeWidth={3} />
        <g transform="translate(1200 616)"><path d="M-46 0 L-52 -78 L52 -78 L46 0 Z" fill="#c46a3a" {...J} /><path d="M-52 -82 L-56 -156 L56 -156 L52 -82 Z" fill="#d07a48" {...J} /><path d="M-58 -156 Q0 -186 58 -156 Z" fill="#c46a3a" {...J} /><circle cx={0} cy={-176} r={9} fill="#c46a3a" stroke={L} strokeWidth={3} /><path d="M0 -26 l0 14 M-10 -28 L16 -28" stroke={L} strokeWidth={8} /></g>
        <g transform="translate(1390 616)"><path d="M-54 -58 L54 -58 L44 0 L-44 0 Z" fill="#b8c4c8" {...J} /><path d="M-74 -44 L-54 -44 M54 -44 L74 -44" stroke={L} strokeWidth={9} /><path d="M-58 -62 Q0 -86 58 -62 Z" fill="#d3dcde" {...J} /><circle cx={0} cy={-80} r={8} fill={L} />{[0, 1].map((i) => { const p = (a * 0.6 + i * 0.5) % 1; return <circle key={i} cx={-14 + i * 28 + 8 * Math.sin(a * 3 + i)} cy={-92 - p * 74} r={8 + p * 12} fill="#fffaf0" opacity={0.6 * (1 - p)} />; })}</g>
      </g>
      {gel && <g filter="url(#t2)" transform="translate(1690 812)"><Geladeira a={a} s={0.98} /></g>}
      {cadeira && <g filter="url(#t2)" transform="translate(860 880)"><CadeiraVazia s={0.92} /></g>}
      {/* faixa de sol entrando pela janela */}
      <path d="M170 500 L560 500 L1080 1300 L420 1300 Z" fill="#fff3c0" opacity={0.28 + 0.03 * Math.sin(a * 0.9)} />
      {luz > 0 && <rect x={-300} y={-300} width={2520} height={1600} fill="#fff4cc" opacity={luz * 0.55} />}
    </g>
  );
};

// ------------------------------------------------------------------ balão, título, livro
/** balão de fala com até 3 linhas (*destaque* em vermelho). (x,y) = centro; ponta = para onde aponta o rabicho; s = escala de entrada */
export const Balao: React.FC<{ x: number; y: number; w: number; h: number; txt: string[]; tam?: number; ponta: Pt; s?: number; rot?: number; cor?: string; fundo?: string }> = ({ x, y, w, h, txt, tam = 70, ponta, s = 1, rot = 0, cor = COR.tinta, fundo = "#fffdf6" }) => {
  if (s <= 0) return null;
  const px = ponta[0] - x, py = ponta[1] - y, g = Math.atan2(py, px), bx = Math.cos(g) * w * 0.34, by = Math.sin(g) * h * 0.34, nx = -Math.sin(g) * 34, ny = Math.cos(g) * 34;
  const corpo = `M${-w / 2 + 46} ${-h / 2} L${w / 2 - 46} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 46} L${w / 2} ${h / 2 - 46} Q${w / 2} ${h / 2} ${w / 2 - 46} ${h / 2} L${-w / 2 + 46} ${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 46} L${-w / 2} ${-h / 2 + 46} Q${-w / 2} ${-h / 2} ${-w / 2 + 46} ${-h / 2} Z`;
  const rab = `M${bx + nx} ${by + ny} Q${(bx + px) / 2 + nx * 0.7} ${(by + py) / 2 + ny * 0.7} ${px} ${py} Q${(bx + px) / 2 - nx * 0.3} ${(by + py) / 2 - ny * 0.3} ${bx - nx} ${by - ny} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#tinta)">
      <path d={rab} fill={fundo} stroke={COR.tinta} strokeWidth={12} strokeLinejoin="round" /><path d={corpo} fill={fundo} stroke={COR.tinta} strokeWidth={12} strokeLinejoin="round" /><path d={corpo} fill={fundo} /><path d={rab} fill={fundo} />
      {txt.map((t, i) => <TextoDestaque key={i} txt={t} x={0} y={(i - (txt.length - 1) / 2) * tam * 1.08 + tam * 0.36} tam={tam} cor={cor} />)}
    </g>
  );
};
/** placa de título grande (papel com borda dupla). linhas: [texto com *destaque*, tamanho][] ; (x,y) = centro */
export const Placa: React.FC<{ x: number; y: number; w: number; linhas: [string, number][]; rot?: number; s?: number; fundo?: string }> = ({ x, y, w, linhas, rot = -1.5, s = 1, fundo = COR.papelClaro }) => {
  if (s <= 0) return null;
  const h = linhas.reduce((z, [, t]) => z + t * 0.98, 0) + 56; let yy = -h / 2 + 22;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#tinta)">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2 - 6} ${-h / 2 - 8} L${w / 2} ${h / 2} L${-w / 2 + 6} ${h / 2 + 8} Z`} fill={fundo} stroke={COR.tinta} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 18} ${-h / 2 + 16} L${w / 2 - 24} ${-h / 2 + 10} L${w / 2 - 18} ${h / 2 - 16} L${-w / 2 + 24} ${h / 2 - 10} Z`} fill="none" stroke={COR.tinta} strokeWidth={3} opacity={0.45} />
      {linhas.map(([t, tam], i) => { yy += tam * 0.98; return <TextoDestaque key={i} txt={t} x={0} y={yy - tam * 0.12} tam={tam} />; })}
    </g>
  );
};

// ------------------------------------------------------------------ gente da Bíblia deste episódio
/** AGAR: véu azul, pele escura (igual ao app). `Barriga` = gravidez (passar em frente={<Barriga/>}) */
export const AGAR_PRE: Partial<Pessoa2Props> = { mulher: true, tunica: "#d08a5a", faixa: null, cabeca: "veu", cabecaCor: "#6f9fb5", cabecaCor2: "#557f94", cabelo: "#241713", pele: PELE.escura };
export const Barriga: React.FC<{ cor?: string }> = ({ cor = "#d08a5a" }) => <g><path d="M-50 -150 C-62 -96 -40 -66 2 -66 C44 -66 62 -96 50 -150 Z" fill={cor} /><path d="M-52 -140 C-60 -94 -40 -66 2 -66 C44 -66 60 -94 52 -140" fill="none" stroke={L} strokeWidth={3.6} strokeLinecap="round" /></g>;
/** JOSÉ no Egito: gola de ouro. */
export const JOSE_PRE: Partial<Pessoa2Props> = { tunica: "#fffaf0", faixa: "#edbd4f", cabeloTipo: "curto", cabelo: "#241713", barba: "nenhuma", pele: PELE.morena };
export const GolaOuro: React.FC = () => <g><path d="M-44 -242 Q0 -206 44 -242 L58 -218 Q0 -164 -58 -218 Z" fill="#edbd4f" stroke={L} strokeWidth={4} strokeLinejoin="round" /><path d="M-50 -230 Q0 -188 50 -230" fill="none" stroke="#4b9aa6" strokeWidth={7} /><path d="M-51 -326 Q0 -346 51 -326 L52 -312 Q0 -332 -52 -312 Z" fill="#edbd4f" stroke={L} strokeWidth={3.6} /></g>;
/** JACÓ velho */
export const JACO_PRE: Partial<Pessoa2Props> = { tunica: "#a9b98c", faixa: "#8a5631", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeca: "turbante", cabecaCor: "#6f9cc0", barba: "longa", barbaCor: "#f1ece2", cabelo: "#f1ece2", pele: PELE.media };
/** cartão de papel com cena dentro (recortada). (x,y) = canto; k = entrada 0..1 */
export const Quadrinho: React.FC<{ id: string; x: number; y: number; w: number; h: number; k?: number; rot?: number; fundo?: string; children: React.ReactNode }> = ({ id, x, y, w, h, k = 1, rot = 0, fundo = "#f6dba0", children }) => k <= 0 ? null : (
  <g transform={`translate(${x + w / 2} ${y + h / 2}) rotate(${rot}) scale(${k}) translate(${-w / 2} ${-h / 2})`}>
    <rect x={-12} y={-12} width={w + 24} height={h + 24} fill="#fffaf0" stroke={L} strokeWidth={6} />
    <clipPath id={`qd${id}`}><rect width={w} height={h} /></clipPath><g clipPath={`url(#qd${id})`}><rect width={w} height={h} fill={fundo} />{children}</g><rect width={w} height={h} fill="none" stroke={L} strokeWidth={5} />
  </g>
);
