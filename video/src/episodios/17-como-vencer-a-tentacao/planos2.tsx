// Planos do ep. 17 — PARTE 2 (T.P1 53,5 s → T.I3a 102,3 s):
//   pausa "EU QUERO" (P1–P4: congela, celular grande com as telas do app desenhadas em código, comentário EU QUERO, ⏸→▶),
//   item 2 "CORRE" (I2a–I2e: José na casa de Potifar, ela insiste, agarra o manto, ele larga e foge; Paulo escreve FOGE;
//   "quem fica pra conversar já perdeu") e o pedido de comentário M1 "corri".
// Todos os instantes vêm das palavras da narração (tempos.ts); nada de segundo fixo.
import React from "react";
import { Easing, staticFile } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { Pt } from "../../estilo/personagens";
import { Raios } from "../../estilo/pecas";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, linear, mola, Poeira, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Aviao, Pausa } from "../08-o-que-deus-nao-pode/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { ET, F, H, Ov, Plano, push, S_ } from "./comum";
import { Jarro17, Jose, MantoPuxado, MulherPotifar, POTIFAR } from "./elenco";
import { PauloEscreve, SeloVerbo, Tentador17, TimoteoLe, CartaFoge } from "./elenco2";
import {
  ApertoMao, BalaoDigita, Banquinho, BarraPlayer, BolhaPedido, Calendario, CartaoNao, CelularGrande, Chegada, Confete, Coracoes,
  Medalha, MesaConversa, SetaMao, SH, SW, TelaComentarios,
} from "./extra2";
import { PLANOS1 } from "./planos1";
import { fala, fimPalavra, palavra, T } from "./tempos";

/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
const fw = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

export const M2 = {
  // pausa
  pausa: T.P1, rapida: w("P1", "rápida"),
  muita: T.P2, pediu: w("P2", "pediu"), entao: w("P2", "então"), fiz: w("P2", "fiz"), bibliaP: w("P2", "Bíblia"), inteira: w("P2", "inteira"), de: w("P2", "de"), genesis: w("P2", "Gênesis"),
  a2: w("P2", "a", 2), apoc: w("P2", "Apocalipse"), fimApoc: fw("P2", "Apocalipse"), explicada: w("P2", "explicada"), livro: w("P2", "Livro"), fimP2: fw("P2", "livro", 2),
  se: T.P3, quer: w("P3", "quer"), comenta: w("P3", "comenta"), eu: w("P3", "eu"), quero: w("P3", "quero"), fimQuero: fw("P3", "quero"), que: w("P3", "Que"), mando: w("P3", "mando"), link: w("P3", "link"),
  agora: T.P4, volta: w("P4", "volta"), porque: w("P4", "porque"), segunda: w("P4", "segunda"), salvou: w("P4", "salvou"), escravo: w("P4", "escravo"),
  // item 2
  dois: T.I2a, corre: w("I2a", "corre"),
  jose: T.I2b, escravoB: w("I2b", "escravo"), casa: w("I2b", "casa"), potifar: w("I2b", "Potifar"), eB: w("I2b", "E"), mulher: w("I2b", "mulher"), patrao: w("I2b", "patrão"),
  insistia: w("I2b", "insistia"), com: w("I2b", "com"), todo: w("I2b", "todo"), dia: w("I2b", "dia"),
  um: T.I2c, agarrou: w("I2c", "agarrou"), dele: w("I2c", "dele"), joseC: w("I2c", "José"), largou: w("I2c", "largou"), mao: w("I2c", "mão"), dela: w("I2c", "dela"),
  eC: w("I2c", "e", 1), fugiu: w("I2c", "fugiu"), genesisC: w("I2c", "Gênesis"), nove: w("I2c", "nove"),
  paulo: T.I2d, escreveu: w("I2d", "escreveu"), foge: w("I2d", "foge"), nao1: w("I2d", "Não"), discute: w("I2d", "discute"), nao2: w("I2d", "Não", 2), negocia: w("I2d", "negocia"), foge2: w("I2d", "foge", 2),
  comE: T.I2e, tentacao: w("I2e", "tentação"), quem: w("I2e", "quem"), fica: w("I2e", "fica"), conversar: w("I2e", "conversar"), ja: w("I2e", "já"), perdeu: w("I2e", "perdeu"),
  // pedido "corri"
  seM: T.M1, correu: w("M1", "correu"), alguma: w("M1", "alguma"), venceu: w("M1", "venceu"), escreve: w("M1", "escreve"), aqui: w("M1", "aqui"), corri: w("M1", "corri"), fimCorri: fw("M1", "corri"),
};
const M = M2;

const sai = Easing.out(Easing.cubic);
const rad = (g: number) => (g * Math.PI) / 180;
/** gira um ponto em torno da origem (graus) — para achar mãos/ombros de quem está inclinado */
const gira = (p: Pt, g: number): Pt => [p[0] * Math.cos(rad(g)) - p[1] * Math.sin(rad(g)), p[0] * Math.sin(rad(g)) + p[1] * Math.cos(rad(g))];
/** boca "falando" por um trecho */
const tagarela = (a: number, t0: number, t1: number) => (a >= t0 && a <= t1 ? 0.3 + 0.55 * Math.abs(Math.sin((a - t0) * 14)) : undefined);
/** boca da ovelha "apresentando" (sincronizada com a narração da pausa) */
const bocaP = (a: number) => {
  const b = ["P2", "P3", "P4"].map((x) => fala(x, a)).find((v) => v > 0);
  return b ? 0.2 + 0.7 * b : 0.2;
};
/** letras visíveis de um texto digitado entre t0 e t1 */
const digita = (a: number, t0: number, t1: number, n: number) => (a < t0 ? 0 : ir(a, t0, t1, 0, n + 0.99, linear));

// ================================================================================================ pausa: o celular
const CEL: Pt = [700, 520];
const PEDIDOS: [number, number, string, string, number][] = [
  [380, 210, "manda o link!", "#d6a13e", -4],
  [1120, 160, "tem a Bíblia toda?", "#6f8ea6", 3],
  [300, 560, "explica Apocalipse?", "#b4452f", -2],
  [1110, 420, "faz de Gênesis!", "#7f9064", 2],
  [420, 850, "QUERO!!", "#4e3b63", -3],
  [1010, 700, "cadê o link?", "#c98a5a", 4],
];
const tPedido = (i: number) => M.muita + 0.12 + i * 0.24;

/** tela bloqueada antes do "fiz": relógio + notificações chegando (um por pedido) */
const TelaBloqueio: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill="#1f1b29" />
    <rect x={0} y={0} width={SW} height={SH * 0.5} fill="#2c2440" opacity={0.8} />
    <text x={SW / 2} y={170} textAnchor="middle" fontFamily="Lon" fontSize={110} fill={COR.papelClaro}>9:41</text>
    <text x={SW / 2} y={214} textAnchor="middle" fontFamily="Pat" fontSize={26} fill="#cfc4d8">novos comentários</text>
    {PEDIDOS.map(([, , txt, cor], i) => {
      const k = mola(a, tPedido(i), { damping: 13, stiffness: 220 });
      if (k <= 0) return null;
      return (
        <g key={i} transform={`translate(${SW / 2} ${270 + i * 82}) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 2)}>
          <rect x={-162} y={-34} width={324} height={68} rx={16} fill="#f6edd8" opacity={0.95} />
          <circle cx={-128} cy={0} r={20} fill={cor} />
          <text x={-96} y={-6} fontFamily="Lon" fontSize={18} fill={COR.tinta}>BÍBLIA CONTADA</text>
          <text x={-96} y={20} fontFamily="Pat" fontSize={21} fill={COR.tinta}>{txt}</text>
        </g>
      );
    })}
  </g>
);

/** print REAL do app (Playwright, iPhone 390×844 @3x, em public/ep17/app/), com barra de status; z = zoom lento */
const PW = (SH - 40) * (1170 / 2532);
const TelaPrint: React.FC<{ n: string; z?: number }> = ({ n, z = 0 }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill="#ffffff" />
    <g transform={`translate(${SW / 2} 40) scale(${1 + 0.05 * z}) translate(${-SW / 2} 0)`}>
      <image href={staticFile(`ep17/app/${n}.png`)} x={(SW - PW) / 2} y={0} width={PW} height={SH - 40} preserveAspectRatio="xMidYMin meet" />
    </g>
    <rect x={0} y={0} width={SW} height={40} fill="#ffffff" />
    <text x={34} y={28} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={16} fill="#111">9:41</text>
    <g transform={`translate(${SW - 66} 16)`} fill="none" stroke="#111" strokeWidth={1.8}>
      <rect x={0} y={0} width={26} height={12} rx={3} /><rect x={3} y={3} width={17} height={6} fill="#111" stroke="none" /><path d="M28 4 l0 5" />
    </g>
  </g>
);
const zoom = (a: number, t0: number, t1: number) => k01(a, t0, t1 + 0.6);

type Tela = { t: number; el: (a: number) => React.ReactNode };
// sequência: início do app → biblioteca → capas de capítulo de vários livros (Gn, Êx, Mt, Ap) → personagens conversando → "Como você está hoje?" → comentários
const capas: [string, number][] = [["criacao", M.inteira - 0.05], ["exodo_mar", M.de - 0.05], ["mateus_sermao", M.genesis + 0.2], ["apoc_nova", M.apoc - 0.05]];
const TELAS: Tela[] = [
  { t: M.fiz - 0.05, el: (a) => <TelaPrint n="home" z={zoom(a, M.fiz, M.bibliaP)} /> },
  { t: M.bibliaP - 0.05, el: (a) => <TelaPrint n="biblioteca" z={zoom(a, M.bibliaP, M.inteira)} /> },
  ...capas.map(([n, t]) => ({ t, el: (a: number) => <TelaPrint n={n} z={zoom(a, t, t + 0.5)} /> })),
  { t: M.explicada - 0.05, el: (a) => <TelaPrint n="conversa_jose" z={zoom(a, M.explicada, M.livro)} /> },
  { t: M.livro - 0.05, el: (a) => <TelaPrint n="sentir" z={zoom(a, M.livro, T.P3)} /> },
  {
    t: T.P3 - 0.08,
    el: (a) => <TelaComentarios a={a} txt={a >= M.que ? "" : "EU QUERO".slice(0, Math.floor(digita(a, M.eu, M.fimQuero - 0.05, 8)))} enviado={a >= M.que ? a - M.que : -1} link={k01(a, M.mando + 0.1, M.mando + 0.45)} />,
  },
];
/** a tela do app no instante a (troca deslizando, como passar o dedo) */
const TelaApp: React.FC<{ a: number }> = ({ a }) => {
  let i = -1;
  TELAS.forEach((x, j) => { if (a >= x.t) i = j; });
  if (i < 0) return <TelaBloqueio a={a} />;
  const p = ir(a, TELAS[i].t, TELAS[i].t + 0.22, 0, 1, sai);
  const cur = TELAS[i].el(a);
  if (p >= 1) return <>{cur}</>;
  if (i === 0) return <g>{cur}<rect x={0} y={0} width={SW} height={SH} fill="#ffffff" opacity={1 - p} /></g>;
  return (
    <g>
      <g transform={`translate(${-SW * p} 0)`}>{TELAS[i - 1].el(a)}</g>
      <g transform={`translate(${SW * (1 - p)} 0)`}>{cur}</g>
    </g>
  );
};

/** cenário da pausa: biblioteca, luz quente, celular grande; `ov` = a ovelha (varia por plano); `extra` por cima */
const cenaApp = (a: number, ov: React.ReactNode, extra?: React.ReactNode) => {
  const ke = mola(a, T.P2 - 0.15, { damping: 12, stiffness: 120 });
  const ligado = a >= M.fiz - 0.05;
  const rot = -3 + 1.4 * Math.sin(a * 1.2) + (ligado ? balanco(a, [M.fiz], 3, 2.4) : 0);
  const [sx, sy] = amassa(a, [M.fiz - 0.02], 0.08, 0.3);
  return (
    <>
      <F n="ep14/biblioteca" style={{ filter: "brightness(0.9) saturate(0.8) blur(3px)" }} />
      <S_>
        <rect x={-60} y={-60} width={2040} height={1200} fill="#5a3a2a" opacity={0.12} />
        <Brilho cx={CEL[0]} cy={CEL[1]} rx={430} ry={560} cor="#fff1c4" op={ligado ? 0.75 : 0.35} />
        {ligado && <g opacity={k01(a, M.fiz, M.fiz + 0.5)} transform={`rotate(${a * 5} ${CEL[0]} ${CEL[1]})`}><Raios cx={CEL[0]} cy={CEL[1]} de={0} ate={360} n={48} r0={380} r1={1000} op={0.3} achata={1} seed={5} /></g>}
      </S_>
      <S_ tinta={false}>
        <g transform={`translate(${CEL[0]} ${CEL[1] + (1 - ke) * 900}) rotate(${rot}) scale(${sx} ${sy})`}>
          <CelularGrande id="cel2" luz={1}><TelaApp a={a} /></CelularGrande>
        </g>
      </S_>
      <S_>
        {PEDIDOS.map(([x, y, txt, cor, r], i) => {
          const k = mola(a, tPedido(i), { damping: 11, stiffness: 230 });
          const voa = k01(a, M.fiz - 0.3, M.fiz + 0.05);
          if (k <= 0 || voa >= 1) return null;
          return <Em key={i} x={x + (CEL[0] - x) * voa} y={y + (CEL[1] - y) * voa} s={1 - voa * 0.9}><BolhaPedido txt={txt} cor={cor} k={k} rot={r + Math.sin(a * 2 + i) * 2} /></Em>;
        })}
        {ov}
        {extra}
      </S_>
    </>
  );
};

// ================================================================================================ pausa: congela o último plano da parte 1
const ULT1 = [...PLANOS1].reverse().find((p) => p.de < T.P1 - 0.3);
const T_CONG = T.P1 - 0.14;
const camCong = (): Cam3 => (ULT1?.cam ? ULT1.cam(T_CONG, ULT1.de, T.P1 - 0.12) : [1, 960, 540]);

// ================================================================================================ item 2: posições
const PX = 700, JX = 1130, CHAO = 1010, ES = 1.4; // cena do manto: ela à esquerda, José à direita (foge para +x)

/** José arrastado pelo manto (coord. de cena) + o manto + o punho dela por cima */
const MantoEsticado: React.FC<{ a: number; px: number; jx: number; tensao: number }> = ({ a, px, jx, tensao }) => {
  const mao = gira([126, -236], 11); // mão de "agarra" (ela inclina 11°)
  const hw: Pt = [px + mao[0] * ES, CHAO + mao[1] * ES];
  const de: [Pt, Pt] = [gira([-48, -252], 11), gira([44, -246], 11)];
  const ate: Pt = [(hw[0] - jx) / ES, (hw[1] - CHAO) / ES + Math.sin(a * 23) * 3 * tensao];
  return (
    <g>
      <Em x={jx} y={CHAO} s={ES}><MantoPuxado ate={ate} tensao={tensao} de={de} /></Em>
      <circle cx={hw[0]} cy={hw[1]} r={16 * ES} fill={POTIFAR.pele} stroke={COR.tinta} strokeWidth={4 * ES} />
    </g>
  );
};

/** nuvem de poeira (cachos de círculos, sem traço por dentro) */
const Nuvem: React.FC<{ x: number; y: number; r: number; op?: number }> = ({ x, y, r, op = 1 }) => {
  const cs: [number, number, number][] = [[-0.62, 0.1, 0.55], [0, -0.28, 0.75], [0.62, 0.05, 0.6], [0.2, 0.3, 0.5], [-0.3, 0.32, 0.45]];
  return (
    <g opacity={op}>
      <g fill={COR.tinta}>{cs.map(([dx, dy, rr], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r + 4} />)}</g>
      <g fill={COR.papelClaro}>{cs.map(([dx, dy, rr], i) => <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} />)}</g>
    </g>
  );
};

// ================================================================================================ PLANOS
export const PLANOS2: Plano[] = [
  // ================================================================ PAUSA "EU QUERO"
  // 1 · "Pausa rápida." — o último quadro da parte 1 CONGELA (cinza), o ⏸ cai com impacto, carimbo PAUSA, barra de player
  {
    de: T.P1 - 0.12,
    cam: (a) => { const c = camCong(); return camEntre(a, M.pausa, T.P2, c, [c[0] * 1.06, c[1], c[2]]); },
    filtro: (a) => `grayscale(${ir(a, M.pausa, M.pausa + 0.2, 0, 0.9)}) brightness(${ir(a, M.pausa, M.pausa + 0.2, 1, 0.8)})`,
    cena: () => (ULT1 ? <>{ULT1.cena(T_CONG)}</> : <F n="ep4/campo" />),
    tremor: (a) => tremor(a, [M.pausa + 0.2], 12, 0.3),
    hud: (a) => {
      const t0 = M.pausa, bate = t0 + 0.2;
      const y = a < bate ? ir(a, t0, bate, -260, 420, Easing.in(Easing.quad)) : 420;
      const [sx, sy] = amassa(a, [bate], 0.28, 0.4);
      return (
        <H>
          {a < t0 + 0.08 && <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={0.55} />}
          <rect x={0} y={0} width={1920} height={1080} fill="#1d1820" opacity={0.18} />
          <g filter="url(#tinta)">
            <g transform="translate(160 880)"><BarraPlayer w={1600} p={T.P1 / 205} tempo="0:53 / 3:25" /></g>
            <QuadroImpacto a={a} t={bate} x={960} y={420} r={300} />
            <g transform={`translate(960 ${y + 150}) scale(${sx} ${sy}) translate(0 -150)`}><Pausa s={1.05} /></g>
            <Impacto a={a} de={bate} x={960} y={420} r={200} n={12} />
          </g>
          <CarimboGrande texto="PAUSA" a={a} de={M.rapida} x={960} y={712} s={0.72} rot={-6} />
        </H>
      );
    },
  },
  // 2 · "Muita gente me pediu…" — o celular sobe; pedidos (bolhas de comentário) pipocam em volta; tela bloqueada enche de notificações
  {
    de: T.P2 - 0.12, virada: true, cam: push(1.0, 1.05, 960, 540, 920, 540),
    cena: (a) => cenaApp(a,
      <Ov a={a} x={1440} y={1065} s={1.75} expr="fala" boca={bocaP(a)} olho={[-14, -12]} pulo={Math.abs(Math.sin(a * 6)) * 10}
        maoE={[-120, -150 - 20 * Math.sin(a * 5)]} maoD={[110, -180]} />),
  },
  // 3 · "…então eu fiz: a Bíblia inteira, de Gênesis a Apocalipse" — os pedidos entram no celular, a tela acende: capa → Gênesis → livros passando
  {
    de: M.fiz - 0.32, cam: (a) => camEntre(a, M.fiz, M.fimApoc, [1.06, 940, 540], [1.12, 860, 520]),
    tremor: (a) => tremor(a, [M.fiz], 6, 0.25),
    cena: (a) => {
      const k = acao(a, M.fiz, 0, 1, { prep: 0.25, recuo: 0.3 });
      const mE: Pt = [-90 - 90 * k, -150 - 70 * k];
      return cenaApp(a,
        <Ov a={a} x={1440} y={1065} s={1.75} expr={a > M.fiz ? "ri" : "fala"} boca={a > M.fiz + 0.6 ? bocaP(a) : undefined} olho={[-18, -6]}
          pulo={a > M.fiz && a < M.fiz + 0.5 ? Math.sin(((a - M.fiz) / 0.5) * Math.PI) * 50 : 0} maoE={mE} maoD={[110, -170]} />,
        <Brilhos a={a} pts={a > M.fiz ? [[480, 160, 22], [930, 120, 18], [960, 860, 16], [440, 880, 14]] : []} />);
    },
    hud: () => <H>{ET("DE GÊNESIS A APOCALIPSE", M.genesis - 0.05, 1390, 160, 52, -2)}</H>,
  },
  // 4 · "…explicada. Livro por livro." — câmera entra no celular: página com marca-texto; depois o índice com vistos, livro por livro
  {
    de: M.explicada - 0.1,
    cam: (a) => (a < M.livro - 0.1
      ? camEntre(a, M.explicada - 0.1, M.explicada + 0.4, [1.12, 860, 520], [1.42, 740, 500], Easing.inOut(Easing.cubic))
      : camEntre(a, M.livro - 0.1, M.livro + 0.35, [1.42, 740, 500], [1.08, 920, 520], Easing.inOut(Easing.cubic))),
    cena: (a) => cenaApp(a,
      <Ov a={a} x={1440} y={1065} s={1.75} expr="fala" boca={bocaP(a)} olho={[-18, -8]} maoE={[-180, -210]} maoD={[110, -170 + 20 * Math.sin(a * 4)]} />,
      <Brilhos a={a} pts={a > M.livro ? [[1000, 330, 20], [1060, 620, 16], [960, 820, 14]] : []} />),
    hud: () => <H>{ET("LIVRO POR LIVRO", M.livro, 1420, 160, 66, 3, COR.verm)}</H>,
  },
  // 5 · "Se você quer, comenta: eu quero. Que eu te mando o link." — balão digitando EU QUERO letra por letra (no celular também),
  //     corações, seta para o comentário; o aviãozinho traz o link
  {
    de: T.P3 - 0.1, cam: (a) => camEntre(a, T.P3, M.que, [1.0, 960, 540], [1.08, 1020, 520]),
    tremor: (a) => tremor(a, [M.que], 7, 0.25),
    cena: (a) => {
      const n = digita(a, M.eu, M.fimQuero - 0.05, 8);
      const kb = mola(a, M.comenta - 0.05, { damping: 11, stiffness: 220 });
      const env = a >= M.que;
      const [ax, ay, ang] = arco(a, M.mando - 0.25, M.mando + 0.15, [1980, 120], [CEL[0] + 40, CEL[1] - 330], 140, Easing.inOut(Easing.quad));
      const aponta = k01(a, M.comenta - 0.1, M.comenta + 0.2);
      return cenaApp(a,
        <Ov a={a} x={1500} y={1065} s={1.75} expr={env ? "ri" : "fala"} boca={env ? undefined : bocaP(a)} olho={[-16, -14]}
          pulo={env ? Math.abs(Math.sin((a - M.que) * 7)) * 34 * Math.exp(-(a - M.que) * 1.2) : 0}
          maoE={[-110 - 45 * aponta, -170 - 95 * aponta]} maoD={env ? [130, -270] : [110, -170]} />,
        <g>
          <SetaMao p0={[1010, 440]} p1={[CEL[0] + 150, CEL[1] + 320]} k={k01(a, M.comenta + 0.1, M.comenta + 0.5)} curva={-90} />
          {kb > 0 && <Em x={1220} y={270}><g transform={`scale(${(0.55 + 0.45 * Math.min(kb, 1.1)) * 0.92}) rotate(-3)`}><BalaoDigita txt="EU QUERO" n={n} tam={100} a={a} enviado={env} /></g></Em>}
          <Impacto a={a} de={M.que} x={1220} y={270} r={260} n={14} />
          <Coracoes a={a} t0={M.que} x={1240} y={240} n={9} alt={300} s={0.55} />
          {a > M.mando - 0.25 && a < M.mando + 0.15 && <Em x={ax} y={ay} rot={ang}><Aviao s={0.42} /></Em>}
          <Impacto a={a} de={M.mando + 0.15} x={CEL[0] + 40} y={CEL[1] - 330} r={90} n={10} />
        </g>);
    },
  },
  // 6 · "Agora volta," — a ovelha aperta o ⏸ gigante, ele vira ▶ (amassa + impacto); a câmera mergulha no ▶
  {
    de: T.P4 - 0.1,
    cam: (a) => (a < M.volta + 0.25 ? camEntre(a, T.P4, M.volta, [1.0, 960, 540], [1.05, 1000, 560]) : camEntre(a, M.volta + 0.25, M.porque, [1.05, 1000, 560], [1.6, 900, 560], Easing.in(Easing.cubic))),
    tremor: (a) => tremor(a, [M.volta], 12, 0.3),
    cena: (a) => {
      const hit = M.volta;
      const k = acao(a, hit, 0, 1, { prep: 0.3, recuo: 0.35, sobra: 0.08 });
      const flip = k01(a, hit, hit + 0.2);
      const [sx, sy] = amassa(a, [hit], 0.25, 0.35);
      const OX = 1300, OY = 1050, OS = 1.6;
      const alvo: Pt = [(1070 - OX) / OS, (560 - OY) / OS];
      return (
        <>
          <F n="ep14/biblioteca" style={{ filter: "brightness(0.9) saturate(0.8) blur(3px)" }} />
          <S_>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#5a3a2a" opacity={0.12} />
            <Brilho cx={900} cy={560} rx={420} ry={420} cor="#fff1c4" op={0.5 + 0.3 * flip} />
            {flip > 0.5 && <g transform={`rotate(${a * 12} 900 560)`}><Raios cx={900} cy={560} de={0} ate={360} n={40} r0={220} r1={900} op={0.35} achata={1} seed={3} /></g>}
            <g transform={`translate(900 560) scale(${Math.max(0.04, Math.abs(Math.cos(Math.PI * flip))) * sx * 1.2} ${sy * 1.2})`}><Pausa play={flip > 0.5} /></g>
            <QuadroImpacto a={a} t={hit} x={1070} y={560} r={150} />
            <Impacto a={a} de={hit} x={900} y={560} r={220} n={12} />
            <Ov a={a} x={OX} y={OY} s={OS} expr={a > hit ? "ri" : "fala"} boca={a > hit ? undefined : bocaP(a)} olho={[-16, -8]}
              maoE={[-90 + (alvo[0] + 90) * k, -190 + (alvo[1] + 190) * k]} maoD={[100, -160]} />
          </S_>
        </>
      );
    },
  },
  // 7 · "…porque a segunda salvou um escravo." — página vira para o Egito: José escravo carregando jarro; selo "2 ?"; luz em "salvou"
  {
    de: M.porque - 0.08, virada: true, cam: push(1.0, 1.08, 760, 580, 900, 580),
    cena: (a) => {
      const x = 380 + (a - M.porque) * 190;
      const luz = k01(a, M.salvou - 0.1, M.salvou + 0.4);
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={1760} y={1010} s={0.85}><Jarro17 cor="#b87a4a" /></Em>
            {luz > 0 && <g opacity={luz}><Brilho cx={x + 20} cy={560} rx={300} ry={520} cor="#fff3c4" op={0.7} /><g transform={`rotate(${a * 6} ${x} 200)`}><Raios cx={x} cy={200} de={50} ate={130} n={20} r0={60} r1={900} op={0.35} achata={1} seed={9} /></g></g>}
            <Em x={x} y={CHAO} s={1.35}><Jose id="jo7" pose="trabalha" corrida={(a * 1.7) % 1} amp={18} olho={luz > 0.5 ? [0, -4] : [8, 0]} expr={luz > 0.5 ? "surpresa" : "sorriso"} /></Em>
            <PopIn a={a} t={M.segunda} x={330} y={150} s={0.9} rot={-6}><SeloVerbo n={2} texto="?" tam={64} /></PopIn>
            {luz > 0 && <Brilhos a={a} pts={[[x - 160, 420, 20], [x + 170, 380, 24], [x + 120, 620, 16]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("UM ESCRAVO", M.escravo - 0.05, 1320, 330, 68, -3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 2 — "CORRE"
  // 8 · "Dois: corre." — José larga o jarro e entra em posição de largada; carimbo CORRE (o item acende)
  {
    de: T.I2a - 0.12,
    cam: (a) => (a < M.corre - 0.03 ? camEntre(a, T.I2a, M.corre, [1.0, 960, 560], [1.05, 960, 560]) : camEntre(a, M.corre - 0.03, M.corre + 0.16, [1.05, 960, 560], [1.16, 940, 600], sai)),
    tremor: (a) => tremor(a, [M.corre], 16, 0.4),
    cena: (a) => {
      const hit = M.corre;
      const pronto = a > hit;
      const agacha = a > hit - 0.25 && !pronto;
      const [sx, sy] = pronto ? amassa(a, [hit], -0.12, 0.35) : agacha ? [1.06, 0.9] as [number, number] : [1, 1] as [number, number];
      const JXa = 900;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={JXa - 230} y={CHAO} s={1.2} rot={pronto ? 0 : 0}><Jarro17 /></Em>
            {pronto && <g stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" opacity={0.6}>{[560, 660, 760].map((y, i) => <path key={i} d={`M${JXa - 250 - i * 30} ${y} l-${160 + i * 40} 0`} />)}</g>}
            <Em x={JXa} y={CHAO} s={1.4}>
              {pronto
                ? <Jose id="jo8" pose="corre" fase={0.18} amp={30} ss={[sx, sy]} inclina={16} expr="fala" boca={0.2} bravo={0.6} olho={[14, -2]} />
                : <Jose id="jo8" pose="pe" ss={[sx, sy]} expr={agacha ? "fala" : "surpresa"} boca={agacha ? 0.2 : undefined} olho={[0, -4]} bravo={agacha ? 0.5 : 0} maoE={[-70, -150]} maoD={[70, -150]} />}
            </Em>
            <Poeira a={a} de={hit} x={JXa} y={CHAO} s={1.2} />
          </S_>
          <S_ tinta={false}><CarimboGrande texto="CORRE" a={a} de={hit} x={1400} y={420} s={0.9} rot={-8} /></S_>
          <S_><Impacto a={a} de={hit} x={1400} y={420} r={300} n={12} /></S_>
        </>
      );
    },
  },
  // 9 · "José era escravo na casa de Potifar." — casa egípcia; José atravessa carregando o jarro
  {
    de: T.I2b - 0.1, cam: push(1.0, 1.08, 700, 600, 1000, 580),
    cena: (a) => {
      const x = ir(a, T.I2b, M.eB, 260, 1080, linear);
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={1760} y={1010} s={0.85}><Jarro17 cor="#b87a4a" /></Em>
            <Em x={x} y={CHAO} s={1.35}><Jose id="jo9" pose="trabalha" corrida={(a * 1.8) % 1} amp={18} olho={[10, 0]} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("CASA DE POTIFAR", M.casa - 0.05, 1400, 200, 60, -2)}</H>,
  },
  // 10 · "E a mulher do patrão insistia com ele…" — ela entra pela esquerda e chama; ele nega com a cabeça
  {
    de: M.eB - 0.1, cam: push(1.04, 1.12, 900, 620, 920, 600),
    cena: (a) => {
      const px = ir(a, M.eB - 0.1, M.mulher + 0.3, 120, 640, sai);
      const bob = a < M.mulher + 0.3 ? Math.abs(Math.sin(a * 11)) * 10 : 0;
      const nega = a > M.insistia + 0.05 ? 14 * Math.sin((a - M.insistia) * 15) * Math.exp(-(a - M.insistia) * 0.8) : 0;
      const pose = a < M.mulher ? "pe" : a < M.insistia ? "chama" : "insiste";
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={px} y={CHAO} s={1.35}><MulherPotifar id="mp10" a={a} pose={pose} sobe={bob} /></Em>
            <Em x={1150} y={CHAO} s={1.35}><Jose id="jo10" pose="rolo" cab={nega} vira={a > M.insistia ? 0.5 : -0.4} olho={a > M.mulher ? [-12, 0] : [0, 6]} expr={a > M.insistia ? "calmo" : "surpresa"} bravo={a > M.insistia ? 0.45 : 0} /></Em>
          </S_>
        </>
      );
    },
  },
  // 11 · "…com ele todo dia." — montagem rápida (3 cortes): calendário DIA 1 → DIA 2 → DIA 40, ela insistindo, ele recusando
  {
    de: M.com - 0.1,
    cam: (a) => {
      const cs: [number, Cam3, Cam3][] = [[M.com - 0.1, [1.05, 900, 600], [1.1, 900, 590]], [M.todo - 0.08, [1.14, 1020, 620], [1.2, 1040, 610]], [M.dia - 0.08, [1.0, 960, 560], [1.06, 980, 560]]];
      const i = cs.filter((c) => a >= c[0]).length - 1;
      const c = cs[Math.max(0, i)];
      return camEntre(a, c[0], (cs[i + 1]?.[0] ?? T.I2c), c[1], c[2], linear);
    },
    cena: (a) => {
      const cortes = [M.com - 0.1, M.todo - 0.08, M.dia - 0.08];
      const i = Math.max(0, cortes.filter((t) => a >= t).length - 1);
      const dias = ["1", "2", "40"];
      const vira = i > 0 ? k01(a, cortes[i], cortes[i] + 0.35) : 1;
      const nega = 12 * Math.sin((a - cortes[i]) * 16);
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={330} s={0.9} rot={3}><Calendario dia={dias[i]} antes={i > 0 ? dias[i - 1] : undefined} vira={vira} destaque={i === 2} /></Em>
            {i === 0 && <>
              <Em x={640} y={CHAO} s={1.35}><MulherPotifar id="mp11" a={a} pose="chama" /></Em>
              <Em x={1150} y={CHAO} s={1.35}><Jose id="jo11" pose="trabalha" vira={0.6} cab={6} olho={[12, 0]} expr="calmo" bravo={0.3} /></Em>
            </>}
            {i === 1 && <>
              <Em x={760} y={CHAO} s={1.35}><MulherPotifar id="mp11" a={a} pose="insiste" /></Em>
              <Em x={1250 + ir(a, cortes[1], cortes[1] + 0.3, 0, 40)} y={CHAO} s={1.35}><Jose id="jo11" pose="rolo" cab={nega} vira={0.4} olho={[12, 0]} expr="calmo" bravo={0.5} /></Em>
            </>}
            {i === 2 && <>
              <Em x={820} y={CHAO} s={1.35}><MulherPotifar id="mp11" a={a} pose="insiste" bravo={0.8} inclina={12 + 2 * Math.sin(a * 9)} /></Em>
              <Em x={1300} y={CHAO} s={1.35}><Jose id="jo11" pose="pe" expr="surpresa" maoE={[-90, -270]} maoD={[90, -270]} cab={nega * 0.8} olho={[-10, 0]} frente={<g transform="translate(70 -380)"><path d="M0 0 l12 -26 M22 6 l22 -16 M30 26 l26 -4" stroke={COR.tinta} strokeWidth={5} strokeLinecap="round" /></g>} /></Em>
            </>}
          </S_>
        </>
      );
    },
  },
  // 12 · "Um dia ela agarrou a roupa dele." — ele passa; ela dá o bote (antecipação) e agarra o manto: o pano estica
  {
    de: T.I2c - 0.1, cam: (a) => camEntre(a, T.I2c, M.dele + 0.4, [1.08, 900, 620], [1.18, 920, 620]),
    tremor: (a) => tremor(a, [M.agarrou + 0.05], 9, 0.3),
    cena: (a) => {
      const g = M.agarrou;
      const pegou = a >= g;
      const jx = pegou ? JX + Math.sin(a * 9) * 6 : ir(a, T.I2c - 0.1, g, 960, JX, linear);
      const bote = acao(a, g, 0, 1, { prep: 0.28, recuo: 0.4, sobra: 0.1 });
      const px = PX - 40 + 40 * bote;
      const tens = pegou ? Math.min(1, 0.25 + 0.75 * k01(a, g, M.dele + 0.2)) : 0;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={px} y={CHAO} s={ES}><MulherPotifar id="mp12" a={a} pose={pegou ? "agarra" : a > g - 0.3 ? "insiste" : "chama"} inclina={pegou ? undefined : a > g - 0.3 ? -6 : 4} /></Em>
            {pegou && <MantoEsticado a={a} px={px} jx={jx} tensao={tens} />}
            <Em x={jx} y={CHAO} s={ES}>
              {pegou
                ? <Jose id="jo12" pose="foge" fase={(a * 2.4) % 1} amp={26} veste="sem" />
                : <Jose id="jo12" pose="pe" veste="vestido" corrida={(a * 1.8) % 1} amp={18} olho={[10, 0]} />}
            </Em>
            {pegou && <Impacto a={a} de={g} x={px + 230} y={700} r={70} n={8} />}
          </S_>
        </>
      );
    },
  },
  // 13 · "José largou a roupa na mão dela… e fugiu." — hit-stop no "largou": o manto fica com ela; ele hesita, olha pra trás… e DISPARA
  {
    de: M.joseC - 0.1, cam: (a) => (a < M.fugiu ? camEntre(a, M.joseC, M.largou + 0.2, [1.18, 920, 620], [1.06, 960, 600]) : camEntre(a, M.fugiu, M.fugiu + 0.5, [1.06, 960, 600], [1.1, 1120, 600], sai)),
    tremor: (a) => tremor(a, [M.largou, M.fugiu], 14, 0.35),
    cena: (a) => {
      const L = M.largou, Fg = M.fugiu;
      const al = congela(a, [L], 5);
      const solto = a >= L + 5 / 30;
      const px = PX - (solto ? acao(al, L + 0.15, 0, 70, { prep: 0.01, recuo: 0, sobra: 0.15 }) : 0);
      const tens = 1;
      const pulo = solto ? ir(al, L + 0.16, L + 0.5, 0, 130, sai) : 0;
      const run = a > Fg ? Math.pow(a - Fg, 1.25) * 1900 : 0;
      const jx = JX + pulo + run + (solto ? 0 : Math.sin(a * 23) * 6);
      const [sx, sy] = a > Fg ? [1.12, 0.92] as [number, number] : a > Fg - 0.2 ? [1.08, 0.9] as [number, number] : solto ? amassa(al, [L + 0.5], 0.15) : [1, 1] as [number, number];
      const fase = a > Fg ? ((a - Fg) * 3.6) % 1 : solto ? ((al - L) * 0.9) % 1 : (a * 2.4) % 1;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={1640} y={1000} s={1.1}><Jarro17 /></Em>
            <Em x={px} y={CHAO} s={ES}><MulherPotifar id="mp13" a={a} pose={solto ? "sobra" : "agarra"} inclina={solto ? -5 - 6 * Math.exp(-(al - L) * 3) : undefined} /></Em>
            {!solto && <MantoEsticado a={a} px={px} jx={jx} tensao={tens} />}
            {a > Fg && [0, 1, 2, 3].map((i) => <path key={i} d={`M${jx - 160 - i * 70} ${700 + i * 70} l-${200 + i * 60} 0`} stroke={COR.tinta} strokeWidth={7} strokeLinecap="round" opacity={0.5} />)}
            <Em x={jx} y={CHAO} s={ES}><Jose id="jo13" pose="foge" fase={fase} amp={a > Fg ? 44 : solto ? 22 : 26} veste="sem" ss={[sx, sy]} sobe={a > Fg ? Math.abs(Math.sin((a - Fg) * 11)) * 26 : 0} /></Em>
            <QuadroImpacto a={a} t={L} x={(px + jx) / 2 + 60} y={690} r={190} />
            <Poeira a={a} de={Fg} x={JX + 130} y={CHAO} s={1.6} />
            <Poeira a={a} de={Fg + 0.35} x={JX + 600} y={CHAO} s={1.3} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("LARGOU O MANTO", M.largou + 0.2, 1400, 360, 56, 3)}</H>,
  },
  // 14 · "Gênesis trinta e nove." — ela sozinha com o manto na mão (espanto → raiva); a poeira dele ainda no ar; carimbo GN 39:12
  {
    de: M.genesisC - 0.1, cam: (a) => camEntre(a, M.genesisC - 0.1, T.I2d, [1.2, 820, 600], [1.3, 800, 580]),
    cena: (a) => {
      const raiva = a > M.genesisC + 0.75;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Em x={680} y={CHAO} s={ES}><MulherPotifar id="mp14" a={a} pose={raiva ? "raiva" : "sobra"} /></Em>
            {[0, 1, 2].map((i) => {
              const p = k01(a, M.genesisC - 0.2 + i * 0.15, M.genesisC + 1.6);
              return <Nuvem key={i} x={1240 + i * 130 + p * 60} y={CHAO - 50 - i * 26 - p * 30} r={(80 - i * 12) * (1 + p * 0.4)} op={0.95 - p * 0.75} />;
            })}
            <path d="M1180 760 l220 0 M1150 830 l260 0 M1210 900 l180 0" stroke={COR.tinta} strokeWidth={7} strokeLinecap="round" opacity={0.35} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="GN 39:12" de={q(M.genesisC + 0.1)} x={1560} y={300} /></H>,
  },
  // 15 · "Paulo escreveu: foge." — Paulo no pupitre à luz da lamparina; a palavra FOGE salta do papel, gigante
  {
    de: T.I2d - 0.12, cam: (a) => camEntre(a, T.I2d, M.foge + 0.4, [1.0, 900, 580], [1.08, 980, 560]),
    tremor: (a) => tremor(a, [M.foge + 0.35], 12, 0.35),
    cena: (a) => {
      const sx0 = 520 + 170 * 1.35 + 20, sy0 = CHAO - 236 * 1.35;
      const voa = k01(a, M.foge, M.foge + 0.35);
      const [cx, cy, ang] = arco(a, M.foge, M.foge + 0.35, [sx0, sy0], [1340, 470], 200, Easing.out(Easing.quad));
      return (
        <>
          <F n="ep8/escrivaninha" style={{ filter: "brightness(0.82)" }} />
          <S_>
            <Brilho cx={700} cy={560} rx={520} ry={420} cor="#ffe7a8" op={0.55 + 0.05 * Math.sin(a * 7)} />
            <Em x={520} y={CHAO} s={1.35}><PauloEscreve id="pa15" escreve={k01(a, T.I2d, M.foge)} a={a} expr={a > M.foge ? "surpresa" : "fala"} boca={a > M.foge ? undefined : 0.15} olho={a > M.foge ? [16, -12] : [10, 6]} /></Em>
            {a >= M.foge && <g transform={`translate(${cx} ${cy}) rotate(${(1 - voa) * (ang * 0.3) + 4 * Math.sin(a * 3) * voa}) scale(${0.5 + 1.6 * voa})`}><CartaFoge k={voa} w={220} /></g>}
            {voa >= 1 && <Brilhos a={a} pts={[[1100, 250, 26], [1580, 300, 22], [1600, 690, 18], [1090, 700, 16]]} />}
            <Impacto a={a} de={M.foge + 0.35} x={1340} y={470} r={300} n={12} />
          </S_>
        </>
      );
    },
    hud: (a) => <H>{ET("PAULO", T.I2d + 0.1, 520, 370, 58, -3)}{a > M.foge && <Carimbo texto="2 TM 2:22" de={q(M.foge + 0.4)} />}</H>,
  },
  // 16 · "Não é discute. Não é negocia." — dois cartões pregados: DISCUTE (bate-boca) e NEGOCIA (aperto de mão), cada um riscado ✗
  {
    de: M.nao1 - 0.1,
    cam: (a) => (a < M.nao2 - 0.15
      ? camEntre(a, M.nao1 - 0.1, M.discute + 0.4, [1.12, 700, 600], [1.16, 690, 590])
      : a < M.negocia + 0.6
        ? camEntre(a, M.nao2 - 0.15, M.nao2 + 0.2, [1.16, 690, 590], [1.15, 1240, 590], Easing.inOut(Easing.cubic))
        : camEntre(a, M.negocia + 0.6, M.foge2, [1.15, 1240, 590], [1.0, 960, 560], Easing.inOut(Easing.cubic))),
    tremor: (a) => tremor(a, [M.discute + 0.4, M.negocia + 0.45], 8, 0.3),
    cena: (a) => {
      const k1 = mola(a, M.nao1 - 0.05, { damping: 12, stiffness: 200 }), k2 = mola(a, M.nao2 - 0.05, { damping: 12, stiffness: 200 });
      const x1 = M.discute + 0.4, x2 = M.negocia + 0.45;
      return (
        <>
          <F n="ep8/escrivaninha" style={{ filter: "brightness(0.7) saturate(0.8)" }} />
          <S_>
            {k1 > 0 && <Em x={680} y={600} s={0.6 + 0.4 * k1}><CartaoNao titulo="DISCUTE" rot={-3}>
              <Ov a={a} id="ovc1" x={-120} y={120} s={0.55} expr="fala" boca={tagarela(a, M.nao1, x1)} olho={[14, 0]} maoE={[-80, -150]} maoD={[100, -190 + 30 * Math.sin(a * 12)]} />
              <Em x={130} y={126} s={0.42} espelho><Tentador17 expr="fala" boca={tagarela(a, M.nao1 + 0.1, x1)} fase={a * 5} a={a} /></Em>
              <Balao x={-120} y={-110} texto="MAS…" tam={40} cauda={[10, 80]} k={k01(a, M.nao1, M.nao1 + 0.2)} />
              <Balao x={120} y={-130} texto="SÓ UM POUCO!" tam={34} cauda={[-10, 80]} k={k01(a, M.nao1 + 0.25, M.nao1 + 0.45)} rot={3} />
            </CartaoNao></Em>}
            {k2 > 0 && <Em x={1240} y={600} s={0.6 + 0.4 * k2}><CartaoNao titulo="NEGOCIA" rot={3}>
              <g transform="translate(0 -20)"><ApertoMao a={a} /></g>
              <text x={0} y={-140} textAnchor="middle" fontFamily="Cav" fontSize={44} fill={COR.tinta}>“fechado: só hoje…”</text>
            </CartaoNao></Em>}
            <Xis a={a} de={x1} cx={680} cy={560} tam={420} sw={30} />
            <Xis a={a} de={x2} cx={1240} cy={560} tam={420} sw={30} />
            <Impacto a={a} de={x1 + 0.3} x={680} y={560} r={240} n={12} />
            <Impacto a={a} de={x2 + 0.3} x={1240} y={560} r={240} n={12} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO É…", M.nao1, 1500, 360, 64, 3, COR.verm)}</H>,
  },
  // 17 · "Foge." — Timóteo abre a carta: FOGE. Carimbo gigante; a ovelha passa correndo ao fundo
  {
    de: M.foge2 - 0.1, cam: (a) => camEntre(a, M.foge2 - 0.1, M.foge2 + 0.15, [1.15, 900, 600], [1.0, 960, 560], sai),
    tremor: (a) => tremor(a, [M.foge2 + 0.05], 16, 0.4),
    cena: (a) => {
      const [ox, oy, ang] = arco(a, M.foge2 + 0.1, M.foge2 + 0.75, [-200, 900], [2100, 900], 60);
      return (
        <>
          <F n="ep15/patio" />
          <S_>
            {a > M.foge2 + 0.1 && a < M.foge2 + 0.8 && <g>
              {[0, 1, 2].map((i) => <path key={i} d={`M${ox - 140 - i * 40} ${oy - 160 + i * 60} l-${180 + i * 50} 0`} stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
              <Ov a={a} id="ovfg" x={ox} y={oy} s={0.8} rot={ang * 0.3 + 8} ss={[1.15, 0.9]} expr="boquiaberta" suor olho={[16, 0]} maoE={[-130, -160]} maoD={[130, -90]} />
            </g>}
            <Em x={560} y={CHAO + 20} s={1.45}><TimoteoLe id="ti17" k={k01(a, M.foge2 - 0.1, M.foge2 + 0.2)} expr="surpresa" olho={[0, 4]} /></Em>
            <Poeira a={a} de={M.foge2 + 0.4} x={1100} y={900} s={1.1} />
          </S_>
          <S_ tinta={false}><CarimboGrande texto="FOGE" a={a} de={M.foge2 + 0.05} x={1320} y={430} s={1.05} rot={-7} /></S_>
          <S_><Impacto a={a} de={M.foge2 + 0.05} x={1320} y={430} r={320} n={14} /></S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="2 TM 2:22" de={q(M.foge2 + 0.15)} /></H>,
  },
  // 18 · "Com a tentação, quem fica pra conversar…" — a ovelha senta pra "só conversar" com a tentação; a sombra cresce a cada fala
  {
    de: T.I2e - 0.12, cam: push(1.0, 1.1, 930, 620, 960, 590),
    cena: (a) => {
      const sT = ir(a, T.I2e, M.ja, 0.85, 1.3, Easing.inOut(Easing.quad));
      const esc = k01(a, T.I2e, M.ja);
      return (
        <>
          <F n="ep4/sala" />
          <S_>
            <Brilho cx={930} cy={560} rx={520} ry={420} cor="#ffe7a8" op={0.45 * (1 - esc * 0.6)} />
            <rect x={-60} y={-60} width={2040} height={1200} fill="#1d1820" opacity={0.08 + 0.22 * esc} />
            <Em x={640} y={1040}><Banquinho /></Em>
            <Ov a={a} x={640} y={920} s={1.35} expr="fala" boca={tagarela(a, M.quem, M.conversar + 0.3)} olho={[16, -4 - 10 * esc]} maoE={[-90, -120]} maoD={[110, -170 + 20 * Math.sin(a * 6)]} />
            <Em x={1240} y={1000} s={sT}><Tentador17 expr={a > M.conversar ? "fala" : "falso"} boca={tagarela(a, M.conversar, M.ja - 0.1) ?? tagarela(a, T.I2e, M.quem - 0.1)} fase={a * 5} a={a} maoE={[-150, -120]} maoD={[110, -100]} /></Em>
            <Em x={930} y={1040}><MesaConversa w={640} a={a} /></Em>
            <Balao x={1360} y={300} texto="SENTA AÍ…" tam={46} cauda={[-90, 120]} k={k01(a, T.I2e, T.I2e + 0.2) * (a < M.quem ? 1 : 0)} rot={3} />
            <Balao x={520} y={420} texto="SÓ 5 MINUTINHOS" tam={42} cauda={[60, 110]} k={a > M.quem - 0.05 && a < M.conversar ? k01(a, M.quem - 0.05, M.quem + 0.15) : 0} />
            <Balao x={1330} y={250} texto="RELAXA…" tam={50} cauda={[-80, 130]} k={a > M.conversar ? k01(a, M.conversar, M.conversar + 0.2) : 0} rot={-2} />
          </S_>
        </>
      );
    },
  },
  // 19 · "…já perdeu." — a sombra vira um gigante; a ovelha percebe, pula do banquinho (arco) e foge pela porta
  {
    de: M.ja - 0.1, cam: (a) => camEntre(a, M.ja - 0.1, M.perdeu + 0.9, [1.1, 960, 590], [1.0, 980, 540]),
    tremor: (a) => tremor(a, [M.perdeu + 0.38], 10, 0.3),
    cena: (a) => {
      const P = M.perdeu, sal = P + 0.38, pousa = P + 0.72;
      const sT = ir(a, M.ja - 0.1, P + 0.3, 1.3, 1.95, sai);
      const percebe = a > P + 0.05;
      const voando = a >= sal;
      const [ox, oy] = !voando ? [640, 920] : a < pousa ? arco(a, sal, pousa, [640, 920], [1560, 1000], 220) : [1560 + (a - pousa) * 2400, 1000];
      const [sx, sy] = voando && a < pousa ? [0.9, 1.14] as [number, number] : a >= pousa ? amassa(a, [pousa], 0.22) : percebe ? [1.04, 0.94] as [number, number] : [1, 1] as [number, number];
      const escapou = a > pousa + 0.1;
      return (
        <>
          <F n="ep4/sala" />
          <S_>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#1d1820" opacity={0.3} />
            <Em x={640} y={1040} rot={voando ? -ir(a, sal, sal + 0.3, 0, 70) : 0}><Banquinho /></Em>
            {!voando && <Ov a={a} x={ox} y={oy} s={1.35} ss={[sx, sy]} expr={percebe ? "boquiaberta" : "fala"} boca={percebe ? undefined : 0.5} reacao={percebe} suor={percebe}
              olho={percebe ? [20, -16] : [16, -6]} maoE={percebe ? [-120, -250] : [-90, -120]} maoD={percebe ? [120, -250] : [110, -170]} />}
            <Em x={1240} y={1000} s={sT}><Tentador17 expr={escapou ? "irritado" : "ri"} fase={a * 5} a={a} maoE={escapou ? undefined : [-170, -200]} maoD={escapou ? undefined : [130, -230]} /></Em>
            <Em x={930} y={1040}><MesaConversa w={640} a={a} xicaraCai={k01(a, sal, sal + 0.4)} /></Em>
            {voando && <g>
              {a < pousa + 0.4 && [0, 1, 2].map((i) => <path key={i} d={`M${ox - 150 - i * 40} ${oy - 180 + i * 60} l-${150 + i * 40} ${a < pousa ? 30 : 0}`} stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
              <Ov a={a} x={ox} y={oy} s={1.2} ss={[sx, sy]} rot={a < pousa ? 12 : 6} expr="boquiaberta" suor olho={[18, 0]} maoE={[-130, -200]} maoD={[140, -120]} />
            </g>}
            <Poeira a={a} de={sal} x={640} y={1000} s={1.2} />
            <Poeira a={a} de={pousa} x={1560} y={1005} s={1.3} />
          </S_>
        </>
      );
    },
  },

  // ================================================================ PEDIDO "CORRI" (HUD some)
  // 20 · "Se você já correu de alguma coisa e venceu, escreve aqui: corri." — a ovelha rompe a fita de CHEGADA, ofegante;
  //      ganha medalha (confete); o celular entra e o balão digita CORRI letra por letra; corações
  {
    de: T.M1 - 0.1,
    cam: (a) => (a < M.correu + 0.02 ? camEntre(a, T.M1, M.correu, [1.12, 700, 650], [1.16, 760, 650]) : a < M.escreve - 0.1 ? camEntre(a, M.correu, M.correu + 0.2, [1.24, 820, 660], [1.14, 880, 640], sai) : camEntre(a, M.escreve - 0.1, M.corri, [1.14, 880, 640], [1.0, 1000, 540], Easing.inOut(Easing.cubic))),
    tremor: (a) => tremor(a, [M.correu + 0.02], 10, 0.3),
    cena: (a) => {
      const R = M.correu + 0.02, V = M.venceu;
      const corre = a < R + 0.5;
      const ox = a < R ? ir(a, T.M1 - 0.1, R, -260, 770, linear) : ir(a, R, R + 0.5, 770, 980, sai);
      const pulo = corre ? Math.abs(Math.sin(a * 13)) * 46 * (a < R ? 1 : 1 - k01(a, R, R + 0.5)) : 0;
      const arf = !corre ? Math.sin(a * 15) : 0;
      const ganhou = a > V;
      const [sx, sy] = !corre ? [1 + 0.04 * arf, 1 - 0.05 * arf] as [number, number] : [1.1, 0.92] as [number, number];
      const cel = mola(a, M.escreve - 0.1, { damping: 13, stiffness: 140 });
      const aponta = k01(a, M.escreve, M.escreve + 0.3);
      const n = digita(a, M.corri + 0.05, M.fimCorri - 0.15, 5);
      const env = a > M.fimCorri;
      const kb = mola(a, M.corri - 0.1, { damping: 11, stiffness: 220 });
      return (
        <>
          <F n="ep4/campo" />
          <S_>
            <Em x={770} y={1030}><Chegada w={460} rompe={k01(a, R, R + 0.35)} bal={balanco(a, [R + 0.2], 30, 2.2)} /></Em>
            {corre && [0, 1, 2].map((i) => <path key={i} d={`M${ox - 140 - i * 30} ${780 + i * 70 - pulo} l-${170 + i * 40} 0`} stroke={COR.tinta} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
            <Ov a={a} x={ox} y={1035} s={1.5} ss={[sx, sy]} rot={corre ? 8 : 0} pulo={pulo} suor={!corre}
              expr={ganhou ? (a > M.escreve ? "fala" : "ri") : corre ? "boquiaberta" : "fala"} boca={ganhou ? (a > M.escreve ? 0.5 + 0.3 * Math.abs(arf) : undefined) : corre ? undefined : 0.6 + 0.35 * Math.abs(arf)}
              olho={a > M.escreve ? [16, -8] : [0, -4]}
              maoE={ganhou && a < M.escreve ? [-120, -270] : corre ? [-120, -150] : [-90, -110]}
              maoD={a > M.escreve ? [110 + 60 * aponta, -180 - 70 * aponta] : ganhou ? [120, -270] : corre ? [120, -90] : [90, -110]} />
            {!corre && [0, 1].map((i) => { const p = ((a * 1.6 + i * 0.5) % 1); return <path key={i} d={`M${ox - 40 + i * 80} ${1035 - 300 - p * 80} q-12 -14 0 -28 q12 -14 0 -28`} stroke={COR.tinta} strokeWidth={4} fill="none" opacity={(1 - p) * 0.6} strokeLinecap="round" />; })}
            {ganhou && <Em x={ox} y={1035 - 117 * 1.5} s={0.7 * Math.min(1, mola(a, V, { damping: 9, stiffness: 220 }))} rot={balanco(a, [V], 12, 2)}><Medalha /></Em>}
            <Confete a={a} t0={V} x={900} y={260} w={1200} />
            {ganhou && <Brilhos a={a} pts={[[600, 400, 22], [1240, 430, 26], [1050, 300, 18]]} />}
            <Poeira a={a} de={R + 0.45} x={980} y={1035} s={1.2} />
          </S_>
          {cel > 0 && <S_ tinta={false}>
            <g transform={`translate(${1500 + (1 - cel) * 700} 610) rotate(${4 + Math.sin(a * 1.4) * 1.5}) scale(0.6)`}>
              <CelularGrande id="cel2m"><TelaComentarios a={a} txt={env ? "" : "CORRI".slice(0, Math.floor(n))} enviado={env ? a - M.fimCorri : -1} meu="CORRI" /></CelularGrande>
            </g>
          </S_>}
          <S_>
            {kb > 0 && <Em x={1160} y={250}><g transform={`scale(${(0.55 + 0.45 * Math.min(kb, 1.1)) * 0.95}) rotate(-3)`}><BalaoDigita txt="CORRI" n={n} tam={110} a={a} enviado={env} /></g></Em>}
            <Impacto a={a} de={M.fimCorri} x={1160} y={250} r={270} n={14} />
            <Coracoes a={a} t0={M.fimCorri} x={1180} y={220} n={8} alt={260} s={0.55} />
            <SetaMao p0={[1330, 400]} p1={[1500, 800]} k={k01(a, M.aqui, M.aqui + 0.4)} curva={70} />
          </S_>
        </>
      );
    },
  },
];

// ================================================================================================ TEXTO DE APOIO
export const APOIO_2: Ap[] = [
  { t: M.pausa, txt: "PERA: *PAUSA RÁPIDA*" },
  { t: M.muita, txt: "MUITA GENTE *ME PEDIU*…" },
  { t: M.entao - 0.05, txt: "EU FIZ A *BÍBLIA INTEIRA*" },
  { t: M.de - 0.05, txt: "DE GÊNESIS A *APOCALIPSE*" },
  { t: M.explicada - 0.05, txt: "*EXPLICADA*, LIVRO POR LIVRO" },
  { t: T.P3, txt: "QUER? COMENTA *EU QUERO*" },
  { t: M.que - 0.05, txt: "QUE EU TE MANDO *O LINK*" },
  { t: T.P4, txt: "AGORA *VOLTA*…" },
  { t: M.porque - 0.05, txt: "A 2ª SALVOU *UM ESCRAVO*" },
  // item 2
  { t: T.I2a, txt: "2: *CORRE*" },
  { t: T.I2b, txt: "JOSÉ ERA *ESCRAVO* NO EGITO" },
  { t: M.eB - 0.05, txt: "A MULHER DO PATRÃO *INSISTIA*" },
  { t: M.todo - 0.05, txt: "*TODO* DIA" },
  { t: T.I2c, txt: "UM DIA ELA *AGARROU* A ROUPA" },
  { t: M.joseC - 0.05, txt: "JOSÉ *LARGOU A ROUPA*…" },
  { t: M.eC - 0.05, txt: "…E *FUGIU*" },
  { t: T.I2d, txt: "PAULO ESCREVEU: *FOGE*" },
  { t: M.nao1 - 0.05, txt: "NÃO É *DISCUTE*" },
  { t: M.nao2 - 0.05, txt: "NÃO É *NEGOCIA*" },
  { t: M.foge2 - 0.05, txt: "É *FOGE*" },
  { t: T.I2e, txt: "QUEM FICA PRA *CONVERSAR*…" },
  { t: M.ja - 0.05, txt: "…JÁ *PERDEU*" },
  // pedido
  { t: T.M1, txt: "JÁ CORREU E *VENCEU*?" },
  { t: M.escreve - 0.05, txt: "COMENTA: *CORRI*" },
];

/** o item 2 acende no rastreador no carimbo "CORRE" */
export const ACENDE2: number[] = [M.corre];
