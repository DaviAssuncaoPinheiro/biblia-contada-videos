// Planos do ep. 8 — item 3 "Deus não pode esquecer de você" (José; Is 49:15-16).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, Nota } from "../../estilo/tintaPapel";
import { amassa, balanco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01, pk, PopIn } from "../07-juizo-final/fx";
import { Balao, ET, F, Gloria, H, OndaVoz, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bebe, COPEIRO, Fio, Folhinha, Grade, IRMAO, JOSE, MAE, MERCADOR, Moedas, PalmaLuz, Selo } from "./elenco";
import { SELOS } from "./planos1";
import { T, palavra as w } from "./tempos";

export const M3_ = {
  tres: T.I3a, esquecer: w("I3a", "esquecer"),
  jose: T.I3b, vendido: w("I3b", "vendido"), irmaos: w("I3b", "irmãos"), jogado: w("I3b", "jogado"), prisao: w("I3b", "prisão"), crime: w("I3b", "crime"), cometeu: w("I3b", "cometeu."),
  la: T.I3c, ajudou: w("I3c", "ajudou"), copeiro: w("I3c", "copeiro"), prometeu: w("I3c", "prometeu"), lembrar: w("I3c", "lembrar"), genesis: w("I3c", "Gênesis"), esqueceu: w("I3c", "esqueceu"), dois: w("I3c", "Dois"),
  gente: T.I3d, senhor: w("I3d", "Senhor"), unico: w("I3d", "único"), saiu: w("I3d", "saiu"), governador: w("I3d", "governador"), egito: w("I3d", "Egito."),
  isaias: T.I3e, mae: w("I3e", "mãe"), filho: w("I3e", "filho"), mama: w("I3e", "mama?"),
  ainda: T.D2, esqueca: w("D2", "esqueça,"), eu: w("D2", "eu"), esquecerei: w("D2", "esquecerei"), gravei: w("D2", "gravei"), palma: w("D2", "palma"), maos: w("D2", "mãos."),
  lembra: T.I3g, mentir: w("I3g", "mentir."), promessa: w("I3g", "promessa"), quebra: w("I3g", "quebra."),
};
const M = M3_;

/** nuvenzinha de chuva em cima da cabeça */
const NuvemChuva: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g opacity={k} transform={`scale(${0.6 + 0.4 * k})`} strokeLinejoin="round">
    {[0, 1, 2, 3, 4].map((i) => { const y = ((a * 260 + i * 37) % 120); return <path key={i} d={`M${-90 + i * 45} ${30 + y} l-6 22`} stroke="#6f8ea6" strokeWidth={6} strokeLinecap="round" opacity={1 - y / 120} />; })}
    <path d="M-130 20 C-150 -20 -110 -50 -80 -36 C-70 -80 0 -90 20 -50 C40 -80 110 -70 110 -26 C150 -26 160 20 120 26 Z" fill="#a9adb4" stroke={COR.tinta} strokeWidth={6} />
  </g>
);

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 3 — NÃO PODE ESQUECER DE VOCÊ
  // 34 · "Três: Deus não pode esquecer de você." — selo 3; a ovelha com a nuvem de "esquecida"
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const t = T.I3a + 0.2;
      const k = mola(a, t, { damping: 10, stiffness: 220 });
      const nuvem = 1 - k01(a, M.esquecer + 0.1, M.esquecer + 0.4);
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            {a > t && <Em x={720} y={420}><g transform={`scale(${(2.2 - 1.2 * k) * 1.15})`}><Selo n={3} r={110} rot={-5} /></g></Em>}
            <Impacto a={a} de={t} x={720} y={420} r={150} />
            <Em x={1330} y={470} s={1.6}><NuvemChuva a={a} k={nuvem * k01(a, T.I3a + 0.3, T.I3a + 0.7)} /></Em>
            {a > M.esquecer && <Gloria a={a} x={1330} y={250} r={150} pulso={pk(a, M.esquecer + 0.2) * 0.6} />}
            <Ov a={a} x={1330} y={1030} s={1.45} expr={a > M.esquecer + 0.2 ? "surpresa" : "triste"} olho={a > M.esquecer + 0.2 ? [0, -16] : [0, 10]}
              maoE={[-70, -140]} maoD={[70, -140]} lagrima={a < M.esquecer + 0.2 ? 0.6 : 0} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I3a + 0.2], 14, 0.3),
    hud: () => <H>{ET("ESQUECIDO?", T.I3a + 0.6, 900, 760, 70, -3)}</H>,
  },
  // 35 · "José foi vendido pelos irmãos" — as moedas caem na mão do irmão
  {
    de: T.I3b - 0.1, cam: push(1.0, 1.08, 960, 600),
    cena: (a) => {
      const puxa = ir(a, M.irmaos, M.jogado, 0, 220, Easing.in(Easing.quad));
      const moeda = ir(a, M.vendido - 0.1, M.vendido + 0.35, 0, 1, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.vendido + 0.35], 0.2);
      return (
        <>
          <F n="estrada" style={{ filter: "saturate(0.8) hue-rotate(-8deg)" }} />
          <S_>
            <Ps id="ir35a" a={a} k={1} x={1380} y={1010} s={1.15} {...IRMAO(0)} expr="calmo" esp maoE={[-80, -130]} maoD={[-150, -200]} />
            <Ps id="ir35b" a={a} k={2} x={1620} y={1000} s={1.1} {...IRMAO(1)} expr="sorriso" esp maoE={[-70, -120]} maoD={[60, -120]} />
            <Ps id="jo35" a={a} x={900 - puxa} y={1010} s={1.2} ss={[sx, sy]} {...JOSE(false)} expr={a > M.vendido ? "medo" : "surpresa"} olho={[18, -4]} maoE={[-10, -150]} maoD={[20, -150]} />
            <path d={`M${900 - puxa} ${1010 - 180} C${760 - puxa} ${880} ${640 - puxa} ${880} ${560 - puxa} ${850}`} stroke="#8b5a35" strokeWidth={8} fill="none" />
            <Ps id="me35" a={a} k={3} x={480 - puxa} y={1010} s={1.15} {...MERCADOR} expr="calmo" esp maoE={[90, -170]} maoD={[60, -110]} />
            {a > M.vendido - 0.1 && <Em x={1240} y={560 + moeda * 280} s={0.8}><Moedas n={8} /></Em>}
            <Impacto a={a} de={M.vendido + 0.35} x={1240} y={840} r={70} />
          </S_>
        </>
      );
    },
    hud: () => <H><Nota x={1260} y={380} grande="20 MOEDAS" pequena="de prata" de={q(M.vendido)} /><Carimbo texto="GN 37:28" de={q(M.vendido + 0.3)} /></H>,
  },
  // 36 · "e jogado na prisão por um crime que não cometeu." — a grade bate
  {
    de: M.jogado - 0.08, cam: (a) => camEntre(a, M.prisao, M.prisao + 0.12, [1.12, 960, 560], [1.0, 960, 560], Easing.out(Easing.cubic)),
    cena: (a) => {
      const fecha = ir(a, M.jogado + 0.05, M.prisao, 1, 0, Easing.in(Easing.cubic));
      return (
        <>
          <F n="prisao" />
          <S_>
            <Ps id="jo36" a={a} x={960} y={980} s={1.3} {...JOSE(false)} expr={a > M.crime ? "triste" : "espanto"} olho={[0, 6]} maoE={[-80, -120]} maoD={[80, -120]} />
            <Em x={560} y={1010}><Grade abre={fecha} w={820} h={880} /></Em>
            <QuadroImpacto a={a} t={M.prisao} x={960} y={600} r={320} />
            <Impacto a={a} de={M.prisao} x={1380} y={560} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.prisao], 20, 0.4),
    hud: () => <H><Carimbo texto="GN 39:20" de={q(M.prisao)} />{ET("INOCENTE", M.crime, 1560, 420, 84, -4, COR.verm)}</H>,
  },
  // 37 · "Lá dentro, ajudou o copeiro do faraó, que prometeu lembrar dele." — promessa
  {
    de: T.I3c - 0.1, cam: push(1.0, 1.08, 960, 600),
    cena: (a) => (
      <>
        <F n="prisao" />
        <S_>
          <Ps id="jo37" a={a} x={700} y={1000} s={1.25} {...JOSE(false)} expr={a > M.ajudou ? "fala" : "calmo"} olho={[16, -4]} maoE={[-60, -110]} maoD={[120, -200]} />
          <Ps id="co37" a={a} k={1} x={1240} y={1000} s={1.25} {...COPEIRO} esp expr={a > M.prometeu ? "sorriso" : "triste"} olho={[16, -4]} maoE={[-60, -110]} maoD={[110, -230]} dedoD={a > M.lembrar - 0.2} />
          <Balao x={1360} y={360} texto={"VOU LEMBRAR\nDE VOCÊ!"} k={pk(a, M.lembrar - 0.15, 0.35)} tam={64} cauda={[-120, 170]} rot={3} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("O COPEIRO DO FARAÓ", M.copeiro, 760, 330, 62, -2)}</H>,
  },
  // 38 · "E Gênesis 40 diz: o copeiro se esqueceu de José." — no palácio, a lembrança some
  {
    de: M.genesis - 0.25, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => {
      const some = k01(a, M.esqueceu, M.esqueceu + 0.6);
      return (
        <>
          <F n="palacio" />
          <S_>
            <Ps id="co38" a={a} k={1} x={1100} y={1000} s={1.3} {...COPEIRO} expr="sorriso" olho={[-14, -6]} maoE={[-80, -170]} maoD={[90, -230]}
              objD={<g transform="translate(0 -20)"><path d="M-40 -60 L40 -60 L24 0 L-24 0 Z M-6 0 L-6 40 M6 0 L6 40 M-30 44 L30 44" fill={COR.ouro} stroke={COR.tinta} strokeWidth={5} /></g>} />
            {/* balão de pensamento com José — some */}
            <g opacity={1 - some} transform={`translate(700 360) scale(${1 - some * 0.3})`}>
              <circle cx={300} cy={220} r={18} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} />
              <circle cx={250} cy={170} r={28} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} />
              <ellipse cx={60} cy={0} rx={200} ry={150} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <g transform="translate(60 120) scale(0.5)"><Ps id="jo38" a={a} x={0} y={0} {...JOSE(false)} expr="triste" /></g>
            </g>
            {a > M.esqueceu + 0.3 && <Em x={760} y={360} s={1.4}><text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120} fill={COR.tinta} opacity={k01(a, M.esqueceu + 0.3, M.esqueceu + 0.5)}>?</text></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="GN 40:23" de={q(M.genesis)} /></H>,
  },
  // 39 · "Dois anos." — na cela, a folhinha vira
  {
    de: M.dois - 0.12, cam: push(1.08, 1.0, 960, 600),
    cena: (a) => {
      const vira = ir(a, M.dois, M.dois + 0.5, 0, 1, Easing.inOut(Easing.quad));
      return (
        <>
          <F n="prisao" />
          <S_>
            <Ps id="jo39" a={a} x={760} y={1000} s={1.25} {...JOSE(false)} expr="triste" olho={[16, -14]} maoE={[-60, -110]} maoD={[60, -110]} />
            <Em x={1380} y={560} s={1.1} rot={balanco(a, [M.dois + 0.5], 6)}><Folhinha n={vira < 0.5 ? "1" : "2"} vira={vira} /></Em>
          </S_>
        </>
      );
    },
    
  },
  // 40 · "Gente esquece. Mas o Senhor estava com José." — a luz entra na cela
  {
    de: T.I3d - 0.08, cam: (a) => camEntre(a, M.senhor - 0.2, M.senhor + 1.4, [1.0, 960, 560], [1.08, 1120, 500]),
    cena: (a) => {
      const luz = k01(a, M.senhor - 0.15, M.senhor + 0.5);
      return (
        <>
          <F n="prisao" style={{ filter: `brightness(${1 + luz * 0.12})` }} />
          <S_>
            <path d="M1180 150 L1460 150 L1180 880 L560 880 Z" fill="#fff3c4" opacity={0.75 * luz} />
            {luz > 0 && <Brilho cx={1320} cy={255} rx={260 * luz} ry={200 * luz} cor="#fff1c4" op={0.95} />}
            <Ps id="jo40" a={a} x={900} y={1000} s={1.25} {...JOSE(false)} brilho={luz * 0.4} expr={luz > 0.5 ? "espanto" : "triste"} olho={luz > 0.5 ? [16, -18] : [0, 10]} maoE={[-60, -110]} maoD={luz > 0.5 ? [100, -260] : [60, -110]} />
            {luz > 0.6 && <Brilhos a={a} pts={[[780, 560, 22], [1040, 500, 26], [960, 700, 18]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="GN 39:21" de={q(M.senhor + 0.2)} /></H>,
  },
  // 41 · "E num único dia, ele saiu da prisão" — a grade abre
  {
    de: M.unico - 0.35, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const abre = ir(a, M.saiu - 0.1, M.saiu + 0.3, 0, 1, Easing.out(Easing.back(1.4)));
      const anda = ir(a, M.saiu + 0.1, M.saiu + 1.1, 0, 520, Easing.inOut(Easing.quad));
      return (
        <>
          <F n="prisao" />
          <S_>
            <path d="M1180 150 L1460 150 L1180 880 L560 880 Z" fill="#fff3c4" opacity={0.6} />
            <Ps id="jo41" a={a} x={900 + anda} y={1000} s={1.25} {...JOSE(false)} expr={a > M.saiu ? "choro-alegre" : "surpresa"} olho={[16, -6]} maoE={[-70, -120]} maoD={[80, -130]} rot={Math.sin(anda / 40) * 2} />
            <Em x={560} y={1010}><Grade abre={abre} w={820} h={880} /></Em>
            <Em x={1500} y={420} s={1.0} rot={-4}><Folhinha n="1" sub="DIA" /></Em>
          </S_>
        </>
      );
    },
    
  },
  // 42 · "e virou governador do Egito." — palácio, fanfarra
  {
    de: M.governador - 0.3, cam: (a) => camEntre(a, M.governador, M.governador + 0.2, [1.12, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const [sx, sy] = amassa(a, [M.governador], 0.25);
      return (
        <>
          <F n="palacio" />
          <S_>
            <Gloria a={a} x={960} y={240} r={190} pulso={pk(a, M.governador) * 0.6} />
            <Ps id="jo42" a={a} x={960} y={1000} s={1.45} ss={[sx, sy]} {...JOSE(true)} expr="sorriso" olho={[0, -6]} maoE={[-130, -260]} maoD={[130, -260]} />
            <Ps id="co42" a={a} k={1} x={1560} y={1010} s={1.05} {...COPEIRO} esp expr="espanto" olho={[14, -6]} maoE={[-60, -120]} maoD={[40, -260]} />
            <Brilhos a={a} pts={a > M.governador ? [[700, 400, 30], [1220, 360, 26], [960, 250, 34], [800, 700, 20], [1120, 660, 22]] : []} />
            <QuadroImpacto a={a} t={M.governador} x={960} y={600} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.governador], 14, 0.35),
    hud: () => <H>{ET("GOVERNADOR DO EGITO", M.governador, 960, 200, 84, -2, COR.verm)}<Carimbo texto="GN 41:41" de={q(M.governador + 0.2)} /></H>,
  },
  // 43 · "Isaías 49: pode uma mãe esquecer o filho que ainda mama?" — lar à noite
  {
    de: T.I3e - 0.1, cam: push(1.0, 1.12, 1000, 600, 1000, 520),
    cena: (a) => (
      <>
        <F n="lar" />
        <S_>
          <Ps id="ma43" a={a} x={1000} y={1000} s={1.45} {...MAE} expr="sorriso" olho={[-14, 14]} maoE={[-30, -200]} maoD={[60, -210]}
            objE={<g transform="translate(60 -10) scale(0.85)"><Bebe ri={a > M.mama} /></g>} />
          <PopIn a={a} t={M.mama} x={1460} y={440} s={1.4}><text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={COR.verm}>?</text></PopIn>
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="IS 49:15" de={q(M.isaias)} /></H>,
  },
  // 44 · "Ainda que ela esqueça, eu não me esquecerei de você." — voz de Deus
  {
    de: T.D2 - 0.08, cam: (a) => camEntre(a, M.esquecerei - 0.1, M.esquecerei + 0.15, [1.1, 960, 480], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ceuAberto" />
        <S_>
          <Gloria a={a} x={960} y={280} r={240} pulso={pk(a, M.esquecerei) * 0.9} />
          <OndaVoz a={a} x={960} y={280} ts={[M.eu, M.esquecerei, M.esquecerei + 0.6]} r={190} />
          <Ov a={a} x={960} y={1060} s={1.6} expr={a > M.esquecerei ? "chora" : "surpresa"} olho={[0, -18]} maoE={[-80, -150]} maoD={[80, -150]} lagrima={a > M.esquecerei ? 1 : 0} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.esquecerei], 10, 0.3),
    
  },
  // 45 · "Eu te gravei na palma das minhas mãos." — a palma de luz sobe; "SEU NOME" escrito nela
  {
    de: T.D2 + 3.92, cam: (a) => camEntre(a, M.gravei, M.maos + 0.8, [1.0, 960, 560], [1.15, 960, 520]),
    cena: (a) => {
      const sobe = ir(a, T.D2 + 3.92, M.gravei, 1500, 700, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Em x={960} y={sobe} s={1.15}><PalmaLuz escreve={ir(a, M.gravei, M.maos + 0.3, 0, 1)} brilho={k01(a, M.gravei - 0.2, M.gravei + 0.3)} /></Em>
            <Ov a={a} x={1600} y={1060} s={1.0} expr="boquiaberta" olho={[-16, -18]} maoE={[-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="IS 49:16" de={q(M.gravei)} /></H>,
  },
  // 46 · "E lembra: ele não pode mentir. Então essa promessa não quebra." — fio dourado liga selo 1 ao selo 3
  {
    de: T.I3g - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const fio = k01(a, M.promessa - 0.1, M.promessa + 0.6);
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            <path d="M240 300 L1680 286 L1690 700 L232 712 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
            {SELOS.map(([x, y], i) => (
              <g key={i}>
                {(i === 0 && a > M.mentir - 0.1) || (i === 2 && a > M.promessa) ? <Brilho cx={x} cy={y + 60} rx={200} ry={200} cor="#fff1c4" op={0.9} /> : null}
                <Em x={x} y={y + 60}><g transform={`scale(${i === 0 ? 1 + 0.25 * pk(a, M.mentir - 0.1, 0.4) : i === 2 ? 1 + 0.25 * pk(a, M.promessa, 0.4) : 1})`}><Selo n={i + 1} r={110} rot={[-8, 6, -4, 9][i]} interroga={i === 3} /></g></Em>
              </g>
            ))}
            <Fio de={[SELOS[0][0], SELOS[0][1] + 140]} ate={[SELOS[2][0], SELOS[2][1] + 140]} k={fio} />
            <CarimboGrande texto="NÃO QUEBRA" a={a} de={M.quebra} x={960} y={860} rot={-5} s={0.85} />
            <QuadroImpacto a={a} t={M.quebra} x={960} y={860} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quebra], 16, 0.35),
    hud: () => <H>{ET("LEMBRA DA Nº 1?", M.mentir - 0.3, 960, 200, 62, -2)}</H>,
  },
];
