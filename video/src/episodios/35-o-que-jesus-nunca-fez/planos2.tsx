// Ep. 35 — PARTE 2: item 1, NUNCA OCUPADO (I1–I1h): Bartimeu, o cego de Jericó (Marcos 10:46-52).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { M as MASC, Pergaminho2 } from "../../estilo/v2/ovelha2";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, BARTIMEU35, Bia, Cuia35, Folha26, FundoRaios, J27, Jerico35, JESUS2, Lupa26, Manto35, Nair, Palmeira35, Placa, POVO35, Rafa, Rasga35, Tio } from "./kit35";
import { Banco2, Bolhas2, BracoPare2, Cordao2, Cozinha2, Jerusalem2, Loja2, Onibus2, Pia2, PlacaEstrada2, Poeira2, Prato2, Relogio2, SenhaRasga2, Vento2 } from "./elenco2";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  jesus: w("I1", "Jesus"), nunca: w("I1", "nunca"), esteve: w("I1", "esteve"), demais: w("I1", "demais."),
  b0: w("I1b", "Jesus"), com: w("I1b", "com"), mult: w("I1b", "multidão"), e: w("I1b", "E,"), tinha: w("I1b", "tinha"), cego: w("I1b", "cego"), esm: w("I1b", "esmola."), bart: w("I1b", "Bartimeu."),
  ele: w("I1c", "Ele"), jes: w("I1c", "Jesus,"), comeca: w("I1c", "começa"), grit: w("I1c", "Jesus,", 2), mim: w("I1c", "mim!"),
  povoE: w("I1d", "E"), cala: w("I1d", "Cala"), ai: w("I1d", "Aí"), alto: w("I1d", "alto"),
  agora: w("I1e", "Agora"), duas: w("I1e", "duas"), marcos: w("I1e", "Marcos"), jp: w("I1e", "Jesus"), parou: w("I1e", "parou."),
  indo: w("I1f", "indo"), jer: w("I1f", "Jerusalém."), era: w("I1f", "Era"), eEle: w("I1f", "E"), parou2: w("I1f", "parou,"), que: w("I1f", "que"), atrap: w("I1f", "atrapalhando."),
  capa: w("I1g", "capa,"), deu: w("I1g", "deu"), saiu: w("I1g", "saiu"), enx: w("I1g", "enxergando."),
  entao: w("I1h", "Então"), eleH: w("I1h", "ele."), onib: w("I1h", "No"), fila: w("I1h", "na"), lav: w("I1h", "lavando"), aL: w("I1h", "a"), sua: w("I1h", "sua"), nao: w("I1h", "não"), atr: w("I1h", "atrapalhando"), ning: w("I1h", "ninguém."),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.esteve), p3: c(M.b0), p4: c(M.com), p5: c(M.e), p6: c(M.tinha), p7: c(M.esm), p8: c(M.ele), p9: c(M.grit), p10: c(M.povoE), p11: c(M.cala), p12: c(M.ai), p13: c(M.agora), p14: c(M.parou), p15: c(M.indo), p16: c(M.era), p17: c(M.eEle), p18: c(M.que), p19: c(w("I1g", "Bartimeu")), p20: D(M.deu - 0.15), p21: D(M.saiu - 0.08), p22: c(M.entao), p23: D(M.eleH - 0.08), p24: D(M.onib + 0.85), p25: c(M.aL), p26: c(M.sua),
};
const luz = (cx: number, cy: number, rx: number, ry: number, op = 0.85) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff6cf" opacity={op} filter="url(#bri2)" />;
const Moeda: React.FC<{ x: number; y: number }> = ({ x, y }) => <ellipse cx={x} cy={y} rx={26} ry={20} fill="#f2c94c" {...J27} />;

// 1 — Um: o relógio gigante vai parando
const c1 = (a: number) => { const k = k01(a, INI.i1, M.nunca + 0.1), ang = 900 * (1 - (1 - k) * (1 - k)); return <V>
  <FundoRaios a={0} cx={800} cy={520} />
  <g filter="url(#t2)"><g transform={`translate(800 ${540 + (k < 1 ? 4 * s_(a * 30) : 0)})`}><Relogio2 ang={ang} /></g>
    <Ps id="p2a" a={a} k={2} x={1470} y={1310} s={2.7} {...JESUS2} expr="sorri" vira={-0.3} incl={2 * s_(a * 3)} maoE={[-124, -206]} maoD={[62, -116]} />
    <Ov id="o2a" a={a} k={1} x={430} y={1190} s={2.1} expr={k < 1 ? "firme" : "ri"} vira={0.5} olho={[16, -12]} incl={k < 1 ? 5 : -3} maoE={[-70, -110]} maoD={[108, -214]} /></g>
</V>; };
// 2 — a placa OCUPADO: a ovelhinha arranca e rasga
const c2 = (a: number) => { const r = Easing.out(Easing.cubic)(k01(a, M.demais - 0.12, M.demais + 0.2)), sw = 3 * s_(a * 4) * (1 - r); return <V>
  <FundoRaios a={a} cx={960} cy={540} />{luz(1430, 560, 520, 540)}
  <g filter="url(#t2)">{r < 0.05 && <path d="M520 -40 L520 440 M1000 -40 L1000 440" stroke={L} strokeWidth={10} />}
    <Ps id="p2b" a={a} k={2} x={1490} y={1290} s={2.7} {...JESUS2} expr="sorri" vira={-0.45} maoE={[-70, -110]} maoD={[80, -130]} />
    <g transform={`translate(760 ${560 + 190 * r}) rotate(${sw})`}><Rasga35 id="p2r" txt="OCUPADO" rasga={r} s={1.1} /></g>
    {r < 0.05 && <path d={`M${740 + sw * 6} ${560 + 150} Q730 800 692 822`} fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />}
    <Ov id="o2b" a={a} k={1} x={560} y={1350} s={2.2} expr={r > 0.2 ? "ri" : "firme"} vira={0.4} pulo={r > 0.2 ? 14 * abs(s_(a * 10)) : 0} maoE={[-104, -218]} maoD={[60, -240]} /></g>
</V>; };
// 3 — saindo de Jericó: Jesus na frente, a multidão atrás
const c3 = (a: number) => { const k = k01(a, C.p3, C.p4), bob = (n: number) => -12 * abs(s_(a * 7 + n)); return <V>
  <Jerico35 a={a} px={960} />
  <g filter="url(#t2)">{[[620, 1.25, 1], [1300, 1.25, 2], [790, 1.45, 3], [1150, 1.45, 4], [400, 1.6, 0], [1540, 1.6, 5]].map(([x, s, i], n) => <Ps key={n} id={`p2c${n}`} a={a + n} x={x} y={(s > 1.5 ? 1060 : s > 1.3 ? 960 : 880) + bob(n)} s={s + 0.12 * k} {...POVO35[i]} expr={n % 2 ? "sorri" : "fala"} vira={x < 960 ? 0.3 : -0.3} maoE={[-70, -130 - 30 * s_(a * 7 + n)]} maoD={[70, -130 + 30 * s_(a * 7 + n)]} />)}
    <Ps id="p2cj" a={a} k={2} x={960} y={1230 + 60 * k + bob(0)} s={2.25 + 0.2 * k} {...JESUS2} expr="sorri" rot={1.6 * s_(a * 7)} maoE={[-84, -130 - 22 * s_(a * 7)]} maoD={[84, -130 + 22 * s_(a * 7)]} />
    <Ov id="o2c" a={a} k={1} x={380} y={1140} s={1.9} expr="ri" vira={0.4} pulo={26 * abs(s_(a * 7))} passo={s_(a * 7)} maoD={[104, -190]} maoE={[-80, -150]} /></g>
</V>; };
// 4 — a multidão de perto, andando
const c4 = (a: number) => { const x = 60 * k01(a, C.p4, C.p5), bob = (n: number) => -14 * abs(s_(a * 7.5 + n)); return <V>
  <g transform={`translate(${-2 * x} 0)`}><Jerico35 a={a} px={260} /></g>
  <g filter="url(#t2)">{[[190, 1.9, 1, 1000], [520, 1.9, 4, 990], [860, 1.95, 3, 1000], [330, 2.3, 0, 1230], [760, 2.3, 2, 1250]].map(([px, s, i, y], n) => <Ps key={n} id={`p2d${n}`} a={a + n} x={px + x} y={y + bob(n)} s={s} {...POVO35[i]} expr={n % 2 ? "fala" : "sorri"} vira={0.5} maoE={[-60, -120]} maoD={[76, -140 - 24 * s_(a * 7 + n)]} />)}
    <Ps id="p2dj" a={a} k={2} x={1430 + x} y={1330 + bob(2)} s={2.75} {...JESUS2} expr="calmo" vira={0.4} rot={1.4 * s_(a * 7.5)} maoE={[-70, -112]} maoD={[92, -150]} />
    <Ov id="o2d" a={a} k={1} x={1080} y={1140} s={1.75} expr="surpresa" vira={-0.6} olho={[-18, -10]} pulo={18 * abs(s_(a * 7.5))} maoE={[-116, -176]} maoD={[60, -100]} /></g>
</V>; };
// 5 — na beira da estrada: a cuia vazia
const c5 = (a: number) => { const k = suave(a, C.p5, C.p5 + 0.5); return <V>
  <g transform="translate(-520 -250) scale(1.45)"><Jerico35 a={a} px={1800} /></g>
  <g filter="url(#t2)"><Ps id="p2e" a={a} k={2} x={1340} y={1520} s={2.95} {...BARTIMEU35} expr="olhos-fechados" incl={-5 + 2 * s_(a * 2)} vira={-0.4} maoE={[-112, -136]} maoD={[40, -90]} />
    <g transform={`translate(${lerp(760, 850, k)} 1030) rotate(${3 * s_(a * 5) * (1 - k01(a, C.p5, C.p5 + 1))})`}><Cuia35 s={3.2} moedas={0} /></g>
    <Ov id="o2e" a={a} k={1} x={390} y={1190} s={2.1} expr="triste" vira={0.6} olho={[18, 14]} incl={8 + 3 * s_(a * 2.4)} maoE={[-50, -100]} maoD={[112, -150]} /></g>
</V>; };
// 6 — um cego pedindo esmola (a ovelhinha põe uma moeda)
const c6 = (a: number) => { const q = k01(a, M.cego + 0.1, M.cego + 0.55), passa = (a - C.p6) * 230; return <V>
  <Jerico35 a={a} px={340} />
  <g filter="url(#t2)">{[0, 3].map((i, n) => <Ps key={i} id={`p2f${n}`} a={a + n} x={1500 - n * 330 + passa} y={900 - 10 * abs(s_(a * 8 + n))} s={1.15} {...POVO35[i]} expr="calmo" vira={0.6} />)}
    <Ps id="p2fb" a={a} k={2} x={760} y={1310} s={2.7} {...BARTIMEU35} expr="olhos-fechados" vira={0.25} incl={3 * s_(a * 2)} maoE={[-46, -96]} maoD={[120, -156]} />
    <g transform="translate(1112 888)"><Cuia35 s={1.5} moedas={q >= 1 ? 1 : 0} /></g>
    <Ov id="o2f" a={a} k={1} x={1470} y={1270} s={2.25} expr={q >= 1 ? "doce" : "triste"} vira={-0.6} olho={[-18, 6]} maoE={[-122, -212]} maoD={[60, -100]} />
    {q > 0 && q < 1 && <Moeda x={lerp(1190, 1120, q)} y={lerp(770, 830, q * q) - 60 * s_(q * Math.PI)} />}</g>
</V>; };
// 7 — Bartimeu.
const c7 = (a: number) => <V>
  <g transform="translate(-960 -420) scale(1.7)"><Jerico35 a={a} px={520} /></g>
  <g filter="url(#t2)">{luz(720, 540, 520, 520, 0.7)}
    <Ps id="p2g" a={a} k={2} x={730} y={1570} s={3.6} {...BARTIMEU35} expr="olhos-fechados" incl={-3 + 2 * s_(a * 3)} maoE={[-70, -100]} maoD={[70, -100]} />
    <Ov id="o2g" a={a} k={1} x={1480} y={1290} s={2.1} expr="fala" vira={-0.5} olho={[-16, -12]} maoE={[-96, -226]} maoD={[60, -100]} /></g>
  <Placa x={1400} y={370} w={720} rot={3} linhas={[["BARTIMEU", 140]]} s={salta(a, M.bart - 0.1, 0.22)} />
</V>;
// 8 — ele escuta que é Jesus... e enche o peito pra gritar
const c8 = (a: number) => { const m = suave(a, M.comeca - 0.1, M.comeca + 0.25), e = suave(a, M.ele, M.ele + 0.3); return <V>
  <g transform="translate(-500 -330) scale(1.45)"><Jerico35 a={a} px={1750} /></g>
  <g filter="url(#t2)">{m < 0.5 && [0, 1, 2].map((i) => { const p = (a * 1.3 + i / 3) % 1; return <path key={i} d={`M${1800 - 260 * p} ${470} q-90 130 0 260`} fill="none" stroke="#fffdf6" strokeWidth={18} strokeLinecap="round" opacity={1 - p} />; })}
    <Ps id="p2h" a={a} k={2} x={1060} y={1470} s={3.25} ss={[1 + 0.04 * m, 1 + 0.04 * m]} {...BARTIMEU35} piscar expr={m > 0.6 ? "clama" : "olhos-fechados"} incl={lerp(8 * e, -5, m)} vira={lerp(0.45, 0.1, m)} maoE={[lerp(-50, -68, m), lerp(-100, -252, m)]} maoD={[lerp(lerp(60, 80, e), 68, m), lerp(lerp(-110, -268, e), -252, m)]} />
    <Ov id="o2h" a={a} k={1} x={390} y={1290} s={2.2} expr={m > 0.5 ? "firme" : "surpresa"} vira={0.6} olho={[18, -10]} incl={lerp(8, -4, m)} maoD={[lerp(104, 44, m), lerp(-204, -168, m)]} maoE={[lerp(-60, -44, m), lerp(-100, -168, m)]} /></g>
  {a < M.comeca && <Balao x={1600} y={300} w={460} h={170} txt={["É *JESUS!*"]} tam={90} ponta={[1800, 500]} s={salta(a, M.jes - 0.1, 0.2)} rot={3} />}
</V>; };
// 9 — JESUS, TEM PENA DE MIM!
const c9 = (a: number) => { const g = salta(a, M.grit - 0.08, 0.2, 1.8); return <V>
  <FundoRaios a={a} cx={620} cy={700} />
  <g filter="url(#t2)"><Ps id="p2i" a={a} k={2} x={520} y={1420} s={2.75} {...BARTIMEU35} piscar expr="clama" incl={-7} vira={0.4} rot={-2 + 1.2 * s_(a * 22)} maoE={[-70, -250]} maoD={[72, -250]} />
    <Ov id="o2i" a={a} k={1} x={1460} y={1310} s={2.1} expr="fala" vira={-0.6} olho={[-18, -10]} pulo={16 * abs(s_(a * 9))} maoE={[-52, -170]} maoD={[52, -170]} /></g>
  <Balao x={1280} y={330} w={1020} h={430} txt={["JESUS, TEM", "PENA DE *MIM!*"]} tam={138} ponta={[760, 660]} s={g * (1 + 0.025 * s_(a * 20))} rot={-2} />
</V>; };
// 10 — e o povo? viram a cara pra ele
const c10 = (a: number) => { const k = suave(a, C.p10, C.p10 + 0.45); return <V>
  <Jerico35 a={a} px={1900} />
  <g filter="url(#t2)"><Ps id="p2jb" a={a} k={2} x={290} y={1270} s={1.95} {...BARTIMEU35} expr="olhos-fechados" vira={0.5} maoE={[-50, -100]} maoD={[60, -130]} />
    {[[880, 2.2, 1, 1180], [1260, 2.55, 3, 1290], [1680, 2.95, 2, 1420]].map(([x, s, i, y], n) => <Ps key={n} id={`p2j${n}`} a={a + n} x={x} y={y} s={s} {...POVO35[i]} expr="firme" vira={lerp(0.4, -0.6, k)} incl={-6 * k} maoE={[-60, -110]} maoD={[60, -110]} />)}
    <Ov id="o2j" a={a} k={1} x={610} y={1180} s={1.65} expr="surpresa" vira={0.5} olho={[18, -14]} maoE={[-80, -150]} maoD={[80, -150]} /></g>
</V>; };
// 11 — cala a boca, cego: dedo na boca e mãos na frente dele
const c11 = (a: number) => { const k = salta(a, M.cala - 0.08, 0.25, 1.4), push_ = 24 * s_(a * 8); return <V>
  <Jerico35 a={a} px={960} />
  <g filter="url(#t2)">{[[330, 1, 0.4], [1590, 4, -0.4]].map(([x, i, v], n) => <Ps key={n} id={`p2k${n}`} a={a + n} x={x} y={1180} s={2.2} {...POVO35[i]} expr="firme" vira={v} incl={v * 12} dedoD={n === 0} maoE={n ? [-14, -236] : [-60, -110]} maoD={n ? [60, -110] : [10, -236]} />)}
    <Ps id="p2kb" a={a} k={2} x={960} y={1270} s={2.55} {...BARTIMEU35} expr="olhos-fechados" incl={4 * s_(a * 3)} maoE={[-96, -180]} maoD={[96, -180]} />
    <BracoPare2 x={lerp(100, 640, k) - push_} y={880} l={-1} cor="#7fa36b" pele="#ecbd96" s={1.1} />
    <BracoPare2 x={lerp(1820, 1280, k) + push_} y={880} l={1} cor="#c98aa0" pele="#f8d3b4" s={1.1} />
    <Ov id="o2k" a={a} k={1} x={960} y={1330} s={1.75} expr="firme" maoE={[-130, -200]} maoD={[130, -200]} rot={2 * s_(a * 8)} /></g>
  <Balao x={1420} y={190} w={460} h={170} txt={["*SHHH!*"]} tam={104} ponta={[1560, 380]} s={k} rot={4} />
</V>; };
// 12 — ele gritou MAIS ALTO
const c12 = (a: number) => { const g = salta(a, M.ai + 0.3, 0.3, 1.6), v = k01(a, M.ai + 0.3, M.ai + 0.6); return <V>
  <Jerico35 a={a} px={300} />
  <Balao x={1080} y={300} w={1880} h={560} txt={["TEM PENA", "DE *MIM!*"]} tam={232} ponta={[660, 760]} s={g * (1 + 0.02 * s_(a * 24))} rot={-2} />
  <g filter="url(#t2)">{[[1270, 4, 1230], [1640, 3, 1300]].map(([x, i, y], n) => <Ps key={n} id={`p2l${n}`} a={a + n} x={x + 50 * v} y={y} s={2} rot={v * (15 + 3 * s_(a * 18 + n))} {...POVO35[i]} expr={v > 0 ? "espanto" : "firme"} vira={-0.5} maoE={[-100, -200 - 20 * s_(a * 14)]} maoD={[120, -230]} />)}
    <Ps id="p2lb" a={a} k={2} x={480} y={1500} s={2.45} {...BARTIMEU35} piscar expr="clama" incl={-8} vira={0.5} rot={1.5 * s_(a * 26)} maoE={[-72, -252]} maoD={[72, -252]} />
    <Ov id="o2l" a={a} k={1} x={880} y={1170} s={1.75} expr={v > 0 ? "surpresa" : "feliz"} rot={v * 16} orelha={-0.8 * v} vira={-0.4} maoE={[-118, -170]} maoD={[80, -140]} />
    {v > 0 && <Vento2 a={a} ys={[640, 760, 900, 1010]} x0={900} />}</g>
</V>; };
// 13 — repara: Marcos 10:49
const c13 = (a: number) => { const e = salta(a, M.marcos - 0.15, 0.35, 1.2), m = k01(a, M.jp - 0.05, M.parou); return <V>
  <FundoRaios a={a} cx={1180} cy={540} />{luz(1180, 560, 720, 540)}
  <g filter="url(#t2)">{e < 0.02 && [0, 1].map((i) => <g key={i} transform={`translate(${980 + i * 440} ${520 + 14 * s_(a * 4 + i * 2)}) rotate(${i ? 4 : -4}) scale(${salta(a, M.duas - 0.3 + i * 0.22, 0.25)})`}><path d="M-170 -130 L168 -136 L174 130 L-166 136 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><path d="M-100 40 L100 40" stroke="#f7d24a" strokeWidth={56} strokeLinecap="round" /></g>)}
    {e > 0.02 && <g transform={`translate(1240 ${lerp(1500, 570, e)})`}><Folha26 titulo="MARCOS 10:49" w={980} h={640} linhas={[{ txt: "*JESUS PAROU*", tam: 132, m }]} /></g>}
    <Ov id="o2m" a={a} k={1} x={390} y={1290} s={2.6} expr={a > M.jp ? "surpresa" : "doce"} vira={0.6} olho={[18, -8]} maoE={[-60, -100]} maoD={[112, -176]} />
    <g transform={`translate(${390 + 112 * 2.6 + 60} ${1290 - 176 * 2.6 - 60})`}><Lupa26 s={0.62} rot={4 * s_(a * 3)} /></g></g>
</V>; };
// 14 — PAROU: os pés de Jesus freiam e a multidão bate atrás
const c14 = (a: number) => { const t = C.p14, k = Easing.out(Easing.cubic)(k01(a, t, t + 0.28)), bate = k01(a, t + 0.14, t + 0.34), x = lerp(520, 860, k); return <V>
  <g transform="translate(-260 -150) scale(1.15)"><Jerico35 a={a} px={1750} /></g>
  <g filter="url(#t2)">{[[1350, 0, 16], [1540, 1, 9], [1730, 2, 3]].map(([px, i, r], n) => <Ps key={n} id={`p2n${n}`} a={a + n} x={px - 90 * bate - n * 14 * bate} y={890} s={1.5} rot={-r * s_(bate * Math.PI * 0.85)} {...POVO35[i]} expr={bate > 0 ? "espanto" : "sorri"} vira={-0.4} maoE={[-116, -200]} maoD={[60, -190]} />)}
    <Ps id="p2nj" a={a} k={2} x={x} y={1000} s={4.3} rot={-6 * (1 - k)} {...JESUS2} expr="calmo" maoE={[-90, -120]} maoD={[90, -120]} />
    <g transform={`translate(${x + 180} 1010)`}><Poeira2 k={k01(a, t + 0.12, t + 0.8)} /></g><g transform={`translate(${x - 180} 1010)`}><Poeira2 k={k01(a, t + 0.12, t + 0.8)} l={-1} /></g>
    <Ov id="o2n" a={a} k={1} x={270} y={1180} s={1.95} expr="surpresa" vira={0.6} olho={[18, 4]} rot={-12 * s_(bate * Math.PI)} maoE={[-110, -190]} maoD={[110, -170]} /></g>
</V>; };
// 15 — indo pra Jerusalém
const c15 = (a: number) => { const k = k01(a, C.p15, C.p16), bob = -12 * abs(s_(a * 7)); return <V>
  <Jerico35 a={a} px={-100} />
  <g filter="url(#t2)"><g transform="translate(1500 1070)"><g transform={`scale(${salta(a, M.jer - 0.25, 0.3, 1.1) * 0.12 + 1})`}><PlacaEstrada2 /></g></g>
    <Ps id="p2oj" a={a} k={2} x={lerp(520, 700, k)} y={1300 + bob} s={2.65} {...JESUS2} expr="calmo" vira={0.5} rot={1.4 * s_(a * 7)} maoE={[-80, -120 - 26 * s_(a * 7)]} maoD={[86, -130 + 26 * s_(a * 7)]} />
    <Ov id="o2o" a={a} k={1} x={1130} y={1290} s={1.9} expr="fala" vira={0.4} olho={[16, -14]} pulo={20 * abs(s_(a * 7))} maoD={[112, -200]} maoE={[-70, -110]} /></g>
</V>; };
// 16 — a viagem mais importante
const c16 = (a: number) => <V>
  <Jerusalem2 a={a} />
  <g filter="url(#t2)"><Ps id="p2pj" a={a} k={2} x={520} y={1350} s={2.55} {...JESUS2} expr="calmo" vira={0.55} incl={-3} maoE={[-70, -110]} maoD={[66, -176]} />
    <Ov id="o2p" a={a} k={1} x={1020} y={1110} s={1.95} expr="surpresa" vira={0.5} olho={[18, -14]} maoE={[-56, -112]} maoD={[56, -112]} objPeito={<g transform={`translate(0 -108) rotate(${3 * s_(a * 2)})`}><Pergaminho2 w={104} h={70} /><path d="M-30 14 q18 -30 34 -8 q14 10 26 -20" stroke="#c8392b" strokeWidth={5} fill="none" strokeDasharray="9 7" /></g>} /></g>
</V>;
// 17 — e ele parou: vira as costas pra placa e olha pro Bartimeu
const c17 = (a: number) => { const v = suave(a, M.parou2 - 0.15, M.parou2 + 0.2); return <V>
  <Jerico35 a={a} px={260} />
  <g filter="url(#t2)"><g transform="translate(1660 960) scale(0.82)"><PlacaEstrada2 /></g>
    {[[1420, 0], [1780, 1]].map(([x, i], n) => <Ps key={n} id={`p2q${n}`} a={a + n} x={x} y={1120} s={1.55} {...POVO35[i]} expr={v > 0.5 ? "espanto" : "sorri"} vira={lerp(0.4, -0.55, v)} />)}
    <Ps id="p2qb" a={a} k={2} x={260} y={1190} s={1.7} {...BARTIMEU35} expr="olhos-fechados" vira={0.5} maoE={[-70, -190]} maoD={[96, -170]} />
    <Ps id="p2qj" a={a} k={2} x={1090} y={1340} s={2.75} rot={-3 * v} {...JESUS2} expr={v > 0.5 ? "sorri" : "calmo"} vira={lerp(0.55, -0.6, v)} incl={-5 * v} maoE={[lerp(-70, -126, v), lerp(-110, -168, v)]} maoD={[76, -116]} />
    <Ov id="o2q" a={a} k={1} x={640} y={1210} s={1.65} expr={v > 0.5 ? "ri" : "feliz"} vira={lerp(0.5, -0.6, v)} olho={[lerp(14, -18, v), -6]} maoE={[lerp(-60, -124, v), lerp(-90, -172, v)]} /></g>
</V>; };
// 18 — por um homem que todo mundo achava que atrapalhava: povo de queixo caído
const c18 = (a: number) => <V>
  <g transform="translate(-600 -300) scale(1.4)"><Jerico35 a={a} px={1600} /></g>
  <g filter="url(#t2)">{[[360, 3, 1400, 2.85], [950, 4, 1350, 2.7], [1540, 5, 1420, 2.85]].map(([x, i, y, s], n) => { const e = salta(a, C.p18 + 0.05 + n * 0.2, 0.22); return <Ps key={n} id={`p2r${n}`} a={a + n} k={9} x={x} y={y - 26 * s_(c01(e) * Math.PI)} s={s} {...POVO35[i]} expr={e > 0 ? "espanto" : "calmo"} vira={-0.55} maoE={n === 1 ? [-52, -238] : [-60, -100]} maoD={n === 1 ? [52, -238] : [60, -100]} />; })}
    <Ov id="o2r" a={a} k={1} x={1700} y={1180} s={1.65} expr={a > M.atrap ? "doce" : "fala"} vira={-0.6} olho={[-18, -6]} maoE={[-124, -176]} maoD={[60, -100]} rot={2 * s_(a * 4)} /></g>
</V>;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
// 19 — largou a capa
const c19 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, M.capa - 0.3, M.capa + 0.55)); return <V>
  <Jerico35 a={a} px={1650} />
  <g filter="url(#t2)"><g transform={`translate(${lerp(760, 420, k)} ${lerp(880, 500, k)}) rotate(${-30 * k})`}><Manto35 s={1.55} voa={1} a={a} /></g>
    <Ps id="p2s" a={a} k={2} x={1000} y={1320} s={2.65} rot={4 * k} {...BARTIMEU35} expr="olhos-fechados" incl={5} vira={0.2} maoE={[lerp(-90, -126, k), lerp(-150, -250, k)]} maoD={[108, -206]} />
    <Ov id="o2s" a={a} k={1} x={1540} y={1280} s={2.1} expr="surpresa" vira={-0.6} olho={[-18, -14]} pulo={20 * s_(k * Math.PI)} maoE={[-108, -210]} maoD={[96, -200]} /></g>
</V>; };
// 20 — deu um pulo
const c20 = (a: number) => { const k = k01(a, M.deu - 0.1, C.p21 + 0.25), h = 330 * s_(k * Math.PI * 0.85); return <V>
  <Jerico35 a={a} px={520} />
  <g filter="url(#t2)">{[[200, 1], [1760, 4]].map(([x, i], n) => <Ps key={n} id={`p2t${n}`} a={a + n} x={x} y={940} s={1.35} {...POVO35[i]} expr="espanto" vira={n ? -0.5 : 0.5} />)}
    <g transform="translate(1000 1040)"><Manto35 s={1.2} /></g>
    <ellipse cx={960} cy={1045} rx={190 - h * 0.25} ry={24} fill={L} opacity={0.18} />
    <Ps id="p2tb" a={a} k={2} x={960} y={1150 - h} s={2.15} {...BARTIMEU35} expr="olhos-fechados" incl={-5} rot={5 * s_(a * 9)} maoE={[-118, -266]} maoD={[118, -266]} />
    <Ov id="o2t" a={a} k={1} x={440} y={1180} s={2} expr="ri" pulo={h * 0.34} maoE={[-96, -220]} maoD={[96, -220]} />
    <g transform="translate(960 1060)"><Poeira2 k={k01(a, C.p20, C.p20 + 0.6)} /><Poeira2 k={k01(a, C.p20, C.p20 + 0.6)} l={-1} /></g></g>
</V>; };
// 21 — os olhos abrem: a primeira coisa que ele vê é Jesus
const c21 = (a: number) => { const t = M.enx - 0.25, ab = a >= t, e = salta(a, t, 0.35, 1.2); return <V>
  <FundoRaios a={a} cx={1420} cy={540} />{ab && luz(1430, 520, 480 * e, 520 * e, 0.95)}
  <g filter="url(#t2)"><Ps id="p2uj" a={a} k={9} x={lerp(1640, 1450, suave(a, C.p21, t + 0.2))} y={1420} s={3} {...JESUS2} expr="sorri" vira={-0.45} incl={-4} maoE={[-96, -150]} maoD={[60, -110]} />
    <Ps id="p2ub" a={a} k={9} x={500} y={1470} s={3.15} {...BARTIMEU35} expr={ab ? (a < t + 0.55 ? "espanto" : "calmo") : "olhos-fechados"} vira={0.45} incl={ab ? 4 : -3} maoE={[-60, -110]} maoD={[lerp(60, 74, e), lerp(-120, -196, e)]} />
    <Ov id="o2u" a={a} k={1} x={975} y={1150} s={1.55} expr={ab ? "chora" : "reza"} vira={ab ? 0.4 : -0.3} maoE={[-16, -110]} maoD={[16, -110]} /></g>
  {ab && [[330, 300], [760, 260], [900, 520]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${salta(a, t + i * 0.1, 0.25) * (1 + 0.15 * s_(a * 8 + i))})`} d="M0 -46 L11 -11 L46 0 L11 11 L0 46 L-11 11 L-46 0 L-11 -11 Z" fill="#f2c94c" {...J27} />)}
</V>; };
// 22 — então pode falar com ele
const c22 = (a: number) => { const k = suave(a, C.p22, C.p22 + 0.45); return <V>
  <FundoRaios a={a} cx={1200} cy={540} />{luz(1200, 560, 620, 560)}
  <g filter="url(#t2)"><Ps id="p2vj" a={a} k={2} x={1240} y={1400} s={3} {...JESUS2} expr="sorri" vira={-0.3} incl={-4 * k} maoE={[lerp(-60, -126, k), lerp(-100, -176, k)]} maoD={[lerp(60, 126, k), lerp(-100, -176, k)]} />
    <Ov id="o2v" a={a} k={1} x={480} y={1180} s={2.4} expr="reza" vira={0.5} incl={5 + 2 * s_(a * 3)} maoE={[-10, -116]} maoD={[10, -116]} /></g>
</V>; };
// 23 — no ônibus
const c23 = (a: number) => { const b = 7 * s_(a * 11); return <V>
  <Onibus2 a={a} />
  <g filter="url(#t2)"><Rafa id="p2wr" a={a} x={760} y={1420 + b} s={2.75} expr="olhos-fechados" vira={0.3} incl={5} maoE={[-12, -168]} maoD={[12, -168]} />
    <Ps id="p2wj" a={a} k={2} x={1330} y={1390 + b * 0.6} s={2.75} {...JESUS2} expr="sorri" vira={-0.6} incl={-9} rot={-3} maoE={[-78, -264]} maoD={[60, -100]} />
    <g transform={`translate(760 ${960 + b})`}><Banco2 /></g><g transform={`translate(1360 ${960 + b * 0.6})`}><Banco2 /></g>
    <path d="M280 -40 L280 1100" stroke={L} strokeWidth={36} /><path d="M280 -40 L280 1100" stroke="#cfd4da" strokeWidth={22} />
    <Ov id="o2w" a={a} k={1} x={430} y={1180} s={1.8} expr="doce" vira={0.5} rot={2.5 * s_(a * 5)} maoE={[-84, -170]} maoD={[60, -100]} /></g>
</V>; };
// 24 — na fila
const c24 = (a: number) => <V>
  <Loja2 />
  <g filter="url(#t2)"><Nair id="p2xn" a={a} x={330} y={1200} s={2.1} vira={-0.5} expr="calmo" maoD={[50, -100]} />
    <Tio id="p2xt" a={a} x={850} y={1300} s={2.55} expr="olhos-fechados" vira={0.3} incl={4 + 2 * s_(a * 3)} maoE={[-12, -164]} maoD={[12, -164]} />
    <Ps id="p2xj" a={a} k={2} x={1340} y={1300} s={2.6} {...JESUS2} expr="sorri" vira={-0.6} incl={-8} maoE={[-78, -264]} maoD={[60, -100]} />
    <Cordao2 />
    <Ov id="o2x" a={a} k={1} x={1750} y={1110} s={1.7} expr="feliz" vira={-0.5} olho={[-18, -8]} pulo={10 * abs(s_(a * 6))} maoE={[-96, -150]} maoD={[50, -90]} /></g>
</V>;
// 25 — lavando a louça
const c25 = (a: number) => { const g = 14 * s_(a * 12), e = 5 * s_(a * 12); return <V>
  <Cozinha2 />
  <g filter="url(#t2)"><Bia id="p2yb" a={a} x={820} y={1350} s={2.7} expr="fala" vira={0.45} incl={4} maoE={[-42 + e, -158]} maoD={[48 - e, -158]} />
    <Ps id="p2yj" a={a} k={2} x={1420} y={1340} s={2.65} {...JESUS2} expr="sorri" vira={-0.6} incl={-8} maoE={[-78, -264]} maoD={[60, -100]} />
    <Pia2 a={a} x={820} /><g transform={`translate(${826 + g} 912)`}><Prato2 rot={g * 3} /></g>
    <Bolhas2 a={a} x={820} y={900} />
    <Ov id="o2y" a={a} k={1} x={300} y={1150} s={1.75} expr="ri" vira={0.5} maoE={[-100, -200]} maoD={[108, -186 + 12 * s_(a * 8)]} /></g>
</V>; };
// 26 — a sua oração não atrapalha ninguém
const c26 = (a: number) => { const r = Easing.out(Easing.cubic)(k01(a, M.atr, M.atr + 0.45)); return <V>
  <FundoRaios a={a} cx={1220} cy={520} />{luz(1220, 540, 600, 560)}
  <g filter="url(#t2)">{[0, 1, 2].map((i) => { const p = (a * 0.9 + i / 3) % 1; return <path key={i} d={`M${1810 - 200 * p} 380 q-80 130 0 260`} fill="none" stroke="#e0a93a" strokeWidth={14} strokeLinecap="round" opacity={1 - p} />; })}
    <Ps id="p2zj" a={a} k={2} x={1200} y={1430} s={3.15} {...JESUS2} expr="sorri" incl={7 * suave(a, M.nao - 0.2, M.nao + 0.2)} maoE={[-60, -100]} maoD={[82, -266]} />
    <Ov id="o2z" a={a} k={1} x={440} y={1100} s={2.35} expr={r > 0.1 ? "ri" : "firme"} vira={0.3} pulo={r > 0.4 ? 18 * abs(s_(a * 9)) : 0} maoE={[lerp(-42, -66, r), lerp(-100, -132, r)]} maoD={[lerp(42, 66, r), lerp(-100, -132, r)]} />
    <g transform="translate(440 850)"><SenhaRasga2 k={r} s={0.74} /></g></g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 900, 580), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: c3 },
  { de: C.p4, cam: push(1.03, 1.0), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.07, 960, 540, 860, 640), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1040, 580), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 900, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.08, 960, 540, 1100, 520), cena: c8 },
  { de: C.p9, cam: push(1.03, 1.0), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [M.ai + 0.32], 16, 0.55), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1140, 560), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.04, 960, 540, 900, 620), tremor: (a) => tremor(a, [C.p14 + 0.14], 14, 0.4), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.1, 960, 540, 1140, 500), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 860, 580), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.03), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.07, 960, 540, 960, 520), cena: c21 },
  { de: C.p22, cam: push(1.03, 1.0), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04, 960, 540, 1040, 560), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.04, 960, 540, 900, 580), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.06, 960, 540, 1000, 540), cena: c26 },
];
export const APOIO_2: Ap[] = [
  { t: M.mult - 0.05, txt: "UMA *MULTIDÃO*", ate: C.p5 - 0.05 }, { t: M.cego - 0.05, txt: "PEDINDO *ESMOLA*", ate: C.p7 - 0.05 },
  { t: M.jer + 1.5, txt: "A VIAGEM MAIS *IMPORTANTE*", ate: C.p17 - 0.05 }, { t: M.atrap - 0.7, txt: "ELE *ATRAPALHAVA?*", ate: C.p19 - 0.05 },
  { t: M.sua, txt: "NÃO ATRAPALHA *NINGUÉM*", ate: INI.cta - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: M.jesus, sfx: "pop", forca: 0.35 }, { t: M.nunca + 0.1, sfx: "ding", forca: 0.4 }, { t: M.demais - 0.1, sfx: "papel_arranca", forca: 0.6 }, { t: C.p3, sfx: "multidao", forca: 0.4 }, { t: C.p5, sfx: "whoosh", forca: 0.35 },
  { t: M.cego + 0.55, sfx: "gota", forca: 0.4 }, { t: M.bart - 0.1, sfx: "pop", forca: 0.45 }, { t: M.jes - 0.1, sfx: "pop", forca: 0.35 }, { t: M.grit, sfx: "baque", forca: 0.4 }, { t: M.cala, sfx: "whoosh", forca: 0.45 }, { t: M.ai + 0.3, sfx: "tum", forca: 0.55 },
  { t: M.marcos - 0.15, sfx: "pagina", forca: 0.45 }, { t: M.jp, sfx: "marca_texto", forca: 0.45 }, { t: C.p14 + 0.05, sfx: "poeira", forca: 0.55 }, { t: C.p14 + 0.14, sfx: "baque", forca: 0.55 }, { t: M.jer - 0.2, sfx: "pop", forca: 0.35 }, { t: M.parou2, sfx: "whoosh", forca: 0.4 },
  { t: C.p18 + 0.05, sfx: "pop", forca: 0.4 }, { t: M.capa - 0.2, sfx: "whoosh", forca: 0.5 }, { t: M.deu, sfx: "boing", forca: 0.5 }, { t: M.enx - 0.25, sfx: "coral_brilho", forca: 0.5 }, { t: C.p23, sfx: "whoosh", forca: 0.3 }, { t: M.fila, sfx: "pop", forca: 0.3 }, { t: M.lav, sfx: "gota", forca: 0.4 }, { t: M.atr, sfx: "papel_arranca", forca: 0.5 },
];
