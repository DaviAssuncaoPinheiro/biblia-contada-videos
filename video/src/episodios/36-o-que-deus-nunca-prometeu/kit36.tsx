// Kit do ep. 36 ("4 coisas que Deus NUNCA prometeu"): contrato furado pelo navio, mar agitado DE DIA, praia, morro de Nazaré, avestruz e o óleo do Davi.
// Estilo Mascote v2: traço #3b2416 ~4,5, cor chapada, TUDO DE DIA e claro (a tempestade é mar azul-claro com ondas grandes e nuvem branca-acinzentada, nunca escuro).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
export { JESUS2 } from "../../estilo/v2/pessoa2";
export { Balao, Campo27, ChaoNuvem, Folha26, FundoRaios, J27, Lupa26, Mesa, Nair, Placa, Praia27, Quadrinho, Ze } from "../27-nao-vai-existir-no-ceu/kit27";
export { Bia, Celular29, Rafa, Sofa29, Tio } from "../29-o-que-deus-nao-faz-por-voce/kit29";
export { GENERAL30 } from "../30-por-que-deus-nao-acaba-com-o-diabo/kit30";
export { DAVI31, IRMAOS31, JESSE31, SAMUEL31 } from "../31-os-livros-que-deus-tem/kit31";
export { Chifre } from "../31-os-livros-que-deus-tem/elenco2";
export { Bancada32, Ceu32, Coracao32, DISC32, Mar32, MarFrente32 } from "../32-o-que-jesus-ta-fazendo-agora/kit32";
export { ANJO33, JO33, JOPOBRE33, Ovelhinha33, Rebanho33, Sala33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
export { TronoRei2 } from "../33-o-que-o-diabo-nao-sabe/elenco2";
export { Carimbo34, PAULO34, PEDRO34 } from "../34-o-que-voce-leva-pro-ceu/kit34";
export { Fogueira35, Jerico35, Palmeira35, Pao35, POVO35 } from "../35-o-que-jesus-nunca-fez/kit35";

const L = M.linha, s_ = Math.sin, c_ = Math.cos;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type Pre = Partial<Pessoa2Props>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------------ elenco novo (use <Ps {...X}>)
/** MARINHEIROS do navio (alterne pelo índice) */
export const MARUJO36: Pre[] = [
  { tunica: "#f1e4c4", faixa: "#3f6f9c", cabeca: "touca", cabecaCor: "#c8674c", barba: "curta", barbaCor: "#4a3020", cabelo: "#4a3020", pele: PELE.morena },
  { tunica: "#7fb0c9", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#8a4a24", barba: "nenhuma", pele: PELE.clara },
  { tunica: "#d9a24e", faixa: "#5e4a36", cabeca: "turbante", cabecaCor: "#fbf2de", barba: "cheia", barbaCor: "#cfc7b8", cabelo: "#cfc7b8", pele: PELE.media },
];
/** DAVI rei aos 30: mesma cor de cabelo do DAVI31, com barba curta, coroa e manto */
export const DAVIREI36: Pre = { tunica: "#fbeed4", faixa: "#f2c94c", manto: { tipo: "capa", cor: "#b0413a", cor2: "#8c302c" }, cabeca: "coroa", cabeloTipo: "curto", cabelo: "#a4552c", barba: "curta", barbaCor: "#a4552c", pele: PELE.media };

// ------------------------------------------------------------------ mar e navio
/** céu da tempestade DE DIA + 2 fileiras de ondas atrás do navio. `y` = linha da água; `amp` = altura das ondas (24 calmo, 60 bravo) */
export const MarBravo36: React.FC<{ a: number; y?: number; amp?: number }> = ({ a, y = 720, amp = 56 }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c6dde6" />
  <ellipse cx={1500} cy={150} rx={420} ry={260} fill="#fff6d8" opacity={0.7} filter="url(#bri2)" />
  {[[260, 120, 1.5, 9], [900, 60, 1.8, 14], [1560, 130, 1.5, 11]].map(([x, yy, s, v], i) => <path key={i} transform={`translate(${x + v * s_(a * 0.7 + i)} ${yy}) scale(${s})`} d="M-190 40 Q-236 0 -176 -30 Q-160 -92 -90 -76 Q-40 -126 24 -88 Q96 -118 122 -62 Q190 -62 184 -8 Q226 26 178 44 Z" fill={i === 1 ? "#dfe7ea" : "#eef2f2"} {...J} strokeWidth={3.5} />)}
  {Array.from({ length: 16 }, (_, i) => { const p = (a * 1.9 + i * 0.37) % 1; return <path key={i} d={`M${60 + i * 122 - 50 * p} ${230 + 420 * p} l-12 46`} stroke="#8fb4c6" strokeWidth={5} strokeLinecap="round" opacity={0.65} />; })}
  <OndaFrente36 a={a * 0.8 + 2} y={y - 60} amp={amp * 0.8} cor="#8fc3d6" /><OndaFrente36 a={a * 0.9 + 5} y={y - 14} amp={amp} cor="#74b1c9" /></g>;
/** uma fileira de ondas que cobre tudo dali pra baixo; ponha NA FRENTE do navio */
export const OndaFrente36: React.FC<{ a: number; y?: number; amp?: number; cor?: string }> = ({ a, y = 800, amp = 50, cor = "#5b9fbc" }) => { const n = 8, pw = 330, x0 = -520 + ((a * 120) % pw); let d = `M${x0} ${y}`, e = ""; for (let i = 0; i < n + 1; i++) { const x = x0 + i * pw, h = amp * (1 + 0.25 * s_(a * 2 + i * 1.7)); d += ` C${x + 90} ${y - 8} ${x + 120} ${y - h * 1.7} ${x + 190} ${y - h * 1.5} C${x + 236} ${y - h * 1.3} ${x + 226} ${y - h * 0.7} ${x + 190} ${y - h * 0.72} C${x + 230} ${y - h * 0.2} ${x + 280} ${y} ${x + pw} ${y}`; e += ` M${x + 96} ${y - h * 0.42} Q${x + 130} ${y - h * 1.24} ${x + 186} ${y - h * 1.18}`; } return <g><path d={`${d} L2700 3400 L-900 3400 Z`} fill={cor} {...J} /><path d={e} fill="none" stroke="#eaf6f8" strokeWidth={9} strokeLinecap="round" /></g>; };
/** NAVIO de Paulo. Origem = centro do casco na linha d'água; convés em y≈-190, ~1240 de largura, mastro até y≈-800. Gente de pé no convés entre "fundo" e "frente" (pés em y≈-150).
 *  `quebra` 0..1 parte o navio em dois (cada metade tomba pra um lado). Use a MESMA `quebra` nas duas partes. */
export const Navio36: React.FC<{ parte: "fundo" | "frente"; a?: number; quebra?: number }> = ({ parte, a = 0, quebra = 0 }) => { const q = c01(quebra), met = (l: number) => `translate(${l * 130 * q} ${50 * q}) rotate(${l * 17 * q} ${l * 330} 0)`;
  const v = 1 + 0.04 * s_(a * 3);
  return parte === "fundo" ? <g><g transform={met(1)}>{<><path d="M-16 0 L-12 -800 L14 -800 L20 0 Z" fill="#a37450" {...J} strokeWidth={6} /><g transform={`translate(0 -770) scale(${v} 1)`}><path d="M-330 0 L330 0 L330 24 L-330 24 Z" fill="#a37450" {...J} /><path d="M-300 24 Q-250 220 -290 420 Q0 500 290 420 Q340 220 300 24 Z" fill="#fbf1d6" {...J} strokeWidth={6} /><path d="M-150 26 Q-110 230 -140 448 M150 26 Q190 230 150 448" fill="none" stroke="#dcc795" strokeWidth={7} /></g><path d="M0 -800 L0 -850 L96 -826 L4 -800" fill="#c8674c" {...J} /></>}</g>
      {[-1, 1].map((l) => <g key={l} transform={met(l)}><path d={l < 0 ? "M-590 -232 L0 -190 L0 -70 L-520 -70 Z" : "M0 -190 L590 -244 L520 -70 L0 -70 Z"} fill="#7d5636" {...J} strokeWidth={6} /></g>)}</g>
    : <g>{[-1, 1].map((l) => <g key={l} transform={met(l)}><path d={l < 0 ? (q > 0.02 ? "M-640 -270 Q-420 -160 0 -150 L-26 -96 L18 -50 L-22 6 L14 60 L0 130 L-380 130 Q-560 60 -640 -270 Z" : "M-640 -270 Q-420 -160 2 -150 L2 130 L-380 130 Q-560 60 -640 -270 Z") : (q > 0.02 ? "M640 -290 Q430 -164 0 -150 L-26 -96 L18 -50 L-22 6 L14 60 L0 130 L390 130 Q570 60 640 -290 Z" : "M640 -290 Q430 -164 0 -150 L0 130 L390 130 Q570 60 640 -290 Z")} fill="#b98154" {...J} strokeWidth={7} /><path d={l < 0 ? "M-596 -140 Q-400 -66 -16 -58 M-546 -30 Q-380 30 -16 36" : "M600 -156 Q410 -70 20 -58 M552 -36 Q390 28 16 36"} fill="none" stroke="#8a5a36" strokeWidth={6} />{[150, 280, 410].map((x) => <circle key={x} cx={l * x} cy={-104 - x * 0.05} r={17} fill="#5f3d26" {...J} />)}</g>)}</g>; };
/** TÁBUA boiando: ~340 de largura, centrada */
export const Tabua36: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-170 -24 L-150 -8 L-172 12 L-158 28 L168 24 L152 6 L172 -8 L160 -28 Z" fill="#b98154" {...J} /><path d="M-120 -4 L-20 -8 M30 8 L130 4" stroke="#8a5a36" strokeWidth={5} strokeLinecap="round" /></g>;

// ------------------------------------------------------------------ o contrato
/** CONTRATO "VIDA SEM PROBLEMA": ~900x640 centrado. `fura` 0..1 abre um rombo irregular no meio (o navio/alguém sai por ele: desenhe o contrato, depois quem sai). `linhas` troca o texto. */
export const Contrato36: React.FC<{ fura?: number; s?: number; rot?: number; titulo?: string; linhas?: string[]; ass?: string }> = ({ fura = 0, s = 1, rot = 0, titulo = "CONTRATO", linhas = ["VIDA SEM", "PROBLEMA"], ass = "ASSINADO: DEUS?" }) => { const r = 292 * c01(fura), pts = Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2, q = r * (i % 2 ? 1.07 : 0.9) * (1 + 0.1 * s_(i * 3.1)); return `${(c_(g) * q * 1.25).toFixed(1)} ${(s_(g) * q * 0.86).toFixed(1)}`; });
  return <g transform={`rotate(${rot}) scale(${s})`}><path d="M-456 -324 L452 -332 L462 318 L-448 330 Z" fill="#fffaf0" {...J} strokeWidth={9} /><path d="M-420 -290 L418 -298 L426 286 L-414 296 Z" fill="none" stroke="#d9a441" strokeWidth={6} />
    <text y={-196} fontFamily={FONTE.titulo} fontSize={92} fill={L} textAnchor="middle">{titulo}</text>{linhas.map((t, i) => <text key={i} y={-40 + i * 130} fontFamily={FONTE.titulo} fontSize={136} fill="#c8392b" textAnchor="middle">{t}</text>)}
    <path d="M-330 236 L110 232" stroke="#a08f78" strokeWidth={6} strokeLinecap="round" /><text x={-110} y={220} fontFamily={FONTE.titulo} fontSize={48} fill="#7d6a55" textAnchor="middle">{ass}</text>
    <circle cx={300} cy={208} r={58} fill="#c8392b" {...J} /><path d="M262 250 L246 330 L284 306 L306 338 L318 254" fill="#c8392b" {...J} />
    {r > 4 && <><path d={`M${pts.join(" L")} Z`} fill="#74b1c9" {...J} strokeWidth={8} />{pts.map((p, i) => { const [x, y] = p.split(" ").map(Number); return i % 2 ? <path key={i} d={`M${x} ${y} l${x * 0.16 + 22} ${y * 0.16 - 14} l${-y * 0.12} ${x * 0.12 + 10} Z`} fill="#f3e6c8" {...J} strokeWidth={4} /> : null; })}</>}</g>; };

// ------------------------------------------------------------------ lugares
/** NAZARÉ: casinhas brancas à esquerda, estrada e um MORRO alto à direita (topo plano em x≈1300–1800, y≈430). Sol. */
export const Nazare36: React.FC<{ a: number; morro?: boolean }> = ({ a, morro = true }) => <g><rect x={-400} y={-400} width={2800} height={1400} fill="#c4e2ee" /><circle cx={1060} cy={170} r={66} fill="#f7d774" {...J} />
  <path transform={`translate(${560 + 10 * s_(a * 0.5)} 170)`} d="M-120 26 Q-150 0 -112 -18 Q-98 -58 -52 -46 Q-20 -78 20 -54 Q66 -72 82 -38 Q124 -38 118 -4 Q142 18 112 28 Z" fill="#fffdf6" {...J} strokeWidth={3.5} />
  <path d="M-400 640 Q300 520 900 620 T2400 560 L2400 1500 L-400 1500 Z" fill="#cddfae" {...J} />
  {[[90, 640, 1.1], [330, 600, 1.25], [590, 640, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-96 0 L-96 -150 L96 -154 L96 0 Z" fill={["#fbf2de", "#f3e0b8", "#fdeccb"][i]} {...J} /><path d="M-108 -150 L-108 -174 L108 -178 L108 -154 Z" fill="#e3c994" {...J} /><path d="M-24 0 L-24 -76 Q0 -104 24 -76 L24 0 Z" fill="#a86b3c" {...J} /><rect x={-74} y={-116} width={32} height={34} fill="#8fb7c4" {...J} /><rect x={44} y={-116} width={32} height={34} fill="#8fb7c4" {...J} /></g>)}
  {morro && <><path d="M1060 1100 Q1130 760 1230 600 Q1270 450 1330 432 L1820 424 L2400 420 L2400 1500 L980 1500 Z" fill="#a9c77f" {...J} strokeWidth={6} /><path d="M1330 432 Q1290 560 1250 700 Q1200 880 1170 1100 L1300 1100 Q1330 840 1380 700 Q1420 560 1410 432 Z" fill="#d8b98a" {...J} /></>}
  <path d="M-400 880 Q400 800 1100 900 T2400 880 L2400 1500 L-400 1500 Z" fill="#b9d18c" {...J} /></g>;
/** topo do morro de Nazaré, de perto: chão plano e a beirada à direita (x≈1420), céu e casinhas lá embaixo */
export const Beirada36: React.FC<{ a: number }> = ({ a }) => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#c4e2ee" /><circle cx={1640} cy={180} r={70} fill="#f7d774" {...J} /><path transform={`translate(${1180 + 12 * s_(a * 0.5)} 220)`} d="M-120 26 Q-150 0 -112 -18 Q-98 -58 -52 -46 Q-20 -78 20 -54 Q66 -72 82 -38 Q124 -38 118 -4 Q142 18 112 28 Z" fill="#fffdf6" {...J} strokeWidth={3.5} />
  <path d="M1200 900 Q1600 800 2400 860 L2400 1500 L1200 1500 Z" fill="#cddfae" {...J} />{[1580, 1690, 1800].map((x, i) => <path key={x} transform={`translate(${x} ${940 + (i % 2) * 26}) scale(0.36)`} d="M-96 0 L-96 -150 L96 -154 L96 0 Z M-108 -150 L-108 -174 L108 -178 L108 -154 Z M-24 0 L-24 -76 Q0 -104 24 -76 L24 0 Z" fill="#fbf2de" {...J} strokeWidth={9} />)}
  <path d="M-400 800 Q500 760 1390 790 Q1450 800 1430 850 Q1370 960 1400 1100 L1380 1500 L-400 1500 Z" fill="#a9c77f" {...J} strokeWidth={6} /><path d="M1430 850 Q1370 960 1400 1100 L1380 1500 L1230 1500 Q1300 1100 1290 930 Q1300 860 1390 830 Z" fill="#d8b98a" {...J} /></g>;

// ------------------------------------------------------------------ avestruz e óleo
/** AVESTRUZ: pés em (0,0), ~470 de altura, olha pra direita (`vira=-1` espelha). `corre` 0..1 liga as pernas; `ri` fecha os olhos sorrindo */
export const Avestruz36: React.FC<{ a: number; corre?: number; ri?: boolean; vira?: number; s?: number }> = ({ a, corre = 0, ri = false, vira = 1, s = 1 }) => { const c = c01(corre), f = a * 13, p = (o: number) => ({ x: 62 * c * s_(f + o), y: -34 * c * Math.max(0, c_(f + o)) }), A = p(0), B = p(Math.PI), pe = (q: { x: number; y: number }, x: number, cor: string) => <g><path d={`M${x} -176 Q${x + 16 + q.x * 0.6} ${-92 + q.y} ${x + q.x} ${-10 + q.y}`} fill="none" stroke={L} strokeWidth={25} strokeLinecap="round" /><path d={`M${x} -176 Q${x + 16 + q.x * 0.6} ${-92 + q.y} ${x + q.x} ${-10 + q.y}`} fill="none" stroke={cor} strokeWidth={16} strokeLinecap="round" /><path d={`M${x + q.x - 16} ${q.y} Q${x + q.x} ${-24 + q.y} ${x + q.x + 46} ${-2 + q.y} Z`} fill={cor} {...J} /></g>, b = 8 * c * s_(f * 2) + 3 * s_(a * 3);
  return <g transform={`scale(${vira * s} ${s})`}>{pe(B, 30, "#dda184")}<g transform={`translate(0 ${b})`}>
    <path d="M-104 -232 Q-196 -290 -178 -206 Q-222 -196 -162 -166 Q-168 -130 -96 -164 Z" fill="#fffaf0" {...J} />
    <path d="M70 -236 Q136 -290 104 -396 L144 -404 Q180 -280 104 -186 Z" fill="#f0bfa6" {...J} />
    <path d="M-120 -214 Q-116 -304 0 -300 Q112 -296 112 -214 Q96 -132 -8 -132 Q-116 -136 -120 -214 Z" fill="#4a3a44" {...J} strokeWidth={5.5} /><path d="M-86 -226 Q-60 -272 -6 -262 Q-26 -190 -92 -178 Q-108 -200 -86 -226 Z" fill="#fffaf0" {...J} />
    <path d="M78 -398 Q76 -462 132 -462 Q186 -460 186 -410 Q180 -372 130 -372 Q82 -372 78 -398 Z" fill="#f0bfa6" {...J} /><path d="M178 -426 Q236 -424 246 -404 Q212 -388 176 -392 Z" fill="#eda03e" {...J} /><path d="M184 -407 L228 -405" stroke={L} strokeWidth={4} strokeLinecap="round" /><path d="M104 -460 Q92 -500 112 -498 M126 -464 Q126 -508 144 -500 M148 -460 Q164 -494 176 -482" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
    {ri ? <path d="M126 -418 q13 -16 26 0" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" /> : <><ellipse cx={140} cy={-422} rx={17} ry={20} fill="#fffdf6" {...J} strokeWidth={4} /><circle cx={145} cy={-420} r={9} fill={L} /><path d="M122 -440 L108 -450 M128 -446 L120 -460" stroke={L} strokeWidth={4} strokeLinecap="round" /></>}<ellipse cx={122} cy={-392} rx={13} ry={8} fill="#e88f7a" opacity={0.6} /></g>{pe(A, -20, "#efb596")}</g>; };
/** OVO do avestruz: base em 0, ~120 de altura */
export const Ovo36: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M0 -122 Q48 -112 50 -48 Q46 0 0 0 Q-46 0 -50 -48 Q-48 -112 0 -122 Z" fill="#fff6e0" {...J} /><path d="M-24 -84 Q-32 -64 -30 -46" stroke="#fffdf6" strokeWidth={8} strokeLinecap="round" fill="none" />{[[14, -80], [22, -40], [-10, -26]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#e3cfa4" />)}</g>;
/** ÓLEO escorrendo na cabeça: desenhe DENTRO de `frente` do <Ps> (coordenada local da pessoa, topo da cabeça ≈ y -372). `k` 0..1 escorre; `seca` 0..1 some */
export const Oleo36: React.FC<{ k: number; seca?: number }> = ({ k, seca = 0 }) => { const q = c01(k), g = [[-50, 40], [-26, 14], [8, 22], [48, 30]]; return q <= 0.01 ? null : <g opacity={1 - c01(seca)}><path d={`M-61 -344 Q-46 -381 0 -380 Q48 -381 61 -344 ${g.slice().reverse().map(([x, h]) => `L${x + 11} -344 L${x + 11} ${-344 + h * q} Q${x} ${-326 + h * q} ${x - 11} ${-344 + h * q} L${x - 11} -344`).join(" ")} Z`} fill="#f5c542" stroke="#b98a24" strokeWidth={3.5} strokeLinejoin="round" /><path d="M-34 -362 Q-14 -374 8 -372" stroke="#fff3bf" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; };

/** PROA do navio vindo de frente pra câmera. Origem = centro da borda de cima (convés); casco desce ~520. Gente de pé atrás dela: desenhe ANTES (pés em y≈+120) */
export const Proa36: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-420 -40 Q-200 26 0 -70 Q200 26 420 -40 Q380 260 150 470 Q60 540 0 560 Q-60 540 -150 470 Q-380 260 -420 -40 Z" fill="#b98154" {...J} strokeWidth={8} /><path d="M-26 -84 L26 -84 L16 556 L-16 556 Z" fill="#8a5a36" {...J} strokeWidth={6} /><path d="M-398 70 Q-200 130 -22 60 M398 70 Q200 130 22 60 M-344 200 Q-180 250 -20 196 M344 200 Q180 250 20 196 M-250 336 Q-140 366 -18 330 M250 336 Q140 366 18 330" fill="none" stroke="#8a5a36" strokeWidth={6} />{[-1, 1].map((l) => <g key={l}><circle cx={l * 170} cy={150} r={30} fill="#fffaf0" {...J} /><circle cx={l * 170} cy={150} r={12} fill={L} /></g>)}</g>;
/** BOLHA de sabão "nada de ruim me acontece": r≈1 no raio dado; `estoura` 0..1 vira gotinhas */
export const Bolha36: React.FC<{ r: number; estoura?: number; a?: number }> = ({ r, estoura = 0, a = 0 }) => { const e = c01(estoura); return e > 0 ? <g opacity={1 - e}>{Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2, d = r * (1 + 0.45 * e); return <path key={i} d={`M${c_(g) * d} ${s_(g) * d} l${c_(g) * 46} ${s_(g) * 46}`} stroke="#5b9fbc" strokeWidth={13} strokeLinecap="round" />; })}</g> : <g><ellipse rx={r * (1 + 0.015 * s_(a * 4))} ry={r * (1 - 0.015 * s_(a * 4))} fill="#f2fcff" opacity={0.16} /><ellipse rx={r * (1 + 0.015 * s_(a * 4))} ry={r * (1 - 0.015 * s_(a * 4))} fill="none" stroke="#5b9fbc" strokeWidth={8} /><path d={`M${-r * 0.72} ${-r * 0.36} Q${-r * 0.56} ${-r * 0.7} ${-r * 0.24} ${-r * 0.8}`} stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" /></g>; };
