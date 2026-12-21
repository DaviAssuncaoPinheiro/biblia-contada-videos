// Planos do ep. 23 — PARTE 3 (Q3 raiva → Q5): Q3/R3 "Ficar com raiva é pecado?" (NÃO É) e Q4/R4 "Ler o horóscopo é pecado?" (PECADO).
// Q3: Zé fumegando (vapor nas orelhas, rosto vermelho) · tia carimba · palpite da ovelha (acerta) · veredito NÃO É (marca riscada, tia boquiaberta)
//     · Jesus vira as mesas (moedas, pombas) · Efésios 4:26 · a fumaça vira nuvenzinha mansa · "Dormir com ela, é": monstrinho da raiva na cama.
// Q4: jornal HORÓSCOPO · tia carimba · palpite da ovelha (erra) · veredito É PECADO (tia "eu disse") · Dt 18:10 (adivinho, bola de cristal, PROIBIDO)
//     · Is 47:13 (astrólogos, estrelas riem "HA HA") · "Teu futuro não tá no signo": signos caem como papel e a Bíblia aberta recebe a luz.
// Todos os instantes vêm das palavras da narração (w/wf). Tremor/hit-stop só nos vereditos.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { acao, amassa, arco, balanco, congela, tremor } from "../../estilo/dinamica";
import { Ceu2, Estrelas2, Lua2, Morro2, Nuvem2, Tenda2, Tufos } from "../../estilo/v2/cenario2";
import { ExprP2, JESUS2, PELE, PROFETA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, Impacto, ir, mola, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Pomba4 } from "../22-oferta-que-deus-recusa/elenco4";
import { DT1, ET, H, INICIO_PARTE, Ov, PALPITE, Plano, Ps, T, T_VER, w } from "./comum";
import {
  ADIV3, ASTRO3, BibliaGrande3, BolaCristal3, CartaSigno3, CLIENTE3, Corvo3, EstrelasHaHa3, Jornal3, LuzBiblia3, Luneta3, MesaAdiv3, PlacaProibido3,
} from "./elenco3_horo";
import {
  CAMB3A, CAMB3B, CamaFundo3, CobertorFrente3, CriadoMudo3, Gaiola3, Monstro3, MesaVira3, NuvemMansa3, PatioTemplo3, PergEf3,
  QuartoFundo3, Relogio3, VeiaRaiva, Vapor3, ZE3, ZZZ3, c01, peleRaiva,
} from "./elenco3_raiva";
import { CarimboMao, CarimboVeredito, CartaoPergunta, MarcaPecado, Plaquinha, SalaTia, Tia } from "./quiz";

type Pt = [number, number];
const L_ = "#3b2416";
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const eio = Easing.inOut(Easing.cubic);
/** camada SVG da cena */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const push = (z0: number, z1: number, x0: number, y0: number, x1 = x0, y1 = y0) => (a: number, de: number, ate: number): Cam3 => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1], eio);

// ================================================================== âncoras
const INI = INICIO_PARTE[3];
const [P3a] = PALPITE[3] as [number, number];
const [P4a] = PALPITE[4] as [number, number];
const TV3 = T_VER[3], TV4 = T_VER[4];
const A = {
  // Q3
  ficar: w("Q3", "ficar"), raiva: w("Q3", "raiva"), pecado: w("Q3", "pecado"),
  // R3
  jesus: w("R3", "Jesus"), virou: w("R3", "virou"), mesas: w("R3", "mesas"), templo: w("R3", "templo"),
  efesios: w("R3", "Efésios"), irai: w("R3", "irai-vos"), e: w("R3", "e"), nao2: w("R3", "não", 2), pequeis: w("R3", "pequeis"),
  a: w("R3", "A"), raiva2: w("R3", "raiva"), nao3: w("R3", "não", 3), pecado2: w("R3", "pecado"),
  dormir: w("R3", "Dormir"), ela: w("R3", "ela"), eFim: w("R3", "é", 3),
  // Q4
  quatro: w("Q4", "Quatro"), ler: w("Q4", "ler"), horo: w("Q4", "horóscopo"), so: w("Q4", "só"), curios: w("Q4", "curiosidade"), pecado4: w("Q4", "pecado"),
  // R4
  deut: w("R4", "Deuteronômio"), proibe: w("R4", "proíbe"), consultar: w("R4", "consultar"), adivinho: w("R4", "adivinho"), agoureiro: w("R4", "agoureiro"),
  isaias: w("R4", "Isaías"), zomba: w("R4", "zomba"), estrelas: w("R4", "estrelas"), pra: w("R4", "pra"), futuro: w("R4", "futuro"),
  teu: w("R4", "Teu"), signo: w("R4", "signo"),
};
/** cortes */
const C = {
  c2: A.raiva - 0.03, c3: P3a, c4: A.jesus - 0.08, c5: A.efesios - 0.07, c6: A.e - 0.07, c7: A.a - 0.07, c8: A.dormir - 0.1,
  c9: T.Q4 - 0.1, c10: A.so - 0.05, c11: P4a, c12: A.deut - 0.08, c13: A.consultar - 0.05, c14: A.isaias - 0.15, c15: A.pra - 0.13, c16: A.teu - 0.08,
};

// ================================================================== sala da tia: posições fixas
const Y0 = 1010;
const TIA_X = 980, TIA_S = 1.4;
const maoAlvo = (al: Pt): Pt => [(TIA_X - al[0]) / TIA_S - 6, (al[1] - Y0) / TIA_S - 30]; // tia espelhada: mão (local) que põe o carimbo em (x,y) do mundo
const REPOUSO: Pt = [70, -128], ALTO: Pt = [90, -330];
/** mão da tia: sobe com o carimbo (s0→s1), espera, BATE em `bat` no alvo e (opcional) solta entre v0 e v1 */
const tiaBate = (a: number, o: { s0: number; s1: number; bat: number; alvo: Pt; v0?: number; v1?: number }): Pt => {
  if (a < o.bat - 0.2) {
    const k = ir(a, o.s0, o.s1, 0, 1);
    return [lerp(REPOUSO[0], ALTO[0], k), lerp(REPOUSO[1], ALTO[1], k) + (k >= 1 ? Math.sin(a * 7) * 4 : 0)];
  }
  const al = maoAlvo(o.alvo);
  const kx = c01((a - (o.bat - 0.2)) / 0.25);
  const base: Pt = [lerp(ALTO[0], al[0], kx), acao(a, o.bat, ALTO[1], al[1], { prep: 0.2, dur: 0.07, recuo: 0.1, sobra: 0.05, assenta: 0.2 })];
  if (o.v0 === undefined) return base;
  const kv = ir(a, o.v0, o.v1!, 0, 1);
  return [lerp(base[0], REPOUSO[0], kv), lerp(base[1], REPOUSO[1], kv)];
};
const TiaP: React.FC<{ a: number; maoD: Pt; maoE?: Pt; expr?: ExprP2; vira?: number; x?: number; s?: number; ss?: [number, number]; incl?: number; carimboRot?: number; id?: string }> = ({
  a, maoD, maoE, expr = "firme", vira = 0.55, x = TIA_X, s = TIA_S, ss, incl, carimboRot, id = "tia3",
}) => (
  <g filter="url(#t2)"><Tia id={id} x={x} y={Y0} s={s} a={a} esp expr={expr} maoD={maoD} maoE={maoE} vira={vira} ss={ss} incl={incl} carimboRot={carimboRot} /></g>
);
/** Zé furioso: `k` 0..1 = raiva (rosto vermelho + vapor + veia) */
const ZeRaiva: React.FC<{ a: number; k: number; x?: number; y?: number; s?: number; maoE?: Pt; maoD?: Pt; vira?: number; expr?: ExprP2; id?: string }> = ({
  a, k, x = 720, y = Y0, s = 1.3, maoE, maoD, vira = 0, expr, id = "ze3",
}) => {
  const r = k * Math.sin(a * 6.5);
  return (
    <g filter="url(#t2)">
      <Ps
        id={id} {...ZE3} pele={peleRaiva(k)} x={x} y={y} s={s} a={a} vira={vira} expr={expr ?? (k > 0.05 ? "firme" : "calmo")}
        maoE={maoE ?? [-72 - 8 * k, -150 + r * 5]} maoD={maoD ?? [72 + 8 * k, -150 - r * 5]} ss={[1 + r * 0.018, 1 - r * 0.018]}
        frente={<><Vapor3 a={a} k={k} /><VeiaRaiva a={a} k={k} /></>}
      />
    </g>
  );
};
const ZE_MARCA: Pt = [800, 805];
const TB3 = { s0: (54.15 + DT1), s1: (54.62 + DT1), bat: A.pecado, alvo: ZE_MARCA, v0: TV3 + 0.15, v1: TV3 + 0.7 };
const raivaK = (a: number) => ir(a, (54.72 + DT1), (55.5 + DT1), 0, 1);
const cartao3 = (a: number) => <H><CartaoPergunta n={3} a={a} de={T.Q3 + 0.04} sai={TV3 + 0.85} x={1290} /></H>;

// ================================================================== planos 1–3: Q3 na sala da tia
const Q3_PLANO1: Plano = {
  de: INI, cam: push(1.0, 1.07, 960, 540, 900, 570), hud: cartao3,
  cena: (a) => (
    <V>
      <SalaTia a={a} />
      <ZeRaiva a={a} k={raivaK(a)} expr={a < (54.72 + DT1) ? "calmo" : "firme"} />
      <TiaP a={a} maoD={tiaBate(a, TB3)} ss={amassa(a, [A.pecado], 0.05)} />
    </V>
  ),
};
const Q3_PLANO2: Plano = {
  de: C.c2, cam: push(1.3, 1.42, 880, 690, 860, 680), hud: cartao3,
  cena: (a) => (
    <V>
      <SalaTia a={a} />
      <ZeRaiva a={a} k={1} expr="firme" />
      <MarcaPecado a={a} de={A.pecado} x={ZE_MARCA[0]} y={ZE_MARCA[1]} s={0.62} rot={-9} />
      <Impacto a={a} de={A.pecado} x={ZE_MARCA[0]} y={ZE_MARCA[1]} r={110} n={9} />
      <TiaP a={a} maoD={tiaBate(a, TB3)} ss={amassa(a, [A.pecado], 0.05)} />
    </V>
  ),
};
const Q3_PLANO3: Plano = {
  de: C.c3,
  cam: (a, de, ate) => camEntre(congela(a, [TV3], 4), de, ate, [1.0, 960, 560], [1.13, 900, 600], eio),
  tremor: (a) => tremor(a, [TV3], 18),
  hud: cartao3,
  cena: (a) => {
    const ac = congela(a, [TV3], 4);
    const ke = mola(a, P3a + 0.03, { damping: 12, stiffness: 190 });
    const dv = a - TV3;
    // plaquinhas: hesita (PECADO → NÃO É) e crava em NÃO É
    const sobeE = ir(a, P3a + 0.2, P3a + 0.4, 0, 1) - ir(a, P3a + 0.52, P3a + 0.68, 0, 1);
    const sobeD = ir(a, P3a + 0.52, P3a + 0.7, 0, 1);
    const festa = ir(a, TV3 - 0.05, TV3 + 0.2, 0, 1);
    const mE: Pt = [lerp(-85, -104, festa), lerp(-95 - 75 * sobeE, -200, festa)];
    const mD: Pt = [lerp(85, 104, festa), lerp(-95 - 75 * sobeD, -250, festa)];
    const pulo = ke < 1 ? 0 : festa > 0 ? Math.abs(Math.sin(Math.max(0, dv) * 9)) * 46 * Math.exp(-Math.max(0, dv) * 1.2) : 0;
    const exprOv = dv > -0.1 ? "ri" : a > P3a + 0.7 ? "firme" : "surpresa";
    const tiaMao = tiaBate(a, TB3);
    return (
      <V>
        <SalaTia a={a} />
        <ZeRaiva a={ac} k={1} expr="firme" />
        <MarcaPecado a={a} de={A.pecado} x={ZE_MARCA[0]} y={ZE_MARCA[1]} s={0.62} rot={-9} risca={ir(a, TV3 + 0.12, TV3 + 0.42, 0, 1)} />
        <TiaP a={ac} maoD={tiaMao} expr={dv > -0.1 ? "espanto" : "firme"} />
        <g filter="url(#t2)">
          <Ov
            id="o3" x={330} y={1030 + (1 - ke) * 280} s={1.5} a={ac} pulo={pulo} expr={exprOv} maoE={mE} maoD={mD}
            objE={<Plaquinha tipo="PECADO" s={0.85} on={false} />} objD={<Plaquinha tipo="NAO" s={0.85} on={a > P3a + 0.78} />}
          />
        </g>
        <CarimboVeredito tipo="NAO" a={a} de={TV3} x={900} y={500} />
      </V>
    );
  },
};

// ================================================================== plano 4: Jesus vira as mesas do templo (moedas, pombas)
const POMBAS: { p1: Pt; dt: number }[] = [{ p1: [1050, -180], dt: 0 }, { p1: [1500, -220], dt: 0.1 }, { p1: [760, -160], dt: 0.2 }];
const Q3_PLANO4: Plano = {
  de: C.c4, cam: push(1.0, 1.08, 960, 560, 1010, 580),
  cena: (a) => {
    const jump = (t: number) => (a > t ? Math.abs(Math.sin((a - t) * 9)) * 34 * Math.exp(-(a - t) * 3) : 0);
    const varre = acao(a, A.virou, 0, 1, { prep: 0.2, dur: 0.1, recuo: 0.12, sobra: 0.12, assenta: 0.3 });
    const solta = ir(a, A.virou + 0.5, A.virou + 1.2, 0, 1);
    const jE: Pt = [lerp(-70, -128, varre) + balanco(a, [A.mesas], 14, 2, 3), lerp(-150, -222, varre) * (1 - 0.3 * solta) + -128 * 0.3 * solta];
    const t0 = A.templo, aberta = ir(a, t0 - 0.2, t0 + 0.05, 0, 1);
    const sob = (a: number) => Math.sin(a * 9) * 2;
    return (
      <V>
        <PatioTemplo3 a={a} />
        <g filter="url(#t2)">
          <Ps id="cb1" {...CAMB3A} x={1180} y={900 - jump(A.virou)} s={1.05} a={a} expr={a > A.virou - 0.1 ? "espanto" : "calmo"} maoE={a > A.virou - 0.05 ? [-100, -250] : [-66, -128]} maoD={a > A.virou - 0.05 ? [100, -250] : [66, -128]} />
          <Ps id="cb2" {...CAMB3B} x={700} y={900 - jump(A.mesas)} s={1.05} a={a} k={4} expr={a > A.mesas - 0.1 ? "espanto" : "calmo"} maoE={a > A.mesas - 0.05 ? [-100, -250] : [-66, -128]} maoD={a > A.mesas - 0.05 ? [100, -250] : [66, -128]} />
        </g>
        <g filter="url(#t2)">
          <g transform="translate(1790 880)"><Gaiola3 aberta={aberta} />
            {POMBAS.map((d, i) => a < t0 + d.dt && (
              <g key={i} transform={`translate(${-36 + i * 36} ${-52 + sob(a + i)}) scale(0.5)`}><Pomba4 asa={Math.sin(a * 6 + i) * 8} pes={false} /></g>
            ))}
          </g>
        </g>
        <g filter="url(#t2)">
          <g transform="translate(1250 925) scale(1.15)"><MesaVira3 a={a} t0={A.virou} x={0} y={0} dir={-1} seed={2} /></g>
          <g transform="translate(790 925) scale(1.15)"><MesaVira3 a={a} t0={A.mesas} x={0} y={0} dir={-1} seed={5} /></g>
        </g>
        {POMBAS.map((d, i) => {
          const ta = t0 + d.dt;
          if (a < ta) return null;
          const [x, y] = arco(a, ta, ta + 1.25, [1790 - 36 + i * 36, 830], d.p1, 120, (u) => u * u * (3 - 2 * u));
          const esq = d.p1[0] < 1790;
          return <g key={i} filter="url(#t2)" transform={`translate(${x} ${y}) scale(${esq ? -1.3 : 1.3} 1.3) rotate(-10)`}><Pomba4 asa={34 * Math.sin(a * 26 + i)} pes={false} /></g>;
        })}
        <g filter="url(#t2)">
          <Ps
            id="jes4" {...JESUS2} x={1560} y={1030} s={1.35} a={a} k={6} expr={a > A.virou - 0.12 && a < A.mesas + 0.5 ? "firme" : "calmo"} maoE={jE}
            maoD={[66 + balanco(a, [A.mesas], 10, 2, 3), -128 + acao(a, A.mesas, 0, -70, { prep: 0.15, dur: 0.1, sobra: 0.1, assenta: 0.3 }) * (1 - solta)]}
          />
        </g>
        <Poeira a={a} de={A.virou + 0.7} x={940} y={940} s={1.2} />
        <Poeira a={a} de={A.mesas + 0.7} x={500} y={940} s={1.2} />
      </V>
    );
  },
};

// ================================================================== plano 5: Efésios 4:26 (pergaminho abre; Zé volta a ferver)
const ET_EF = (a: number) => <H>{ET("EF 4:26", A.efesios + 0.1, 1500, 140, 64, -2)}</H>;
const Q3_PLANO5: Plano = {
  de: C.c5, cam: push(1.1, 1.2, 960, 640, 930, 650), hud: ET_EF,
  cena: (a) => {
    const abre = mola(a, A.efesios + 0.12, { damping: 14, stiffness: 150 });
    const k = 0.55 + 0.45 * ir(a, A.irai - 0.08, A.irai + 0.25, 0, 1);
    const punho = acao(a, A.irai, 0, 1, { prep: 0.15, dur: 0.1, sobra: 0.1, assenta: 0.3 });
    return (
      <V>
        <PatioTemplo3 a={a} />
        <ZeRaiva a={a} k={k} x={560} y={1030} s={1.35} vira={0.5} id="ze5" maoD={[lerp(76, 98, punho), lerp(-150, -250, punho)]} />
        <g filter="url(#t2)"><g transform={`translate(1060 560) scale(${0.35 + 0.65 * Math.min(1.1, abre)})`}><PergEf3 a={a} abre={abre} /></g></g>
        <g filter="url(#t2)">
          <Ps id="jes5" {...JESUS2} x={1580} y={1030} s={1.35} a={a} k={6} expr="calmo" maoE={[-116 + Math.sin(a * 2) * 4, -208]} maoD={[66, -128]} />
        </g>
        <Brilhos a={a} pts={[[1010, 420, 20], [1180, 640, 16], [880, 600, 14]]} />
      </V>
    );
  },
};

// ================================================================== plano 6: Jesus acalma o Zé ("e não pequeis")
const Q3_PLANO6: Plano = {
  de: C.c6, cam: push(1.5, 1.42, 1010, 700, 1000, 700), hud: ET_EF,
  cena: (a) => {
    const k = 1 - 0.65 * ir(a, A.nao2 - 0.05, A.pequeis + 0.55, 0, 1);
    const toca = ir(a, A.nao2 - 0.1, A.nao2 + 0.25, 0, 1);
    const baixa = ir(a, A.nao2, A.pequeis + 0.4, 0, 1);
    return (
      <V>
        <PatioTemplo3 a={a} />
        <ZeRaiva a={a} k={k} x={880} y={1040} s={1.4} vira={0.45} id="ze6" expr={a > A.pequeis + 0.3 ? "calmo" : "firme"} maoD={[lerp(98, 70, baixa), lerp(-250, -128, baixa)]} maoE={[-66, -128]} />
        <g filter="url(#t2)">
          <Ps id="jes6" {...JESUS2} x={1230} y={1040} s={1.4} a={a} k={6} expr={a > A.pequeis ? "sorri" : "calmo"} vira={-0.4} maoE={[lerp(-66, -108, toca), lerp(-128, -228, toca)]} maoD={[66, -128]} />
        </g>
      </V>
    );
  },
};

// ================================================================== plano 7: "A raiva não é pecado" — a fumaça vira nuvenzinha (sala da tia)
const Q3_PLANO7: Plano = {
  de: C.c7, cam: push(1.0, 1.12, 960, 560, 800, 600),
  cena: (a) => {
    const k = 0.35 * (1 - ir(a, A.a, A.raiva2 + 0.4, 0, 1));
    const nk = mola(a, A.raiva2 - 0.05, { damping: 12, stiffness: 170 });
    const ok = ir(a, A.nao3 - 0.15, A.nao3 + 0.15, 0, 1);
    const pulo = a > A.pecado2 - 0.05 ? Math.abs(Math.sin((a - A.pecado2) * 8)) * 30 * Math.exp(-(a - A.pecado2) * 2) : 0;
    return (
      <V>
        <SalaTia a={a} />
        <ZeRaiva a={a} k={k} expr={a > A.raiva2 + 0.3 ? "sorri" : "calmo"} maoE={[-70, -128]} maoD={[70, -128]} />
        <MarcaPecado a={a} de={A.pecado} x={ZE_MARCA[0]} y={ZE_MARCA[1]} s={0.62} rot={-9} risca={1} cai={ir(a, A.pecado2, A.pecado2 + 0.6, 0, 1)} />
        <g transform={`translate(${720 + (a - A.raiva2) * 14} ${450 - Math.max(0, a - A.raiva2) * 10})`} filter="url(#t2)"><g transform="scale(1.5)"><NuvemMansa3 a={a} k={nk} /></g></g>
        <TiaP a={a} maoD={[70, -92]} expr="triste" vira={-0.35} incl={6} />
        <g filter="url(#t2)">
          <Ov
            id="o3" x={330} y={1030} s={1.5} a={a} pulo={pulo} expr={a > A.nao3 - 0.1 ? "feliz" : "doce"} maoE={[-85, -95]} maoD={[lerp(85, 100, ok), lerp(-95, -215, ok)]}
            objD={<Plaquinha tipo="NAO" s={0.85} on rot={balanco(a, [A.pecado2], 6)} />}
          />
        </g>
      </V>
    );
  },
};

// ================================================================== plano 8: "Dormir com ela, é." — o monstrinho da raiva cresce na cama
const MON = { x: 1120, y: 692 };
const BATE_MON = A.eFim - 0.02;
const Q3_PLANO8: Plano = {
  de: C.c8, cam: push(1.0, 1.16, 1100, 600, 1090, 640),
  cena: (a) => {
    const cresce = ir(a, A.dormir + 0.1, A.eFim - 0.1, 0, 1, Easing.in(Easing.quad));
    const kMon = lerp(0.75, 2.35, cresce);
    const hora = a < A.ela ? "2:07" : "3:41";
    const stamp = a < BATE_MON - 0.7 || a > BATE_MON + 1.0 ? null
      : a < BATE_MON - 0.2 ? ir(a, BATE_MON - 0.7, BATE_MON - 0.2, -900, -520)
        : a < BATE_MON + 0.45 ? acao(a, BATE_MON, -520, 0, { prep: 0.2, dur: 0.08, recuo: 0.12, sobra: 0.05, assenta: 0.2 })
          : lerp(0, -700, ir(a, BATE_MON + 0.45, BATE_MON + 0.95, 0, 1));
    return (
      <V>
        <QuartoFundo3 a={a} />
        <CamaFundo3 />
        <g filter="url(#t2)"><g transform="translate(1800 960)"><CriadoMudo3 /></g><g transform="translate(1800 812)"><Relogio3 a={a} txt={hora} /></g></g>
        <g filter="url(#t2)">
          <Ps id="ze8" {...ZE3} x={1280} y={705} s={1.45} rot={-90} a={a} expr="olhos-fechados" maoE={[-66, -128]} maoD={[66, -128]} />
        </g>
        <CobertorFrente3 />
        <g filter="url(#t2)">
          <g transform={`translate(${MON.x} ${MON.y})`}><Monstro3 a={a} k={kMon} /></g>
          <path d="M960 668 C1010 712 1070 724 1120 704" fill="none" stroke={L_} strokeWidth={46} strokeLinecap="round" />
          <path d="M960 668 C1010 712 1070 724 1120 704" fill="none" stroke="#6f9a6a" strokeWidth={36} strokeLinecap="round" />
          <circle cx={1124} cy={702} r={20} fill={PELE.media} stroke={L_} strokeWidth={4} />
        </g>
        <g transform="translate(860 560)" filter="url(#t2)"><ZZZ3 a={a} /></g>
        <MarcaPecado a={a} de={BATE_MON} x={MON.x} y={MON.y - 110 * kMon * 0.5} s={0.55} rot={-9} />
        {stamp !== null && (
          <g transform={`translate(${MON.x} ${MON.y - 110 * kMon * 0.5 + stamp - 20}) rotate(-8)`}><CarimboMao s={1.5} /></g>
        )}
        <Impacto a={a} de={BATE_MON} x={MON.x} y={MON.y - 110 * kMon * 0.5} r={120} n={9} />
      </V>
    );
  },
};
// ================================================================== planos 9–11: Q4 horóscopo na sala da tia
const PAPEL_X = 700;
const MARCA4: Pt = [790, 880];
const TB4 = { s0: T.Q4 + 0.5, s1: T.Q4 + 0.95, bat: A.pecado4, alvo: MARCA4 };
const cartao4 = (a: number) => <H><CartaoPergunta n={4} a={a} de={T.Q4 + 0.14} sai={TV4 + 0.85} x={1290} /></H>;
/** a leitora do jornal; `papelY` (local) sobe/desce o jornal */
const Leitora: React.FC<{ a: number; papelY: number; expr?: ExprP2; id?: string; maoDelta?: number }> = ({ a, papelY, expr = "calmo", id = "mul4", maoDelta = 0 }) => (
  <g filter="url(#t2)">
    <Ps
      id={id} {...CLIENTE3} x={PAPEL_X} y={Y0} s={1.3} a={a} k={5} expr={expr} vira={0.1}
      maoE={[-158, papelY + 14 + maoDelta]} maoD={[158, papelY + 14 - maoDelta]}
      frente={<g transform={`translate(0 ${papelY})`}><Jornal3 a={a} /></g>}
    />
  </g>
);
const Q4_PLANO9: Plano = {
  de: C.c9, cam: push(1.0, 1.08, 960, 560, 900, 590), hud: cartao4,
  cena: (a) => {
    const kj = mola(a, T.Q4 + 0.05, { damping: 14, stiffness: 160 });
    const papelY = -150 + (1 - kj) * 320;
    return (
      <V>
        <SalaTia a={a} />
        <Leitora a={a} papelY={papelY} />
        <TiaP a={a} maoD={tiaBate(a, TB4)} />
        <Brilhos a={a} pts={[[PAPEL_X - 60, 590, 18], [PAPEL_X + 90, 690, 14], [PAPEL_X + 10, 540, 12]]} />
      </V>
    );
  },
};
const Q4_PLANO10: Plano = {
  de: C.c10, cam: push(1.5, 1.6, 800, 700, 810, 725), hud: cartao4,
  cena: (a) => {
    const baixa = ir(a, A.so, A.so + 0.35, 0, 1);
    const papelY = lerp(-150, -105, baixa);
    return (
      <V>
        <SalaTia a={a} />
        <Leitora a={a} papelY={papelY} expr={a > A.so - 0.1 ? "sorri" : "calmo"} />
        <MarcaPecado a={a} de={A.pecado4} x={MARCA4[0]} y={MARCA4[1]} s={0.6} rot={-9} />
        <Impacto a={a} de={A.pecado4} x={MARCA4[0]} y={MARCA4[1]} r={110} n={9} />
        <TiaP a={a} maoD={tiaBate(a, TB4)} ss={amassa(a, [A.pecado4], 0.05)} />
      </V>
    );
  },
};
const Q4_PLANO11: Plano = {
  de: C.c11,
  cam: (a, de, ate) => camEntre(congela(a, [TV4], 4), de, ate, [1.0, 960, 560], [1.13, 880, 600], eio),
  tremor: (a) => tremor(a, [TV4], 18),
  hud: cartao4,
  cena: (a) => {
    const ac = congela(a, [TV4], 4);
    const dv = a - TV4;
    const ke = mola(a, P4a + 0.03, { damping: 12, stiffness: 190 });
    // chute: sobe PECADO, depois crava NÃO É (erra); no veredito cobre o rosto e as plaquinhas caem
    const sobeE = ir(a, P4a + 0.18, P4a + 0.36, 0, 1) - ir(a, P4a + 0.5, P4a + 0.66, 0, 1);
    const sobeD = ir(a, P4a + 0.5, P4a + 0.68, 0, 1);
    const cobre = ir(a, TV4 + 0.05, TV4 + 0.3, 0, 1);
    const mE: Pt = [lerp(-85, -46, cobre), lerp(-95 - 75 * sobeE, -150, cobre)];
    const mD: Pt = [lerp(85, 46, cobre), lerp(-95 - 75 * sobeD, -150, cobre)];
    const plates = dv < 0.02;
    const oy = 1030 + (1 - ke) * 280;
    const queda = (lado: number, tipo: "PECADO" | "NAO") => {
      if (dv < 0.02 || dv > 0.9) return null;
      const x = 330 + lado * 127 + lado * dv * 90, y = oy - 255 + 0.5 * 2300 * dv * dv;
      return <g key={tipo} transform={`translate(${x} ${y}) rotate(${lado * dv * 260})`}><Plaquinha tipo={tipo} s={1.2} on={tipo === "NAO"} /></g>;
    };
    const tiaTri = ir(a, TV4 + 0.12, TV4 + 0.4, 0, 1);
    const ajeita = ir(a, TV4 + 0.45, TV4 + 0.7, 0, 1) - ir(a, TV4 + 1.15, TV4 + 1.4, 0, 1);
    return (
      <V>
        <SalaTia a={a} />
        <Leitora a={ac} papelY={-105} expr={dv > -0.05 ? "espanto" : "sorri"} />
        <MarcaPecado a={a} de={A.pecado4} x={MARCA4[0]} y={MARCA4[1]} s={0.6} rot={-9} />
        <TiaP
          a={ac} maoD={[lerp(tiaBate(a, TB4)[0], 84, tiaTri), lerp(tiaBate(a, TB4)[1], -300, tiaTri)]}
          maoE={[lerp(-66, -34, ajeita), lerp(-128, -286, ajeita)]} expr={dv > -0.1 ? "sorri" : "firme"} incl={-4 * tiaTri}
        />
        <g filter="url(#t2)">
          <Ov
            id="o3" x={330} y={oy} s={1.5} a={ac} expr={dv > -0.1 ? "medo" : a > P4a + 0.7 ? "firme" : "surpresa"} maoE={mE} maoD={mD}
            objE={plates ? <Plaquinha tipo="PECADO" s={0.85} /> : undefined} objD={plates ? <Plaquinha tipo="NAO" s={0.85} on={a > P4a + 0.78} /> : undefined}
          />
          {queda(-1, "PECADO")}{queda(1, "NAO")}
        </g>
        <CarimboVeredito tipo="PECADO" a={a} de={TV4} x={900} y={500} />
      </V>
    );
  },
};

// ================================================================== plano 12–13: Dt 18:10 — tenda do adivinho, bola de cristal, PROIBIDO
const T_PLACA = A.proibe;
const FeiraFundo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="tarde" id="c3f" />
    <g filter="url(#t2)">
      <Nuvem2 x={300 + a * 4} y={110} s={1} /><Nuvem2 x={1600 - a * 3} y={200} s={0.8} espelha />
      <Morro2 longe cor="#d9c9a8" d="M-40 640 C300 590 640 600 900 640 C1200 590 1600 580 1960 630 L1960 900 L-40 900 Z" />
      <Morro2 cor="#cdb98a" d="M-40 790 C400 740 900 760 1300 770 C1600 760 1800 750 1960 780 L1960 1200 L-40 1200 Z" />
      <Tufos pts={[[120, 900, 1.2], [1500, 1000, 1.2], [1800, 920, 1], [420, 1050, 1.1]]} cor="#8a7a52" />
      <Tenda2 x={780} y={830} s={2.6} cor="#cdb8e6" cor2="#7b5aa6" />
    </g>
    <g filter="url(#t2)">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${470 + i * 150} ${430 + (i % 2) * 4} l5 12 l13 2 l-10 9 l3 13 l-11 -7 l-11 7 l3 -13 l-10 -9 l13 -2 z`} fill="#edbd4f" stroke={L_} strokeWidth={2.6} transform={`rotate(${Math.sin(a * 2 + i) * 8} ${470 + i * 150} ${450})`} />)}
    </g>
  </g>
);
const PLACA_POS: Pt = [1100, 880];
const PlacaCai: React.FC<{ a: number }> = ({ a }) => {
  const d = a - (T_PLACA - 0.3);
  if (d < 0) return null;
  const queda = d < 0.3 ? (d / 0.3) ** 2 : 1;
  const quica = d >= 0.3 ? Math.exp(-(d - 0.3) * 7) * Math.abs(Math.sin((d - 0.3) * 18)) * 30 : 0;
  const y = lerp(-300, PLACA_POS[1], queda) - quica;
  const rot = d < 0.3 ? -22 + 16 * queda : -6 + Math.sin(Math.max(0, d - 0.3) * 16) * 4 * Math.exp(-(d - 0.3) * 6);
  return (
    <g filter="url(#t2)" transform={`translate(${PLACA_POS[0]} ${y}) rotate(${rot}) scale(1.15)`}><PlacaProibido3 /></g>
  );
};
const ET_DT = (a: number) => <H>{ET("DT 18:10", A.deut + 0.1, 1500, 140, 64, -2)}</H>;
const Adivinho: React.FC<{ a: number; bracos: number; tampa?: number; expr?: ExprP2 }> = ({ a, bracos, tampa = 0, expr = "olhos-fechados" }) => (
  <g>
    <g filter="url(#t2)">
      <Ps id="adv" {...ADIV3} x={780} y={905} s={1.35} a={a} k={3} expr={expr} vira={0}
        maoE={[-66 - 16 * bracos, -150 - 40 * bracos + Math.sin(a * 6) * 6 * bracos]} maoD={[66 + 16 * bracos, -150 - 40 * bracos + Math.cos(a * 6) * 6 * bracos]} />
    </g>
    <g filter="url(#t2)">
      <g transform="translate(780 1000) scale(1.2)"><MesaAdiv3 /></g>
      <g transform="translate(780 820) scale(1.1)"><BolaCristal3 a={a} brilho={0.5 + 0.5 * bracos} /></g>
      {tampa > 0 && (
        <g transform={`translate(780 ${820 - 84 * 1.1}) scale(${tampa})`}>
          <path d="M-62 40 C-70 -30 -40 -66 0 -66 C40 -66 70 -30 62 40 C30 52 -30 52 -62 40 Z" fill="#7b5aa6" stroke={L_} strokeWidth={4.5} />
          <path d="M-30 30 C-34 -10 -24 -40 -10 -52 M20 30 C26 -10 20 -40 8 -54" stroke={L_} strokeWidth={3} opacity={0.35} fill="none" />
        </g>
      )}
    </g>
  </g>
);
const Q4_PLANO12: Plano = {
  de: C.c12, cam: push(1.0, 1.1, 900, 570, 860, 620), hud: ET_DT,
  cena: (a) => {
    const susto = ir(a, T_PLACA - 0.02, T_PLACA + 0.12, 0, 1);
    return (
      <V>
        <FeiraFundo a={a} />
        <Adivinho a={a} bracos={ir(a, A.deut, A.deut + 0.3, 0, 0.8)} expr={a > T_PLACA - 0.05 ? "espanto" : "olhos-fechados"} />
        <g filter="url(#t2)">
          <Ps id="cli" {...CLIENTE3} x={lerp(330, 220, susto)} y={Y0} s={1.3} a={a} k={5} vira={lerp(0.5, -0.1, susto)} expr={susto > 0.2 ? "espanto" : "sorri"}
            maoE={[-66, -128]} maoD={[lerp(94, 70, susto), lerp(-175, -128, susto)]} objD={<circle r={13} fill="#e3b150" stroke={L_} strokeWidth={3.4} cx={14} cy={-6} />} />
        </g>
        <PlacaCai a={a} />
        <Poeira a={a} de={T_PLACA} x={PLACA_POS[0]} y={PLACA_POS[1] + 100} s={1.2} />
      </V>
    );
  },
};
const Q4_PLANO13: Plano = {
  de: C.c13, cam: push(1.55, 1.7, 820, 700, 800, 715), hud: ET_DT,
  cena: (a) => {
    const [cx, cy] = arco(a, A.agoureiro - 0.1, A.agoureiro + 0.5, [1950, 120], [1000, 818], 130, (u) => 1 - (1 - u) * (1 - u));
    const pousou = a > A.agoureiro + 0.5;
    const tampa = mola(a, A.agoureiro + 0.9, { damping: 13, stiffness: 190 });
    return (
      <V>
        <FeiraFundo a={a} />
        <Adivinho a={a} bracos={a < A.agoureiro + 0.5 ? ir(a, A.adivinho - 0.1, A.adivinho + 0.25, 0, 1) : 0.1} tampa={a > A.agoureiro + 0.9 ? Math.min(1, tampa) : 0} expr={a > A.agoureiro + 0.45 || a < A.adivinho - 0.1 ? "espanto" : "olhos-fechados"} />
        <g filter="url(#t2)">
          <Ps id="cli" {...CLIENTE3} x={220} y={Y0} s={1.3} a={a} k={5} vira={-0.1} expr="espanto" maoE={[-66, -128]} maoD={[70, -128]} />
        </g>
        <g filter="url(#t2)" transform={`translate(${PLACA_POS[0]} ${PLACA_POS[1]}) rotate(-6) scale(1.15)`}><PlacaProibido3 /></g>
        {a >= A.agoureiro - 0.1 && (
          <g filter="url(#t2)" transform={`translate(${pousou ? 1000 : cx} ${pousou ? 818 + Math.abs(Math.sin(a * 5)) * -3 : cy}) rotate(${pousou ? 0 : -8}) scale(1.35)`}>
            <Corvo3 asa={pousou ? 0 : 28 * Math.sin(a * 30)} />
          </g>
        )}
      </V>
    );
  },
};

// ================================================================== planos 14–15: Is 47:13 — astrólogos, Isaías ri, estrelas riem "HA HA"
const ET_IS = (a: number) => <H>{ET("IS 47:13", A.isaias + 0.05, 1500, 140, 64, -2)}</H>;
const Astros: React.FC<{ a: number; surpresos?: number }> = ({ a, surpresos = 0 }) => {
  const lun = [-58, -50, -62];
  return (
    <g>
      <Ceu2 tipo="noite" id="c3n" />
      <Estrelas2 n={80} seed={5} y1={560} />
      <Lua2 x={1560} y={190} r={62} />
      <g filter="url(#t2)">
        <Morro2 longe cor="#3b4676" d="M-40 760 C300 700 700 720 1000 760 C1300 710 1700 700 1960 750 L1960 1000 L-40 1000 Z" />
        <Morro2 cor="#2f3a63" d="M-40 880 C400 840 900 860 1300 870 C1600 860 1800 850 1960 880 L1960 1200 L-40 1200 Z" />
      </g>
      {[0, 1, 2].map((i) => {
        const x = 330 + i * 330, ang = lun[i] + Math.sin(a * 0.9 + i * 2) * 5 + surpresos * 38;
        return (
          <g key={i}>
            <g filter="url(#t2)"><g transform={`translate(${x + 120} ${900 - 190})`}><Luneta3 ang={ang} /></g></g>
            <g filter="url(#t2)">
              <Ps id={`as${i}`} {...ASTRO3(i)} x={x} y={1000} s={1.15} a={a} k={i + 2} expr={surpresos > 0.5 ? "espanto" : "calmo"} incl={surpresos > 0.5 ? 0 : -9} vira={0.4}
                maoE={[-60, -150]} maoD={[100, -190 + Math.sin(a * 0.9 + i * 2) * 8]} />
            </g>
          </g>
        );
      })}
      <g filter="url(#t2)">
        <Ps id="isa" {...PROFETA2} x={1560} y={1020} s={1.3} a={a} k={6} expr="fala" boca={0.3 + 0.7 * Math.abs(Math.sin(a * 11))} vira={-0.3}
          maoE={[-26, -250]} maoD={[66, -128]} ss={[1 + 0.02 * Math.sin(a * 11), 1 - 0.02 * Math.sin(a * 11)]} />
      </g>
    </g>
  );
};
const Q4_PLANO14: Plano = {
  de: C.c14, cam: push(1.15, 1.05, 880, 700, 940, 640), hud: ET_IS,
  cena: (a) => (
    <V>
      <Astros a={a} />
      <Brilhos a={a} pts={[[520, 330, 22], [900, 240, 18], [1220, 380, 20]]} />
    </V>
  ),
};
const T_HAHA = A.pra + 0.03;
const Q4_PLANO15: Plano = {
  de: C.c15, cam: push(1.0, 1.08, 960, 540, 960, 560), hud: ET_IS,
  cena: (a) => (
    <V>
      <Astros a={a} surpresos={ir(a, T_HAHA + 0.35, T_HAHA + 0.7, 0, 1)} />
      <EstrelasHaHa3 a={a} t0={T_HAHA} t1={T_HAHA + 0.45} />
    </V>
  ),
};

// ================================================================== plano 16: "Teu futuro não tá no signo" — signos caem como papel; a Bíblia recebe a luz
const CARTAS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({ i, x: 190 + ((i * 193) % 1560), dt: (i % 5) * 0.16 + (i > 4 ? 0.35 : 0), v: 430 + (i % 4) * 70, f: i * 1.3 }));
const Q4_PLANO16: Plano = {
  de: C.c16, cam: push(1.0, 1.1, 960, 560, 960, 620),
  cena: (a) => {
    const dia = ir(a, A.signo - 0.2, A.signo + 0.8, 0, 1);
    const bk = mola(a, A.signo, { damping: 11, stiffness: 150 });
    const luz = ir(a, A.signo - 0.05, A.signo + 0.5, 0, 1);
    return (
      <V>
        <Ceu2 tipo="noite" id="c3s" />
        <g opacity={dia}><Ceu2 tipo="aurora" id="c3s2" /></g>
        <g opacity={1 - dia}><Estrelas2 n={70} seed={5} y1={560} /></g>
        <g filter="url(#t2)">
          <Morro2 longe cor={dia > 0.5 ? "#cdd6bb" : "#3b4676"} d="M-40 760 C300 700 700 720 1000 760 C1300 710 1700 700 1960 750 L1960 1000 L-40 1000 Z" />
          <Morro2 cor={dia > 0.5 ? "#b8cf8e" : "#2f3a63"} d="M-40 880 C400 840 900 860 1300 870 C1600 860 1800 850 1960 880 L1960 1200 L-40 1200 Z" />
        </g>
        <LuzBiblia3 a={a} k={luz} x={960} y={720} />
        <g filter="url(#t2)">
          <g transform={`translate(960 ${760 + (1 - Math.min(1, bk)) * 80}) scale(${Math.min(1.08, bk) * 0.95})`} opacity={Math.min(1, bk * 2)}><BibliaGrande3 a={a} /></g>
        </g>
        <Brilhos a={a} pts={[[780, 560, 20], [1160, 590, 24], [960, 470, 18]]} />
        <g filter="url(#t2)">
          <Ov
            id="o3" x={340} y={1030} s={1.5} a={a} expr={dia > 0.3 ? "feliz" : "surpresa"} olho={dia > 0.3 ? [0, 0] : [10, -40]}
            maoE={[-85, -95]} maoD={[lerp(85, 98, dia), lerp(-95, -230, dia)]}
          />
        </g>
        <TiaP a={a} x={1560} id="tia16" expr={dia > 0.3 ? "sorri" : "espanto"} vira={0.25} maoD={[lerp(86, 66, dia), lerp(-310, -100, ir(a, A.signo, A.signo + 0.6, 0, 1))]} />
        {CARTAS.map((c) => <CartaSigno3 key={c.i} d={a - (A.teu - 0.02 + c.dt)} i={c.i} x={c.x} y0={-110} v={c.v} fase={c.f} />)}
      </V>
    );
  },
};

// ================================================================== exports
export const PLANOS_3: Plano[] = [
  Q3_PLANO1, Q3_PLANO2, Q3_PLANO3, Q3_PLANO4, Q3_PLANO5, Q3_PLANO6, Q3_PLANO7, Q3_PLANO8,
  Q4_PLANO9, Q4_PLANO10, Q4_PLANO11, Q4_PLANO12, Q4_PLANO13, Q4_PLANO14, Q4_PLANO15, Q4_PLANO16,
];

export const APOIO_3: Ap[] = [
  { t: INI, txt: "PERGUNTA *TRÊS*" },
  { t: A.ficar - 0.1, txt: "FICAR COM *RAIVA*" },
  { t: TV3 - 0.1, txt: "NÃO É *PECADO*" },
  { t: A.jesus - 0.1, txt: "JESUS VIROU AS *MESAS*" },
  { t: A.efesios - 0.1, txt: "*EFÉSIOS 4:26*" },
  { t: A.irai - 0.1, txt: "IRAI-VOS, E NÃO *PEQUEIS*" },
  { t: A.a - 0.1, txt: "A RAIVA NÃO É *PECADO*" },
  { t: A.dormir - 0.1, txt: "DORMIR COM ELA: *PECADO*" },
  { t: T.Q4 - 0.1, txt: "PERGUNTA *QUATRO*" },
  { t: A.ler - 0.1, txt: "LER O *HORÓSCOPO*" },
  { t: A.so - 0.1, txt: "SÓ POR *CURIOSIDADE*" },
  { t: TV4 - 0.1, txt: "É *PECADO*" },
  { t: A.deut - 0.1, txt: "*DEUTERONÔMIO 18:10*" },
  { t: A.consultar - 0.1, txt: "NADA DE *ADIVINHO*" },
  { t: A.isaias - 0.1, txt: "ISAÍAS *ZOMBA* DAS ESTRELAS" },
  { t: A.teu - 0.1, txt: "TEU FUTURO NÃO TÁ NO *SIGNO*" },
];

export const SFX_3: { t: number; sfx: string; forca?: number }[] = [
  { t: T.Q3 + 0.04, sfx: "pop", forca: 0.4 },
  { t: A.ficar, sfx: "vapor_raiva", forca: 0.45 },
  { t: A.pecado, sfx: "carimbo", forca: 0.5 },
  { t: P3a + 0.2, sfx: "pop", forca: 0.3 },
  { t: TV3, sfx: "carimbo_forte", forca: 1 },
  { t: TV3 + 0.12, sfx: "risco", forca: 0.5 },
  { t: TV3 + 0.25, sfx: "ding", forca: 0.4 },
  { t: A.virou, sfx: "slam", forca: 0.6 },
  { t: A.virou + 0.05, sfx: "moedas", forca: 0.5 },
  { t: A.mesas, sfx: "slam", forca: 0.5 },
  { t: A.mesas + 0.05, sfx: "moedas", forca: 0.4 },
  { t: A.templo, sfx: "asas", forca: 0.4 },
  { t: A.efesios + 0.12, sfx: "rolo_papel", forca: 0.45 },
  { t: A.irai, sfx: "vapor_raiva", forca: 0.35 },
  { t: A.raiva2, sfx: "pop", forca: 0.4 },
  { t: A.pecado2, sfx: "ding", forca: 0.4 },
  { t: A.dormir + 0.05, sfx: "ronco", forca: 0.3 },
  { t: A.ela, sfx: "tic_tac", forca: 0.25 },
  { t: BATE_MON - 0.25, sfx: "whoosh", forca: 0.4 },
  { t: BATE_MON, sfx: "carimbo", forca: 0.5 },
  { t: T.Q4 + 0.14, sfx: "pop", forca: 0.4 },
  { t: A.ler, sfx: "tilintar", forca: 0.3 },
  { t: A.pecado4, sfx: "carimbo", forca: 0.5 },
  { t: P4a + 0.18, sfx: "pop", forca: 0.3 },
  { t: TV4, sfx: "carimbo_forte", forca: 1 },
  { t: TV4 + 0.3, sfx: "risadinha", forca: 0.35 },
  { t: T_PLACA - 0.3, sfx: "whoosh", forca: 0.4 },
  { t: T_PLACA, sfx: "slam", forca: 0.5 },
  { t: A.adivinho, sfx: "luz", forca: 0.3 },
  { t: A.agoureiro, sfx: "asas", forca: 0.35 },
  { t: A.zomba, sfx: "risadinha", forca: 0.4 },
  { t: T_HAHA, sfx: "tilintar", forca: 0.5 },
  { t: T_HAHA + 0.5, sfx: "risadinha", forca: 0.5 },
  { t: A.teu, sfx: "papel_arranca", forca: 0.4 },
  { t: A.signo, sfx: "luz", forca: 0.6 },
  { t: A.signo + 0.05, sfx: "coral_brilho", forca: 0.4 },
];
