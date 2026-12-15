// PAUSA "EU QUERO" em INGLÊS (cópia de pausaEuQuero.tsx, só textos e âncoras traduzidos; voz em pausa-eu-quero-en/).
// PAUSA "EU QUERO" — a chamada do produto criada no ep. 8, salva para usar igual em qualquer episódio.
// Áudio: pausa-eu-quero/ (vozes P1–P4, tempos e o trecho do mix). Depois do mix, rodar tools/cola_pausa.py.
// No roteiro.json: blocos P1–P4 com o mesmo texto e silêncios (P1 0.5, P2 0.3, P3 0.25, P4 0.6) e o bloco seguinte com 0.35;
// copiar pausa-eu-quero/voz/* para episodios/<slug>/audio/voz/ antes de rodar tools/voz.py.
// Uso: const PZ = pausaEuQuero(T.P1, { congelado: (a) => ULTIMO.cena(tFixo), volta: (a) => <cena do item 2> });
//      PLANOS = [...antes, ...PZ.planos, ...depois]; APOIO = montaApoio([...antes, ...PZ.apoio, ...depois]).
import React from "react";
import { Easing } from "remotion";
import { COR, Etiqueta } from "./tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "./dinamica";
import { Raios } from "./pecas";
import type { Ap } from "./apoio";
import { camEntre, Em, Impacto, ir, mola, q } from "../episodios/04-como-vai-ser-o-ceu/kit";
import { k01, PopIn } from "../episodios/07-juizo-final/fx";
import { F, H, Ov, Plano, push, S_ } from "../episodios/08-o-que-deus-nao-pode/comum";
import { Aviao, BalaoComentario, Cartao, IcArvore, IcMapa, Navegador, Pausa } from "../episodios/08-o-que-deus-nao-pode/elenco";
import P from "../../pausa-eu-quero-en/pausa.json";

type Palavra = { text: string; start: number; end: number; block: string };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");

/** ícone de livro aberto pequeno */
const IcLivro: React.FC = () => (
  <g stroke={COR.tinta} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -40 C-30 -52 -70 -52 -90 -40 L-90 46 C-70 36 -30 36 0 46 Z" fill={COR.papelClaro} />
    <path d="M0 -40 C30 -52 70 -52 90 -40 L90 46 C70 36 30 36 0 46 Z" fill={COR.papelClaro} />
    <path d="M0 -40 L0 46" />
  </g>
);

/** `visual` (opcional) troca a ovelha e os fundos da pausa — o ep. 14 em diante passa a ovelha e os cenários do estilo mascote. */
export type VisualPausa = { Ov: React.FC<any>; fundo: (n: "biblioteca" | "ceuAberto") => React.ReactNode }; // eslint-disable-line @typescript-eslint/no-explicit-any
export const pausaEuQueroEn = (t0: number, o: { congelado: (a: number) => React.ReactNode; volta: (a: number) => React.ReactNode; textoVolta?: string; visual?: VisualPausa }) => {
  const OvP = o.visual?.Ov ?? Ov;
  const Fd = (n: "biblioteca" | "ceuAberto") => (o.visual ? o.visual.fundo(n) : <F n={n} />);
  const W = P.words as Palavra[];
  const w = (b: string, txt: string, n = 1) => {
    const l = W.filter((x) => x.block === b && norm(x.text) === norm(txt));
    if (!l[n - 1]) throw new Error(`pausa: palavra não achada ${b} ${txt}`);
    return t0 + l[n - 1].start;
  };
  const T = { P1: t0 + P.blocos.P1.start, P2: t0 + P.blocos.P2.start, P3: t0 + P.blocos.P3.start, P4: t0 + P.blocos.P4.start };
  const M = {
    fiz: w("P2", "made"), biblia: w("P2", "Bible,"), apocalipse: w("P2", "Revelation,"), explicada: w("P2", "explained."),
    livro: w("P2", "Book"), mapa: w("P2", "maps,"), arvore: w("P2", "family"), leituras: w("P2", "readings"), ansioso: w("P2", "anxious,"), triste: w("P2", "sad,"), medo: w("P2", "afraid."),
    comenta: w("P3", "comment:"), eu: w("P3", "I"), link: w("P3", "link"), direct: w("P3", "DMs."),
    agora: w("P4", "Now"), volta: w("P4", "back"), segunda: w("P4", "second"),
  };
  const ET = (texto: string, t: number, x: number, y: number, tam = 60, rot = -2, cor?: string) => <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} />;

  const planos: Plano[] = [
    // "Pausa rápida." — o último quadro congela, perde a cor, carimbo de pausa
    {
      de: T.P1 - 0.12, cam: (a) => camEntre(a, T.P1, T.P1 + 0.3, [1.0, 960, 540], [1.06, 960, 540], Easing.out(Easing.cubic)),
      cena: (a) => {
        const cinza = k01(a, T.P1 - 0.05, T.P1 + 0.12);
        return (
          <>
            <div style={{ position: "absolute", inset: 0, filter: `grayscale(${cinza}) sepia(${cinza * 0.25}) brightness(${1 - cinza * 0.08})` }}>{o.congelado(a)}</div>
            <S_>
              {a > T.P1 && <Em x={960} y={500}><g transform={`scale(${(2 - mola(a, T.P1 + 0.02, { damping: 10, stiffness: 240 })) * 1.3}) rotate(-6)`}><Pausa /></g></Em>}
              <QuadroImpacto a={a} t={T.P1 + 0.02} x={960} y={500} r={260} />
            </S_>
          </>
        );
      },
      tremor: (a) => tremor(a, [T.P1 + 0.02], 14, 0.3),
    },
    // "Muita gente me pediu, então eu fiz:" — ovelha entra pulando, o site aparece
    {
      de: T.P2 - 0.08, cam: push(1.0, 1.05, 960, 540),
      hud: () => <H>{ET("66 BOOKS", M.apocalipse, 1650, 380, 70, 4, COR.verm)}</H>,
      cena: (a) => {
        const [x, y] = arco(a, T.P2, T.P2 + 0.5, [2200, 1020], [1620, 1020], 260, Easing.out(Easing.quad));
        const [sx, sy] = amassa(a, [T.P2 + 0.5, M.fiz], 0.25);
        return (
          <>
            {Fd("biblioteca")}
            <S_ tinta={false}>
              {a > M.fiz - 0.05 && <Em x={780} y={500}><g transform={`scale(${(2 - mola(a, M.fiz - 0.05, { damping: 11, stiffness: 220 })) * 1})`}>
                <Navegador w={1180} h={760} src="ep8/site/home_longa.png" vista={[300, ir(a, M.biblia, M.explicada + 0.6, 0, 560, Easing.inOut(Easing.cubic)), 2280]} />
              </g></Em>}
            </S_>
            <S_>
              <OvP a={a} x={x} y={y} s={1.6} ss={[sx, sy]} expr={a > M.fiz ? "ri" : "fala"} olho={[-16, -6]} maoE={a > M.fiz ? [-150, -230] : [-80, -150]} maoD={[80, -150]} />
              <Impacto a={a} de={M.fiz} x={780} y={500} r={200} />
            </S_>
          </>
        );
      },
    },
    // "Livro por livro, com mapa, árvore da família e leituras pra quando você tá ansioso, triste ou com medo."
    {
      de: M.livro - 0.12, cam: push(1.0, 1.05, 960, 520),
      cena: (a) => {
        const c1: [string, number, React.ReactNode][] = [["BOOK BY BOOK", M.livro, <IcLivro key="l" />], ["MAPS", M.mapa, <IcMapa key="m" />], ["FAMILY TREE", M.arvore, <IcArvore key="a" />]];
        return (
          <>
            {Fd("biblioteca")}
            <S_>
              <rect x={-40} y={-40} width={2000} height={1160} fill={COR.papel} opacity={0.55} />
              {c1.map(([t, at, ic], i) => <PopIn key={t} a={a} t={at - 0.05} x={420 + i * 540} y={ir(a, M.leituras - 0.15, M.leituras + 0.3, 400, -300, Easing.in(Easing.cubic))} rot={[-4, 3, -2][i]}><Cartao txt={t} w={470} icone={ic} /></PopIn>)}
            </S_>
            <S_ tinta={false}>
              {a > M.leituras - 0.15 && <Em x={960} y={ir(a, M.leituras - 0.15, M.leituras + 0.35, 1600, 560, Easing.out(Easing.cubic))}>
                <Navegador w={1240} h={760} src="ep8/site/home_longa.png" vista={[780, 1890, 1320]}>
                  {([[M.ansioso, 1112, 2188, 200], [M.triste, 1388, 2188, 120], [M.medo, 1080, 2300, 170]] as [number, number, number, number][]).map(([t, cx, cy, rx]) => (
                    a > t - 0.05 ? <ellipse key={t} cx={cx} cy={cy} rx={rx} ry={62} fill="none" stroke={COR.verm} strokeWidth={14} strokeLinecap="round"
                      pathLength={1} strokeDasharray={`${k01(a, t - 0.05, t + 0.3)} 1`} transform={`rotate(-3 ${cx} ${cy})`} /> : null
                  ))}
                </Navegador>
              </Em>}
            </S_>
          </>
        );
      },
    },
    // "Se você quer, comenta: eu quero. Que eu te mando o link no direct." — EU QUERO enorme
    {
      de: T.P3 - 0.08, cam: (a) => camEntre(a, M.eu - 0.1, M.eu + 0.15, [1.12, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
      cena: (a) => {
        const hit = M.eu;
        const kb = mola(a, hit - 0.02, { damping: 9, stiffness: 260 });
        const [sx, sy] = amassa(a, [hit], 0.3);
        const [px, py] = arco(a, M.link - 0.1, M.direct + 0.2, [960, 470], [1760, 180], 220, Easing.inOut(Easing.cubic));
        return (
          <>
            {Fd("ceuAberto")}
            <S_>
              <g transform={`rotate(${a * 4} 960 470)`}><Raios cx={960} cy={470} de={0} ate={360} n={60} r0={300} r1={1100} op={0.45} achata={1} seed={5} /></g>
              {a > hit - 0.02 && <Em x={960} y={430}><g transform={`scale(${2.4 - 1.4 * kb}) rotate(-4)`}><BalaoComentario txt="I WANT IT" tam={160} /></g></Em>}
              <QuadroImpacto a={a} t={hit} x={960} y={430} r={420} />
              <OvP a={a} x={420} y={1060} s={1.5} ss={[sx, sy]} pulo={a > hit ? Math.abs(Math.sin((a - hit) * 7)) * 50 : 0} expr={a > hit ? "ri" : "fala"} olho={[16, -14]}
                maoE={[-80, -150]} maoD={a > hit ? [150, -300] : [90, -160]} />
              {a > M.link - 0.1 && a < M.direct + 0.25 && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.link - 0.1, M.direct + 0.2, [960, 470], [1760, 180], 220, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
              {a > M.link - 0.1 && <Em x={px} y={py} rot={-20} s={0.9}><Aviao /></Em>}
            </S_>
          </>
        );
      },
      tremor: (a) => tremor(a, [M.eu], 24, 0.5),
      hud: () => <H>{ET("COMMENT", M.comenta - 0.05, 960, 150, 84, -3)}</H>,
    },
    // "Agora volta, porque a segunda é a que mais gente precisa ouvir." — play, a cor volta na cena do próximo item
    {
      de: T.P4 - 0.1, cam: (a) => camEntre(a, M.segunda - 0.2, M.segunda + 2.4, [1.0, 960, 540], [1.12, 960, 520]),
      cena: (a) => {
        const cinza = 1 - k01(a, M.volta - 0.05, M.volta + 0.25);
        return (
          <>
            <div style={{ position: "absolute", inset: 0, filter: `grayscale(${cinza})` }}>{o.volta(a)}</div>
            <S_>
              {a < M.volta + 0.6 && a > M.agora - 0.05 && <Em x={960} y={500}><g opacity={1 - k01(a, M.volta + 0.35, M.volta + 0.6)} transform={`scale(${(2 - mola(a, M.agora - 0.05, { damping: 10, stiffness: 240 })) * 1.2}) rotate(5)`}><Pausa play /></g></Em>}
            </S_>
          </>
        );
      },
      hud: () => <H>{ET(o.textoVolta ?? "THE 2ND IS THE ONE MOST PEOPLE NEED", M.segunda - 0.1, 960, 880, 58, -2, COR.verm)}</H>,
    },
  ];

  const apoio: Ap[] = [
    { t: T.P1, txt: "QUICK *PAUSE*" },
    { t: T.P2, txt: "YOU ASKED, *I MADE IT*" },
    { t: M.biblia - 0.2, txt: "THE *WHOLE BIBLE*, TOLD AND EXPLAINED" },
    { t: M.livro - 0.1, txt: "BOOK BY BOOK, *MAPS*, *FAMILY TREE*" },
    { t: M.leituras - 0.2, txt: "READINGS FOR *ANXIETY*, SADNESS, FEAR" },
    { t: T.P3, txt: "WANT IT? COMMENT *I WANT IT*" },
    { t: M.link - 0.6, txt: "I'LL SEND THE *LINK* TO YOUR DMS" },
    { t: T.P4, txt: "NOW, *BACK TO IT*" },
  ];
  return { planos, apoio, T, M, fim: t0 + P.proximo_bloco_em };
};
