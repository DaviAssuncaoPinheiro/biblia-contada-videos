// Ep. 37 — PARTE 5: item 3, "O QUE VOCÊ TÁ FAZENDO AQUI?" (I3–I3g). Elias, a rainha, o zimbro, o pão, o sussurro, os sete mil e o banco da rodoviária.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { ANJO33, Balao, Bia, Brisa37, Deserto37, ELIAS37, FundoRaios, J27, JESUS2, Pao35, Placa, Rafa, RAINHA37, Zimbro37 } from "./kit37";
import { Banco5, Bilhete5, Contador5, Foguinho5, Jarra5, Mala5, Multidao5, NoBanco5, Pedrinhas5, PlacaOv5, Rodoviaria5, Sentado5, Vapor5, Vento5 } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs, J = J27;
const P = {
  tres: w("I3", "Três:"), fazendo: w("I3", "fazendo"), elias: w("I3b", "Elias"), quatro: w("I3b", "quatrocentos"), prof: w("I3b", "profetas"), soz: w("I3b", "sozinho."), uma: w("I3b", "uma"), eele: w("I3b", "E", 2), corr: w("I3b", "correndo."),
  sentou: w("I3c", "Sentou"), arvore: w("I3c", "árvore,"), falou: w("I3c", "falou:"), chega: w("I3c", "chega,"), eu: w("I3c", "Eu"),
  deus: w("I3d", "E"), bronca: w("I3d", "bronca."), mandou: w("I3d", "Mandou"), com: w("I3d", "com"), pao: w("I3d", "pão"), duas: w("I3d", "Duas"), come: w("I3d", "Come,"), longa: w("I3d", "longa."),
  la: w("I3e", "Lá"), vento: w("I3e", "vento"), terre: w("I3e", "Um", 2), fogo: w("I3e", "Fogo."), edeus: w("I3e", "E"), bem: w("I3e", "bem"), oque: w("I3e", "o"), elias2: w("I3e", "Elias?"), eele2: w("I3e", "E", 2), so: w("I3e", "só"),
  soq: w("I3f", "Só"), tinha: w("I3f", "Tinha"), sete: w("I3f", "sete"), eleq: w("I3f", "Ele"),
  talvez: w("I3g", "Talvez"), lugar: w("I3g", "lugar"), come2: w("I3g", "Come."), desc: w("I3g", "Descansa."), volta: w("I3g", "volta."), voce: w("I3g", "Você", 2), sozinho: w("I3g", "sozinho."),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.elias), p3: c(P.quatro), p4: c(P.soz), p5: c(P.uma), p6: c(P.eele), p7: c(P.sentou), p8: c(P.falou), p9: c(P.eu), p10: c(P.deus), p11: c(P.mandou), p12: c(P.com), p13: c(P.duas), p14: c(P.come),
  p15: c(P.la), p16: c(P.terre), p17: c(P.edeus), p18: c(P.bem), p19: c(P.oque), p20: c(P.eele2), p21: c(P.soq), p22: c(P.tinha), p23: c(P.eleq), p24: c(P.talvez), p25: c(P.lugar), p26: c(P.come2), p27: D(P.volta - 0.2), p28: c(P.voce),
};
const E = ELIAS37;
const MOLETOM = <g><path d="M-44 -232 Q0 -196 44 -232 Q36 -208 0 -198 Q-36 -208 -44 -232 Z" fill="#c9702f" stroke={L} strokeWidth={3.8} strokeLinejoin="round" /><path d="M-14 -204 q-4 24 -2 44 M14 -204 q4 24 2 44" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number }> = ({ x, y, rx, ry = rx, op = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff3bf" opacity={op} filter="url(#bri2)" />;
const Zs: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <g>{[0, 1, 2].map((i) => { const p = (a * 0.55 + i / 3) % 1; return <path key={i} transform={`translate(${x + 130 * p} ${y - 170 * p}) scale(${0.6 + p * 0.7})`} d="M-20 -20 L20 -20 L-20 20 L20 20" fill="none" stroke="#4f7397" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={1 - p * 0.8} />; })}</g>;

// ---------------------------------------------------------------- P1 — a pergunta em placa
const c1 = (a: number) => <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5a" a={a} k={2} x={1270} y={1560} s={3.1} {...E} expr="espanto" vira={-0.25} olho={[-10, -20]} incl={5 * s_(a * 3)} maoE={[-60, -120]} maoD={[54, lerp(-130, -240, suave(a, P.fazendo - 0.3, P.fazendo + 0.2))]} />
    <Ov id="p5o1" a={a} k={1} x={430} y={1070} s={2.1} expr="fala" vira={0.5} olho={[20, -18]} maoE={[-70, -90]} maoD={[108, -200 - 10 * s_(a * 9)]} />
  </g>
  <Placa x={1430} y={230} w={860} rot={-2} linhas={[["O QUE VOCÊ TÁ", 104], ["*FAZENDO AQUI?*", 116]]} s={salta(a, INI.i3 + 0.1, 0.3, 1.3)} />
</V>;
// ---------------------------------------------------------------- P2 — Elias, firme
const c2 = (a: number) => <V>
  <FundoRaios a={a} cx={840} cy={520} />
  <g filter="url(#t2)">
    <Ps id="p5b" a={a} k={2} x={840} y={lerp(1600, 1530, suave(a, C.p2, C.p2 + 0.4))} s={3.45} {...E} expr="firme" vira={0.3} maoE={[-94, -140]} maoD={[94, -140]} />
    <Ov id="p5o2" a={a} k={1} x={1490} y={1060} s={2.15} expr="firme" vira={-0.4} olho={[-22, -10]} incl={-4} maoE={[-84, -112]} maoD={[84, -112]} pulo={12 * abs(s_(a * 8))} />
  </g>
</V>;
// ---------------------------------------------------------------- P3 — um contra 450
const c3 = (a: number) => { const n = Math.round(450 * Easing.out(Easing.quad)(k01(a, P.quatro - 0.05, P.prof))); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <Multidao5 a={a} bravo filas={[0, 1, 2, 3, 4].map((j) => ({ y: 660 + j * 100, s: 0.56 + j * 0.09, x0: 1000 - j * 15, x1: 1900, n: 13 - j, k: salta(a, C.p3 + j * 0.09, 0.3, 1.2) }))} />
    <Ps id="p5c" a={a} k={2} x={440} y={1300} s={2.6} {...E} expr="firme" vira={0.6} olho={[24, -4]} maoE={[-70, -130]} maoD={[118, -190]} />
    <Ov id="p5o3" a={a} k={1} x={830} y={925} s={1.6} expr="surpresa" vira={0.6} olho={[24, -8]} maoE={[-80, -90]} maoD={[104, -180]} />
  </g>
  <Contador5 x={1430} y={240} txt={`${n}`} w={420} tam={170} />
</V>; };
// ---------------------------------------------------------------- P4 — sozinho
const c4 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={480} />
  <g filter="url(#t2)">
    <Ps id="p5d" a={a} k={2} x={1060} y={1700} s={4.1} {...E} expr="firme" vira={lerp(-0.5, 0.5, suave(a, C.p4, C.p5))} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ov id="p5o4" a={a} k={1} x={430} y={1080} s={2.2} expr="doce" vira={0.6} incl={10 + 2 * s_(a * 3)} maoE={[-70, -110]} maoD={[118, -170]} />
  </g>
</V>;
// ---------------------------------------------------------------- P5 — a rainha e o bilhete
const c5 = (a: number) => { const k = salta(a, P.uma + 0.3, 0.25, 1.5); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#e6d3ee" />
  {[140, 620, 1100, 1580].map((x) => <path key={x} d={`M${x} -100 L${x + 200} -100 L${x + 200} 1200 L${x} 1200 Z`} fill="#dbc2e6" />)}
  <g filter="url(#t2)">
    <Ps id="p5r" a={a} k={2} x={880} y={1620} s={3.7} {...RAINHA37} expr="firme" vira={0.2} olho={[6, 0]} incl={-4 + 3 * s_(a * 5)} maoE={[-70, -120]} maoD={[lerp(60, 112, k), lerp(-130, -218, k)]} />
    <g transform={`translate(1405 ${lerp(900, 800, k)}) rotate(${6 + 3 * s_(a * 8)}) scale(${1.45 * k})`}><Bilhete5 /></g>
    <Ov id="p5o5" a={a} k={1} x={1680} y={1070} s={1.8} expr="medo" vira={-0.6} olho={[-24, -10]} rot={5} maoE={[-60, -150]} maoD={[30, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — correndo
const c6 = (a: number) => { const u = k01(a, C.p6, C.p7), x = lerp(760, 1330, u); return <V>
  <Deserto37 a={a} />
  <g stroke="#fffaf0" strokeWidth={12} strokeLinecap="round">{[420, 560, 700, 840].map((y, i) => <path key={y} d={`M${x - 440 - i * 30 - 80 * ((a * 3 + i * 0.3) % 1)} ${y} l-220 0`} />)}</g>
  {[0, 1, 2, 3].map((i) => <Poeira key={i} a={a} de={C.p6 + i * 0.3} x={lerp(760, 1330, i * 0.3 / (C.p7 - C.p6)) - 130} y={1000} s={1.7} />)}
  <g filter="url(#t2)">
    <Ps id="p5e" a={a} k={2} x={x} y={1190 - 42 * abs(s_(a * 13))} s={2.7} rot={13} {...E} expr="espanto" vira={0.6} olho={[24, -4]} maoE={[-116, -200 + 50 * s_(a * 13)]} maoD={[116, -200 - 50 * s_(a * 13)]} />
    <Ov id="p5o6" a={a} k={1} x={x - 570} y={1060} s={1.8} rot={12} expr="surpresa" vira={0.6} olho={[24, 0]} pulo={24 * abs(s_(a * 13 + 1.5))} passo={s_(a * 13)} maoE={[-110, -150]} maoD={[118, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — senta debaixo do zimbro
const c7 = (a: number) => { const u = suave(a, C.p7 + 0.1, P.arvore + 0.2); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1020 940)"><Zimbro37 a={a} s={1.55} /></g>
    <Sentado5 id="p5s7" a={a} x={1010} y={lerp(830, 980, u)} s={1.8} {...E} expr={a > P.arvore ? "olhos-fechados" : "triste"} vira={-0.2} incl={lerp(0, 9, u)} maoE={[-46, -130]} maoD={[46, -130]} />
    <Ov id="p5o7" a={a} k={1} x={lerp(240, 500, suave(a, C.p7, P.arvore + 0.4))} y={1040} s={1.55} expr="triste" vira={0.6} olho={[22, -6]} passo={a < P.arvore + 0.4 ? s_(a * 9) * 0.7 : 0} maoE={[-70, -80]} maoD={[86, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — CHEGA, DEUS
const c8 = (a: number) => <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(720 1010)"><Zimbro37 a={a} s={2.2} /></g>
    <Sentado5 id="p5s8" a={a} x={760} y={1270} s={3.2} {...E} expr={a > P.chega ? "clama" : "triste"} vira={0.2} incl={lerp(8, -8, suave(a, P.chega - 0.2, P.chega + 0.3))} olho={[8, -18]} maoE={[-60, -140]} maoD={[60, -140]} />
    <Ov id="p5o8" a={a} k={1} x={1590} y={1060} s={1.9} expr="triste" vira={-0.6} olho={[-24, -10]} incl={-6} maoE={[-112, -150 - 16 * s_(a * 6)]} maoD={[60, -90]}
      objE={<g transform={`rotate(${-20 + 18 * s_(a * 6)})`}><path d="M0 0 L-20 -44" stroke="#5f8f45" strokeWidth={8} strokeLinecap="round" /><path d="M-18 -40 Q-80 -70 -66 -140 Q-6 -118 -18 -40 Z" fill="#8fbb74" {...J} /></g>} />
  </g>
  <Balao x={1350} y={300} w={640} h={180} txt={["CHEGA, DEUS..."]} tam={84} ponta={[960, 520]} s={salta(a, P.chega - 0.05, 0.28, 1.3)} rot={2} />
</V>;
// ---------------------------------------------------------------- P9 — não aguento mais: cabeça caída, a ovelha consola
const c9 = (a: number) => { const u = suave(a, C.p9, C.p9 + 0.7); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1500 1000)"><Zimbro37 a={a} s={2} /></g>
    <Ps id="p5f" a={a} k={2} x={1180} y={lerp(1680, 1730, u)} s={3.9} {...E} expr="olhos-fechados" vira={-0.3} incl={lerp(-2, -13, u)} maoE={[lerp(-60, -30, u), lerp(-130, -170, u)]} maoD={[60, -110]} />
    <Ov id="p5o9" a={a} k={1} x={430} y={1070} s={2.1} expr="triste" vira={0.6} olho={[24, -8]} incl={9} maoE={[-70, -90]} maoD={[118, -170 + 12 * s_(a * 4)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — sem bronca
const c10 = (a: number) => <V>
  <FundoRaios a={a} cx={1140} cy={560} />
  <g filter="url(#t2)">
    <Sentado5 id="p5s10" a={a} x={400} y={1000} s={2.1} {...E} expr="olhos-fechados" incl={14 + 2 * s_(a * 2.4)} vira={0.3} maoE={[-44, -126]} maoD={[44, -126]} />
    <Ov id="p5o10" a={a} k={1} x={1220} y={lerp(1360, 1055, salta(a, C.p10, 0.35, 1.3))} s={2.75} expr={a > P.bronca ? "ri" : "doce"} vira={-0.15} incl={4 * s_(a * 3)} maoE={[-96, -68]} maoD={[96, -68]} objFrente={<PlacaOv5 />} />
  </g>
  <Zs a={a} x={520} y={480} />
</V>;
// ---------------------------------------------------------------- P11 — o anjo chega
const c11 = (a: number) => { const u = Easing.out(Easing.back(1.1))(k01(a, C.p11, C.p11 + 0.55)); return <V>
  <Deserto37 a={a} />
  <Luz x={1200} y={460} rx={520} />
  <g filter="url(#t2)">
    <g transform="translate(330 900)"><Zimbro37 a={a} s={1.25} /></g>
    <Sentado5 id="p5s11" a={a} x={440} y={1010} s={1.9} {...E} expr={a > P.mandou + 0.5 ? "espanto" : "olhos-fechados"} vira={0.6} incl={-4} maoE={[-46, -130]} maoD={[46, -130]} />
    <Ps id="p5an" a={a} k={2} x={1200} y={lerp(560, 1190, u) + 8 * s_(a * 4)} s={2.6} {...ANJO33} expr="sorri" vira={-0.5} maoE={[-116, -196]} maoD={[62, -130]} objE={<g transform="translate(0 -6)"><Pao35 s={0.7} /></g>} />
    <Ov id="p5o11" a={a} k={1} x={1710} y={1060} s={1.7} expr="surpresa" vira={-0.6} olho={[-24, -20]} maoE={[-100, -170]} maoD={[50, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — pão quentinho e água (detalhe)
const c12 = (a: number) => { const p = salta(a, P.pao - 0.1, 0.25, 1.4); return <V>
  <FundoRaios a={a} cx={900} cy={640} />
  <g filter="url(#t2)">
    <path d="M280 830 Q820 770 1380 830 L1330 930 Q820 980 330 925 Z" fill="#f6e3b6" {...J} strokeWidth={6} />
    <g transform={`translate(660 ${850 - 26 * abs(1 - p)}) scale(${0.6 + 0.4 * p})`}><Pao35 s={4} /></g><Vapor5 a={a} x={660} y={540} s={1.9} />
    <g transform="translate(1120 870)"><Jarra5 s={2.4} /></g>
    <g transform={`translate(${400 + 8 * s_(a * 4)} 830)`}><path d="M-420 -90 Q-160 -70 -20 -20 L0 46 Q-180 40 -430 50 Z" fill="#fffdf6" {...J} strokeWidth={6} /><path d="M-24 -18 Q40 -30 66 6 Q70 44 20 50 Q-18 50 -4 40 Z" fill="#f8d3b4" {...J} strokeWidth={6} /></g>
    <Ov id="p5o12" a={a} k={1} x={1620} y={1070} s={2.3} expr="doce" vira={-0.6} incl={-8 + 3 * s_(a * 5)} maoE={[-96, -130]} maoD={[40, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — duas vezes
const c13 = (a: number) => { const seg = P.duas + 0.55; return <V>
  <rect x={-200} y={-200} width={1160} height={1500} fill="#fbe7b6" /><rect x={960} y={-200} width={1200} height={1500} fill="#cfe7ee" />
  <path d="M-200 920 L2120 920 L2120 1300 L-200 1300 Z" fill="#e8cb92" {...J} />
  <path d="M960 -200 L960 1300" stroke="#fffaf0" strokeWidth={26} />
  <g filter="url(#t2)">
    {[0, 1].map((i) => { const t = i ? seg : P.duas, k = salta(a, t - 0.06, 0.25, 1.5); return <g key={i} transform={`translate(${i * 960} 0)`}>
      <g transform={`translate(520 920) scale(${k})`}><Pao35 s={2.6} /></g>{k > 0.5 && <Vapor5 a={a + i} x={520} y={700} s={1.3} />}
      <g transform={`translate(760 920) scale(${k})`}><Jarra5 s={1.6} /></g></g>; })}
    <Ov id="p5o13" a={a} k={1} x={220} y={1050} s={1.8} expr={a > seg ? "ri" : "surpresa"} vira={0.5} olho={[20, 0]} pulo={a > seg ? 26 * abs(s_(a * 9)) : 0} maoE={[-70, -100]} maoD={[108, -190]} />
    <Ps id="p5g" a={a} k={2} x={1790} y={1390} s={2.8} {...E} expr={a > seg ? "sorri" : "espanto"} vira={-0.5} maoE={[-96, -180]} maoD={[50, -120]} />
  </g>
  <Contador5 x={520} y={380} txt="1x" s={salta(a, P.duas - 0.06, 0.25)} />
  {a > seg - 0.06 && <Contador5 x={1440} y={260} txt="2x" rot={4} s={salta(a, seg - 0.06, 0.25)} />}
</V>; };
// ---------------------------------------------------------------- P14 — bochecha cheia
const c14 = (a: number) => { const m = s_(a * 10); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1180 1080)"><Zimbro37 a={a} s={2.4} /></g>
    <Ps id="p5h" a={a} k={2} x={780} y={1700 + 6 * abs(m)} s={4.0} {...E} expr="sorri" vira={0.25} maoE={[-70, -120]} maoD={[62, -212 + 8 * m]} objD={<g transform="translate(6 -4)"><Pao35 s={0.62} /></g>}
      frente={<g>{[-1, 1].map((l) => <ellipse key={l} cx={l * 46} cy={-280} rx={13 + 2 * m * l} ry={11 + 2 * m * l} fill="#ecbd96" stroke={L} strokeWidth={3.4} />)}{[-1, 1].map((l) => <ellipse key={l} cx={l * 47} cy={-280} rx={7} ry={4.5} fill="#f2b7a6" />)}</g>} />
    <Ov id="p5o14" a={a} k={1} x={1520} y={1070} s={2.2} expr="ri" vira={-0.5} incl={-4 * m} maoE={[-70, -160]} maoD={[60, -90]} objE={<g><Pao35 s={0.7} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — o vento forte no monte
const c15 = (a: number) => <V>
  <Deserto37 a={a} monte />
  <g filter="url(#t2)">
    <Ps id="p5i" a={a} k={2} x={1140} y={1250} s={2.6} rot={-10 + 2.5 * s_(a * 9)} {...E} expr="espanto" vira={-0.5} maoE={[-40, -200]} maoD={[118, -220 + 10 * s_(a * 10)]} />
    <Ov id="p5o15" a={a} k={1} x={470 + 8 * s_(a * 12)} y={1060} s={2.0} rot={-9} expr="surpresa" vira={-0.4} maoE={[-60, -248]} maoD={[60, -248]} />
  </g>
  <Vento5 a={a} />
</V>;
// ---------------------------------------------------------------- P16 — terremoto e fogo
const c16 = (a: number) => { const q = salta(a, P.fogo - 0.05, 0.25, 1.4), tr = s_(a * 34); return <V>
  <Deserto37 a={a} monte />
  <Pedrinhas5 a={a} y={930} />
  <g filter="url(#t2)">
    <g transform={`translate(1640 960) scale(${q})`}><Foguinho5 a={a} s={1.7} /></g>
    <Ps id="p5j" a={a} k={2} x={470 + 9 * tr} y={1340} s={2.4} rot={4 * s_(a * 15)} {...E} expr="espanto" vira={0.6} olho={[24, -4]} maoE={[-118, -200]} maoD={[108, -170]} />
    <Ov id="p5o16" a={a} k={1} x={1090 - 8 * tr} y={1055} s={2.55} rot={-6 * s_(a * 15)} expr="medo" vira={a > P.fogo ? 0.55 : -0.2} olho={[a > P.fogo ? 22 : 0, 0]} maoE={[-116, -160]} maoD={[116, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — Deus veio num sussurro
const c17 = (a: number) => <V>
  <Deserto37 a={a} />
  <Luz x={1500} y={430} rx={520} op={0.85} />
  <Brisa37 a={a} k={k01(a, C.p17 + 0.1, P.bem)} x={1430} y={300} s={1.25} />
  <g filter="url(#t2)">
    <Ps id="p5k" a={a} k={2} x={760} y={1370} s={3.1} {...E} expr="olhos-fechados" vira={0.4} incl={-5 + 2 * s_(a * 2)} maoE={[-30, -185]} maoD={[30, -185]} />
    <Ov id="p5o17" a={a} k={1} x={1450} y={1060} s={1.9} expr="doce" vira={-0.4} incl={5} maoE={[-34, -158]} maoD={[60, -80]} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — bem baixinho (mão na orelha)
const c18 = (a: number) => <V>
  <FundoRaios a={a} cx={1300} cy={420} />
  <Brisa37 a={a} k={k01(a, C.p18 - 0.6, C.p18 + 0.4)} x={620} y={320} s={1.05} />
  <g filter="url(#t2)">
    <Ps id="p5l" a={a} k={3} x={1150} y={1720} s={4.2} rot={-5} {...E} expr="calmo" vira={-0.55} olho={[-24, -6]} maoE={[-86, -268]} maoD={[60, -130]} />
    <Ov id="p5o18" a={a} k={1} x={390} y={1070} s={2.1} expr="surpresa" vira={0.5} olho={[18, -20]} incl={10 + 3 * s_(a * 3)} maoE={[-70, -100]} maoD={[86, -212]} />
  </g>
</V>;
// ---------------------------------------------------------------- P19 — a mesma pergunta, no sussurro
const c19 = (a: number) => { const t = [P.oque, P.oque + 0.75, P.elias2 - 0.1]; return <V>
  <Deserto37 a={a} monte />
  <Luz x={1240} y={360} rx={720} ry={420} op={0.9} />
  <Brisa37 a={a} k={1} x={1340} y={560} s={0.9} />
  <g filter="url(#t2)">
    <Ps id="p5m" a={a} k={2} x={420} y={1430} s={3.0} {...E} expr={a > P.elias2 ? "espanto" : "calmo"} vira={0.6} olho={[24, -20]} incl={-6} maoE={[-60, -120]} maoD={[60, -190]} />
    <Ov id="p5o19" a={a} k={1} x={1720} y={1060} s={1.75} expr="doce" vira={-0.6} olho={[-24, -20]} incl={-5 + 3 * s_(a * 2)} maoE={[-108, -170]} maoD={[50, -90]} />
  </g>
  {["O QUE VOCÊ TÁ", "FAZENDO AQUI,", "ELIAS?"].map((s, i) => <text key={s} x={1240 + [-60, 40, 0][i] + 8 * s_(a * 2 + i)} y={270 + i * 130 + lerp(30, 0, suave(a, t[i], t[i] + 0.4))} opacity={k01(a, t[i] - 0.05, t[i] + 0.3)} fontFamily={FONTE.titulo} fontSize={i === 2 ? 140 : 104} fill={i === 2 ? "#c8392b" : L} stroke="#fffdf4" strokeWidth={22} paintOrder="stroke" textAnchor="middle">{s}</text>)}
</V>; };
// ---------------------------------------------------------------- P20 — só sobrou eu
const c20 = (a: number) => <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5n" a={a} k={2} x={960} y={1480} s={2.9} {...E} expr="triste" vira={lerp(-0.5, 0.3, suave(a, C.p20, P.so + 0.3))} incl={6} maoE={[-46, -110]} maoD={[lerp(40, 4, suave(a, P.so - 0.2, P.so + 0.2)), lerp(-120, -186, suave(a, P.so - 0.2, P.so + 0.2))]} />
    <Ov id="p5o20" a={a} k={1} x={360} y={1060} s={1.8} expr="triste" vira={0.6} olho={[24, -12]} incl={7} maoE={[-70, -80]} maoD={[100, -130]} />
  </g>
  <Balao x={1500} y={320} w={620} h={220} txt={["SÓ SOBROU", "EU..."]} tam={82} ponta={[1120, 560]} s={salta(a, P.so - 0.08, 0.28, 1.3)} rot={2} />
</V>;
// ---------------------------------------------------------------- P21 — só que não
const c21 = (a: number) => <V>
  <FundoRaios a={a} cx={760} cy={520} />
  <g filter="url(#t2)">
    <Sentado5 id="p5s21" a={a} x={1550} y={1010} s={2.0} {...E} expr="espanto" vira={-0.6} incl={-6} maoE={[-46, -130]} maoD={[46, -130]} />
    <Ov id="p5o21" a={a} k={1} x={700} y={1180} s={3.25} expr={a > P.soq + 0.45 ? "ri" : "firme"} vira={a < P.soq + 0.5 ? 0.45 * s_((a - C.p21) * 14) : 0.3} incl={5 * s_(a * 6)} maoE={[-90, -130]} maoD={[110, -212]} />
  </g>
  <Placa x={1360} y={260} w={700} rot={3} linhas={[["*SÓ QUE NÃO!*", 112]]} s={salta(a, P.soq - 0.02, 0.24, 1.6)} />
</V>;
// ---------------------------------------------------------------- P22 — os sete mil (batida principal)
const c22 = (a: number) => { const boom = P.sete - 0.1, n = Math.round(7000 * Easing.out(Easing.cubic)(k01(a, boom, boom + 0.7))); return <V>
  <Deserto37 a={a} />
  <Luz x={960} y={420} rx={1100} ry={360} op={0.7 * k01(a, boom, boom + 0.3)} />
  <g filter="url(#t2)">
    <Multidao5 a={a} filas={Array.from({ length: 8 }, (_, j) => ({ y: 590 + j * j * 4 + j * 38, s: 0.3 + j * 0.062, x0: -60, x1: 1980, n: 34 - j * 3, k: salta(a, boom + j * 0.07, 0.3, 1.5) }))} />
    <Ps id="p5p" a={a} k={2} x={760} y={1500} s={2.75} {...E} expr={a > boom + 0.6 ? "espanto" : "triste"} vira={0.1} incl={a > boom + 0.6 ? -6 : 7} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p5o22" a={a} k={1} x={1420} y={1060} s={1.75} expr={a > boom ? "ri" : "doce"} vira={-0.4} olho={[-20, -10]} pulo={a > boom ? 28 * abs(s_(a * 8)) : 0} maoE={[-112, -200]} maoD={[108, -212]} />
  </g>
  <Impacto a={a} de={boom} x={1440} y={230} r={330} n={14} />
  {a > boom - 0.05 && <Contador5 x={1440} y={220} txt={n.toLocaleString("pt-BR")} w={620} tam={170} s={salta(a, boom - 0.04, 0.22)} />}
</V>; };
// ---------------------------------------------------------------- P23 — ele não tava vendo
const c23 = (a: number) => { const u = suave(a, P.eleq + 0.3, P.eleq + 0.8); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <Multidao5 a={a} filas={[{ y: 760, s: 1.0, x0: 1150, x1: 1900, n: 6 }, { y: 900, s: 1.3, x0: 1230, x1: 1880, n: 4 }]} />
    <Ps id="p5q" a={a} k={2} x={700} y={1680} s={3.9} {...E} expr={u > 0.5 ? "espanto" : "olhos-fechados"} vira={lerp(0, 0.6, u)} olho={[24 * u, 0]} maoE={[-70, -130]} maoD={[lerp(20, 108, u), lerp(-262, -200, u)]} />
    <Ov id="p5o23" a={a} k={1} x={1420} y={1080} s={2.0} expr="ri" vira={-0.5} olho={[-22, -16]} maoE={[-118, -196]} maoD={[108, -180 - 14 * s_(a * 8)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — você também: cansaço
const c24 = (a: number) => <V>
  <Rodoviaria5 a={a} bus={lerp(1780, 1420, suave(a, C.p24, C.p25))} />
  <g filter="url(#t2)">
    <Rafa id="p5rf24" a={a} k={2} x={780} y={lerp(1620, 1660, suave(a, C.p24, C.p25))} s={3.8} expr="triste" vira={0.15} incl={lerp(-2, 10, suave(a, C.p24, C.p25))} maoE={[-60, -120]} maoD={[36, -188]} />
    <Ov id="p5o24" a={a} k={1} x={1470} y={1070} s={2.1} expr="triste" vira={-0.6} olho={[-24, -12]} incl={-6} maoE={[-116, -180]} maoD={[60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P25 — num lugar que não era o seu
const c25 = (a: number) => <V>
  <Rodoviaria5 a={a} bus={lerp(300, -200, k01(a, C.p25, C.p26))} />
  <g transform="translate(1060 1000)"><Banco5 s={1.35} w={620} /></g>
  <g filter="url(#t2)">
    <NoBanco5 id="p5nb25" a={a} x={940} y={1000} s={2.2} tunica="#e58a45" faixa={null} frente={MOLETOM} cabeloTipo="curto" cabelo="#2f2018" pele="#d8a077" expr={a > P.lugar + 1.2 ? "olhos-fechados" : "triste"} vira={-0.2} incl={8 + 4 * s_(a * 2)} maoE={[-30, -140]} maoD={[30, -140]} />
    <g transform="translate(1340 1010)"><Mala5 s={1.6} rot={3 * s_(a * 1.5)} /></g>
    <Ov id="p5o25" a={a} k={1} x={440} y={1060} s={1.9} expr="triste" vira={0.6} olho={[22, -10]} maoE={[-70, -90]} maoD={[108, -170 - 10 * s_(a * 3)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P26 — come, descansa (Jesus)
const c26 = (a: number) => { const d = suave(a, P.desc - 0.15, P.desc + 0.35); return <V>
  <Rodoviaria5 a={a} bus={1900} />
  <Luz x={1180} y={520} rx={420} />
  <g transform="translate(960 1030)"><Banco5 s={1.6} w={760} /></g>
  <g filter="url(#t2)">
    <NoBanco5 id="p5nj" a={a} x={1200} y={1030} s={2.6} {...JESUS2} expr="sorri" vira={-0.6} incl={-6} maoE={[lerp(-118, -96, d), lerp(-170, -190, d)]} maoD={[60, -130]} objE={d < 0.5 ? <Pao35 s={0.6} /> : undefined} />
    <g transform={`translate(${lerp(0, 40, d)} 0)`}><NoBanco5 id="p5nr" a={a} x={720} y={1030} s={2.5} tunica="#e58a45" faixa={null} frente={MOLETOM} cabeloTipo="curto" cabelo="#2f2018" pele="#d8a077" expr={d > 0.5 ? "olhos-fechados" : "sorri"} vira={0.4} incl={lerp(0, 17, d)} maoE={[-30, -140]} maoD={d > 0.5 ? [30, -140] : [70, -184]} /></g>
    {d > 0 && <path transform={`translate(760 ${lerp(1300, 1030, d)})`} d="M-190 -186 Q-40 -226 190 -190 Q214 -90 200 8 Q0 30 -200 8 Q-212 -100 -190 -186 Z M-180 -130 Q0 -160 188 -134 M-196 -60 Q0 -88 200 -62" fill="#8fc1d6" {...J} strokeWidth={6} />}
    <Ov id="p5o26" a={a} k={1} x={250} y={1060} s={1.6} expr="doce" vira={0.6} olho={[24, -6]} incl={d > 0.5 ? 9 : 0} maoE={[-60, -90]} maoD={[92, -140]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — e volta
const c27 = (a: number) => { const u = k01(a, C.p27, C.p28), x = lerp(700, 960, u); return <V>
  <Rodoviaria5 a={a} bus={lerp(1560, 1600, u)} />
  <Luz x={1500} y={460} rx={400} />
  <g filter="url(#t2)">
    <Ps id="p5jv" a={a} k={3} x={330} y={1240} s={2.4} {...JESUS2} expr="sorri" vira={0.6} maoE={[-60, -120]} maoD={[124, -210]} />
    <Rafa id="p5rf27" a={a} k={2} x={x} y={1190 - 26 * abs(s_(a * 9))} s={2.35} rot={4} expr="sorri" vira={0.5} maoE={[-70, -130]} maoD={[108, -124]} objD={<g transform="translate(14 96)"><Mala5 s={0.62} rot={-6} /></g>} />
    <Ov id="p5o27" a={a} k={1} x={x + 620} y={1060} s={1.8} expr="ri" vira={0.3} passo={s_(a * 9)} pulo={14 * abs(s_(a * 9))} maoE={[-70, -100]} maoD={[110, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P28 — você não sobrou sozinho
const c28 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={420} />
  <path d="M-400 880 Q960 800 2320 880 L2320 1500 L-400 1500 Z" fill="#c2d796" {...J} />
  <g filter="url(#t2)">
    <Multidao5 a={a} filas={[{ y: 700, s: 0.95, x0: 40, x1: 1880, n: 13, k: salta(a, C.p28 + 0.05, 0.3, 1.3) }, { y: 840, s: 1.25, x0: 120, x1: 1800, n: 9, k: salta(a, C.p28 + 0.18, 0.3, 1.3) }]} />
    <Bia id="p5bi" a={a} k={4} x={460} y={1430} s={2.45} expr="sorri" vira={0.5} incl={4} maoE={[-60, -120]} maoD={[100, -250 + 12 * s_(a * 9)]} />
    <Rafa id="p5rf28" a={a} k={2} x={960} y={1470} s={2.8} expr="sorri" vira={0.1 * s_(a * 3)} maoE={[-96, -190]} maoD={[96, -190]} />
    <Ov id="p5o28" a={a} k={1} x={1470} y={1060} s={1.9} expr="ri" vira={-0.5} pulo={18 * abs(s_(a * 7))} maoE={[-110, -190]} maoD={[92, -220 + 12 * s_(a * 9)]} />
  </g>
  <Brilhos a={a} pts={[[300, 300, 30], [1620, 260, 34], [960, 180, 26]]} />
</V>;

const C1 = INI.i3;
export const PLANOS_5: Plano[] = [
  { de: C1, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: (a) => c1(a) },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 900, 500), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 800, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 1060, 520), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 960, 700), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 860, 560), cena: c8 },
  { de: C.p9, cam: push(1.04, 1.0), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1180, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 800, 700), cena: c12 },
  { de: C.p13, cena: c13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 800, 500), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04), cena: c15 },
  { de: C.p16, cam: push(1.03, 1.06), tremor: (a) => tremor(a, [C.p16 + 0.06, C.p16 + 0.45], 9, 0.3), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 800, 560), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.07, 960, 540, 1100, 480), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04), cena: c19 },
  { de: C.p20, cam: push(1.06, 1.0, 960, 560, 960, 540), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 760, 560), cena: c21 },
  { de: C.p22, cam: push(1.3, 1.0, 760, 700, 960, 540), tremor: (a) => tremor(a, [P.sete - 0.05], 12, 0.35), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.05, 960, 540, 800, 520), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.06, 960, 540, 820, 520), cena: c24 },
  { de: C.p25, cam: push(1.04, 1.0), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c26 },
  { de: C.p27, cena: c27 },
  { de: C.p28, cam: push(1.0, 1.05), cena: c28 },
];
export const APOIO_5: Ap[] = [
  { t: P.prof - 0.3, txt: "ELIAS CONTRA *450*", ate: C.p4 - 0.05 },
  { t: P.uma + 0.4, txt: "A RAINHA *AMEAÇOU*", ate: C.p6 - 0.05 },
  { t: P.eu + 0.1, txt: "NÃO AGUENTO *MAIS*", ate: C.p10 - 0.05 },
  { t: P.pao - 0.1, txt: "PÃO *QUENTINHO*", ate: C.p13 - 0.05 },
  { t: C.p14 + 0.35, txt: "A VIAGEM É *LONGA*", ate: C.p15 - 0.05 },
  { t: P.edeus + 0.5, txt: "NUM *SUSSURRO*", ate: C.p18 - 0.05 },
  { t: P.eleq + 0.2, txt: "ELE NÃO TAVA *VENDO*", ate: C.p24 - 0.1 },
  { t: P.come2, txt: "COME. *DESCANSA.*", ate: C.p27 - 0.05 },
  { t: P.voce, txt: "VOCÊ NÃO SOBROU *SOZINHO*", ate: INI.i4 - 0.1 },
];
export const SFX_5: Sfx[] = [
  { t: C1 + 0.1, sfx: "pop", forca: 0.45 }, { t: C.p2, sfx: "whoosh", forca: 0.3 }, ...[0, 1, 2].map((i) => ({ t: C.p3 + 0.05 + i * 0.12, sfx: "pop", forca: 0.25 })), { t: P.uma + 0.3, sfx: "pagina", forca: 0.45 },
  { t: C.p6, sfx: "whoosh", forca: 0.55 }, { t: C.p6 + 0.2, sfx: "poeira", forca: 0.4 }, { t: P.chega - 0.05, sfx: "pop", forca: 0.3 }, { t: P.bronca - 0.6, sfx: "pop", forca: 0.4 }, { t: C.p11 + 0.1, sfx: "luz", forca: 0.4 },
  { t: P.pao - 0.1, sfx: "pop", forca: 0.4 }, { t: P.duas - 0.06, sfx: "carimbo", forca: 0.35 }, { t: P.duas + 0.5, sfx: "carimbo", forca: 0.4 }, { t: C.p15, sfx: "vento_seco", forca: 0.5 }, { t: C.p16 + 0.05, sfx: "baque", forca: 0.45 }, { t: P.fogo - 0.05, sfx: "whoosh", forca: 0.35 },
  { t: C.p17 + 0.2, sfx: "luz_passa", forca: 0.3 }, { t: P.so - 0.08, sfx: "pop", forca: 0.3 }, { t: P.soq, sfx: "boing", forca: 0.4 }, { t: P.sete - 0.1, sfx: "coral_brilho", forca: 0.55 }, { t: P.sete - 0.05, sfx: "baque", forca: 0.45 },
  { t: P.desc, sfx: "abraco", forca: 0.35 }, { t: C.p27 + 0.1, sfx: "whoosh", forca: 0.3 }, { t: C.p28 + 0.1, sfx: "coral_brilho", forca: 0.35 },
];
