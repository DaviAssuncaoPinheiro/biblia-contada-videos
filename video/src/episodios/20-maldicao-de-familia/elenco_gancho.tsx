// Ep. 20 — peças só do GANCHO (ids SVG com prefixo "g20"). Estilo Mascote v2.
//   SalaQ0G        cópia parametrizável do QUADRO 0 (com os padrões = mesma imagem do CenaQuadro0, susto 1): deixa a ovelha atuar,
//                  muda a hora (luz quente do "Não."), tira as correntes e põe a Bíblia na mão (H4).
//   CaixaHeranca   caixinha de herança com "?" na frente (H4: o pai entrega pro filhote). EXPORTADA pro item 2 reabrir:
//                  `abre` 0..1 (a tampa vira pra trás e sai luz), `texto` (rótulo da frente), `dentro` (o que sobe de dentro), `sobe` 0..1.
//   CenaExilio     H2: exílio na Babilônia ao entardecer (zigurate, rio, palmeiras), o povo cochichando e Ezequiel à direita.
//   BalaoDitado    balão de cochicho "MALDIÇÃO DE / FAMÍLIA!" (com o cachinho de uva verde, semente do item 2).
//   CenaJerusalem  H3: Jerusalém de dia; o cego à esquerda, Pedro perguntando, os pais idosos no fundo, Jesus à DIREITA na luz.
//   SetaCulpa      seta vermelha de culpa que se desenha (`k`) e quebra ao meio (`quebra`).
//   BibliaMao      Bíblia aberta pequena (nas mãos da ovelha) com brilho.
//   EloOuro        elo dourado solto (voa da Bíblia pro rastreador).
//   SalaPaiFilho   H4: o pai (camisa xadrez) e o filhote na sala de fim de tarde.
//   ParedeRetratos H5: parede comprida com os retratos bisavô → avô → pai → você ligados pela corrente; cadeado "?" na ponta.
import React from "react";
import { Easing } from "remotion";
import { L, DOURADO, FONTE, COR, OURO_ANTIGO, PAREDE_TARDE, UVA, UVA_S } from "./comum";
import { OvelhaFam, Sala20, Sofa20, Retrato20, Corrente20, Grilhao20, Cadeado20, curva, mix } from "./elenco20";
import type { OvelhaFamProps } from "./elenco20";
import { Q0, caminhoCorrente } from "./quadro0";
import { Ovelha2, M as M2 } from "../../estilo/v2/ovelha2";
import type { Ovelha2Props } from "../../estilo/v2/ovelha2";
import { Pessoa2, JESUS2, PROFETA2, PEDRO2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ceu2, Sol2, Nuvem2, Morro2, Muralha2, Vila2, Palmeira2, Cipreste2, Tufos, Pedra2, Ondas2, Caminho2, Passaros2 } from "../../estilo/v2/cenario2";
import { RoloJo } from "../19-deus-fala-por-sonho/elenco_gancho";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
type Pt = [number, number];

// ================================================================== QUADRO 0 parametrizável
/**
 * Mesmo desenho do CenaQuadro0 (susto = 1). Com os padrões é a MESMA imagem.
 * `ov` troca a atuação da ovelha; `hora` 0 noite → 0,5 tarde; `luz` 0..1 = luz quente (abajur/janela) depois do "Não.";
 * `retExpr` = cara dos retratos; `correnteCor` = cor do ferro (hit-stop: branco); `objFrente` = coisa nas mãos da ovelha (coordenadas da ovelha).
 */
export const SalaQ0G: React.FC<{
  a: number; prende?: number; assombra?: number; pulo?: number; estoura?: number; hora?: number; luz?: number; ov?: Partial<OvelhaFamProps>;
  retExpr?: Ovelha2Props["expr"]; correnteCor?: string; ovDy?: number; ovDx?: number; objFrente?: React.ReactNode; grilhao?: number; id?: string; extra?: React.ReactNode;
}> = ({ a, prende = 1, assombra = 1, pulo = 0, estoura = 0, hora = 0, luz = 0, ov = {}, retExpr, correnteCor, ovDy = 0, ovDx = 0, objFrente, grilhao = 1, id = "g20q", extra }) => {
  const O = Q0.ovelha;
  const k = c01(prende);
  const fecha = c01((k - 0.86) / 0.14);
  const tremeR = 3 * Math.sin(a * 41) * c01(assombra) * (1 - estoura);
  return (
    <g>
      <Sala20 a={a} hora={hora} sombrio={0.75 * assombra * (1 - estoura)} chao={1300} janela={[900, 560]} abajur={[930, 1300]} id={`${id}sl`} />
      {luz > 0.01 && (
        <g>
          <ellipse cx={900} cy={700} rx={520} ry={600} fill="#ffcf7a" opacity={0.32 * luz} filter="url(#bri2)" />
          <ellipse cx={560} cy={1000} rx={460} ry={380} fill="#ffe2a6" opacity={0.18 * luz} filter="url(#bri2)" />
        </g>
      )}
      {Q0.retratos.map((r, i) => (
        <g key={i} transform={`translate(${f1(r.x + tremeR * (i % 2 ? 1 : -1))} ${f1(r.y - pulo * 6 * (i === 1 ? 1 : 0.5))})`}>
          <Retrato20 a={a} id={`${id}r${i}`} papel={r.papel} w={r.w} h={r.h} torto={r.torto + tremeR * 0.6} oval={r.oval} assombra={assombra * (1 - estoura)} expr={retExpr ?? (estoura > 0.5 ? "ri" : "feliz")} />
        </g>
      ))}
      <g transform={`translate(${Q0.sofa.x} ${Q0.sofa.y})`}><Sofa20 parte="fundo" w={Q0.sofa.w} /></g>
      {k > 0.001 && [0, 1, 2].map((i) => (
        <Corrente20 key={i} pts={caminhoCorrente(i)} k={c01(k * 1.08 - i * 0.04)} elo={30} brilho={assombra} estoura={estoura} a={a} seed={i * 7 + 1}
          {...(correnteCor ? { cor: correnteCor, corS: correnteCor } : {})} />
      ))}
      <g transform={`translate(${f1(O.x + ovDx)} ${f1(O.y - 70 * pulo + ovDy)}) scale(${O.s}) rotate(${f1(3 * Math.sin(a * 30) * pulo)})`}>
        <OvelhaFam
          id={`${id}ov`} papel="voce" expr="medo" reacao maoE={[-124, -160 - 24 * pulo]} maoD={[120, -150 - 24 * pulo]} olhar={[-3, -5]} incl={-5} passo={0.35} orelha={0.4}
          {...ov}
          objFrente={objFrente}
        />
      </g>
      {k > 0.8 && estoura < 0.3 && grilhao > 0.01 && (
        <g transform={`translate(${f1(Q0.tornozelo[0] + ovDx)} ${f1(Q0.tornozelo[1] - 70 * pulo + ovDy)})`} opacity={(1 - c01(estoura / 0.3)) * grilhao}>
          <Grilhao20 fecha={fecha} s={1.15} brilho={assombra} a={a} />
        </g>
      )}
      <g transform={`translate(${Q0.sofa.x} ${Q0.sofa.y})`}><Sofa20 parte="frente" w={Q0.sofa.w} /></g>
      {extra}
    </g>
  );
};

/** grilhão que se abre e cai do tornozelo (depois do "Não."): k 0..1 */
export const GrilhaoCai: React.FC<{ k: number; x: number; y: number }> = ({ k, x, y }) => {
  if (k <= 0 || k >= 1) return null;
  const e = Easing.in(Easing.quad)(k);
  return (
    <g transform={`translate(${f1(x + 60 * k)} ${f1(y - 120 * Math.sin(k * Math.PI) + 40 * e)}) rotate(${f1(260 * k)})`} opacity={1 - c01((k - 0.7) / 0.3)}>
      <Grilhao20 fecha={1 - k} s={1.15} />
    </g>
  );
};

// ================================================================== CAIXINHA DA HERANÇA (exportada pro item 2)
/**
 * Caixinha de herança (centro da base em (0,0), ~120 px de largura com s=1). Papelão/madeira com fita e um "?" na frente.
 * abre 0..1 = a tampa vira pra trás e sai luz dourada de dentro. texto = rótulo da frente (padrão "?").
 * dentro = o que sobe de dentro (desenhado no centro da boca da caixa, (0,-h)); sobe 0..1 = quanto subiu (−160 px).
 * brilho 0..1 = halo dourado em volta (pulso do "?" ). a = tempo (balanço do "?").
 */
export const CaixaHeranca: React.FC<{ abre?: number; texto?: string; dentro?: React.ReactNode; sobe?: number; brilho?: number; a?: number; s?: number; cor?: string; corS?: string; fita?: string }> = ({
  abre = 0, texto = "?", dentro, sobe = 0, brilho = 0, a = 0, s = 1, cor = "#c99a5c", corS = "#a8793f", fita = "#c8392b",
}) => {
  const w = 120, h = 92, ab = eo(abre);
  const tam = texto.length <= 2 ? 70 : Math.min(40, 200 / texto.length);
  return (
    <g transform={`scale(${f1(s)})`}>
      {brilho > 0.01 && <ellipse cx={0} cy={-h / 2} rx={w * 0.95} ry={h * 0.95} fill={DOURADO} opacity={0.45 * brilho} filter="url(#bri2)" />}
      <ellipse cx={0} cy={2} rx={w * 0.58} ry={9} fill={L} opacity={0.16} />
      {/* luz de dentro (quando abre) */}
      {ab > 0.02 && (
        <g>
          <path d={`M${-w / 2 + 8} ${-h} L${-w * 0.95} ${-h - 260 * ab} L${w * 0.95} ${-h - 260 * ab} L${w / 2 - 8} ${-h} Z`} fill="#ffe9a8" opacity={0.55 * ab} filter="url(#bri2)" />
          <ellipse cx={0} cy={-h} rx={w * 0.5} ry={16} fill="#fff3c4" opacity={0.9 * ab} />
        </g>
      )}
      {dentro && sobe > 0.001 && <g transform={`translate(0 ${f1(-h - 160 * eo(sobe))}) scale(${f1(0.4 + 0.6 * eo(sobe))})`}>{dentro}</g>}
      {/* fundo da boca (interior) */}
      {ab > 0.02 && <path d={`M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2 - 6} ${-h + 14} L${-w / 2 + 6} ${-h + 14} Z`} fill="#6e4a2a" stroke={L} strokeWidth={3} />}
      {/* corpo */}
      <path d={`M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2 - 4} 0 L${-w / 2 + 4} 0 Z`} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${w / 2 - 22} ${-h} L${w / 2} ${-h} L${w / 2 - 4} 0 L${w / 2 - 24} 0 Z`} fill={corS} opacity={0.7} />
      <rect x={-9} y={-h} width={18} height={h} fill={fita} stroke={L} strokeWidth={3} />
      {/* rótulo */}
      <g transform={`translate(0 ${f1(-h / 2 + 2)}) rotate(${f1(3 * Math.sin(a * 3))})`}>
        <rect x={-34} y={-30} width={68} height={60} rx={8} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
        <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={COR.verm}>{texto}</text>
      </g>
      {/* tampa (vira pra trás a partir da aresta de trás) */}
      <g transform={`translate(0 ${-h}) rotate(${f1(-118 * ab)} ${-w / 2 - 6} 0)`}>
        <path d={`M${-w / 2 - 8} -22 L${w / 2 + 8} -22 L${w / 2 + 8} 2 L${-w / 2 - 8} 2 Z`} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-11} y={-23} width={22} height={26} fill={fita} stroke={L} strokeWidth={3} />
        {ab < 0.5 && (
          <g transform="translate(0 -24)">
            <path d="M0 0 C-14 -26 -40 -22 -32 -6 C-26 4 -10 2 0 0 C10 2 26 4 32 -6 C40 -22 14 -26 0 0 Z" fill={fita} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
            <circle cx={0} cy={-2} r={6} fill={fita} stroke={L} strokeWidth={3} />
          </g>
        )}
      </g>
    </g>
  );
};

// ================================================================== BÍBLIA NA MÃO / ELO DOURADO
/** Bíblia aberta pequena; centro (0,0), ~150 × 90. abre 0..1 (fechada → aberta), brilho 0..1. */
export const BibliaMao: React.FC<{ abre?: number; brilho?: number; a?: number }> = ({ abre = 1, brilho = 0, a = 0 }) => {
  const k = eo(abre);
  return (
    <g>
      {brilho > 0.01 && <ellipse cx={0} cy={-30} rx={130} ry={110} fill="#ffe7a0" opacity={(0.55 + 0.1 * Math.sin(a * 6)) * brilho} filter="url(#bri2)" />}
      {k < 0.5 ? (
        <g transform={`scale(${f1(1 - k)} 1)`}>
          <rect x={-46} y={-56} width={92} height={112} rx={7} fill="#7a3a2a" stroke={L} strokeWidth={4} />
          <path d="M0 -30 L0 26 M-18 -12 L18 -12" stroke={DOURADO} strokeWidth={7} strokeLinecap="round" />
        </g>
      ) : (
        <g transform={`scale(${f1(k)} 1)`}>
          <path d="M0 -44 C-26 -54 -60 -54 -82 -44 L-82 44 C-60 36 -26 36 0 44 Z" fill="#fbf3dc" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M0 -44 C26 -54 60 -54 82 -44 L82 44 C60 36 26 36 0 44 Z" fill="#fbf3dc" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-70 -24 L-14 -28 M-70 -8 L-14 -12 M-70 8 L-20 4 M14 -28 L70 -24 M14 -12 L70 -8 M14 4 L64 8" stroke={L} strokeWidth={2.4} opacity={0.45} strokeLinecap="round" />
          <path d="M0 -44 L0 44" stroke={L} strokeWidth={3.4} />
          <path d="M-84 44 C-60 52 -24 52 0 48 C24 52 60 52 84 44" fill="none" stroke="#7a3a2a" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** elo dourado solto (o mesmo desenho dos elos do Hud20), centro (0,0), ~112 × 80 com s=1 */
export const EloOuro: React.FC<{ s?: number; rot?: number; brilho?: number }> = ({ s = 1, rot = 0, brilho = 1 }) => (
  <g transform={`rotate(${f1(rot)}) scale(${f1(s)})`}>
    {brilho > 0.01 && <ellipse rx={80} ry={60} fill={DOURADO} opacity={0.45 * brilho} filter="url(#bri2)" />}
    <ellipse rx={56} ry={40} fill="none" stroke={L} strokeWidth={26} />
    <ellipse rx={56} ry={40} fill="none" stroke={DOURADO} strokeWidth={16} />
    <path d="M-34 -30 q30 -12 60 -4" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

// ================================================================== H2 · EXÍLIO NA BABILÔNIA
/** balão de cochicho "MALDIÇÃO DE / FAMÍLIA!" — centro (0,0); k 0..1 = pipoca; cauda [x,y] relativa; treme 0..1 */
export const BalaoDitado: React.FC<{ k: number; cauda: Pt; a?: number; treme?: number }> = ({ k, cauda, a = 0, treme = 0 }) => {
  if (k <= 0.001) return null;
  const w = 520, h = 236;
  const tx = treme * 3 * Math.sin(a * 47);
  const lob = Array.from({ length: 14 }, (_, i) => {
    const t = (i / 14) * Math.PI * 2;
    return [Math.cos(t) * w * 0.5, Math.sin(t) * h * 0.5] as Pt;
  });
  let d = `M${f1(lob[0][0])} ${f1(lob[0][1])}`;
  lob.forEach((p, i) => {
    const q = lob[(i + 1) % lob.length];
    const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    const n = Math.hypot(mx, my) || 1;
    d += ` Q${f1(mx + (mx / n) * 30)} ${f1(my + (my / n) * 30)} ${f1(q[0])} ${f1(q[1])}`;
  });
  return (
    <g transform={`translate(${f1(tx)} 0) scale(${f1(k)})`}>
      {/* bolinhas da cauda (cochicho) */}
      {[0.35, 0.62, 0.86].map((t, i) => (
        <circle key={i} cx={f1(cauda[0] * t)} cy={f1(h * 0.42 + (cauda[1] - h * 0.42) * t)} r={f1(20 - i * 5)} fill="#fffaf0" stroke={L} strokeWidth={4} />
      ))}
      <path d={d} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" strokeDasharray="26 12" />
      <path d={d} fill="#fffaf0" stroke="none" />
      <text x={-30} y={-14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={74} fill={COR.tinta} letterSpacing={1}>MALDIÇÃO DE</text>
      <text x={-30} y={66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={74} fill={COR.verm} letterSpacing={1}>FAMÍLIA!</text>
      {/* cachinho de uva verde (semente do ditado do item 2) */}
      <g transform="translate(200 30) rotate(12)">
        <path d="M0 -44 q6 -14 18 -16" stroke="#6b4a2a" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M6 -46 q18 -10 26 4 q-14 6 -26 -4 z" fill={UVA_S} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
        {[[-12, -30], [10, -30], [-20, -10], [0, -10], [20, -10], [-10, 10], [12, 10], [0, 30]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={12} fill={UVA} stroke={L} strokeWidth={2.8} />
        ))}
      </g>
    </g>
  );
};

/** zigurate de Babilônia ao longe; centro da base em (x,y) */
const Zigurate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#8a6c58" strokeWidth={2.6} strokeLinejoin="round">
    <path d="M-200 0 L-170 -60 L170 -60 L200 0 Z" fill="#e3b77e" />
    <path d="M-140 -60 L-116 -116 L116 -116 L140 -60 Z" fill="#e8c28c" />
    <path d="M-86 -116 L-66 -164 L66 -164 L86 -116 Z" fill="#eecb98" />
    <path d="M-36 -164 L-26 -200 L26 -200 L36 -164 Z" fill="#f2d4a4" />
    <path d="M-14 0 L-10 -200 L10 -200 L14 0 Z" fill="#d9a86e" opacity={0.85} />
    {[-120, -60, 60, 120].map((xx) => <path key={xx} d={`M${xx} -10 L${xx} -50`} opacity={0.5} />)}
  </g>
);

/** ovelha do povo (túnica antiga = Ovelha2 padrão), pés na origem */
const OvPovo: React.FC<Ovelha2Props & { s?: number; x: number; y: number }> = ({ s = 1, x, y, ...p }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(s)})`}><Ovelha2 {...p} /></g>
);

export const EZ = {
  povo: [[170, 1340], [345, 1352], [510, 1336]] as Pt[],
  sPovo: 1.28,
  balao: [330, 760] as Pt,
  ezequiel: [800, 1330] as Pt,
  sEz: 1.32,
  /** centro do rolo aberto (cena) */
  rolo: [800, 1330 - 150 * 1.32] as Pt,
} as const;

/**
 * H2: exílio na Babilônia ao entardecer. `povo` = atuação de cada ovelha do povo (3); `ez` = atuação do Ezequiel;
 * `ergue` 0..1 = ele ergue o rolo fechado; `rolo` 0..1 = o rolo abre na frente do peito. `extra` por cima (balão, carimbos).
 */
export const CenaExilio: React.FC<{ a: number; povo?: Partial<Ovelha2Props>[]; ez?: Partial<Pessoa2Props>; ergue?: number; rolo?: number; luz?: number; extra?: React.ReactNode; id?: string }> = ({
  a, povo = [], ez = {}, ergue = 0, rolo = 0, luz = 0, extra, id = "g20ex",
}) => {
  const [ex, ey] = EZ.ezequiel;
  const ek = eo(ergue);
  const hw = 105 * Math.max(0.1, c01(rolo));
  const abrindo = rolo > 0.02;
  const resp = 1 + 0.01 * Math.sin(a * 2.4);
  return (
    <g>
      <Ceu2 tipo="tarde" id={`${id}c`} />
      <rect x={-300} y={-300} width={1680} height={1400} fill="#f0a35e" opacity={0.18} />
      <Sol2 x={250} y={930} r={120} halo={1.2} cor="#ffd08a" />
      <Nuvem2 x={760} y={430} s={1.1} cor="#fbe0c0" op={0.9} />
      <Nuvem2 x={170} y={560} s={0.8} cor="#fbe0c0" op={0.85} espelha />
      <Passaros2 pts={[[600, 640, 1], [650, 610, 0.8], [700, 650, 0.7]]} />
      <Morro2 longe d="M-300 1030 C0 960 300 1000 560 980 C820 960 1100 1000 1380 970 L1380 1200 L-300 1200 Z" cor="#e7b98a" />
      <Zigurate x={680} y={1010} s={1.05} />
      <Muralha2 x={330} y={1030} s={0.8} cor="#e8c592" />
      {/* o rio */}
      <path d="M-300 1060 C100 1040 600 1070 1380 1050 L1380 1140 L-300 1140 Z" fill="#8fb3c4" stroke={L} strokeWidth={3} />
      <Ondas2 pts={[[120, 1090, 1], [420, 1100, 0.9], [760, 1085, 1], [960, 1110, 0.8]]} cor="#fff2d6" op={0.8} />
      <Morro2 d="M-300 1130 C100 1110 500 1140 800 1120 C1000 1110 1200 1130 1380 1120 L1380 2300 L-300 2300 Z" cor="#d9a36a">
        <Tufos pts={[[90, 1210, 1], [470, 1230, 0.9], [980, 1200, 1], [700, 1520, 1], [140, 1560, 0.9]]} />
      </Morro2>
      <Palmeira2 x={60} y={1150} s={1.1} />
      <Palmeira2 x={1000} y={1140} s={1.0} espelha />
      <Pedra2 x={EZ.ezequiel[0] + 10} y={EZ.ezequiel[1] + 18} s={1.9} cor="#c9a67a" />
      {/* luz de Deus atrás do Ezequiel */}
      {luz > 0.01 && <ellipse cx={ex} cy={ey - 280} rx={260} ry={340} fill="#ffe6a0" opacity={0.45 * luz} filter="url(#bri2)" />}
      {/* o povo cochichando */}
      <g filter="url(#t2)">
        {EZ.povo.map(([x, y], i) => (
          <OvPovo key={i} id={`${id}p${i}`} x={x} y={y} s={EZ.sPovo * (i === 1 ? 1.04 : 1)} expr="fala" vira={i === 0 ? 0.5 : i === 2 ? -0.5 : 0}
            incl={i === 0 ? 8 : i === 2 ? -8 : 0} {...(povo[i] ?? {})} />
        ))}
      </g>
      {/* Ezequiel (à direita) */}
      <g transform={`translate(${ex} ${ey}) scale(${EZ.sEz} ${f1(EZ.sEz * resp)})`} filter="url(#t2)">
        <Pessoa2 id={`${id}ez`} {...PROFETA2} expr="firme" vira={-0.3}
          maoE={abrindo ? [-hw - 6, -146] : [-66, -128]}
          maoD={abrindo ? [hw + 6, -146] : [66 + 40 * ek, -128 - 200 * ek]}
          objD={!abrindo ? <g transform={`rotate(${f1(-20 + 30 * ek)})`}><rect x={-14} y={-54} width={28} height={108} rx={12} fill="#f4e6c4" stroke={L} strokeWidth={4} /><rect x={-17} y={-60} width={34} height={14} rx={5} fill="#8a5631" stroke={L} strokeWidth={3} /><rect x={-17} y={46} width={34} height={14} rx={5} fill="#8a5631" stroke={L} strokeWidth={3} /></g> : undefined}
          {...ez} />
        {abrindo && (
          <g>
            <g transform="translate(0 -150)"><RoloJo abre={rolo} id={`${id}rl`} /></g>
            {[-1, 1].map((l) => <circle key={l} cx={l * (hw + 4)} cy={-144} r={13} fill={PELE.escura} stroke={L} strokeWidth={4} />)}
          </g>
        )}
      </g>
      {/* véu ocre do entardecer */}
      <rect x={-300} y={-300} width={1680} height={2600} fill="#e08a3c" opacity={0.08} />
      {extra}
    </g>
  );
};

// ================================================================== H3 · JERUSALÉM (o cego de nascença)
export const JR = {
  cego: [200, 1420] as Pt, sCego: 1.3,
  pedro: [455, 1410] as Pt, sPedro: 1.2,
  jesus: [730, 1400] as Pt, sJesus: 1.25,
  velho: [650, 900] as Pt, velha: [752, 905] as Pt, sPais: 0.72,
  balao: [370, 640] as Pt,
} as const;
const CEGO: Partial<Pessoa2Props> = { tunica: "#cdb58c", faixa: "#7a5a3a", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.morena, manto: { tipo: "xale", cor: "#9c7b58" } };
const VELHO: Partial<Pessoa2Props> = { tunica: "#a8907a", faixa: "#6b4a33", cabeloTipo: "curto", cabelo: "#ece6da", barba: "longa", barbaCor: "#f1ece2", pele: PELE.media, manto: { tipo: "capa", cor: "#8a7560", cor2: "#76624f" } };
const VELHA: Partial<Pessoa2Props> = { mulher: true, tunica: "#9c86a8", faixa: "#e9dcc4", cabeca: "veu", cabecaCor: "#ece1cc", cabecaCor2: "#7d6a8c", cabelo: "#dcd6cc", pele: PELE.morena };

/** balão "QUEM / PECOU?" de Pedro; centro (0,0); k 0..1 */
export const BalaoQuem: React.FC<{ k: number; cauda: Pt; sai?: number }> = ({ k, cauda, sai = 0 }) => {
  const kk = k * (1 - eo(sai));
  if (kk <= 0.001) return null;
  const w = 330, h = 200;
  return (
    <g transform={`scale(${f1(kk)})`} opacity={1 - c01(sai * 1.4)}>
      <path d={`M-40 ${h / 2 - 12} L${f1(cauda[0])} ${f1(cauda[1])} L30 ${h / 2 - 12} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={60} fill="#fffaf0" stroke={L} strokeWidth={5} />
      <path d={`M-36 ${h / 2 - 14} L28 ${h / 2 - 14}`} stroke="#fffaf0" strokeWidth={10} />
      <text x={0} y={-16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={COR.tinta}>QUEM</text>
      <text x={0} y={62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={COR.verm}>PECOU?</text>
    </g>
  );
};

/** ponto numa curva quadrática */
const quad = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => [
  (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
  (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
];
/**
 * Seta vermelha de culpa (coordenadas da cena). k 0..1 = desenha de p0 a p1 pela curva (controle c).
 * quebra 0..1 = parte ao meio: as duas metades giram e caem, e somem.
 */
export const SetaCulpa: React.FC<{ p0: Pt; c: Pt; p1: Pt; k: number; quebra?: number; sw?: number; cor?: string }> = ({ p0, c, p1, k, quebra = 0, sw = 22, cor = COR.verm }) => {
  if (k <= 0.001) return null;
  const N = 24;
  const kk = eo(k);
  const pts = Array.from({ length: N + 1 }, (_, i) => quad(p0, c, p1, (i / N) * kk));
  const q = eo(quebra);
  const meio = Math.floor(N / 2);
  const mid = pts[meio];
  const fim = pts[N], ant = pts[N - 2];
  const ang = Math.atan2(fim[1] - ant[1], fim[0] - ant[0]);
  const cabeca = (
    <path d={`M${f1(fim[0] + Math.cos(ang) * 40)} ${f1(fim[1] + Math.sin(ang) * 40)} L${f1(fim[0] + Math.cos(ang + 2.3) * 44)} ${f1(fim[1] + Math.sin(ang + 2.3) * 44)} L${f1(fim[0] + Math.cos(ang - 2.3) * 44)} ${f1(fim[1] + Math.sin(ang - 2.3) * 44)} Z`}
      fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
  );
  const linha = (ps: Pt[], key: string) => (
    <g key={key}>
      <polyline points={ps.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")} fill="none" stroke={L} strokeWidth={sw + 8} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={ps.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")} fill="none" stroke={cor} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  if (quebra <= 0.001) return <g>{linha(pts, "a")}{kk > 0.6 && cabeca}</g>;
  const op = 1 - c01((quebra - 0.6) / 0.4);
  const g = 260 * q * q;
  return (
    <g opacity={op}>
      <g transform={`translate(${f1(-30 * q)} ${f1(g)}) rotate(${f1(-50 * q)} ${f1(mid[0])} ${f1(mid[1])})`}>{linha(pts.slice(0, meio + 1), "a")}</g>
      <g transform={`translate(${f1(30 * q)} ${f1(g * 1.1)}) rotate(${f1(60 * q)} ${f1(mid[0])} ${f1(mid[1])})`}>{linha(pts.slice(meio), "b")}{cabeca}</g>
      {quebra < 0.35 && (
        <g transform={`translate(${f1(mid[0])} ${f1(mid[1])}) scale(${f1(0.6 + 1.4 * c01(quebra / 0.35))})`} opacity={1 - c01(quebra / 0.35)}>
          {Array.from({ length: 8 }, (_, i) => {
            const t = (i / 8) * Math.PI * 2;
            return <path key={i} d={`M${f1(Math.cos(t) * 16)} ${f1(Math.sin(t) * 16)} L${f1(Math.cos(t) * 44)} ${f1(Math.sin(t) * 44)}`} stroke={L} strokeWidth={6} strokeLinecap="round" />;
          })}
        </g>
      )}
    </g>
  );
};

/**
 * H3: Jerusalém de dia. Cego à esquerda (bengala, olhos fechados), Pedro no meio, os pais idosos no fundo (perto do portão), Jesus à DIREITA na luz.
 * `jesus` 0..1 = aparece; `luz` 0..1 = luz dourada do lado direito. Atuações: jp (Jesus), pp (Pedro), cp (cego), vp/mp (pai/mãe do cego).
 */
export const CenaJerusalem: React.FC<{
  a: number; jesus?: number; luz?: number; jp?: Partial<Pessoa2Props>; pp?: Partial<Pessoa2Props>; cp?: Partial<Pessoa2Props>; vp?: Partial<Pessoa2Props>; mp?: Partial<Pessoa2Props>;
  jDy?: number; extra?: React.ReactNode; antes?: React.ReactNode; id?: string;
}> = ({ a, jesus = 1, luz = 1, jp = {}, pp = {}, cp = {}, vp = {}, mp = {}, jDy = 0, extra, antes, id = "g20jr" }) => {
  const pisca = (off: number) => ((a + off) % 3.4) > 3.28;
  const resp = (f: number) => 1 + 0.01 * Math.sin(a * 2.3 + f);
  const ej = eo(jesus);
  const P = (pos: Pt, s: number, f: number, kids: React.ReactNode, sx = 1) => (
    <g transform={`translate(${pos[0]} ${pos[1]}) scale(${f1(s * sx)} ${f1(s * resp(f))})`} filter="url(#t2)">{kids}</g>
  );
  return (
    <g>
      <Ceu2 tipo="dia" id={`${id}c`} />
      <Sol2 x={820} y={330} r={86} halo={1.1} />
      <Nuvem2 x={250} y={380} s={1.0} />
      <Nuvem2 x={640} y={560} s={0.7} op={0.9} espelha />
      <Morro2 longe d="M-300 900 C0 840 300 880 560 860 C820 840 1100 880 1380 850 L1380 1100 L-300 1100 Z" cor="#d8d0a6" />
      <Vila2 x={180} y={905} s={0.85} />
      <Muralha2 x={600} y={915} s={1.05} cor="#efdcb0" />
      <Cipreste2 x={980} y={915} s={0.9} longe />
      <Cipreste2 x={40} y={915} s={0.8} longe />
      <Morro2 d="M-300 910 C100 900 500 920 800 905 C1000 900 1200 910 1380 905 L1380 2300 L-300 2300 Z" cor="#ecd6a4">
        <Caminho2 d="M560 912 C540 1050 420 1300 300 1920 L900 1920 C780 1300 650 1050 640 912 Z" />
        <Tufos pts={[[90, 1000, 1], [980, 1010, 1], [120, 1500, 1], [940, 1560, 1], [60, 1260, 0.9]]} />
      </Morro2>
      {/* luz de Deus do lado direito */}
      {luz > 0.01 && (
        <g>
          <ellipse cx={JR.jesus[0] + 40} cy={JR.jesus[1] - 360} rx={330} ry={460} fill="#ffe08a" opacity={0.42 * luz} filter="url(#bri2)" />
          <path d={`M1120 200 L${JR.jesus[0] - 90} ${JR.jesus[1] - 40} L${JR.jesus[0] + 150} ${JR.jesus[1] - 10} L1300 300 Z`} fill="#fff1bf" opacity={0.22 * luz} filter="url(#bri2)" />
        </g>
      )}
      {/* os pais do cego, no fundo, perto do portão */}
      {P(JR.velho, JR.sPais, 0.5, <Pessoa2 id={`${id}vh`} {...VELHO} expr="calmo" piscar={pisca(0.7)} vira={-0.3} {...vp} />)}
      {P(JR.velha, JR.sPais * 0.97, 1.1, <Pessoa2 id={`${id}vl`} {...VELHA} expr="calmo" piscar={pisca(1.9)} vira={-0.3} {...mp} />)}
      {antes}
      {/* o cego (esquerda) */}
      {P(JR.cego, JR.sCego, 0, <Pessoa2 id={`${id}cg`} {...CEGO} expr="olhos-fechados" cajado maoD={[74, -150]} maoE={[-60, -128]} vira={0.2} {...cp} />)}
      {/* Pedro (meio) */}
      {P(JR.pedro, JR.sPedro, 2.2, <Pessoa2 id={`${id}pd`} {...PEDRO2} expr="fala" piscar={pisca(2.4)} vira={-0.4} {...pp} />)}
      {/* Jesus (DIREITA) */}
      {jesus > 0.001 && (
        <g opacity={c01(jesus * 2)} transform={`translate(0 ${f1((1 - ej) * 40 + jDy)})`}>
          {P(JR.jesus, JR.sJesus, 1.6, <Pessoa2 id={`${id}js`} {...JESUS2} expr="calmo" piscar={pisca(1.2)} vira={-0.35} {...jp} />)}
        </g>
      )}
      {extra}
    </g>
  );
};

// ================================================================== H4 · O PAI E O FILHOTE
export const PF = { pai: [370, 1330] as Pt, sPai: 1.72, filhote: [700, 1330] as Pt, sFil: 1.72 * 0.72 } as const;
/** H4 (fim de tarde): o pai (camisa xadrez) e o filhote; `caixa` = a CaixaHeranca já posicionada (cena) por quem chama. */
export const SalaPaiFilho: React.FC<{ a: number; pai?: Partial<OvelhaFamProps>; fil?: Partial<OvelhaFamProps>; caixa?: React.ReactNode; filDy?: number; id?: string }> = ({
  a, pai = {}, fil = {}, caixa, filDy = 0, id = "g20pf",
}) => {
  const pisca = (off: number) => ((a + off) % 3.6) > 3.48;
  const resp = (f: number) => 1 + 0.012 * Math.sin(a * 2.5 + f);
  return (
    <g>
      <Sala20 a={a} hora={0.55} chao={1330} janela={[250, 620]} abajur={null} id={`${id}sl`} />
      {/* raio de sol da janela */}
      <path d="M140 450 L380 450 L980 1500 L560 1500 Z" fill="#ffd79a" opacity={0.2} filter="url(#bri2)" />
      {/* quadro e estante ao fundo */}
      <g transform="translate(760 760)"><Retrato20 a={a} id={`${id}rt`} papel="avo" w={190} h={236} torto={2} /></g>
      <ellipse cx={540} cy={1420} rx={430} ry={70} fill="#b5563f" stroke={L} strokeWidth={4} opacity={0.9} />
      <ellipse cx={540} cy={1420} rx={360} ry={50} fill="none" stroke="#e8c27a" strokeWidth={5} strokeDasharray="18 12" opacity={0.8} />
      <g transform={`translate(${PF.pai[0]} ${PF.pai[1]}) scale(${PF.sPai} ${f1(PF.sPai * resp(0))})`}>
        <OvelhaFam id={`${id}pa`} papel="pai" expr="feliz" piscar={pisca(0.4)} {...pai} />
      </g>
      <g transform={`translate(${PF.filhote[0]} ${f1(PF.filhote[1] + filDy)}) scale(${f1(PF.sFil)} ${f1(PF.sFil * resp(1.3))})`}>
        <OvelhaFam id={`${id}fi`} papel="filhote" expr="feliz" piscar={pisca(1.7)} {...fil} />
      </g>
      {caixa}
    </g>
  );
};

// ================================================================== H5 · PAREDE DE RETRATOS
/** posições (mundo) dos retratos da parede comprida do H5 e do cadeado */
export const PR = {
  y: 760,
  retratos: [
    { papel: "bisavo" as const, x: 330, w: 300, h: 370, oval: true, torto: -3, nome: "BISAVÔ" },
    { papel: "avo" as const, x: 850, w: 300, h: 370, oval: false, torto: 2, nome: "AVÔ" },
    { papel: "pai" as const, x: 1370, w: 300, h: 370, oval: false, torto: -2, nome: "PAI" },
    { papel: "voce" as const, x: 1890, w: 300, h: 370, oval: false, torto: 1, nome: "VOCÊ" },
  ],
  cadeado: [2130, 1000] as Pt,
  ovelha: [1930, 1490] as Pt, sOv: 1.42,
  chao: 1500,
} as const;
/** caminho da corrente: barrigas entre um retrato e o próximo e, depois do último, desce até o cadeado */
const correnteParede = (): Pt[][] => {
  const r = PR.retratos, out: Pt[][] = [];
  for (let i = 0; i < r.length - 1; i++) {
    const x0 = r[i].x + r[i].w / 2 - 14, x1 = r[i + 1].x - r[i + 1].w / 2 + 14, y = PR.y + 40;
    out.push(curva([[x0, y], [(x0 * 2 + x1) / 3, y + 70], [(x0 + x1 * 2) / 3, y + 70], [x1, y]], 8));
  }
  const u = r[r.length - 1];
  out.push(curva([[u.x + u.w / 2 - 14, PR.y + 40], [u.x + u.w / 2 + 90, PR.y + 120], [PR.cadeado[0] - 10, PR.cadeado[1] - 160], [PR.cadeado[0], PR.cadeado[1] - 92]], 8));
  return out;
};
const CAMINHOS_PAREDE = correnteParede();

/**
 * H5: a parede comprida (mundo ~2500 px de largura) vista por uma "panorâmica" (`pan` = deslocamento em x, px).
 * cadeado: `cad` 0..1 = 1 no lugar, 0 = já saiu (voou pro HUD); `cadTreme` 0..1. `ponta` = balanço da ponta solta da corrente.
 * `ov` = atuação da ovelha "você" (de pé, embaixo do próprio retrato). `voceExpr` = cara da ovelha DENTRO do retrato "você".
 */
export const ParedeRetratos: React.FC<{ a: number; pan: number; cad?: number; cadTreme?: number; ponta?: number; ov?: Partial<OvelhaFamProps>; ovK?: number; voceExpr?: Ovelha2Props["expr"]; id?: string }> = ({
  a, pan, cad = 1, cadTreme = 0, ponta = 0, ov = {}, ovK = 1, voceExpr = "feliz", id = "g20pr",
}) => {
  const parede = PAREDE_TARDE, listra = "#dba57a";
  const resp = 1 + 0.012 * Math.sin(a * 2.4);
  const pisca = ((a + 0.6) % 3.5) > 3.38;
  const caminhos = CAMINHOS_PAREDE;
  const ultimo = caminhos[caminhos.length - 1];
  // ponta solta balançando depois que o cadeado sai
  const pontaPts: Pt[] = ultimo.map(([x, y], i) => {
    const t = i / (ultimo.length - 1);
    return [x + ponta * 40 * t * t, y - (1 - cad) * 30 * t * t] as Pt;
  });
  return (
    <g>
      <g transform={`translate(${f1(-pan)} 0)`}>
        <rect x={-400} y={-400} width={3400} height={PR.chao + 400} fill={parede} />
        {Array.from({ length: 42 }, (_, i) => <rect key={i} x={-300 + i * 80} y={-400} width={26} height={PR.chao + 400} fill={listra} opacity={0.5} />)}
        <rect x={-400} y={PR.chao - 360} width={3400} height={16} fill="#c99a6a" stroke={L} strokeWidth={3} opacity={0.9} />
        {/* raios de sol de fim de tarde */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${f1(-200 + i * 900 + 40 * Math.sin(a * 0.4 + i))} -200 L${f1(100 + i * 900)} -200 L${f1(900 + i * 900)} ${PR.chao} L${f1(500 + i * 900)} ${PR.chao} Z`} fill="#ffe0a8" opacity={0.16} filter="url(#bri2)" />
        ))}
        {/* aparador comprido embaixo */}
        <rect x={-400} y={PR.chao - 26} width={3400} height={30} fill="#8a5a3a" stroke={L} strokeWidth={4} />
        <rect x={-400} y={PR.chao} width={3400} height={900} fill="#9a6542" />
        {Array.from({ length: 6 }, (_, r) => Array.from({ length: 26 }, (_, c) => (
          <rect key={`${r}-${c}`} x={-300 + c * 140 + (r % 2) * 70} y={PR.chao + 8 + r * 46} width={132} height={40} rx={4} fill="none" stroke={L} strokeWidth={2.4} opacity={0.35} />
        )))}
        <rect x={-400} y={PR.chao} width={3400} height={60} fill="#000" opacity={0.12} />
        {/* retratos + plaquinhas */}
        {PR.retratos.map((r, i) => (
          <g key={i}>
            <g transform={`translate(${r.x} ${PR.y})`}>
              <Retrato20 a={a} id={`${id}r${i}`} papel={r.papel} w={r.w} h={r.h} oval={r.oval} torto={r.torto} expr={r.papel === "voce" ? voceExpr : "feliz"}
                fundo={r.papel === "voce" ? "#d9efe9" : "#efe2c6"} />
            </g>
            <g transform={`translate(${r.x} ${PR.y + r.h / 2 + 64}) rotate(${r.torto * 0.5})`}>
              <rect x={-r.nome.length * 19 - 30} y={-40} width={r.nome.length * 38 + 60} height={76} rx={10} fill={r.papel === "voce" ? "#fffaf0" : "#e8c27a"} stroke={L} strokeWidth={4} />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={r.papel === "voce" ? COR.verm : L} letterSpacing={1}>{r.nome}</text>
            </g>
          </g>
        ))}
        {/* a corrente ligando todos (por cima das molduras) */}
        {caminhos.slice(0, -1).map((p, i) => <Corrente20 key={i} pts={p} elo={30} a={a} seed={i * 5 + 3} brilho={0.25} />)}
        <Corrente20 pts={pontaPts} elo={30} a={a} seed={41} brilho={0.25} />
        {/* cadeado "?" na ponta */}
        {cad > 0.001 && (
          <g transform={`translate(${f1(PR.cadeado[0] + cadTreme * 5 * Math.sin(a * 53))} ${PR.cadeado[1]}) rotate(${f1(4 * Math.sin(a * 2.2) + cadTreme * 6 * Math.sin(a * 31))}) scale(${f1(1.05 * cad)})`}>
            <ellipse rx={110} ry={100} fill="#fff1b8" opacity={0.35 + 0.2 * cadTreme} filter="url(#bri2)" />
            <Cadeado20 a={a} />
          </g>
        )}
        {/* a ovelha "você", de pé embaixo do próprio retrato */}
        {ovK > 0.001 && (
          <g transform={`translate(${PR.ovelha[0]} ${PR.ovelha[1]}) scale(${PR.sOv} ${f1(PR.sOv * resp)})`}>
            <OvelhaFam id={`${id}ov`} papel="voce" expr="surpresa" piscar={pisca} olhar={[6, -8]} incl={6} vira={0.3} {...ov} />
          </g>
        )}
      </g>
      {/* véu quente */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#f0a35e" opacity={0.06} />
    </g>
  );
};

export { mix, M2, OURO_ANTIGO };
