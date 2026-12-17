// Ep. 19 — PARTE 3: PAUSA "EU QUERO" (T.P1 − 0,1 = 35,27 s → T.I2a − 0,1 = 44,05 s). SÓ A TELA DO SISTEMA (prints reais do app).
//   1 · "Pausa rápida."            o "menos um" da parte 2 CONGELA em cinza, barra de player 0:35 / 1:31, o ⏸ cai e amassa, carimbo PAUSA,
//                                   a ovelha surge no canto com o casco erguido ("pera")
//   2 · "Eu fiz a Bíblia inteira    (virada) o celular grande (moldura v2) sobe e acende no "fiz": início → biblioteca (rola) →
//        contada como história,     criação → conversa de José (rola); ovelha apresentando ao lado
//   3 · …com explicação e quiz."   a câmera entra no celular: "Ir para o Aprofunde" circulado; "Como você está hoje?" com
//                                   "Com medo" e "Com culpa" circulados (liga com o tema)
//   4 · "Comenta EU QUERO, que eu   o letreiro de papel COMENTA bate ao lado do celular; "EU QUERO" carimba no "EU"; no "mando" o
//        te mando."                 celular pulsa e passam os capítulos (Mateus, Apocalipse)
//   5 · "Agora volta."             volta o "menos um" congelado, a ovelha aperta o ⏸ → vira ▶, a cor volta e a câmera mergulha
//                                   (a parte 4 entra com virada de página)
// Nada de simular comentário (sem balão, teclado, contador, avião). Todos os instantes vêm das palavras (tempos.ts).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Raios } from "../../estilo/pecas";
import { acao, amassa, arco, balanco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, Cam3, camCss, camEntre, CarimboGrande, Impacto, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Pausa } from "../08-o-que-deus-nao-pode/elenco";
import { BarraPlayer } from "../17-como-vencer-a-tentacao/extra2";
import { ET, H, k01, Ov, Plano, S_ } from "./comum";
import { cenaApp, MenosUm, MP, PlacaEuQuero, T_APROF, T_CULPA, T_MEDO, TROCAS } from "./extra3_cta";
import { PLANOS2 } from "./planos2";
import { DURACAO, fala, T } from "./tempos";

type Pt = [number, number];
const io = Easing.inOut(Easing.cubic);

/** boca da ovelha "apresentando" (sincronizada com a narração da pausa) */
const bocaP = (a: number) => {
  const b = ["P1", "P2", "P3"].map((x) => fala(x, a)).find((v) => v > 0);
  return b ? 0.2 + 0.7 * b : 0.12;
};
const TEMPO = (() => {
  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  return `${mmss(T.P1)} / ${mmss(DURACAO)}`;
})();

// ================================================================================================ congelamento do último plano da parte 2
const T_CONG = T.P1 - 0.12;
/** o plano da parte 2 ativo no instante do congelamento (buscado na hora: a parte 2 é escrita em paralelo) */
const ultimo2 = (): Plano | undefined => [...PLANOS2].filter((p) => p.de <= T_CONG).sort((x, y) => y.de - x.de)[0] ?? PLANOS2[PLANOS2.length - 1];
const camCong = (): Cam3 => {
  const u = ultimo2();
  return u?.cam ? u.cam(T_CONG, u.de, T_CONG) : [1, 960, 540];
};
/** o quadro congelado (cena da parte 2 no instante T_CONG; se a parte 2 estiver vazia, o "menos um" de reserva) */
const congelado = () => {
  const u = ultimo2();
  return u ? <>{u.cena(T_CONG)}</> : <MenosUm a={T_CONG} />;
};
/** quadro congelado com a câmera dele (para usar dentro de outra cena) e filtro css */
const Congelado: React.FC<{ filtro: string }> = ({ filtro }) => {
  const u = ultimo2();
  const tr = u?.tremor ? u.tremor(T_CONG) : ([0, 0] as Pt);
  const f2 = u?.filtro?.(T_CONG);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", filter: filtro }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, ...camCss(camCong(), tr), ...(f2 ? { filter: f2 } : {}) }}>{congelado()}</div>
    </div>
  );
};

// ================================================================================================ instantes
const T_BATE = MP.pausa + 0.2; // ⏸ cai e bate
const T_PLACA = MP.comenta + 0.28; // letreiro bate na parede
const T_EU = MP.eu; // EU QUERO carimba
const T_PLAY = MP.volta; // ⏸ → ▶
/** progresso da barra do player (o vídeo "anda" de novo depois do ▶) */
const progresso = (a: number) => (T.P1 + Math.max(0, a - T_PLAY) * 1.4) / DURACAO;

// ================================================================================================ PLANOS
export const PLANOS3: Plano[] = [
  // 1 · "Pausa rápida." — congela em cinza, ⏸ cai e amassa, carimbo PAUSA, barra de player; a ovelha surge no canto: "pera"
  {
    de: T.P1 - 0.1,
    cam: (a) => { const c = camCong(); return camEntre(a, MP.pausa, T.P2, c, [c[0] * 1.07, c[1], c[2]]); },
    filtro: (a) => `grayscale(${ir(a, MP.pausa, MP.pausa + 0.18, 0, 0.92)}) brightness(${ir(a, MP.pausa, MP.pausa + 0.18, 1, 0.78)}) contrast(${ir(a, MP.pausa, MP.pausa + 0.18, 1, 0.9)})`,
    cena: () => congelado(),
    tremor: (a) => tremor(a, [T_BATE], 14, 0.32),
    hud: (a) => {
      const t0 = MP.pausa;
      const y = a < T_BATE ? ir(a, t0 - 0.02, T_BATE, -260, 410, Easing.in(Easing.quad)) : 410;
      const [sx, sy] = amassa(a, [T_BATE], 0.3, 0.42);
      const kO = mola(a, MP.pausa + 0.05, { damping: 11, stiffness: 170 });
      const kM = acao(a, MP.rapida, 0, 1, { prep: 0.18, recuo: 0.25 });
      return (
        <H>
          {a >= t0 && a < t0 + 0.07 && <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={0.6} />}
          <rect x={0} y={0} width={1920} height={1080} fill="#1d1820" opacity={0.2 * k01(a, t0, t0 + 0.1)} />
          <g filter="url(#tinta)">
            <g transform="translate(160 862)" opacity={k01(a, t0, t0 + 0.12)}><BarraPlayer w={1600} p={progresso(a)} tempo={TEMPO} /></g>
            <QuadroImpacto a={a} t={T_BATE} x={960} y={410} r={300} />
            {a >= t0 - 0.02 && <g transform={`translate(960 ${y + 150}) scale(${sx} ${sy}) translate(0 -150)`}><Pausa s={1.05} /></g>}
            <Impacto a={a} de={T_BATE} x={960} y={410} r={210} n={12} />
          </g>
          <CarimboGrande texto="PAUSA" a={a} de={MP.rapida} x={960} y={700} s={0.72} rot={-6} />
          {/* a ovelha aparece no canto, casco erguido: "pera" */}
          {kO > 0 && (
            <g filter="url(#t2)">
              <Ov a={a} x={1720} y={1250 - 330 * kO} s={1.45} expr="fala" boca={bocaP(a)} olho={[-14, -6]} incl={-6}
                maoE={[-92 - 14 * kM, -170 - 40 * kM]} maoD={[70, -70]} />
            </g>
          )}
        </H>
      );
    },
  },

  // 2 · "Eu fiz a Bíblia inteira contada como história," — o celular sobe e acende no "fiz", os prints passam; ovelha apresentando
  {
    de: T.P2 - 0.1, virada: true,
    cam: (a) => camEntre(a, T.P2, MP.explicacao, [1.0, 960, 540], [1.07, 900, 520]),
    tremor: (a) => tremor(a, [MP.fiz], 6, 0.25),
    cena: (a) => {
      const kF = acao(a, MP.fiz, 0, 1, { prep: 0.2, recuo: 0.3 });
      const kB = mola(a, MP.biblia, { damping: 10, stiffness: 180 });
      const hist = a > MP.contada - 0.1;
      const salto = a > MP.fiz && a < MP.fiz + 0.5 ? Math.sin(((a - MP.fiz) / 0.5) * Math.PI) * 44 : 0;
      const [sx, sy] = amassa(a, [MP.fiz + 0.5], 0.12, 0.3);
      // mão esquerda: apresenta o celular (fiz) → aponta (história); direita: "tá-dá" na Bíblia, depois no peito
      const maoE: Pt = hist ? [-128, -176 + 6 * Math.sin(a * 5)] : [-80 - 52 * kF, -140 - 60 * kF];
      const maoD: Pt = hist ? [40, -112] : [80 + 22 * Math.min(1, kB), -150 - 70 * Math.min(1, kB) + 8 * Math.sin(a * 6)];
      return cenaApp(a,
        <Ov a={a} x={1440} y={1075} s={1.75} ss={[sx, sy]} expr={a < MP.fiz ? "fala" : hist ? "doce" : "ri"} boca={a > MP.fiz + 0.35 ? bocaP(a) : undefined}
          olho={hist ? [-18, -6] : [-14, -10]} incl={hist ? -5 : 0} pulo={salto} maoE={maoE} maoD={maoD} orelha={hist ? 0.05 : -0.1} />,
        <>
          <Impacto a={a} de={MP.fiz} x={700} y={500} r={330} n={14} />
          <Brilhos a={a} pts={a > MP.biblia ? [[1180, 300, 16], [1660, 360, 12]] : []} />
        </>);
    },
    hud: (a) => (
      <H>
        {ET("A BÍBLIA INTEIRA", MP.biblia - 0.05, 1420, 178, 58, -3)}
        {a >= MP.contada - 0.05 && ET("COMO HISTÓRIA", MP.contada - 0.05, 1450, 290, 64, 2, undefined, "#fff4d6")}
      </H>
    ),
  },

  // 3 · "…com explicação e quiz." — a câmera entra no celular: Aprofunde circulado; "Com medo" / "Com culpa" circulados
  {
    de: MP.explicacao - 0.12,
    cam: (a) => (a < MP.quiz - 0.2
      ? camEntre(a, MP.explicacao - 0.12, MP.explicacao + 0.4, [1.2, 830, 470], [1.42, 800, 430], io)
      : camEntre(a, MP.quiz - 0.2, MP.quiz + 0.25, [1.42, 800, 430], [1.46, 800, 505], io)),
    tremor: (a) => tremor(a, [T_APROF + 0.32, T_CULPA + 0.26], 4, 0.2),
    cena: (a) => {
      const kA = acao(a, MP.explicacao, 0, 1, { prep: 0.2, recuo: 0.25 });
      const medo = a > T_MEDO + 0.1;
      const [sx, sy] = amassa(a, [T_APROF + 0.3], 0.1, 0.3);
      return cenaApp(a,
        <Ov a={a} x={1250} y={1010} s={1.75} ss={[sx, sy]} expr={medo ? "doce" : a > T_APROF + 0.2 ? "surpresa" : "fala"} boca={medo ? undefined : bocaP(a)}
          olho={[-18, medo ? 2 : -6]} incl={medo ? -8 : -2} orelha={medo ? 0.35 : 0}
          maoE={[-70 - 60 * kA, -150 - 40 * kA + 5 * Math.sin(a * 6)]} maoD={medo ? [36, -118] : [74, -80]} />,
        <>
          <Brilhos a={a} pts={a > T_APROF + 0.3 && a < MP.quiz ? [[880, 350, 14], [640, 330, 10]] : []} />
          <Brilhos a={a} pts={a > T_CULPA + 0.26 ? [[910, 470, 12], [620, 590, 10], [930, 600, 9]] : []} />
        </>);
    },
    hud: (a) => (
      <H>
        {ET("EXPLICAÇÃO", MP.explicacao - 0.04, 1590, 175, 70, -3)}
        {a >= MP.quiz - 0.05 && ET("QUIZ", MP.quiz - 0.05, 1660, 300, 84, 4, undefined, "#fff4d6")}
      </H>
    ),
  },

  // 4 · "Comenta EU QUERO, que eu te mando." — letreiro de papel bate; EU QUERO carimba; no "mando" o celular pulsa e passam os capítulos
  {
    de: MP.comenta - 0.1,
    cam: (a) => camEntre(a, MP.comenta, MP.fimMando, [1.0, 960, 540], [1.05, 1000, 520]),
    tremor: (a) => tremor(a, [T_PLACA, T_EU + 0.02], 10, 0.3),
    cena: (a) => {
      // letreiro: vem girando em arco do alto à direita e bate na parede
      const [px, py, ang] = arco(a, MP.comenta - 0.12, T_PLACA, [2250, -260], [1290, 330], -60, Easing.in(Easing.quad));
      const voo = a < T_PLACA;
      const rotP = voo ? 24 * (1 - k01(a, MP.comenta - 0.12, T_PLACA)) - 3 + ang * 0.05 : -3 + balanco(a, [T_PLACA], 4, 2.6) + balanco(a, [T_EU], 1.6, 3);
      const [sx, sy] = amassa(a, [T_PLACA], 0.12, 0.34);
      const kEu = mola(a, T_EU, { damping: 12, stiffness: 260 });
      const risco = k01(a, MP.fimQuero - 0.08, MP.que + 0.2);
      // ovelha: aponta o letreiro no "Comenta", pula de braços pra cima no "EU QUERO", joinha/abraço no "mando"
      const kAp = acao(a, MP.comenta + 0.05, 0, 1, { prep: 0.18, recuo: 0.2 });
      const festa = a > T_EU && a < MP.mando - 0.05;
      const mando = a >= MP.mando - 0.05;
      const pulo = festa ? Math.abs(Math.sin((a - T_EU) * 7)) * 36 * Math.exp(-(a - T_EU) * 1.4) : 0;
      const maoE: Pt = festa ? [-96, -236 + 8 * Math.sin(a * 9)] : mando ? [-34, -112] : [-60 - 50 * kAp, -150 - 92 * kAp];
      const maoD: Pt = festa ? [96, -236 + 8 * Math.cos(a * 9)] : mando ? [34, -112] : [70, -90];
      return cenaApp(a,
        <Ov a={a} x={1640} y={1080} s={1.5} expr={festa ? "ri" : mando ? "doce" : "fala"} boca={festa ? undefined : bocaP(a)}
          olho={mando ? [-20, 0] : [-16, -16]} incl={mando ? -7 : 0} pulo={pulo} maoE={maoE} maoD={maoD} />,
        <>
          {a >= MP.comenta - 0.12 && (
            <g transform={`translate(${voo ? px : 1290} ${voo ? py : 330}) rotate(${rotP}) scale(${sx} ${sy})`}>
              <PlacaEuQuero kEu={kEu} risco={risco} />
            </g>
          )}
          <g filter="url(#tinta)">
            <Impacto a={a} de={T_PLACA} x={1290} y={330} r={260} n={12} />
            <QuadroImpacto a={a} t={T_EU} x={1290} y={420} r={300} />
            <Impacto a={a} de={T_EU} x={1290} y={420} r={330} n={16} />
          </g>
          <Brilhos a={a} pts={a > MP.fimQuero ? [[960, 210, 18], [1650, 230, 16], [1610, 520, 12]] : []} />
          <Brilhos a={a} pts={a > MP.mando ? [[360, 160, 20], [790, 120, 16], [330, 760, 14], [800, 860, 12]] : []} cor="#fff3c4" />
        </>,
        { cel: [560, 515], s: 0.98, rot: -5 });
    },
  },

  // 5 · "Agora volta." — volta o quadro congelado; a ovelha aperta o ⏸ gigante, ele vira ▶, a cor volta e a câmera mergulha
  {
    de: MP.agora - 0.1,
    cam: (a) => (a < T_PLAY + 0.22
      ? camEntre(a, MP.agora, T_PLAY, [1.0, 960, 540], [1.05, 980, 520])
      : camEntre(a, T_PLAY + 0.22, T.I2a - 0.1, [1.05, 980, 520], [2.6, 880, 450], Easing.in(Easing.cubic))),
    tremor: (a) => tremor(a, [T_PLAY], 13, 0.3),
    cena: (a) => {
      const flip = k01(a, T_PLAY, T_PLAY + 0.2);
      const cinza = 0.92 * (1 - k01(a, T_PLAY + 0.05, T_PLAY + 0.4));
      const k = acao(a, T_PLAY - 0.12, 0, 1, { prep: 0.26, recuo: 0.3, sobra: 0.06 });
      const [sx, sy] = amassa(a, [T_PLAY], 0.25, 0.35);
      const [ox, oy] = amassa(a, [T_PLAY - 0.27, T_PLAY + 0.3], 0.14, 0.3);
      const kO = mola(a, MP.agora - 0.1, { damping: 12, stiffness: 160 });
      const OX = 1290, OY = 1010, OS = 1.6, BX = 880, BY = 450, HX = 1032, HY = 520;
      // pulo pra alcançar o botão: sobe na antecipação, bate no pico (T_PLAY), desce e amassa no chão
      const PULO = 112;
      const pulo = a < T_PLAY - 0.26 ? 0 : a < T_PLAY ? PULO * Easing.out(Easing.quad)(k01(a, T_PLAY - 0.26, T_PLAY)) : a < T_PLAY + 0.3 ? PULO * (1 - Easing.in(Easing.quad)(k01(a, T_PLAY, T_PLAY + 0.3))) : 0;
      const alvo: Pt = [(HX - OX) / OS, (HY - (OY - PULO * OS)) / OS];
      const play = flip > 0.5;
      return (
        <>
          <Congelado filtro={`grayscale(${cinza}) brightness(${0.78 + 0.22 * (1 - cinza / 0.92)})`} />
          <S_ tinta={false}>
            <rect x={-200} y={-200} width={2320} height={1480} fill="#1d1820" opacity={0.2 * (cinza / 0.92)} />
            <Brilho cx={BX} cy={BY} rx={430} ry={430} cor="#fff1c4" op={0.25 + 0.55 * flip} />
            {play && <g transform={`rotate(${a * 14} ${BX} ${BY})`} opacity={0.8}><Raios cx={BX} cy={BY} de={0} ate={360} n={40} r0={210} r1={1000} op={0.4} achata={1} seed={3} cor="#c99a4a" /></g>}
          </S_>
          <S_>
            <g transform={`translate(${BX} ${BY}) scale(${Math.max(0.04, Math.abs(Math.cos(Math.PI * flip))) * sx * 1.1} ${sy * 1.1})`}><Pausa play={play} /></g>
            <QuadroImpacto a={a} t={T_PLAY} x={HX} y={HY} r={170} />
            <Impacto a={a} de={T_PLAY} x={BX} y={BY} r={230} n={14} />
          </S_>
          <S_>
            <g transform="translate(160 862)" opacity={1 - k01(a, T_PLAY + 0.3, T_PLAY + 0.6)}><BarraPlayer w={1600} p={progresso(a)} tempo={TEMPO} /></g>
          </S_>
          <S_ tinta={false}>
            <g filter="url(#t2)">
              <Ov a={a} x={OX} y={OY + (1 - Math.min(1, kO)) * 420} s={OS} ss={[ox, oy]} expr={a > T_PLAY ? "ri" : "fala"} boca={a > T_PLAY ? undefined : bocaP(a)} olho={[-18, -16]}
                pulo={pulo + (a > T_PLAY + 0.45 ? Math.abs(Math.sin((a - T_PLAY - 0.45) * 8)) * 22 * Math.exp(-(a - T_PLAY) * 2) : 0)}
                maoE={a > T_PLAY + 0.32 ? [-100, -236 + 8 * Math.sin(a * 9)] : [-60 + (alvo[0] + 60) * k, -150 + (alvo[1] + 150) * k]} maoD={a > T_PLAY ? [100, -232] : [74, -84]} />
            </g>
            {play && <Brilhos a={a} pts={[[640, 250, 20], [1170, 230, 18], [630, 690, 14], [1290, 640, 14]]} />}
          </S_>
        </>
      );
    },
  },
];

// ================================================================================================ TEXTO DE APOIO
export const APOIO_3: Ap[] = [
  { t: MP.pausa - 0.05, txt: "PERA: *PAUSA RÁPIDA*" },
  { t: T.P2 - 0.05, txt: "A BÍBLIA INTEIRA *COMO HISTÓRIA*" },
  { t: MP.explicacao - 0.05, txt: "COM *EXPLICAÇÃO* E *QUIZ*" },
  { t: MP.comenta - 0.05, txt: "COMENTA *EU QUERO*" },
  { t: MP.que - 0.05, txt: "QUE EU *TE MANDO*" },
  { t: MP.agora - 0.05, txt: "AGORA *VOLTA*…" },
];

/** a pausa não acende item no rastreador */
export const ACENDE3: number[] = [];

/** eventos para os efeitos sonoros (relatório / mix) */
export const SFX3 = [
  { t: MP.pausa, tipo: "congela (fita parando)" },
  { t: T_BATE, tipo: "impacto ⏸" },
  { t: MP.rapida, tipo: "carimbo PAUSA" },
  { t: T.P2 - 0.1, tipo: "virada de página" },
  { t: MP.fiz, tipo: "pop/acende tela" },
  ...TROCAS.filter((t) => t > MP.fiz).map((t) => ({ t, tipo: "deslize de tela" })),
  { t: T_APROF, tipo: "risco de caneta" },
  { t: T_MEDO, tipo: "risco de caneta" },
  { t: T_CULPA, tipo: "risco de caneta" },
  { t: MP.comenta - 0.12, tipo: "whoosh (letreiro)" },
  { t: T_PLACA, tipo: "papel batendo" },
  { t: T_EU, tipo: "carimbo EU QUERO" },
  { t: MP.mando, tipo: "pop/brilho" },
  { t: T_PLAY, tipo: "clique ⏸→▶ + impacto" },
  { t: T_PLAY + 0.25, tipo: "whoosh mergulho" },
];

