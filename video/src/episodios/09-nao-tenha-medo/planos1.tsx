// Planos do ep. 9 — gancho (0–28 s) e item 1 "Serafins" (Is 6).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, XErrado } from "../../estilo/tintaPapel";
import { Livro } from "../05-o-que-o-diabo-nao-pode/elenco";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { k01, pk, PopIn, Txt } from "../07-juizo-final/fx";
import { DANIEL } from "../06-miguel-vs-diabo/elenco";
import { ZACARIAS } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Ate, Clarao, ET, F, Gloria, H, Ondas, Ov, Plano, Ps, push, S_ } from "./comum";
import { Brasa, CartaSer, Fumaca, ISAIAS, PASTOR, Querubim, Roda, Serafim } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M1_ = {
  cheia: w("H1", "cheia"), olhos: w("H1", "olhos."),
  seisH: w("H2", "seis"), asasH: w("H2", "asas,"), cobrindo: w("H2", "cobrindo"), rostoH: w("H2", "rosto."),
  homemH: w("H3", "homem,"), leaoH: w("H3", "leão,"), boiH: w("H3", "boi"), aguiaH: w("H3", "águia."),
  filme: w("H4", "filme."), ta: w("H4", "Tá"), biblia: w("H4", "Bíblia."),
  tantos: w("H5", "tantos"), anjos: w("H5", "anjos"), chegam: w("H5", "chegam"), dizendo: w("H5", "dizendo:"), nao: w("H5", "não"), tenha: w("H5", "tenha"), medo: w("H5", "medo."),
  cinco: w("H6", "cinco."), quinto: w("H6", "quinto"), perigoso: w("H6", "perigoso,"), porque: w("H6", "porque"), bonito: w("H6", "bonito."),
  um: T.I1a, serafins: w("I1a", "serafins."),
  isaias: w("I1b", "Isaías"), senhor: w("I1b", "Senhor"), trono: w("I1b", "trono"), acima: w("I1b", "acima"), serafins2: w("I1b", "serafins."), seis: w("I1b", "seis"),
  rosto: w("I1c", "rosto,"), pes: w("I1c", "pés,"), voavam: w("I1c", "voavam."), clamavam: w("I1c", "clamavam"),
  santo1: w("D1", "Santo,"), santo2: w("D1", "santo,", 2), santo3: w("D1", "santo", 3), exercitos: w("D1", "Exércitos."), toda: w("D1", "Toda"), gloria: w("D1", "glória."),
  portas: w("I1d", "portas"), tremeram: w("I1d", "tremeram"), encheu: w("I1d", "encheu"), fumaca: w("I1d", "fumaça."),
  serafim: w("I1e", "serafim"), hebraica: w("I1e", "hebraica"), fogo: w("I1e", "fogo."), deles: w("I1e", "deles"), voou: w("I1e", "voou"), brasa: w("I1e", "brasa"), tocou: w("I1e", "tocou"), culpa: w("I1e", "culpa"), tirada: w("I1e", "tirada."),
};
const M = M1_;

/** rolo de filme correndo com os 3 seres (gancho "Não é filme") */
const Filme: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-400} y={290} width={2900} height={500} fill="#1d1612" stroke={COR.tinta} strokeWidth={6} />
    {Array.from({ length: 30 }, (_, i) => <g key={i}><rect x={-380 + i * 100} y={308} width={52} height={30} rx={6} fill="#efe6d2" /><rect x={-380 + i * 100} y={742} width={52} height={30} rx={6} fill="#efe6d2" /></g>)}
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} transform={`translate(${-260 + i * 520} 540)`}>
        <rect x={-230} y={-180} width={460} height={360} fill="#3a2f45" stroke="#efe6d2" strokeWidth={4} />
        <g transform="translate(0 0)">
          {i % 3 === 0 && <g transform="scale(0.5)"><Roda r={260} gira={a * 40} olhos={1.2} brilho={0.5} /></g>}
          {i % 3 === 1 && <g transform="translate(0 40) scale(0.55)"><Serafim a={a} rosto={1} pes={1} bat={Math.sin(a * 9) * 12} brilho={0.6} /></g>}
          {i % 3 === 2 && <g transform="translate(0 150) scale(0.42)"><Querubim rostos={4} asas={1} bat={Math.sin(a * 8) * 10} /></g>}
        </g>
      </g>
    ))}
  </g>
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
  // ================================================================ GANCHO (0–23 s): 6 cortes, choque no 1º quadro
  // 1 · "Uma roda gigante, cheia de olhos." — a roda enche a tela; todos os olhos abrem de uma vez
  {
    de: 0, cam: (a) => a < M.cheia ? camEntre(a, 0, M.cheia, [1.45, 960, 540], [1.12, 960, 540], Easing.out(Easing.cubic)) : camEntre(a, M.cheia, M.olhos + 0.25, [1.12, 960, 540], [1.32, 960, 560], Easing.out(Easing.back(1.6))),
    cena: (a) => {
      const abre = ir(a, M.cheia - 0.05, M.olhos + 0.05, 0, 1.25, Easing.in(Easing.quad));
      const lux = 0.35 + 0.5 * k01(a, M.olhos - 0.05, M.olhos + 0.1);
      return (
        <>
          <F n="breu" />
          <S_>
            <Brilho cx={960} cy={540} rx={900} ry={700} cor="#d9fff0" op={lux} />
            <Em x={960} y={540} s={1.95}><Roda r={250} ro={30} gira={a * 38} olhos={abre} vira={a * 1.4} ol={a > M.olhos ? [0, 0] : [Math.sin(a * 7) * 0.6, 0.3]} brilho={0.4 + 0.6 * lux} /></Em>
            <QuadroImpacto a={a} t={M.olhos} x={960} y={540} r={520} />
            <Impacto a={a} de={0.1} x={960} y={540} r={420} n={12} />
          </S_>
          <Clarao a={a} t={0.12} dur={0.3} />
        </>
      );
    },
    tremor: (a) => tremor(a, [0.12, M.olhos], 22, 0.4),
    hud: () => <H><Carimbo texto="EZ 1:18" de={q(M.olhos)} /></H>,
  },
  // 2 · "Um ser de seis asas, cobrindo o rosto." — clarão, o serafim gigante; as asas fecham sobre o rosto
  {
    de: T.H2 - 0.08, cam: (a) => camEntre(a, T.H2, M.rostoH + 0.4, [1.0, 960, 560], [1.22, 960, 430], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="nuvemFogo" />
        <S_>
          <Em x={960} y={600} s={1.25 * (0.85 + 0.15 * mola(a, T.H2 - 0.05, { damping: 11, stiffness: 160 }))}>
            <Serafim a={a} rosto={ir(a, M.cobrindo - 0.1, M.rostoH + 0.15, 0, 1, Easing.inOut(Easing.cubic))} pes={1} bat={Math.sin(a * 11) * 16 * k01(a, M.seisH, M.asasH + 0.2)} brilho={1} />
          </Em>
          <Impacto a={a} de={M.rostoH + 0.1} x={960} y={360} r={200} />
        </S_>
        <Clarao a={a} t={T.H2 - 0.04} dur={0.4} cor="#ffe6a8" />
      </>
    ),
    tremor: (a) => tremor(a, [T.H2, M.seisH], 16, 0.35),
    hud: () => <H>{ET("6 ASAS", M.seisH, 1520, 300, 96, 4, COR.verm)}<Carimbo texto="IS 6:2" de={q(M.seisH)} /></H>,
  },
  // 3 · "Quatro rostos: homem, leão, boi e águia." — um rosto estoura a cada palavra
  {
    de: T.H3 - 0.08, cam: (a) => camEntre(a, T.H3, M.aguiaH + 0.4, [1.1, 960, 520], [1.0, 960, 560]),
    cena: (a) => {
      const ts = [M.homemH, M.leaoH, M.boiH, M.aguiaH];
      const n = ts.reduce((s, t, i) => s + ir(a, t - 0.06, t + 0.12, 0, 1), 0);
      return (
        <>
          <F n="nuvemFogo" />
          <S_>
            <Em x={960} y={1380} s={2.05}><Querubim rostos={n} asas={1} bat={Math.sin(a * 9) * 12} pes={0} /></Em>
            {ts.map((t, i) => <Impacto key={i} a={a} de={t} x={[960, 1200, 720, 960][i]} y={[620, 580, 580, 400][i]} r={110} />)}
          </S_>
          <Clarao a={a} t={T.H3 - 0.04} dur={0.3} cor="#ffe6a8" />
        </>
      );
    },
    tremor: (a) => tremor(a, [M.homemH, M.leaoH, M.boiH, M.aguiaH], 9, 0.2),
    hud: () => <H>{ET("4 ROSTOS", T.H3 + 0.05, 960, 150, 96, -3, COR.verm)}{ET("HOMEM", M.homemH, 960, 860, 64, -3)}{ET("LEÃO", M.leaoH, 1420, 620, 64, 3)}{ET("BOI", M.boiH, 500, 620, 64, -2)}{ET("ÁGUIA", M.aguiaH, 1340, 330, 64, 2)}<Carimbo texto="EZ 1:10" de={q(M.homemH)} /></H>,
  },
  // 4 · "Não é filme. Tá na Bíblia." — rolo de filme com os 3 seres leva um X; a Bíblia aberta bate na tela
  {
    de: T.H4 - 0.08, cam: (a) => a < M.ta ? push(1.0, 1.04)(a, T.H4, M.ta) : camEntre(a, M.ta, M.biblia + 0.3, [1.06, 960, 540], [1.0, 960, 540], Easing.out(Easing.back(2))),
    cena: (a) => {
      const sai = M.ta - 0.1;
      const fy = a < sai ? 0 : ir(a, sai, sai + 0.3, 0, -1200, Easing.in(Easing.cubic));
      return (
        <>
          <F n="breu" />
          <S_>
            <g transform={`translate(${-((a - T.H4) * 260) % 520} ${fy})`}>
              <Filme a={a} />
            </g>
            {a > M.ta - 0.05 && <Em x={960} y={560} s={1.9 * (2 - mola(a, M.ta - 0.05, { damping: 11, stiffness: 230 }))} rot={-4}><Livro aberto={1} brilho={1} /></Em>}
            <Impacto a={a} de={M.ta + 0.08} x={960} y={560} r={380} n={12} />
            <QuadroImpacto a={a} t={M.biblia} x={960} y={560} r={420} />
          </S_>
          <S_ tinta={false}>{a > M.filme - 0.05 && a < sai && <XErrado cx={960} cy={540} tam={560} de={q(M.filme)} />}</S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ta + 0.08], 24, 0.45),
    hud: () => <H><Ate t={M.ta - 0.1}>{ET("FILME?", T.H4, 960, 170, 90, -3)}</Ate>{ET("TÁ NA BÍBLIA", M.ta, 960, 170, 100, -3, COR.verm)}</H>,
  },
  // 5 · "Por isso tantos anjos chegam dizendo:" — 3 quadros: pastores, Zacarias e Daniel caem, um por palavra
  {
    de: T.H5 - 0.08, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const ts = [M.tantos, M.anjos, M.chegam];
      return (
        <>
          <F n="breu" />
          {[0, 1, 2].map((i) => {
            const t = ts[i], ent = mola(a, T.H5 - 0.08 + i * 0.1, { damping: 13, stiffness: 180 });
            const cai = ir(a, t + 0.05, t + 0.35, 0, [24, -70, 78][i], Easing.in(Easing.quad));
            const luz = k01(a, t - 0.06, t + 0.08);
            return (
              <div key={i} style={{ position: "absolute", left: i * 640 + 8, top: 40, width: 624, height: 1000, overflow: "hidden", transform: `translateY(${(1 - ent) * 1100}px) rotate(${[-1.5, 1, -1][i]}deg)`, border: "8px solid #2b1d17", background: "#000" }}>
                <div style={{ position: "absolute", left: -648, top: -40, width: 1920, height: 1080 }}>
                  <F n={["campoGloria", "santuario", "ep6/rio"][i]} />
                  <S_>
                    <Brilho cx={960} cy={160} rx={420} ry={520} cor="#fff6d8" op={0.95 * luz} />
                    {i === 0 && <Ps id="pas1" a={a} k={1} {...PASTOR(1)} x={960} y={980} s={1.2} rot={cai} esp expr={a > t ? "espanto" : "calmo"} olho={[0, -14]} maoE={[-110, -300]} maoD={[110, -300]} />}
                    {i === 1 && <Ps id="zac" a={a} {...ZACARIAS} x={960} y={1000} s={1.2} rot={cai * 0.15} expr={a > t ? "espanto" : "calmo"} olho={[0, -10]} maoE={[-90, -320]} maoD={[120, -320]} />}
                    {i === 2 && <Ps id="dan" a={a} {...DANIEL} x={960} y={980} s={1.2} rot={cai} esp expr={a > t ? "espanto" : "calmo"} olho={[0, -12]} maoE={[-150, -120]} maoD={[150, -140]} />}
                  </S_>
                  <Clarao a={a} t={t} dur={0.35} cor="#fff3c4" />
                </div>
              </div>
            );
          })}
        </>
      );
    },
    tremor: (a) => tremor(a, [M.tantos + 0.35, M.anjos + 0.35, M.chegam + 0.35], 12, 0.25),
    hud: () => <H><Carimbo texto="LC 2:9" de={q(M.tantos)} x={340} y={960} /><Carimbo texto="LC 1:12" de={q(M.anjos)} x={980} y={960} /><Carimbo texto="DN 10:9" de={q(M.chegam)} x={1620} y={960} /></H>,
  },
  // 6 · "…não tenha medo." — a voz desce do alto, o carimbo bate
  {
    de: M.dizendo + 0.25, cam: (a) => camEntre(a, M.nao - 0.1, M.nao + 0.12, [1.14, 960, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          <Brilho cx={960} cy={-80} rx={760} ry={820} cor="#fff3c4" op={0.75} />
          <g transform={`rotate(${a * 5} 960 -60)`}><g opacity={0.5}><Gloria a={a} x={960} y={-60} r={260} /></g></g>
          <Ondas a={a} x={960} y={-40} ts={[M.nao, M.tenha, M.medo]} r={420} />
          <Ov a={a} x={960} y={1160} s={2.0} expr={a > M.nao ? "boquiaberta" : "nervosa"} olho={[0, -16]} suor maoE={[-120, -220]} maoD={[120, -220]} reacao={a > M.nao} />
          {a > M.nao - 0.03 && <Em x={960} y={380}><g transform={`scale(${2.2 - 1.2 * mola(a, M.nao - 0.03, { damping: 10, stiffness: 240 })})`}>
            <CarimboGrande texto="NÃO TENHA MEDO" a={a} de={M.nao} x={0} y={0} rot={-5} s={1.05} />
          </g></Em>}
          <QuadroImpacto a={a} t={M.nao} x={960} y={380} r={380} />
        </S_>
        <Clarao a={a} t={M.dizendo + 0.28} dur={0.3} cor="#fff3c4" />
      </>
    ),
    tremor: (a) => tremor(a, [M.nao, M.medo], 22, 0.45),
  },
  // 7 · "São cinco. E o quinto é o mais perigoso, porque é bonito."
  {
    de: T.H6 - 0.1, cam: (a) => a < M.quinto ? push(1.0, 1.04)(a, T.H6, M.quinto) : camEntre(a, M.quinto, M.perigoso + 0.4, [1.04, 960, 540], [1.55, 1500, 520], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="breu" />
        <S_>
          {[0, 1, 2, 3, 4].map((i) => (
            <PopIn key={i} a={a} t={M.cinco - 0.3 + i * 0.12} x={420 + i * 270} y={500} rot={[-4, 3, -2, 4, -3][i]}>
              <CartaSer n={i + 1} dourada={i === 4 && a > M.quinto} a={a} />
            </PopIn>
          ))}
          {a > M.bonito - 0.05 && <Brilhos a={a} pts={[[1420, 340, 26], [1590, 400, 22], [1500, 280, 30], [1620, 600, 20]]} />}
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.perigoso], 12, 0.3),
    hud: () => <H>{ET("SÃO 5", M.cinco - 0.2, 960, 170, 84, -2)}{ET("O 5º É O MAIS PERIGOSO", M.perigoso, 1240, 860, 62, 2, COR.verm)}</H>,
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
