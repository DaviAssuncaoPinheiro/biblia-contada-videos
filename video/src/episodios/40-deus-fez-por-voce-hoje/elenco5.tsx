// Ep. 40, peças da PARTE 5 (o livramento): deserto, rocha, elmos espiando, escudo, nuvem de inveja, trono, rolo, setas, placa de madeira, relógio, ônibus, ponto, caixas.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Elmo39 } from "./kit40";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const T_ = { fontFamily: FONTE.titulo };
const nuvem = (x: number, y: number, s: number, a: number) => <path transform={`translate(${x + 14 * s_(a * 0.5 + x)} ${y}) scale(${s})`} d="M-150 34 Q-190 0 -138 -22 Q-124 -74 -68 -60 Q-26 -100 26 -68 Q82 -92 102 -46 Q156 -42 148 0 Q176 30 138 38 Z" fill="#fbf7ea" {...J} strokeWidth={3.5} />;

/** deserto claro; horizonte `h` */
export const Deserto5: React.FC<{ a: number; h?: number; sol?: number }> = ({ a, h = 700, sol = 1660 }) => <g><rect x={-500} y={-500} width={2900} height={2100} fill="#c4e4ec" /><circle cx={sol} cy={170} r={80} fill="#f6d365" {...J} />{nuvem(1120, 140, 0.9, a)}{nuvem(500, 280, 0.75, a)}
  <path d={`M-500 ${h - 40} Q0 ${h - 190} 500 ${h - 50} Q900 ${h - 160} 1360 ${h - 40} Q1800 ${h - 180} 2400 ${h - 70} L2400 1600 L-500 1600 Z`} fill="#dcc48a" {...J} />
  <path d={`M-500 ${h + 110} Q500 ${h + 40} 1100 ${h + 100} T2400 ${h + 80} L2400 1600 L-500 1600 Z`} fill="#ead29a" {...J} />
  {[[180, h + 230], [760, h + 300], [1330, h + 210], [1780, h + 320]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q30 -12 60 0 M${x + 110} ${y + 40} q24 -10 48 0`} stroke="#b98d55" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;

/** ROCHA grande; base no meio em (0,0), largura `w`, altura `h` */
export const Rocha5: React.FC<{ w: number; h: number; cor?: string }> = ({ w, h, cor = "#c79a68" }) => { const x = w / 2; return <g><path d={`M${-x} 0 L${-x * 0.94} ${-h * 0.56} Q${-x * 0.88} ${-h * 0.86} ${-x * 0.5} ${-h * 0.9} Q${-x * 0.14} ${-h * 1.06} ${x * 0.3} ${-h * 0.95} Q${x * 0.86} ${-h * 0.9} ${x * 0.9} ${-h * 0.6} L${x} 0 Z`} fill={cor} {...J} strokeWidth={7} /><path d={`M${-x * 0.5} ${-h * 0.9} Q${-x * 0.4} ${-h * 0.66} ${-x * 0.56} ${-h * 0.5} M${x * 0.3} ${-h * 0.95} L${x * 0.18} ${-h * 0.7} L${x * 0.36} ${-h * 0.52} M${x * 0.64} ${-h * 0.3} L${x * 0.5} ${-h * 0.14} M${-x * 0.3} ${-h * 0.26} l${x * 0.2} ${h * 0.08}`} fill="none" {...J} strokeWidth={5} opacity={0.45} /><path d={`M${-x * 0.82} ${-h * 0.62} Q${-x * 0.72} ${-h * 0.8} ${-x * 0.48} ${-h * 0.82}`} stroke="#e8c99a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>; };

/** só a cabeça de um soldado (ou do rei) espiando; origem = queixo */
export const Espiao5: React.FC<{ rei?: boolean; vira?: number }> = ({ rei, vira = -1 }) => <g><path d="M-52 -52 C-52 -100 52 -100 52 -52 C52 -20 34 2 0 2 C-34 2 -52 -20 -52 -52 Z" fill={PELE.media} {...J} /><path d="M-52 -46 C-44 -26 -20 -32 0 -28 C20 -32 44 -26 52 -46 C54 0 32 18 0 22 C-32 18 -54 0 -52 -46 Z" fill={rei ? "#2f2119" : "#3a2419"} {...J} /><g transform={`translate(${vira * 9} 0)`}>{[-18, 18].map((x) => <g key={x}><ellipse cx={x} cy={-52} rx={6} ry={7.5} fill={L} /><path d={`M${x - 11} ${x < 0 ? -72 : -65} L${x + 11} ${x < 0 ? -65 : -72}`} stroke={L} strokeWidth={4} strokeLinecap="round" /></g>)}</g>
  {rei ? <path d="M-48 -82 L-58 -138 L-30 -112 L-14 -150 L0 -116 L14 -150 L30 -112 L58 -138 L48 -82 Q0 -96 -48 -82 Z" fill="#edbd4f" {...J} /> : <g transform="translate(0 250)"><Elmo39 /></g>}</g>;

/** escudo redondo (na mão) */
export const Escudo5: React.FC = () => <g><circle r={44} fill="#c2513a" {...J} /><circle r={29} fill="#d9a441" {...J} strokeWidth={3.5} /><circle r={9} fill="#f6d365" {...J} strokeWidth={3} /></g>;

/** nuvenzinha de inveja: verde, com chuvinha; centro na origem, ~360x220 */
export const Inveja5: React.FC<{ a: number }> = ({ a }) => <g>{[-90, -20, 50, 110].map((x, i) => { const p = (a * 1.4 + i * 0.27) % 1; return <path key={x} d={`M${x} ${60 + p * 90} q10 16 0 24 q-12 -6 0 -24 Z`} fill="#8fb84a" {...J} strokeWidth={3} opacity={1 - p} />; })}<path d="M-150 44 Q-196 6 -140 -18 Q-132 -80 -66 -64 Q-30 -112 30 -74 Q92 -100 112 -46 Q176 -44 162 10 Q186 50 130 56 Q60 76 0 58 Q-70 78 -150 44 Z" fill="#a9c45c" {...J} strokeWidth={6} /><path d="M-92 -22 q18 -26 48 -16 M24 -38 q30 -10 46 14" stroke="#d3e59a" strokeWidth={11} fill="none" strokeLinecap="round" /></g>;

/** trono de madeira e dourado; base em (0,0), ~360x640 */
export const Trono5: React.FC = () => <g><path d="M-170 0 L-170 -520 Q-168 -640 0 -650 Q168 -640 170 -520 L170 0 Z" fill="#d9a441" {...J} strokeWidth={6} /><path d="M-122 -60 L-122 -500 Q-118 -584 0 -592 Q118 -584 122 -500 L122 -60 Z" fill="#8c302c" {...J} />{[-170, 170].map((x) => <circle key={x} cx={x} cy={-534} r={30} fill="#f6d365" {...J} />)}<path d="M-230 -190 L-150 -194 L-150 0 L-214 0 Z M230 -190 L150 -194 L150 0 L214 0 Z" fill="#b87c4c" {...J} /></g>;

/** ramo de flores (na mão) */
export const Flor5: React.FC = () => <g><path d="M0 10 Q-4 -30 -16 -56 M0 10 Q4 -36 18 -60 M0 10 L0 -72" stroke="#55803c" strokeWidth={6} fill="none" />{[[-16, -60, "#e2603f"], [18, -64, "#f6d365"], [0, -78, "#fffaf0"]].map(([x, y, c], i) => <g key={i}><circle cx={x as number} cy={y as number} r={15} fill={c as string} {...J} strokeWidth={3} /><circle cx={x as number} cy={y as number} r={4} fill={L} /></g>)}</g>;

/** rolo aberto "o que Davi fez de errado"; centro na origem, 440x500. `k` carimbo NADA */
export const Rolo5: React.FC<{ k: number }> = ({ k }) => <g><path d="M-200 -230 L200 -234 L204 230 L-196 234 Z" fill="#fffaf0" {...J} strokeWidth={5} />{[-236, 236].map((y) => <g key={y}><rect x={-228} y={y - 22} width={456} height={44} rx={22} fill="#e6c48c" {...J} strokeWidth={5} />{[-242, 242].map((x) => <circle key={x} cx={x} cy={y} r={16} fill="#a06a41" {...J} />)}</g>)}<text y={-132} fontSize={60} fill={L} textAnchor="middle" style={T_}>O QUE DAVI FEZ</text><text y={-66} fontSize={60} fill={L} textAnchor="middle" style={T_}>DE ERRADO</text>{[10, 80, 150].map((y, i) => <g key={y}><circle cx={-150} cy={y} r={9} fill={L} opacity={0.5} /><path d={`M-118 ${y} L${150 - i * 20} ${y - 2}`} stroke={L} strokeWidth={5} opacity={0.2} strokeLinecap="round" /></g>)}{k > 0 && <g transform={`translate(0 70) rotate(-11) scale(${k})`}><rect x={-170} y={-84} width={340} height={164} rx={18} fill="#fffaf0" stroke="#c8392b" strokeWidth={14} /><text y={52} fontSize={150} fill="#c8392b" textAnchor="middle" style={T_}>NADA</text></g>}</g>;

/** seta de madeira num poste; base do poste em (0,0); `l` -1 aponta pra esquerda */
export const Seta5: React.FC<{ txt: string; l: 1 | -1 }> = ({ txt, l }) => <g><path d="M-16 0 L-12 -380 L16 -380 L18 0 Z" fill="#a06a41" {...J} /><path d={`M${-l * 170} -440 L${l * 130} -446 L${l * 230} -374 L${l * 130} -306 L${-l * 170} -300 Z`} fill="#c98f5a" {...J} strokeWidth={6} /><text x={l * 10} y={-338} fontSize={104} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" textAnchor="middle" style={T_}>{txt}</text></g>;

/** placa de madeira em duas linhas, centro na origem, 800x300, com postes até +520 */
export const PlacaPedra5: React.FC = () => <g>{[-280, 280].map((x) => <path key={x} d={`M${x - 22} 100 L${x + 22} 100 L${x + 26} 520 L${x - 26} 520 Z`} fill="#8a5631" {...J} />)}<path d="M-400 -150 L396 -158 L404 148 L-392 156 Z" fill="#c98f5a" {...J} strokeWidth={8} /><path d="M-370 -52 q200 -14 420 0 M-360 60 q260 14 520 -4" stroke={L} strokeWidth={4} fill="none" opacity={0.25} />{[[-360, -118], [362, -124], [-354, 120], [366, 116]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#d9d2c6" {...J} />)}<text y={-28} fontSize={100} fill="#fffaf0" stroke={L} strokeWidth={11} paintOrder="stroke" textAnchor="middle" style={T_}>PEDRA DA</text><text y={108} fontSize={136} fill="#fffaf0" stroke={L} strokeWidth={12} paintOrder="stroke" textAnchor="middle" style={T_}>SEPARAÇÃO</text></g>;

/** martelo (na mão) */
export const Martelo5: React.FC<{ rot: number }> = ({ rot }) => <g transform={`rotate(${rot})`}><path d="M-8 20 L-7 -86 L9 -86 L10 20 Z" fill="#c98f5a" {...J} /><path d="M-40 -122 L44 -122 L44 -80 L-40 -80 Z" fill="#a9a39a" {...J} /></g>;

/** relógio grande; `g` = graus do ponteiro grande (diminuindo = voltando no tempo) */
export const Relogio5: React.FC<{ g: number }> = ({ g }) => <g><circle r={200} fill="#c98f5a" {...J} strokeWidth={8} /><circle r={164} fill="#fffaf0" {...J} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -150 L0 -126" stroke={L} strokeWidth={10} strokeLinecap="round" />)}<path transform={`rotate(${g / 12})`} d="M0 10 L0 -86" stroke={L} strokeWidth={18} strokeLinecap="round" /><path transform={`rotate(${g})`} d="M0 16 L0 -130" stroke="#c8392b" strokeWidth={13} strokeLinecap="round" /><circle r={18} fill={L} /><path d="M-120 -215 Q-200 -190 -228 -110" fill="none" stroke={L} strokeWidth={12} strokeLinecap="round" /><path d="M-258 -138 L-230 -100 L-196 -130" fill="none" stroke={L} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** casa de pedra com porta aberta; base em (0,0), 560x620 */
export const Casa5: React.FC = () => <g><path d="M-280 0 L-280 -560 L280 -566 L280 0 Z" fill="#f1dcb2" {...J} strokeWidth={6} /><path d="M-310 -560 L310 -566 L306 -626 L-306 -620 Z" fill="#e2705a" {...J} strokeWidth={6} /><path d="M-90 0 L-90 -360 Q0 -440 90 -360 L90 0 Z" fill="#6b4a33" {...J} strokeWidth={6} /><path d="M-90 -6 L-176 14 L-176 -368 L-90 -356 Z" fill="#a8683a" {...J} />{[-190, 190].map((x) => <rect key={x} x={x - 44} y={-450} width={88} height={88} rx={8} fill="#bfe4ee" {...J} />)}</g>;

/** poeirinha de corrida; origem no chão */
export const Poeira5: React.FC<{ a: number; l?: 1 | -1; s?: number }> = ({ a, l = 1, s = 1 }) => <g transform={`scale(${s})`}>{[0, 1, 2, 3].map((i) => { const p = (a * 1.8 + i / 4) % 1; return <circle key={i} cx={l * (20 + p * 190)} cy={-24 - p * 60 - (i % 2) * 20} r={20 + p * 30} fill="#f6e6bd" {...J} strokeWidth={3.5} opacity={1 - p} />; })}</g>;

/** ônibus de lado, frente pra direita; rodas no chão em (0,0), ~900x440 */
export const Onibus5: React.FC<{ a: number }> = ({ a }) => <g transform={`translate(0 ${4 * s_(a * 22)})`}><path d="M-450 -70 L-450 -400 Q-448 -440 -400 -440 L330 -440 Q420 -438 446 -300 L452 -70 Z" fill="#f2b84b" {...J} strokeWidth={8} />{[-410, -250, -90, 70].map((x) => <rect key={x} x={x} y={-396} width={134} height={140} rx={16} fill="#bfe4ee" {...J} strokeWidth={6} />)}<path d="M240 -396 L334 -396 Q390 -390 410 -256 L240 -256 Z" fill="#bfe4ee" {...J} strokeWidth={6} /><path d="M-450 -200 L448 -200" stroke="#fffaf0" strokeWidth={34} /><circle cx={436} cy={-130} r={22} fill="#fffaf0" {...J} />{[-270, 270].map((x) => <g key={x} transform={`translate(${x} -68) rotate(${a * 500})`}><circle r={68} fill="#3b2f3a" {...J} strokeWidth={7} /><circle r={28} fill="#d9d2c6" {...J} /><path d="M-24 0 L24 0 M0 -24 L0 24" stroke={L} strokeWidth={5} /></g>)}</g>;
/** placa de ponto de ônibus; base em (0,0) */
export const Ponto5: React.FC = () => <g><path d="M-12 0 L-10 -560 L10 -560 L12 0 Z" fill="#8c8174" {...J} /><rect x={-96} y={-720} width={192} height={176} rx={28} fill="#5f86ad" {...J} strokeWidth={6} /><g transform="translate(0 -632)"><rect x={-60} y={-44} width={120} height={76} rx={14} fill="#fffaf0" {...J} /><path d="M-44 -26 L-8 -26 L-8 0 L-44 0 Z M8 -26 L44 -26 L44 0 L8 0 Z" fill="#5f86ad" /><circle cx={-32} cy={38} r={12} fill="#fffaf0" {...J} strokeWidth={3} /><circle cx={32} cy={38} r={12} fill="#fffaf0" {...J} strokeWidth={3} /></g></g>;

/** caixa de problema; centro na origem, 460x240 */
export const Caixa5: React.FC<{ txt: string; cor: string }> = ({ txt, cor }) => <g><path d="M-230 -118 L230 -122 L234 118 L-226 122 Z" fill={cor} {...J} strokeWidth={8} /><path d="M-30 -120 L-28 -44 L30 -45 L30 -121" fill="none" {...J} strokeWidth={5} opacity={0.5} /><text y={72} fontSize={92} fill="#fffaf0" stroke={L} strokeWidth={9} paintOrder="stroke" textAnchor="middle" style={T_}>{txt}</text></g>;

/** moita alta (separa os dois lados); base em (0,0), ~300x520 */
export const Moita5: React.FC = () => { const c: [number, number, number][] = [[-70, -90, 100], [76, -110, 96], [-20, -210, 110], [56, -290, 88], [-52, -340, 84], [6, -430, 80], [0, -110, 100]]; return <g><g fill={L} stroke={L} strokeWidth={10}>{c.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g><g fill="#7fb865">{c.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>{c.slice(0, 6).map(([x, y], i) => <path key={i} d={`M${x - 36} ${y} q18 -22 36 0 q18 -22 36 0`} fill="none" stroke={L} strokeWidth={4} opacity={0.4} strokeLinecap="round" />)}</g>; };
