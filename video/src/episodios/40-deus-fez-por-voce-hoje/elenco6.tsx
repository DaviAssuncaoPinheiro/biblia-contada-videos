// Ep. 40 — peças da PARTE 6 (A MÚSICA): carta 4, livro fechado, balão de pensamento com o juiz-sombra, estante, folhas, livro aberto, bebê, celular e mãos.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T = (p: React.SVGProps<SVGTextElement>) => <text fontFamily={FONTE.titulo} textAnchor="middle" {...p} />;

/** verso e frente da carta "4"; centro na origem, 520x660 */
export const Carta4: React.FC<{ frente: boolean }> = ({ frente }) => <g>
  <path d="M-260 -330 L256 -334 L264 326 L-254 332 Z" fill="#fffaf0" {...J} strokeWidth={9} />
  {frente ? <g><rect x={-218} y={-288} width={436} height={440} rx={18} fill="#f3cfc0" {...J} strokeWidth={6} />
    {[[-90, 40, "#c8392b"], [80, -90, "#3f8a5c"], [70, 90, "#4f7f96"], [-100, -160, "#e0962f"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(1.15)`}><path d="M22 0 L22 -90 Q58 -80 56 -44" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" /><path d="M22 0 L22 -90 Q58 -80 56 -44" fill="none" stroke={c as string} strokeWidth={8} strokeLinecap="round" /><ellipse cy={4} rx={30} ry={22} fill={c as string} {...J} /></g>)}
    <T y={296} fontSize={150} fill="#c8392b">4</T></g>
    : <g><rect x={-218} y={-288} width={436} height={576} rx={18} fill="#e9c27e" {...J} strokeWidth={6} />{[-150, 0, 150].map((y) => <path key={y} d={`M0 ${y - 50} L40 ${y} L0 ${y + 50} L-40 ${y} Z`} fill="#fbe7bd" {...J} />)}</g>}
</g>;

/** livro fechado, deitado de frente; base em (0,0), ~640x250. `abre` levanta a capa um pouco (as notas saem da fresta) */
export const LivroFechado6: React.FC<{ abre?: number }> = ({ abre = 0 }) => <g>
  <path d="M-320 -40 L320 -40 L320 0 L-320 0 Z" fill="#7a4526" {...J} strokeWidth={7} />
  <path d="M-300 -130 L312 -130 L312 -40 L-300 -40 Z" fill="#fff6e0" {...J} />
  {[-106, -84, -62].map((y) => <path key={y} d={`M-290 ${y} L300 ${y}`} stroke="#c9b48a" strokeWidth={4} />)}
  <g transform={`rotate(${-9 * abre} -320 -130)`}><path d="M-326 -196 L322 -196 L322 -130 L-326 -130 Z" fill="#8a5a3a" {...J} strokeWidth={7} /><path d="M-290 -163 L286 -163" stroke="#f2d98a" strokeWidth={10} strokeLinecap="round" /></g>
</g>;

/** nuvem de pensamento (contorno único); centro (0,0), raio rx x ry */
export const Nuvem6: React.FC<{ rx?: number; ry?: number; a?: number; fill?: string }> = ({ rx = 420, ry = 320, a = 0, fill = "#f4f1fb" }) => {
  const cs = Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2; return [Math.cos(g) * rx * 0.82, Math.sin(g) * ry * 0.82, Math.min(rx, ry) * (0.25 + 0.03 * s_(i * 2.3 + a * 2))] as const; });
  return <g><g fill={L} stroke={L} strokeWidth={14}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g><g fill={fill}>{cs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}<ellipse rx={rx * 0.86} ry={ry * 0.86} /></g></g>;
};

/** o "deus" que a pessoa IMAGINA: um juiz-sombra sem rosto, de braço cruzado. Pés em (0,0), ~430 de altura. `vira` -1..1 balança a cabeça; `cai` 0..1 ombros caídos */
export const JuizSombra6: React.FC<{ vira?: number; cai?: number }> = ({ vira = 0, cai = 0 }) => { const c = "#8e8aa8", e = "#77739a"; return <g>
  <path d={`M-70 ${-270 + 16 * cai} Q0 ${-300 + 16 * cai} 70 ${-270 + 16 * cai} Q120 -250 118 -170 L150 0 L-150 0 L-118 -170 Q-120 -250 -70 ${-270 + 16 * cai} Z`} fill={c} {...J} strokeWidth={6} />
  <g transform={`translate(${vira * 30} ${26 * cai}) rotate(${vira * 8 + 10 * cai} 0 -290)`}><circle cy={-352} r={74} fill={c} {...J} strokeWidth={6} /><path d="M-48 -386 Q-30 -410 0 -412" stroke="#b4b1c9" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
  <path d={`M-108 ${-232 + 14 * cai} Q-122 -150 -60 -146 L76 -188 L92 -148 L-56 -112 Q-150 -108 -128 -212 Z`} fill={e} {...J} />
  <path d={`M108 ${-232 + 14 * cai} Q124 -146 62 -138 L-74 -176 L-92 -138 L58 -102 Q150 -104 130 -212 Z`} fill={e} {...J} />
  <ellipse cx={84} cy={-168} rx={22} ry={19} fill={c} {...J} /><ellipse cx={-84} cy={-156} rx={22} ry={19} fill={c} {...J} />
</g>; };

/** alfinete gigante; origem = mão, ponta em (comp,0) */
export const Alfinete6: React.FC<{ comp?: number; rot?: number }> = ({ comp = 190, rot = 0 }) => <g transform={`rotate(${rot})`}><path d={`M-6 0 L${comp} 0`} stroke={L} strokeWidth={15} strokeLinecap="round" /><path d={`M-6 0 L${comp - 6} 0`} stroke="#d5dde2" strokeWidth={7} strokeLinecap="round" /><circle cx={-12} r={21} fill="#e2453a" {...J} /><circle cx={-18} cy={-8} r={6} fill="#fff" /></g>;

/** prateleira com livros em pé; topo da tábua em y=0, de x=-960 a 960. Deixa um vão no meio (|x|<260) */
export const Estante6: React.FC = () => <g>
  <path d="M-1000 0 L1000 0 L1000 50 L-1000 50 Z" fill="#a8683a" {...J} strokeWidth={6} />
  {[-700, 700].map((x) => <path key={x} d={`M${x - 20} 50 L${x + 20} 50 L${x} 140 Z`} fill="#8a5631" {...J} />)}
  {[[-900, 300, 90, "#c2513a"], [-800, 360, 76, "#e0b04a"], [-716, 320, 100, "#4f7f96"], [-600, 390, 80, "#7d4b8f"], [-506, 300, 70, "#d98a5f"], [-420, 350, 96, "#3f8a5c"], [330, 330, 90, "#e0962f"], [430, 380, 74, "#5f9fb0"], [516, 300, 104, "#b9795a"], [636, 360, 80, "#c2513a"], [730, 320, 96, "#8fb84a"], [840, 370, 70, "#4f6f95"]].map(([x, h, w, c], i) => <g key={i}><path d={`M${x} 0 L${x} ${-(h as number)} L${(x as number) + (w as number)} ${-(h as number)} L${(x as number) + (w as number)} 0 Z`} fill={c as string} {...J} /><path d={`M${(x as number) + 14} ${-(h as number) + 40} l${(w as number) - 28} 0 M${(x as number) + 14} -40 l${(w as number) - 28} 0`} stroke="#fffaf0" strokeWidth={8} opacity={0.7} /></g>)}
</g>;

/** teia fofinha de canto com uma aranhinha sorridente; canto em (0,0), abre para baixo à esquerda */
export const Teia6: React.FC<{ a: number }> = ({ a }) => <g>
  <g fill="none" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round">{["M0 0 L-190 20", "M0 0 L-150 120", "M0 0 L-30 180", "M-60 6 Q-52 30 -48 38 Q-30 50 -10 58", "M-126 14 Q-108 60 -100 80 Q-60 100 -20 120"].map((d) => <path key={d} d={d} />)}</g>
  <g transform={`translate(-150 ${150 + 10 * s_(a * 3)})`}><path d="M0 -36 L0 -130" stroke="#fffaf0" strokeWidth={4} />{[-1, 1].map((l) => <path key={l} d={`M${l * 20} -8 l${l * 26} -14 M${l * 24} 6 l${l * 30} 0 M${l * 20} 20 l${l * 24} 16`} {...J} fill="none" />)}<circle r={32} fill="#8a6a9c" {...J} /><circle cx={-11} cy={-4} r={6} fill="#fff" /><circle cx={11} cy={-4} r={6} fill="#fff" /><circle cx={-10} cy={-3} r={3} fill={L} /><circle cx={12} cy={-3} r={3} fill={L} /><path d="M-10 12 q10 8 20 0" fill="none" {...J} strokeWidth={3.5} /></g>
</g>;

/** folha solta numerada; centro na origem, 380x500. `carimbo` 0..1 bate BRONCA */
export const FolhaNum6: React.FC<{ n: number; carimbo?: number; marca?: boolean }> = ({ n, carimbo = 0 }) => <g>
  <path d="M-190 -250 L188 -256 L196 248 L-184 254 Z" fill="#fbf1d6" {...J} strokeWidth={7} />
  <T y={-142} fontSize={118} fill="#c8392b">{n}</T>
  {[-80, -28, 24, 76, 128, 180].map((y, i) => <path key={y} d={`M-134 ${y} q40 -8 80 0 t80 0 t${i % 2 ? 60 : 100} 0`} stroke={L} strokeWidth={7} opacity={0.25} fill="none" strokeLinecap="round" />)}
  {carimbo > 0 && <g transform={`translate(0 44) rotate(${n % 2 ? -13 : 11}) scale(${1 + 1.4 * (1 - Math.min(1, carimbo))})`} opacity={Math.min(1, carimbo * 1.5)}><rect x={-176} y={-62} width={352} height={124} rx={14} fill="#fbf1d6" opacity={0.9} /><rect x={-176} y={-62} width={352} height={124} rx={14} fill="none" stroke="#c8392b" strokeWidth={13} /><T y={34} fontSize={98} fill="#c8392b">BRONCA</T></g>}
</g>;

/** livro aberto grande; dobra em (0,0), ~1500x340 para baixo */
export const LivroAberto6: React.FC<{ marca?: boolean }> = ({ marca }) => <g>
  <path d="M-790 30 Q-400 -70 0 0 Q400 -70 790 30 L806 380 Q400 300 0 372 Q-400 300 -806 380 Z" fill="#7a4526" {...J} strokeWidth={9} />
  <path d="M-750 6 Q-390 -92 0 -22 Q390 -92 750 6 L764 336 Q390 258 0 330 Q-390 258 -764 336 Z" fill="#fffaf0" {...J} strokeWidth={6} />
  <path d="M0 -22 L0 330" {...J} strokeWidth={6} />
  {[50, 110, 170, 230].map((y) => <path key={y} d={`M-680 ${y} Q-380 ${y - 80} -70 ${y - 16} M70 ${y - 16} Q380 ${y - 80} 680 ${y}`} stroke={L} strokeWidth={9} opacity={0.2} fill="none" strokeLinecap="round" />)}
  {marca && <g><path d="M90 92 Q380 30 660 98" stroke="#f7d24a" strokeWidth={74} fill="none" opacity={0.85} strokeLinecap="round" /><path d="M110 96 Q380 36 640 100" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><T x={380} y={214} fontSize={104} fill="#c8392b">3:17</T><T x={-380} y={168} fontSize={104} fill={L}>SOFONIAS</T></g>}
</g>;

/** bebê enrolado (mesmas medidas do Bebe40): chora, ouve (olhos abertos) ou sorri */
export const Bebe6: React.FC<{ estado: "chora" | "ouve" | "sorri"; a?: number }> = ({ estado, a = 0 }) => <g>
  <path d="M-120 20 Q-120 -56 -40 -60 L80 -44 Q140 -20 126 34 Q100 78 0 76 Q-100 78 -120 20 Z" fill="#bfe0e6" {...J} strokeWidth={3} />
  <path d="M-10 -58 Q-34 10 6 74 M50 -50 Q30 10 62 66" fill="none" stroke={L} strokeWidth={2} opacity={0.4} />
  <circle cx={-72} cy={-14} r={56} fill={PELE.media} {...J} strokeWidth={3} />
  <path d="M-84 -66 q8 -18 22 -6" fill="none" {...J} strokeWidth={3} />
  <g opacity={0.6}><ellipse cx={-104} cy={4} rx={10} ry={6} fill={M.rosa} /><ellipse cx={-42} cy={4} rx={10} ry={6} fill={M.rosa} /></g>
  {estado === "chora" ? <g><path d="M-98 -22 l16 6 l-16 6 M-48 -22 l-16 6 l16 6" fill="none" {...J} strokeWidth={3.4} /><ellipse cx={-73} cy={14} rx={11 + 2 * s_(a * 18)} ry={13} fill="#7a2f2a" {...J} strokeWidth={2.4} />{[-1, 1].map((l) => <path key={l} transform={`translate(${-73 + l * 34} ${-2 + ((a * 1.6 + l * 0.3) % 1) * 26})`} d="M0 -8 q7 11 0 16 q-7 -5 0 -16 z" fill="#8fd0ee" {...J} strokeWidth={1.6} />)}</g>
    : estado === "ouve" ? <g>{[-91, -55].map((x) => <g key={x}><ellipse cx={x} cy={-15} rx={8} ry={10} fill={L} /><circle cx={x - 2} cy={-19} r={3.2} fill="#fff" /></g>)}<ellipse cx={-73} cy={12} rx={5} ry={6} fill="#7a2f2a" {...J} strokeWidth={2} /></g>
      : <g><path d="M-101 -12 q9 -12 18 0 M-63 -12 q9 -12 18 0" fill="none" {...J} strokeWidth={3.6} /><path d="M-90 6 q17 22 34 0 Z" fill="#7a2f2a" {...J} strokeWidth={2.4} /></g>}
</g>;

/** dedos (mão por cima de um objeto ou ombro); centro na origem */
export const Dedos6: React.FC<{ pele?: string; rx?: number; ry?: number; rot?: number }> = ({ pele = PELE.media, rx = 15, ry = 13, rot = 0 }) => <g transform={`rotate(${rot})`}><ellipse rx={rx} ry={ry} fill={pele} {...J} strokeWidth={3} /><path d={`M${-rx * 0.35} ${-ry * 0.2} l0 ${ry} M${rx * 0.3} ${-ry * 0.2} l0 ${ry}`} stroke={L} strokeWidth={1.8} fill="none" strokeLinecap="round" /></g>;

/** celular de frente (origem = centro), ~76x136; `vazio` mostra o zero de mensagens */
export const Fone6: React.FC<{ vazio?: boolean }> = ({ vazio }) => <g><rect x={-40} y={-70} width={80} height={140} rx={13} fill="#2f2a3a" {...J} strokeWidth={2.6} />{vazio && <g><rect x={-33} y={-58} width={66} height={114} rx={6} fill="#f3ead6" /><T y={6} fontSize={52} fill="#8e8aa8">0</T><T y={28} fontSize={11.5} fill={L}>MENSAGENS</T></g>}</g>;

/** porta aberta com luz; base em (0,0), ~440x720 */
export const Porta6: React.FC = () => <g><path d="M-250 0 L-250 -700 L250 -700 L250 0 Z" fill="#c98f5a" {...J} strokeWidth={7} /><path d="M-204 0 L-204 -656 L204 -656 L204 0 Z" fill="#fff3bf" {...J} strokeWidth={6} /><path d="M204 0 L300 40 L300 -690 L204 -656 Z" fill="#a8683a" {...J} strokeWidth={6} /><circle cx={278} cy={-320} r={13} fill="#f2c94c" {...J} /></g>;

/** nuvenzinhas de estouro a partir da origem; k 0..1 */
export const Estouro6: React.FC<{ k: number }> = ({ k }) => k <= 0 || k >= 1 ? null : <g opacity={1 - k * k}>{Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2, r = 130 + 520 * k; return <g key={i} transform={`translate(${Math.cos(g) * r} ${Math.sin(g) * r * 0.72}) scale(${1 - 0.6 * k})`}><circle r={46 + (i % 3) * 16} fill={i % 3 === 0 ? "#8e8aa8" : "#f4f1fb"} {...J} /></g>; })}</g>;
