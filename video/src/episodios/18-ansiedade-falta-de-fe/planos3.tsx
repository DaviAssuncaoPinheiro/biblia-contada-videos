// Planos do ep. 18 — PARTE 3 (T.P1 44,83 s → T.I3a 77,32 s):
//   pausa "EU QUERO" (P1–P4: congela o último plano da parte 2, ⏸, celular com os PRINTS REAIS do app, comentário EU QUERO, ⏸→▶),
//   item 2 "VEM CANSADO" (I2a ovelha arrastando a mochila de pedras · J1 voz de Jesus: "venham a mim", cansados, descanso ·
//   I2b placa "PRIMEIRO SE RESOLVE" riscada, mão no ombro · J2 Getsêmani: triste, ajoelha, gotas, lua some) e
//   o pedido de comentário M1 (tela dividida DE DIA × DE MADRUGADA).
// Todos os instantes vêm das palavras da narração (tempos.ts); nada de segundo fixo.
import React from "react";
import { Easing, staticFile } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { Raios } from "../../estilo/pecas";
import { acao, amassa, arco, balanco, QuadroImpacto, SS, tremor } from "../../estilo/dinamica";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, linear, mola, pisca, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Pausa, Aviao } from "../08-o-que-deus-nao-pode/elenco";
import { BalaoDigita, BarraPlayer, Coracoes, SetaMao } from "../17-como-vencer-a-tentacao/extra2";
import { boca, ET, Escuro, F, H, k01, Ov, Plano, S_ } from "./comum";
import {
  Cansado, DiscipuloDorme, DISCIPULOS18, Fardo, GotasSuor, Jesus18, JesusOra, MAE18, MochilaPedras, OvelhaDeitada, OvelhaMochila,
  PessoaSentada, PlacaPapel, PulsoCoracao, TRABALHADOR18, VELHO18,
} from "./elenco";
import { CamaFrente, EstrelasPisca, G18, LuaNuvem, QN18, RelogioCriado } from "./cenarios";
import { BalaoVoto, CEL, cenaApp, digita, fw3, IconeComent, MP, SetaBaixo, w3 } from "./extra3_cta";
import { PLANOS2 } from "./planos2";
import { fala, T } from "./tempos";

type Pt = [number, number];
const sai = Easing.out(Easing.cubic);
const io = Easing.inOut(Easing.cubic);

// ================================================================================================ palavras do item 2 e do pedido
export const M3 = {
  dois: T.I2a, vem: w3("I2a", "vem"), cansado: w3("I2a", "cansado"), mesmo: w3("I2a", "mesmo"), jesus: w3("I2a", "Jesus"), disse: w3("I2a", "disse"),
  venham: T.J1, mim: w3("J1", "mim"), todos: w3("J1", "todos"), cansados: w3("J1", "cansados"), sobre: w3("J1", "sobrecarregados"), fimSobre: fw3("J1", "sobrecarregados"),
  darei: w3("J1", "darei"), descanso: w3("J1", "descanso"), fimDesc: fw3("J1", "descanso"),
  nao: T.I2b, se: w3("I2b", "se"), resolve: w3("I2b", "resolve"), depois: w3("I2b", "depois"), vemB: w3("I2b", "vem"), e: w3("I2b", "E", 3), ele: w3("I2b", "ele"),
  sabe: w3("I2b", "sabe"), como: w3("I2b", "como"), no: w3("I2b", "No"), gets: w3("I2b", "Getsêmani"),
  alma: w3("J2", "alma"), prof: w3("J2", "profundamente"), triste: w3("J2", "triste"), ate: w3("J2", "até"), morte: w3("J2", "morte"), fimMorte: fw3("J2", "morte"),
  comentaM: T.M1, ansiedade: w3("M1", "ansiedade"), aperta: w3("M1", "aperta"), deDia: w3("M1", "de"), dia: w3("M1", "dia"), madrugada: w3("M1", "madrugada"), fimMad: fw3("M1", "madrugada"),
};
const M = M3;

/** boca da ovelha "apresentando" (sincronizada com a narração da pausa) */
const bocaP = (a: number) => {
  const b = ["P2", "P3", "P4"].map((x) => fala(x, a)).find((v) => v > 0);
  return b ? 0.2 + 0.7 * b : 0.15;
};

// ================================================================================================ pausa: congela o último plano da parte 2
const T_CONG = T.P1 - 0.12;
/** o plano da parte 2 ativo no instante do congelamento (buscado na hora: a parte 2 é escrita em paralelo) */
const ultimo2 = (): Plano | undefined => [...PLANOS2].filter((p) => p.de <= T_CONG).sort((x, y) => y.de - x.de)[0] ?? PLANOS2[0];
const camCong = (): Cam3 => {
  const u = ultimo2();
  return u?.cam ? u.cam(T_CONG, u.de, T_CONG) : [1, 960, 540];
};

// ================================================================================================ item 2: a estrada ao entardecer
const CHAO = 950; // pés da ovelha na estrada
const JX = 1430, JY = 915; // Jesus na estrada, à frente (em "darei" ele dá um passo até a ovelha)
/** x da ovelha na estrada: arrasta devagar, tropeça em "cansado", para quando Jesus aparece, depois vai até ele */
const oX = (a: number) => 300 + ir(a, 52.6, M.cansado, 0, 230, linear) + ir(a, M.mesmo + 0.05, M.jesus, 0, 120, sai) + ir(a, M.venham + 0.15, M.cansados + 0.1, 0, 540, io);
/** x do Jesus: parado de braços abertos; em "darei" dá um passo até a ovelha */
const jX = (a: number) => JX - ir(a, M.darei - 0.45, M.darei + 0.05, 0, 105, io);
/** tropeço em "cansado": inclina pra frente e volta */
const tropeco = (a: number) => 15 * k01(a, M.cansado - 0.04, M.cansado + 0.1) * (1 - k01(a, M.cansado + 0.35, M.mesmo + 0.2));
/** cansados: chegam por trás em "todos" (escalonados) */
const CANS: { quem: "velho" | "mae" | "trabalhador"; x: number; y: number; s: number }[] = [
  { quem: "velho", x: 430, y: 935, s: 0.96 },
  { quem: "mae", x: 650, y: 948, s: 0.93 },
  { quem: "trabalhador", x: 870, y: 940, s: 0.98 },
];
const cansX = (a: number, i: number) => ir(a, M.todos - 0.05 + i * 0.22, M.fimSobre - 0.5 + i * 0.18, -260 - i * 90, CANS[i].x, Easing.out(Easing.quad));
const tPesa = (i: number) => M.sobre + 0.05 + i * 0.2;
// mochila: Jesus pega em "darei", tira em "descanso" e joga pro lado (pedras rolam)
const MOC0 = (a: number): Pt => [oX(a) - 15, CHAO - 163];
const T_PEGA = M.darei + 0.1, T_TIRA = M.descanso, T_SOLTA = M.descanso + 0.24, T_CAI = M.descanso + 0.56;
const MOC_ALTO: Pt = [1205, 655], MOC_CHAO: Pt = [1600, 832];
const mochilaPos = (a: number): [number, number, number] => {
  const c0 = MOC0(a);
  if (a < T_TIRA) return [c0[0], c0[1], 10];
  if (a < T_SOLTA) { const k = Easing.out(Easing.back(1.4))(k01(a, T_TIRA, T_SOLTA)); return [c0[0] + (MOC_ALTO[0] - c0[0]) * k, c0[1] + (MOC_ALTO[1] - c0[1]) * k, 10 - 20 * k]; }
  if (a < T_CAI) { const [x, y, g] = arco(a, T_SOLTA, T_CAI, MOC_ALTO, MOC_CHAO, 300, Easing.inOut(Easing.quad)); return [x, y, -10 + (g + 30) * 0.4]; }
  return [MOC_CHAO[0], MOC_CHAO[1], 8];
};
/** quanto a ovelha flutua de leveza depois que a mochila sai (px pra cima) */
const flutua = (a: number) => (a < T_SOLTA - 0.08 ? 0 : a < M.fimDesc ? Math.sin(k01(a, T_SOLTA - 0.08, M.fimDesc) * Math.PI) * 105 : 0);

/** sobe/desce do Jesus aparecendo */
const jesusK = (a: number) => mola(a, M.jesus - 0.05, { damping: 12, stiffness: 150 });

/** cena da estrada (mesmas posições em todos os planos de I2a/J1, a câmera escolhe o enquadramento) */
const cenaEstrada = (a: number) => {
  const x = oX(a);
  const tira = a >= T_TIRA;
  const kJ = jesusK(a);
  const fimJ = fala("J1", a);
  const bJ = fimJ > 0 ? fimJ : undefined;
  // mãos do Jesus: braços abertos (acolhe) com balanço da fala → pega a alça → levanta → solta → volta
  const jx = jX(a);
  const [mx, my] = mochilaPos(a);
  const alvo: Pt = [(mx + 10 - jx), (my - 112 - JY)];
  const pega = k01(a, M.darei - 0.15, T_PEGA) * (1 - k01(a, T_SOLTA, T_SOLTA + 0.3));
  const maoE: Pt = [-110 + (alvo[0] + 110) * pega + Math.sin(a * 2.4) * 6 * (1 - pega), -200 + (alvo[1] + 200) * pega + Math.sin(a * 3.1) * 8 * (1 - pega)];
  const maoD: Pt = [110 + Math.sin(a * 2.2 + 1) * 6, -200 + Math.sin(a * 2.9) * 8];
  // ovelha
  const [ssx, ssy] = amassa(a, [M.cansado, M.fimDesc], 0.2, 0.4);
  const fl = flutua(a);
  const limpa = k01(a, M.mesmo - 0.05, M.mesmo + 0.15) * (1 - k01(a, M.jesus - 0.2, M.jesus));
  const viu = a > M.jesus;
  const [sx2, sy2] = amassa(a, [T_CAI], 0.3, 0.4);
  const mochilaEl = <g transform={`translate(${mx} ${my}) rotate(${a < T_CAI ? mochilaPos(a)[2] : 8}) scale(${0.98 * sx2} ${0.98 * sy2})`}><MochilaPedras /></g>;
  return (
    <>
      <F n="estradaTarde" />
      <S_ tinta={false}>
        {/* luz do Jesus */}
        {kJ > 0 && (
          <g opacity={Math.min(1, kJ)}>
            <Brilho cx={jx} cy={JY - 200} rx={380} ry={420} cor="#fff1c4" op={0.75} />
            <g opacity={0.35 * (1 - k01(a, M.jesus + 0.4, M.venham + 0.8)) + 0.12} transform={`rotate(${a * 6} ${JX} ${JY - 200})`}><Raios cx={JX} cy={JY - 200} de={0} ate={360} n={36} r0={170} r1={560} op={0.6} achata={1} seed={4} cor="#e8b64a" /></g>
          </g>
        )}
        <g filter="url(#t2)">
          {/* cansados chegando (atrás da ovelha) */}
          {CANS.map((c, i) => {
            const cx = cansX(a, i);
            if (cx < -200) return null;
            const anda = a < M.fimSobre - 0.5 + i * 0.18;
            const sem = a >= T_TIRA + 0.15 + i * 0.08;
            const ss = amassa(a, [tPesa(i)], 0.24, 0.5);
            return (
              <Em key={c.quem} x={cx} y={c.y} s={c.s}>
                <SS s={ss}>
                  <Cansado id={`c3${i}`} quem={c.quem} a={a + i * 0.3} peso={sem ? 0 : a > tPesa(i) ? 1 : 0.8} andar={anda} lado={1} fardo={!sem} piscar={pisca(a, 3 + i)} expr={sem ? "sorri" : undefined} />
                </SS>
              </Em>
            );
          })}
          {/* fardos que caíram no descanso */}
          {CANS.map((c, i) => (a >= T_TIRA + 0.15 + i * 0.08 ? <Em key={`f${i}`} x={c.x - 90 * c.s} y={c.y - 70 * c.s} s={c.s * 0.8}><SS s={amassa(a, [T_TIRA + 0.15 + i * 0.08], 0.3, 0.35)}><Fardo tipo={(["lenha", "trouxa", "saco"] as const)[i]} /></SS></Em> : null))}
          {/* mochila erguida pela mão do Jesus (atrás do braço dele) */}
          {tira && a < T_SOLTA && mochilaEl}
          {/* Jesus */}
          {kJ > 0 && (
            <Em x={jx} y={JY + (1 - Math.min(1, kJ)) * 40 - (a > M.darei - 0.45 && a < M.darei + 0.05 ? Math.abs(Math.sin((a - M.darei) * 12)) * 6 : 0)} s={0.6 + 0.4 * kJ}>
              <Jesus18 id="j3e" pose="acolhe" boca={bJ} expr={bJ ? "fala" : "sorri"} piscar={pisca(a, 2)} vira={-0.25} maoE={maoE} maoD={maoD} />
            </Em>
          )}
          {/* mochila tirada, jogada no ar / no chão (por cima do Jesus) */}
          {a >= T_SOLTA && mochilaEl}
          {/* ovelha */}
          <Em x={x} y={CHAO - fl} s={1}>
            <SS s={[ssx, ssy]}>
              <g transform={`rotate(${tropeco(a)})`}>
                {!tira ? (
                  <OvelhaMochila a={a} peso={1} suor={1} andar={a < M.jesus - 0.1 || (a > M.venham + 0.15 && a < M.cansados + 0.1)} lado={1}
                    expr={viu ? (a > M.mim ? "doce" : "surpresa") : a > M.cansado && a < M.mesmo + 0.4 ? "chora" : "medo"} piscar={pisca(a, 1)}
                    olhar={viu ? [3, -2] : [2, 1]} orelha={viu ? 0.1 : 0.55}
                    maoD={limpa > 0 ? [30 + 14 * Math.sin(a * 14) * limpa, -150 - 70 * limpa] : undefined} />
                ) : (
                  <OvelhaMochila a={a} peso={0} suor={0} andar={false} mochila={false} lado={1} expr="ri" piscar={false} olhar={[2, -3]} orelha={-0.2}
                    maoE={[-70, -205 + Math.sin(a * 9) * 8]} maoD={[70, -205 + Math.cos(a * 9) * 8]} />
                )}
              </g>
            </SS>
          </Em>
        </g>
        {/* efeitos */}
        <Poeira a={a} de={M.cansado} x={x} y={CHAO} s={1} />
        {CANS.map((c, i) => <Poeira key={i} a={a} de={tPesa(i)} x={c.x} y={c.y} s={0.8} />)}
        {CANS.map((c, i) => <PesoSeta key={`p${i}`} a={a} t={tPesa(i)} x={c.x - 40} y={c.y - 400 * c.s} />)}
        <Poeira a={a} de={T_CAI} x={MOC_CHAO[0]} y={MOC_CHAO[1] + 110} s={1.1} />
        <Impacto a={a} de={T_CAI} x={MOC_CHAO[0]} y={MOC_CHAO[1] + 60} r={120} n={10} />
        {tira && <Brilhos a={a} pts={a < M.fimDesc + 0.8 ? [[x - 110, CHAO - 330 - fl, 20], [x + 120, CHAO - 260 - fl, 16], [x - 60, CHAO - 120 - fl, 12], [x + 90, CHAO - 380 - fl, 14]] : []} cor="#fff3c4" />}
        {kJ > 0 && a < M.jesus + 0.6 && <Brilhos a={a} pts={[[JX - 170, JY - 420, 26], [JX + 180, JY - 330, 20], [JX - 210, JY - 160, 16]]} cor="#fff3c4" />}
      </S_>
    </>
  );
};

/** setinhas de peso (↓↓) que batem em cima do fardo quando ele pesa */
const PesoSeta: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  const p = k01(a, t - 0.08, t + 0.55);
  if (p <= 0 || p >= 1) return null;
  const dy = Easing.out(Easing.quad)(Math.min(1, p * 2.5)) * 40;
  return (
    <g transform={`translate(${x} ${y - 40 + dy})`} opacity={1 - Math.max(0, p - 0.6) / 0.4}>
      {[-34, 34].map((dx) => <path key={dx} d={`M${dx - 14} -40 L${dx + 14} -40 L${dx + 14} -6 L${dx + 28} -6 L${dx} 22 L${dx - 28} -6 L${dx - 14} -6 Z`} fill={COR.verm} stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />)}
    </g>
  );
};

// ================================================================================================ item 2: à sombra da árvore (I2b)
const SENT = [
  { pre: TRABALHADOR18, x: 1090, y: 930, s: 0.86, f: "saco" as const },
  { pre: VELHO18, x: 1245, y: 942, s: 0.86, f: "lenha" as const },
  { pre: MAE18, x: 1395, y: 936, s: 0.84, f: "trouxa" as const },
];
const cenaSombra = (a: number) => (
  <>
    <F n="estradaTarde" />
    <S_ tinta={false}>
      <Brilho cx={1500} cy={640} rx={520} ry={300} cor="#ffe2a8" op={0.35} />
      <g filter="url(#t2)">
        {/* fardos e a mochila largados no chão, atrás */}
        <Em x={960} y={905} s={0.62}><Fardo tipo="saco" /></Em>
        <Em x={1840} y={880} s={0.55}><g transform="rotate(10)"><MochilaPedras /></g></Em>
        {SENT.map((p, i) => (
          <Em key={i} x={p.x} y={p.y} s={p.s}>
            <PessoaSentada id={`s3${i}`} {...p.pre} assento="nenhum" expr={a > M.vemB + 0.1 && a < M.vemB + 0.9 ? "sorri" : i === 1 ? "olhos-fechados" : "calmo"} piscar={pisca(a, 5 + i)}
              vira={a > M.se && a < M.vemB + 0.9 ? -0.35 : (i - 1) * 0.15} incl={Math.sin(a * 1.3 + i) * 2}
              maoE={[-30, -150]} maoD={[30, -150]} />
          </Em>
        ))}
        {/* ovelha sentada, aliviada, respirando */}
        <Ov a={a} k={3} x={1560} y={950} s={0.95} sentada expr={a > M.vemB + 0.1 && a < M.vemB + 0.9 ? "ri" : "feliz"} olho={a > M.se && a < M.vemB + 0.9 ? [-16, -14] : [14, -4]}
          ss={[1 + 0.015 * Math.sin(a * 2.6), 1 - 0.015 * Math.sin(a * 2.6)]} />
        {/* Jesus em pé junto do tronco, sorrindo pra eles */}
        <Em x={1745} y={955} s={0.98}>
          <Jesus18 id="j3s" pose="calmo" expr="sorri" piscar={pisca(a, 2)} vira={-0.35} maoE={[-66, -128 + Math.sin(a * 1.4) * 4]} />
        </Em>
      </g>
      <Brilhos a={a} pts={[[1640, 520, 14], [1120, 600, 10], [1480, 700, 12]]} cor="#fff3c4" />
    </S_>
  </>
);

// ================================================================================================ "ele sabe como é": mão no ombro
const JO: Pt = [880, 990], OO: Pt = [1110, 1000], SJ = 1.25;
const cenaOmbro = (a: number, escurece = 0) => {
  const kM = acao(a, M.sabe - 0.05, 0, 1, { prep: 0.25, recuo: 0.12, sobra: 0.06 });
  const ombro: Pt = [(OO[0] - 55 * SJ - JO[0]) / SJ, (OO[1] - 170 * SJ - JO[1]) / SJ];
  const maoD: Pt = [66 + (ombro[0] - 66) * kM, -128 + (ombro[1] + 128) * kM];
  const toca = a > M.sabe + 0.1;
  const [sx, sy] = amassa(a, [M.sabe + 0.1], 0.07, 0.4);
  return (
    <>
      <F n="estradaTarde" />
      <S_ tinta={false}>
        <Brilho cx={990} cy={620} rx={560} ry={420} cor="#ffd9a0" op={0.55 + 0.2 * k01(a, M.sabe, M.como)} />
        <g filter="url(#t2)">
          <Em x={JO[0]} y={JO[1]} s={SJ}>
            <Jesus18 id="j3o" pose="ombro" expr={toca ? (a > M.como ? "sorri" : "calmo") : "triste"} piscar={pisca(a, 2)} vira={0.35} incl={4 * kM + Math.sin(a * 1.2) * 1.5} maoD={maoD} />
          </Em>
          <Em x={OO[0]} y={OO[1]} s={SJ}>
            <SS s={[sx, sy]}>
              <OvelhaMochila a={a} peso={0} suor={0} andar={false} mochila={false} lado={-1}
                expr={toca ? (a > M.como + 0.15 ? "doce" : "triste") : "triste"} lagrima={toca && a < M.como + 0.3 ? 0.6 : 0} piscar={pisca(a, 1)}
                olhar={toca ? [-3, -3] : [-1, 1]} orelha={toca ? -0.1 : 0.5} incl={toca ? -6 : 3} />
            </SS>
          </Em>
        </g>
        {toca && <Brilhos a={a} pts={[[OO[0] - 60, OO[1] - 470, 16], [JO[0] + 200, JO[1] - 520, 12]]} cor="#fff3c4" />}
        <Escuro k={escurece} cor="#1a1630" />
      </S_>
    </>
  );
};

// ================================================================================================ Getsêmani (J2)
const JG0: Pt = [760, 930]; // Jesus de pé, perto dos discípulos
const T_ANDA = M.prof + 0.02, T_AJOELHA = M.prof + 0.62;
const jgX = (a: number) => ir(a, T_ANDA, T_AJOELHA, JG0[0], G18.ajoelhar[0], Easing.inOut(Easing.quad));
const cenaGets = (a: number) => {
  const kLua = k01(a, M.morte + 0.3, M.fimMorte + 0.02);
  const gotas = k01(a, M.ate - 0.05, M.morte + 0.15);
  const ajo = a >= T_AJOELHA;
  const bJ = fala("J2", a);
  const [sx, sy] = amassa(a, [T_AJOELHA], 0.12, 0.45);
  const anda = a >= T_ANDA && a < T_AJOELHA;
  return (
    <>
      <F n="getsemani" />
      <S_ tinta={false}>
        <EstrelasPisca a={a} n={12} y1={420} x0={120} x1={1300} seed={9} />
        <LuaNuvem a={a} k={kLua} />
        <Escuro k={0.25 * kLua} cor="#0c1130" />
        <g filter="url(#t2)">
          {DISCIPULOS18.map((p, i) => (
            <Em key={i} x={G18.discipulos[0] - 130 + i * 125} y={G18.discipulos[1] + (i % 2) * 8} s={0.7}>
              <DiscipuloDorme id={`d3${i}`} pre={p} a={a} lado={i % 2 ? -1 : 1} fase={i * 1.7} />
            </Em>
          ))}
          {!ajo ? (
            <Em x={jgX(a)} y={JG0[1] - (anda ? Math.abs(Math.sin((a - T_ANDA) * 9)) * 6 : 0)} s={1}>
              <Jesus18 id="j3g" pose="triste" boca={bJ > 0 ? bJ : undefined} expr="triste" piscar={pisca(a, 2)}
                vira={anda ? 0.55 : a < M.alma ? -0.45 : 0.05} incl={anda ? 6 : 2 + Math.sin(a * 1.1) * 1.5} />
            </Em>
          ) : (
            <Em x={G18.ajoelhar[0]} y={G18.ajoelhar[1]} s={1}>
              <SS s={[sx, sy]}>
                <JesusOra id="j3r" a={a} gotas={gotas} pedra expr={a > M.triste ? "olhos-fechados" : "triste"} boca={bJ > 0 ? bJ * 0.6 : undefined}
                  incl={6 + (a > M.triste ? Math.sin(a * 30) * 0.8 * k01(a, M.triste, M.triste + 0.3) : 0)} />
              </SS>
            </Em>
          )}
        </g>
        {gotas > 0 && <g transform="translate(890 676)" filter="url(#t2)"><GotasSuor a={a} k={gotas} w={58} alt={30} n={3} s={0.85} /></g>}
        {/* brilho da lua na testa / nas gotas */}
        {gotas > 0 && <Brilho cx={G18.ajoelhar[0] + 20} cy={G18.ajoelhar[1] - 250} rx={120} ry={90} cor="#dfe6ff" op={0.35 * (1 - kLua * 0.6)} />}
        <Escuro k={0.18 * kLua} cor="#0c1130" />
      </S_>
    </>
  );
};

// ================================================================================================ M1: tela dividida
type Painel = { x: number; y: number; w: number; h: number; rot: number; src: [number, number]; sc: number };
const PL: Painel = { x: 60, y: 130, w: 880, h: 690, rot: -1.4, src: [960, 640], sc: 0.95 };
const PR: Painel = { x: 985, y: 120, w: 880, h: 690, rot: 1.2, src: [960, 640], sc: 0.95 };
const QuadroPainel: React.FC<{ p: Painel; id: string; img: string; k: number; dx: number; children?: React.ReactNode; aperta: [number, number] }> = ({ p, id, img, k, dx, children, aperta }) => {
  const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
  return (
    <g transform={`translate(${dx * (1 - k)} 0) translate(${cx} ${cy}) rotate(${p.rot}) scale(${aperta[0]} ${aperta[1]}) translate(${-cx} ${-cy})`} opacity={Math.min(1, k * 3)}>
      <rect x={p.x + 14} y={p.y + 18} width={p.w} height={p.h} fill="#3b2416" opacity={0.28} />
      <clipPath id={id}><rect x={p.x} y={p.y} width={p.w} height={p.h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${cx} ${cy}) scale(${p.sc}) translate(${-p.src[0]} ${-p.src[1]})`}>
          <image href={staticFile(`ep18/fundos/${img}.png`)} x={0} y={0} width={1920} height={1080} />
          {children}
        </g>
      </g>
      <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="none" stroke="#3b2416" strokeWidth={9} />
      <rect x={p.x + 10} y={p.y + 10} width={p.w - 20} height={p.h - 20} fill="none" stroke={COR.papelClaro} strokeWidth={5} opacity={0.8} />
    </g>
  );
};
const cenaM1 = (a: number) => {
  const kL = mola(a, T.M1 - 0.05, { damping: 14, stiffness: 140 });
  const kR = mola(a, T.M1 + 0.2, { damping: 14, stiffness: 140 });
  const aperta = amassa(a, [M.aperta], 0.06, 0.45);
  const bpm = a > M.ansiedade ? 160 : 110;
  const viraDia = a > M.dia + 0.1, viraNoite = a > M.madrugada + 0.15;
  return (
    <>
      <F n="mesaPapel" style={{ filter: "brightness(0.95)" }} />
      <S_ tinta={false}>
        {/* DE DIA — rua, ovelha aflita andando, coração disparado */}
        <QuadroPainel p={PL} id="m3l" img="diaRua" k={kL} dx={-1100} aperta={aperta}>
          <g filter="url(#t2)">
            <Em x={960} y={860} s={1.32}>
              <OvelhaMochila a={a} peso={0.3} suor={1} andar={!viraDia} mochila={false} lado={viraDia ? 1 : -1} expr={viraDia ? "surpresa" : "medo"} piscar={pisca(a, 1)}
                olhar={viraDia ? [0, 0] : [-2, 1]} vira={viraDia ? 0 : undefined} incl={viraDia ? 0 : undefined}
                maoE={[-60, -230 + Math.sin(a * 11) * 6]} maoD={[60, -232 + Math.cos(a * 11) * 6]} />
            </Em>
          </g>
          <g transform="translate(1110 560)"><PulsoCoracao a={a} bpm={bpm} s={0.75} /></g>
        </QuadroPainel>
        {/* DE MADRUGADA — quarto escuro, ovelha acordada 03:12 */}
        <QuadroPainel p={PR} id="m3r" img="noiteQuarto" k={kR} dx={1100} aperta={[aperta[0], aperta[1]]}>
          <g transform={`translate(${QN18.cx} ${QN18.linhaCobertor}) scale(1.15)`} filter="url(#t2)">
            <OvelhaDeitada id="m3od" a={a} camada="fundo" travesseiro={false} rosto={viraNoite ? "camera" : "teto"} piscar={pisca(a, 4)} bpm={null} />
          </g>
          <CamaFrente cena="noiteQuarto" id="m3cf" />
          <g transform={`translate(${QN18.cx} ${QN18.linhaCobertor}) scale(1.15)`} filter="url(#t2)">
            <OvelhaDeitada id="m3od2" a={a} camada="frente" cobertor={false} bpm={bpm} />
          </g>
          <g transform={`translate(${QN18.relogio[0]} ${QN18.relogio[1]})`} filter="url(#t2)"><RelogioCriado brilho={0.75 + 0.25 * Math.round((Math.sin(a * 6) + 1) / 2)} /></g>
        </QuadroPainel>
      </S_>
    </>
  );
};
/** o que fica por cima do M1 (tela, fora da câmera): COMENTA, balões, contadores, seta */
const hudM1 = (a: number) => {
  const kE = mola(a, T.M1, { damping: 11, stiffness: 200 });
  const kD = mola(a, M.dia - 0.05, { damping: 10, stiffness: 210 });
  const kN = mola(a, M.madrugada - 0.05, { damping: 10, stiffness: 210 });
  const nD = ir(a, M.dia, M.fimMad + 0.3, 180, 1240, linear), nN = ir(a, M.madrugada, M.fimMad + 0.3, 260, 2870, linear);
  const pul = 1 + 0.12 * Math.max(0, Math.sin(a * 7));
  return (
    <H>
      {kE > 0 && (
        <g filter="url(#tinta)" transform={`translate(960 84) scale(${0.5 + 0.5 * kE}) rotate(-2)`} opacity={Math.min(1, kE * 2)}>
          <path d="M-250 -50 L250 -56 L256 50 L-246 56 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
          <g transform={`translate(-180 2) scale(${pul})`}><IconeComent s={0.95} /></g>
          <text x={40} y={26} textAnchor="middle" fontFamily="Lon" fontSize={78} fill={COR.verm} letterSpacing={3}>COMENTA</text>
        </g>
      )}
      <g filter="url(#tinta)">
        <g transform="translate(470 905) rotate(-3)"><BalaoVoto txt="DE DIA" icone="sol" k={kD} n={nD} a={a} lado={1} /></g>
        <g transform="translate(1440 905) rotate(2)"><BalaoVoto txt="DE MADRUGADA" icone="lua" k={kN} n={nN} a={a} lado={-1} cor="#e9e4f4" /></g>
        <g transform="translate(1828 1000)"><SetaBaixo a={a} k={mola(a, M.madrugada + 0.45, { damping: 11, stiffness: 200 })} /></g>
      </g>
      <Impacto a={a} de={M.dia} x={470} y={780} r={150} n={10} />
      <Impacto a={a} de={M.madrugada} x={1440} y={780} r={170} n={12} />
    </H>
  );
};

// ================================================================================================ PLANOS
export const PLANOS3: Plano[] = [
  // ================================================================ PAUSA "EU QUERO"
  // 1 · "Pausa rápida." — o último quadro da parte 2 CONGELA (cinza), o ⏸ cai com impacto, carimbo PAUSA, barra de player
  {
    de: T_CONG,
    cam: (a) => { const c = camCong(); return camEntre(a, MP.pausa, T.P2, c, [c[0] * 1.06, c[1], c[2]]); },
    filtro: (a) => `grayscale(${ir(a, MP.pausa, MP.pausa + 0.2, 0, 0.9)}) brightness(${ir(a, MP.pausa, MP.pausa + 0.2, 1, 0.8)})`,
    cena: () => { const u = ultimo2(); return u ? <>{u.cena(T_CONG)}</> : <F n="estradaTarde" />; },
    tremor: (a) => tremor(a, [MP.pausa + 0.2], 12, 0.3),
    hud: (a) => {
      const t0 = MP.pausa, bate = t0 + 0.2;
      const y = a < bate ? ir(a, t0, bate, -260, 420, Easing.in(Easing.quad)) : 420;
      const [sx, sy] = amassa(a, [bate], 0.28, 0.4);
      return (
        <H>
          {a < t0 + 0.08 && a >= t0 && <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={0.55} />}
          <rect x={0} y={0} width={1920} height={1080} fill="#1d1820" opacity={0.18 * k01(a, t0, t0 + 0.1)} />
          <g filter="url(#tinta)">
            <g transform="translate(160 860)" opacity={k01(a, t0, t0 + 0.12)}><BarraPlayer w={1600} p={T.P1 / 129} tempo="0:44 / 2:09" /></g>
            <QuadroImpacto a={a} t={bate} x={960} y={420} r={300} />
            {a >= t0 && <g transform={`translate(960 ${y + 150}) scale(${sx} ${sy}) translate(0 -150)`}><Pausa s={1.05} /></g>}
            <Impacto a={a} de={bate} x={960} y={420} r={200} n={12} />
          </g>
          <CarimboGrande texto="PAUSA" a={a} de={MP.rapida} x={960} y={712} s={0.72} rot={-6} />
        </H>
      );
    },
  },
  // 2 · "Eu fiz a Bíblia inteira…" — o celular sobe, a tela acende no "fiz" e passa: início → biblioteca → capítulos
  {
    de: T.P2 - 0.12, virada: true,
    cam: (a) => camEntre(a, T.P2, MP.explicada, [1.0, 960, 540], [1.07, 880, 530]),
    tremor: (a) => tremor(a, [MP.fiz], 6, 0.25),
    cena: (a) => {
      const k = acao(a, MP.fiz, 0, 1, { prep: 0.2, recuo: 0.3 });
      return cenaApp(a,
        <Ov a={a} x={1440} y={1065} s={1.75} expr={a > MP.fiz ? "ri" : "fala"} boca={a > MP.fiz + 0.3 ? bocaP(a) : undefined} olho={[-16, -8]}
          pulo={a > MP.fiz && a < MP.fiz + 0.5 ? Math.sin(((a - MP.fiz) / 0.5) * Math.PI) * 45 : 0}
          maoE={[-80 - 70 * k, -150 - 70 * k]} maoD={[100, -170 + 16 * Math.sin(a * 5)]} />,
        <Brilhos a={a} pts={a > MP.fiz ? [[480, 160, 22], [930, 120, 18], [960, 860, 16], [440, 880, 14]] : []} />);
    },
    hud: () => <H>{ET("A BÍBLIA INTEIRA", MP.biblia - 0.05, 1400, 170, 58, -3)}</H>,
  },
  // 3 · "…explicada." — a câmera entra no celular: capítulo com personagens conversando; "Como você está hoje?" com "Com ansiedade" circulado
  {
    de: MP.explicada - 0.1,
    cam: (a) => camEntre(a, MP.explicada - 0.1, MP.explicada + 0.35, [1.07, 880, 530], [1.5, 730, 470], io),
    cena: (a) => cenaApp(a,
      <Ov a={a} x={1440} y={1065} s={1.75} expr="fala" boca={bocaP(a)} olho={[-18, -8]} maoE={[-180, -210]} maoD={[110, -170 + 20 * Math.sin(a * 4)]} />,
      <Brilhos a={a} pts={[[1000, 330, 20], [1040, 620, 16], [420, 300, 14]]} />),
  },
  // 4 · "Comenta: eu quero, que eu te mando." — balão digitando EU QUERO (no celular também), enviado ✓, corações, o aviãozinho traz o link
  {
    de: T.P3 - 0.1,
    cam: (a) => camEntre(a, T.P3, MP.que, [1.0, 960, 540], [1.08, 1020, 520]),
    tremor: (a) => tremor(a, [MP.que], 7, 0.25),
    cena: (a) => {
      const n = digita(a, MP.euQ, MP.fimQuero - 0.05, 8);
      const kb = mola(a, MP.comenta - 0.05, { damping: 11, stiffness: 220 });
      const env = a >= MP.que;
      const [ax, ay, ang] = arco(a, MP.mando - 0.25, MP.mando + 0.15, [1980, 120], [CEL[0] + 40, CEL[1] - 330], 140, Easing.inOut(Easing.quad));
      const aponta = k01(a, MP.comenta - 0.1, MP.comenta + 0.2);
      return cenaApp(a,
        <Ov a={a} x={1500} y={1065} s={1.75} expr={env ? "ri" : "fala"} boca={env ? undefined : bocaP(a)} olho={[-16, -14]}
          pulo={env ? Math.abs(Math.sin((a - MP.que) * 7)) * 34 * Math.exp(-(a - MP.que) * 1.2) : 0}
          maoE={[-100 - 30 * aponta, -160 - 80 * aponta]} maoD={env ? [110, -250] : [100, -170]} />,
        <g filter="url(#tinta)">
          <SetaMao p0={[1010, 440]} p1={[CEL[0] + 150, CEL[1] + 320]} k={k01(a, MP.comenta + 0.1, MP.comenta + 0.5)} curva={-90} />
          {kb > 0 && <Em x={1220} y={270}><g transform={`scale(${(0.55 + 0.45 * Math.min(kb, 1.1)) * 0.92}) rotate(-3)`}><BalaoDigita txt="EU QUERO" n={n} tam={100} a={a} enviado={env} /></g></Em>}
          <Impacto a={a} de={MP.que} x={1220} y={270} r={260} n={14} />
          <Coracoes a={a} t0={MP.que} x={1240} y={240} n={9} alt={300} s={0.55} />
          {a > MP.mando - 0.25 && a < MP.mando + 0.15 && <Em x={ax} y={ay} rot={ang}><Aviao s={0.42} /></Em>}
          <Impacto a={a} de={MP.mando + 0.15} x={CEL[0] + 40} y={CEL[1] - 330} r={90} n={10} />
        </g>);
    },
  },
  // 5 · "Agora volta." — a ovelha aperta o ⏸ gigante, ele vira ▶ (amassa + impacto); a câmera mergulha no ▶
  {
    de: T.P4 - 0.1,
    cam: (a) => (a < MP.volta + 0.25 ? camEntre(a, T.P4, MP.volta, [1.0, 960, 540], [1.05, 1000, 560]) : camEntre(a, MP.volta + 0.25, T.I2a - 0.12, [1.05, 1000, 560], [1.7, 900, 560], Easing.in(Easing.cubic))),
    tremor: (a) => tremor(a, [MP.volta], 12, 0.3),
    cena: (a) => {
      const hit = MP.volta;
      const k = acao(a, hit, 0, 1, { prep: 0.3, recuo: 0.35, sobra: 0.08 });
      const flip = k01(a, hit, hit + 0.2);
      const [sx, sy] = amassa(a, [hit], 0.25, 0.35);
      const OX = 1300, OY = 1050, OS = 1.6;
      const alvo: Pt = [(1060 - OX) / OS, (600 - OY) / OS];
      return (
        <>
          <F n="ep14/biblioteca" style={{ filter: "brightness(0.9) saturate(0.8) blur(3px)" }} />
          <S_>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#5a3a2a" opacity={0.12} />
            <Brilho cx={900} cy={560} rx={420} ry={420} cor="#fff1c4" op={0.5 + 0.3 * flip} />
            {flip > 0.5 && <g transform={`rotate(${a * 12} 900 560)`}><Raios cx={900} cy={560} de={0} ate={360} n={40} r0={220} r1={900} op={0.35} achata={1} seed={3} /></g>}
            <g transform={`translate(900 560) scale(${Math.max(0.04, Math.abs(Math.cos(Math.PI * flip))) * sx * 1.2} ${sy * 1.2})`}><Pausa play={flip > 0.5} /></g>
            <QuadroImpacto a={a} t={hit} x={1060} y={600} r={150} />
            <Impacto a={a} de={hit} x={900} y={560} r={220} n={12} />
          </S_>
          <S_ tinta={false}>
            <g filter="url(#t2)">
              <Ov a={a} x={OX} y={OY} s={OS} expr={a > hit ? "ri" : "fala"} boca={a > hit ? undefined : bocaP(a)} olho={[-16, -8]}
                maoE={[-90 + (alvo[0] + 90) * k, -170 + (alvo[1] + 170) * k]} maoD={[100, -160]} />
            </g>
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 2 "VEM CANSADO"
  // 6 · "Dois: vem cansado mesmo." — virada; estrada ao entardecer, a ovelha arrasta a mochila de pedras, suada;
  //     a câmera fecha nela em "vem", carimbo VEM CANSADO em "cansado" (ela tropeça), em "mesmo" enxuga a testa
  {
    de: T.I2a - 0.12, virada: true,
    cam: (a) => {
      const x = oX(a);
      if (a < M.vem - 0.12) return camEntre(a, T.I2a - 0.12, M.vem - 0.12, [1.12, 760, 640], [1.2, x + 200, 680]);
      return camEntre(a, M.vem - 0.12, M.cansado + 0.02, [1.2, x + 200, 680], [1.75, x + 140, 770], Easing.out(Easing.cubic));
    },
    tremor: (a) => tremor(a, [M.cansado + 0.12], 16, 0.4),
    cena: (a) => cenaEstrada(a),
    hud: (a) => (
      <H>
        <QuadroImpacto a={a} t={M.cansado + 0.12} x={1330} y={380} r={260} />
        <CarimboGrande texto="VEM CANSADO" a={a} de={M.cansado} x={1340} y={360} s={0.52} rot={-5} />
      </H>
    ),
  },
  // 7 · "Jesus disse:" — abre: Jesus aparece na estrada, à frente, de braços abertos (luz dourada); a ovelha para e olha
  {
    de: M.jesus - 0.12,
    cam: (a) => camEntre(a, M.jesus - 0.12, T.J1, [1.15, 900, 640], [1.08, 1060, 620]),
    tremor: (a) => tremor(a, [M.jesus + 0.05], 6, 0.3),
    cena: (a) => cenaEstrada(a),
  },
  // 8 · J1 "Venham a mim…" — Jesus fala (voz dele), braços abertos; a ovelha começa a ir até ele
  {
    de: T.J1 - 0.1,
    cam: (a) => camEntre(a, T.J1 - 0.1, M.todos, [1.38, 1120, 650], [1.46, 1160, 660]),
    cena: (a) => cenaEstrada(a),
    hud: () => <H><Carimbo texto="MT 11:28" de={Math.round((M.mim + 0.1) * 30)} /></H>,
  },
  // 9 · "…todos os que estão cansados…" — abre: um velho, uma mãe e um trabalhador, cada um com seu fardo, chegam pela estrada
  {
    de: M.todos - 0.1,
    cam: (a) => camEntre(a, M.todos - 0.1, M.sobre, [1.0, 960, 560], [1.06, 900, 580]),
    cena: (a) => cenaEstrada(a),
    hud: () => <H><Carimbo texto="MT 11:28" de={Math.round((M.mim + 0.1) * 30)} /></H>,
  },
  // 10 · "…e sobrecarregados," — mais perto: as cargas pesam (cada um verga, poeira), câmera treme a cada um
  {
    de: M.sobre - 0.15,
    cam: (a) => camEntre(a, M.sobre - 0.15, M.darei, [1.32, 640, 700], [1.4, 690, 710]),
    tremor: (a) => tremor(a, [0, 1, 2].map(tPesa), 7, 0.3),
    cena: (a) => cenaEstrada(a),
    hud: () => <H><Carimbo texto="MT 11:28" de={Math.round((M.mim + 0.1) * 30)} /></H>,
  },
  // 11 · "…e eu lhes darei descanso." — Jesus pega a mochila, tira e joga longe (pedras no chão); a ovelha quase flutua de leveza
  {
    de: M.darei - 0.12,
    cam: (a) => camEntre(a, M.darei - 0.12, M.fimDesc, [1.5, 1280, 690], [1.42, 1300, 660]),
    tremor: (a) => tremor(a, [T_CAI], 10, 0.35),
    cena: (a) => cenaEstrada(a),
    hud: () => <H><Carimbo texto="MT 11:28" de={Math.round((M.mim + 0.1) * 30)} /></H>,
  },
  // 12 · "Não é: se resolve e depois vem." — à sombra da árvore, todos sentados, aliviados; desce uma placa
  //      "PRIMEIRO SE RESOLVE, DEPOIS VEM" e leva um X carimbado em "vem"
  {
    de: T.I2b - 0.1,
    cam: (a) => camEntre(a, T.I2b - 0.1, M.e, [1.42, 1300, 740], [1.5, 1290, 730]),
    tremor: (a) => tremor(a, [M.vemB + 0.05], 13, 0.35),
    cena: (a) => cenaSombra(a),
    hud: (a) => {
      const k = mola(a, M.se - 0.08, { damping: 9, stiffness: 140 });
      if (k <= 0) return null;
      const y = -260 + (330 + 260) * k;
      const rot = balanco(a, [M.se + 0.15, M.vemB + 0.05], 4, 1.6, 2.5) - 1;
      const risco = k01(a, M.vemB - 0.02, M.vemB + 0.22);
      return (
        <H>
          <g transform={`translate(1190 ${y}) rotate(${rot} 0 ${-(y + 30)})`} filter="url(#tinta)">
            <path d={`M-260 -70 L-200 ${-(y + 40)} M260 -74 L200 ${-(y + 40)}`} stroke={COR.tinta} strokeWidth={4} />
            <PlacaPapel texto={"PRIMEIRO SE RESOLVE,\nDEPOIS VEM"} tam={58} rot={0} risco={risco} />
          </g>
          <QuadroImpacto a={a} t={M.vemB + 0.05} x={1190} y={330} r={240} />
          <Impacto a={a} de={M.vemB + 0.1} x={1190} y={330} r={330} n={12} />
        </H>
      );
    },
  },
  // 13 · "E ele sabe como é." — perto: Jesus põe a mão no ombro da ovelha; ela levanta os olhos, quase chora, e sorri
  {
    de: M.e - 0.08,
    cam: (a) => camEntre(a, M.e - 0.08, M.no, [1.35, 980, 700], [1.5, 1000, 690]),
    cena: (a) => cenaOmbro(a),
  },
  // 14 · "No Getsêmani:" — íris fecha no rosto de Jesus (o dia escurece) e abre no Getsêmani à noite
  {
    de: M.no - 0.15,
    cam: (a) => (a < M.gets ? camEntre(a, M.no - 0.15, M.gets, [1.5, 1000, 690], [1.8, 920, 610], Easing.in(Easing.cubic)) : camEntre(a, M.gets, T.J2, [1.15, 900, 600], [1.1, 880, 590])),
    cena: (a) => (a < M.gets ? cenaOmbro(a, k01(a, M.no - 0.15, M.gets) * 0.55) : cenaGets(a)),
    hud: (a) => {
      // íris (preta, buraco redondo): fecha na cabeça de Jesus da estrada, abre na de Jesus no Getsêmani
      const fecha = a < M.gets;
      const r = fecha ? ir(a, M.no - 0.1, M.gets - 0.02, 1500, 0, Easing.in(Easing.cubic)) : ir(a, M.gets + 0.04, M.gets + 0.5, 0, 1500, Easing.out(Easing.cubic));
      const [cx, cy] = fecha ? [890, 545] : [800, 560];
      if (r >= 1499) return null;
      return (
        <H>
          <path d={`M-10 -10 H1930 V1090 H-10 Z M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`} fill="#140f1e" fillRule="evenodd" />
          {r > 4 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3b2416" strokeWidth={10} />}
        </H>
      );
    },
  },
  // 15 · J2 "A minha alma está…" — Jesus de pé, triste (voz dele); os três discípulos cochilam ao fundo
  {
    de: T.J2 - 0.08,
    cam: (a) => camEntre(a, T.J2 - 0.08, M.prof, [1.55, 760, 610], [1.7, 770, 600]),
    cena: (a) => cenaGets(a),
    hud: () => <H><Carimbo texto="MT 26:38" de={Math.round((M.alma + 0.1) * 30)} /></H>,
  },
  // 16 · "…profundamente triste," — abre: ele se afasta dos discípulos e se ajoelha na pedra
  {
    de: M.prof - 0.1,
    cam: (a) => camEntre(a, M.prof - 0.1, M.ate, [1.12, 860, 600], [1.25, 900, 640]),
    tremor: (a) => tremor(a, [T_AJOELHA], 5, 0.3),
    cena: (a) => cenaGets(a),
    hud: () => <H><Carimbo texto="MT 26:38" de={Math.round((M.alma + 0.1) * 30)} /></H>,
  },
  // 17 · "…até a morte." — plano fechado nas gotas na testa; a câmera sobe até a lua, que some atrás da nuvem
  {
    de: M.ate - 0.1,
    cam: (a) => (a < M.morte + 0.05 ? camEntre(a, M.ate - 0.1, M.morte + 0.05, [2.3, 900, 695], [2.45, 898, 700]) : camEntre(a, M.morte + 0.05, M.morte + 0.6, [2.45, 898, 700], [1.35, 1120, 520], io)),
    cena: (a) => cenaGets(a),
    hud: () => <H><Carimbo texto="MT 26:38" de={Math.round((M.alma + 0.1) * 30)} /></H>,
  },

  // ================================================================ PEDIDO DE COMENTÁRIO
  // 18 · "Comenta: tua ansiedade aperta mais…" — virada; tela dividida: DE DIA (rua, ovelha aflita, coração disparado) ×
  //      DE MADRUGADA (quarto escuro, ovelha acordada, 03:12); em "aperta" os dois quadros apertam
  {
    de: T.M1 - 0.1, virada: true,
    cam: (a) => camEntre(a, T.M1 - 0.1, M.deDia, [1.0, 960, 540], [1.04, 960, 530]),
    tremor: (a) => tremor(a, [M.aperta], 6, 0.3),
    cena: (a) => cenaM1(a),
    hud: (a) => hudM1(a),
  },
  // 19 · "…de dia ou de madrugada?" — balões de comentário DE DIA (sol) e DE MADRUGADA (lua) com contadores subindo; seta pulsando
  {
    de: M.deDia - 0.1,
    cam: (a) => camEntre(a, M.deDia - 0.1, T.I3a, [1.08, 960, 520], [1.12, 960, 510]),
    cena: (a) => cenaM1(a),
    hud: (a) => hudM1(a),
  },
];

// ================================================================================================ TEXTO DE APOIO
export const APOIO_3: Ap[] = [
  { t: MP.pausa, txt: "PERA: *PAUSA RÁPIDA*" },
  { t: T.P2 - 0.05, txt: "A BÍBLIA INTEIRA *EXPLICADA*" },
  { t: T.P3, txt: "COMENTA *EU QUERO*" },
  { t: MP.que - 0.05, txt: "QUE EU *TE MANDO*" },
  { t: T.P4, txt: "AGORA *VOLTA*…" },
  // item 2
  { t: M.vem - 0.05, txt: "*VEM CANSADO* MESMO" },
  { t: M.jesus - 0.05, txt: "JESUS DISSE:" },
  { t: T.J1 - 0.05, txt: "\"*VENHAM A MIM*…\"" },
  { t: M.todos - 0.05, txt: "TODOS OS *CANSADOS*" },
  { t: M.sobre - 0.05, txt: "E *SOBRECARREGADOS*" },
  { t: M.darei - 0.05, txt: "EU LHES DAREI *DESCANSO*" },
  { t: T.I2b - 0.05, txt: "*NÃO* É SE RESOLVE E DEPOIS VEM" },
  { t: M.e - 0.05, txt: "ELE *SABE COMO É*" },
  { t: M.no - 0.05, txt: "NO *GETSÊMANI*:" },
  { t: T.J2 - 0.05, txt: "MINHA ALMA *TRISTE ATÉ A MORTE*" },
  // pedido
  { t: T.M1, txt: "COMENTA: QUANDO *APERTA* MAIS?" },
  { t: M.deDia - 0.05, txt: "DE DIA OU DE *MADRUGADA*?" },
];

/** o item 2 acende no rastreador no fim de "morte" (Jesus sabe como é) */
export const ACENDE3: number[] = [M.fimMorte];

void boca;
void DISCIPULOS18;
