// Planos do ep. 7 — item 2 "O juiz tem cicatriz nas mãos" e item 3 "Os livros vão ser abertos".
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { JESUS } from "../../estilo/personagens";
import { amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, Em, Impacto, ir, MaoAberta, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Aviaozinho, Celular, Prego } from "../05-o-que-o-diabo-nao-pode/elenco";
import { POVO as POVO_ } from "../06-miguel-vs-diabo/elenco";
import { Balao, ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { LivroFechado, LivroGrande } from "./elenco";
import { Coracao, Interroga, k01, pk, Placa, PopIn, Silhueta, Txt } from "./fx";
import { T, palavra as w } from "./tempos";

export const M2_ = {
  dois: T.I2a, juiz: w("I2a", "juiz"), cicatriz: w("I2a", "cicatriz"), maos: w("I2a", "mãos."),
  quem: T.I2b, julgar: w("I2b", "julgar"), mundo: w("I2b", "mundo?"), jesus: w("I2b", "Jesus"), pai: w("I2b", "Pai"), julga: w("I2b", "julga"), entregou: w("I2b", "entregou"), filho: w("I2b", "Filho."),
  pensa: T.I2c, homem: w("I2c", "homem"), julgado: w("I2c", "julgado"), injusto: w("I2c", "injustamente,"), cuspido: w("I2c", "cuspido"), pregado: w("I2c", "pregado"), cruz: w("I2c", "cruz"), e: w("I2c", "é", 2), sentar: w("I2c", "sentar"), trono: w("I2c", "trono."),
  ninguem: T.I2d, sofrer: w("I2d", "sofrer."), ele: w("I2d", "Ele"), sabe: w("I2d", "sabe", 2),
  s1: T.S1, alguem: w("S1", "alguém"), dor: w("S1", "dor"), manda: w("S1", "manda"), pessoa: w("S1", "pessoa"), agora: w("S1", "agora."),
  tres: T.I3a, livros: w("I3a", "livros"), abertos: w("I3a", "abertos."),
  joao: T.I3b, abertos2: w("I3b", "abertos."), mortos: w("I3b", "mortos"), julgados: w("I3b", "julgados"), escrito: w("I3b", "escrito"), acordo: w("I3b", "acordo"), fizeram: w("I3b", "fizeram."),
  nao: T.I3c, viu: w("I3c", "viu."), deus: w("I3c", "Deus"), escondido: w("I3c", "escondido."), jesus3: w("I3c", "Jesus"), palavra: w("I3c", "palavra"), toa: w("I3c", "toa,"), conta: w("I3c", "conta."),
  aquela: T.I3d, mensagem: w("I3d", "mensagem"), apagou: w("I3d", "apagou."), pensamento: w("I3d", "pensamento"), ta: w("I3d", "Tá"), ali: w("I3d", "ali."),
  se: T.I3e, escapava: w("I3e", "escapava."), mas: w("I3e", "Mas"), guarda: w("I3e", "guarda"), outro: w("I3e", "outro"), livro: w("I3e", "livro"),
};
const M = M2_;
const JESUS_JUIZ = { ...JESUS, marcas: true };
/** cetro de ouro (Hb 1:8 — "cetro de equidade é o cetro do teu reino") */
const Cetro: React.FC = () => (
  <g strokeLinejoin="round" stroke={COR.tinta}>
    <path d="M0 -150 L0 150" strokeWidth={22} strokeLinecap="round" />
    <path d="M0 -150 L0 150" stroke={COR.ouro} strokeWidth={12} strokeLinecap="round" />
    <circle cx={0} cy={-170} r={34} fill={COR.ouro} strokeWidth={6} />
    <path d="M-20 -200 L0 -236 L20 -200" fill={COR.ouro} strokeWidth={5} />
  </g>
);

/** página com rabiscos do que a ovelha fez (bom e mau) */
const PaginaVida: React.FC<{ a: number; de: number }> = ({ a, de }) => (
  <g>
    {["deu pão", "mentiu", "ajudou", "xingou", "orou"].map((t, i) => (
      <g key={i} opacity={k01(a, de + i * 0.18, de + i * 0.18 + 0.2)}>
        <Txt x={-150} y={-160 + i * 76} t={t} tam={40} anc="start" cor={i % 2 ? COR.verm : COR.tinta} />
      </g>
    ))}
  </g>
);

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 — O JUIZ TEM CICATRIZ NAS MÃOS
  // 18 · mão aberta, enorme, com a marca do prego; a câmera chega na cicatriz
  {
    de: M.dois, virada: true, cam: (a, de) => {
      const k = ir(a, M.cicatriz - 0.2, M.maos + 0.3, 0, 1, Easing.inOut(Easing.cubic));
      return [1.0 + k * 0.55, 960, 560 + k * 10];
    },
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Brilho cx={960} cy={560} rx={620} ry={520} cor="#fff3c4" op={0.9} />
          <g transform={`translate(960 640) rotate(${balanco(a, [M.dois + 0.2], 3, 1.2)})`}><MaoAberta s={7} marca /></g>
          {a > M.cicatriz && <circle cx={960} cy={654} r={70 + 10 * Math.sin(a * 6)} fill="none" stroke={COR.verm} strokeWidth={8} opacity={k01(a, M.cicatriz, M.cicatriz + 0.3)} />}
        </S_>
      </>
    ),
    hud: () => <H>{ET("CICATRIZ NAS MÃOS", M.cicatriz, 1360, 330, 70, 3, COR.verm)}</H>,
  },
  // 19 · "Quem vai julgar o mundo? … o Pai entregou todo o julgamento ao Filho" — o martelo passa da glória pra Jesus
  {
    de: M.quem - 0.1, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const t0 = M.entregou, t1 = M.filho + 0.1;
      const [mx, my, g] = a < t0 ? [760, 360, 0] : arco(a, t0, t1, [760, 360], [1330, 690], 240, Easing.inOut(Easing.quad));
      const pousa = a > t1;
      const jesusEm = M.jesus - 0.1;
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {a < jesusEm && <PopIn a={a} t={M.quem} x={960} y={420} s={1.2}><Interroga /></PopIn>}
            {a >= jesusEm && <Gloria a={a} x={760} y={360} r={150} pulso={0.4 + 0.2 * Math.sin(a * 3)} />}
            {a >= jesusEm && <Ps id="jf" a={a} x={ir(a, jesusEm, jesusEm + 0.4, 1800, 1400, Easing.out(Easing.back(1.3)))} y={1010} s={1.35} {...JESUS_JUIZ} expr={pousa ? "calmo" : "sorriso"} maoD={pousa ? [60, -300] : [90, -200]} maoE={[-80, -120]} />}
            {a >= jesusEm && <g transform={`translate(${pousa ? 1400 + 60 * 1.35 - 70 : mx} ${pousa ? 1010 - 300 * 1.35 - 60 : my}) rotate(${pousa ? -30 : g * 0.5}) scale(1.1) translate(0 0)`}><Cetro /></g>}
            {pousa && <Brilhos a={a} pts={[[1300, 520, 30], [1500, 600, 22]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("QUEM VAI JULGAR?", M.quem, 960, 170, 74, -3)}{ET("O FILHO", M.filho, 1400, 250, 86, 3, COR.verm)}<Carimbo texto="JOÃO 5:22" de={q(M.pai)} /></H>,
  },
  // 20 · "O homem que foi julgado injustamente, cuspido…" — Jesus de mãos amarradas no tribunal
  {
    de: M.pensa - 0.1, cam: push(1.0, 1.15, 960, 560, 960, 520),
    cena: (a) => (
      <>
        <F n="pretorio" />
        <S_>
          <Ps id="jpr" a={a} x={960} y={1030} s={1.5} {...JESUS} aureola={false} expr={a > M.cuspido ? "olhos-fechados" : "triste"} maoE={[-22, -150]} maoD={[22, -150]}
            frente={<path d="M-40 -150 L40 -150 M-36 -140 L36 -160" stroke="#8b6a4a" strokeWidth={10} strokeLinecap="round" />} />
          {[360, 1560].map((x, i) => <Em key={i} x={x} y={1060} s={1.2}><Silhueta cor="#5a5260" /></Em>)}
          {a > M.cuspido && <PopIn a={a} t={M.cuspido} x={1300} y={420}><Placa texto="CUSPIDO" tam={56} cor={COR.verm} /></PopIn>}
        </S_>
      </>
    ),
    hud: () => <H>{ET("JULGADO INJUSTAMENTE", M.julgado, 960, 170, 70, -2)}</H>,
  },
  // 21 · "e pregado numa cruz" — o prego entra na madeira
  {
    de: M.pregado - 0.15, cam: push(1.05, 1.12, 960, 520),
    cena: (a) => {
      const hits = [M.pregado + 0.2, M.cruz + 0.1, M.cruz + 0.55];
      const lt = congela(a, hits, 3);
      const n = hits.filter((h) => lt >= h).length;
      return (
        <>
          <F n="golgota" />
          <S_>
            <rect x={480} y={660} width={960} height={150} fill="#8b5a35" stroke={COR.tinta} strokeWidth={8} />
            <path d="M520 700 L1400 700 M540 760 L1380 768" stroke={COR.tinta} strokeWidth={3} opacity={0.5} />
            <g transform={`translate(960 ${560 + n * 30}) scale(2.4)`}><Prego /></g>
            {hits.map((h, i) => <Impacto key={i} a={a} de={h} x={960} y={660} r={150} n={8} />)}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pregado + 0.2, M.cruz + 0.1, M.cruz + 0.55], 12, 0.25),
    hud: () => <H>{ET("PREGADO NUMA CRUZ", M.pregado, 960, 190, 74, -2, COR.verm)}</H>,
  },
  // 22 · "é ele que vai sentar no trono" — Jesus diante do grande trono branco
  {
    de: M.e - 0.1, cam: push(1.0, 1.15, 960, 560, 960, 500),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Gloria a={a} x={960} y={460} r={160} pulso={0.3 + k01(a, M.trono, M.trono + 0.4) * 0.8} />
          <Ps id="jt" a={a} x={960} y={1000} s={1.55} {...JESUS_JUIZ} expr="calmo" brilho={0.3 + 0.3 * k01(a, M.trono, M.trono + 0.4)} maoE={[-110, -160]} maoD={[110, -160]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("É ELE NO TRONO", M.sentar, 960, 150, 80, -3, COR.verm)}</H>,
  },
  // 23 · "Ninguém vai poder dizer que o juiz não sabe o que é sofrer. Ele sabe." — Jesus consola a ovelha
  {
    de: M.ninguem - 0.1, cam: push(1.05, 1.18, 960, 560, 900, 540),
    cena: (a) => {
      const mostra = a > M.ele - 0.1;
      return (
        <>
          <F n="monte" />
          <S_>
            {mostra && <Brilho cx={960} cy={560} rx={600} ry={460} cor="#fff3c4" op={0.7 * k01(a, M.ele - 0.1, M.ele + 0.4)} />}
            <Ov a={a} x={700} y={1000} s={1.5} expr={mostra ? "doce" : "chora"} lagrima={mostra ? 0 : (a * 1.2) % 1} olho={mostra ? [12, -10] : [0, 4]} />
            <Ps id="jc" a={a} x={1200} y={1010} s={1.45} {...JESUS_JUIZ} expr={mostra ? "sorriso" : "triste"} maoE={mostra ? [-120, -330] : [-170, -260]} maoD={[80, -120]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ELE SABE O QUE É SOFRER", M.ele - 0.1, 960, 180, 68, -2, COR.verm)}<Carimbo texto="HEBREUS 4:15" de={q(M.ele)} /></H>,
  },
  // ================================================================ COMPARTILHAR (S1) — "manda esse vídeo pra essa pessoa agora"
  // 23b · a ovelha manda o aviãozinho pra um amigo triste lá longe; ele recebe e sorri
  {
    de: M.s1 - 0.15, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const t0 = M.manda + 0.05, t1 = M.pessoa + 0.2;
      const [x, y, g] = a < t0 ? [560, 640, 0] : arco(a, t0, t1, [560, 640], [1460, 700], 260, Easing.inOut(Easing.quad));
      const chegou = a > t1;
      return (
        <>
          <F n="vila" />
          <S_>
            <Ov a={a} x={480} y={1000} s={1.45} expr={a > M.manda ? "ri" : "doce"} maoD={a > M.manda && a < t0 + 0.3 ? [140, -260] : [110, -170]} />
            <Ps id="amg" a={a} k={2} x={1460} y={1010} s={1.25} {...POVO_(3)} expr={chegou ? "sorriso" : "triste"} maoE={chegou ? [-80, -260] : [-70, -110]} esp />
            {!chegou && <g transform={`translate(${x} ${y}) rotate(${g * 0.3}) scale(1.3)`}><Aviaozinho /></g>}
            {chegou && <g transform={`translate(1380 ${1010 - 260 * 1.25}) scale(${pk(a, t1)})`}><Coracao /></g>}
            {a < M.manda && <PopIn a={a} t={M.dor - 0.1} x={1460} y={520}><Placa texto="NINGUÉM ME ENTENDE" tam={40} /></PopIn>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA ESSA PESSOA", M.manda, 960, 170, 80, -2, COR.verm)}</H>,
  },
  // ================================================================ ITEM 3 — OS LIVROS VÃO SER ABERTOS
  // 24 · livros caem em pilha; o grande abre com estrondo
  {
    de: M.tres, virada: true, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const hit = M.abertos + 0.1;
      const lt = congela(a, [hit], 4);
      const pilha = [{ x: 520, c: "#7a3d32", t: M.tres + 0.5 }, { x: 680, c: "#3f6f9e", t: M.tres + 0.65 }, { x: 1240, c: "#5f7466", t: M.tres + 0.8 }, { x: 1400, c: "#6b4a3a", t: M.tres + 0.95 }];
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {pilha.map((p, i) => {
              const y = ir(a, p.t, p.t + 0.35, -300, 960, Easing.in(Easing.quad));
              const [sx, sy] = amassa(a, [p.t + 0.35], 0.2);
              return <Em key={i} x={p.x} y={y} s={1.2}><g transform={`scale(${sx} ${sy})`}><LivroFechado cor={p.c} rot={(i - 1.5) * 4} /></g></Em>;
            })}
            <g transform="translate(960 640)"><LivroGrande w={560} h={400} abre={ir(lt, hit - 0.15, hit, 0, 1, Easing.in(Easing.quad))} brilho={k01(a, hit, hit + 0.3)} /></g>
            <Poeira a={a} de={hit} x={960} y={860} s={2.4} />
            <QuadroImpacto a={a} t={hit} x={960} y={640} r={330} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.abertos + 0.1], 18, 0.4),
  },
  // 25 · "os livros foram abertos… julgados pelo que estava escrito… de acordo com o que fizeram"
  {
    de: M.joao - 0.1, cam: push(1.0, 1.25, 960, 560, 1200, 600),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Gloria a={a} x={960} y={260} r={120} pulso={0.4} />
          {[{ x: 420, y: 540, s: 0.55, c: "#3f6f9e" }, { x: 1500, y: 540, s: 0.55, c: "#5f7466" }].map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${b.y + Math.sin(a * 2 + i) * 10}) scale(${b.s})`}><LivroGrande capa={b.c} /></g>
          ))}
          <g transform={`translate(1100 ${700 + Math.sin(a * 2) * 8}) scale(0.95)`}>
            <LivroGrande w={760} h={480} capa="#7a3d32" brilho={0.3} dir={a > M.acordo - 0.2 ? <PaginaVida a={a} de={M.acordo - 0.2} /> : undefined} />
          </g>
          {a > M.escrito && a < M.acordo && <rect x={1180} y={540} width={300} height={40} fill={COR.ouro} opacity={0.35} />}
        </S_>
      </>
    ),
    hud: () => <H>{ET("JULGADOS PELO QUE FIZERAM", M.julgados, 1380, 300, 62, -2, COR.verm)}<Carimbo texto="APOCALIPSE 20:12" de={q(M.abertos2)} /></H>,
  },
  // 26 · "não é só o que todo mundo viu… até o que estava escondido" — palco × caixa escondida que se abre
  {
    de: M.nao - 0.1, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const abre = k01(a, M.escondido - 0.2, M.escondido + 0.2);
      return (
        <>
          <F n="casa" />
          <S_>
            <path d="M360 -40 L560 -40 L700 1000 L220 1000 Z" fill="#fff3c4" opacity={0.45} />
            <Ov a={a} x={460} y={1000} s={1.3} expr={a > M.deus ? "nervosa" : "ri"} maoD={a > M.deus ? [86, -66] : [130, -260 + Math.sin(a * 14) * 20]} olho={a > M.deus ? [20, 0] : [0, 0]} />
            <g transform="translate(1300 900)">
              <rect x={-220} y={-260} width={440} height={260} rx={10} fill="#8b5a35" stroke={COR.tinta} strokeWidth={7} />
              {abre > 0 && <Brilho cx={0} cy={-280} rx={300 * abre} ry={260 * abre} cor="#fff3c4" op={0.9} />}
              <g transform={`translate(-230 -260) rotate(${-110 * abre})`}><rect x={0} y={-40} width={460} height={40} rx={8} fill="#a8743f" stroke={COR.tinta} strokeWidth={7} /></g>
              <Txt x={0} y={-110} t="ESCONDIDO" tam={54} cor={COR.papelClaro} />
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TODO MUNDO VIU", M.nao, 460, 160, 60, -3)}{ET("ATÉ O ESCONDIDO", M.escondido, 1300, 260, 70, 3, COR.verm)}<Carimbo texto="ECLESIASTES 12:14" de={q(M.escondido)} /></H>,
  },
  // 27 · "de toda palavra à toa, a gente vai ter que dar conta" — balões saem da boca e voam pro livro
  {
    de: M.jesus3 - 0.15, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const pal = ["BLÁ BLÁ", "FOFOCA", "#@!", "SÓ ZOEIRA", "TE ODEIO"];
      return (
        <>
          <F n="casa" />
          <S_>
            <g transform="translate(1440 640) scale(0.85)"><LivroGrande w={620} h={420} capa="#7a3d32" brilho={0.3} /></g>
            <Ov a={a} x={480} y={1000} s={1.45} expr={a > M.conta ? "nervosa" : "fala"} boca={a < M.conta ? 0.3 + 0.5 * Math.abs(Math.sin(a * 14)) : undefined} suor={a > M.conta} />
            {pal.map((t, i) => {
              const t0 = M.palavra + i * 0.32;
              if (a < t0) return null;
              const [x, y] = arco(a, t0, t0 + 0.9, [560, 640], [1300 + (i % 3) * 120, 560 + (i % 2) * 120], 280, Easing.inOut(Easing.quad));
              const enc = 1 - k01(a, t0 + 0.75, t0 + 0.9) * 0.7;
              return <g key={i} transform={`translate(${x} ${y}) scale(${enc})`}><Balao x={0} y={0} texto={t} k={pk(a, t0)} tam={36} cauda={[-40, 50]} rot={i % 2 ? 4 : -4} /></g>;
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TODA PALAVRA À TOA", M.palavra, 960, 160, 70, -2, COR.verm)}<Carimbo texto="MATEUS 12:36" de={q(M.palavra)} /></H>,
  },
  // 28 · "Aquela mensagem que você apagou" — celular: mensagem vira "apagada"
  {
    de: M.aquela - 0.1, cam: push(1.15, 1.3, 960, 540),
    cena: (a) => {
      const apag = a > M.apagou - 0.05;
      return (
        <>
          <F n="casa" />
          <S_>
            <g transform="translate(960 560) scale(3.6)">
              <Celular>
                <path d="M-40 -60 L30 -60 L30 -30 L-30 -30 L-40 -22 Z" fill="#e2d6bd" stroke={COR.tinta} strokeWidth={1.5} />
                <path d="M40 -10 L-20 -10 L-20 24 L30 24 L40 32 Z" fill={apag ? "#d9d4c9" : "#b9d3a8"} stroke={COR.tinta} strokeWidth={1.5} />
                <Txt x={10} y={12} t={apag ? "apagada" : "te odeio"} tam={apag ? 11 : 13} cor={apag ? "#7a7268" : COR.tinta} />
                {apag && <Txt x={-30} y={12} t="⊘" tam={12} cor="#7a7268" />}
              </Celular>
            </g>
            {apag && <Impacto a={a} de={M.apagou} x={1000} y={560} r={140} n={8} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A MENSAGEM QUE VOCÊ APAGOU", M.mensagem, 960, 150, 64, -2, COR.verm)}</H>,
  },
  // 29 · "Aquele pensamento que ninguém viu. Tá tudo ali." — nuvem de pensamento; o livro mostra tudo
  {
    de: M.pensamento - 0.15, cam: push(1.0, 1.1, 960, 540, 1100, 540),
    cena: (a) => {
      const mostra = a > M.ta - 0.1;
      return (
        <>
          <F n="casa" />
          <S_>
            <Ov a={a} x={460} y={1000} s={1.45} expr={mostra ? "boquiaberta" : "sem-graca"} suor={mostra} olho={mostra ? [20, -4] : [-6, -12]} maoE={mostra ? [-110, -240] : [-86, -66]} maoD={mostra ? [110, -240] : [86, -66]} />
            <g transform={`translate(${mostra ? 1340 : 520} ${mostra ? 440 : 420}) scale(${mostra ? 0.6 : 1})`}>
              <path d="M-150 40 a50 50 0 0 1 20 -80 a70 70 0 0 1 120 -30 a60 60 0 0 1 110 30 a46 46 0 0 1 20 80 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <path d="M-90 0 q20 -30 40 0 t40 0 t40 0 t40 0" stroke={COR.verm} strokeWidth={8} fill="none" />
            </g>
            {!mostra && [0, 1].map((i) => <circle key={i} cx={470 + i * 20} cy={700 - i * 70} r={14 + i * 8} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} />)}
            {mostra && <PopIn a={a} t={M.ta - 0.1} x={1320} y={660} s={0.9}><LivroGrande w={760} h={480} capa="#7a3d32" brilho={0.4} esq={<g transform="scale(1.6)"><Celular><Txt x={0} y={4} t="te odeio" tam={13} /></Celular></g>} /></PopIn>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O PENSAMENTO QUE NINGUÉM VIU", M.pensamento, 960, 150, 60, -2)}{ET("TÁ TUDO ALI", M.ta, 1320, 300, 80, 3, COR.verm)}</H>,
  },
  // 30 · "Se acabasse aqui, ninguém escapava" — livros gigantes sobre uma multidão pequenina
  {
    de: M.se - 0.15, cam: push(1.0, 1.12, 960, 560, 960, 600),
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <rect x={-40} y={-40} width={2000} height={1160} fill="#2b2430" opacity={0.6} />
          {[{ x: 520, c: "#7a3d32" }, { x: 1400, c: "#3f6f9e" }].map((b, i) => <g key={i} transform={`translate(${b.x} ${380 + Math.sin(a * 1.5 + i) * 10}) scale(0.8)`}><LivroGrande capa={b.c} /></g>)}
          {Array.from({ length: 12 }, (_, i) => <Em key={i} x={180 + i * 140} y={1040} s={0.6}><Silhueta cor="#6a6070" /></Em>)}
          <Ov a={a} x={960} y={1040} s={0.9} expr="nervosa" suor olho={[0, -12]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NINGUÉM ESCAPAVA", M.escapava, 960, 760, 74, -2, COR.verm)}</H>,
  },
  // 31 · "Mas guarda isso: João viu outro livro também." — livro dourado, lacrado, ao longe
  {
    de: M.mas - 0.15, cam: (a, de) => [ir(a, de, M.livro + 0.6, 1.0, 1.3), 960, ir(a, de, M.livro + 0.6, 540, 420)],
    cena: (a) => (
      <>
        <F n="tronoBranco" />
        <S_>
          <Brilho cx={960} cy={420} rx={520} ry={420} cor="#fff3c4" op={0.5 + 0.5 * k01(a, M.outro, M.livro + 0.3)} />
          <PopIn a={a} t={M.outro - 0.1} x={960} y={420} s={0.9}>
            <g>
              <path d="M-200 -260 L200 -260 L210 260 L-210 260 Z" fill="#e2b44a" stroke={COR.tinta} strokeWidth={8} />
              <path d="M-170 -230 L170 -230 L178 230 L-178 230 Z" fill="none" stroke="#b98a2a" strokeWidth={6} />
              <rect x={-60} y={-20} width={120} height={90} rx={10} fill="#8b5a35" stroke={COR.tinta} strokeWidth={6} />
              <g transform="translate(0 -120) scale(0.7)"><Interroga cor="#fffaf0" /></g>
            </g>
          </PopIn>
          <Brilhos a={a} pts={[[700, 240, 26], [1220, 260, 30], [1260, 560, 20], [680, 580, 22]]} />
          <Ov a={a} x={1500} y={1040} s={1.1} expr="surpresa" olho={[-14, -10]} maoE={[-130, -240]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("GUARDA ISSO", M.guarda, 560, 300, 70, -3)}{ET("OUTRO LIVRO", M.outro, 960, 860, 80, 2, COR.verm)}</H>,
  },
];
