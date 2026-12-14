// Curto 03 — peças comuns: tempos da fala, elenco, cenário base, tipos dos planos.
import React from "react";
import { Easing, Img, staticFile } from "remotion";
import words from "../../../episodios/curto-03-tres-oracoes/audio/words.json";
import { COR, FONTE, Etiqueta } from "../../estilo/tintaPapel";
import { amassa } from "../../estilo/dinamica";
import { Ov, Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Halo, Zzz } from "../../episodios/14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, Em, Impacto, ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { PopIn, pk } from "../../episodios/07-juizo-final/fx";
import { Celular as Celular5, Aviaozinho } from "../../episodios/05-o-que-o-diabo-nao-pode/elenco";
import { Coracao, Lagrima } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Fundo, Quadro, Seta } from "../../stories/01-site/comum";
import { CRIANCA2, ANA2, PROFETA2, PELE } from "../../estilo/v2/pessoa2";
export { React, Easing, Img, staticFile, COR, FONTE, Etiqueta, amassa, Ov, Ps, Halo, Zzz, Brilhos, Em, Impacto, ir, q, PopIn, pk, Celular5, Aviaozinho, Coracao, Lagrima, Fundo, Quadro, Seta, CRIANCA2, ANA2, PROFETA2, PELE };

export const FPS = 30;
export type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number };
export const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export type { Palavra };
export const DURACAO = Math.min(W.total + 0.6, 89.97);
export const QUADROS_CURTO3 = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s, absoluto) da n-ésima ocorrência da palavra no bloco */
export const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
export const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
export const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;
export const VERM = COR.verm, TINTA = COR.tinta, AMARELO = "#f6d98a", VERDE = "#3f7a52", L = "#3b2416";
export const st = { stroke: L, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

// ------------------------------------------------------------------ marcas de tempo
export const M = {
  naoH: w("H1", "não"), ouveH: w("H1", "ouve"), mas: w("H1", "Mas"), tres: w("H1", "três"), sempre: w("H1", "sempre"), ouveH2: w("H1", "ouve", 2), eH: w("H1", "E"), ultima: w("H1", "última"), voceH: w("H1", "você"), hoje: w("H1", "hoje"), perceber: w("H1", "perceber"),
  mae: w("P1a", "mãe"), filho: w("P1a", "filho"),
  ana: w("P1b", "Ana"), chorando: w("P1b", "chorando"), templo: w("P1b", "templo"), sem: w("P1b", "sem"), som: w("P1b", "som"), deusP1: w("P1b", "Deus"), ouviu: w("P1b", "ouviu"),
  anos: w("P1c", "anos"), banho: w("P1c", "banho"), onibus: w("P1c", "ônibus"), madrugada: w("P1c", "madrugada"),
  surdo: w("P1d", "surdo"), ele: w("P1d", "Ele"), preparando: w("P1d", "preparando"), mas1d: w("P1d", "Mas"), diferente: w("P1d", "diferente"),
  eu1: w("C1", "EU"), mando1: w("C1", "mando"), genesis1: w("C1", "Gênesis"), graca1: w("C1", "graça"), olha: w("C1", "olha"), quase: w("C1", "quase"), coragem: w("C1", "coragem"),
  quem2: w("P2a", "quem"), machucou: w("P2a", "machucou"),
  jo: w("P2b", "Jó"), orouJ: w("P2b", "orou"), amigos: w("P2b", "amigos"), acusaram: w("P2b", "acusaram"), depois: w("P2b", "depois"), restaurou: w("P2b", "restaurou"), tudo: w("P2b", "tudo"),
  quando: w("P2c", "Quando"), feriu: w("P2c", "feriu"), solta: w("P2c", "solta"), corrente: w("P2c", "corrente"), prendia: w("P2c", "prendia"),
  agora: w("P2d", "agora"), ultima2: w("P2d", "última"), fez2: w("P2d", "fez"), perceber2: w("P2d", "perceber"),
  quem3: w("P3a", "quem"), palavras: w("P3a", "palavras"), soP: w("P3a", "Só"), chora: w("P3a", "chora"),
  oito: w("P3b", "oito"), naoSabe: w("P3b", "não"), espirito: w("P3b", "Espírito"), intercede: w("P3b", "intercede"), gemidos: w("P3b", "gemidos"), explicar: w("P3b", "explicar"),
  choro: w("P3c", "choro"), oracao3: w("P3c", "oração"), deus3: w("P3c", "Deus"), choro2: w("P3c", "choro", 2),
  naoF: w("F1", "não"), bonita: w("F1", "bonita"), ouveF: w("F1", "Ouve"), coracao: w("F1", "coração"), sincero: w("F1", "sincero"),
  eu2: w("F2", "EU"), mando2: w("F2", "mando"), genesis2: w("F2", "Gênesis"), graca2: w("F2", "graça"),
};

// ------------------------------------------------------------------ elenco
export const MAE = { mulher: true, tunica: "#7fa3c4", faixa: "#5f86ad", cabeca: "nenhum" as const, cabeloTipo: "longo" as const, cabelo: "#3f2718", pele: PELE.morena };
export const FILHO = { ...CRIANCA2, pele: PELE.morena };
export const HOMEM = { tunica: "#c96a52", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#4a2f1e", barba: "curta" as const, pele: PELE.media };
export const JO = { tunica: "#a58563", faixa: "#775638", cabeloTipo: "curto" as const, cabelo: "#e3ddd0", barba: "longa" as const, barbaCor: "#e3ddd0", pele: PELE.morena };
export const AMIGO = (tunica: string, cabecaCor: string) => ({ ...PROFETA2, tunica, cabecaCor, pele: PELE.media });
export const REZA = { maoE: [-14, -210] as Pt, maoD: [14, -210] as Pt };
export const ALTO = { maoE: [-110, -330] as Pt, maoD: [110, -330] as Pt };

// ------------------------------------------------------------------ peças comuns
/** cômodo da casa: parede + rodapé + piso (chão começa em y=1300) */
export const Comodo: React.FC<{ parede?: string; piso?: string; janela?: { x: number; y?: number; ceu?: string; lua?: boolean } }> = ({ parede = "#e6cfa9", piso = "#b08660", janela }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={1720} fill={parede} />
    {[-200, 80, 360, 640, 920, 1200].map((x) => <path key={x} d={`M${x} -400 L${x} 1300`} stroke="#fff7ea" strokeWidth={46} opacity={0.14} />)}
    <rect x={-400} y={1300} width={1880} height={1100} fill={piso} />
    {[1390, 1500, 1640, 1800].map((y, i) => <path key={y} d={`M-400 ${y} L1480 ${y}`} stroke={L} strokeWidth={3} opacity={0.22 - i * 0.03} />)}
    <rect x={-400} y={1282} width={1880} height={30} fill="#8a5631" {...st} strokeWidth={4} />
    {janela && (
      <g transform={`translate(${janela.x} ${janela.y ?? 800})`} {...st}>
        <rect x={-150} y={-190} width={300} height={380} rx={10} fill={janela.ceu ?? "#bfe0f2"} />
        {janela.lua && <><circle cx={50} cy={-90} r={34} fill="#efe6c8" strokeWidth={4} /><circle cx={-70} cy={-40} r={3} fill="#fff7d8" stroke="none" /><circle cx={-20} cy={60} r={2.5} fill="#fff7d8" stroke="none" /><circle cx={90} cy={50} r={2.5} fill="#fff7d8" stroke="none" /></>}
        <path d="M0 -190 L0 190 M-150 0 L150 0" />
        <rect x={-172} y={186} width={344} height={24} rx={6} fill="#a37450" />
        <path d="M-150 -190 C-110 -80 -170 60 -150 190 L-196 190 L-196 -190 Z" fill="#9d82b5" />
        <path d="M150 -190 C110 -80 170 60 150 190 L196 190 L196 -190 Z" fill="#9d82b5" />
      </g>
    )}
  </g>
);
/** véu por cima da cena (noite / clima pesado) */
export const Veu: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#4a4a80" }) => (k > 0.001 ? <rect x={-400} y={-400} width={1880} height={2720} fill={cor} opacity={k} style={{ mixBlendMode: "multiply" }} /> : null);
/** feixe de luz de cima */
export const Feixe: React.FC<{ x: number; k: number; larg?: number }> = ({ x, k, larg = 260 }) => (k > 0.01 ? (
  <g opacity={k}>
    <path d={`M${x - larg * 0.35} -400 L${x + larg * 0.35} -400 L${x + larg} 1700 L${x - larg} 1700 Z`} fill="#fff6d0" opacity={0.45} filter="url(#nev2)" />
    <Halo x={x} y={1100} r={larg * 1.3} op={0.45} />
  </g>
) : null);
/** tela do celular com texto */
export const Fone: React.FC<{ txt: string[]; cor?: string }> = ({ txt, cor = TINTA }) => (
  <Celular5>
    {txt.map((t, i) => <text key={i} y={-30 + i * 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t.length > 7 ? 24 : 30} fill={cor}>{t}</text>)}
  </Celular5>
);

/** cabeçalho de item: selo com o número + quadro com o nome */
export const Cabec: React.FC<{ a: number; t: number; n: string; l1: string; l2: string; t2?: number; tam2?: number }> = ({ a, t, n, l1, l2, t2, tam2 = 96 }) => {
  const k = pk(a, t, 0.34);
  if (k <= 0.001) return null;
  return (
    <g>
      <Quadro x={570} y={430} rot={-1.5} k={k} linhas={[{ t: l1, tam: 70 }, { t: l2, tam: tam2, cor: VERM, k: t2 === undefined ? 1 : pk(a, t2, 0.3) }]} />
      <g transform={`translate(120 300) rotate(-8) scale(${pk(a, t + 0.12, 0.34)})`} filter="url(#tintaFixa)">
        <circle r={86} fill={VERM} stroke={TINTA} strokeWidth={8} />
        <text y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={COR.papelClaro}>{n}</text>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ planos
export type Cam = [number, number, number];
export type Plano = { de: number; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
export const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];
