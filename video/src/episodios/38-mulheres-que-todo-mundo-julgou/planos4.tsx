// Ep. 38 — PARTE 4: item 2, A QUE SE ESCONDEU (I2–I2g). Doze anos doente, toca na barra da roupa, Jesus para e a chama de FILHA.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { tremor } from "../../estilo/dinamica";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w, wf } from "./comum";
import { Ajoelha38, Balao, DOENTE38, Etiqueta38, Folha26, FundoRaios, HOMENS38, JESUS2, Nair, Placa, POVO35, Praca38, Rua38, Sala33 } from "./kit38";
import { BarraJesus38, Bolsinha38, BracoEstica38, Calendario38, Costas38, Curativo38, DISC38, Lei38, MEDICOS38, Moeda38, Nuvem38, Oculos38 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs;
const M = {
  enc: w("I2", "encostou"), escond: w("I2", "escondido"),
  fazia: w("I2b", "Fazia"), anos: w("I2b", "anos"), gastou: w("I2b", "Gastou"), so: w("I2b", "só"), pior: w("I2b", "piorava"), lei: w("I2b", "E", 2), impura: w("I2b", "impura"), ning: w("I2b", "Ninguém"),
  entao: w("I2c", "Então"), meio: w("I2c", "no"), tocou: w("I2c", "tocou"), roupa: w("I2c", "roupa"), sarou: w("I2c", "E", 2),
  dava: w("I2d", "Dava"), soq: w("I2d", "Só"), parou: w("I2d", "parou"), perg: w("I2d", "perguntou"), quem: w("I2d", "quem"), disc: w("I2d", "E", 2), ue: w("I2d", "ué"), ta: w("I2d", "tá"),
  veio: w("I2e", "Ela"), achou: w("I2e", "Achou"), bronca: w("I2e", "bronca"), ejes: w("I2e", "E"),
  filha: w("J3", "Filha"), filha2: w("I2f", "Filha"), e: w("I2f", "é"), unica: w("I2f", "única"), queria: w("I2f", "Ela"), fez: w("I2f", "E", 2), ouv: w("I2f", "ouvisse"),
  se: w("I2g", "Se"), ate: w("I2g", "até"), ele: w("I2g", "ele"), sentiu: w("I2g", "sentiu"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.enc), p3: c(M.fazia), p4: c(M.gastou), p5: c(M.lei), p6: c(M.ning), p7: c(M.entao), p8: c(M.meio), p9: c(M.tocou), p10: c(M.sarou), p11: c(M.dava),
  p12: c(M.soq), p13: c(M.perg), p14: c(M.disc), p15: c(M.ta), p16: c(M.veio), p17: c(M.achou), p18: c(M.ejes), p19: c(M.filha), p20: c(M.filha2),
  p21: c(M.e), p22: c(M.queria), p23: c(M.fez), p24: c(M.se), p25: c(M.ate), p26: c(M.ele),
};
const TOQUE = D(M.roupa - 0.15);
const LUZ = ({ x, y, rx = 560, ry = 500, o = 0.8 }: { x: number; y: number; rx?: number; ry?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6cf" opacity={o} filter="url(#bri2)" />;
/** gente da rua (POVO35) em fila; `t` congela o balanço */
const povo = (t: number, id: string, pos: [number, number, number, number][], extra: Record<string, unknown> = {}) => pos.map(([x, y, s, n], i) =>
  <Ps key={i} id={`${id}${i}`} a={t + i} k={i + 3} x={x + 7 * s_(t * 3 + i * 2)} y={y - 9 * abs(s_(t * 5 + i))} s={s} {...POVO35[n]} expr="calmo" vira={x < 960 ? 0.35 : -0.35} {...extra} />);

// 1 — "Dois: a mulher que..." ela espia escondida atrás da parede; a ovelha faz shhh
const c1 = (a: number) => { const e = suave(a, INI.i2 + 0.15, INI.i2 + 1); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="q1m" a={a} k={2} x={lerp(1430, 1150, e)} y={1570} s={3.4} {...DOENTE38} expr="calmo" vira={-0.5} olho={[-20, 6]} incl={-6} maoE={[-30, -168]} maoD={[50, -150]} />
    <g><path d="M1370 -60 L1960 -60 L1960 1140 L1400 1140 Z" fill="#e8c79a" stroke="#3b2416" strokeWidth={8} strokeLinejoin="round" />{[[1470, 180], [1700, 330], [1520, 560], [1760, 720], [1490, 900]].map(([x, y]) => <path key={y} d={`M${x} ${y} l110 -4`} stroke="#b98d55" strokeWidth={8} strokeLinecap="round" />)}</g>
    <Ov id="q1o" a={a} k={1} x={480} y={1075} s={2.35} expr="firme" vira={0.15} olho={[10, -6]} incl={4 + 2 * s_(a * 3)} maoE={[-70, -90]} maoD={[14, -152]} />
  </g>
</V>; };
// 2 — detalhe: a mão dela chegando na barra da roupa
const c2 = (a: number) => { const k = suave(a, C.p2, C.p3 - 0.1); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(600 850)"><BarraJesus38 a={a} /></g>
    <BracoEstica38 de={[2050, 330]} ate={[lerp(1330, 990, k), lerp(600, 760, k) + 7 * s_(a * 17)]} manga="#8fb0c4" w={150} />
    <Ov id="q2o" a={a} k={1} x={1480} y={1085} s={1.75} expr="surpresa" vira={-0.55} olho={[-22, -6]} incl={-5} maoE={[-70, -100]} maoD={[10, -150]} />
  </g>
</V>; };
// 3 — doze anos: a folhinha virando
const c3 = (a: number) => { const t0 = C.p3 + 0.15, t1 = M.anos + 0.45, u = k01(a, t0, t1) * 11, n = Math.min(12, 1 + Math.floor(u)); return <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <g transform={`translate(560 ${540 + 4 * s_(a * 3)}) rotate(-2) scale(${1 + 0.1 * salta(a, t1, 0.2) - 0.1 * k01(a, t1 + 0.2, t1 + 0.4)})`}><Calendario38 n={n} vira={a < t1 ? u % 1 : 0} /></g>
    <g transform="translate(1420 1210) scale(3)"><Ajoelha38 id="q3m" a={a} {...DOENTE38} expr={a > M.anos + 0.6 ? "chora" : "triste"} vira={-0.45} incl={5} lagrima={k01(a, M.anos + 0.7, M.anos + 1.4) * 0.8} /></g>
    <Ov id="q3o" a={a} k={1} x={920} y={1080} s={1.75} expr="triste" vira={-0.5} olho={[-20, -14]} incl={-6} maoE={[-112, -190]} maoD={[60, -90]} />
  </g>
</V>; };
// 4 — gastou tudo com médico (moedas voando) e só piorava
const c4 = (a: number) => { const ruim = a > M.so - 0.05, cheia = 1 - k01(a, C.p4, M.so), dx = [1010, 1360, 1710]; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="q4m" a={a} k={2} x={370} y={ruim ? 1450 : 1420} s={2.75} {...DOENTE38} expr={ruim ? "chora" : "triste"} vira={0.45} incl={ruim ? -9 : -3} lagrima={ruim ? k01(a, M.pior, M.pior + 0.6) : 0} maoE={[-50, -130]} maoD={[104, -176]} />
    {MEDICOS38.map((m, i) => <Ps key={i} id={`q4d${i}`} a={a + i} k={i + 4} x={dx[i]} y={1310 - 14 * abs(s_(a * 7 + i * 2)) * (ruim ? 0 : 1)} s={2.3} {...m} expr={ruim ? "espanto" : i === 1 ? "fala" : "sorri"} vira={-0.3} incl={ruim ? (i - 1) * 9 : 3 * s_(a * 6 + i)} frente={i === 1 ? undefined : <Oculos38 vira={-0.3} />} maoE={ruim ? [-112, -218] : [-72, -176]} maoD={ruim ? [112, -218] : [56, -130]} />)}
    <g transform="translate(656 942)"><Bolsinha38 s={1.6} cheia={cheia} rot={ruim ? 160 : 5 * s_(a * 9)} /></g>
    {!ruim && Array.from({ length: 9 }, (_, i) => { const t = (a - C.p4) * 1.9 - i * 0.28, k = t % 1.4; if (t < 0 || k > 1) return null; const d = dx[i % 3] - 165; return <g key={i} transform={`translate(${lerp(660, d, k)} ${lerp(900, 905, k) - 330 * s_(Math.PI * k)})`}><Moeda38 rot={k * 400} s={1.1} /></g>; })}
    <Ov id="q4o" a={a} k={1} x={825} y={1100} s={1.3} expr={ruim ? "triste" : "surpresa"} vira={ruim ? -0.5 : 0.4} olho={ruim ? [-22, -16] : [14, -24]} maoE={[-100, -170]} maoD={[100, -170]} />
  </g>
</V>; };
// 5 — pela lei, ela era impura
const c5 = (a: number) => { const k = salta(a, M.impura - 0.1, 0.22, 2.2); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="q5m" a={a} k={2} x={1300} y={1520} s={3.25} {...DOENTE38} expr={a > M.impura ? "chora" : "triste"} vira={-0.3} incl={a > M.impura ? 9 : 3} maoE={[-40, -120]} maoD={[40, -120]} />
    {k > 0 && <g transform={`translate(1300 920) scale(${lerp(2.2, 1.25, Math.min(1, k))})`}><Etiqueta38 txt="IMPURA" rot={-7} /></g>}
    <Ov id="q5o" a={a} k={1} x={480} y={1095} s={2.35} expr={a > M.impura ? "triste" : "firme"} vira={0.45} olho={a > M.impura - 0.2 ? [22, -10] : [6, 16]} incl={5} maoE={[-66, -96]} maoD={[66, -96]} />
    <g transform={`translate(480 ${868 + 3 * s_(a * 3)}) rotate(-3)`}><Lei38 /></g>
    {[322, 638].map((x) => <circle key={x} cx={x} cy={872} r={27} fill="#8a5631" stroke="#3b2416" strokeWidth={7} />)}
  </g>
</V>; };
// 6 — ninguém podia encostar: círculo vazio em volta dela, gente desviando
const c6 = (a: number) => { const u = suave(a, C.p6, C.p7); return <V>
  <Rua38 a={a} />
  <ellipse cx={960} cy={960} rx={500} ry={135} fill="#fff6cf" opacity={0.75} stroke="#c8392b" strokeWidth={11} strokeDasharray="42 30" strokeDashoffset={-a * 60} strokeLinecap="round" />
  <g filter="url(#t2)">
    {[[390, 1, -1], [160, 4, -1], [1540, 2, 1], [1770, 0, 1]].map(([x, n, d], i) => <Ps key={i} id={`q6p${i}`} a={a + i} k={i + 3} x={x + d * (90 * u)} y={(i % 3 ? 990 : 1070) - 16 * abs(s_(a * 7 + i))} s={i % 3 ? 1.75 : 2.1} {...POVO35[n]} expr={i % 2 ? "espanto" : "firme"} vira={-d * 0.5} rot={d * 8 * u} maoE={d < 0 ? [-50, -130] : [-105, -210]} maoD={d > 0 ? [50, -130] : [105, -210]} />)}
    <Ps id="q6m" a={a} k={2} x={900} y={1015} s={2.35} {...DOENTE38} expr="triste" vira={0.35 * s_(a * 2.4)} incl={5} maoE={[-22, -160]} maoD={[22, -160]} />
    <Ov id="q6o" a={a} k={1} x={1220} y={1040} s={1.5} expr="triste" vira={-0.55} olho={[-22, -16]} incl={-8} maoE={[-118, -150 + 8 * s_(a * 4)]} maoD={[50, -90]} />
  </g>
  <Placa x={1530} y={175} w={720} rot={-2} linhas={[["NINGUÉM *ENCOSTA*", 80]]} s={salta(a, C.p6 + 0.1, 0.25, 1.4)} />
</V>; };
// 7 — então ela foi por trás (pé ante pé, decidida)
const c7 = (a: number) => { const u = suave(a, C.p7, C.p8); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    {povo(a, "q7p", [[210, 900, 1.5, 0], [760, 880, 1.45, 3], [1560, 900, 1.5, 4], [1810, 890, 1.45, 5]], { vira: 0.5 })}
    <Ov id="q7o" a={a} k={1} x={lerp(350, 520, u)} y={1090 - 24 * abs(s_(a * 7 + 1))} s={2.25} expr="firme" vira={0.55} olho={[22, -10]} incl={7} maoE={[-60, -90]} maoD={[120, -170]} />
    <Ps id="q7m" a={a} k={2} x={lerp(1050, 1270, u)} y={1680 - 30 * abs(s_(a * 7))} s={3.6} {...DOENTE38} expr="firme" vira={0.55} olho={[20, 2]} incl={8} maoE={[-20, -180]} maoD={[60, -175]} />
  </g>
</V>; };
// 8 — no meio da multidão: Jesus caminhando, ela vem por trás esticando a mão
const c8 = (a: number) => { const k = suave(a, C.p8 + 0.2, C.p9), bob = 8 * abs(s_(a * 5)); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    {povo(a, "q8p", [[140, 940, 1.7, 0], [470, 900, 1.6, 1], [760, 920, 1.65, 2], [1330, 900, 1.6, 4], [1640, 930, 1.7, 3], [1860, 900, 1.6, 5]])}
    <g transform="translate(1540 1220) scale(2.6)"><Ajoelha38 id="q8m" a={a} {...DOENTE38} expr="firme" vira={-0.55} incl={-8} maoE={[-46, -214]} maoD={[30, -196]} /></g>
    <Ps id="q8j" a={a} k={2} x={lerp(1060, 980, k)} y={1150 - bob} s={2.5} {...JESUS2} expr="sorri" vira={-0.35} maoE={[-90, -150]} maoD={[66, -128]} />
    <BracoEstica38 de={[1420, 885]} ate={[lerp(1360, 1180, k), lerp(900, 1030, k)]} manga="#8fb0c4" w={70} />
    <Ov id="q8o" a={a} k={1} x={430} y={1090} s={2} expr="surpresa" vira={0.55} olho={[24, -2]} ss={[0.92 + 0.03 * s_(a * 8), 1.05]} maoE={[-60, -150]} maoD={[60, -150]} />
  </g>
</V>; };
// 9 — tocou só na roupa (BATIDA)
const c9 = (a: number) => { const k = Easing.in(Easing.quad)(k01(a, C.p9, TOQUE)), on = a >= TOQUE, g = salta(a, TOQUE, 0.3, 1.6); return <V>
  <Praca38 a={a} />
  {on && <><g transform={`translate(930 790) scale(${g})`}><circle r={330} fill="#ffe27a" opacity={0.85} filter="url(#bri2)" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + a * 25})`} d="M-22 -150 L0 -520 L22 -150 Z" fill="#fff0a8" opacity={0.85} />)}</g></>}
  <g filter="url(#t2)">
    <g transform="translate(1210 870)"><BarraJesus38 a={a} /></g>
    <BracoEstica38 de={[-120, 1180]} ate={[lerp(610, 922, k), lerp(930, 792, k)]} manga="#8fb0c4" w={165} />
    <Ov id="q9o" a={a} k={1} x={1720} y={1080} s={1.65} expr={on ? "surpresa" : "firme"} vira={-0.55} olho={[-24, -4]} incl={-7} pulo={on ? 30 * s_(Math.PI * k01(a, TOQUE, TOQUE + 0.4)) : 0} maoE={on ? [-112, -200] : [-60, -100]} maoD={on ? [70, -170] : [40, -100]} />
  </g>
  {on && <Brilhos a={a * 2} pts={[[790, 640, 34], [1040, 690, 28], [880, 930, 30], [1100, 850, 24], [760, 800, 22]]} />}
  <Impacto a={a} de={TOQUE} x={930} y={790} r={230} n={14} />
</V>; };
// 10 — e sarou na hora
const c10 = (a: number) => { const k = suave(a, C.p10, C.p10 + 0.45), pulo = salta(a, C.p10 + 0.02, 0.3, 1.8); return <V>
  <FundoRaios a={a} cx={1150} cy={580} /><LUZ x={1150} y={600} />
  <g filter="url(#t2)">
    <Ps id="q10m" a={a} k={2} x={1170} y={lerp(1800, 1730, pulo)} s={3.8} {...DOENTE38} pele="#f2c39c" expr={a > C.p10 + 0.6 ? "sorri" : "espanto"} vira={0.15 * s_(a * 5)} incl={-5 * s_(a * 4)} maoE={[-96, -196 - 14 * k]} maoD={[96, -196 - 14 * k]}
      frente={<g opacity={0.8 * k}>{[-36, 36].map((x) => <ellipse key={x} cx={x} cy={-280} rx={13} ry={8} fill="#f2968a" />)}</g>} />
    <Ov id="q10o" a={a} k={1} x={430} y={1085} s={2.3} expr="ri" vira={0.5} olho={[20, -12]} pulo={24 * abs(s_(a * 9))} maoE={[-104, -200]} maoD={[108, -200]} />
  </g>
  <Brilhos a={a} pts={[[760, 420, 34], [1570, 380, 30], [1640, 780, 34], [720, 760, 26]]} />
  <Placa x={1520} y={190} w={560} rot={3} linhas={[["*SAROU!*", 140]]} s={salta(a, C.p10 + 0.18, 0.22, 1.7)} />
</V>; };
// 11 — dava pra sair quietinha: na ponta do pé com a ovelha
const c11 = (a: number) => { const u = k01(a, C.p11, C.p12), p = abs(s_(a * 6.5)); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    {povo(a, "q11p", [[120, 850, 1.3, 0], [580, 830, 1.25, 3], [760, 850, 1.3, 1]], { vira: -0.4 })}
    <Ps id="q11j" a={a} k={4} x={350} y={870} s={1.5} {...JESUS2} expr="calmo" vira={-0.4} />
    <Ps id="q11m" a={a} k={2} x={lerp(980, 1290, u)} y={1270 - 34 * p} s={2.75} {...DOENTE38} expr="sorri" vira={0.4} rot={3 * s_(a * 6.5)} maoE={[-92, -176]} maoD={[92, -168]} />
    <Ov id="q11o" a={a} k={1} x={lerp(1560, 1760, u)} y={1080 - 30 * abs(s_(a * 6.5 + 1.4))} s={1.85} expr="feliz" vira={-0.3} olho={[-18, -10]} rot={-3 * s_(a * 6.5)} maoE={[-70, -110]} maoD={[14, -152]} />
  </g>
</V>; };
// 12 — só que Jesus parou: a rua inteira congela
const c12 = (a: number) => { const t = Math.min(a, M.parou), on = a >= M.parou; return <V>
  <Praca38 a={t} />{on && <LUZ x={820} y={520} rx={520} ry={520} />}
  <g filter="url(#t2)">
    {povo(t, "q12p", [[220, 1060, 2.1, 0], [1330, 1030, 2.0, 2], [1760, 1100, 2.2, 3]], { expr: on ? "espanto" : "calmo" })}
    <Ps id="q12j" a={a} k={2} x={790 + (on ? 0 : -60 + 60 * k01(a, C.p12, M.parou))} y={1360 - (on ? 0 : 12 * abs(s_(a * 7)))} s={2.95} {...JESUS2} expr={on ? "calmo" : "sorri"} vira={on ? 0.45 : -0.2} maoE={[-66, -128]} maoD={on ? [118, -232] : [66, -128]} />
    <Ov id="q12o" a={t} k={1} x={1500} y={1085 - 20 * abs(s_(t * 7))} s={2} expr={on ? "surpresa" : "feliz"} vira={-0.5} olho={[-22, -16]} rot={on ? -9 : 0} maoE={[-108, -180]} maoD={[100, -90]} />
  </g>
  <Placa x={1430} y={190} w={680} rot={-3} linhas={[["*PAROU!*", 170]]} s={salta(a, M.parou, 0.2, 1.8)} />
</V>; };
// 13 — quem encostou em mim?
const c13 = (a: number) => { const fala = a > M.quem - 0.05 && a < wf("I2d", "mim"), olha = s_((a - C.p13) * 2.6); return <V>
  <Rua38 a={a} /><LUZ x={700} y={560} />
  <g filter="url(#t2)">
    <Ps id="q13j" a={a} k={2} x={680} y={1720} s={3.85} {...JESUS2} expr={fala ? "fala" : "calmo"} boca={boca(a, "I2d")} vira={0.45 * olha} incl={3 * olha} maoE={[-70, -130]} maoD={[80, -150]} />
    <Ov id="q13o" a={a} k={1} x={1520} y={1085} s={2} expr="surpresa" vira={-0.5 * olha} olho={[-20 * olha, -8]} incl={8 * s_(a * 2.6 + 1)} maoE={[-70, -100]} maoD={[62, -232]} />
  </g>
  <Balao x={1350} y={350} w={820} h={330} txt={["QUEM ENCOSTOU", "EM *MIM?*"]} tam={90} ponta={[940, 690]} s={salta(a, M.quem - 0.1, 0.25)} />
</V>; };
// 14 — os discípulos: ué (todo mundo espremido, ovelha no meio)
const c14 = (a: number) => { const ap = abs(s_((a - C.p14) * 6)), ue = a >= M.ue - 0.08; return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">
    <Ps id="q14c" a={a} k={5} x={1010} y={1180} s={2.7} {...DISC38[2]} expr={ue ? "espanto" : "calmo"} vira={-0.3} incl={5 * s_(a * 5)} />
    <Ps id="q14a" a={a} k={2} x={470 + 45 * ap} y={1570} s={3.3} {...DISC38[0]} expr={ue ? "espanto" : "calmo"} vira={0.45} rot={8} maoE={[-70, -150]} maoD={ue ? [96, -218] : [66, -140]} />
    <Ps id="q14b" a={a} k={3} x={1490 - 45 * ap} y={1560} s={3.25} {...DISC38[1]} expr={ue ? "fala" : "calmo"} vira={-0.45} rot={-8} maoE={ue ? [-96, -218] : [-66, -140]} maoD={[70, -150]} />
    <Ov id="q14o" a={a} k={1} x={975} y={1085} s={2.1} ss={[0.82 - 0.1 * ap, 1.06 + 0.06 * ap]} expr={ue ? "chora" : "surpresa"} vira={0.3 * s_(a * 4)} incl={6 * s_(a * 6)} maoE={[-90, -200]} maoD={[90, -200]} />
  </g>
  <Balao x={1520} y={220} w={440} h={230} txt={["*UÉ?!*"]} tam={130} ponta={[1500, 500]} s={salta(a, M.ue - 0.08, 0.22, 2)} />
</V>; };
// 15 — tá todo mundo apertando o senhor
const c15 = (a: number) => { const ap = abs(s_((a - C.p15) * 5.5)); const ap_ = (d: number) => d * 46 * ap; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    {povo(a, "q15t", [[150, 830, 1.55, 3], [430, 800, 1.5, 4], [700, 820, 1.55, 5], [1230, 800, 1.5, 0], [1500, 830, 1.55, 1], [1780, 800, 1.5, 2]])}
    {[[250, 1, 1], [1700, 4, -1], [590, 2, 1]].map(([x, n, d], i) => <Ps key={i} id={`q15f${i}`} a={a + i} k={i + 3} x={x + ap_(d)} y={1180} s={2.35} {...POVO35[n]} expr="sorri" vira={0.45 * d} rot={d * 9} maoE={[d > 0 ? -60 : -110, -170]} maoD={[d > 0 ? 110 : 60, -170]} />)}
    <Ps id="q15j" a={a} k={2} x={950 + 12 * s_(a * 5.5)} y={1170} s={2.6} ss={[1 - 0.05 * ap, 1 + 0.03 * ap]} {...JESUS2} expr="sorri" vira={0.3} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ps id="q15p" a={a} k={4} x={1350 - ap_(1)} y={1200} s={2.5} {...DISC38[0]} expr="fala" vira={-0.45} rot={-6} maoE={[-118, -200]} maoD={[112, -215]} />
    <Ov id="q15o" a={a} k={1} x={390 + ap_(1)} y={1085} s={1.6} ss={[0.86 - 0.08 * ap, 1.06]} expr="ri" vira={0.45} olho={[18, -14]} maoE={[-80, -190]} maoD={[80, -190]} />
  </g>
</V>; };
// 16 — ela veio tremendo, de joelhos
const c16 = (a: number) => { const desce = suave(a, C.p16 + 0.15, C.p16 + 0.75), tr = 7 * s_(a * 38); return <V>
  <Praca38 a={a} /><LUZ x={1180} y={620} o={0.6} />
  <g filter="url(#t2)">
    {povo(a, "q16p", [[190, 880, 1.4, 1], [800, 860, 1.35, 4], [1740, 880, 1.4, 0]], { expr: "espanto" })}
    <g transform={`translate(${1210 + tr} ${lerp(1090, 1270, desce)}) scale(3.3)`}><Ajoelha38 id="q16m" a={a} {...DOENTE38} expr="chora" vira={-0.4} incl={7} lagrima={0.4} maoE={[-22, -210]} maoD={[22, -210]} /></g>
    <Ov id="q16o" a={a} k={1} x={520} y={1085} s={2.25} expr="doce" vira={0.5} olho={[22, -10]} incl={8} maoE={[-60, -90]} maoD={[124, -168]} />
  </g>
</V>; };
// 17 — achou que ia levar bronca (o que ela imagina)
const c17 = (a: number) => { const k = salta(a, C.p17 + 0.05, 0.3, 1.3), br = salta(a, M.bronca - 0.15, 0.2, 2); return <V>
  <FundoRaios a={a} cx={500} cy={640} />
  <g transform={`translate(1330 390) scale(${k})`}><Nuvem38 /></g>
  {[[760, 560, 22], [850, 510, 34]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * k} fill="#fffdf6" stroke="#3b2416" strokeWidth={6} />)}
  {k > 0.6 && <><clipPath id="q17c"><ellipse cx={1330} cy={390} rx={350} ry={200} /></clipPath><g clipPath="url(#q17c)"><g filter="url(#t2)">{[1, 3, 2].map((n, i) => <Ps key={n} id={`q17h${i}`} a={a + i} k={i + 3} x={1130 + i * 200} y={i === 1 ? 940 : 915} s={1.7 + (i === 1 ? 0.15 * br : 0)} {...HOMENS38[n]} expr={a > M.bronca - 0.15 ? "fala" : "firme"} vira={-0.4} rot={3 * s_(a * 14 + i) * br} maoE={[-96, -215]} maoD={[50, -130]} />)}</g>{br > 0 && [[1075, 390, -12], [1590, 390, 12]].map(([x, y, r]) => <text key={x} transform={`translate(${x} ${y}) rotate(${r + 4 * s_(a * 14)}) scale(${br})`} y={45} fontSize={150} fill="#c8392b" stroke="#3b2416" strokeWidth={5} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>!</text>)}</g></>}
  <g filter="url(#t2)">
    <Ps id="q17m" a={a} k={2} x={470 + 4 * s_(a * 36)} y={1530} s={3.3} {...DOENTE38} expr={a > M.bronca - 0.15 ? "chora" : "triste"} vira={0.35} olho={[14, -18]} incl={-8} maoE={[-24, -200]} maoD={[24, -200]} />
    <Ov id="q17o" a={a} k={1} x={1360} y={1090} s={1.65} expr="firme" vira={-0.45 + 0.25 * s_(a * 9)} olho={[-20, -10]} maoE={[-124, -172]} maoD={[60, -90]} />
  </g>
</V>; };
// 18 — e Jesus... se abaixa (por cima do ombro dela)
const c18 = (a: number) => { const d = suave(a, C.p18, C.p19 - 0.25); return <V>
  <Praca38 a={a} /><LUZ x={820} y={600} />
  <g filter="url(#t2)">
    <g transform={`translate(830 ${lerp(1040, 1260, d)}) scale(3.45)`}><Ajoelha38 id="q18j" a={a} {...JESUS2} expr="sorri" vira={0.4} incl={5 * d} maoE={[-60, -196]} maoD={[110, -200]} /></g>
    <Ov id="q18o" a={a} k={1} x={260} y={1080} s={1.6} expr="doce" vira={0.5} olho={[20, -14]} maoE={[-30, -120]} maoD={[30, -124]} />
    <g transform={`translate(${1600 + 5 * s_(a * 34)} 720) scale(1.2)`}><Costas38 /></g>
  </g>
</V>; };
// 19 — "Filha, a sua fé te curou."
const c19 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={620} /><LUZ x={960} y={680} rx={800} />
  <g filter="url(#t2)">
    <g transform="translate(570 1265) scale(3.4)"><Ajoelha38 id="q19j" a={a} {...JESUS2} expr={a > M.filha && a < wf("J3", "curou") ? "fala" : "sorri"} boca={boca(a, "J3")} vira={0.45} incl={4 + s_(a * 2)} maoE={[-60, -196]} maoD={[96, -200]} /></g>
    <g transform="translate(1420 1290) scale(3.2)"><Ajoelha38 id="q19m" a={a} {...DOENTE38} expr={a > M.filha + 0.9 ? "sorri" : "chora"} vira={-0.45} incl={5 - 6 * suave(a, M.filha + 0.6, M.filha + 1.2)} lagrima={0.7} /></g>
    <Ov id="q19o" a={a} k={1} x={990} y={1085} s={1.5} expr={a > M.filha + 0.9 ? "ri" : "surpresa"} vira={-0.3} olho={[-14, -18]} maoE={[-44, -130]} maoD={[44, -130]} />
  </g>
  <Placa x={1420} y={230} w={780} rot={-3} linhas={[["*FILHA*", 230]]} s={salta(a, M.filha - 0.06, 0.25, 1.9)} />
</V>;
// 20 — Filha: ele a levanta pela mão
const c20 = (a: number) => { const u = suave(a, C.p20 + 0.1, C.p20 + 1.1), mh = lerp(1040, 900, u); return <V>
  <Praca38 a={a} /><LUZ x={1000} y={520} />
  <g filter="url(#t2)">
    <Ps id="q20j" a={a} k={2} x={680} y={1390} s={2.9} {...JESUS2} expr="sorri" vira={0.45} incl={4} maoE={[-66, -128]} maoD={[122, (mh - 1390) / 2.9]} />
    <Ps id="q20m" a={a} k={3} x={1360} y={mh + 150 * 2.8} s={2.8} {...DOENTE38} expr={u > 0.7 ? "sorri" : "chora"} vira={-0.45} incl={-4} maoE={[-116, -150]} maoD={[40, -150]} />
    <Ov id="q20o" a={a} k={1} x={1760} y={1085} s={1.6} expr="ri" vira={-0.5} olho={[-22, -14]} pulo={18 * abs(s_(a * 7))} maoE={[-90, -200]} maoD={[80, -200]} />
  </g>
</V>; };
// 21 — nos evangelhos, a única que ele chama assim
const c21 = (a: number) => <V>
  <FundoRaios a={a} cx={520} cy={580} /><LUZ x={520} y={600} />
  <g transform={`translate(1360 ${lerp(1500, 460, salta(a, C.p21 - 0.05, 0.35, 1.1))})`}><Folha26 titulo="EVANGELHOS" linhas={[{ txt: "*FILHA*", tam: 190 }, { txt: "SÓ ELA", tam: 110, m: suave(a, M.unica - 0.1, M.unica + 0.4) }]} h={620} w={820} rot={2} /></g>
  <g filter="url(#t2)">
    <Ps id="q21m" a={a} k={2} x={470} y={1660} s={3.7} {...DOENTE38} expr={a > M.unica ? "sorri" : "calmo"} vira={0.4} olho={[18, -6]} incl={-4 + 3 * s_(a * 2.4)} maoE={[-40, -196]} maoD={[30, -196]} />
    <Ov id="q21o" a={a} k={1} x={1010} y={1085} s={1.5} expr="feliz" vira={0.3} olho={[14, -18]} maoE={[-60, -100]} maoD={[112, -196]} />
  </g>
</V>;
// 22 — ela queria sair sem ninguém ver
const c22 = (a: number) => { const u = suave(a, C.p22, C.p23), p = abs(s_(a * 6)); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="q22j" a={a} k={2} x={520} y={1250} s={2.65} {...JESUS2} expr="sorri" vira={0.45} maoE={[-66, -128]} maoD={[124, -196 + 8 * s_(a * 5)]} />
    <Ps id="q22m" a={a} k={3} x={lerp(1370, 1600, u)} y={1180 - 30 * p} s={2.55} {...DOENTE38} expr="triste" vira={-0.55} olho={[-20, 4]} rot={4} maoE={[-30, -190]} maoD={[76, -160]} />
    <Ov id="q22o" a={a} k={1} x={1000} y={1080} s={1.75} expr="fala" vira={0.45} olho={[22, -12]} incl={6} maoE={[-70, -100]} maoD={[126, -176]} />
  </g>
  <Poeira x={lerp(1350, 1560, u)} y={1150} a={a} de={C.p22 + 0.3} s={1} />
</V>; };
// 23 — e ele fez questão que todo mundo ouvisse: o povo aplaude e a etiqueta sai
const c23 = (a: number) => { const t0 = M.fez + 0.55, k = suave(a, t0, t0 + 0.6), pl = abs(s_(a * 11)); return <V>
  <Praca38 a={a} /><LUZ x={960} y={560} />
  <g filter="url(#t2)">
    {[[170, 1090, 2.0, 1], [1600, 1070, 2.0, 2], [1830, 1140, 2.15, 4], [730, 900, 1.5, 5], [1260, 900, 1.5, 0]].map(([x, y, s, n], i) => <Ps key={i} id={`q23p${i}`} a={a + i} k={i + 3} x={x} y={y - 12 * abs(s_(a * 6 + i))} s={s} {...POVO35[n]} expr="sorri" vira={x < 960 ? 0.4 : -0.4} maoE={[-13 - 26 * pl, -206]} maoD={[13 + 26 * pl, -206]} />)}
    <Ps id="q23j" a={a} k={2} x={500} y={1270} s={2.55} {...JESUS2} expr="sorri" vira={0.45} maoE={[-70, -130]} maoD={[122, -180]} />
    <Ps id="q23m" a={a} k={3} x={1010} y={1330} s={2.75} {...DOENTE38} expr="sorri" vira={-0.15} incl={3 * s_(a * 3)} maoE={[-70, -128]} maoD={[70, -128]} />
    <Ov id="q23o" a={a} k={1} x={1420} y={1085} s={1.8} expr={a > t0 + 0.4 ? "ri" : "firme"} vira={-0.45} olho={[-22, -8]} pulo={a > t0 + 0.6 ? 26 * abs(s_(a * 8)) : 0} maoE={[-120, -160]} maoD={[80, -130]} />
    <g transform={`translate(${lerp(1010, 1205, k)} ${lerp(850, 795, k) - 120 * s_(Math.PI * k)}) rotate(${-6 + 26 * k}) scale(${lerp(0.95, 0.6, k)})`}><Etiqueta38 txt="IMPURA" /></g>
  </g>
  {a > t0 && <Brilhos a={a} pts={[[850, 800, 30], [1150, 560, 26], [860, 450, 24]]} />}
</V>; };
// 24 — hoje: sorrindo na sala, com o coração machucado escondido
const c24 = (a: number) => <V>
  <Sala33 />
  <g filter="url(#t2)">
    <g transform={`translate(1455 ${893 + 6 * s_(a * 3)}) rotate(12)`}><Curativo38 s={1.25} /></g>
    <Nair id="q24n" a={a} k={2} x={1080} y={1650} s={3.5} expr={a > M.se + 1.4 ? "calmo" : "sorri"} vira={-0.15} incl={3 * s_(a * 2)} maoE={[-70, -140]} maoD={[100, -172 - 1.7 * s_(a * 3)]} />
    <Ov id="q24o" a={a} k={1} x={380} y={1085} s={2.2} expr="triste" vira={0.5} olho={[22, -4]} incl={9} maoE={[-60, -90]} maoD={[70, -100]} />
  </g>
</V>;
// 25 — até dentro da sua casa: Jesus já está olhando
const c25 = (a: number) => <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} /><LUZ x={600} y={560} />
  <g filter="url(#t2)">
    <Ps id="q25j" a={a} k={2} x={590} y={1660} s={3.55} {...JESUS2} expr="calmo" vira={0.55} olho={[20, 4]} incl={5 + 2 * suave(a, C.p25, C.p25 + 1)} maoE={[-66, -128]} maoD={[80, -150]} />
    <Nair id="q25n" a={a} k={3} x={1490} y={1140} s={2.2} expr="sorri" vira={0.3 * s_(a * 3)} maoE={[-60, -140]} maoD={[86, -160]} />
    <g transform="translate(1720 790) rotate(10) scale(0.7)"><Curativo38 /></g>
    <Ov id="q25o" a={a} k={1} x={1145} y={1080} s={1.6} expr="doce" vira={-0.4} olho={[-18, -16]} maoE={[-112, -190]} maoD={[60, -90]} />
  </g>
</V>;
// 26 — ele já sentiu: abraço
const c26 = (a: number) => { const u = suave(a, C.p26, C.p26 + 0.45); return <V>
  <FundoRaios a={a} cx={900} cy={600} /><LUZ x={960} y={620} rx={760} />
  <g filter="url(#t2)">
    <Ps id="q26j" a={a} k={2} x={lerp(640, 760, u)} y={1560} s={3.25} {...JESUS2} expr="olhos-fechados" vira={0.3} incl={7 * u} maoE={[-60, -140]} maoD={[132, -200]} />
    <Nair id="q26n" a={a} k={3} x={lerp(1280, 1180, u)} y={1560} s={2.95} expr={a > M.sentiu ? "sorri" : "chora"} vira={-0.35} incl={-8 * u} lagrima={0.6} maoE={[-70, -150]} maoD={[30, -160]} />
    <g transform={`translate(${lerp(1420, 1340, u)} ${lerp(975, 930, u)}) rotate(24)`} opacity={k01(a, C.p26 + 0.2, C.p26 + 0.35)} fill="#ecbd96" stroke="#3b2416" strokeWidth={8} strokeLinejoin="round"><path d="M-46 -30 Q-10 -44 22 -34 L52 -30 Q66 -18 50 -12 L58 -8 Q70 6 52 12 L54 16 Q62 30 44 34 L4 36 Q-30 40 -46 26 Z" /><path d="M18 -12 L50 -12 M18 12 L52 12" fill="none" strokeLinecap="round" /></g>
    <Ov id="q26o" a={a} k={1} x={1690} y={1085} s={1.9} expr="chora" vira={-0.45} olho={[-20, -10]} incl={-7} maoE={[-56, -112]} maoD={[36, -112]} />
    <g transform={`translate(1668 ${872 + 6 * s_(a * 4)}) scale(0.72)`}><Curativo38 cara="feliz" /></g>
  </g>
</V>; };

const P = (de: number, cena: Plano["cena"], cam: Plano["cam"] = push(1.0, 1.05), extra: Partial<Plano> = {}): Plano => ({ de, cena, cam, ...extra });
export const PLANOS_4: Plano[] = [
  P(INI.i2, c1, push(1.0, 1.05, 960, 540, 1020, 560), { virada: true }),
  P(C.p2, c2, push(1.0, 1.08, 960, 540, 900, 640)),
  P(C.p3, c3),
  P(C.p4, c4, push(1.0, 1.04)),
  P(C.p5, c5, push(1.0, 1.06, 960, 540, 1100, 600)),
  P(C.p6, c6, push(1.07, 1.0, 960, 620, 960, 540)),
  P(C.p7, c7),
  P(C.p8, c8, push(1.0, 1.06, 960, 540, 1100, 640)),
  P(C.p9, c9, push(1.0, 1.08, 960, 540, 930, 700), { tremor: (a) => tremor(a, [TOQUE], 14, 0.35) }),
  P(C.p10, c10),
  P(C.p11, c11, push(1.0, 1.03)),
  P(C.p12, c12, push(1.0, 1.04, 960, 540, 850, 520)),
  P(C.p13, c13, push(1.0, 1.06, 960, 540, 850, 540)),
  P(C.p14, c14, push(1.0, 1.04), { tremor: (a) => tremor(a, [M.ue], 8, 0.3) }),
  P(C.p15, c15, push(1.06, 1.0, 960, 600, 960, 540)),
  P(C.p16, c16, push(1.0, 1.05, 960, 540, 1100, 600)),
  P(C.p17, c17, push(1.0, 1.04)),
  P(C.p18, c18),
  P(C.p19, c19, push(1.0, 1.05, 960, 540, 960, 580)),
  P(C.p20, c20, push(1.0, 1.04)),
  P(C.p21, c21),
  P(C.p22, c22, push(1.0, 1.03)),
  P(C.p23, c23),
  P(C.p24, c24, push(1.0, 1.05, 960, 540, 1100, 620)),
  P(C.p25, c25, push(1.0, 1.05, 960, 540, 800, 540)),
  P(C.p26, c26),
];
export const APOIO_4: Ap[] = [
  { t: M.escond - 0.1, txt: "ENCOSTOU *ESCONDIDO*", ate: C.p3 - 0.05 },
  { t: M.roupa - 0.05, txt: "SÓ NA *ROUPA*", ate: C.p10 - 0.05 },
  { t: M.ta, txt: "TODO MUNDO *APERTANDO*", ate: C.p16 - 0.08 },
  { t: M.bronca - 0.3, txt: "IA LEVAR *BRONCA?*", ate: C.p18 - 0.05 },
  { t: M.ele, txt: "ELE JÁ *SENTIU*", ate: INI.i3 - 0.05 },
];
export const SFX_4: Sfx[] = [
  { t: C.p2, sfx: "whoosh", forca: 0.3 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p3 + 0.2 + i * 0.28, sfx: "pagina", forca: 0.3 })),
  ...[0, 1, 2].map((i) => ({ t: C.p4 + 0.2 + i * 0.4, sfx: "pop", forca: 0.24 })), { t: M.impura - 0.08, sfx: "carimbo", forca: 0.45 },
  { t: C.p6 + 0.1, sfx: "vento", forca: 0.25 }, { t: TOQUE, sfx: "coral_brilho", forca: 0.55 }, { t: C.p10 + 0.1, sfx: "pop", forca: 0.45 },
  { t: M.parou, sfx: "baque", forca: 0.4 }, { t: M.quem - 0.1, sfx: "pop", forca: 0.3 }, { t: M.ue - 0.08, sfx: "pop", forca: 0.5 }, { t: C.p16, sfx: "whoosh", forca: 0.25 },
  { t: C.p17 + 0.05, sfx: "pop", forca: 0.3 }, { t: M.filha - 0.05, sfx: "coral_brilho", forca: 0.45 }, { t: C.p21, sfx: "pagina", forca: 0.4 }, { t: M.fez + 0.55, sfx: "whoosh", forca: 0.4 }, { t: C.p26, sfx: "coral_brilho", forca: 0.35 },
];
