// Kit do ep. 39 ("4 pessoas que ninguém escolheria"): quintal de Jessé, muro de Jericó, mesa do cobrador e a estrada da viagem.
// Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, TUDO DE DIA e claro.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
export { JESUS2 } from "../../estilo/v2/pessoa2";
export { Balao, Campo27, Folha26, FundoRaios, J27, Lupa26, Nair, Placa, Quadrinho, Ze } from "../27-nao-vai-existir-no-ceu/kit27";
export { Bia, Celular29, Rafa, Sofa29, Tio } from "../29-o-que-deus-nao-faz-por-voce/kit29";
export { DAVI31 } from "../31-os-livros-que-deus-tem/kit31";
export { Ovelhinha33, Rebanho33, Sala33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
export { Coracao32 } from "../32-o-que-jesus-ta-fazendo-agora/kit32";
export { PAULO34 } from "../34-o-que-voce-leva-pro-ceu/kit34";
export { POVO35 } from "../35-o-que-jesus-nunca-fez/kit35";
export { Interroga37 } from "../37-perguntas-que-deus-te-faz/kit37";
export { Ajoelha38, Dedo38, Etiqueta38, HOMENS38, JesusSenta38, MesaBaixa38, PERFUME38, Rua38, Samaria38, SIMAO38 } from "../38-mulheres-que-todo-mundo-julgou/kit38";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ elenco (use <Ps {...X}>). Davi = DAVI31, Paulo = PAULO34
/** SAMUEL, profeta velho (use objD={<Chifre39 />}) */
export const SAMUEL39: Pre = { tunica: "#f0e4c8", faixa: "#7a5490", manto: { tipo: "capa", cor: "#8f79b0", cor2: "#6f5c90" }, cabeloTipo: "longo", cabelo: "#efe9dd", barba: "longa", barbaCor: "#efe9dd", pele: PELE.media };
/** JESSÉ, pai do Davi */
export const JESSE39: Pre = { tunica: "#c98a55", faixa: "#8a5631", manto: { tipo: "xale", cor: "#7fa36b" }, cabeca: "touca", cabecaCor: "#f3e2c0", barba: "longa", barbaCor: "#a89a88", cabelo: "#a89a88", pele: PELE.media };
/** os SETE irmãos em ordem; 0 = o mais velho, bonito, com cara de rei (use s maior nele) */
export const IRMAOS39: Pre[] = [
  { tunica: "#c2513a", faixa: "#e0b04a", manto: { tipo: "capa", cor: "#8c302c", cor2: "#6f2420" }, cabeloTipo: "cacheado", cabelo: "#4a2f1f", barba: "curta", barbaCor: "#4a2f1f", pele: PELE.media },
  { tunica: "#5f8fb0", faixa: "#3f6a86", cabeloTipo: "curto", cabelo: "#3a2419", barba: "cheia", barbaCor: "#3a2419", pele: PELE.media },
  { tunica: "#7fa36b", faixa: "#55703f", cabeca: "turbante", cabecaCor: "#fbf2de", barba: "cheia", barbaCor: "#6b4a33", cabelo: "#6b4a33", pele: PELE.media },
  { tunica: "#d9a04a", faixa: "#8a5631", cabeloTipo: "longo", cabelo: "#5a3420", barba: "curta", barbaCor: "#5a3420", pele: PELE.morena },
  { tunica: "#a98ac0", faixa: "#7a5490", cabeloTipo: "curto", cabelo: "#6b4a33", barba: "nenhuma", pele: PELE.clara },
  { tunica: "#e08a5f", faixa: "#a8562c", cabeca: "touca", cabecaCor: "#cfe0dc", barba: "curta", barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: PELE.media },
  { tunica: "#86b0a4", faixa: "#4f7f74", cabeloTipo: "cacheado", cabelo: "#8a5631", barba: "nenhuma", pele: PELE.clara },
];
export const RAABE39: Pre = { mulher: true, tunica: "#3f9a94", faixa: "#e0b04a", cabeloTipo: "longo", cabelo: "#2f2119", pele: PELE.morena };
export const ESPIAO39: Pre[] = [{ tunica: "#b9a37a", faixa: "#6b4a30", cabeca: "touca", cabecaCor: "#d8c39a", barba: "curta", barbaCor: "#4a2f1f", cabelo: "#4a2f1f", pele: PELE.media }, { tunica: "#93a77a", faixa: "#55703f", cabeca: "touca", cabecaCor: "#c3cba4", barba: "cheia", barbaCor: "#6b4a33", cabelo: "#6b4a33", pele: PELE.morena }];
/** SOLDADO de Jericó (use com Elmo39 dentro de `frente`) */
export const SOLDADO39: Pre = { tunica: "#9a5b4a", faixa: "#5a3420", cabeloTipo: "nenhum", barba: "curta", barbaCor: "#3a2419", pele: PELE.media };
export const MATEUS39: Pre = { tunica: "#4f8a68", faixa: "#e0b04a", manto: { tipo: "xale", cor: "#e9d3a4" }, cabeloTipo: "curto", cabelo: "#5a3420", barba: "cheia", barbaCor: "#5a3420", pele: PELE.media };
/** JOÃO MARCOS, novo */
export const MARCOS39: Pre = { tunica: "#e9b44c", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#7a4526", barba: "nenhuma", pele: PELE.clara };
export const BARNABE39: Pre = { tunica: "#7fb3c8", faixa: "#4f7f96", manto: { tipo: "capa", cor: "#e2905a", cor2: "#b86a3c" }, cabeca: "touca", cabecaCor: "#fbf2de", barba: "cheia", barbaCor: "#8a5631", cabelo: "#8a5631", pele: PELE.media };

// ------------------------------------------------------------------ objetos
/** ELMO do soldado (prop `frente` do Ps) */
export const Elmo39: React.FC = () => <g><path d="M-58 -304 Q-60 -372 0 -376 Q60 -372 58 -304 Q0 -326 -58 -304 Z" fill="#c9a24a" {...J} /><path d="M-10 -374 Q0 -420 34 -412 Q18 -392 12 -374 Z" fill="#c2513a" {...J} /></g>;
/** CHIFRE de azeite; origem = mão; ~120 px. `cai` 0..1 = fio de azeite descendo */
export const Chifre39: React.FC<{ s?: number; rot?: number; cai?: number }> = ({ s = 1, rot = 0, cai = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-52 -34 Q-8 -46 22 -18 Q54 16 44 72 Q22 40 -8 24 Q-34 12 -58 14 Z" fill="#e6c48c" {...J} /><path d="M-52 -34 L-58 14 L-74 14 L-70 -36 Z" fill="#c98f3f" {...J} /><path d="M-20 -30 Q-24 -6 -20 16 M8 -22 Q0 2 4 28" stroke={L} strokeWidth={3} opacity={0.5} fill="none" />{cai > 0 && <path d={`M-72 -10 Q-84 ${40 * cai} -78 ${190 * cai}`} stroke="#f2c94c" strokeWidth={13} fill="none" strokeLinecap="round" />}</g>;
/** CORDÃO vermelho amarrado, pendurado de (0,0); ~200 px */
export const Cordao39: React.FC<{ a?: number; s?: number }> = ({ a = 0, s = 1 }) => { const m = 10 * s_(a * 2.2); return <g transform={`scale(${s})`} fill="none" strokeLinecap="round"><path d={`M0 0 Q${m} 90 ${m * 1.5} 180`} stroke={L} strokeWidth={24} /><path d={`M0 0 Q${m} 90 ${m * 1.5} 180`} stroke="#d8392b" strokeWidth={15} /><path d={`M${m * 0.2} 30 l10 8 M${m * 0.6} 76 l10 8 M${m} 122 l10 8`} stroke="#8c1f18" strokeWidth={4} /><circle r={17} fill="#d8392b" {...J} /><path d={`M${m * 1.5 - 14} 206 L${m * 1.5} 176 L${m * 1.5 + 14} 206`} stroke="#d8392b" strokeWidth={8} /></g>; };
/** MONTE de linho (palha) pra esconder gente; base em (0,0), ~420x230. Desenhe por cima dos espiões */
export const Linho39: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-220 0 Q-230 -90 -150 -130 Q-110 -220 -10 -214 Q110 -224 150 -130 Q232 -90 220 0 Z" fill="#e6cf86" {...J} />{Array.from({ length: 19 }, (_, i) => { const x = -190 + i * 21, h = 40 + ((i * 37) % 60); return <path key={i} d={`M${x} ${-14 - ((i * 53) % 90)} q${8 - (i % 3) * 8} ${-h * 0.6} ${(i % 2 ? 14 : -10)} ${-h}`} stroke={i % 2 ? "#b8963f" : "#fbeab0"} strokeWidth={6} fill="none" strokeLinecap="round" />; })}</g>;
/** MURO de Jericó com casa e janela: ocupa ~1100 de largura; `caido` 0..1 derruba os lados e deixa a torre da janela; `cordao` mostra o cordão. Janela em (0,-430), ~190x210; `dentro` = quem aparece na janela (coordenadas da janela; pessoa inteira com s=1.35 e y=375 mostra rosto e ombros). Base em (0,0) */
export const Muro39: React.FC<{ a?: number; caido?: number; cordao?: boolean; dentro?: React.ReactNode; id: string }> = ({ a = 0, caido = 0, cordao, dentro, id }) => { const q = c01(caido), ped = (x0: number, l: number) => <g transform={`translate(${l * 60 * q} ${330 * q * q}) rotate(${l * 7 * q} ${x0 + 200} 0)`}><path d={`M${x0} 0 L${x0} -470 ${[0, 1, 2].map((i) => `L${x0 + 20 + i * 135} -470 L${x0 + 20 + i * 135} -530 L${x0 + 90 + i * 135} -530 L${x0 + 90 + i * 135} -470`).join(" ")} L${x0 + 420} -470 L${x0 + 420} 0 Z`} fill="#d9b782" {...J} />{[-90, -190, -290, -390].map((y, r) => <path key={y} d={`M${x0} ${y} L${x0 + 420} ${y} ${[0, 1, 2].map((i) => `M${x0 + 70 + i * 140 + (r % 2) * 60} ${y} l0 -98`).join(" ")}`} stroke={L} strokeWidth={3.2} opacity={0.45} fill="none" />)}</g>; return <g>
  {ped(-620, -1)}{ped(200, 1)}
  <path d="M-215 0 L-205 -690 L205 -694 L215 0 Z" fill="#e8cb98" {...J} strokeWidth={6} /><path d="M-240 -690 L-240 -760 L-160 -760 L-160 -720 L-80 -720 L-80 -760 L80 -760 L80 -720 L160 -720 L160 -760 L240 -760 L240 -690 Z" fill="#d9b782" {...J} strokeWidth={6} />{[-90, -200, -620].map((y, r) => <path key={y} d={`M-212 ${y} L212 ${y} M${-90 + r * 40} ${y} l0 -90 M${70 + r * 20} ${y} l0 -90`} stroke={L} strokeWidth={3.2} opacity={0.4} fill="none" />)}
  <clipPath id={`mj${id}`}><path d="M-96 -320 L-96 -500 Q0 -580 96 -500 L96 -320 Z" /></clipPath><path d="M-96 -320 L-96 -500 Q0 -580 96 -500 L96 -320 Z" fill="#8a6a4a" {...J} strokeWidth={6} /><g clipPath={`url(#mj${id})`}><g transform="translate(0 -430)">{dentro}</g></g><path d="M-120 -324 L120 -326 L120 -296 L-120 -294 Z" fill="#b98d55" {...J} />{cordao && <g transform="translate(70 -304)"><Cordao39 a={a} /></g>}</g>; };
/** MESA do cobrador: tampo em y=0, ~760 de largura, moedas, rolo e balança; base em y=300 */
export const MesaImposto39: React.FC<{ s?: number; moedas?: boolean; placa?: boolean }> = ({ s = 1, moedas = true, placa = true }) => <g transform={`scale(${s})`}><path d="M-370 10 L370 6 L352 300 L-352 300 Z" fill="#a9683f" {...J} /><path d="M-390 -20 L390 -24 L396 22 L-396 26 Z" fill="#c98f5a" {...J} />{placa && <g><path d="M-190 90 L190 86 L194 214 L-194 218 Z" fill="#fffaf0" {...J} /><text y={184} fontSize={92} fill="#c8392b" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>IMPOSTO</text></g>}
  {moedas && [[-270, 5], [-196, 3], [-128, 6], [250, 4], [320, 2]].map(([x, n], i) => <g key={i}>{Array.from({ length: n }, (_, k) => <ellipse key={k} cx={x + (k % 2) * 3} cy={-30 - k * 13} rx={32} ry={11} fill={k % 2 ? "#f2c94c" : "#e0b04a"} {...J} strokeWidth={3} />)}</g>)}<g transform="translate(70 -24)"><path d="M-90 -14 Q-96 -46 -70 -46 L70 -50 Q92 -48 88 -12 Z" fill="#f6e8c8" {...J} /><path d="M-60 -32 L50 -35" stroke={L} strokeWidth={4} opacity={0.6} /></g></g>;
/** LIVRO aberto/fechado com nome na capa (MATEUS, MARCOS); centro na origem, ~300x380 */
export const Livro39: React.FC<{ nome: string; cor?: string; s?: number; rot?: number }> = ({ nome, cor = "#4f8a68", s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-140 -186 L146 -192 L154 184 L-136 192 Z" fill="#fffaf0" {...J} /><path d="M-152 -192 L132 -198 L138 180 L-148 188 Z" fill={cor} {...J} strokeWidth={6} /><path d="M-118 -194 L-114 186" stroke={L} strokeWidth={4} opacity={0.5} /><path d="M10 -130 L10 -50 M-22 -104 L42 -104" stroke="#f2d98a" strokeWidth={16} strokeLinecap="round" /><text x={8} y={70} fontSize={nome.length > 6 ? 62 : 74} fill="#fffaf0" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{nome}</text></g>;
/** PENA de escrever; ponta em (0,0) */
export const Pena39: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 0 L16 -34 Q-6 -110 52 -190 Q92 -140 66 -84 Q50 -44 24 -30 Z" fill="#fffaf0" {...J} /><path d="M10 -20 Q30 -90 54 -170" stroke={L} strokeWidth={3.4} fill="none" /></g>;
/** TROUXA de viagem num pau; origem = mão (apoiada no ombro) */
export const Trouxa39: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#c2513a" }) => <g transform={`scale(${s})`}><path d="M40 60 L-150 -96" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d="M40 60 L-150 -96" stroke="#a06a41" strokeWidth={11} strokeLinecap="round" /><path d="M-150 -104 Q-226 -70 -214 0 Q-160 44 -98 4 Q-82 -70 -150 -104 Z" fill={cor} {...J} /><path d="M-150 -100 l-34 -22 l10 30 M-150 -100 l30 -28 l-4 32" fill={cor} {...J} />{[[-176, -30], [-136, -10], [-150, -56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#fffaf0" />)}</g>;
/** CARTA/rolo aberto; centro na origem, ~620x420; `linhas` de texto (use "*...*"? não: texto simples) */
export const Carta39: React.FC<{ linhas: string[]; s?: number; rot?: number; tam?: number }> = ({ linhas, s = 1, rot = 0, tam = 92 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-300 -190 L300 -196 L308 190 L-296 196 Z" fill="#fbeed0" {...J} strokeWidth={6} />{[-1, 1].map((l) => <path key={l} d={`M-330 ${l * 194 - 26} L330 ${l * 194 - 30} Q348 ${l * 194} 330 ${l * 194 + 26} L-330 ${l * 194 + 30} Q-348 ${l * 194} -330 ${l * 194 - 26} Z`} fill="#e9cf98" {...J} />)}{linhas.map((t, i) => <text key={i} y={(i - (linhas.length - 1) / 2) * tam * 1.12 + tam * 0.36} fontSize={tam} fill={i === linhas.length - 1 ? "#c8392b" : L} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{t}</text>)}</g>;

// ------------------------------------------------------------------ cenários (todos claros, de dia)
const nuvem = (x: number, y: number, s: number, a: number) => <path transform={`translate(${x + 14 * s_(a * 0.5 + x)} ${y}) scale(${s})`} d="M-150 34 Q-190 0 -138 -22 Q-124 -74 -68 -60 Q-26 -100 26 -68 Q82 -92 102 -46 Q156 -42 148 0 Q176 30 138 38 Z" fill="#fbf7ea" {...J} strokeWidth={3.5} />;
const ceu = (a: number, sx = 1640) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e4ec" /><circle cx={sx} cy={160} r={82} fill="#f6d365" {...J} />{nuvem(430, 170, 1, a)}{nuvem(1120, 110, 0.85, a)}</g>;
/** QUINTAL de Jessé: casa de barro à esquerda, cerca, morro com ovelhas ao fundo; chão em y≈800 */
export const Quintal39: React.FC<{ a: number }> = ({ a }) => <g>{ceu(a)}<path d="M-400 640 Q500 440 1200 590 T2400 540 L2400 1500 L-400 1500 Z" fill="#b9d99a" {...J} />{[[1180, 560, 0.5], [1290, 580, 0.42], [1420, 566, 0.46]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q-90 -40 -50 -62 Q-20 -96 20 -70 Q74 -76 66 -30 Q74 4 40 6 Z" fill="#fffaf0" {...J} /><ellipse cx={72} cy={-46} rx={24} ry={28} fill="#6b4a33" {...J} /><path d="M-30 4 l0 26 M30 4 l0 26" stroke={L} strokeWidth={10} /></g>)}
  <path d="M-60 810 L-50 300 L520 292 L530 806 Z" fill="#e8c79a" {...J} /><path d="M-90 300 L560 290 L560 250 L-90 258 Z" fill="#c98f5a" {...J} /><path d="M180 806 L180 560 Q260 480 340 560 L340 806 Z" fill="#8a5a3a" {...J} /><rect x={20} y={420} width={86} height={100} rx={34} fill="#7fb3c8" {...J} /><rect x={410} y={420} width={86} height={100} rx={34} fill="#7fb3c8" {...J} />
  <path d="M-400 800 Q600 760 1200 796 T2400 780 L2400 1500 L-400 1500 Z" fill="#e2cf98" {...J} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${620 + i * 160} 800 L${622 + i * 160} 680 L${646 + i * 160} 680 L${648 + i * 160} 800 Z`} fill="#b87c4c" {...J} />)}{[716, 758].map((y) => <path key={y} d={`M560 ${y} L2400 ${y - 6}`} stroke={L} strokeWidth={18} />)}{[716, 758].map((y) => <path key={y} d={`M560 ${y} L2400 ${y - 6}`} stroke="#c98f5a" strokeWidth={10} />)}</g>;
/** JERICÓ ao longe: planície clara e palmeiras; use com Muro39 na frente. Chão em y≈820 */
export const Jerico39: React.FC<{ a: number }> = ({ a }) => <g>{ceu(a, 300)}<path d="M-400 660 Q400 560 1100 630 T2400 600 L2400 1500 L-400 1500 Z" fill="#cfd79a" {...J} />{[[150, 700, 1], [1740, 690, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 90 Q-4 -40 -16 -150 L10 -150 Q18 -30 18 90 Z" fill="#a06a41" {...J} />{[-150, -110, -60, -20, 25].map((r) => <path key={r} transform={`translate(-3 -152) rotate(${r + 3 * s_(a * 1.4 + r)})`} d="M0 0 Q70 -44 150 10 Q76 6 0 0 Z" fill="#6fa552" {...J} />)}</g>)}
  <path d="M-400 820 Q600 780 1200 816 T2400 800 L2400 1500 L-400 1500 Z" fill="#ead29a" {...J} /></g>;
/** ESTRADA de viagem: caminho que sobe o morro, placa de madeira e mar ao fundo; chão em y≈800 */
export const Estrada39: React.FC<{ a: number }> = ({ a }) => <g>{ceu(a)}<path d="M-400 560 L2400 552 L2400 700 L-400 700 Z" fill="#7fc0d8" {...J} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 430 + 20 * s_(a + i)} ${600 + (i % 2) * 34} q30 -14 60 0 t60 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />)}<path d="M-400 720 Q300 560 900 660 T2400 610 L2400 1500 L-400 1500 Z" fill="#b9d99a" {...J} /><path d="M860 654 Q800 760 960 830 Q1180 930 760 1130 L1500 1130 Q1620 900 1240 810 Q1010 750 980 658 Z" fill="#f0dfb0" {...J} /></g>;
