// Ep. 36 — PARTE 6: item 4, NUNCA PROMETEU RÁPIDO (I4–I4h). Davi é ungido rei... e volta pro pasto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Cajado2 } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Ampulheta6 } from "../30-por-que-deus-nao-acaba-com-o-diabo/elenco6";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Bia, Campo27, Carimbo34, Chifre, DAVI31, DAVIREI36, Folha26, FundoRaios, IRMAOS31, J27, JESSE31, JESUS2, Ovelhinha33, Placa, POVO35, Rafa, Rebanho33, Sala33, SAMUEL31, TronoRei2 } from "./kit36";
import { Botao6, Casa6, Caverna6, Cetro6, CoroaFlor6, Folhas6, Folhinha6, Funda6, Harpa6, Loja6, Notas6, Oleo6, Onibus6, Perna6, Ponto6, Relogio6, Rolo6, Setas6, Vassoura6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs;
const P = {
  a: w("I4", "A", 2), quatro: w("I4b", "Quatro:"), que: w("I4b", "que"), rapido: w("I4b", "rápido."),
  derr: w("I4c", "derramou"), oleo: w("I4c", "óleo"), cabeca: w("I4c", "cabeça"), na: w("I4c", "na", 3), escol: w("I4c", "Escolhido."), prox: w("I4c", "próximo"),
  sabe: w("I4d", "sabe"), pro: w("I4d", "Pro"), passaram: w("I4e", "passaram"), ele1: w("I4e", "Ele"), gig: w("I4e", "gigante."), ele2: w("I4e", "Ele", 2), ele3: w("I4e", "Ele", 3), so: w("I4e", "só"), sentou: w("I4e", "sentou"),
  oleo2: w("I4f", "óleo"), fazia: w("I4f", "fazia"), prom: w("I4f", "promessa,"), nao: w("I4f", "não."),
  pasto: w("I4g", "pasto"), salmo: w("I4g", "Salmo"), deus: w("I4g", "Deus"), pra: w("I4g", "pra"),
  entao: w("I4h", "Então,"), ate: w("I4h", "até"), talvez: w("I4h", "talvez"), talvez2: w("I4h", "Talvez", 2),
};
const C = {
  p2: D(P.a - 0.08), p3: D(P.quatro - 0.08), p4: D(w("I4c", "O") - 0.08), p5: D(P.derr - 0.08), p6: D(P.na - 0.08), p7: D(P.escol - 0.08),
  p8: D(P.sabe - 0.2), p9: D(P.pro - 0.08), p10: D(P.passaram - 0.08), p11: D(P.ele1 - 0.08), p12: D(P.ele2 - 0.08), p13: D(P.ele3 - 0.08), p14: D(P.so - 0.08),
  p15: D(P.oleo2 - 0.2), p16: D(P.fazia - 0.08), p17: D(P.prom - 0.08), p18: D(P.pasto - 0.2), p19: D(P.salmo - 0.14), p20: D(P.deus - 0.08), p21: D(P.pra - 0.08),
  p22: D(P.entao - 0.08), p23: D(P.ate - 0.08), p24: D(P.talvez - 0.08), p25: D(P.talvez2 - 0.08),
};
const OLEO = P.oleo + 0.02, PISA = P.gig - 0.12, CARIMBA = P.prox + 0.05;
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number; cor?: string }> = ({ x, y, rx, ry = rx, op = 0.8, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={op} filter="url(#bri2)" />;

// P1 — CANSOU DE ESPERAR? a ampulheta, a Bia e a ovelhinha batendo no vidro
const c1 = (a: number) => <V>
  <Sala33 janela={null} cor={["#fbe6c8", "#f4d6a8"]} />
  <Luz x={760} y={640} rx={460} op={0.7} />
  <g filter="url(#t2)">
    <g transform="translate(790 690) scale(1.38)"><Ampulheta6 a={a} k={0.2 + 0.25 * k01(a, INI.i4, C.p2)} /></g>
    <Bia id="p6b1" a={a} x={1470} y={1400} s={2.85} expr="triste" vira={-0.5} olho={[-20, 6]} incl={-7} maoE={[-52, -232]} maoD={[50, -100]} />
    <Ov id="p6o1" a={a} k={1} x={290} y={1070} s={1.95} expr="firme" vira={0.6} olho={[22, -8]} maoD={[150 + 22 * abs(s_(a * 9)), -178]} maoE={[-60, -90]} />
  </g>
  <Placa x={1300} y={180} w={980} rot={-2} linhas={[["CANSOU DE *ESPERAR?*", 88]]} s={salta(a, INI.i4 + 0.2, 0.25)} />
</V>;
// P2 — close: a Bia cansada, a ovelhinha com o despertador
const c2 = (a: number) => { const u = suave(a, C.p2, C.p3); return <V>
  <FundoRaios a={a} cx={1180} cy={560} />
  <g filter="url(#t2)">
    <Bia id="p6b2" a={a} x={1200} y={1760} s={3.9} expr={a > P.a + 1.2 ? "olhos-fechados" : "triste"} vira={-0.2} incl={lerp(2, 11, u)} maoE={[-56, -100]} maoD={[50, -238]} />
    <Ov id="p6o2" a={a} k={1} x={390} y={1210} s={2.4} expr="triste" vira={0.6} olho={[22, -10]} incl={4 * s_(a * 3)} maoE={[-50, -100]} maoD={[104, -168]} objD={<g transform="translate(14 -30)"><Relogio6 a={a} /></g>} />
  </g>
</V>; };
// P3 — RÁPIDO? o botão de acelerar quebra
const c3 = (a: number) => { const ap = a < P.que ? abs(s_(Math.max(0, a - P.quatro - 0.3) * 8)) : 0, q = Easing.out(Easing.back(2))(k01(a, P.que - 0.02, P.que + 0.3)); return <V>
  <FundoRaios a={a} cx={1160} cy={700} />
  <g filter="url(#t2)">
    <g transform="translate(1160 770)"><Botao6 a={a} aperta={ap} quebra={q} /></g>
    <Ov id="p6o3" a={a} k={1} x={470} y={1190} s={2.5} expr={q > 0.3 ? "surpresa" : "firme"} vira={0.6} olho={[22, q > 0.3 ? -16 : 4]} incl={q > 0.3 ? -7 : 5 + 4 * ap} maoD={q > 0.3 ? [96, -200] : [170, -140 + 40 * ap]} maoE={q > 0.3 ? [-96, -200] : [-60, -100]} />
  </g>
  <Placa x={1440} y={190} w={760} rot={2} linhas={[["*RÁPIDO?*", 150]]} s={salta(a, P.quatro, 0.25)} />
  {q > 0 && <Impacto a={a} de={P.que} x={1160} y={730} r={360} n={10} />}
</V>; };
// P4 — Samuel chega na casa de Jessé com o chifre
const c4 = (a: number) => { const u = suave(a, C.p4, C.p5 - 0.3), x = lerp(330, 680, u), passo = 10 * abs(s_(a * 8)) * (1 - k01(a, C.p5 - 0.6, C.p5 - 0.3)); return <V>
  <Campo27 id="p6c4" />
  <g filter="url(#t2)">
    <g transform="translate(1420 930) scale(1.12)"><Casa6 /></g>
    <Ps id="p6j4" a={a} k={3} x={1410} y={1110} s={1.85} {...JESSE31} expr="sorri" vira={-0.5} maoE={[-104, -196 - 24 * s_(a * 5)]} maoD={[50, -120]} />
    <Ps id="p6s4" a={a} k={2} x={x} y={1170 - passo} s={2.25} {...SAMUEL31} expr="sorri" vira={0.5} maoE={[-50, -120]} maoD={[92, -168]} objD={<g transform="translate(-10 -20)"><Chifre s={0.55} /></g>} />
    <Ov id="p6o4" a={a} k={1} x={lerp(820, 1070, u)} y={1060} s={1.45} expr="feliz" vira={0.5} olho={[20, -6]} pulo={22 * abs(s_(a * 7))} maoD={[108, -170]} maoE={[-70, -90]} />
  </g>
</V>; };
// P5 — o ÓLEO na cabeça (batida principal)
const c5 = (a: number) => { const vira = salta(a, C.p5 + 0.05, 0.3, 0.8), k = k01(a, OLEO, P.cabeca + 0.3); return <V>
  <FundoRaios a={a} cx={830} cy={620} />
  <Luz x={820} y={700} rx={520} op={0.5 + 0.4 * k} />
  <g filter="url(#t2)">
    <Ps id="p6d5" a={a} k={4} x={820} y={1520} s={2.3} {...DAVI31} expr={a > OLEO + 0.2 ? "olhos-fechados" : "espanto"} maoE={[-20, -180]} maoD={[20, -180]} frente={<Oleo6 a={a} k={k} />} />
    <Ps id="p6s5" a={a} k={2} x={1280} y={1360} s={3.0} {...SAMUEL31} expr="sorri" vira={-0.55} olho={[-18, 14]} maoE={[-112, -240]} maoD={[60, -130]} />
    <g transform={`translate(856 616) rotate(${lerp(26, -6, vira)})`}><Chifre s={1.15} /></g>
    {a >= OLEO - 0.12 && (() => { const y1 = lerp(668, 688, k01(a, OLEO - 0.12, OLEO + 0.1)), d = `M842 650 Q${832 + 5 * s_(a * 20)} 662 822 ${y1}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke="#a8740f" strokeWidth={24} /><path d={d} stroke="#f2b51f" strokeWidth={17} /></g>; })()}
    <Ov id="p6o5" a={a} k={1} x={300} y={1180} s={2.1} expr={a > OLEO ? "surpresa" : "reza"} vira={0.6} olho={[24, -8]} maoE={a > OLEO ? [-90, -190] : [-14, -112]} maoD={a > OLEO ? [92, -190] : [14, -112]} />
  </g>
  <Brilhos a={a} pts={[[640, 560, 24], [1010, 540, 28], [560, 800, 22], [1080, 820, 32]]} />
  {a >= OLEO && <Impacto a={a} de={OLEO} x={820} y={690} r={330} n={14} />}
</V>; };
// P6 — na frente da família toda: os irmãos altos e o Davi pequeno
const c6 = (a: number) => <V>
  <Sala33 janela={1700} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3].map((i) => <Ps key={i} id={`p6i6${i}`} a={a} k={5 + i} x={300 + i * 245} y={990 - 8 * pulso(a, [C.p6 + 0.25 + i * 0.12], 5) * 3} s={2.05} {...IRMAOS31[i]} larg={1.08} expr={a > P.na + 0.7 + i * 0.12 ? "espanto" : "firme"} vira={0.55} olho={[20, 16]} />)}
    <Ps id="p6j6" a={a} k={3} x={1790} y={1030} s={1.9} {...JESSE31} expr="espanto" vira={-0.6} maoE={[-80, -150]} maoD={[70, -150]} />
    <Luz x={1400} y={800} rx={260} op={0.7} />
    <Ps id="p6d6" a={a} k={4} x={1420} y={1090} s={1.65} {...DAVI31} expr="sorri" vira={-0.3} maoE={[-70, -130]} maoD={[70, -130]} frente={<Oleo6 a={a} k={1} />} />
    <Ov id="p6o6" a={a} k={1} x={1190} y={1100} s={1.05} expr="ri" vira={0.5} pulo={30 * abs(s_(a * 7))} maoE={[-96, -190]} maoD={[100, -186]} />
  </g>
</V>;
// P7 — Escolhido. O próximo rei.
const c7 = (a: number) => <V>
  <FundoRaios a={a} cx={1160} cy={560} />
  <Luz x={1160} y={520} rx={560} op={0.8} />
  <g filter="url(#t2)">
    <Ps id="p6d7" a={a} k={4} x={1160} y={1690} s={3.6} {...DAVI31} expr="sorri" vira={lerp(0.4, -0.1, suave(a, C.p7, P.prox))} incl={2 * s_(a * 3)} maoE={[-30, -170]} maoD={[30, -170]} frente={<Oleo6 a={a} k={1} />} />
    <Ov id="p6o7" a={a} k={1} x={350} y={1150} s={2.1} expr={a > CARIMBA ? "ri" : "feliz"} vira={0.6} olho={[24, -12]} pulo={a > CARIMBA ? 24 * abs(s_(a * 8)) : 0} maoE={[-60, -100]} maoD={[110, -196]} />
  </g>
  <g transform="translate(1160 955)"><Carimbo34 k={k01(a, CARIMBA - 0.12, CARIMBA)} txt="O PRÓXIMO REI" ok s={1.2} rot={-4} /></g>
</V>;
// P8 — e pra onde ele voltou? a encruzilhada
const c8 = (a: number) => { const u = k01(a, C.p8, C.p9), x = lerp(1640, 1420, u), k = k01(a, P.pro - 1.6, P.pro - 0.9); return <V>
  <Campo27 id="p6c8" />
  <path d="M-200 1010 Q600 930 1000 940 Q1500 930 1800 830 L2200 850 Q1700 1000 1100 1040 Q500 1070 -200 1150 Z" fill="#e8d3a8" {...J27} />
  <g filter="url(#t2)">
    <g transform="translate(940 970)"><Setas6 a={a} k={k} /></g>
    <Ps id="p6d8" a={a} k={4} x={x} y={1140 - 12 * abs(s_(a * 8))} s={2.1} {...DAVI31} expr="calmo" vira={-0.55} maoE={[-60, -130]} maoD={[86, -150]} cajado />
    <Ov id="p6o8" a={a} k={1} x={430} y={1120} s={1.85} expr={k > 0.5 ? "fala" : "surpresa"} boca={abs(s_(a * 11))} vira={0.5} olho={[20, -12]} incl={5 * s_(a * 4)} maoD={[116, -200]} maoE={[-70, -90]} />
  </g>
</V>; };
// P9 — corte seco: no pasto, com coroa de florzinha torta
const c9 = (a: number) => { const u = suave(a, P.pro + 0.9, P.pro + 1.6); return <V>
  <Campo27 id="p6c9" />
  <Rebanho33 a={a} n={5} x0={60} x1={760} y={800} s={1.15} />
  <g filter="url(#t2)">
    <Ps id="p6d9" a={a} k={4} x={1130} y={1500} s={3.15} {...DAVI31} expr={u > 0.5 ? "sorri" : "calmo"} vira={lerp(0, -0.3, u)} incl={-3} maoE={[-60, -130]} maoD={[104, -160]} cajado frente={<CoroaFlor6 a={a} />} />
    <Ov id="p6o9" a={a} k={1} x={390} y={1160} s={2.0} expr="ri" vira={0.6} olho={[22, -12]} incl={6 * s_(a * 6)} maoE={[-20, -130]} maoD={[118, -176]} objD={<g transform="translate(6 -16)">{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={16 * Math.cos((g * Math.PI) / 180)} cy={16 * Math.sin((g * Math.PI) / 180)} r={13} fill="#f2a0b4" {...J27} strokeWidth={3} />)}<circle r={9} fill="#f2c94c" /></g>} />
    <g transform={`translate(1710 ${1010 - 10 * abs(s_(a * 4))})`}><Ovelhinha33 a={a} s={1.8} vira={-1} /></g>
  </g>
</V>; };
// P10 — passaram anos: as folhinhas voam
const c10 = (a: number) => { const n = 1 + Math.floor(k01(a, C.p10, C.p11 - 0.15) * 11); return <V>
  <FundoRaios a={a} cx={700} cy={660} />
  <g filter="url(#t2)">
    <g transform="translate(560 620)"><Folhas6 a={a} t0={C.p10 - 0.3} /></g>
    <g transform={`translate(1130 620) rotate(${3 * s_(a * 14)}) scale(2.7)`}><Folhinha6 n={n} /></g>
    <Ov id="p6o10" a={a} k={1} x={460} y={1180} s={2.45} expr="surpresa" vira={0.6} olho={[22, -10 + 6 * s_(a * 6)]} incl={-6} maoE={[-60, -100]} maoD={[120, -190 + 20 * s_(a * 16)]} />
  </g>
</V>; };
// P11 — enfrentou um gigante: só as pernas enormes e o Davi pequenino com a funda
const c11 = (a: number) => { const q = Easing.in(Easing.quad)(k01(a, C.p11, PISA)); return <V>
  <Campo27 id="p6c11" />
  <ellipse cx={1500} cy={1010} rx={520} ry={70} fill="#3b2416" opacity={0.2} />
  <g filter="url(#t2)">
    <g transform="translate(1720 930) scale(-0.86 0.9)"><Perna6 /></g>
    <g transform={`translate(1270 ${lerp(720, 1030, q)}) scale(-1 1)`}><Perna6 /></g>
    <Ps id="p6d11" a={a} k={4} x={630} y={1050} s={1.6} {...DAVI31} expr="firme" vira={0.6} olho={[20, -18]} incl={-5} maoE={[-60, -130]} maoD={[108, -238]} objD={<Funda6 a={a} />} />
    <Ov id="p6o11" a={a} k={1} x={250} y={1050} s={1.35} expr={a > PISA ? "medo" : "firme"} vira={0.6} olho={[24, -16]} pulo={30 * pulso(a, [PISA], 6)} maoE={[-70, -130]} maoD={[86, -170]} />
  </g>
  <Poeira a={a} de={PISA} x={1270} y={1030} s={3} />
</V>; };
// P12 — ele fugiu (correndo pela estrada, sem ninguém atrás na tela)
const c12 = (a: number) => { const x = lerp(760, 1180, k01(a, C.p12, C.p13)), q = 18 * abs(s_(a * 12)); return <V>
  <Campo27 id="p6c12" />
  <path d="M-200 960 Q900 900 2200 940 L2200 1080 Q900 1040 -200 1100 Z" fill="#e8d3a8" {...J27} />
  <g filter="url(#t2)">
    <Ps id="p6d12" a={a} k={4} x={x} y={1080 - q} s={2.25} rot={9} {...DAVI31} expr="espanto" vira={0.55} maoE={[-100, -170 + 40 * s_(a * 12)]} maoD={[100, -170 - 40 * s_(a * 12)]} />
    <Ov id="p6o12" a={a} k={1} x={x + 500} y={1030} s={1.6} rot={7} expr="medo" vira={-0.6} olho={[-22, -4]} pulo={26 * abs(s_(a * 12 + 1.5))} passo={s_(a * 12)} maoE={[-116, -150]} maoD={[60, -90]} />
  </g>
  {[0, 1, 2].map((i) => <path key={i} d={`M${x - 250 - i * 30} ${640 + i * 130} l-150 0`} stroke="#fffdf6" strokeWidth={14} strokeLinecap="round" />)}
  <Poeira a={a} de={C.p12} x={x - 130} y={990} s={2} />
</V>; };
// P13 — se escondeu em caverna (clarinha), espiando
const c13 = (a: number) => { const esp = suave(a, C.p13, C.p13 + 0.6), olha = s_((a - C.p13) * 3.6); return <V>
  <Caverna6 parte="fundo" />
  <g filter="url(#t2)">
    <Ps id="p6d13" a={a} k={4} x={lerp(760, 940, esp)} y={1520} s={2.75} {...DAVI31} expr="calmo" vira={olha * 0.6} olho={[olha * 20, -4]} incl={olha * 5} maoE={[-70, -140]} maoD={[50, -150]} />
    <Ov id="p6o13" a={a} k={1} x={1390} y={1130} s={1.9} expr="doce" vira={-0.4} olho={[-22, -10]} maoE={[-70, -185]} maoD={[30, -118]} />
  </g>
  <Caverna6 parte="frente" />
</V>; };
// P14 — só com trinta anos: o trono
const c14 = (a: number) => { const sent = salta(a, P.sentou - 0.15, 0.4, 1.4); return <V>
  <FundoRaios a={a} cx={1140} cy={520} />
  <Luz x={1140} y={480} rx={520} op={0.7} />
  <g filter="url(#t2)">
    <g transform="translate(1140 1080)"><TronoRei2 parte="fundo" /></g>
    <Ps id="p6d14" a={a} k={4} x={1140} y={lerp(1090, 1150, sent)} s={2.2} {...DAVIREI36} expr={sent > 0.5 ? "sorri" : "calmo"} maoE={[-96, -130]} maoD={[96, -130]} />
    <g transform="translate(1140 1080)"><TronoRei2 parte="frente" /></g>
    <Ov id="p6o14" a={a} k={1} x={440} y={1070} s={1.8} expr={sent > 0.5 ? "ri" : "surpresa"} vira={0.6} olho={[24, -12]} pulo={sent > 0.8 ? 26 * abs(s_(a * 8)) : 0} maoE={[-70, -100]} maoD={[112, -200]} />
  </g>
  <Placa x={1650} y={300} w={420} rot={4} linhas={[["*30* ANOS", 98]]} s={salta(a, P.so + 0.45, 0.25)} />
</V>; };
// P15 — o óleo secou (lembrança: ele no pasto, o sol secando)
const c15 = (a: number) => { const seca = k01(a, P.oleo2 + 0.3, C.p16 - 0.15); return <V>
  <Campo27 id="p6c15" />
  <g filter="url(#t2)">
    <Ps id="p6d15" a={a} k={4} x={1030} y={1830} s={3.9} {...DAVI31} expr={seca > 0.6 ? "triste" : "calmo"} vira={-0.1} olho={[-4, -18]} maoE={[-50, -120]} maoD={[50, -238]} frente={<Oleo6 a={a} k={1} seca={seca} />} />
    <Ov id="p6o15" a={a} k={1} x={1590} y={1170} s={1.9} expr="triste" vira={-0.6} olho={[-24, -14]} incl={-5} maoE={[-112, -200]} maoD={[50, -90]} />
  </g>
</V>; };
// P16 — fazia muito tempo: a ovelhinha sacode o chifre vazio
const c16 = (a: number) => { const sac = s_(a * 17); return <V>
  <FundoRaios a={a} cx={900} cy={620} />
  <g filter="url(#t2)">
    <g transform="translate(120 420)"><Folhas6 a={a} t0={C.p16 - 0.5} n={7} /></g>
    <Ov id="p6o16" a={a} k={1} x={860} y={1340} s={3.3} expr="triste" vira={0.3} olho={[18, -4]} incl={-4 + 2 * sac} maoE={[-70, -100]} maoD={[118, -176 + 8 * sac]} objD={<g transform={`translate(20 6) rotate(${96 + 10 * sac})`}><Chifre s={0.5} /></g>} />
    <path d={`M1390 ${830 + 90 * ((a - C.p16) % 0.9)} q14 -22 28 0`} fill="none" stroke="#c9b184" strokeWidth={9} strokeLinecap="round" />
  </g>
</V>; };
// P17 — a promessa, não
const c17 = (a: number) => { const e = salta(a, C.p17, 0.3, 1.2); return <V>
  <FundoRaios a={a} cx={1100} cy={560} />
  <Luz x={1100} y={560} rx={640} ry={520} op={0.95} />
  <g filter="url(#t2)">
    <Ps id="p6d17" a={a} k={4} x={1120} y={1420} s={3.0} {...DAVI31} expr={a > P.nao ? "sorri" : "calmo"} vira={-0.1} maoE={[-78, -176]} maoD={[78, -176]} />
    <g transform="translate(1120 890)"><Rolo6 s={lerp(0.55, 0.8, e)} a={a} /></g>
    <Ov id="p6o17" a={a} k={1} x={380} y={1140} s={2.1} expr={a > P.nao ? "ri" : "surpresa"} vira={0.6} olho={[24, -6]} maoE={[-60, -100]} maoD={[120, -186]} />
  </g>
  <Brilhos a={a} pts={[[760, 700, 24], [1480, 660, 28], [790, 1000, 22], [1500, 980, 32]]} />
</V>; };
// P18 — o pasto não foi tempo perdido: harpa, ovelhas, música
const c18 = (a: number) => <V>
  <Campo27 id="p6c18" />
  <path d="M560 960 Q600 870 760 872 Q930 866 960 950 Q980 1030 760 1036 Q560 1040 560 960 Z" fill="#b9b2a4" {...J27} />
  <g filter="url(#t2)">
    <Ps id="p6d18" a={a} k={4} x={760} y={990} s={1.9} {...DAVI31} expr="sorri" vira={0.25} incl={5 * s_(a * 3)} maoE={[62, -96]} maoD={[118, -150 + 14 * s_(a * 13)]} objE={<g transform="translate(34 10) rotate(8) scale(0.95)"><Harpa6 a={a} /></g>} />
    <Ov id="p6o18" a={a} k={1} x={1270} y={1060} s={1.75} expr="ri" vira={-0.4} incl={9 * s_(a * 4)} pulo={16 * abs(s_(a * 4))} maoE={[-100, -180 + 26 * s_(a * 4)]} maoD={[100, -180 - 26 * s_(a * 4)]} />
    <g transform="translate(320 1030)"><Ovelhinha33 a={a} s={1.6} /></g><g transform="translate(1690 990)"><Ovelhinha33 a={a} f={2} s={1.4} vira={-1} /></g>
  </g>
  <Notas6 a={a} x={930} y={560} />
</V>;
// P19 — o Salmo 78 conta
const c19 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p19 - 0.05, C.p19 + 0.35)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} />
  <g transform={`translate(1220 ${lerp(1500, 560, e)})`}><Folha26 titulo="SALMO 78" linhas={[{ txt: "DEUS ESCOLHEU", tam: 100 }, { txt: "*DAVI*", tam: 190 }, { txt: "LÁ NO PASTO", tam: 100, m: k01(a, P.salmo + 0.9, C.p20) }]} h={780} w={1000} rot={1.5} /></g>
  <g filter="url(#t2)"><Ov id="p6o19" a={a} k={2} x={380} y={1220} s={2.6} expr="fala" boca={abs(s_(a * 10))} vira={0.5} olho={[20, -8]} incl={4 * s_(a * 3)} maoE={[-60, -100]} maoD={[120, -184 + 8 * s_(a * 6)]} /></g>
</V>; };
// P20 — Deus tirou Davi de trás das ovelhas
const c20 = (a: number) => { const u = suave(a, P.deus + 0.25, C.p21 - 0.2); return <V>
  <Campo27 id="p6c20" />
  <path d={`M860 -200 L1160 -200 L${1330} 1000 L690 1000 Z`} fill="#fff3bf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p6d20" a={a} k={4} x={1010} y={lerp(930, 1090, u)} s={lerp(1.8, 2.3, u)} {...DAVI31} expr={u > 0.5 ? "sorri" : "espanto"} vira={0} olho={[0, -16 * (1 - u)]} maoE={[-70, -130]} maoD={[92, -156]} cajado />
    {[[540, 990, 1.6, 1], [760, 1070, 1.5, 1], [1360, 1060, 1.6, -1], [1650, 1000, 1.7, -1]].map(([x, y, s, v], i) => <g key={i} transform={`translate(${x + (i < 2 ? -110 : 110) * u} ${y})`}><Ovelhinha33 a={a} f={i} s={s} vira={v as 1 | -1} /></g>)}
    <Ov id="p6o20" a={a} k={1} x={270} y={1060} s={1.45} expr="surpresa" vira={0.6} olho={[24, -12]} maoE={[-70, -90]} maoD={[104, -210]} />
  </g>
</V>; };
// P21 — pra cuidar do povo: o cajado vira cetro e o povo vem atrás
const c21 = (a: number) => { const t = P.pra + 0.4, vir = k01(a, t, t + 0.12); return <V>
  <Campo27 id="p6c21" />
  <g filter="url(#t2)">
    {[[170, 0, 1], [420, 1, 0.9], [1610, 2, 0.9], [1830, 3, 1]].map(([x, i, s]) => <Ps key={i} id={`p6pv${i}`} a={a} k={5 + i} x={x + (x < 960 ? 1 : -1) * 70 * k01(a, C.p21, C.p22)} y={1000 - 10 * abs(s_(a * 7 + i))} s={1.55 * s} {...POVO35[i]} expr="sorri" vira={x < 960 ? 0.45 : -0.45} />)}
    <Ps id="p6d21" a={a} k={4} x={1110} y={1330} s={2.7} {...DAVIREI36} expr="sorri" vira={-0.15} maoE={[-60, -130]} maoD={[104, -170]} cajado={vir < 0.5} objD={vir >= 0.5 ? <g transform="scale(1.1)"><Cetro6 /></g> : undefined} />
    <Ov id="p6o21" a={a} k={1} x={670} y={1090} s={1.6} expr={vir > 0.5 ? "ri" : "feliz"} vira={0.6} olho={[24, -12]} pulo={vir > 0.5 ? 20 * abs(s_(a * 8)) : 0} cajado maoD={[92, -150]} maoE={[-70, -90]} />
  </g>
  {a >= t && <Impacto a={a} de={t} x={1420} y={690} r={170} n={10} />}
  <Brilhos a={a} pts={[[1360, 560, 24], [1500, 760, 28]]} />
</V>; };
// P22 — hoje: Deus falou com você... e você varrendo
const c22 = (a: number) => { const v = s_(a * 6), olha = suave(a, P.entao + 0.7, P.entao + 1.1); return <V>
  <Loja6 />
  <Luz x={1100} y={260} rx={320} op={olha * 0.9} />
  <g filter="url(#t2)">
    <Rafa id="p6r22" a={a} x={1080} y={1340} s={2.85} expr={olha > 0.5 ? "sorri" : "calmo"} vira={0.25} olho={[8, -18 * olha]} incl={-4 * olha + 2 * v * (1 - olha)} maoE={[-6 + 18 * v * (1 - olha), -150]} maoD={[50 + 18 * v * (1 - olha), -128]} objD={<g transform="translate(-4 -4)"><Vassoura6 h={125} rot={-24 - 8 * v * (1 - olha)} /></g>} />
    <Ov id="p6o22" a={a} k={1} x={390} y={1150} s={2.0} expr="doce" vira={0.6} olho={[24, -14]} maoE={[-60, -90]} maoD={[110, -196 - 10 * s_(a * 5)]} />
  </g>
</V>; };
// P23 — até agora nada mudou: no ponto, o ônibus passa
const c23 = (a: number) => <V>
  <Campo27 id="p6c23" />
  <path d="M-200 900 L2200 900 L2200 1020 L-200 1020 Z" fill="#c9bfae" {...J27} />
  <g transform="translate(720 990)"><Ponto6 /></g>
  <g transform={`translate(${lerp(1650, 2250, suave(a, C.p23 + 0.3, C.p24))} 960) scale(0.95)`}><Onibus6 a={a} /></g>
  <g filter="url(#t2)">
    <Rafa id="p6r23" a={a} x={820} y={1270} s={2.6} expr="triste" vira={lerp(0.1, 0.55, suave(a, C.p23 + 0.4, C.p23 + 1.2))} olho={[16, 6]} incl={6} maoE={[-58, -100]} maoD={[44, -196]} objD={<g transform="scale(0.55)"><Relogio6 a={a} /></g>} />
    <Ov id="p6o23" a={a} k={1} x={1340} y={1120} s={1.7} expr="triste" vira={-0.6} olho={[-24, -10]} sentada incl={-7 + 2 * s_(a * 2)} maoE={[-96, -130]} maoD={[50, -80]} />
  </g>
</V>;
// P24 — talvez você não tá esquecido: a ovelhinha entrega o cajado
const c24 = (a: number) => { const u = suave(a, P.talvez + 0.2, P.talvez + 1.1), hx = lerp(806, 960, u), hy = lerp(790, 750, u), pega = u > 0.9; return <V>
  <Campo27 id="p6c24" />
  <Luz x={1100} y={600} rx={560} op={0.7} />
  <g filter="url(#t2)">
    <Rafa id="p6r24" a={a} x={1240} y={1590} s={3.4} expr={pega ? "sorri" : "espanto"} vira={-0.4} olho={[-18, 14]} maoE={[lerp(-50, -82, u), lerp(-130, -247, u)]} maoD={[50, -120]} />
    <Ov id="p6o24" a={a} k={1} x={440} y={1230} s={2.6} expr={pega ? "ri" : "doce"} vira={0.6} olho={[24, -10]} maoE={[-60, -100]} maoD={[(hx - 440) / 2.6, (hy - 1230) / 2.6]} />
    <g transform={`translate(${hx} ${hy + 280}) scale(1.6)`}><Cajado2 x={-22} /></g>
    <circle cx={hx - 4} cy={hy} r={30} fill="#8a5631" {...J27} />
  </g>
</V>; };
// P25 — talvez você tá no pasto: Rafa e Jesus caminhando
const c25 = (a: number) => { const u = k01(a, C.p25, INI.final), q = (f: number) => 12 * abs(s_(a * 6 + f)); return <V>
  <Campo27 id="p6c25" />
  <Luz x={960} y={420} rx={620} ry={420} op={0.6} />
  <Rebanho33 a={a} n={6} x0={40} x1={520} y={800} s={0.85} />
  <g filter="url(#t2)">
    <Rafa id="p6r25" a={a} x={lerp(700, 790, u)} y={1230 - q(0)} s={2.55} expr="sorri" vira={0.45} olho={[18, -6]} maoE={[-92, -168]} maoD={[60, -130]} cajado={false} objE={<g transform="scale(0.9) translate(0 165)"><Cajado2 x={0} /></g>} />
    <Ps id="p6js25" a={a} k={2} x={lerp(1140, 1230, u)} y={1240 - q(1.5)} s={2.75} {...JESUS2} expr="sorri" vira={-0.45} olho={[-18, 8]} maoE={[-74, -150]} maoD={[60, -126]} />
    <Ov id="p6o25" a={a} k={1} x={lerp(1590, 1680, u)} y={1110} s={1.6} expr="ri" vira={-0.3} passo={s_(a * 9)} pulo={22 * abs(s_(a * 7))} maoE={[-96, -180]} maoD={[92, -184]} />
  </g>
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.04, 960, 540, 900, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 1150, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.08, 960, 540, 850, 640), tremor: (a) => tremor(a, [OLEO + 0.02], 11, 0.3), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1100, 620), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1140, 600), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: c8 },
  { de: C.p9, cam: push(1.03, 1.09, 960, 540, 1060, 520), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 600, 960, 540), tremor: (a) => tremor(a, [PISA + 0.02], 10, 0.3), cena: c11 },
  { de: C.p12, cam: push(1.02, 1.04), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.09, 960, 540, 1020, 660), cena: c13 },
  { de: C.p14, cam: push(1.07, 1.0, 1100, 500, 960, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1030, 520), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.06, 960, 540, 950, 620), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.06, 960, 540, 1100, 620), cena: c17 },
  { de: C.p18, cam: push(1.06, 1.0, 860, 640, 960, 540), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04, 960, 540, 1150, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.07, 960, 540, 1000, 640), cena: c20 },
  { de: C.p21, cam: push(1.07, 1.0, 960, 600, 960, 540), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04, 960, 540, 850, 600), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.06, 960, 540, 950, 640), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.06, 960, 540, 1000, 600), cena: c25 },
];
export const APOIO_6: Ap[] = [
  { t: P.pro, txt: "DE VOLTA PRO *PASTO*", ate: C.p10 - 0.1 },
  { t: C.p12 + 0.02, txt: "ELE *FUGIU*", ate: C.p13 - 0.05 },
  { t: C.p16 + 0.1, txt: "MUITO *TEMPO*", ate: C.p17 - 0.1 },
  { t: P.pasto + 0.4, txt: "NÃO FOI *PERDIDO*", ate: C.p19 - 0.1 },
  { t: P.pra + 0.4, txt: "CUIDAR DO *POVO*", ate: C.p22 - 0.1 },
  { t: P.talvez2 + 0.3, txt: "VOCÊ TÁ NO *PASTO*", ate: INI.final - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.2, sfx: "pop", forca: 0.4 }, { t: P.quatro, sfx: "pop", forca: 0.4 }, { t: P.que, sfx: "boing", forca: 0.5 }, { t: OLEO, sfx: "baque", forca: 0.45 }, { t: CARIMBA, sfx: "carimbo", forca: 0.5 },
  { t: C.p9, sfx: "pop", forca: 0.45 }, { t: C.p10, sfx: "pagina", forca: 0.45 }, { t: PISA, sfx: "baque", forca: 0.55 }, { t: C.p12, sfx: "whoosh", forca: 0.4 }, { t: C.p17, sfx: "pagina", forca: 0.4 },
  { t: C.p19, sfx: "pagina", forca: 0.45 }, { t: P.pra + 0.4, sfx: "pop", forca: 0.45 }, { t: C.p23 + 0.3, sfx: "whoosh", forca: 0.35 },
];
