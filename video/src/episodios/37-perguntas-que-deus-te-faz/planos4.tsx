// Ep. 37 — PARTE 4: item 2, O QUE É ISSO NA SUA MÃO? (I2–I2g). Moisés, o cajado que vira cobra, o mar, a pedra e o "hoje".
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { PELE } from "../../estilo/v2/pessoa2";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Cajado37, Campo27, Cobra37, Deserto37, FundoRaios, J27, Lupa26, MarAberto37, MOISES37, Nair, PedraAgua37, Placa, POVO35, Rafa, Rebanho33, Sala33, Sarca37, Tio } from "./kit37";
import { Carro4, Carteira4, CobraPendurada4, Copo4, Diploma4, Egito4, FARAO4, Luz4, MaoGrande4, Micro4, NemesAtras4, NemesFrente4, Nota4, Panela4, Tag4, Trono4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs, J = J27;
const P = {
  ovelhas: w("I2b", "Moisés"), e: w("I2b", "E"), povo: w("I2b", "um"), mf: w("I2c", "Moisés"), quem: w("I2c", "quem"), ning: w("I2c", "Ninguém"),
  so: w("I2d", "E"), oque: w("I2d", "o"), era: w("I2d", "Era"), pedaco: w("I2d", "Um", 2),
  jogar: w("I2d2", "Deus"), chao: w("I2d2", "chão."), virou: w("I2d2", "Virou"), correu: w("I2d2", "E"), rabo: w("I2d2", "Aí"), pau: w("I2d2", "virou", 2),
  pois: w("I2e", "Pois"), mar: w("I2e", "e"), abriu: w("I2e", "abriu."), foi: w("I2e", "Foi"), bateu: w("I2e", "bateu"), agua: w("I2e", "e", 2),
  falta: w("I2f", "Você"), din: w("I2f", "O"), est: w("I2f", "O", 2), ja: w("I2f", "E"), jaai: w("I2f", "do"), panela: w("I2f", "A"), voz: w("I2f", "A", 2), carro: w("I2f", "O", 3),
  sua: w("I2g", "Na"), deus: w("I2g", "Na", 2), abre: w("I2g", "abre"),
};
const C = {
  p2: D(P.ovelhas - 0.08), p3: D(P.e - 0.08), p4: D(P.povo - 0.08), p5: D(P.mf - 0.08), p6: D(P.ning - 0.08), p7: D(P.so - 0.08), p8: D(P.oque - 0.08),
  p9: D(P.pedaco - 0.08), p10: D(P.jogar - 0.08), p11: D(P.virou - 0.08), p12: D(P.correu - 0.08), p13: D(P.rabo - 0.08), p14: D(P.pois - 0.08),
  p15: D(P.mar - 0.08), p16: D(P.bateu - 0.16), p17: D(P.agua - 0.2), p18: D(P.falta - 0.08), p19: D(P.din - 0.08), p20: D(P.ja - 0.08),
  p21: D(P.panela - 0.08), p22: D(P.voz - 0.08), p23: D(P.carro - 0.08), p24: D(P.sua - 0.08), p25: D(P.deus - 0.08),
};
const BOOM = D(P.virou + 0.55), ABRE = D(P.abriu - 0.25);
const Punho = () => <circle cx={3} cy={0} r={13} fill={PELE.media} stroke={J.stroke} strokeWidth={4} />;
/** cajado NA mão: o punho vai por cima da haste */
const cajadoMao = (s = 0.62, rot = 4) => <g><Cajado37 s={s} rot={rot} /><Punho /></g>;

// ---------------------------------------------------------------- P1 — "na sua mão?": a ovelha olha a própria mão
const c1 = (a: number) => { const u = suave(a, w("I2", "na") - 0.1, w("I2", "mão?")); return <V>
  <FundoRaios a={a} cx={620} cy={620} />
  <g filter="url(#t2)">
    <Ov id="p4o1" a={a} k={1} x={580} y={1190} s={3.1} expr={u > 0.6 ? "surpresa" : "doce"} vira={lerp(-0.4, 0.4, u)} olho={[lerp(-14, 18, u), 12]} incl={lerp(-8, 7, u)} maoE={[-84, lerp(-90, -130, u)]} maoD={[lerp(80, 120, u), lerp(-80, -176, u)]} />
  </g>
  <Placa x={1360} y={470} w={900} rot={-2} linhas={[["NA SUA", 160], ["*MÃO?*", 240]]} s={salta(a, INI.i2 + 0.25, 0.3, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P2 — Moisés cuidava das ovelhas do sogro
const c2 = (a: number) => <V>
  <Campo27 id="p4c2" />
  <g filter="url(#t2)">
    <Rebanho33 a={a} n={6} x0={80} x1={760} y={800} s={1} />
    <Ps id="p4m2" a={a} k={2} x={1180} y={1470} s={3.0} {...MOISES37} expr="sorri" vira={-0.4} incl={-4 + 2 * s_(a * 2)} maoE={[-112, -150 - 8 * s_(a * 5)]} maoD={[108, -188]} objD={cajadoMao()} />
    <Ov id="p4o2" a={a} k={1} x={520} y={1110} s={2.3} expr="ri" vira={0.5} olho={[22, -14]} incl={8 * s_(a * 3)} pulo={14 * abs(s_(a * 6))} maoE={[-64, -76]} maoD={[118, -150]} />
  </g>
</V>;
// ---------------------------------------------------------------- P3 — a sarça que não queima
const c3 = (a: number) => { const k = salta(a, C.p3 + 0.05, 0.35, 1.2); return <V>
  <Deserto37 a={a} />
  <g transform={`translate(1500 960) scale(${k})`}><Sarca37 a={a} s={1.55} /></g>
  <g filter="url(#t2)">
    <Ps id="p4m3" a={a} k={3} x={520} y={1470} s={3.1} {...MOISES37} expr="espanto" vira={0.55} olho={[18, -4]} incl={-5 * suave(a, C.p3, C.p3 + 0.5)} maoE={[-86, -150]} maoD={[100, -212 - 8 * s_(a * 9)]} />
    <Ov id="p4o3" a={a} k={1} x={985} y={1110} s={1.85} expr="surpresa" vira={0.6} olho={[24, -12]} incl={-6} maoE={[-70, -80]} maoD={[120, -176]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — a missão: tirar um povo da mão do Faraó
const c4 = (a: number) => <V>
  <Egito4 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1500 1180)"><Trono4 s={2.3} /></g>
    <Ps id="p4f4" a={a} k={4} x={1500} y={1230} s={2.3} {...FARAO4} atras={<NemesAtras4 />} frente={<NemesFrente4 />} expr="firme" vira={-0.4} olho={[-20, 10]} incl={-4 + 3 * s_(a * 3)} maoE={[34, -158]} maoD={[-34, -172]} />
    <Ps id="p4m4" a={a} k={2} x={890} y={940} s={0.95} {...MOISES37} expr="espanto" vira={0.5} incl={3 * s_(a * 12)} maoE={[-60, -120]} maoD={[100, -150]} objD={cajadoMao()} />
    <Ov id="p4o4" a={a} k={1} x={420} y={1190} s={2.4} expr="medo" vira={0.6} olho={[24, -20]} incl={-6 + 3 * s_(a * 10)} maoE={[-30, -120]} maoD={[34, -124]} />
  </g>
  <Placa x={1420} y={160} w={900} rot={-2} linhas={[["MOISÉS x *FARAÓ*", 110]]} s={salta(a, C.p4 + 0.1, 0.25, 1.4)} />
</V>;
// ---------------------------------------------------------------- P5 — quem sou eu?
const c5 = (a: number) => <V>
  <FundoRaios a={a} cx={800} cy={520} />
  <g filter="url(#t2)">
    <Ps id="p4m5" a={a} k={2} x={760} y={1830} s={4.4} {...MOISES37} expr={a > P.quem - 0.1 ? "fala" : "triste"} boca={boca(a, "I2c")} vira={0.3 * s_(a * 2.2)} incl={6 - 3 * suave(a, C.p5, P.quem)} maoE={[-70, -130]} maoD={[30, lerp(-150, -196, suave(a, C.p5 + 0.2, P.quem))]} />
    <Ov id="p4o5" a={a} k={1} x={1570} y={1180} s={2.25} expr="surpresa" vira={-0.5} olho={[-22, -10]} incl={8} maoE={[-20, -100]} maoD={[60, -70]} />
  </g>
  <Balao x={1440} y={330} w={620} h={300} txt={["QUEM SOU", "*EU?*"]} tam={104} ponta={[1070, 540]} s={salta(a, P.quem - 0.1, 0.25)} />
</V>;
// ---------------------------------------------------------------- P6 — ninguém vai acreditar: os que ele imagina
const c6 = (a: number) => { const k = salta(a, C.p6 + 0.05, 0.3, 1.2); return <V>
  <FundoRaios a={a} cx={360} cy={700} />
  <g transform={`translate(1150 400) scale(${k})`}>
    <path d="M-520 80 Q-580 -90 -400 -130 Q-390 -300 -170 -270 Q-40 -360 130 -280 Q340 -320 400 -160 Q580 -110 520 70 Q560 240 360 250 Q260 330 80 280 Q-90 350 -240 270 Q-480 290 -520 80 Z" fill="#fffdf6" {...J} strokeWidth={8} />
  </g>
  {[[-640, 330, 30], [-560, 420, 20]].map(([dx, y, r], i) => <circle key={i} cx={1150 + dx + 40} cy={y + 70} r={r * k} fill="#fffdf6" {...J} />)}
  {k > 0.5 && <g filter="url(#t2)">{[0, 1, 3].map((n, i) => <Ps key={i} id={`p4d${i}`} a={a} k={i + 3} x={850 + i * 300} y={600 + (i === 1 ? 30 : 0)} s={1.2} {...POVO35[n]} expr="firme" vira={-0.4} incl={7 * s_(a * 5 + i * 2)} maoE={[30, -158]} maoD={[-30, -172]} />)}</g>}
  <g filter="url(#t2)">
    <Ps id="p4m6" a={a} k={2} x={400} y={1560} s={3.2} {...MOISES37} expr="triste" vira={0.4} olho={[18, -18]} incl={-7} maoE={[-40, -150]} maoD={[40, -150]} />
    <Ov id="p4o6" a={a} k={1} x={1620} y={1140} s={1.85} expr="doce" vira={-0.6} incl={-8 + 2 * s_(a * 3)} maoE={[-126, -150 - 10 * abs(s_(a * 6))]} maoD={[60, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — e Deus só perguntou (a luz)
const c7 = (a: number) => { const u = suave(a, C.p7, C.p7 + 0.7); return <V>
  <Deserto37 a={a} />
  <Luz4 a={a} x={760} y={60} k={u} />
  <g filter="url(#t2)">
    <Ps id="p4m7" a={a} k={3} x={1300} y={1540} s={3.2} {...MOISES37} expr={u > 0.7 ? "calmo" : "triste"} vira={-0.5} olho={[-18, -22]} incl={-9 * u} maoE={[-70, -140]} maoD={[108, -184]} objD={cajadoMao()} />
    <Ov id="p4o7" a={a} k={1} x={520} y={1130} s={2.3} expr="surpresa" vira={0.3} olho={[8, -24]} incl={-9 * u} maoE={[-112, -150]} maoD={[112, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — o que é isso na sua mão? um cajado (detalhe)
const c8 = (a: number) => { const perto = suave(a, C.p8 + 0.2, P.era), mx = lerp(96, 124, perto), my = lerp(-130, -172, perto) + 4 * s_(a * 3); return <V>
  <FundoRaios a={a} cx={1180} cy={640} />
  <g filter="url(#t2)">
    <g transform={`translate(1190 ${700 + 10 * s_(a * 2.6)}) rotate(${2 * s_(a * 2)})`}><Cajado37 s={1.9} /><MaoGrande4 /></g>
    <Ov id="p4o8" a={a} k={1} x={430} y={1220} s={2.75} expr={a > P.era ? "feliz" : "firme"} vira={0.6} olho={[24, -6]} incl={lerp(-4, 9, perto)} maoE={[-60, -90]} maoD={[mx, my]} />
    <g transform={`translate(${430 + mx * 2.75 + 160} ${1220 + my * 2.75 - 170})`}><g transform="scale(-1 1)"><Lupa26 s={0.72} /></g></g>
  </g>
  <Placa x={1570} y={260} w={540} rot={3} linhas={[["UM *CAJADO*", 98]]} s={salta(a, P.era + 0.2, 0.25, 1.5)} />
</V>; };
// ---------------------------------------------------------------- P9 — um pedaço de pau, de tocar ovelha
const c9 = (a: number) => { const toca = Math.max(0, s_((a - w("I2d", "tocar")) * 7)) * (a > w("I2d", "tocar") ? 1 : 0); return <V>
  <Campo27 id="p4c9" />
  <g filter="url(#t2)">
    <Ps id="p4m9" a={a} k={2} x={1430} y={1380} s={3.1} {...MOISES37} expr="calmo" vira={-0.5} olho={[-20, 8]} incl={5} maoE={[-122, -200]} maoD={[60, -126]} objE={cajadoMao(0.6, -78 - 7 * toca)} />
    <Ov id="p4o9" a={a} k={1} x={380 - 40 * toca} y={1130} s={2.3} expr={toca > 0.3 ? "ri" : "surpresa"} vira={0.5} olho={[24, -10]} incl={-10 * toca} pulo={26 * toca} maoE={[-86, -110]} maoD={[80, -90]} />
  </g>
  <g transform={`translate(830 ${712 - 8 * toca}) scale(${salta(a, P.pedaco, 0.25, 1.3)})`}><Tag4 a={a} l1="PEDAÇO" l2="DE PAU" /></g>
</V>; };
// ---------------------------------------------------------------- P10 — joga no chão
const c10 = (a: number) => { const t0 = P.chao - 0.45, q = Easing.in(Easing.quad)(k01(a, t0, t0 + 0.75)), sol = a >= t0, prep = suave(a, C.p10 + 0.1, t0); return <V>
  <Deserto37 a={a} />
  <Luz4 a={a} x={1000} y={-80} k={0.7} />
  <g filter="url(#t2)">
    <Ps id="p4m10" a={a} k={2} x={520} y={1460} s={3.0} {...MOISES37} expr={sol ? "espanto" : "firme"} vira={0.45} incl={sol ? 6 : -6 * prep} maoE={[-70, -140]} maoD={sol ? [126, -156] : [lerp(96, 110, prep), lerp(-160, -240, prep)]} objD={sol ? undefined : cajadoMao(0.6, lerp(4, -30, prep))} />
    {sol && <g transform={`translate(${lerp(1110, 1180, q)} ${lerp(470, 945, q)}) rotate(${lerp(20, 450, q)})`}><Cajado37 s={1.15} /></g>}
    {sol && q < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${lerp(1110, 1180, q) - 130 - i * 26} ${lerp(470, 945, q) - 180 - i * 40} q60 10 100 70`} fill="none" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" />)}
    <Ov id="p4o10" a={a} k={1} x={1590} y={1130} s={2.2} expr="surpresa" vira={-0.5} olho={[-22, lerp(-18, 6, q)]} incl={-7} maoE={[-116, -186]} maoD={[60, -90]} />
  </g>
  <Poeira x={1150} y={960} a={a} de={t0 + 0.75} s={1.6} />
</V>; };
// ---------------------------------------------------------------- P11 — virou uma cobra!
const c11 = (a: number) => { const e = salta(a, C.p11 + 0.06, 0.45, 2), pula = Math.sin(Math.PI * k01(a, BOOM - 0.5, BOOM + 0.15)); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(1000 975) scale(${Math.max(0.05, e)})`}><Cobra37 a={a} s={1.75} /></g>
    <Ps id="p4m11" a={a} k={5} x={360} y={1490 - 130 * pula} s={2.85} {...MOISES37} expr="espanto" vira={0.5} olho={[18, 16]} incl={-10} maoE={[-118, -250]} maoD={[108, -244]} />
    <Ov id="p4o11" a={a} k={1} x={1610} y={1160} s={2.35} expr="medo" vira={-0.6} olho={[-24, 8]} incl={10} pulo={70 * pula} maoE={[-104, -200]} maoD={[104, -200]} />
  </g>
  <Impacto a={a} de={C.p11 + 0.1} x={1060} y={780} r={420} n={14} />
  <Placa x={1320} y={200} w={720} rot={-3} linhas={[["*COBRA!*", 210]]} s={salta(a, C.p11 + 0.12, 0.22, 1.8)} />
</V>; };
// ---------------------------------------------------------------- P12 — Moisés saiu correndo
const c12 = (a: number) => { const u = k01(a, C.p12, C.p13), hop = abs(s_(a * 11)); return <V>
  <Deserto37 a={a} />
  {Array.from({ length: 7 }, (_, i) => { const x = 700 + ((i * 340 + a * 1500) % 1600); return <path key={i} d={`M${x} ${330 + (i % 4) * 150} l150 0`} stroke="#fffdf6" strokeWidth={13} strokeLinecap="round" />; })}
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(1600, 1680, u)} 950)`}><Cobra37 a={a} s={1.15} /></g>
    <Ps id="p4m12" a={a} k={2} x={lerp(1220, 990, u)} y={1400 - 60 * hop} s={2.6} {...MOISES37} expr="clama" vira={-0.6} rot={-12} maoE={[-126, -200 - 40 * s_(a * 11)]} maoD={[118, -180 + 40 * s_(a * 11)]} />
    <Ov id="p4o12" a={a} k={1} x={lerp(520, 310, u)} y={1090} s={2.1} expr="medo" vira={-0.6} rot={-10} passo={s_(a * 16)} pulo={30 * abs(s_(a * 11 + 1.5))} maoE={[-116, -180]} maoD={[90, -90]} />
  </g>
  <Poeira x={lerp(1500, 1130, u)} y={990} a={a} de={C.p12 + 0.1} s={1.8} />
  <Poeira x={lerp(1180, 850, u)} y={1000} a={a} de={C.p12 + 0.7} s={1.6} />
</V>; };
// ---------------------------------------------------------------- P13 — pegou pelo rabo; virou pau de novo
const c13 = (a: number) => { const t = P.pau + 0.05, virou = a >= t, up = suave(a, C.p13 + 0.15, C.p13 + 0.75), mao: [number, number] = [lerp(84, 122, up), lerp(-130, -234, up)]; return <V>
  <Deserto37 a={a} />
  <g transform="translate(1390 700)"><ellipse rx={420} ry={480} fill="#fff6c4" opacity={virou ? 0.95 * (1 - 0.5 * k01(a, t, t + 0.8)) : 0} filter="url(#bri2)" /></g>
  <g filter="url(#t2)">
    <Ps id="p4m13" a={a} k={3} x={1010} y={1520} s={3.1} {...MOISES37} expr={virou ? "sorri" : "firme"} vira={virou ? 0 : 0.45} olho={[20, -4]} incl={virou ? 0 : -9} maoE={[-66, -130]} maoD={mao} objD={virou ? cajadoMao(0.6, 3) : <CobraPendurada4 a={a} s={0.76} />} />
    <Ov id="p4o13" a={a} k={1} x={430} y={1150} s={2.4} expr={virou ? "ri" : "medo"} vira={0.55} olho={[22, -8]} incl={virou ? 5 * s_(a * 8) : -10} maoE={virou ? [-106, -170] : [-22, -186]} maoD={virou ? [106, -170] : [96, -130]} />
  </g>
  {virou && <Impacto a={a} de={t} x={1390} y={800} r={300} n={12} />}
</V>; };
// ---------------------------------------------------------------- P14 — ele levantou o pedaço de pau
const c14 = (a: number) => { const u = suave(a, w("I2e", "levantou,") - 0.45, w("I2e", "levantou,") + 0.25); return <V>
  <MarAberto37 a={a} k={0} />
  <path d="M-300 940 Q600 880 1200 930 T2300 900 L2300 1500 L-300 1500 Z" fill="#efd7a2" {...J} />
  <g transform="translate(1270 320)"><ellipse rx={330} ry={300} fill="#fff6c4" opacity={0.9 * u} filter="url(#bri2)" /></g>
  <g filter="url(#t2)">
    <Ps id="p4m14" a={a} k={2} x={940} y={1430} s={3.15} {...MOISES37} expr="firme" vira={0.15} olho={[10, -18]} incl={-6 * u} maoE={[-84, lerp(-130, -190, u)]} maoD={[lerp(100, 112, u), lerp(-180, -262, u)]} objD={cajadoMao(0.56, lerp(12, 0, u))} />
    <Ov id="p4o14" a={a} k={1} x={390} y={1140} s={2.35} expr={u > 0.6 ? "ri" : "surpresa"} vira={0.55} olho={[22, -22]} incl={-8} maoE={[-100, lerp(-90, -210, u)]} maoD={[100, lerp(-90, -210, u)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — e o mar abriu; o povo passa
const c15 = (a: number) => { const k = Easing.inOut(Easing.cubic)(k01(a, ABRE, ABRE + 0.95)), anda = a - ABRE - 0.6; return <V>
  <MarAberto37 a={a} k={k} />
  <g filter="url(#t2)">
    {anda > 0 && [[900, 0, 1.05, 0], [1130, 4, 0.95, 0.15], [790, 1, 0.66, 0.3], [1040, 3, 0.62, 0.45]].map(([x, n, s, d], i) => { const e = salta(a, ABRE + 0.6 + (d as number), 0.3, 1.2), av = Math.max(0, anda - (d as number)); return <g key={i} transform={`translate(${x} ${(i < 2 ? 830 : 975) + av * 55 - 14 * abs(s_(a * 7 + i))}) scale(${e})`}><Ps id={`p4v${i}`} a={a} k={i + 3} x={0} y={0} s={(s as number) * (1 + av * 0.06)} {...POVO35[n as number]} expr={i > 1 ? "sorri" : "calmo"} vira={i % 2 ? -0.3 : 0.3} incl={5 * s_(a * 7 + i)} /></g>; })}
    <Ps id="p4m15" a={a} k={2} x={320} y={1420} s={2.5} {...MOISES37} expr={k > 0.5 ? "sorri" : "firme"} vira={0.55} incl={-4} maoE={[-70, -140]} maoD={[116, -256]} objD={cajadoMao(0.56, 8)} />
    <Ov id="p4o15" a={a} k={1} x={1610} y={1150} s={2.3} expr={k > 0.4 ? "ri" : "surpresa"} vira={-0.5} olho={[-22, -8]} pulo={k > 0.6 ? 26 * abs(s_(a * 8)) : 0} maoE={[-120, -190 - 14 * s_(a * 10)]} maoD={[84, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — bateu na pedra
const BATE = P.bateu + 0.22;
const c16 = (a: number) => { const g = a < BATE ? -34 * suave(a, C.p16, BATE - 0.18) + 120 * Easing.in(Easing.quad)(k01(a, BATE - 0.18, BATE)) : 86 - 14 * suave(a, BATE, BATE + 0.4); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1270 960)"><PedraAgua37 a={a} k={0} s={1.25} /></g>
    <Ps id="p4m16" a={a} k={4} x={580} y={1450} s={2.9} {...MOISES37} expr="firme" vira={0.55} olho={[20, 4]} incl={g / 9} maoE={[-60, -130]} maoD={[120, -180]} objD={cajadoMao(0.56, g)} />
    <Ov id="p4o16" a={a} k={1} x={1730} y={1140} s={1.9} expr={a > BATE ? "surpresa" : "firme"} vira={-0.55} olho={[-22, -4]} incl={-8} pulo={a > BATE ? 40 * s_(Math.PI * k01(a, BATE, BATE + 0.3)) : 0} maoE={[-60, -200]} maoD={[60, -200]} />
  </g>
  <Impacto a={a} de={BATE} x={1140} y={700} r={230} n={11} />
</V>; };
// ---------------------------------------------------------------- P17 — saiu água, todos bebem
const c17 = (a: number) => { const k = suave(a, C.p17, C.p17 + 0.55), bebe = suave(a, C.p17 + 0.4, C.p17 + 0.9); return <V>
  <Deserto37 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1000 930)"><PedraAgua37 a={a} k={k} s={1.3} /></g>
    <Ps id="p4v17a" a={a} k={3} x={1650} y={1440} s={2.6} {...POVO35[1]} expr={bebe > 0.7 ? "olhos-fechados" : "sorri"} vira={-0.4} incl={-8 * bebe} maoE={[-20, lerp(-140, -224, bebe)]} maoD={[60, -126]} objE={<Copo4 />} />
    <Ov id="p4o17" a={a} k={1} x={380} y={1140} s={2.6} expr="ri" vira={0.5} olho={[20, -6]} incl={-6 * bebe + 4 * s_(a * 9)} maoE={[-70, -80]} maoD={[62, lerp(-90, -140, bebe)]} objD={<Copo4 />} />
  </g>
</V>; };
// ---------------------------------------------------------------- P18 — hoje: olhando pro que falta
const c18 = (a: number) => <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    {[[1180, 250, 0], [1530, 390, 1], [1220, 580, 2]].map(([x, y, i]) => { const e = salta(a, C.p18 + 0.2 + i * 0.35, 0.3, 1.3); return <g key={i} transform={`translate(${x} ${y + 12 * s_(a * 2.4 + i)}) scale(${e})`}><rect x={-140} y={-105} width={280} height={210} rx={30} fill="#fffdf6" stroke={J.stroke} strokeWidth={7} strokeDasharray="30 22" />{i === 0 ? <circle r={56} fill="none" stroke="#b9ab90" strokeWidth={14} strokeDasharray="20 16" /> : i === 1 ? <path d="M-80 -30 L0 -68 L80 -30 L0 8 Z M-48 -8 L-48 44 Q0 76 48 44 L48 -8" fill="none" stroke="#b9ab90" strokeWidth={13} strokeDasharray="20 14" /> : <path d="M-74 22 L-50 -26 L42 -26 L76 22 Z M-80 22 L80 22 L80 56 L-80 56 Z" fill="none" stroke="#b9ab90" strokeWidth={13} strokeDasharray="20 14" />}</g>; })}
    <Rafa id="p4r18" a={a} x={620} y={1560} s={3.3} expr="triste" vira={0.55} olho={[18, -16]} incl={-6 + 2 * s_(a * 2)} maoE={[-56, -120]} maoD={[56, -120]} />
    <Ov id="p4o18" a={a} k={1} x={1650} y={1140} s={1.95} expr="triste" vira={-0.6} olho={[-24, -10]} incl={-9} maoE={[-118, -130]} maoD={[50, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P19 — o dinheiro (carteira vazia), o estudo (diploma em branco)
const c19 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={500} />
  <g filter="url(#t2)">
    <g transform={`translate(470 ${470 + 10 * s_(a * 3)}) rotate(-5) scale(${1.45 * salta(a, C.p19 + 0.04, 0.3, 1.3)})`}><Carteira4 a={a} /></g>
    <g transform={`translate(1450 ${450 + 10 * s_(a * 3 + 2)}) rotate(5) scale(${1.4 * salta(a, P.est - 0.08, 0.3, 1.3)})`}><Diploma4 /></g>
    <Ov id="p4o19" a={a} k={1} x={960} y={1180} s={2.45} expr="triste" vira={a < P.est ? -0.55 : 0.55} olho={[a < P.est ? -22 : 22, -16]} incl={a < P.est ? -8 : 8} maoE={a < P.est ? [-124, -160] : [-60, -90]} maoD={a < P.est ? [60, -90] : [124, -160]} />
  </g>
</V>;
// ---------------------------------------------------------------- P20 — o que já tá aí (a luz chega nas mãos)
const c20 = (a: number) => { const u = suave(a, C.p20, C.p20 + 0.8), o = suave(a, C.p20 + 0.3, P.jaai); return <V>
  <Sala33 janela={300} />
  <Luz4 a={a} x={1320} y={0} k={u * 0.85} />
  <g filter="url(#t2)">
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1320 + l * 190} 880)`}><ellipse rx={130} ry={120} fill="#ffe680" opacity={suave(a, P.jaai, P.jaai + 0.4)} filter="url(#bri2)" /></g>)}
    <Rafa id="p4r20" a={a} x={1320} y={1550} s={3.2} expr={a > w("I2f", "já") ? "sorri" : "calmo"} vira={-0.1} olho={[0, lerp(-20, 16, o)]} incl={lerp(-6, 5, o)} maoE={[-60, lerp(-120, -208, o)]} maoD={[60, lerp(-120, -208, o)]} />
    <Ov id="p4o20" a={a} k={1} x={520} y={1150} s={2.45} expr="fala" boca={0.3 + 0.5 * abs(s_(a * 9))} vira={0.6} olho={[24, -6]} incl={5 * s_(a * 3)} maoE={[-60, -90]} maoD={[126, -150 - 10 * s_(a * 7)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — a sua panela
const c21 = (a: number) => <V>
  <Sala33 janela={1560} cor={["#f8ddc0", "#f0cda6"]} />
  <g filter="url(#t2)">
    <Nair id="p4n21" a={a} x={1050} y={1560} s={3.3} expr="sorri" vira={-0.25} incl={4 * s_(a * 3.4)} maoE={[-58, -150]} maoD={[58, -150]} />
    <g transform={`translate(1050 ${1040 + 8 * s_(a * 3.4)}) scale(${1.3 * salta(a, C.p21, 0.3, 1.2)})`}><Panela4 a={a} /></g>
    <Ov id="p4o21" a={a} k={1} x={430} y={1150} s={2.35} expr="doce" vira={0.6} incl={10 + 3 * s_(a * 3)} maoE={[-50, -104]} maoD={[112, -140]} />
  </g>
</V>;
// ---------------------------------------------------------------- P22 — a sua voz
const c22 = (a: number) => <V>
  <FundoRaios a={a} cx={820} cy={480} />
  <g filter="url(#t2)">
    {[[280, 420, "#c8392b"], [1330, 250, "#5f9aa8"], [1640, 430, "#e0a93a"], [430, 700, "#7fae5c"]].map(([x, y, c], i) => { const p = (a * 0.55 + i * 0.27) % 1; return <g key={i} transform={`translate(${(x as number) + 30 * s_(p * 8 + i)} ${(y as number) - 130 * p}) rotate(${10 * s_(a * 4 + i)})`} opacity={1 - p * p}><Nota4 cor={c as string} /></g>; })}
    <Bia id="p4b22" a={a} x={830} y={1680} s={3.7} expr="fala" boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.2} incl={-7 + 4 * s_(a * 4)} maoE={[-112, -200 - 10 * s_(a * 4)]} maoD={[66, -222]} />
    <g transform={`translate(${830 + 68 * 3.7} ${1680 - 222 * 3.7}) scale(3.7)`}><Micro4 /><Punho /></g>
    <Ov id="p4o22" a={a} k={1} x={1520} y={1150} s={2.4} expr="ri" vira={-0.5} incl={11 * s_(a * 5)} maoE={[-104, -180 - 24 * s_(a * 5)]} maoD={[104, -180 + 24 * s_(a * 5)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P23 — o seu carro velho (carona)
const c23 = (a: number) => { const x = lerp(860, 990, k01(a, C.p23, C.p24)); return <V>
  <Campo27 id="p4c23" />
  <path d="M-300 930 L2300 920 L2300 1500 L-300 1500 Z" fill="#d9c7a0" {...J} />
  {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${2100 - ((a * 900 + i * 360) % 2400)} 1030 l140 -2`} stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" />)}
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => { const p = (a * 1.3 + i / 3) % 1; return <circle key={i} cx={x - 800 - 160 * p} cy={850 - 70 * p} r={24 + 46 * p} fill="#fffaf0" {...J} opacity={1 - p} />; })}
    <g transform={`translate(${x} 990) scale(1.2)`}><Carro4 a={a} dentro={<g>
      <Ov id="p4o23" a={a} k={1} x={-190} y={-150} s={1.75} expr="ri" vira={0.4} incl={7 * s_(a * 6)} maoE={[-118, -176 - 24 * s_(a * 10)]} maoD={[70, -80]} />
      <Tio id="p4t23" a={a} x={200} y={60} s={1.95} expr="sorri" vira={-0.3} incl={3 * s_(a * 5)} maoE={[-40, -140]} maoD={[40, -140]} />
    </g>} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P24 / P25 — na sua mão, pouco; na mão de Deus, abre mar
const pouco = (deus: boolean) => (a: number) => { const u = deus ? suave(a, C.p25, C.p25 + 0.5) : 0, k = deus ? Easing.inOut(Easing.cubic)(k01(a, P.abre - 0.45, P.abre + 0.45)) : 0; return <V>
  <MarAberto37 a={a} k={k} />
  {deus && <Luz4 a={a} x={960} y={60} k={u * 0.9} />}
  {deus && k > 0.02 && <g opacity={0.55}><MarAberto37 a={a} k={k} /></g>}
  <path d="M-300 960 Q600 900 1200 950 T2300 920 L2300 1500 L-300 1500 Z" fill="#efd7a2" {...J} />
  <g filter="url(#t2)">
    <Ps id={deus ? "p4m25" : "p4m24"} a={a} k={2} x={780} y={1410} s={2.55} {...MOISES37} expr={deus ? "sorri" : "triste"} vira={deus ? 0.1 : 0.35} olho={[deus ? 0 : 18, deus ? -18 : 14]} incl={deus ? -5 : 8} maoE={deus ? [-104, -240] : [-56, -120]} maoD={deus ? [112, -256] : [104, -176]} objD={cajadoMao(deus ? 0.6 : 0.5, deus ? 6 : 3)} />
    <Ov id={deus ? "p4o25" : "p4o24"} a={a} k={1} x={1420} y={1120} s={2.15} expr={deus ? "ri" : "triste"} vira={-0.55} olho={[-22, deus ? -18 : 0]} incl={deus ? 5 * s_(a * 7) : -10} pulo={deus ? 30 * abs(s_(a * 8)) * k : 0} maoE={deus ? [-106, -206] : [-116, -140]} maoD={deus ? [106, -206] : [56, -90]} />
  </g>
  {deus
    ? <Placa x={1350} y={165} w={900} rot={-1.5} linhas={[["NA MÃO DE DEUS, *ABRE MAR*", 74]]} s={salta(a, P.deus + 0.1, 0.25, 1.4)} />
    : <Placa x={1400} y={170} w={900} rot={-1.5} linhas={[["NA SUA MÃO, *POUCO*", 98]]} s={salta(a, P.sua + 0.1, 0.25, 1.4)} />}
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 860, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1040, 600), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 800, 560), cena: c3 },
  { de: C.p4, cam: push(1.07, 1.0, 900, 620, 960, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 860, 520), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04), cena: c6 },
  { de: C.p7, cam: push(1.06, 1.0, 960, 500, 960, 540), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.08, 960, 540, 1100, 600), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 800, 600), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04), cena: c10 },
  { de: C.p11, cam: push(1.04, 1.0, 1000, 600, 960, 540), tremor: (a) => tremor(a, [C.p11 + 0.1], 14, 0.35), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.03), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1100, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.07, 960, 620, 960, 480), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 600), tremor: (a) => tremor(a, [ABRE + 0.15], 15, 0.6), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1050, 600), cena: c16 },
  { de: C.p17, cam: push(1.05, 1.0, 960, 600, 960, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.06, 960, 540, 1150, 640), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1000, 640), cena: c21 },
  { de: C.p22, cam: push(1.06, 1.0, 860, 540, 960, 540), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: pouco(false) },
  { de: C.p25, cam: push(1.04, 1.09, 960, 580, 960, 520), cena: pouco(true) },
];
export const APOIO_4: Ap[] = [
  { t: P.ovelhas + 0.3, txt: "CUIDAVA DE *OVELHAS*", ate: C.p3 - 0.08 },
  { t: P.ning, txt: "NINGUÉM VAI *ACREDITAR*", ate: C.p7 - 0.08 },
  { t: w("I2e", "pedaço"), txt: "ESSE *MESMO PAU*", ate: C.p15 - 0.08 },
  { t: P.falta + 0.3, txt: "O QUE *FALTA?*", ate: C.p19 - 0.08 },
  { t: P.jaai, txt: "O QUE *JÁ TÁ AÍ?*", ate: C.p21 - 0.08 },
];
export const SFX_4: Sfx[] = [
  { t: INI.i2 + 0.25, sfx: "pop", forca: 0.4 }, { t: C.p3 + 0.05, sfx: "luz", forca: 0.45 }, { t: C.p4 + 0.1, sfx: "carimbo", forca: 0.45 }, { t: P.quem - 0.1, sfx: "pop", forca: 0.4 }, { t: C.p6 + 0.05, sfx: "pop", forca: 0.35 },
  { t: C.p7, sfx: "luz", forca: 0.4 }, { t: P.era + 0.2, sfx: "ding", forca: 0.35 }, { t: P.pedaco, sfx: "pop", forca: 0.35 }, { t: P.chao - 0.45, sfx: "whoosh", forca: 0.45 }, { t: P.chao + 0.3, sfx: "baque", forca: 0.4 },
  { t: C.p11 + 0.1, sfx: "boing", forca: 0.6 }, { t: C.p12 + 0.1, sfx: "poeira", forca: 0.45 }, { t: C.p12 + 0.7, sfx: "poeira", forca: 0.4 }, { t: P.pau + 0.05, sfx: "coral_brilho", forca: 0.35 },
  { t: w("I2e", "levantou,") - 0.3, sfx: "whoosh", forca: 0.4 }, { t: ABRE, sfx: "whoosh", forca: 0.65 }, { t: ABRE + 0.15, sfx: "tum", forca: 0.5 }, { t: BATE, sfx: "baque", forca: 0.5 }, { t: C.p17 + 0.1, sfx: "gota", forca: 0.55 },
  ...[0, 1, 2].map((i) => ({ t: C.p18 + 0.2 + i * 0.35, sfx: "pop", forca: 0.28 })), { t: C.p19 + 0.04, sfx: "pop", forca: 0.35 }, { t: P.est - 0.08, sfx: "pagina", forca: 0.4 },
  { t: C.p20 + 0.1, sfx: "luz", forca: 0.4 }, { t: C.p21, sfx: "ding", forca: 0.35 }, { t: C.p22, sfx: "sinos_alegria", forca: 0.3 }, { t: C.p23, sfx: "whoosh", forca: 0.35 },
  { t: P.sua + 0.1, sfx: "pop", forca: 0.35 }, { t: P.abre - 0.45, sfx: "whoosh", forca: 0.6 }, { t: P.abre, sfx: "coral_brilho", forca: 0.45 },
];
