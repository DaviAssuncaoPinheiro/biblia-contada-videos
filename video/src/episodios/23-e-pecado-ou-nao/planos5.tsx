// Planos do ep. 23 — PARTE 5 (T_VOLTA → Q8): P2 re-gancho (igreja racha ao meio), Q6 morar junto (É PECADO), Q7 dúvida (NÃO É).
// Tom do morar junto: carinhoso — o casal nunca é humilhado; a tia, no fim, enxuga uma lágrima.
// Mundo "apê": prédio com sacada (a tia fica lá em cima), casal jovem com caixas de mudança. Mundo "campo": ovelha com "?" (Q7) e o pai de Marcos 9.
// Todos os instantes vêm das palavras da narração (w/wf). Cartão da pergunta, etiquetas e veredito vão na camada de tela (hud).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { balanco, congela, tremor } from "../../estilo/dinamica";
import { CRIANCA2, JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Morro2, Nuvem2, Tufos } from "../../estilo/v2/cenario2";
import { Cam3, camEntre, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Balao } from "../08-o-que-deus-nao-pode/comum";
import { boca, ET, H, INICIO_PARTE, Ov, Plano, Ps, pulso, T, T_VER, w, wf } from "./comum";
import { CarimboVeredito, CartaoPergunta, MarcaPecado, Plaquinha, Tia } from "./quiz";
import { Alianca5, Caixa5, CaixinhaAlianca5, Campo5, Coracao5, ChuvaCoracao5, Faisca5, Igreja5, Interrog5, Poof5, PredioFrente5, PredioFundo5 } from "./elenco5_pecas";

type Pt = [number, number];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lp = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const L = "#3b2416";
const suave = Easing.inOut(Easing.cubic);
const saiR = Easing.out(Easing.cubic);
/** interpola entre chaves [instante, ponto]; antes da primeira fica nela, depois da última também */
const kf = (a: number, ks: [number, Pt][]): Pt => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a < ks[i][0]) return lp(ks[i - 1][1], ks[i][1], suave(c01((a - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]))));
  return ks[ks.length - 1][1];
};
/** respiração (squash leve) */
const resp = (a: number, ph = 0): [number, number] => [1 - 0.006 * Math.sin(a * 2.4 + ph), 1 + 0.012 * Math.sin(a * 2.4 + ph)];
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
const camK = (...ks: [number, Cam3][]) => (a: number): Cam3 => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (a < ks[i][0]) return camEntre(a, ks[i - 1][0], ks[i][0], ks[i - 1][1], ks[i][1]);
  return ks[ks.length - 1][1];
};

// ================================================================== âncoras
const INICIO = INICIO_PARTE[5], FIM = INICIO_PARTE[6];
const VER6 = T_VER[6], VER7 = T_VER[7];
const M = {
  agora: w("P2", "Agora"), mais: w("P2", "mais"), divide: w("P2", "divide"), igreja: w("P2", "igreja"),
  q6: T.Q6, morar: w("Q6", "morar"), junto: w("Q6", "junto"), antes: w("Q6", "antes"), casar: w("Q6", "casar"), pec6: w("Q6", "pecado"),
  hebreus: w("R6", "Hebreus"), treze: w("R6", "treze"), casamento: w("R6", "casamento"), honrado: w("R6", "honrado"), leito: w("R6", "leito"), macula: w("R6", "mácula"),
  deus6: w("R6", "Deus"), amor: w("R6", "amor"), voces: w("R6", "vocês"), ele: w("R6", "Ele"), alianca: w("R6", "aliança"),
  q7: T.Q7, duvida: w("Q7", "dúvida"), pec7: w("Q7", "pecado"),
  um: w("R7", "Um"), pai: w("R7", "pai"), jesus: w("R7", "Jesus"), creio: w("R7", "creio"), ajuda: w("R7", "ajuda"), minha: w("R7", "minha"), fe: w("R7", "fé"),
  e7: w("R7", "E"), jesus2: w("R7", "Jesus", 2), curou: w("R7", "curou"), filho: w("R7", "filho"),
};
// fronteiras dos planos
const TB = M.divide - 0.19;   // a rachadura começa a ser riscada
const TC = M.q6 - 0.05, TD = M.casar - 0.55, TE = VER6, TF = VER6 + 1.07, TG = M.casamento + 0.0, TG2 = M.macula - 0.9, TH = M.deus6 - 0.1, TI = M.ele - 0.0, TJ = M.alianca - 0.05;
const TK = M.q7 - 0.12, TL = M.pec7 - 0.4, TM = VER7, TN = VER7 + 1.1, TO = M.ajuda - 0.5, TP = M.e7 + 0.0;
// ================================================================== elenco
const HOMEM = { tunica: "#8fa8c9", faixa: null, cabeloTipo: "curto" as const, cabelo: "#4a2f1e", pele: PELE.media };
const MOCA = { mulher: true, tunica: "#d98e7a", faixa: null, cabeloTipo: "longo" as const, cabelo: "#4a2f1e", pele: PELE.clara };
const PAI = { tunica: "#a8b58a", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#4a2f1e", barba: "curta" as const, pele: PELE.morena };
const RIVAL = { tunica: "#9fb681", faixa: "#775638", cabeloTipo: "curto" as const, cabelo: "#3a2a22", barba: "curta" as const, pele: PELE.escura, larg: 1.08 };

// ================================================================== P2 — a igreja racha
const FUNDO_IGREJA = (a: number) => (
  <g>
    <Ceu2 tipo="dia" id="ig5" />
    <Nuvem2 x={300 + Math.sin(a * 0.3) * 16} y={190} s={1.1} /><Nuvem2 x={1600 - Math.sin(a * 0.26) * 18} y={130} s={0.85} op={0.9} />
    <Morro2 d="M-200 800 C200 700 600 720 960 780 C1300 840 1700 720 2120 760 L2120 1100 L-200 1100 Z" cor="#bcd39e" longe />
    <Morro2 d="M-200 930 C300 880 700 900 1000 930 C1400 960 1700 900 2120 920 L2120 1200 L-200 1200 Z" cor="#a9c585" />
    <Tufos pts={[[100, 960, 1], [420, 1000, 1], [1500, 990, 1], [1820, 960, 1]]} />
    <Arvore2 x={170} y={900} s={0.95} seed={4} longe /><Arvore2 x={1790} y={900} s={0.95} seed={7} longe />
  </g>
);
/** dois lados: tia (esq.) grita PECADO!, homem (dir.) grita NÃO É! */
const cenaIgreja = (a: number, tB: number | null) => {
  const tP = INICIO + 0.62, tN = INICIO + 0.98;
  const kP = mola(a, tP, { damping: 10, stiffness: 240 }), kN = mola(a, tN, { damping: 10, stiffness: 240 });
  const sep = tB !== null ? 112 * saiR(c01((a - tB) / 0.75)) : 0;
  const popI = mola(a, INICIO + 0.02, { damping: 11, stiffness: 190 });
  const sI = 0.9 + 0.1 * popI + 0.012 * pulso(a, [tP, tN], 8);
  const afasta = tB !== null ? 60 * saiR(c01((a - tB) / 0.5)) : 0;
  const hop = (t: number) => -16 * pulso(a, [t], 7);
  const sh = (t: number) => (a > t ? balanco(a, [t], 5, 3.4, 2.4) : 0);
  const entulho = tB !== null && a > tB && a < tB + 1.4;
  return (
    <V>
      {FUNDO_IGREJA(a)}
      <g transform={`translate(960 940) scale(${sI}) translate(-960 -940)`}>
        <G><Igreja5 a={a} sep={sep} racha={tB !== null ? c01((a - TB) / 0.14) : 0} incl={sep > 2 ? sep * 0.012 : 0} /></G>
        {entulho && Array.from({ length: 10 }, (_, i) => {
          const t0 = tB! + (i % 5) * 0.05, p = Math.max(0, a - t0);
          const x = 960 + (i % 2 ? 1 : -1) * (sep * 0.6 + (i * 29) % 70), y = 120 + (i * 83) % 500 + p * p * 700;
          return <rect key={i} x={x} y={y} width={16 + (i % 3) * 8} height={12 + (i % 2) * 8} fill="#d9b98c" stroke={L} strokeWidth={3} transform={`rotate(${p * 200 + i * 30} ${x} ${y})`} opacity={y < 940 ? 1 : 0} />;
        })}
      </g>
      <G>
        <Tia id="tia5a" x={330 - afasta} y={960 + hop(tP)} s={1.35} a={a} expr={a > tP - 0.1 ? "clama" : "firme"} maoD={[100, -290 + 14 * Math.sin(a * 22) * (a > tP && a < tP + 0.5 ? 1 : 0)]} ss={resp(a, 0.4)} vira={0.3} />
        <Ps id="riv5" {...RIVAL} x={1590 + afasta} y={960 + hop(tN)} s={1.35} a={a} expr={a > tN - 0.1 ? "clama" : "firme"} maoD={[100, -280]} maoE={[-70, -140]} esp ss={resp(a, 1.7)} vira={0.3} k={3} />
      </G>
      <Balao x={450} y={400} texto="PECADO!" k={kP} tam={68} cauda={[-90, 120]} rot={-4 + sh(tP)} fundo="#f6edd8" cor="#b4452f" />
      <Balao x={1470} y={400} texto="NÃO É!" k={kN} tam={68} cauda={[90, 120]} rot={4 + sh(tN)} fundo="#f6edd8" cor="#3f7d4c" />
    </V>
  );
};

// ================================================================== mundo APÊ
const FY = 940, SC = 1.35, HX = 700, WX = 940;
const bob = (a: number, v = 1) => Math.abs(Math.sin(a * Math.PI * 1.9)) * 9 * v;
const Y_CAIXA = 735;
type CasalOp = {
  ac: number; off?: number; mov?: number; modo: "carrega" | "alianca" | "olham" | "maos"; tMarca?: number; tTrans?: number; tAbre?: number;
  exprH?: "calmo" | "sorri" | "espanto" | "firme"; exprM?: "calmo" | "sorri" | "espanto" | "firme"; vH?: number; vM?: number;
};
const casal = (a: number, o: CasalOp) => {
  const off = o.off ?? 0, mov = o.mov ?? 0, ac = o.ac;
  const dH = bob(ac, 0.25 + mov), dM = bob(ac + 0.12, 0.25 + mov);
  const hold: [Pt, Pt] = [[-72, -112], [72, -112]];
  const trans = o.tTrans !== undefined && a >= o.tTrans - 0.05;
  const kCx = o.tTrans !== undefined ? 1 - Easing.in(Easing.quad)(c01((a - (o.tTrans - 0.05)) / 0.17)) : 1;
  const kAl = o.tTrans !== undefined ? mola(a, o.tTrans + 0.05, { damping: 9, stiffness: 190 }) : 1;
  const abre = o.tAbre !== undefined ? ir(a, o.tAbre, o.tAbre + 0.5, 0, 1) : 0;
  const mx = WX + off, my = FY - dM;
  const maos = o.modo === "maos";
  const maoHD: Pt = maos ? [100, -112] : o.modo !== "maos" ? hold[1] : [66, -128];
  const maoME: Pt = maos ? [-84, -112] : hold[0];
  const pul = o.tMarca !== undefined ? pulso(a, [o.tMarca], 9) : 0;
  return (
    <g>
      {/* homem */}
      <G>
        <Ps id="homem5" {...HOMEM} x={HX + off} y={FY - dH} s={SC} a={a} k={5} expr={o.exprH ?? "calmo"} vira={o.vH ?? 0.25} ss={resp(ac, 2)}
          maoE={o.modo !== "maos" ? hold[0] : [-66, -128]} maoD={maoHD} />
      </G>
      {o.modo !== "maos" && <Caixa5 x={HX + off} y={Y_CAIXA - dH} w={190} h={140} planta s={1} />}
      {maos && <Caixa5 x={430} y={900} w={190} h={140} s={0.9} />}
      {/* moça */}
      <G>
        <Ps id="moca5" {...MOCA} x={mx} y={my} s={SC} a={a} k={7} expr={o.exprM ?? "calmo"} vira={o.vM ?? -0.2} ss={resp(ac, 3.3)} maoE={maoME} maoD={maos ? [66, -128] : hold[1]} />
      </G>
      {o.modo === "carrega" && !trans && kCx > 0 && <Caixa5 x={mx} y={Y_CAIXA - dM} w={170} h={130} s={1 - 0.05 * pul} texto="" />}
      {o.modo === "carrega" && o.tTrans !== undefined && kCx > 0 && kCx < 1 && <Caixa5 x={mx} y={Y_CAIXA - dM} w={170} h={130} s={kCx} texto="" />}
      {o.tMarca !== undefined && a >= o.tMarca && kCx > 0.4 && (
        <MarcaPecado a={a} de={o.tMarca} x={mx} y={Y_CAIXA + 8 - dM} s={0.42 * kCx} rot={-7} />
      )}
      {(o.modo === "alianca" || o.modo === "olham" || (o.tTrans !== undefined && a >= o.tTrans)) && o.modo !== "maos" && (
        <CaixinhaAlianca5 x={mx} y={Y_CAIXA - 10 - dM} s={0.95 * kAl} abre={abre} a={a} brilho={abre} />
      )}
      {o.tTrans !== undefined && <Poof5 a={a} t={o.tTrans} x={mx} y={Y_CAIXA - dM} />}
    </g>
  );
};

/** a tia na sacada (atrás da grade); `mao` = onde está a mão do carimbo */
const tiaSacada = (a: number, o: { x?: number; mao: Pt; expr: "firme" | "sorri" | "espanto" | "calmo" | "chora"; lag?: number; vira?: number; ac?: number }) => (
  <G>
    <Tia id="tia5b" x={o.x ?? 1090} y={620} s={1.0} a={o.ac ?? a} esp expr={o.expr} maoD={o.mao} maoE={[-70, -150]} lagrima={o.lag ?? 0} vira={o.vira ?? 0.3} ss={resp(o.ac ?? a, 5)} />
  </G>
);
/** mão da tia no Q6: repouso → levanta o carimbo → ANTECIPA → bate na caixa → volta */
const tiaMaoQ6 = (a: number): Pt => {
  const rest: Pt = [88, -190], alto: Pt = [104, -300], bate: Pt = [150, -22], tUp = M.q6 + 0.75, tS = M.junto + 0.02;
  if (a < tUp) return rest;
  if (a < tS - 0.2) return lp(rest, alto, suave(c01((a - tUp) / 0.35)));
  if (a < tS) return lp(alto, [alto[0] - 8, alto[1] - 28], Easing.out(Easing.quad)(c01((a - (tS - 0.2)) / 0.2)));
  if (a < tS + 0.07) return lp([alto[0] - 8, alto[1] - 28], bate, Easing.in(Easing.quad)(c01((a - tS) / 0.07)));
  if (a < tS + 0.45) return bate;
  return lp(bate, rest, suave(c01((a - tS - 0.45) / 0.5)));
};

// ---- ovelha do palpite (Q6): entra pela esquerda com as duas plaquinhas
const ovelhaQ6 = (a: number, ac: number, ver: boolean) => {
  const x = a < M.casar - 0.45 ? -160 : lerp(-160, 340, saiR(c01((a - (M.casar - 0.45)) / 0.8)));
  const andando = a > M.casar - 0.45 && a < M.casar + 0.4;
  const pensa = a < M.pec7; // (q7 não usa)
  const t0 = M.casar - 0.45;
  const alt = Math.floor((a - t0 - 0.9) * 3.2) % 2 === 0;
  const decide = M.casar + 0.78; // escolhe PECADO
  const onP = a >= decide ? true : a > t0 + 0.9 && alt, onN = a < decide && a > t0 + 0.9 && !alt;
  const sobe = c01((a - (t0 + 0.7)) / 0.3);
  const pulo = ver ? 60 * Math.abs(Math.sin((ac - VER6) * 7.5)) * Math.exp(-(ac - VER6) * 2.4) : 0;
  void pensa;
  return (
    <G>
      <Ov x={x} y={960} s={1.5} a={a} k={2} pulo={pulo} expr={ver ? "ri" : a >= decide ? "firme" : "fala"} boca={0} passo={andando ? Math.sin(a * 12) * 0.7 : 0} vira={0.25}
        maoE={lp([-70, -62], [-100, -64], sobe)} maoD={lp([70, -62], [100, ver ? -100 : -64 + (a >= decide ? -30 * c01((a - decide) / 0.2) : 0)], sobe)}
        objE={<Plaquinha tipo="NAO" on={onN} s={sobe} rot={-6} />} objD={<Plaquinha tipo="PECADO" on={onP} s={sobe} rot={6} />} />
    </G>
  );
};

// ================================================================== telas (hud): cartão, etiqueta, veredito
const hud = (o: { card?: [number, number, number]; et?: [string, number, number, number]; ver?: [number, "PECADO" | "NAO"] }) => (a: number) => (
  <H>
    {o.card && <CartaoPergunta n={o.card[0]} a={a} de={o.card[1]} sai={o.card[2]} />}
    {o.et && ET(o.et[0], o.et[1], o.et[2], o.et[3], 62)}
    {o.ver && a >= T_VER[o.ver[0]] && (() => { const [dx, dy] = tremor(a, [T_VER[o.ver[0]]], 10, 0.35); return <g transform={`translate(${dx} ${dy})`}><CarimboVeredito tipo={o.ver[1]} a={a} de={T_VER[o.ver[0]]} x={o.ver[0] === 7 ? 860 : 900} y={o.ver[0] === 7 ? 600 : 520} /></g>; })()}
  </H>
);
const CARD6: [number, number, number] = [6, M.q6 + 0.12, VER6 + 0.3];
const CARD7: [number, number, number] = [7, M.q7 + 0.12, VER7 + 0.3];
const ETHB: [string, number, number, number] = ["HB 13:4", M.hebreus - 0.05, 1730, 150];
const ETMC: [string, number, number, number] = ["MC 9:24", M.jesus - 0.05, 1730, 150];

// ================================================================== cenas do APÊ por plano
const fundoApe = (a: number) => <PredioFundo5 a={a} />;
const cenaQ6 = (a: number) => {
  const off = lerp(-170, 0, saiR(c01((a - TC) / 1.7)));
  const sai = a > M.q6 + 0.35 ? lp([1180, 0], [1090, 0], saiR(c01((a - M.q6 - 0.35) / 0.5)))[0] : 1180;
  const mao = tiaMaoQ6(a);
  return (
    <V>
      {fundoApe(a)}
      {tiaSacada(a, { x: sai, mao, expr: a > M.q6 + 0.7 ? "firme" : "calmo" })}
      <PredioFrente5 />
      {casal(a, { ac: a, off, mov: 1 - c01((a - TC - 1.4) / 0.4), modo: "carrega", tMarca: M.junto + 0.06 })}
      {a > M.junto && a < M.junto + 0.4 && <g opacity={1 - (a - M.junto) / 0.4}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${880 + i * 14} 640 l${-26 - i * 4} ${-18 + i * 6}`} stroke={L} strokeWidth={5} strokeLinecap="round" />)}</g>}
    </V>
  );
};
const cenaD = (a: number) => {
  const mao: Pt = a < M.casar + 0.7 ? [88 + 6 * Math.sin(a * 5), -190 + 8 * Math.abs(Math.sin(a * 5))] : [120, -230]; // bate o carimbo na grade, impaciente
  return (
    <V>
      {fundoApe(a)}
      {tiaSacada(a, { mao, expr: a > M.pec7 - 100 && a > M.pec6 + 0.1 ? "firme" : "firme" })}
      <PredioFrente5 />
      {casal(a, { ac: a, modo: "carrega", tMarca: M.junto + 0.06, exprH: a > M.casar ? "espanto" : "calmo", exprM: "calmo", vH: 0.1 })}
      {ovelhaQ6(a, a, false)}
    </V>
  );
};
const cenaE = (a: number) => {
  const ac = congela(a, [VER6], 5);
  const gl: Pt = lp([88, -190], [40, -306], suave(c01((ac - VER6 - 0.3) / 0.3))); // ajeita os óculos
  const mao: Pt = ac > VER6 + 0.3 ? [gl[0] + 3 * Math.sin(ac * 14), gl[1]] : [88, -190];
  return (
    <V>
      {fundoApe(a)}
      {tiaSacada(a, { mao, expr: ac > VER6 + 0.2 ? "sorri" : "firme", ac })}
      <PredioFrente5 />
      {casal(a, { ac, modo: "carrega", tMarca: M.junto + 0.06, exprH: "calmo", exprM: "calmo", vH: 0.4, vM: -0.4 })}
      {ovelhaQ6(a, ac, true)}
    </V>
  );
};
const cenaF = (a: number) => (
  <V>
    {fundoApe(a)}
    {tiaSacada(a, { mao: [88 + 2 * Math.sin(a * 3), -190], expr: "calmo" })}
    <PredioFrente5 />
    {casal(a, { ac: a, modo: "carrega", tMarca: M.junto + 0.06, exprH: "sorri", exprM: "sorri", vH: 0.35, vM: -0.35 })}
    {a > M.casamento - 0.3 && a < M.casamento && <ellipse cx={WX} cy={Y_CAIXA} rx={130} ry={100} fill="#fff3c4" opacity={ir(a, M.casamento - 0.3, M.casamento, 0, 0.75)} filter="url(#bri2)" />}
  </V>
);
const cenaG = (a: number) => (
  <V>
    {fundoApe(a)}
    {tiaSacada(a, { mao: [88, -190], expr: "sorri" })}
    <PredioFrente5 />
    {casal(a, { ac: a, modo: "carrega", tTrans: M.casamento, tAbre: M.honrado, exprH: "sorri", exprM: "sorri", vH: 0.55, vM: -0.1 })}
  </V>
);
const cenaG2 = (a: number) => (
  <V>
    {fundoApe(a)}
    {tiaSacada(a, { mao: [88, -190], expr: "sorri" })}
    <PredioFrente5 />
    {casal(a, { ac: a, modo: "alianca", tAbre: M.honrado, exprH: "sorri", exprM: "sorri", vH: 0.55, vM: -0.1 })}
    <G>{[M.leito, M.macula].map((t, i) => a > t && a < t + 0.6 ? <Faisca5 key={i} x={WX - 40 + i * 70} y={Y_CAIXA - 70 - (a - t) * 40} r={26 * (1 - (a - t) / 0.6)} /> : null)}</G>
  </V>
);
const cenaH = (a: number) => (
  <V>
    {fundoApe(a)}
    {tiaSacada(a, { mao: [88, -190], expr: "sorri" })}
    <PredioFrente5 />
    {casal(a, { ac: a, modo: "olham", tAbre: M.honrado - 100, exprH: "sorri", exprM: "sorri", vH: ir(a, M.deus6 + 0.2, M.deus6 + 0.7, 0.3, 0.85), vM: ir(a, M.deus6 + 0.2, M.deus6 + 0.7, 0, -0.85) })}
    {a > M.amor - 0.1 && <Coracao5 x={820} y={520 - 30 * pulso(a, [M.amor], 3)} s={0.9 * (0.5 + 0.7 * mola(a, M.amor - 0.05, { damping: 8, stiffness: 220 }))} />}
    <ChuvaCoracao5 a={a} t0={M.amor + 0.1} x={820} y={540} n={5} />
    <ChuvaCoracao5 a={a} t0={M.voces} x={830} y={540} n={3} />
  </V>
);
// ---- I: Jesus chega e abençoa; a tia enxuga uma lágrima
const cenaI = (a: number) => {
  const jx = lerp(2150, 1300, saiR(c01((a - TI) / 0.8)));
  const andando = a < TI + 0.8;
  const bencao: Pt = kf(a, [[TI, [96, -150]], [TI + 0.7, [100, -160]], [TI + 1.0, [120, -300]]]);
  const luz = c01((a - (TI + 0.85)) / 0.35);
  const lag = c01((a - (TI + 0.55)) / 0.5);
  const tiaMao: Pt = kf(a, [[TI, [88, -190]], [TI + 0.3, [52, -296]], [TI + 0.5, [30, -286]], [TI + 0.62, [52, -296]], [TI + 0.74, [30, -286]]]);
  return (
    <V>
      {fundoApe(a)}
      {luz > 0 && <ellipse cx={830} cy={640} rx={360 * luz} ry={260 * luz} fill="#fff3c4" opacity={0.5 * luz} filter="url(#bri2)" />}
      {tiaSacada(a, { mao: tiaMao, expr: "sorri", lag })}
      <PredioFrente5 />
      {casal(a, { ac: a, modo: "maos", exprH: "sorri", exprM: "sorri", vH: 0.4, vM: -0.4 })}
      <G><Ps id="jesus5" {...JESUS2} x={jx} y={FY - (andando ? bob(a, 0.8) : 0)} s={1.5} a={a} k={6} expr="calmo" esp vira={0.2} maoD={bencao} maoE={[-70, -130]} ss={resp(a, 1)} /></G>
    </V>
  );
};
// ---- J: close nas mãos — as alianças brilham nos dedos
const cenaJ = (a: number) => {
  const sp = pulso(a, [M.alianca, M.alianca + 0.3, M.alianca + 0.62], 5);
  return (
    <V>
      {fundoApe(a)}
      <PredioFrente5 />
      {casal(a, { ac: a, modo: "maos", exprH: "sorri", exprM: "sorri", vH: 0.5, vM: -0.5 })}
      <ellipse cx={831} cy={794} rx={70 + 30 * sp} ry={50 + 20 * sp} fill="#fff3c4" opacity={Math.min(0.9, 0.3 + 0.5 * sp)} filter="url(#bri2)" />
      <Alianca5 x={818} y={797} r={11} rot={-30} pedra /><Alianca5 x={845} y={797} r={11} rot={30} />
      {[[793, 760, 22], [867, 770, 18], [831, 740, 26], [877, 820, 14]].map(([x, y, r], i) => <Faisca5 key={i} x={x} y={y} r={r * (0.35 + 0.65 * Math.abs(Math.sin(a * 4 + i * 1.7)))} />)}
    </V>
  );
};

// ================================================================== mundo CAMPO (Q7/R7)
const OVX = 520, OVY = 985, TIAX = 1320;
const cenaQ7 = (a: number, modo: "K" | "L" | "M") => {
  const ac = modo === "M" ? congela(a, [VER7], 5) : a;
  const tUp = M.q7 + 0.9, tS = M.duvida + 0.0;
  const maoT: Pt = (() => {
    const rest: Pt = [88, -190], alto: Pt = [128, -300], bate: Pt = [168, -330];
    if (a < tUp) return rest;
    if (a < tS - 0.2) return lp(rest, alto, suave(c01((a - tUp) / 0.35)));
    if (a < tS) return lp(alto, [alto[0] - 10, alto[1] - 14], c01((a - (tS - 0.2)) / 0.2));
    if (a < tS + 0.07) return lp([alto[0] - 10, alto[1] - 14], bate, c01((a - tS) / 0.07));
    if (a < tS + 0.5) return bate;
    return lp(bate, [96, -210], suave(c01((a - tS - 0.5) / 0.6)));
  })();
  const duvida = a < M.q7 + 0.2 ? 0 : 1;
  const shake = modo === "M" && a >= VER7 ? balanco(a, [VER7 + 0.05], 16, 4.2, 2.2) : 0;
  const cai = modo === "M" ? c01((a - (VER7 + 0.35)) / 0.55) : 0;
  const interrogaY = 530 + 6 * Math.sin(a * 2.2);
  const errou = modo === "M" && a >= VER7;
  const t0 = M.q7 + 1.6;
  const sobe = modo === "K" ? 0 : modo === "L" ? c01((a - TL) / 0.35) : 1;
  const cobre = errou ? c01((ac - VER7 - 0.3) / 0.25) : 0;
  const espia = errou && ac > VER7 + 1.0 ? c01((ac - VER7 - 1.0) / 0.2) : 0;
  void t0;
  return (
    <V>
      <Campo5 a={a} />
      <G><Arvore2 x={150} y={930} s={1.3} seed={9} /></G>
      {/* o "?" enorme na cabeça da ovelha */}
      {duvida > 0 && <g transform={`translate(0 ${interrogaY - 530})`}><g transform={`translate(960 530) rotate(${shake}) translate(-960 -530)`}>
        <Interrog5 x={960} y={530} s={0.78 + 0.06 * mola(a, M.q7 + 0.2, { damping: 9, stiffness: 180 })} rot={4 * Math.sin(a * 1.6)} />
        {a >= M.duvida + 0.06 && <MarcaPecado a={a} de={M.duvida + 0.06} x={966} y={400} s={0.5} rot={-8} cai={cai} />}
      </g></g>}
      <G>
        <Ov x={OVX} y={OVY} s={1.5} a={ac} k={2} expr={errou ? "medo" : modo === "L" ? "firme" : "doce"} vira={0.2} incl={errou ? 0 : 5} olho={errou ? [0, 0] : [26, -21]}
          maoE={lp(lp([-70, -62], [-100, -64], sobe), [-44, -150], cobre)} maoD={lp(lp([70, -62], [100, -64], sobe), [44, -150], cobre)}
          objE={sobe > 0 && !errou ? <Plaquinha tipo="NAO" on={false} s={sobe} rot={-6} /> : undefined}
          objD={sobe > 0 && !errou ? <Plaquinha tipo="PECADO" on={modo === "L" && a > TL + 0.5} s={sobe} rot={6} /> : undefined} />
        {espia > 0 && <circle cx={0} cy={0} r={0} />}
      </G>
      {errou && (() => { const p = c01((a - (VER7 + 0.05)) / 0.5); const y = lerp(OVY - 96, OVY - 8, p * p); return <g transform={`translate(${lerp(OVX + 150, OVX + 250, p)} ${y}) rotate(${p * 70})`} opacity={1 - c01((a - VER7 - 1.2) / 0.4)}><Plaquinha tipo="PECADO" on s={1.5} /></g>; })()}
      <G>
        <Tia id="tia5c" x={TIAX} y={OVY} s={1.45} a={ac} esp expr={errou ? "espanto" : "firme"} maoD={errou ? lp(maoT, [96, -230], suave(c01((ac - VER7 - 0.2) / 0.5))) : maoT} maoE={[-70, -150]} vira={0.3} ss={resp(ac, 4)} />
      </G>
    </V>
  );
};

// ---- R7: o pai de Marcos 9
const JX7 = 1180, PX7 = 930, BX7 = 330;
const cenaR7 = (a: number, modo: "N" | "O" | "P") => {
  const tC = M.curou + 0.1;
  const kUp = mola(a, tC, { damping: 12, stiffness: 110 });
  const corre = c01((a - (tC + 0.75)) / 0.65);
  const bx = lerp(BX7, PX7 - 76, saiR(corre));
  const hop = corre > 0 && corre < 1 ? 38 * Math.abs(Math.sin(corre * Math.PI * 3)) : 0;
  const rotB = 86 * (1 - kUp);
  const abraco = c01((a - (tC + 1.4)) / 0.2);
  const paiK = lerp(0.76, 1, saiR(c01((a - (tC + 1.3)) / 0.4)));
  const lag = modo === "N" ? c01((a - M.pai) / 1.2) * 0.5 : modo === "O" ? 0.5 + 0.5 * c01((a - TO) / 2) : 0;
  const toca = kf(a, [[M.minha - 0.4, [96, -150]], [M.minha, [140, -177]]]);
  const bencao: Pt = a < M.minha - 0.4 ? [96, -150] : a < tC - 0.3 ? toca : kf(a, [[tC - 0.3, toca], [tC, [150, -120]]]);
  const luzB = c01((a - (tC - 0.1)) / 0.3) * (1 - c01((a - (tC + 2.0)) / 0.6));
  const coracaoK = mola(a, tC + 0.45, { damping: 9, stiffness: 180 });
  const shake = coracaoK > 0 ? 0 : 0;
  void shake;
  const boy: Pt = [bx, 955 - hop];
  const maoPai: Pt = abraco > 0 ? lp([10, -190], [-95, -200], abraco) : [12, -196];
  return (
    <V>
      <Campo5 a={a} tipo="dia" />
      <G><Arvore2 x={380} y={900} s={1.2} seed={6} /></G>
      {/* ovelha espectadora, com o "?" que vira coração */}
      <G><Ov x={115} y={985} s={1.1} a={a} k={2} expr={a > tC + 0.4 ? "feliz" : "doce"} vira={0.5} olho={[40, -2]} /></G>
      {a < tC + 0.35 ? <Interrog5 x={135} y={600} s={0.36 * (1 + 0.04 * Math.sin(a * 3))} rot={-4} cor="#6f8fbf" /> : <Coracao5 x={135} y={600 - 8 * Math.sin(a * 3)} s={0.42 * coracaoK} />}
      {/* raio de luz de Jesus até o menino */}
      {luzB > 0 && <path d={`M1100 760 L${bx + 40} ${boy[1] - 140} L${bx - 60} ${boy[1] - 30} Z`} fill="#fff3c4" opacity={0.5 * luzB} filter="url(#bri2)" />}
      {luzB > 0 && <ellipse cx={bx} cy={boy[1] - 130} rx={170} ry={170} fill="#fff3c4" opacity={0.65 * luzB} filter="url(#bri2)" />}
      <G>
        <Ps id="pai5" {...PAI} x={PX7} y={965} s={1.5} a={a} k={9} expr={kUp > 0.5 ? "sorri" : modo === "N" && a > M.pai ? "triste" : "chora"} lagrima={a > tC ? Math.max(0, lag - c01((a - tC) / 0.6)) : lag}
          maoD={maoPai} maoE={abraco > 0 ? lp([-66, -128], [-100, -200], abraco) : [-66, -128]} vira={0.4} incl={a < tC ? -4 : 0} ss={[1.06, paiK]} />
      </G>
      <G>
        <Ps id="menino5" {...CRIANCA2} pele={PELE.media} x={boy[0]} y={boy[1]} s={1.05} rot={rotB} a={a} k={8} expr={kUp > 0.4 ? "sorri" : "triste"}
          maoE={abraco > 0 ? lp([-66, -128], [-60, -260], abraco) : [-66, -128]} maoD={abraco > 0 ? lp([66, -128], [60, -260], abraco) : [66, -128]} ss={resp(a, 6)} vira={0.4} />
      </G>
      <G><Ps id="jesus5b" {...JESUS2} x={JX7} y={965} s={1.5} a={a} k={6} expr={a > tC - 0.15 ? "sorri" : "calmo"} esp vira={0.2} maoD={bencao} maoE={[-70, -130]} ss={resp(a, 1)} /></G>
      {a > tC && a < tC + 1.8 && [[bx - 80, boy[1] - 250, 24], [bx + 90, boy[1] - 200, 18], [bx, boy[1] - 330, 20]].map(([x, y, r], i) => <Faisca5 key={i} x={x} y={y - ((a - tC) * 14)} r={r * (0.4 + 0.6 * Math.abs(Math.sin(a * 5 + i)))} />)}
    </V>
  );
};

// ================================================================== PLANOS
const T0 = INICIO;
export const PLANOS_5: Plano[] = [
  // P2 — a igreja aparece e os dois lados gritam
  { de: T0, cena: (a) => cenaIgreja(a, null), cam: camK([T0, [1, 960, 560]], [TB, [1.1, 960, 540]]) },
  // ... e RACHA ao meio em "divide"
  { de: TB, cena: (a) => cenaIgreja(a, M.divide - 0.05), cam: camK([TB, [1.1, 960, 540]], [M.divide + 1.4, [1.28, 960, 500]]), tremor: (a) => tremor(a, [M.divide - 0.05], 22, 0.5) },
  // Q6 — o casal chega com as caixas; a tia, da sacada, carimba a caixa
  { de: TC, cena: cenaQ6, cam: camK([TC, [1.0, 960, 580]], [TD, [1.08, 900, 620]]), hud: hud({ card: CARD6 }) },
  // palpite — a ovelha entra com as plaquinhas, hesita e crava PECADO
  { de: TD, cena: cenaD, cam: camK([TD, [1.08, 900, 620]], [TE, [1.2, 840, 660]]), hud: hud({ card: CARD6 }) },
  // veredito É PECADO — hit-stop, tremor; a tia ajeita os óculos, a ovelha comemora, o casal só se olha
  { de: TE, cena: cenaE, cam: camK([TE, [1.2, 840, 660]], [TF, [1.26, 840, 660]]), tremor: (a) => tremor(a, [VER6], 18, 0.4), hud: hud({ card: CARD6, ver: [6, "PECADO"], et: ETHB }) },
  // Hebreus 13:4 — close na caixa da mudança que começa a brilhar
  { de: TF, cena: cenaF, cam: camK([TF, [1.26, 840, 680]], [TG, [1.55, 830, 700]]), hud: hud({ et: ETHB }) },
  // a caixa vira caixinha de aliança
  { de: TG, cena: cenaG, cam: camK([TG, [1.55, 830, 700]], [TG2, [1.62, 850, 700]]), hud: hud({ et: ETHB }) },
  // close na caixinha aberta (as alianças brilham)
  { de: TG2, cena: cenaG2, cam: camK([TG2, [1.7, 850, 700]], [TH, [2.0, 900, 700]]), hud: hud({ et: ETHB }) },
  // Deus não é contra o amor de vocês — o casal se olha, corações
  { de: TH, cena: cenaH, cam: camK([TH, [1.3, 820, 700]], [TI, [1.4, 820, 680]]) },
  // Jesus chega e abençoa; a tia enxuga uma lágrima
  { de: TI, cena: cenaI, cam: camK([TI, [1.0, 1000, 600]], [TJ, [1.1, 1000, 640]]) },
  // as alianças brilham nos dedos
  { de: TJ, cena: cenaJ, cam: camK([TJ, [1.7, 831, 700]], [TK, [1.95, 831, 710]]) },
  // Q7 — a ovelha olha pro céu com um "?"; a tia carimba o "?"
  { de: TK, cena: (a) => cenaQ7(a, "K"), cam: camK([TK, [1.0, 940, 560]], [TL, [1.07, 940, 575]]), hud: hud({ card: CARD7 }) },
  // palpite — a ovelha ergue PECADO, nervosa
  { de: TL, cena: (a) => cenaQ7(a, "L"), cam: camK([TL, [1.07, 940, 575]], [TM, [1.18, 940, 580]]), hud: hud({ card: CARD7 }) },
  // veredito NÃO É — o "?" sacode e a marca cai; a ovelha errou e cobre o rosto
  { de: TM, cena: (a) => cenaQ7(a, "M"), cam: camK([TM, [1.18, 940, 580]], [TN, [1.22, 940, 580]]), tremor: (a) => tremor(a, [VER7], 18, 0.4), hud: hud({ card: CARD7, ver: [7, "NAO"] }) },
  // R7 — o pai ajoelhado diante de Jesus
  { de: TN, cena: (a) => cenaR7(a, "N"), cam: camK([TN, [1.0, 900, 620]], [TO, [1.1, 900, 640]]), hud: hud({ et: ETMC }) },
  // close: "ajuda a minha falta de fé" — Jesus põe a mão no ombro dele
  { de: TO, cena: (a) => cenaR7(a, "O"), cam: camK([TO, [1.65, 960, 690]], [TP, [1.8, 960, 690]]), hud: hud({ et: ETMC }) },
  // Jesus curou o filho: o menino levanta, corre e abraça o pai; o "?" da ovelha vira coração
  { de: TP, cena: (a) => cenaR7(a, "P"), cam: camK([TP, [1.0, 900, 620]], [FIM, [1.12, 780, 700]]), hud: hud({ et: ETMC }) },
];

export const APOIO_5: Ap[] = [
  { t: M.agora - 0.1, txt: "A QUE MAIS DIVIDE A *IGREJA*" },
  { t: M.divide - 0.1, txt: "A IGREJA *RACHOU*" },
  { t: M.q6, txt: "PERGUNTA 6: *MORAR JUNTO*" },
  { t: M.antes - 0.1, txt: "ANTES DE CASAR É *PECADO*?" },
  { t: M.hebreus - 0.1, txt: "HEBREUS 13:4: CASAMENTO *HONRADO*" },
  { t: M.deus6 - 0.1, txt: "DEUS NÃO É CONTRA O *AMOR*" },
  { t: M.ele - 0.1, txt: "ESSE AMOR, COM *ALIANÇA*" },
  { t: M.q7, txt: "PERGUNTA 7: TER *DÚVIDA*" },
  { t: M.um - 0.1, txt: "UM PAI NA *FILA* DE JESUS" },
  { t: M.creio - 0.1, txt: "EU CREIO! AJUDA MINHA *FALTA DE FÉ*" },
  { t: M.curou - 0.1, txt: "JESUS *CUROU* O FILHO" },
];

export const SFX_5: { t: number; sfx: string; forca?: number }[] = [
  { t: T0 + 0.05, sfx: "whoosh", forca: 0.35 },
  { t: T0 + 0.62, sfx: "pop", forca: 0.5 }, { t: T0 + 0.98, sfx: "pop", forca: 0.5 },
  { t: TB + 0.05, sfx: "risco", forca: 0.5 },
  { t: M.divide - 0.05, sfx: "rasgo", forca: 0.7 }, { t: M.divide - 0.03, sfx: "impacto_terra", forca: 0.7 },
  { t: M.q6 + 0.12, sfx: "pop", forca: 0.4 },
  { t: M.junto + 0.02, sfx: "carimbo", forca: 0.5 },
  { t: M.casar - 0.4, sfx: "whoosh", forca: 0.3 },
  { t: VER6, sfx: "carimbo_forte", forca: 1 },
  { t: M.casamento - 0.05, sfx: "ding", forca: 0.5 }, { t: M.casamento + 0.05, sfx: "pop", forca: 0.5 },
  { t: M.honrado + 0.05, sfx: "coral_brilho", forca: 0.4 },
  { t: M.macula, sfx: "tilintar", forca: 0.4 },
  { t: M.amor, sfx: "coracao", forca: 0.45 },
  { t: TI + 0.05, sfx: "luz", forca: 0.4 },
  { t: M.alianca, sfx: "ding", forca: 0.55 },
  { t: M.q7 + 0.12, sfx: "pop", forca: 0.4 },
  { t: M.duvida + 0.02, sfx: "carimbo", forca: 0.5 },
  { t: VER7, sfx: "carimbo_forte", forca: 1 },
  { t: VER7 + 0.4, sfx: "tum", forca: 0.4 },
  { t: M.curou, sfx: "luz", forca: 0.5 },
  { t: M.curou + 0.35, sfx: "coral_brilho", forca: 0.45 },
  { t: M.curou + 0.5, sfx: "pop", forca: 0.4 },
  { t: M.curou + 1.45, sfx: "abraco", forca: 0.55 },
];
void boca; void wf; void Ceu2; void Nuvem2; void Morro2; void Tufos; void CarimboVeredito;
