// Ep. 41 — PARTE 2 (I1–I1h): o homem que entrou pelo teto. Fim na CTA.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Ajoelha38, AMIGOS41, Balao, Barro41, Bia, Casa41, FundoRaios, HOMENS38, JESUS2, JesusSenta38, Maca41, PARADO41, Placa, POVO35, Rua38, Sala33, Telhado41 } from "./kit41";
import { BIA } from "../29-o-que-deus-nao-faz-por-voce/kit29";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { OvBarro } from "./planos1";
import { Costas, Dedos, J2, PlaquinhaPorta, PortaCasa, Relogio3, RelogioSol, Rolo2, SaiaSentada, Torrao } from "./elenco2";

const s_ = Math.sin, abs = Math.abs;
const L = "#3b2416";
const P = {
  jesus: w("I1b", "Jesus"), lotada: w("I1b", "lotada."), nem: w("I1b", "nem"),
  chega: w("I1c", "chegaram"), um: w("I1c", "um"), ning: w("I1c", "E", 2),
  eles: w("I1d", "Eles"), abri: w("I1d", "e"),
  falando: w("I1e", "Jesus"), barro: w("I1e", "barro"), desce: w("I1e", "E", 2), maca: w("I1e", "numa"), frente: w("I1e", "frente"),
  dava: w("I1f", "Dava"), agora: w("I1f", "agora"), so: w("I1f", "Só"), parou: w("I1f", "parou."), olhou: w("I1f", "Olhou"), falou: w("I1f", "falou:"),
  filho: w("J1", "Filho,"),
  depois: w("I1g", "E"), lev: w("I1g", "levanta,"), pega: w("I1g", "pega"), ele: w("I1g", "Ele"), saiu: w("I1g", "saiu"), andando: w("I1g", "Andando."),
  voce: w("I1h", "Você"), hora: w("I1h", "hora"), com: w("I1h", "Com"), hora2: w("I1h", "hora", 2),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.jesus), p3: c(P.lotada), p4: c(P.nem), p5: c(P.chega), p6: c(P.um), p7: c(P.ning), p8: c(P.eles), p9: c(P.abri), p10: D(38.22), p11: c(P.falando), p12: c(P.desce), p13: c(P.maca),
  p14: c(P.dava), p15: D(P.so - 0.08), p16: c(P.olhou), p17: c(P.filho), p18: c(P.depois), p19: c(P.pega), p20: c(P.ele), p21: c(P.saiu), p22: c(P.voce), p23: c(P.hora), p24: c(P.com),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.75 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6cf" opacity={o} filter="url(#bri2)" />;
const [A0, A1, A2, A3] = AMIGOS41;

// ---------------------------------------------------------------- P1 — corte da casa: pés no teto, pó na cabeça da ovelha
const c1 = (a: number) => { const k = a - INI.i1, poe = suave(a, INI.i1 + 0.3, INI.i1 + 1.8); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#c4e4ec" /><circle cx={1700} cy={130} r={80} fill="#f6d365" {...J2} />
  <rect x={-400} y={520} width={2800} height={900} fill="#f3dcae" />{[[180, 640], [500, 780], [1500, 700], [1720, 880]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q40 -10 90 0`} stroke={L} strokeWidth={4} opacity={0.22} fill="none" />)}
  <path d="M-400 980 Q900 964 2400 984 L2400 1500 L-400 1500 Z" fill="#d9b27a" {...J2} />
  <g filter="url(#t2)">
    {[[1000, 0, "#5f9fb0"], [1420, 1.6, "#d9775a"]].map(([x, f, cor], i) => <g key={i} transform={`translate(${(x as number) + 40 * k} ${424 - 62 * abs(s_(a * 5 + (f as number)))})`}>
      <path d="M-120 -560 L120 -560 L150 -96 Q0 -74 -150 -96 Z" fill={cor as string} {...J2} strokeWidth={7} /><path d="M-40 -340 L-52 -100 M50 -340 L66 -104" stroke={L} strokeWidth={5} opacity={0.35} fill="none" />
      {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 66} 0)`}><path d="M-24 -100 L-24 -30 L24 -30 L24 -100" fill="#ecbd96" {...J2} strokeWidth={6} /><path d="M-52 -6 Q-56 -52 0 -52 Q62 -50 66 -8 Q4 14 -52 -6 Z" fill="#ecbd96" {...J2} strokeWidth={6} /><path d="M-54 -4 Q6 18 68 -6 L66 10 Q6 34 -54 12 Z" fill="#8a5631" {...J2} strokeWidth={6} /><path d="M-8 -52 Q14 -26 2 2" stroke="#8a5631" strokeWidth={11} fill="none" /></g>)}
    </g>)}
  </g>
  <path d="M-400 424 L2400 416 L2400 540 L-400 548 Z" fill="#b98554" {...J2} strokeWidth={8} />{[80, 420, 760, 1100, 1440, 1780].map((x) => <rect key={x} x={x} y={538} width={50} height={44} rx={7} fill="#8a5631" {...J2} />)}
  <path d="M1040 424 l30 40 l-20 34 l26 44 M1420 420 l-24 46 l30 30" stroke={L} strokeWidth={6} fill="none" />
  <g transform="translate(720 545)"><Barro41 a={a} k={0.8} larg={230} /></g>
  <g filter="url(#t2)">
    <Ov id="p2o1" a={a} k={1} x={720} y={1215} s={2.15} expr={poe > 0.5 ? "surpresa" : "feliz"} vira={0.15} olho={[6, -26]} incl={-4 * poe} maoE={[-70, -70]} maoD={[lerp(70, 112, poe), lerp(-62, -200, poe)]} />
    <g transform={`translate(720 ${1215 - 296 * 2.15}) scale(${2.15 * (0.3 + 0.7 * poe)})`}><path d="M-70 14 Q-60 -34 -14 -40 Q30 -58 58 -14 Q74 6 66 18 Q0 34 -70 14 Z" fill="#c99a66" {...J2} strokeWidth={3} /><path d="M-30 -8 l20 -10 M12 -16 l22 8" stroke={L} strokeWidth={3} opacity={0.45} /></g>
    {[[-150, -40], [128, -10], [168, 90]].map(([u, v], i) => <g key={i} transform={`translate(${720 + u} ${640 + v + 160 * ((a * 1.3 + i / 3) % 1)})`}><Torrao s={0.22} rot={a * 200 + i * 80} /></g>)}
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — Jesus ensinando numa casa
const c2 = (a: number) => <V>
  <Casa41 a={a} porta={false} /><Luz x={620} y={560} rx={520} ry={470} />
  <g filter="url(#t2)">
    {[[1180, 870, 0], [1430, 850, 1], [1690, 880, 3], [1900, 860, 4]].map(([x, y, p], i) => <Ps key={i} {...POVO35[p]} id={`p2a${i}`} a={a + i} k={3} x={x} y={y} s={1.55} expr={i % 2 ? "calmo" : "sorri"} vira={-0.55} />)}
    <Ps {...JESUS2} id="p2j2" a={a} x={620} y={1480} s={3.05} expr="fala" boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.45} olho={[18, 4]} incl={2 * s_(a * 2)} maoE={[-60, -130]} maoD={[118, -200 + 14 * s_(a * 3)]} />
    {[[1290, 1400, 2], [1720, 1420, 5]].map(([x, y, p], i) => <Ps key={i} {...POVO35[p]} id={`p2b${i}`} a={a + i * 2} k={3} x={x} y={y} s={2.15} expr="sorri" vira={-0.6} incl={-3 + 2 * s_(a * 2 + i)} />)}
    <Ov id="p2o2" a={a} k={1} x={1020} y={1190} s={1.4} expr="feliz" vira={-0.6} olho={[-22, -16]} incl={5 * s_(a * 2.2)} maoE={[-22, -100]} maoD={[22, -100]} />
  </g>
</V>;
// ---------------------------------------------------------------- P3 — lotada: a ovelha espremida
const c3 = (a: number) => { const ap = suave(a, C.p3, P.lotada + 0.6), tr = 3 * s_(a * 22) * (a > P.lotada ? 1 : 0); return <V>
  <Casa41 a={a} porta={false} />
  <g filter="url(#t2)">
    {[[250, 3], [520, 4], [760, 2], [1180, 0], [1420, 1], [1680, 5]].map(([x, p], i) => <Ps key={i} {...POVO35[p]} id={`p2c${i}`} a={a + i} k={3} x={x + (x < 960 ? 1 : -1) * 34 * ap} y={1010 + 20 * (i % 2)} s={1.85} expr="calmo" vira={x < 960 ? 0.4 : -0.4} />)}
    <Ov id="p2o3" a={a} k={1} x={960 + tr} y={1290} s={2.55} ss={[1 - 0.13 * ap, 1 + 0.1 * ap]} expr={ap > 0.5 ? "medo" : "surpresa"} vira={0.3 * s_(a * 3)} olho={[20 * s_(a * 3), -10]} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ps {...HOMENS38[1]} id="p2d0" a={a} x={lerp(330, 440, ap) + tr} y={1680} s={3.2} rot={6} expr="calmo" vira={0.5} maoE={[-46, -110]} maoD={[46, -110]} />
    <Ps {...HOMENS38[2]} id="p2d1" a={a + 1} x={lerp(1590, 1480, ap) - tr} y={1680} s={3.2} rot={-6} expr="sorri" vira={-0.5} maoE={[-46, -110]} maoD={[46, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — nem na porta (por fora)
const c4 = (a: number) => { const pl = abs(s_(a * 7)); return <V>
  <Rua38 a={a} />
  <path d="M430 900 L430 220 L1650 214 L1650 900 Z" fill="#f1dcb2" {...J2} strokeWidth={8} /><path d="M396 222 L396 160 L1684 152 L1684 216 Z" fill="#e2705a" {...J2} strokeWidth={8} />
  <path d="M560 900 L560 440 Q560 320 760 316 Q960 320 960 440 L960 900 Z" fill="#7a5233" {...J2} strokeWidth={8} /><path d="M1110 660 L1110 340 L1500 336 L1500 660 Z" fill="#7a5233" {...J2} strokeWidth={8} />
  <g filter="url(#t2)">
    <clipPath id="p2jan"><rect x={1114} y={340} width={382} height={316} /></clipPath>
    <g clipPath="url(#p2jan)">{[[1200, 1], [1400, 3]].map(([x, p], i) => <Costas key={i} x={x} y={1010 + 8 * s_(a * 3 + i)} s={1.6} tunica={POVO35[p].tunica!} cabelo={POVO35[p].cabelo!} pano={POVO35[p].cabecaCor} />)}<Costas x={1310} y={1070} s={1.55} tunica="#d9775a" cabelo="#3a2419" /></g>
    <path d="M1086 660 L1524 656 L1524 694 L1086 698 Z" fill="#fffaf0" {...J2} strokeWidth={7} />
    {[[650, 3, 1.55, 900], [870, 0, 1.6, 900], [760, 4, 1.75, 990]].map(([x, p, s, y], i) => <Costas key={i} x={x + 6 * s_(a * 4 + i)} y={y - 14 * abs(s_(a * 5 + i * 2))} s={s} tunica={HOMENS38[p].tunica!} cabelo={HOMENS38[p].cabelo!} pano={HOMENS38[p].cabecaCor} />)}
    <Ov id="p2o4" a={a} k={1} x={1400} y={1150} pulo={70 * pl} s={1.65} expr="surpresa" vira={-0.55} olho={[-22, -16]} maoE={[-100, -200]} maoD={[80, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — chegaram quatro amigos
const c5 = (a: number) => { const x = lerp(1330, 1130, k01(a, C.p5, C.p6)), bal = 9 * abs(s_(a * 7)), my = 725 - bal; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    {[[x - 590, A2, 1.7], [x + 590, A3, 1.7]].map(([X, p, s], i) => <Ps key={i} {...(p as typeof A0)} id={`p2r${i}`} a={a + i} k={3} x={X as number} y={1145 - 14 * abs(s_(a * 7 + i))} s={s as number} expr="calmo" vira={-0.5} maoE={i ? [-80, -243] : [-46, -120]} maoD={i ? [46, -120] : [80, -243]} />)}
    {[[x - 380, A0], [x + 380, A1]].map(([X, p], i) => <Ps key={i} {...(p as typeof A0)} id={`p2s${i}`} a={a + i} k={3} x={X as number} y={1200 - 16 * abs(s_(a * 7 + 1.5 + i))} s={1.9} expr="calmo" vira={-0.5} maoE={[-62, -244]} maoD={[62, -244]} />)}
    <g transform={`translate(${x} ${my}) rotate(${1.2 * s_(a * 7)}) scale(1.2)`}><Maca41 id="p2m5"><Ps {...PARADO41} id="p2h5" a={a} x={-80} y={158} s={1.35} expr="triste" vira={-0.45} maoE={[-30, -170]} maoD={[30, -170]} /></Maca41></g>
    <Dedos pts={[[x - 456 - 20, my + 4], [x - 456 + 36, my + 3], [x + 456 - 36, my - 5], [x + 456 + 20, my - 4]]} r={21} />
    <path d={`M${x - 456} ${my + 6} Q${x - 620} ${my + 210} ${x - 790} ${my + 160}`} stroke={L} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${x - 456} ${my + 6} Q${x - 620} ${my + 210} ${x - 790} ${my + 160}`} stroke="#d9b27a" strokeWidth={8} fill="none" strokeLinecap="round" />
    <Ov id="p2o5" a={a} k={1} x={x - 900} y={1095} s={1.65} passo={s_(a * 14)} rot={-7} expr="firme" vira={-0.3} olho={[-10, 0]} maoE={[-100, -110]} maoD={[(110 / 1.65), (my + 160 - 1095) / 1.65]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — o homem que não andava (close)
const c6 = (a: number) => { const q = suave(a, C.p6 + 0.3, C.p6 + 1); return <V>
  <Rua38 a={a} /><Luz x={1250} y={520} rx={560} ry={480} o={0.7} />
  <g filter="url(#t2)">
    <g transform={`translate(1180 ${1010 + 6 * s_(a * 3)}) scale(2.45)`}><Maca41 id="p2m6"><Ps {...PARADO41} id="p2h6" a={a} x={-20} y={158} s={1.35} expr="triste" vira={-0.45} olho={[-16, lerp(14, 4, q)]} incl={-5 * q} maoE={[-84, -176]} maoD={[34, -158]} /></Maca41></g>
    <Ov id="p2o6" a={a} k={1} x={370} y={1180} s={2.1} expr="doce" vira={0.5} olho={[20, -18]} incl={8 * q} maoE={[-70, -70]} maoD={[lerp(70, 128, q), lerp(-62, -168, q)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — ninguém abria caminho: parede de costas
const c7 = (a: number) => { const q = suave(a, C.p7, C.p7 + 0.9); return <V>
  <Casa41 a={a} porta={false} />
  <g filter="url(#t2)">
    <Ps {...A0} id="p2t0" a={a} x={160 + 30 * q} y={1330} s={2.35} expr="espanto" vira={0.5} maoE={[-60, -130]} maoD={[118, -196]} />
    <Ov id="p2o7" a={a} k={1} x={lerp(930, 985, q) + 3 * s_(a * 18)} y={1000} s={1.55} rot={8} expr={q > 0.6 ? "medo" : "firme"} vira={0.35} olho={[14, -6]} maoE={[-100, -84]} maoD={[100, -84]} />
    {[[640, 1100, 3, 2.7], [1350, 1100, 4, 2.8], [1780, 1130, 1, 2.7]].map(([x, y, p, s], i) => <Costas key={i} x={x + (i === 0 ? -10 : 10) * s_(a * 4 + i)} y={y} s={s} tunica={HOMENS38[p].tunica!} cabelo={HOMENS38[p].cabelo!} pano={HOMENS38[p].cabecaCor} rot={1.5 * s_(a * 3 + i)} />)}
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — subiram no telhado (a escada)
const c8 = (a: number) => { const sobe = suave(a, C.p8, C.p9 + 0.3), dy = -90 * sobe, tr = 4 * s_(a * 26); return <V>
  <Rua38 a={a} />
  <path d="M760 1200 L760 440 L2100 430 L2100 1200 Z" fill="#f1dcb2" {...J2} strokeWidth={8} /><path d="M726 450 L726 386 L2140 374 L2140 440 Z" fill="#e2705a" {...J2} strokeWidth={8} />
  <path d="M1620 640 L1620 540 Q1660 500 1700 540 L1700 640 Z" fill="#7fa8b8" {...J2} />
  {[0, 90].map((d) => <g key={d}><path d={`M${420 + d} 1140 L${1000 + d} 390`} stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M${420 + d} 1140 L${1000 + d} 390`} stroke="#a8703f" strokeWidth={19} strokeLinecap="round" /></g>)}
  {Array.from({ length: 7 }, (_, i) => { const k = (i + 0.6) / 7.6, x = 420 + 580 * k, y = 1140 - 750 * k; return <path key={i} d={`M${x} ${y} L${x + 90} ${y}`} stroke={L} strokeWidth={15} strokeLinecap="round" />; })}
  <g filter="url(#t2)">
    <Ps {...A1} id="p2u1" a={a} x={1500} y={446} s={1.12} expr="firme" vira={-0.5} maoE={[-118, -90]} maoD={[-20, -70]} />
    <path d={`M${1500 - 132} ${345} L${1250 + tr} ${482 + dy} M${1500 - 22} ${368} L${1250 + tr} ${482 + dy}`} stroke="#8a5631" strokeWidth={10} strokeLinecap="round" />
    <Ps {...A0} id="p2u0" a={a} x={430} y={1210 + dy * 0.4} s={1.9} expr="firme" vira={0.5} incl={8} maoE={[-20, -150]} maoD={[80, -206]} />
    <g transform={`translate(${900 + tr} ${640 + dy}) rotate(-24)`}><Maca41 id="p2m8"><Ps {...PARADO41} id="p2h8" a={a} x={-80} y={158} s={1.35} expr="espanto" vira={0.3 * s_(a * 5)} maoE={[-100, -150]} maoD={[100, -150]} /></Maca41></g>
    <Dedos pts={[[553 + tr, 790 + dy], [1240 + tr, 484 + dy]]} r={22} />
    <Ov id="p2o8" a={a} k={1} x={860 + tr} y={1160} s={1.6} expr="firme" vira={-0.3} olho={[-12, -18]} incl={3 * s_(a * 13)} passo={s_(a * 9) * 0.5} maoE={[-106, -160 + dy * 0.3]} maoD={[60, -90]} />
  </g>
  {[0, 1, 2].map((i) => <path key={i} transform={`translate(${1010 + i * 40} ${900 - i * 30}) scale(${0.6 + 0.4 * abs(s_(a * 9 + i))})`} d="M0 0 q14 22 0 36 q-18 -8 0 -36 z" fill="#9fd3ec" {...J2} strokeWidth={3} />)}
</V>; };
// ---------------------------------------------------------------- P9 — abriram um buraco (cavando)
const c9 = (a: number) => { const ab = suave(a, C.p9, P.abri + 0.8), bate = 16 * abs(s_(a * 13)); return <V>
  <Telhado41 a={a} buraco={0.25 + 0.85 * ab} />
  <g filter="url(#t2)">
    <Ov id="p2o9" a={a} k={1} x={1080} y={860 + bate * 0.5} s={1.45} expr="ri" vira={0.2} incl={6 * s_(a * 13)} maoE={[-96, -150 - bate * 2]} maoD={[96, -180 + bate * 2]} />
    <Dedos pts={[[941, 643 - bate], [1219, 599 + bate]]} r={1} />
    {[[500, A0, 1, 0], [1650, A2, -1, 1.6]].map(([x, p, l, f], i) => { const d = 26 * s_(a * 12 + (f as number)), X = x as number, lado = l as number, s = 2.1, y = 1085, hx = X + s * 120 * lado, hy = y + s * (90 - 196) + d; return <g key={i}><g transform={`translate(${X} ${y}) rotate(${lado * (7 + 4 * s_(a * 12 + (f as number)))}) scale(${s})`}><Ajoelha38 {...(p as typeof A0)} id={`p2v${i}`} a={a} expr="calmo" vira={0.55 * lado} maoE={lado > 0 ? [-20, -186] : [-112, -196 + d / s]} maoD={lado > 0 ? [112, -196 + d / s] : [20, -186]} /></g><g transform={`translate(${hx + 34 * lado} ${hy - 6})`}><Torrao s={0.85} rot={d * 3} /></g><Dedos pts={[[hx, hy]]} r={24} pele={(p as typeof A0).pele} /></g>; })}
    {Array.from({ length: 9 }, (_, i) => { const p = (a * 1.5 + i / 9) % 1, l = i % 2 ? 1 : -1; return <g key={i} transform={`translate(${1080 + l * (90 + (330 + 60 * (i % 3)) * p)} ${900 - 640 * p + 620 * p * p})`}><Torrao s={0.45 + 0.1 * (i % 3)} rot={p * 500 * l} cor={i % 2 ? "#c99a66" : "#e0b883"} /></g>; })}
  </g>
  {a >= P.abri && a < P.abri + 0.5 && <Impacto a={a} de={P.abri} x={1080} y={900} r={340} n={12} />}
</V>; };
// ---------------------------------------------------------------- P10 — imagina a cena: espiando pelo buraco
const c10 = (a: number) => { const q = suave(a, C.p10, C.p11); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#f3dcae" /><Luz x={960} y={520} rx={520} ry={480} />
  <g filter="url(#t2)">
    <g transform={`translate(960 540) scale(${1 + 0.1 * q}) translate(-960 -540)`}>
      {[[560, 3, 0.5], [1360, 1, -0.5], [1530, 4, -0.5]].map(([x, p, v], i) => <Ps key={i} {...POVO35[p]} id={`p2w${i}`} a={a + i} k={3} x={x} y={900 + 30 * (i % 2)} s={1.6} expr="sorri" vira={v} />)}
      <Ps {...JESUS2} id="p2j10" a={a} x={960} y={1160} s={2.45} expr="fala" boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.25 * s_(a * 2)} maoE={[-110, -190]} maoD={[110, -190 + 16 * s_(a * 4)]} />
    </g>
  </g>
  <path fillRule="evenodd" d="M-300 -300 L2220 -300 L2220 1380 L-300 1380 Z M330 420 L420 210 L640 190 L760 90 L1060 130 L1290 80 L1420 220 L1620 290 L1580 500 L1690 680 L1500 790 L1440 960 L1180 930 L980 1010 L700 940 L470 960 L420 760 L270 640 Z" fill="#b98554" {...J2} strokeWidth={14} />
  {[[180, 250], [1760, 180], [1780, 900], [1000, 40]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q50 20 110 -6 M${x + 30} ${y + 40} q30 10 60 -4`} stroke={L} strokeWidth={6} opacity={0.35} fill="none" />)}
  <g filter="url(#t2)">
    <Ov id="p2o10" a={a} k={1} x={330} y={lerp(1420, 1260, q)} s={2.3} rot={10} expr="surpresa" vira={0.55} olho={[22, -6]} maoE={[-60, -90]} maoD={[118, -150]} />
  </g>
  <g transform={`translate(1540 ${850 + 190 * q * q})`}><Torrao s={0.8} rot={a * 90} /></g>
</V>; };
// ---------------------------------------------------------------- P11 — Jesus falando e cai barro na frente
const c11 = (a: number) => { const cai = k01(a, P.barro - 0.45, P.barro + 0.1), caiu = a >= P.barro + 0.1; return <V>
  <Casa41 a={a} buraco={0.3 * suave(a, P.barro - 0.6, P.barro + 0.4)} bx={1040} porta={false} />
  <g filter="url(#t2)">
    {[[1420, 2], [1700, 3]].map(([x, p], i) => <Ps key={i} {...POVO35[p]} id={`p2x${i}`} a={a + i} k={3} x={x} y={1330 + 40 * i} s={2.15} expr={caiu ? "espanto" : "sorri"} vira={-0.55} incl={caiu ? 8 : 0} />)}
    <Ps {...JESUS2} id="p2j11" a={a} x={540} y={1520} s={3.15} expr={caiu ? "calmo" : "fala"} boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.45} olho={caiu ? [18, -16] : [18, 4]} incl={caiu ? -6 * suave(a, P.barro + 0.1, P.barro + 0.5) : 0} maoE={[-60, -130]} maoD={[caiu ? 76 : 112, caiu ? -130 : -200 + 12 * s_(a * 4)]} />
    <Ov id="p2o11" a={a} k={1} x={1140} y={1240} s={1.65} expr={caiu ? "surpresa" : "feliz"} vira={caiu ? 0.1 : -0.55} olho={caiu ? [4, -24] : [-20, -10]} pulo={caiu ? 40 * s_(Math.PI * k01(a, P.barro + 0.1, P.barro + 0.45)) : 0} maoE={[-86, -130]} maoD={[caiu ? 110 : 62, caiu ? -200 : -100]} />
    {cai > 0 && <g transform={`translate(930 ${lerp(140, 690, cai * cai)})`}><Torrao s={1.55} rot={cai * 230} /></g>}
    {caiu && [0, 1, 2, 3].map((i) => { const k = k01(a, P.barro + 0.1, P.barro + 0.7); return <g key={i} transform={`translate(${930 + (i - 1.5) * (60 + 110 * k)} ${720 - 90 * k * (1 - k) * 4 + 120 * k})`}><Torrao s={0.4} rot={i * 90 + 200 * k} /></g>; })}
  </g>
  <g transform="translate(980 170)"><Barro41 a={a} k={suave(a, P.barro - 0.5, P.barro + 0.5)} larg={220} /></g>
</V>; };
// ---------------------------------------------------------------- P12 — olhares pra cima: um amigo acena
const Teto: React.FC<{ a: number; bx: number; s?: number; b?: number }> = ({ a, bx, s = 1.45, b = 1 }) => <g transform={`translate(${bx} 440) scale(${s}) translate(${-bx} -172)`}><Casa41 a={a} buraco={b} bx={bx} porta={false} /></g>;
const Amigo: React.FC<{ i: number; a: number; x: number; y: number; s: number; id: string; festa?: boolean; acena?: boolean; segura?: number; vira?: number }> = ({ i, a, x, y, s, id, festa, acena, segura, vira = 0 }) => <Ps {...AMIGOS41[i]} id={id} a={a + i} k={3} x={x} y={y} s={s} expr={festa || acena ? "sorri" : "calmo"} vira={vira} maoE={segura !== undefined ? [segura - 16, -170] : festa ? [-92, -330 + 24 * s_(a * 10 + i)] : [-46, -190]} maoD={segura !== undefined ? [segura + 16, -170] : festa ? [92, -330 - 24 * s_(a * 10 + i)] : acena ? [100 + 24 * s_(a * 12), -300] : [46, -190]} />;
const c12 = (a: number) => <V>
  <Teto a={a} bx={1000} s={1.45} b={suave(a, C.p12 - 0.4, C.p12 + 0.4)} />
  <g filter="url(#t2)">
    <clipPath id="p2bur12"><rect x={620} y={-200} width={780} height={636} /></clipPath>
    <g clipPath="url(#p2bur12)"><Amigo i={0} id="p2y0" a={a} x={820} y={780} s={1.6} acena vira={0.2} /><Amigo i={2} id="p2y1" a={a} x={1180} y={800} s={1.6} vira={-0.3} /></g>
    <Dedos pts={[[760, 436], [890, 436], [1120, 436], [1240, 436]]} r={18} />
    {[[240, 2, 0.5], [560, 1, 0.3], [1620, 5, -0.5]].map(([x, p, v], i) => <Ps key={i} {...POVO35[p]} id={`p2y${i + 2}`} a={a + i} k={3} x={x} y={1400 + 30 * (i % 2)} s={2.1} expr="espanto" vira={v} incl={i === 2 ? -10 : 9} />)}
    <Ov id="p2o12" a={a} k={1} x={1140} y={1190} s={1.75} expr="surpresa" vira={-0.1} olho={[-6, -28]} incl={-5} maoE={[-70, -80]} maoD={[92, -224]} />
  </g>
</V>;
// ---------------------------------------------------------------- P13 — desce um homem numa maca (BATIDA)
const BATE = D(P.frente);
const c13 = (a: number) => { const k = k01(a, C.p13, BATE), y = lerp(560, 820, 1 - (1 - k) * (1 - k)) + (a > BATE ? 26 * Math.exp(-5 * (a - BATE)) * s_((a - BATE) * 16) : 0), bal = 6 * s_(a * 3.6) * (1 - 0.6 * suave(a, BATE, BATE + 0.5)), sc = 1.12; return <V>
  <Teto a={a} bx={1080} s={1.3} />
  <g filter="url(#t2)">
    <clipPath id="p2bur13"><rect x={700} y={-200} width={760} height={636} /></clipPath>
    <g clipPath="url(#p2bur13)"><Amigo i={1} id="p2z0" a={a} x={828} y={620} s={1.05} segura={0} vira={0.3} /><Amigo i={3} id="p2z1" a={a} x={1332} y={620} s={1.05} segura={0} vira={-0.3} /></g>
    <path d={`M828 448 L${1080 - 252 + bal * 4} ${y - 6} M1332 448 L${1080 + 252 + bal * 4} ${y - 6}`} stroke={L} strokeWidth={17} strokeLinecap="round" /><path d={`M828 448 L${1080 - 252 + bal * 4} ${y - 6} M1332 448 L${1080 + 252 + bal * 4} ${y - 6}`} stroke="#d9b27a" strokeWidth={9} strokeLinecap="round" />
    <Dedos pts={[[812, 440], [846, 440], [1314, 440], [1348, 440]]} r={15} />
    <Ps {...JESUS2} id="p2j13" a={a} x={300} y={1420} s={2.65} expr="calmo" vira={0.5} olho={[20, -18]} incl={-7} maoE={[-46, -110]} maoD={[80, -150]} />
    <g transform={`translate(${1080 + bal * 4} ${y}) rotate(${bal}) scale(${sc})`}><Maca41 id="p2m13"><Ps {...PARADO41} id="p2h13" a={a} x={-80} y={158} s={1.35} expr="espanto" vira={-0.45} olho={[-18, 8]} maoE={[-108, -156]} maoD={[108, -156]} /></Maca41></g>
    <Ov id="p2o13" a={a} k={1} x={1680} y={1180} s={1.55} expr="surpresa" vira={-0.5} olho={[-20, -24]} incl={bal} maoE={[-104, -200]} maoD={[80, -120]} />
  </g>
  <g transform="translate(1080 420)"><Barro41 a={a} k={1 - 0.7 * k01(a, BATE, BATE + 0.6)} larg={520} /></g>
  {a >= BATE && a < BATE + 0.45 && <Impacto a={a} de={BATE} x={1080} y={890} r={420} n={14} />}
</V>; };
// ---------------------------------------------------------------- P14 — "agora não!" + relógio de sol
const c14 = (a: number) => { const m = salta(a, P.agora - 0.15, 0.3, 1.6); return <V>
  <Casa41 a={a} buraco={1} bx={380} porta={false} />
  <g filter="url(#t2)">
    <g transform={`translate(${380 + 12 * s_(a * 2.6)} ${640}) rotate(${3 * s_(a * 2.6)}) scale(0.82)`}><Maca41 id="p2m14" cordas={900}><Ps {...PARADO41} id="p2h14" a={a} x={-80} y={158} s={1.35} expr="triste" vira={0.5} olho={[18, 6]} maoE={[-20, -170]} maoD={[20, -170]} /></Maca41></g>
    <g transform="translate(1640 1000) scale(1.3)"><RelogioSol h={30 + 70 * (a - C.p14)} /></g>
    <Ov id="p2o14" a={a} k={1} x={1020} y={1380} s={3.15} expr="firme" vira={0.1 - 0.4 * m} olho={[-14 * m, 0]} incl={4 * m * s_(a * 9)} maoE={[lerp(-60, -92, m), lerp(-70, -180, m)]} maoD={[lerp(80, 122, 1 - m), lerp(-150, -96, m)]} />
  </g>
  {m > 0 && <g transform={`translate(${1020 - 3.15 * 92} ${1380 - 3.15 * 186}) scale(${m}) rotate(${-8 + 5 * s_(a * 11)})`}><path d="M-44 30 L-52 -30 Q-52 -48 -36 -46 L-28 -82 Q-18 -98 -6 -84 L0 -96 Q14 -108 24 -90 L34 -84 Q52 -88 48 -64 L46 24 Q20 58 -20 52 Z" fill="#fdf6e6" {...J2} strokeWidth={7} /><path d="M-26 -44 L-24 -12 M-2 -52 L0 -16 M24 -48 L22 -14" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
  {m > 0 && <Placa x={1360} y={190} w={700} rot={2} s={m} linhas={[["AGORA *NÃO!*", 112]]} />}
</V>; };
// ---------------------------------------------------------------- P15 — só que ele parou: TUDO CONGELA
const c15 = (a: number) => { const g = C.p15, q = suave(a, C.p15, P.parou + 0.3); return <V>
  <Casa41 a={g} buraco={1} bx={1130} porta={false} />
  <g filter="url(#t2)">
    {[[170, 3, 0.4], [1680, 2, -0.4], [1870, 4, -0.4]].map(([x, p, v], i) => <Ps key={i} {...POVO35[p]} id={`p2f${i}`} a={g + 0.3} k={3} x={x} y={1090 + 40 * (i % 2)} s={1.9} expr={i % 2 ? "espanto" : "clama"} vira={v} maoE={[-96, -230 - 40 * (i % 2)]} maoD={[86, -180]} />)}
  </g>
  <g filter="url(#t2)">
    <g transform="translate(760 770) rotate(-16)"><Torrao s={0.8} /></g><g transform="translate(1520 420) rotate(30)"><Torrao s={0.55} cor="#e0b883" /></g><g transform="translate(980 300) rotate(60)"><Torrao s={0.45} /></g>
  </g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#eef4f6" opacity={0.6 * suave(a, C.p15, C.p15 + 0.3)} />
  <Luz x={780} y={620} rx={620} ry={540} o={0.85 * q} />
  <g filter="url(#t2)">
    <Ov id="p2o15" a={g} k={1} x={1650} y={1120} pulo={80} s={1.5} rot={-12} expr="surpresa" vira={-0.3} maoE={[-110, -200]} maoD={[108, -90]} />
    <g transform={`translate(${1150 + 6 * s_(a * 2)} 800) rotate(${2 * s_(a * 2)}) scale(1.1)`}><Maca41 id="p2m15" cordas={900}><Ps {...PARADO41} id="p2h15" a={a} x={-80} y={158} s={1.35} expr="calmo" vira={-0.5} olho={[-20, 0]} incl={-5 * q} maoE={[-40, -170]} maoD={[30, -170]} /></Maca41></g>
    <Ps {...JESUS2} id="p2j15" a={a} x={lerp(380, 520, q)} y={1430 - 10 * abs(s_(q * Math.PI * 3))} s={2.75} expr="calmo" vira={0.5} olho={[20, 4]} incl={4 * q} maoE={[-46, -110]} maoD={[lerp(56, 96, q), lerp(-120, -180, q)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — olhou pra ele (os dois em close)
const c16 = (a: number) => { const q = suave(a, C.p16, C.p16 + 1.2), f = a > P.falou; return <V>
  <FundoRaios a={a} cx={960} cy={480} /><Luz x={960} y={540} rx={800} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p2j16" a={a} x={lerp(330, 420, q)} y={1680} s={4.1} expr={f ? "fala" : "sorri"} boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.55} olho={[22, 2]} incl={5} maoE={[-46, -110]} maoD={[46, -110]} />
    <Ps {...PARADO41} id="p2h16" a={a} x={lerp(1610, 1520, q)} y={1710} s={4.1} expr={a > P.olhou + 0.9 ? "chora" : "espanto"} lagrima={k01(a, P.olhou + 0.9, P.olhou + 1.6)} vira={-0.55} olho={[-22, -2]} incl={-4} maoE={[-34, -158]} maoD={[34, -158]} />
    <Ov id="p2o16" a={a} k={1} x={975} y={1190} s={1.6} expr="doce" vira={lerp(-0.55, 0.55, suave(a, C.p16 + 0.7, C.p16 + 1.1))} olho={[lerp(-22, 22, suave(a, C.p16 + 0.7, C.p16 + 1.1)), -10]} maoE={[-20, -150]} maoD={[20, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — "FILHO": Jesus se abaixa até a maca
const c17 = (a: number) => { const q = suave(a, C.p17, C.p17 + 0.55), e = salta(a, P.filho - 0.05, 0.35, 1.5); return <V>
  <Casa41 a={a} buraco={1} bx={1330} porta={false} /><Luz x={900} y={620} rx={700} ry={480} />
  <g filter="url(#t2)">
    <g transform="translate(1340 930) scale(1.5)"><Maca41 id="p2m17" cordas={620}><Ps {...PARADO41} id="p2h17" a={a} x={-90} y={158} s={1.35} expr={a > P.filho + 0.9 ? "chora" : "calmo"} lagrima={k01(a, P.filho + 0.9, P.filho + 2)} vira={-0.5} olho={[-20, 0]} maoE={[-88, -176]} maoD={[30, -160]} /></Maca41></g>
    <g transform={`translate(${lerp(480, 560, q)} ${lerp(1040, 1125, q)}) scale(2.55)`}><Ajoelha38 {...JESUS2} id="p2j17" a={a} expr="sorri" vira={0.55} incl={5 * q} maoE={[-40, -214]} maoD={[lerp(60, 112, q), -218]} /></g>
    <Ov id="p2o17" a={a} k={1} x={165} y={1140} s={1.5} expr="doce" vira={0.55} olho={[20, -10]} maoE={[-22, -100]} maoD={[22, -100]} incl={6 * s_(a * 2)} />
  </g>
  <Balao x={1420} y={225} w={660} h={270} tam={150} txt={["*FILHO*"]} ponta={[880, 450]} s={e} rot={2} />
</V>; };
// ---------------------------------------------------------------- P18 — levanta!
const c18 = (a: number) => { const q = salta(a, P.lev - 0.1, 0.5, 1.2), k = Math.min(1, q); return <V>
  <Casa41 a={a} buraco={1} bx={1100} porta={false} /><Luz x={1100} y={560} rx={520} ry={560} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p2j18" a={a} x={370} y={1330} s={2.5} expr="fala" boca={0.4 + 0.5 * abs(s_(a * 9))} vira={0.5} olho={[20, -4]} maoE={[-46, -110]} maoD={[118, lerp(-140, -230, k)]} />
    <g transform="translate(1110 1040) scale(1.3)"><Maca41 id="p2m18" /></g>
    <Ps {...PARADO41} id="p2h18" a={a} x={1100} y={lerp(1300, 990, q)} s={2.45} expr={k > 0.7 ? "sorri" : "espanto"} vira={-0.3} olho={[-14, 10 - 6 * k]} maoE={[-104, lerp(-110, -230, k)]} maoD={[104, lerp(-110, -230, k)]} />
    <g transform={`translate(${1100 + 40 * k} ${lerp(850, 1010, k)}) rotate(${-4 + 10 * k}) scale(${1 - 0.1 * k})`}><path d="M-190 -20 Q-200 -130 -100 -130 Q0 -96 100 -134 Q210 -120 190 -10 Q0 40 -190 -20 Z" fill="#c9775a" {...J2} strokeWidth={6} /><path d="M-120 -86 Q0 -50 130 -90 M-150 -40 Q0 -8 150 -46" stroke={L} strokeWidth={4} opacity={0.35} fill="none" /></g>
    <Ov id="p2o18" a={a} k={1} x={1640} y={1150} pulo={a > P.lev ? 46 * abs(s_((a - P.lev) * 7)) : 0} s={1.75} expr={k > 0.5 ? "ri" : "surpresa"} vira={-0.5} olho={[-22, -12]} maoE={[-108, -210]} maoD={[108, -210]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — pega a sua maca e vai pra casa (enrola)
const c19 = (a: number) => { const k = suave(a, C.p19, C.p19 + 1.1), gira = (1 - k) * 420, ry = lerp(900, 735, suave(a, C.p19 + 0.6, C.p19 + 1.3)), vai = a > w("I1g", "vai"); return <V>
  <Casa41 a={a} porta /><Luz x={830} y={560} rx={560} ry={520} />
  <g filter="url(#t2)">
    <Ps {...PARADO41} id="p2h19" a={a} x={830} y={1420} s={3.1} expr="sorri" vira={vai ? 0.5 : 0} incl={4 * s_(a * 5)} maoE={[-84, (ry - 1420) / 3.1]} maoD={[84, (ry - 1420) / 3.1]} />
    {k < 0.98 && <path d={`M${830 - 290} ${ry} L${830 + 290} ${ry} L${830 + 290 - 30 * s_(a * 8)} ${ry + 300 * (1 - k)} L${830 - 290 + 30 * s_(a * 8)} ${ry + 300 * (1 - k)} Z`} fill="#c9775a" {...J2} strokeWidth={6} />}
    <g transform={`translate(830 ${ry})`}><Rolo2 w={580} h={lerp(70, 150, k)} /><g>{gira > 1 && [-1, 1].map((l) => <path key={l} d={`M${l * 340} -60 q${l * 40} 50 0 110`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g></g>
    <Dedos pts={[[830 - 250, ry + 10], [830 + 250, ry + 10]]} r={34} />
    <Ov id="p2o19" a={a} k={1} x={1520} y={1200} s={2.05} expr="feliz" vira={-0.55} olho={[-22, -10]} pulo={14 * abs(s_(a * 6))} maoE={[-120, -130 - 20 * s_(a * 9)]} maoD={[60, -90]} />
    <path d={`M${1520 - 2.05 * 118} ${1200 - 2.05 * 132 - 14 * abs(s_(a * 6))} Q1200 ${ry + 180} ${830 + 190} ${ry + 40}`} stroke="#f2c063" strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — entrou pelo teto: os amigos festejando
const c20 = (a: number) => { const p = (i: number) => 18 * abs(s_(a * 9 + i)); return <V>
  <Teto a={a} bx={960} s={1.6} />
  <g filter="url(#t2)">
    <clipPath id="p2bur20"><rect x={505} y={-200} width={910} height={636} /></clipPath>
    <g clipPath="url(#p2bur20)">{[640, 850, 1070, 1280].map((x, i) => <Amigo key={i} i={i} id={`p2k${i}`} a={a} x={x} y={(i % 2 ? 690 : 740) - p(i)} s={1.3} festa />)}</g>
    <Ov id="p2o20" a={a} k={1} x={960} y={1240} pulo={40 * abs(s_(a * 7))} s={2.3} expr="ri" vira={0} olho={[0, -26]} incl={5 * s_(a * 7)} maoE={[-112, -214]} maoD={[112, -214]} />
  </g>
  {Array.from({ length: 24 }, (_, i) => { const q = ((a - C.p20) * 0.8 + i / 24) % 1; return <path key={i} transform={`translate(${200 + ((i * 263) % 1520) + 20 * s_(q * 9 + i)} ${380 + 700 * q}) rotate(${q * 600 + i * 40})`} d="M-14 -8 L14 -8 L14 8 L-14 8 Z" fill={["#e2705a", "#f2c063", "#7fae8f", "#6fa5b8"][i % 4]} {...J2} strokeWidth={2.5} />; })}
</V>; };
// ---------------------------------------------------------------- P21 — saiu pela porta, andando
const c21 = (a: number) => { const q = suave(a, C.p21, C.p22 - 0.15), x = lerp(760, 1390, k01(a, C.p21, C.p22)), y = 1290 - 190 * k01(a, C.p21, C.p22) - 16 * abs(s_(a * 7)), s = lerp(2.55, 2.15, k01(a, C.p21, C.p22)), abre = suave(a, C.p21, C.p21 + 0.7); return <V>
  <Casa41 a={a} porta /><Luz x={1660} y={580} rx={360} ry={420} o={0.8} />
  <g filter="url(#t2)">
    {[[1150, 3], [880, 1]].map(([X, p], i) => <Ps key={i} {...POVO35[p]} id={`p2l${i}`} a={a + i} k={3} x={lerp(X + 120, X - 90 - i * 30, abre)} y={880} s={1.5} expr="espanto" vira={0.5} incl={-4} />)}
    <Ps {...PARADO41} id="p2h21" a={a} x={x} y={y} s={s} rot={3 * s_(a * 7)} expr="sorri" vira={0.5} olho={[18, 0]} maoE={[-62, -150]} maoD={[66, -226]} />
    <g transform={`translate(${x + 30 * s} ${y - 250 * s})`}><Rolo2 w={190 * s} h={52 * s} rot={-16 + 3 * s_(a * 7)} /></g>
    <Dedos pts={[[x + 72 * s, y - 230 * s]]} r={11 * s} />
    <Ps {...HOMENS38[1]} id="p2l2" a={a} x={lerp(520, 210, abre)} y={1350} s={2.2} expr="espanto" vira={0.55} olho={[20, 0]} maoE={[-46, -110]} maoD={[90, -210]} />
    <Ps {...HOMENS38[0]} id="p2l3" a={a + 1} x={lerp(1350, 1800, abre)} y={1420} s={2.2} expr="espanto" vira={-0.55} maoE={[-96, -200]} maoD={[60, -110]} />
    <Ov id="p2o21" a={a} k={1} x={x - 420} y={1085} pulo={16 * abs(s_(a * 7 + 1.5))} s={1.5} passo={s_(a * 14)} expr="feliz" vira={0.55} olho={[20, -14]} maoE={[-70, -70]} maoD={[108, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — hoje: 3h da tarde, com medo de orar
const c22 = (a: number) => { const q = suave(a, w("I1h", "oração") - 0.1, w("I1h", "oração") + 0.4), p = salta(a, P.voce + 0.2, 0.35, 1.5); return <V>
  <Sala33 janela={300} />
  <g transform="translate(1520 440)"><Relogio3 a={a} /></g>
  <g filter="url(#t2)">
    <Bia id="p2b22" a={a} x={830} y={1460} s={3.1} expr={q > 0.5 ? "triste" : "espanto"} vira={lerp(0.55, -0.2, q)} olho={[lerp(22, -6, q), lerp(-10, 14, q)]} incl={-5 * q} maoE={[lerp(-60, -16, q), lerp(-120, -188, q)]} maoD={[lerp(60, 16, q), lerp(-120, -188, q)]} />
    <Ov id="p2o22" a={a} k={1} x={1570} y={1150} s={1.65} expr={q > 0.5 ? "triste" : "surpresa"} vira={-0.5} olho={[-22, q > 0.5 ? 0 : -18]} maoE={[lerp(-90, -108, q), lerp(-220, -150, q)]} maoD={[70, -90]} />
  </g>
  <Placa x={1400} y={176} w={660} rot={2} s={p} linhas={[["*3H* DA TARDE", 92]]} />
</V>; };
// ---------------------------------------------------------------- P23 — "hora errada": a porta FECHADA
const c23 = (a: number) => <V>
  <Sala33 janela={null} cor={["#f3e2c4", "#e6cf9f"]} />
  <g transform="translate(1360 900)"><PortaCasa /></g>
  <g transform="translate(1360 470)"><PlaquinhaPorta a={a} /></g>
  <g filter="url(#t2)">
    <Bia id="p2b23" a={a} x={500} y={1470} s={3.15} expr="triste" vira={0.45} olho={[18, -8 + 14 * suave(a, P.hora + 0.3, P.hora + 0.7)]} incl={6 * suave(a, P.hora + 0.3, P.hora + 0.8)} maoE={[-14, -188]} maoD={[14, -188]} />
    <Ov id="p2o23" a={a} k={1} x={960} y={1130} s={1.7} expr="triste" vira={-0.3} olho={[-14, -6]} incl={-5} maoE={[-70, -62]} maoD={[120, -170]} />
  </g>
</V>;
// ---------------------------------------------------------------- P24 — com Jesus, não tem hora errada
const c24 = (a: number) => { const s = salta(a, P.com - 0.05, 0.45, 1.3), v = suave(a, P.hora2 - 0.3, P.hora2 + 0.15); return <V>
  <Sala33 janela={null} /><Luz x={760} y={600} rx={640} ry={520} />
  <g transform="translate(1650 760) scale(0.85)"><PortaCasa /></g>
  <g filter="url(#t2)">
    <g transform="translate(450 1080) scale(2.2)">
      <path d="M-125 -112 L440 -112 L440 -84 L-125 -84 Z" fill="#b87c4c" {...J2} strokeWidth={2} />{[-100, 415].map((x) => <path key={x} d={`M${x - 12} -84 L${x + 12} -84 L${x + 8} 4 L${x - 8} 4 Z`} fill="#9a6238" {...J2} strokeWidth={2} />)}
      <clipPath id="p2bs"><rect x={-100} y={-900} width={200} height={794} /></clipPath>
      <g transform="translate(300 0)"><g clipPath="url(#p2bs)"><g transform="translate(0 28)"><Pessoa2 {...BIA} id="p2b24" expr={a > P.com + 0.5 ? "sorri" : "espanto"} vira={-0.5} incl={-5} maoE={[-34, -172]} maoD={[10, -172]} /></g></g><SaiaSentada cor={BIA.tunica!} /></g>
      <g transform={`translate(0 ${30 * (1 - Math.min(1, s))})`} opacity={Math.min(1, s * 2)}><JesusSenta38 id="p2j24" a={a} banco={false} expr="sorri" vira={0.5} incl={5} maoE={[-46, -130]} maoD={[92, -168]} /></g>
    </g>
    <Ov id="p2o24" a={a} k={1} x={1640} y={1100} s={1.7} expr={v > 0.5 ? "ri" : "firme"} vira={-0.4} olho={[-16, -8]} pulo={a > P.hora2 + 0.2 ? 24 * abs(s_((a - P.hora2) * 7)) : 0} maoE={[-104, -190]} maoD={[50, -200]} />
  </g>
  <g transform="translate(1650 450) scale(0.85)"><PlaquinhaPorta a={a} vira={v} /></g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 850, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 800, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.07, 960, 540, 960, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05), cena: c4 },
  { de: C.p5, cam: push(1.02, 1.02, 940, 540, 990, 540), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1000, 520), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: c7 },
  { de: C.p8, cam: push(1.03, 1.03, 960, 580, 960, 520), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 560, 1080, 620), tremor: (a) => tremor(a, [P.abri + 0.02], 9, 0.35), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c11 },
  { de: C.p12, cam: push(1.05, 1.0, 960, 500, 960, 540), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 1040, 600), tremor: (a) => tremor(a, [BATE + 0.02], 12, 0.35), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 850, 600), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.08, 960, 540, 960, 500), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 1050, 520), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04, 960, 540, 960, 480), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.04, 960, 540, 1080, 560), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04, 960, 540, 1100, 500), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.05, 960, 540, 850, 560), cena: c24 },
];
export const APOIO_2: Ap[] = [
  { t: P.nem - 0.02, txt: "NEM NA *PORTA*", ate: C.p5 - 0.05 },
  { t: P.ning + 0.1, txt: "NINGUÉM ABRIA *CAMINHO*", ate: C.p8 - 0.05 },
  { t: P.frente - 0.1, txt: "BEM NA *FRENTE* DELE", ate: C.p14 - 0.05 },
  { t: P.parou - 0.1, txt: "ELE *PAROU*", ate: C.p16 - 0.05 },
  { t: P.saiu, txt: "SAIU PELA *PORTA*", ate: C.p22 - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: INI.i1 + 0.25, sfx: "tum", forca: 0.3 }, { t: C.p3 + 0.1, sfx: "pop", forca: 0.3 }, { t: C.p5, sfx: "whoosh", forca: 0.3 }, { t: C.p9 + 0.05, sfx: "tum", forca: 0.4 }, { t: P.abri, sfx: "baque", forca: 0.45 },
  { t: P.barro + 0.1, sfx: "tum", forca: 0.45 }, { t: C.p13, sfx: "whoosh", forca: 0.35 }, { t: BATE, sfx: "baque", forca: 0.6 }, { t: P.agora - 0.05, sfx: "carimbo", forca: 0.35 }, { t: C.p15, sfx: "coral_brilho", forca: 0.4 },
  { t: P.filho - 0.02, sfx: "pop", forca: 0.35 }, { t: P.lev, sfx: "coral_brilho", forca: 0.4 }, { t: C.p19, sfx: "whoosh", forca: 0.25 }, { t: C.p20, sfx: "pop", forca: 0.4 }, { t: C.p22 + 0.2, sfx: "pop", forca: 0.25 }, { t: P.com, sfx: "coral_brilho", forca: 0.35 }, { t: P.hora2, sfx: "carimbo", forca: 0.35 },
];
