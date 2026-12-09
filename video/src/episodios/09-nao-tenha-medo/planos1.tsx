// Planos do ep. 9 — gancho (0–28 s) e item 1 "Serafins" (Is 6).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Interroga, k01, pk, PopIn, Txt } from "../07-juizo-final/fx";
import { DANIEL } from "../06-miguel-vs-diabo/elenco";
import { ZACARIAS } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Clarao, ET, F, Gloria, H, Ondas, Ov, Plano, Ps, push, S_ } from "./comum";
import { AltarIncenso, Brasa, CartaSer, Fumaca, Incensario, ISAIAS, PASTOR, QuadroAnjinho, Serafim } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M1_ = {
  anjo: w("H1", "anjo"), aparece: w("H1", "aparece,"), primeira: w("H1", "primeira"), fala: w("H1", "fala"), nao: w("H1", "não"), tenha: w("H1", "tenha"), medo: w("H1", "medo."), por: w("H1", "Por"),
  pastores: w("H2", "pastores"), apavorados: w("H2", "apavorados."), zacarias: w("H2", "Zacarias"), assustou: w("H2", "assustou."), daniel: w("H2", "Daniel"), caiu: w("H2", "caiu"), chao: w("H2", "chão."),
  bebe: w("H3", "bebê"), asinha: w("H3", "asinha"), quadros: w("H3", "quadros."), esquece: w("H3", "Esquece"),
  cinco: w("H4", "cinco."), quinto: w("H4", "quinto"), perigoso: w("H4", "perigoso,"), bonito: w("H4", "bonito."),
  um: T.I1a, serafins: w("I1a", "serafins."),
  isaias: w("I1b", "Isaías"), senhor: w("I1b", "Senhor"), trono: w("I1b", "trono"), acima: w("I1b", "acima"), serafins2: w("I1b", "serafins."), seis: w("I1b", "seis"),
  rosto: w("I1c", "rosto,"), pes: w("I1c", "pés,"), voavam: w("I1c", "voavam."), clamavam: w("I1c", "clamavam"),
  santo1: w("D1", "Santo,"), santo2: w("D1", "santo,", 2), santo3: w("D1", "santo", 3), exercitos: w("D1", "Exércitos."), toda: w("D1", "Toda"), gloria: w("D1", "glória."),
  portas: w("I1d", "portas"), tremeram: w("I1d", "tremeram"), encheu: w("I1d", "encheu"), fumaca: w("I1d", "fumaça."),
  serafim: w("I1e", "serafim"), hebraica: w("I1e", "hebraica"), fogo: w("I1e", "fogo."), deles: w("I1e", "deles"), voou: w("I1e", "voou"), brasa: w("I1e", "brasa"), tocou: w("I1e", "tocou"), culpa: w("I1e", "culpa"), tirada: w("I1e", "tirada."),
};
const M = M1_;

/** sombra (silhueta escura) de um desenho — usada para as 6 asas na parede */
const Silh: React.FC<{ children: React.ReactNode; op?: number }> = ({ children, op = 0.6 }) => (
  <div style={{ position: "absolute", inset: 0, filter: "brightness(0)", opacity: op }}>{children}</div>
);

/** a cena final do item 1 (Isaías tocado pela brasa) — também é o quadro congelado da pausa */
export const cenaBrasa = (a: number) => {
  const sai = M.voou - 0.1, toca = M.tocou;
  const [bx, by] = arco(a, sai, toca, [1500, 330], [700, 610], 180, Easing.inOut(Easing.cubic));
  const [sx, sy] = amassa(a, [toca], 0.25);
  const quente = k01(a, toca - 0.03, toca + 0.1) * (1 - k01(a, toca + 0.3, toca + 1.4));
  return (
    <>
      <F n="templo" />
      <S_>
        <Brilho cx={700} cy={600} rx={420} ry={420} cor="#ffb04a" op={0.85 * quente} />
        <Em x={a < sai ? 1500 : ir(a, sai, toca, 1500, 900, Easing.inOut(Easing.cubic))} y={a < sai ? 520 : ir(a, sai, toca, 520, 600)} s={0.62} espelho>
          <Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 9) * 14} brilho={0.8} />
        </Em>
        <Ps id="isa" a={a} {...ISAIAS} x={640} y={1000} s={1.15} ss={[sx, sy]} expr={a < toca ? "medo" : a < M.culpa ? "olhos-fechados" : "choro-alegre"}
          olho={[14, -8]} maoE={[-70, -180]} maoD={a < toca ? [80, -200] : [60, -150]} />
        {a > sai && a < toca + 0.15 && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, toca, [1500, 330], [700, 610], 180, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={34} cor="#d0582a" />}
        {a > M.brasa - 0.6 && <Em x={a < sai ? 1500 : bx} y={a < sai ? 330 : by} s={1.2} rot={a < sai ? 0 : -20}><Brasa a={a} tenaz={a < toca + 0.6} /></Em>}
        <Impacto a={a} de={toca} x={700} y={610} r={130} />
      </S_>
    </>
  );
};

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: a ovelha enorme, iluminada de cima; atrás dela, a sombra de 6 asas se abre na parede
  {
    de: 0, cam: (a) => camEntre(a, 0, M.primeira, [1.22, 960, 500], [1.04, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const abre = ir(a, 0, M.aparece + 0.3, 0.35, 1, Easing.out(Easing.cubic));
      const arrepio = a > M.aparece ? Math.sin(a * 60) * 3 * (1 - k01(a, M.aparece, M.aparece + 0.8)) : 0;
      return (
        <>
          <F n="breu" />
          <Silh op={0.55 * abre + 0.15}>
            <S_><Em x={960} y={430} s={1.2 * (0.7 + 0.3 * abre)}><Serafim a={a} rosto={1 - abre * 0.2} pes={1} bat={Math.sin(a * 5) * 10 * abre} brilho={0} /></Em></S_>
          </Silh>
          <S_>
            <Brilho cx={960} cy={-60} rx={700} ry={900} cor="#fff3c4" op={0.55 + 0.35 * k01(a, M.aparece - 0.05, M.aparece + 0.1)} />
            <path d="M700 -40 L1220 -40 L1420 1120 L500 1120 Z" fill="#fff6d8" opacity={0.18 + 0.12 * k01(a, M.aparece, M.aparece + 0.2)} />
            <Ov a={a} x={960 + arrepio} y={1150} s={2.3} expr={a > M.aparece ? "boquiaberta" : "surpresa"} olho={[0, -16]} suor={a > M.aparece}
              maoE={a > M.aparece ? [-120, -200] : [-80, -150]} maoD={a > M.aparece ? [120, -200] : [80, -150]} reacao={a > M.aparece} />
          </S_>
          <Clarao a={a} t={M.aparece} dur={0.5} />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.aparece], 12, 0.4),
  },
  // 2 · "…a primeira coisa que ele fala é: não tenha medo. Por quê?" — a voz desce do alto, o texto bate
  {
    de: M.primeira - 0.1, cam: (a) => camEntre(a, M.nao - 0.1, M.nao + 0.12, [1.14, 960, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          <Brilho cx={960} cy={-80} rx={760} ry={820} cor="#fff3c4" op={0.75} />
          <g transform={`rotate(${a * 5} 960 -60)`}><g opacity={0.5}><Gloria a={a} x={960} y={-60} r={260} /></g></g>
          <Ondas a={a} x={960} y={-40} ts={[M.primeira, M.fala, M.nao, M.tenha, M.medo]} r={420} />
          <Ov a={a} x={960} y={1160} s={2.0} expr={a > M.nao ? "boquiaberta" : "nervosa"} olho={[0, -16]} suor maoE={[-120, -220]} maoD={[120, -220]} reacao={a > M.nao} />
          {a > M.nao - 0.03 && <Em x={960} y={380}><g transform={`scale(${(2.2 - 1.2 * mola(a, M.nao - 0.03, { damping: 10, stiffness: 240 })) * 1})`}>
            <CarimboGrande texto="NÃO TENHA MEDO" a={a} de={M.nao} x={0} y={0} rot={-5} s={1.05} />
          </g></Em>}
          <QuadroImpacto a={a} t={M.nao} x={960} y={380} r={380} />
          {a > M.por - 0.05 && <Em x={1560} y={330} s={1.6 * pk(a, M.por - 0.05)} rot={10}><Interroga /></Em>}
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.nao, M.medo], 22, 0.45),
  },
  // 3 · "Os pastores de Belém ficaram apavorados." — clarão no campo à noite
  {
    de: T.H2 - 0.08, cam: push(1.04, 1.0, 960, 560),
    cena: (a) => {
      const luz = M.pastores + 0.2, cai = M.apavorados;
      return (
        <>
          <F n={a < luz ? "campoNoite" : "campoGloria"} />
          <S_>
            {[0, 1, 2].map((i) => {
              const x = [620, 960, 1300][i], rot = a > cai ? -ir(a, cai + i * 0.06, cai + 0.3 + i * 0.06, 0, [28, -22, 34][i], Easing.out(Easing.back(2))) : 0;
              return <Ps key={i} id={`pas${i}`} a={a} k={i} {...PASTOR(i)} x={x} y={960} s={1.05} rot={rot} esp={i === 1}
                expr={a > luz ? "espanto" : "calmo"} olho={[0, -14]} maoE={a > luz ? [-110, -300] : [-70, -110]} maoD={a > luz ? [110, -300] : [70, -110]} />;
            })}
            <Ov a={a} x={1660} y={1000} s={0.8} expr={a > luz ? "boquiaberta" : "tedio"} olho={[-10, -12]} />
          </S_>
          <Clarao a={a} t={luz} dur={0.6} cor="#fff3c4" />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pastores + 0.2], 14, 0.4),
    hud: () => <H>{ET("APAVORADOS", M.apavorados, 960, 230, 80, -3, COR.verm)}<Carimbo texto="LC 2:9" de={q(M.apavorados)} x={200} /></H>,
  },
  // 4 · "Zacarias se assustou." — o incensário cai
  {
    de: M.zacarias - 0.08, cam: push(1.08, 1.0, 1000, 540),
    cena: (a) => {
      const luz = M.zacarias + 0.12, solta = M.assustou;
      const [ix, iy] = arco(a, solta, solta + 0.45, [820, 700], [700, 960], 60, Easing.in(Easing.quad));
      return (
        <>
          <F n="santuario" />
          <S_>
            <Em x={1180} y={960}><AltarIncenso a={a} /></Em>
            <Brilho cx={1500} cy={500} rx={360} ry={420} cor="#fff6d8" op={0.9 * k01(a, luz - 0.05, luz + 0.2)} />
            <Ps id="zac" a={a} {...ZACARIAS} x={a > solta ? ir(a, solta, solta + 0.3, 900, 760, Easing.out(Easing.cubic)) : 900} y={980} s={1.15} rot={a > solta ? -8 : 0}
              expr={a > luz ? "espanto" : "calmo"} olho={[14, -8]} maoE={[-70, -150]} maoD={a > solta ? [140, -320] : [-80, -220]} />
            {a < solta ? <Em x={820} y={700}><Incensario a={a} /></Em> : <Em x={ix} y={iy} rot={ir(a, solta, solta + 0.45, 0, -110)}><Incensario a={a} fumaca={0.4} /></Em>}
          </S_>
          <Clarao a={a} t={luz} dur={0.5} />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.assustou + 0.45], 12, 0.3),
    hud: () => <H>{ET("SE ASSUSTOU", M.assustou, 760, 230, 76, 2, COR.verm)}<Carimbo texto="LC 1:12" de={q(M.assustou)} /></H>,
  },
  // 5 · "Daniel caiu com o rosto no chão." — à beira do rio
  {
    de: M.daniel - 0.08, cam: (a) => camEntre(a, M.caiu, M.caiu + 0.5, [1.0, 960, 540], [1.12, 960, 640]),
    cena: (a) => {
      const luz = M.daniel + 0.1, cai = M.caiu;
      const r = ir(a, cai, cai + 0.4, 0, 78, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [cai + 0.4], 0.3);
      return (
        <>
          <F n="ep6/rio" />
          <S_>
            <Brilho cx={1500} cy={300} rx={500} ry={420} cor="#fff6d8" op={0.95 * k01(a, luz - 0.05, luz + 0.2)} />
            <Ps id="dan" a={a} {...DANIEL} x={820} y={960} s={1.15} ss={[sx, sy]} rot={r} esp
              expr={a > luz ? "espanto" : "calmo"} olho={[16, -10]} maoE={a > cai ? [-150, -120] : [-70, -110]} maoD={a > cai ? [150, -140] : [70, -110]} />
          </S_>
          <Clarao a={a} t={luz} dur={0.5} />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.caiu + 0.4], 16, 0.35),
    hud: () => <H>{ET("CAIU COM O ROSTO NO CHÃO", M.chao - 0.4, 960, 230, 66, -2, COR.verm)}<Carimbo texto="DN 10:9" de={q(M.caiu + 0.3)} /></H>,
  },
  // 6 · "Porque os anjos da Bíblia não se parecem com o bebê gordinho de asinha dos quadros. Esquece essa imagem."
  {
    de: T.H3 - 0.1, cam: (a) => a < M.esquece ? camEntre(a, T.H3, M.quadros, [1.0, 960, 520], [1.18, 960, 470]) : camEntre(a, M.esquece, M.esquece + 0.25, [1.18, 960, 470], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const cai = M.esquece + 0.25;
      const y = a < cai ? 460 : ir(a, cai, cai + 0.35, 460, 900, Easing.in(Easing.quad));
      const rot = a < cai ? 0 : ir(a, cai, cai + 0.35, 0, 16, Easing.in(Easing.quad));
      return (
        <>
          <F n="galeria" />
          <S_>
            <Em x={960} y={y} rot={rot} s={0.62}><QuadroAnjinho a={a} racha={k01(a, cai + 0.35, cai + 0.4)} /></Em>
            <Impacto a={a} de={cai + 0.35} x={960} y={900} r={200} />
            <Ov a={a} x={1420} y={1000} s={1.0} expr={a > M.esquece ? "sem-graca" : "doce"} olho={[-16, -12]} maoE={[-70, -140]} maoD={[80, -140]} />
          </S_>
          <S_ tinta={false}>{a > M.esquece - 0.05 && a < cai + 0.1 && <XErrado cx={960} cy={460} tam={520} de={q(M.esquece)} />}</S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.6], 20, 0.4),
    hud: () => <H>{ET("O QUE A GENTE IMAGINA", T.H3 + 0.3, 960, 140, 62, -2)}{ET("BEBÊ DE ASINHA?", M.bebe, 520, 640, 64, 4, COR.verm)}</H>,
  },
  // 7 · "A Bíblia descreve cinco. E o quinto é o mais perigoso, justamente porque é o mais bonito."
  {
    de: T.H4 - 0.1, cam: (a) => a < M.quinto ? push(1.0, 1.04)(a, T.H4, M.quinto) : camEntre(a, M.quinto, M.perigoso + 0.4, [1.04, 960, 540], [1.55, 1500, 520], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          {[0, 1, 2, 3, 4].map((i) => (
            <PopIn key={i} a={a} t={M.cinco - 0.6 + i * 0.14} x={420 + i * 270} y={500} rot={[-4, 3, -2, 4, -3][i]}>
              <CartaSer n={i + 1} dourada={i === 4 && a > M.quinto} a={a} />
            </PopIn>
          ))}
          {a > M.bonito && <Brilhos a={a} pts={[[1420, 340, 26], [1590, 400, 22], [1500, 280, 30], [1620, 600, 20]]} />}
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.perigoso], 10, 0.3),
    hud: () => <H>{ET("A BÍBLIA DESCREVE 5", M.cinco - 0.3, 960, 170, 70, -2)}{ET("O 5º É O MAIS PERIGOSO", M.perigoso, 1240, 860, 62, 2, COR.verm)}</H>,
  },

  // ================================================================ ITEM 1 · SERAFINS
  // 8 · "Um: os serafins." — virada; o serafim aparece no templo
  {
    de: T.I1a - 0.12, virada: true, cam: (a) => camEntre(a, M.serafins, M.serafins + 1.4, [1.0, 960, 560], [1.08, 960, 500]),
    cena: (a) => {
      const k = mola(a, M.serafins - 0.05, { damping: 12, stiffness: 170 });
      return (
        <>
          <F n="templo" />
          <S_>
            {a > M.serafins - 0.05 && <Em x={960} y={ir(a, M.serafins - 0.05, M.serafins + 0.5, 300, 470, Easing.out(Easing.cubic))} s={0.95 * k}>
              <Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 8) * 16} />
            </Em>}
          </S_>
          <Clarao a={a} t={M.serafins} dur={0.45} cor="#fff3c4" />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.serafins], 12, 0.35),
  },
  // 9 · "Isaías viu o Senhor num trono alto." — câmera sobe de Isaías até o trono de luz
  {
    de: T.I1b - 0.1, cam: (a) => camEntre(a, M.isaias + 0.3, M.trono + 0.5, [1.5, 960, 860], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Gloria a={a} x={960} y={330} r={170} pulso={k01(a, M.senhor, M.senhor + 0.4)} />
          <Ps id="isa" a={a} {...ISAIAS} x={960} y={1060} s={0.78} expr="espanto" olho={[0, -16]} maoE={[-110, -240]} maoD={[110, -240]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("ISAÍAS", M.isaias + 0.1, 760, 860, 60, -3)}{ET("UM TRONO ALTO", M.trono, 960, 140, 66, 2)}<Carimbo texto="IS 6:1" de={q(M.trono)} /></H>,
  },
  // 10 · "E acima dele, serafins. Cada um com seis asas."
  {
    de: M.acima - 0.12, cam: (a) => a < M.seis - 0.1 ? push(1.0, 1.05, 960, 520)(a, M.acima, M.seis) : camEntre(a, M.seis - 0.1, M.seis + 0.3, [1.05, 960, 520], [1.35, 640, 440], Easing.out(Easing.cubic)),
    cena: (a) => {
      const d = M.serafins2 - 0.3;
      const [x1, y1] = arco(a, d - 0.3, d + 0.5, [-200, -300], [600, 380], -120, Easing.out(Easing.cubic));
      const [x2, y2] = arco(a, d - 0.2, d + 0.6, [2120, -300], [1320, 380], -120, Easing.out(Easing.cubic));
      return (
        <>
          <F n="templo" />
          <S_>
            <Gloria a={a} x={960} y={330} r={170} />
            <Em x={x1} y={y1} s={0.62}><Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 9) * 16} /></Em>
            <Em x={x2} y={y2} s={0.62} espelho><Serafim a={a + 0.3} rosto={1} pes={1} bat={Math.sin(a * 9 + 1) * 16} /></Em>
            <Ps id="isa" a={a} {...ISAIAS} x={960} y={1060} s={0.6} expr="espanto" olho={[0, -16]} maoE={[-110, -240]} maoD={[110, -240]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("6 ASAS CADA UM", M.seis, 960, 160, 84, -2, COR.verm)}<Carimbo texto="IS 6:2" de={q(M.seis)} /></H>,
  },
  // 11 · "Com duas cobriam o rosto, com duas cobriam os pés, e com duas voavam." — cada par se mexe na palavra
  {
    de: T.I1c - 0.1, cam: push(1.0, 1.06, 960, 500),
    cena: (a) => {
      const rosto = ir(a, M.rosto - 0.25, M.rosto + 0.15, 0, 1, Easing.out(Easing.back(1.6)));
      const pes = ir(a, M.pes - 0.25, M.pes + 0.15, 0, 1, Easing.out(Easing.back(1.6)));
      const voa = a > M.voavam - 0.2 ? Math.sin((a - M.voavam) * 10) * 26 : 0;
      return (
        <>
          <F n="templo" style={{ filter: "blur(3px) brightness(0.92)" }} />
          <S_>
            <Em x={960} y={520} s={1.25}><Serafim a={a} rosto={rosto} pes={pes} bat={voa} /></Em>
            {([[M.rosto, "ROSTO", 1320, 200, 1080, 270], [M.pes, "PÉS", 1320, 900, 1080, 740], [M.voavam, "VOAM", 520, 300, 640, 430]] as [number, string, number, number, number, number][]).map(([t, txt, x, y, x2, y2]) => a > t - 0.1 && (
              <g key={txt} opacity={k01(a, t - 0.1, t + 0.1)}>
                <path d={`M${x} ${y} Q${(x + x2) / 2 + 40} ${(y + y2) / 2 - 40} ${x2} ${y2}`} stroke={COR.verm} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${k01(a, t - 0.1, t + 0.25)} 1`} />
                <Txt x={x} y={y - 20} t={txt} tam={86} cor={COR.verm} rot={-4} />
              </g>
            ))}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.rosto + 0.1, M.pes + 0.1], 8, 0.25),
  },
  // 12 · "E clamavam um para o outro:" — dois serafins frente a frente
  {
    de: M.voavam + 0.7, cam: push(1.0, 1.06, 960, 480),
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Gloria a={a} x={960} y={330} r={150} />
          <Em x={560} y={470} s={0.7}><Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 9) * 14} /></Em>
          <Em x={1360} y={470} s={0.7} espelho><Serafim a={a + 0.4} rosto={1} pes={1} bat={Math.sin(a * 9 + 2) * 14} /></Em>
          <Ondas a={a} x={760} y={380} ts={[M.clamavam, M.clamavam + 0.5]} r={140} />
          <Ondas a={a} x={1160} y={380} ts={[M.clamavam + 0.25, M.clamavam + 0.75]} r={140} />
        </S_>
      </>
    ),
  },
  // 13 · "Santo, santo, santo é o Senhor dos Exércitos." — SANTO ×3, a câmera treme a cada um
  {
    de: T.D1 - 0.08, cam: (a) => camEntre(a, M.santo1, M.exercitos + 0.6, [1.0, 960, 540], [1.1, 960, 520]),
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Gloria a={a} x={960} y={330} r={170} pulso={[M.santo1, M.santo2, M.santo3].filter((t) => a > t && a < t + 0.4).length} />
          <Em x={340} y={520} s={0.62}><Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 9) * 14} /></Em>
          <Em x={1580} y={520} s={0.62} espelho><Serafim a={a + 0.4} rosto={1} pes={1} bat={Math.sin(a * 9 + 2) * 14} /></Em>
          <Ondas a={a} x={960} y={420} ts={[M.santo1, M.santo2, M.santo3]} r={360} dur={1.2} />
          <QuadroImpacto a={a} t={M.santo3} x={960} y={720} r={300} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.santo1, M.santo2, M.santo3], 20, 0.3),
    hud: () => <H>{ET("SANTO", M.santo1 - 0.03, 760, 330, 120, -6, COR.verm)}{ET("SANTO", M.santo2 - 0.03, 1160, 530, 130, 4, COR.verm)}{ET("SANTO", M.santo3 - 0.03, 960, 750, 150, -3, COR.verm)}<Carimbo texto="IS 6:3" de={q(M.santo1)} /></H>,
  },
  // 14 · "Toda a terra está cheia da sua glória." — a luz cobre a terra
  {
    de: M.toda - 0.1, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const k = k01(a, M.toda, M.gloria + 0.4);
      return (
        <>
          <F n="globo" />
          <S_>
            <Brilho cx={960} cy={520} rx={300 + 700 * k} ry={300 + 600 * k} cor="#fff1c4" op={0.85} />
            <g transform={`rotate(${a * 6} 960 520)`}><g opacity={k}><Gloria a={a} x={960} y={520} r={180 + 200 * k} /></g></g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TODA A TERRA", M.toda, 960, 160, 72, -2)}{ET("CHEIA DA SUA GLÓRIA", M.gloria - 0.6, 960, 860, 72, 2, COR.verm)}</H>,
  },
  // 15 · "As portas do templo tremeram com a voz deles, e a casa se encheu de fumaça."
  {
    de: T.I1d - 0.1, cam: push(1.12, 1.0, 960, 540),
    cena: (a) => (
      <>
        <F n="templo" />
        <S_>
          <Gloria a={a} x={960} y={330} r={170} />
          <Fumaca a={a} k={k01(a, M.encheu - 0.6, M.fumaca + 1.0)} />
        </S_>
      </>
    ),
    tremor: (a) => (a > M.tremeram - 0.05 && a < M.encheu ? [Math.sin(a * 70) * 10, Math.cos(a * 60) * 8] : tremor(a, [M.portas], 10, 0.3)),
    hud: () => <H>{ET("AS PORTAS TREMERAM", M.tremeram, 960, 160, 70, -2, COR.verm)}{ET("FUMAÇA", M.fumaca, 960, 760, 76, 3)}<Carimbo texto="IS 6:4" de={q(M.tremeram)} /></H>,
  },
  // 16 · "O nome serafim vem de uma palavra hebraica ligada a fogo."
  {
    de: T.I1e - 0.1, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          <Brilho cx={960} cy={480} rx={700} ry={400} cor="#ffb04a" op={0.35 + 0.5 * k01(a, M.fogo, M.fogo + 0.3)} />
          <PopIn a={a} t={M.serafim - 0.1} x={960} y={400}><Txt x={0} y={40} t="SERAFIM" tam={170} cor="#f6ecd0" rot={-2} /></PopIn>
          {a > M.fogo - 0.05 && <Em x={960} y={720} s={pk(a, M.fogo - 0.05)}><Brasa a={a} tenaz={false} s={2.2} /></Em>}
          <Impacto a={a} de={M.fogo} x={960} y={720} r={160} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("≈ ARDENTE, QUE QUEIMA", M.fogo - 0.2, 960, 180, 80, -2, COR.verm)}</H>,
  },
  // 17 · "E um deles voou até Isaías com uma brasa viva na mão, tocou a boca dele e disse: a tua culpa foi tirada."
  {
    de: M.deles - 0.12, cam: (a) => camEntre(a, M.voou, M.tocou + 0.2, [1.0, 1100, 540], [1.16, 760, 560], Easing.inOut(Easing.cubic)),
    cena: cenaBrasa,
    tremor: (a) => tremor(a, [M.tocou], 18, 0.4),
    hud: () => <H>{ET("UMA BRASA VIVA", M.brasa - 0.1, 1340, 180, 64, 3)}{ET("A TUA CULPA FOI TIRADA", M.culpa - 0.35, 1180, 820, 64, -2, COR.verm)}<Carimbo texto="IS 6:6-7" de={q(M.tocou)} /></H>,
  },
];
