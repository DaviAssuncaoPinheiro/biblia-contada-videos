// Ep. 19 — PARTE 4 (44,05 → 66,18 s): item 2 "O QUE É". Mt 12:22-24: Jesus cura o cego e mudo; o povo fica espantado;
// os fariseus (braços cruzados, cara fechada) dizem "é pelo Belzebu". Viram Deus agindo e chamaram de obra do diabo
// (o fariseu cola a placa DIABO em cima da luz), DE PROPÓSITO (carimbo), SABENDO (close no olho com sorriso torto).
// ABSURDO: olhar pro sol e jurar que é TREVAS (quanto mais claro, mais ele insiste). Fecho: o coração dele esfria,
// vira pedra e racha; o ECG fica reto. O item 2 acende no "nada".
// HUD (letreiro + rastreador) ligado a parte inteira: nada importante em x < 790, y < 300 (tela).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, SS, tremor, Velocidade } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { Pt } from "../../estilo/v2/base";
import { Ceu2, Morro2, Tufos } from "../../estilo/v2/cenario2";
import { JESUS2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Brilhos, camEntre, Impacto, ir, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { lerp, mixCor } from "../18-ansiedade-falta-de-fe/elenco_util";
import { Balao, boca, ET, F, Gloria, H, Plano, pk, Ps } from "./comum";
import { CarimboMao, MarcaCarimbo } from "./elenco";
import { Fa, FARISEU2, FARISEU2B, POSE_F } from "./extra4_fariseus";
import { Cego, Clarao, CoracaoPedra, DiaboSombra, Ecg, FitaSolta, Placa, POVO2, RostoClose, SolEnorme, VendaSolta, VilaDia } from "./extra4_pecas";
import { palavra as w, T } from "./tempos";

const M = {
  dois: T.I2a, que: w("I2a", "que"), e1: w("I2a", "é"), jesus: w("I2a", "Jesus"), acabado: w("I2a", "acabado"), curar: w("I2a", "curar"),
  homem: w("I2a", "homem"), cego: w("I2a", "cego"), mudo: w("I2a", "mudo"),
  povo: w("I2b", "povo"), espantado: w("I2b", "espantado"), e2: w("I2b", "E"), fariseus: w("I2b", "fariseus"), disseram: w("I2b", "disseram"),
  e3: w("I2b", "é", 2), poder: w("I2b", "poder"), belzebu: w("I2b", "Belzebu"),
  viram: T.I2c, deus: w("I2c", "Deus"), agindo: w("I2c", "agindo"), frente: w("I2c", "frente"), deles: w("I2c", "deles"),
  chamaram: w("I2c", "chamaram"), obra: w("I2c", "obra"), diabo: w("I2c", "diabo"), de: w("I2c", "De", 2), proposito: w("I2c", "propósito"), sabendo: w("I2c", "Sabendo"),
  olhar: w("I2d", "olhar"), luz: w("I2d", "luz"), jurar: w("I2d", "jurar"), trevas: w("I2d", "trevas"),
  ate: w("I2d", "até"), coracao: w("I2d", "coração"), sentir: w("I2d", "sentir"), mais: w("I2d", "mais"), nada: w("I2d", "nada"),
  fim: T.I3a - 0.1,
};

const eo = Easing.out(Easing.cubic);
const eb = Easing.out(Easing.back(1.7));
const mixPt = (p0: Pt, p1: Pt, k: number): Pt => [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k)];
/** posição de mão com antecipação e passada (acao) entre duas poses */
const maoAcao = (a: number, t: number, p0: Pt, p1: Pt, o = {}): Pt => [acao(a, t, p0[0], p1[0], o), acao(a, t, p0[1], p1[1], o)];

/** camada viva (svg 1920x1080, sem filtro: os desenhos v2 levam t2 por dentro) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const T2g: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;

/** carimbo de versículo (hud) */
const Ref: React.FC<{ texto: string; de: number }> = ({ texto, de }) => <Carimbo texto={texto} de={q(de)} />;

/** "?" / "!!" desenhados (pop) */
const Sinal: React.FC<{ a: number; t: number; x: number; y: number; txt: string; tam?: number; cor?: string; rot?: number; ate?: number }> = ({ a, t, x, y, txt, tam = 96, cor = COR.verm, rot = 0, ate = 1e9 }) => {
  const k = pk(a, t, 0.32) * (1 - ir(a, ate, ate + 0.2, 0, 1));
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + Math.sin((a - t) * 6) * 4}) rotate(${rot + Math.sin((a - t) * 5) * 4}) scale(${k})`}>
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#3b2416" strokeWidth={4} paintOrder="stroke" strokeLinejoin="round">{txt}</text>
    </g>
  );
};

/** luz suave atrás de Jesus */
const LuzJesus: React.FC<{ x: number; y: number; s: number; k?: number }> = ({ x, y, s, k = 1 }) => (
  <Brilho cx={x} cy={Math.round(y - 250 * s)} rx={Math.round(300 * s)} ry={Math.round(320 * s)} cor="#fff1c4" op={0.75 * k} />
);
const Jesus: React.FC<{ a: number; x: number; y: number; s: number; id: string } & Partial<Pessoa2Props> & { olho?: Pt }> = ({ a, x, y, s, id, ...p }) => (
  <Ps id={id} a={a} x={x} y={y} s={s} k={1} {...JESUS2} {...p} />
);

// ------------------------------------------------------------------ cenas que se repetem
const PATIO = () => <F n="ep15/patio" />;

/** o homem curado pulando de alegria (s pequeno, ao fundo) */
const Curado: React.FC<{ a: number; x: number; y: number; s: number; id: string; t0?: number }> = ({ a, x, y, s, id, t0 = 0 }) => {
  const ph = ((a - t0) * 2.4) % 1;
  const pulo = Math.max(0, Math.sin(ph * Math.PI)) * 34;
  return (
    <Cego id={id} a={a} x={x} y={y - pulo * s} s={s} venda={false} fita={false} remendo expr={ph < 0.5 ? "clama" : "sorri"}
      ss={ph > 0.92 || ph < 0.04 ? [1.06, 0.94] : [1, 1]} maoE={[-112, -300 + 10 * Math.sin(a * 9)]} maoD={[112, -300 + 10 * Math.cos(a * 9)]} />
  );
};

// ------------------------------------------------------------------ PLANOS
export const PLANOS4: Plano[] = [
  // 1 · "Dois: o que é." — vila de dia; o cego e mudo entra tateando (venda escura, X na boca); Jesus olha pra ele
  {
    de: T.I2a - 0.1, virada: true,
    cam: (a) => camEntre(a, T.I2a - 0.1, M.jesus - 0.1, [1.0, 960, 570], [1.1, 1010, 600]),
    cena: (a) => {
      const pare = M.e1 + 0.3;
      const chega = ir(a, T.I2a - 0.1, pare, 0, 1, Easing.out(Easing.quad));
      const xC = lerp(1800, 1260, chega), andando = a < pare;
      const ph = a * 8.5;
      const bob = andando ? Math.abs(Math.sin(ph)) * 12 : 0;
      const tropeco = ir(a, pare, pare + 0.12, 0, 1) - ir(a, pare + 0.12, pare + 0.4, 0, 1);
      const procura = andando ? 0.15 * Math.sin(ph * 0.5) : Math.sin((a - pare) * 3.4) * 0.75;
      const jx = ir(a, M.e1, M.e1 + 0.5, 640, 690, eo);
      return (
        <>
          <VilaDia a={a} />
          <V>
            <LuzJesus x={jx} y={1004} s={1.5} k={0.8} />
            <T2g>
              <Jesus id="j41" a={a} x={jx} y={1004} s={1.5} expr={a > pare ? "sorri" : "calmo"} olho={[22, -2]}
                maoE={[-66, -128 + 3 * Math.sin(a * 2)]} maoD={a > M.e1 ? mixPt([66, -128], [96, -186], ir(a, M.e1, M.e1 + 0.45, 0, 1, eo)) : [66, -128]} />
              <Cego id="c41" a={a} x={xC} y={1004 - bob} s={1.5} rot={andando ? Math.sin(ph) * 3 : -6 * tropeco}
                ss={amassa(a, [pare], 0.12, 0.3)} vira={procura} incl={andando ? 0 : Math.sin((a - pare) * 2.6) * 5}
                maoE={[-106 + 12 * Math.sin(a * 5.2), -194 + 10 * Math.cos(a * 4.1)]} maoD={[110 + 10 * Math.cos(a * 4.7), -214 + 10 * Math.sin(a * 4.4)]} />
            </T2g>
            <Sinal a={a} t={pare + 0.05} x={xC - 150} y={380} txt="?" tam={92} cor="#3b2416" rot={-12} />
            <Sinal a={a} t={pare + 0.3} x={xC + 160} y={350} txt="?" tam={72} cor="#3b2416" rot={10} />
          </V>
        </>
      );
    },
  },

  // 2 · "Jesus tinha acabado de…" — dois-shot: Jesus estende a mão (antecipação) e a luz junta na palma
  {
    de: M.jesus - 0.1,
    cam: (a) => camEntre(a, M.jesus - 0.1, M.curar - 0.1, [1.45, 1040, 560], [1.58, 1060, 560]),
    cena: (a) => {
      const recua = ir(a, M.jesus + 0.25, M.acabado, 0, 1, Easing.out(Easing.quad));
      const estende = ir(a, M.acabado, M.curar - 0.15, 0, 1, eb);
      const mao: Pt = estende > 0 ? mixPt([52, -168], [150, -292], estende) : mixPt([66, -128], [52, -168], recua);
      const luz = ir(a, M.acabado, M.curar, 0, 1);
      const pm: Pt = [850 + mao[0] * 1.5, 1004 + mao[1] * 1.5];
      return (
        <>
          <VilaDia a={a} />
          <V>
            <LuzJesus x={850} y={1004} s={1.5} k={0.7 + 0.3 * luz} />
            <T2g>
              <Jesus id="j42" a={a} x={850} y={1004} s={1.5} expr="calmo" olho={[24, -4]} maoE={[-66, -128]} maoD={mao} incl={2 * estende} />
              <Cego id="c42" a={a} x={1160} y={1004} s={1.5} vira={-0.25} incl={-4 + 3 * Math.sin(a * 2.2)} ss={[1, 1 + 0.01 * Math.sin(a * 3)]}
                maoE={[-96 + 6 * Math.sin(a * 4), -176]} maoD={[96, -186 + 6 * Math.cos(a * 4)]} />
            </T2g>
            {luz > 0 && (
              <g>
                <Brilho cx={Math.round(pm[0])} cy={Math.round(pm[1])} rx={Math.round(60 + 140 * luz)} ry={Math.round(60 + 140 * luz)} cor="#ffe39a" op={0.9} />
                <Brilhos a={a} pts={[[pm[0] - 40, pm[1] - 50, 14 * luz], [pm[0] + 30, pm[1] - 70, 10 * luz], [pm[0] - 10, pm[1] + 50, 12 * luz]]} cor="#fff4c4" />
              </g>
            )}
          </V>
        </>
      );
    },
  },

  // 3 · "curar um homem cego e mudo" — CLARÃO; a venda voa; "cego" os olhos abrem; "mudo" a fita voa e ele grita "!!!"
  {
    de: M.curar - 0.1,
    cam: (a) => camEntre(a, M.curar - 0.1, T.I2b - 0.1, [1.62, 1150, 560], [1.78, 1170, 560]),
    tremor: (a) => tremor(a, [M.curar, M.mudo + 0.1, M.mudo + 0.47], 12, 0.35),
    cena: (a) => {
      const C = M.curar, ce = M.cego, mu = M.mudo;
      const flash = ir(a, C - 0.06, C + 0.02, 0, 1) * (1 - ir(a, C + 0.06, C + 0.6, 0, 1));
      const solta = a >= C + 0.02;
      const [vx, vy, va] = arco(a, C + 0.02, C + 0.6, [1160, 556], [1820, 150], 180, Easing.out(Easing.quad));
      const abriu = a >= ce, gritou = a >= mu + 0.08;
      const pulo = gritou ? arco(a, mu + 0.12, mu + 0.47, [0, 0], [0, 0], 70)[1] : 0;
      const ss: [number, number] = amassa(a, [ce, mu + 0.47], 0.14, 0.3);
      const maos: { e: Pt; d: Pt } = gritou
        ? { e: maoAcao(a, mu + 0.12, [-60, -270], [-116, -306], { prep: 0.04, dur: 0.12 }), d: maoAcao(a, mu + 0.12, [60, -270], [116, -306], { prep: 0.04, dur: 0.12 }) }
        : abriu ? { e: [-58, -276], d: [58, -276] } : { e: [-90, -186], d: [92, -196] };
      const expr = (gritou ? "clama" : abriu ? "espanto" : solta ? "olhos-fechados" : "calmo") as Pessoa2Props["expr"];
      const mao = mixPt([150, -292], [70, -150], ir(a, ce + 0.2, mu + 0.3, 0, 1));
      const fx: [number, number, number] = arco(a, mu + 0.05, mu + 0.55, [1150, 610], [1500, 1150], 130, Easing.in(Easing.quad));
      const fx2: [number, number, number] = arco(a, mu + 0.05, mu + 0.55, [1170, 610], [820, 1150], 160, Easing.in(Easing.quad));
      return (
        <>
          <VilaDia a={a} />
          <V>
            <LuzJesus x={850} y={1004} s={1.5} k={1} />
            {a > C && a < C + 0.9 && (
              <g opacity={1 - ir(a, C + 0.3, C + 0.9, 0, 1)}>
                <g transform={`translate(1160 556) rotate(${(a - C) * 40})`}><Raios cx={0} cy={0} de={0} ate={359} n={36} r0={90} r1={720} op={0.7} cor="#e3b150" /></g>
              </g>
            )}
            <T2g>
              <Jesus id="j43" a={a} x={850} y={1004} s={1.5} expr={abriu ? "sorri" : "calmo"} olho={[24, -4]} maoE={[-66, -128]} maoD={mao} />
              <Cego id="c43" a={a} x={1160} y={1004 - pulo} s={1.5} venda={!solta} fita={a < mu + 0.05} expr={expr} vira={abriu && !gritou ? -0.15 : 0}
                incl={gritou ? 0 : abriu ? -3 : 2} ss={ss} maoE={maos.e} maoD={maos.d} piscar={false} />
              {solta && a < C + 0.62 && <g transform={`translate(${vx} ${vy}) rotate(${va * 0.5 + (a - C) * 300}) scale(1.5)`}><VendaSolta a={a} /></g>}
              {a >= mu + 0.05 && a < mu + 0.56 && (
                <>
                  <g transform={`translate(${fx[0]} ${fx[1]}) rotate(${(a - mu) * 500}) scale(1.5)`}><FitaSolta /></g>
                  <g transform={`translate(${fx2[0]} ${fx2[1]}) rotate(${-(a - mu) * 600}) scale(1.5)`}><FitaSolta rot={20} /></g>
                </>
              )}
            </T2g>
            {abriu && a < mu + 0.4 && <Brilhos a={a} pts={[[1100, 520, 22], [1222, 512, 18], [1160, 452, 14], [1250, 590, 12]]} cor="#fff4c4" />}
            {gritou && <Balao x={1390} y={390 - pulo * 0.3} texto="!!!" k={Math.min(1, pk(a, mu + 0.1, 0.3))} tam={86} cauda={[-160, 130]} cor={COR.verm} rot={4} />}
            <Clarao k={flash} x={1080} y={560} />
          </V>
        </>
      );
    },
    hud: () => <H><Ref texto="MT 12:22" de={M.cego} /></H>,
  },

  // 4 · "O povo ficou espantado." — multidão boquiaberta; no "espantado" todos pulam, "!!" em cima, etiqueta ESPANTADOS
  {
    de: T.I2b - 0.1,
    cam: (a) => {
      const E = M.espantado;
      const c = camEntre(a, T.I2b - 0.1, M.e2 - 0.1, [1.22, 800, 600], [1.22, 1110, 600]);
      return [c[0] + (a > E ? 0.08 * Math.exp(-5 * (a - E)) : 0), c[1], c[2]];
    },
    cena: (a) => {
      const E = M.espantado;
      const xs = [560, 760, 960, 1110, 1270, 1460];
      return (
        <>
          <VilaDia a={a} />
          <V>
            <T2g>
              {POVO2.map((p, i) => {
                const t = E + i * 0.045, s = 1.35 * p.s;
                const pul = a > t ? arco(a, t, t + 0.3, [0, 0], [0, 0], 46)[1] : 0;
                const susto = a >= t;
                const cara = i % 2 === 0;
                const maoE: Pt = susto ? (cara ? [-58, -280] : [-112, -296]) : [-62, -130];
                const maoD: Pt = susto ? (cara ? [58, -280] : [112, -296]) : [62, -130];
                return (
                  <Ps key={i} id={`pv4${i}`} a={a} k={i + 2} x={xs[i]} y={(i === 3 ? 1022 : 1004) + pul} s={s} {...p.pre}
                    expr={susto ? "espanto" : "calmo"} olho={susto ? [0, 0] : [-20, -4]} incl={susto ? 0 : -4 + 2 * Math.sin(a * 2 + i)}
                    ss={amassa(a, [t, t + 0.3], 0.13, 0.3)} maoE={maoE} maoD={maoD} />
                );
              })}
            </T2g>
            {POVO2.map((p, i) => <Sinal key={i} a={a} t={E + 0.08 + i * 0.05} x={xs[i] + (i % 2 ? 20 : -16)} y={(i === 3 ? 1022 : 1004) - 1.35 * p.s * 400 - 50} txt="!!" tam={70} rot={i % 2 ? 8 : -8} />)}
          </V>
        </>
      );
    },
    hud: (a) => <H>{ET("ESPANTADOS", M.espantado + 0.12, 1460, 250, 70, -3)}</H>,
  },

  // 5 · "E os fariseus disseram:" — CHICOTE de câmera até 2 fariseus de braços cruzados e cara fechada (pátio do templo)
  {
    de: M.e2 - 0.1,
    cam: (a) => [1.3, ir(a, M.e2 - 0.1, M.e2 + 0.2, 300, 1180, eo), ir(a, M.e2 - 0.1, M.disseram + 0.6, 610, 590)],
    filtro: (a) => (a < M.e2 + 0.12 ? `blur(${(9 * (1 - ir(a, M.e2 - 0.1, M.e2 + 0.12, 0, 1))).toFixed(1)}px)` : undefined),
    cena: (a) => {
      const hmph = M.fariseus + 0.05;
      const queixo = ir(a, hmph, hmph + 0.2, 0, 1, eb) - ir(a, hmph + 0.6, hmph + 0.9, 0, 0.6);
      const inclina = ir(a, M.disseram, M.disseram + 0.3, 0, 1, eo);
      return (
        <>
          <PATIO />
          <V>
            <T2g>
              <Fa id="fa51" a={a} x={1030} y={1004} s={1.55} {...FARISEU2} {...POSE_F.cruza} olho={[a > M.disseram ? 18 : -24, 0]} incl={-5 * queixo}
                bocaT="carranca" ss={amassa(a, [hmph], 0.08, 0.3)} />
              <Fa id="fa52" a={a} k={5} x={1370} y={1008} s={1.5} {...FARISEU2B} {...POSE_F.cruza} olho={[-24, 0]} incl={-5 * queixo - 6 * inclina}
                rot={-5 * inclina} bocaT={a > M.disseram + 0.1 ? "torta" : "carranca"} ss={amassa(a, [hmph + 0.05], 0.08, 0.3)} />
            </T2g>
            {/* bufada de nariz (fumacinha) */}
            {[[1030 + 18, 1004 - 286 * 1.55], [1370 + 18, 1008 - 286 * 1.5]].map(([x, y], i) => {
              const t0 = hmph + 0.08 + i * 0.06, k = ir(a, t0, t0 + 0.5, 0, 1);
              if (a < t0 || k >= 1) return null;
              return <g key={i} opacity={1 - k}>{[-1, 1].map((l) => <circle key={l} cx={x + l * 22 + l * 40 * k} cy={y + 8 + 12 * k} r={9 + 10 * k} fill="#fffaf0" stroke="#3b2416" strokeWidth={3} />)}</g>;
            })}
          </V>
        </>
      );
    },
    hud: (a) => (
      <H>
        {a < M.e2 + 0.14 && (
          <g stroke="#3b2416" strokeLinecap="round" opacity={1 - ir(a, M.e2, M.e2 + 0.14, 0, 1)}>
            {[180, 300, 430, 560, 690, 820, 950].map((y, i) => <line key={i} x1={100 + (i % 3) * 260} y1={y} x2={1500 + (i % 2) * 300} y2={y} strokeWidth={6 + (i % 3) * 3} />)}
          </g>
        )}
        {ET("FARISEUS", M.fariseus, 1500, 220, 74, 2)}
      </H>
    ),
  },

  // 6 · "é pelo poder do Belzebu." — um aponta pra Jesus (lá no fundo, com o curado pulando); balão com a SOMBRA dentro
  {
    de: M.e3 - 0.1,
    cam: (a) => camEntre(a, M.e3 - 0.1, T.I2c - 0.1, [1.0, 960, 540], [1.1, 1010, 520]),
    tremor: (a) => tremor(a, [M.belzebu], 8, 0.3),
    cena: (a) => {
      const P = M.e3;
      const maoD = maoAcao(a, P + 0.05, [-40, -152], [124, -238], { prep: 0.14, dur: 0.12 });
      const maoE = mixPt([40, -160], [-62, -132], ir(a, P, P + 0.2, 0, 1));
      const fala = boca(a, "I2b");
      const kb = pk(a, M.poder - 0.05, 0.35), kd = pk(a, M.belzebu, 0.4);
      const bx = 990, by = 400, bw = 440, bh = 300;
      return (
        <>
          <PATIO />
          <V>
            {/* Jesus lá no fundo, brilhando, com o curado pulando */}
            <LuzJesus x={330} y={930} s={0.95} k={1} />
            <T2g>
              <Jesus id="j46" a={a} x={330} y={930} s={0.95} expr="sorri" olho={[20, 0]} maoE={[-66, -128]} maoD={[96, -190]} />
              <Curado id="cu46" a={a} x={540} y={936} s={0.9} />
              <Fa id="fa61" a={a} x={1250} y={1004} s={1.55} esp {...FARISEU2} maoE={maoE} maoD={maoD} dedoD={a > P} olho={[-10, 0]}
                bocaT={fala > 0.35 ? "grita" : "carranca"} ss={amassa(a, [P + 0.1], 0.07, 0.3)} incl={2 * Math.sin(a * 3)} />
              <Fa id="fa62" a={a} k={5} x={1610} y={1008} s={1.5} {...FARISEU2B} {...POSE_F.cruza} olho={[-22, 0]} bocaT="torta" incl={-4 + 4 * Math.abs(Math.sin(a * 5))} />
            </T2g>
            {/* linha do dedo até Jesus */}
            {a > P + 0.15 && (
              <path d={`M${1250 - 158 * 1.55} ${1004 - 238 * 1.55} Q ${800} ${560} 430 640`} stroke={COR.verm} strokeWidth={6} fill="none" strokeDasharray="4 22" strokeLinecap="round"
                opacity={0.8 * ir(a, P + 0.15, P + 0.4, 0, 1)} strokeDashoffset={-(a * 60)} />
            )}
            {/* balão com a sombra */}
            {kb > 0.01 && (
              <g transform={`translate(${bx} ${by}) scale(${kb}) rotate(-2)`} filter="url(#t2)">
                <path d={`M${-bw / 2} ${-bh / 2 + 10} Q0 ${-bh / 2 - 26} ${bw / 2} ${-bh / 2 + 10} Q${bw / 2 + 24} 0 ${bw / 2 - 6} ${bh / 2 - 14} L${150} ${bh / 2 - 4} L${250} ${200} L${84} ${bh / 2 + 4} Q0 ${bh / 2 + 18} ${-bw / 2 + 6} ${bh / 2 - 10} Q${-bw / 2 - 24} 0 ${-bw / 2} ${-bh / 2 + 10} Z`}
                  fill={mixCor("#fffaf0", "#e6def0", kd)} stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
                {kd <= 0.01 && [0, 1, 2].map((i) => <circle key={i} cx={-50 + i * 50} cy={0} r={13 * (0.6 + 0.4 * Math.abs(Math.sin(a * 8 - i)))} fill="#3b2416" />)}
                {kd > 0.01 && (
                  <g>
                    {a < M.belzebu + 0.5 && [0, 1, 2, 3, 4].map((i) => {
                      const g0 = (i / 5) * Math.PI * 2, r = 60 + 120 * ir(a, M.belzebu, M.belzebu + 0.5, 0, 1);
                      return <circle key={i} cx={Math.cos(g0) * r} cy={Math.sin(g0) * r * 0.7} r={24 * (1 - ir(a, M.belzebu, M.belzebu + 0.5, 0, 1))} fill="#6d5a86" opacity={0.6} />;
                    })}
                    <g transform={`scale(${kd * 1.25})`}><DiaboSombra a={a} /></g>
                  </g>
                )}
              </g>
            )}
          </V>
        </>
      );
    },
    hud: () => <H><Ref texto="MT 12:24" de={M.belzebu} /></H>,
  },

  // 7 · "Viram Deus agindo na frente deles" — TELA DIVIDIDA: Jesus na luz + o curado × os fariseus olhando (linhas do olhar)
  {
    de: T.I2c - 0.1,
    cam: (a) => camEntre(a, T.I2c - 0.1, M.chamaram - 0.1, [1.0, 960, 540], [1.04, 960, 540]),
    cena: (a) => {
      const pul = a > M.deus ? Math.exp(-3 * (a - M.deus)) : 0;
      const zig = (x0: number, lado: number) => {
        const pts: string[] = [];
        for (let i = 0; i <= 14; i++) { const y = -20 + i * 80; pts.push(`${(x0 + (i % 2 ? 14 : -14) + (y - 540) * -0.04).toFixed(1)}px ${y}px`); }
        return lado < 0 ? `polygon(0px 0px, ${pts.join(", ")}, 0px 1080px)` : `polygon(1920px 0px, ${pts.join(", ")}, 1920px 1080px)`;
      };
      const olhar = ir(a, M.frente, M.deles + 0.1, 0, 1, eo);
      const recua = a > M.deles ? amassa(a, [M.deles], 0.1, 0.35) : ([1, 1] as [number, number]);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, clipPath: zig(960, -1) }}>
            <VilaDia a={a} sol={false} />
            <V>
              <Gloria a={a} x={400} y={560} r={190} pulso={pul} />
              <T2g>
                <Jesus id="j47" a={a} x={400} y={1010} s={1.45} expr="sorri" olho={[18, 0]} maoE={[-104, -196]} maoD={[104, -196]} />
                <Curado id="cu47" a={a} x={720} y={1010} s={1.38} t0={M.agindo} />
              </T2g>
              {a > M.agindo && <Brilhos a={a} pts={[[300, 420, 22], [520, 380, 16], [640, 520, 18], [820, 470, 14], [260, 640, 14]]} cor="#fff4c4" />}
            </V>
          </div>
          <div style={{ position: "absolute", inset: 0, clipPath: zig(960, 1) }}>
            <PATIO />
            <V>
              <T2g>
                <Fa id="fa71" a={a} x={1290} y={1010} s={1.45} {...FARISEU2} {...POSE_F.cruza} olho={[-26, 0]} ss={recua} bocaT="carranca" />
                <Fa id="fa72" a={a} k={5} x={1640} y={1012} s={1.4} {...FARISEU2B} {...POSE_F.cruza} olho={[-26, 0]} ss={recua} bocaT="carranca" />
              </T2g>
            </V>
          </div>
          <V>
            {/* rasgo do papel no meio */}
            {(() => {
              let d = "";
              for (let i = 0; i <= 14; i++) { const y = -20 + i * 80; d += `${i ? "L" : "M"}${960 + (i % 2 ? 14 : -14) + (y - 540) * -0.04} ${y} `; }
              return <g><path d={d} stroke="#fbf6ea" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d={d} stroke="#3b2416" strokeWidth={5} fill="none" strokeLinejoin="round" /></g>;
            })()}
            {/* linhas do olhar: eles VIRAM */}
            {olhar > 0 && [[1290 - 26, 1010 - 298 * 1.45], [1640 - 26, 1012 - 298 * 1.4]].map(([x, y], i) => {
              const x1 = lerp(x, 560, olhar), y1 = lerp(y, 520, olhar);
              return (
                <g key={i}>
                  <path d={`M${x - 30} ${y} L${x1} ${y1}`} stroke={COR.verm} strokeWidth={7} strokeDasharray="6 20" strokeLinecap="round" fill="none" />
                  <path d={`M${x1} ${y1} l26 -16 M${x1} ${y1} l26 16`} stroke={COR.verm} strokeWidth={8} strokeLinecap="round" opacity={olhar} transform={`rotate(${(Math.atan2(y1 - y, x1 - x) * 180) / Math.PI + 180} ${x1} ${y1})`} />
                </g>
              );
            })}
          </V>
        </>
      );
    },
  },

  // 8 · "e chamaram de obra do diabo." — o fariseu ergue a placa e CRAVA "DIABO" em cima da luz (hit-stop, impacto)
  {
    de: M.chamaram - 0.1,
    cam: (a) => camEntre(a, M.chamaram - 0.1, M.de - 0.1, [1.04, 1000, 560], [1.12, 960, 560]),
    tremor: (a) => tremor(a, [M.diabo], 18, 0.4),
    cena: (a) => <CenaDiabo a={a} />,
    hud: () => <H><Ref texto="MC 3:30" de={M.diabo} /></H>,
  },

  // 9 · "De propósito." — mais perto: ele cruza os braços, satisfeito; o CARIMBO vermelho bate "DE PROPÓSITO"
  {
    de: M.de - 0.1,
    cam: (a) => camEntre(a, M.de - 0.1, M.sabendo - 0.1, [1.28, 1060, 580], [1.36, 1080, 580]),
    tremor: (a) => tremor(a, [M.proposito], 16, 0.35),
    cena: (a) => <CenaDiabo a={a} />,
    hud: (a) => {
      const H0 = M.proposito;
      const desce = a < H0 ? ir(a, M.de - 0.05, H0 - 0.1, -420, 70, eo) + ir(a, H0 - 0.1, H0, 0, 166, Easing.in(Easing.quad)) : 236;
      const sobe = ir(a, H0 + 0.25, H0 + 0.6, 0, 1, Easing.in(Easing.quad));
      const y = a < H0 ? desce : lerp(236, -480, sobe);
      const ssC: [number, number] = amassa(a, [H0], 0.16, 0.3);
      const km = a >= H0 ? ir(a, H0, H0 + 0.1, 0.5, 1) : 0;
      return (
        <H>
          {km > 0 && (
            <g transform="translate(1290 236)" filter="url(#tinta)"><MarcaCarimbo texto="DE PROPÓSITO" cor={COR.verm} k={km} tam={0.74} rot={-6} /></g>
          )}
          <Impacto a={a} de={H0} x={1290} y={236} r={320} n={12} />
          {sobe < 1 && (
            <g transform={`translate(1290 ${y}) rotate(${a < H0 ? -8 + 8 * ir(a, H0 - 0.1, H0, 0, 1) : 0})`} filter="url(#t2)">
              <SS s={ssC}><CarimboMao texto="DE PROPÓSITO" cor={COR.verm} /></SS>
            </g>
          )}
        </H>
      );
    },
  },

  // 10 · "Sabendo." — CLOSE extremo: olhos arregalados refletindo a luz, sorriso torto
  {
    de: M.sabendo - 0.1,
    cam: (a) => camEntre(a, M.sabendo - 0.1, T.I2d - 0.1, [1.0, 960, 540], [1.25, 950, 600], Easing.out(Easing.quad)),
    cena: (a) => {
      const torto = ir(a, M.sabendo + 0.05, M.sabendo + 0.35, 0, 1, eb);
      return (
        <V>
          <rect x={-100} y={-100} width={2120} height={1280} fill="#f3d79a" />
          <Brilho cx={0} cy={460} rx={1100} ry={900} cor="#fff6d0" op={1} />
          <T2g><g transform="translate(80 40)"><RostoClose a={a} abre={1} torto={torto} luz={0.85 + 0.15 * Math.sin(a * 20)} /></g></T2g>
          <rect x={-100} y={-100} width={2120} height={1280} fill="#ffe7a0" opacity={0.12} style={{ mixBlendMode: "multiply" }} />
          {a > M.sabendo && a < M.sabendo + 0.5 && <Brilhos a={a * 2} pts={[[780, 356, 34 * (1 - ir(a, M.sabendo, M.sabendo + 0.5, 0, 1))], [1224, 356, 24 * (1 - ir(a, M.sabendo, M.sabendo + 0.5, 0, 1))]]} cor="#fffbe0" />}
        </V>
      );
    },
  },

  // 11 · "É olhar pra luz e jurar que é trevas" — ABSURDO: sol gigante; ele, de olho aberto, ergue a placa TREVAS;
  //      quanto mais clareia, maior a placa e mais ele insiste
  {
    de: T.I2d - 0.1,
    cam: (a) => camEntre(a, T.I2d - 0.1, M.ate - 0.1, [1.0, 960, 540], [1.12, 940, 560]),
    tremor: (a) => tremor(a, [M.luz, M.jurar, M.trevas], 10, 0.3),
    cena: (a) => <CenaSol a={a} />,
  },

  // 12 · "até o coração" — a câmera entra no peito dele: uma janelinha mostra o coração batendo devagar; tudo perde cor
  {
    de: M.ate - 0.1,
    cam: (a) => camEntre(a, M.ate + 0.05, M.coracao + 0.3, [1.12, 940, 560], [2.4, 1290, 1010 - 150 * 1.85], Easing.inOut(Easing.cubic)),
    filtro: (a) => `saturate(${(1 - 0.55 * ir(a, M.ate, M.sentir, 0, 1)).toFixed(2)})`,
    cena: (a) => <CenaSol a={a} janela />,
  },

  // 13 · "não sentir mais nada." — o coração esfria (cinza), vira pedra e RACHA; o ECG fica reto. ACENDE no "nada".
  {
    de: M.sentir - 0.1,
    cam: (a) => camEntre(a, M.sentir - 0.1, M.fim, [1.0, 960, 540], [1.1, 960, 500]),
    tremor: (a) => tremor(a, [M.nada], 14, 0.4),
    cena: (a) => {
      const N = M.nada;
      const bats: [number, number][] = [[M.sentir + 0.02, 1], [M.mais + 0.08, 0.55], [N - 0.02, 0.22]];
      const env = bats.reduce((s, [t, f]) => s + f * Math.exp(-(((a - t - 0.04) / 0.07) ** 2)), 0);
      const cinza = ir(a, M.sentir, M.mais + 0.1, 0, 1), pedra = ir(a, M.mais, N, 0, 1), racha = ir(a, N, N + 0.3, 0, 1, eo);
      const cai = a > N ? Math.min(1, (a - N) / 0.25) : 0;
      const hy = 330 + 26 * Easing.in(Easing.quad)(cai);
      const ss: [number, number] = amassa(a, [N + 0.25], 0.08, 0.3);
      return (
        <V>
          <rect x={-100} y={-100} width={2120} height={1280} fill={mixCor("#f3e6cc", "#d9d4cc", cinza)} />
          <Brilho cx={960} cy={340} rx={620} ry={520} cor={mixCor("#ffb3a6", "#bdb7ae", cinza)} op={0.7 * (1 - 0.6 * pedra)} />
          <Brilho cx={960} cy={540} rx={1300} ry={900} cor="#2a2230" op={0.0001 + 0.25 * cai} />
          <T2g>
            <g transform={`translate(960 ${hy})`}><SS s={ss} py={30 * 4.3}><CoracaoPedra s={4.3} k={env * (1 - pedra)} cinza={cinza} pedra={pedra} racha={racha} id="cp413" /></SS></g>
          </T2g>
          {/* lascas */}
          {a > N && a < N + 0.7 && [[-40, -150, -260, 120], [30, -140, 240, 160], [-10, 120, -160, 340], [20, 110, 200, 300]].map(([x0, y0, x1, y1], i) => {
            const [x, y, r] = arco(a, N, N + 0.7, [960 + x0, hy + y0], [960 + x1, hy + y1 + 200], 90 + i * 20);
            return <path key={i} transform={`translate(${x} ${y}) rotate(${r + (a - N) * 400})`} d="M-14 -8 L10 -12 L14 6 L-6 12 Z" fill="#8d877c" stroke="#3b2416" strokeWidth={3} strokeLinejoin="round" />;
          })}
          <Impacto a={a} de={N} x={960} y={hy - 40} r={170} n={10} />
          {/* TUM… tum… */}
          <Sinal a={a} t={M.sentir + 0.02} ate={M.mais} x={1330} y={230} txt="TUM" tam={96} cor={COR.verm} rot={8} />
          <Sinal a={a} t={M.mais + 0.08} ate={M.nada + 0.1} x={560} y={300} txt="tum" tam={66} cor={mixCor(COR.verm, "#8d877c", 0.6)} rot={-8} />
          <Ecg a={a} t0={M.sentir - 0.1} x0={300} x1={1620} y={770} batidas={bats.map(([t, f]) => [t + 0.04, f] as [number, number])} v={760} amp={135} morto={ir(a, N, N + 0.4, 0, 1)} />
        </V>
      );
    },
  },
];

// ------------------------------------------------------------------ cena da placa DIABO (planos 8 e 9)
const LUZ: Pt = [740, 520];
const CenaDiabo: React.FC<{ a: number }> = ({ a }) => {
  const D = M.diabo, aL = congela(a, [D], 4);
  const ergue = ir(aL, M.obra - 0.1, D - 0.2, 0, 1, eo);
  const joga = ir(aL, D - 0.12, D, 0, 1, Easing.in(Easing.quad));
  const colada = a >= D;
  const fx = 1330, fy = 1006, fs = 1.55;
  // mãos (local, espelhado: +x = esquerda da tela)
  let maoE: Pt = [-30, -150], maoD: Pt = [30, -150];
  if (!colada) {
    maoE = mixPt([-40, -170], [-46, -330], ergue); maoD = mixPt([40, -170], [46, -330], ergue);
    if (joga > 0) { maoE = mixPt(maoE, [60, -300], joga); maoD = mixPt(maoD, [140, -270], joga); }
  } else {
    const cruza = ir(a, D + 0.45, D + 0.75, 0, 1, eo);
    maoE = mixPt([-62, -132], POSE_F.cruza.maoE, cruza); maoD = mixPt([140, -250], POSE_F.cruza.maoD, cruza);
  }
  const rotF = colada ? -6 * (1 - ir(a, D + 0.1, D + 0.5, 0, 1)) : 6 * ergue - 12 * joga;
  // a placa: nas mãos (acima da cabeça) → arco até a luz
  const naMao: Pt = [fx - 0 * fs, fy - 420 * fs * (0.55 + 0.45 * ergue)];
  let px = naMao[0], py = naMao[1], pr = 8 - 14 * ergue, ps = 0.7 + 0.25 * ergue;
  if (joga > 0 && !colada) { const [x, y] = arco(joga, 0, 1, naMao, LUZ, 90); px = x; py = y; pr = -10 + 10 * joga; ps = 0.95 + 0.2 * joga; }
  if (colada) { px = LUZ[0]; py = LUZ[1]; pr = -4 + balanco(a, [D], 6, 2.4, 3); ps = 1.15; }
  const smug = a > D + 0.6;
  const prop = a > M.de;
  return (
    <>
      <PATIO />
      <V>
        <Gloria a={a} x={LUZ[0]} y={LUZ[1]} r={210} pulso={0.3 + 0.2 * Math.sin(a * 4)} />
        <Brilhos a={a} pts={[[560, 380, 16], [920, 360, 14], [600, 700, 14], [940, 690, 18]]} cor="#fff4c4" />
        <T2g>
          <Fa id="fa81" a={a} x={fx} y={fy} s={fs} esp rot={rotF} {...FARISEU2} maoE={maoE} maoD={maoD} dedoD={colada && a < D + 0.6} olho={[-14, colada ? 0 : -14]}
            bocaT={smug ? "torta" : colada ? "carranca" : a > M.obra ? "grita" : "torta"} incl={prop ? -6 + 3 * Math.sin(a * 6) : 0}
            ss={amassa(a, [D, D + 0.5], 0.1, 0.3)} />
          {!colada && ergue < 0.02 && <g transform={`translate(${fx + 150} ${fy - 300}) rotate(14) scale(0.55)`}><Placa texto="DIABO" w={440} h={190} /></g>}
          {(colada || ergue >= 0.02) && <g transform={`translate(${px} ${py}) rotate(${pr}) scale(${ps})`}><Placa texto="DIABO" w={440} h={190} /></g>}
        </T2g>
        {colada && (
          <g opacity={0.85}>
            <g transform={`translate(${LUZ[0]} ${LUZ[1]}) rotate(${a * 10})`}><Raios cx={0} cy={0} de={0} ate={359} n={30} r0={300} r1={520} op={0.6} cor="#e3b150" /></g>
          </g>
        )}
        <QuadroImpacto a={a} t={D} x={LUZ[0]} y={LUZ[1]} r={300} />
        <Poeira a={a} de={D} x={LUZ[0]} y={LUZ[1] + 110} s={1.6} />
      </V>
    </>
  );
};

// ------------------------------------------------------------------ o sol gigante (planos 11 e 12)
const CenaSol: React.FC<{ a: number; janela?: boolean }> = ({ a, janela }) => {
  const st = [M.luz, M.jurar, M.trevas];
  const nivel = st.filter((t) => a >= t).length;
  const kS = [0.15, 0.45, 0.72, 1][nivel] * (janela ? 1 - 0.6 * ir(a, M.ate, M.sentir, 0, 1) : 1);
  const kSol = kS + st.reduce((s, t) => s + (a > t ? 0.12 * Math.exp(-6 * (a - t)) : 0), 0);
  const pl = 1 + st.reduce((s, t) => s + (a > t ? 0.13 * Math.min(1, pk(a, t, 0.3)) : 0), 0);
  const fx = 1290, fy = 1010, fs = 1.85;
  const vira = ir(a, M.olhar - 0.1, M.olhar + 0.2, 0.2, -0.85, eo);
  const grita = a > M.trevas && a < M.trevas + 0.6;
  const maoD = maoAcao(a, M.jurar, [100, -246], [104, -270], { prep: 0.12, dur: 0.1 });
  const hand: Pt = [fx + maoD[0] * fs, fy + maoD[1] * fs];
  const treme = a > M.jurar ? Math.sin(a * 60) * 3 * (nivel / 3) : 0;
  const env = [M.ate + 0.1, M.coracao + 0.05].reduce((s, t) => s + Math.exp(-(((a - t - 0.04) / 0.07) ** 2)), 0);
  return (
    <V>
      <Ceu2 tipo="dia" id="cs411" />
      <rect x={-100} y={-100} width={2120} height={1280} fill="#ffe8a8" opacity={0.25 + 0.35 * kSol} />
      <g transform="translate(500 500)"><SolEnorme a={a} k={kSol} r={190} /></g>
      <Morro2 d="M-100 820 C400 800 1500 800 2020 822 L2020 1200 L-100 1200 Z" cor="#ecd8ab" />
      <Tufos pts={[[180, 930, 1.3], [760, 900], [1700, 940, 1.2], [1500, 1040, 1.4]]} />
      {/* sombra comprida do fariseu (a luz vem da esquerda) */}
      <ellipse cx={fx + 260} cy={fy + 4} rx={300} ry={22} fill="#3b2416" opacity={0.18} />
      <T2g>
        <Fa id="fa111" a={a} k={7} x={fx} y={fy} s={fs} ss={amassa(a, st, 0.1, 0.3)} {...FARISEU2} vira={vira} expr="espanto" piscar={false}
          bocaT={grita ? "grita" : "carranca"} maoE={[-70, -176 + 6 * Math.sin(a * 5)]} maoD={maoD} rot={-3 * (nivel / 3)} />
        {/* gotas de suor */}
        {nivel >= 2 && [0, 1].map((i) => {
          const t = ((a * 1.6 + i * 0.5) % 1);
          return <path key={i} transform={`translate(${fx + (i ? 74 : -86) * fs} ${fy - (330 - t * 50) * fs})`} d="M0 -10 q8 12 0 18 q-8 -6 0 -18 z" fill="#bfdcea" stroke="#3b2416" strokeWidth={2.4} opacity={1 - t} />;
        })}
        <g transform={`translate(${hand[0] + treme} ${hand[1]}) rotate(${4 + treme})`}>
          <g transform={`scale(${(fs * pl * 0.68).toFixed(3)}) translate(0 -150)`}><Placa texto="TREVAS" w={330} h={150} cor="#2b2326" cabo={150} /></g>
        </g>
      </T2g>
      {/* a luz banhando o lado dele que dá pro sol */}
      <Brilho cx={fx - 120} cy={fy - 300} rx={260} ry={420} cor="#fff3c4" op={0.35 * kSol} />
      {grita && <g transform={`translate(${fx - 70} ${fy - 268 * fs}) scale(-1 1)`}><Velocidade a={a} de={M.trevas} ate={M.trevas + 0.6} x={0} y={0} r={60} n={7} abre={60} /></g>}
      {janela && (() => {
        const k = pk(a, M.coracao - 0.15, 0.35);
        if (k <= 0.01) return null;
        const cx = fx, cy = fy - 150 * fs;
        return (
          <g transform={`translate(${cx} ${cy}) scale(${k})`} filter="url(#t2)">
            <circle r={78} fill="#f6d4c8" stroke="#3b2416" strokeWidth={5} />
            <Brilho cx={0} cy={0} rx={70} ry={70} cor="#ff9b8a" op={0.6} />
            <CoracaoPedra s={1.3} k={env} cinza={0.15 * ir(a, M.coracao, M.sentir, 0, 1)} id="cp412" />
            <circle r={78} fill="none" stroke="#fffaf0" strokeWidth={4} strokeDasharray="30 200" transform="rotate(-130)" opacity={0.8} />
          </g>
        );
      })()}
    </V>
  );
};

export const APOIO_4: Ap[] = [
  { t: T.I2a, txt: "2: *O QUE É*" },
  { t: M.jesus - 0.05, txt: "JESUS CUROU UM *CEGO E MUDO*" },
  { t: T.I2b - 0.05, txt: "O POVO FICOU *ESPANTADO*" },
  { t: M.e2 - 0.05, txt: "FARISEUS: PELO *PODER DO BELZEBU*" },
  { t: T.I2c - 0.05, txt: "VIRAM *DEUS AGINDO*" },
  { t: M.chamaram - 0.05, txt: "E CHAMARAM DE *OBRA DO DIABO*" },
  { t: M.de - 0.05, txt: "DE *PROPÓSITO*. *SABENDO*." },
  { t: T.I2d - 0.05, txt: "OLHAR PRA LUZ E JURAR: *TREVAS*" },
  { t: M.ate - 0.05, txt: "ATÉ O CORAÇÃO *NÃO SENTIR NADA*" },
];

/** o item 2 acende no "nada" */
export const ACENDE4: number[] = [w("I2d", "nada")];

/** marcas de tempo da parte (para a lista de sons) */
export const M4_19 = M;
