// Peças da PARTE 5 do ep. 22 (item 4 "A MAIS BONITA"), Estilo Mascote v2.
// Palco de igreja moderna (luzes roxas/azuis, banda em contraluz, plateia de ovelhas de costas), plateia de frente,
// luminária que vira tocha, templo de Isaías em festa (pilares, tochas, altar com fumaça, gente de mãos erguidas, tamborim),
// facho de luz do céu que fecha como cortina, rua cinza da semana com calendário, viúva e órfão, bolso com punho fechado,
// mãos grandes (aberta / punho) e borracha para a tela dividida.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, laPath } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { Pessoa2Props, PELE } from "../../estilo/v2/pessoa2";
import { Nuvem2 } from "../../estilo/v2/cenario2";

const L = M.linha;
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const st = { stroke: L, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;

// ================================================================== elenco (presets)
/** sacerdote do templo: túnica de linho, faixa azul, turbante branco */
export const SACERDOTE5: Pre = { tunica: "#f6f1e4", faixa: "#4f7397", cabeca: "turbante", cabecaCor: "#fffaf0", barba: "cheia", barbaCor: "#5a3923", cabelo: "#5a3923", pele: PELE.media };
/** moça do tamborim */
export const MOCA5: Pre = { mulher: true, tunica: "#e58a5a", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#c2513a", cabelo: "#4a2f1e", pele: PELE.morena };
/** povo em festa (túnicas variadas) */
export const POVO5: Pre[] = [
  { tunica: "#8fb0a6", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.morena },
  { mulher: true, tunica: "#9d82b5", faixa: "#f0c768", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#7d5f96", cabelo: "#3f2718", pele: PELE.clara },
  { tunica: "#d9bd8a", faixa: "#8a5631", cabeca: "touca", cabecaCor: "#efe2c4", barba: "cheia", cabelo: "#5a3923", pele: PELE.media },
  { mulher: true, tunica: "#7fa3c4", faixa: "#8a5631", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#5f86ad", cabelo: "#4a2f1e", pele: PELE.morena },
  { tunica: "#c96a52", faixa: "#775638", cabeloTipo: "cacheado", cabelo: "#2f2119", barba: "curta", pele: PELE.escura },
  { tunica: "#a7b886", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#e6d4ae", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.morena },
];
/** viúva: velhinha de xale, cabelo branco, cores apagadas */
export const VIUVA5: Pre = { mulher: true, tunica: "#8f8a94", faixa: "#6b6470", cabeca: "veu", cabecaCor: "#d9d4cc", cabecaCor2: "#7d7686", cabelo: "#ece8e0", manto: { tipo: "xale", cor: "#a593b2" }, pele: PELE.media };
/** órfão: criança de túnica remendada (usar com escala 0,7) */
export const ORFAO5: Pre = { tunica: "#b9a98c", faixa: "#6b4329", cabeloTipo: "cacheado", cabelo: "#3f2718", barba: "nenhuma", pele: PELE.morena };

/** remendo na túnica do órfão (coordenadas locais da Pessoa2) */
export const Remendo: React.FC = () => (
  <g>
    <path d="M-30 -110 L-6 -112 L-5 -88 L-30 -86 Z" fill="#d8c49a" stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-27 -108 l4 4 M-12 -109 l4 4 M-27 -92 l4 4 M-12 -92 l4 4" stroke={L} strokeWidth={2} opacity={0.6} />
    <path d="M16 -60 L36 -62 L38 -42 L18 -40 Z" fill="#a8977a" stroke={L} strokeWidth={3} strokeLinejoin="round" />
  </g>
);
/** tigela vazia (na mão do órfão; origem = mão) */
export const Tigela: React.FC = () => (
  <g transform="translate(4 -4)">
    <path d="M-30 -6 C-28 22 28 22 30 -6 Z" fill="#c98a5a" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-30 -6 L30 -6" stroke={L} strokeWidth={3.6} />
    <path d="M-18 4 q8 6 18 4" stroke="#8a5631" strokeWidth={2.4} fill="none" opacity={0.6} />
  </g>
);
/** bengala da viúva (origem = mão) */
export const Bengala5: React.FC = () => (
  <g>
    <path d="M0 0 L8 146" stroke={L} strokeWidth={12} strokeLinecap="round" />
    <path d="M0 0 L8 146" stroke="#a37450" strokeWidth={6} strokeLinecap="round" />
    <path d="M0 0 q-6 -22 -26 -18" stroke={L} strokeWidth={12} strokeLinecap="round" fill="none" />
    <path d="M0 0 q-6 -22 -26 -18" stroke="#a37450" strokeWidth={6} strokeLinecap="round" fill="none" />
  </g>
);
/** bolso do terno escondendo o casco (vai no objD da ovelha de terno, origem = mão) */
export const BolsoTerno: React.FC<{ aperta?: number }> = ({ aperta = 0 }) => (
  <g transform="translate(-2 6)">
    <path d={`M-22 -12 C-24 ${8 + aperta * 3} -20 ${22 - aperta * 2} 0 ${24 - aperta * 2} C20 ${22 - aperta * 2} 24 ${8 + aperta * 3} 22 -12 Z`} fill="#2f3f63" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-24 -16 L24 -16 L22 -4 L-22 -4 Z" fill="#24304d" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-10 6 q4 -3 8 0 q4 -3 8 0" stroke="#9fb0d6" strokeWidth={2} fill="none" opacity={0.5 + aperta * 0.4} />
  </g>
);
/** tamborim (origem = mão) */
export const Tamborim: React.FC<{ a: number; chacoalha?: number }> = ({ a, chacoalha = 0 }) => {
  const r = 6 * chacoalha * Math.sin(a * 46);
  return (
    <g transform={`rotate(${-20 + r}) translate(0 -30)`}>
      <ellipse rx={46} ry={44} fill="#f6e7c3" stroke={L} strokeWidth={9} />
      <ellipse rx={46} ry={44} fill="none" stroke="#d9a55a" strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => { const g = (i / 6) * Math.PI * 2 + 0.3; return <ellipse key={i} cx={Math.cos(g) * 47} cy={Math.sin(g) * 45} rx={9} ry={5} transform={`rotate(${(g * 180) / Math.PI + 90} ${Math.cos(g) * 47} ${Math.sin(g) * 45})`} fill="#edbd4f" stroke={L} strokeWidth={2.4} />; })}
      <path d="M-50 40 C-40 70 -20 90 -6 96 M-40 44 C-28 74 -18 84 -12 90" stroke="#c2513a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />
      {chacoalha > 0.2 && <path d="M58 -40 l16 -10 M64 -6 l20 0 M58 28 l16 10" stroke={L} strokeWidth={4} strokeLinecap="round" opacity={chacoalha} />}
    </g>
  );
};
/** ramo de palmeira (origem = mão, aponta pra cima) */
export const Ramo: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <path d="M0 10 L0 -150" stroke={L} strokeWidth={8} strokeLinecap="round" />
    <path d="M0 10 L0 -150" stroke="#7f9c6c" strokeWidth={3.4} strokeLinecap="round" />
    {Array.from({ length: 7 }, (_, i) => { const y = -40 - i * 17; const l = 44 - i * 4; return <g key={i}>{[-1, 1].map((s) => <path key={s} d={`M0 ${y} q${s * l * 0.5} ${-10} ${s * l} ${12 - i}`} stroke="#6f9a5c" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>; })}
  </g>
);

// ================================================================== PALCO (igreja moderna)
const ROXO = ["#a77bff", "#5aa7ff", "#d67bff", "#7bc8ff"];
/** feixes de luz de palco (cones que balançam), desenhados em tela com mistura "screen" */
export const Feixes: React.FC<{ a: number; xs: number[]; y0?: number; comp?: number; larg?: number; k?: number; base?: number; amp?: number; vel?: number; encolhe?: number }> = ({
  a, xs, y0 = 110, comp = 1150, larg = 300, k = 1, base = 0, amp = 22, vel = 1.25, encolhe = 0,
}) => {
  if (k <= 0.01) return null;
  const C = comp * (1 - encolhe);
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={k}>
      <g filter="url(#bri2)">
        {xs.map((x, i) => {
          const ang = ((base + (i % 2 ? -1 : 1) * amp * Math.sin(a * vel + i * 1.3) + (x < 960 ? 8 : -8)) * Math.PI) / 180;
          const ex = x + Math.sin(ang) * C, ey = y0 + Math.cos(ang) * C;
          const nx = Math.cos(ang) * larg * 0.5 * (1 - encolhe), ny = -Math.sin(ang) * larg * 0.5 * (1 - encolhe);
          return <path key={i} d={`M${x - 14} ${y0} L${x + 14} ${y0} L${ex + nx} ${ey + ny} L${ex - nx} ${ey - ny} Z`} fill={ROXO[i % 4]} opacity={0.34} />;
        })}
      </g>
    </g>
  );
};
/** cabeça de luminária (moving head) pendurada na treliça; origem = lente. `tocha` 0..1 transforma em tocha */
export const Luminaria: React.FC<{ a: number; cor: string; i?: number; tocha?: number }> = ({ a, cor, i = 0, tocha = 0 }) => {
  const k = 1 - tocha;
  return (
    <g>
      {k > 0.02 && (
        <g opacity={c01(k * 1.4)} transform={`scale(${0.6 + 0.4 * k})`}>
          <path d="M-8 -70 L8 -70 L8 -44 L-8 -44 Z" fill="#3a3150" stroke={L} strokeWidth={3.4} />
          <path d="M-34 -48 L34 -48 L28 -4 C20 8 -20 8 -28 -4 Z" fill="#2b2438" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={0} cy={0} rx={24} ry={9} fill={cor} stroke={L} strokeWidth={3.4} />
          <ellipse cx={-6} cy={-2} rx={8} ry={3} fill="#fff" opacity={0.7 + 0.3 * Math.sin(a * 9 + i)} />
        </g>
      )}
      {tocha > 0.02 && <Tocha a={a} k={tocha} i={i} />}
    </g>
  );
};
/** tocha de parede (suporte de bronze + chama); origem = boca da tocha */
export const Tocha: React.FC<{ a: number; k?: number; i?: number; s?: number }> = ({ a, k = 1, i = 0, s = 1 }) => {
  const f = 1 + 0.12 * Math.sin(a * 13 + i * 2) + 0.06 * Math.sin(a * 23 + i);
  return (
    <g transform={`scale(${s})`}>
      <g opacity={c01(k * 1.5)}>
        <path d="M-6 6 L6 6 L10 86 L-10 86 Z" fill="#a8743f" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-26 -4 L26 -4 L18 16 L-18 16 Z" fill="#c08a4a" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-30 86 L30 86 L30 96 L-30 96 Z" fill="#8a5a33" stroke={L} strokeWidth={3} />
      </g>
      <g transform={`translate(0 -4) scale(${k * 0.9 + 0.1} ${(k * 0.9 + 0.1) * f})`}>
        <circle cx={0} cy={-34} r={58} fill="#ffcf7a" opacity={0.45 * k} filter="url(#bri2)" />
        <path d="M-24 0 C-30 -26 -12 -44 -6 -70 C2 -52 4 -60 10 -76 C20 -52 30 -30 24 0 Z" fill="#f29a3c" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-12 0 C-14 -16 -4 -28 0 -42 C6 -30 14 -16 12 0 Z" fill="#ffe08a" />
      </g>
    </g>
  );
};

/** músico em contraluz (silhueta roxa com borda); pés na origem, altura ≈ 330 */
export const Musico: React.FC<{ a: number; tipo: "voz" | "guitarra" | "baixo" | "bateria"; i?: number; olha?: number }> = ({ a, tipo, i = 0, olha = 0 }) => {
  const C = "#3a2d58", C2 = "#4b3b70";
  const olhos = (cy: number) => (
    <g>
      {[-15, 15].map((x) => <g key={x}><ellipse cx={x} cy={cy} rx={7} ry={9 + 2 * olha} fill="#efe6ff" /><circle cx={x + 1} cy={cy + 2 - 6 * olha} r={3.6} fill="#1d1733" /></g>)}
    </g>
  );
  const bob = Math.abs(Math.sin(a * 4.2 + i)) * 8;
  const cab = Math.sin(a * 4.2 + i) * 5;
  if (tipo === "bateria") {
    const b1 = Math.sin(a * 16) > 0 ? -30 : 0, b2 = Math.sin(a * 16 + 1.6) > 0 ? -30 : 0;
    return (
      <g>
        <g transform={`translate(0 ${-bob * 0.4})`}>
          <path d="M-56 -150 C-60 -200 -40 -220 0 -222 C40 -220 60 -200 56 -150 Z" fill={C} stroke={L} strokeWidth={4} />
          <circle cx={0} cy={-262} r={40} fill={C} stroke={L} strokeWidth={4} />
          {olhos(-262)}
          <path d={`M-48 -180 L-96 ${-120 + b1} M48 -180 L96 ${-120 + b2}`} stroke={L} strokeWidth={22} strokeLinecap="round" />
          <path d={`M-48 -180 L-96 ${-120 + b1} M48 -180 L96 ${-120 + b2}`} stroke={C2} strokeWidth={14} strokeLinecap="round" />
          <path d={`M-96 ${-120 + b1} l-40 -26 M96 ${-120 + b2} l40 -26`} stroke="#e8d8b8" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* bateria */}
        <ellipse cx={0} cy={-60} rx={76} ry={64} fill="#5b3f86" stroke={L} strokeWidth={4} />
        <ellipse cx={0} cy={-60} rx={46} ry={40} fill="#3a2d58" stroke={L} strokeWidth={3} />
        <rect x={-150} y={-126} width={70} height={52} rx={10} fill="#5b3f86" stroke={L} strokeWidth={4} />
        <rect x={80} y={-126} width={70} height={52} rx={10} fill="#5b3f86" stroke={L} strokeWidth={4} />
        <g transform={`rotate(${b1 ? 6 : 0} -180 -170)`}><ellipse cx={-180} cy={-170} rx={60} ry={9} fill="#d9b25a" stroke={L} strokeWidth={3.4} /></g>
        <g transform={`rotate(${b2 ? -6 : 0} 180 -176)`}><ellipse cx={180} cy={-176} rx={60} ry={9} fill="#d9b25a" stroke={L} strokeWidth={3.4} /></g>
        <path d="M-180 -164 L-180 0 M180 -170 L180 0" stroke={L} strokeWidth={4} />
      </g>
    );
  }
  const braco = tipo === "voz" ? -40 - 20 * Math.sin(a * 2 + i) : 0;
  return (
    <g transform={`translate(0 ${-bob})`}>
      <path d="M-54 0 C-58 -90 -56 -170 -40 -210 C-20 -226 20 -226 40 -210 C56 -170 58 -90 54 0 Z" fill={C} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g transform={`rotate(${cab * (1 - olha) - 14 * olha} 0 -230) translate(0 ${-6 * olha})`}>
        <circle cx={0} cy={-262} r={42} fill={C} stroke={L} strokeWidth={4} />
        <path d="M-34 -288 C-20 -312 24 -312 36 -286" stroke="#8f7bd6" strokeWidth={4} fill="none" opacity={0.8} />
        {olhos(-262)}
      </g>
      <path d="M-50 -206 C-30 -216 30 -216 50 -206" stroke="#8f7bd6" strokeWidth={4} fill="none" opacity={0.8} />
      {tipo === "voz" && (
        <g>
          {/* braço erguido + microfone */}
          <path d={`M40 -196 L${100} ${-260 + braco}`} stroke={L} strokeWidth={24} strokeLinecap="round" />
          <path d={`M40 -196 L${100} ${-260 + braco}`} stroke={C2} strokeWidth={16} strokeLinecap="round" />
          <circle cx={100} cy={-260 + braco} r={13} fill={C2} stroke={L} strokeWidth={3.4} />
          <path d="M-40 -190 L-20 -246" stroke={L} strokeWidth={24} strokeLinecap="round" />
          <path d="M-40 -190 L-20 -246" stroke={C2} strokeWidth={16} strokeLinecap="round" />
          <path d="M-20 -248 L-8 -262" stroke={L} strokeWidth={12} strokeLinecap="round" />
          <circle cx={-6} cy={-266} r={9} fill="#9a9aa6" stroke={L} strokeWidth={3} />
          <path d="M60 0 L60 -150 L10 -250" stroke="#2a2238" strokeWidth={6} fill="none" opacity={0.9} />
        </g>
      )}
      {(tipo === "guitarra" || tipo === "baixo") && (
        <g transform={`rotate(${-26 + 4 * Math.sin(a * 4.2 + i)} 0 -120)`}>
          <path d="M-10 -120 L170 -150" stroke={L} strokeWidth={14} strokeLinecap="round" />
          <path d="M-10 -120 L170 -150" stroke="#8a5631" strokeWidth={7} strokeLinecap="round" />
          <path d="M-70 -150 C-40 -170 -10 -150 -2 -128 C10 -100 -10 -70 -46 -70 C-90 -70 -110 -100 -100 -126 C-94 -140 -84 -146 -70 -150 Z" fill={tipo === "guitarra" ? "#c2513a" : "#4f7397"} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={-52} cy={-110} r={10} fill="#2a2238" />
          <path d="M-40 -200 L-60 -118 M40 -196 L-30 -112" stroke={L} strokeWidth={22} strokeLinecap="round" />
          <path d="M-40 -200 L-60 -118 M40 -196 L-30 -112" stroke={C2} strokeWidth={14} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** cabeça de ovelha de costas com braços pra cima (plateia do palco); origem = centro da cabeça */
const CAB_C = laPath(0, 0, 50, 44, 11, 3, 0.2);
const CORPO_C = laPath(0, 92, 80, 58, 12, 8, 0.2);
export const OvelhaCostas5: React.FC<{ cor?: string; sobe?: number; abre?: number }> = ({ cor = "#e9ddc9", sobe = 1, abre = 0.5 }) => (
  <g>
    <path d={CORPO_C} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {sobe > 0.02 && [-1, 1].map((l) => {
      const hx = l * (34 + 40 * abre), hy = -40 - 70 * sobe;
      const d = `M${l * 58} 66 Q${l * 86} ${hy + 50} ${hx} ${hy}`;
      return (
        <g key={l}>
          <path d={d} stroke={L} strokeWidth={24} fill="none" strokeLinecap="round" />
          <path d={d} stroke={cor} strokeWidth={16} fill="none" strokeLinecap="round" />
          <circle cx={hx} cy={hy} r={12} fill={M.casco} stroke={L} strokeWidth={3.4} />
        </g>
      );
    })}
    {[-1, 1].map((l) => <ellipse key={l} cx={l * 50} cy={4} rx={24} ry={12} transform={`rotate(${l * 24} ${l * 50} 4)`} fill={cor} stroke={L} strokeWidth={4} />)}
    <path d={CAB_C} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <Fio d="M-22 -18 q10 -8 22 -4 M4 10 q10 -6 20 0" sw={2.4} op={0.35} cor={L} />
  </g>
);
const LAS = ["#efe4d2", "#e2d3bb", "#d6c3a6", "#f4ebdc", "#cdb89a", "#e8dcc6", "#6e5a50"];
/** fileira de ovelhas de costas com as mãos erguidas EM ONDA (a onda corre da esquerda pra direita). */
export const FileiraCostas: React.FC<{ a: number; y: number; n: number; x0?: number; x1?: number; s?: number; seed?: number; onda?: number; sobeMin?: number }> = ({
  a, y, n, x0 = -40, x1 = 1960, s = 1, seed = 0, onda = 1, sobeMin = 0.25,
}) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1) + (rnd(i, seed) - 0.5) * 50;
      const yy = y + rnd(i + 9, seed) * 26;
      const w = 0.5 + 0.5 * Math.sin(a * 3.1 - x * 0.0045 + seed);
      const sobe = mix(sobeMin, 1, onda * w);
      const bal = Math.sin(a * 2.2 + i * 1.7 + seed) * 3;
      return <g key={i} transform={`translate(${x} ${yy - 6 * w}) rotate(${bal}) scale(${s})`}><OvelhaCostas5 cor={LAS[(i + seed) % LAS.length]} sobe={sobe} abre={0.3 + 0.4 * w} /></g>;
    })}
  </g>
);
/** filtro que escurece e arroxeia a plateia em contraluz */
export const DefsPalco: React.FC = () => (
  <defs>
    <filter id="contra5" x="-5%" y="-5%" width="110%" height="110%">
      <feColorMatrix type="matrix" values="0.42 0 0 0 0.06  0 0.36 0 0 0.04  0 0 0.52 0 0.16  0 0 0 1 0" />
    </filter>
    <filter id="cinza5" x="-5%" y="-5%" width="110%" height="110%">
      <feColorMatrix type="saturate" values="0.25" />
    </filter>
  </defs>
);

/** palco da igreja moderna (vista da plateia): parede, telão, treliça com luminárias, piso. `luz` 0..1 = intensidade */
export const PalcoFundo5: React.FC<{ a: number; luz?: number; LUM: number[] }> = ({ a, luz = 1, LUM }) => (
  <g>
    <rect x={-400} y={-600} width={2720} height={2200} fill="#1d1733" />
    <g filter="url(#t2)">
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-100 + i * 190} 100 L${-100 + i * 190} 700`} stroke="#2a2148" strokeWidth={12} />)}
      {/* telão */}
      <rect x={560} y={150} width={800} height={390} rx={16} fill="#261f50" stroke={L} strokeWidth={6} />
      <g opacity={0.85 * luz}>
        {[0, 1, 2].map((k) => (
          <path key={k} d={Array.from({ length: 21 }, (_, j) => `${j ? "L" : "M"}${580 + j * 38} ${345 + 70 * Math.sin(j * 0.45 + a * (1.6 + k * 0.4) + k * 2)}`).join(" ")} stroke={ROXO[k]} strokeWidth={8 - k * 2} fill="none" opacity={0.75} strokeLinecap="round" />
        ))}
      </g>
      <circle cx={960} cy={345} r={110} fill="#c9b5ff" opacity={0.28 * luz * (0.8 + 0.2 * Math.sin(a * 3))} filter="url(#bri2)" />
      <path d="M948 270 L972 270 L972 318 L1010 318 L1010 342 L972 342 L972 430 L948 430 L948 342 L910 342 L910 318 L948 318 Z" fill="#efe6ff" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
      {/* treliça */}
      <path d="M-200 54 L2120 54 L2120 92 L-200 92 Z" fill="#3a3150" stroke={L} strokeWidth={4} />
      <path d={Array.from({ length: 30 }, (_, i) => `M${-200 + i * 80} 54 L${-160 + i * 80} 92 L${-120 + i * 80} 54`).join(" ")} stroke={L} strokeWidth={3} fill="none" opacity={0.6} />
      {/* piso do palco */}
      <path d="M-200 690 L2120 690 L2120 800 L-200 800 Z" fill="#2c2340" stroke={L} strokeWidth={5} />
      <path d="M-200 800 L2120 800 L2120 900 L-200 900 Z" fill="#17121f" stroke={L} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-140 + i * 140} cy={812} r={6} fill={ROXO[i % 4]} opacity={0.6 + 0.4 * Math.sin(a * 5 + i)} />)}
    </g>
    {LUM.map((x, i) => <g key={i} transform={`translate(${x} 150)`} filter="url(#t2)"><Luminaria a={a} cor={ROXO[i % 4]} i={i} /></g>)}
  </g>
);

/** névoa de palco */
export const Nevoa: React.FC<{ a: number; cor?: string; op?: number; y?: number }> = ({ a, cor = "#8f7bd6", op = 0.16, y = 640 }) => (
  <g opacity={op} filter="url(#nev2)">
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(i * 620 + a * 40) % 2600 - 300} cy={y + (i % 2) * 70} rx={420} ry={120} fill={cor} />)}
  </g>
);

/** confete leve caindo */
export const Confete: React.FC<{ a: number; de: number; n?: number; cores?: string[]; y0?: number; area?: [number, number] }> = ({ a, de, n = 40, cores = ["#a77bff", "#5aa7ff", "#fff3d6", "#ff8fb8"], y0 = -60, area = [0, 1920] }) => {
  if (a < de) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = a - de - rnd(i, 3) * 1.2;
        if (t < 0) return null;
        const x = area[0] + rnd(i, 5) * (area[1] - area[0]) + Math.sin(t * 3 + i) * 30;
        const y = y0 + t * (180 + rnd(i, 7) * 160);
        if (y > 1150) return null;
        return <rect key={i} x={x - 9} y={y - 5} width={18} height={10} rx={2} fill={cores[i % cores.length]} stroke={L} strokeWidth={2} transform={`rotate(${t * 200 + i * 40} ${x} ${y})`} />;
      })}
    </g>
  );
};

// ================================================================== TEMPLO DE ISAÍAS
/** tochas do templo (posições usadas também na transição palco → templo) */
export const TOCHAS5: Pt[] = [[420, 380], [760, 300], [1160, 300], [1500, 380]];
/** céu quente alto (vai de y −900 a 700) */
export const CeuTemplo: React.FC<{ a: number; frio?: number }> = ({ a, frio = 0 }) => (
  <g>
    <rect x={-400} y={-1000} width={2720} height={1800} fill="#f3dcaa" />
    <rect x={-400} y={-1000} width={2720} height={700} fill="#ecc98f" opacity={0.6} />
    <ellipse cx={960} cy={300} rx={1200} ry={320} fill="#fbeccb" opacity={0.8} filter="url(#nev2)" />
    <g filter="url(#t2)">
      <Nuvem2 x={300 + a * 6} y={-420} s={1.3} />
      <Nuvem2 x={1500 - a * 5} y={-560} s={1.1} espelha />
      <Nuvem2 x={1760 - a * 4} y={60} s={0.9} />
      <Nuvem2 x={140 + a * 4} y={90} s={0.8} espelha />
    </g>
    {frio > 0 && <rect x={-400} y={-1000} width={2720} height={1800} fill="#7d8496" opacity={0.55 * frio} style={{ mixBlendMode: "multiply" }} />}
  </g>
);
/** fachada do templo + pilares de bronze + escadas + pátio (sem as tochas) */
export const TemploFachada: React.FC = () => (
  <g filter="url(#t2)">
    {/* muros laterais do pátio */}
    <path d="M-200 420 L330 420 L330 660 L-200 660 Z" fill="#e3c992" stroke={L} strokeWidth={4} />
    <path d="M1590 420 L2120 420 L2120 660 L1590 660 Z" fill="#e3c992" stroke={L} strokeWidth={4} />
    {[460, 520, 580].map((y) => <path key={y} d={`M-200 ${y} L330 ${y} M1590 ${y} L2120 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.3} />)}
    {/* corpo do templo */}
    <path d="M330 170 L1590 170 L1590 650 L330 650 Z" fill="#ead5a6" stroke={L} strokeWidth={5} />
    {[260, 350, 440, 530].map((y, i) => <path key={y} d={`M330 ${y} L1590 ${y}`} stroke={L} strokeWidth={2.6} opacity={0.28} />)}
    {Array.from({ length: 22 }, (_, i) => { const y = 170 + (i % 5) * 90; const x = 360 + ((i * 173) % 1200); return <path key={i} d={`M${x} ${y} L${x} ${y + 90}`} stroke={L} strokeWidth={2.4} opacity={0.22} />; })}
    {/* cornija */}
    <path d="M300 120 L1620 120 L1620 180 L300 180 Z" fill="#d9bd86" stroke={L} strokeWidth={5} />
    <path d="M300 140 L1620 140" stroke={L} strokeWidth={3} opacity={0.4} />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={318 + i * 66} y={150} width={30} height={22} fill="#c9a86a" stroke={L} strokeWidth={2.6} />)}
    {/* porta com o véu (azul, roxo, carmesim) */}
    <path d="M840 650 L840 360 C840 300 1080 300 1080 360 L1080 650 Z" fill="#4b2f45" stroke={L} strokeWidth={5} />
    <path d="M862 650 L862 368 C862 324 1058 324 1058 368 L1058 650 Z" fill="#5f86ad" stroke={L} strokeWidth={3.4} />
    <path d="M862 420 L1058 420 L1058 470 L862 470 Z" fill="#8f6bb0" />
    <path d="M862 520 L1058 520 L1058 560 L862 560 Z" fill="#b8432e" />
    <Fio d="M900 380 L896 640 M960 350 L960 640 M1020 380 L1024 640" sw={2.6} op={0.4} cor={L} />
    {/* escadas */}
    <path d="M520 650 L1400 650 L1430 690 L490 690 Z" fill="#dcc394" stroke={L} strokeWidth={4} />
    <path d="M470 690 L1450 690 L1480 730 L440 730 Z" fill="#d4b886" stroke={L} strokeWidth={4} />
    {/* pátio */}
    <path d="M-300 660 L2220 660 L2220 1300 L-300 1300 Z" fill="#e6cfa0" />
    <path d="M-300 660 L490 660 M1430 660 L2220 660" stroke={L} strokeWidth={4} />
    {[780, 880, 1010].map((y) => <path key={y} d={`M-300 ${y} L2220 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.2} />)}
    {Array.from({ length: 15 }, (_, i) => { const x = -300 + i * 180; return <path key={i} d={`M${960 + (x - 960) * 0.5} 730 L${x} 1300`} stroke={L} strokeWidth={2.4} opacity={0.15} />; })}
    {/* pilares de bronze (Jaquim e Boaz) */}
    {[760, 1160].map((x) => (
      <g key={x}>
        <path d={`M${x - 34} 690 L${x - 30} 330 L${x + 30} 330 L${x + 34} 690 Z`} fill="#c08a4a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${x + 8} 340 L${x + 12} 680`} stroke="#e0b070" strokeWidth={6} opacity={0.6} />
        <path d={`M${x - 52} 330 C${x - 60} 290 ${x + 60} 290 ${x + 52} 330 Z`} fill="#d49d55" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
        <path d={`M${x - 44} 690 L${x + 44} 690 L${x + 44} 710 L${x - 44} 710 Z`} fill="#a8743f" stroke={L} strokeWidth={4} />
      </g>
    ))}
    {/* guirlandas de festa */}
    {[[330, 760], [1160, 1590]].map(([x0, x1], k) => (
      <g key={k}>
        <path d={`M${x0} 200 Q${(x0 + x1) / 2} 290 ${x1} 200`} stroke="#6f9a5c" strokeWidth={9} fill="none" />
        {Array.from({ length: 6 }, (_, i) => { const u = (i + 0.5) / 6; const x = x0 + (x1 - x0) * u, y = 200 + 4 * 90 * u * (1 - u); return <path key={i} d={`M${x - 14} ${y} L${x + 14} ${y} L${x} ${y + 30} Z`} fill={["#c2513a", "#edbd4f", "#5f86ad"][i % 3]} stroke={L} strokeWidth={3} strokeLinejoin="round" />; })}
      </g>
    ))}
  </g>
);
/** fumaça em nuvens (contorno só por fora): puffs que sobem, crescem e somem; origem = boca */
export const Fumaca5: React.FC<{ a: number; alt?: number; n?: number; larg?: number; vel?: number; cor?: string; seed?: number }> = ({ a, alt = 480, n = 9, larg = 80, vel = 0.28, cor = "#f6f0e6", seed = 1 }) => {
  const ps = Array.from({ length: n }, (_, i) => {
    const ph = (((a * vel + i / n + rnd(i, seed) * 0.05) % 1) + 1) % 1;
    const x = Math.sin(ph * 4 + i * 1.9 + seed) * larg * (0.3 + ph), y = -ph * alt, r = 22 + 70 * ph;
    const op = Math.min(1, ph * 5) * (1 - ph) ** 0.8;
    return { x, y, r, op, i };
  }).sort((p, q) => q.y - p.y);
  return (
    <g>
      {ps.map(({ x, y, r, op, i }) => (
        <g key={i} opacity={op}>
          {[[0, 0, 1], [-0.55, 0.25, 0.7], [0.6, 0.2, 0.68]].map(([dx, dy, k], j) => <circle key={j} cx={x + dx * r} cy={y + dy * r} r={r * k} fill="none" stroke={L} strokeWidth={5} />)}
          {[[0, 0, 1], [-0.55, 0.25, 0.7], [0.6, 0.2, 0.68]].map(([dx, dy, k], j) => <circle key={`f${j}`} cx={x + dx * r} cy={y + dy * r} r={r * k} fill={cor} />)}
          <path d={`M${x - r * 0.4} ${y - r * 0.2} q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0`} stroke={L} strokeWidth={2.4} fill="none" opacity={0.3} />
        </g>
      ))}
    </g>
  );
};
/** altar de bronze com fogo e muita fumaça (sem animal); origem = base do altar no chão */
export const AltarFogo: React.FC<{ a: number; fogo?: number; fumaca?: number; frio?: number }> = ({ a, fogo = 1, fumaca = 1, frio = 0 }) => {
  const fl = 1 + 0.1 * Math.sin(a * 14) + 0.05 * Math.sin(a * 27);
  return (
    <g>
      <g transform="translate(0 -170)">
        <Fumaca5 a={a} alt={560 * fumaca} n={8} larg={70 + 40 * (fumaca - 1)} vel={0.26} />
      </g>
      <g filter="url(#t2)">
        <path d="M-150 0 L150 0 L140 -150 L-140 -150 Z" fill="#b98448" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-150 -150 L150 -150 L150 -176 L-150 -176 Z" fill="#c99654" stroke={L} strokeWidth={5} />
        {[-1, 1].map((l) => <path key={l} d={`M${l * 150} -176 L${l * 168} -200 L${l * 150} -164 Z`} fill="#c99654" stroke={L} strokeWidth={4} strokeLinejoin="round" />)}
        <path d="M-100 -110 L100 -110 M-120 -60 L120 -60" stroke={L} strokeWidth={3} opacity={0.35} />
        <path d="M-40 -130 L40 -130 L36 -40 L-36 -40 Z" fill="#a8743f" stroke={L} strokeWidth={3.4} opacity={0.8} />
      </g>
      <g transform={`translate(0 -176) scale(${0.72 * fogo} ${0.72 * fogo * fl})`} filter="url(#t2)">
        <circle cx={0} cy={-50} r={120} fill="#ffcf7a" opacity={0.45 * (1 - frio)} filter="url(#bri2)" />
        <path d="M-120 0 C-130 -40 -90 -60 -80 -100 C-60 -70 -50 -80 -40 -130 C-20 -90 0 -110 6 -150 C30 -110 50 -100 56 -126 C76 -90 100 -70 92 -40 C110 -50 120 -30 120 0 Z" fill="#f29a3c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-70 0 C-70 -30 -40 -50 -30 -76 C-10 -50 10 -70 16 -90 C40 -60 60 -40 60 0 Z" fill="#ffe08a" />
      </g>
    </g>
  );
};
/** figurinha de longe (povo no fundo): túnica + cabeça + braços erguidos; origem = pés, altura ≈ 220 */
export const Gentinha: React.FC<{ cor: string; pele: string; veu?: string; sobe?: number; i?: number }> = ({ cor, pele, veu, sobe = 0.5, i = 0 }) => {
  const hy = -170 - 70 * sobe, hx = 40 + 14 * sobe;
  return (
    <g>
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 30} -150 Q${l * 50} ${hy + 30} ${l * hx} ${hy}`} stroke="#8a6c58" strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={`M${l * 30} -150 Q${l * 50} ${hy + 30} ${l * hx} ${hy}`} stroke={cor} strokeWidth={13} fill="none" strokeLinecap="round" />
          <circle cx={l * hx} cy={hy} r={10} fill={pele} stroke="#8a6c58" strokeWidth={2.6} />
        </g>
      ))}
      <path d="M-44 0 C-46 -60 -44 -120 -30 -158 C-10 -168 10 -168 30 -158 C44 -120 46 -60 44 0 Z" fill={cor} stroke="#8a6c58" strokeWidth={2.6} />
      <circle cx={0} cy={-190} r={34} fill={pele} stroke="#8a6c58" strokeWidth={2.6} />
      {veu ? <path d="M-38 -196 C-40 -236 40 -236 38 -196 L42 -160 C30 -170 -30 -170 -42 -160 Z" fill={veu} stroke="#8a6c58" strokeWidth={2.6} /> : <path d="M-34 -204 C-34 -232 34 -232 34 -204 C20 -214 -20 -214 -34 -204 Z" fill={i % 2 ? "#4a2f1e" : "#2f2119"} stroke="#8a6c58" strokeWidth={2.6} />}
      <circle cx={-11} cy={-188} r={3.6} fill="#5a4636" /><circle cx={11} cy={-188} r={3.6} fill="#5a4636" />
      <path d="M-8 -174 q8 6 16 0" stroke="#5a4636" strokeWidth={2.4} fill="none" />
    </g>
  );
};
const CORES_GENTE = ["#8fb0a6", "#9d82b5", "#d9bd8a", "#7fa3c4", "#c96a52", "#a7b886", "#e6c06a", "#cf7f66"];
const PELES = [PELE.media, PELE.morena, PELE.clara, PELE.escura];
/** fileira de gente de longe com mãos erguidas em onda. `maos` 0..1 força todo mundo pra cima. */
export const FileiraGente: React.FC<{ a: number; y: number; n: number; x0: number; x1: number; s?: number; seed?: number; maos?: number }> = ({ a, y, n, x0, x1, s = 0.5, seed = 0, maos = 0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1) + (rnd(i, seed) - 0.5) * 40;
      const w = 0.5 + 0.5 * Math.sin(a * 2.8 - x * 0.005 + seed);
      const sobe = mix(0.2 + 0.6 * w, 1, maos);
      return <g key={i} transform={`translate(${x} ${y + rnd(i + 3, seed) * 20 - 8 * w}) scale(${s})`}><Gentinha cor={CORES_GENTE[(i + seed) % CORES_GENTE.length]} pele={PELES[(i + seed) % 4]} veu={(i + seed) % 3 === 1 ? "#f3e6c8" : undefined} sobe={sobe} i={i} /></g>;
    })}
  </g>
);

/** facho de luz do céu sobre o templo. `abre` 0..1 (1 = aberto; fecha como cortina, dos dois lados para o meio). */
export const FachoCeu: React.FC<{ a: number; x0: number; y0: number; x1: number; y1: number; w0?: number; w1?: number; abre: number; k?: number }> = ({ a, x0, y0, x1, y1, w0 = 160, w1 = 760, abre, k = 1 }) => {
  if (abre <= 0.005 || k <= 0.005) return null;
  const h0 = (w0 / 2) * abre, h1 = (w1 / 2) * abre;
  const p = (dx0: number, dx1: number) => `M${x0 - dx0} ${y0} L${x0 + dx0} ${y0} L${x1 + dx1} ${y1} L${x1 - dx1} ${y1} Z`;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={k}>
      <g filter="url(#bri2)">
        <path d={p(h0, h1)} fill="#fff0bd" opacity={0.5} />
        <path d={p(h0 * 0.55, h1 * 0.55)} fill="#fff8de" opacity={0.45} />
      </g>
      {/* poeirinha de luz descendo */}
      {Array.from({ length: 16 }, (_, i) => {
        const u = ((a * 0.18 + rnd(i, 2)) % 1);
        const x = x0 + (x1 - x0) * u + (rnd(i, 4) - 0.5) * (w0 + (w1 - w0) * u) * abre * 0.8;
        const y = y0 + (y1 - y0) * u;
        return <circle key={i} cx={x} cy={y} r={4 + 3 * rnd(i, 6)} fill="#fffaf0" opacity={0.8 * abre} />;
      })}
    </g>
  );
};
/** fonte da luz no céu (sem rosto): brilho + raios girando */
export const LuzAlto: React.FC<{ a: number; x: number; y: number; r?: number; k?: number }> = ({ a, x, y, r = 220, k = 1 }) => {
  if (k <= 0.01) return null;
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={r * 1.6} fill="#fff3c4" opacity={0.7} filter="url(#nev2)" />
      <g transform={`rotate(${a * 7} ${x} ${y})`} style={{ mixBlendMode: "screen" }}>
        {Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2; return <path key={i} d={`M${x} ${y} L${x + Math.cos(g - 0.06) * r * 2.2} ${y + Math.sin(g - 0.06) * r * 2.2} L${x + Math.cos(g + 0.06) * r * 2.2} ${y + Math.sin(g + 0.06) * r * 2.2} Z`} fill="#fff6d2" opacity={0.35} />; })}
      </g>
      <circle cx={x} cy={y} r={r * 0.5} fill="#fffaf0" opacity={0.95} filter="url(#bri2)" />
    </g>
  );
};

// ================================================================== RUA CINZA DA SEMANA
/** calendário de parede de folhas; origem = centro. `dia` = folha de cima; `antes` + `vira` = folha que está saindo. */
export const CalendarioSemana: React.FC<{ dia: string; vermelho?: boolean }> = ({ dia, vermelho }) => (
  <g strokeLinejoin="round">
    <path d="M-130 -150 L130 -156 L136 160 L-134 166 Z" fill="#3b2416" opacity={0.2} transform="translate(10 12)" />
    <path d="M-130 -150 L130 -156 L136 160 L-134 166 Z" fill="#fbf6ea" stroke={L} strokeWidth={6} />
    <rect x={-146} y={-182} width={292} height={50} rx={12} fill={vermelho ? "#c2513a" : "#6f7d8c"} stroke={L} strokeWidth={5} />
    {[-90, -30, 30, 90].map((x) => <circle key={x} cx={x} cy={-182} r={9} fill="#d9d4cc" stroke={L} strokeWidth={3} />)}
    <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill={vermelho ? "#c2513a" : L} letterSpacing={4}>{dia}</text>
    <path d="M-80 110 L80 108" stroke={L} strokeWidth={3} opacity={0.25} />
  </g>
);
/** folha arrancada (só o papel) para voar */
export const FolhaCal: React.FC<{ dia: string; vermelho?: boolean }> = ({ dia, vermelho }) => (
  <g strokeLinejoin="round">
    <path d="M-130 -136 L130 -140 L136 160 L-134 166 Z" fill="#fbf6ea" stroke={L} strokeWidth={6} />
    <path d="M-130 -136 l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10" fill="none" stroke={L} strokeWidth={3} />
    <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill={vermelho ? "#c2513a" : L} letterSpacing={4}>{dia}</text>
  </g>
);
/** rua cinza de dia de semana: céu nublado, casas apagadas, porta, calçada. `calor` 0..1 esquenta em volta de (cx, cy). */
export const RuaCinza: React.FC<{ a: number; calor?: number; cx?: number; cy?: number }> = ({ a, calor = 0, cx = 1480, cy = 700 }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1900} fill="#cdd0d2" />
    <g filter="url(#t2)">
      <Nuvem2 x={300 + a * 10} y={70} s={1.1} cor="#e4e5e4" />
      <Nuvem2 x={1500 + a * 7} y={50} s={0.9} cor="#e4e5e4" espelha />
      {/* prédios do fundo */}
      <path d="M-200 230 L260 230 L260 700 L-200 700 Z" fill="#b7b3ad" stroke="#8a827a" strokeWidth={3} />
      <path d="M1640 200 L2120 200 L2120 700 L1640 700 Z" fill="#b7b3ad" stroke="#8a827a" strokeWidth={3} />
      {[280, 400, 520].map((y) => [0, 1, 2].map((k) => <rect key={`${y}${k}`} x={-150 + k * 130} y={y} width={60} height={70} fill="#9fa3a8" stroke="#8a827a" strokeWidth={2.6} />))}
      {[260, 380, 500].map((y) => [0, 1, 2].map((k) => <rect key={`b${y}${k}`} x={1690 + k * 130} y={y} width={60} height={70} fill="#9fa3a8" stroke="#8a827a" strokeWidth={2.6} />))}
      {/* casa da frente */}
      <path d="M260 160 L1640 160 L1640 760 L260 760 Z" fill="#c8c1b4" stroke={L} strokeWidth={5} />
      {[300, 440, 580].map((y) => <path key={y} d={`M260 ${y} L1640 ${y}`} stroke={L} strokeWidth={2.4} opacity={0.18} />)}
      <path d="M240 130 L1660 130 L1660 170 L240 170 Z" fill="#a9a29a" stroke={L} strokeWidth={4} />
      {/* janela à esquerda */}
      <rect x={380} y={300} width={220} height={200} fill="#9ea7ae" stroke={L} strokeWidth={5} />
      <path d="M490 300 L490 500 M380 400 L600 400" stroke={L} strokeWidth={4} />
      {/* porta */}
      <path d="M880 760 L880 420 L1060 420 L1060 760 Z" fill="#6d625c" stroke={L} strokeWidth={5} />
      <path d="M904 740 L904 444 L1036 444 L1036 740 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.4} />
      <circle cx={1030} cy={600} r={9} fill="#a9a29a" stroke={L} strokeWidth={3} />
      <path d="M850 760 L1090 760 L1100 790 L840 790 Z" fill="#a39d95" stroke={L} strokeWidth={4} />
      {/* poste */}
      <path d="M1730 800 L1730 300 Q1730 260 1690 260 L1640 260" stroke={L} strokeWidth={14} fill="none" />
      <path d="M1730 800 L1730 300 Q1730 260 1690 260 L1640 260" stroke="#8a8f96" strokeWidth={8} fill="none" />
      <path d="M1620 256 L1660 256 L1654 280 L1626 280 Z" fill="#d9d4cc" stroke={L} strokeWidth={3.4} />
      {/* calçada e rua */}
      <path d="M-300 790 L2220 790 L2220 1300 L-300 1300 Z" fill="#b5b0a8" />
      <path d="M-300 790 L2220 790" stroke={L} strokeWidth={5} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-200 + i * 180} 790 L${-260 + i * 180} 1000`} stroke={L} strokeWidth={2.4} opacity={0.18} />)}
      <path d="M-300 1000 L2220 1000" stroke={L} strokeWidth={4} opacity={0.5} />
      <path d="M-300 1000 L2220 1000 L2220 1300 L-300 1300 Z" fill="#8d8a86" />
    </g>
    {/* papelzinho voando com o vento */}
    {[0, 1].map((i) => { const u = ((a * 0.25 + i * 0.5) % 1); const x = -100 + u * 2200, y = 900 - 120 * Math.sin(u * Math.PI * 2 + i) - 60 * i; return <path key={i} d="M-14 -10 L14 -12 L12 10 L-12 12 Z" transform={`translate(${x} ${y}) rotate(${u * 720})`} fill="#e9e6e0" stroke={L} strokeWidth={2.6} />; })}
    {calor > 0.01 && (
      <g style={{ mixBlendMode: "screen" }} opacity={calor}>
        <ellipse cx={cx} cy={cy} rx={520} ry={460} fill="#ffd98a" opacity={0.42} filter="url(#nev2)" />
      </g>
    )}
  </g>
);

// ================================================================== MÃOS (tela dividida)
const PELE_M = PELE.media;
/** manga do terno + punho da camisa (o "você"); origem = pulso, o braço desce até y +600 */
const Manga: React.FC = () => (
  <g>
    <path d="M-70 40 L70 40 L84 640 L-84 640 Z" fill="#2f3f63" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-66 40 L66 40 L68 86 L-68 86 Z" fill="#fbf6ea" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={0} cy={64} r={7} fill="#e9b949" stroke={L} strokeWidth={3} />
    <path d="M-40 140 q20 40 6 120" stroke="#9fb0d6" strokeWidth={4} fill="none" opacity={0.4} />
  </g>
);
/** mão aberta pra cima (dedos abertos), grande; origem = pulso */
export const MaoAbertaG: React.FC<{ abre?: number }> = ({ abre = 1 }) => {
  const dedos: [number, number, number][] = [[-78, -150, -24], [-34, -196, -8], [10, -206, 4], [52, -186, 16]];
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <Manga />
      {dedos.map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r * abre} ${x * 0.6} -80)`}>
          <path d={`M${x * 0.6 - 22} -70 L${x - 22} ${y + 20} C${x - 22} ${y - 16} ${x + 22} ${y - 16} ${x + 22} ${y + 20} L${x * 0.6 + 22} -70 Z`} fill={PELE_M} stroke={L} strokeWidth={6} />
          <path d={`M${x - 8} ${y + 14} q8 -6 16 0`} stroke={L} strokeWidth={3} fill="none" opacity={0.35} />
        </g>
      ))}
      <path d="M-86 -100 C-90 -40 -70 30 -60 44 L64 44 C80 10 92 -50 84 -104 C40 -120 -40 -120 -86 -100 Z" fill={PELE_M} stroke={L} strokeWidth={6} />
      {/* polegar */}
      <g transform={`rotate(${-30 * abre} 70 -20)`}>
        <path d="M60 -10 C90 -40 130 -70 150 -60 C168 -48 150 -20 120 4 C100 20 80 30 64 30 Z" fill={PELE_M} stroke={L} strokeWidth={6} />
      </g>
      <path d="M-40 -40 C-10 -20 20 -24 40 -50" stroke={L} strokeWidth={3} fill="none" opacity={0.35} />
      <ellipse cx={-40} cy={-30} rx={16} ry={9} fill="#f2b7a6" opacity={0.5} />
    </g>
  );
};
/** punho fechado (dedos dobrados por cima, polegar atravessado); origem = pulso. `aperta` 0..1 */
export const PunhoG: React.FC<{ aperta?: number }> = ({ aperta = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round" transform={`scale(${1 - 0.05 * aperta} ${1 + 0.04 * aperta})`}>
    <Manga />
    <path d="M-92 -60 C-100 -150 -70 -200 0 -204 C70 -200 100 -150 92 -60 C96 -10 80 40 64 44 L-64 44 C-80 40 -96 -10 -92 -60 Z" fill={PELE_M} stroke={L} strokeWidth={6} />
    {[-66, -22, 22, 66].map((x, i) => (
      <path key={i} d={`M${x - 22} -150 C${x - 26} -200 ${x + 26} -200 ${x + 22} -150 C${x + 22} -126 ${x - 22} -126 ${x - 22} -150 Z`} fill={PELE_M} stroke={L} strokeWidth={5} />
    ))}
    <path d="M-80 -130 L80 -130" stroke={L} strokeWidth={3} opacity={0.3} />
    {/* polegar atravessado */}
    <path d="M90 -40 C60 -90 0 -100 -50 -96 C-70 -94 -76 -74 -60 -66 C-20 -60 30 -50 70 -10 Z" fill={PELE_M} stroke={L} strokeWidth={6} />
    <path d="M-52 -92 q-10 8 -4 20" stroke={L} strokeWidth={3} fill="none" opacity={0.4} />
    {aperta > 0.05 && <path d="M-120 -170 l-20 -16 M120 -170 l20 -16 M-130 -100 l-26 0 M130 -100 l26 0" stroke={L} strokeWidth={5} opacity={aperta} />}
  </g>
);
/** borracha escolar (rosa e azul); origem = centro. `gasto` 0..1 mostra a ponta gasta */
export const Borracha5: React.FC<{ gasto?: number }> = ({ gasto = 0 }) => (
  <g strokeLinejoin="round">
    <path d="M-110 -50 L110 -50 L110 50 L-110 50 Z" fill="#3b2416" opacity={0.2} transform="translate(8 10)" />
    <path d={`M-110 -50 L40 -50 L40 50 L${-110 + gasto * 14} 50 C${-116 + gasto * 14} 30 -116 -30 -110 -50 Z`} fill="#f2a3b3" stroke={L} strokeWidth={6} />
    <path d="M40 -50 L110 -50 L110 50 L40 50 Z" fill="#7fa3c4" stroke={L} strokeWidth={6} />
    <path d="M-80 -30 L10 -30" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
  </g>
);
/** farelos de borracha caindo depois de cada esfregada */
export const Farelos: React.FC<{ a: number; ts: number[]; x: number; y: number }> = ({ a, ts, x, y }) => (
  <g>
    {ts.flatMap((t, k) => (a < t || a > t + 0.9 ? [] : Array.from({ length: 7 }, (_, i) => {
      const u = a - t, dx = (rnd(i, k + 1) - 0.5) * 220, vy = -120 - rnd(i, k + 2) * 160;
      return <path key={`${k}${i}`} d="M-7 -3 q7 -6 14 0 q-7 6 -14 0 z" transform={`translate(${x + dx * u * 1.6} ${y + vy * u + 700 * u * u}) rotate(${i * 50 + u * 300})`} fill="#f2a3b3" stroke={L} strokeWidth={2} opacity={1 - u / 0.9} />;
    })))}
  </g>
);

// ================================================================== AMÓS (música que não sobe)
/** nota musical (colcheia); origem = centro da cabeça */
export const Nota: React.FC<{ cor?: string; dupla?: boolean }> = ({ cor = "#efe6ff", dupla }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={0} rx={22} ry={16} transform="rotate(-20)" fill={cor} stroke={L} strokeWidth={4} />
    <path d="M18 -6 L18 -86" stroke={L} strokeWidth={6} />
    {dupla ? (
      <g>
        <ellipse cx={62} cy={-12} rx={22} ry={16} transform="rotate(-20 62 -12)" fill={cor} stroke={L} strokeWidth={4} />
        <path d="M80 -18 L80 -98" stroke={L} strokeWidth={6} />
        <path d="M18 -86 L80 -98 L80 -80 L18 -68 Z" fill={L} />
      </g>
    ) : <path d="M18 -86 C40 -76 52 -60 44 -36 C40 -54 32 -62 18 -64" fill={cor} stroke={L} strokeWidth={4} />}
  </g>
);
/** pedrinha cinza (a nota que caiu) */
export const Pedrinha: React.FC<{ i?: number }> = ({ i = 0 }) => (
  <path d={`M-16 -10 L${6 + (i % 3) * 3} -16 L18 -2 L${10 - (i % 2) * 4} 14 L-12 12 Z`} fill="#8d8a86" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
);
/** caixa de som de palco com ondas; `som` 0..1 (0 = ondas murchas e caídas). origem = base */
export const CaixaSom: React.FC<{ a: number; som?: number; lado?: number }> = ({ a, som = 1, lado = 1 }) => {
  const bate = 1 + 0.06 * som * Math.abs(Math.sin(a * 16));
  return (
    <g>
      <g filter="url(#t2)">
        <rect x={-80} y={-330} width={160} height={330} rx={10} fill="#241c36" stroke={L} strokeWidth={5} />
        {[-240, -100].map((y) => (
          <g key={y} transform={`translate(0 ${y}) scale(${bate})`}>
            <circle r={58} fill="#3a3150" stroke={L} strokeWidth={4} />
            <circle r={24} fill="#1d1733" stroke={L} strokeWidth={3} />
          </g>
        ))}
      </g>
      {som > 0.02 && [0, 1, 2].map((k) => {
        const ph = ((a * 2.2 + k / 3) % 1);
        const r = 90 + ph * 170 * (0.4 + 0.6 * som);
        const murcha = 1 - som;
        return (
          <g key={k} transform={`translate(${lado * 70} -170) rotate(${lado * murcha * 50}) scale(1 ${1 - 0.7 * murcha})`} opacity={(1 - ph) * Math.min(1, som * 1.6)}>
            <path d={`M${lado * r * 0.35} ${-r * 0.8} Q${lado * r} 0 ${lado * r * 0.35} ${r * 0.8}`} stroke="#c9b5ff" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
/** mesa de som com o botão de volume gigante; `vol` 0..1; `nivel` 0..1 nos medidores. origem = centro do botão */
export const BotaoVolume: React.FC<{ a: number; vol: number }> = ({ a, vol }) => {
  const ang = -135 + 270 * vol;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g filter="url(#t2)">
        <path d="M-330 90 L330 90 L380 420 L-380 420 Z" fill="#2b2438" stroke={L} strokeWidth={6} />
        {/* medidores de nível */}
        {[-250, -215, 215, 250].map((x, k) => Array.from({ length: 8 }, (_, j) => {
          const on = j < Math.round(8 * vol * (0.55 + 0.45 * Math.abs(Math.sin(a * 9 + k * 1.3))));
          return <rect key={`${x}${j}`} x={x - 12} y={70 - j * 24} width={24} height={18} rx={3} fill={on ? (j > 5 ? "#e0605a" : j > 3 ? "#edbd4f" : "#7fd08a") : "#3a3150"} stroke={L} strokeWidth={2.4} />;
        }))}
        <circle r={128} fill="#3a3150" stroke={L} strokeWidth={6} />
        {Array.from({ length: 11 }, (_, i) => { const g = ((-135 + 27 * i - 90) * Math.PI) / 180; return <path key={i} d={`M${Math.cos(g) * 140} ${Math.sin(g) * 140} L${Math.cos(g) * 162} ${Math.sin(g) * 162}`} stroke={i === 0 ? "#e0605a" : "#efe6ff"} strokeWidth={i % 5 === 0 ? 7 : 4} />; })}
        <text x={-128} y={128} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#efe6ff">0</text>
        <text x={128} y={128} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#efe6ff">10</text>
        <g transform={`rotate(${ang})`}>
          <circle r={96} fill="#4b3b70" stroke={L} strokeWidth={5} />
          <path d="M0 -20 L0 -86" stroke="#fff6d2" strokeWidth={12} />
        </g>
        <text x={0} y={-176} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#efe6ff" letterSpacing={4}>VOLUME</text>
      </g>
    </g>
  );
};

/** brilho suave (sem círculo duro) */
export const Luzinha: React.FC<{ x: number; y: number; r?: number; k: number; cor?: string }> = ({ x, y, r = 120, k, cor = "#fff0c4" }) =>
  k <= 0.01 ? null : (
    <g style={{ mixBlendMode: "screen" }}>
      <circle cx={x} cy={y} r={r * (0.7 + 0.3 * k)} fill={cor} opacity={0.6 * k} filter="url(#bri2)" />
    </g>
  );

export { st as ST5, COR };
