// Planos do ep. 12 — vez 2 "na sinagoga" (Mc 3:1-5), vez 3 "com os discípulos" (Mc 10:13-16) e o "comenta: eu não sabia".
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { DISCIPULO, JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { RoloAcusacao } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { LIDER } from "../11-coisas-que-deus-odeia/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, CartaoVez, CRIANCA, LagrimaP, MAO_SECA } from "./elenco";
import { ICONES, TITULOS4 } from "./planos1";
import { fala, T, palavra as w } from "./tempos";

export const M2_ = {
  sinagoga: w("I2a", "sinagoga."),
  sabado: w("I2b", "sábado."), homem: w("I2b", "homem"), mao: w("I2b", "mão"), seca: w("I2b", "seca."), religiosos: w("I2b", "religiosos"), olhando: w("I2b", "olhando,"), esperando: w("I2b", "esperando"), curar: w("I2b", "curar"), acusar: w("I2b", "acusar"),
  marcos: T.I2c, cinco: w("I2c", "cinco:"), olhou: w("I2c", "olhou"), raiva: w("I2c", "raiva…"), triste: w("I2c", "triste,"), dureza: w("I2c", "dureza"), coracao: w("I2c", "coração"),
  homemD: w("I2d", "homem:"), estende: w("I2d", "estende"), maoD: w("I2d", "mão."), ficou: w("I2d", "ficou"), boa: w("I2d", "boa."),
  ligavam: w("I2e", "ligavam"), regra: w("I2e", "regra"), homemE: w("I2e", "homem."),
  proprios: w("I3a", "próprios"),
  trouxeram: T.I3b, criancas: w("I3b", "crianças"), tocar: w("I3b", "tocar"), discipulos: w("I3b", "discípulos"), mandar: w("I3b", "mandar"), embora: w("I3b", "embora."),
  marcos10: T.I3c, catorze: w("I3c", "catorze:"), jesusC: w("I3c", "Jesus"), indignado: w("I3c", "indignado."), disse: w("I3c", "disse:"),
  deixem: w("J2", "Deixem"), virem: w("J2", "virem"), mim: w("J2", "mim."), impecam: w("J2", "impeçam."), porque: w("J2", "Porque"), reino: w("J2", "reino"), elas: w("J2", "elas."),
  pegou: w("I3d", "pegou"), colo: w("I3d", "colo"), abencoou: w("I3d", "abençoou."),
  sabia: w("M1", "sabia"), comenta: w("M1", "comenta"), eu: w("M1", "eu"), sabia2: w("M1", "sabia.", 1), fica: w("M1", "fica,"), quarta: w("M1", "quarta"), pesada: w("M1", "pesada."),
};
const M = M2_;

/** fariseus sentados de lado, olhando de canto */
const Fariseus: React.FC<{ a: number; x: number; olho?: [number, number]; s?: number; expr?: "calmo" | "surpresa" | "espanto" | "medo" }> = ({ a, x, olho = [-16, 4], s = 1.05, expr = "calmo" }) => (
  <g>
    {[0, 1, 2].map((i) => <Ps key={i} id={`fr${i}`} a={a} k={i} x={x + i * 190} y={1050 + (i % 2) * 14} s={s} {...LIDER(i)} expr={expr} olho={olho} maoE={[-30, -150]} maoD={[30, -150]} />)}
  </g>
);

/** cena de abertura da vez 2 (volta da pausa): Jesus entra na sinagoga; os religiosos sentados */
export const cenaSinagoga = (a: number) => {
  const anda = ir(a, T.I2a - 0.1, T.I2b, 0, 1);
  return (
    <>
      <F n="ep7/casa" />
      <S_>
        <Fariseus a={a} x={1180} olho={[-16, 0]} />
        <Ps id="j15" a={a} x={300 + anda * 260} y={1060} s={1.35} {...JESUS} expr="calmo" olho={[16, 0]} rot={anda < 1 ? Math.sin(a * 9) * 2 : 0} />
      </S_>
    </>
  );
};

/** homem da mão seca: mão direita encolhida e cinza; `estende` 0..1 abre o braço; `cura` 0..1 dá cor */
const HomemMao: React.FC<{ a: number; x: number; y: number; s?: number; estende?: number; cura?: number; expr?: "triste" | "espanto" | "choro-alegre" | "calmo" }> = ({ a, x, y, s = 1.2, estende = 0, cura = 0, expr = "triste" }) => {
  const mx = 50 + 150 * estende, my = -150 - 70 * estende;
  return (
    <Ps id="hm" a={a} x={x} y={y} s={s} {...MAO_SECA} expr={expr} olho={[-12, 0]} maoE={[-60, -120]} maoD={[mx, my]}
      frente={cura < 1 ? <g opacity={1 - cura}><circle cx={mx} cy={my} r={22} fill="#9a9488" stroke={COR.tinta} strokeWidth={4} /><path d={`M${mx - 10} ${my - 6} q6 6 0 12 M${mx + 4} ${my - 10} q6 6 0 14`} stroke={COR.tinta} strokeWidth={2.4} fill="none" /></g> : null} />
  );
};

export const PLANOS2: Plano[] = [
  // ================================================================ VEZ 2 · NA SINAGOGA (I2a é o plano de volta da pausa)
  // 16 · "Era sábado. Tinha ali um homem com a mão seca."
  {
    de: T.I2b - 0.12, cam: (a) => camEntre(a, T.I2b, M.seca + 0.4, [1.0, 960, 560], [1.22, 720, 500]),
    cena: (a) => (
      <>
        <F n="ep7/casa" />
        <S_>
          <Fariseus a={a} x={1240} olho={[-16, 0]} />
          <HomemMao a={a} x={700} y={1070} s={1.4} />
          <Impacto a={a} de={M.mao} x={700 + 50 * 1.4} y={1070 - 150 * 1.4} r={60} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("SÁBADO", M.sabado - 0.1, 1440, 380, 70, 3)}{ET("A MÃO SECA", M.mao, 700, 440, 64, -3, COR.verm)}</H>,
  },
  // 17 · "E os religiosos ficaram olhando, esperando Jesus curar pra poder acusar ele." — olhos de lado; o rolo de acusação
  {
    de: M.religiosos - 0.2, cam: (a) => camEntre(a, M.religiosos, M.acusar + 0.5, [1.0, 1200, 560], [1.18, 1300, 520]),
    cena: (a) => {
      const vira = a > M.olhando ? Math.sin(a * 3) * 14 : 0;
      const rolo = ir(a, M.acusar - 0.2, M.acusar + 0.5, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Ps id="j17" a={a} x={330} y={1060} s={1.25} {...JESUS} expr="calmo" olho={[16, 0]} />
            <HomemMao a={a} x={620} y={1070} s={1.2} />
            <Fariseus a={a} x={1150} olho={[-18 + vira * 0.2, 2]} />
            {rolo > 0 && <Em x={1530} y={620} rot={-6}><RoloAcusacao comp={80 + rolo * 360} titulo="ACUSAÇÃO" /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SÓ OLHANDO…", M.olhando, 1340, 380, 62, -2)}{ET("PRA ACUSAR", M.acusar - 0.1, 1340, 300, 70, 3, COR.verm)}</H>,
  },
  // 18 · "Marcos 3:5: Jesus olhou pra eles com raiva… e triste, pela dureza do coração deles." — close: raiva, depois tristeza
  {
    de: T.I2c - 0.12, cam: (a) => camEntre(a, M.olhou, M.raiva + 0.4, [1.0, 960, 560], [1.35, 820, 470], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const raiva = k01(a, M.olhou, M.raiva + 0.1) * (1 - k01(a, M.triste - 0.2, M.triste + 0.3) * 0.7);
      const triste = k01(a, M.triste - 0.2, M.triste + 0.3);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Fariseus a={a} x={1250} olho={[-14, 0]} expr={a > M.raiva ? "medo" : "calmo"} s={1.1} />
            <Ps id="j18" a={a} x={760} y={1250} s={2.3} {...JESUS} expr={triste > 0.5 ? "triste" : "calmo"} olho={[18, 0]} maoE={[-70, -120]} maoD={[70, -120]}
              frente={<><Bravo k={raiva} /><LagrimaP k={k01(a, M.coracao - 0.3, M.coracao + 0.4)} /></>} />
            <Impacto a={a} de={M.raiva} x={1000} y={320} r={110} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.raiva], 10, 0.3),
    hud: () => <H>{ET("RAIVA…", M.raiva - 0.05, 1320, 300, 80, -3, COR.verm)}{ET("…E TRISTEZA", M.triste - 0.05, 1320, 430, 70, 2)}<Carimbo texto="MC 3:5" de={q(M.cinco)} /></H>,
  },
  // 19 · "Aí disse pro homem: estende a mão. E a mão ficou boa."
  {
    de: T.I2d - 0.12, cam: (a) => camEntre(a, M.estende, M.boa + 0.5, [1.0, 960, 560], [1.16, 900, 500]),
    cena: (a) => {
      const est = mola(a, M.estende, { damping: 12, stiffness: 120 });
      const cura = k01(a, M.ficou - 0.1, M.boa + 0.2);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Ps id="j19" a={a} x={420} y={1060} s={1.35} {...JESUS} expr="sorriso" olho={[16, 0]} maoE={[-60, -120]} maoD={[150, -220]} />
            {cura > 0 && <Brilho cx={1040 + 200 * est} cy={760 - 90 * est} rx={260 * cura} ry={260 * cura} cor="#fff1c4" op={0.8} />}
            <HomemMao a={a} x={1040} y={1070} s={1.4} estende={est} cura={cura} expr={cura > 0.6 ? "choro-alegre" : est > 0.3 ? "espanto" : "triste"} />
            <Brilhos a={a} pts={cura > 0.5 ? [[1220, 520, 22], [1380, 640, 18], [1260, 760, 16]] : []} />
            <Fariseus a={a} x={1500} olho={[-14, 0]} expr="espanto" s={0.9} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ESTENDE A MÃO", M.estende - 0.05, 760, 300, 68, -3)}{ET("FICOU BOA", M.boa - 0.1, 1280, 380, 72, 3, COR.verm)}</H>,
  },
  // 20 · "Eles ligavam mais pra regra do que pro homem." — os religiosos abraçam o rolo "REGRA" e dão as costas
  {
    de: T.I2e - 0.12, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const vira = mola(a, M.regra);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <HomemMao a={a} x={460} y={1070} s={1.3} cura={1} expr="calmo" />
            {[0, 1, 2].map((i) => <Ps key={i} id={`fr20${i}`} a={a} k={i} x={1050 + i * 200} y={1060} s={1.1} esp={vira > 0.5} {...LIDER(i)} expr="calmo" olho={[-14, 0]} maoE={[-40, -160]} maoD={[40, -160]} />)}
            <PopIn a={a} t={M.regra - 0.1} x={1250} y={560} s={1.0} rot={-4}><g><rect x={-230} y={-70} width={460} height={140} rx={16} fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} /><text x={0} y={30} textAnchor="middle" fontFamily="Lon" fontSize={86} fill={COR.verm}>REGRA</text></g></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("E O HOMEM?", M.homemE - 0.1, 460, 360, 66, -3)}</H>,
  },

  // ================================================================ VEZ 3 · COM OS DISCÍPULOS
  // 21 · "Três: com os próprios discípulos."
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => (
      <>
        <F n="ep7/pasto" />
        <S_>
          {[0, 1, 2, 3].map((i) => <Ps key={i} id={`d21${i}`} a={a} k={i} x={620 + i * 230} y={1050 + (i % 2) * 14} s={1.1} {...DISCIPULO(i)} expr="sorriso" olho={[-10, 0]} />)}
          <Ps id="j21" a={a} x={1620} y={1060} s={1.3} {...JESUS} expr="sorriso" olho={[-16, 0]} />
        </S_>
      </>
    ),
  },
  // 22 · "Trouxeram umas crianças pra Jesus tocar nelas." — as crianças correm
  {
    de: T.I3b - 0.12, cam: push(1.0, 1.06, 960, 560, 900, 560),
    cena: (a) => (
      <>
        <F n="ep7/pasto" />
        <S_>
          {[0, 1, 2, 3].map((i) => {
            const x = ir(a, T.I3b + i * 0.15, M.tocar + 0.4 + i * 0.15, -200 - i * 140, 420 + i * 160, Easing.out(Easing.quad));
            const pulo = Math.abs(Math.sin(a * 10 + i)) * 20;
            return <Ps key={i} id={`c22${i}`} a={a} k={i} x={x} y={1060 - pulo} s={0.6} {...CRIANCA(i)} expr="sorriso" olho={[16, -4]} maoE={[-70, -200]} maoD={[80, -200]} />;
          })}
          <Ps id="j22" a={a} x={1550} y={1060} s={1.35} {...JESUS} expr="sorriso" olho={[-16, 0]} maoE={[-150, -220]} maoD={[60, -120]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("CRIANÇAS", M.criancas, 760, 560, 64, -3)}</H>,
  },
  // 23 · "E os discípulos começaram a mandar embora." — braços abertos barrando; crianças tristes
  {
    de: M.discipulos - 0.3, cam: (a) => camEntre(a, M.discipulos, M.embora + 0.4, [1.0, 960, 560], [1.12, 860, 540]),
    cena: (a) => {
      const barra = mola(a, M.mandar - 0.1, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {[0, 1, 2, 3].map((i) => <Ps key={i} id={`c23${i}`} a={a} k={i} x={260 + i * 130 - barra * 50} y={1060} s={0.6} {...CRIANCA(i)} expr={barra > 0.5 ? "triste" : "sorriso"} olho={[16, 4]} />)}
            {[0, 1].map((i) => <Ps key={i} id={`d23${i}`} a={a} k={i} x={900 + i * 260} y={1060} s={1.25} {...DISCIPULO(i)} expr="fala" boca={0.4} olho={[-16, 0]} maoE={[-80 - 120 * barra, -200 - 40 * barra]} maoD={[80 + 80 * barra, -180]} />)}
            <Balao x={700} y={340} texto="AGORA NÃO!" k={mola(a, M.mandar)} tam={58} cauda={[200, 160]} />
            <Ps id="j23" a={a} x={1650} y={1060} s={1.3} {...JESUS} expr="calmo" olho={[-16, 0]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDANDO EMBORA", M.mandar, 1200, 560, 60, 3, COR.verm)}</H>,
  },
  // 24 · "Marcos 10:14: Jesus ficou indignado. E disse:" — Jesus vira, sobrancelhas; os discípulos se encolhem
  {
    de: T.I3c - 0.12, cam: (a) => camEntre(a, M.jesusC, M.indignado + 0.4, [1.0, 960, 560], [1.25, 1100, 500], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const hit = M.indignado;
      const [sx, sy] = amassa(a, [hit], 0.2);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {[0, 1].map((i) => <Ps key={i} id={`d24${i}`} a={a} k={i} x={700 + i * 230} y={1060} s={1.2} rot={a > hit ? 6 : 0} {...DISCIPULO(i)} expr={a > hit ? "medo" : "calmo"} olho={[14, -4]} maoE={a > hit ? [-100, -260] : [-60, -120]} maoD={a > hit ? [40, -280] : [60, -120]} />)}
            <Ps id="j24" a={a} x={1350} y={1080} s={1.6} ss={[sx, sy]} {...JESUS} expr="fala" boca={0.2} olho={[-18, 0]} frente={<Bravo k={k01(a, hit - 0.3, hit)} />} maoE={[-140, -200]} maoD={[60, -120]} dedoE />
            <QuadroImpacto a={a} t={hit} x={1350} y={420} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.indignado], 14, 0.35),
    hud: () => <H>{ET("INDIGNADO", M.indignado - 0.05, 1350, 200, 84, -3, COR.verm)}<Carimbo texto="MC 10:14" de={q(M.catorze)} /></H>,
  },
  // 25 · "Deixem as crianças virem a mim. Não impeçam." — Jesus se ajoelha de braços abertos; elas passam correndo
  {
    de: T.J2 - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep7/pasto" />
        <S_>
          {[0, 1].map((i) => <Ps key={i} id={`d25${i}`} a={a} k={i} x={560 + i * 200} y={1060} s={1.15} {...DISCIPULO(i)} expr="surpresa" olho={[16, -4]} />)}
          <Ps id="j25" a={a} x={1420} y={1130} s={1.5} {...JESUS} expr="sorriso" boca={0.15 + 0.5 * fala("J2", a)} olho={[-16, 4]} maoE={[-200, -240]} maoD={[200, -240]} />
          {[0, 1, 2, 3].map((i) => {
            const t0 = M.virem - 0.1 + i * 0.2;
            const [px, py] = arco(a, t0, t0 + 0.9, [200 + i * 60, 1060], [1180 + (i % 2) * 120 + i * 40, 1060 + (i % 2) * 10], 120, Easing.out(Easing.quad));
            return <Ps key={i} id={`c25${i}`} a={a} k={i} x={a < t0 ? 200 + i * 60 - 400 : px} y={py} s={0.6} {...CRIANCA(i)} expr="sorriso" olho={[16, -6]} maoE={[-60, -220]} maoD={[90, -220]} />;
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("DEIXEM VIR", M.deixem, 1420, 300, 76, -2)}{ET("NÃO IMPEÇAM", M.impecam - 0.1, 1420, 420, 70, 3, COR.verm)}</H>,
  },
  // 26 · "Porque o reino de Deus é dos que são como elas." — a luz; a ovelha entre as crianças
  {
    de: M.porque - 0.12, cam: (a) => camEntre(a, M.porque, M.elas + 0.4, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => {
      const luz = k01(a, M.reino - 0.2, M.reino + 0.4);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={160} r={110 + 60 * luz} />
            <Brilho cx={960} cy={760} rx={500 + 300 * luz} ry={360} cor="#fff1c4" op={0.6 * luz} />
            {[0, 1, 2, 3].map((i) => <Ps key={i} id={`c26${i}`} a={a} k={i} x={[520, 760, 1180, 1420][i]} y={1060 - Math.abs(Math.sin(a * 6 + i)) * 16} s={0.62} {...CRIANCA(i)} expr="sorriso" olho={[0, -12]} maoE={[-90, -260]} maoD={[90, -260]} />)}
            <Ov a={a} x={970} y={1070} s={1.1} expr="feliz" olho={[0, -16]} maoE={[-120, -230]} maoD={[120, -230]} />
            <Brilhos a={a} pts={luz > 0.4 ? [[640, 560, 18], [1300, 560, 20], [960, 520, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O REINO É DOS QUE SÃO COMO ELAS", M.reino, 960, 360, 58, -2)}</H>,
  },
  // 27 · "E pegou as crianças no colo e abençoou."
  {
    de: T.I3d - 0.12, cam: push(1.04, 1.14, 960, 560, 960, 500),
    cena: (a) => {
      const sobe = mola(a, M.pegou, { damping: 12, stiffness: 140 });
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {a > M.abencoou - 0.1 && <Brilho cx={960} cy={560} rx={420} ry={420} cor="#fff1c4" op={0.55} />}
            <Ps id="c27" a={a} x={960 + 60} y={1060 - 200 * sobe} s={0.6} {...CRIANCA(0)} expr="sorriso" olho={[-10, -12]} maoE={[-70, -150]} maoD={[70, -150]} />
            <Ps id="j27" a={a} x={900} y={1080} s={1.6} {...JESUS} expr="sorriso" olho={[10, -4]} maoE={[-30, -100 - 60 * sobe]} maoD={a > M.abencoou ? [80, -380] : [110, -130 - 60 * sobe]} />
            {[1, 2, 3].map((i) => <Ps key={i} id={`c27${i}`} a={a} k={i} x={[520, 1340, 1540][i - 1]} y={1060} s={0.6} {...CRIANCA(i)} expr="sorriso" olho={[i === 1 ? 16 : -16, -8]} maoE={[-70, -200]} maoD={[70, -200]} />)}
            <Brilhos a={a} pts={a > M.abencoou ? [[860, 440, 20], [1120, 460, 18], [1000, 360, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ABENÇOOU", M.abencoou - 0.05, 1400, 360, 70, 3)}</H>,
  },

  // ================================================================ COMENTA
  // 28 · "Você sabia disso? Se nunca tinha ouvido, comenta aqui embaixo: eu não sabia."
  {
    de: T.M1 - 0.15, virada: true, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const kb = mola(a, M.eu - 0.1, { damping: 10, stiffness: 240 });
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            {a > M.eu - 0.1 && <Em x={1220} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.85}) rotate(-3)`}><BalaoComentario txt="EU NÃO SABIA" tam={120} /></g></Em>}
            <Ov a={a} x={560} y={1080} s={1.7} expr={a > M.comenta ? "fala" : "surpresa"} boca={a > M.comenta ? 0.2 + 0.6 * fala("M1", a) : undefined} olho={[16, -14]} maoE={[-80, -150]} maoD={a > M.comenta ? [170, -320] : [80, -160]} />
            <QuadroImpacto a={a} t={M.eu} x={1220} y={430} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.eu], 12, 0.3),
    hud: () => <H>{ET("COMENTA:", M.comenta - 0.1, 1220, 180, 70, -3, COR.verm)}</H>,
  },
  // 29 · "E fica, que a quarta é a mais pesada." — o cartão 4 despenca do alto como pedra
  {
    de: M.fica - 0.15, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const hit = M.pesada + 0.1;
      const y = ir(a, M.quarta, hit, -300, 640, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [hit], 0.3);
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <Em x={1150} y={y} rot={a > hit ? 4 : -10}><g transform={`scale(${1.15 * sx} ${1.15 * sy})`}><CartaoVez n={4} txt={TITULOS4[3]}>{ICONES[3]}</CartaoVez></g></Em>
            <Impacto a={a} de={hit} x={1150} y={820} r={200} n={10} />
            <Ov a={a} x={480} y={1080} s={1.5} expr={a > hit ? "boquiaberta" : "nervosa"} reacao={a > hit} suor={a > hit} olho={[16, -6]} maoE={[-130, -240]} maoD={[130, -240]} />
            <QuadroImpacto a={a} t={hit} x={1150} y={800} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pesada + 0.1], 26, 0.5),
    hud: () => <H>{ET("A MAIS PESADA", M.quarta, 1150, 170, 80, -2, COR.verm)}</H>,
  },
];
void Rastro; void Impacto;
