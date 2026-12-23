// Ep. 32 — PARTE 2, item 1 "ORANDO POR VOCÊ" (I1–I1e): ele de mãos juntas · Hb 7:25 · quem chega · a ceia e o Pedro · Lc 22:32 · a oração veio antes · o galo e os 3 mil · o dia sem oração.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Ceu32, DISC32, Folha26, IDOSA32, JESUS2, Mesa, PEDRO32, Placa, Rafa, Ref26 } from "./kit32";
import { Cama2, Chama2, Degraus2, Galo2, Jerusalem2, LamparinaApagada2, Marco2, Muro2, PlacaChao2, QuartoHoje2, SalaCeia2 } from "./elenco2";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  um: w("I1", "Um"), orando: w("I1", "orando"), voce: w("I1", "você"),
  hb: w("I1b", "Hebreus"), vive: w("I1b", "vive"), sempre: w("I1b", "sempre"), pedir: w("I1b", "pedir"), quem: w("I1b", "quem"), deus: w("I1b", "Deus"), dele: w("I1b", "dele"), sempre2: w("I1b", "Sempre", 2),
  quer: w("I1c", "Quer"), pedro: w("I1c", "Pedro"), nunca: w("I1c", "nunca"), e: w("I1c", "E", 2), sabia: w("I1c", "sabia"), cair: w("I1c", "cair"), sabe: w("I1c", "Sabe"), falou: w("I1c", "falou"),
  eu: w("J1", "Eu"), orei: w("J1", "orei"), pra: w("J1", "pra"), fe: w("J1", "fé"), acabar: w("J1", "acabar"),
  rep: w("I1d", "Repara"), antes: w("I1d", "antes"), antes2: w("I1d", "antes", 2), erro: w("I1d", "erro"), choro: w("I1d", "choro"), pdir: w("I1d", "pedir"), ajuda: w("I1d", "ajuda"),
  caiu: w("I1d2", "caiu"), tres: w("I1d2", "Três"), vezes: w("I1d2", "vezes"), chorou: w("I1d2", "Chorou"), soque: w("I1d2", "Só"), semanas: w("I1d2", "semanas"), depois: w("I1d2", "depois"), pe: w("I1d2", "pé"), falando: w("I1d2", "falando"), mil: w("I1d2", "mil"), tresmil: w("I1d2", "três"), afe: w("I1d2", "A"), fed: w("I1d2", "fé"), acabou: w("I1d2", "acabou"),
  lembra: w("I1e", "Lembra"), naoc: w("I1e", "não"), conseg: w("I1e", "conseguiu"), orar: w("I1e", "orar"), alguem: w("I1e", "Alguém"), por: w("I1e", "por"), efoi: w("I1e", "E"), ele: w("I1e", "ele"),
};
const C = {
  p1: INI.i1, p2: D(M.hb - 0.1), p3: D(M.quem - 0.12), p4: D(M.dele + 0.42), p5: D(M.quer - 0.08), p6: D(M.pedro - 0.1), p7: D(M.e - 0.1), p8: D(M.sabe - 0.08), p9: D(M.eu - 0.08),
  p10: D(M.rep - 0.07), p11: D(M.antes2 - 0.08), p12: D(M.caiu - 0.48), p13: D(M.chorou - 0.08), p14: D(M.soque - 0.06), p15: D(M.falando - 0.08), p16: D(M.afe - 0.12), p17: D(M.lembra - 0.08), p18: D(M.conseg - 0.06), p19: D(M.alguem - 0.08),
};
const FINCA = D(M.antes);
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.75, cor = "#fffbe6" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
/** as duas mãos juntas, bem desenhadas, por cima das mãos de Jesus (coordenadas do corpo, y da oração) */
const Juntas: React.FC<{ y: number; pele?: string }> = ({ y, pele = "#ecbd96" }) => <g transform={`translate(0 ${y})`} stroke={L} strokeWidth={3.6} strokeLinejoin="round" strokeLinecap="round">
  <path d="M0 -30 C10 -24 16 -8 16 6 L20 18 Q0 30 -20 18 L-16 6 C-16 -8 -10 -24 0 -30 Z" fill={pele} /><path d="M0 -27 L0 16 M7 -14 L8 2 M-7 -14 L-8 2" fill="none" strokeWidth={2.4} /></g>;

// ---------------------------------------------------------------- P1 — ele de mãos juntas; a ovelha imita e espia com um olho
const c1 = (a: number) => { const esp = a > M.orando + 0.05; const sw = 2 * s_(a * 2); return <V>
  <Ceu32 a={a} y={990} quente /><Luz x={1310} y={480} rx={520} ry={540} />
  <g filter="url(#t2)">
    <Ps id="p2j1" a={a} k={2} x={1300} y={1530} s={3.6} {...JESUS2} expr="olhos-fechados" incl={-4 + 0.8 * sw} vira={-0.15} maoE={[-16, -172]} maoD={[16, -172]} frente={<Juntas y={-176} />} />
    <Ov id="p2o1" a={a} k={1} x={470} y={1290} s={2.75} expr="reza" vira={0.45} maoE={[-10, -118]} maoD={[14, -118]}
      objFrente={esp ? <g transform={`translate(${0.45 * 16 + 25 * (1 - 0.16 * 0.45)} -189)`}><circle r={17} fill="#fff7ea" /><ellipse cx={3} rx={8.6} ry={11 * salta(a, M.orando + 0.05, 0.2)} fill={L} /><circle cx={1} cy={-4} r={3} fill="#fff" /><path d="M-10 -18 Q2 -27 14 -19" fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" /></g> : undefined} />
  </g>
  <Brilhos a={a} pts={[[860, 420, 30], [1770, 300, 38], [1760, 780, 26], [940, 820, 22]]} />
</V>; };
// ---------------------------------------------------------------- P2 — Hb 7:25: vive SEMPRE pra pedir
const c2 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p2 - 0.05, C.p2 + 0.34)); return <V>
  <Ceu32 a={a} y={990} /><Luz x={1500} y={520} rx={420} ry={500} />
  <g transform={`translate(${lerp(-500, 560, ent)} 630)`}><Folha26 titulo="HEBREUS 7:25" linhas={[{ txt: "VIVE *SEMPRE*", tam: 112, m: suave(a, M.sempre - 0.05, M.sempre + 0.35) }, { txt: "PRA PEDIR", tam: 112, m: suave(a, M.pedir - 0.05, M.pedir + 0.3) }]} w={820} h={620} rot={-2} /></g>
  <g filter="url(#t2)">
    <Ps id="p2j2" a={a} k={3} x={1560} y={1420} s={3.1} {...JESUS2} expr={a > M.pedir ? "olhos-fechados" : "sorri"} vira={-0.55} incl={-2 + 1.2 * s_(a * 2.4)} maoE={a > M.pedir - 0.1 ? [-14, -180] : [-100, -200]} maoD={a > M.pedir - 0.1 ? [14, -180] : [66, -130]} frente={a > M.pedir - 0.1 ? <Juntas y={-184} /> : undefined} />
    <Ov id="p2o2" a={a} k={1} x={1110} y={1180} s={2.2} expr={a > M.sempre ? "ri" : "fala"} vira={-0.4} olho={[-18, -8]} incl={-3 + 3 * s_(a * 3)} maoE={[-118, -150 + 4 * s_(a * 3)]} maoD={[66, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — quem chega: gente andando pelo caminho claro até ele
const c3 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, C.p3, C.p4 + 0.25)), passo = (f: number) => 16 * abs(s_(a * 7 + f)) * (k < 0.98 ? 1 : 0.2); return <V>
  <Ceu32 a={a} y={840} quente /><Luz x={1600} y={520} rx={480} ry={560} />
  <path d="M1500 900 Q1100 920 -250 1000 L-250 1280 Q900 1120 1760 960 Z" fill="#fff0ae" stroke={L} strokeWidth={5} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M${((a * 260 + i * 370) % 1480) - 40} ${1045 - (((a * 260 + i * 370) % 1480)) * 0.075} l60 -6`} stroke="#fffdf6" strokeWidth={10} strokeLinecap="round" />)}
  <g filter="url(#t2)">
    <Ps id="p2idosa" a={a} k={4} x={lerp(60, 330, k)} y={1075 - passo(0)} s={2.15} {...IDOSA32} expr="sorri" vira={0.7} maoE={[-60, -130]} maoD={[90, -190]} />
    <Bia id="p2bia" a={a} k={5} x={lerp(380, 690, k)} y={1050 - passo(1.6)} s={2.15} expr={a > M.deus ? "sorri" : "calmo"} vira={0.8} maoE={[-70, -140]} maoD={[92, -200]} />
    <Ps id="p2men" a={a} k={6} x={lerp(700, 1030, k)} y={1060 - 26 * abs(s_(a * 8))} s={1.6} tunica="#f0a868" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" expr="sorri" vira={0.8} maoE={[-90, -270]} maoD={[100, -270]} />
    <Ps id="p2j3" a={a} k={2} x={1560} y={1130} s={2.65} {...JESUS2} expr="sorri" vira={-0.65} incl={-3} maoE={[-118, -212 + 4 * s_(a * 4)]} maoD={[112, -200]} />
    <Ov id="p2o3" a={a} k={1} x={lerp(980, 1250, k)} y={1190} s={1.55} expr="ri" vira={0.7} pulo={30 * abs(s_(a * 8))} maoE={[-80, -150]} maoD={[104, -180]} />
  </g>
  <Brilhos a={a} pts={[[1230, 330, 34], [1840, 280, 30], [1100, 520, 22]]} />
</V>; };
// ---------------------------------------------------------------- P4 — SEMPRE.
const c4 = (a: number) => <V>
  <Ceu32 a={a} y={990} quente /><Luz x={1320} y={480} rx={560} ry={560} />
  <g filter="url(#t2)">
    <Ps id="p2j4" a={a} k={2} x={1430} y={1530} s={3.5} {...JESUS2} expr="olhos-fechados" incl={-4} vira={-0.2} maoE={[-16, -172]} maoD={[16, -172]} frente={<Juntas y={-176} />} />
    <Ov id="p2o4" a={a} k={1} x={360} y={1360} s={2.6} expr={a > M.sempre2 ? "ri" : "surpresa"} vira={0.6} olho={[20, -10]} ss={amassa(a, [M.sempre2], 0.09, 0.3)} maoE={[-70, -100]} maoD={[110, -170]} />
  </g>
  {a >= M.sempre2 && <Impacto a={a} de={M.sempre2} x={700} y={520} r={420} n={14} />}
  <Placa x={640} y={470} w={820} rot={-3} linhas={[["*SEMPRE.*", 190]]} s={salta(a, M.sempre2 - 0.08, 0.22)} />
</V>;
// ---------------------------------------------------------------- P5 — a ceia (flashback)
const Ceia: React.FC<{ a: number; id: string; jx?: number }> = ({ a, id, jx }) => <SalaCeia2 a={a} id={id} jx={jx} />;
const c5 = (a: number) => { const peito = suave(a, M.quer + 0.5, M.pedro); return <V>
  <Ceia a={a} id="p2w5" jx={900} />
  <g filter="url(#t2)">
    <Ps id="p2d5a" a={a} k={4} x={230} y={1250} s={2.3} {...DISC32[1]} expr="calmo" vira={0.6} />
    <Ps id="p2pe5" a={a} k={3} x={640} y={1270 - 30 * peito} s={2.45} {...PEDRO32} expr={peito > 0.5 ? "firme" : "sorri"} vira={0.4} incl={-4 * peito} maoD={[lerp(66, 8, peito), lerp(-130, -186, peito)]} />
    <Ps id="p2d5b" a={a} k={5} x={1110} y={1250} s={2.25} {...DISC32[2]} expr="sorri" vira={-0.3} />
    <Ps id="p2j5" a={a} k={2} x={1540} y={1270} s={2.55} {...JESUS2} expr="calmo" vira={-0.6} incl={-3} maoE={[-70, -150]} maoD={[40, -148]} />
    <Mesa x0={90} x1={1800} y0={900} alt={130} cor="#c98f5a" />
    <g transform="translate(905 890)"><LamparinaApagada2 a={a} s={1.6} /></g>
    {[[420, 892], [1310, 894]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`} stroke={L} strokeWidth={4.5} strokeLinejoin="round"><path d="M-62 -16 C-60 -52 56 -54 62 -16 C58 2 -58 2 -62 -16 Z" fill="#dba460" /><path d="M76 -62 L124 -62 L112 -22 L106 -18 L106 -2 L122 2 L78 2 L94 -2 L94 -18 L88 -22 Z" fill="#b9793f" /></g>)}
    <Ov id="p2o5" a={a} k={1} x={1300} y={1290} s={1.75} expr={a > M.pedro - 0.3 ? "surpresa" : "doce"} vira={-0.6} olho={[-20, -10]} maoE={[-86, -140]} maoD={[50, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — Pedro de peito estufado; a ovelha revira o olho
const c6 = (a: number) => { const b = salta(a, M.nunca - 0.3, 0.26), r = k01(a, M.nunca + 0.1, M.nunca + 1.1), g = -Math.PI + r * Math.PI * 2; return <V>
  <Ceia a={a} id="p2w6" jx={1010} />
  <g filter="url(#t2)">
    <Ps id="p2pe6" a={a} k={3} x={640} y={1500} s={3.05} {...PEDRO32} larg={1.14} expr={a > M.nunca - 0.2 && a < M.nunca + 1.4 ? "fala" : "firme"} boca={boca(a, "I1c")} vira={0.45} incl={-6 + 1.4 * s_(a * 5)} maoE={[-84, -130]} maoD={[6 + 6 * s_(a * 9), -180]} />
    <Ps id="p2j6" a={a} k={2} x={1600} y={1430} s={2.65} {...JESUS2} expr="calmo" vira={-0.75} incl={-6} maoE={[-30, -140]} maoD={[30, -140]} />
    <Mesa x0={60} x1={1860} y0={940} alt={120} cor="#c98f5a" />
    <g transform="translate(1130 930)"><LamparinaApagada2 a={a} s={1.7} /></g>
    <Ov id="p2o6" a={a} k={1} x={250} y={1300} s={2.35} expr="firme" vira={0.35} olho={r > 0 && r < 1 ? [22 * Math.cos(g), 22 * s_(g)] : r >= 1 ? [20, -20] : [20, 0]} incl={-6 * suave(a, M.nunca + 0.2, M.nunca + 0.8)} orelha={0.4} maoE={[-70, -70]} maoD={[60, -96]} />
  </g>
  <Balao x={1270} y={330} w={720} h={260} tam={88} ponta={[830, 660]} txt={["NUNCA VOU", "TE *DEIXAR*"]} s={b} rot={2} />
</V>; };
// ---------------------------------------------------------------- P7 — Jesus olha com carinho: ele já sabia
const c7 = (a: number) => { const q = suave(a, M.sabia - 0.2, M.sabia + 0.3); return <V>
  <Ceia a={a} id="p2w7" jx={820} />
  <Luz x={1330} y={520} rx={460} ry={520} o={0.55} cor="#fff3bf" />
  <g filter="url(#t2)">
    <Ps id="p2pe7" a={a} k={3} x={440} y={1500} s={2.5} {...PEDRO32} larg={1.1} expr="sorri" vira={0.4} incl={-4} maoD={[10, -176]} />
    <Ps id="p2j7" a={a} k={2} x={1340} y={1690} s={3.9} {...JESUS2} expr="calmo" vira={-0.8} incl={lerp(0, -8, q)} maoE={[-22, -168]} maoD={[22, -168]} />
    <Mesa x0={60} x1={900} y0={950} alt={120} cor="#c98f5a" />
    <Ov id="p2o7" a={a} k={1} x={800} y={1260} s={1.95} expr={a > M.cair - 0.1 ? "triste" : "surpresa"} vira={0.7} olho={[22, -16]} orelha={0.5 * suave(a, M.cair - 0.1, M.cair + 0.2)} maoE={[-46, -110]} maoD={[30, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — "sabe o que ele falou?": a mão no ombro
const c8 = (a: number) => { const m = Easing.out(Easing.back(1.2))(k01(a, M.sabe + 0.1, M.falou)); return <V>
  <Ceia a={a} id="p2w8" jx={300} />
  <g filter="url(#t2)">
    <Ps id="p2pe8" a={a} k={3} x={800} y={1340} s={2.75} {...PEDRO32} expr={m > 0.8 ? "espanto" : "calmo"} vira={lerp(0, 0.75, suave(a, M.falou - 0.4, M.falou))} />
    <Ps id="p2j8" a={a} k={2} x={1360} y={1340} s={2.85} {...JESUS2} expr="calmo" vira={-0.75} incl={-4} maoE={[lerp(-60, -152, m), lerp(-130, -214, m)]} maoD={[60, -136]} />
    <Mesa x0={60} x1={1860} y0={950} alt={120} cor="#c98f5a" />
    <g transform="translate(1720 940)"><LamparinaApagada2 a={a} s={1.6} /></g>
    <Ov id="p2o8" a={a} k={1} x={290} y={1240} s={2.3} expr="surpresa" vira={0.7} olho={[22, -14]} incl={lerp(0, 10, suave(a, M.sabe, M.falou))} maoE={[-50, -90]} maoD={[96, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — J1: "eu orei por você" (Lc 22:32)
const c9 = (a: number) => { const f = suave(a, M.fe - 0.1, M.fe + 0.3); return <V>
  <Ceia a={a} id="p2w9" jx={200} />
  <Luz x={1100} y={560} rx={760} ry={520} o={0.7} cor="#fff3bf" />
  <g filter="url(#t2)">
    <Ps id="p2pe9" a={a} k={3} x={720} y={1540} s={3.1} {...PEDRO32} expr={a > M.fe ? "triste" : "calmo"} vira={0.7} incl={2} maoE={[-50, -130]} maoD={[30, -150]} />
    <Ps id="p2j9" a={a} k={2} x={1360} y={1550} s={3.35} {...JESUS2} expr="fala" boca={boca(a, "J1")} vira={-0.65} incl={-5 + 1.2 * s_(a * 3)} maoE={[-146, -212 + 3 * s_(a * 3)]} maoD={[a > M.pra - 0.1 ? 22 : 66, a > M.pra - 0.1 ? -176 : -130]} />
    <Ov id="p2o9" a={a} k={1} x={320} y={1270} s={2.1} expr={a > M.fe ? "doce" : "surpresa"} vira={0.7} olho={[22, -14]} incl={4} maoE={[-14, -120]} maoD={[18, -120]} />
  </g>
  <g transform="translate(722 868)"><Chama2 a={a} s={0.5 * salta(a, M.fe - 0.08, 0.3)} /></g>
  <Ref26 x={1660} y={150} txt="LC 22:32" s={1.2 * salta(a, M.orei - 0.05, 0.3)} rot={2} />
  {f > 0 && <Brilhos a={a} pts={[[520, 860, 28], [930, 800, 34], [900, 1000, 22]]} />}
</V>; };
// ---------------------------------------------------------------- P10 — ele orou ANTES: a placa é fincada
const Estrada: React.FC<{ a: number; y?: number }> = ({ a, y = 940 }) => <><Ceu32 a={a} y={1500} quente /><path d={`M-200 ${y - 140} Q600 ${y - 200} 1100 ${y - 130} T2120 ${y - 150} L2120 1300 L-200 1300 Z`} fill="#bcd68e" stroke={L} strokeWidth={5} /><path d={`M-200 ${y} L2120 ${y - 16} L2120 ${y + 130} L-200 ${y + 150} Z`} fill="#fbeec6" stroke={L} strokeWidth={5} /></>;
const c10 = (a: number) => { const q = Easing.in(Easing.quad)(k01(a, FINCA - 0.26, FINCA)), y = lerp(330, 650, q), pux = a < FINCA - 0.26 ? -20 * suave(a, C.p10, FINCA - 0.26) : 0; return <V>
  <Estrada a={a} y={1010} />
  <g filter="url(#t2)">
    <g transform={`translate(930 ${y + pux}) rotate(${a < FINCA ? -6 + 5 * q : 2.5 * Math.exp(-6 * (a - FINCA)) * s_((a - FINCA) * 34)})`}><PlacaChao2 txt="ORAÇÃO" w={600} alt={390} tam={150} /></g>
    {a >= FINCA && <path d="M850 1092 q40 -40 80 -10 q40 -40 90 6 q-90 26 -170 4 Z" fill="#c9a56c" stroke={L} strokeWidth={5} strokeLinejoin="round" />}
    <Ps id="p2j10" a={a} k={2} x={1520} y={1400} s={2.85} {...JESUS2} expr={a > FINCA + 0.1 ? "sorri" : "calmo"} vira={-0.55} incl={a > FINCA ? -4 : 3} maoE={[-96, (y + pux - 1400) / 2.85 + 6]} maoD={a > FINCA + 0.3 ? [66, -130] : [-10, -200]} />
    <Ov id="p2o10" a={a} k={1} x={360} y={1220} s={2.35} expr={a > FINCA ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} pulo={a > FINCA && a < FINCA + 0.35 ? 46 * s_(Math.PI * (a - FINCA) / 0.35) : 0} maoE={[-80, -170]} maoD={[112, -168]} />
  </g>
  <Poeira a={a} de={FINCA} x={930} y={1090} s={1.6} />
  <Impacto a={a} de={FINCA} x={930} y={650} r={360} n={12} />
</V>; };
// ---------------------------------------------------------------- P11 — a linha do tempo: antes do erro, do choro, da ajuda
const MX = [250, 720, 1190, 1660];
const c11 = (a: number) => { const t = [C.p11, M.erro, M.choro, M.pdir];
  const ox = lerp(lerp(lerp(330, 640, suave(a, C.p11, M.erro + 0.05)), 1110, suave(a, M.choro - 0.55, M.choro)), 1520, suave(a, M.pdir - 0.5, M.pdir + 0.1));
  const andando = (a < M.erro) || (a > M.choro - 0.55 && a < M.choro) || (a > M.pdir - 0.5 && a < M.pdir + 0.1);
  const pal: [string, number, number, number, number][] = [["*ERRO*", MX[1], M.erro, M.choro - 0.12, 420], ["*CHORO*", MX[2], M.choro, M.antes2 + 2.2, 500], ["*AJUDA*", MX[3], M.ajuda - 0.55, 999, 480]];
  return <V>
    <Estrada a={a} y={880} />
    <g filter="url(#t2)">
      {[[80, 800], [470, 790], [960, 786], [1430, 780], [1850, 776]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-34 8 q4 -34 14 -6 q6 -48 18 -2 q10 -36 18 0 q14 -24 16 8 Z" fill="#8fbb6a" stroke={L} strokeWidth={4} strokeLinejoin="round" />{i % 2 === 0 && <><circle cx={46} cy={-4} r={12} fill="#fffaf0" stroke={L} strokeWidth={3.5} /><circle cx={46} cy={-4} r={4} fill="#f2c94c" /></>}</g>)}
      {[[190, 1070], [760, 1040], [1310, 1085], [1780, 1030]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={34} ry={14} fill="#e3cf9c" stroke={L} strokeWidth={4} />)}
      <path d={`M${MX[0]} 850 L${MX[3]} 838`} stroke={L} strokeWidth={22} strokeLinecap="round" /><path d={`M${MX[0]} 850 L${lerp(MX[0], MX[3], k01(a, C.p11, M.ajuda))} ${lerp(850, 838, k01(a, C.p11, M.ajuda))}`} stroke="#f2c94c" strokeWidth={12} strokeLinecap="round" />
      {(["oracao", "erro", "choro", "ajuda"] as const).map((tp, i) => <g key={tp} transform={`translate(${MX[i]} ${555 - i * 3})`}><Marco2 tipo={tp} a={a} aceso={i === 0 ? 1 : suave(a, t[i] - 0.08, t[i] + 0.1)} /></g>)}
      <g transform={`translate(${MX[0] + 80} 470) rotate(${6 * s_(a * 3)})`}><Chama2 a={a} s={0.42} /></g>
      <Ov id="p2o11" a={a} k={1} x={ox} y={1200} s={2.05} expr={andando ? "feliz" : "surpresa"} vira={andando ? 0.7 : 0.15} olho={andando ? [20, -8] : [6, -22]} passo={andando ? s_(a * 13) : 0} pulo={andando ? 14 * abs(s_(a * 13)) : 0} maoE={[-84, -120]} maoD={[92, -140]} />
    </g>
    {pal.map(([tx, x, de, ate, wd]) => a < ate ? <Placa key={tx} x={Math.min(x, 1600)} y={300} w={wd} rot={-3} linhas={[[tx, 130]]} s={salta(a, de - 0.06, 0.2)} /> : null)}
  </V>;
};
// ---------------------------------------------------------------- P12 — o galo cantou: três vezes
const c12 = (a: number) => { const ts = [M.tres - 0.04, M.vezes - 0.02, M.vezes + 0.34], canta = Math.max(...ts.map((t) => (a >= t && a < t + 0.24 ? s_(Math.PI * (a - t) / 0.24) : 0))), sobe = suave(a, C.p12, C.p13); return <V>
  <Ceu32 a={a} y={1500} quente />
  <g transform={`translate(1480 ${lerp(640, 470, sobe)})`}><Luz x={0} y={0} rx={330} ry={330} cor="#fff1a8" o={0.95} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + a * 6})`} d="M190 -14 L300 0 L190 14 Z" fill="#f2c94c" stroke={L} strokeWidth={4} strokeLinejoin="round" />)}<circle r={170} fill="#ffe27a" stroke={L} strokeWidth={6} /></g>
  <rect x={-200} y={960} width={2320} height={400} fill="#ddc69a" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <Muro2 x={1010} y={720} />
    <g transform="translate(1340 690)"><Galo2 a={a} canta={canta} s={1.5} /></g>
    <Ps id="p2pe12" a={a} k={3} x={440} y={1360} s={2.6} {...PEDRO32} expr={a > ts[0] ? "chora" : "espanto"} vira={a > ts[0] + 0.1 ? -0.2 : 0.8} incl={-12 * suave(a, ts[0], ts[2])} lagrima={k01(a, ts[1], ts[2] + 0.3)} maoE={[-34, -190 - 40 * suave(a, ts[0], ts[2])]} maoD={[34, -190 - 40 * suave(a, ts[0], ts[2])]} />
    <Ov id="p2o12" a={a} k={1} x={820} y={1200} s={1.85} expr="triste" vira={a > ts[0] ? -0.7 : 0.6} olho={a > ts[0] ? [-20, -10] : [20, -20]} orelha={0.6} maoE={[-116, -116]} maoD={[40, -96]} />
  </g>
  {ts.map((t, i) => a >= t && <g key={i}><g fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" opacity={1 - k01(a, t + 0.1, t + 0.35)}>{[0, 1, 2].map((j) => <path key={j} d={`M${1120 - j * 46} ${330 + j * -8} q-30 46 0 92`} />)}</g>
    <g transform={`translate(${1010 + i * 190} 190) scale(${salta(a, t, 0.2)}) rotate(${(i - 1) * 7})`}><circle r={74} fill="#fffaf0" stroke={L} strokeWidth={7} /><text y={36} fontSize={104} fontFamily={FONTE.titulo} fill="#c8392b" textAnchor="middle">{i + 1}</text></g></g>)}
</V>; };
// ---------------------------------------------------------------- P13 — chorou
const c13 = (a: number) => { const d = suave(a, M.chorou, M.chorou + 0.5); return <V>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#f6e4bc" /><Muro2 x={-220} y={420} /><Luz x={1000} y={430} rx={520} ry={460} o={0.6} />
  <g filter="url(#t2)">
    <Ps id="p2pe13" a={a} k={3} x={1100} y={1600} s={3.7} {...PEDRO32} expr="chora" vira={-0.3} incl={-9 + 1.2 * s_(a * 9)} lagrima={(a * 1.5) % 1} maoE={[-24, -172]} maoD={[24, -172]} />
    <Ov id="p2o13" a={a} k={1} x={430} y={1330} s={2.7} expr="triste" vira={0.7} olho={[22, -16]} orelha={0.7} incl={lerp(0, 8, d)} maoE={[-60, -80]} maoD={[lerp(70, 122, d), lerp(-90, -172, d)]} objD={<path d="M-8 -20 Q30 -34 52 -12 L40 34 Q28 18 16 36 Q8 14 -10 24 Z" fill="#a9d6ea" stroke={L} strokeWidth={4} strokeLinejoin="round" />} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — semanas depois: de pé
const c14 = (a: number) => { const up = Easing.out(Easing.back(1.5))(k01(a, M.pe - 0.14, M.pe + 0.2)); return <V>
  <Jerusalem2 a={a} />
  <Luz x={1250} y={520} rx={400} ry={520} o={0.8 * up} cor="#fff3bf" />
  <g filter="url(#t2)">
    <Degraus2 x={1250} y={930} />
    <Ps id="p2pe14" a={a} k={3} x={1250} y={lerp(1210, 955, up)} s={2.45} {...PEDRO32} expr={a > M.pe - 0.1 ? "sorri" : "triste"} vira={-0.3} incl={lerp(-9, 0, up)} maoE={[lerp(-24, -110, up), lerp(-150, -226, up)]} maoD={[lerp(24, 100, up), lerp(-150, -130, up)]} />
    {[0, 1, 2, 3, 4].map((i) => { const k = k01(a, M.semanas - 0.2 + i * 0.14, M.semanas + 0.75 + i * 0.14); return k <= 0 || k >= 1 ? null : <g key={i} transform={`translate(${lerp(820, 2080, k)} ${330 - 210 * s_(Math.PI * k) + i * 14}) rotate(${k * 500 + i * 30}) scale(1.3)`}><rect x={-60} y={-70} width={120} height={140} rx={8} fill="#fffaf0" stroke={L} strokeWidth={5} /><rect x={-60} y={-70} width={120} height={36} fill="#d8553f" stroke={L} strokeWidth={5} />{[0, 1, 2].map((r) => <path key={r} d={`M-38 ${-6 + r * 26} h76`} stroke={L} strokeWidth={5} strokeDasharray="14 12" />)}</g>; })}
    <Ov id="p2o14" a={a} k={1} x={520} y={1190} s={2.3} expr={a > M.pe ? "ri" : "surpresa"} vira={0.7} olho={[22, -14]} pulo={a > M.pe ? 40 * abs(s_((a - M.pe) * 7)) : 0} maoE={a > M.pe ? [-96, -196] : [-60, -90]} maoD={a > M.pe ? [96, -196] : [70, -110]} />
  </g>
  <Placa x={560} y={400} w={880} rot={-3} linhas={[["SEMANAS *DEPOIS*", 100]]} s={a < M.pe - 0.15 ? salta(a, M.semanas - 0.1, 0.22) : 0} />
</V>; };
// ---------------------------------------------------------------- P15 — falando pra três mil
const CORES = ["#c8674c", "#7fa36b", "#d8b04e", "#b98bb0", "#6f93b8", "#8d7a63", "#b0644a", "#6fab8a"];
const Multidao: React.FC<{ a: number; viva: number }> = ({ a, viva }) => <g>{[[690, 0.85, 12, 0], [800, 1.08, 9, 40], [960, 1.4, 6, -20]].map(([y, s, n, dx], f) => <g key={f}>{Array.from({ length: n }, (_, i) => { const id = f * 20 + i, x = dx - 40 + (i * 1090) / (n - 1), v = a > viva && (id % 3 === 0); return <Ps key={i} id={`p2m${id}`} a={a} k={id} x={x} y={y + 14 * s_(id * 2.7) - 8 * abs(s_(a * 4 + id))} s={s} {...DISC32[(id * 3) % 4]} tunica={CORES[(id * 5) % 8]} mulher={id % 4 === 1} barba={id % 4 === 1 ? "nenhuma" : DISC32[(id * 3) % 4].barba} cabeloTipo={id % 4 === 1 ? "longo" : DISC32[(id * 3) % 4].cabeloTipo} expr={v ? "sorri" : "espanto"} vira={0.8} maoE={v ? [-96, -290] : [-60, -130]} maoD={v ? [96, -290] : [66, -130]} />; })}</g>)}</g>;
const c15 = (a: number) => <V>
  <Jerusalem2 a={a} />
  <Luz x={1520} y={560} rx={360} ry={500} o={0.75} cor="#fff3bf" />
  <g filter="url(#t2)">
    <Multidao a={a} viva={M.mil} />
    <Degraus2 x={1550} y={965} />
    <Ps id="p2pe15" a={a} k={3} x={1530} y={990} s={2.0} {...PEDRO32} expr="fala" boca={boca(a, "I1d2")} vira={-0.7} incl={2 * s_(a * 5)} maoE={[-126, -228 + 10 * s_(a * 5)]} maoD={[92, -270 - 10 * s_(a * 5)]} />
    <Ov id="p2o15" a={a} k={1} x={1110} y={1200} s={1.55} expr="ri" vira={0.7} olho={[22, -20]} pulo={36 * abs(s_(a * 7))} maoE={[-96, -200]} maoD={[96, -200]} />
  </g>
  <Placa x={1400} y={152} w={880} rot={-2} linhas={[["3 MIL *PESSOAS*", 108]]} s={salta(a, M.tresmil - 0.08, 0.22)} />
</V>;
// ---------------------------------------------------------------- P16 — a fé dele não acabou
const c16 = (a: number) => { const ch = salta(a, M.fed - 0.1, 0.35); return <V>
  <Ceu32 a={a} y={1500} quente /><Luz x={1060} y={600} rx={620} ry={560} o={0.9} cor="#fff3bf" />
  <g filter="url(#t2)">
    <Ps id="p2pe16" a={a} k={3} x={1100} y={1560} s={3.6} {...PEDRO32} expr={a > M.acabou ? "sorri" : "calmo"} vira={-0.15} incl={-3} maoE={[-74, -150]} maoD={[30, -150]} />
    <g transform="translate(1085 872)"><Chama2 a={a} s={ch * (1 + 0.12 * suave(a, M.acabou, M.acabou + 0.3))} /></g>
    <Ov id="p2o16" a={a} k={1} x={430} y={1320} s={2.6} expr={a > M.fed ? "doce" : "surpresa"} vira={0.7} olho={[22, -14]} incl={5} maoE={[-40, -110]} maoD={[80, -150]} />
  </g>
  {a > M.fed && <Brilhos a={a} pts={[[720, 420, 36], [1530, 330, 40], [1650, 760, 30], [820, 760, 24]]} />}
</V>; };
// ---------------------------------------------------------------- P17/P18/P19 — o dia sem oração; alguém orou por você
const QuartoCena: React.FC<{ a: number; id: string; rev: number; oy?: number }> = ({ a, id, rev, oy = 1170 }) => {
  const tenta = (t: number) => suave(a, t, t + 0.34) - suave(a, t + 0.46, t + 0.85);
  const j = Math.max(tenta(M.naoc - 0.55), tenta(M.conseg + 0.02) * 0.85, tenta(M.conseg + 0.86) * 0.6), caiu = suave(a, M.orar + 0.1, M.orar + 0.5);
  const olha = a > M.ele - 0.1;
  return <>
    <QuartoHoje2 a={a} id={id} />
    <g opacity={rev}><Luz x={1500} y={560} rx={430} ry={560} cor="#fff1a8" o={0.95} /><path d="M1300 -200 L1700 -200 L1900 930 L1130 930 Z" fill="#fff3bf" opacity={0.5} /></g>
    <g filter="url(#t2)">
      <g transform="translate(620 895)"><Cama2 parte="tras" /></g>
      {(() => { const mx = lerp(lerp(62, 31, j), 46, caiu), my = lerp(lerp(-140, -182, j), -146, caiu), treme = j > 0.5 ? 2.5 * s_(a * 34) : 0; return <Rafa id={`${id}r`} a={a} k={3} x={620} y={1190} s={2.45} expr={olha ? "espanto" : "triste"} vira={olha ? 0.75 : 0} incl={olha ? 3 : -6 - 4 * caiu} maoE={[-mx, my + treme]} maoD={[mx, my - treme]} frente={<g>{[-1, 1].map((l) => <circle key={l} cx={l * (mx - 9)} cy={my - l * treme} r={13} fill="#d8a077" stroke={L} strokeWidth={4} />)}</g>} />; })()}
      <g transform="translate(620 895)"><Cama2 parte="frente" pernas="#4f6f95" /></g>
      {rev > 0 && <g opacity={rev}><Ps id={`${id}j`} a={a} k={2} x={1500} y={1330} s={2.85} {...JESUS2} expr={olha ? "calmo" : "olhos-fechados"} vira={olha ? -0.7 : -0.3} incl={-5 + s_(a * 2)} maoE={[-15, -174]} maoD={[15, -174]} frente={<Juntas y={-178} />} /></g>}
      <Ov id={`${id}o`} a={a} k={1} x={1030} y={oy} s={1.75} expr={a > M.ele - 0.1 ? "doce" : a > M.alguem ? "surpresa" : "triste"} vira={a > M.alguem ? 0.75 : -0.7} olho={a > M.alguem ? [22, -14] : [-20, -10]} orelha={a > M.alguem ? 0 : 0.6} maoE={a > M.alguem ? [-40, -100] : [-122, -130]} maoD={a > M.ele - 0.1 ? [110, -176] : [50, -96]} />
    </g>
    {rev > 0.5 && <Brilhos a={a} pts={[[1220, 330, 30], [1800, 300, 40], [1830, 760, 28], [1290, 720, 20]]} />}
  </>;
};
const c17 = (a: number) => <V><QuartoCena a={a} id="p2q7" rev={0} /></V>;
const c18 = (a: number) => <V><QuartoCena a={a} id="p2q8" rev={0} oy={1095} /></V>;
const c19 = (a: number) => <V><QuartoCena a={a} id="p2q9" rev={suave(a, M.alguem - 0.05, M.alguem + 0.6)} /></V>;

export const PLANOS_2: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.06, 960, 540, 1100, 540), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 800, 600), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.07, 960, 540, 1250, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1050, 620), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 1080, 600), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [FINCA], 11, 0.3), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 900, 560, 1060, 560), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1040, 520), cena: c12 },
  { de: C.p13, cam: push(1.02, 1.08, 960, 560, 1000, 600), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1150, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.07, 960, 560, 1060, 620), cena: c16 },
  { de: C.p17, cam: push(1.08, 1.13, 800, 600, 780, 600), cena: c17 },
  { de: C.p18, cam: push(1.45, 1.51, 710, 662, 700, 668), cena: c18 },
  { de: C.p19, cam: (a) => camEntre(a, C.p19, C.p19 + 1.3, [1.45, 760, 600], [1.0 + 0.04 * suave(a, M.efoi - 0.2, INI.cta), 960, 540]), cena: c19 },
];
export const APOIO_2: Ap[] = [
  { t: M.sabia - 0.05, txt: "E ELE JÁ *SABIA*", ate: C.p8 - 0.06 }, { t: M.fe - 0.05, txt: "ELE OROU ANTES DA *QUEDA*", ate: C.p10 - 0.06 },
  { t: M.caiu - 0.05, txt: "PEDRO *CAIU* MESMO", ate: C.p14 - 0.06 }, { t: M.soque - 0.05, txt: "MAS NÃO FICOU *NO CHÃO*", ate: C.p16 - 0.06 }, { t: M.acabou - 0.05, txt: "A FÉ DELE *NÃO ACABOU*", ate: C.p17 - 0.06 },
  { t: M.naoc - 0.05, txt: "NEM UMA *PALAVRA* SAÍA", ate: C.p19 - 0.06 }, { t: M.por - 0.05, txt: "VOCÊ NÃO FICOU *SEM ORAÇÃO*", ate: INI.cta - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: C.p1 + 0.05, sfx: "coral_brilho", forca: 0.4 }, { t: M.orando + 0.05, sfx: "pop", forca: 0.3 }, { t: C.p2, sfx: "pagina", forca: 0.45 }, { t: M.sempre, sfx: "marca_texto", forca: 0.4 }, { t: C.p3, sfx: "passaros", forca: 0.3 },
  { t: M.sempre2, sfx: "impacto_luz", forca: 0.5 }, { t: C.p5, sfx: "whoosh", forca: 0.4 }, { t: M.nunca - 0.3, sfx: "pop", forca: 0.4 }, { t: M.nunca + 0.2, sfx: "boing", forca: 0.3 }, { t: M.falou - 0.15, sfx: "abraco", forca: 0.35 }, { t: M.fe - 0.08, sfx: "luz", forca: 0.4 },
  { t: FINCA, sfx: "tum", forca: 0.6 }, { t: M.erro, sfx: "ding", forca: 0.35 }, { t: M.choro, sfx: "ding", forca: 0.35 }, { t: M.ajuda - 0.55, sfx: "ding", forca: 0.4 },
  { t: M.tres - 0.04, sfx: "sino", forca: 0.35 }, { t: M.vezes - 0.02, sfx: "sino", forca: 0.35 }, { t: M.vezes + 0.34, sfx: "sino", forca: 0.35 }, { t: M.chorou + 0.1, sfx: "gota", forca: 0.45 }, { t: M.semanas - 0.15, sfx: "papel_arranca", forca: 0.4 }, { t: M.pe, sfx: "whoosh", forca: 0.4 },
  { t: C.p15, sfx: "multidao", forca: 0.35 }, { t: M.fed - 0.1, sfx: "luz", forca: 0.45 }, { t: M.conseg + 0.3, sfx: "pano", forca: 0.3 }, { t: M.alguem, sfx: "coral_brilho", forca: 0.5 }, { t: M.ele, sfx: "coracao", forca: 0.4 },
];
