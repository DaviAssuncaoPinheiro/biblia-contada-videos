// Planos do ep. 16 — bloco 3: item 4 "Deus não dá um fardo maior do que você pode carregar"
// (1Co 10:13; 2Co 1:8-9) e o final (Mt 11:28; manda; EU QUERO; segue).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE, Nota, XErrado } from "../../estilo/tintaPapel";
import { acao, amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { DISCIPULO, JESUS, Pt } from "../../estilo/personagens";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular, PAULO } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, pk, Placa, PopIn } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Cartao, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import {
  BalaoFala, BracoP, Carta, Casco, CelDirect, Fardo, layoutLinha, MaoP, MarcaTexto, Neve, OvCarga, Pena, PortaSaida,
  PsCarga, RoloVerso, Seg, Suor, Tarja, Veu, Vento,
} from "./elenco3";
import { DURACAO, fala, T, palavra as w } from "./tempos";

const M = {
  quarta: w("I4a", "quarta."), que: w("I4a", "que"), falou: w("I4a", "falou"), consolar: w("I4a", "consolar"), alguem: w("I4a", "alguém."),
  nao: w("I4b", "não"), da: w("I4b", "dá"), um: w("I4b", "um"), fardo: w("I4b", "fardo"), maior: w("I4b", "maior"), do: w("I4b", "do"), que4: w("I4b", "que"),
  voce: w("I4b", "você"), pode: w("I4b", "pode"), carregar: w("I4b", "carregar."),
  pessoas: w("I4c", "pessoas"), tiram: w("I4c", "tiram"), primeira: w("I4c", "Primeira"), corintios: w("I4c", "Coríntios"), dez: w("I4c", "dez,"), treze: w("I4c", "treze."),
  mas: w("I4c", "Mas"), tentacao: w("I4c", "tentação."), e: w("I4c", "E"), promete: w("I4c", "promete"), saida: w("I4c", "saída."),
  paulo: T.I4d, escreveu: w("I4d", "escreveu:"), fomos: w("I4d", "fomos"), sobrecarregados: w("I4d", "sobrecarregados"), acima: w("I4d", "acima"), forcas: w("I4d", "forças."),
  pra: w("I4d", "Pra"), confiassemos: w("I4d", "confiássemos"), nos: w("I4d", "nós,"), masD: w("I4d", "mas"), deusD: w("I4d", "Deus."),
  fardoE: w("I4e", "fardo"), maiorE: w("I4e", "maior"), voceE: w("I4e", "você."), ele: w("I4e", "Ele"), carregarE: w("I4e", "carregar"), sozinho: w("I4e", "sozinho."),
  nunca: w("F1", "nunca"), voceF: w("F1", "você"), aguenta: w("F1", "aguenta."), eleF: w("F1", "Ele"), disseF: w("F1", "disse:", 2),
  mim: w("J2", "mim,"), todos: w("J2", "todos"), cansados: w("J2", "cansados"), sobre: w("J2", "sobrecarregados,"), e2: w("J2", "e", 2), eu: w("J2", "eu"), darei: w("J2", "darei"), descanso: w("J2", "descanso."),
  video: w("F2", "vídeo"), carregando: w("F2", "carregando"), aguentaF: w("F2", "aguenta."), voceF2: w("F2", "Você"), sabe: w("F2", "sabe"),
  quero: w("F3", "quero?"), olha: w("F3", "Olha"), direct: w("F3", "direct."), segue: w("F3", "segue"), contada: w("F3", "Contada."),
};

const FRIO = "#7f9ab0";
const ease = Easing.out(Easing.cubic);

// ------------------------------------------------------------------ cena-base: a ovelha consolando a amiga (balão com a frase escondida)
const LINHAS_FRASE = ["DEUS NÃO DÁ UM FARDO", "MAIOR DO QUE VOCÊ", "PODE CARREGAR"];
const Consolo: React.FC<{ a: number; arranca: number }> = ({ a, arranca }) => {
  const resp = Math.sin(a * 2.2) * 3;
  return (
    <>
      <F n="ep8/lar" />
      <S_>
        <Brilho cx={1380} cy={340} rx={520} ry={380} cor="#ffe7b0" op={0.45} />
        {/* amiga (triste) e a ovelha com o casco no ombro dela */}
        <Ov a={a} k={3} x={770} y={950} s={1.6} ss={[1, 0.98 + resp * 0.002]} velha expr="triste" olho={[4, 12]} lagrima={ir(a, T.I4a, T.I4a + 1.6, 0, 1) % 1} maoE={[-60, -96]} maoD={[30, -100]} />
        <Ov a={a} x={1110} y={960} s={1.7} expr="doce" olho={[-14, 4]} maoE={[-134, -124 + resp]} maoD={[64, -150]} />
        <Em x={1430} y={300}>
          <BalaoFala w={680} h={220} cauda={[-255, 152]}>
            {LINHAS_FRASE.map((l, i) => <text key={i} x={0} y={-38 + i * 54} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={i === 0 ? COR.tinta : i === 2 ? COR.verm : COR.tinta}>{l}</text>)}
            <g transform="translate(0 16)"><Tarja w={600} h={170} arranca={arranca} /></g>
          </BalaoFala>
        </Em>
      </S_>
    </>
  );
};

// ------------------------------------------------------------------ 1 Coríntios 10:13 (pergaminho com marca-texto)
const fsV = 66, RX = 960, RY = 580, DY = 104;
const linhasVerso = (m1 = 0, m2 = 0, m3 = 0): Seg[][] => [
  [{ t: "“…FIEL É DEUS, QUE NÃO VOS DEIXARÁ" }],
  [{ t: "SER " }, { t: "TENTADOS", m: m1 }, { t: " ACIMA DO QUE PODEIS…" }],
  [{ t: "…COM A " }, { t: "TENTAÇÃO", m: m2 }, { t: "," }],
  [{ t: "PROVERÁ " }, { t: "LIVRAMENTO", m: m3, cor: "#9fd07a" }, { t: ".”" }],
];
/** ponta do marca-texto (coordenadas do quadro) no segmento j da linha i, avanço m */
const pontaMT = (i: number, j: number, m: number): Pt => {
  const pos = layoutLinha(linhasVerso()[i], fsV)[j];
  const h = 170 + 4 * DY;
  return [RX + pos[0] + pos[1] * m, RY - h / 2 + 200 + i * DY - 14];
};
const Verso: React.FC<{ a: number; mostra?: number; m1?: number; m2?: number; m3?: number; pena?: Pt | null; porta?: React.ReactNode }> = ({ mostra = 4, m1 = 0, m2 = 0, m3 = 0, pena, porta }) => (
  <>
    <F n="ep8/escrivaninha" />
    <S_>
      <Brilho cx={960} cy={560} rx={820} ry={520} cor="#fff1c4" op={0.35} />
      <Em x={RX} y={RY} rot={-0.8}><RoloVerso titulo="1 CORÍNTIOS 10:13" linhas={linhasVerso(m1, m2, m3)} w={1400} fs={fsV} dy={DY} mostra={mostra} porta={porta} /></Em>
      {pena && <Em x={pena[0]} y={pena[1]}><MarcaTexto cor={m3 > 0 ? "#9fd07a" : "#f5d742"} s={1.1} /></Em>}
    </S_>
  </>
);

// ------------------------------------------------------------------ Jesus tira o fardo (J2c): mão direita no nó, esquerda por baixo da borda
const JX = 640, JY = 940, JS = 2.3, OX = 1090, OY = 935, OS = 1.4;
/** pontos de pega (local da ovelha): [nó, borda de baixo à esquerda] para um levantamento (ergue, ergueX) */
const FW = 370, FH = 380;
const pegas = (ergue: number, ex: number): [Pt, Pt] => [[ex, -60 - ergue - 398 * (FH / 440)], [ex - 188 * (FW / 400), -60 - ergue - 112 * (FH / 440)]];
const ovParaJesus = ([x, y]: Pt): Pt => [(OX + x * OS - JX) / JS, (OY + y * OS - JY) / JS];

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 4 — O FARDO
  // 1 · "E a quarta. A que você falou pra consolar alguém." — a ovelha consola a amiga; a tarja preta do balão é arrancada
  {
    de: T.I4a - 0.12, virada: true,
    cam: (a) => camEntre(a, T.I4a, M.alguem + 0.4, [1.12, 1060, 600], [1.02, 1000, 560], ease),
    cena: (a) => <Consolo a={a} arranca={ir(a, M.alguem + 0.12, M.alguem + 0.62, 0, 1, Easing.in(Easing.quad))} />,
  },
  // 2 · "Deus não dá um fardo maior do que você pode carregar." — a frase revelada, grande, palavra por palavra
  {
    de: T.I4b - 0.15, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const L: [string, number, boolean][][] = [
        [["DEUS", T.I4b, false], ["NÃO", M.nao, false], ["DÁ", M.da, false], ["UM", M.um, false], ["FARDO", M.fardo, true]],
        [["MAIOR", M.maior, false], ["DO", M.do, false], ["QUE", M.que4, false], ["VOCÊ", M.voce, false]],
        [["PODE", M.pode, false], ["CARREGAR.", M.carregar, true]],
      ];
      const fs = 112;
      const [fx, fy] = arco(a, M.fardo - 0.2, M.fardo + 0.12, [1640, -200], [1630, 372], 60, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.fardo + 0.12], 0.25);
      return (
        <>
          <F n="ep8/lar" style={{ filter: "blur(6px) brightness(0.55)" }} />
          <S_>
            <Brilho cx={960} cy={560} rx={900} ry={520} cor="#fff1c4" op={0.3} />
            <g transform="translate(960 570) rotate(-1.5)">
              <path d="M-760 -230 L-640 -244 L-300 -226 L60 -250 L420 -230 L770 -246 L752 -40 L778 120 L760 236 L380 222 L0 250 L-400 228 L-770 240 L-756 60 L-776 -100 Z" transform="translate(14 16)" fill={COR.tinta} opacity={0.3} />
              <path d="M-760 -230 L-640 -244 L-300 -226 L60 -250 L420 -230 L770 -246 L752 -40 L778 120 L760 236 L380 222 L0 250 L-400 228 L-770 240 L-756 60 L-776 -100 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={8} strokeLinejoin="round" />
              <text x={-700} y={-110} fontFamily={FONTE.titulo} fontSize={200} fill={COR.verm} opacity={0.9}>“</text>
              <text x={640} y={250} fontFamily={FONTE.titulo} fontSize={200} fill={COR.verm} opacity={0.9}>”</text>
              {L.map((linha, i) => {
                const pos = layoutLinha(linha.map(([t], j) => ({ t: j < linha.length - 1 ? t + " " : t })), fs);
                const y = -100 + i * 134;
                return linha.map(([t, de, verm], j) => {
                  const k = pk(a, de - 0.06, 0.3);
                  if (k <= 0.001) return null;
                  const ww = pos[j][1] - (j < linha.length - 1 ? fs * 0.24 : 0);
                  const cx = pos[j][0] + ww / 2;
                  return (
                    <g key={`${i}${j}`} transform={`translate(${cx} ${y}) scale(${k})`}>
                      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={verm ? COR.verm : COR.tinta} textLength={ww} lengthAdjust="spacingAndGlyphs">{t}</text>
                    </g>
                  );
                });
              })}
              {a > M.carregar + 0.1 && <path d={`M-40 ${-100 + 2 * 134 + 22} Q120 ${-100 + 2 * 134 + 34} ${-40 + 560 * ir(a, M.carregar + 0.1, M.carregar + 0.4, 0, 1)} ${-100 + 2 * 134 + 20}`} stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" />}
            </g>
            {a > M.fardo - 0.2 && <Em x={fx} y={fy} rot={8}><g transform={`scale(${0.3 * sx} ${0.3 * sy})`}><Fardo id="fd2" /></g></Em>}
            <Impacto a={a} de={M.fardo + 0.12} x={1630} y={372} r={90} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.fardo + 0.12], 6, 0.25),
    hud: () => <H>{ET("TÁ NA BÍBLIA?", M.carregar + 0.35, 1460, 862, 56, 3, COR.verm)}</H>,
  },
  // 3 · "As pessoas tiram isso de Primeira Coríntios dez, treze." — o pergaminho se abre
  {
    de: T.I4c - 0.12, cam: (a) => camEntre(a, T.I4c, M.treze + 0.5, [1.1, 960, 600], [1.0, 960, 560], ease),
    cena: (a) => <Verso a={a} mostra={ir(a, M.pessoas, M.treze + 0.2, 0, 4.2)} />,
    hud: () => <H><Carimbo texto="1CO 10:13" de={q(M.dez)} /></H>,
  },
  // 4 · "Mas lá fala de tentação. E promete…" — marca-texto em TENTADOS / TENTAÇÃO, depois em LIVRAMENTO
  {
    de: M.mas - 0.15,
    cam: (a) => a < M.e - 0.15
      ? camEntre(a, M.mas - 0.15, M.tentacao, [1.0, 960, 560], [1.42, 900, 640], ease)
      : camEntre(a, M.e - 0.15, M.promete + 0.1, [1.42, 900, 640], [1.42, 960, 770], ease),
    cena: (a) => {
      const m1 = ir(a, M.tentacao - 0.12, M.tentacao + 0.28, 0, 1, Easing.linear);
      const m2 = ir(a, M.tentacao + 0.38, M.tentacao + 0.72, 0, 1, Easing.linear);
      const m3 = ir(a, M.promete, M.promete + 0.45, 0, 1, Easing.linear);
      let pena: Pt | null = null;
      if (a < M.tentacao - 0.12) pena = arco(a, M.mas - 0.15, M.tentacao - 0.12, [1500, 1000], pontaMT(1, 1, 0), 80, ease).slice(0, 2) as Pt;
      else if (a < M.tentacao + 0.33) pena = pontaMT(1, 1, m1);
      else if (a < M.tentacao + 0.72) pena = m2 > 0 ? pontaMT(2, 1, m2) : arco(a, M.tentacao + 0.28, M.tentacao + 0.38, pontaMT(1, 1, 1), pontaMT(2, 1, 0), 30).slice(0, 2) as Pt;
      else if (a < M.promete) pena = arco(a, M.e - 0.1, M.promete, pontaMT(2, 1, 1), pontaMT(3, 1, 0), 40, ease).slice(0, 2) as Pt;
      else pena = pontaMT(3, 1, m3);
      return <Verso a={a} m1={m1} m2={m2} m3={m3} pena={pena} />;
    },
  },
  // 5 · "…uma saída." — a porta abre e a luz entra na cela
  {
    de: M.saida - 0.12, cam: (a) => camEntre(a, M.saida - 0.12, M.saida + 1.0, [1.0, 960, 560], [1.08, 1060, 580], ease),
    cena: (a) => {
      const abre = ir(a, M.saida, M.saida + 0.4, 0, 1, ease);
      return (
        <>
          <F n="ep8/prisao" style={{ filter: `brightness(${0.55 + 0.35 * abre})` }} />
          <S_>
            <Em x={1150} y={860}><PortaSaida a={a} abre={abre} /></Em>
            <Em x={1150} y={232} rot={-3}><Placa texto="SAÍDA" tam={58} cor={COR.verm} /></Em>
            <path d="M1110 196 L1150 150 L1190 196" stroke={COR.tinta} strokeWidth={4} fill="none" />
            <Ov a={a} x={600} y={1010} s={1.3} expr={abre > 0.3 ? "feliz" : "surpresa"} olho={[18, -6]} maoE={[-80, -70]} maoD={abre > 0.4 ? [100, -170] : [84, -76]} />
            {abre > 0.4 && <Brilho cx={640} cy={760} rx={260} ry={300} cor="#fff1c4" op={0.5 * abre} />}
            <Brilhos a={a} pts={abre > 0.5 ? [[1000, 420, 20], [1310, 380, 24], [1330, 640, 18]] : []} />
          </S_>
        </>
      );
    },
  },
  // 6 · "Paulo escreveu:" — Paulo escrevendo a carta aos coríntios
  {
    de: T.I4d - 0.1, cam: push(1.12, 1.2, 860, 620),
    cena: (a) => {
      const esc = ir(a, M.escreveu, M.fomos, 0.1, 1);
      const mE: Pt = [-74, -118];
      const mD: Pt = [14 + 46 * (0.5 + 0.5 * Math.sin(a * 9)), -150 + 50 * esc + 4 * Math.sin(a * 23)];
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Brilho cx={1220} cy={520} rx={560} ry={440} cor="#ffd88a" op={0.5} />
            <Em x={760} y={1110} s={1.75}>
              {/* a carta na mão esquerda (mão por cima da borda); a manga direita é redesenhada por cima da carta */}
              <Ps id="pa6" a={a} x={0} y={0} {...PAULO} expr={a > M.escreveu ? "calmo" : "fala"} boca={a < M.escreveu ? 0.3 : undefined} olho={[8, 14]} maoE={mE} maoD={mD} />
              <g transform={`translate(${mE[0]} ${mE[1]})`}><Carta escreve={esc} pele={COR.pele} /></g>
              <BracoP de={[42, -232]} ate={mD} cor={PAULO.tunica as string} />
              <g transform={`translate(${mD[0]} ${mD[1]})`}><Pena rot={28} s={0.42} /><MaoP /></g>
            </Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PAULO", M.paulo, 1400, 420, 76, 3)}<Nota x={1240} y={560} grande="aos coríntios" pequena="2ª carta" de={q(M.escreveu)} rot={-3} cor={COR.tinta} /></H>,
  },
  // 7 · "fomos sobrecarregados acima das nossas forças." — Paulo vergado sob o fardo, no frio
  {
    de: M.fomos - 0.15, cam: (a) => camEntre(a, M.fomos - 0.15, M.forcas + 0.4, [1.0, 960, 540], [1.08, 960, 560]),
    cena: (a) => {
      const cresce = 1 + 0.12 * mola(a, M.acima, { damping: 9, stiffness: 180 });
      const [sx, sy] = amassa(a, [M.sobrecarregados + 0.1, M.acima + 0.05], 0.12);
      const curva = 0.95 + 0.012 * Math.sin(a * 2.4) - 0.02 * (cresce - 1) * 5;
      return (
        <>
          <F n="ep6/vale" />
          <S_>
            <Veu cor={FRIO} op={0.3} />
            <Vento a={a} n={5} y0={260} y1={760} />
            <PsCarga id="pa7" a={a} x={780} y={950} s={1.65} ss={[sx * (2 - curva), sy * curva]} rot={3} fw={360 * cresce} fh={300 * cresce} frio {...PAULO} expr="triste" olho={[6, 10]} />
            <Em x={850} y={400}><Suor a={a} /></Em>
            <Neve a={a} n={45} op={0.75} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.acima + 0.05], 8, 0.3),
    hud: () => <H>{ET("ACIMA DAS NOSSAS FORÇAS", M.acima, 1440, 470, 58, -3, COR.verm)}<Carimbo texto="2CO 1:8" de={q(M.fomos)} /></H>,
  },
  // 8 · "Pra que não confiássemos em nós, mas em Deus." — EM NÓS (X) / EM DEUS (luz)
  {
    de: M.pra - 0.15, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const luz = k01(a, M.deusD - 0.1, M.deusD + 0.6);
      const praDeus = a > M.masD - 0.1;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            {luz > 0 && <Gloria a={a} x={1450} y={520} r={240 * (0.5 + 0.5 * luz)} pulso={luz} />}
            <PopIn a={a} t={M.pra + 0.05} x={470} y={520} rot={-5}><Cartao txt="EM NÓS" w={400} /></PopIn>
            <PopIn a={a} t={M.masD} x={1450} y={520} rot={4}><Cartao txt="EM DEUS" w={420} cor={luz > 0.3 ? "#fff3c4" : COR.papelClaro} /></PopIn>
            <Ps id="pa8" a={a} x={960} y={1120} s={1.55} {...PAULO} expr={praDeus ? "sorriso" : "calmo"} olho={praDeus ? [16, -12] : [-16, -8]}
              maoE={[-70, -120]} maoD={a > M.deusD ? [150, -300] : [70, -120]} />
            <Brilhos a={a} pts={luz > 0.5 ? [[1260, 380, 22], [1640, 420, 26], [1450, 300, 30]] : []} />
          </S_>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><XErrado cx={470} cy={520} tam={230} de={q(M.nos + 0.05)} /></svg>
        </>
      );
    },
    hud: () => <H><Carimbo texto="2CO 1:9" de={q(M.pra)} /></H>,
  },
  // 9 · "Às vezes o fardo é maior que você." — a ovelha curvada sob a trouxa enorme, no frio
  {
    de: T.I4e - 0.1, cam: (a) => camEntre(a, T.I4e - 0.1, M.voceE + 0.4, [1.0, 960, 540], [1.1, 1080, 520]),
    cena: (a) => {
      const resp = Math.sin(a * 2.6);
      const [sx, sy] = amassa(a, [M.maiorE + 0.05], 0.14);
      const cresce = 1 + 0.08 * mola(a, M.maiorE, { damping: 9, stiffness: 200 });
      return (
        <>
          <F n="ep6/vale" style={{ filter: "brightness(0.9) saturate(0.6)" }} />
          <S_>
            <Veu cor={FRIO} op={0.42} />
            <Vento a={a} n={6} y0={220} y1={820} />
            <OvCarga a={a} fid="fd9" x={1180} y={905} s={1.4} rot={3} ss={[sx * (1.05 + 0.01 * resp), sy * (0.93 - 0.01 * resp)]} fw={400 * cresce} fh={440 * cresce} frio tilt={-4}
              expr="triste" olho={[0, 10]} suor lagrima={ir(a, M.maiorE, M.voceE + 0.6, 0, 1)} />
            <Neve a={a} n={70} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.maiorE + 0.05], 6, 0.25),
  },
  // 10 · "Ele não é pra você carregar sozinho." — close; no "sozinho" uma mão chega e segura a borda do fardo; luz quente entra
  {
    de: M.ele - 0.15, cam: (a) => camEntre(a, M.ele - 0.15, M.sozinho + 0.8, [1.3, 1110, 600], [1.22, 1030, 590]),
    cena: (a) => {
      const chega = ir(a, M.sozinho - 0.1, M.sozinho + 0.2, 0, 1, ease);
      const ergue = 24 * mola(a, M.sozinho + 0.15, { damping: 10, stiffness: 160 });
      const quente = k01(a, M.sozinho - 0.3, M.sozinho + 0.7);
      const borda: Pt = [1180 - 222 * 1.4 + 22, 905 + (-60 - ergue - 248) * 1.4];
      const jx = ir(a, M.sozinho - 0.5, M.sozinho + 0.1, 120, 520, ease), jy = 1150, js = 1.9;
      const alvo: Pt = [(borda[0] - jx) / js, (borda[1] - jy) / js];
      const mao: Pt = [70 + (alvo[0] - 70) * chega, -110 + (alvo[1] + 110) * chega];
      return (
        <>
          <F n="ep6/vale" style={{ filter: `brightness(${0.9 + 0.1 * quente}) saturate(${0.6 + 0.3 * quente})` }} />
          <S_>
            <Veu cor={FRIO} op={0.42 * (1 - 0.5 * quente)} />
            {quente > 0 && <Brilho cx={300} cy={760} rx={760 * (0.4 + quente)} ry={700} cor="#ffe2a0" op={0.8 * quente} />}
            <Vento a={a} n={4} y0={240} y1={700} />
            <OvCarga a={a} fid="fd10" x={1180} y={905} s={1.4} rot={3 * (1 - quente)} ss={[1.05 - 0.03 * quente, 0.93 + 0.04 * quente]} fw={432} fh={475} frio tilt={-4 * (1 - quente)} ergue={ergue}
              expr={a > M.sozinho + 0.25 ? "surpresa" : "chora"} olho={a > M.sozinho ? [-18, -4] : [0, 12]} lagrima={ir(a, M.ele, M.sozinho, 0.2, 1)} />
            {quente > 0 && <Brilho cx={jx} cy={760} rx={420} ry={520} cor="#fff1c4" op={0.8 * quente} />}
            {a > M.sozinho - 0.5 && <Ps id="js10" a={a} x={jx} y={jy} s={js} {...JESUS} expr="sorriso" olho={[16, 6]} maoE={[-70, -110]} maoD={mao} />}
            <Brilhos a={a} pts={quente > 0.5 ? [[760, 420, 20], [900, 700, 16], [700, 560, 22]] : []} />
            <Neve a={a} n={50} op={0.8 * (1 - 0.6 * quente)} />
          </S_>
        </>
      );
    },
  },
  // ================================================================ FINAL
  // 11 · "Jesus nunca disse: você aguenta. Ele disse:" — o bilhete "VOCÊ AGUENTA" leva X; a câmera vai até Jesus
  {
    de: T.F1 - 0.12, virada: true,
    cam: (a) => camEntre(a, M.eleF - 0.1, M.disseF + 0.6, [1.0, 960, 540], [1.25, 700, 480], ease),
    cena: (a) => {
      const cai = ir(a, M.eleF - 0.1, M.eleF + 0.5, 0, 1, Easing.in(Easing.quad));
      const abre = ir(a, M.eleF, M.disseF + 0.4, 0, 1, ease);
      return (
        <>
          <F n="ep9/campoGloria" />
          <S_>
            <Brilho cx={640} cy={460} rx={560} ry={520} cor="#fff1c4" op={0.55} />
            <Ps id="js11" a={a} x={640} y={960} s={1.75} {...JESUS} expr={a > M.eleF ? "sorriso" : "calmo"} olho={a > M.eleF ? [2, 0] : [14, -4]}
              maoE={[-70 - 60 * abre, -110 - 40 * abre]} maoD={[70 + 60 * abre, -110 - 40 * abre]} />
            {cai < 1 && (
              <PopIn a={a} t={M.voceF - 0.08} x={1300} y={420 + 700 * cai * cai} rot={3 + 30 * cai}>
                <g opacity={1 - cai}>
                  <path d="M-380 -110 L380 -122 L392 104 L-372 116 Z" transform="translate(12 14)" fill={COR.tinta} opacity={0.25} />
                  <path d="M-380 -110 L380 -122 L392 104 L-372 116 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={8} strokeLinejoin="round" />
                  <text x={0} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill={COR.tinta}>“VOCÊ AGUENTA.”</text>
                </g>
              </PopIn>
            )}
          </S_>
          {cai < 0.05 && <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><XErrado cx={1300} cy={420} tam={300} de={q(M.aguenta + 0.12)} /></svg>}
        </>
      );
    },
    tremor: (a) => tremor(a, [M.aguenta + 0.2], 8, 0.3),
  },
  // 12 · voz de Jesus: "Venham a mim," — close; uma mão no peito, a outra se estende pra você
  {
    de: T.J2 - 0.1, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => {
      const abre = acao(a, T.J2 + 0.15, 0, 1, { prep: 0.2, dur: 0.25, recuo: 0.1, sobra: 0.06, assenta: 0.5 });
      return (
        <>
          <F n="ep9/campoGloria" style={{ filter: "blur(2px)" }} />
          <S_>
            <Brilho cx={960} cy={440} rx={700} ry={560} cor="#fff1c4" op={0.7} />
            <g transform={`rotate(${a * 4} 960 400)`}><Raios cx={960} cy={400} r0={200} r1={1100} n={36} op={0.3} achata={1} /></g>
            <Ps id="js12" a={a} x={960} y={1260} s={2.45} {...JESUS} expr="fala" boca={fala("J2", a)} olho={[4, 2]}
              maoE={[-30, -170]} maoD={[80 + 110 * abre, -120 - 120 * abre]} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="MT 11:28" de={q(T.J2 + 0.1)} /></H>,
  },
  // 13 · "todos os que estão cansados e sobrecarregados," — Jesus na luz estende a mão; a ovelha vem do frio, vergada
  {
    de: M.todos - 0.15, cam: (a) => camEntre(a, M.todos - 0.15, M.e2, [1.0, 960, 540], [1.06, 1000, 520]),
    cena: (a) => {
      const anda = ir(a, M.todos - 0.15, M.cansados + 0.6, 0, 1, Easing.out(Easing.quad));
      const bob = anda < 1 ? Math.abs(Math.sin(a * 7)) * 10 : 0;
      const [sx, sy] = amassa(a, [M.sobre + 0.15], 0.16);
      const longe = k01(a, M.todos, M.todos + 0.5);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Veu cor={FRIO} op={0.55} x0={760} x1={1500} id="veu13" />
            <Brilho cx={470} cy={520} rx={560} ry={560} cor="#ffe7a8" op={0.75} />
            <g transform={`rotate(${a * 5} 470 380)`}><Raios cx={470} cy={380} r0={120} r1={700} n={26} op={0.22} achata={1} /></g>
            {/* outros cansados, ao longe */}
            <g opacity={0.75 * longe}>
              <PsCarga id="lg1" a={a} k={1} x={1640} y={720} s={0.42} frio {...DISCIPULO(1)} expr="triste" />
              <PsCarga id="lg2" a={a} k={2} x={1790} y={732} s={0.46} frio {...DISCIPULO(2)} expr="triste" />
            </g>
            <Ps id="js13" a={a} x={470} y={930} s={1.6} {...JESUS} expr="fala" boca={fala("J2", a)} olho={[16, 4]} maoE={[-80, -140]} maoD={[180, -200]} />
            <OvCarga a={a} fid="fd13" x={1520 - 190 * anda} y={925 - bob} s={1.28} rot={4 + (a > M.sobre ? 3 : 0)} ss={[sx * 1.04, sy * 0.94]} frio tilt={-4}
              expr={a > M.sobre ? "chora" : "triste"} olho={[-18, -6]} lagrima={ir(a, M.sobre, M.sobre + 1, 0, 1)} />
          </S_>
        </>
      );
    },
  },
  // 14 · "e eu lhes darei descanso." — Jesus, ao lado, pega o fardo pelo nó e por baixo e tira das costas da ovelha; luz dourada
  {
    de: M.e2 - 0.15, cam: (a) => camEntre(a, M.e2 - 0.15, M.descanso + 0.6, [1.08, 960, 500], [1.0, 960, 540], ease),
    cena: (a) => {
      const ergue = Math.max(0, acao(a, M.darei, 0, 125, { prep: 0.25, dur: 0.28, recuo: 0.1, sobra: 0.1, assenta: 0.45 }));
      const ex = -ir(a, M.darei, M.descanso + 0.2, 0, 95);
      const solta = a > M.darei + 0.04;
      const [pN, pB] = pegas(ergue, ex);
      const mD = ovParaJesus(pN), mE = ovParaJesus(pB);
      const k = mola(a, M.darei + 0.05, { damping: 7, stiffness: 190 });
      const sy = solta ? 0.93 + 0.07 * k : 0.93, sx = 1 / Math.sqrt(sy);
      const luz = k01(a, M.darei, M.descanso + 0.5);
      const descansa = a > M.descanso;
      const r = JS / OS;
      return (
        <>
          <F n="ep9/campoGloria" style={{ filter: `brightness(${1 + 0.08 * luz})` }} />
          <S_>
            <Brilho cx={JX} cy={260} rx={600 + 400 * luz} ry={560 + 300 * luz} cor="#fff1c4" op={0.6 + 0.3 * luz} />
            <g transform={`rotate(${a * 6} ${JX} 200)`}><Raios cx={JX} cy={200} r0={170} r1={1300} n={40} op={0.25 + 0.25 * luz} achata={1} /></g>
            <Ps id="js14" a={a} x={JX} y={JY} s={JS} {...JESUS} expr={a > M.descanso + 0.5 ? "sorriso" : "fala"} boca={a < M.descanso + 0.5 ? fala("J2", a) : undefined} olho={[12, 10]} maoE={mE} maoD={mD} />
            <OvCarga a={a} fid="fd14" x={OX} y={OY} s={OS} ss={[sx, sy]} rot={solta ? 0 : 3} fw={FW} fh={FH} ergue={ergue} ergueX={ex} alcas={!solta}
              entre={<>{[pN, pB].map((p, i) => <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${r})`}><MaoP /></g>)}</>}
              expr={descansa ? "doce" : solta ? "surpresa" : "triste"} piscar={descansa} olho={[-12, -16]}
              maoE={descansa ? [-92, -60] : [-96, -120]} maoD={descansa ? [92, -60] : [96, -120]} lagrima={solta ? 0 : 1} />
            {descansa && <Brilho cx={OX} cy={760} rx={300} ry={300} cor="#fff1c4" op={0.6 * k01(a, M.descanso, M.descanso + 0.5)} />}
            <Brilhos a={a} pts={luz > 0.4 ? [[1380, 480, 26], [1300, 760, 20], [1450, 820, 18], [1240, 300, 24]] : []} />
          </S_>
        </>
      );
    },
  },
  // 15 · "Manda esse vídeo pra quem tá carregando mais do que aguenta." — a ovelha manda; o aviãozinho voa até a amiga com o fardo
  {
    de: T.F2 - 0.12, virada: true, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const sai = M.video, chega = M.aguentaF + 0.1;
      const traj = (t: number): Pt => arco(t, sai, chega, [600, 500], [1420, 470], 220, Easing.inOut(Easing.cubic)).slice(0, 2) as Pt;
      const [px, py] = traj(a);
      const toca = a > T.F2 && a < sai + 0.2;
      return (
        <>
          <F n="ep8/amanhecer" />
          <S_>
            <OvCarga a={a} k={3} fid="fd15" x={1470} y={925} s={1.25} fw={330} fh={360} velha tilt={-5} expr={a > chega ? "surpresa" : "triste"} olho={a > chega ? [-14, -14] : [0, 12]} rot={3} ss={[1.03, 0.95]} />
            <Ov a={a} x={520} y={930} s={1.5} expr={a > sai ? "feliz" : "doce"} olho={[16, -8]} maoE={toca ? [24, -128] : [-84, -78]} maoD={[64, -118]}
              objD={<g><g transform="translate(4 -58) scale(0.55)"><Celular><rect x={-40} y={-60} width={80} height={36} rx={10} fill={COR.verm} opacity={0.9} /></Celular></g><Casco /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={traj} larg={26} />}
            {a > sai && a < chega + 0.05 && <Em x={px} y={py} rot={-8} s={0.75}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1450} y={490} r={100} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA ELE(A)", T.F2, 960, 200, 72, -3, COR.verm)}</H>,
  },
  // 16 · "Você sabe quem é." — a amiga recebe; olha pra cima, a luz chega nela
  {
    de: M.voceF2 - 0.15, cam: push(1.08, 1.0, 1000, 560),
    cena: (a) => {
      const luz = k01(a, M.voceF2, M.sabe + 0.6);
      return (
        <>
          <F n="ep8/amanhecer" style={{ filter: "blur(2px)" }} />
          <S_>
            <Brilho cx={980} cy={520} rx={520 + 260 * luz} ry={480} cor="#fff1c4" op={0.4 + 0.4 * luz} />
            <OvCarga a={a} k={3} fid="fd16" x={1000} y={930} s={1.8} fw={330} fh={360} velha tilt={-5} ss={[1.02, 0.97]}
              expr={a > M.sabe ? "doce" : "surpresa"} olho={[0, -6]} lagrima={ir(a, M.voceF2, M.sabe + 0.8, 0.1, 1)}
              objD={<g><g transform="translate(-4 40) scale(0.42) rotate(-6)"><Celular><g transform="translate(0 -20) scale(0.45)"><Aviao /></g></Celular></g><Casco /></g>} />
            <Brilhos a={a} pts={luz > 0.4 ? [[760, 500, 22], [1260, 440, 24], [1220, 680, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VOCÊ SABE QUEM É", M.voceF2, 960, 200, 70, 2)}</H>,
  },
  // 17 · "Comentou eu quero? Olha o seu direct. E segue o Bíblia Contada." — balão EU QUERO, o direct chegando, o site; fica até o fim
  {
    de: T.F3 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const kc = mola(a, M.olha - 0.1, { damping: 11, stiffness: 200 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      const bx = 960 - 300 * ir(a, M.olha - 0.1, M.olha + 0.3, 0, 1, ease);
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && a < M.segue && <Em x={bx} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.85}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.olha - 0.1 && a < M.segue && <Em x={1330} y={520} rot={5} s={0.95 * kc}><CelDirect k={k01(a, M.direct - 0.15, M.direct + 0.25)} /></Em>}
          </S_>
          <S_ tinta={false}>
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${2 - livro})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1660} y={1070} s={1.35} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-150, -280] : [-80, -150]} maoD={a > M.segue ? [140, -300 + Math.sin(a * 10) * 30] : [80, -150]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={340} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 12, 0.3),
    hud: (a) => <H>{a < M.segue && ET("OLHA O SEU DIRECT", M.direct - 0.2, 1380, 150, 60, 3)}</H>,
  },
];

export const APOIO_3: Ap[] = [
  { t: T.I4a, txt: "4: A QUE VOCÊ *JÁ FALOU*" },
  { t: M.que - 0.1, txt: "PRA *CONSOLAR* ALGUÉM" },
  { t: T.I4b, txt: "“DEUS NÃO DÁ UM *FARDO*…”" },
  { t: M.maior - 0.1, txt: "“…MAIOR DO QUE VOCÊ *PODE CARREGAR*”" },
  { t: T.I4c, txt: "TIRAM DE *1 CORÍNTIOS 10:13*" },
  { t: M.mas - 0.1, txt: "MAS LÁ FALA DE *TENTAÇÃO*" },
  { t: M.e - 0.1, txt: "E PROMETE UMA *SAÍDA*" },
  { t: T.I4d, txt: "*PAULO* ESCREVEU:" },
  { t: M.fomos - 0.1, txt: "FOMOS *SOBRECARREGADOS*…" },
  { t: M.acima - 0.1, txt: "…ACIMA DAS *NOSSAS FORÇAS*" },
  { t: M.pra - 0.1, txt: "PRA NÃO CONFIAR *EM NÓS*…" },
  { t: M.masD - 0.1, txt: "…MAS *EM DEUS*" },
  { t: T.I4e, txt: "ÀS VEZES O FARDO *É MAIOR* QUE VOCÊ" },
  { t: M.ele - 0.1, txt: "NÃO É PRA CARREGAR *SOZINHO*" },
  { t: T.F1, txt: "JESUS NUNCA DISSE: *VOCÊ AGUENTA*" },
  { t: M.eleF - 0.1, txt: "ELE DISSE:" },
  { t: T.J2, txt: "“*VENHAM A MIM*…”" },
  { t: M.todos - 0.1, txt: "“…OS *CANSADOS* E SOBRECARREGADOS…”" },
  { t: M.e2 - 0.1, txt: "“…EU LHES DAREI *DESCANSO*”" },
  { t: T.F2, txt: "*MANDA* PRA QUEM TÁ CARREGANDO DEMAIS" },
  { t: M.voceF2 - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F3, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: M.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
];

/** o item 4 acende no "sozinho." */
export const ACENDE3: number[] = [M.sozinho];
