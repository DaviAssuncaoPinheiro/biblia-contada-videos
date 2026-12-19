// Planos do ep. 18 — PARTE 3: item 2 "FAZER MILAGRE" (I2a–I2f, de T.I2a até T.I3a).
// Palco escuro com holofote contido → o vulto de Judas entra na luz (re-gancho) → plateia aplaudindo, diabinho de fumaça (MT 7:22)
// → o holofote procura… silêncio… JUDAS (golpe principal) → estrada de dia: Jesus manda os doze, Judas no meio (MT 10:1-4)
// → o poder passou pela mão; no peito, no lugar do coração, a bolsa (JO 12:6) → volta à Ovelha de terno: a mão brilha, o coração tem cadeado.
// Item 2 um pouco mais dessaturado que o item 1 (filtro do plano). Tudo ancorado em palavra (w/wf); nada de segundo solto.
import React from "react";
import { Easing } from "remotion";
import { Carimbo, COR } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { acao, arco, balanco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, Em, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { k01 } from "../07-juizo-final/fx";
import { ET, H, Plano, pulso, S_, T, w, wf } from "./comum";
import { fala } from "./tempos";
import {
  BolsaMoedas, Defs3, DiabinhoFumaca, Estrada, FundoFrio, Holofote, JESUS2, Judas, JudasEm, LuzMao, Microfone, Moeda, OvT, PalcoFundo, Plateia, Puf, RaioX,
} from "./elenco3";
import { Ps } from "./comum";
import { CoracaoCadeado18 } from "./elenco2"; // o mesmo coração do item 1 (callback)

type Pt = [number, number];

const M = {
  // I2a
  dois: w("I2a", "Dois:"), fazer: w("I2a", "fazer"), milagre: w("I2a", "milagre"), nome: w("I2a", "nome"), dele: w("I2a", "dele."),
  e: w("I2a", "E"), aqui: w("I2a", "aqui"), entra: w("I2a", "entra"), judas: w("I2a", "Judas."), judasF: wf("I2a", "Judas."),
  // I2b
  jesusB: w("I2b", "Jesus"), disse: w("I2b", "disse"), naquele: w("I2b", "naquele"), dia: w("I2b", "dia"), muitos: w("I2b", "muitos"), falar: w("I2b", "falar:"),
  senhor: w("I2b", "Senhor,"), gente: w("I2b", "gente"), expulsou: w("I2b", "expulsou"), demonio: w("I2b", "demônio"), teu: w("I2b", "teu"), nomeB: w("I2b", "nome."), fimB: wf("I2b", "nome."),
  // I2c
  sabe: w("I2c", "Sabe"), quem: w("I2c", "quem"), tambem: w("I2c", "também"), expulsouC: w("I2c", "expulsou"), demonioC: w("I2c", "demônio?"), demonioCF: wf("I2c", "demônio?"),
  judasC: w("I2c", "Judas."), judasCF: wf("I2c", "Judas."),
  // I2d
  jesusD: w("I2d", "Jesus"), mandou: w("I2d", "mandou"), doze: w("I2d", "doze"), expulsar: w("I2d", "expulsar"), demonios: w("I2d", "demônios."),
  eD: w("I2d", "E"), judasD: w("I2d", "Judas"), tava: w("I2d", "tava"), meio: w("I2d", "meio."), mateus: w("I2d", "Mateus"), dez: w("I2d", "dez."),
  // I2e
  poder: w("I2e", "poder"), passou: w("I2e", "passou"), maoE: w("I2e", "mão"), deleE: w("I2e", "dele."), mas: w("I2e", "Mas"), coracaoE: w("I2e", "coração"),
  tavaE: w("I2e", "tava"), bolsa: w("I2e", "bolsa"), dinheiro: w("I2e", "dinheiro."), dinheiroF: wf("I2e", "dinheiro."),
  // I2f
  deus: w("I2f", "Deus"), pode: w("I2f", "pode"), usar: w("I2f", "usar"), tua: w("I2f", "tua"), maoF: w("I2f", "mão…"), maoFF: wf("I2f", "mão…"),
  sem: w("I2f", "sem"), nunca: w("I2f", "nunca"), ter: w("I2f", "ter"), teuF: w("I2f", "teu"), coracaoF: w("I2f", "coração."), fimF: wf("I2f", "coração."),
};

// ---------------------------------------------------------------- cortes (início de cada plano)
const C = {
  p1: T.I2a - 0.12, // palco: "Dois: fazer milagre"
  p2: M.nome - 0.13, // close: "no nome dele" → "E aqui entra o Judas" (câmera abre, o vulto entra)
  p3: T.I2b - 0.04, // plateia aplaudindo
  p4: M.falar - 0.06, // diabinho / "Senhor, a gente expulsou demônio" (puf)
  p5: M.expulsou + 0.64, // "no teu nome": ela agradece os aplausos
  p6: T.I2c - 0.1, // o holofote procura… silêncio
  p7: M.judasC, // corte seco: JUDAS
  p8: T.I2d - 0.08, // estrada: Jesus manda os doze
  p9: M.demonios + 0.5, // câmera desce pela fila até Judas
  p10: T.I2e - 0.05, // a mão de Judas com o poder
  p11: M.mas - 0.05, // o peito: a bolsa no lugar do coração
  p12: T.I2f - 0.08, // volta ao palco: a mão brilha
  p13: M.sem - 0.04, // o peito dela: coração com cadeado
};

const OX = 760, OY = 930, OS = 1.7; // a Ovelha de terno no palco (planos 1–2)
const SAT = "saturate(0.8)";
const FRIO = "saturate(0.72) hue-rotate(6deg)";
const vozOv = (a: number) => fala("I2b", a);
const MIC = <g transform="rotate(25) scale(0.8)"><Microfone /></g>;
const MIC_E: Pt = [-46, -118];
const lerpPt = (p: Pt, q2: Pt, k: number): Pt => [p[0] + (q2[0] - p[0]) * k, p[1] + (q2[1] - p[1]) * k];
const respira = (a: number, k = 0) => 1 + 0.012 * Math.sin(a * 2.4 + k);

/** camada de cena com os filtros da parte 3 */
const Cena: React.FC<{ children: React.ReactNode }> = ({ children }) => <S_ tinta={false}><Defs3 />{children}</S_>;

// ================================================================== Vulto (silhueta de Judas + a bolsa)
const Vulto: React.FC<{ x: number; y: number; s: number; aro: number; glint: number; ang: number }> = ({ x, y, s, aro, glint, ang }) => (
  <g filter="url(#t2)">
    {aro > 0.01 && <g transform="translate(-8 -3)" filter="url(#aro3)" opacity={aro}><Em x={x} y={y} s={s}><Judas id="v3a" expr="calmo" semBolsa vira={-0.3} /></Em></g>}
    <g filter="url(#silh3)"><Em x={x} y={y} s={s}><Judas id="v3b" expr="calmo" semBolsa vira={-0.3} maoE={[-62, -124]} maoD={[60, -126]} /></Em></g>
    <Em x={x} y={y} s={s}>
      <g transform={`translate(-30 -156) rotate(${ang}) scale(0.62)`}>
        <g filter="url(#esc3)"><BolsaMoedas /></g>
        {glint > 0.02 && <path opacity={Math.min(1, glint)} d="M26 30 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill="#f4f2ea" stroke={COR.tinta} strokeWidth={2} />}
      </g>
    </Em>
  </g>
);

// ================================================================== palco
type OvPalco = { x: number; y: number; s: number; expr?: React.ComponentProps<typeof OvT>["expr"]; maoD?: Pt; maoE?: Pt; olho?: Pt; incl?: number; vira?: number; boca?: number; orelha?: number; reacao?: boolean; ss?: Pt; mic?: boolean; objPeito?: React.ReactNode };
const ovPalco = (a: number, id: string, o: OvPalco) => (
  <g filter="url(#t2)">
    <OvT id={id} a={a} x={o.x} y={o.y} s={o.s} ss={o.ss ?? [1, respira(a)]} expr={o.expr ?? "feliz"} maoE={o.maoE ?? MIC_E} objE={o.mic === false ? undefined : MIC}
      maoD={o.maoD} olho={o.olho} incl={o.incl} vira={o.vira} boca={o.boca} orelha={o.orelha} reacao={o.reacao} objPeito={o.objPeito} />
  </g>
);
/** palco: fundo → (atrás) → ovelha → escurecimento → holofote (screen) → (frente) */
const cenaPalco = (o: { hol: number; holOp?: number; casa?: number; escuro?: number; atras?: React.ReactNode; ovelha: React.ReactNode; frente?: React.ReactNode; holR?: number }) => (
  <Cena>
    <PalcoFundo luz={o.casa ?? 0.15} />
    {o.atras}
    {o.ovelha}
    {(o.escuro ?? 0) > 0 && <rect x={-100} y={-100} width={2120} height={1300} fill="#140f18" opacity={o.escuro} />}
    <Holofote x0={o.hol + 90} x1={o.hol} r={o.holR ?? 300} op={o.holOp ?? 1} />
    {o.frente}
  </Cena>
);
/** mão estendida: do lado até esticada, com antecipação */
const maoEstende = (a: number, t: number): Pt => {
  const k = acao(a, t, 0, 1, { prep: 0.2, dur: 0.16, recuo: 0.12, sobra: 0.08 });
  return lerpPt([70, -62], [126, -150], Math.max(0, Math.min(1.1, k)));
};

// ================================================================== Judas de perto (frio)
const verde = (op: number) => <rect x={-100} y={-100} width={2120} height={1300} fill="#8fb8a0" opacity={op} style={{ mixBlendMode: "multiply" }} />;

export const PLANOS_3: Plano[] = [
  // 1 · "Dois: fazer milagre no nome dele." — palco escuro, holofote contido; a Ovelha de terno com microfone estende a mão; a mão acende em "milagre"
  {
    de: C.p1, virada: true, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 940, 560], [1.07, 900, 580]),
    cena: (a) => {
      const mao = maoEstende(a, M.fazer);
      const luz = k01(a, M.milagre - 0.05, M.milagre + 0.35);
      const hx = OX + OS * mao[0], hy = OY + OS * mao[1];
      return cenaPalco({
        hol: OX,
        ovelha: <>
          {ovPalco(a, "o3a", { x: OX, y: OY, s: OS, expr: a > M.milagre - 0.1 ? "ri" : "feliz", maoD: mao, olho: a > M.fazer - 0.1 ? [16, -2] : [0, 0], incl: -3 + 2 * Math.sin(a * 1.3) })}
        </>,
        frente: <>
          <LuzMao x={hx} y={hy} r={110} k={luz * (0.85 + 0.15 * Math.sin(a * 9))} cor="#f6dc9c" />
          <Brilhos a={a} pts={luz > 0.5 ? [[hx + 70, hy - 60, 14], [hx + 30, hy + 70, 11], [hx + 110, hy + 10, 9]] : []} cor="#fbecc0" />
          <Plateia a={a} y={1035} n={9} s={0.95} escuro={0.62} seed={1} />
        </>,
      });
    },
  },
  // 2 · "no nome dele. E aqui entra o Judas." — close: ela ajeita a gravata (orgulho); em "aqui" a câmera abre para a direita; em "Judas" o vulto entra na luz
  {
    de: C.p2, filtro: () => SAT,
    cam: (a) => a < M.aqui ? camEntre(a, C.p2, M.aqui, [1.74, 820, 560], [1.82, 820, 550]) : camEntre(a, M.aqui, M.judas + 0.1, [1.82, 820, 550], [1.12, 1030, 590], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const gravata = k01(a, M.nome - 0.1, M.nome + 0.15) * (1 - k01(a, M.e - 0.2, M.e + 0.1));
      const mao: Pt = lerpPt([126, -150], [10, -122], gravata);
      if (gravata > 0.9) mao[0] += 5 * Math.sin((a - M.dele) * 26) * k01(a, M.dele - 0.05, M.dele + 0.05) * (1 - k01(a, M.dele + 0.45, M.dele + 0.6));
      const viu = a > M.judas + 0.12;
      const olha = k01(a, M.aqui - 0.05, M.aqui + 0.1);
      const vira = 0.55 * k01(a, M.aqui + 0.06, M.aqui + 0.3);
      // o vulto: anda da direita até a borda da luz e para em "Judas"
      const vx = ir(a, M.entra - 0.25, M.judas + 0.05, 1760, 1190, Easing.out(Easing.cubic));
      const anda = a > M.entra - 0.25 && a < M.judas + 0.05;
      const vy = 925 - (anda ? Math.abs(Math.sin((a - M.entra) * 10)) * 8 : 0);
      const luzMao = 1 - k01(a, M.nome - 0.1, M.nome + 0.3);
      return cenaPalco({
        hol: OX, holR: 330,
        ovelha: <>
          {ovPalco(a, "o3b", {
            x: OX, y: OY, s: OS, expr: viu ? "surpresa" : a > M.e - 0.1 ? "feliz" : "ri", maoD: mao, reacao: viu && a < M.judas + 0.7, orelha: viu ? 0.3 : 0,
            olho: [24 * olha, -2 * olha], vira, incl: viu ? 0 : -4 + 2 * Math.sin(a * 1.3),
          })}
          {a > M.entra - 0.3 && <Vulto x={vx} y={vy} s={1.42} aro={k01(a, M.judas - 0.25, M.judas + 0.1)} glint={pulso(a, [M.judas + 0.1], 3)} ang={balanco(a, [M.judas + 0.05], 9, 1.8, 3)} />}
        </>,
        frente: <>
          <LuzMao x={OX + OS * mao[0]} y={OY + OS * mao[1]} r={100} k={luzMao * 0.7} cor="#f6dc9c" />
          <Plateia a={a} y={1035} n={9} s={0.95} escuro={0.62} seed={1} />
        </>,
      });
    },
  },
  // 3 · "Jesus disse que naquele dia muitos vão falar:" — a plateia aplaude (de costas, em primeiro plano); ela agradece de braço aberto
  {
    de: C.p3, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.04, 960, 560], [1.1, 920, 590]),
    cena: (a) => {
      const bracos = k01(a, M.muitos - 0.2, M.muitos + 0.15);
      return cenaPalco({
        hol: 900, holR: 260, casa: 0.3,
        ovelha: ovPalco(a, "o3c", {
          x: 900, y: 830, s: 1.4, expr: "ri", maoE: [-104, -168], maoD: lerpPt([96, -150], [110, -190], bracos), incl: 3 * Math.sin(a * 2), olho: [0, -6],
        }),
        frente: <>
          <Brilhos a={a} pts={[[640, 470, 13], [1160, 430, 11], [1230, 600, 10]]} cor="#fbecc0" />
          <Plateia a={a} y={935} n={9} s={1.0} palmas={1} escuro={0.48} seed={3} x0={80} x1={1840} />
          <Plateia a={a + 0.13} y={1060} n={6} s={1.4} palmas={0.5 + 0.5 * bracos} escuro={0.56} seed={5} x0={120} x1={1800} />
        </>,
      });
    },
  },
  // 4 · "Senhor, a gente expulsou demônio" — ela aponta a mão para um diabinho de fumaça; em "expulsou": puf, ele foge. Carimbo MT 7:22
  {
    de: C.p4, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.06, 900, 560]),
    hud: () => <H><Carimbo texto="MT 7:22" de={q(M.senhor + 0.25)} /></H>,
    cena: (a) => {
      const t = M.expulsou;
      const mao = maoEstende(a, M.senhor - 0.25);
      const hx = 600 + 2.1 * mao[0], hy = 1060 + 2.1 * mao[1];
      const fuga = (b: number): [number, number] => { const [x, y] = arco(b, t + 0.02, t + 0.4, [1090, 640], [2080, 240], 120, Easing.in(Easing.quad)); return [x, y]; };
      const [dx, dy] = a < t ? [1090 + 10 * Math.sin(a * 3), 640 + 14 * Math.sin(a * 2.3)] : fuga(a);
      const medo = k01(a, M.senhor - 0.3, M.senhor);
      const flash = pulso(a, [t], 5);
      return cenaPalco({
        hol: 640, holR: 330,
        ovelha: ovPalco(a, "o3d", {
          x: 600, y: 1060, s: 2.1, expr: a > t + 0.15 ? "ri" : a > M.senhor - 0.12 ? "fala" : "firme", boca: a > t + 0.15 ? undefined : vozOv(a), maoD: mao, olho: [22, -10], incl: -2,
        }),
        frente: <>
          <LuzMao x={hx} y={hy} r={120} k={Math.min(1, 0.35 * k01(a, M.senhor - 0.25, M.senhor) + 0.9 * flash)} cor="#f6dc9c" />
          {a > t && a < t + 0.5 && <Rastro pos={fuga} a={a} larg={50} cor="#4a3d55" />}
          {a < t + 0.6 && <Em x={dx} y={dy} s={2.0} rot={a > t ? 30 : 4 * Math.sin(a * 5)}><g filter="url(#t2)"><DiabinhoFumaca a={a} medo={medo} /></g></Em>}
          <g filter="url(#t2)"><Puf a={a} t={t} x={1090} y={560} s={1.6} /></g>
        </>,
      });
    },
  },
  // 5 · "no teu nome." — ela levanta o microfone, de olhos fechados, orgulhosa; plateia aplaude na frente
  {
    de: C.p5, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.3, 820, 600], [1.42, 820, 580]),
    cena: (a) => {
      const sobe = acao(a, C.p5 + 0.12, 0, 1, { prep: 0.15, dur: 0.18 });
      return cenaPalco({
        hol: 820, holR: 320, casa: 0.25,
        ovelha: ovPalco(a, "o3e", {
          x: 820, y: 930, s: 1.7, expr: a < M.fimB ? "fala" : "ri", boca: vozOv(a), maoE: lerpPt(MIC_E, [-104, -176], sobe), maoD: [96, -100], incl: -5 + 3 * Math.sin(a * 2.2), olho: [0, -8],
        }),
        frente: <>
          <Brilhos a={a} pts={[[600, 470, 14], [1040, 430, 12], [1080, 600, 10]]} cor="#fbecc0" />
          <Plateia a={a} y={1000} n={6} s={1.3} palmas={1} escuro={0.55} seed={2} x0={200} x1={1500} />
        </>,
      });
    },
  },
  // 6 · "Sabe quem também expulsou demônio?" — o holofote deixa a ovelha e procura à direita; para num chão vazio. Silêncio visual: só os olhos dela mexem
  {
    de: C.p6, filtro: () => SAT,
    cam: (a) => camEntre(a, C.p6, M.demonioC + 0.2, [1.0, 960, 540], [1.05, 1000, 560]),
    cena: (a) => {
      const hol = ir(a, M.quem - 0.05, M.demonioC + 0.1, 560, 1380, Easing.inOut(Easing.cubic));
      const parado = a > M.demonioC + 0.2;
      const olhoX = ir(a, M.quem, M.demonioC + 0.1, 0, 16) + (parado ? ir(a, M.demonioCF - 0.15, M.demonioCF + 0.05, 0, 10) : 0);
      const escuro = 0.42 * k01(a, M.quem, M.tambem + 0.2);
      const at = parado ? M.demonioC + 0.2 : a; // congela a respiração no silêncio
      return cenaPalco({
        hol, escuro, holR: 270,
        ovelha: ovPalco(at, "o3f", { x: 560, y: 900, s: 1.45, expr: "feliz", maoD: [72, -70], olho: [olhoX, -2], vira: 0.15, ss: [1, respira(at)] }),
        frente: <Plateia a={at} y={1040} n={9} s={0.9} escuro={0.66} seed={4} />,
      });
    },
  },
  // 7 · "Judas." — CORTE SECO: close em Judas (luz fria), hit-stop + tremor (golpe principal), etiqueta JUDAS
  {
    de: C.p7, filtro: () => FRIO,
    cam: (a) => camEntre(a, C.p7, C.p7 + 0.16, [1.0, 1150, 560], [1.08, 1180, 540], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [C.p7], 20, 0.45),
    hud: () => <H>{ET("JUDAS", C.p7, 560, 600, 110, -4, COR.verm)}</H>,
    cena: (a) => {
      const al = congela(a, [C.p7], 6);
      return (
        <Cena>
          <FundoFrio x={1250} />
          <QuadroImpacto a={a} t={C.p7} x={1250} y={515} r={430} />
          <g filter="url(#t2)">
            <JudasEm id="jud3a" a={al} x={1250} y={1320} s={2.7} expr={al > C.p7 + 0.5 ? "calmo" : "firme"} incl={2 * Math.sin(al * 1.2)} ss={[1, respira(al, 1)]}
              bolsaAng={balanco(al, [C.p7], 10, 1.6, 2.5)} bolsaBrilho={pulso(al, [C.p7 + 0.3], 3)} maoE={[-64, -126]} maoD={[62, -128]} />
          </g>
          {verde(0.2)}
        </Cena>
      );
    },
  },
  // 8 · "Jesus mandou os doze expulsar demônios." — estrada de dia: Jesus (direita) envia os doze em duplas; eles saem pela estrada (lavados ao longe)
  {
    de: C.p8, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 540], [1.05, 1000, 560]),
    hud: () => <H>{ET("OS 12", M.doze - 0.05, 1400, 260, 70, -3)}</H>,
    cena: (a) => {
      const manda = acao(a, M.mandou, 0, 1, { prep: 0.18, dur: 0.18 });
      const anda = ir(a, M.doze, C.p9 + 0.4, 0, 0.035);
      return (
        <Cena>
          <Estrada a={a} anda={anda} andando={a > M.doze ? 1 : 0}
            jesus={<g filter="url(#t2)"><Ps id="jes3" a={a} x={1640} y={1012} s={1.32} ss={[1, respira(a, 2)]} {...JESUS2} expr={a > M.doze - 0.1 ? "sorri" : "calmo"} vira={-0.45}
              maoE={lerpPt([-66, -128], [-110, -236], Math.max(0, Math.min(1.1, manda)))} maoD={[66, -128]} /></g>} />
        </Cena>
      );
    },
  },
  // 9 · "E Judas tava no meio. Mateus dez." — a câmera desce pela fila e para em Judas, no meio, sorrindo. Carimbo MT 10:1-4
  {
    de: C.p9, filtro: () => SAT,
    cam: (a) => a < M.judasD + 0.05
      ? camEntre(a, C.p9, M.judasD + 0.05, [2.15, 520, 590], [2.2, 812, 690], Easing.inOut(Easing.cubic))
      : camEntre(a, M.judasD + 0.05, C.p10, [2.2, 812, 690], [2.45, 812, 680]),
    hud: (a) => <H>{a > M.judasD && ET("JUDAS", M.judasD + 0.05, 1260, 470, 66, 3, COR.verm)}<Carimbo texto="MT 10:1-4" de={q(M.mateus)} /></H>,
    cena: (a) => {
      const foco = k01(a, M.judasD - 0.15, M.judasD + 0.15);
      const sorri = a > M.judasD - 0.1;
      return (
        <Cena>
          <Estrada a={a} anda={0.035} andando={0.4} focoJudas={foco}
            judasProps={{ expr: sorri ? "sorri" : "calmo", vira: -0.55 + 0.5 * k01(a, M.judasD - 0.05, M.judasD + 0.2), bolsaBrilho: pulso(a, [M.meio], 3), bolsaAng: balanco(a, [M.judasD], 6, 1.6, 2.5) }} />
        </Cena>
      );
    },
  },
  // 10 · "O poder passou pela mão dele." — Judas (luz fria) ergue a mão: o poder desce, passa pela mão e vai embora
  {
    de: C.p10, filtro: () => FRIO,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.2, 1060, 600], [1.28, 1080, 580]),
    cena: (a) => {
      const sobe = Math.max(0, Math.min(1.1, acao(a, M.poder, 0, 1, { prep: 0.16, dur: 0.2 })));
      const mao: Pt = lerpPt([62, -128], [104, -300], sobe);
      const hx = 1000 + 2.1 * mao[0], hy = 1200 + 2.1 * mao[1];
      const luz = k01(a, M.poder, M.poder + 0.35) * (1 - 0.6 * k01(a, M.deleE + 0.3, C.p11)) + 0.4 * pulso(a, [M.deleE], 4);
      return (
        <Cena>
          <FundoFrio x={1000} />
          {/* o feixe que desce do alto até a mão */}
          {luz > 0.01 && <path d={`M${hx - 30} -60 L${hx + 30} -60 L${hx + 26} ${hy} L${hx - 26} ${hy} Z`} fill="#fff0c8" opacity={0.42 * luz} filter="url(#bri2)" style={{ mixBlendMode: "screen" }} />}
          <g filter="url(#t2)">
            <JudasEm id="jud3b" a={a} x={1000} y={1200} s={2.1} expr={a > M.passou - 0.1 ? "sorri" : "calmo"} vira={0.35 * sobe} incl={-4 * sobe} ss={[1, respira(a, 1)]}
              maoD={mao} maoE={[-64, -126]} bolsaAng={2 * Math.sin(a * 2)} />
          </g>
          {verde(0.22)}
          <LuzMao x={hx} y={hy} r={120} k={Math.min(1, luz)} cor="#fff0c8" />
          {/* partículas: descem pelo feixe, passam pela mão e saem para a direita */}
          {a > M.passou - 0.1 && (
            <g opacity={(1 - k01(a, C.p11 - 0.35, C.p11)) * Math.min(1, luz * 1.4)}>
              <Brilhos a={a} pts={Array.from({ length: 9 }, (_, i) => {
                const p = ((a - M.passou) * 0.8 + i / 9) % 1;
                const x = p < 0.5 ? hx + 8 * Math.sin(i * 2.1) : hx + (p - 0.5) * 2 * 820, y = p < 0.5 ? -40 + (hy + 40) * p * 2 : hy - (p - 0.5) * 2 * 160;
                return [x, y, 11 + (i % 3) * 3] as [number, number, number];
              })} cor="#fff6dc" />
            </g>
          )}
        </Cena>
      );
    },
  },
  // 11 · "Mas o coração tava na bolsa de dinheiro." — zoom no peito: no raio-X, no lugar do coração, a bolsa batendo; as moedas tilintam. Carimbo JO 12:6
  {
    de: C.p11, filtro: () => FRIO,
    cam: (a) => camEntre(a, C.p11, M.coracaoE + 0.3, [1.28, 1080, 580], [1.6, 990, 660], Easing.inOut(Easing.cubic)),
    hud: () => <H><Carimbo texto="JO 12:6" de={q(M.bolsa + 0.2)} /></H>,
    cena: (a) => {
      const abre = mola(a, M.coracaoE, { damping: 12, stiffness: 170 });
      const bate = pulso(a, [M.coracaoE + 0.35, M.tavaE, M.bolsa, M.dinheiro], 9);
      const olhaBaixo = k01(a, M.tavaE - 0.1, M.tavaE + 0.15);
      const cx = 1000 + 2.1 * 22, cy = 1200 - 2.1 * 190;
      return (
        <Cena>
          <FundoFrio x={1000} luz={0.8} />
          <g filter="url(#t2)">
            <JudasEm id="jud3c" a={a} x={1000} y={1200} s={2.1} expr={a > M.dinheiro - 0.1 ? "sorri" : "calmo"} incl={6 * olhaBaixo} vira={0.15 * olhaBaixo} ss={[1, respira(a, 1)]}
              maoD={lerpPt([104, -300], [62, -128], k01(a, C.p11, C.p11 + 0.35))} maoE={[-64, -126]}
              bolsaAng={balanco(a, [M.bolsa, M.dinheiro], 7, 2, 3)} bolsaBrilho={pulso(a, [M.bolsa + 0.05], 3)} />
          </g>
          {verde(0.24)}
          <g filter="url(#t2)">
            <RaioX id="jud" x={cx} y={cy} r={118} k={abre}>
              <g transform={`translate(0 -52) scale(${1.45 * (1 + 0.09 * bate)})`}><BolsaMoedas aberta={k01(a, M.bolsa - 0.05, M.bolsa + 0.2)} brilho={pulso(a, [M.bolsa], 2.5)} /></g>
            </RaioX>
            {/* moedas pulando para fora em "dinheiro" */}
            {[[-1, 0.0], [1, 0.08], [0.4, 0.16]].map(([l, d], i) => {
              const t0 = M.dinheiro + d;
              if (a < t0 || a > t0 + 0.9) return null;
              const [x, y] = arco(a, t0, t0 + 0.9, [cx, cy - 30], [cx + l * 260, cy + 220], 170);
              return <Em key={i} x={x} y={y} s={1.1}><Moeda gira={(a - t0) * 3} /></Em>;
            })}
          </g>
        </Cena>
      );
    },
  },
  // 12 · "Deus pode usar a tua mão…" — de volta ao palco: a Ovelha de terno estende a mão, e a mão brilha (luz contida)
  {
    de: C.p12, filtro: () => SAT,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.12, 900, 580], [1.24, 900, 590]),
    cena: (a) => {
      const mao = maoEstende(a, M.pode);
      const luz = k01(a, M.usar - 0.05, M.maoF) + 0.35 * pulso(a, [M.maoF], 4);
      const hx = 820 + 1.9 * mao[0], hy = 1000 + 1.9 * mao[1];
      return cenaPalco({
        hol: 820, holR: 320,
        ovelha: ovPalco(a, "o3g", { x: 820, y: 1000, s: 1.9, expr: a > M.usar - 0.1 ? "ri" : "feliz", maoD: mao, olho: [18 * k01(a, M.usar - 0.2, M.usar), -6], incl: -3 + 2 * Math.sin(a * 1.4) }),
        frente: <>
          <LuzMao x={hx} y={hy} r={130} k={Math.min(1, luz)} cor="#f6dc9c" />
          <Brilhos a={a} pts={luz > 0.6 ? [[hx + 80, hy - 70, 15], [hx + 20, hy + 80, 11], [hx + 120, hy + 16, 10]] : []} cor="#fbecc0" />
          <Plateia a={a} y={1050} n={8} s={1.05} escuro={0.62} seed={6} />
        </>,
      });
    },
  },
  // 13 · "sem nunca ter o teu coração." — ela olha para o próprio peito; o raio-X mostra o coração com cadeado (callback do item 1).
  //      Em "coração": o cadeado bate (tum), a luz da mão se apaga, as orelhas caem. Fecho do item.
  {
    de: C.p13, filtro: () => SAT,
    cam: (a) => camEntre(a, C.p13, M.coracaoF + 0.2, [1.4, 740, 600], [1.55, 700, 600], Easing.inOut(Easing.cubic)),
    tremor: (a) => tremor(a, [M.coracaoF], 9, 0.35),
    cena: (a) => {
      const olhaBaixo = k01(a, M.sem - 0.12, M.sem + 0.02);
      const cabeca = k01(a, M.sem, M.sem + 0.2);
      const abre = mola(a, M.nunca, { damping: 13, stiffness: 160 });
      const golpe = M.coracaoF;
      const triste = a > golpe + 0.1;
      const luzMao = 1 - k01(a, golpe + 0.05, golpe + 0.45);
      const holOp = 1 - 0.45 * k01(a, golpe + 0.3, M.fimF + 0.1);
      const cx = 820 + 1.9 * 16, cy = 1000 - 1.9 * 118;
      return cenaPalco({
        hol: 820, holR: 320, holOp,
        ovelha: ovPalco(a, "o3h", {
          x: 820, y: 1000, s: 1.9, expr: triste ? "triste" : "surpresa", maoD: [126, -150], olho: [6 - 6 * olhaBaixo, 24 * olhaBaixo], incl: 7 * cabeca, vira: 0.1,
          orelha: triste ? k01(a, golpe + 0.1, golpe + 0.5) * 0.9 : 0,
        }),
        frente: <>
          <LuzMao x={820 + 1.9 * 126} y={1000 - 1.9 * 150} r={130} k={luzMao} cor="#f6dc9c" />
          <g filter="url(#t2)">
            <RaioX id="ov" x={cx} y={cy} r={84} k={abre}>
              <CoracaoCadeado18 s={0.5} pulso={pulso(a, [M.ter, golpe], 7)} treme={balanco(a, [golpe], 9, 3, 4)} apagado={0.25 + 0.6 * k01(a, golpe + 0.05, golpe + 0.5)} />
            </RaioX>
          </g>
          <Plateia a={a} y={1050} n={8} s={1.05} escuro={0.62} seed={6} />
        </>,
      });
    },
  },
];

/** faixa de apoio (frase-chave curta, palavra principal em *vermelho*) */
export const APOIO_3: Ap[] = [
  { t: M.dois - 0.1, txt: "*MILAGRE* NO NOME DELE" },
  { t: M.e - 0.1, txt: "E AQUI ENTRA O *JUDAS*" },
  { t: M.jesusB - 0.1, txt: "MUITOS VÃO DIZER *NAQUELE DIA*" },
  { t: M.senhor - 0.1, txt: "\"SENHOR, *EXPULSAMOS* DEMÔNIO\"" },
  { t: M.sabe - 0.1, txt: "SABE QUEM *TAMBÉM*?" },
  { t: M.judasC + 0.05, txt: "*JUDAS.*" },
  { t: M.jesusD - 0.1, txt: "JESUS MANDOU *OS DOZE*" },
  { t: M.eD - 0.1, txt: "E JUDAS TAVA *NO MEIO*" },
  { t: M.poder - 0.15, txt: "O *PODER* PASSOU PELA MÃO" },
  { t: M.mas - 0.1, txt: "O CORAÇÃO NA *BOLSA*" },
  { t: M.deus - 0.1, txt: "DEUS PODE USAR A TUA *MÃO*" },
  { t: M.sem - 0.1, txt: "SEM TER O TEU *CORAÇÃO*" },
];

/** o rastreador acende o item 2 em "Dois" */
export const ACENDE_3: number[] = [M.dois];

/** eventos de som da parte 3 (discretos; golpe principal = Judas) */
export const SFX_3: { t: number; sfx: string; forca?: number }[] = [
  { t: C.p1, sfx: "papel", forca: 0.5 },
  { t: M.milagre, sfx: "brilho", forca: 0.4 },
  { t: M.judas, sfx: "tum", forca: 0.6 },
  { t: C.p3 + 0.05, sfx: "aplauso", forca: 0.4 },
  { t: M.expulsou, sfx: "pop", forca: 0.6 },
  { t: M.expulsou + 0.03, sfx: "whoosh", forca: 0.35 },
  { t: M.senhor + 0.25, sfx: "carimbo", forca: 0.45 },
  { t: C.p5 + 0.1, sfx: "aplauso", forca: 0.3 },
  { t: C.p7, sfx: "baque", forca: 1 },
  { t: C.p8, sfx: "vento", forca: 0.25 },
  { t: M.judasD, sfx: "pop", forca: 0.35 },
  { t: M.mateus, sfx: "carimbo", forca: 0.45 },
  { t: M.poder, sfx: "brilho", forca: 0.45 },
  { t: M.bolsa, sfx: "moedas", forca: 0.8 },
  { t: M.dinheiro, sfx: "moedas", forca: 0.5 },
  { t: M.bolsa + 0.2, sfx: "carimbo", forca: 0.45 },
  { t: M.maoF, sfx: "brilho", forca: 0.4 },
  { t: M.coracaoF, sfx: "tum", forca: 0.9 },
];
