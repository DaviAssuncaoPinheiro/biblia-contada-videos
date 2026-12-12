// Planos do ep. 15 — item 3 "Ezequias: Deus mudou a sentença por causa das lágrimas" (2Rs 20:1-6; Is 38).
import React from "react";
import { Easing } from "remotion";
import { arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { M as MO } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, passo } from "../04-como-vai-ser-o-ceu/kit";
import { Visto } from "../07-juizo-final/fx";
import { Coroa, Halo, Tit } from "../14-trombetas-nao-sao-o-fim/elenco";
import { boca, Escuro, F, k01, OndaVoz, ORA_P, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { bocaOdre, Cama, Coberta, EZEQUIAS, ISAIAS, Lagrima, Odre, Sentenca, VERDE, VERM } from "./elenco";
import { Voa } from "./planos1";
import { T, palavra as w, WORDS } from "./tempos";

type P2 = [number, number];
const ts = (b: string) => WORDS.words.filter((x) => x.block === b).map((x) => x.start);
export const M3_ = {
  ezequias: w("I3a", "Ezequias"), rei: w("I3a", "Rei"), juda: w("I3a", "Judá"), ficou: w("I3a", "Ficou"), doente: w("I3a", "doente"),
  profeta: w("I3b", "profeta"), isaias: w("I3b", "Isaías"), entrou: w("I3b", "entrou"), disse: w("I3b", "disse"), poe: w("I3b", "põe"), casa: w("I3b", "casa"), ordem: w("I3b", "ordem"), voce: w("I3b", "Você"), morrer: w("I3b", "morrer"),
  virou: w("I3c", "virou"), parede: w("I3c", "parede"), orou: w("I3c", "Orou"), chorou: w("I3c", "chorou"), muito: w("I3c", "muito"),
  saiu: w("I3d", "saiu"), antes: w("I3d", "antes"), atravessar: w("I3d", "atravessar"), patio: w("I3d", "pátio"), deus: w("I3d", "Deus"), mandou: w("I3d", "mandou"), voltar: w("I3d", "voltar"),
  ouvi: w("D2", "Ouvi"), oracao: w("D2", "oração"), vi: w("D2", "Vi"), lagrimas: w("D2", "lágrimas"), curar: w("D2", "curar"), eu: w("D2", "Eu"), acrescentar: w("D2", "acrescentar"), quinze: w("D2", "quinze"), anos: w("D2", "anos"), vida: w("D2", "vida"),
  vi2: w("I3e", "Vi"), lagrimas2: w("I3e", "lágrimas"), chegaram: w("I3e", "chegaram"), deusE: w("I3e", "Deus"), antesE: w("I3e", "antes"), profetaE: w("I3e", "profeta"), sair: w("I3e", "sair"), casaE: w("I3e", "casa"),
};
const M = M3_;
const PALIDO = "#d9cfa6";

/** quarto com a cama; Ezequias deitado (cabeça na esquerda, no travesseiro) */
const Leito: React.FC<{ a: number; x?: number; expr?: "triste" | "chora" | "espanto" | "sorri" | "olhos-fechados" | "calmo"; pele?: string; lagrima?: number; olho?: P2; costas?: boolean; arfa?: number }> = ({ a, x = 760, expr = "triste", pele = PALIDO, lagrima = 0, olho = [0, 12], costas, arfa = 4 }) => (
  <Em x={x} y={1000}>
    <Cama />
    {costas ? (
      // de costas, virado pra parede: só a nuca e a coroa aparecem
      <g transform="translate(-262 -246)" stroke={MO.linha} strokeWidth={4} strokeLinejoin="round">
        <circle r={56} fill="#5a3923" />
        <path d="M-20 -50 C10 -66 40 -40 46 -10" fill="none" strokeWidth={3} opacity={0.5} />
        <g transform="translate(-28 -30) rotate(-80) scale(0.4)"><Coroa /></g>
      </g>
    ) : (
      <g transform="translate(50 -235) rotate(-90)"><Ps id="ezL" a={a} x={0} y={0} s={1.05} {...EZEQUIAS} cabeca="nenhum" pele={pele} expr={expr} lagrima={lagrima} olho={olho} /></g>
    )}
    <Coberta arfa={Math.sin(a * 2) * arfa} cor="#9d82b5" />
  </Em>
);

export const PLANOS3: Plano[] = [
  // ============ ITEM 3 · EZEQUIAS ============
  // 30 · "Ezequias. Rei de Judá."
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => (
      <>
        <F n="patio" />
        <S_>
          <Halo x={960} y={420} r={240 * k01(a, M.rei, M.juda + 0.3)} op={0.6} />
          <Ps id="ez30" a={a} x={960} y={1110} s={2.0} {...EZEQUIAS} expr="sorri" olho={[0, -6]} maoE={[-96, -176]} maoD={[96, -176]} />
          <Brilhos a={a} pts={a > M.rei ? [[860, 330, 16], [1080, 320, 14]] : []} />
        </S_>
      </>
    ),
  },
  // 31 · "Ficou doente."
  {
    de: M.ficou - 0.12, cam: push(1.05, 1.1, 760, 680),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <Escuro k={0.18 * k01(a, M.ficou, M.doente + 0.4)} cor="#5a6b4a" />
          <Leito a={a} expr="triste" pele={a > M.doente ? PALIDO : "#ecbd96"} olho={[0, 10]} />
          {a > M.doente && [0, 1, 2].map((i) => { const k = ((a - M.doente) * 0.9 + i / 3) % 1; return <Em key={i} x={430 + i * 30} y={650 - k * 120} s={0.2} op={1 - k}><Lagrima /></Em>; })}
        </S_>
      </>
    ),
  },
  // 32 · "O profeta Isaías entrou e disse: põe a sua casa em ordem. Você vai morrer."
  {
    de: T.I3b - 0.1, cam: (a) => camEntre(a, M.poe - 0.2, M.morrer + 0.5, [1.0, 960, 540], [1.08, 1040, 540]),
    tremor: (a) => tremor(a, [M.morrer + 0.15], 22, 0.45),
    cena: (a) => {
      const x = ir(a, T.I3b, M.entrou + 0.5, 2100, 1420, Easing.out(Easing.cubic));
      const morte = a > M.morrer - 0.05;
      return (
        <>
          <F n="quarto" />
          <S_>
            <Escuro k={0.32 * k01(a, M.voce, M.morrer + 0.2)} />
            <Leito a={a} expr={morte ? "espanto" : "triste"} olho={[0, -8]} />
            <Ps id="is32" a={a} x={x} y={1100 - (a < M.entrou + 0.5 ? passo(a, 2.2) * 14 : 0)} s={1.85} {...ISAIAS} expr={a > M.disse ? "fala" : "firme"} boca={boca(a, "I3b")} olho={[-16, 6]} maoE={[-66, -128]} maoD={a > M.poe ? [-90, -230] : [66, -128]} dedoD={a > M.poe} cajado={a < M.poe} />
            {morte && <Em x={1140} y={430} s={0.62 * (0.8 + 0.2 * mola(a, M.morrer - 0.05, { damping: 10, stiffness: 220 }))} rot={-4}><Sentenca txt="MORTE" k={k01(a, M.morrer - 0.05, M.morrer + 0.2)} /></Em>}
            <QuadroImpacto a={a} t={M.morrer + 0.15} x={1140} y={430} r={300} />
          </S_>
        </>
      );
    },
  },
  // 33 · "Ezequias virou o rosto pra parede. Orou."
  {
    de: T.I3c - 0.1, cam: (a) => camEntre(a, T.I3c, M.orou + 0.6, [1.0, 900, 600], [1.12, 760, 680]),
    cena: (a) => {
      const costas = a > M.virou + 0.15;
      return (
        <>
          <F n="quarto" />
          <S_>
            <Escuro k={0.2} />
            <Leito a={a} x={1180} costas={costas} expr="chora" lagrima={1} olho={[0, 0]} />
            {/* Isaías saindo pela esquerda */}
            <Ps id="is33" a={a} x={ir(a, T.I3c, M.parede + 0.4, 480, -220)} y={1100 - passo(a, 2.2) * 14} s={1.75} esp {...ISAIAS} expr="triste" olho={[-16, 0]} cajado />
            {a > M.orou - 0.1 && <Halo x={920} y={720} r={170 * k01(a, M.orou - 0.1, M.orou + 0.5)} op={0.6} />}
            {a > M.orou - 0.1 && [0, 1, 2].map((i) => { const k = ((a - M.orou) * 0.7 + i / 3) % 1; return <Em key={i} x={920 + Math.sin(k * 6 + i) * 30} y={720 - k * 520} s={0.6 + k * 0.4} op={(1 - k) * 0.9}><circle r={14} fill="#fff1c4" stroke={MO.linha} strokeWidth={3} /></Em>; })}
          </S_>
        </>
      );
    },
  },
  // 34 · "E chorou muito." — do lado da parede: o rosto dele, as lágrimas no travesseiro
  {
    de: M.chorou - 0.25, cam: (a) => camEntre(a, M.chorou - 0.25, M.muito + 0.6, [1.9, 560, 640], [2.1, 560, 650], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <Escuro k={0.25} />
          <Leito a={a} expr="chora" lagrima={1} olho={[0, 6]} arfa={10} />
          {[0, 1, 2, 3, 4, 5].map((i) => { const k = ((a - M.chorou + 0.25) * 1.3 + i / 6) % 1; return <Em key={i} x={470 + (i % 2) * 40} y={680 + k * 90} s={0.18} op={1 - k}><Lagrima /></Em>; })}
          <ellipse cx={500} cy={790} rx={70 * k01(a, M.chorou, M.muito + 0.6)} ry={14} fill="#a9d4ec" opacity={0.7} />
        </S_>
      </>
    ),
  },
  // 35 · "Isaías saiu. E antes de atravessar o pátio, Deus mandou ele voltar:"
  {
    de: T.I3d - 0.1, cam: (a) => camEntre(a, T.I3d, M.voltar + 0.4, [1.0, 1100, 540], [1.06, 880, 560]),
    tremor: (a) => tremor(a, [M.deus], 14, 0.3),
    cena: (a) => {
      const para = M.deus - 0.05;
      const x = a < para ? ir(a, M.saiu - 0.4, para, 1700, 920, (v) => v) : 920 + 300 * Easing.in(Easing.quad)(k01(a, M.voltar, M.voltar + 0.9));
      const volta = a > M.mandou;
      const anda = a < para || a > M.voltar;
      return (
        <>
          <F n="patio" />
          <S_>
            <path d={`M1700 1000 L${Math.max(x, 920)} 1000`} stroke={MO.linha} strokeWidth={5} strokeDasharray="12 16" opacity={0.5} strokeLinecap="round" />
            <path d="M300 1000 L900 1000" stroke={VERM} strokeWidth={5} strokeDasharray="12 16" opacity={0.4 * k01(a, M.atravessar, M.patio + 0.3)} strokeLinecap="round" />
            {a > para && <g opacity={k01(a, para, para + 0.3)}><Raios cx={x} cy={-100} de={60} ate={120} n={16} r0={100} r1={1100} op={0.5} achata={1} seed={2} cor="#f0c768" /><Halo x={x} y={600} r={260} op={0.6} /></g>}
            <Ps id="is35" a={a} x={x} y={1100 - (anda ? passo(a, 2.4) * 14 : 0)} s={1.75} esp={!volta} {...ISAIAS} expr={a > para ? "espanto" : "calmo"} olho={a > para ? [0, -22] : [-16, 0]} cajado />
            {a > para && <PopIn a={a} t={para} x={x + 30} y={330}><Tit x={0} y={0} t="!" tam={160} cor={VERM} /></PopIn>}
          </S_>
        </>
      );
    },
  },
  // 36 · D2 "Ouvi a tua oração. Vi as tuas lágrimas. Eu vou te curar." (2Rs 20:5)
  {
    de: T.D2 - 0.1, cam: (a) => camEntre(a, T.D2, M.curar + 0.5, [1.0, 960, 540], [1.06, 900, 560]),
    tremor: (a) => tremor(a, [M.curar + 0.1], 12, 0.3),
    cena: (a) => {
      const cura = k01(a, M.curar, M.curar + 0.6);
      const [bx, by] = bocaOdre(1.2);
      return (
        <>
          <F n="quarto" />
          <S_>
            <g opacity={0.8}><Raios cx={1300} cy={-200} de={90} ate={150} n={22} r0={200} r1={1500} op={0.5} achata={1} seed={6} cor="#f0c768" /></g>
            <Halo x={1300} y={300} r={340} op={0.85} />
            <OndaVoz a={a} x={1300} y={260} ts={ts("D2")} r={240} />
            <Leito a={a} x={720} expr={cura > 0.5 ? "sorri" : a > M.ouvi ? "espanto" : "chora"} pele={cura > 0.5 ? "#ecbd96" : PALIDO} lagrima={cura > 0.5 ? 0 : 1} olho={[0, -14]} />
            {a > M.vi - 0.1 && <PopIn a={a} t={M.vi - 0.1} x={1300} y={420}><Odre s={1.2} luz={1} /></PopIn>}
            {[0, 1, 2].map((i) => <Voa key={i} a={a} t0={M.lagrimas - 0.3 + i * 0.22} t1={M.lagrimas + 0.45 + i * 0.22} p0={[400, 700]} p1={[1300 + bx, 420 + by]} h={200} s={0.6} />)}
            <Impacto a={a} de={M.curar + 0.1} x={500} y={740} r={140} />
            <Brilhos a={a} pts={cura > 0.5 ? [[380, 600, 18], [640, 640, 16], [520, 520, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 37 · "E vou acrescentar quinze anos à tua vida." — a sentença muda
  {
    de: M.acrescentar - 0.35, cam: push(1.0, 1.06, 1100, 520),
    tremor: (a) => tremor(a, [M.quinze + 0.05, M.vida], 18, 0.35),
    cena: (a) => {
      const pula = a > M.anos;
      return (
        <>
          <F n="quarto" />
          <S_>
            <Halo x={1260} y={480} r={360} op={0.8} />
            <Em x={1260} y={500} s={0.82} rot={-3}><Sentenca txt="MORTE" risca={k01(a, M.acrescentar, M.quinze)} /></Em>
            <CarimboGrande texto="+15 ANOS" a={a} de={M.quinze} x={1260} y={560} rot={-9} s={0.62} cor={VERDE} />
            <Em x={500} y={1000}><Cama /></Em>
            <Ps id="ez37" a={a} x={560} y={1080 - (pula ? Math.abs(Math.sin((a - M.anos) * 6)) * 40 : 0)} s={1.85} {...EZEQUIAS} expr={pula ? "sorri" : "espanto"} olho={[16, -14]} maoE={pula ? [-112, -300] : [-66, -128]} maoD={pula ? [112, -300] : [66, -128]} />
            <Brilhos a={a} pts={a > M.vida ? [[1000, 260, 18], [1520, 240, 16], [1560, 760, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 38 · "Vi as tuas lágrimas."
  {
    de: T.I3e - 0.1, cam: (a) => camEntre(a, T.I3e, M.lagrimas2 + 0.8, [1.0, 960, 540], [1.12, 960, 520]),
    cena: (a) => (
      <>
        <F n="ep14/gloria" />
        <S_>
          <Halo x={960} y={520} r={380} op={0.9} />
          <Em x={960} y={540 + Math.sin(a * 1.5) * 10} s={4 * (0.85 + 0.15 * mola(a, T.I3e, { damping: 10, stiffness: 180 }))} rot={Math.sin(a) * 4}><Lagrima luz={0.6} /></Em>
          <Brilhos a={a} pts={[[700, 340, 16], [1220, 360, 16], [1200, 760, 12]]} />
        </S_>
      </>
    ),
  },
  // 39 · "Elas chegaram em Deus antes do profeta sair da casa." — a corrida: a lágrima sobe, o profeta ainda tá lá dentro
  {
    de: M.chegaram - 0.25, cam: push(1.0, 1.04, 960, 540),
    tremor: (a) => tremor(a, [M.deusE + 0.1], 12, 0.3),
    cena: (a) => {
      const t0 = M.chegaram - 0.15, t1 = M.deusE + 0.1;
      const xi = ir(a, M.chegaram - 0.25, M.casaE + 0.5, 1560, 1180, (v) => v);
      return (
        <>
          <F n="patio" />
          <S_>
            {/* céu: Deus recebe */}
            <Halo x={1000} y={60} r={280 + 80 * pk(a, t1, 0.5)} op={0.9} />
            <Voa a={a} t0={t0} t1={t1} p0={[1730, 380]} p1={[1000, 110]} h={120} s={1.1} luz={1} />
            {a > t1 && <PopIn a={a} t={t1} x={1000} y={170}><Visto s={1.6} /></PopIn>}
            <Impacto a={a} de={t1} x={1000} y={110} r={130} />
            {/* o profeta ainda andando até a porta da casa do rei */}
            <Ps id="is39" a={a} x={xi} y={1080 - passo(a, 2.2) * 12} s={1.45} esp {...ISAIAS} expr="calmo" olho={[16, 0]} cajado />
                        {a > M.sair && <PopIn a={a} t={M.sair} x={xi} y={440} rot={4}><Tit x={0} y={0} t="AINDA AQUI" tam={56} cor={VERM} /></PopIn>}
          </S_>
        </>
      );
    },
  },
];
void ORA_P; void arco;
