// Ep. 36 — PARTE 5: item 3, NUNCA PROMETEU EXPLICAR (I3–I3g). Jó, os quatro capítulos, o avestruz e o "por quê" de hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Avestruz36, Balao, Bia, Campo27, FundoRaios, J27, JESUS2, JO33, JOPOBRE33, Lupa26, Mar32, MarFrente32, Ovo36, Placa, Rafa, Rebanho33, Sala33, Sofa29 } from "./kit36";
import { Cavalo5, CeuLuz5, Folha5, Manual5, Neve5, Pernas5, Sentado5, Vazia5 } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const P = {
  jo: w("I3b", "Jó"), perdeu: w("I3b", "e"), eele: w("I3b", "E", 2), perg: w("I3b", "pergunta"), que: w("I3b", "que"), porque: w("I3b", "por"),
  deus: w("I3c", "Deus"), sao: w("I3c", "São"), sabe: w("I3c", "E"), mar: w("I3c", "Do", 2), neve: w("I3c", "Da"), e: w("I3c", "E", 2), aves: w("I3c", "avestruz."),
  serio: w("I3d", "Sério!"), esquece: w("I3d", "que"), mas: w("I3d", "Mas,"), ri: w("I3d", "ele", 2), cavalo: w("I3d", "cavalo."),
  motivo: w("I3e", "E"), contou: w("I3e", "contou."), em: w("I3e", "Em"),
  assim: w("I3f", "E,"), parou: w("I3f", "parou"), falou: w("I3f", "Ele"), eu: w("I3f", "eu"), agora: w("I3f", "Agora,"), olhos: w("I3f", "olhos"),
  talvez: w("I3g", "Talvez"), acont: w("I3g", "aconteceu"), masv: w("I3g", "Mas"), soz: w("I3g", "sozinho."),
};
const C = {
  p2: D(P.jo - 0.08), p3: D(P.perdeu - 0.08), p4: D(P.eele - 0.08), p5: D(P.que - 0.08), p6: D(P.deus - 0.08), p7: D(P.sao - 0.08), p8: D(P.sabe - 0.08),
  p9: D(P.mar - 0.24), p10: D(P.neve - 0.08), p11: D(P.e + 0.02), p12: D(P.serio - 0.08), p13: D(P.esquece - 0.08), p14: D(P.mas - 0.08), p15: D(P.ri - 0.08),
  p16: D(P.motivo - 0.08), p17: D(P.em - 0.08), p18: D(P.assim - 0.08), p19: D(P.falou - 0.08), p20: D(P.eu - 0.08), p21: D(P.agora - 0.08),
  p22: D(P.talvez - 0.08), p23: D(P.acont - 0.08), p24: D(P.masv - 0.08),
};
const BOOM = D(P.aves);
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number }> = ({ x, y, rx, ry = rx, op = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff3bf" opacity={op} filter="url(#bri2)" />;
const J = J27;

// ---------------------------------------------------------------- P1 — o manual em branco
const c1 = (a: number) => <V>
  <FundoRaios a={a} cx={1100} cy={620} />
  <g filter="url(#t2)">
    <g transform={`translate(1210 ${700 + 6 * s_(a * 3)}) scale(1.02)`}><Manual5 a={a} /></g>
    <Ov id="p5o1" a={a} k={1} x={330} y={1040} s={2.4} expr="surpresa" vira={0.6} olho={[24, -6]} incl={6 * s_(a * 3)} maoD={[104, -150 - 14 * s_(a * 8)]} maoE={[-70, -96]} />
  </g>
  <Placa x={1300} y={175} w={860} rot={-2} linhas={[["EXPLICAR *TUDO?*", 108]]} s={salta(a, w("I3", "explicar") - 0.1, 0.25)} />
</V>;
// ---------------------------------------------------------------- P2 — Jó, homem bom, com tudo
const c2 = (a: number) => <V>
  <Campo27 id="p5c2" />
  <g filter="url(#t2)">
    <Rebanho33 a={a} n={7} x0={1220} x1={1900} y={790} s={0.9} />
    <Ps id="p5jr" a={a} k={2} x={960} y={1460} s={3.0} {...JO33} expr="sorri" vira={0.3} maoE={[-70, -140]} maoD={[96, lerp(-150, -186, suave(a, C.p2, C.p2 + 0.6))]} />
    <Ov id="p5o2" a={a} k={1} x={420} y={1070} s={1.9} expr="ri" vira={0.5} olho={[20, -8]} pulo={16 * abs(s_(a * 7))} maoD={[100, -170]} maoE={[-90, -150]} />
  </g>
</V>;
// ---------------------------------------------------------------- P3 — a casa vazia
const c3 = (a: number) => <V>
  <Vazia5 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5jp" a={a} k={3} x={760} y={1090} s={1.9} {...JOPOBRE33} expr="triste" vira={lerp(-0.5, 0.4, suave(a, C.p3, C.p4))} incl={5} maoE={[-52, -118]} maoD={[52, -118]} />
    <Ov id="p5o3" a={a} k={1} x={1260} y={1070} s={1.7} expr="triste" vira={-0.5} olho={[-22, -8]} incl={-6} maoE={[lerp(-60, -108, suave(a, C.p3, C.p3 + 0.5)), -140]} maoD={[60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P4 — sentado no chão, a pergunta
const c4 = (a: number) => { const u = suave(a, C.p4, P.perg + 0.2); return <V>
  <CeuLuz5 a={a} x={1500} y={60} k={0.45} chao={860} />
  <g filter="url(#t2)">
    <Sentado5 id="p5s4" a={a} x={1060} y={1060} s={2.8} {...JOPOBRE33} expr="triste" vira={lerp(-0.2, 0.3, u)} incl={lerp(9, -7, u)} maoE={[-40, -176]} maoD={[lerp(40, 104, u), lerp(-176, -220, u)]} />
    <Ov id="p5o4" a={a} k={1} x={440} y={1030} s={2.1} sentada expr="triste" vira={0.6} olho={[22, -12]} incl={7 + 2 * s_(a * 2.4)} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — a mesma pergunta, hoje e antes
const c5 = (a: number) => { const k = salta(a, P.porque - 0.06, 0.25); return <V>
  <rect x={-200} y={-200} width={1160} height={1500} fill="#f3e3bd" />
  <rect x={960} y={-200} width={1200} height={1500} fill="#d3e7ec" />
  <path d="M-200 900 L2120 900 L2120 1300 L-200 1300 Z" fill="#d9b27a" {...J} />
  <path d="M972 -40 L944 280 L980 560 L948 840 L966 1120" fill="none" stroke="#fffaf0" strokeWidth={30} /><path d="M972 -40 L944 280 L980 560 L948 840 L966 1120" fill="none" {...J} strokeWidth={6} />
  <g filter="url(#t2)">
    <Ps id="p5j5" a={a} k={3} x={380} y={1540} s={3.0} {...JOPOBRE33} expr="triste" vira={0.4} incl={-6} maoE={[-60, -130]} maoD={[60, -130]} />
    <Rafa id="p5r5" a={a} x={1540} y={1540} s={3.0} expr="triste" vira={-0.4} incl={lerp(10, -6, suave(a, C.p5, P.porque))} maoE={[-60, -130]} maoD={[56, lerp(-130, -236, suave(a, C.p5 + 0.2, P.porque))]} />
    <Ov id="p5o5" a={a} k={1} x={960} y={1045} s={1.75} expr={a > P.porque ? "surpresa" : "doce"} vira={a < P.porque - 0.9 ? -0.5 : 0.5} maoE={[-96, -130]} maoD={[96, -130]} />
  </g>
  {[[400, 340, 390, 452], [1530, 330, 1540, 442]].map(([x, y, px, py], i) => <Balao key={i} x={x} y={y} w={440} h={132} txt={["POR QUÊ?"]} tam={86} ponta={[px, py]} s={k} rot={i ? 2 : -2} />)}
</V>; };
// ---------------------------------------------------------------- P6 — Deus respondeu (só luz)
const c6 = (a: number) => { const k = lerp(0.35, 1.15, Easing.out(Easing.cubic)(k01(a, C.p6, C.p6 + 0.8))); return <V>
  <CeuLuz5 a={a} x={960} y={170} k={k} chao={830} />
  <g filter="url(#t2)">
    <Sentado5 id="p5s6" a={a} x={560} y={1010} s={2.2} {...JOPOBRE33} expr="espanto" vira={0.6} incl={-10} maoE={[-70, -170]} maoD={[92, -240]} />
    <Ov id="p5o6" a={a} k={1} x={1420} y={1050} s={2.1} expr="surpresa" vira={-0.6} olho={[-24, -20]} incl={-6} maoE={[-116, -200]} maoD={[66, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — quatro capítulos
const c7 = (a: number) => <V>
  <CeuLuz5 a={a} x={960} y={20} k={1} chao={940} />
  <g filter="url(#t2)">
    {[38, 39, 40, 41].map((n, i) => { const t = C.p7 + 0.1 + i * 0.3, e = Easing.out(Easing.back(1.3))(k01(a, t, t + 0.45)); return <g key={n} transform={`translate(${380 + i * 386} ${lerp(-300, 400 + 12 * s_(a * 2.4 + i), e)})`}><Folha5 n={n} s={1.08} rot={[-7, 3, -3, 7][i]} /></g>; })}
    <Ov id="p5o7" a={a} k={1} x={960} y={1130} s={2.1} expr="surpresa" vira={lerp(-0.4, 0.4, k01(a, C.p7, C.p8))} olho={[lerp(-18, 18, k01(a, C.p7, C.p8)), -20]} maoE={[-116, -200]} maoD={[116, -200]} />
  </g>
</V>;
// ---------------------------------------------------------------- P8 — e sabe do que ele fala?
const c8 = (a: number) => <V>
  <FundoRaios a={a} cx={700} cy={620} />
  <g filter="url(#t2)">
    <g transform={`translate(1470 ${540 + 14 * s_(a * 3)}) rotate(${6 + 3 * s_(a * 2)})`}><Folha5 n={38} s={1.5} /></g>
    <Ov id="p5o8" a={a} k={1} x={700} y={1330} s={3.3} expr="fala" boca={0.4 + 0.4 * abs(s_(a * 11))} vira={0.3} olho={[8, 0]} incl={8 * s_(a * 3.2)} maoE={[-60, -100]} maoD={[104, -168]} />
  </g>
</V>;
// ---------------------------------------------------------------- P9 — do mar
const c9 = (a: number) => <V>
  <Mar32 a={a} calmo={0.35} />
  <g filter="url(#t2)">
    <path d="M1020 1180 Q1060 860 1240 840 Q1420 790 1560 860 Q1760 880 1800 1180 Z" fill="#b7a78d" {...J} strokeWidth={7} />
    <Ov id="p5o9" a={a} k={1} x={1400} y={882} s={1.9} expr="ri" vira={-0.5} incl={-6 + 4 * s_(a * 5)} pulo={10 * abs(s_(a * 7))} maoE={[-118, -200]} maoD={[90, -200]} />
  </g>
  <MarFrente32 a={a} calmo={0.35} />
</V>;
// ---------------------------------------------------------------- P10 — da neve
const c10 = (a: number) => <V>
  <rect x={-300} y={-300} width={2600} height={1700} fill="#d5e8f0" />
  <path d="M-300 800 Q500 690 1100 790 T2300 760 L2300 1400 L-300 1400 Z" fill="#fbfdfd" {...J} /><path d="M-300 930 Q700 850 1300 940 T2300 920 L2300 1400 L-300 1400 Z" fill="#eef6f8" {...J} />
  {[180, 1680, 1830].map((x, i) => <g key={x} transform={`translate(${x} ${790 + i * 14})`}><path d="M0 -300 L90 -150 L44 -150 L120 0 L-120 0 L-44 -150 L-90 -150 Z" fill="#8fbf9a" {...J} /><path d="M0 -300 L52 -214 Q26 -230 8 -208 Q-20 -236 -52 -214 Z" fill="#fffdf9" {...J} /></g>)}
  <g filter="url(#t2)">
    <Ov id="p5o10" a={a} k={1} x={880} y={1140} s={3.0} expr="ri" vira={0.2} incl={-13 + 4 * s_(a * 4)} maoE={[-108, -150]} maoD={[108, -150]} />
  </g>
  <Neve5 a={a} />
</V>;
// ---------------------------------------------------------------- P11 — E... de um AVESTRUZ (cara na câmera)
const c11 = (a: number) => { const e = Easing.out(Easing.back(1.4))(k01(a, BOOM - 0.16, BOOM + 0.14)), espia = suave(a, C.p11 + 0.1, C.p11 + 0.5), s = lerp(2.4, 3.6, e); return <V>
  <Campo27 id="p5c11" />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(lerp(2180, 1800, espia), 680, e)} ${lerp(1500, 2000, e)}) rotate(${a > BOOM ? 2.5 * s_(a * 6) : 0} 140 -420)`}><Avestruz36 a={a} s={s} /></g>
    <Ov id="p5o11" a={a} k={1} x={330} y={1045} s={1.75} expr={a > BOOM ? "medo" : "surpresa"} vira={0.6} olho={[24, -12]} incl={a > BOOM ? -10 : 5 * s_(a * 3)} maoE={a > BOOM ? [-90, -190] : [-52, -110]} maoD={a > BOOM ? [60, -200] : [20, -156]} />
  </g>
  {a >= BOOM && <Impacto a={a} de={BOOM} x={1180} y={480} r={520} n={14} />}
</V>; };
// ---------------------------------------------------------------- P12 — Sério! Um avestruz
const c12 = (a: number) => <V>
  <Campo27 id="p5c12" />
  <g filter="url(#t2)">
    <g transform={`translate(1220 1020) rotate(${3 * s_(a * 4)})`}><Avestruz36 a={a} vira={-1} s={1.85} ri={a > P.serio + 0.9} /></g>
    <Ov id="p5o12" a={a} k={1} x={520} y={1110} s={2.3} expr="ri" vira={0.5} olho={[20, -10]} incl={6 * s_(a * 9)} pulo={14 * abs(s_(a * 9))} maoE={[-60, -100]} maoD={[116, -176]} />
  </g>
</V>;
// ---------------------------------------------------------------- P13 — esquece o ovo no chão
const c13 = (a: number) => { const x = lerp(880, 1560, Easing.in(Easing.quad)(k01(a, C.p13, C.p14 + 0.4))); return <V>
  <Campo27 id="p5c13" />
  <g filter="url(#t2)">
    <g transform={`translate(${x} 870)`}><Avestruz36 a={a} corre={0.35} ri s={1.15} /></g>
    {[0, 1, 2].map((i) => { const u = (a * 0.7 + i / 3) % 1; return <g key={i} transform={`translate(${x + 320 + 60 * u} ${360 - 170 * u}) rotate(${12 * s_(a * 3 + i)})`} opacity={1 - u}><ellipse cx={-12} cy={20} rx={17} ry={13} fill={L} /><path d="M3 20 L3 -34 L30 -22" fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" /></g>; })}
    <path d="M620 1040 q120 -30 260 0 q-130 34 -260 0 Z" fill="#e3c57a" {...J} />
    <g transform={`translate(750 1036) rotate(${a < P.esquece + 1.2 ? 5 * s_(a * 9) : 0})`}><Ovo36 s={1.5} /></g>
    <Ov id="p5o13" a={a} k={1} x={380} y={1100} s={2.0} expr="surpresa" vira={0.6} olho={[24, 0]} incl={4 * s_(a * 3)} maoE={[-70, -90]} maoD={[lerp(60, 122, suave(a, P.esquece, P.esquece + 0.4)), -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — ovelha abraça o ovo; o avestruz sai correndo
const c14 = (a: number) => { const x = lerp(1280, 2350, Easing.in(Easing.cubic)(k01(a, w("I3d", "corre,") - 0.3, C.p15 + 0.1))); return <V>
  <Campo27 id="p5c14" />
  <g filter="url(#t2)">
    <g transform={`translate(${x} 900)`}><Avestruz36 a={a} corre={suave(a, C.p14 + 0.3, w("I3d", "corre,"))} s={1.2} /></g>
    <Ov id="p5o14" a={a} k={1} x={700} y={1340} s={3.2} expr={a < w("I3d", "corre,") ? "doce" : "surpresa"} vira={lerp(0, 0.6, suave(a, w("I3d", "corre,") - 0.1, w("I3d", "corre,") + 0.3))} incl={6 * s_(a * 3)} maoE={[-52, -84]} maoD={[52, -84]} objFrente={<g><g transform={`translate(0 -34) rotate(${4 * s_(a * 3)})`}><Ovo36 s={0.78} /></g>{[-1, 1].map((l) => <circle key={l} cx={l * 40} cy={-72} r={15} fill={MASC.casco} stroke={L} strokeWidth={4} />)}</g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — ri até do cavalo
const c15 = (a: number) => { const u = k01(a, C.p15, C.p16), rola = (a * 1700) % 620; return <V>
  <rect x={-300} y={-300} width={2600} height={1700} fill="#c4e2ee" /><circle cx={1180} cy={170} r={70} fill="#f7d774" {...J} />
  <path d="M-300 700 Q500 610 1100 690 T2300 660 L2300 1400 L-300 1400 Z" fill="#cddfae" {...J} /><path d="M-300 880 L2300 870 L2300 1400 L-300 1400 Z" fill="#e3c994" {...J} />
  {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${2200 - rola - i * 310} ${930 + (i % 3) * 46} l110 -2`} stroke="#c9a24e" strokeWidth={10} strokeLinecap="round" />)}
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(480, 330, u)} 960)`}><Cavalo5 a={a} s={1.2} /></g>
    <g transform={`translate(${lerp(1200, 1420, u)} 1010)`}><Avestruz36 a={a} corre={1} ri s={1.8} /></g>
    <Ov id="p5o15" a={a} k={1} x={lerp(860, 900, u)} y={945} s={1.35} expr="ri" vira={0.5} passo={a * 3} incl={8} maoE={[-110, -170]} maoD={[110, -170]} />
  </g>
  <Poeira x={lerp(1100, 1320, u)} y={990} a={a} de={C.p15} />
</V>; };
// ---------------------------------------------------------------- P16 — e o motivo? (a lupa procura)
const c16 = (a: number) => { const vira = k01(a, C.p16, C.p16 + 0.4), sx = abs(1 - 2 * vira); return <V>
  <FundoRaios a={a} cx={1180} cy={520} />
  <g filter="url(#t2)">
    <g transform="translate(1230 540)"><Folha5 n={38} s={2.2} rot={2} motivo={vira > 0.5} sx={Math.max(0.04, sx)} /></g>
    <Ov id="p5o16" a={a} k={1} x={380} y={1140} s={2.8} expr={a > P.contou ? "surpresa" : "firme"} vira={0.6} olho={[24, -10]} incl={a > P.contou ? -7 : 4} maoD={[118, -170]} maoE={[-70, -100]} />
    <g transform={`translate(${lerp(760, 1340, suave(a, C.p16 + 0.3, P.contou))} ${720 + 30 * s_(a * 3)})`}><Lupa26 s={0.8} rot={-6} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — em nenhum dos quatro
const c17 = (a: number) => <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3].map((i) => { const t = C.p17 + 0.1 + i * 0.3, v = k01(a, t, t + 0.3); return <g key={i} transform={`translate(${380 + i * 386} ${420 - 24 * s_(v * Math.PI)})`}><Folha5 n={38 + i} s={1.08} rot={[4, -3, 3, -4][i]} motivo={v > 0.5} sx={Math.max(0.04, abs(1 - 2 * v))} /></g>; })}
    <Ov id="p5o17" a={a} k={1} x={960} y={1130} s={2.15} expr="surpresa" vira={lerp(-0.5, 0.5, k01(a, C.p17, C.p18))} olho={[lerp(-20, 20, k01(a, C.p17, C.p18)), -18]} incl={-8} maoE={[-70, -100]} maoD={[62, -232 + 8 * s_(a * 12)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — parou de perguntar
const c18 = (a: number) => { const u = suave(a, P.parou, P.parou + 1.3), some = k01(a, P.parou + 0.1, P.parou + 1.4); return <V>
  <CeuLuz5 a={a} x={1420} y={80} k={lerp(0.6, 1.1, u)} chao={860} />
  <g filter="url(#t2)">
    <Sentado5 id="p5s18" a={a} x={980} y={1150} s={2.8} {...JOPOBRE33} expr={a < P.parou + 0.7 ? "triste" : "olhos-fechados"} vira={lerp(-0.2, 0.3, u)} incl={lerp(9, -8, u)} maoE={[-30, -150]} maoD={[30, -150]} />
    <Ov id="p5o18" a={a} k={1} x={420} y={1080} s={2.0} sentada expr="doce" vira={0.6} incl={8} />
  </g>
  {some < 1 && <g opacity={1 - some} transform={`translate(${200 * some} ${-260 * some})`}><Balao x={1500} y={330} w={440} h={150} txt={["POR QUÊ?"]} tam={86} ponta={[1150, 470]} s={1 - 0.5 * some} /></g>}
</V>; };
// ---------------------------------------------------------------- P19 — Ele falou: antes (de pé, na luz)
const c19 = (a: number) => { const u = suave(a, C.p19, C.p19 + 0.8); return <V>
  <CeuLuz5 a={a} x={620} y={90} k={1.05} chao={880} />
  <g filter="url(#t2)">
    <Ps id="p5j19" a={a} k={3} x={1120} y={lerp(1500, 1400, u)} s={2.7} {...JOPOBRE33} expr="fala" boca={0.3 + 0.5 * abs(s_(a * 9))} vira={-0.5} incl={-7} maoE={[-30, -168]} maoD={[60, -126]} />
    <Ov id="p5o19" a={a} k={1} x={480} y={1090} s={2.0} expr="doce" vira={0.5} olho={[24, -16]} incl={-5 + 3 * s_(a * 2)} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — só tinha ouvido falar (mão na orelha)
const c20 = (a: number) => <V>
  <FundoRaios a={a} cx={400} cy={300} />
  <Luz x={300} y={420} rx={520} />
  {[0, 1, 2].map((i) => { const u = (a * 0.8 + i / 3) % 1, r = 120 + 420 * u; return <path key={i} d={`M300 ${420 - r} A${r} ${r} 0 0 1 300 ${420 + r}`} fill="none" stroke="#e8ad35" strokeWidth={16 * (1 - u) + 3} strokeLinecap="round" opacity={1 - u} />; })}
  <g filter="url(#t2)">
    <Ps id="p5j20" a={a} k={3} x={1080} y={1640} s={3.7} {...JOPOBRE33} expr="olhos-fechados" vira={-0.4} incl={-9 + 2 * s_(a * 1.8)} maoE={[-78, -292]} maoD={[60, -126]} />
    <Ov id="p5o20" a={a} k={2} x={1620} y={1110} s={1.9} expr="reza" vira={-0.5} incl={-8} maoE={[-84, -186]} maoD={[30, -110]} />
  </g>
</V>;
// ---------------------------------------------------------------- P21 — agora os meus olhos te viram
const c21 = (a: number) => { const abre = a >= P.olhos - 0.1; return <V>
  <CeuLuz5 a={a} x={960} y={300} k={lerp(0.9, 1.4, suave(a, C.p21, C.p22))} chao={960} />
  <g filter="url(#t2)">
    <Ps id="p5j21" a={a} k={9} x={1000} y={1850} s={4.4} {...JOPOBRE33} expr={abre ? "calmo" : "olhos-fechados"} lagrima={abre ? 0.2 + 0.6 * k01(a, P.olhos, C.p22) : 0} vira={-0.1} incl={-5} maoE={[-30, -150]} maoD={[30, -150]} />
    <Ov id="p5o21" a={a} k={1} x={360} y={1130} s={2.0} expr="doce" vira={0.6} olho={[24, -16]} incl={8 + 2 * s_(a * 2)} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — hoje: talvez você nunca saiba
const c22 = (a: number) => <V>
  <Sala33 janela={520} />
  <g filter="url(#t2)">
    <Bia id="p5b22" a={a} x={1080} y={1430} s={2.9} expr="triste" vira={lerp(-0.6, 0.1, suave(a, C.p22 + 0.5, C.p22 + 1.5))} incl={6} maoE={[-63, -160]} maoD={[63, -160]} />
    <g transform={`translate(1080 ${962 + 6 * s_(a * 2.4)}) rotate(-3)`}><path d="M-176 -96 L172 -102 L178 92 L-172 98 Z" fill="#fffaf0" {...J} strokeWidth={8} /></g>
    <Ov id="p5o22" a={a} k={1} x={1600} y={1130} s={2.0} expr="triste" vira={-0.6} olho={[-24, -12]} incl={-7} maoE={[-118, -150]} maoD={[50, -90]} />
  </g>
  <Placa x={1080} y={962 + 6 * s_(a * 2.4)} w={340} rot={-3} linhas={[["POR QUÊ?", 74]]} />
</V>;
// ---------------------------------------------------------------- P23 / P24 — o sofá: Jesus senta do lado, sem falar nada
const sofa = (junto: boolean) => (a: number) => { const e = junto ? 1 : Easing.out(Easing.cubic)(k01(a, C.p23, C.p24 - 0.1)), jx = lerp(430, 150, e), enc = junto ? suave(a, C.p24 + 0.2, P.soz) : 0; return <V>
  <Sala33 janela={300} cor={["#fbe6b8", "#f3d596"]} />
  {junto && <Luz x={1050} y={420} rx={700} ry={460} op={0.65 * suave(a, C.p24, C.p24 + 1)} />}
  <g filter="url(#t2)">
    <g transform="translate(960 1200) scale(2.15)">
      <Sofa29 parte="tras" />
      <Ps id={junto ? "p5j24" : "p5j23"} a={a} k={2} x={jx} y={junto ? -40 : -40 - 8 * abs(s_(a * 8)) * (1 - e)} s={1} {...JESUS2} expr={junto ? "calmo" : "sorri"} vira={-0.5} incl={-5 * enc} maoE={[lerp(-52, -96, enc), lerp(-112, -150, enc)]} maoD={[40, -118]} />
      <Bia id={junto ? "p5b24" : "p5b23"} a={a} x={-70} y={-40} s={1} expr={junto && a > P.soz - 0.3 ? "olhos-fechados" : "triste"} vira={junto ? 0.3 : lerp(-0.4, 0.5, suave(a, C.p23 + 0.5, C.p23 + 1.2))} incl={lerp(5, 11, enc)} maoE={[-56, -130]} maoD={[56, -130]} />
      <g transform="translate(-70 -162) rotate(-4)"><path d="M-48 -26 L46 -28 L48 24 L-46 26 Z" fill="#fffaf0" {...J} strokeWidth={3} /></g>
      <Sofa29 parte="frente" />
      <Pernas5 x={-70} cor="#8f6bb0" />{e > 0.85 && <g transform={`translate(${jx} 0)`}><path d="M-54 -140 Q-50 -162 0 -162 Q50 -162 54 -140 L66 20 L-66 20 Z" fill="#fffaf0" {...J} strokeWidth={4.5} /><path d="M-24 -132 Q-28 -60 -32 10 M4 -128 Q6 -60 4 10 M28 -132 Q32 -60 36 10" fill="none" stroke="#d9cdb8" strokeWidth={4} strokeLinecap="round" /></g>}
    </g>
    <Ov id={junto ? "p5o24" : "p5o23"} a={a} k={1} x={lerp(410, 460, enc)} y={1040} s={1.9} sentada expr={junto ? "doce" : "triste"} vira={0.6} incl={junto ? lerp(4, 15, enc) : -6} olho={[22, -10]} />
  </g>
  <Placa x={809} y={852} w={230} rot={-4} linhas={[["POR QUÊ?", 50]]} />
</V>; };

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: c2 },
  { de: C.p3, cam: push(1.06, 1.0, 960, 620, 960, 540), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1060, 620), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c5 },
  { de: C.p6, cam: push(1.08, 1.0, 960, 600, 960, 540), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 800, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 1200, 600), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 900, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [BOOM + 0.08], 13, 0.35), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c12 },
  { de: C.p13, cam: push(1.04, 1.1, 800, 640, 800, 660), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 800, 580), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.03), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.08, 960, 540, 960, 620), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1050, 520), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.09, 960, 540, 980, 520), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1080, 600), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.03), cena: sofa(false) },
  { de: C.p24, cam: push(1.0, 1.07, 960, 540, 900, 560), cena: sofa(true) },
];
export const APOIO_5: Ap[] = [
  { t: P.perdeu + 0.1, txt: "PERDEU *TUDO*", ate: C.p4 - 0.05 },
  { t: BOOM + 0.1, txt: "UM *AVESTRUZ!*", ate: C.p12 - 0.05 },
  { t: P.cavalo - 0.4, txt: "RI DO *CAVALO*", ate: C.p16 - 0.05 },
  { t: P.parou, txt: "PAROU DE *PERGUNTAR*", ate: C.p19 - 0.1 },
  { t: P.olhos - 0.1, txt: "EU *TE VI*", ate: C.p22 - 0.1 },
  { t: P.soz - 0.3, txt: "VOCÊ NÃO VAI *SOZINHO*", ate: INI.i4 - 0.1 },
];
export const SFX_5: Sfx[] = [
  { t: C.p2, sfx: "pagina", forca: 0.35 }, { t: w("I3", "explicar") - 0.08, sfx: "pop", forca: 0.4 }, { t: C.p3, sfx: "vento_seco", forca: 0.3 }, { t: P.porque - 0.06, sfx: "pop", forca: 0.4 },
  { t: C.p6, sfx: "luz", forca: 0.45 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p7 + 0.35 + i * 0.3, sfx: "pagina", forca: 0.35 })), { t: C.p9, sfx: "whoosh", forca: 0.3 },
  { t: BOOM - 0.14, sfx: "whoosh", forca: 0.5 }, { t: BOOM + 0.06, sfx: "boing", forca: 0.55 }, { t: C.p13 + 0.2, sfx: "pop", forca: 0.35 }, { t: w("I3d", "corre,"), sfx: "whoosh", forca: 0.45 }, { t: C.p15 + 0.1, sfx: "poeira", forca: 0.4 },
  { t: C.p16, sfx: "pagina", forca: 0.45 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p17 + 0.1 + i * 0.3, sfx: "pagina", forca: 0.3 })), { t: P.parou + 0.2, sfx: "luz_passa", forca: 0.3 },
  { t: P.olhos - 0.1, sfx: "coral_brilho", forca: 0.4 }, { t: C.p24 + 0.3, sfx: "abraco", forca: 0.4 },
];
