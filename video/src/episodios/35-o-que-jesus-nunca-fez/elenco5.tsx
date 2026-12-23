// Ep. 35 — PARTE 5: peças do item 3 (Zaqueu): escada/porta das exigências, costas do povo, turbante torto, banca, moedas, saco, cartões, calendário e portas.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Ps } from "./comum";
import { Prata30, ZAQUEU35 } from "./kit35";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T: React.FC<{ x?: number; y?: number; t: number; c?: string; children: React.ReactNode }> = ({ x = 0, y = 0, t, c = L, children }) => <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={t} fill={c} textAnchor="middle">{children}</text>;

/** turbante do Zaqueu solto (coordenadas locais da pessoa), com giro `rot` em volta do topo da cabeça */
export const Turbante5: React.FC<{ rot?: number; dy?: number }> = ({ rot = 0, dy = 0 }) => <g transform={`translate(0 ${dy}) rotate(${rot} 0 -330)`} {...J} strokeWidth={4} fill="#f2c94c"><path d="M52 -324 C66 -314 70 -292 66 -270 C60 -266 52 -270 52 -280 Z" /><path d="M-58 -312 C-72 -356 -38 -384 0 -384 C38 -384 72 -356 58 -312 C40 -328 -40 -328 -58 -312 Z" /><path d="M-60 -332 C-30 -354 20 -358 60 -342 M-56 -350 C-28 -370 14 -374 50 -362" fill="none" strokeWidth={3} opacity={0.6} /></g>;
type PsP = React.ComponentProps<typeof Ps>;
/** ZAQUEU; `torto` em graus solta o turbante e entorta */
export const Zaca: React.FC<Partial<PsP> & { id: string; a: number; x: number; y: number; s: number; torto?: number }> = ({ torto, ...p }) => torto === undefined
  ? <Ps {...ZAQUEU35} {...(p as PsP)} />
  : <Ps {...ZAQUEU35} {...(p as PsP)} cabeca="nenhum" cabeloTipo="curto" frente={<g transform={`rotate(${p.incl ?? 0} 0 -246)`}><Turbante5 rot={torto} /></g>} />;

/** pessoa DE COSTAS (parede de gente); pés em (0,0), ~372. `halo` = é Jesus */
export const Costas5: React.FC<{ tunica: string; cabelo?: string; veu?: string; faixa?: string; halo?: boolean; manto?: string; curto?: boolean }> = ({ curto, tunica, cabelo = "#4a2f1f", veu, faixa = "#8a5631", halo, manto }) => <g>
  {halo && <g><circle cy={-300} r={82} fill="#f8dc8f" stroke="#c99538" strokeWidth={4} /><circle cy={-300} r={70} fill="none" stroke="#c99538" strokeWidth={2.6} strokeDasharray="2 10" strokeLinecap="round" /></g>}
  {[-1, 1].map((l) => <ellipse key={l} cx={l * 28} cy={-9} rx={19} ry={11} fill={PELE.media} {...J} />)}
  {[-1, 1].map((l) => <g key={l}><circle cx={l * 70} cy={-112} r={13} fill={PELE.media} {...J} /><path d={`M${l * 40} -232 Q${l * 76} -220 ${l * 84} -124 L${l * 56} -116 Z`} fill={tunica} {...J} /></g>)}
  <path d="M-30 -246 C-52 -240 -60 -226 -56 -200 C-56 -130 -68 -62 -76 -26 C-44 -14 44 -14 76 -26 C68 -62 56 -130 56 -200 C60 -226 52 -240 30 -246 Z" fill={tunica} {...J} />
  <path d="M-55 -166 Q0 -152 55 -166 L56 -148 Q0 -134 -56 -148 Z" fill={faixa} {...J} />
  {manto && <path d="M-58 -222 L-26 -246 L62 -150 L54 -116 Z" fill={manto} {...J} />}
  <path d="M-22 -130 Q-28 -80 -38 -34 M20 -130 Q24 -84 34 -34" fill="none" stroke={L} strokeWidth={2.6} opacity={0.4} />
  {curto ? <g>{[-1, 1].map((l) => <ellipse key={l} cx={l * 52} cy={-296} rx={8} ry={11} fill={PELE.morena} {...J} />)}<path d="M-54 -296 C-58 -376 58 -376 54 -296 C48 -262 24 -250 0 -250 C-24 -250 -48 -262 -54 -296 Z" fill={cabelo} {...J} /></g> : veu ? <path d="M-56 -320 C-58 -384 58 -384 56 -320 C62 -270 72 -226 66 -204 Q0 -182 -66 -204 C-72 -226 -62 -270 -56 -320 Z" fill={veu} {...J} /> : <path d="M-54 -302 C-58 -378 58 -378 54 -302 C60 -266 56 -236 46 -222 Q0 -238 -46 -222 C-56 -236 -60 -266 -54 -302 Z" fill={cabelo} {...J} />}
  <path d={veu ? "M-30 -350 Q-44 -290 -40 -220" : "M-20 -352 Q-36 -300 -30 -240 M16 -356 Q34 -300 28 -238"} fill="none" stroke={L} strokeWidth={2.6} opacity={0.35} />
</g>;

/** pilha de moedas de prata: `n` moedas em colunas, base (0,0) */
export const Pilha5: React.FC<{ n: number; cols?: number; s?: number }> = ({ n, cols = 3, s = 1 }) => <g transform={`scale(${s})`}>{Array.from({ length: Math.floor(n) }, (_, i) => { const c = i % cols, l = Math.floor(i / cols); return <g key={i} transform={`translate(${(c - (cols - 1) / 2) * 60 + (l % 2) * 6} ${-l * 19 - 12})`}><path d="M-30 0 L-30 10 Q0 24 30 10 L30 0 Z" fill="#aab2b9" {...J} strokeWidth={4} /><ellipse rx={30} ry={12} fill="#e4e8ea" {...J} strokeWidth={4} /></g>; })}</g>;
export const Moeda5: React.FC<{ x: number; y: number; s?: number; g?: number }> = ({ x, y, s = 1, g = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Prata30 gira={g} /></g>;
/** balcão de cobrança: tampo em y=0, frente até 400 */
export const Banca5: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <g><path d={`M${x0 + 20} ${y + 40} L${x1 - 20} ${y + 40} L${x1 - 20} ${y + 500} L${x0 + 20} ${y + 500} Z`} fill="#c98a5a" {...J} strokeWidth={7} /><path d={`M${x0} ${y} L${x1} ${y} L${x1} ${y + 50} L${x0} ${y + 50} Z`} fill="#a86b3c" {...J} strokeWidth={7} />{[0.04, 0.73].map((k) => <rect key={k} x={x0 + (x1 - x0) * k + 10} y={y + 90} width={(x1 - x0) * 0.2} height={300} rx={12} fill="#d79b69" {...J} />)}</g>;
/** carimbo de madeira segurado na mão (origem = mão) */
export const Selo5: React.FC = () => <g transform="translate(10 0)"><path d="M-9 -34 Q-18 -56 0 -56 Q18 -56 9 -34 L9 4 L-9 4 Z" fill="#a86b3c" {...J} strokeWidth={3.5} /><path d="M-24 4 L24 4 L26 24 L-26 24 Z" fill="#c8392b" {...J} strokeWidth={3.5} /></g>;
/** saco de dinheiro ~200, base (0,0); `aberto` mostra moedas na boca */
export const Saco5: React.FC<{ s?: number; aberto?: boolean; rot?: number }> = ({ s = 1, aberto, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-40 -130 Q-118 -70 -96 -18 Q-80 4 0 4 Q80 4 96 -18 Q118 -70 40 -130 Z" fill="#c9a06a" {...J} strokeWidth={6} />
  {aberto ? <g><ellipse cy={-138} rx={56} ry={20} fill="#8a6a48" {...J} />{[[-24, -146], [14, -154], [32, -138], [-4, -136]].map(([x, y], i) => <Moeda5 key={i} x={x} y={y} s={0.75} />)}</g> : <g><path d="M-38 -128 Q-60 -176 -22 -168 Q0 -184 20 -168 Q62 -178 38 -128 Z" fill="#c9a06a" {...J} strokeWidth={6} /><path d="M-44 -130 Q0 -112 44 -130" fill="none" stroke="#c8392b" strokeWidth={13} strokeLinecap="round" /></g>}
  <circle cy={-60} r={30} fill="#e4e8ea" {...J} /><circle cy={-60} r={17} fill="none" {...J} strokeWidth={4} /></g>;

/** escada das exigências: 4 degraus subindo pra direita, porta no alto com a lista. base x=0 (1º degrau), y=0 chão. `k` 0..4 degraus, `q` 0..3 itens */
export const Escada5: React.FC<{ k: number; q: number }> = ({ k, q }) => <g>
  {["SE|ARRUMA", "PARA DE|ERRAR", "ENTENDE|TUDO", "AÍ PODE|VIR"].map((t, i) => { const u = Math.max(0, Math.min(1.08, k - i)), x = i * 190, h = 130 + i * 120; return u <= 0 ? null : <g key={i} transform={`translate(${x} 0) scale(1 ${u})`}><path d={`M0 0 L0 ${-h} L${i === 3 ? 460 : 200} ${-h} L${i === 3 ? 460 : 200} 0 Z`} fill={["#f2dcae", "#ecd3a0", "#e6c994", "#e0c088"][i]} {...J} strokeWidth={7} />{t.split("|").map((l, j) => <T key={j} x={i === 3 ? 72 : 98} y={-h + 52 + j * 46} t={44}>{l}</T>)}</g>; })}
  {k > 3.3 && <g transform="translate(850 -490)"><path d="M-150 0 L-150 -350 Q0 -420 150 -350 L150 0 Z" fill="#a86b3c" {...J} strokeWidth={8} /><circle cx={112} cy={-150} r={14} fill="#f2c94c" {...J} /><g transform="translate(-6 -200) rotate(-2)"><path d="M-118 -130 L118 -134 L122 140 L-114 144 Z" fill="#fffaf0" {...J} strokeWidth={6} /><T y={-80} t={46} c="#c8392b">EXIGÊNCIAS</T>{["SEM ERRO", "SEM DÚVIDA", "SEM ATRASO"].map((t, i) => q > i ? <g key={t} transform={`translate(0 ${-18 + i * 62})`}><rect x={-104} y={-28} width={30} height={30} fill="#fffaf0" {...J} /><text x={-62} y={0} fontFamily={FONTE.titulo} fontSize={32} fill={L}>{t}</text></g> : null)}</g></g>}
</g>;

/** cartão numerado 600×600, centro (0,0) */
export const Cartao5: React.FC<{ n: number; txt: string; cor: string; children?: React.ReactNode; id: string; h?: number }> = ({ n, txt, cor, children, id, h = 600 }) => <g>
  <path d={`M-300 ${-h / 2} L298 ${-h / 2 - 6} L304 ${h / 2} L-296 ${h / 2 + 6} Z`} fill={cor} {...J} strokeWidth={9} />
  <clipPath id={id}><rect x={-286} y={-h / 2 + 14} width={572} height={h - 28} /></clipPath><g clipPath={`url(#${id})`}>{children}</g>
  <circle cx={-222} cy={-h / 2 + 76} r={56} fill="#fffaf0" {...J} strokeWidth={8} /><T x={-222} y={-h / 2 + 108} t={94} c="#c8392b">{n}</T>
  <T x={66} y={-h / 2 + 108} t={txt.length > 10 ? 62 : 84}>{txt}</T></g>;

/** calendário de parede 860×600, centro (0,0) */
export const Calendario5: React.FC = () => <g>
  <path d="M-430 -300 L428 -306 L434 300 L-426 306 Z" fill="#fffaf0" {...J} strokeWidth={8} /><path d="M-430 -300 L428 -306 L428 -200 L-430 -194 Z" fill="#c8392b" {...J} strokeWidth={8} />
  {[-260, 0, 260].map((x) => <path key={x} d={`M${x} -330 l0 60`} stroke={L} strokeWidth={18} strokeLinecap="round" />)}
  {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <T key={i} x={-360 + i * 120} y={-222} t={54} c="#fffaf0">{d}</T>)}
  {Array.from({ length: 28 }, (_, i) => { const x = -360 + (i % 7) * 120, y = -140 + Math.floor(i / 7) * 120; return <g key={i}><rect x={x - 52} y={y - 46} width={104} height={100} rx={10} fill="#f6ecd4" />{i < 9 && <path d={`M${x - 28} ${y - 24} l56 56 M${x + 28} ${y - 24} l-56 56`} stroke="#d8392b" strokeWidth={12} strokeLinecap="round" />}{i >= 9 && <T x={x} y={y + 20} t={44} c="#b7a582">{i + 1}</T>}</g>; })}
</g>;
/** plaquinha "SEGUNDA EU VOLTO" 420×210, borda esquerda em x=0, centro em y=0 */
export const Plaquinha5: React.FC = () => <g><path d="M0 -105 L418 -110 L424 104 L6 110 Z" fill="#ffd98a" {...J} strokeWidth={8} /><T x={212} y={-14} t={88}>SEGUNDA</T><T x={212} y={76} t={82} c="#c8392b">EU VOLTO</T></g>;

/** porta de casa 440×900, base (0,0) centro. `abre` = vão aberto com luz */
export const Porta5: React.FC<{ abre?: boolean }> = ({ abre }) => <g><path d="M-260 0 L-260 -940 L260 -940 L260 0 Z" fill="#a86b3c" {...J} strokeWidth={8} />
  {abre ? <g><path d="M-220 0 L-220 -900 L220 -900 L220 0 Z" fill="#cdeaf2" {...J} /><path d="M-216 -220 Q0 -300 216 -220 L216 0 L-216 0 Z" fill="#b9d59a" {...J} /><circle cx={110} cy={-740} r={60} fill="#ffe08a" {...J} /><path d="M220 0 L220 -900 L330 -850 L330 60 Z" fill="#c98a5a" {...J} strokeWidth={8} /><circle cx={246} cy={-420} r={16} fill="#f2c94c" {...J} /></g>
    : <g><path d="M-220 0 L-220 -900 L220 -900 L220 0 Z" fill="#c98a5a" {...J} strokeWidth={6} />{[-820, -420].map((y) => <rect key={y} x={-160} y={y} width={320} height={340} rx={14} fill="#d79b69" {...J} />)}<circle cx={-170} cy={-440} r={18} fill="#f2c94c" {...J} /></g>}</g>;
/** cabelo bagunçado (coordenadas locais da pessoa): topetes pra todo lado, na cor do cabelo */
export const Bagunca5: React.FC<{ a: number; cor?: string }> = ({ a, cor = "#2f2119" }) => <g transform={`rotate(${2 * s_(a * 7)} 0 -340)`}><path d="M-52 -330 L-72 -368 L-38 -354 L-34 -386 L-10 -360 L8 -392 L18 -360 L48 -378 L40 -350 L70 -352 L50 -326 C24 -348 -26 -348 -52 -330 Z" fill={cor} {...J} strokeWidth={4} /></g>;
