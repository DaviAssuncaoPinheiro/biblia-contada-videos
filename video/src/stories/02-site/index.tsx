// Story único — "a Bíblia Contada por dentro" (vitalícia e Clube), 1080x1920, ~36 s.
// Gravação do site público (biblia-contada.vercel.app) dentro do celular; espaço do link fixo embaixo o vídeo todo.
// Zona segura do Instagram: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import words from "../../../episodios/stories-02-site/audio/words.json";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Brilhos, ir } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { PopIn, Visto, pk } from "../../episodios/07-juizo-final/fx";
import { Coracao } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Celular, Fundo, Papel, QPop, Seta, Svg, type Clipe, type Ln } from "../01-site/comum";

const FPS = 30, LEAD = 0.3, CAUDA = 0.9;
type Palavra = { text: string; start: number; end: number; block: string };
const W = words as { blocks: { id: string; start: number; end: number }[]; words: Palavra[] };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** segundo do story em que começa a n-ésima ocorrência da palavra no bloco */
const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start + LEAD;
};
const boca = (a: number) => {
  const t = a - LEAD;
  const p = W.words.find((x) => t >= x.start && t <= x.end);
  return p ? 0.25 + 0.6 * Math.abs(Math.sin((t - p.start) * 15)) : 0;
};
export const quadrosStoryUnico = Math.round((LEAD + W.blocks[W.blocks.length - 1].end + CAUDA) * FPS);

const T_ = COR.tinta;
const VERDE = "#4f8a4a";
const AMARELO = "#f6d98a";
const AZUL = "#cfe0ee";
const LILAS = "#e2dcf3";
const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;

// tempos (segundos do story)
const M = {
  b: w("B", "É") - 0.15, livro: w("B", "livro"), partes: w("B", "partes"), com: w("B", "Com") - 0.15, fofo: w("B", "fofo"),
  c: w("C", "Tem") - 0.15, linha: w("C", "linha") - 0.15, leitura: w("C", "leitura") - 0.12, ans: w("C", "ansioso"), tri: w("C", "triste"),
  d: w("D", "Na") - 0.2, vinte: w("D", "vinte"), uma: w("D", "uma"), seu: w("D", "seu"),
  e: w("E", "E") - 0.2, aula: w("E", "aula"), soz: w("E", "sozinho"), ou: w("E", "ou"), trilha: w("E", "trilha"), nova2: w("E", "nova", 2),
  f: w("F", "Gênesis") - 0.2, graca: w("F", "graça"), toca: w("F", "Toca"), link: w("F", "link"),
};

const PASTA = "stories/02-site";
const CLIPES: Clipe[] = [
  { arq: "H", de: 0 },
  { arq: "G1", de: 3.15 },
  { arq: "G2", de: 7.6 },
  { arq: "M", de: M.c - 0.05, ini: 0.1 },
  { arq: "L", de: M.linha, ini: 0.2 },
  { arq: "S", de: M.leitura },
  { arq: "V", de: M.d },
  { arq: "C1", de: M.e },
  { arq: "C2", de: 24.8, ini: 0.3 },
  { arq: "C3", de: 28.0 },
  { arq: "F", de: 30.5 },
].map((c) => ({ ...c, pasta: PASTA }));

// títulos do topo: [entra, linhas]
const TITULOS: [number, Ln[]][] = [
  [0.05, [{ t: "A BÍBLIA CONTADA", tam: 66 }, { t: "POR DENTRO", tam: 104, cor: COR.verm }]],
  [3.15, [{ t: "A BÍBLIA INTEIRA", tam: 66 }, { t: "EXPLICADA", tam: 104, cor: COR.verm }]],
  [7.6, [{ t: "COM OS", tam: 62 }, { t: "PERSONAGENS", tam: 100, cor: COR.verm }]],
  [M.c, [{ t: "TEM", tam: 62 }, { t: "MAPA", tam: 104, cor: COR.verm }]],
  [M.linha, [{ t: "TEM", tam: 62 }, { t: "LINHA DO TEMPO", tam: 92, cor: COR.verm }]],
  [M.leitura, [{ t: "LEITURA PRA QUANDO", tam: 62 }, { t: "VOCÊ TÁ…", tam: 104, cor: COR.verm }]],
  [M.d, [{ t: "BÍBLIA CONTADA", tam: 62 }, { t: "VITALÍCIA", tam: 104, cor: COR.verm }]],
  [M.e, [{ t: "CLUBE", tam: 104, cor: COR.verm }, { t: "AULA NOVA TODA SEMANA", tam: 56 }]],
  [M.f, [{ t: "GÊNESIS", tam: 80 }, { t: "DE GRAÇA", tam: 104, cor: VERDE }]],
];

/** etiqueta lateral que pipoca no tempo t e sai em `ate` */
const Chip: React.FC<{ a: number; t: number; ate: number; x: number; y: number; l: string[]; tam?: number; fundo?: string; rot?: number; cor?: string }> = ({ a, t, ate, x, y, l, tam = 50, fundo = AMARELO, rot = -3, cor }) => (
  <g transform={`translate(0 ${quica(a + x * 0.01, 5, 1.2)})`}>
    <QPop a={a} t={t} ate={ate} x={x} y={y} rot={rot} pad={22} fundo={fundo} linhas={l.map((s) => ({ t: s, tam, cor }))} />
  </g>
);

/** espaço reservado para a figurinha de link do Instagram (fixo o vídeo todo) */
const ESPACO = { x: 270, y: 1500, w: 640, h: 140 };
const EspacoLink: React.FC<{ a: number }> = ({ a }) => {
  const pulso = 1 + 0.06 * pk(a, M.link, 0.45) * (a < M.link + 0.6 ? 1 : 0) + 0.025 * Math.max(0, Math.sin(a * Math.PI * 1.4));
  const cx = ESPACO.x + ESPACO.w / 2;
  return (
    <g>
      <rect x={ESPACO.x} y={ESPACO.y} width={ESPACO.w} height={ESPACO.h} rx={ESPACO.h / 2} fill="#fffaf0" opacity={0.78} />
      <rect x={ESPACO.x} y={ESPACO.y} width={ESPACO.w} height={ESPACO.h} rx={ESPACO.h / 2} fill="none" stroke={T_} strokeWidth={5} strokeDasharray="16 14" opacity={0.55} />
      <g transform={`translate(${cx - 40} 1452) scale(${pulso}) translate(${-(cx - 40)} -1452)`}>
        <QPop a={a} t={0.1} x={cx - 40} y={1452} rot={-2} pad={18} fundo={COR.verm} linhas={[{ t: "TOQUE NO LINK", tam: 46, cor: "#fff7ea" }]} />
      </g>
      <g transform={`translate(0 ${quica(a, 7, 1.4)})`}><Seta x0={cx + 230} y0={1418} x1={cx + 230} y1={1486} curva={0} sw={10} k={ir(a, 0.4, 0.7, 0, 1)} /></g>
    </g>
  );
};

export const StorySiteUnico: React.FC = () => {
  const a = useCurrentFrame() / FPS;
  const kCel = 1; // celular já na tela desde o 1º quadro
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <Fundo cx={1180} />
      <Celular a={a} x={340} y={480} larg={400} k={kCel} rot={ir(a, 0, 1.2, 2.5, 1)} clipes={CLIPES} />
      <Svg>
        {/* títulos do topo */}
        {TITULOS.map(([t, l], i) => (
          <QPop key={i} a={a} t={t} ate={TITULOS[i + 1]?.[0]} x={540} y={372} rot={i % 2 ? 2 : -2} larg={640} linhas={l} />
        ))}

        {/* B · livros e personagens */}
        <Chip a={a} t={M.livro} ate={M.com} x={190} y={780} l={["LIVRO", "POR LIVRO"]} />
        <Chip a={a} t={M.partes} ate={M.com} x={890} y={1000} rot={3} fundo={AZUL} l={["PARTES", "CURTAS"]} />
        {a < M.c && <PopIn a={a} t={M.fofo - 0.1} x={880} y={760 + quica(a, 8)} rot={10}><Coracao s={2.2} /></PopIn>}
        {a < M.c && <PopIn a={a} t={M.fofo + 0.1} x={200} y={900 + quica(a + 0.5, 8)} rot={-12}><Coracao s={1.5} /></PopIn>}
        <Chip a={a} t={M.fofo} ate={M.c} x={880} y={1130} rot={3} fundo={LILAS} l={["OLHA", "QUE FOFO"]} tam={54} />
        <Brilhos a={a} pts={a > M.fofo && a < M.c ? [[790, 660, 16], [960, 880, 14], [250, 1060, 14]] : []} />

        {/* C · ferramentas */}
        <Chip a={a} t={M.ans} ate={M.d} x={180} y={900} l={["ANSIOSO"]} tam={56} />
        <Chip a={a} t={M.tri} ate={M.d} x={890} y={1080} rot={3} fundo={AZUL} l={["TRISTE"]} tam={56} />

        {/* D · vitalícia */}
        {a < M.e && <PopIn a={a} t={M.vinte} x={880} y={780 + quica(a, 6)} rot={-8} dur={0.28}>
          <g filter="url(#tintaFixa)">
            <circle r={150} fill={T_} opacity={0.22} transform="translate(8 12)" />
            <circle r={150} fill="#fffaf0" stroke={COR.verm} strokeWidth={12} />
            <circle r={126} fill="none" stroke={COR.verm} strokeWidth={4} strokeDasharray="10 10" />
            <text x={0} y={-48} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.verm}>R$</text>
            <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={COR.verm} letterSpacing={2}>27</text>
          </g>
        </PopIn>}
        <Chip a={a} t={M.uma} ate={M.e} x={185} y={1000} l={["UMA", "VEZ SÓ"]} tam={56} />
        {a < M.e && <PopIn a={a} t={M.seu} x={850} y={1170 + quica(a, 5, 1.2)} rot={3}>
          <g filter="url(#tintaFixa)">
            <rect x={-190} y={-62} width={380} height={124} rx={14} fill={T_} opacity={0.22} transform="translate(8 12)" />
            <rect x={-190} y={-62} width={380} height={124} rx={14} fill="#eaf3df" stroke={VERDE} strokeWidth={9} />
            <g transform="translate(-130 -6)"><Visto s={0.6} cor={VERDE} /></g>
            <text x={30} y={-8} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={T_}>É SEU</text>
            <text x={30} y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={VERDE}>PRA SEMPRE</text>
          </g>
        </PopIn>}

        {/* E · clube */}
        <Chip a={a} t={M.soz} ate={M.f} x={185} y={800} l={["SOZINHO"]} tam={54} />
        <Chip a={a} t={M.ou} ate={M.f} x={885} y={960} rot={3} fundo={AZUL} l={["OU COM", "SEU GRUPO"]} tam={50} />
        <Chip a={a} t={M.trilha} ate={M.f} x={185} y={1130} fundo={LILAS} l={["+ 1 TRILHA", "POR MÊS"]} tam={48} />
        <Chip a={a} t={M.nova2 + 0.35} ate={M.f} x={860} y={1250} rot={2} fundo="#eaf3df" l={["A PARTIR DE", "R$ 14,90/MÊS"]} tam={44} />

        {/* F · grátis */}
        <PopIn a={a} t={M.graca} x={200} y={820 + quica(a, 6)} rot={-10} dur={0.25}>
          <g filter="url(#tintaFixa)">
            <rect x={-150} y={-60} width={300} height={120} rx={14} fill="#eaf3df" stroke={VERDE} strokeWidth={10} />
            <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={VERDE} letterSpacing={3}>GRÁTIS</text>
          </g>
        </PopIn>
        <Brilhos a={a} pts={a > M.graca ? [[120, 720, 14], [300, 930, 12], [930, 1200, 16]] : []} />

        <EspacoLink a={a} />
        <Ov a={a} x={140} y={1652} s={0.78} expr={a >= M.fofo && a < M.fofo + 1 ? "ri" : "fala"} boca={boca(a)} olho={[22, 6]}
          maoD={[96, -128 + quica(a, 5, 2.2)]} maoE={[-64, -64]} />
      </Svg>
      <Papel />
    </AbsoluteFill>
  );
};

export const StorySiteUnicoComSom: React.FC = () => (
  <>
    <StorySiteUnico />
    <Audio src={staticFile(`${PASTA}/mix.wav`)} />
  </>
);
