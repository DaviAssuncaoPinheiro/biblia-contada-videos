// Planos do ep. 7 — item 5 "O fim do mal", a revelação (o grupo que não entra em juízo) e o final (compartilhar + comentar).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { JESUS } from "../../estilo/personagens";
import { amassa, arco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Em, Impacto, ir, MaoAberta, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Aviaozinho, Carneiro, Celular, Prego } from "../05-o-que-o-diabo-nao-pode/elenco";
import { ListaNomes } from "../06-miguel-vs-diabo/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_, Sb } from "./comum";
import { Divida, Labaredas, LivroGrande } from "./elenco";
import { Interroga, k01, Placa, PopIn, Silhueta, Txt, Visto } from "./fx";
import { T, fala, palavra as w } from "./tempos";

export const M4_ = {
  cinco: T.I5a, fim: w("I5a", "fim"), mal: w("I5a", "mal."),
  diabo: w("I5b", "diabo,"), pressa: w("I5b", "pressa,"), perde: w("I5b", "perde"), tempo: w("I5b", "tempo"), jogado: w("I5b", "jogado"), lago: w("I5b", "lago"), fogo: w("I5b", "fogo."), sempre: w("I5b", "sempre."),
  depois: T.I5c, morte: w("I5c", "morte"), jogada: w("I5c", "jogada"), morte2: w("I5c", "morte", 2), morrer: w("I5c", "morrer."),
  deus: w("I5d", "Deus"), enxugar: w("I5d", "enxugar"), lagrima: w("I5d", "lágrima."), naoV: w("I5d", "Não"), morte3: w("I5d", "morte,"), choro: w("I5d", "choro,"), dor: w("I5d", "dor."),
  agora: T.R1, grupo: w("R1", "grupo"), nem: w("R1", "nem"), julgamento: w("R1", "julgamento."),
  jesus: T.R2, quem: T.J4, ouve: w("J4", "ouve"), cre: w("J4", "crê"), eterna: w("J4", "eterna."), naoE: w("J4", "Não"), juizo: w("J4", "juízo."), passou: w("J4", "passou"), vida2: w("J4", "vida", 2),
  como: T.R3, livros: w("R3", "livros?"), divida: w("R3", "dívida"), escrita: w("R3", "escrita"), mas: w("R3", "Mas"), cruz: w("R3", "cruz,"), pegou: w("R3", "pegou"), pregou: w("R3", "pregou"), gritou: w("R3", "gritou:"), consumado: w("R3", "consumado."), ta: w("R3", "Tá"), pago: w("R3", "pago."),
  porisso: T.R4, nenhuma: w("R4", "nenhuma"), condenacao: w("R4", "condenação"), cristo: w("R4", "Cristo"),
  outro: T.R5, livroV: w("R5", "livro", 2), vidaL: w("R5", "vida."), cordeiro: w("R5", "Cordeiro."), merito: w("R5", "mérito."), entrou2: w("R5", "entrou", 2), graca: w("R5", "graça."),
  porisso2: T.R6, reu: w("R6", "réu."), chega2: w("R6", "chega", 2), filho: w("R6", "filho."), juiz: w("R6", "juiz"), pagou: w("R6", "pagou"),
  ninguem: T.F1, livrosF: w("F1", "livros"), mas2: w("F1", "Mas"), veredito: w("F1", "veredito."),
  manda: T.F2, direito: w("F2", "direito"), comenta: w("F2", "comenta"), amem: w("F2", "amém,"), nome: w("F2", "nome"), vidaF: w("F2", "vida."),
};
const M = M4_;
export const GOLPE_LAGO = M.jogado + 0.55;
export const GOLPE_PAGO = M.pago + 0.05;

const DIVIDA = ["mentiras", "orgulho", "aquela mensagem", "inveja", "TOTAL: impagável"];
/** sepulcro de pedra escavado na rocha (a "morte") */
const Sepulcro: React.FC = () => (
  <g strokeLinejoin="round" stroke={COR.tinta}>
    <path d="M-170 0 C-180 -150 -110 -240 0 -240 C110 -240 180 -150 170 0 Z" fill="#a59a86" strokeWidth={7} />
    <path d="M-70 0 L-70 -110 Q0 -160 70 -110 L70 0 Z" fill="#3a3238" strokeWidth={6} />
    <circle cx={120} cy={-70} r={70} fill="#b9ad96" strokeWidth={6} />
  </g>
);

export const PLANOS4: Plano[] = [
  // ================================================================ ITEM 5 — O FIM DO MAL
  // 43 · o lago de fogo, largo
  {
    de: M.cinco, virada: true, cam: push(1.0, 1.1, 960, 600),
    cena: (a) => (
      <>
        <F n="lago" />
        <S_><Labaredas a={a} x0={-40} x1={1960} y={1100} n={12} alt={160} /></S_>
      </>
    ),
    hud: () => <H>{ET("O FIM DO MAL", M.fim, 1300, 360, 80, 3, COR.verm)}</H>,
  },
  // 44 · "O diabo, que hoje tá com pressa… é jogado no lago de fogo. Pra sempre."
  {
    de: M.diabo - 0.2, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const t0 = M.jogado, hit = GOLPE_LAGO;
      const lt = congela(a, [hit], 5);
      const voa = lt > t0;
      const P0: [number, number] = [520, 700], P1: [number, number] = [1260, 960];
      const [x, y] = voa ? arco(lt, t0, hit, P0, P1, 360, Easing.in(Easing.quad)) : [P0[0] + Math.sin(a * 20) * 10, P0[1], 0];
      const some = lt > hit;
      return (
        <>
          <F n="lago" />
          <S_>
            <path d="M260 720 C320 660 760 660 820 720 L840 760 L240 760 Z" fill="#4a3a3a" stroke={COR.tinta} strokeWidth={6} />
            {voa && !some && <Rastro a={a} pos={(t) => { const tt = congela(t, [hit], 5); const [px, py] = arco(Math.max(t0, tt), t0, hit, P0, P1, 360, Easing.in(Easing.quad)); return [px, py - 180]; }} larg={90} cor="#3b3040" />}
            {!some && <Sb x={x} y={y} s={1.2} rot={voa ? (lt - t0) * 300 : 0} expr={voa ? "susto" : a > M.perde ? "medo" : "esforco"} suor fase={a * 8} maoE={voa ? [-170, -300] : [-140, -160]} maoD={voa ? [170, -300] : [140, -160]} />}
            {a > M.perde - 0.1 && !voa && <PopIn a={a} t={M.perde - 0.1} x={540} y={240}><Placa texto="O TEMPO ACABOU" tam={56} cor={COR.verm} /></PopIn>}
            {some && <Labaredas a={a} x0={1060} x1={1460} y={1000} n={5} alt={200 + 200 * (1 - k01(a, hit, hit + 0.8))} />}
            <Impacto a={a} de={hit} x={1260} y={900} r={260} n={14} />
            <QuadroImpacto a={a} t={hit} x={1260} y={880} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [GOLPE_LAGO], 22, 0.5),
    hud: (a) => <H>{a > M.sempre && ET("PRA SEMPRE", M.sempre, 1300, 300, 92, 3, "#fff7e8", COR.verm)}<Carimbo texto="APOCALIPSE 20:10" de={q(M.lago)} /></H>,
  },
  // 45 · "Depois, a própria morte é jogada lá dentro. A morte vai morrer." — o sepulcro (a morte) é arremessado no fogo
  {
    de: M.depois - 0.15, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const t0 = M.jogada - 0.05, hit = M.jogada + 0.6;
      const lt = congela(a, [hit], 4);
      const [x, y] = lt < t0 ? [560, 760, 0] : arco(lt, t0, hit, [560, 760], [1300, 1000], 380, Easing.in(Easing.quad));
      return (
        <>
          <F n="lago" />
          <S_>
            {lt < hit && <g transform={`translate(${x} ${y}) rotate(${lt > t0 ? (lt - t0) * 260 : 0})`}><Sepulcro /><g transform="translate(0 -300)"><Placa texto="MORTE" tam={54} /></g></g>}
            {lt >= hit && <Labaredas a={a} x0={1100} x1={1500} y={1020} n={5} alt={180 + 220 * (1 - k01(a, hit, hit + 0.8))} />}
            <Impacto a={a} de={hit} x={1300} y={940} r={240} n={12} />
            <CarimboGrande texto="A MORTE VAI MORRER" a={a} de={M.morrer - 0.05} x={960} y={360} s={1.1} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.jogada + 0.6], 16, 0.4),
    hud: () => <H><Carimbo texto="APOCALIPSE 20:14" de={q(M.morte)} /></H>,
  },
  // 46 · "E Deus vai enxugar dos olhos toda lágrima" — mão de luz enxuga a lágrima da ovelha
  {
    de: M.deus - 0.4, cam: push(1.2, 1.35, 960, 520, 960, 480),
    cena: (a) => {
      const t0 = M.enxugar, t1 = M.lagrima + 0.2;
      const mx = ir(a, t0 - 0.4, t0 + 0.2, 1560, 1150, Easing.out(Easing.quad));
      const lag = a < t1;
      return (
        <>
          <F n="novaTerra" />
          <S_>
            <Ov a={a} x={960} y={1100} s={2.2} expr={lag ? "chora" : "doce"} lagrima={lag ? 0.5 + 0.5 * Math.sin(a * 3) : 0} olho={lag ? [0, 4] : [12, -8]} />
            {a > t0 - 0.4 && <g transform={`translate(${a < t1 ? mx : ir(a, t1, t1 + 0.5, 1150, 1700)} ${ir(a, t0, t1, 650, 720)}) rotate(-70)`}><Brilho cx={0} cy={0} rx={130} ry={130} cor="#fff3c4" op={0.8} /><MaoAberta s={2.1} pele="#fdf3dc" /></g>}
            {!lag && <Brilhos a={a} pts={[[700, 420, 24], [1240, 380, 28], [960, 300, 20]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TODA LÁGRIMA", M.lagrima, 960, 160, 80, -2, COR.verm)}<Carimbo texto="APOCALIPSE 21:4" de={q(M.enxugar)} /></H>,
  },
  // 47 · "Não vai ter mais morte, nem choro, nem dor" — o rolo, riscando no ritmo
  {
    de: M.naoV - 0.15, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const ts = [M.morte3, M.choro, M.dor];
      const r = ts.reduce((s, t) => s + k01(a, t, t + 0.25), 0) / ts.length;
      return (
        <>
          <F n="novaTerra" />
          <S_>
            <g transform="translate(960 560) scale(1.25)"><Divida titulo="NÃO VAI TER MAIS" itens={["morte", "choro", "dor"]} riscado={r} /></g>
          </S_>
        </>
      );
    },
  },
  // ================================================================ REVELAÇÃO — O GRUPO QUE NEM ENTRA NO JULGAMENTO
  // 48 · o grupo do gancho volta, brilhando
  {
    de: M.agora, virada: true, cam: push(1.0, 1.2, 960, 600, 1300, 600),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          {[200, 330, 460, 590].map((x, i) => <Em key={i} x={x} y={1000} s={1.1}><Silhueta cor="#6a6070" /></Em>)}
          {[1180, 1360, 1540].map((x, i) => (
            <Em key={i} x={x} y={1010} s={1.25}>
              <circle cx={0} cy={-110} r={150 + 10 * Math.sin(a * 4 + i)} fill="#fff3c4" opacity={0.6} />
              <Silhueta cor="#f6edd8" />
              {a < M.nem && <g transform="translate(0 -270)"><Interroga s={0.55} /></g>}
            </Em>
          ))}
          <PopIn a={a} t={M.nem} x={1360} y={560}><Placa texto="NEM ENTRA" tam={60} cor={COR.verm} /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("AQUELE GRUPO", M.grupo, 1360, 220, 74, 3)}</H>,
  },
  // 49 · "Jesus disse: Quem ouve a minha palavra, e crê naquele que me enviou, tem a vida eterna."
  {
    de: M.jesus - 0.1, cam: push(1.1, 1.22, 960, 500, 960, 470),
    cena: (a) => (
      <>
        <F n="monte" />
        <S_>
          <Brilho cx={960} cy={560} rx={560} ry={480} cor="#fff3c4" op={0.6 + 0.3 * k01(a, M.eterna, M.eterna + 0.4)} />
          <Ps id="jv" a={a} x={960} y={1140} s={1.8} {...JESUS} marcas expr="fala" boca={fala("J4", a) || undefined} maoE={[-170, -260]} maoD={[150, -200]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("OUVE E CRÊ", M.cre, 520, 300, 70, -3)}{ET("VIDA ETERNA", M.eterna, 1400, 300, 74, 3, COR.verm)}<Carimbo texto="JOÃO 5:24" de={q(M.ouve)} /></H>,
  },
  // 50 · "Não entra em juízo. Já passou da morte para a vida." — carimbo; a ovelha pula a linha da morte pra vida
  {
    de: M.naoE - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const t0 = M.passou, t1 = M.vida2 + 0.1;
      const [x, y] = arco(a, t0, t1, [520, 960], [1400, 960], 320, Easing.inOut(Easing.quad));
      const [sx, sy] = amassa(a, [t1], 0.25);
      return (
        <>
          <F n="novaTerra" />
          <S_>
            <rect x={-40} y={-40} width={1000} height={1160} fill="#4b4a55" opacity={0.55} />
            <path d="M960 -40 L960 1120" stroke={COR.tinta} strokeWidth={8} strokeDasharray="30 20" />
            <Txt x={480} y={760} t="MORTE" tam={80} cor="#efe6d2" />
            <Txt x={1440} y={760} t="VIDA" tam={90} cor="#3d5a2a" />
            <Ov a={a} x={x} y={y} s={1.4} ss={[sx, sy]} expr={a > t1 ? "ri" : "surpresa"} maoE={[-120, -230]} maoD={[120, -230]} />
            <Poeira a={a} de={t1} x={1400} y={960} s={1.6} />
            <CarimboGrande texto="NÃO ENTRA EM JUÍZO" a={a} de={M.naoE + 0.1} x={960} y={150} s={0.95} />
          </S_>
        </>
      );
    },
  },
  // 51 · "Como assim? Lembra dos livros? A sua dívida tava toda escrita ali." — o rolo da dívida
  {
    de: M.como - 0.1, cam: push(1.0, 1.1, 960, 520),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Ov a={a} x={420} y={1020} s={1.35} expr={a > M.divida ? "nervosa" : "surpresa"} suor={a > M.divida} olho={[14, -8]} />
          {a < M.divida - 0.1 && <PopIn a={a} t={M.livros - 0.1} x={1220} y={560} s={0.9}><LivroGrande w={700} h={460} /></PopIn>}
          {a >= M.divida - 0.1 && <PopIn a={a} t={M.divida - 0.1} x={1220} y={520} s={1.15}><Divida itens={DIVIDA} /></PopIn>}
        </S_>
      </>
    ),
    hud: () => <H>{ET("A SUA DÍVIDA", M.divida, 1220, 120, 74, 3, COR.verm)}</H>,
  },
  // 52 · "Mas na cruz, Jesus pegou essa conta e pregou junto com ele." — o rolo pregado na cruz
  {
    de: M.mas - 0.1, cam: push(1.0, 1.25, 960, 520, 960, 420),
    cena: (a) => {
      const hits = [M.pregou + 0.1, M.pregou + 0.45];
      const lt = congela(a, hits, 3);
      const n = hits.filter((h) => lt >= h).length;
      const [x, y] = arco(a, M.pegou, M.pregou, [1500, 900], [960, 330], 120, Easing.out(Easing.quad));
      return (
        <>
          <F n="golgota" />
          <S_>
            <g transform={`translate(${x} ${y}) scale(0.5) rotate(${a < M.pregou ? 8 : 2})`}><Divida itens={DIVIDA} /></g>
            {a > M.pregou && <g transform={`translate(960 ${150 + n * 20}) scale(1.2)`}><Prego /></g>}
            {hits.map((h, i) => <Impacto key={i} a={a} de={h} x={960} y={220} r={120} n={8} />)}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pregou + 0.1, M.pregou + 0.45], 12, 0.25),
    hud: () => <H>{ET("PREGOU NA CRUZ", M.pregou, 1460, 760, 70, 3, "#fff7e8", COR.verm)}<Carimbo texto="COLOSSENSES 2:14" de={q(M.pregou)} /></H>,
  },
  // 53 · "E gritou: está consumado. Tá pago." — luz, a dívida riscada e o carimbo PAGO (pico)
  {
    de: M.gritou - 0.1, cam: (a, de) => [ir(a, de, M.pago, 1.25, 1.55), 960, ir(a, de, M.pago, 420, 380)],
    cena: (a) => {
      const luz = k01(a, M.consumado - 0.1, M.consumado + 0.5);
      return (
        <>
          <F n="golgota" />
          <S_>
            <Brilho cx={960} cy={380} rx={700 * luz} ry={600 * luz} cor="#fff3c4" op={0.85 * luz} />
            <g transform="translate(960 380) scale(0.5) rotate(2)"><Divida itens={DIVIDA} riscado={k01(a, M.consumado, M.pago)} /></g>
            <g transform="translate(960 170) scale(1.2)"><Prego /></g>
            <CarimboGrande texto="PAGO" a={a} de={GOLPE_PAGO} x={960} y={400} s={1.6} />
            <QuadroImpacto a={a} t={GOLPE_PAGO} x={960} y={400} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [GOLPE_PAGO], 24, 0.5),
    hud: () => <H>{ET("“ESTÁ CONSUMADO”", M.consumado, 960, 140, 72, -2)}<Carimbo texto="JOÃO 19:30" de={q(M.consumado)} /></H>,
  },
  // 54 · "agora já não há nenhuma condenação para quem está em Cristo Jesus" — a sentença rasga; Jesus abraça a ovelha
  {
    de: M.porisso - 0.1, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => {
      const rasga = k01(a, M.nenhuma, M.nenhuma + 0.4);
      const emCristo = a > M.cristo - 0.3;
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {!emCristo && (
              <g transform="translate(960 480)">
                <g transform={`translate(${-60 * rasga} ${40 * rasga}) rotate(${-14 * rasga})`}><path d="M-300 -160 L0 -166 L-10 -40 L8 60 L-6 170 L-306 176 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} /><Txt x={-150} y={20} t="CONDE" tam={74} cor={COR.verm} /></g>
                <g transform={`translate(${60 * rasga} ${50 * rasga}) rotate(${12 * rasga})`}><path d="M0 -166 L300 -170 L306 172 L-6 170 L8 60 L-10 -40 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} /><Txt x={150} y={20} t="NAÇÃO" tam={74} cor={COR.verm} /></g>
              </g>
            )}
            {emCristo && (
              <>
                <Gloria a={a} x={960} y={420} r={140} pulso={0.3} />
                <Ps id="jab" a={a} x={1060} y={1020} s={1.5} {...JESUS} marcas expr="sorriso" maoE={[-200, -200]} maoD={[60, -130]} />
                <Ov a={a} x={850} y={1010} s={1.3} expr="ri" maoD={[100, -200]} />
              </>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NENHUMA CONDENAÇÃO", M.condenacao, 960, 170, 80, -2, COR.verm)}<Carimbo texto="ROMANOS 8:1" de={q(M.nenhuma)} /></H>,
  },
  // 55 · "o outro livro… É o livro da vida. O livro do Cordeiro… não por mérito… pela graça" — o nome em ouro
  {
    de: M.outro - 0.1, cam: push(1.0, 1.12, 960, 520, 1000, 480),
    cena: (a) => {
      const abre = a > M.vidaL - 0.2;
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {!abre && (
              <PopIn a={a} t={M.outro - 0.1} x={960} y={500} s={0.9}>
                <path d="M-200 -260 L200 -260 L210 260 L-210 260 Z" fill="#e2b44a" stroke={COR.tinta} strokeWidth={8} />
                <g transform="translate(0 -110) scale(0.7)"><Interroga cor="#fffaf0" /></g>
              </PopIn>
            )}
            {abre && (
              <g transform="translate(860 520) scale(1.05)">
                <ListaNomes titulo="LIVRO DA VIDA" nomes={["Abraão", "Raabe", "Pedro", "Zaqueu", a > M.graca - 0.1 ? "VOCÊ" : null]} destaque={4} brilho={k01(a, M.graca, M.graca + 0.4)} ouro={a > M.graca ? 4 : -1} />
              </g>
            )}
            {a > M.cordeiro - 0.1 && <PopIn a={a} t={M.cordeiro - 0.1} x={1480} y={300} s={1.4}><Carneiro /></PopIn>}
            {a > M.merito - 0.2 && a < M.graca - 0.1 && (
              <g>
                <PopIn a={a} t={M.merito - 0.2} x={1480} y={720}><Placa texto="MÉRITO" tam={60} /></PopIn>
                <path d="M1340 650 L1620 790 M1620 650 L1340 790" stroke={COR.verm} strokeWidth={16} strokeLinecap="round" opacity={k01(a, M.merito + 0.2, M.merito + 0.35)} />
              </g>
            )}
            {a > M.graca - 0.1 && <PopIn a={a} t={M.graca - 0.1} x={1480} y={720}><Placa texto="GRAÇA" tam={70} cor="#5a3a10" fundo="#f6dc8a" /></PopIn>}
            <Brilhos a={a} pts={[[600, 260, 22], [1220, 240, 26]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O LIVRO DO CORDEIRO", M.cordeiro, 960, 140, 70, -2, COR.verm)}<Carimbo texto="APOCALIPSE 21:27" de={q(M.cordeiro)} /></H>,
  },
  // 56 · "não chega naquele dia como réu. Chega como filho. Porque o juiz é o mesmo que pagou a sua conta."
  {
    de: M.porisso2 - 0.1, cam: push(1.0, 1.12, 960, 560, 900, 540),
    cena: (a) => {
      const filho = a > M.filho - 0.2;
      const vira = Math.abs(Math.cos(ir(a, M.chega2, M.filho, 0, Math.PI)));
      const juiz = a > M.juiz - 0.2;
      return (
        <>
          <F n={juiz ? "tronoGloria" : "tronoBranco"} />
          <S_>
            <Ov a={a} x={juiz ? 820 : 960} y={1010} s={1.5} expr={filho ? "ri" : "nervosa"} suor={!filho} maoE={[-60, -150]} maoD={juiz ? [100, -200] : [60, -150]} />
            <g transform={`translate(${juiz ? 820 : 960} 590) scale(${vira} 1)`}><Placa texto={filho ? "FILHO" : "RÉU"} tam={64} cor={filho ? "#3d5a2a" : COR.verm} /></g>
            {juiz && <Ps id="jj" a={a} x={1080} y={1020} s={1.5} {...JESUS} marcas expr="sorriso" brilho={0.3} maoE={[-220, -220]} maoD={[140, -240]} />}
            {a > M.pagou && <CarimboGrande texto="PAGO" a={a} de={M.pagou + 0.1} x={1450} y={330} s={0.8} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O JUIZ PAGOU A SUA CONTA", M.juiz, 960, 160, 70, -2, COR.verm)}</H>,
  },
  // ================================================================ FINAL
  // 57 · recapitulação: 3 vistos
  {
    de: M.ninguem - 0.1, virada: true, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const it = [
        { t: M.ninguem, x: 400, el: <g transform="translate(0 110)">{[-70, 0, 70].map((x) => <g key={x} transform={`translate(${x} 0) scale(0.7)`}><Silhueta /></g>)}</g>, txt: "NINGUÉM FALTA" },
        { t: M.livrosF, x: 960, el: <g transform="scale(0.3)"><LivroGrande /></g>, txt: "OS LIVROS ABREM" },
        { t: M.veredito - 0.3, x: 1520, el: <CarimboGrande texto="PAGO" a={a} de={M.veredito - 0.3} x={0} y={0} s={0.6} />, txt: "EM CRISTO: PAGO" },
      ];
      return (
        <>
          <F n="tronoGloria" />
          <S_>
            {it.map((c, i) => (
              <PopIn key={i} a={a} t={c.t} x={c.x} y={540} rot={(i - 1) * 4}>
                <rect x={-230} y={-230} width={460} height={460} rx={14} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
                {c.el}
                <Txt x={0} y={190} t={c.txt} tam={40} />
                <g transform="translate(170 -170)"><Visto s={0.9} /></g>
              </PopIn>
            ))}
          </S_>
        </>
      );
    },
  },
  // 58 · "Manda esse vídeo pra alguém… E comenta amém" — aviãozinho e comentários "AMÉM"; texto segura até o fim
  {
    de: M.manda - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const t0 = M.manda + 0.2, t1 = M.direito;
      const [x, y, g] = arco(a, t0, t1, [700, 640], [2100, 260], 300, Easing.in(Easing.quad));
      return (
        <>
          <F n="novaTerra" />
          <S_>
            <Ov a={a} x={560} y={1020} s={1.7} expr={a > M.comenta ? "ri" : "doce"} maoD={a < t0 + 0.3 ? [140, -260] : [110, -170]}
              objD={a > M.comenta ? <g transform="translate(20 -60) scale(0.9)"><Celular><Txt x={0} y={10} t="AMÉM" tam={26} cor={COR.verm} /></Celular></g> : undefined} />
            {a > t0 && a < t1 && <g transform={`translate(${x} ${y}) rotate(${g * 0.3 - 20}) scale(1.5)`}><Aviaozinho /></g>}
            {[0, 1, 2, 3, 4, 5].map((i) => <PopIn key={i} a={a} t={M.amem + i * 0.3} x={1240 + (i % 2) * 220} y={240 + i * 120} rot={i % 2 ? 3 : -3}><Placa texto={i % 3 === 2 ? "AMÉM 🙏" : "AMÉM"} tam={52} fundo={i % 2 ? "#fbf6ec" : COR.papelClaro} /></PopIn>)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA QUEM VOCÊ AMA", M.manda, 760, 170, 70, -2, COR.verm)}</H>,
  },
];
