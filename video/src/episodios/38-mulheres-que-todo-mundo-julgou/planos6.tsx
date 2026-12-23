// Ep. 38 — PARTE 6 (I4–I4g, J5, J6): a das pedras. Jesus abaixa, escreve, os homens largam as pedras e ele tira ela do meio delas.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Ajoelha38, Balao, Bia, BracoPedra38, Dedo38, Escrita38, FundoRaios, HOMENS38, J27, JESUS2, Pedra38, PEDRAS38, Praca38 } from "./kit38";
import { Areia6, BracoEscreve6, Chao6, Lenco6, Palma6, PedraNome6, Pergaminho6, Vazio6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs;
const P = {
  peg: w("I4b", "Pegaram"), jog: w("I4b", "jogaram"), homem: w("I4b", "E", 2), ning: w("I4b", "Ninguém"),
  perg: w("I4c", "E"), lei: w("I4c", "lei"), sen: w("I4c", "E", 2), diz: w("I4c", "diz?"),
  jes: w("I4d", "Jesus"), abaix: w("I4d", "abaixou,"), ele: w("I4d", "Ele"), comecou: w("I4d", "começou"), insist: w("I4d", "Eles"), ai: w("I4d", "Aí"), lev: w("I4d", "levantou:"),
  quem: w("J5", "Quem"), joga: w("J5", "joga"),
  ning2: w("I4e", "E"), jogou: w("I4e", "jogou."), foram: w("I4e", "Foram"), um: w("I4e", "um"), velhos: w("I4e", "Os"),
  ate: w("I4f", "Até"), unico: w("I4f", "O"), unico2: w("I4f", "O", 2), falou: w("I4f", "E", 2),
  eu: w("J6", "Eu"), naote: w("J6", "não"), vai: w("J6", "Vai,"),
  certo: w("I4g", "Ele"), so: w("I4g", "Só"), tirou: w("I4g", "ele", 2), voce: w("I4g", "E"), comeca: w("I4g", "Ele", 3), pedra: w("I4g", "pedra."),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.peg), p3: c(P.jog), p4: c(P.homem), p5: c(P.perg), p6: c(P.sen), p7: c(P.jes), p8: c(P.ele), p9: c(P.comecou), p10: c(P.insist), p11: c(P.ai), p12: c(P.quem),
  p13: c(P.ning2), p14: c(P.foram), p15: c(P.velhos), p16: c(P.ate), p17: c(P.unico), p18: c(P.unico2), p19: c(P.falou), p20: c(P.naote), p21: c(P.vai), p22: c(P.certo),
  p23: c(P.so), p24: c(P.tirou), p25: c(P.voce), p26: c(P.comeca),
};
const CAI = D(P.jogou + 0.25), BATE = D(CAI + 0.3);

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
/** pedra segurada na mão levantada */
const naMao = <g transform="translate(0 -22)"><Pedra38 s={0.62} /></g>;

// ---------------------------------------------------------------- P1 — a carta 4 e a pedra
const c1 = (a: number) => { const e = salta(a, INI.i4 + 0.05, 0.35, 1.2), q = Easing.in(Easing.quad)(k01(a, P.peg - 1.4, P.peg - 1.0)); return <V>
  <FundoRaios a={a} cx={760} cy={640} /><Luz x={760} y={640} rx={620} ry={520} />
  <g filter="url(#t2)">
    <g transform={`translate(720 650) rotate(${-3 + s_(a * 2.4)}) scale(${e})`}><path d="M-360 -390 L354 -396 L364 386 L-354 394 Z" fill="#fffaf0" {...J27} strokeWidth={10} /><clipPath id="p6card"><rect x={-322} y={-354} width={644} height={704} /></clipPath><g clipPath="url(#p6card)"><rect x={-330} y={-360} width={660} height={720} fill="#f6c9bb" /><Ps id="p6m1" a={a} x={0} y={915} s={3.05} {...PEDRAS38} expr="triste" vira={0.2} /></g><circle cx={286} cy={-314} r={84} fill="#c8392b" {...J27} strokeWidth={8} /><text x={286} y={-270} fontFamily={FONTE.titulo} fontSize={124} fill="#fffaf0" textAnchor="middle">4</text></g>
    <g transform={`translate(1230 ${lerp(-120, 920, q)})`}><Pedra38 s={3} rot={-60 * (1 - q)} /></g>
    <Ov id="p6o1" a={a} k={1} x={1590} y={1210} s={2.2} expr={q >= 1 ? "surpresa" : "doce"} vira={-0.55} olho={[-24, lerp(-14, 8, q)]} maoE={[-122, -140]} maoD={[62, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — trazendo ela pro meio
const c2 = (a: number) => { const dx = lerp(300, -60, k01(a, C.p2, C.p3)), b = (f: number) => -16 * abs(s_(a * 7 + f)); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6h2a" a={a} k={1} x={640 + dx} y={1330 + b(0)} s={2.55} {...HOMENS38[1]} expr="firme" vira={-0.35} maoE={[-118, -200]} maoD={[50, -110]} />
    <Ps id="p6h2b" a={a} k={3} x={1500 + dx} y={1330 + b(2)} s={2.55} {...HOMENS38[4]} expr="firme" vira={-0.45} maoE={[-60, -120]} maoD={[70, -300]} objD={naMao} />
    <Ps id="p6m2" a={a} k={2} x={1070 + dx} y={1370 + b(1)} s={2.6} {...PEDRAS38} expr="chora" vira={-0.25} incl={5} maoE={[-28, -150]} maoD={[28, -150]} />
    <Ov id="p6o2" a={a} k={1} x={lerp(330, 250, k01(a, C.p2, C.p3))} y={1150 + b(3)} s={1.8} passo={a * 3} expr="medo" vira={0.55} olho={[22, -14]} maoE={[-60, -110]} maoD={[108, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — no meio de todo mundo; a ovelha corre pro lado dela
const c3 = (a: number) => { const e = salta(a, C.p3, 0.28, 1.1), o = suave(a, C.p3 + 0.15, C.p3 + 0.95); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    {[[190, 0], [560, 3], [1390, 2], [1750, 4]].map(([x, h], i) => <Ps key={h} id={`p6h3${h}`} a={a + i} k={i} x={x} y={870} s={1.7} {...HOMENS38[h]} expr={i % 2 ? "fala" : "firme"} vira={x < 960 ? 0.45 : -0.45} maoE={x < 960 ? [-60, -120] : [-122, -200]} maoD={x < 960 ? [122, -200] : [60, -120]} />)}
    <g transform={`translate(1020 ${lerp(900, 1090, Math.min(1, e))}) scale(2.75)`}><Ajoelha38 id="p6m3" a={a} {...PEDRAS38} expr="chora" vira={-0.3} lagrima={1} /></g>
    <Ov id="p6o3" a={a} k={1} x={lerp(60, 640, o)} y={1130 - 40 * abs(s_(o * Math.PI * 4)) * (1 - o)} s={1.95} passo={o < 1 ? a * 4 : 0} expr={o < 1 ? "medo" : "firme"} vira={o < 1 ? 0.6 : 0.1} maoE={[-96, -130]} maoD={[118, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — e o homem?
const c4 = (a: number) => { const e = salta(a, C.p4 + 0.04, 0.3, 1.4), olha = s_((a - C.p4) * 4.2); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(480 1110) scale(2.5)"><Ajoelha38 id="p6m4" a={a} {...PEDRAS38} expr="triste" vira={0.45} /></g>
    <g transform={`translate(1060 1140) scale(${2.65 * e})`}><Vazio6 a={a} q={salta(a, P.ning - 0.08, 0.25, 2)} /></g>
    <Ov id="p6o4" a={a} k={1} x={1580} y={1200} s={2.25} expr={a > P.ning ? "firme" : "surpresa"} vira={0.6 * olha} olho={[22 * olha, -6]} incl={5 * olha} maoE={[-78, -96]} maoD={[50, -250]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — o pergaminho da lei
const c5 = (a: number) => { const k = suave(a, P.lei - 0.3, P.lei + 0.1); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6h5b" a={a} k={3} x={210} y={1360} s={2.3} {...HOMENS38[2]} expr="firme" vira={0.5} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ps id="p6h5" a={a} k={1} x={660} y={1500} s={3.1} {...HOMENS38[1]} expr="fala" boca={boca(a, "I4c")} vira={0.4} incl={2 * s_(a * 3)} maoE={[-62, -176]} maoD={[62, -176]} frente={<Pergaminho6 k={k} pele={PELE.media} />} />
    <Ps id="p6j5" a={a} k={2} x={1530} y={1430} s={2.85} {...JESUS2} expr="calmo" vira={-0.45} maoE={[-60, -124]} maoD={[60, -124]} />
    <Ov id="p6o5" a={a} k={1} x={1100} y={1220} s={1.65} expr={a > P.lei ? "medo" : "surpresa"} vira={a > P.lei + 0.6 ? 0.55 : -0.5} olho={[a > P.lei + 0.6 ? 20 : -20, -14]} maoE={[-80, -130]} maoD={[80, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — e o senhor, o que diz?
const c6 = (a: number) => { const e = suave(a, C.p6, C.p6 + 0.5); return <V>
  <FundoRaios a={a} cx={600} cy={560} />
  <g filter="url(#t2)">
    <Ps id="p6h6a" a={a} k={1} x={lerp(200, 280, e)} y={1630} s={3.5} {...HOMENS38[2]} expr="firme" vira={0.55} incl={5} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ps id="p6h6b" a={a} k={3} x={lerp(720, 800, e)} y={1600} s={3.6} {...HOMENS38[1]} expr="fala" boca={boca(a, "I4c")} vira={0.5} incl={6 + 2 * s_(a * 5)} maoE={[-60, -110]} maoD={[112, -190]} dedoD />
    <Ov id="p6o6" a={a} k={1} x={1570} y={1260} s={2.4} expr="surpresa" vira={-0.5} olho={[-22, -12]} incl={-4} maoE={[-96, -140]} maoD={[66, -96]} />
  </g>
  <Balao x={1450} y={320} w={780} h={260} txt={["E O SENHOR,", "*O QUE DIZ?*"]} tam={88} ponta={[1060, 560]} s={salta(a, C.p6 + 0.05, 0.25, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P7 — Jesus não respondeu
const c7 = (a: number) => <V>
  <Praca38 a={a} /><Luz x={1150} y={520} rx={560} ry={540} />
  <g filter="url(#t2)">
    <Ps id="p6j7" a={a} k={2} x={1180} y={1650} s={3.9} {...JESUS2} expr={a > P.jes + 0.55 ? "olhos-fechados" : "calmo"} vira={lerp(-0.4, 0, suave(a, C.p7, C.p7 + 0.6))} incl={4 * suave(a, P.jes, P.jes + 1)} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p6o7" a={a} k={1} x={400} y={1260} s={2.3} expr="doce" vira={0.6} olho={[24, -18]} incl={-6 + 2 * s_(a * 2)} maoE={[-70, -80]} maoD={[24, -176]} />
  </g>
</V>;
// ---------------------------------------------------------------- P8 — ele abaixou
const c8 = (a: number) => { const t = P.abaix + 0.22, k = suave(a, C.p8, t), em = a >= t; return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    {[[1330, 1], [1700, 2]].map(([x, h], i) => <Ps key={h} id={`p6h8${h}`} a={a + i} k={i} x={x} y={1090} s={2.15} {...HOMENS38[h]} expr={em ? "espanto" : "firme"} vira={-0.5} incl={em ? -7 : 0} maoE={[-60, -120]} maoD={[60, -120]} />)}
    {em ? <g transform={`translate(760 1120) scale(2.8 ${2.8 * (0.9 + 0.1 * salta(a, t, 0.25, 2))})`}><Ajoelha38 id="p6j8" a={a} {...JESUS2} expr="calmo" vira={0.3} incl={5} /></g>
      : <Ps id="p6j8s" a={a} k={2} x={760} y={1120 + 240 * k} s={2.8} {...JESUS2} expr="calmo" vira={0.2} incl={6 * k} maoE={[-70, -140]} maoD={[70, -140]} />}
    <Ov id="p6o8" a={a} k={1} x={290} y={1150} s={1.85} sentada={em} expr="surpresa" vira={0.55} olho={[22, lerp(-12, 6, k)]} maoE={[-60, -90]} maoD={[100, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — detalhe do dedo escrevendo
const c9 = (a: number) => { const k = k01(a, C.p9, P.insist - 0.25), k2 = k * 2 < 1 ? k * 2 : k * 2 - 1, baixo = k >= 0.5; const x = 440 + 760 * Math.min(1, k2), y = (baixo ? 800 : 620) + 20 * s_(a * 14); return <V>
  <Areia6 />
  <g transform="translate(830 700) scale(2.35)"><Escrita38 k={k} /></g>
  <g filter="url(#t2)">
    <g transform={`translate(${x} ${y})`}><Dedo38 manga="#fffaf0" pele={PELE.media} s={1.6} rot={-34} /></g>
    <Ov id="p6o9" a={a} k={1} x={1620} y={1270} s={2.3} expr="surpresa" vira={-0.6} olho={[-26, 4]} incl={-10 + 4 * s_(a * 2.4)} maoE={[-84, -96]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — eles insistiram
const c10 = (a: number) => { const n = (f: number) => abs(s_(a * 5 + f)); return <V>
  <Praca38 a={a} />
  <g transform="translate(800 945) scale(0.62)"><Escrita38 /></g>
  <g filter="url(#t2)">
    {[[1010, 2], [1420, 1], [1780, 4]].map(([x, h], i) => <Ps key={h} id={`p6h10${h}`} a={a + i} k={i} x={x - 30 * n(i)} y={1170 + 26 * n(i + 1)} s={2.45} rot={-8 - 3 * n(i)} {...HOMENS38[h]} expr={i === 1 ? "fala" : "firme"} boca={n(0)} vira={-0.55} incl={-8} maoE={i === 1 ? [-112, -196] : [-60, -120]} maoD={[60, -120]} />)}
    <g transform="translate(360 970) scale(2.35)"><Ajoelha38 id="p6j10" a={a} {...JESUS2} expr="calmo" vira={0.45} incl={8} maoD={[62, -198]} /><BracoEscreve6 a={a} /></g>
    <Ov id="p6o10" a={a} k={1} x={1090} y={1200} s={1.75} expr="surpresa" vira={-0.55} olho={[-22, 8]} incl={-12 + 5 * s_(a * 4)} maoE={[-96, -120]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — aí ele levantou
const c11 = (a: number) => { const t = P.lev - 0.2, e = salta(a, t, 0.45, 1.1); return <V>
  <FundoRaios a={a} cx={900} cy={520} /><Luz x={900} y={560} rx={520} ry={520} />
  <g filter="url(#t2)">
    {a < t ? <g transform="translate(900 1330) scale(3.1)"><Ajoelha38 id="p6j11a" a={a} {...JESUS2} expr="calmo" vira={0.1} maoD={[62, -198]} /><BracoEscreve6 a={a} /></g>
      : <Ps id="p6j11" a={a} k={2} x={900} y={lerp(1660, 1500, e)} s={3.1} {...JESUS2} expr="calmo" vira={0.1} maoE={[-70, -130]} maoD={[70, -130]} />}
    <Ov id="p6o11" a={a} k={1} x={1500} y={1190} s={1.95} pulo={a > t ? 26 * abs(s_((a - t) * 6)) * Math.max(0, 1 - (a - t)) : 0} expr="surpresa" vira={-0.55} olho={[-22, -16]} maoE={[-104, -180]} maoD={[70, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — J5: quem nunca pecou
const c12 = (a: number) => { const j = a >= P.joga - 0.08; return <V>
  <Praca38 a={a} /><Luz x={720} y={580} rx={600} ry={560} />
  <g filter="url(#t2)">
    <Ps id="p6j12" a={a} k={2} x={690} y={1740} s={4} {...JESUS2} expr="fala" boca={boca(a, "J5")} vira={0.2} incl={2 * s_(a * 1.8)} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p6o12" a={a} k={1} x={1520} y={1240} s={2.2} expr={j ? "surpresa" : "doce"} vira={j ? 0.1 : -0.55} olho={j ? [-4, 14] : [-22, -12]} maoE={[-40, -112]} maoD={j ? [50, -112] : [92, -180]} objD={<g transform="translate(-6 -12)"><Pedra38 s={0.6} /></g>} />
  </g>
  <Balao x={1390} y={330} w={800} h={300} txt={j ? ["JOGA A", "*PRIMEIRA PEDRA*"] : ["QUEM NUNCA", "*PECOU*..."]} tam={j ? 90 : 100} ponta={[900, 690]} s={salta(a, j ? P.joga - 0.08 : C.p12 + 0.05, 0.22, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P13 — olhares; a pedra cai
const c13 = (a: number) => { const solta = a >= CAI, q = Easing.in(Easing.quad)(k01(a, CAI, BATE)), tr = solta ? 0 : 9 * s_(a * 42) * suave(a, C.p13, CAI); const vx = a < C.p13 + 0.5 ? 0.55 : -0.2; return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6h13a" a={a} k={1} x={340} y={1530} s={3.1} {...HOMENS38[1]} expr={solta ? "triste" : "espanto"} vira={0.55} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ps id="p6h13b" a={a} k={3} x={820} y={1500} s={3} {...HOMENS38[3]} expr={solta ? "triste" : "calmo"} vira={solta ? 0.5 : -vx} incl={solta ? 6 : 0} maoE={[-60, -120]} maoD={[60, -120]} />
    <g transform={`translate(${1440 + tr} ${560 + tr * 0.4})`}><BracoPedra38 manga="#d49a5a" pele={PELE.morena} s={1.9} rot={-6 + (solta ? 14 * q : 0)} vazia={solta} /></g>
    {solta && <g transform={`translate(${1440 - 30 * q} ${lerp(495, 960, q)})`}><Pedra38 s={2.95} rot={-90 * q} /></g>}
    <Ov id="p6o13" a={a} k={1} x={1090} y={1250} s={1.75} expr={a >= BATE ? "feliz" : "medo"} vira={0.55} olho={[22, lerp(-18, 6, q)]} maoE={[-30, -150]} maoD={[36, -150]} />
  </g>
  {a >= BATE && <Impacto a={a} de={BATE} x={1410} y={960} r={170} n={11} />}
</V>; };
// ---------------------------------------------------------------- P14 — um por um
const c14 = (a: number) => { const sai = [C.p14 - 0.35, P.um - 0.2, P.um + 0.35, P.um + 0.75]; const HM: [number, number, number][] = [[0, 1420, 1], [2, 360, -1], [1, 1700, 1], [3, 110, -1]]; return <V>
  <Praca38 a={a} /><Luz x={960} y={700} rx={480} ry={420} o={0.6} />
  <g filter="url(#t2)">
    {HM.map(([h, x, d], i) => { const k = suave(a, sai[i], sai[i] + 1.3); return <g key={h}>{a >= sai[i] + 0.1 && <Chao6 pts={[[x - 60 * d, 940, 1.15, 25 * i]]} />}<Ps id={`p6h14${h}`} a={a + i} k={i} x={x + d * 900 * k} y={920 - 14 * abs(s_(a * 7 + i)) * (k > 0 ? 1 : 0)} s={1.9} {...HOMENS38[h]} expr="triste" vira={k > 0.05 ? d * 0.55 : -d * 0.3} incl={d * 6} maoE={[-60, -120]} maoD={[60, -120]} /></g>; })}
    <g transform="translate(1010 1090) scale(2.45)"><Ajoelha38 id="p6m14" a={a} {...PEDRAS38} expr={a > P.um + 0.4 ? "espanto" : "triste"} vira={0.45 * s_((a - C.p14) * 3)} /></g>
    <Ov id="p6o14" a={a} k={1} x={580} y={1150} s={1.8} expr="feliz" vira={-0.4 * s_((a - C.p14) * 3)} olho={[-18, -12]} maoE={[-112, -170]} maoD={[90, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — os mais velhos primeiro
const c15 = (a: number) => { const t = P.velhos + 0.45, q = Easing.in(Easing.quad)(k01(a, t, t + 0.35)), v = suave(a, t + 0.35, C.p16 + 0.3); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6h15" a={a} k={2} x={1160 + 420 * v} y={1620 - 18 * abs(s_(a * 7)) * (v > 0 ? 1 : 0)} s={3.55} {...HOMENS38[0]} expr={a > t ? "triste" : "calmo"} vira={lerp(-0.4, 0.6, v)} incl={6 * q} maoE={[-118, lerp(-200, -130, q)]} maoD={[60, -120]} />
    <g transform={`translate(${720 + 400 * v} ${lerp(880, 990, q)})`}><Pedra38 s={2.3} rot={-70 * q} /></g>
    <Ov id="p6o15" a={a} k={1} x={330} y={1180} s={2.05} expr="doce" vira={0.5} olho={[22, -10]} maoE={[-70, -90]} maoD={[92 + 16 * s_(a * 10), -224]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — só ela e Jesus
const RODA: [number, number, number, number][] = [[250, 900, 1.3, 10], [520, 830, 1.05, -30], [1420, 830, 1.05, 40], [1690, 900, 1.3, -15], [330, 1020, 1.5, 60], [1610, 1030, 1.5, 5]];
const c16 = (a: number) => <V>
  <Praca38 a={a} /><Luz x={960} y={520} rx={800} ry={640} o={0.9} />
  <Chao6 pts={RODA} />
  <g filter="url(#t2)">
    <g transform="translate(640 1060) scale(2.55)"><Ajoelha38 id="p6m16" a={a} {...PEDRAS38} expr="triste" vira={0.5} /></g>
    <Ps id="p6j16" a={a} k={2} x={1280} y={1110} s={2.45} {...JESUS2} expr="sorri" vira={-0.45} incl={-4} maoE={[-84, -144]} maoD={[60, -124]} />
    <Ov id="p6o16" a={a} k={1} x={950} y={1040} s={1.55} sentada expr="feliz" vira={0.4 * s_(a * 2)} maoE={[-60, -90]} maoD={[60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P17 — o único sem pecado
const c17 = (a: number) => <V>
  <FundoRaios a={a} cx={720} cy={560} /><Luz x={720} y={580} rx={620} ry={580} o={0.95} />
  <g filter="url(#t2)">
    <Ps id="p6j17" a={a} k={2} x={760} y={1600} s={3.55} {...JESUS2} expr={a > P.unico + 1.3 ? "sorri" : "calmo"} vira={0.3} incl={3 * s_(a * 1.3)} maoE={[-60, -120]} maoD={[34, -176]} />
    <Ov id="p6o17" a={a} k={1} x={1490} y={1230} s={2.35} expr="reza" vira={-0.55} olho={[-24, -18]} incl={5 + 2 * s_(a * 2.2)} maoE={[-20, -130]} maoD={[20, -130]} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — a mão vazia
const c18 = (a: number) => { const e = salta(a, C.p18, 0.35, 1.2), abre = a > P.unico2 + 0.55; return <V>
  <Praca38 a={a} /><Luz x={840} y={520} rx={520} ry={460} />
  <Chao6 pts={[[1330, 960, 2.2, 15]]} />
  <g filter="url(#t2)">
    <g transform={`translate(${830 + 6 * s_(a * 2)} ${lerp(1100, 520, Math.min(1.05, e))})`}><Palma6 s={2.45} rot={8 - 8 * e + (abre ? 2 * s_(a * 3) : 0)} /></g>
    <Ov id="p6o18" a={a} k={1} x={1600} y={1200} s={2.05} expr={abre ? "feliz" : "surpresa"} vira={-0.55} olho={[-24, -8]} maoE={[-116, -150]} maoD={[64, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — J6: eu também não te condeno
const c19 = (a: number) => <V>
  <Praca38 a={a} /><Luz x={1300} y={640} rx={620} ry={560} />
  <Chao6 pts={[[110, 1000, 1.4, 20], [1790, 1010, 1.4, -30]]} />
  <g filter="url(#t2)">
    <g transform="translate(470 1210) scale(2.7)"><Ajoelha38 id="p6m19" a={a} {...PEDRAS38} expr={a > P.eu + 0.2 ? "espanto" : "triste"} vira={0.55} /></g>
    <g transform="translate(1230 1290) scale(3.15)"><Ajoelha38 id="p6j19" a={a} {...JESUS2} expr={a > P.eu - 0.05 ? "fala" : "sorri"} boca={boca(a, "J6")} vira={-0.5} incl={-4} maoE={[-100, -196]} maoD={[34, -196]} /></g>
    <Ov id="p6o19" a={a} k={1} x={820} y={1210} s={1.55} expr="doce" vira={a > P.eu ? -0.5 : 0.5} olho={[a > P.eu ? -18 : 18, -14]} maoE={[-20, -130]} maoD={[20, -130]} />
  </g>
  <Balao x={1610} y={250} w={520} h={220} txt={["*EU TAMBÉM*..."]} tam={82} ponta={[1455, 455]} s={salta(a, P.eu - 0.08, 0.22, 1.3)} />
</V>;
// ---------------------------------------------------------------- P20 — choro de alívio e a mão estendida
const c20 = (a: number) => { const m = suave(a, C.p20 + 0.2, C.p20 + 0.75), sobe = suave(a, C.p20 + 0.8, C.p21); return <V>
  <FundoRaios a={a} cx={820} cy={560} /><Luz x={820} y={580} rx={600} ry={540} />
  <g filter="url(#t2)">
    <g transform={`translate(800 ${1430 - 90 * sobe}) scale(3.6)`}><Ajoelha38 id="p6m20" a={a} {...PEDRAS38} expr={a > C.p20 + 0.55 ? "sorri" : "chora"} lagrima={0.5 + 0.5 * s_(a * 3)} vira={0.4} maoE={[-30, -196]} maoD={[lerp(30, 80, m), -200]} /></g>
    <Ov id="p6o20" a={a} k={1} x={290} y={1200} s={2.05} expr="chora" vira={0.55} olho={[24, -10]} maoE={[-64, -90]} maoD={[118, -176]} objD={<Lenco6 />} />
  </g>
  <g filter="url(#t2)" transform={`translate(${lerp(2100, 1150, m)} ${lerp(1010, 1010 - 90 * sobe, m)})`}><Palma6 s={1.75} rot={-90} /></g>
  <Balao x={1390} y={280} w={780} h={240} txt={["NÃO TE *CONDENO*"]} tam={82} ponta={[1800, 640]} s={salta(a, C.p20 + 0.02, 0.22, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P21 — vai, e não peca mais
const c21 = (a: number) => { const k = k01(a, C.p21, C.p22), b = -20 * abs(s_(a * 7)); return <V>
  <Praca38 a={a} /><Luz x={1750} y={520} rx={640} ry={720} o={0.95} />
  <Chao6 pts={[[640, 1010, 1.4, 10], [240, 1020, 1.5, -40]]} />
  <g filter="url(#t2)">
    <Ps id="p6j21" a={a} k={2} x={380} y={1400} s={2.6} {...JESUS2} expr="sorri" vira={0.55} maoE={[-60, -124]} maoD={[116 + 12 * s_(a * 9), -250]} />
    <Ps id="p6m21" a={a} k={1} x={lerp(1050, 1300, k)} y={1390 + b} s={2.75} {...PEDRAS38} expr="sorri" vira={0.45} incl={-5} maoE={[-70, -140 + 20 * s_(a * 7)]} maoD={[70, -140 - 20 * s_(a * 7)]} />
    <Ov id="p6o21" a={a} k={1} x={lerp(1540, 1700, k)} y={1160} s={1.75} passo={a * 3} pulo={24 * abs(s_(a * 7))} expr="ri" vira={0.4} maoE={[-110, -200]} maoD={[104, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — ele não falou que tava certo
const c22 = (a: number) => <V>
  <Praca38 a={a} /><Luz x={960} y={520} rx={800} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <Ps id="p6j22" a={a} k={2} x={520} y={1560} s={3.25} {...JESUS2} expr="calmo" vira={0.55} incl={3 + 2 * s_(a * 2)} maoE={[-60, -120]} maoD={[108, -172]} />
    <Ps id="p6m22" a={a} k={3} x={1420} y={1540} s={3.15} {...PEDRAS38} expr={a > P.certo + 1.3 ? "sorri" : "calmo"} vira={-0.55} incl={-3 - 4 * abs(s_((a - P.certo) * 2.4))} maoE={[-30, -160]} maoD={[30, -160]} />
    <Ov id="p6o22" a={a} k={1} x={1010} y={1220} s={1.6} expr="doce" vira={-0.45} olho={[-18, -14]} incl={6 * s_(a * 3)} maoE={[-64, -80]} maoD={[64, -80]} />
  </g>
</V>;
// ---------------------------------------------------------------- P23 — primeiro: as mãos se dão no meio das pedras
const c23 = (a: number) => { const m = suave(a, C.p23, C.p23 + 0.65), treme = 5 * s_(a * 3); return <V>
  <Areia6 /><Luz x={880} y={430} rx={560} ry={400} />
  <Chao6 pts={[[140, 860, 2.3, 30], [470, 1010, 1.8, -10], [1180, 1020, 2, 50], [1800, 420, 1.9, -40], [130, 360, 1.5, 70]]} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(1750, 1010, m)} ${500 + treme})`}><BracoPedra38 manga="#c25b6b" pele={PELE.media} s={1.9} rot={-90} vazia /></g>
    <g transform={`translate(${lerp(260, 860, m)} ${470 + treme})`}><BracoPedra38 manga="#fffaf0" pele={PELE.media} s={2.05} rot={90} vazia /></g>
    <Ov id="p6o23" a={a} k={1} x={1570} y={1250} s={2.2} expr={m > 0.9 ? "feliz" : "doce"} vira={-0.55} olho={[-22, -18]} maoE={[-96, -150]} maoD={[60, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — tirou ela do meio das pedras
const c24 = (a: number) => { const k = suave(a, C.p24, P.tirou + 2), b = (f: number) => -14 * abs(s_(a * 6 + f)) * (k < 1 ? 1 : 0), x = lerp(520, 800, k); return <V>
  <Praca38 a={a} /><Luz x={1650} y={520} rx={620} ry={660} />
  <Chao6 pts={[[110, 930, 1.25, 10], [330, 850, 1, -20], [640, 830, 1, 40], [880, 880, 1.1, 0], [160, 1040, 1.5, 70], [520, 1060, 1.4, -35], [900, 1040, 1.3, 15]]} />
  <g filter="url(#t2)">
    <Ps id="p6m24" a={a} k={1} x={x} y={1190 + b(0)} s={2.45} {...PEDRAS38} expr="sorri" vira={0.5} maoE={[-50, -124]} maoD={[108, -154]} />
    <Ps id="p6j24" a={a} k={2} x={x + 556} y={1190 + b(1.5)} s={2.45} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-108, -154]} maoD={[66, -128]} />
    <Ov id="p6o24" a={a} k={1} x={lerp(1570, 1730, k)} y={1140} s={1.7} passo={a * 3} pulo={16 * abs(s_(a * 6))} expr="ri" vira={-0.45} olho={[-20, -10]} maoE={[-104, -170]} maoD={[70, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — hoje: a Bia no meio das pedras
const c25 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={600} />
  <path d="M-400 800 L2400 790 L2400 1500 L-400 1500 Z" fill="#ecd3a0" {...J27} />
  <Chao6 pts={[[160, 900, 1.6, 20], [1800, 960, 1.7, -30], [130, 1050, 1.3, 60]]} />
  <g filter="url(#t2)">
    <Bia id="p6b25" a={a} x={960} y={1450} s={2.95} expr="triste" vira={0.35 * s_(a * 2.6)} incl={4} maoE={[-30, -160]} maoD={[30, -160]} />
    <g transform={`translate(430 1000) scale(${salta(a, C.p25 + 0.05, 0.3, 1.4)})`}><PedraNome6 txt="ERRO" rot={-6} /></g>
    <g transform={`translate(1390 1000) scale(${salta(a, C.p25 + 0.35, 0.3, 1.4)})`}><PedraNome6 txt="CULPA" rot={5} /></g>
    <Ov id="p6o25" a={a} k={1} x={1750} y={1180} s={1.65} expr="triste" vira={-0.55} olho={[-22, -10]} maoE={[-96, -130]} maoD={[56, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P26 — ele não começa pela pedra
const c26 = (a: number) => { const e = suave(a, C.p26, C.p26 + 0.6), ch = P.pedra - 0.15, r = Easing.out(Easing.quad)(k01(a, ch, ch + 0.8)), pega = a > C.p26 + 0.6; return <V>
  <Praca38 a={a} /><Luz x={900} y={540} rx={820} ry={620} o={0.9} />
  <Chao6 pts={[[110, 960, 1.4, 30], [960, 1040, 1.3, -10]]} />
  <g filter="url(#t2)">
    <Ps id="p6j26" a={a} k={2} x={lerp(180, 560, e)} y={1440} s={2.8} {...JESUS2} expr="sorri" vira={0.45} maoE={[-60, -124]} maoD={[108, -150]} />
    <Bia id="p6b26" a={a} x={1225} y={1440} s={2.8} expr={pega ? "sorri" : "espanto"} vira={-0.45} maoE={[pega ? -108 : -40, -150]} maoD={[50, -124]} />
    <Ov id="p6o26" a={a} k={1} x={1610} y={1180} s={1.8} rot={a > ch - 0.15 ? -10 * Math.max(0, 1 - abs(a - ch) / 0.25) : 0} expr={a > ch ? "ri" : "firme"} vira={0.3} maoE={[-100, -170]} maoD={[100, -170]} />
  </g>
  <g transform={`translate(${1720 + 420 * r} ${1010 - 50 * abs(s_(r * Math.PI * 2)) * (1 - r)})`}><Pedra38 s={1.05} rot={520 * r} /></g>
  {a >= ch && <Impacto a={a} de={ch} x={1710} y={1000} r={80} n={7} />}
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.05, 960, 540, 840, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.07, 960, 540, 960, 660), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1070, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 900, 620), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1150, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 760, 640), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 840, 700), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 800, 640), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.03), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04, 960, 540, 1300, 700), tremor: (a) => tremor(a, [BATE], 12, 0.35), cena: c13 },
  { de: C.p14, cam: push(1.03, 1.0), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: c15 },
  { de: C.p16, cam: push(1.08, 1.0, 960, 640, 960, 640), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.06, 960, 540, 760, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 860, 520), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04, 960, 540, 1100, 620), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.06, 960, 540, 820, 600), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.04), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.06, 960, 540, 900, 480), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.05, 960, 540, 920, 640), cena: c26 },
];
export const APOIO_6: Ap[] = [
  { t: P.jog, txt: "NO MEIO DE *TODOS*", ate: C.p4 - 0.08 },
  { t: P.homem + 0.1, txt: "E O *HOMEM*?", ate: C.p5 - 0.08 },
  { t: P.jes + 0.15, txt: "ELE NÃO *RESPONDEU*", ate: C.p8 - 0.08 },
  { t: P.insist, txt: "ELES *INSISTIRAM*", ate: C.p11 - 0.08 },
  { t: P.um - 0.1, txt: "UM POR *UM*", ate: C.p15 - 0.08 },
  { t: P.ate + 0.5, txt: "SÓ ELA E *JESUS*", ate: C.p17 - 0.08 },
  { t: P.unico2 + 0.3, txt: "A MÃO *VAZIA*", ate: C.p19 - 0.08 },
  { t: P.vai, txt: "NÃO PECA *MAIS*", ate: C.p22 - 0.08 },
  { t: P.so + 0.15, txt: "PRIMEIRO, ELE *TIROU*", ate: C.p24 - 0.08 },
  { t: P.voce, txt: "COM *VOCÊ* TAMBÉM", ate: C.p26 - 0.08 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.05, sfx: "whoosh", forca: 0.4 }, { t: P.peg - 1.0, sfx: "baque", forca: 0.35 }, { t: C.p2, sfx: "vento", forca: 0.3 }, { t: C.p3 + 0.1, sfx: "whoosh", forca: 0.35 },
  { t: C.p4 + 0.05, sfx: "pop", forca: 0.4 }, { t: P.ning, sfx: "pop", forca: 0.35 }, { t: P.lei - 0.25, sfx: "pagina", forca: 0.4 }, { t: C.p6 + 0.05, sfx: "pop", forca: 0.3 },
  { t: P.abaix + 0.2, sfx: "whoosh", forca: 0.25 }, { t: C.p9 + 0.1, sfx: "marca_texto", forca: 0.4 }, { t: C.p9 + 1.6, sfx: "marca_texto", forca: 0.3 }, { t: P.lev - 0.2, sfx: "whoosh", forca: 0.3 },
  { t: C.p12 + 0.05, sfx: "pop", forca: 0.3 }, { t: BATE, sfx: "baque", forca: 0.6 }, { t: P.um - 0.2, sfx: "baque", forca: 0.2 }, { t: P.um + 0.35, sfx: "baque", forca: 0.18 }, { t: P.velhos + 0.78, sfx: "baque", forca: 0.3 },
  { t: C.p16, sfx: "coral_brilho", forca: 0.4 }, { t: C.p18, sfx: "whoosh", forca: 0.3 }, { t: P.eu - 0.08, sfx: "coral_brilho", forca: 0.4 }, { t: C.p21, sfx: "vento", forca: 0.3 },
  { t: C.p25 + 0.05, sfx: "carimbo", forca: 0.3 }, { t: C.p25 + 0.35, sfx: "carimbo", forca: 0.3 }, { t: P.pedra - 0.15, sfx: "pop", forca: 0.45 },
];
