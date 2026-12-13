// Planos do ep. 8 — PAUSA (chamada "EU QUERO"), item 2 "Deus não pode deixar de ser fiel" (Jonas) e "segunda vez".
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Raios } from "../../estilo/pecas";
import { k01, pk, PopIn, Silhueta } from "../07-juizo-final/fx";
import { ET, F, Gloria, H, OndaVoz, Ov, Plano, Ps, push, S_ } from "./comum";
import { Aviao, BalaoComentario, Cartao, Navegador, Folhinha, IcArvore, IcMapa, JONAS, MARUJO, Navio, PalmaLuz, Pausa, PeixeGrande, Selo } from "./elenco";
import { PLANOS1, M1_, SELOS } from "./planos1";
import { T, palavra as w } from "./tempos";

export const M2_ = {
  pausa: T.P1, pediu: w("P2", "pediu,"), fiz: w("P2", "fiz:"), biblia: w("P2", "Bíblia"), genesis: w("P2", "Gênesis"), apocalipse: w("P2", "Apocalipse,"), contada: w("P2", "contada"), explicada: w("P2", "explicada."),
  livro: w("P2", "Livro"), mapa: w("P2", "mapa,"), arvore: w("P2", "árvore"), leituras: w("P2", "leituras"), ansioso: w("P2", "ansioso,"), triste: w("P2", "triste"), medo: w("P2", "medo."),
  comenta: w("P3", "comenta:"), eu: w("P3", "eu"), quero: w("P3", "quero."), link: w("P3", "link"), direct: w("P3", "direct."),
  agora: w("P4", "Agora"), volta: w("P4", "volta,"), segunda: w("P4", "segunda"), ouvir: w("P4", "ouvir."),
  dois: T.I2a, fiel: w("I2a", "fiel."), foge: w("I2a", "foge"),
  jonas: w("I2b", "Jonas"), ninive: w("I2b", "Nínive."), navio: w("I2b", "navio"), contrario: w("I2b", "contrário."),
  tempestade: w("I2c", "tempestade,"), jogaram: w("I2c", "jogaram"), mar: w("I2c", "mar,"), peixe: w("I2c", "peixe"), engoliu: w("I2c", "engoliu"),
  tres: T.I2d, cuspiu: w("I2d", "cuspiu"), praia: w("I2d", "praia."), palavra: w("I2d", "palavra"), segundaV: w("I2d", "segunda"), vez: w("I2d", "vez."),
  outro: w("I2e", "outro"), foi: w("I2e", "Foi"), fugiu: w("I2e", "fugiu."),
  timoteo: T.I2f, infieis: w("I2f", "infiéis,"), permanece: w("I2f", "permanece"), fiel2: w("I2f", "fiel."), negar: w("I2f", "negar"), mesmo: w("I2f", "mesmo."),
  m1: T.M1, chance: w("M1", "chance,"), escreve: w("M1", "escreve"), segunda2: w("M1", "segunda", 2), vez2: w("M1", "vez."),
};
const M = M2_;
const ULT1 = PLANOS1[PLANOS1.length - 1];

/** ícone de livro aberto pequeno */
const IcLivro: React.FC = () => (
  <g stroke={COR.tinta} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -40 C-30 -52 -70 -52 -90 -40 L-90 46 C-70 36 -30 36 0 46 Z" fill={COR.papelClaro} />
    <path d="M0 -40 C30 -52 70 -52 90 -40 L90 46 C70 36 30 36 0 46 Z" fill={COR.papelClaro} />
    <path d="M0 -40 L0 46" />
  </g>
);

export const PLANOS2: Plano[] = [
  // ================================================================ PAUSA
  // 18 · "Pausa rápida." — o último quadro congela, perde a cor, carimbo de pausa
  {
    de: T.P1 - 0.12, cam: (a) => camEntre(a, T.P1, T.P1 + 0.3, [1.0, 960, 540], [1.06, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const cinza = k01(a, T.P1 - 0.05, T.P1 + 0.12);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, filter: `grayscale(${cinza}) sepia(${cinza * 0.25}) brightness(${1 - cinza * 0.08})` }}>{ULT1.cena(M1_.mentira + 0.9)}</div>
          <S_>
            {a > T.P1 && <Em x={960} y={500}><g transform={`scale(${(2 - mola(a, T.P1 + 0.02, { damping: 10, stiffness: 240 })) * 1.3}) rotate(-6)`}><Pausa /></g></Em>}
            <QuadroImpacto a={a} t={T.P1 + 0.02} x={960} y={500} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.P1 + 0.02], 14, 0.3),
    
  },
  // 19 · "Muita gente me pediu, então eu fiz:" — ovelha entra pulando, o livro aparece
  {
    de: T.P2 - 0.08, cam: push(1.0, 1.05, 960, 540),
    hud: () => <H>{ET("66 LIVROS", M.apocalipse, 1650, 380, 70, 4, COR.verm)}</H>,
    cena: (a) => {
      const [x, y] = arco(a, T.P2, T.P2 + 0.5, [2200, 1020], [1620, 1020], 260, Easing.out(Easing.quad));
      const [sx, sy] = amassa(a, [T.P2 + 0.5, M.fiz], 0.25);
      return (
        <>
          <F n="biblioteca" />
          <S_ tinta={false}>
            {a > M.fiz - 0.05 && <Em x={780} y={500}><g transform={`scale(${(2 - mola(a, M.fiz - 0.05, { damping: 11, stiffness: 220 })) * 1})`}>
              <Navegador w={1180} h={760} src="ep8/site/home_longa.png" vista={[300, ir(a, M.biblia, M.explicada + 0.6, 0, 560, Easing.inOut(Easing.cubic)), 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={x} y={y} s={1.6} ss={[sx, sy]} expr={a > M.fiz ? "ri" : "fala"} olho={[-16, -6]} maoE={a > M.fiz ? [-150, -230] : [-80, -150]} maoD={[80, -150]} />
            <Impacto a={a} de={M.fiz} x={780} y={500} r={200} />
          </S_>
        </>
      );
    },
    
  },
  // 21 · "Livro por livro, com mapa, árvore da família e leituras pra quando você tá ansioso, triste ou com medo."
  {
    de: M.livro - 0.12, cam: push(1.0, 1.05, 960, 520),
    cena: (a) => {
      const c1: [string, number, React.ReactNode][] = [["LIVRO POR LIVRO", M.livro, <IcLivro key="l" />], ["MAPAS", M.mapa, <IcMapa key="m" />], ["ÁRVORE DA FAMÍLIA", M.arvore, <IcArvore key="a" />]];
      return (
        <>
          <F n="biblioteca" />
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
  // 22 · "Se você quer, comenta: eu quero. Que eu te mando o link no direct." — EU QUERO enorme
  {
    de: T.P3 - 0.08, cam: (a) => camEntre(a, M.eu - 0.1, M.eu + 0.15, [1.12, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.eu;
      const kb = mola(a, hit - 0.02, { damping: 9, stiffness: 260 });
      const [sx, sy] = amassa(a, [hit], 0.3);
      const [px, py] = arco(a, M.link - 0.1, M.direct + 0.2, [960, 470], [1760, 180], 220, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 470)`}><Raios cx={960} cy={470} de={0} ate={360} n={60} r0={300} r1={1100} op={0.45} achata={1} seed={5} /></g>
            {a > hit - 0.02 && <Em x={960} y={430}><g transform={`scale(${2.4 - 1.4 * kb}) rotate(-4)`}><BalaoComentario txt="EU QUERO" tam={170} /></g></Em>}
            <QuadroImpacto a={a} t={hit} x={960} y={430} r={420} />
            <Ov a={a} x={420} y={1060} s={1.5} ss={[sx, sy]} pulo={a > hit ? Math.abs(Math.sin((a - hit) * 7)) * 50 : 0} expr={a > hit ? "ri" : "fala"} olho={[16, -14]}
              maoE={[-80, -150]} maoD={a > hit ? [150, -300] : [90, -160]} />
            {a > M.link - 0.1 && a < M.direct + 0.25 && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.link - 0.1, M.direct + 0.2, [960, 470], [1760, 180], 220, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > M.link - 0.1 && <Em x={px} y={py} rot={-20} s={0.9}><Aviao /></Em>}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.eu], 24, 0.5),
    hud: () => <H>{ET("COMENTA", M.comenta - 0.05, 960, 150, 84, -3)}</H>,
  },
  // 23 · "Agora volta, porque a segunda é a que mais gente precisa ouvir." — play, a cor volta, selo 2 brilha
  {
    de: T.P4 - 0.1, cam: (a) => camEntre(a, M.segunda - 0.2, M.ouvir + 0.6, [1.0, 960, 540], [1.35, SELOS[1][0], SELOS[1][1] + 60]),
    cena: (a) => {
      const cinza = 1 - k01(a, M.volta - 0.05, M.volta + 0.25);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, filter: `grayscale(${cinza})` }}>
            <F n="escrivaninha" />
            <S_>
              <path d="M240 300 L1680 286 L1690 700 L232 712 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
              {SELOS.map(([x, y], i) => (
                <g key={i}>
                  {i === 1 && a > M.segunda - 0.1 && <Brilho cx={x} cy={y + 60} rx={220} ry={220} cor="#fff1c4" op={0.95} />}
                  <Em x={x} y={y + 60}><g transform={`scale(${i === 1 ? 1 + 0.25 * pk(a, M.segunda - 0.1, 0.4) : 1})`}><Selo n={i + 1} r={110} rot={[-8, 6, -4, 9][i]} /></g></Em>
                </g>
              ))}
            </S_>
          </div>
          <S_>
            {a < M.volta + 0.6 && a > M.agora - 0.05 && <Em x={960} y={500}><g opacity={1 - k01(a, M.volta + 0.35, M.volta + 0.6)} transform={`scale(${(2 - mola(a, M.agora - 0.05, { damping: 10, stiffness: 240 })) * 1.2}) rotate(5)`}><Pausa play /></g></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A 2ª É A QUE MAIS GENTE PRECISA OUVIR", M.segunda - 0.1, 960, 880, 58, -2, COR.verm)}</H>,
  },

  // ================================================================ ITEM 2 — NÃO PODE DEIXAR DE SER FIEL
  // 24 · "Dois: Deus não pode deixar de ser fiel. Nem quando você foge dele."
  {
    de: T.I2a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const t = T.I2a + 0.2;
      const k = mola(a, t, { damping: 10, stiffness: 220 });
      const corre = ir(a, M.foge, M.foge + 0.9, 0, 1, Easing.in(Easing.quad));
      const ox = 1350 - corre * 1700;
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={300} r={200} pulso={pk(a, M.fiel) * 0.6} />
            {a > t && <Em x={960} y={330}><g transform={`scale(${(2.2 - 1.2 * k) * 1.2})`}><Selo n={2} r={110} rot={6} /></g></Em>}
            <Impacto a={a} de={t} x={960} y={330} r={150} />
            {corre > 0 && <Rastro a={a} pos={(tt) => [1350 - ir(tt, M.foge, M.foge + 0.9, 0, 1, Easing.in(Easing.quad)) * 1700, 900]} larg={70} />}
            <Ov a={a} x={ox} y={1030} s={1.35} esp={corre > 0} rot={corre > 0 ? -8 : 0} pulo={corre > 0 ? Math.abs(Math.sin(a * 22)) * 30 : 0}
              expr={a > M.foge ? "nervosa" : "sem-graca"} suor={a > M.foge} maoE={corre > 0 ? [-120, -90] : [-70, -140]} maoD={corre > 0 ? [120, -180] : [70, -140]} />
            {corre > 0 && corre < 0.5 && <Poeira a={a} de={M.foge} x={1350} y={1030} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I2a + 0.2], 14, 0.3),
    
  },
  // 25 · "Deus mandou Jonas pra Nínive. Jonas pegou um navio pro lado contrário." — mapa
  {
    de: T.I2b - 0.08, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const ida = k01(a, M.ninive - 0.2, M.ninive + 0.6);
      const nav = ir(a, M.navio, M.contrario + 0.9, 0, 1, Easing.inOut(Easing.quad));
      const nx = 1050 - nav * 820, ny = 610 - Math.sin(nav * Math.PI) * 120 - nav * 40;
      return (
        <>
          <F n="mapa" />
          <S_>
            {/* lugares */}
            {[[1090, 610, "JOPE", 0], [1700, 330, "NÍNIVE", M.ninive - 0.1], [180, 520, "TÁRSIS", M.contrario - 0.2]].map(([x, y, n, t]) => (
              a > (t as number) ? <g key={n as string}><circle cx={x as number} cy={y as number} r={16} fill={COR.verm} stroke={COR.tinta} strokeWidth={4} /><text x={x as number} y={(y as number) - 30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={COR.tinta}>{n}</text></g> : null
            ))}
            {/* para onde Deus mandou: leste */}
            <path d="M1110 590 C1300 460 1500 380 1680 340" stroke="#5f8a4e" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${700 * ida} 700`} />
            {ida > 0.95 && <path d="M1650 320 L1690 338 L1656 366" stroke="#5f8a4e" strokeWidth={10} fill="none" strokeLinecap="round" />}
            {/* para onde ele foi: oeste */}
            {nav > 0 && <path d={`M1050 610 Q640 ${380} ${nx} ${ny}`} stroke={COR.verm} strokeWidth={10} fill="none" strokeDasharray="22 16" strokeLinecap="round" />}
            {nav > 0 && <Em x={nx} y={ny} s={0.22} espelho rot={balanco(a, [M.navio], 6)}><Navio /></Em>}
            <Ps id="jn25" a={a} x={1180} y={760} s={0.55} {...JONAS} expr={a > M.navio ? "medo" : "surpresa"} esp={a > M.navio} maoE={[-60, -110]} maoD={[60, -110]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("LADO CONTRÁRIO", M.contrario, 600, 900, 76, -2, COR.verm)}<Carimbo texto="JN 1:3" de={q(M.navio)} /></H>,
  },
  // 26 · "Veio a tempestade, jogaram Jonas no mar," — navio balança, relâmpago, Jonas voa e cai na água
  {
    de: T.I2c - 0.08, cam: (a) => camEntre(a, T.I2c, M.mar + 0.4, [1.05, 900, 560], [1.15, 1200, 640]),
    cena: (a) => {
      const lt = congela(a, [M.mar], 5);
      const rot = Math.sin(lt * 3.2) * 10 + balanco(lt, [M.tempestade], 6);
      const flash = M.tempestade < lt && lt < M.tempestade + 0.35 ? 1 - (lt - M.tempestade) / 0.35 : 0;
      const voa = lt >= M.jogaram;
      const [jx, jy, jr] = arco(lt, M.jogaram, M.mar, [860, 520], [1500, 900], 300, Easing.in(Easing.quad));
      return (
        <>
          <F n="tempestade" />
          <S_>
            <Em x={860} y={820} rot={rot} s={0.95}>
              <Navio vela={1.2} rasgada />
              {[-200, 120].map((x, i) => <Ps key={i} id={`mj${i}`} a={a} k={i} x={x} y={-60} s={0.62} {...MARUJO(i)} expr="medo" maoE={[-80, -260]} maoD={[80, -260]} />)}
              {!voa && <Ps id="jn26" a={a} x={10} y={-60} s={0.62} {...JONAS} expr="triste" maoE={[-60, -110]} maoD={[60, -110]} />}
            </Em>
            {voa && lt < M.mar + 0.1 && <Ps id="jn26v" a={a} x={jx} y={jy} s={0.62} rot={jr * 2} {...JONAS} expr="espanto" maoE={[-120, -300]} maoD={[120, -300]} />}
            {lt >= M.mar && (
              <g>
                {[0, 1, 2, 3, 4, 5].map((i) => { const k = k01(lt, M.mar, M.mar + 0.6), ang = (-150 + i * 24) * Math.PI / 180; return <path key={i} d={`M${1500 + Math.cos(ang) * 40} ${900 + Math.sin(ang) * 40} q${Math.cos(ang) * 60 * k} ${-90 * k} ${Math.cos(ang) * 120 * k} ${Math.sin(ang) * 170 * k}`} stroke="#e8eef0" strokeWidth={16} fill="none" strokeLinecap="round" />; })}
                <Impacto a={lt} de={M.mar} x={1500} y={900} r={110} />
              </g>
            )}
            <QuadroImpacto a={a} t={M.mar} x={1500} y={900} r={260} />
            {flash > 0 && <rect x={-100} y={-100} width={2200} height={1300} fill="#fffbea" opacity={flash * 0.85} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.tempestade, M.mar], 18, 0.4),
    
  },
  // 27 · "e um grande peixe engoliu ele." — fundo do mar, o peixe vem e engole
  {
    de: M.mar + 0.75, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const chega = ir(a, M.mar + 0.75, M.engoliu - 0.05, 2700, 1240, Easing.out(Easing.cubic));
      const boca = a < M.engoliu - 0.05 ? ir(a, M.peixe - 0.3, M.engoliu - 0.1, 0, 1) : ir(a, M.engoliu, M.engoliu + 0.15, 1, 0);
      const [sx, sy] = amassa(a, [M.engoliu + 0.1], 0.3);
      const jy = ir(a, M.mar + 0.75, M.engoliu, 360, 520);
      return (
        <>
          <F n="fundoMar" />
          <S_>
            {a < M.engoliu + 0.05 && <Ps id="jn27" a={a} x={760} y={jy + 300} s={0.75} rot={-18 + Math.sin(a * 3) * 8} {...JONAS} expr="espanto" olho={[20, 0]} maoE={[-130, -300]} maoD={[120, -320]} />}
            <Em x={chega} y={560} s={1.05}><g transform={`scale(${sx} ${sy})`}><PeixeGrande boca={boca} olho={[-10, 4]} cauda={Math.sin(a * 6)} bochecha={a > M.engoliu} /></g></Em>
            <QuadroImpacto a={a} t={M.engoliu + 0.1} x={900} y={560} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.engoliu + 0.1], 16, 0.35),
    hud: () => <H><Carimbo texto="JN 1:17" de={q(M.peixe)} /></H>,
  },
  // 28 · "Três dias depois," — dentro do peixe
  {
    de: T.I2d - 0.1, cam: push(1.0, 1.1, 960, 600),
    cena: (a) => (
      <>
        <F n="barriga" />
        <S_>
          <Ps id="jn28" a={a} x={760} y={960} s={1.25} {...JONAS} expr="olhos-fechados" maoE={[-30, -250]} maoD={[30, -250]} />
          <Em x={1300} y={560} s={1.1} rot={balanco(a, [T.I2d + 0.2], 6)}><Folhinha n="3" sub="DIAS" /></Em>
        </S_>
      </>
    ),
  },
  // 29 · "o peixe cuspiu Jonas na praia." — Jonas voa e aterrissa na areia
  {
    de: M.cuspiu - 0.35, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const sai = M.cuspiu;
      const [jx, jy] = arco(a, sai, M.praia, [420, 760], [1180, 990], 420, Easing.linear);
      const [sx, sy] = amassa(a, [M.praia], 0.32);
      const boca = a < sai ? ir(a, sai - 0.3, sai, 0, 1) : ir(a, sai + 0.2, sai + 0.6, 1, 0.1);
      return (
        <>
          <F n="praia" />
          <S_>
            <Em x={240} y={720} s={0.75} espelho><PeixeGrande boca={boca} olho={[8, 0]} cauda={Math.sin(a * 5)} /></Em>
            {a > sai && <Em x={jx} y={jy - 210}><g transform={`rotate(${a < M.praia ? -360 * (1 - k01(a, sai, M.praia)) : 0})`}>
              <Ps id="jn29" a={a} x={0} y={210} s={1.1} ss={[sx, sy]} {...JONAS} expr={a < M.praia ? "espanto" : "surpresa"}
                maoE={a < M.praia ? [-130, -320] : [-90, -120]} maoD={a < M.praia ? [130, -320] : [90, -120]} /></g></Em>}
            {a > sai && a < M.praia && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, M.praia, [420, 760], [1180, 990], 420, Easing.linear); return [x, y - 210]; }} larg={26} cor="#8a7a68" />}
            <Poeira a={a} de={M.praia} x={1180} y={990} s={1.4} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.praia], 14, 0.3),
    
  },
  // 30 · "E a Bíblia diz: veio a palavra do Senhor a Jonas, pela segunda vez." — carimbo 2ª VEZ
  {
    de: M.praia + 0.55, cam: (a) => camEntre(a, M.palavra, M.vez + 0.5, [1.0, 960, 540], [1.1, 960, 520]),
    cena: (a) => (
      <>
        <F n="praia" />
        <S_>
          {a > M.palavra - 0.2 && <Gloria a={a} x={1250} y={300} r={190} pulso={pk(a, M.segundaV) * 0.8} />}
          <OndaVoz a={a} x={1250} y={300} ts={[M.palavra, M.segundaV]} r={140} />
          <Ps id="jn30" a={a} x={760} y={1000} s={1.35} {...JONAS} expr={a > M.segundaV ? "choro-alegre" : "surpresa"} olho={[18, -16]} maoE={[-70, -120]} maoD={[90, -160]} />
          <CarimboGrande texto="2ª VEZ" a={a} de={M.segundaV} x={1250} y={680} rot={-6} s={0.9} />
          <QuadroImpacto a={a} t={M.segundaV} x={1250} y={680} r={280} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.segundaV], 18, 0.4),
    hud: () => <H><Carimbo texto="JN 3:1" de={q(M.palavra)} /></H>,
  },
  // 31 · "Deus não procurou outro profeta. Foi atrás do mesmo que fugiu." — a luz passa pelos outros e para em Jonas
  {
    de: T.I2e - 0.08, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const lx = ir(a, M.outro - 0.3, M.foi + 0.1, 300, 1500, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="porto" />
          <S_>
            <path d={`M${lx - 80} -40 L${lx + 80} -40 L${lx + 190} 1000 L${lx - 190} 1000 Z`} fill="#fff3c4" opacity={0.6} />
            {[300, 640, 980].map((x, i) => <Em key={i} x={x} y={1000} s={2.3}><Silhueta cor={["#6a6070", "#5a5260", "#6e6458"][i]} /></Em>)}
            <Ps id="jn31" a={a} x={1500} y={1000} s={1.3} {...JONAS} expr={a > M.foi ? "espanto" : "triste"} olho={a > M.foi ? [0, -16] : [-16, 6]} maoE={[-70, -130]} maoD={[60, -140]} />
            {a > M.foi && <Brilhos a={a} pts={[[1380, 420, 26], [1640, 380, 22], [1560, 540, 18]]} />}
          </S_>
        </>
      );
    },
    
  },
  // 32 · "2 Timóteo 2:13: se somos infiéis, ele permanece fiel. Porque não pode negar a si mesmo." — a ovelha cai, a mão de luz segura
  {
    de: T.I2f - 0.08, cam: (a) => camEntre(a, M.infieis, M.permanece + 0.5, [1.0, 960, 500], [1.0, 960, 560]),
    cena: (a) => {
      const cai = ir(a, M.infieis - 0.2, M.permanece, -320, 860, Easing.in(Easing.quad));
      const mao = ir(a, M.infieis + 0.2, M.permanece - 0.05, 1500, 780, Easing.out(Easing.cubic));
      const [sx, sy] = amassa(a, [M.permanece], 0.3);
      const pousada = a >= M.permanece;
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Em x={960} y={mao} s={0.95}><PalmaLuz brilho={k01(a, M.permanece - 0.1, M.permanece + 0.3)} /></Em>
            <Ov a={a} x={960} y={pousada ? 860 + (mao - 780) : cai} s={1.1} ss={[sx, sy]} rot={pousada ? 0 : Math.sin(a * 9) * 20}
              expr={pousada ? "doce" : "nervosa"} suor={!pousada} maoE={pousada ? [-70, -140] : [-130, -260]} maoD={pousada ? [70, -140] : [130, -260]} />
            <QuadroImpacto a={a} t={M.permanece} x={960} y={560} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.permanece], 12, 0.3),
    hud: () => <H><Carimbo texto="2TM 2:13" de={q(T.I2f + 0.2)} /></H>,
  },
  // 33 · "Se Deus já te deu uma segunda chance, escreve aqui: segunda vez."
  {
    de: T.M1 - 0.1, cam: (a) => camEntre(a, M.segunda2 - 0.1, M.segunda2 + 0.15, [1.1, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const kb = mola(a, M.segunda2 - 0.05, { damping: 9, stiffness: 260 });
      return (
        <>
          <F n="praia" />
          <S_>
            <g transform={`rotate(${a * 4} 960 430)`}><Raios cx={960} cy={430} de={0} ate={360} n={60} r0={300} r1={1100} op={0.4} achata={1} seed={6} /></g>
            {a > M.segunda2 - 0.05 && <Em x={960} y={420}><g transform={`scale(${2.3 - 1.3 * kb}) rotate(3)`}><BalaoComentario txt="SEGUNDA VEZ" tam={130} /></g></Em>}
            <QuadroImpacto a={a} t={M.segunda2} x={960} y={420} r={380} />
            <Ov a={a} x={1500} y={1060} s={1.5} expr={a > M.escreve ? "ri" : "doce"} olho={[-16, -14]} maoE={a > M.escreve ? [-150, -290] : [-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.segunda2], 18, 0.4),
    hud: () => <H>{ET("ESCREVE AQUI 👇", M.escreve - 0.05, 640, 860, 62, 2, COR.verm)}</H>,
  },
];
