// Planos do ep. 16 — item 2 "Deus precisava de mais um anjo" (Mt 22:30; 1Ts 4:16-17)
// e item 3 "Aqui se faz, aqui se paga" (Gl 6:7; Sl 103:10; Is 53:5).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { Ovelha } from "../../estilo/personagens";
import { JESUS } from "../../estilo/personagens";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Nuvem, Raios } from "../../estilo/pecas";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Asas, Livro, PAULO, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01 } from "../07-juizo-final/fx";
import { Relogio } from "../13-quando-deus-nao-responde/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import {
  Abraco, alturaConta, ANJO_P, Arranjo, AsinhasOv, AureolaOv, Boleto, Caixao, Cacos, Cavalete, Conta, CoroaFlores, Feixe, GENTE, Jarra,
  Lapide, LUTO, OvBracos, Pena, Prego, Retrato, SADUCEU, Semente, TIA, Trigo, Vela,
} from "./elenco2";
import { fala, T, palavra as w } from "./tempos";

const M = {
  dois: T.I2a, deus: w("I2a", "Deus"), anjoA: w("I2a", "anjo."),
  todo: T.I2b, velorio: w("I2b", "velório"), alguem: w("I2b", "alguém"), isso: w("I2b", "isso."),
  mas: w("I2b", "Mas"), biblia: w("I2b", "Bíblia,"), gente: w("I2b", "gente"), naoB: w("I2b", "não"), vira: w("I2b", "vira"), anjoB: w("I2b", "anjo."),
  anjoC: T.I2c, outra: w("I2c", "outra"), criacao: w("I2c", "criação."), jesus: w("I2c", "Jesus"), ressur: w("I2c", "ressurreição,"),
  seremos: w("I2c", "seremos"), como: w("I2c", "como"), anjos: w("I2c", "anjos."), como2: w("I2c", "como", 2), naoC: w("I2c", "Não"), anjoC2: w("I2c", "anjo", 2),
  paulo: T.I2d, escreveu: w("I2d", "escreveu:"), os: w("I2d", "os"), mortos: w("I2d", "mortos"), ressus: w("I2d", "ressuscitam,"), e: w("I2d", "e"),
  nos: w("I2d", "nós"), levados: w("I2d", "levados"), juntamente: w("I2d", "juntamente"), eles: w("I2d", "eles."),
  quem: T.I2e, naoE: w("I2e", "não"), virou: w("I2e", "virou"), anjoE: w("I2e", "anjo."), voce: w("I2e", "Você"), reencontrar: w("I2e", "reencontrar"), pessoa: w("I2e", "pessoa."),
};
const N = {
  tres: T.I3a, aqui: w("I3a", "aqui"), faz: w("I3a", "faz,"), aqui2: w("I3a", "aqui", 2), paga: w("I3a", "paga."),
  voce: T.I3b, erra: w("I3b", "erra,"), esperando: w("I3b", "esperando"), conta: w("I3b", "conta"), chegar: w("I3b", "chegar."),
  biblia: w("I3c", "Bíblia"), sim: w("I3c", "sim"), colher: w("I3c", "colher"), planta: w("I3c", "planta."), mas: w("I3c", "Mas"), contaC: w("I3c", "conta"), pecado: w("I3c", "pecado?"),
  ele: w("I3c", "Ele"), nao: w("I3c", "não"), trata: w("I3c", "trata"), pecados: w("I3c", "pecados."),
  porque: T.I3d, alguem: w("I3d", "alguém"), pagou: w("I3d", "pagou."), o: w("I3d", "O"), castigo: w("I3d", "castigo"), paz: w("I3d", "paz"), estava: w("I3d", "estava"), sobre: w("I3d", "sobre"),
  aquiE: T.I3e, fazE: w("I3e", "faz…"), cruz: w("I3e", "cruz"), pagouE: w("I3e", "pagou."),
};

const CHAO = 1065;
type P2 = [number, number];
/** mão (coord. local do personagem) que alcança um ponto da tela */
const loc = (x: number, y: number, s: number, P: P2): P2 => [(P[0] - x) / s, (P[1] - y) / s];

// ------------------------------------------------------------------ velório (cenário compartilhado)
const Velorio: React.FC<{ a: number; retrato?: React.ReactNode }> = ({ a, retrato }) => (
  <>
    <F n="ep6/quarto" style={{ filter: "brightness(0.7) saturate(0.5)" }} />
    <S_>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#28283a" opacity={0.22} />
      <Em x={790} y={330}><Cavalete h={560} /></Em>
      <Em x={790} y={505}>{retrato ?? <Retrato a={a} w={220} h={270} id="rv1" />}</Em>
      <Em x={790} y={905}><Caixao w={600} /></Em>
      <Em x={790} y={770}><CoroaFlores r={92} /></Em>
      <Em x={470} y={960} s={1.05}><Vela a={a} /></Em>
      <Em x={1110} y={960} s={1.05}><Vela a={a + 0.37} /></Em>
      <Em x={330} y={1000} s={0.9}><Arranjo /></Em>
      <Ps id="lt1" a={a} k={2} x={150} y={1010} s={1.25} {...LUTO(0)} expr="olhos-fechados" maoE={[-14, -196]} maoD={[14, -196]} />
    </S_>
  </>
);

// ------------------------------------------------------------------ cartão "pessoa → anjo"
const cartaoVira = (a: number) => {
  const xk = a > M.naoB;
  return (
    <g>
      <path d="M-500 -230 L500 -238 L506 230 L-496 236 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
      <Em x={-300} y={190} s={1.15}><Ovelha id="cvA" velha expr="feliz" maoE={[-70, -60]} maoD={[70, -60]} /></Em>
      <Em x={300} y={190} s={1.15}><AsinhasOv /><Ovelha id="cvB" velha expr="feliz" maoE={[-70, -60]} maoD={[70, -60]} /><AureolaOv /></Em>
      <g stroke={COR.tinta} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-130 -10 L120 -10" strokeWidth={14} /><path d="M80 -44 L124 -10 L80 24" strokeWidth={14} />
      </g>
      <text x={-10} y={-50} textAnchor="middle" fontFamily={FONTE.mao} fontSize={54} fill={COR.tinta}>vira</text>
      {xk && <g opacity={0.12}><rect x={-160} y={-230} width={660} height={460} fill={COR.verm} /></g>}
    </g>
  );
};

// ------------------------------------------------------------------ citação Mt 22:30
const Q = { cx: 960, y1: 610, y2: 770, tam: 132 };
const COMO_X = 1213, COMO_W = 300;
const cenaCitacao = (a: number) => {
  const hl = ir(a, M.como - 0.05, M.como + 0.3, 0, 1);
  const circ = ir(a, M.como2 - 0.02, M.como2 + 0.35, 0, 1, (x) => x);
  const L = 1100;
  return (
    <>
      <F n="ep8/ceuAberto" style={{ filter: "saturate(0.8)" }} />
      <S_>
        <path d="M400 360 L1520 350 L1528 860 L394 868 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
        <text x={960} y={450} textAnchor="middle" fontFamily={FONTE.mao} fontSize={58} fill={COR.tinta} opacity={0.8}>“Na ressurreição…</text>
        {hl > 0 && <path d={`M${COMO_X - COMO_W / 2} ${Q.y1 - 96} L${COMO_X - COMO_W / 2 + COMO_W * hl} ${Q.y1 - 100} L${COMO_X - COMO_W / 2 + COMO_W * hl + 6} ${Q.y1 + 20} L${COMO_X - COMO_W / 2} ${Q.y1 + 24} Z`} fill="#f4d34e" opacity={0.85} />}
        <text x={805} y={Q.y1} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Q.tam} fill={COR.tinta}>SEREMOS</text>
        <text x={COMO_X} y={Q.y1} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Q.tam} fill={hl > 0.5 ? COR.verm : COR.tinta}>COMO</text>
        <text x={960} y={Q.y2} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Q.tam} fill={COR.tinta}>OS ANJOS”</text>
        {circ > 0 && <ellipse cx={COMO_X} cy={Q.y1 - 42} rx={178} ry={96} fill="none" stroke={COR.verm} strokeWidth={14} strokeDasharray={L} strokeDashoffset={L * (1 - circ)} transform={`rotate(-4 ${COMO_X} ${Q.y1 - 42})`} strokeLinecap="round" />}
        <Ov a={a} x={220} y={CHAO} s={1.2} expr={a > M.como2 ? "surpresa" : "feliz"} olho={[18, -16]} maoE={[-70, -90]} maoD={[80, -150]} />
      </S_>
    </>
  );
};

// ------------------------------------------------------------------ figuras de mãos dadas
type Fig = { t: "p" | "o"; x: number; y: number; s: number };
const ombro = (f: Fig, l: number): P2 => (f.t === "p" ? [f.x + l * 42 * f.s, f.y - 232 * f.s] : [f.x + l * 50 * f.s, f.y - 126 * f.s]);
const encontro = (A: Fig, B: Fig): P2 => { const p = ombro(A, 1), r = ombro(B, -1); return [(p[0] + r[0]) / 2, Math.max(p[1], r[1]) + 60]; };

// ------------------------------------------------------------------ a conta (item 3)
const cenaConta = (a: number, n: number, titulo: string, total: number, penaOn: boolean) => {
  const h = alturaConta(Math.min(n, 8), total);
  const ln = Math.min(7.99, Math.max(0, n - 0.001)), li = Math.floor(ln), fr = ln - li;
  const px = -280 + 34 + fr * 200 + Math.sin(a * 30) * 6, py = 170 + li * 62 - 10;
  const bal = Math.sin(a * 1.3) * 1.5;
  return (
    <>
      <F n="ep4/escuro" style={{ filter: "hue-rotate(170deg) saturate(0.5) brightness(0.8)" }} />
      <S_>
        <rect x={-40} y={-40} width={2000} height={1160} fill="#1c2236" opacity={0.35} />
        <Brilho cx={1360} cy={300} rx={520} ry={480} cor="#a9c4e6" op={0.35} />
        <g transform={`translate(1360 50) rotate(${bal})`}>
          <path d="M-200 0 L-200 -120 M200 0 L200 -120" stroke={COR.tinta} strokeWidth={6} />
          <Conta n={n} titulo={titulo} total={total} frio />
          {penaOn && <g transform={`translate(${px} ${py})`}><Pena s={0.62} brilho={1} rot={8} /></g>}
        </g>
        <Ov a={a} x={560} y={1090} s={1.75} ss={[1.02, 0.97]} expr="nervosa" suor olho={[16, -18]} maoE={[-30, -100]} maoD={[30, -100]} />
        {h < 0 && null}
      </S_>
    </>
  );
};

// ================================================================================================ PLANOS
export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 — "DEUS PRECISAVA DE MAIS UM ANJO"
  // "Dois: Deus precisava de mais um anjo." — velório: caixão fechado, retrato da vovó, velas; a tia consola a ovelha
  {
    de: T.I2a - 0.12, virada: true, cam: push(1.0, 1.07, 1100, 540),
    cena: (a) => {
      const kb = mola(a, M.deus - 0.05, { damping: 13, stiffness: 200 });
      const tiaP = loc(1620, CHAO, 1.5, [1452, 902]);
      return (
        <>
          <Velorio a={a} />
          <S_>
            <Ov a={a} x={1330} y={CHAO} s={1.5} expr="triste" lagrima={ir(a, T.I2a, T.I2a + 2.5, 0.3, 1)} olho={[-6, 12]} maoE={[-16, -96]} maoD={[16, -96]} />
            <Ps id="tia1" a={a} k={1} x={1620} y={CHAO} s={1.5} {...TIA} expr={a > M.deus - 0.1 && a < M.anjoA + 0.5 ? "fala" : "triste"} boca={a > M.deus - 0.1 && a < M.anjoA + 0.5 ? fala("I2a", a) : undefined}
              olho={[-14, 10]} maoE={tiaP} maoD={[64, -150]} />
            <Balao x={1330} y={330} texto={"DEUS PRECISAVA\nDE MAIS UM ANJO"} tam={50} k={kb} cauda={[250, 205]} rot={2} />
          </S_>
        </>
      );
    },
  },
  // "Todo velório tem alguém que fala isso." — três pessoas de luto, cada uma com a mesma frase
  {
    de: M.todo - 0.1, cam: (a) => camEntre(a, M.todo, M.isso + 0.6, [1.04, 860, 560], [1.04, 1060, 560]),
    cena: (a) => {
      const ts = [M.todo + 0.05, M.velorio + 0.2, M.alguem + 0.3];
      const txt = ["MAIS UM ANJO NO CÉU", "VIROU ANJINHO", "DEUS PRECISAVA DELE"];
      const xs = [330, 830, 1330];
      return (
        <>
          <F n="ep7/casa" style={{ filter: "brightness(0.72) saturate(0.5)" }} />
          <S_>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#28283a" opacity={0.2} />
            <Brilho cx={1700} cy={500} rx={360} ry={320} cor="#ffd98a" op={0.35} />
            {xs.map((x, i) => {
              const f = a > ts[i] - 0.1 && a < ts[i] + 0.7;
              return <Ps key={i} id={`lt2${i}`} a={a} k={i + 3} x={x} y={1050} s={1.3} {...LUTO(i + 1)} expr={f ? "fala" : "triste"} boca={f ? 0.3 + 0.5 * Math.abs(Math.sin((a - ts[i]) * 14)) : undefined}
                olho={[i === 2 ? 14 : 6, 8]} maoE={[-14, -196]} maoD={[14, -196]} />;
            })}
            {xs.map((x, i) => <Balao key={i} x={x + 20} y={420} texto={txt[i]} tam={44} k={mola(a, ts[i], { damping: 12, stiffness: 220 })} cauda={[-10, 150]} rot={i % 2 ? 2 : -2} />)}
            <Ov a={a} x={1700} y={CHAO} s={1.35} expr="triste" lagrima={0.6} olho={[-18, 6]} maoE={[-16, -96]} maoD={[16, -96]} />
          </S_>
        </>
      );
    },
  },
  // "Mas na Bíblia, gente não vira anjo." — o "anjinho" da vovó: X vermelho
  {
    de: M.mas - 0.1, cam: (a) => camEntre(a, M.mas, M.anjoB + 0.4, [1.0, 960, 560], [1.05, 980, 580]),
    cena: (a) => {
      const lv = k01(a, M.biblia - 0.1, M.biblia + 0.4);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Em x={960} y={585}>{cartaoVira(a)}</Em>
            <Em x={250} y={850} s={1.15}><Livro aberto={1} brilho={lv} /></Em>
            <Ov a={a} x={1690} y={CHAO} s={1.4} expr={a > M.naoB ? "surpresa" : "feliz"} olho={[-18, -10]} maoE={[-80, -150]} maoD={[70, -90]} />
          </S_>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><XErrado cx={1260} cy={585} tam={330} de={q(M.naoB)} /></svg>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.naoB + 0.15], 8, 0.3),
    hud: () => <H>{ET("GENTE NÃO VIRA ANJO", M.vira, 960, 872, 58, -2, COR.verm)}</H>,
  },
  // "Anjo é outra criação." — anjos de um lado, gente do outro
  {
    de: T.I2c - 0.1, cam: push(1.0, 1.05, 960, 600),
    cena: (a) => {
      const linha = ir(a, M.outra - 0.1, M.criacao, 0, 1);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Brilho cx={470} cy={560} rx={560} ry={520} cor="#fff1c4" op={0.85} />
            <Nuvem id="n4a" x0={-80} x1={940} yb={1090} alt={170} seed={41} />
            <Brilho cx={700} cy={680} rx={200} ry={240} cor="#fffaf0" op={0.7} />
            <Brilho cx={320} cy={720} rx={240} ry={300} cor="#fffaf0" op={0.7} />
            <Ps id="an4b" a={a} k={5} x={700} y={880} s={0.85} {...ANJO_P} expr="sorriso" maoE={[-70, -120]} maoD={[70, -120]} atras={<Asas />} />
            <Ps id="an4a" a={a} k={6} x={320} y={975} s={1.1} {...ANJO_P} expr="calmo" olho={[10, 0]} maoE={[-70, -120]} maoD={[70, -120]} atras={<Asas />} />
            {linha > 0.01 && <path d={`M960 ${340} L962 ${340 + 600 * linha}`} stroke={COR.tinta} strokeWidth={10} strokeLinecap="round" />}
            <Ps id="g4a" a={a} k={7} x={1150} y={1030} s={1.2} {...GENTE(0)} expr="calmo" olho={[12, 0]} maoE={[-70, -110]} maoD={[60, -110]} />
            <Ps id="g4b" a={a} k={8} x={1720} y={1030} s={1.2} {...GENTE(1)} expr="sorriso" olho={[-12, 0]} maoE={[-60, -110]} maoD={[70, -110]} />
            <Ov a={a} x={1430} y={CHAO} s={1.45} expr="feliz" olho={[-14, -6]} maoE={[-80, -80]} maoD={[80, -80]} />
          </S_>
        </>
      );
    },
    hud: () => (
      <H>
        {ET("ANJOS", M.anjoC, 480, 400, 66, -3)}
        {ET("GENTE", M.anjoC + 0.25, 1440, 400, 66, 2)}
        {ET("OUTRA CRIAÇÃO", M.outra, 960, 860, 64, -2, COR.verm)}
      </H>
    ),
  },
  // "Jesus disse que, na ressurreição," — Jesus ensinando
  {
    de: M.jesus - 0.12, cam: (a) => camEntre(a, M.jesus, M.seremos, [1.0, 960, 560], [1.06, 900, 560]),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Brilho cx={640} cy={560} rx={420} ry={460} cor="#fff1c4" op={0.5} />
          <Ps id="js5" a={a} x={640} y={1045} s={1.55} {...JESUS} expr="fala" boca={fala("I2c", a)} olho={[14, 0]} maoE={[-70, -120]} maoD={[150, -260]} />
          <Ps id="sd5a" a={a} k={4} x={1180} y={1030} s={1.35} {...SADUCEU(0)} expr={a > M.ressur ? "surpresa" : "calmo"} olho={[-14, 0]} maoE={[-60, -130]} maoD={[60, -130]} />
          <Ps id="sd5b" a={a} k={9} x={1480} y={1030} s={1.3} {...SADUCEU(1)} expr="calmo" olho={[-16, 2]} maoE={[-14, -196]} maoD={[14, -196]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NA RESSURREIÇÃO…", M.ressur, 1460, 420, 64, 2)}</H>,
  },
  // "seremos como os anjos." — a frase, COMO grifado
  {
    de: M.seremos - 0.1, cam: push(1.0, 1.04, 960, 600),
    cena: cenaCitacao,
    hud: () => <H><Carimbo texto="MT 22:30" de={q(M.seremos)} /></H>,
  },
  // "Como. Não anjo." — zoom no COMO, círculo vermelho
  {
    de: M.como2 - 0.12, cam: (a) => camEntre(a, M.como2 - 0.12, M.como2 + 0.25, [1.18, 1080, 560], [1.3, 1140, 575], Easing.out(Easing.cubic)),
    cena: cenaCitacao,
    tremor: (a) => tremor(a, [M.como2 + 0.05], 8, 0.25),
    hud: () => <H>{ET("NÃO ANJO", M.naoC, 1500, 860, 88, -4, COR.verm)}<Carimbo texto="MT 22:30" de={q(M.como2) - 30} /></H>,
  },
  // "Paulo escreveu: os mortos em Cristo..." — Paulo à escrivaninha
  {
    de: T.I2d - 0.1, cam: (a) => camEntre(a, T.I2d, M.ressus, [1.0, 960, 560], [1.05, 1000, 540]),
    cena: (a) => {
      const esc = a > M.escreveu - 0.2;
      const mx = 96 + (esc ? Math.sin(a * 9) * 14 : 0), my = -176 + (esc ? Math.abs(Math.sin(a * 13)) * -4 : 0);
      const mostra = ir(a, M.escreveu, M.ressus - 0.05, 0, 1, (x) => x);
      return (
        <>
          <F n="ep8/escrivaninha" style={{ filter: "brightness(0.92)" }} />
          <S_>
            <Brilho cx={560} cy={700} rx={460} ry={380} cor="#ffe3a0" op={0.5} />
            <Ps id="pl8" a={a} x={520} y={1130} s={1.75} {...PAULO} expr="calmo" olho={[10, 12]} maoE={[-70, -170]} maoD={[mx, my]}
              objD={<g><g transform="translate(-6 10)"><Pena s={0.42} rot={4} /></g><circle r={15} fill={COR.pele} stroke={COR.tinta} strokeWidth={4} /></g>} />
            <path d="M-40 880 L1960 872 L1960 1120 L-40 1120 Z" fill="#7a4c2c" stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
            <path d="M-40 900 L1960 892" stroke="#5a3a26" strokeWidth={4} />
            <path d="M470 878 L760 870 L770 906 L462 914 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={4} strokeLinejoin="round" />
            <Em x={1300} y={480} s={1.2}><Pergaminho linhas={["OS MORTOS EM CRISTO", "RESSUSCITARÃO…"]} mostra={mostra} w={760} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="1TS 4:16-17" de={q(M.escreveu)} /></H>,
  },
  // "...ressuscitam, e nós seremos levados" — o céu se abre; os mortos em Cristo sobem, e nós também
  {
    de: M.ressus - 0.25, cam: (a) => camEntre(a, M.ressus, M.juntamente, [1.06, 960, 640], [1.06, 960, 470]),
    cena: (a) => {
      const abre = k01(a, M.ressus - 0.25, M.nos);
      const lap = [200, 700, 1220, 1720];
      const sobe = (i: number) => ir(a, M.ressus + i * 0.12, M.juntamente + 0.4, 0, 1, Easing.inOut(Easing.quad));
      const nos = ir(a, M.nos, M.juntamente + 0.4, 0, 1, Easing.inOut(Easing.quad));
      return (
        <>
          <F n="ep9/campoGloria" style={{ filter: `brightness(${0.85 + 0.2 * abre})` }} />
          <S_>
            <Gloria a={a} x={1060} y={160} r={140 + 160 * abre} pulso={abre} />
            {lap.map((x, i) => {
              const k = sobe(i);
              return k > 0 ? <Ps key={i} id={`rs9${i}`} a={a} k={i} x={x + (i % 2 ? 20 : -20) * k} y={900 - 520 * k} s={0.62} {...GENTE(i)} tunica="#fffdf6" expr="sorriso" olho={[0, -14]} maoE={[-110, -260]} maoD={[110, -260]} /> : null;
            })}
            {lap.map((x, i) => { const k = sobe(i); return k > 0 ? <Brilho key={`b${i}`} cx={x} cy={900 - 520 * k - 120} rx={150} ry={170} cor="#fffaf0" op={0.6 * Math.min(1, k * 3)} /> : null; })}
            {lap.map((x, i) => <Em key={i} x={x} y={905} s={0.9}><Lapide /></Em>)}
            <Ps id="g9a" a={a} k={5} x={460} y={1060 - 240 * nos} s={1.2} {...GENTE(1)} expr={nos > 0 ? "surpresa" : "calmo"} olho={[0, -16]} maoE={[-130, -280]} maoD={[80, -150]} />
            <Ov a={a} x={960} y={CHAO + 10 - 280 * nos} s={1.4} expr={nos > 0 ? "boquiaberta" : "surpresa"} olho={[0, -18]} maoE={[-130, -220]} maoD={[130, -220]} />
            <Ps id="g9b" a={a} k={6} x={1460} y={1060 - 220 * nos} s={1.2} {...GENTE(2)} expr={nos > 0 ? "espanto" : "calmo"} olho={[0, -16]} maoE={[-80, -150]} maoD={[130, -280]} />
            <Brilhos a={a} pts={abre > 0.3 ? [[820, 360, 20], [1180, 300, 24], [1500, 420, 18], [420, 420, 18]] : []} />
          </S_>
        </>
      );
    },
  },
  // "juntamente com eles." — de mãos dadas, subindo na luz
  {
    de: M.juntamente - 0.12, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => {
      const up = (a - M.juntamente) * 28;
      const fig: Fig[] = [
        { t: "p", x: 400, y: 800, s: 1.0 }, { t: "o", x: 690, y: 760, s: 1.25 }, { t: "p", x: 980, y: 730, s: 1.0 }, { t: "o", x: 1270, y: 760, s: 1.25 }, { t: "p", x: 1560, y: 800, s: 1.0 },
      ].map((f, i) => ({ ...f, y: f.y - up + Math.sin(a * 2 + i * 1.3) * 8 })) as Fig[];
      const m = [0, 1, 2, 3].map((i) => encontro(fig[i], fig[i + 1]));
      const L = (i: number, P: P2) => loc(fig[i].x, fig[i].y, fig[i].s, P);
      const solto = (i: number, l: number): P2 => (fig[i].t === "p" ? [l * 120, -260] : [l * 110, -200]);
      const maos = (i: number) => ({ maoE: i > 0 ? L(i, m[i - 1]) : solto(i, -1), maoD: i < 4 ? L(i, m[i]) : solto(i, 1) });
      return (
        <>
          <F n="ep4/ceu" />
          <S_>
            <Gloria a={a} x={960} y={150} r={260} />
            <Brilho cx={960} cy={560} rx={900} ry={420} cor="#fff1c4" op={0.6} />
            <Ps id="j10a" a={a} k={1} x={fig[0].x} y={fig[0].y} s={1} {...GENTE(2)} expr="sorriso" olho={[0, -12]} {...maos(0)} />
            <Ov a={a} k={2} x={fig[1].x} y={fig[1].y} s={1.25} expr="ri" {...maos(1)} />
            <Ps id="j10c" a={a} k={3} x={fig[2].x} y={fig[2].y} s={1} {...GENTE(0)} expr="choro-alegre" {...maos(2)} />
            <Ov a={a} k={4} x={fig[3].x} y={fig[3].y} s={1.25} expr="feliz" olho={[0, -10]} {...maos(3)} />
            <Ps id="j10e" a={a} k={5} x={fig[4].x} y={fig[4].y} s={1} {...GENTE(1)} expr="sorriso" olho={[0, -12]} {...maos(4)} />
            <Nuvem id="n10a" x0={-100} x1={820} yb={1110} alt={190} seed={52} />
            <Nuvem id="n10b" x0={1100} x1={2020} yb={1110} alt={200} seed={53} />
            <Brilhos a={a} pts={[[560, 400, 20], [1400, 380, 22], [960, 330, 16], [240, 560, 16], [1700, 560, 18]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("JUNTAMENTE COM ELES", M.juntamente, 1450, 250, 62, -2)}<Carimbo texto="1TS 4:17" de={q(M.juntamente)} /></H>,
  },
  // "Quem morreu em Cristo não virou anjo." — o retrato: o adesivo de anjinho é arrancado
  {
    de: T.I2e - 0.1, cam: (a) => camEntre(a, T.I2e, M.voce, [1.0, 960, 560], [1.08, 960, 560]),
    cena: (a) => {
      const solta = ir(a, M.naoE, M.naoE + 0.75, 0, 1, Easing.in(Easing.quad));
      const luz = k01(a, M.anjoE + 0.3, M.voce);
      return (
        <>
          <F n="ep6/quarto" style={{ filter: `brightness(${0.62 + 0.25 * luz}) saturate(0.5)` }} />
          <S_>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#28283a" opacity={0.25 * (1 - luz)} />
            <Em x={960} y={540}><Cavalete h={640} /></Em>
            <Em x={960} y={590}><Retrato a={a} w={330} h={400} asas={1} solta={solta} luz={luz} id="rv11" /></Em>
            <Em x={540} y={1010} s={1.2}><Vela a={a} /></Em>
            <Em x={1380} y={1010} s={1.2}><Vela a={a + 0.4} /></Em>
            <Em x={760} y={1040} s={0.95}><Arranjo /></Em>
            <Em x={1160} y={1040} s={0.95}><Arranjo /></Em>
            <Brilhos a={a} pts={luz > 0.2 ? [[760, 380, 18], [1170, 420, 20], [960, 330, 14]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO VIROU ANJO", M.virou, 1560, 340, 64, 3, COR.verm)}</H>,
  },
  // "Você vai reencontrar a pessoa." — o reencontro: a ovelha corre e abraça a vovó na luz
  {
    de: M.voce - 0.15, cam: (a) => camEntre(a, M.voce, M.pessoa + 0.8, [1.0, 960, 560], [1.28, 1030, 650], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const tc = M.reencontrar + 0.28, S = 1.6, XV = 1185, XM = XV - 99 * S;
      const xo = ir(a, M.voce - 0.15, tc, 300, XM - 99 * S, Easing.in(Easing.quad));
      const pulo = Math.abs(Math.sin((a - M.voce) * 11)) * 34;
      const junto = a >= tc;
      const [sx, sy] = amassa(a, [tc], 0.12, 0.45);
      const bal = junto ? Math.sin((a - tc) * 2.6) * 2.5 : 0;
      const luz = k01(a, M.pessoa - 0.2, M.pessoa + 0.5);
      return (
        <>
          <F n="ep7/novaTerra" style={{ filter: "saturate(1.1)" }} />
          <S_>
            <Brilho cx={1100} cy={520} rx={900} ry={620} cor="#ffe7a8" op={0.55 + 0.3 * luz} />
            <Gloria a={a} x={1120} y={250} r={170 + 40 * luz} pulso={luz} />
            {junto && <Brilho cx={XM} cy={CHAO - 260 * S} rx={430 + 60 * luz} ry={380 + 50 * luz} cor="#ffd98a" op={0.55 + 0.3 * luz} />}
            {junto && <g transform={`rotate(${a * 4} ${XM} ${CHAO - 260 * S})`}><Raios cx={XM} cy={CHAO - 260 * S} de={0} ate={360} n={36} r0={260} r1={900} op={0.28 + 0.2 * luz} achata={1} cor={COR.ouro} /></g>}
            {!junto && <Em x={XV} y={CHAO}><g transform={`scale(${S})`}><OvBracos id="vv12" velha expr="ri" abre={1} /></g></Em>}
            {!junto && <Ov a={a} x={xo} y={CHAO} s={S} pulo={pulo} expr="boquiaberta" olho={[16, -6]} maoE={[-130, -210]} maoD={[130, -210]} />}
            {junto && <Em x={XM} y={CHAO} s={S}><Abraco a={a} aperto={ir(a, tc, tc + 0.4, 0.4, 1)} balanca={bal} lagrima={ir(a, tc + 0.2, tc + 1.4, 0, 1)} ss={[sx, sy]} /></Em>}
            <Brilhos a={a} pts={junto ? [[XM - 260, 600, 22], [XM + 250, 560, 26], [XM, 440, 18], [XM - 120, 380, 14], [XM + 140, 760, 16]] : [[1500, 400, 18], [700, 360, 16]]} cor="#fff3c4" />
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 3 — "AQUI SE FAZ, AQUI SE PAGA"
  // "Três: aqui se faz, aqui se paga." — o boleto sobe
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const sobe = ir(a, T.I3a + 0.2, T.I3a + 0.75, 640, 0, Easing.out(Easing.back(1.4)));
      return (
        <>
          <F n="ep8/escrivaninha" style={{ filter: "brightness(0.85) saturate(0.8)" }} />
          <S_>
            <Em x={900} y={625 + sobe} rot={-3}><Boleto k1={k01(a, N.aqui - 0.05, N.faz + 0.2)} k2={k01(a, N.aqui2 - 0.05, N.paga + 0.2)} /></Em>
            <Ov a={a} x={1670} y={CHAO} s={1.45} expr={a > N.paga ? "nervosa" : "doce"} suor={a > N.paga} olho={[-18, -2]} maoE={[-70, -150]} maoD={[60, -90]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [N.paga + 0.05], 8, 0.3),
  },
  // "Você erra, e fica esperando a conta chegar." — a jarra cai; a ovelha espera, olhando a porta
  {
    de: T.I3b - 0.1, cam: (a) => camEntre(a, N.esperando, N.conta, [1.0, 960, 560], [1.08, 1060, 560]),
    cena: (a) => {
      const bate = N.erra, chao = N.erra + 0.42;
      const [jx, jy, jr] = arco(a, bate, chao, [1250, 700], [1390, 820], 60, Easing.in(Easing.quad));
      const caiu = a > chao;
      const susto = a > bate;
      const espera = a > N.esperando - 0.1;
      const m = (Math.floor(a * 2) * 6) % 60;
      return (
        <>
          <F n="ep4/sala" style={{ filter: "brightness(0.8)" }} />
          <S_>
            <Em x={560} y={460}><Relogio h={11} m={m} r={86} /></Em>
            {/* mesinha */}
            <g stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round">
              <path d="M1110 760 L1390 756 L1394 784 L1106 788 Z" fill="#8b5a35" />
              <path d="M1130 786 L1136 905 L1152 905 L1150 786 Z M1350 784 L1356 905 L1372 905 L1368 784 Z" fill="#6b4630" />
            </g>
            {!susto && <Em x={1250} y={612}><g transform="scale(0.95)"><Jarra /></g></Em>}
            {susto && !caiu && <Em x={jx} y={jy} rot={jr * 1.6}><g transform="translate(0 -88) scale(0.95)"><Jarra /></g></Em>}
            {caiu && <Em x={1395} y={905}><Cacos k={ir(a, chao, chao + 0.35, 0.1, 1, Easing.out(Easing.cubic))} /></Em>}
            <Impacto a={a} de={chao} x={1395} y={890} r={80} />
            <Ov a={a} x={960} y={CHAO} s={1.55} expr={espera ? "nervosa" : susto ? "surpresa" : "feliz"} suor={espera} olho={espera ? [20, -4] : [18, -10]}
              maoE={susto ? [-60, -200] : [-70, -110]} maoD={susto ? [60, -200] : loc(960, CHAO, 1.55, [1205, 640])} />
            {espera && <Brilho cx={1660} cy={940} rx={120} ry={30} cor="#ffe3a0" op={0.6} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [N.erra + 0.42], 10, 0.3),
  },
  // "...a conta chegar." — a conta comprida descendo, a pena anotando sozinha
  {
    de: N.conta - 0.12, cam: (a) => camEntre(a, N.conta, N.chegar + 0.9, [1.0, 960, 540], [1.08, 1080, 520]),
    cena: (a) => cenaConta(a, ir(a, N.conta - 0.1, N.chegar + 1.0, 1.5, 4.6, (x) => x), "CONTA", 0, true),
  },
  // "A Bíblia fala sim em colher o que planta." — planta, cresce, colhe
  {
    de: T.I3c - 0.08, cam: (a) => camEntre(a, T.I3c, N.planta + 0.6, [1.0, 900, 560], [1.07, 960, 600]),
    cena: (a) => {
      const covas = [1040, 1200, 1360, 1520];
      const cai = (i: number) => N.biblia + 0.1 + i * 0.22;
      const cresce = (i: number) => ir(a, N.colher - 0.1 + i * 0.08, N.colher + 0.55 + i * 0.08, 0, 1, Easing.out(Easing.back(1.6)));
      const colheu = a > N.planta;
      return (
        <>
          <F n="ep4/campo" />
          <S_>
            <path d="M940 905 C1100 890 1400 890 1640 905 L1650 930 C1400 916 1100 916 930 930 Z" fill="#7a5a3c" stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
            {covas.map((x, i) => {
              const t0 = cai(i);
              const [sx2, sy2] = arco(a, t0, t0 + 0.35, [860, 760], [x, 905], 40, Easing.in(Easing.quad));
              return (
                <g key={i}>
                  {a > t0 && a < t0 + 0.35 && <Em x={sx2} y={sy2}><Semente /></Em>}
                  <Em x={x} y={908}><Trigo cresce={cresce(i)} seed={i} ouro={k01(a, N.colher + 0.3, N.colher + 0.7)} /></Em>
                </g>
              );
            })}
            <Ov a={a} x={720} y={CHAO} s={1.55} expr={colheu ? "ri" : "feliz"} olho={[18, 4]}
              maoE={[-70, -110]} maoD={colheu ? [150, -190] : [100, -150 + Math.abs(Math.sin(a * 8)) * -10]}
              objD={colheu ? <g transform="translate(0 6) scale(0.6) rotate(18)"><Feixe /></g> : undefined} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O QUE O HOMEM SEMEAR, ISSO TAMBÉM CEIFARÁ", N.colher, 1240, 400, 44, -1)}<Carimbo texto="GL 6:7" de={q(N.colher)} /></H>,
  },
  // "Mas a conta do pecado?" — a conta volta, mais comprida, com o total
  {
    de: N.mas - 0.1, cam: (a) => camEntre(a, N.mas, N.pecado + 0.6, [1.05, 1100, 520], [1.14, 1200, 560]),
    cena: (a) => cenaConta(a, ir(a, N.mas - 0.1, N.pecado + 0.2, 5, 8, (x) => x), "CONTA DO PECADO", k01(a, N.pecado - 0.1, N.pecado + 0.3), a < N.pecado),
    tremor: (a) => tremor(a, [N.pecado + 0.1], 7, 0.3),
  },
  // "Ele não nos trata segundo os nossos pecados." — a conta despenca... e a luz segura
  {
    de: N.ele - 0.1, cam: (a) => camEntre(a, N.ele, N.pecados + 0.6, [1.0, 1100, 520], [1.04, 1100, 540]),
    cena: (a) => {
      const larga = N.nao, pega = N.nao + 0.32;
      const desce = a < pega ? ir(a, larga, pega, 0, 1, Easing.in(Easing.quad)) : 1;
      const levanta = ir(a, N.trata, N.pecados + 0.4, 0, 1, Easing.inOut(Easing.cubic));
      const quente = k01(a, pega, N.trata + 0.3);
      const tr = a > pega && a < pega + 0.4 ? Math.sin(a * 60) * 6 * (1 - (a - pega) / 0.4) : 0;
      const yC = -560 + 260 * desce - 700 * levanta;
      const flinch = a > larga && a < pega + 0.5;
      return (
        <>
          <F n="ep4/escuro" style={{ filter: `hue-rotate(${170 * (1 - quente)}deg) saturate(${0.5 + 0.4 * quente}) brightness(${0.8 + 0.3 * quente})` }} />
          <S_>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#1c2236" opacity={0.35 * (1 - quente)} />
            {quente > 0 && <Brilho cx={1300} cy={300} rx={900 * quente} ry={700 * quente} cor="#ffe7a8" op={0.75} />}
            {quente > 0 && <Raios cx={1750} cy={-120} de={100} ate={170} n={30} r0={80} r1={1300} op={0.5 * quente} achata={1} cor={COR.ouro} />}
            <g transform={`translate(${1340 + tr} ${yC}) rotate(${-4 * desce * (1 - levanta)})`} opacity={1 - k01(a, N.pecados, N.pecados + 0.5)}>
              <Conta n={8} titulo="CONTA DO PECADO" total={1} frio={quente < 0.5} />
            </g>
            <Ov a={a} x={1150} y={CHAO + 15} s={1.6} ss={flinch ? [1.06, 0.92] : [1, 1]} expr={flinch ? "nervosa" : levanta > 0.2 ? "surpresa" : "nervosa"} suor={!(levanta > 0.2)}
              olho={[0, -20]} maoE={flinch ? [-60, -200] : [-70, -130]} maoD={flinch ? [60, -200] : [70, -130]} />
            <Brilhos a={a} pts={levanta > 0.3 ? [[900, 300, 18], [1400, 260, 22], [1640, 420, 16]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [N.nao + 0.32], 10, 0.3),
    hud: () => <H>{ET("NÃO NOS TRATA SEGUNDO", N.trata, 520, 700, 56, -2)}{ET("OS NOSSOS PECADOS", N.pecados - 0.15, 520, 790, 56, 1)}<Carimbo texto="SL 103:10" de={q(N.ele)} /></H>,
  },
  // "Porque alguém já pagou." — a conta voa e fica pregada na cruz
  {
    de: T.I3d - 0.1, cam: (a) => camEntre(a, T.I3d, N.pagou + 0.3, [1.0, 760, 600], [1.12, 960, 520], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const t0 = T.I3d + 0.1, t1 = N.pagou;
      const [cx, cy, cr] = arco(a, t0, t1, [560, 760], [980, 490], 110, Easing.inOut(Easing.quad));
      const preso = a >= t1;
      const s = ir(a, t0, t1, 0.18, 0.34);
      return (
        <>
          <F n="ep5/cruz" />
          <S_>
            <Brilho cx={980} cy={380} rx={520} ry={460} cor="#fff1c4" op={0.5 + 0.3 * k01(a, t1, t1 + 0.4)} />
            <g transform={`translate(${preso ? 980 : cx} ${preso ? 380 : cy - 110}) rotate(${preso ? -2 : cr * 0.3}) scale(${preso ? 0.34 : s}) translate(0 0)`}>
              <Conta n={8} titulo="CONTA DO PECADO" total={1} />
              {preso && <g transform="translate(0 34) scale(2.4)"><Prego /></g>}
            </g>
            <Impacto a={a} de={t1} x={980} y={395} r={70} />
            <Ov a={a} x={430} y={CHAO + 10} s={1.5} expr={preso ? "surpresa" : "doce"} olho={[18, -18]} maoE={[-70, -130]} maoD={a < t0 + 0.15 ? [120, -230] : [80, -130]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [N.pagou], 7, 0.25),
    hud: () => <H>{ET("ALGUÉM JÁ PAGOU", N.alguem, 1500, 560, 64, 3, COR.verm)}</H>,
  },
  // "O castigo que nos traz a paz estava sobre ele." — a escuridão vai para a cruz; a paz cai sobre a ovelha
  {
    de: N.o - 0.12, cam: (a) => camEntre(a, N.o, N.sobre + 0.8, [1.08, 900, 560], [1.16, 880, 560]),
    cena: (a) => {
      const esc = k01(a, N.castigo - 0.1, N.castigo + 0.8);
      const paz = k01(a, N.paz - 0.15, N.paz + 0.6);
      return (
        <>
          <F n="ep5/cruz" style={{ filter: `brightness(${1 - 0.25 * esc})` }} />
          <S_>
            <Brilho cx={980} cy={380} rx={560} ry={520} cor="#1f1c2c" op={0.75 * esc} mult />
            <Nuvem id="n18a" x0={620 + (1 - esc) * 200} x1={1360 - (1 - esc) * 200} yb={230} alt={170 * esc + 10} seed={61} fill="#5a5466" />
            <g transform="translate(980 380) rotate(-2) scale(0.34)"><Conta n={8} titulo="CONTA DO PECADO" total={1} /><g transform="translate(0 34) scale(2.4)"><Prego /></g></g>
            {paz > 0 && <Brilho cx={470} cy={760} rx={420 * paz} ry={460 * paz} cor="#ffe7a8" op={0.85} />}
            {paz > 0 && <Raios cx={300} cy={-100} de={55} ate={80} n={16} r0={200} r1={1100} op={0.45 * paz} achata={1} cor={COR.ouro} />}
            <Ov a={a} x={470} y={CHAO + 10} s={1.6} expr={paz > 0.5 ? "doce" : "triste"} piscar={paz > 0.5} olho={[16, -18]} maoE={[-16, -96]} maoD={[16, -96]} />
            <Brilhos a={a} pts={paz > 0.4 ? [[300, 520, 16], [640, 480, 20], [470, 400, 14]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O CASTIGO QUE NOS TRAZ A PAZ", N.o, 1440, 770, 52, -2)}{ET("ESTAVA SOBRE ELE", N.estava, 1480, 852, 52, 2, COR.verm)}<Carimbo texto="IS 53:5" de={q(N.o)} /></H>,
  },
  // "Aqui se faz... e na cruz já se pagou." — PAGO! a ovelha respira aliviada
  {
    de: T.I3e - 0.1,
    cam: (a) => (a < N.cruz ? camEntre(a, T.I3e, N.cruz, [1.3, 1000, 480], [1.34, 990, 490]) : camEntre(a, N.cruz, N.pagouE + 0.2, [1.34, 990, 490], [1.0, 960, 540], Easing.inOut(Easing.cubic))) as Cam3,
    cena: (a) => {
      const pago = a > N.pagouE;
      const alivio = a > N.pagouE + 0.35;
      const luz = k01(a, N.pagouE, N.pagouE + 0.6);
      const [sx, sy] = amassa(a, [N.pagouE + 0.35], 0.14, 0.5);
      return (
        <>
          <F n="ep5/cruz" style={{ filter: `brightness(${0.95 + 0.1 * luz})` }} />
          <S_>
            <Brilho cx={980} cy={420} rx={700} ry={560} cor="#fff1c4" op={0.5 + 0.4 * luz} />
            {luz > 0 && <g transform={`rotate(${a * 5} 980 420)`}><Raios cx={980} cy={420} de={0} ate={360} n={50} r0={260} r1={1000} op={0.35 * luz} achata={1} cor={COR.ouro} /></g>}
            <g transform="translate(985 300) rotate(-2) scale(0.78)">
              <Conta n={8} titulo="CONTA DO PECADO" total={1} pago={luz} />
              <g transform="translate(0 8) scale(1.6)"><Prego /></g>
            </g>
            <CarimboGrande texto="PAGO" a={a} de={N.pagouE} x={985} y={640} rot={-12} s={1.05} />
            <QuadroImpacto a={a} t={N.pagouE} x={985} y={640} r={330} />
            <Ov a={a} x={380} y={CHAO + 10} s={1.6} ss={[sx, sy]} expr={alivio ? "ri" : pago ? "surpresa" : "nervosa"} suor={!pago} olho={[18, -12]}
              maoE={alivio ? [-140, -230] : [-16, -96]} maoD={alivio ? [140, -230] : [16, -96]} />
            {alivio && a < N.pagouE + 1.4 && <g opacity={1 - k01(a, N.pagouE + 0.6, N.pagouE + 1.4)} stroke={COR.tinta} strokeWidth={5} strokeLinecap="round" fill="none">
              <path d={`M${500} ${740 - (a - N.pagouE) * 40} q30 -10 50 6 q20 14 46 0`} /><path d={`M${510} ${780 - (a - N.pagouE) * 40} q26 -8 44 4`} />
            </g>}
            <Brilhos a={a} pts={luz > 0.3 ? [[700, 300, 20], [1290, 260, 24], [1400, 600, 18], [600, 620, 16], [240, 520, 18]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [N.pagouE], 16, 0.4),
  },
];

/** legendas de apoio dos itens 2 e 3 */
export const APOIO_2: Ap[] = [
  { t: T.I2a, txt: "2: “DEUS PRECISAVA DE *MAIS UM ANJO*”" },
  { t: M.todo - 0.05, txt: "TODO VELÓRIO TEM *ALGUÉM* QUE FALA" },
  { t: M.mas - 0.05, txt: "MAS GENTE *NÃO VIRA ANJO*" },
  { t: M.anjoC - 0.05, txt: "ANJO É *OUTRA CRIAÇÃO*" },
  { t: M.jesus - 0.05, txt: "JESUS: NA *RESSURREIÇÃO*…" },
  { t: M.seremos - 0.05, txt: "…SEREMOS *COMO* OS ANJOS" },
  { t: M.como2 - 0.05, txt: "*COMO.* NÃO ANJO." },
  { t: M.paulo - 0.05, txt: "PAULO ESCREVEU:" },
  { t: M.os - 0.05, txt: "OS MORTOS EM CRISTO *RESSUSCITAM*" },
  { t: M.e - 0.05, txt: "E NÓS SEREMOS *LEVADOS JUNTO*" },
  { t: M.quem - 0.05, txt: "QUEM MORREU EM CRISTO *NÃO VIROU ANJO*" },
  { t: M.voce - 0.05, txt: "VOCÊ VAI *REENCONTRAR* A PESSOA" },
  { t: N.tres, txt: "3: “AQUI SE FAZ, *AQUI SE PAGA*”" },
  { t: N.voce - 0.05, txt: "VOCÊ ERRA… E ESPERA *A CONTA*" },
  { t: N.biblia - 0.1, txt: "VOCÊ *COLHE* O QUE PLANTA" },
  { t: N.mas - 0.05, txt: "MAS A *CONTA DO PECADO*?" },
  { t: N.ele - 0.05, txt: "ELE *NÃO NOS TRATA* SEGUNDO O PECADO" },
  { t: N.porque - 0.05, txt: "PORQUE ALGUÉM *JÁ PAGOU*" },
  { t: N.o - 0.05, txt: "O CASTIGO QUE NOS TRAZ *A PAZ*…" },
  { t: N.estava - 0.05, txt: "…ESTAVA *SOBRE ELE*" },
  { t: N.aquiE - 0.05, txt: "AQUI SE FAZ…" },
  { t: w("I3e", "e") - 0.05, txt: "…E NA CRUZ *JÁ SE PAGOU*" },
];

/** item 2 acende em "pessoa."; item 3 em "pagou." */
export const ACENDE2: number[] = [M.pessoa, N.pagouE];

/** marcas para a lista de sons e stills */
export const M2_16 = M, M3_16 = N;
