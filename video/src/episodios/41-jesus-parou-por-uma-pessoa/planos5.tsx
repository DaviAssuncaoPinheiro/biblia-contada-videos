// Ep. 41 — PARTE 5 (I3–I3g): Malco, o homem que foi lá pra prender ele. Jardim claro, de dia; no "Parem" todo mundo congela.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ANDRE34, Balao, Campo27, FundoRaios, GUARDAS41, HOMENS38, J27, JESUS2, JUDAS30, MALCO41, Oliveiras41, PEDRO34, Placa, Rafa } from "./kit41";
import { Corda5, Cruzes5, EspadaMao5, Espelho5, Estrelas5, Fininha5, Giz5, Moeda5, Palma5, Pernas5, PorreteMao5, Punho5, Rolo5, Saco5 } from "./elenco5";

const s_ = Math.sin, abs = Math.abs;
const M = {
  foi: w("I3", "foi"), judas: T.I3b, chegou: w("I3b", "Chegou"), espada: w("I3b", "com"), nem: w("I3b", "E", 2),
  pedro: T.I3c, puxou: w("I3c", "puxou"), cortou: w("I3c", "cortou"), deles: w("I3c", "deles."), nome: w("I3c", "O"), malco: w("I3c", "Malco."),
  pensa: T.I3d, preso: w("I3d", "Jesus"), sabendo: w("I3d", "Sabendo"), falou: w("I3d", "falou:"),
  parem: w("J3", "Parem."), chega: w("J3", "Já"),
  meio: T.I3e, ele: w("I3e", "ele"), orelha: w("I3e", "orelha"), curou: w("I3e", "curou."),
  foiU: T.I3f, antes: w("I3f", "antes"), outro: w("I3f", "E"),
  longe: T.I3g, lembra: w("I3g", "lembra"), veio: w("I3g", "Ele"), parou: w("I3g", "E"),
};
const C = {
  p2: D(M.foi - 0.08), p3: D(M.judas - 0.08), p4: D(M.chegou - 0.08), p5: D(M.espada - 0.08), p6: D(M.nem - 0.08), p7: D(M.pedro - 0.08),
  p8: D(M.cortou - 0.08), p9: D(M.nome - 0.08), p10: D(M.pensa - 0.08), p11: D(M.preso - 0.08), p12: D(M.sabendo - 0.08), p13: D(M.parem - 0.08),
  p14: D(M.meio - 0.08), p15: D(M.ele - 0.08), p16: D(M.foiU - 0.08), p17: D(M.antes - 0.8), p18: D(M.outro - 0.08), p19: D(M.longe - 0.08),
  p20: D(M.lembra - 0.08), p21: D(M.veio - 0.08), p22: D(M.parou - 0.08),
};
const Luz = ({ x, y, rx = 700, ry = 560, o = 0.7 }: { x: number; y: number; rx?: number; ry?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6cf" opacity={o} filter="url(#bri2)" />;

// ------------------------------------------------ 1: sandálias marchando, porretes passando
const cena1 = (a: number) => { const t = a - INI.i3; return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#d6ebe6" /><path d="M-400 330 Q500 210 1200 320 T2400 270 L2400 1500 L-400 1500 Z" fill="#c9d99a" {...J27} /><path d="M-400 640 Q800 600 2400 650 L2400 1500 L-400 1500 Z" fill="#ecd3a0" {...J27} strokeWidth={6} />
  <g filter="url(#t2)">{[["#7a6a52", 1680, 0.0], ["#c98a5a", 1190, 2.1], ["#a9543c", 700, 4.0]].map(([c, x, f], i) => <g key={i} transform={`translate(${(x as number) - 230 * t} ${960 + (i % 2) * 60}) scale(1.15)`}><Pernas5 a={a} fase={f as number} cor={c as string} />
    <g transform={`translate(130 ${-360 + 16 * s_(a * 9 + i)}) rotate(${14 + 6 * s_(a * 9 + i)})`}><path d="M-60 -330 L-24 -10 L20 -14 L10 -330 Z" fill={c as string} {...J27} strokeWidth={6} /><g transform="rotate(180)"><PorreteMao5 s={1.5} /></g><path d="M-30 -62 L-26 -16 L18 -20 L14 -64 Z" fill="#ecbd96" {...J27} strokeWidth={6} /><path d="M-42 -90 L18 -96 L22 -60 L-36 -54 Z" fill="#fbeed4" {...J27} strokeWidth={6} /></g></g>)}
    {[[380, 1000], [900, 1040], [1500, 990]].map(([x, y], i) => <path key={i} transform={`translate(${x - 60 * t} ${y}) scale(${0.5 + ((a * 2 + i * 0.4) % 1)})`} d="M-60 10 q-10 -40 30 -34 q20 -30 50 -4 q40 -6 36 38 Z" fill="#f6e6bd" {...J27} strokeWidth={3} opacity={1 - ((a * 2 + i * 0.4) % 1)} />)}
    <Ov id="p51o" a={a} k={1} x={250} y={1060} s={1.7} expr="surpresa" vira={0.5} olho={[22, -14]} incl={6 + 3 * s_(a * 9)} maoE={[-34, -130]} maoD={[34, -130]} pulo={14 * abs(s_(a * 9))} />
  </g>
</V>; };
// ------------------------------------------------ 2: o homem que foi lá pra prender ele (médio), ovelha barrando o caminho
const cena2 = (a: number) => { const anda = suave(a, C.p2, C.p3), bob = 12 * abs(s_(a * 8)); return <V>
  <Oliveiras41 a={a} /><Luz x={1100} y={520} />
  <g filter="url(#t2)"><Ps id="p52m" a={a} k={2} x={1400 - 150 * anda} y={1420 - bob} s={2.85} {...MALCO41} expr="firme" vira={-0.45} olho={[-18, 0]} maoE={[-118, -176]} maoD={[62, -130]} objE={<Rolo5 s={1.05} />} />
    <Ov id="p52o" a={a} k={1} x={470} y={1150} s={2.2} expr="firme" vira={0.45} olho={[20, -18]} incl={-3 + 2 * s_(a * 5)} maoE={[-118, -176]} maoD={[118, -176]} /></g>
</V>; };
// ------------------------------------------------ 3: Judas já tinha combinado tudo (contando moedas)
const cena3 = (a: number) => { const p = (a * 2.2) % 1, mx = lerp(60, -22, p), my = -214 - 44 * s_(p * Math.PI); return <V>
  <Oliveiras41 a={a} /><Luz x={720} y={560} />
  <g filter="url(#t2)"><Ps id="p53g" a={a + 1} k={3} x={1640} y={1180} s={2.1} {...GUARDAS41[1]} expr="calmo" vira={-0.5} olho={[-18, 4]} />
    <Ps id="p53j" a={a} k={2} x={900} y={1520} s={3.15} {...JUDAS30} expr={a > w("I3b", "tudo.") ? "firme" : "fala"} vira={0.15} olho={[8, 12]} maoE={[-52, -176]} maoD={[70, -190]} objE={<Saco5 />} objD={<g><g transform="translate(6 -22)"><Moeda5 s={1.1} /></g><Punho5 /></g>} />
    <g transform={`translate(${900 + mx * 3.15} ${1520 + my * 3.15})`}><Moeda5 s={2} rot={p * 300} /></g>
    <Ov id="p53o" a={a} k={1} x={290} y={1190} s={2.1} expr="firme" vira={0.5} olho={[22, -10]} maoE={[-40, -118]} maoD={[50, -122]} incl={5} /></g>
</V>; };
// ------------------------------------------------ 4: um monte de gente armada; ovelha se esconde atrás de uma oliveira fininha
const cena4 = (a: number) => { const e = 1 - suave(a, C.p4 - 0.1, C.p4 + 1.5), G = [...GUARDAS41, HOMENS38[2], HOMENS38[4], HOMENS38[1], HOMENS38[3]];
  const P: [number, number, number][] = [[1010, 900, 1.35], [1300, 880, 1.35], [1590, 900, 1.35], [1850, 890, 1.35], [930, 1120, 1.85], [1330, 1150, 1.9], [1740, 1130, 1.85]];
  return <V>
    <Oliveiras41 a={a} />
    <g filter="url(#t2)">{P.map(([x, y, s], i) => { const p = G[i], esp = i % 3 !== 1; return <Ps key={i} id={`p54g${i}`} a={a + i * 0.7} k={3} x={x + 330 * e} y={y - (e > 0.02 ? 14 * abs(s_(a * 9 + i)) : 4 * abs(s_(a * 3 + i)))} s={s} {...p} expr={i % 2 ? "fala" : "firme"} vira={-0.45} olho={[-18, 0]} maoD={[92, -214]} maoE={[-60, -128]} objD={esp ? <EspadaMao5 rot={-8 + 8 * s_(a * 4 + i)} /> : <PorreteMao5 rot={8 * s_(a * 4 + i)} />} />; })}
      <Ov id="p54o" a={a} k={1} x={640} y={1090} s={1.9} expr="medo" vira={0.35} olho={[22, -6]} incl={-7 + 1.5 * s_(a * 22)} maoE={[-54, -112]} maoD={[30, -104]} />
      <g transform="translate(522 1140) scale(1.3 1.47)"><Fininha5 /></g>
      <g transform="translate(538 928) scale(1.4)"><Punho5 pele="#8a5631" /></g></g>
  </V>; };
// ------------------------------------------------ 5: espada e pedaço de pau (detalhe das armas) x a florzinha da ovelha
const Flor5 = () => <g><path d="M0 14 Q6 -30 0 -74" stroke="#5f7440" strokeWidth={8} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} rx={11} ry={18} cy={-90} transform={`rotate(${r} 0 -76)`} fill="#e58a7a" {...J27} strokeWidth={3} />)}<circle cy={-76} r={9} fill="#f6d365" {...J27} strokeWidth={3} /></g>;
const cena5 = (a: number) => { const e1 = salta(a, C.p5, 0.3, 1.4), e2 = salta(a, w("I3b", "pedaço") - 0.1, 0.3, 1.4); return <V>
  <FundoRaios a={a} cx={960} cy={420} /><Luz x={960} y={500} />
  <g filter="url(#t2)"><Ps id="p55e" a={a} k={2} x={400} y={1560} s={2.9} {...GUARDAS41[0]} expr="firme" vira={0.3} olho={[14, 4]} maoD={[112, lerp(-130, -236, e1)]} objD={<EspadaMao5 s={1.05} rot={6 + 3 * s_(a * 6)} />} />
    <Ps id="p55d" a={a} k={3} x={1540} y={1560} s={2.9} {...GUARDAS41[2]} expr="firme" vira={-0.3} olho={[-14, 4]} maoE={[-112, lerp(-130, -236, e2)]} objE={<PorreteMao5 s={1.05} rot={-8 - 3 * s_(a * 6)} />} />
    <Ov id="p55o" a={a} k={1} x={960} y={1180} s={1.9} expr={a > w("I3b", "pedaço") + 0.3 ? "feliz" : "surpresa"} vira={0.3 * s_(a * 4)} olho={[18 * s_(a * 4), -14]} maoE={[-46, -96]} maoD={[82, -170]} objD={<g><g transform="translate(0 -4)"><Flor5 /></g><circle r={13} fill="#8a5631" {...J27} strokeWidth={4} /></g>} /></g>
</V>; };
// ------------------------------------------------ 6: e Jesus nem correu
const cena6 = (a: number) => <V>
  <Oliveiras41 a={a} /><Luz x={1120} y={500} rx={520} ry={620} o={0.85} />
  <g filter="url(#t2)">{[[140, 0], [1830, 2]].map(([x, i]) => <Ps key={i} id={`p56g${i}`} a={a + i} k={3} x={x} y={960} s={1.45} {...GUARDAS41[i]} expr="firme" vira={i ? -0.5 : 0.5} maoD={[86, -210]} objD={<PorreteMao5 rot={6 * s_(a * 5 + i)} />} />)}
    <Ps id="p56j" a={a} k={2} x={1120} y={1200} s={2.75} {...JESUS2} expr="calmo" vira={-0.05} maoE={[-46, -112]} maoD={[46, -112]} />
    <Ov id="p56o" a={a} k={1} x={590} y={1120} s={1.85} expr="firme" vira={0.45} olho={[22, -20]} maoE={[-30, -112]} maoD={[30, -112]} incl={2 * s_(a * 3)} />
    {[0, 1, 2].map((i) => { const p = (a * 0.8 + i / 3) % 1; return <path key={i} transform={`translate(${1800 - 1700 * p} ${880 + i * 50}) rotate(${p * 500})`} d="M-22 0 Q0 -18 22 0 Q0 18 -22 0 Z" fill="#9ab274" {...J27} strokeWidth={3} />; })}</g>
</V>;
// ------------------------------------------------ 7: Pedro puxa a espada (de baixo pra cima)
const cena7 = (a: number) => { const k = salta(a, M.puxou - 0.05, 0.35, 1.3); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#c4e4ec" /><FundoRaios a={a} cx={1350} cy={260} /><path d="M-400 1000 Q900 880 2400 1010 L2400 1500 L-400 1500 Z" fill="#c9d99a" {...J27} />
  {[[90, 1, 0.9], [1850, -1, 1.1]].map(([x, l, s], i) => <g key={i} transform={`translate(${x} 1060) scale(${(l as number) * (s as number)} ${s}) rotate(8)`}><Fininha5 /></g>)}
  <g filter="url(#t2)"><Ps id="p57p" a={a} k={2} x={1130} y={1660} s={3.45} rot={-4} {...PEDRO34} expr={a > M.puxou ? "firme" : "espanto"} vira={0.25} olho={[10, -6]} maoE={[-84, -150]} maoD={[lerp(60, 112, k), lerp(-130, -262, k)]} objD={<EspadaMao5 s={1.05} rot={lerp(70, 14, k)} />} />
    <Ov id="p57o" a={a} k={1} x={610} y={1190} s={2} rot={-6 - 3 * s_(a * 14)} expr="medo" vira={0.45} olho={[18, -26]} maoE={[-70, -200]} maoD={[124, -84]} /></g>
</V>; };
// ------------------------------------------------ 8: cortou a orelha (só o risco branco, estrelinhas; a ovelha tampa olhos e orelhas)
const cena8 = (a: number) => { const h = M.cortou + 0.12, ai = a > h, sw = k01(a, M.cortou - 0.06, h), orelhas = a > M.deles - 0.25, mk = salta(a, h, 0.25, 1.4); return <V>
  <Oliveiras41 a={a} /><Luz x={1100} y={560} />
  <g filter="url(#t2)"><Ps id="p58p" a={a} k={2} x={380} y={1330} s={2.25} {...PEDRO34} expr={ai ? "espanto" : "firme"} vira={0.45} olho={[18, 0]} maoD={[lerp(60, 126, sw), lerp(-262, -160, sw)]} objD={<EspadaMao5 rot={lerp(-30, 100, sw)} />} />
    <Ps id="p58m" a={a} k={2} x={1150 + (ai ? 7 * s_(a * 40) * Math.exp(-(a - h) * 4) : 0)} y={1460} s={2.9} {...MALCO41} expr={ai ? "clama" : "firme"} vira={ai ? 0.05 : -0.45} incl={ai ? 6 : 0} maoE={[-60, -128]} maoD={[lerp(60, 64, mk), lerp(-128, -278, mk)]} />
    {a > M.cortou - 0.05 && a < h + 0.5 && <path d="M560 760 Q800 330 1040 520" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - sw} fill="none" stroke="#fff" strokeWidth={46} strokeLinecap="round" opacity={1 - k01(a, h + 0.15, h + 0.5)} />}
    {ai && <g transform="translate(1150 390)"><Estrelas5 a={a} rx={220} ry={50} s={1.15} /></g>}
    <Ov id="p58o" a={a} k={1} x={1660} y={1180} s={2.1} expr="medo" vira={-0.15} incl={3 * s_(a * 18)} maoE={orelhas ? [-86, -194] : [-32, -188]} maoD={orelhas ? [86, -194] : [32, -188]} /></g>
</V>; };
// ------------------------------------------------ 9: o nome dele era Malco
const Cartaz5 = ({ s }: { s: number }) => <g transform={`translate(0 -96) rotate(-3) scale(${s || 0.001})`}><path d="M-112 -46 L110 -50 L114 44 L-108 48 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={24} fontFamily={FONTE.titulo} fontSize={68} fill="#c8392b" textAnchor="middle">MALCO</text>{[-106, 108].map((x) => <circle key={x} cx={x} cy={4} r={15} fill="#8a5631" {...J27} strokeWidth={4} />)}</g>;
const cena9 = (a: number) => <V>
  <FundoRaios a={a} cx={1200} cy={560} /><Luz x={1220} y={540} />
  <g filter="url(#t2)"><Ps id="p59m" a={a} k={2} x={1270} y={1700} s={3.6} {...MALCO41} expr="chora" vira={-0.2} olho={[-12, 6]} incl={5 + 1.5 * s_(a * 3)} maoD={[66, -276]} />
    <g transform="translate(1270 400)"><Estrelas5 a={a} rx={270} ry={54} /></g>
    <Ov id="p59o" a={a} k={1} x={460} y={1130} s={2.35} expr="fala" vira={0.45} olho={[20, -8]} maoE={[-106, -92]} maoD={[108, -96]} objFrente={<Cartaz5 s={salta(a, M.malco - 0.15, 0.25)} />} /></g>
</V>;
// ------------------------------------------------ 10: pensa na hora (tudo desacelera, todo mundo grita sem som)
const Grito = ({ x, y, l, a }: { x: number; y: number; l: number; a: number }) => <g transform={`translate(${x} ${y}) scale(${l * (1 + 0.1 * s_(a * 6))} 1)`} stroke="#3b2416" strokeWidth={8} fill="none" strokeLinecap="round"><path d="M0 -34 L44 -56 M10 0 L62 -2 M0 34 L44 54" /></g>;
const cena10 = (a: number) => { const t = a - C.p10, l = C.p10 + 0.5 * (1 - Math.exp(-2.4 * t)); return <V>
  <Oliveiras41 a={l} /><Luz x={960} y={520} rx={380} ry={600} o={0.9} />
  <g filter="url(#t2)">{[[190, 1000, 1.75, GUARDAS41[0]], [450, 930, 1.6, HOMENS38[1]], [1480, 930, 1.6, HOMENS38[2]], [1730, 1010, 1.75, GUARDAS41[2]]].map(([x, y, s, p], i) => <Ps key={i} id={`p510g${i}`} a={l + i} k={3} x={x as number} y={(y as number) - 16 * abs(s_(l * 9 + i))} s={s as number} {...(p as typeof MALCO41)} expr="clama" vira={i < 2 ? 0.45 : -0.45} maoE={[-96, -250 + (i % 2) * 60]} maoD={[96, -190 - (i % 2) * 60]} />)}
    <Grito x={1320} y={400} l={-1} a={l} /><Grito x={600} y={400} l={1} a={l} />
    <Ps id="p510j" a={a} k={2} x={960} y={1180} s={2.5} {...JESUS2} expr="calmo" vira={0} maoE={[-46, -112]} maoD={[46, -112]} />
    <Ov id="p510o" a={l} k={1} x={640} y={1110} s={1.55} expr="medo" vira={0.3} olho={[14, -16]} maoE={[-86, -194]} maoD={[86, -194]} /></g>
</V>; };
// ------------------------------------------------ 11: Jesus sendo preso (mãos, corda; a ovelha puxa do outro lado)
const cena11 = (a: number) => { const k = suave(a, C.p11, C.p11 + 0.9), puxa = 14 * s_(a * 11);
  const gx = 1340 - 128 * 2.9, gy = 1420 - 168 * 2.9, ox = 1630 + puxa - 108 * 1.75, oy = 1140 - 120 * 1.75; return <V>
  <Oliveiras41 a={a} /><Luz x={620} y={520} rx={480} ry={560} />
  <g filter="url(#t2)"><Ps id="p511j" a={a} k={2} x={600} y={1430} s={3.05} {...JESUS2} expr="calmo" vira={0.3} olho={[10, 12]} maoE={[24, -148]} maoD={[92, -158]} />
    <Ps id="p511g" a={a} k={3} x={1340} y={1420} s={2.9} {...GUARDAS41[1]} expr="firme" vira={-0.45} olho={[-18, 6]} maoE={[-128, -168]} maoD={[60, -128]} />
    <Corda5 w={18} d={`M${ox} ${oy} Q${(gx + ox) / 2} ${lerp(1060, 920, k) - puxa} ${gx} ${gy} C${gx - 40} ${gy + 190} ${lerp(940, 860, k)} ${gy + 200} ${lerp(930, 850, k)} ${gy + 20}`} />
    <g transform={`translate(${gx} ${gy}) scale(2.3)`}><Punho5 /></g>
    <Ov id="p511o" a={a} k={1} x={1630 + puxa} y={1140} s={1.75} rot={9} expr="firme" vira={-0.45} olho={[-20, -10]} maoE={[-108, -120]} maoD={[-20, -110]} />
    <g transform={`translate(${ox} ${oy}) scale(1.6)`}><Punho5 pele="#8a5631" /></g></g>
</V>; };
// ------------------------------------------------ 12: sabendo que ia morrer; e ele levanta a mão
const cena12 = (a: number) => { const k = suave(a, M.falou - 0.1, M.falou + 0.7); return <V>
  <Oliveiras41 a={a} /><Luz x={1150} y={480} rx={640} ry={640} o={0.85} />
  <g filter="url(#t2)"><Ps id="p512j" a={a} k={2} x={1130} y={1800} s={4.15} {...JESUS2} expr={a > M.falou ? "fala" : "calmo"} vira={lerp(-0.3, 0.05, k)} olho={[lerp(-10, 0, k), lerp(12, 0, k)]} incl={lerp(-3, 0, k)} maoD={[lerp(70, 118, k), lerp(-120, -236, k)]} objD={k > 0.3 ? <Palma5 s={1.05} /> : undefined} />
    <Ov id="p512o" a={a} k={1} x={370} y={1140} s={2.15} expr="chora" lagrima={k01(a, M.sabendo, M.sabendo + 1.2)} vira={0.45} olho={[22, -20]} maoE={[-22, -112]} maoD={[22, -112]} incl={6} /></g>
</V>; };

// ------------------------------------------------ o mundo CONGELADO (mesmo `a` sempre)
const FZ = 0.8;
const Veu = ({ o = 0.42 }: { o?: number }) => <rect x={-400} y={-400} width={2800} height={1900} fill="#fffdf4" opacity={o} />;
const SoltaNoAr = ({ x, y, rot, s = 1.5 }: { x: number; y: number; rot: number; s?: number }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><g stroke="#3b2416" strokeWidth={4} strokeLinecap="round" opacity={0.45}><path d="M-30 50 L-30 100 M0 56 L0 126 M30 50 L30 100" /></g><path d="M-13 -20 L-15 -160 L0 -196 L15 -160 L13 -20 Z" fill="#dfe6ea" {...J27} /><path d="M-36 -22 L36 -22 L36 -6 L-36 -6 Z" fill="#e0b04a" {...J27} /><path d="M-9 -6 L9 -6 L9 34 L-9 34 Z" fill="#8a5631" {...J27} /></g>;
// ------------------------------------------------ 13: PAREM
const cena13 = (a: number) => { const h = M.parem, k = salta(a, C.p13, 0.18, 1.5); return <V>
  <Oliveiras41 a={FZ} />
  <g filter="url(#t2)">{[[170, 1070, 1.8, GUARDAS41[0], true], [430, 930, 1.55, HOMENS38[1], false], [1320, 930, 1.55, HOMENS38[4], false], [1770, 1100, 1.85, GUARDAS41[2], false]].map(([x, y, s, p, esp], i) => <Ps key={i} id={`p513g${i}`} a={FZ} k={3} x={x as number} y={y as number} s={s as number} rot={[5, -4, 4, -6][i]} {...(p as typeof MALCO41)} expr={i % 2 ? "espanto" : "clama"} vira={i < 2 ? 0.45 : -0.45} maoE={i < 2 ? [-80, -150] : [-108, -262]} maoD={i < 2 ? [108, -262] : [80, -150]} {...(i < 2 ? { objD: esp ? <EspadaMao5 rot={18} /> : <PorreteMao5 rot={14} /> } : { objE: esp ? <EspadaMao5 rot={-18} /> : <PorreteMao5 rot={-14} /> })} />)}
    <Ps id="p513m" a={FZ} x={1560} y={1210} s={2} {...MALCO41} expr="chora" vira={-0.45} maoD={[66, -278]} />
    </g>
  <SoltaNoAr x={1200} y={720} rot={128} />
  <Veu o={0.34} />
  <g filter="url(#t2)"><Ov id="p513o" a={FZ} x={430} y={1140} s={1.6} pulo={70} rot={-10} expr="surpresa" vira={0.45} olho={[20, -10]} maoE={[-108, -196]} maoD={[96, -200]} /><Ps id="p513j" a={a} k={2} x={790} y={1210} s={2.6} {...JESUS2} expr="fala" vira={0.2} olho={[8, 0]} maoE={[-46, -112]} maoD={[118, lerp(-220, -252, k)]} objD={<Palma5 s={1.15} />} /></g>
  {a >= h && <Impacto a={a} de={h} x={1100} y={540} r={130} n={12} />}
  <Balao x={1450} y={240} w={520} h={230} txt={["PAREM!"]} tam={130} ponta={[900, 440]} s={salta(a, h - 0.03, 0.22)} />
</V>; };
// ------------------------------------------------ 14: no silêncio, ele anda entre os congelados até Malco
const cena14 = (a: number) => { const k = suave(a, C.p14, C.p15 + 0.2), x = 420 + 600 * k, bob = k < 0.98 ? 14 * abs(s_(a * 6)) : 0; return <V>
  <Oliveiras41 a={FZ} />
  <g filter="url(#t2)">{[[250, 880, 1.45, HOMENS38[3]], [620, 850, 1.3, GUARDAS41[1]], [1000, 870, 1.35, HOMENS38[0]], [1290, 850, 1.3, GUARDAS41[0]]].map(([X, y, s, p], i) => <Ps key={i} id={`p514g${i}`} a={FZ} x={X as number} y={y as number} s={s as number} rot={[-5, 4, -3, 6][i]} {...(p as typeof MALCO41)} expr={i % 2 ? "clama" : "espanto"} vira={i < 2 ? 0.4 : -0.4} maoD={[104, -258]} maoE={[-92, -200]} objD={i % 2 ? <EspadaMao5 rot={24} /> : <PorreteMao5 rot={20} />} />)}
    <Ps id="p514m" a={FZ} x={1620} y={1340} s={2.7} {...MALCO41} expr="chora" vira={-0.45} olho={[-18, 0]} incl={4} maoD={[66, -278]} /></g>
  <Veu />
  <SoltaNoAr x={470} y={520} rot={-112} s={1.3} />
  <g filter="url(#t2)"><Ps id="p514j" a={a} k={2} x={x} y={1340 - bob} s={2.75} {...JESUS2} expr="calmo" vira={0.45} olho={[20, 0]} maoE={[-52, -116]} maoD={[68, -124]} />
    <Ov id="p514o" a={a} k={1} x={x - 320} y={1050} s={1.5} passo={k < 0.98 ? s_(a * 12) : 0} expr="surpresa" vira={-0.2} olho={[-14, -28]} maoE={[-112, -206]} maoD={[50, -96]} /></g>
</V>; };
// ------------------------------------------------ 15: encostou na orelha de Malco. E curou
const cena15 = (a: number) => { const k = suave(a, C.p15, M.orelha + 0.15), h = M.curou, cur = a >= h; return <V>
  <Oliveiras41 a={FZ} />
  <g filter="url(#t2)">{[[110, 900, 1.3, GUARDAS41[2]], [1000, 830, 1.15, HOMENS38[2]], [1810, 900, 1.3, GUARDAS41[0]]].map(([X, y, s, p], i) => <Ps key={i} id={`p515g${i}`} a={FZ} x={X as number} y={y as number} s={s as number} {...(p as typeof MALCO41)} expr="espanto" maoD={[96, -250]} objD={<PorreteMao5 rot={16} />} />)}</g>
  <Veu o={0.5} />
  {cur && <g><ellipse cx={1080} cy={590} rx={520 * salta(a, h, 0.5, 1.2)} ry={480 * salta(a, h, 0.5, 1.2)} fill="#ffe78a" opacity={0.9} filter="url(#bri2)" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`translate(1030 590) rotate(${i * 30 + a * 14})`} d="M0 -250 L22 -440 L-22 -440 Z" fill="#fff3b0" opacity={0.75 * k01(a, h, h + 0.25)} />)}</g>}
  <g filter="url(#t2)"><Ps id="p515m" a={a} k={2} x={1190} y={1470} s={2.9} {...MALCO41} expr={cur ? "olhos-fechados" : "chora"} vira={-0.3} olho={[-16, 0]} incl={cur ? 0 : 4} maoD={[60, -128]} />
    <Ps id="p515j" a={a} k={2} x={640} y={1412} s={2.9} {...JESUS2} expr="sorri" vira={0.45} olho={[18, 0]} maoE={[-52, -112]} maoD={[lerp(68, 124, k), lerp(-140, -268, k)]} />
    <Ov id="p515o" a={a} k={1} x={1690} y={1150} s={1.85} expr={cur ? "feliz" : "reza"} vira={-0.45} olho={[-22, -12]} maoE={cur ? [-104, -200] : [-18, -116]} maoD={cur ? [100, -200] : [18, -116]} pulo={cur ? 20 * abs(s_((a - h) * 9)) : 0} /></g>
  {cur && <Impacto a={a} de={h} x={1030} y={590} r={110} n={10} />}
</V>; };
// ------------------------------------------------ 16: ele apalpa a orelha; a ovelha mostra o espelhinho
const Reflexo5 = () => <g><Ps id="p516r" a={FZ} x={0} y={214} s={0.72} {...MALCO41} expr="espanto" /></g>;
const cena16 = (a: number) => { const t = a - C.p16, toca = 7 * s_(a * 13); return <V>
  <Oliveiras41 a={a} /><Luz x={1000} y={560} />
  <g filter="url(#t2)"><Ps id="p516j" a={a} k={2} x={310} y={1360} s={2.35} {...JESUS2} expr="sorri" vira={0.45} olho={[18, 0]} maoE={[-52, -112]} maoD={[52, -112]} />
    <Ps id="p516m" a={a} k={2} x={990} y={1540} s={3.15} {...MALCO41} expr="espanto" vira={lerp(0.35, -0.45, suave(a, C.p16 + 0.45, C.p16 + 0.85))} olho={[t > 0.6 ? -18 : 14, 0]} maoE={[-60, -128]} maoD={[64, -274 + toca]} />
    <Ov id="p516o" a={a} k={1} x={1660} y={1170} s={2.1} expr="feliz" vira={-0.45} olho={[-22, -12]} maoE={[-122, -176]} maoD={[46, -92]} objE={<g><Espelho5 id="p516" rot={-8 + 3 * s_(a * 4)}><Reflexo5 /></Espelho5><circle r={14} fill="#8a5631" {...J27} strokeWidth={4} /></g>} /></g>
</V>; };
// ------------------------------------------------ 17: a última cura antes da cruz (Pedro abaixa a espada; caminho até o morro)
const cena17 = (a: number) => { const k = suave(a, C.p17, C.p17 + 0.8), c = suave(a, C.p17 + 0.2, w("I3f", "cruz.") + 0.3); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#cdeaf0" /><circle cx={1720} cy={390} r={70} fill="#f6d365" {...J27} /><Luz x={1350} y={500} rx={520} ry={380} />
  <g transform="translate(1340 730)"><Cruzes5 /></g>
  <path d="M-400 690 Q800 640 2400 700 L2400 1500 L-400 1500 Z" fill="#c9e59a" {...J27} />
  <path d="M520 1180 Q900 1000 1150 900 Q1420 780 1340 690 L1390 690 Q1540 800 1330 940 Q1080 1080 960 1220 Z" fill="#ecd3a0" {...J27} />
  <path d="M760 1110 Q920 990 1160 910 Q1440 780 1366 700" fill="none" stroke="#c8392b" strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 2`} />
  <g filter="url(#t2)"><Ps id="p517p" a={a} k={2} x={360} y={1200} s={2.55} {...PEDRO34} expr="triste" vira={0.2} olho={[6, 16]} incl={7 * k} maoE={[-46, -112]} maoD={[lerp(110, 86, k), lerp(-236, -108, k)]} objD={<EspadaMao5 s={0.95} rot={lerp(20, 128, k)} />} />
    <Ov id="p517o" a={a} k={1} x={1650} y={1110} s={1.8} expr="triste" vira={-0.45} olho={[-20, -10]} maoE={[-124, -170]} maoD={[34, -112]} /></g>
  <Placa x={1370} y={165} w={820} rot={-2} linhas={[["A ÚLTIMA CURA", 90], ["*ANTES DA CRUZ*", 90]]} s={salta(a, C.p17 + 0.1, 0.25)} />
</V>; };
// ------------------------------------------------ 18: alguém do outro lado (lista amigos x inimigos)
const Retrato = ({ id, x, y, s, p, e, fundo }: { id: string; x: number; y: number; s: number; p: typeof MALCO41; e: "sorri" | "triste" | "firme" | "calmo"; fundo: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-120} y={-130} width={240} height={260} rx={16} fill={fundo} {...J27} strokeWidth={6} /><clipPath id={`rt5${id}`}><rect x={-117} y={-127} width={234} height={254} rx={14} /></clipPath><g clipPath={`url(#rt5${id})`}><Ps id={`rt5p${id}`} a={FZ} x={0} y={388} s={1.3} {...p} expr={e} /></g></g>;
const cena18 = (a: number) => { const k = suave(a, C.p18 + 0.35, w("I3f", "outro") + 0.2); return <V>
  <Campo27 id="p518" />
  <g filter="url(#t2)"><path d="M180 230 L1300 222 L1308 900 L174 908 Z" fill="#b9793f" {...J27} strokeWidth={8} /><path d="M208 258 L1272 250 L1280 872 L204 880 Z" fill="#fbf1d6" {...J27} strokeWidth={5} /><path d="M740 260 L740 872" {...J27} strokeWidth={8} />
    <text x={474} y={350} fontFamily={FONTE.titulo} fontSize={86} fill="#3b2416" textAnchor="middle">AMIGOS</text><text x={1010} y={350} fontFamily={FONTE.titulo} fontSize={86} fill="#c8392b" textAnchor="middle">INIMIGOS</text>
    <Retrato id="a" x={350} y={530} s={0.9} p={PEDRO34} e="sorri" fundo="#cfe6ee" /><Retrato id="b" x={595} y={530} s={0.9} p={ANDRE34} e="sorri" fundo="#cfe3b4" />
    <g transform={`translate(1040 595) rotate(${3 * s_(a * 4) * k}) scale(${1 + 0.07 * k})`}><Retrato id="m" x={0} y={0} s={1.4} p={MALCO41} e={k > 0.85 ? "sorri" : "triste"} fundo="#f3cfc0" /></g>
    <text x={1040} y={838} fontFamily={FONTE.titulo} fontSize={60} fill="#3b2416" textAnchor="middle">MALCO</text>
    <Ps id="p518j" a={a} k={2} x={1560} y={1300} s={2.65} {...JESUS2} expr="sorri" vira={-0.45} olho={[-18, 0]} maoE={[lerp(-64, -130, k), lerp(-130, -240, k)]} maoD={[50, -112]} />
    <Ov id="p518o" a={a} k={1} x={330} y={1180} s={1.55} expr="surpresa" vira={0.45} olho={[22, -16]} maoE={[-46, -104]} maoD={[110, -196]} /></g>
</V>; };
// ------------------------------------------------ 19: longe demais (hoje: Rafa atrás da linha riscada)
const Linha5 = ({ y, de = -100 }: { y: number; de?: number }) => <g><path d={`M${de} ${y + 4} Q${(de + 2100) / 2} ${y - 14} 2100 ${y}`} fill="none" stroke="#3b2416" strokeWidth={34} strokeLinecap="round" /><path d={`M${de} ${y + 4} Q${(de + 2100) / 2} ${y - 14} 2100 ${y}`} fill="none" stroke="#fffaf0" strokeWidth={20} strokeLinecap="round" /></g>;
const cena19 = (a: number) => { const g = suave(a, M.longe + 0.3, w("I3g", "longe") + 0.3); return <V>
  <Campo27 id="p519" />
  <g filter="url(#t2)"><Rafa id="p519r" a={a} x={1330} y={850} s={1.8} expr="triste" vira={-0.3} olho={[-10, 12]} incl={-4} maoE={[-30, -130]} maoD={[30, -130]} />
    <Linha5 y={900} />
    <g transform={`translate(1100 1010) rotate(-1) scale(${salta(a, w("I3g", "longe") - 0.1, 0.25) || 0.001})`}><Giz5 x={0} y={0} t="LONGE DEMAIS" tam={118} /></g>
    <Ov id="p519o" a={a} k={1} x={390} y={1130} s={2.2} expr="triste" vira={0.45} olho={[22, -14]} maoE={[-46, -104]} maoD={[lerp(60, 108, g), lerp(-100, -170, g)]} objD={<g transform="rotate(35)"><rect x={-9} y={-44} width={18} height={56} rx={6} fill="#fffaf0" {...J27} strokeWidth={4} /><circle r={12} fill="#8a5631" {...J27} strokeWidth={4} /></g>} /></g>
</V>; };
// ------------------------------------------------ 20: lembra do Malco
const cena20 = (a: number) => { const e = salta(a, M.lembra + 0.1, 0.35, 1.3); return <V>
  <Campo27 id="p520" /><Luz x={1280} y={450} />
  <g transform={`translate(1270 500) scale(${e || 0.001})`} filter="url(#t2)"><circle cx={-420} cy={230} r={26} fill="#fffdf6" {...J27} /><circle cx={-350} cy={180} r={44} fill="#fffdf6" {...J27} /><ellipse rx={330} ry={300} fill="#fffdf6" {...J27} strokeWidth={7} /><clipPath id="p520c"><ellipse rx={300} ry={272} /></clipPath><g clipPath="url(#p520c)"><rect x={-300} y={-280} width={600} height={560} fill="#d6ebe6" /><Ps id="p520m" a={a} k={3} x={0} y={640} s={2.1} {...MALCO41} expr="sorri" maoD={[62, -270]} /></g></g>
  <g filter="url(#t2)"><Rafa id="p520r" a={a} x={500} y={1520} s={3.05} expr={a > M.lembra + 0.7 ? "sorri" : "calmo"} vira={0.35} olho={[18, -10]} incl={4} maoE={[-46, -112]} maoD={[46, -112]} />
    <Ov id="p520o" a={a} k={1} x={1720} y={1170} s={1.75} expr="fala" vira={-0.45} olho={[-20, -22]} maoE={[-110, -200]} maoD={[46, -100]} /></g>
</V>; };
// ------------------------------------------------ 21: ele veio pra prender Jesus (cara a cara)
const cena21 = (a: number) => { const k = suave(a, C.p21, C.p22); return <V>
  <Oliveiras41 a={a} /><Luz x={1420} y={520} />
  <g filter="url(#t2)"><Ps id="p521m" a={a} k={2} x={430 + 130 * k} y={1450 - 10 * abs(s_(a * 7)) * (1 - k)} s={2.9} {...MALCO41} expr="firme" vira={0.45} olho={[18, 0]} maoD={[108, -186]} maoE={[-46, -112]} objD={<Rolo5 />} />
    <Ps id="p521j" a={a} k={2} x={1440} y={1450} s={2.9} {...JESUS2} expr="calmo" vira={-0.45} olho={[-18, 0]} maoE={[-46, -112]} maoD={[46, -112]} />
    <Ov id="p521o" a={a} k={1} x={1065} y={1130} s={1.45} expr="surpresa" vira={-0.4 * Math.cos(a * 3.2)} olho={[-22 * Math.cos(a * 3.2), -18]} maoE={[-86, -150]} maoD={[86, -150]} /></g>
</V>; };
// ------------------------------------------------ 22: e Jesus parou por ele (cruza a linha; a ovelha apaga com o pé)
const cena22 = (a: number) => { const k = suave(a, C.p22 - 0.1, C.p22 + 0.9), ap = suave(a, C.p22 + 0.15, T.I4 - 0.1), chega = k > 0.9, ox = 250 + 420 * ap; return <V>
  <Campo27 id="p522" /><Luz x={1100} y={500} rx={640} ry={520} o={0.85} />
  <Linha5 y={975} de={ox + 40} />
  <g filter="url(#t2)"><Rafa id="p522r" a={a} x={1350} y={1100} s={2.5} expr={chega ? "sorri" : "espanto"} vira={-0.45} olho={[-18, 0]} maoE={[-46, -112]} maoD={[46, -112]} />
    <Ps id="p522j" a={a} k={2} x={lerp(720, 920, k)} y={lerp(1330, 1120, k) - (k < 0.98 ? 14 * abs(s_(a * 9)) : 0)} s={lerp(2.85, 2.55, k)} {...JESUS2} expr="sorri" vira={0.45} olho={[18, 0]} maoE={[-46, -112]} maoD={[lerp(60, 128, k), lerp(-130, -214, k)]} />
    <Ov id="p522o" a={a} k={1} x={ox} y={1010} s={1.6} passo={s_(a * 14)} rot={-5} expr="ri" vira={0.3} maoE={[-96, -150]} maoD={[86, -96]} /></g>
  {[0, 1, 2].map((i) => { const p = (a * 2.4 + i / 3) % 1; return <circle key={i} cx={ox + 70 - 110 * p} cy={985 - 60 * p} r={10 + 20 * p} fill="#fffaf0" opacity={1 - p} stroke="#3b2416" strokeWidth={2.5} />; })}
</V>; };

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 900, 580), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 900, 600), cena: cena3 },
  { de: C.p4, cam: push(1.04, 1.0), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.07, 960, 540, 1080, 500), cena: cena6 },
  { de: C.p7, cam: push(1.06, 1.0, 960, 600, 960, 540), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1050, 560), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.08, 960, 540, 960, 520), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 930, 640), cena: cena11 },
  { de: C.p12, cam: push(1.0, 1.04, 960, 540, 1050, 540), cena: cena12 },
  { de: C.p13, cam: push(1.0, 1.02), tremor: (a) => tremor(a, [M.parem], 14, 0.4), cena: cena13 },
  { de: C.p14, cam: push(1.0, 1.05, 900, 540, 1060, 560), cena: cena14 },
  { de: C.p15, cam: push(1.0, 1.07, 960, 540, 1020, 570), tremor: (a) => tremor(a, [M.curou], 7, 0.3), cena: cena15 },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: cena16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: cena17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 960, 540), cena: cena18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: cena19 },
  { de: C.p20, cam: push(1.0, 1.04), cena: cena20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: cena21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: cena22 },
];
export const APOIO_5: Ap[] = [
  { t: M.chegou + 0.1, txt: "UM MONTE DE GENTE *ARMADA*", ate: C.p5 - 0.05 },
  { t: M.nem + 0.1, txt: "E NEM *CORREU*", ate: C.p7 - 0.05 },
  { t: M.sabendo + 0.05, txt: "SABENDO QUE IA *MORRER*", ate: C.p13 - 0.05 },
  { t: M.meio + 0.1, txt: "NA PRÓPRIA *PRISÃO*", ate: C.p15 - 0.05 },
  { t: M.parou + 0.1, txt: "ELE PAROU *POR ELE*", ate: T.I4 - 0.15 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.1, sfx: "multidao", forca: 0.3 }, { t: C.p2, sfx: "whoosh", forca: 0.3 }, { t: w("I3b", "combinado"), sfx: "tilintar", forca: 0.4 }, { t: C.p4, sfx: "multidao", forca: 0.35 },
  { t: C.p5, sfx: "whoosh", forca: 0.3 }, { t: M.puxou, sfx: "luz_passa", forca: 0.35 }, { t: M.cortou, sfx: "whoosh", forca: 0.5 }, { t: M.cortou + 0.14, sfx: "boing", forca: 0.4 },
  { t: M.malco - 0.12, sfx: "carimbo", forca: 0.4 }, { t: C.p10, sfx: "vento", forca: 0.3 }, { t: C.p11, sfx: "pano", forca: 0.3 }, { t: M.sabendo, sfx: "coracao", forca: 0.4 },
  { t: M.parem, sfx: "impacto_luz", forca: 0.6 }, { t: M.curou, sfx: "coral_brilho", forca: 0.55 }, { t: M.curou + 0.02, sfx: "luz", forca: 0.4 },
  { t: C.p16 + 0.2, sfx: "ding", forca: 0.3 }, { t: C.p17 + 0.1, sfx: "papel", forca: 0.3 }, { t: C.p18, sfx: "pagina", forca: 0.35 }, { t: w("I3g", "longe") - 0.1, sfx: "caneta", forca: 0.35 },
  { t: M.lembra + 0.1, sfx: "pop", forca: 0.35 }, { t: C.p21, sfx: "tum", forca: 0.35 }, { t: C.p22 + 0.1, sfx: "coral_brilho", forca: 0.35 },
];
