// Ep. 20 — ELENCO DO ITEM 2 ("o que passa de verdade"). Peças só desta parte (ids SVG com prefixo "i2").
//   FumacaCaixa    fiozinho de fumaça roxa saindo da caixinha (a caixinha em si é a CaixaHeranca do gancho, em elenco_gancho.tsx).
//   FundoParreira  parreira verde-azeda (Ez 18:2): céu verde-limão, morros, pérgola de madeira com folhas e cachos de uva verde. Coordenadas da cena.
//   OvelhaAntiga   ovelha "de antigamente" (Ovelha2 com túnica listrada). `papel` "pai" (túnica creme, barbicha) ou "filho" (túnica azul).
//                  `azedo` 0..1 = careta de uva verde (olhos espremidos ><, dentes rangendo, bochecha verde, tremidinha).
//   SacoCulpa      saco de pano com pedras e a etiqueta "CULPA". Origem = fundo do saco (centro).
//   PlacaPare      carimbo/placa octogonal vermelha "PARE". Centro em (0,0), raio ≈ 150.
//   FundoJuda      Judá sombrio (vermelho-escuro): parede de pedra, colunas, braseiros, ídolos ao fundo, fumaça. `pulso` 0..1 = clarão vermelho.
//   IdoloPedra     ídolo de pedra atarracado (cara emburrada, sem nada demoníaco). Origem = base.
//   AltarPedra     altar de pedras empilhadas com fogo baixo. Origem = base.
//   MANASSES2 / AMOM2  presets de Pessoa2 (rei de manto escuro; rei jovem sem barba).
//   TV20           televisão de tela plana no rack, passando futebol. Origem = base do rack.
//   NuvemPecado    nuvenzinha escura com a palavra "PECADO". `some` 0..1 = desfaz em fiapos.
// Estilo Mascote v2: linha #3b2416, cor chapada, url(#t2) nos grupos desenhados ao vivo; brilho com url(#bri2)/url(#nev2).
import React from "react";
import { Easing } from "remotion";
import { Ovelha2, M } from "../../estilo/v2/ovelha2";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { REI2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";
import { L, UVA, UVA_S, JUDA, JUDA_S, ROXO_MALDICAO, BRILHO_MALDICAO, AZUL_TELA } from "./comum";
import { mix } from "./elenco20";
import { Uvas } from "../../curtos/05-celular-na-cama/elenco_terceiro";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
export const hs2 = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
type Pt = [number, number];

// ================================================================== FUMAÇA ROXA DA CAIXINHA
/** fiozinho de fumaça roxa escapando pela fresta da caixinha (a CaixaHeranca do gancho). Origem = boca da caixa. `k` 0..1. */
export const FumacaCaixa: React.FC<{ k: number; a: number }> = ({ k, a }) =>
  k > 0.01 ? (
    <g>
      {[0, 1, 2].map((i) => {
        const t = (a * 0.9 + i / 3) % 1;
        const x = 30 * Math.sin(t * 5 + i * 2) + (i - 1) * 26, y = -10 - 170 * t;
        return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(22 + 38 * t)} ry={f1(15 + 22 * t)} fill={BRILHO_MALDICAO} opacity={f1(k * 0.6 * (1 - t))} filter="url(#bri2)" />;
      })}
      <path d={`M-20 -4 C${f1(-44 + 14 * Math.sin(a * 4))} -50 ${f1(12 + 12 * Math.sin(a * 3))} -80 ${f1(-6 + 10 * Math.sin(a * 5))} -130`} stroke={ROXO_MALDICAO} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75 * k} />
      <path d={`M24 -6 C${f1(40 + 10 * Math.sin(a * 5))} -40 ${f1(10 + 10 * Math.sin(a * 4))} -70 ${f1(26 + 8 * Math.sin(a * 6))} -104`} stroke={BRILHO_MALDICAO} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6 * k} />
    </g>
  ) : null;

// ================================================================== PARREIRA (Ez 18:2)
const folha = "M0 0 C-14 -4 -30 -16 -32 -34 C-22 -32 -18 -40 -16 -50 C-8 -44 -2 -52 2 -62 C8 -50 14 -46 22 -50 C22 -38 28 -32 36 -30 C30 -12 16 -2 0 0 Z";
/** folha de parreira (origem no cabinho) */
export const FolhaUva: React.FC<{ x: number; y: number; r: number; s?: number; cor?: string }> = ({ x, y, r, s = 1, cor = UVA_S }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})`}>
    <path d={folha} fill={cor} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M0 -2 L0 -46 M0 -20 L-20 -32 M0 -24 L22 -34" stroke={L} strokeWidth={2.2} opacity={0.45} fill="none" strokeLinecap="round" />
  </g>
);
/** parreira verde-azeda (coordenadas da cena). `chao` = linha do chão. `vento` balança as folhas. */
export const FundoParreira: React.FC<{ a: number; id: string; chao?: number; cachos?: boolean }> = ({ a, id, chao = 1330, cachos = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e3ecb0" /><stop offset="0.6" stopColor="#f3f1c4" /><stop offset="1" stopColor="#f8eccb" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={chao + 400} fill={`url(#${id}ceu)`} />
    <circle cx={760} cy={760} r={200} fill="#fffbe0" opacity={0.6} filter="url(#bri2)" />
    <circle cx={760} cy={760} r={84} fill="#fff6c8" opacity={0.95} />
    {/* morros */}
    <path d={`M-400 ${chao - 260} C-100 ${chao - 340} 200 ${chao - 300} 420 ${chao - 330} C640 ${chao - 360} 900 ${chao - 290} 1480 ${chao - 330} L1480 ${chao} L-400 ${chao} Z`} fill="#cbdc9c" stroke="#8a6c58" strokeWidth={2.6} />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${-60 + i * 140} ${chao - 268 + 12 * Math.sin(i)} q10 -20 20 0 q10 -20 20 0`} stroke="#8a6c58" strokeWidth={2.4} fill="none" opacity={0.6} />
    ))}
    <path d={`M-400 ${chao - 140} C-60 ${chao - 200} 300 ${chao - 150} 560 ${chao - 180} C820 ${chao - 210} 1100 ${chao - 160} 1480 ${chao - 190} L1480 ${chao} L-400 ${chao} Z`} fill="#b3c97a" stroke={L} strokeWidth={3} />
    {/* fileiras de videira ao longe */}
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i} transform={`translate(${-40 + i * 170} ${chao - 150 + 6 * Math.sin(i * 2)})`}>
        <path d="M0 0 L0 -50" stroke="#8a6c58" strokeWidth={4} />
        <ellipse cx={0} cy={-56} rx={46} ry={22} fill="#93ae5c" stroke="#8a6c58" strokeWidth={2.6} />
      </g>
    ))}
    {/* chão */}
    <rect x={-400} y={chao} width={1880} height={1200} fill="#dcc48c" />
    <path d={`M-400 ${chao} H1480`} stroke={L} strokeWidth={4} />
    <path d={`M-400 ${chao + 70} C200 ${chao + 50} 700 ${chao + 90} 1480 ${chao + 60}`} stroke="#c4a86e" strokeWidth={10} fill="none" opacity={0.6} />
    {[[80, 30], [300, 120], [620, 40], [900, 110], [-60, 160], [480, 200]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${chao + y} q6 -18 12 0 q6 -22 12 0 q6 -16 12 0`} stroke="#6f8a3c" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    ))}
    {/* pérgola */}
    {[110, 970].map((x) => (
      <g key={x}>
        <rect x={x - 16} y={500} width={32} height={chao - 500} fill="#a37450" stroke={L} strokeWidth={4} />
        <path d={`M${x - 6} 560 L${x - 4} ${chao - 40}`} stroke="#80583a" strokeWidth={3} opacity={0.6} />
      </g>
    ))}
    <rect x={-200} y={490} width={1480} height={30} rx={8} fill="#a37450" stroke={L} strokeWidth={4} />
    {/* galhos retorcidos subindo nos postes */}
    {[110, 970].map((x, j) => (
      <path key={j} d={`M${x} ${chao - 10} C${x + 26} ${chao - 200} ${x - 30} ${chao - 400} ${x + 16} ${chao - 600} C${x + 40} ${chao - 700} ${x - 20} 640 ${x + 10} 520`} stroke="#7a5236" strokeWidth={9} fill="none" strokeLinecap="round" />
    ))}
    {/* folhagem em cima */}
    <path d="M-200 300 L1280 300 L1280 520 C1100 560 900 540 760 556 C600 572 420 548 260 560 C120 570 0 546 -200 556 Z" fill="#8fb04f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {Array.from({ length: 26 }, (_, i) => {
      const x = -60 + (i % 13) * 92 + (i > 12 ? 46 : 0), y = i > 12 ? 540 + 10 * Math.sin(i) : 470 + 14 * Math.cos(i);
      return <FolhaUva key={i} x={x} y={y} r={160 + 40 * Math.sin(i * 2.3) + 3 * Math.sin(a * 1.6 + i)} s={1.15 + 0.2 * hs2(i, 3)} cor={i % 3 === 0 ? "#a9c565" : UVA_S} />;
    })}
    {/* cachos pendurados */}
    {cachos && [[-20, 548, 0.7], [250, 560, 0.85], [560, 556, 0.75], [880, 552, 0.8]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${f1(2.5 * Math.sin(a * 1.4 + i))})`}><Uvas s={s} cor={UVA} seed={i + 2} /></g>
    ))}
    {/* luz de tarde verde-dourada */}
    <rect x={-400} y={-400} width={1880} height={2720} fill="#f6f0a0" opacity={0.08} />
  </g>
);

// ================================================================== OVELHA DE ANTIGAMENTE (pai / filho)
const TUN_ANT = {
  pai: { pano: "#eadab4", listra: "#b47543" },
  filho: { pano: "#a9c9d8", listra: "#5f8ea6" },
};
/** túnica listrada (objPeito) */
const TunicaAntiga: React.FC<{ papel: "pai" | "filho"; id: string }> = ({ papel, id }) => {
  const r = TUN_ANT[papel];
  const d = "M-76 -106 C-58 -130 -30 -138 0 -138 C30 -138 58 -130 76 -106 C86 -80 86 -46 80 -18 C30 -6 -30 -6 -80 -18 C-86 -46 -86 -80 -76 -106 Z";
  return (
    <g>
      <clipPath id={`${id}tn`}><path d={d} /></clipPath>
      <path d={d} fill={r.pano} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}tn)`}>
        {[-48, -16, 16, 48].map((x) => <rect key={x} x={x - 5} y={-150} width={10} height={160} fill={r.listra} opacity={0.75} />)}
        <path d="M-90 -40 C-40 -28 40 -28 90 -40 L90 0 L-90 0 Z" fill="#2b2030" opacity={0.12} />
      </g>
      <path d="M-30 -134 C-16 -114 16 -114 30 -134" fill="none" stroke={L} strokeWidth={3.4} strokeLinecap="round" />
      <path d="M-82 -66 C-30 -52 30 -52 82 -66 L82 -50 C30 -36 -30 -36 -82 -50 Z" fill={M.faixa} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    </g>
  );
};
/** careta de uva verde (coordenadas da cabeça da Ovelha2, já com a transformação da cabeça) */
const Careta: React.FC<{ k: number; a: number }> = ({ k, a }) => {
  if (k <= 0.01) return null;
  const range = 2.2 * Math.sin(a * 70); // dentes rangendo
  return (
    <g opacity={c01(k * 3)}>
      {/* tapa o rosto normal */}
      <ellipse cx={0} cy={-180} rx={50} ry={29} fill={M.la} />
      {/* bochechas verdes */}
      <ellipse cx={-42} cy={-172} rx={13} ry={8} fill={UVA} opacity={0.85} />
      <ellipse cx={42} cy={-172} rx={13} ry={8} fill={UVA} opacity={0.85} />
      <ellipse cx={0} cy={-162} rx={44} ry={16} fill={UVA} opacity={0.22} />
      {/* olhos espremidos > < */}
      <path d="M-36 -198 L-16 -189 L-36 -180" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 -198 L16 -189 L36 -180" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {/* rugas */}
      <Fio d="M-48 -196 l-8 -4 M-48 -184 l-9 2 M48 -196 l8 -4 M48 -184 l9 2" sw={3} op={0.9} cor={L} />
      {/* sobrancelhas franzidas */}
      <Fio d="M-40 -208 Q-28 -212 -14 -203 M40 -208 Q28 -212 14 -203" sw={3.6} op={1} cor={L} />
      {/* nariz */}
      <path d="M-7 -181 C-5 -184 5 -184 7 -181 C6 -176 3 -173 0 -173 C-3 -173 -6 -176 -7 -181 Z" fill={L} />
      {/* boca rangendo: dentes à mostra */}
      <g transform={`translate(${f1(range * 0.4)} 0)`}>
        <rect x={-20} y={-170} width={40} height={16} rx={5} fill="#fffdf6" stroke={L} strokeWidth={3.2} />
        <path d={`M-20 ${f1(-162 + range * 0.3)} L20 ${f1(-162 - range * 0.3)} M-10 -170 L-10 -154 M0 -170 L0 -154 M10 -170 L10 -154`} stroke={L} strokeWidth={2.2} />
      </g>
    </g>
  );
};
/** riscos "azedos" em volta da cabeça (coordenadas da ovelha) */
const RiscosAzedo: React.FC<{ k: number; a: number }> = ({ k, a }) => {
  if (k <= 0.01) return null;
  return (
    <g opacity={c01(k * 2)}>
      {[[-96, -250, -30], [96, -250, 30], [-112, -190, -80], [112, -190, 80]].map(([x, y, r], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${f1(0.8 + 0.25 * Math.sin(a * 14 + i))})`} d="M0 0 l6 -8 l6 8 l6 -8 l6 8" stroke={UVA_S} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {[[-70, -272], [74, -276]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M0 -10 q7 10 0 15 q-7 -5 0 -15 z" fill="#d8f0b0" stroke={L} strokeWidth={2.4} />
      ))}
    </g>
  );
};
/** barbicha de lã do pai */
const Barbicha: React.FC = () => (
  <g>
    <path d="M-30 -150 C-30 -128 -16 -110 0 -104 C16 -110 30 -128 30 -150 C20 -142 10 -140 0 -142 C-10 -140 -20 -142 -30 -150 Z" fill="#ece5d6" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <Fio d="M-12 -134 q4 10 6 20 M10 -134 q-2 10 -6 20" sw={2.2} op={0.5} cor={L} />
  </g>
);
export type OvelhaAntigaProps = Ovelha2Props & { papel: "pai" | "filho"; azedo?: number; a?: number };
/** ovelha de antigamente (túnica listrada). `azedo` 0..1 = careta de uva verde, com tremidinha. */
export const OvelhaAntiga: React.FC<OvelhaAntigaProps> = ({ papel, azedo = 0, a = 0, objPeito, objFrente, incl = 0, vira = 0, id = "i2oa", expr, ...p }) => {
  const oy = p.sentada ? 18 : 0;
  const treme = azedo > 0.5 ? 2.6 * Math.sin(a * 63) : 0;
  const cabeca = (filho: React.ReactNode) => <g transform={`translate(0 ${oy}) rotate(${incl} 0 -134) translate(${f1(vira * 4)} 0)`}>{filho}</g>;
  return (
    <g transform={`translate(${f1(treme)} 0)`}>
      <Ovelha2
        {...p}
        id={id}
        incl={incl}
        vira={azedo > 0.5 ? 0 : vira}
        expr={azedo > 0.5 ? "firme" : expr}
        objPeito={<><TunicaAntiga papel={papel} id={id} />{objPeito}</>}
        objFrente={<>
          {papel === "pai" && cabeca(<Barbicha />)}
          {cabeca(<Careta k={azedo} a={a} />)}
          <RiscosAzedo k={azedo} a={a} />
          {objFrente}
        </>}
      />
    </g>
  );
};

// ================================================================== SACO DE PEDRAS "CULPA"
/** saco de pano com pedras saindo e etiqueta CULPA. Origem = centro do fundo; altura ≈ 170. */
export const SacoCulpa: React.FC<{ s?: number; rot?: number; texto?: string }> = ({ s = 1, rot = 0, texto = "CULPA" }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={80} ry={10} fill={L} opacity={0.16} />
    {/* pedras saindo da boca */}
    {[[-30, -150, 22], [4, -162, 26], [34, -148, 20], [-8, -140, 20]].map(([x, y, r], i) => (
      <path key={i} d={`M${x - r} ${y} C${x - r} ${y - r * 0.9} ${x + r} ${y - r * 1.05} ${x + r} ${y} C${x + r} ${y + r * 0.7} ${x - r} ${y + r * 0.75} ${x - r} ${y} Z`} fill={i % 2 ? "#9a948a" : "#86807a"} stroke={L} strokeWidth={4} />
    ))}
    <path d="M-60 -128 C-96 -100 -98 -20 -70 -2 C-30 8 30 8 70 -2 C98 -20 96 -100 60 -128 C30 -112 -30 -112 -60 -128 Z" fill="#b89a6a" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-62 -128 C-30 -140 30 -140 62 -128 L56 -112 C30 -122 -30 -122 -56 -112 Z" fill="#a3865a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <Fio d="M-56 -90 C-62 -60 -58 -30 -46 -14 M48 -96 C56 -64 54 -34 44 -16" sw={2.6} op={0.45} cor={L} />
    {/* remendo / etiqueta */}
    <g transform="rotate(-5 0 -62)">
      <rect x={-66} y={-88} width={132} height={52} rx={8} fill="#fff4d8" stroke={L} strokeWidth={4} />
      <text x={0} y={-47} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={42} fill="#7a2a20" letterSpacing={1}>{texto}</text>
    </g>
  </g>
);

// ================================================================== CARIMBO "PARE"
const OCT = Array.from({ length: 8 }, (_, i) => { const g = ((i * 45 + 22.5) * Math.PI) / 180; return [Math.cos(g), Math.sin(g)] as Pt; });
const octD = (r: number) => `M${OCT.map(([x, y]) => `${f1(x * r)} ${f1(y * r)}`).join(" L")} Z`;
/** placa octogonal vermelha PARE com cara de carimbo (falhas de tinta). Centro (0,0), raio 150. */
export const PlacaPare: React.FC<{ respingo?: number }> = ({ respingo = 0 }) => (
  <g>
    {respingo > 0 && respingo < 1 && Array.from({ length: 10 }, (_, i) => {
      const g = (i * 36 + 10) * (Math.PI / 180), d = 170 + 80 * eo(respingo);
      return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d)} r={f1(9 * (1 - respingo) + 3)} fill="#c8392b" opacity={1 - respingo} />;
    })}
    <path d={octD(160)} fill="#2b1a14" opacity={0.25} transform="translate(10 14)" />
    <path d={octD(160)} fill="#c8392b" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <path d={octD(136)} fill="none" stroke="#fffaf0" strokeWidth={9} strokeLinejoin="round" />
    <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill="#fffaf0" letterSpacing={3}>PARE</text>
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={f1((hs2(i, 8) - 0.5) * 260)} cy={f1((hs2(i, 9) - 0.5) * 260)} r={f1(2 + 4 * hs2(i, 10))} fill="#e8705f" opacity={0.6} />)}
  </g>
);

// ================================================================== JUDÁ SOMBRIO
/** Judá de Manassés (vermelho-escuro). `chao` = linha do chão. `pulso` 0..1 = clarão vermelho (o "pior rei"). */
export const FundoJuda: React.FC<{ a: number; id: string; chao?: number; pulso?: number; idolos?: number }> = ({ a, id, chao = 1320, pulso = 0, idolos = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}ce`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2e1613" /><stop offset="0.55" stopColor={JUDA_S} /><stop offset="1" stopColor={JUDA} />
      </linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={chao + 400} fill={`url(#${id}ce)`} />
    {/* parede de pedra */}
    <rect x={-400} y={560} width={1880} height={chao - 560} fill="#5e2f27" />
    {Array.from({ length: 13 }, (_, r) => Array.from({ length: 12 }, (_, c) => (
      <rect key={`${r}-${c}`} x={-300 + c * 130 + (r % 2) * 65} y={572 + r * 58} width={124} height={52} rx={6} fill={r % 3 === 1 && c % 4 === 2 ? "#6a362c" : "none"} stroke="#3e1d18" strokeWidth={3} opacity={0.7} />
    )))}
    <rect x={-400} y={540} width={1880} height={34} fill="#4a2520" stroke={L} strokeWidth={4} />
    {/* colunas */}
    {[40, 1040].map((x) => (
      <g key={x}>
        <rect x={x - 60} y={540} width={120} height={chao - 540} fill="#7d4638" stroke={L} strokeWidth={5} />
        {[-30, 0, 30].map((dx) => <path key={dx} d={`M${x + dx} 580 L${x + dx} ${chao - 30}`} stroke="#5e3328" strokeWidth={4} />)}
        <rect x={x - 76} y={520} width={152} height={40} rx={6} fill="#8d5242" stroke={L} strokeWidth={5} />
        <rect x={x - 76} y={chao - 36} width={152} height={36} rx={6} fill="#8d5242" stroke={L} strokeWidth={5} />
      </g>
    ))}
    {/* ídolos ao fundo, em silhueta, em nichos */}
    {idolos > 0.01 && [[250, 900, 0.9], [830, 880, 1]].map(([x, y, s], i) => (
      <g key={i} opacity={idolos} transform={`translate(${x} ${y})`}>
        <path d="M-80 20 L-80 -170 C-80 -230 80 -230 80 -170 L80 20 Z" fill="#3a1b16" stroke={L} strokeWidth={4} />
        <g transform={`translate(0 10) scale(${s})`}><IdoloPedra cor="#5a4640" sombra="#4a3832" /></g>
      </g>
    ))}
    {/* braseiros */}
    {[[170, chao - 4], [910, chao - 4]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={-150} rx={160} ry={150} fill="#ff8a3c" opacity={0.18 + 0.05 * Math.sin(a * 7 + i)} filter="url(#nev2)" />
        <path d="M-10 0 L-26 -110 L26 -110 L10 0 Z" fill="#4a2a22" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-50 -110 C-50 -80 50 -80 50 -110 Z" fill="#6b3a2c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M-36 -112 C-40 -150 ${f1(-14 + 6 * Math.sin(a * 9 + i))} -170 -6 ${f1(-196 + 8 * Math.sin(a * 11 + i))} C6 -170 ${f1(30 + 5 * Math.sin(a * 8))} -160 36 -112 Z`} fill="#f2a03c" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M-16 -114 C-16 -132 -4 -146 0 -158 C8 -144 16 -132 16 -114 Z" fill="#fde08a" />
      </g>
    ))}
    {/* fumaça subindo */}
    {[0, 1, 2, 3].map((i) => {
      const t = (a * 0.08 + i / 4) % 1;
      return <ellipse key={i} cx={f1(200 + i * 230 + 40 * Math.sin(a * 0.5 + i))} cy={f1(1100 - 700 * t)} rx={180} ry={70} fill="#2a1512" opacity={f1(0.3 * Math.sin(Math.PI * t))} filter="url(#nev2)" />;
    })}
    {/* chão */}
    <rect x={-400} y={chao} width={1880} height={1200} fill="#3e211c" />
    <path d={`M-400 ${chao} H1480`} stroke={L} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-300 + i * 220} ${chao} L${-420 + i * 260} ${chao + 600}`} stroke="#2a1512" strokeWidth={3} opacity={0.6} />)}
    {/* clarão vermelho */}
    {pulso > 0.01 && <rect x={-400} y={-400} width={1880} height={2720} fill="#c8392b" opacity={0.28 * pulso} />}
    {/* vinheta */}
    <defs>
      <radialGradient id={`${id}vn`} cx="0.5" cy="0.5" r="0.72">
        <stop offset="0.5" stopColor="#120806" stopOpacity={0} /><stop offset="1" stopColor="#120806" stopOpacity={0.75} />
      </radialGradient>
    </defs>
    <rect x={-60} y={-60} width={1200} height={2040} fill={`url(#${id}vn)`} />
  </g>
);

/** ídolo de pedra atarracado (cara emburrada). Origem = base; altura ≈ 190. */
export const IdoloPedra: React.FC<{ cor?: string; sombra?: string; olhos?: number }> = ({ cor = "#a39a8e", sombra = "#857d72", olhos = 0 }) => (
  <g>
    <rect x={-44} y={-30} width={88} height={30} rx={6} fill={sombra} stroke={L} strokeWidth={4} />
    <path d="M-38 -30 L-46 -110 C-46 -124 46 -124 46 -110 L38 -30 Z" fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    {/* bracinhos cruzados */}
    <path d="M-40 -84 C-10 -70 10 -70 40 -84 L40 -66 C10 -54 -10 -54 -40 -66 Z" fill={sombra} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    {/* cabeça */}
    <path d="M-40 -112 C-46 -160 -30 -186 0 -186 C30 -186 46 -160 40 -112 Z" fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-44 -170 L-58 -184 L-40 -160 M44 -170 L58 -184 L40 -160" fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M-24 -156 L-8 -150 M24 -156 L8 -150" stroke={L} strokeWidth={4} strokeLinecap="round" />
    <circle cx={-15} cy={-142} r={5} fill={olhos > 0.01 ? mix("#2a1b15", "#ffb04a", olhos) : "#2a1b15"} />
    <circle cx={15} cy={-142} r={5} fill={olhos > 0.01 ? mix("#2a1b15", "#ffb04a", olhos) : "#2a1b15"} />
    <path d="M-14 -122 Q0 -130 14 -122" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
    <Fio d="M-30 -60 l10 6 M20 -40 l12 -4 M-20 -168 l8 4" sw={2.4} op={0.5} cor={L} />
  </g>
);

/** altar de pedras empilhadas com fogo baixo. Origem = base, largura ≈ 240, altura ≈ 160 (+ fogo). */
export const AltarPedra: React.FC<{ a: number; fogo?: number }> = ({ a, fogo = 1 }) => (
  <g>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill={L} opacity={0.2} />
    {[[-90, -40, 66, 42], [-22, -40, 70, 42], [50, -40, 66, 42], [-60, -84, 70, 44], [12, -84, 74, 44], [-110, -84, 46, 44], [86, -84, 40, 44]].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx={10} fill={i % 2 ? "#8b7d70" : "#9b8d7f"} stroke={L} strokeWidth={4} />
    ))}
    <rect x={-124} y={-118} width={248} height={36} rx={10} fill="#a89a8b" stroke={L} strokeWidth={4.5} />
    {fogo > 0.01 && (
      <g transform={`translate(0 -116) scale(${f1(fogo)})`}>
        <ellipse cx={0} cy={-30} rx={110} ry={70} fill="#ff8a3c" opacity={0.3} filter="url(#bri2)" />
        <path d={`M-60 0 C-66 -40 ${f1(-30 + 6 * Math.sin(a * 9))} -60 ${f1(-20 + 4 * Math.sin(a * 12))} ${f1(-96 + 8 * Math.sin(a * 10))} C-6 -66 6 -60 ${f1(10 + 4 * Math.sin(a * 11))} ${f1(-110 + 8 * Math.sin(a * 8))} C24 -70 ${f1(52 + 6 * Math.sin(a * 7))} -50 60 0 Z`} fill="#f2a03c" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-30 0 C-30 -24 -10 -40 -4 -62 C8 -40 30 -24 30 0 Z" fill="#fde08a" />
      </g>
    )}
  </g>
);

type Pre = Omit<Pessoa2Props, "id">;
/** Manassés: rei de manto escuro, barba cheia, coroa */
export const MANASSES2: Pre = { ...REI2, tunica: "#5a3a5e", faixa: "#b8902e", manto: { tipo: "capa", cor: "#2e2230", cor2: "#221827" }, cabelo: "#2a1a12", barba: "cheia", pele: PELE.media, larg: 1.1 };
/** Amom: rei jovem, sem barba, manto escuro mais claro */
export const AMOM2: Pre = { ...REI2, tunica: "#6f4f76", faixa: "#b8902e", manto: { tipo: "capa", cor: "#4a3046", cor2: "#3a2436" }, cabelo: "#3a2418", cabeloTipo: "curto", barba: "nenhuma", pele: PELE.media, larg: 0.96 };

// ================================================================== TV (casa de hoje)
/** TV de tela plana no rack, passando futebol. Origem = base do rack (centro). Tela ≈ 300 × 180. */
export const TV20: React.FC<{ a: number; id: string; brilho?: number }> = ({ a, id, brilho = 1 }) => {
  const bola: Pt = [60 * Math.sin(a * 2.2), 20 * Math.sin(a * 3.1)];
  return (
    <g>
      <ellipse cx={0} cy={-300} rx={300} ry={230} fill={AZUL_TELA} opacity={0.2 * brilho} filter="url(#nev2)" />
      {/* rack */}
      <rect x={-190} y={-90} width={380} height={90} rx={8} fill="#6b4a33" stroke={L} strokeWidth={5} />
      <path d="M-190 -46 H190 M0 -90 V0" stroke={L} strokeWidth={3} opacity={0.5} />
      <circle cx={-20} cy={-68} r={5} fill={L} /><circle cx={20} cy={-68} r={5} fill={L} />
      {/* pé e tela */}
      <rect x={-14} y={-130} width={28} height={42} fill="#2b2433" stroke={L} strokeWidth={4} />
      <rect x={-70} y={-98} width={140} height={14} rx={6} fill="#2b2433" stroke={L} strokeWidth={4} />
      <rect x={-170} y={-330} width={340} height={210} rx={12} fill="#2b2433" stroke={L} strokeWidth={6} />
      <clipPath id={`${id}tl`}><rect x={-156} y={-316} width={312} height={182} rx={6} /></clipPath>
      <g clipPath={`url(#${id}tl)`}>
        <rect x={-160} y={-320} width={320} height={190} fill="#4f9a4a" />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-160 + i * 70} y={-320} width={35} height={190} fill="#5aa653" />)}
        <path d="M0 -316 V-134 M-160 -225 H160" stroke="#eaf6e2" strokeWidth={3} opacity={0.8} />
        <circle cx={0} cy={-225} r={34} fill="none" stroke="#eaf6e2" strokeWidth={3} opacity={0.8} />
        {/* jogadorzinhos */}
        {[[-80, -250, "#e0573f"], [50, -200, "#3f6fc9"], [-30, -180, "#e0573f"], [100, -260, "#3f6fc9"]].map(([x, y, c], i) => (
          <g key={i} transform={`translate(${f1((x as number) + 14 * Math.sin(a * 2 + i))} ${y})`}>
            <circle cx={0} cy={-14} r={6} fill="#f0c89a" stroke={L} strokeWidth={2} />
            <rect x={-6} y={-8} width={12} height={16} rx={3} fill={c as string} stroke={L} strokeWidth={2} />
          </g>
        ))}
        <circle cx={f1(bola[0])} cy={f1(-215 + bola[1])} r={7} fill="#fff" stroke={L} strokeWidth={2.4} />
        <rect x={-160} y={-320} width={320} height={190} fill="#bfe9ff" opacity={0.12} />
      </g>
    </g>
  );
};

// ================================================================== NUVEM "PECADO"
/** nuvenzinha escura com a palavra PECADO. Centro (0,0), ~220 × 120. `some` 0..1 desfaz em fiapos. */
export const NuvemPecado: React.FC<{ some?: number; a?: number }> = ({ some = 0, a = 0 }) => {
  const k = c01(some);
  if (k >= 0.999) return null;
  return (
    <g opacity={1 - k} transform={`scale(${f1(1 + 0.5 * k)})`}>
      <path d="M-100 30 C-130 30 -136 -10 -106 -20 C-110 -56 -60 -66 -44 -44 C-30 -76 26 -76 36 -44 C56 -66 104 -50 96 -16 C128 -10 124 30 96 30 Z" fill="#3a2a46" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={130} ry={70} fill={ROXO_MALDICAO} opacity={0.3} filter="url(#bri2)" />
      <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill="#d9c8f0" letterSpacing={2} transform={`rotate(${f1(2 * Math.sin(a * 5))})`}>PECADO</text>
      {k > 0.01 && Array.from({ length: 8 }, (_, i) => {
        const g = (i * 45 * Math.PI) / 180, d = 80 + 120 * k;
        return <ellipse key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d * 0.6)} rx={18} ry={10} fill="#3a2a46" opacity={0.7} />;
      })}
    </g>
  );
};
