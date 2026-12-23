// Kit do ep. 31: o LIVRO grande de Deus (4 cores, 4 livros), a biblioteca no céu claro, elenco de Davi, Ester, a cruz e a igreja de Filipos.
// Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, TUDO DE DIA, claro e alegre.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
export { JESUS2 } from "../../estilo/v2/pessoa2";
export { Balao, BibliaGrande, Campo27, ChaoNuvem, Folha26, FundoRaios, J27, Lupa26, Mesa, Placa, PortaCeu, Quadrinho, Raios27, Ref26 } from "../27-nao-vai-existir-no-ceu/kit27";
export { Bia, Rafa, Tio, Sofa29, Terra29 } from "../29-o-que-deus-nao-faz-por-voce/kit29";
export { LuzMao30, MaoDeus30, PAULO30, RuaRoma30, MAE30, FILHO30, CasaEstrada30 } from "../30-por-que-deus-nao-acaba-com-o-diabo/kit30";
export { Cavalo4 } from "../30-por-que-deus-nao-acaba-com-o-diabo/elenco4";
export { CoroaPapel, Diabo26 } from "../26-como-e-o-inferno/diabo26";

const L = M.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ elenco (use <Ps {...X}>)
/** DAVI menino (o oitavo filho): túnica simples, sem barba */
export const DAVI31: Pre = { tunica: "#e2a24a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#a4552c", barba: "nenhuma", pele: PELE.media };
/** JESSÉ, o pai */
export const JESSE31: Pre = { tunica: "#7f9b84", faixa: "#5e4a36", manto: { tipo: "xale", cor: "#e8d3a8", cor2: "#cdb27c" }, cabeca: "touca", cabecaCor: "#e8d3a8", barba: "longa", barbaCor: "#cfc7b8", cabelo: "#cfc7b8", pele: PELE.media };
/** SAMUEL, o profeta com o chifre de óleo */
export const SAMUEL31: Pre = { tunica: "#fbf2de", faixa: "#b06a3c", manto: { tipo: "capa", cor: "#7d6aa3", cor2: "#65548a" }, cabeloTipo: "longo", cabelo: "#efe9dd", barba: "longa", barbaCor: "#efe9dd", pele: PELE.media };
/** sete irmãos de Davi (altos, fortes, cada um uma cor) */
export const IRMAOS31: Pre[] = [
  { tunica: "#6f93b8", cabeloTipo: "curto", cabelo: "#4a2f1f", barba: "cheia", barbaCor: "#4a2f1f" }, { tunica: "#c8674c", cabeloTipo: "longo", cabelo: "#6b3f24", barba: "curta", barbaCor: "#6b3f24" },
  { tunica: "#7fa36b", cabeloTipo: "curto", cabelo: "#2f2119", barba: "curta", barbaCor: "#2f2119" }, { tunica: "#b98bb0", cabeloTipo: "cacheado", cabelo: "#5a3923", barba: "cheia", barbaCor: "#5a3923" },
  { tunica: "#d8b04e", cabeca: "turbante", cabecaCor: "#fbf2de", barba: "curta", barbaCor: "#4a2f1f" }, { tunica: "#5f9aa8", cabeloTipo: "longo", cabelo: "#3a2517", barba: "nenhuma" }, { tunica: "#d98a5b", cabeloTipo: "curto", cabelo: "#8a5631", barba: "nenhuma" },
].map((p) => ({ faixa: "#5e4a36", pele: PELE.media, ...p }) as Pre);
export const MARDO31: Pre = { tunica: "#a9937a", faixa: "#6b5138", manto: { tipo: "xale", cor: "#6f93b8", cor2: "#577ba0" }, cabeloTipo: "curto", cabelo: "#8d8478", barba: "cheia", barbaCor: "#8d8478", pele: PELE.media };
/** MARDOQUEU com a roupa do rei */
export const MARDO31_REI: Pre = { ...MARDO31, tunica: "#4f6fb0", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#8b4f9f", cor2: "#6f3d82" } };
export const REI31: Pre = { tunica: "#8b4f9f", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#c8392b", cor2: "#9a2f24" }, cabeca: "coroa", cabelo: "#3a2517", cabeloTipo: "longo", barba: "cheia", barbaCor: "#3a2517", larg: 1.08, pele: PELE.media };
/** HAMÃ: metido, chapéu alto (some o chapéu e fica vermelho de raiva puxando o cavalo) */
export const HAMA31: Pre = { tunica: "#3f7a6b", faixa: "#d8b04e", manto: { tipo: "capa", cor: "#d98a3c", cor2: "#b56d28" }, cabeca: "turbante", cabecaCor: "#d8b04e", barba: "curta", barbaCor: "#2f2119", cabelo: "#2f2119", pele: PELE.media };
/** o ladrão ao lado de Jesus: túnica gasta. Sem ferida, sem sangue */
export const LADRAO31: Pre = { tunica: "#b59b7c", faixa: "#7a6248", cabeloTipo: "longo", cabelo: "#5a3923", barba: "curta", barbaCor: "#5a3923", pele: PELE.media };
export const JOAO31: Pre = { tunica: "#8fb58a", faixa: "#8a5631", manto: { tipo: "faixa", cor: "#e2c27a" }, cabeloTipo: "nenhum", barba: "longa", barbaCor: "#f3eee3", cabelo: "#f3eee3", pele: PELE.media };
/** as duas mulheres brigadas de Filipos */
export const EVODIA31: Pre = { mulher: true, tunica: "#d9775f", faixa: "#8a3f2f", cabeloTipo: "longo", cabelo: "#5a3018", pele: PELE.media };
export const SINTIQUE31: Pre = { mulher: true, tunica: "#5f9aa8", faixa: "#39707e", cabeca: "veu", cabecaCor: "#f6e9c8", cabeloTipo: "longo", cabelo: "#2f2119", pele: PELE.morena };

// ------------------------------------------------------------------ os LIVROS
/** cor de cada livro: 1 dias (azul), 2 ninguém agradeceu (verde), 3 o que você fez (vermelho), 4 vida (dourado) */
export const COR31 = { dias: ["#4f7fae", "#3d668f"], bem: ["#6b9a5f", "#527a48"], fez: ["#c4513d", "#9c3c2c"], vida: ["#e0a53a", "#b97f22"] } as const;
export type QualLivro = keyof typeof COR31;
/** LIVRO ABERTO gigante. Origem = centro da lombada, ~1000×620 (cada página 460×560: x −480..−20 e 20..480, y −290..270). `abre` 0..1 (0 = fechado de pé, capa virada pra frente), `vira` 0..1 = página voando da direita pra esquerda, `linhas` = quantas linhas rabiscadas por página, `esq`/`dir` = desenho/texto dentro da página (origem no centro da página) */
export const Livro31: React.FC<{ qual?: QualLivro; abre?: number; vira?: number; linhas?: number; esq?: React.ReactNode; dir?: React.ReactNode; s?: number; rot?: number; a?: number; luz?: number }> = ({ qual = "vida", abre = 1, vira = 0, linhas = 0, esq, dir, s = 1, rot = 0, a = 0, luz = 0.8 }) => {
  const [c, c2] = COR31[qual], k = c01(abre), q = 0.06 + 0.94 * k, v = c01(vira), vx = Math.cos(Math.PI * v), lift = Math.sin(Math.PI * v);
  if (k < 0.03) return <g transform={`rotate(${rot}) scale(${s})`}><LivroFechado31 qual={qual} /></g>;
  const lin = (cx: number) => Array.from({ length: linhas }, (_, i) => <path key={i} d={`M${cx - 180} ${-220 + i * (440 / Math.max(1, linhas - 1 || 1))} q45 -8 90 0 t90 0 t90 0 ${i % 3 === 2 ? "" : "t70 0"}`} fill="none" stroke="#a48d6f" strokeWidth={5} strokeLinecap="round" />);
  return <g transform={`rotate(${rot}) scale(${s})`}>
    {luz > 0 && <ellipse cx={0} cy={-60} rx={760} ry={520} fill="#fff3bf" opacity={luz * (0.8 + 0.08 * s_(a * 4))} filter="url(#bri2)" />}
    <g transform={`scale(${q} 1)`}><path d="M-512 -306 Q-256 -330 0 -290 Q256 -330 512 -306 L520 300 Q256 270 0 312 Q-256 270 -520 300 Z" fill={c} {...J} strokeWidth={7} /><path d="M-512 -306 L-520 300 M512 -306 L520 300" stroke={c2} strokeWidth={14} />
      {[14, 7, 0].map((d) => <g key={d}><path d={`M-20 ${-262 + d} C-140 ${-312 + d} -330 ${-316 + d} -${484 + d * 0.6} ${-286 + d} L-${490 + d * 0.6} ${268 + d} C-330 ${236 + d} -140 ${240 + d} -6 ${290 + d} Z`} fill={d ? "#ead9b4" : "#fffaf0"} {...J} strokeWidth={4} /><path d={`M20 ${-262 + d} C140 ${-312 + d} 330 ${-316 + d} ${484 + d * 0.6} ${-286 + d} L${490 + d * 0.6} ${268 + d} C330 ${236 + d} 140 ${240 + d} 6 ${290 + d} Z`} fill={d ? "#ead9b4" : "#fffaf0"} {...J} strokeWidth={4} /></g>)}
      <path d="M-20 -262 Q0 -240 20 -262 L6 290 L-6 290 Z" fill="#dcc795" opacity={0.8} /><path d="M-70 -270 C-40 -240 -30 200 -30 270 M70 -270 C40 -240 30 200 30 270" stroke="#d9c49a" strokeWidth={10} fill="none" opacity={0.6} />
      {lin(-250)}{lin(250)}{esq && <g transform="translate(-250 -10) rotate(1.5)">{esq}</g>}{dir && <g transform="translate(250 -10) rotate(-1.5)">{dir}</g>}
      {v > 0.01 && v < 0.99 && <path d={`M0 -266 Q${240 * vx} ${-300 - 130 * lift} ${480 * vx} ${-286 - 90 * lift} L${486 * vx} ${268 - 90 * lift} Q${240 * vx} ${236 - 130 * lift} 0 290 Z`} fill="#fffdf6" {...J} strokeWidth={4} />}
    </g></g>; };
/** LIVRO FECHADO de pé, ~380×520, centro na origem. `titulo` = 1 ou 2 linhas curtas na capa; `n` = número grande */
export const LivroFechado31: React.FC<{ qual?: QualLivro; titulo?: string[]; n?: string; s?: number; rot?: number; cara?: "feliz" | "surpresa" }> = ({ qual = "vida", titulo, n, s = 1, rot = 0, cara }) => { const [c, c2] = COR31[qual]; return <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-170 -250 L196 -262 L208 244 L-160 262 Z" fill="#efe0bd" {...J} strokeWidth={6} />{[-6, 2, 10].map((d) => <path key={d} d={`M${190 + d * 0.5} -240 L${200 + d * 0.5} 236`} stroke="#c9b184" strokeWidth={3} />)}
  <path d="M-190 -262 L180 -262 Q190 -262 190 -252 L190 252 Q190 262 180 262 L-190 262 Z" fill={c} {...J} strokeWidth={7} /><path d="M-190 -262 L-140 -262 L-140 262 L-190 262 Z" fill={c2} {...J} /><path d="M-118 -236 L166 -236 L166 236 L-118 236 Z" fill="none" stroke="#f7e2a4" strokeWidth={6} />
  {[[-118, -236], [166, -236], [166, 236], [-118, 236]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#f7e2a4" stroke={L} strokeWidth={4} />)}
  {n && <text x={24} y={titulo ? -40 : 80} fontFamily={FONTE.titulo} fontSize={titulo ? 190 : 280} fill="#fffaf0" stroke={L} strokeWidth={5} paintOrder="stroke" textAnchor="middle">{n}</text>}
  {titulo?.map((t, i) => <text key={i} x={24} y={(n ? 80 : -20) + i * 76} fontFamily={FONTE.titulo} fontSize={Math.min(76, 480 / t.length)} fill="#fffaf0" stroke={L} strokeWidth={4} paintOrder="stroke" textAnchor="middle">{t}</text>)}
  {cara && <g transform="translate(24 -120)"><circle cx={-46} r={9} fill={L} /><circle cx={46} r={9} fill={L} />{cara === "feliz" ? <path d="M-24 26 Q0 50 24 26" {...J} fill="none" /> : <ellipse cy={38} rx={12} ry={16} fill={L} />}</g>}
</g>; };
/** texto dentro de página de livro (fonte de título, *destaque* em vermelho). Página útil ≈ 400 de largura: letras × tam × 0,5 ≤ 400 */
export const TxtPag: React.FC<{ linhas: [string, number][]; y?: number; cor?: string }> = ({ linhas, y = 0, cor = L }) => { const h = linhas.reduce((t, l) => t + l[1] * 1.12, 0); let c = y - h / 2; return <g>{linhas.map(([t, tam], i) => { c += tam * 1.12; return <TextoDestaque key={i} txt={t} x={0} y={c - tam * 0.28} tam={tam} cor={cor} />; })}</g>; };
/** PENA de escrever, ponta na origem (escreve pra baixo-esquerda), ~260 de altura */
export const Pena31: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 0 L16 -44 L30 -36 Z" fill="#8a5631" {...J} /><path d="M20 -40 C10 -130 70 -230 150 -262 C158 -170 120 -80 28 -36 Z" fill="#fffdf6" {...J} strokeWidth={5} /><path d="M22 -38 C54 -110 96 -190 148 -258 M60 -118 l34 -8 M44 -84 l32 -4 M82 -160 l32 -12" fill="none" stroke="#c9b8a0" strokeWidth={4} strokeLinecap="round" /></g>;
/** lista da DÍVIDA: rolo comprido com linhas; `risca` 0..1 = X vermelho grande e "PAGO"; `h` = altura do rolo */
export const Lista31: React.FC<{ h?: number; risca?: number; s?: number; rot?: number }> = ({ h = 620, risca = 0, s = 1, rot = 0 }) => { const k = c01(risca), n = Math.floor((h - 150) / 62); return <g transform={`rotate(${rot}) scale(${s})`}><path d={`M-190 0 L190 -6 L196 ${h} Q0 ${h + 26} -194 ${h} Z`} fill="#fffaf0" {...J} strokeWidth={6} /><path d="M-214 -26 L214 -32 L214 18 L-214 22 Z" fill="#c98f5a" {...J} strokeWidth={6} /><path d={`M-212 ${h - 14} Q0 ${h + 22} 212 ${h - 18} L212 ${h + 26} Q0 ${h + 60} -212 ${h + 28} Z`} fill="#c98f5a" {...J} strokeWidth={6} /><text y={92} fontFamily={FONTE.titulo} fontSize={64} fill="#c8392b" textAnchor="middle">DÍVIDA</text>
  {Array.from({ length: n }, (_, i) => <path key={i} d={`M-150 ${140 + i * 62} q40 -8 80 0 t80 0 t${60 + (i * 37) % 70} 0`} fill="none" stroke="#8d7a63" strokeWidth={6} strokeLinecap="round" />)}
  {k > 0 && <path d={`M-160 ${h * 0.24} L${-160 + 320 * c01(k * 2)} ${h * 0.24 + h * 0.58 * c01(k * 2)}`} stroke="#d8392b" strokeWidth={26} strokeLinecap="round" />}{k > 0.5 && <path d={`M160 ${h * 0.24} L${160 - 320 * c01(k * 2 - 1)} ${h * 0.24 + h * 0.58 * c01(k * 2 - 1)}`} stroke="#d8392b" strokeWidth={26} strokeLinecap="round" />}</g>; };
/** CRUZ de madeira vazia, base na origem, ~330×520 */
export const Cruz31: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-32 0 L-28 -520 L30 -524 L34 0 Z" fill="#a8693c" {...J} strokeWidth={6} /><path d="M-170 -412 L168 -420 L170 -356 L-168 -350 Z" fill="#b9793f" {...J} strokeWidth={6} /><path d="M-10 -40 L-8 -330 M12 -440 L12 -500 M-130 -386 L-60 -388 M60 -390 L130 -392" stroke="#7a4a28" strokeWidth={4} strokeLinecap="round" fill="none" /></g>;

// ------------------------------------------------------------------ cenário
const LOMB = ["#4f7fae", "#c4513d", "#6b9a5f", "#e0a53a", "#8b6aa3", "#d98a5b", "#5f9aa8", "#b98b5a"];
/** ESTANTE alta de madeira clara cheia de livros, base em (0,0), largura w, altura h */
export const Estante31: React.FC<{ w?: number; h?: number; seed?: number }> = ({ w = 420, h = 900, seed = 0 }) => { const n = Math.round(h / 180), hp = h / n; return <g><path d={`M${-w / 2 - 14} 0 L${-w / 2 - 14} ${-h - 20} Q0 ${-h - 80} ${w / 2 + 14} ${-h - 20} L${w / 2 + 14} 0 Z`} fill="#d9a66c" {...J} strokeWidth={6} /><rect x={-w / 2 + 10} y={-h} width={w - 20} height={h - 10} fill="#a9713f" />
  {Array.from({ length: n }, (_, r) => <g key={r} transform={`translate(0 ${-r * hp - 14})`}>{Array.from({ length: Math.floor((w - 40) / 46) }, (_, i) => { const q = (i * 7 + r * 5 + seed * 3) % 11, a = hp * (0.6 + 0.022 * q); return <path key={i} d={`M${-w / 2 + 20 + i * 46} -8 l0 ${-a} l${36 + (q % 3) * 3} 0 l0 ${a} Z`} fill={LOMB[(i * 3 + r + seed) % 8]} stroke={L} strokeWidth={3} />; })}<rect x={-w / 2} y={-8} width={w} height={18} fill="#e6bb83" stroke={L} strokeWidth={4} /></g>)}</g>; };
/** BIBLIOTECA NO CÉU: céu claro, sol, estantes altas saindo das nuvens. Meio livre (x 460..1460) */
export const Biblioteca31: React.FC<{ a?: number; estantes?: boolean }> = ({ a = 0, estantes = true }) => <g><rect x={-200} y={-200} width={2320} height={1480} fill="#cfe8ef" /><ellipse cx={960} cy={420} rx={1100} ry={620} fill="#fdf3cf" opacity={0.9} filter="url(#bri2)" /><Sol2 x={960} y={110} r={70} /><Nuvem2 x={620 + 16 * s_(a * 0.5)} y={170} s={0.9} /><Nuvem2 x={1330 - 14 * s_(a * 0.4)} y={210} s={0.8} />
  {estantes && <g><g transform="translate(150 960)"><Estante31 w={380} h={900} seed={1} /></g><g transform="translate(1770 960)"><Estante31 w={380} h={900} seed={4} /></g></g>}
  <path d="M-200 1280 L-200 900 Q-110 800 20 860 Q110 780 260 850 Q380 790 500 870 Q640 810 780 880 Q930 820 1080 880 Q1230 810 1370 875 Q1500 790 1640 855 Q1780 780 1900 860 Q2030 810 2120 900 L2120 1280 Z" fill="#fffdf6" {...J} strokeWidth={5} /><path d="M60 930 q60 -40 120 0 M620 940 q60 -36 120 0 M1180 936 q60 -40 120 0 M1660 926 q56 -36 110 0" fill="none" stroke="#cdd9dc" strokeWidth={6} strokeLinecap="round" /></g>;
