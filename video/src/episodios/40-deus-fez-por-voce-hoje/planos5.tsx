// Ep. 40 — PARTE 5 (I3–I3h): o livramento. Saul, Davi, a montanha, o mensageiro, a Pedra da Separação, o ônibus e a porta.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Harpa2, PELE } from "../../estilo/v2/pessoa2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { CasaSimao38 } from "../38-mulheres-que-todo-mundo-julgou/kit38";
import { Porta6 } from "../39-ninguem-escolheria/elenco6";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, DAVI31, Elmo39, FundoRaios, Interroga37, JESUS2, MapaMonte40, MENSAGEIRO40, Monte40, Notas40, Pedrao40, POVO35, Rafa, Rua38, SAUL40, SOLDADO39 } from "./kit40";
import { Caixa5, Casa5, Deserto5, Escudo5, Espiao5, Flor5, Inveja5, Martelo5, Moita5, Onibus5, PlacaPedra5, Poeira5, Ponto5, Relogio5, Rocha5, Rolo5, Seta5, Trono5 } from "./elenco5";

const s_ = Math.sin, abs = Math.abs;
const P = {
  livrou: w("I3", "livrou"), nem: w("I3", "e"),
  saul: w("I3b", "Saul"), matar: w("I3b", "matar"), inv: w("I3b", "De"), davi: w("I3b", "Davi", 2), nada: w("I3b", "nada"), um: w("I3b", "E"), quase: w("I3b", "quase"),
  tinha: w("I3c", "Tinha"), corria: w("I3c", "Davi"), outro: w("I3c", "Saul"), com: w("I3c", "com"), fech: w("I3c", "fechando"), mais: w("I3c", "Mais"), acabou: w("I3c", "acabou"),
  hora: w("I3d", "E"), chega: w("I3d", "chega"), rei: w("I3d", "rei"), volta: w("I3d", "volta"), fil: w("I3d", "Os"), inva: w("I3d", "invadiram"),
  saul2: w("I3e", "E"), meia: w("I3e", "meia-volta"), ali: w("I3e", "Ali"),
  deram: w("I3f", "Deram"), pedra: w("I3f", "Pedra"),
  nviu: w("I3g", "Davi"), saindo: w("I3g", "saindo"), quando: w("I3g", "Quando"), ajuda: w("I3g", "a"),
  onibus: w("I3h", "Aquele"), perdeu: w("I3h", "perdeu"), porta: w("I3h", "Aquela"), fechou: w("I3h", "fechou"), quantas: w("I3h", "Quantas"), meio: w("I3h", "no"), evoce: w("I3h", "e"), saber: w("I3h", "saber"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.nem), p3: c(P.saul), p4: c(P.inv), p5: c(P.davi), p6: c(P.um), p7: c(P.tinha), p8: c(P.corria), p9: c(P.outro), p10: c(P.com), p11: c(P.fech), p12: c(P.mais),
  p13: c(P.hora), p14: c(P.chega), p15: c(P.rei), p16: c(P.fil), p17: c(P.saul2), p18: c(P.ali), p19: c(P.deram), p20: c(P.pedra), p21: c(P.nviu), p22: c(P.quando), p23: c(P.ajuda),
  p24: c(P.onibus), p25: c(P.porta), p26: c(P.quantas), p27: c(P.meio), p28: c(P.evoce),
};
const VIRA = D(P.meia - 0.25), BATE = D(P.fechou - 0.05);

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
type PsP = React.ComponentProps<typeof Ps>;
/** soldado com elmo e (opcional) escudo */
const Sold: React.FC<Partial<PsP> & { id: string; a: number; x: number; y: number; s: number; escudo?: boolean }> = ({ escudo, ...p }) => <Ps {...SOLDADO39} expr="firme" maoE={[-66, -140]} maoD={[70, -150]} {...p} frente={<Elmo39 />} objE={escudo ? <Escudo5 /> : undefined} />;
/** Davi tocando harpa: a harpa na frente e os dedos por cima */
const DaviHarpa: React.FC<{ id: string; a: number; x: number; y: number; s: number; expr?: PsP["expr"]; vira?: number; incl?: number }> = ({ x, y, s, expr = "olhos-fechados", vira = 0, incl = 0, ...p }) => { const d = 5 * s_(p.a * 11); return <g>
  <Ps {...DAVI31} {...p} x={x} y={y} s={s} expr={expr} vira={vira} incl={incl} maoE={[-46, -138]} maoD={[50, -140]} />
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="translate(-10 -124) scale(1.35)"><Harpa2 /></g>{[[-40, -140], [24 + d, -146]].map(([u, v], i) => <ellipse key={i} cx={u} cy={v} rx={13} ry={11} fill={PELE.media} stroke="#3b2416" strokeWidth={4} />)}</g></g>; };

// ---------------------------------------------------------------- P1 — Davi tocando, atrás da pedra eles espiam; só a ovelha vê
const c1 = (a: number) => { const sobe = salta(a, P.livrou - 0.25, 0.35, 1.4), q = suave(a, INI.i3, INI.i3 + 0.5); return <V>
  <Deserto5 a={a} />
  <g filter="url(#t2)">
    {[[1270, 0, false], [1480, 0.15, true], [1690, 0.3, false]].map(([x, d, rei], i) => <g key={i} transform={`translate(${x} ${lerp(690, rei ? 490 : 530, suave(a, INI.i3 + (d as number), INI.i3 + 0.7 + (d as number))) - 30 * sobe}) scale(1.6)`}><Espiao5 rei={rei as boolean} /></g>)}
    <g transform="translate(1490 1010)"><Rocha5 w={780} h={520} /></g>
    <DaviHarpa id="p5d1" a={a} x={500} y={1430} s={3.05} incl={5 * s_(a * 3)} vira={-0.15} />
    <Ov id="p5o1" a={a} k={1} x={980} y={1200} s={2.05} expr="surpresa" vira={lerp(-0.4, 0.6, q)} olho={[lerp(-20, 22, q), -14]} incl={6 * q} maoE={[-86, -110]} maoD={[lerp(70, 122, q), lerp(-62, -208, q)]} />
  </g>
  <g transform="translate(780 700)"><Notas40 a={a} n={4} s={0.8} larg={260} /></g>
</V>; };
// ---------------------------------------------------------------- P2 — nem percebeu: eles vão embora atrás dele
const c2 = (a: number) => { const q = suave(a, C.p2 + 0.1, C.p3 - 0.1); return <V>
  <Deserto5 a={a} h={620} sol={300} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(520, 150, q) + i * 190 - 130} ${lerp(600, 690, q) - 16 * abs(s_(a * 9 + i))}) scale(1.25)`}><Espiao5 rei={i === 1} vira={-1} /></g>)}
    <g transform="translate(330 910)"><Rocha5 w={760} h={320} /></g>
    <Ps {...DAVI31} id="p5d2" a={a} x={1370} y={1760} s={4.15} expr="sorri" vira={0.25} incl={7 * s_(a * 4)} maoE={[-60, -140]} maoD={[60, -140]} />
    <Ov id="p5o2" a={a} k={1} x={560} y={1220} s={1.95} expr={q > 0.6 ? "feliz" : "surpresa"} vira={q > 0.6 ? 0.5 : -0.55} olho={[q > 0.6 ? 20 : -22, -8]} maoE={[-112, -180 - 14 * s_(a * 12)]} maoD={[80, -100]} />
  </g>
  <g transform="translate(1370 420)"><Notas40 a={a + 1} n={5} s={0.9} larg={560} /></g>
</V>; };
// ---------------------------------------------------------------- P3 — o rei olhando Davi
const c3 = (a: number) => { const m = suave(a, P.matar - 0.2, P.matar + 0.4); return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1470 1020)"><Trono5 /></g>
    <Ps {...SAUL40} id="p5s3" a={a} x={1440} y={1300} s={2.65} expr="firme" vira={-0.6} incl={-7 * m} maoE={[30, -164]} maoD={[-36, -156]} />
    <DaviHarpa id="p5d3" a={a} x={450} y={1280} s={2.55} incl={6 * s_(a * 3.4)} vira={0.3} />
    <Ov id="p5o3" a={a} k={1} x={940} y={1180} s={1.75} expr={m > 0.5 ? "medo" : "feliz"} vira={lerp(-0.55, 0.6, m)} olho={[lerp(-20, 22, m), -14]} maoE={[-60, -90]} maoD={[lerp(60, 30, m), lerp(-90, -150, m)]} />
  </g>
  <g transform="translate(640 620)"><Notas40 a={a} n={4} s={0.75} larg={320} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — de inveja: a nuvenzinha em cima do rei
const c4 = (a: number) => { const e = salta(a, P.inv - 0.05, 0.4, 1.5); return <V>
  <CasaSimao38 a={a} />
  <Luz x={430} y={700} rx={420} ry={420} o={0.7} />
  <g filter="url(#t2)">
    <Ps {...POVO35[1]} id="p5p1" a={a} k={1} x={190} y={1090 - 14 * abs(s_(a * 8))} s={1.65} expr="sorri" vira={0.45} maoE={[-84, -262]} maoD={[92, -240]} objD={<Flor5 />} />
    <Ps {...POVO35[2]} id="p5p2" a={a} k={3} x={730} y={1090 - 14 * abs(s_(a * 8 + 1.6))} s={1.65} expr="sorri" vira={-0.45} maoE={[-92, -240]} maoD={[84, -262]} />
    <Ps {...DAVI31} id="p5d4" a={a} x={460} y={1140} s={2.05} expr="sorri" maoE={[-90, -170]} maoD={[90, -170]} />
    <Ps {...SAUL40} id="p5s4" a={a} x={1420} y={1760} s={4.15} expr="firme" vira={-0.6} incl={-3 + 1.5 * s_(a * 2)} maoE={[-60, -110]} maoD={[60, -120]} />
    <g transform={`translate(${1765 + 12 * s_(a * 2.4)} 215) scale(${(e || 0.001) * 1.15})`}><Inveja5 a={a} /></g>
    <Ov id="p5o4" a={a} k={1} x={1760} y={1150} s={1.6} expr="surpresa" vira={-0.55} olho={[-22, -18]} maoE={[-112, -214]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — não tinha feito nada
const c5 = (a: number) => { const k = salta(a, P.nada - 0.08, 0.22, 1.8), h = suave(a, C.p5, C.p5 + 0.35); return <V>
  <FundoRaios a={a} cx={640} cy={520} />
  <g filter="url(#t2)">
    <Ps {...DAVI31} id="p5d5" a={a} x={610} y={1660} s={3.9} expr={k > 0 ? "sorri" : "calmo"} vira={0.25} incl={4 * s_(a * 3)} maoE={[lerp(-66, -108, h), lerp(-120, -176, h)]} maoD={[lerp(66, 108, h), lerp(-120, -176, h)]} />
    <Ov id="p5o5" a={a} k={1} x={1220} y={1240} s={2.05} expr={k > 0 ? "firme" : "fala"} vira={k > 0 ? -0.3 : 0.5} olho={[k > 0 ? -12 : 20, -8]} maoE={[-70, -90]} maoD={[118, -150]} />
    <g transform={`translate(1640 ${690 + 8 * s_(a * 3)}) rotate(2) scale(0.95)`}><Rolo5 k={k} /></g>
    <ellipse cx={1455} cy={934} rx={32} ry={28} fill="#fdf6e6" stroke="#3b2416" strokeWidth={5} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — um dia, quase conseguiu
const c6 = (a: number) => { const k = k01(a, C.p6, C.p7), q = suave(a, P.quase - 0.1, P.quase + 0.7); return <V>
  <Deserto5 a={a} h={680} />
  <g filter="url(#t2)">
    <Sold id="p5c61" a={a} x={lerp(1990, 1720, k)} y={1060 - 20 * abs(s_(a * 9))} s={1.7} rot={-7} vira={-0.6} escudo />
    <Sold id="p5c62" a={a} x={lerp(1760, 1500, k)} y={1040 - 20 * abs(s_(a * 9 + 1))} s={1.6} rot={-7} vira={-0.6} />
    <Ps {...SAUL40} id="p5s6" a={a} x={lerp(1600, 1220, q)} y={1180 - 26 * abs(s_(a * 9 + 2))} s={2.15} rot={-9} expr="firme" vira={-0.6} maoE={[-126, -214]} maoD={[60, -130]} />
    <g transform={`translate(${lerp(850, 660, k)} 1330)`}><Poeira5 a={a} /></g>
    <Ps {...DAVI31} id="p5d6" a={a} x={lerp(850, 660, k)} y={1350 - 36 * abs(s_(a * 9))} s={2.8} rot={-9} expr="espanto" vira={lerp(-0.5, 0.6, suave(a, P.quase - 0.2, P.quase + 0.1))} maoE={[-118, -180 + 30 * s_(a * 9)]} maoD={[104, -150 - 30 * s_(a * 9)]} />
    <Ov id="p5o6" a={a} k={1} x={lerp(330, 210, k)} y={1180} pulo={28 * abs(s_(a * 9 + 1))} s={1.6} rot={-7} passo={s_(a * 18)} expr="medo" vira={0.5} olho={[20, -10]} maoE={[-100, -150]} maoD={[96, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — tinha uma montanha
const c7 = (a: number) => { const q = suave(a, C.p7, C.p7 + 0.55); return <V>
  <Monte40 a={a} />
  <path d="M520 900 Q900 800 1240 860 Q1480 850 1400 720 Q1180 640 900 700 Q700 690 780 560 Q920 480 1100 500 Q1200 440 1080 330" fill="none" stroke="#fffaf0" strokeWidth={20} strokeLinecap="round" strokeDasharray="34 30" clipPath="url(#p5trilha)" />
  <clipPath id="p5trilha"><rect x={0} y={lerp(900, 250, k01(a, C.p7 + 0.1, C.p8 - 0.2))} width={1920} height={900} /></clipPath>
  <g filter="url(#t2)">
    <Ov id="p5o7" a={a} k={1} x={360} y={1260} s={2.55} expr="surpresa" vira={0.55} olho={[20, -20]} incl={lerp(8, -5, q)} pulo={18 * s_(Math.PI * q)} maoE={[-70, -90]} maoD={[lerp(80, 120, q), lerp(-90, -226, q)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — Davi corre de um lado
const c8 = (a: number) => { const k = k01(a, C.p8, C.p9); return <V>
  <g transform={`translate(${lerp(170, 320, k)} -520) scale(1.62)`}><Monte40 a={a} /></g>
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(860, 520, k)} 1370)`}><Poeira5 a={a} s={1.3} /></g>
    <Ps {...DAVI31} id="p5d8" a={a} x={lerp(860, 520, k)} y={1430 - 40 * abs(s_(a * 9))} s={3.2} rot={-10} expr="espanto" vira={-0.55} maoE={[-116, -184 + 36 * s_(a * 9)]} maoD={[108, -156 - 36 * s_(a * 9)]} />
    <Ov id="p5o8" a={a} k={1} x={lerp(1580, 1240, k)} y={1210} pulo={26 * abs(s_(a * 9 + 1))} s={1.8} rot={-8} passo={s_(a * 18)} expr="medo" vira={-0.55} olho={[-22, -8]} maoE={[-108, -160]} maoD={[90, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — o plano de ouro: os dois lados ao mesmo tempo
const c9 = (a: number) => { const k = k01(a, C.p9, C.p10), o = s_((a - C.p9) * 3.4 - 1.2); return <V>
  <Monte40 a={a} />
  <g filter="url(#t2)">
    <Ps {...DAVI31} id="p5d9" a={a} x={lerp(330, 270, k)} y={1010 - 22 * abs(s_(a * 9))} s={1.85} rot={-9} expr="espanto" vira={lerp(-0.4, 0.6, suave(a, C.p9 + 1, C.p9 + 1.3))} maoE={[-108, -170]} maoD={[96, -150]} />
    <Sold id="p5c91" a={a} x={lerp(2010, 1800, k)} y={990 - 16 * abs(s_(a * 8))} s={1.6} vira={-0.6} rot={-5} escudo />
    <Sold id="p5c92" a={a} x={lerp(1860, 1650, k)} y={1040 - 16 * abs(s_(a * 8 + 1))} s={1.7} vira={-0.6} rot={-5} escudo />
    <Ps {...SAUL40} id="p5s9" a={a} x={lerp(1660, 1450, k)} y={1020 - 18 * abs(s_(a * 8 + 2))} s={1.95} rot={-5} expr="firme" vira={-0.6} maoE={[-122, -200]} maoD={[60, -130]} />
    <Ov id="p5o9" a={a} k={1} x={975} y={690} s={1.55} expr="medo" vira={0.6 * o} olho={[24 * o, 4]} incl={5 * o} maoE={[-100, -150]} maoD={[100, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — com o exército
const c10 = (a: number) => { const k = k01(a, C.p10, C.p11); return <V>
  <g transform="translate(-700 -360) scale(1.5)"><Monte40 a={a} /></g>
  <g filter="url(#t2)">
    <Sold id="p5c101" a={a} x={lerp(1470, 1380, k)} y={1210 - 24 * abs(s_(a * 9))} s={2.3} vira={-0.55} escudo />
    <Sold id="p5c102" a={a} x={lerp(1870, 1780, k)} y={1210 - 24 * abs(s_(a * 9 + 1.5))} s={2.3} vira={-0.55} escudo />
    <Sold id="p5c103" a={a} x={lerp(1690, 1600, k)} y={1420 - 24 * abs(s_(a * 9 + 3))} s={2.85} vira={-0.55} escudo />
    <Ps {...SAUL40} id="p5s10" a={a} x={lerp(980, 860, k)} y={1530 - 28 * abs(s_(a * 9 + 1))} s={3.35} expr="firme" vira={-0.55} incl={-4} maoE={[-126, -206]} maoD={[60, -124]} />
    <Ov id="p5o10" a={a} k={1} x={220} y={1230} s={1.85} expr="medo" vira={0.55} olho={[22, -16]} incl={-9 * suave(a, C.p10, C.p10 + 0.5)} maoE={[-20, -150]} maoD={[24, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — visto de cima: o cerco fechando
const pt = (g: number): [number, number] => [960 + 560 * Math.cos(g * Math.PI), 560 + 330 * Math.sin(g * Math.PI)];
const arco = (g0: number, g1: number) => Array.from({ length: 30 }, (_, i) => pt(g0 + ((g1 - g0) * i) / 29).map((v) => v.toFixed(1)).join(" ")).join(" L");
const c11 = (a: number) => { const k = suave(a, C.p11, C.p12), gd = lerp(1.1, 1.24, k), g1 = lerp(0.5, 0.96, k), g2 = lerp(1.95, 1.52, k); const [dx, dy] = pt(gd), [ax, ay] = pt(g1), [bx, by] = pt(g2); return <V>
  <MapaMonte40 />
  <path d={`M${arco(0.2, g1)}`} fill="none" stroke="#c8392b" strokeWidth={38} strokeLinecap="round" />
  <path d={`M${arco(2.2, g2)}`} fill="none" stroke="#c8392b" strokeWidth={38} strokeLinecap="round" />
  <g filter="url(#t2)">
    <Sold id="p5c111" a={a} x={bx} y={by + 70} s={0.66} vira={-0.5} escudo />
    <Ps {...SAUL40} id="p5s11" a={a} x={ax} y={ay + 90} s={0.8} expr="firme" vira={-0.4} maoE={[-110, -210]} maoD={[60, -130]} />
    <g transform={`translate(${dx} ${dy})`}><circle r={86 + 8 * s_(a * 10)} fill="none" stroke="#e2a24a" strokeWidth={12} /></g>
    <Ps {...DAVI31} id="p5d11" a={a} x={dx} y={dy + 82 - 8 * abs(s_(a * 11))} s={0.72} expr="espanto" vira={0.4} maoE={[-100, -200]} maoD={[100, -200]} />
    <Ov id="p5o11" a={a} k={1} x={1610} y={1150} s={2.05} expr="medo" vira={-0.45} olho={[-20, -10]} incl={-4 + 2 * s_(a * 6)} maoE={[-27, -186]} maoD={[56, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — mais uma curva: um de cada lado da mesma pedra
const c12 = (a: number) => { const q = suave(a, C.p12, P.mais + 0.5), fim = a >= P.acabou - 0.1, tr = 2.5 * s_(a * 34); return <V>
  <Deserto5 a={a} h={720} />
  <g filter="url(#t2)">
    <g transform="translate(960 1150)"><Rocha5 w={470} h={760} /></g>
    <Ps {...DAVI31} id="p5d12" a={a} x={540 + tr} y={1500} s={3.2} expr={fim ? "olhos-fechados" : "espanto"} vira={0.45} incl={-5} maoE={[-30, -170]} maoD={[34, -228]} />
    <Ps {...SAUL40} id="p5s12" a={a} x={lerp(1620, 1420, q)} y={1500} s={3.2} expr="firme" vira={-0.55} incl={-7 * q} maoE={[-118, -212]} maoD={[60, -124]} />
    <Ov id="p5o12" a={a} k={1} x={1000} y={448} s={0.98} expr="medo" vira={fim ? 0 : 0.55 * s_((a - C.p12) * 5)} maoE={[-22, -150]} maoD={[22, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — bem nessa hora: a ovelha escuta passos
const c13 = (a: number) => { const k = k01(a, C.p13, C.p14), e = suave(a, C.p13, C.p13 + 0.4); return <V>
  <Deserto5 a={a} h={640} sol={300} />
  <path d="M1500 706 L1540 706 L2060 1200 L1240 1200 Z" fill="#f6e6bd" stroke="#3b2416" strokeWidth={4} />
  <g filter="url(#t2)">
    <g transform={`translate(${1520 + 60 * k} ${lerp(770, 930, k)})`}><Poeira5 a={a} s={lerp(0.5, 1.1, k)} /></g>
    <Ps {...MENSAGEIRO40} id="p5m13" a={a} x={1520 + 60 * k} y={lerp(780, 950, k) - 24 * abs(s_(a * 10)) * lerp(0.4, 1, k)} s={lerp(0.55, 1.35, k)} rot={-8} expr="fala" vira={-0.4} maoE={[-104, -190 + 40 * s_(a * 10)]} maoD={[104, -190 - 40 * s_(a * 10)]} />
    <Ov id="p5o13" a={a} k={1} x={700} y={1400} s={3.45} expr="surpresa" vira={lerp(-0.2, 0.5, e)} olho={[lerp(0, 22, e), -4]} incl={lerp(0, 10, e)} orelha={-e} maoE={[-70, -80]} maoD={[108, -206]} reacao={a > C.p13 + 0.35} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — o mensageiro derrapa
const c14 = (a: number) => { const k = Easing.out(Easing.cubic)(k01(a, C.p14, C.p14 + 0.9)), para = a >= C.p14 + 0.9; return <V>
  <Deserto5 a={a} h={690} />
  <g filter="url(#t2)">
    <Ps {...SAUL40} id="p5s14" a={a} x={430} y={1420} s={2.95} expr={k > 0.5 ? "espanto" : "firme"} vira={0.55} incl={-5 * k} maoE={[-70, -140]} maoD={[lerp(70, 104, k), lerp(-130, -226, k)]} />
    <g transform={`translate(${lerp(2150, 1220, k) + 60} 1340)`}>{!para ? <Poeira5 a={a} s={1.5} /> : <g opacity={1 - k01(a, C.p14 + 0.9, C.p14 + 1.8)}><Poeira5 a={a} s={1.3} /><g transform="scale(-1 1)"><Poeira5 a={a} s={1} /></g></g>}</g>
    <Ps {...MENSAGEIRO40} id="p5m14" a={a} x={lerp(2150, 1220, k)} y={1370} s={2.95} rot={para ? -9 * Math.exp(-5 * (a - C.p14 - 0.9)) * Math.cos((a - C.p14 - 0.9) * 14) : lerp(-12, 16, k)} expr="clama" vira={-0.55} maoE={[-118, -200]} maoD={[112, -240]} />
    <Ov id="p5o14" a={a} k={1} x={1730} y={1190} s={1.55} expr="surpresa" vira={-0.55} olho={[-22, -10]} pulo={60 * s_(Math.PI * k01(a, C.p14 + 0.35, C.p14 + 0.9))} maoE={[-100, -170]} maoD={[100, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — REI, VOLTA!
const c15 = (a: number) => { const g = a >= P.volta - 0.08; return <V>
  <FundoRaios a={a} cx={620} cy={620} />
  <g filter="url(#t2)">
    <Ps {...MENSAGEIRO40} id="p5m15" a={a} x={600} y={1710} s={4.1} expr="clama" boca={0.4 + 0.6 * abs(s_(a * 14))} vira={0.4} incl={3 * s_(a * 12)} maoE={[-70, -130]} maoD={[76, -232]} />
    <Ov id="p5o15" a={a} k={1} x={1480} y={1250} s={2.05} expr="fala" boca={0.4 + 0.6 * abs(s_(a * 12))} vira={-0.5} olho={[-22, -8]} incl={-6 + 3 * s_(a * 9)} maoE={[-70, -146]} maoD={[40, -146]} />
  </g>
  <Balao x={1400} y={350} w={840} h={300} txt={g ? ["REI,", "*VOLTA!*"] : ["*REI!*"]} tam={g ? 130 : 170} ponta={[900, 590]} s={salta(a, C.p15 + 0.03, 0.22, 1.4) * (g ? 1 + 0.08 * Math.exp(-8 * (a - P.volta)) : 1)} />
</V>; };
// ---------------------------------------------------------------- P16 — Saul dividido: Davi ou casa
const c16 = (a: number) => { const inv = a >= P.inva - 0.1, o = a < P.inva - 0.1 ? -1 : lerp(-1, 1, suave(a, P.inva - 0.1, P.inva + 0.15)) * (a > P.inva + 0.75 ? Math.cos((a - P.inva - 0.75) * 7) : 1), e = salta(a, C.p16 + 0.1, 0.3, 1.3); return <V>
  <Deserto5 a={a} h={720} sol={1010} />
  <g filter="url(#t2)">
    <g transform="translate(320 1090)"><Seta5 txt="DAVI" l={-1} /></g>
    <g transform="translate(1610 1090)"><Seta5 txt="CASA" l={1} /></g>
    <g transform={`translate(1540 330) scale(${e || 0.001})`}>
      <path d="M-290 -40 Q-300 -190 -130 -180 Q0 -240 130 -184 Q300 -180 290 -30 Q300 130 130 150 Q0 200 -140 150 Q-300 130 -290 -40 Z" fill="#fffdf6" stroke="#3b2416" strokeWidth={8} />
      <circle cx={-250} cy={190} r={28} fill="#fffdf6" stroke="#3b2416" strokeWidth={6} /><circle cx={-310} cy={240} r={16} fill="#fffdf6" stroke="#3b2416" strokeWidth={5} />
      <g transform="translate(80 110) scale(0.34)"><Casa5 /></g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-200 + i * 80 + (inv ? 40 * suave(a, P.inva, P.inva + 0.8) : 0)} ${100 - 14 * abs(s_(a * 9 + i))}) scale(0.9)`}><Espiao5 vira={1} /></g>)}
    </g>
    <Ps {...SAUL40} id="p5s16" a={a} x={940} y={1660} s={3.55} expr="espanto" vira={0.7 * o} incl={5 * o} maoE={[-112, -176 - 40 * Math.max(0, -o)]} maoD={[112, -176 - 40 * Math.max(0, o)]} />
    <Ov id="p5o16" a={a} k={1} x={1760} y={1240} s={1.5} expr="surpresa" vira={-0.5} olho={[-22, -10]} maoE={[-110, -160 - 30 * Math.max(0, -o)]} maoD={[90, -130 - 40 * Math.max(0, o)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — meia-volta, o exército inteiro
const c17 = (a: number) => { const v = a >= VIRA, g = k01(a, VIRA - 0.16, VIRA + 0.16), ss: [number, number] = [Math.max(0.12, abs(Math.cos(g * Math.PI))), 1], and = v ? (a - VIRA) * 230 : 0, olha = v ? 0.6 : -0.6, sobe = (i: number) => (v ? 24 * abs(s_(a * 9 + i)) : 0); return <V>
  <Monte40 a={a} />
  <g filter="url(#t2)">
    <Sold id="p5c171" a={a} x={1560 + and} y={1010 - sobe(1)} s={1.7} ss={ss} vira={olha} escudo />
    <Sold id="p5c172" a={a} x={1320 + and} y={1000 - sobe(2)} s={1.65} ss={ss} vira={olha} escudo />
    <Sold id="p5c173" a={a} x={1700 + and} y={1180 - sobe(3)} s={2} ss={ss} vira={olha} />
    {v && <g transform={`translate(${940 + and} 1330)`}><g transform="scale(-1 1)"><Poeira5 a={a} s={1.3} /></g></g>}
    <Ps {...SAUL40} id="p5s17" a={a} x={1010 + and} y={1350 - sobe(0)} s={2.8} ss={ss} rot={v ? 7 : 0} expr={v ? "triste" : "firme"} vira={olha} maoE={v ? [-80, -130] : [-124, -206]} maoD={v ? [112, -236] : [60, -130]} />
    {a >= VIRA - 0.1 && a < VIRA + 0.5 && <g transform={`translate(1010 800)`} fill="none" strokeLinecap="round" opacity={1 - k01(a, VIRA + 0.2, VIRA + 0.5)}><path d="M-290 60 Q-280 -190 0 -200 Q270 -190 290 40" stroke="#3b2416" strokeWidth={40} pathLength={1} strokeDasharray={`${k01(a, VIRA - 0.1, VIRA + 0.2)} 2`} /><path d="M-290 60 Q-280 -190 0 -200 Q270 -190 290 40" stroke="#c2513a" strokeWidth={28} pathLength={1} strokeDasharray={`${k01(a, VIRA - 0.1, VIRA + 0.2)} 2`} /></g>}
    <Ov id="p5o17" a={a} k={1} x={330} y={1220} s={2.15} expr={v ? "ri" : "surpresa"} vira={0.5} olho={[20, -10]} pulo={v ? 26 * abs(s_((a - VIRA) * 8)) : 0} maoE={[-70, -90]} maoD={v ? [110 + 18 * s_(a * 14), -214] : [70, -90]} />
  </g>
  {v && <Impacto a={a} de={VIRA} x={1010} y={1000} r={330} n={14} />}
</V>; };
// ---------------------------------------------------------------- P18 — Davi espia: ninguém
const c18 = (a: number) => { const q = suave(a, C.p18, C.p18 + 0.8), o = a < C.p18 + 0.95 ? 1 : Math.cos((a - C.p18 - 0.95) * 6); return <V>
  <Deserto5 a={a} h={620} />
  {[[1180, 1060], [1270, 990], [1400, 940], [1470, 870], [1580, 830], [1630, 778], [1710, 752]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={lerp(34, 12, i / 6)} ry={lerp(18, 7, i / 6)} transform={`rotate(-30 ${x} ${y})`} fill="#c39a5f" />)}
  <g filter="url(#t2)">
    <g transform="translate(1760 735)"><Poeira5 a={a} s={0.55} /></g>
    <Ps {...DAVI31} id="p5d18" a={a} x={lerp(470, 790, q)} y={1600} s={3.6} rot={lerp(0, 9, q)} expr={a > C.p18 + 1.1 ? "calmo" : "espanto"} vira={0.55 * o} maoE={[-50, -130]} maoD={[62, -180]} />
    <g transform="translate(200 1150)"><Rocha5 w={840} h={830} /></g>
    <Ov id="p5o18" a={a} k={1} x={1700} y={1190} s={1.65} expr="surpresa" vira={0.55 * o} olho={[20 * o, -8]} maoE={[-60, -76]} maoD={[108, -196]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — ombros caem; sorri pro céu
const c19 = (a: number) => { const q = suave(a, C.p19 + 0.15, C.p19 + 0.85); return <V>
  <Deserto5 a={a} h={820} sol={1760} />
  <Luz x={1180} y={240} rx={620} ry={520} o={0.55 + 0.35 * q} />
  <g filter="url(#t2)">
    <Ps {...DAVI31} id="p5d19" a={a} x={1130} y={lerp(1700, 1740, q)} s={4.1} expr={q > 0.6 ? "sorri" : "olhos-fechados"} vira={0.3} incl={lerp(0, -10, q)} maoE={[lerp(-90, -56, q), lerp(-206, -100, q)]} maoD={[lerp(90, 56, q), lerp(-206, -100, q)]} />
    <Ov id="p5o19" a={a} k={1} x={450} y={1230} s={2.2} expr="doce" vira={0.5} olho={[20, -14]} incl={-6 * q} maoE={[-60, -90]} maoD={[lerp(92, 122, suave(a, C.p19 + 0.5, C.p19 + 1.4)), -184]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — a placa: PEDRA DA SEPARAÇÃO
const c20 = (a: number) => { const b = abs(s_((a - C.p20) * 9)), e = salta(a, C.p20, 0.28, 1.5); return <V>
  <Deserto5 a={a} h={700} />
  <g filter="url(#t2)">
    <g transform="translate(1760 930)"><Rocha5 w={520} h={420} /></g>
    <g transform={`translate(1160 ${lerp(900, 480, Math.min(1.1, e))})`}><PlacaPedra5 /></g>
    <Ps {...DAVI31} id="p5d20" a={a} x={1730} y={1380} s={2.35} expr="sorri" vira={-0.55} incl={-5} maoE={[-106, -240]} maoD={[60, -130]} />
    <Ov id="p5o20" a={a} k={1} x={360} y={1200} s={2.35} expr="firme" vira={0.5} olho={[20, -12]} incl={3 * b} maoE={[-64, -90]} maoD={[118, -176]} objD={<Martelo5 rot={lerp(75, 20, b)} />} />
  </g>
  {e >= 0.9 && <Impacto a={a} de={C.p20 + 0.22} x={705} y={620} r={90} n={9} />}
</V>; };
// ---------------------------------------------------------------- P21 — voltando no tempo: o mensageiro saindo de casa
const c21 = (a: number) => { const q = suave(a, P.saindo - 0.3, C.p22), g = -(a - C.p21) * 320; return <V>
  <Deserto5 a={a} h={700} sol={1010} />
  <g filter="url(#t2)">
    <g transform="translate(400 1000)"><Casa5 /></g>
    {q > 0.05 && <g transform={`translate(${lerp(400, 1000, q)} ${lerp(1020, 1230, q)})`}><g transform="scale(-1 1)"><Poeira5 a={a} /></g></g>}
    <Ps {...MENSAGEIRO40} id="p5m21" a={a} x={lerp(400, 1000, q)} y={lerp(1010, 1240, q) - 22 * abs(s_(a * 9)) * (q > 0 ? 1 : 0.3)} s={lerp(1.35, 2.25, q)} rot={8 * q} expr="fala" vira={0.5} maoE={[-96, -170 + 36 * s_(a * 9)]} maoD={[108, -200 - 36 * s_(a * 9)]} />
    <g transform={`translate(1560 ${390 + 6 * s_(a * 3)}) scale(${salta(a, C.p21, 0.3, 1.3) || 0.001})`}><Relogio5 g={g} /></g>
    <Ov id="p5o21" a={a} k={1} x={1580} y={1190} s={1.85} expr="surpresa" vira={-0.5} olho={[-20, -16]} incl={5 * s_(g * Math.PI / 180)} maoE={[-116 + 18 * Math.cos(g * Math.PI / 180), -150 + 18 * s_(g * Math.PI / 180)]} maoD={[104, -226]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — quando ele tava com medo
const medo = (a: number, id: string, x: number, y: number, s: number) => <Ps {...DAVI31} id={id} a={a} x={x + 3 * s_(a * 30)} y={y} s={s} expr="triste" vira={-0.3} incl={-6} maoE={[-20, -178]} maoD={[24, -184]} />;
const c22 = (a: number) => { const q = suave(a, C.p22 + 0.2, C.p22 + 0.9); return <V>
  <Deserto5 a={a} h={760} sol={300} />
  <g filter="url(#t2)">
    <g transform="translate(1330 1150)"><Rocha5 w={900} h={900} cor="#d2a877" /></g>
    {medo(a, "p5d22", 1200, 1660, 3.85)}
    <Ov id="p5o22" a={a} k={1} x={lerp(520, 660, q)} y={1240} s={2.2} expr="triste" vira={0.55} olho={[22, -16]} incl={8 * q} maoE={[-60, -90]} maoD={[lerp(70, 132, q), lerp(-80, -150, q)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P23 — tela dividida: o medo e a ajuda na estrada
const c23 = (a: number) => { const e = Easing.out(Easing.cubic)(k01(a, C.p23, C.p23 + 0.35)), k = k01(a, C.p23, C.p24); return <V>
  <Deserto5 a={a} h={760} sol={300} />
  <g filter="url(#t2)">
    <g transform="translate(430 1100)"><Rocha5 w={720} h={720} cor="#d2a877" /></g>
    {medo(a, "p5d23", 420, 1420, 2.9)}
  </g>
  <g transform={`translate(${lerp(1100, 0, e)} 0)`}>
    <clipPath id="p5tela"><path d="M1010 -100 L2100 -100 L2100 1200 L890 1200 Z" /></clipPath>
    <g clipPath="url(#p5tela)"><Deserto5 a={a + 3} h={620} sol={1760} /><path d="M1330 690 L1480 690 L2200 1200 L850 1200 Z" fill="#f6e6bd" stroke="#3b2416" strokeWidth={5} />{[0, 1, 2, 3].map((i) => { const p = (a * 0.9 + i / 4) % 1; return <path key={i} d={`M${1405 - 10 * p} ${720 + 420 * p * p} l${-4 * p} ${20 + 60 * p}`} stroke="#c39a5f" strokeWidth={6 + 14 * p} strokeLinecap="round" />; })}
      <g filter="url(#t2)">
        <g transform={`translate(${lerp(1500, 1390, k)} 1290)`}><Poeira5 a={a} s={1.3} /></g>
        <Ps {...MENSAGEIRO40} id="p5m23" a={a} x={lerp(1470, 1360, k)} y={1300 - 40 * abs(s_(a * 9.5))} s={2.75} rot={-9} expr="fala" vira={-0.55} maoE={[-110, -190 + 40 * s_(a * 9.5)]} maoD={[108, -190 - 40 * s_(a * 9.5)]} />
        <Ov id="p5o23" a={a} k={1} x={lerp(1810, 1720, k)} y={1190} pulo={28 * abs(s_(a * 9.5 + 1))} s={1.4} rot={-8} passo={s_(a * 19)} expr="feliz" vira={-0.55} olho={[-22, -10]} maoE={[-108, -180]} maoD={[90, -110]} />
      </g></g>
    <path d="M1010 -100 L890 1200" stroke="#3b2416" strokeWidth={34} /><path d="M1010 -100 L890 1200" stroke="#fffaf0" strokeWidth={20} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — o ônibus que você perdeu
const c24 = (a: number) => { const k = k01(a, C.p24, C.p25), bus = lerp(1180, 2150, Easing.in(Easing.quad)(k)), p = a >= P.perdeu - 0.1; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(150 960) scale(0.95)"><Ponto5 /></g>
    <g transform={`translate(${bus} 950)`}><g transform="translate(-520 0) scale(-1 1)"><Poeira5 a={a} s={1.3} /></g><Onibus5 a={a} /></g>
    <Rafa id="p5r24" a={a} x={lerp(420, 700, Easing.out(Easing.quad)(k01(a, C.p24, P.perdeu)))} y={1390 - (p ? 0 : 30 * abs(s_(a * 10)))} s={3} rot={p ? 0 : 8} expr={p ? "triste" : "espanto"} vira={0.55} incl={p ? 6 : 0} maoE={p ? [-56, -112] : [-100, -170]} maoD={p ? [56, -112] : [124, -236]} />
    <Ov id="p5o24" a={a} k={1} x={1330} y={1210} s={1.9} expr={p ? "doce" : "surpresa"} vira={p ? -0.55 : 0.55} olho={[p ? -22 : 22, -12]} maoE={[-108, -150]} maoD={p ? [60, -90] : [116, -206]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — a porta que fechou
const Parede: React.FC = () => <g><rect x={-400} y={-400} width={2800} height={1900} fill="#f1dcb2" />{[[220, 260], [520, 620], [1700, 300], [1560, 660], [160, 780]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l90 -3 l0 44 l-90 3 Z`} fill="#e6c492" stroke="#3b2416" strokeWidth={4} />)}<path d="M-400 960 L2400 954 L2400 1500 L-400 1500 Z" fill="#e8cf9c" stroke="#3b2416" strokeWidth={6} /></g>;
const c25 = (a: number) => { const f = Easing.in(Easing.quad)(k01(a, BATE - 0.45, BATE)), p = a >= BATE; return <V>
  <Parede />
  <g filter="url(#t2)">
    <g transform="translate(1130 990) scale(1.15)"><Porta6 fecha={f} /></g>
    <Bia id="p5b25" a={a} x={560} y={1520} s={3.3} expr={p ? "triste" : "espanto"} vira={0.55} incl={p ? 7 : -2} maoE={[-56, -116]} maoD={p ? [60, -150] : [118, -200]} />
    <Ov id="p5o25" a={a} k={1} x={1630} y={1220} s={1.95} expr={p ? "surpresa" : "medo"} vira={-0.55} olho={[-22, -10]} incl={p ? 9 : 0} pulo={p ? 40 * s_(Math.PI * k01(a, BATE, BATE + 0.35)) : 0} maoE={p ? [-60, -90] : [-120, -176]} maoD={p ? [110, -180] : [60, -90]} />
  </g>
  {p && <Impacto a={a} de={BATE} x={930} y={580} r={130} n={10} />}
</V>; };
// ---------------------------------------------------------------- P26 — do outro lado: Jesus segurando com as costas
const c26 = (a: number) => { const pan = suave(a, C.p26, P.quantas + 0.8), t = suave(a, P.quantas + 0.3, P.quantas + 1.2), treme = 5 * s_(a * 11) * Math.exp(-1.4 * Math.max(0, a - P.quantas - 1.2)); return <V>
  <Rua38 a={a} />
  <g transform={`translate(${lerp(520, 0, pan)} 0)`}>
    <Luz x={880} y={560} rx={430} ry={520} o={0.7} />
    <g filter="url(#t2)">
      <g transform="translate(210 960) scale(1.05)"><Porta6 fecha={1} /></g>
      {([["PROBLEMA", "#e0a45f", 1500, 850, 4], ["PERIGO", "#c9764a", 1530, 610, -5], ["SUSTO", "#d98a5f", 1470, 370, -13]] as const).map(([txt, cor, x, y, r], i) => <g key={txt} transform={`translate(${lerp(x + 100, x - 185, t) + treme * (i + 1) * 0.5} ${y}) rotate(${lerp(r + 14, r - 3, t) + treme * 0.3})`}><Caixa5 txt={txt} cor={cor} /></g>)}
      <Ps {...JESUS2} id="p5j26" a={a} x={lerp(860, 920, t)} y={1360} s={2.85} expr="sorri" vira={-0.15} incl={-4} maoE={[-56, -112]} maoD={[124, -206]} />
      <Ov id="p5o26" a={a} k={1} x={430} y={1220} s={1.7} expr="surpresa" vira={0.55} olho={[22, -16]} maoE={[-70, -90]} maoD={[104, -200]} />
    </g>
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — no meio do caminho: a pedra parada, ele nem viu
const c27 = (a: number) => { const q = Easing.out(Easing.cubic)(k01(a, C.p27, C.p27 + 0.5)), x = lerp(1960, 1590, q), k = k01(a, C.p27, C.p28); return <V>
  <Deserto5 a={a} h={700} sol={1010} />
  <g filter="url(#t2)">
    <Rafa id="p5r27" a={a} x={lerp(360, 250, k)} y={1180 - 20 * abs(s_(a * 9))} s={2.1} expr="sorri" vira={-0.55} incl={-5} maoE={[-84, -130 + 30 * s_(a * 9)]} maoD={[70, -130 - 30 * s_(a * 9)]} />
    <g transform="translate(640 1090)"><Moita5 /></g>
    <g transform={`translate(${x} 790)`}><Pedrao40 s={0.72} rot={lerp(70, 0, q)} /></g>
    <Ps {...JESUS2} id="p5j27" a={a} x={1060} y={1270} s={2.55} expr="calmo" vira={0.45} incl={3} maoE={[-60, -130]} maoD={[126, -196]} />
    <Ov id="p5o27" a={a} k={1} x={x + 30} y={600} s={1.15} expr="ri" vira={-0.4} olho={[-20, 8]} rot={lerp(20, 0, q)} maoE={[-60, -150]} maoD={[90, -200]} sentada />
  </g>
</V>; };
// ---------------------------------------------------------------- P28 — e você nunca vai saber?
const c28 = (a: number) => { const co = 8 * s_(a * 13); return <V>
  <Rua38 a={a} /><Luz x={1330} y={560} rx={460} ry={520} o={0.7} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p5j28" a={a} x={1330} y={1450} s={2.9} expr="sorri" vira={-0.4} incl={-6 * suave(a, C.p28, C.p28 + 0.6)} maoE={[-46, -130]} maoD={[62, -124]} />
    <Bia id="p5b28" a={a} x={760} y={1600} s={3.45} expr="calmo" vira={-0.1 - 0.2 * s_((a - C.p28) * 3)} olho={[0, 0]} incl={6} maoE={[-56, -116]} maoD={[60 + co * 0.4, -270 + co]} />
    <Ov id="p5o28" a={a} k={1} x={265} y={1240} s={2.1} expr="doce" vira={0.2} incl={-5} maoE={[-64, -90]} maoD={[lerp(70, 8, suave(a, C.p28, C.p28 + 0.45)), lerp(-90, -160, suave(a, C.p28, C.p28 + 0.45))]} />
  </g>
  <g transform={`translate(1010 ${330 + 10 * s_(a * 4)}) scale(${salta(a, C.p28 + 0.2, 0.25, 1.8) * 0.75 || 0.001})`}><Interroga37 rot={9} /></g>
</V>; };

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 980, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 900, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cam: push(1.03, 1.0), cena: c6 },
  { de: C.p7, cam: push(1.14, 1.0, 700, 700, 960, 540), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 900, 580), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 900, 500), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.09, 960, 540, 980, 600), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 900, 640), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.03), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.03), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [VIRA + 0.02], 9, 0.3), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 900, 580), cena: c18 },
  { de: C.p19, cam: push(1.05, 1.0), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.04), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.08, 960, 540, 1150, 620), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.03), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.03), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 1000, 580), tremor: (a) => tremor(a, [BATE], 8, 0.25), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.03), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.04, 960, 540, 1200, 600), cena: c27 },
  { de: C.p28, cam: push(1.0, 1.07, 960, 540, 900, 520), cena: c28 },
];
export const APOIO_5: Ap[] = [
  { t: P.nem - 0.05, txt: "E NEM *AVISOU*", ate: C.p3 - 0.05 },
  { t: P.inv + 0.1, txt: "PURA *INVEJA*", ate: C.p5 - 0.05 },
  { t: P.quase - 0.1, txt: "*QUASE* PEGOU", ate: C.p7 - 0.05 },
  { t: P.outro + 0.4, txt: "DOS *DOIS* LADOS", ate: C.p10 - 0.05 },
  { t: P.mais, txt: "MAIS UMA *CURVA*", ate: C.p13 - 0.05 },
  { t: P.meia - 0.05, txt: "DEU *MEIA-VOLTA*", ate: C.p18 - 0.05 },
  { t: C.p23 + 0.3, txt: "A AJUDA *JÁ VINHA*", ate: C.p24 - 0.05 },
  { t: C.p27 + 0.05, txt: "E SE FOI *CUIDADO*?", ate: C.p28 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: P.livrou - 0.2, sfx: "boing", forca: 0.3 }, { t: C.p2, sfx: "whoosh", forca: 0.3 }, { t: P.inv - 0.05, sfx: "pop", forca: 0.35 }, { t: P.nada - 0.08, sfx: "carimbo", forca: 0.45 },
  { t: C.p6, sfx: "whoosh", forca: 0.35 }, { t: C.p8, sfx: "whoosh", forca: 0.3 }, { t: C.p11, sfx: "marca_texto", forca: 0.4 }, { t: P.mais, sfx: "coracao", forca: 0.4 }, { t: P.acabou - 0.05, sfx: "coracao", forca: 0.45 },
  { t: C.p14 + 0.75, sfx: "baque", forca: 0.3 }, { t: C.p15 + 0.03, sfx: "pop", forca: 0.4 }, { t: VIRA, sfx: "pano", forca: 0.45 }, { t: VIRA + 0.05, sfx: "tum", forca: 0.45 },
  { t: C.p19 + 0.4, sfx: "coral_brilho", forca: 0.3 }, { t: C.p20 + 0.22, sfx: "baque", forca: 0.3 }, { t: C.p21, sfx: "whoosh", forca: 0.35 }, { t: C.p23, sfx: "whoosh", forca: 0.35 },
  { t: C.p24, sfx: "whoosh", forca: 0.35 }, { t: BATE, sfx: "tum", forca: 0.45 }, { t: C.p26, sfx: "coral_brilho", forca: 0.3 }, { t: C.p28 + 0.2, sfx: "pop", forca: 0.35 },
];
