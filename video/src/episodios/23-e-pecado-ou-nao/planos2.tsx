// Planos do ep. 23 — PARTE 2 (INICIO_PARTE[2] = Q1−0,12 → INICIO_PARTE[3] = Q3−0,12): Q1 cerveja (DEPENDE) e Q2 palavrão (PECADO).
//   Q1  caneca na mesinha, a tia carimba ("pecado?") · palpite: a ovelha hesita entre as duas plaquinhas
//   R1  a marca escorrega do copo · CANÁ (talhas, água vira vinho, festa) · bêbado cambaleando (EF 5:18) · carimbo DEPENDE (tia confusa)
//       · piada: copo gigante leva o homem na coleira → inverte (o homem segura o copo)
//   Q2  martelo + dedo enfaixado + balão #@!%, a tia carimba · palpite: ovelha acerta (PECADO)
//   R2  martelada no casco (congela no "aquele...") · carimbo É PECADO (tia ajeita os óculos) · EF 4:29: boca com zíper
//       · "Nem a do martelo": o martelo leva mini marca; a ovelha esconde atrás das costas.
// Todos os instantes vêm das palavras da narração (w/wf).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { acao, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import type { ExprP2 } from "../../estilo/v2/pessoa2";
import { PELE } from "../../estilo/v2/pessoa2";
import type { Expr2 } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { boca, DT1, ET, H, INICIO_PARTE, Ov, Plano, Ps, push, T, T_VER, w, wf } from "./comum";
import { CartaoPergunta, CarimboVeredito, MarcaPecado, Plaquinha, SalaTia, Tia } from "./quiz";
import { BalaoXingo, BocaZip, Caixote, Caneca, c01, CascoInchado, Coleira, CopoGigante, DedoEnfaixado, Estrelinhas, Garrafa, lerp, Martelo, Selo } from "./elenco2_objetos";
import { CanaCena, RuaFundo } from "./elenco2_cana";

type Pt = [number, number];
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
const entra = (a: number, t: number) => mola(a, t, { damping: 11, stiffness: 210 });

// ================================================================================================ âncoras
const TV2 = T_VER[2]; // "É." (46,28 s) — corrigido em comum.tsx pelo diretor
const Z = {
  q1: T.Q1, pecado1: w("Q1", "pecado?"), r1: T.R1,
  beber: w("R1", "Beber,"), biblia: w("R1", "Bíblia"), proibe: w("R1", "proíbe."),
  primeiro: w("R1", "primeiro"), jesus: w("R1", "Jesus"), vinho: w("R1", "vinho,"), festa: w("R1", "festa"),
  ficar: w("R1", "Ficar"), bebado: w("R1", "bêbado,"), efesios: w("R1", "Efésios"), dezoito: w("R1", "dezoito."),
  depende: T_VER[1], manda: w("R1", "manda:"), voce: w("R1", "você,"), copo: w("R1", "copo."),
  q2: T.Q2, pecado2: w("Q2", "pecado?"), r2: T.R2,
  martelo: w("R2", "Martelo"), dedo: w("R2", "dedo,"), escapa: w("R2", "escapa"), aquele: w("R2", "aquele..."), fimAquele: wf("R2", "aquele..."),
  e: TV2, ef2: w("R2", "Efésios"), nove: w("R2", "nove:"), nenhuma: w("R2", "nenhuma"), torpe: w("R2", "torpe"), boca: w("R2", "boca."),
  nem: w("R2", "Nem"), omartelo: w("R2", "martelo.", 2),
};
const INI = INICIO_PARTE[2], FIM = INICIO_PARTE[3];
const Q1_PALP = 25.0, Q2_PALP = (42.27 + DT1); // começo do palpite (HUD "E AÍ?")

// ================================================================================================ personagens fixos da sala
const TX = 1010, TY = 1010, TS = 1.5; // a tia (espelhada: olha pra esquerda, a mão do carimbo fica do lado da mesinha)
/** posição da mão da tia p/ a base do carimbo tocar o ponto (wx,wy) do mundo */
const tiaLocal = (wx: number, wy: number): Pt => [(TX - wx) / TS - 6, (wy - TY) / TS - 30];
const TIA_ALTA: Pt = [112, -452];
const TIA_REPOUSO: Pt = [74, -150];

/** a tia levanta e BATE o carimbo em `alvo` (mundo) em tHit; solta (volta ao repouso) a partir de tSolta */
const maoGolpe = (a: number, tHit: number, alvo: Pt, tSolta: number, alta: Pt = TIA_ALTA): Pt => {
  const al = tiaLocal(alvo[0], alvo[1]);
  const k = acao(a, tHit, 0, 1, { prep: 0.34, dur: 0.09, recuo: 0.14, sobra: 0, assenta: 0.1 });
  const kk = a < tHit + 0.12 ? k : 1;
  const bal: Pt = [5 * Math.sin(a * 3.1), 6 * Math.sin(a * 2.3)];
  const x0 = lerp(alta[0] + bal[0], al[0], kk), y0 = lerp(alta[1] + bal[1], al[1], kk);
  const r = ir(a, tSolta, tSolta + 0.45, 0, 1, Easing.inOut(Easing.cubic));
  return [lerp(x0, TIA_REPOUSO[0], r), lerp(y0, TIA_REPOUSO[1], r)];
};
type TiaO = { maoD?: Pt; maoE?: Pt; expr?: ExprP2; rot?: number; olho?: Pt; carimbo?: boolean; x?: number; carimboRot?: number };
const TiaQ = (a: number, o: TiaO = {}) => (
  <G>
    <Tia id="tia2" a={a} x={o.x ?? TX} y={TY} s={TS} esp expr={o.expr ?? "firme"} maoD={o.maoD ?? TIA_REPOUSO} maoE={o.maoE ?? [-66, -128]} rot={o.rot ?? 0}
      ss={[1, 1 + 0.012 * Math.sin(a * 2.4)]} olho={o.olho ?? [20, 0]} carimbo={o.carimbo ?? true} carimboRot={o.carimboRot ?? 0} />
  </G>
);
type OvO = { x?: number; expr?: Expr2; maoE?: Pt; maoD?: Pt; objE?: React.ReactNode; objD?: React.ReactNode; olho?: Pt; rot?: number; pulo?: number; incl?: number; orelha?: number; reacao?: boolean; s?: number; y?: number; esp?: boolean };
const OvQ = (a: number, o: OvO = {}) => (
  <G>
    <Ov id="ov23" a={a} k={1} x={o.x ?? 340} y={o.y ?? 1010} s={o.s ?? 1.5} esp={o.esp} expr={o.expr ?? "feliz"} maoE={o.maoE} maoD={o.maoD} objE={o.objE} objD={o.objD} olho={o.olho ?? [26, -4]}
      rot={o.rot} pulo={o.pulo} incl={o.incl} orelha={o.orelha} reacao={o.reacao} ss={[1, 1 + 0.014 * Math.sin(a * 2.7 + 1)]} />
  </G>
);
const PQ_E = (on: boolean) => <Plaquinha tipo="PECADO" on={on} rot={-6} />;
const PQ_D = (on: boolean) => <Plaquinha tipo="NAO" on={on} rot={6} />;
const Interrog: React.FC<{ a: number; x: number; y: number; s?: number; t0?: number }> = ({ a, x, y, s = 1, t0 = 0 }) => {
  const k = mola(a, t0, { damping: 9, stiffness: 240 });
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + Math.sin(a * 4) * 6}) rotate(${Math.sin(a * 3) * 8}) scale(${s * k})`} filter="url(#t2)">
      <text fontFamily={FONTE.titulo} fontSize={130} fill={COR.verm} stroke={COR.tinta} strokeWidth={5} paintOrder="stroke" textAnchor="middle">?</text>
    </g>
  );
};

// mesinha da sala: tampo em y≈660, centro x≈720
const MESA: Pt = [718, 660];
const CANECA_Y = MESA[1] - 4;

// ================================================================================================ Q1 — cerveja
const cartaoQ1 = (a: number) => <CartaoPergunta n={1} a={a} de={T.Q1} sai={T.R1 + 0.05} x={1370} s={0.8} />;
const hudQ1 = (a: number) => <H>{cartaoQ1(a)}</H>;
const cenaQ1 = (a: number) => {
  const k = entra(a, T.Q1 + 0.05);
  const hit = Z.pecado1;
  const golpe = a >= hit - 0.05 && a < hit + 0.2;
  return (
    <V>
      <SalaTia a={a} />
      <g transform={`translate(0 ${(1 - k) * -340})`}><Caneca a={a} x={MESA[0]} y={CANECA_Y} s={1.2} espuma={0.7 + 0.3 * k} derrama={a > hit ? 0.3 : 0} /></g>
      {OvQ(a, { expr: a > hit ? "surpresa" : "feliz", maoE: [-70, -62], maoD: [70, -62], olho: [26, -2] })}
      {TiaQ(a, { maoD: maoGolpe(a, hit, [MESA[0] + 6, 596], Z.r1 + 99), expr: a > hit - 0.2 ? "sorri" : "firme" })}
      <MarcaPecado a={a} de={hit} x={MESA[0] + 4} y={560} s={0.52} rot={-9} />
      {golpe && <QuadroImpacto a={a} t={hit} x={MESA[0]} y={600} r={110} />}
    </V>
  );
};

// palpite: a ovelha hesita entre as duas plaquinhas
const cenaPalpiteQ1 = (a: number) => {
  const t0 = Q1_PALP;
  const alt = Math.floor((a - t0 - 0.1) / 0.42) % 2;
  const sobe = ir(a, t0 + 0.05, t0 + 0.35, 0, 1, Easing.out(Easing.cubic));
  const dE = -90 + (-96 * sobe) * 1, dD = -90 + (-96 * sobe) * 1;
  return (
    <V>
      <SalaTia a={a} />
      <Caneca a={a} x={MESA[0]} y={CANECA_Y} s={1.2} espuma={1} derrama={0.3} />
      <MarcaPecado a={a} de={Z.pecado1} x={MESA[0] + 4} y={560} s={0.52} rot={-9} />
      {OvQ(a, {
        expr: "surpresa", maoE: [-62, dE - 14 - (alt === 0 ? 14 : 0)], maoD: [62, dD - 14 - (alt === 1 ? 14 : 0)], objE: PQ_E(alt === 0), objD: PQ_D(alt === 1),
        incl: 7 * Math.sin(a * 3.3), olho: [alt === 0 ? -20 : 20, -16],
      })}
      {TiaQ(a, { maoD: [lerp(80, 70, 0.5) + 4 * Math.sin(a * 2), -170 + 5 * Math.sin(a * 3)], expr: "firme", maoE: [-66 + 6 * Math.sin(a * 2.2), -120] })}
    </V>
  );
};

// ================================================================================================ R1a — a marca escorrega do copo
const cenaR1a = (a: number) => {
  const cai = ir(a, 26.38, 27.4, 0, 1, Easing.in(Easing.quad));
  const pulo = a > Z.proibe - 0.05 ? Math.abs(Math.sin((a - Z.proibe + 0.05) * 7)) * 22 * Math.exp(-(a - Z.proibe) * 1.4) : 0;
  const pega = ir(a, 26.3, 26.9, 0, 1);
  return (
    <V>
      <SalaTia a={a} />
      <Caneca a={a} x={MESA[0]} y={CANECA_Y} s={1.2} espuma={1} derrama={0.3 + 0.2 * Math.sin(a * 3)} />
      <g transform={`translate(${cai * 90} 0)`}><MarcaPecado a={a} de={Z.pecado1} x={MESA[0] + 4} y={560 + cai * 30} s={0.52} rot={-9 + cai * 20} cai={cai} /></g>
      {OvQ(a, { expr: a < 26.9 ? "surpresa" : "ri", maoE: [-76, -230 + 30 * (1 - pega)], maoD: [76, -230 + 30 * (1 - pega)], pulo, olho: [30, -6], incl: -5 * pega })}
      {TiaQ(a, {
        maoD: [lerp(TIA_REPOUSO[0], 90, pega), lerp(TIA_REPOUSO[1], -80, pega)], expr: a > 26.2 ? "espanto" : "firme", carimboRot: 20 * pega,
        maoE: [-66, -128 - 6 * pega], olho: [lerp(20, 30, pega), 6 * pega],
      })}
      <Interrog a={a} x={TX - 10} y={TY - 640} s={0.7} t0={26.7} />
    </V>
  );
};

// ================================================================================================ R1 — Caná (2 ângulos da mesma festa)
const cenaCana = (a: number) => (
  <V>
    <CanaCena a={a} tVinho={Z.vinho} tJesus={Z.jesus} tFesta={Z.festa} />
  </V>
);

// ================================================================================================ R1 — o bêbado (EF 5:18)
const bebX = (a: number) => 520 + (a - 32.7) * 150 + 26 * Math.sin(a * 2.7);
const cenaBebado = (a: number) => {
  const x = bebX(a);
  const sw = 13 * Math.sin(a * 3.1) + 4 * Math.sin(a * 7);
  const red = ir(a, Z.bebado - 0.1, Z.bebado + 0.5, 0, 1);
  const bx = 1; // escala do personagem
  const hic = a > 35.0 && a < 35.9 ? ir(a, 35.0, 35.25, 0, 1) * ir(a, 35.65, 35.9, 1, 0) : 0;
  const caiMao = Math.sin(a * 3.1 + 1) * 24;
  return (
    <V>
      <RuaFundo a={a} />
      <G>
        <Ps id="bebado" a={a} k={5} x={x} y={1010} s={1.55 * bx} rot={sw} tunica="#9d7a5a" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" barba="curta" pele={PELE.media}
          expr={red > 0.5 ? "olhos-fechados" : "calmo"} maoD={[78, -150 + caiMao]} maoE={[-70, -118 - caiMao * 0.5]} objD={<g transform={`translate(4 6)`}><Garrafa rot={-30 + 25 * Math.sin(a * 3.1)} nivel={0.55 - 0.1 * red} s={1.1} /></g>}
          frente={
            <g opacity={red * 0.55}>
              <path d="M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z" fill="#d1403a" />
              <circle cx={0} cy={-286} r={9} fill="#b4452f" />
            </g>
          } />
      </G>
      {red > 0.2 && <Estrelinhas a={a} x={x + sw * 4} y={1010 - 345 * 1.55 - 20} rx={86} ry={20} n={4} r={17} />}
      {hic > 0.01 && (
        <g transform={`translate(${x + 130} ${1010 - 600 - 20 * hic}) rotate(8) scale(${hic})`} filter="url(#t2)">
          <path d="M-70 -40 L70 -44 L74 30 L-14 32 L-40 60 L-34 32 L-72 34 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
          <text y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={COR.verm}>HIC!</text>
        </g>
      )}
    </V>
  );
};
const hudEF = (a: number, texto: string, t: number, x: number, y: number) => <H>{ET(texto, t, x, y, 66, -3, COR.verm)}</H>;

// ================================================================================================ R1 — veredito DEPENDE
const aL1 = (a: number) => congela(a, [T_VER[1]], 4);
const cenaVer1 = (a: number) => {
  const al = aL1(a);
  const coca = Math.sin(al * 11) * 10;
  return (
    <V>
      <SalaTia a={al} />
      <Caneca a={al} x={MESA[0]} y={CANECA_Y} s={1.2} espuma={1} derrama={0.2} />
      {OvQ(al, { expr: al < T_VER[1] + 0.9 ? "surpresa" : "ri", maoE: [-70, -120], maoD: [70, -120], objE: PQ_E(false), objD: PQ_D(false), incl: 6 * Math.sin(al * 3), olho: [30, -8], reacao: true })}
      {TiaQ(al, {
        expr: "espanto", maoD: [96 + 4 * Math.sin(al * 2.5), -330 + 5 * Math.sin(al * 2.1)], maoE: [-30 + coca * 0.5, -352 + Math.abs(coca) * 0.6], carimboRot: 24 * Math.sin(al * 2),
        olho: [8, -4], rot: 2 * Math.sin(al * 2.4),
      })}
      <Interrog a={al} x={TX + 130} y={TY - 560} s={0.9} t0={T_VER[1] + 0.25} />
      <CarimboVeredito tipo="DEPENDE" a={a} de={T_VER[1]} x={900} y={380} s={0.95} />
      <QuadroImpacto a={a} t={T_VER[1]} x={900} y={380} r={260} />
    </V>
  );
};

// ================================================================================================ R1 — piada: "você, ou o copo"
const cenaPiadaCopo = (a: number) => {
  const tI = Z.copo - 0.02;
  const ki = ir(a, tI, tI + 0.5, 0, 1, Easing.inOut(Easing.cubic));
  const dr = ir(a, Z.manda - 0.6, tI, 0, 1) * 60; // o par anda pra esquerda
  const cupX0 = 580 - dr, manX0 = 1330 - dr;
  const manX = lerp(manX0, 1000, ki), manS = lerp(1.4, 1.65, ki);
  // pescoço do homem (mundo)
  const nx = manX, ny = 1010 - 246 * manS;
  // mão do copo: o braço direito aponta pro homem
  const cupS = lerp(3.0, 0.62, ki);
  const mao: Pt = [manX + 70 * manS, 1010 - 150 * manS]; // mão direita do homem (screen: x+) — onde ele segura o copo no fim
  const [ax, ay] = arco(a, tI, tI + 0.5, [cupX0, 1010], [mao[0] + 6, mao[1] + 4], 160, Easing.inOut(Easing.cubic));
  const passo = 1 - ki;
  const leashA: Pt = [cupX0 + 130 * 3.0, 1010 - 95 * 3.0];
  const puxa = 1 - ki;
  return (
    <V>
      <SalaTia a={a} />
      {OvQ(a, { x: 150, s: 1.2, expr: "ri", maoE: [-70, -110], maoD: [70, -110 - 10 * Math.sin(a * 6)], olho: [34, -6], incl: -8 })}
      {/* coleira (fio) */}
      {ki < 0.4 && (
        <path d={`M${leashA[0]} ${leashA[1]} Q${(leashA[0] + nx) / 2} ${Math.max(leashA[1], ny) + 70 * (1 - puxa)} ${nx} ${ny + 14}`} stroke="#b4452f" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - ki * 2.5} />
      )}
      <G>
        <Ps id="homem" a={a} k={5} x={manX + (1 - ki) * 6 * Math.sin(a * 9)} y={1010} s={manS} rot={lerp(-9 - 3 * Math.sin(a * 7), 0, ki)} tunica="#9d7a5a" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" barba="curta" pele={PELE.media}
          expr={ki > 0.6 ? "sorri" : "triste"} maoE={[-78 + 30 * puxa, -250 + 40 * ki]} maoD={ki > 0.5 ? [70, -150] : [74, -120]} olho={[ki > 0.5 ? 0 : -26, 0]}
          frente={ki < 0.5 ? <Coleira /> : undefined} />
      </G>
      {ki < 0.02 ? (
        <CopoGigante a={a} x={cupX0} y={1010} s={cupS} passo={passo} bracoD={[130, -95]} bracoE={[-80, -100]} rot={-2 * Math.sin(a * 7)} />
      ) : (
        <g>
          <CopoGigante a={a} x={ax} y={ay} s={cupS} passo={ki < 1 ? 0.3 : 0} bracoD={[lerp(130, 60, ki), -95]} bracoE={[lerp(-80, -60, ki), -100]} expr={ki > 0.5 ? "feliz" : "sapeca"} rot={0} />
        </g>
      )}
      {/* o "copo" normal na mão fica minúsculo: brilho de vitória */}
      {ki > 0.9 && <Brilhos a={a} pts={[[manX + 140, 1010 - 480, 24], [manX - 140, 1010 - 430, 20], [manX + 30, 1010 - 640, 22]]} />}
    </V>
  );
};

// ================================================================================================ Q2 — palavrão
const cartaoQ2 = (a: number) => <CartaoPergunta n={2} a={a} de={T.Q2} sai={T.R2 + 0.05} x={1480} s={0.9} />;
const hudQ2 = (a: number) => <H>{cartaoQ2(a)}</H>;
const BAL: Pt = [730, 470];
const MARTELO_MESA: Pt = [600, 650];
const DEDO_MESA: Pt = [830, 660];
/** objetos do Q2 sobre a mesinha */
const ObjsQ2 = (a: number, opts: { martelo?: boolean; marca?: boolean } = {}) => {
  const k = entra(a, T.Q2 + 0.05);
  const kb = entra(a, T.Q2 + 0.25);
  return (
    <g>
      {opts.martelo !== false && (
        <g transform={`translate(${MARTELO_MESA[0]} ${MARTELO_MESA[1] - (1 - k) * 300}) scale(${k})`}>
          <Martelo rot={78} s={0.9} />
        </g>
      )}
      <g transform={`translate(0 ${(1 - k) * -300})`}><DedoEnfaixado a={a} x={DEDO_MESA[0]} y={DEDO_MESA[1]} s={0.8 * k} treme={0.5} /></g>
      <BalaoXingo a={a} x={BAL[0]} y={BAL[1]} s={0.95 * kb} esp rot={-5 + 3 * Math.sin(a * 3)} tremer={1.2} />
    </g>
  );
};
const cenaQ2 = (a: number) => {
  const hit = Z.pecado2;
  const golpe = a >= hit - 0.05 && a < hit + 0.2;
  return (
    <V>
      <SalaTia a={a} />
      {ObjsQ2(a)}
      <MarcaPecado a={a} de={hit} x={BAL[0] + 6} y={BAL[1] + 8} s={0.5} rot={-9} />
      {golpe && <QuadroImpacto a={a} t={hit} x={BAL[0]} y={BAL[1]} r={110} />}
      {OvQ(a, { expr: a > hit ? "surpresa" : "feliz", maoE: [-70, -62], maoD: [70, -62], olho: [30, -14] })}
      {TiaQ(a, { maoD: maoGolpe(a, hit, [BAL[0] + 40, BAL[1] + 70], Z.r2 + 99), expr: a > hit - 0.2 ? "sorri" : "firme" })}
    </V>
  );
};
const cenaPalpiteQ2 = (a: number) => {
  const t0 = Q2_PALP;
  const sobe = ir(a, t0 + 0.05, t0 + 0.4, 0, 1, Easing.out(Easing.back(2)));
  return (
    <V>
      <SalaTia a={a} />
      {ObjsQ2(a)}
      <MarcaPecado a={a} de={Z.pecado2} x={BAL[0] + 6} y={BAL[1] + 8} s={0.5} rot={-9} />
      {OvQ(a, {
        expr: "firme", maoE: [-70, -62], maoD: [64, -80 - 130 * sobe], objD: <Plaquinha tipo="PECADO" on s={1} rot={3 * Math.sin(a * 9)} />,
        olho: [28, -8], incl: 5 * sobe + 2 * Math.sin(a * 4),
      })}
      {TiaQ(a, { maoD: [76, -140 + 4 * Math.sin(a * 3)], expr: "firme", olho: [14, 0] })}
    </V>
  );
};

// ================================================================================================ R2 — martelada
const OVX = 690, OVS = 1.7;
const PREGO: Pt = [884, 872]; // onde o prego está (e o casco que o segura)
const Prego: React.FC = () => <g filter="url(#t2)"><path d="M0 0 L0 -40" stroke="#3b2416" strokeWidth={9} strokeLinecap="round" /><path d="M0 0 L0 -40" stroke="#b9c3ca" strokeWidth={4} strokeLinecap="round" /><path d="M-11 -42 L11 -42" stroke="#3b2416" strokeWidth={8} strokeLinecap="round" /></g>;
const cenaMartelada = (a: number) => {
  const hit = Z.dedo;
  const k = acao(a, hit, 0, 1, { prep: 0.55, dur: 0.08, recuo: 0.22, sobra: 0, assenta: 0.1 });
  const kk = a < hit + 0.12 ? k : 1;
  const apos = ir(a, hit + 0.12, hit + 0.5, 0, 1);
  const maoE: Pt = [lerp(lerp(-66, -35, kk), -58, apos), lerp(lerp(-236, -135, kk), -80, apos)];
  const rotM = lerp(lerp(-25, 110, kk), 150, apos);
  const pulo = a > hit ? Math.abs(Math.sin((a - hit) * 9)) * 30 * Math.exp(-(a - hit) * 2.2) : 0;
  const sacode = a > hit ? Math.sin((a - hit) * 38) * 8 * Math.exp(-(a - hit) * 2.5) : 0;
  const maoD: Pt = [lerp(112, 96, apos), lerp(-81, -200, apos) + sacode];
  return (
    <V>
      <SalaTia a={a} />
      <Caixote x={PREGO[0] + 40} y={1010} s={1.0} />
      <g transform={`translate(${PREGO[0] - 4} ${PREGO[1] + 2})`}><Prego /></g>
      {OvQ(a, {
        x: OVX, s: OVS, expr: a < hit - 0.05 ? "firme" : "surpresa", maoE, maoD, olho: [30, 16], pulo, orelha: a > hit ? 1 : 0, reacao: a > hit,
        objE: <g transform="translate(0 6)"><Martelo rot={rotM} s={0.92} /></g>,
      })}
      <QuadroImpacto a={a} t={hit} x={PREGO[0]} y={PREGO[1] - 20} r={140} />
      {a > hit && a < hit + 0.6 && <Estrelinhas a={a} x={OVX} y={1010 - 340 * OVS + 70} rx={90} ry={18} n={3} r={16} vel={7} />}
    </V>
  );
};
const T_CONG0 = (45.62 + DT1), T_CONG1 = (46.1 + DT1); // a tela congela (hit-stop cômico) no "aquele..."
const cenaDedo = (a: number) => {
  const af = a < T_CONG0 ? a : a < T_CONG1 ? T_CONG0 : a - (T_CONG1 - T_CONG0);
  const inch = ir(af, (44.95 + DT1), (45.45 + DT1), 0, 1, Easing.out(Easing.back(1.8)));
  const dor = c01(inch) * (a < T_CONG0 ? 1 : a < T_CONG1 ? 0.45 : 0.7);
  const k = ir(af, (45.0 + DT1), (45.5 + DT1), 0, 0.5);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f1ddb7" />
      {Array.from({ length: 28 }, (_, i) => {
        const ang = (i / 28) * Math.PI * 2, r0 = 330 + (i % 3) * 30, r1 = 1500;
        return <path key={i} d={`M${960 + Math.cos(ang) * r0} ${600 + Math.sin(ang) * r0} L${960 + Math.cos(ang + 0.03) * r1} ${600 + Math.sin(ang + 0.03) * r1}`} stroke="#d9b98c" strokeWidth={10} opacity={0.5} />;
      })}
      <CascoInchado a={a} x={780} y={640} s={1.45} inch={inch} dor={dor} />
      <BalaoXingo a={a} x={1330} y={380} s={1.5 * Math.min(1, 0.4 + inch)} esp={false} txt="#@!%" k={k} rot={-6} tremer={a >= T_CONG0 && a < T_CONG1 ? 3 : 1.6} />
      {inch > 0.2 && <Estrelinhas a={af} x={780} y={300} rx={150} ry={26} n={4} r={22} />}
      {/* gotas de suor */}
      {[[560, 330, 0], [1010, 360, 1]].map(([x, y, i]) => (
        <path key={i} d={`M${x} ${y + ((af * 80 + i * 40) % 90)} q-14 24 0 40 q14 -16 0 -40`} fill="#8ec3df" stroke="#3b2416" strokeWidth={3.4} opacity={inch > 0.3 ? 0.9 : 0} />
      ))}
    </V>
  );
};

// ================================================================================================ R2 — veredito É PECADO
const aL2 = (a: number) => congela(a, [TV2], 4);
const cenaVer2 = (a: number) => {
  const al = aL2(a);
  const t = TV2;
  const comemora = ir(al, t + 0.1, t + 0.4, 0, 1);
  const pulo = al > t ? Math.abs(Math.sin((al - t) * 8)) * 40 * Math.exp(-(al - t) * 1.5) : 0;
  const ajeita = ir(al, t + 0.35, t + 0.65, 0, 1, Easing.out(Easing.cubic));
  return (
    <V>
      <SalaTia a={al} />
      {ObjsQ2(al)}
      <MarcaPecado a={al} de={Z.pecado2} x={BAL[0] + 6} y={BAL[1] + 8} s={0.5} rot={-9} />
      {OvQ(al, { expr: "ri", maoE: [-60, -190 - 40 * comemora], maoD: [64, -210 - 40 * comemora], objD: <Plaquinha tipo="PECADO" on s={1} rot={5 * Math.sin(al * 8)} />, pulo, olho: [30, -6], reacao: true })}
      {TiaQ(al, {
        expr: "sorri", maoD: [lerp(110, 80, comemora), lerp(-300, -110, comemora)], maoE: [lerp(-66, -34, ajeita) + 2 * Math.sin(al * 6) * ajeita, lerp(-128, -292, ajeita)], carimboRot: -6, olho: [10, -2],
        rot: -2 * Math.sin(al * 2),
      })}
      {Array.from({ length: 2 }, (_, i) => <Brilhos key={i} a={al} pts={[[TX - 80 + i * 20, TY - 640, 18 + i * 4]]} />)}
      <CarimboVeredito tipo="PECADO" a={a} de={t} x={950} y={380} s={0.95} />
      <QuadroImpacto a={a} t={t} x={950} y={380} r={260} />
    </V>
  );
};

// ================================================================================================ R2 — EF 4:29: a boca e o zíper
const FundoBoca: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#f1ddb7" />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={120 + (i * 193) % 1800} cy={100 + (i * 331) % 900} r={5 + (i % 3) * 3} fill="#d9b98c" opacity={0.5} />)}
    <ellipse cx={960} cy={580} rx={760} ry={420} fill="#e8cfa0" opacity={0.55} filter="url(#nev2)" />
  </g>
);
const cenaBoca1 = (a: number) => {
  const k = entra(a, Z.ef2 - 0.15);
  const ab = 0.55 + 0.45 * Math.abs(Math.sin(a * 6)) * 0.6;
  const nBal = ir(a, Z.ef2 - 0.1, Z.ef2 + 0.5, 0, 1);
  return (
    <V>
      <FundoBoca a={a} />
      <BocaZip a={a} x={640} y={640} s={1.5 * (0.3 + 0.7 * Math.min(1.1, k))} zip={0} aberta={ab} rot={-4 + 2 * Math.sin(a * 5)} />
      <BalaoXingo a={a} x={1230} y={400} s={1.6 * (0.2 + 0.8 * nBal)} txt="#@!%" k={1} rot={-4 + 2 * Math.sin(a * 4)} tremer={2.2} />
      {/* letrinhas escapando da boca */}
      {[0, 1, 2].map((i) => { const p = ((a * 0.9 + i * 0.33) % 1); return <text key={i} x={820 + p * 280} y={540 - p * 140 - i * 20} fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm} opacity={Math.sin(p * Math.PI)} transform={`rotate(${-20 + i * 14} ${820 + p * 280} ${540 - p * 140})`}>{["#", "@", "%"][i]}</text>; })}
      {OvQ(a, { x: 1620, y: 1070, s: 1.25, expr: "surpresa", maoE: [-62, -150], maoD: [62, -150], olho: [-30, -10], incl: -6 })}
    </V>
  );
};
const cenaBoca2 = (a: number) => {
  const zip = ir(a, Z.nenhuma - 0.02, Z.nenhuma + 0.95, 0, 1, Easing.inOut(Easing.cubic));
  const sec = ir(a, Z.nenhuma + 0.2, Z.nenhuma + 1.0, 0, 1);
  const bx = lerp(1230, 700, sec * sec), by = lerp(400, 640, sec * sec), bs = 1.6 * (1 - 0.8 * sec * sec);
  const mm = a > Z.boca - 0.1 ? 3 * Math.sin((a - Z.boca) * 34) * Math.exp(-(a - Z.boca) * 4) : 0;
  const sel = ir(a, Z.torpe + 0.9, Z.torpe + 1.2, 0, 1);
  return (
    <V>
      <FundoBoca a={a} />
      <BocaZip a={a} x={640} y={640} s={1.5} zip={zip} aberta={0.85 * (1 - zip)} rot={-4 + mm} />
      {sec < 0.98 && <BalaoXingo a={a} x={bx} y={by} s={bs} txt="#@!%" k={1 - sec * 0.4} rot={-4 + sec * 40} tremer={2.2 * (1 - sec)} />}
      {zip > 0.95 && <Selo a={a} de={Z.boca - 0.35} x={1180} y={560} txt="OK" s={1.3} rot={-8} />}
      {OvQ(a, { x: 1560, y: 1070, s: 1.3, expr: zip > 0.9 ? "doce" : "surpresa", maoE: [-62, -150], maoD: [62, -110 + 20 * Math.sin(a * 5)], olho: [-30, -6], incl: -4 })}
      {sel > 0 && <Brilhos a={a} pts={[[420, 450, 22], [900, 760, 24], [1100, 460, 20]]} />}
    </V>
  );
};

// ================================================================================================ R2 — "Nem a do martelo."
const OVX0 = 640;
const cenaNem = (a: number) => {
  const hit = Z.omartelo;
  const esconde = ir(a, hit + 0.5, hit + 0.85, 0, 1, Easing.inOut(Easing.cubic));
  const mao: Pt = [lerp(70, 34, esconde), lerp(-205, -62, esconde)];
  const rotM = lerp(8, 30, esconde);
  return (
    <V>
      <SalaTia a={a} />
      {/* martelo escondido atrás das costas: só a cabeça espia ao lado do corpo */}
      {esconde > 0.9 && (
        <g transform={`translate(${OVX0 + 60} ${1010 - 100})`}><Martelo rot={38} s={0.95} /></g>
      )}
      {OvQ(a, {
        x: OVX0, s: 1.7, expr: esconde > 0.5 ? "surpresa" : "firme", maoE: [-70, -62], maoD: mao, olho: [30, -6],
        objD: esconde > 0.9 ? undefined : <g transform="translate(0 6)"><Martelo rot={rotM} s={0.9} /><MarcaPecado a={a} de={hit} x={0} y={-150} s={0.2} rot={-9} /></g>,
        incl: esconde * 5 * Math.sin(a * 14),
      })}
      {TiaQ(a, { maoD: maoGolpe(a, hit, [OVX0 + 70 * 1.7 + 40, 1010 - 205 * 1.7 - 250], hit + 0.5, [100, -440]), expr: "sorri" })}
      {esconde > 0.8 && <g transform={`translate(${OVX0 - 30} ${1010 - 470})`}><path d={`M0 ${((a * 70) % 60)} q-12 22 0 36 q12 -14 0 -36`} fill="#8ec3df" stroke="#3b2416" strokeWidth={3.4} /></g>}
    </V>
  );
};

// ================================================================================================ PLANOS
const camSala = (z1: number, x1 = 900, y1 = 560) => push(1, z1, 960, 540, x1, y1);
const LISTA: Plano[] = [
  { de: INI, cam: camSala(1.1, 880, 570), cena: cenaQ1, hud: hudQ1 },
  { de: Q1_PALP, cam: push(1.05, 1.22, 700, 640, 600, 700), cena: cenaPalpiteQ1, hud: hudQ1 },
  { de: Z.r1 - 0.0, cam: push(1.15, 1.05, 850, 650, 900, 600), cena: cenaR1a },
  { de: 28.5, cam: push(1.25, 1.4, 1250, 640, 1300, 650), cena: cenaCana },
  { de: 30.45, cam: (a: number) => camEntre(a, 30.45, 32.7, [1.2, 1100, 640], [1.3, 640, 660]), cena: cenaCana },
  { de: 32.7, cam: (a: number) => [1.18, bebX(a), 700], cena: cenaBebado },
  { de: 34.4, cam: (a: number) => [1.5, bebX(a), 610], cena: cenaBebado, hud: (a) => hudEF(a, "EF 5:18", 34.4, 1500, 170) },
  { de: 36.45, cam: push(1.06, 1.14, 900, 600, 900, 560), tremor: (a) => tremor(a, [T_VER[1]], 14, 0.4), cena: cenaVer1 },
  { de: Z.voce - 0.04, cam: camSala(1.06, 960, 620), cena: cenaPiadaCopo },
  { de: Z.q2 - 0.12, cam: camSala(1.1, 860, 600), cena: cenaQ2, hud: hudQ2 },
  { de: Q2_PALP, cam: push(1.05, 1.2, 720, 640, 660, 740), cena: cenaPalpiteQ2, hud: hudQ2 },
  { de: Z.r2 - 0.0, cam: push(1.15, 1.25, 800, 680, 780, 700), cena: cenaMartelada },
  { de: (44.9 + DT1), cam: push(1.0, 1.1, 900, 600, 900, 600), cena: cenaDedo },
  { de: (46.2 + DT1), cam: push(1.08, 1.15, 880, 600, 900, 580), tremor: (a) => tremor(a, [TV2], 14, 0.4), cena: cenaVer2 },
  { de: Z.ef2 - 0.1, cam: push(1.0, 1.12, 960, 560, 940, 560), cena: cenaBoca1, hud: (a) => hudEF(a, "EF 4:29", Z.ef2, 1500, 170) },
  { de: Z.nenhuma - 0.1, cam: push(1.1, 1.0, 940, 560, 960, 540), cena: cenaBoca2, hud: (a) => hudEF(a, "EF 4:29", Z.ef2, 1500, 170) },
  { de: Z.nem - 0.1, cam: push(1.0, 1.1, 900, 600, 880, 620), cena: cenaNem },
];
export const PLANOS_2: Plano[] = LISTA.sort((x, y) => x.de - y.de);
// o primeiro plano começa exatamente em INICIO_PARTE[2]
PLANOS_2[0].de = INI;

// ================================================================================================ APOIO
const ap = (t: number, txt: string): Ap => ({ t: t - 0.1, txt });
export const APOIO_2: Ap[] = [
  ap(w("Q1", "cerveja"), "TOMAR UMA *CERVEJA*?"),
  ap(Z.beber, "BEBER: A BÍBLIA NÃO *PROÍBE*"),
  ap(Z.primeiro, "1º MILAGRE: *VINHO* NA FESTA"),
  ap(Z.ficar, "FICAR *BÊBADO*: É PECADO"),
  ap(Z.depende, "*DEPENDE* DE QUEM MANDA"),
  ap(Z.voce, "VOCÊ... OU O *COPO*"),
  ap(w("Q2", "palavrão"), "*PALAVRÃO*: PECADO?"),
  ap(Z.martelo, "MARTELO NO *DEDO*..."),
  ap(Z.e + 0.3, "PALAVRÃO É *PECADO*"),
  ap(Z.nenhuma, "NENHUMA PALAVRA *TORPE*"),
  ap(Z.nem, "NEM A DO *MARTELO*"),
];

// ================================================================================================ SFX
export const SFX_2: { t: number; sfx: string; forca?: number }[] = [
  { t: T.Q1 + 0.05, sfx: "pop", forca: 0.4 },
  { t: Z.pecado1 - 0.05, sfx: "carimbo", forca: 0.5 },
  { t: Q1_PALP + 0.1, sfx: "tic_tac", forca: 0.3 },
  { t: 26.4, sfx: "escorrega", forca: 0.4 },
  { t: 27.05, sfx: "risadinha", forca: 0.3 },
  { t: 28.9, sfx: "agua_derramar", forca: 0.35 },
  { t: Z.jesus, sfx: "luz", forca: 0.35 },
  { t: Z.vinho, sfx: "coral_brilho", forca: 0.45 },
  { t: Z.festa, sfx: "tilintar", forca: 0.4 },
  { t: Z.bebado, sfx: "boing", forca: 0.3 },
  { t: 35.05, sfx: "pop", forca: 0.4 },
  { t: T_VER[1], sfx: "carimbo_forte", forca: 1 },
  { t: Z.voce, sfx: "whoosh", forca: 0.3 },
  { t: Z.copo, sfx: "boing", forca: 0.5 },
  { t: Z.q2 + 0.05, sfx: "pop", forca: 0.4 },
  { t: Z.pecado2 - 0.05, sfx: "carimbo", forca: 0.5 },
  { t: Z.dedo, sfx: "martelo", forca: 0.6 },
  { t: Z.dedo + 0.12, sfx: "baque", forca: 0.4 },
  { t: (45.0 + DT1), sfx: "esticar", forca: 0.3 },
  { t: TV2, sfx: "carimbo_forte", forca: 1 },
  { t: Z.nenhuma + 0.05, sfx: "esticar", forca: 0.4 },
  { t: Z.nenhuma + 0.9, sfx: "cadeado", forca: 0.45 },
  { t: Z.boca - 0.2, sfx: "ding", forca: 0.4 },
  { t: Z.omartelo - 0.05, sfx: "carimbo", forca: 0.4 },
  { t: Z.omartelo + 0.3, sfx: "pano", forca: 0.4 },
];
void boca; void balanco; void FIM; void wf; void Estrelinhas;
