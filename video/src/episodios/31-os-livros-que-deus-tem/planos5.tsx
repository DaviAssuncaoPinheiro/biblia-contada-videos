// Ep. 31 — PARTE 5, item 3 "O QUE VOCÊ FEZ" (I3–I3g + J1): o livro vermelho · Ap 20:12 · a lista · Cl 2:14 · o ladrão · "hoje" · a página vira · na mão de quem?
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Campo27, Cruz31, Folha26, FundoRaios, JESUS2, LADRAO31, Lista31, Livro31, LivroFechado31, Lupa26, MaoDeus30, PAULO30, Pena31, Placa, PortaCeu, Rafa, Ref26 } from "./kit31";
import { Celular5, Cruzes5, Fita5, MinhaLista5, Palma5 } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  livro: w("I3", "livro"), esse: w("I3b", "Esse"), frio: w("I3b", "frio"), apoc: w("I3b", "Apocalipse"), julg: w("I3b", "julgado"), pelo: w("I3b", "pelo"), escr: w("I3b", "escrito"),
  tudo: w("I3b", "Tudo"), ate: w("I3b", "Até"), apagou: w("I3b", "apagou"), cel: w("I3b", "celular"),
  so: w("I3c", "Só"), jesus: w("I3c", "Jesus"), divida: w("I3c", "dívida"), col: w("I3c", "Colossenses"), ele: w("I3c", "ele"), riscou: w("I3c", "riscou"), pregou: w("I3c", "pregou"), cruz: w("I3c", "cruz"),
  lado: w("I3d", "Do"), ladrao: w("I3d", "ladrão"), pag: w("I3d", "Página"), boa: w("I3d", "boa"), elefalou: w("I3d", "Ele"), lembra: w("I3d", "lembra"),
  naoleu: w("I3e", "E"), leu: w("I3e", "leu"), resp: w("I3e", "Ele"), hoje: w("J1", "Hoje"), comigo: w("J1", "comigo"),
  uma: w("I3f", "Uma"), pagina: w("I3f", "página"), virou: w("I3f", "virou"),
  entao: w("I3g", "Então"), tam: w("I3g", "tamanho"), namao: w("I3g", "É", 2), quem: w("I3g", "quem"), deixou: w("I3g", "deixou"),
};
const C = {
  p1: INI.i3, p2: D(M.esse - 0.1), p3: D(M.apoc - 0.08), p4: D(M.pelo - 0.1), p5: D(M.tudo - 0.1), p6: D(M.ate + 0.4), p7: D(M.so - 0.08), p8: D(M.col - 0.1),
  p9: D(M.ele - 0.08), p10: D(M.pregou - 0.14), p11: D(M.lado - 0.06), p12: D(M.pag - 0.08), p13: D(M.elefalou - 0.08), p14: D(M.naoleu - 0.06), p15: D(M.resp - 0.08),
  p16: D(M.comigo - 0.1), p17: D(M.uma - 0.08), p18: D(M.entao - 0.08), p19: D(M.namao - 0.08),
};
const Gota: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -34 Q28 6 14 22 Q0 36 -14 22 Q-28 6 0 -34 Z" fill="#9fd0e6" stroke={L} strokeWidth={4} />;
const Fundo: React.FC<{ a: number; cx?: number; cy?: number }> = ({ a, cx = 1200, cy = 560 }) => <><FundoRaios a={a} cx={cx} cy={cy} /><ellipse cx={cx} cy={cy} rx={760} ry={520} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" /></>;
/** monte claro de dia */
const Monte: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cfe8ef" /><ellipse cx={960} cy={480} rx={1100} ry={560} fill="#fdf3cf" opacity={0.9} filter="url(#bri2)" />
  <circle cx={1760} cy={130} r={74} fill="#f8d675" stroke={L} strokeWidth={4.5} />{[[520, 150], [1180, 100]].map(([x, y], i) => <path key={i} transform={`translate(${x + 14 * s_(a * 0.6 + i)} ${y})`} d="M-120 30 Q-140 -20 -70 -20 Q-50 -80 20 -54 Q90 -76 96 -16 Q160 -10 130 30 Z" fill="#fffdf6" stroke={L} strokeWidth={4} />)}
  <path d="M-200 820 Q300 690 800 730 Q1200 560 1600 650 Q1900 690 2120 640 L2120 1300 L-200 1300 Z" fill="#e8cf96" stroke={L} strokeWidth={5} />
  <path d="M-200 930 Q500 820 1100 880 Q1600 930 2120 840 L2120 1300 L-200 1300 Z" fill="#d9b573" stroke={L} strokeWidth={5} />
  {[[140, 960], [760, 1010], [1300, 940], [1780, 990]].map(([x, y]) => <path key={x} d={`M${x} ${y} q-6 -34 -22 -46 M${x} ${y} q2 -40 6 -56 M${x} ${y} q12 -30 28 -40`} fill="none" stroke="#8fa862" strokeWidth={8} strokeLinecap="round" />)}
</g>;

// ---------------------------------------------------------------- P1 — o livro vermelho cai e treme o chão
const c1 = (a: number) => { const t = M.livro, k = Easing.in(Easing.quad)(k01(a, t - 0.4, t)), d = a > t ? Math.exp(-7 * (a - t)) : 0, susto = a > t; return <V>
  <Campo27 id="p5k1" />
  <g filter="url(#t2)">
    <ellipse cx={1230} cy={925} rx={130 + 180 * k} ry={34} fill={L} opacity={0.22} />
    <g transform={`translate(1230 ${lerp(a < t - 0.4 ? 190 + 12 * s_(a * 6) : 190, 565, k) + 50 * d}) rotate(${lerp(-8, 2, k)}) scale(${1.38 * (1 + 0.1 * d)} ${1.38 * (1 - 0.12 * d)})`}><LivroFechado31 qual="fez" n="3" titulo={["O QUE", "VOCÊ FEZ"]} /></g>
    <Ov id="p5o1" a={a} k={1} x={470} y={1180} s={2.7} expr={susto ? "medo" : "surpresa"} vira={0.6} olho={[20, susto ? -2 : -16]} pulo={a > t && a < t + 0.3 ? 40 * s_(Math.PI * (a - t) / 0.3) : 0} ss={amassa(a, [t + 0.3, t + 0.75], 0.12, 0.35)} maoE={[-34, -92]} maoD={[36, -94]} />
  </g>
  {a > t + 0.35 && <Gota x={668 + 4 * s_(a * 30)} y={560 + 120 * k01(a, t + 0.35, t + 1.4)} s={1.6} />}
  {susto && <><Impacto a={a} de={t} x={1230} y={920} r={460} n={14} /><Poeira a={a} de={t} x={940} y={920} s={1.6} /><Poeira a={a} de={t} x={1520} y={920} s={1.6} /></>}
</V>; };
// ---------------------------------------------------------------- P2 — frio na barriga; o livro dá um sorrisinho
const c2 = (a: number) => { const tr = 5 * s_(a * 34) * suave(a, M.frio - 0.3, M.frio); return <V>
  <Fundo a={a} cx={900} />
  <g filter="url(#t2)">
    <g transform={`translate(1400 ${600 - 10 * abs(s_(a * 3))}) rotate(${5 + 2 * s_(a * 3)})`}><LivroFechado31 qual="fez" s={1.3} cara="feliz" titulo={["O QUE", "VOCÊ FEZ"]} /></g>
    <Ov id="p5o2" a={a} k={1} x={650 + tr} y={1310} s={3.5} expr="medo" vira={0.5} olho={[20, -6]} incl={-4} maoE={[-22, -62 + tr]} maoD={[24, -60 - tr]} />
  </g>
  <g stroke="#7fb6cf" strokeWidth={10} fill="none" strokeLinecap="round">{[-1, 1].map((l) => [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M${650 + l * (300 + 12 * s_(a * 9 + i))} ${930 + i * 70} q${l * 24} -18 ${l * 48} 0 t${l * 48} 0`} />))}</g>
  <Gota x={925} y={520 + 140 * k01(a, C.p2, C.p3)} s={1.7} />
</V>; };
// ---------------------------------------------------------------- P3 — Apocalipse 20:12
const c3 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3, C.p3 + 0.4)); return <V>
  <Fundo a={a} cx={1300} />
  <g transform={`translate(1310 ${lerp(1500, 580, ent)})`}><Folha26 titulo="APOCALIPSE 20:12" linhas={[{ txt: "PELO QUE TÁ", tam: 130, m: suave(a, M.julg - 0.1, M.julg + 0.4) }, { txt: "*ESCRITO*", tam: 170 }]} h={720} w={1000} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="p5o3" a={a} k={1} x={380} y={1240} s={2.85} expr={a > M.julg ? "medo" : "surpresa"} vira={0.6} olho={[20, -6]} incl={3 + 3 * s_(a * 2.6)} maoE={[-56, -90]} maoD={[112, -168 + 8 * s_(a * 4)]} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — tá escrito ali: a pena escreve sozinha no livro vermelho
const Rabisco: React.FC<{ k: number }> = ({ k }) => <g>{Array.from({ length: 6 }, (_, i) => { const u = k01(k * 6, i, i + 1); return u > 0 ? <path key={i} d={`M-170 ${-200 + i * 82} q45 -9 90 0 t90 0 t90 0 t60 0`} fill="none" stroke="#8d5a45" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 2`} /> : null; })}</g>;
const c4 = (a: number) => { const n = lerp(0.1, 1, k01(a, C.p4, C.p5 - 0.2)), li = Math.min(5, Math.floor(n * 6)), u = Math.min(1, n * 6 - li); return <V>
  <Fundo a={a} cx={1180} />
  <g filter="url(#t2)">
    <g transform="translate(1170 600)"><Livro31 qual="fez" a={a} s={1.28} luz={0.4} esq={<Rabisco k={1} />} dir={<Rabisco k={n} />} /></g>
    <g transform={`translate(${1170 + 1.28 * (80 + 340 * u)} ${600 + 1.28 * (-210 + li * 82) + 7 * s_(a * 30)})`}><Pena31 s={1.4} rot={4} /></g>
    <Ov id="p5o4" a={a} k={1} x={300} y={1260} s={2.5} expr="medo" vira={0.7} olho={[22, -4]} incl={4 + 5 * suave(a, M.escr - 0.2, M.escr + 0.2)} maoE={[-50, -90]} maoD={[78, -120]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — TUDO: a lista desenrola e dá a volta no Rafa
const c5 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, C.p5, M.ate + 0.25)); const atras = "M2100 700 C1800 700 1650 740 1500 760 C1400 660 800 650 700 800", frente = "M700 800 C720 960 1420 990 1500 850 C1560 760 1380 700 1200 700"; return <V>
  <Campo27 id="p5k5" />
  <g filter="url(#t2)">
    <Fita5 d={atras} k={k01(k, 0, 0.55)} />
    <Rafa id="p5r5" a={a} k={3} x={1100} y={975} s={2.1} expr="espanto" olho={[18 * s_(a * 5), 12]} maoE={[-104, -200]} maoD={[104, -206]} />
    <Fita5 d={frente} k={k01(k, 0.55, 1)} />
    <Ov id="p5o5" a={a} k={1} x={350} y={1170} s={2.2} expr="surpresa" vira={0.7} olho={[22, 8]} maoE={[-104, -170]} maoD={[100, -150]} pulo={18 * abs(s_(a * 6))} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — até o que você apagou do celular
const c6 = (a: number) => { const volta = salta(a, M.apagou - 0.05, 0.25), cai = Easing.in(Easing.quad)(k01(a, M.cel + 0.15, M.cel + 0.6)), bate = a > M.cel + 0.1; return <V>
  <Fundo a={a} cx={1220} />
  <g filter="url(#t2)">
    <g transform={`translate(${1150 + 260 * cai} ${560 + 700 * cai}) rotate(${-2 + 48 * cai + (a > M.apagou && !bate ? 1.6 * s_(a * 40) * Math.exp(-5 * (a - M.apagou)) : 0)})`}><Celular5 volta={volta} /></g>
    <Ov id="p5o6" a={a} k={1} x={520} y={1220} s={2.8} expr={bate ? "surpresa" : a > M.apagou ? "medo" : "feliz"} vira={0.6} olho={[20, -4]} incl={bate ? -9 : 0} maoE={bate ? [-110, -180] : [-52, -90]} maoD={bate ? [96, -212] : [128, -140]} />
  </g>
  {a > M.apagou - 0.05 && <><Impacto a={a} de={M.apagou} x={1420} y={520} r={180} n={10} /><g transform={`translate(1630 ${340 - 30 * k01(a, M.apagou, M.cel)}) rotate(8) scale(${salta(a, M.apagou, 0.22)})`}><text fontFamily={FONTE.titulo} fontSize={130} fill="#c8392b" stroke="#fffaf0" strokeWidth={14} paintOrder="stroke" textAnchor="middle">PLIM!</text></g></>}
</V>; };
// ---------------------------------------------------------------- P7 — Paulo conta
const c7 = (a: number) => { const g = s_(a * 9); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#f4dcae" />{[120, 420, 1800].map((x) => <path key={x} d={`M${x} -200 L${x} 900`} stroke="#e8cc98" strokeWidth={40} />)}<rect x={-200} y={900} width={2320} height={400} fill="#c99560" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <path d="M520 660 L520 270 Q760 90 1000 270 L1000 660 Z" fill="#bfe3ee" stroke={L} strokeWidth={14} strokeLinejoin="round" /><ellipse cx={760} cy={420} rx={220} ry={200} fill="#fff3bf" opacity={0.85} filter="url(#bri2)" /><path d="M526 600 Q660 520 770 590 Q880 520 994 580 L994 654 L526 654 Z" fill="#a9c77f" stroke={L} strokeWidth={4} />
    <g transform={`translate(760 610) scale(${salta(a, M.jesus - 0.05, 0.3)})`}><Cruz31 s={0.62} /></g>
    <path d="M490 668 L1030 668" stroke={L} strokeWidth={26} strokeLinecap="round" />
    <Ps id="p5pa" a={a} k={4} x={1300} y={1300} s={2.6} {...PAULO30} expr="sorri" vira={-0.4} incl={-4} olho={[-10, 14]} maoE={[-96 + 8 * g, -148 + 3 * s_(a * 18)]} maoD={[74, -130]} />
    <path d="M840 850 L1760 842 L1780 896 L820 906 Z" fill="#b9793f" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M860 900 L880 1140 M1730 896 L1710 1140" stroke={L} strokeWidth={46} /><path d="M860 900 L880 1140 M1730 896 L1710 1140" stroke="#a8693c" strokeWidth={34} />
    <path d="M890 840 L1190 828 L1210 872 L880 884 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" /><path d="M920 852 q30 -8 60 0 t60 0 M924 868 q30 -8 60 0 t60 0 t50 0" fill="none" stroke="#8d7a63" strokeWidth={6} />
    <g transform={`translate(${1300 - 2.6 * (96 - 8 * g)} ${1300 - 2.6 * 148 + 8 * s_(a * 18)})`}><Pena31 s={1} rot={8} /></g>
    <path d="M1560 844 L1550 776 Q1590 750 1630 776 L1620 844 Z" fill="#7d6aa3" stroke={L} strokeWidth={5} />
    <g transform={`translate(1650 ${480 + 8 * s_(a * 3)}) scale(${salta(a, M.divida - 0.12, 0.3)}) rotate(6)`}><Lista31 h={400} s={0.75} /></g>
    <Ov id="p5o7" a={a} k={1} x={320} y={1200} s={2.3} expr={a > M.jesus ? "doce" : "feliz"} vira={0.7} olho={[20, -4]} incl={3 * s_(a * 2.4)} maoE={[-56, -90]} maoD={[a > M.jesus ? 116 : 60, a > M.jesus ? -176 : -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — Colossenses 2:14: a lista enorme e a cruz
const c8 = (a: number) => { const d = Easing.out(Easing.back(1.1))(k01(a, C.p8, C.p8 + 0.45)); return <V>
  <Monte a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1620 930)"><Cruz31 s={1.5} /></g>
    <g transform={`translate(1070 ${lerp(-900, 200, d)}) rotate(${1.2 * s_(a * 2)})`}><Lista31 h={620} s={1.25} /></g>
    <Ov id="p5o8" a={a} k={1} x={390} y={1220} s={2.7} expr="surpresa" vira={0.6} olho={[22, -10]} incl={4} maoE={[-54, -90]} maoD={[116, -176 + 6 * s_(a * 4)]} />
  </g>
  <Ref26 x={1320} y={92} txt="CL 2:14" s={1.3 * salta(a, M.col, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P9 — ele RISCOU: a mão de Deus passa o X
const c9 = (a: number) => { const k = k01(a, M.riscou - 0.05, M.riscou + 0.5), h = 620, S = 1.35;
  const u = k <= 0.5 ? Math.min(1, k * 2) : k * 2 - 1, sx = k <= 0.5 ? -160 + 320 * u : 160 - 320 * u, sy = h * 0.24 + h * 0.58 * u;
  const chega = suave(a, C.p9, M.riscou - 0.08), sai = suave(a, M.riscou + 0.55, M.riscou + 1); return <V>
  <Monte a={a} /><ellipse cx={1100} cy={560} rx={720} ry={520} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1070 120) scale(${1 + 0.05 * (a > M.riscou ? Math.exp(-8 * (a - M.riscou)) : 0)})`}><Lista31 h={h} s={S} risca={k} /></g>
    <g transform={`translate(${1070 + S * sx + lerp(500, 0, chega) + 500 * sai} ${120 + S * sy - 200 * sai}) rotate(64)`}><MaoDeus30 a={a} s={0.62} semLuz /></g>
    <Ov id="p5o9" a={a} k={1} x={390} y={1220} s={2.7} expr={a > M.riscou + 0.25 ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} maoE={a > M.riscou + 0.4 ? [-100, -190] : [-54, -90]} maoD={a > M.riscou + 0.4 ? [104, -196] : [66, -100]} pulo={a > M.riscou + 0.4 ? 26 * abs(s_((a - M.riscou - 0.4) * 7)) : 0} />
  </g>
  {a >= M.riscou && <Impacto a={a} de={M.riscou} x={1070} y={720} r={430} n={14} />}
</V>; };
// ---------------------------------------------------------------- P10 — e PREGOU na cruz
const c10 = (a: number) => { const k = Easing.in(Easing.quad)(k01(a, C.p10, M.pregou + 0.05)), prego = salta(a, M.pregou + 0.04, 0.2), bate = a > M.pregou + 0.05 ? Math.exp(-6 * (a - M.pregou - 0.05)) : 0; return <V>
  <Fundo a={a} cx={1150} cy={420} />
  <g filter="url(#t2)">
    <path d="M620 1010 Q1150 850 1700 1010 L1700 1300 L620 1300 Z" fill="#d9b573" stroke={L} strokeWidth={6} />
    <g transform="translate(1150 970)"><Cruz31 s={1.75} /></g>
    <g transform={`translate(${lerp(700, 1150, k)} ${lerp(420, 300, k)}) rotate(${lerp(-18, 0, k) + 4 * bate * s_(a * 30)})`}><Lista31 h={560} s={0.9} risca={1} /></g>
    <g transform={`translate(1150 286) scale(${prego})`}><circle r={26} fill="#8d8d99" stroke={L} strokeWidth={6} /><circle cx={-7} cy={-7} r={7} fill="#e8e8ee" /></g>
    <Ov id="p5o10" a={a} k={1} x={420} y={1210} s={2.5} expr={a > M.cruz ? "doce" : "surpresa"} vira={0.7} olho={[22, -10]} incl={5} maoE={[-30, -96]} maoD={[36, -100]} />
  </g>
  {a > M.pregou && <Impacto a={a} de={M.pregou + 0.05} x={1150} y={286} r={220} n={12} />}
  <Brilhos a={a} pts={[[760, 320, 30], [1600, 250, 36], [1560, 760, 26]]} />
</V>; };
// ---------------------------------------------------------------- P11 — do lado de Jesus, um ladrão
const c11 = (a: number) => <V>
  <Monte a={a} /><Cruzes5 x={1185} y={670} s={0.95} />
  <g filter="url(#t2)">
    <Ps id="p5j11" a={a} k={2} x={1520} y={1270} s={2.45} {...JESUS2} expr="calmo" vira={-0.7} olho={[-18, 2]} maoE={[-70, -128]} maoD={[68, -128]} />
    <Ps id="p5l11" a={a} k={5} x={lerp(830, 870, k01(a, C.p11, C.p12))} y={1270} s={2.35} {...LADRAO31} expr="triste" vira={0.5} incl={5} olho={[8, 8]} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p5o11" a={a} k={1} x={290} y={1180} s={2.1} expr="feliz" vira={0.6} olho={[20, -8]} maoE={[-60, -80]} maoD={[a > M.ladrao - 0.2 ? 122 : 70, a > M.ladrao - 0.2 ? -150 : -62]} />
  </g>
</V>;
// ---------------------------------------------------------------- P12 — página cheia: nem uma linha boa
const Feitos: React.FC<{ xs: string[] }> = ({ xs }) => <g>{xs.map((t, i) => <g key={i}><text y={-170 + i * 92} fontFamily={FONTE.titulo} fontSize={70} fill={i % 2 ? "#9c3c2c" : COR.tinta} textAnchor="middle">{t}</text><path d={`M-180 ${-144 + i * 92} q45 -8 90 0 t90 0 t90 0 t80 0`} fill="none" stroke="#a48d6f" strokeWidth={5} /></g>)}</g>;
const c12 = (a: number) => { const nao = a > M.boa - 0.05, S = 2.5, x = 340, y = 1210;
  const mx = nao ? 118 : 138 + 22 * s_(a * 4.2), my = nao ? -100 : -150 + 26 * s_(a * 2.9), hx = x + S * mx, hy = y + S * my; return <V>
  <Fundo a={a} cx={1220} />
  <g filter="url(#t2)">
    <g transform="translate(1220 560)"><Livro31 qual="fez" a={a} s={1.22} luz={0} esq={<Feitos xs={["MENTIU", "ROUBOU", "BRIGOU", "XINGOU", "FUGIU"]} />} dir={<Feitos xs={["ENGANOU", "ROUBOU", "DE NOVO", "MENTIU", "E MAIS..."]} />} /></g>
    <Ov id="p5o12" a={a} k={1} x={x + (nao ? 7 * s_(a * 16) * Math.exp(-2.5 * (a - M.boa)) : 0)} y={y} s={S} expr={nao ? "triste" : "firme"} vira={0.6} olho={[20, -6]} incl={nao ? -7 : 4} maoE={nao ? [-116, -130] : [-54, -90]} maoD={[mx, my]} />
    <g transform={`translate(${hx + 120} ${hy - 135}) scale(-0.82 0.82)`}><Lupa26 /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — "lembra de mim"
const c13 = (a: number) => <V>
  <Monte a={a} /><Cruzes5 x={440} y={720} />
  <g filter="url(#t2)">
    <Ps id="p5j13" a={a} k={2} x={1590} y={1390} s={2.6} {...JESUS2} expr="calmo" vira={-0.7} olho={[-18, 0]} incl={-4} />
    <Ps id="p5l13" a={a} k={5} x={860} y={1560} s={3.4} {...LADRAO31} expr={a > M.lembra ? "clama" : "triste"} boca={boca(a, "I3d")} vira={0.55} olho={[14, -4]} incl={6} lagrima={a > M.lembra ? 0.8 : 0} maoE={[-52, -116]} maoD={[50, -116]} />
    <Ov id="p5o13" a={a} k={1} x={260} y={1190} s={2} expr="reza" vira={0.6} olho={[20, -10]} incl={6 + 2 * s_(a * 2.4)} maoE={[-10, -106]} maoD={[10, -106]} />
  </g>
  <Balao x={1340} y={180} w={840} h={180} ponta={[1080, 480]} tam={92} txt={["LEMBRA DE *MIM*"]} s={salta(a, M.lembra - 0.1, 0.25)} />
</V>;
// ---------------------------------------------------------------- P14 — Jesus não leu a lista: fecha o livro
const c14 = (a: number) => { const f = suave(a, M.leu - 0.05, M.leu + 0.4), abre = 1 - f, m = suave(a, C.p14 + 0.1, M.leu - 0.05); return <V>
  <Monte a={a} /><ellipse cx={1300} cy={480} rx={620} ry={480} fill="#fff6c8" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p5l14" a={a} k={5} x={570} y={1330} s={2.6} {...LADRAO31} expr={a > M.leu + 0.3 ? "espanto" : "triste"} vira={0.6} olho={[18, -2]} />
    <g transform="translate(990 730)"><Livro31 qual="fez" a={a} s={0.82} abre={abre} luz={0} linhas={8} /></g>
    <Ps id="p5j14" a={a} k={2} x={1530} y={1530} s={3.15} {...JESUS2} expr="sorri" vira={-0.6} incl={-4} olho={[-16, 6]} maoE={[lerp(-90, -132, m), lerp(-170, -236, m) + 26 * f]} maoD={[66, -128]} />
    <Ov id="p5o14" a={a} k={1} x={260} y={1160} s={2.1} expr={a > M.leu + 0.3 ? "ri" : "surpresa"} vira={0.6} olho={[20, -12]} />
  </g>
  {a > M.leu + 0.35 && <Brilhos a={a} pts={[[820, 560, 30], [1150, 520, 24]]} />}
</V>; };
// ---------------------------------------------------------------- P15/P16 — "hoje você vai estar comigo no paraíso"
const Ceu5: React.FC<{ a: number; abre: number; x?: number; y?: number; s?: number }> = ({ a, abre, x = 960, y = 940, s = 1 }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cfe8ef" /><ellipse cx={x} cy={500} rx={1000} ry={640} fill="#fdf3cf" opacity={0.95} filter="url(#bri2)" />
  <g transform={`translate(${x} ${y})`} filter="url(#t2)"><PortaCeu a={a} s={s} abre={abre} /></g>
  <path d="M-200 1300 L-200 930 Q-60 840 100 910 Q260 830 420 900 Q600 850 760 920 Q960 870 1160 920 Q1330 850 1500 900 Q1680 830 1840 905 Q2000 850 2120 920 L2120 1300 Z" fill="#fffdf6" stroke={L} strokeWidth={5} />
</g>;
const c15 = (a: number) => <V>
  <Ceu5 a={a} abre={0.15 + 0.5 * suave(a, M.hoje - 0.2, C.p16)} x={780} y={960} s={0.95} />
  <g filter="url(#t2)">
    <Ps id="p5l15" a={a} k={5} x={610} y={1430} s={2.8} {...LADRAO31} expr={a > M.hoje + 0.5 ? "espanto" : "calmo"} vira={0.6} olho={[18, -2]} incl={4} />
    <Ps id="p5j15" a={a} k={2} x={1370} y={1700} s={3.75} {...JESUS2} expr={a > M.hoje - 0.05 ? "fala" : "sorri"} boca={boca(a, "J1")} vira={-0.55} incl={-5 + 1.5 * s_(a * 2)} olho={[-16, 2]} maoE={[-84, -150 - 24 * suave(a, M.hoje - 0.1, M.hoje + 0.3)]} />
    <Ov id="p5o15" a={a} k={1} x={230} y={1180} s={1.6} expr="doce" vira={0.6} olho={[20, -12]} incl={5} />
  </g>
  <Ref26 x={1360} y={130} txt="LUCAS 23:43" s={1.25 * salta(a, C.p15 + 0.15, 0.3)} />
</V>;
const c16 = (a: number) => <V>
  <Ceu5 a={a} abre={0.65 + 0.35 * suave(a, C.p16, C.p16 + 0.7)} x={930} y={965} s={0.95} />
  <g filter="url(#t2)">
    <Ps id="p5j16" a={a} k={2} x={1540} y={1200} s={2.2} {...JESUS2} expr="fala" boca={boca(a, "J1")} vira={-0.6} maoE={[-118, -196 + 6 * s_(a * 3)]} />
    <Ps id="p5l16" a={a} k={5} x={lerp(620, 670, k01(a, C.p16, C.p17))} y={1150} s={2.15} {...LADRAO31} expr="sorri" vira={0.6} olho={[18, -6]} lagrima={0.8} maoE={[-30, -160]} maoD={[34, -164]} />
    <Ov id="p5o16" a={a} k={1} x={270} y={1150} s={1.9} expr="ri" vira={0.6} olho={[20, -10]} pulo={20 * abs(s_(a * 6))} maoE={[-100, -180]} maoD={[90, -190]} />
  </g>
  <Placa x={1370} y={180} w={880} rot={-1.6} linhas={[["HOJE VOCÊ VAI", 100], ["ESTAR *COMIGO*", 112]]} s={salta(a, C.p16 + 0.04, 0.26)} />
  <Brilhos a={a} pts={[[620, 380, 30], [1230, 400, 28], [260, 420, 34]]} />
</V>;
// ---------------------------------------------------------------- P17 — a página virou
const c17 = (a: number) => { const v = suave(a, M.pagina - 0.15, M.virou + 0.2), nova = v > 0.02, pula = a > M.virou + 0.05; return <V>
  <Fundo a={a} cx={1010} cy={520} />
  <ellipse cx={1010} cy={520} rx={760} ry={520} fill="#fffdf0" opacity={0.9 * suave(a, M.virou - 0.3, M.virou + 0.3)} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(1010 580)"><Livro31 qual="fez" a={a} s={1.08} luz={0} vira={v} esq={v > 0.97 ? undefined : <Feitos xs={["MENTIU", "ROUBOU", "BRIGOU", "XINGOU", "FUGIU"]} />} dir={nova ? <ellipse rx={190} ry={240} fill="#fff6c8" opacity={0.9} filter="url(#bri2)" /> : <Feitos xs={["ENGANOU", "ROUBOU", "DE NOVO", "MENTIU", "E MAIS..."]} />} /></g>
    <Ps id="p5l17" a={a} k={5} x={330} y={1330} s={2.6} {...LADRAO31} expr={pula ? "sorri" : "calmo"} vira={0.6} olho={[18, -4]} incl={4 * s_(a * 5) * (pula ? 1 : 0)} lagrima={pula ? 1 : 0} maoE={pula ? [-40, -168] : [-62, -128]} maoD={pula ? [44, -170] : [62, -128]} />
    <Ov id="p5o17" a={a} k={1} x={1650} y={1180} s={2.1} expr={pula ? "ri" : "surpresa"} vira={-0.6} olho={[-20, -8]} pulo={pula ? 75 * abs(s_((a - M.virou) * 7)) : 0} maoE={pula ? [-104, -196] : [-60, -90]} maoD={pula ? [100, -200] : [60, -90]} />
  </g>
  {a > M.virou && <Brilhos a={a} pts={[[1180, 340, 44], [1420, 560, 34], [1300, 790, 30], [840, 280, 32], [620, 420, 28]]} />}
</V>; };
// ---------------------------------------------------------------- P18 — Rafa olha a própria lista
const c18 = (a: number) => { const h = lerp(230, 370, suave(a, M.tam - 0.1, M.tam + 0.5)), S = 2.55, x = 720, y = 1330; return <V>
  <Campo27 id="p5k18" />
  <g filter="url(#t2)">
    <Ps id="p5j18" a={a} k={2} x={1520} y={1290} s={2.5} {...JESUS2} expr="sorri" vira={-0.6} incl={-3} olho={[-16, 4]} maoE={[-112, -158]} />
    <g transform={`translate(${1520 - 112 * 2.5 - 24} ${1290 - 158 * 2.5 - 8}) rotate(-12) scale(2)`}><Palma5 /></g>
    <Rafa id="p5r18" a={a} k={3} x={x} y={y} s={S} expr="triste" vira={0.25} incl={5 - 8 * suave(a, M.tam + 0.3, M.tam + 0.7)} olho={[a > M.tam + 0.45 ? 18 : 4, a > M.tam + 0.45 ? -2 : 16]} maoE={[-58, -172]} maoD={[58, -172]} />
    <g transform={`translate(${x} ${y - 172 * S + 6})`}><MinhaLista5 h={h} /></g>
    {[-1, 1].map((l) => <circle key={l} cx={x + l * 160} cy={y - 172 * S} r={32} fill="#d8a077" stroke={L} strokeWidth={6} />)}
    <Ov id="p5o18" a={a} k={1} x={250} y={1170} s={1.9} expr={a > M.tam ? "surpresa" : "doce"} vira={0.6} olho={[20, -2]} incl={6} maoE={[-60, -90]} maoD={[110, -140]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — na mão de quem você deixou ela
const c19 = (a: number) => { const g = suave(a, M.namao, M.quem - 0.05), S = 3, mx = lerp(62, 118, g), my = lerp(-150, -196, g); const hx = 660 + S * mx, hy = 1450 + S * my, pouso = suave(a, M.deixou - 0.1, M.deixou + 0.3); return <V>
  <Fundo a={a} cx={1150} cy={620} />
  <g filter="url(#t2)">
    <Ps id="p5j19" a={a} k={2} x={1470} y={1450} s={S} {...JESUS2} expr="sorri" vira={-0.55} incl={-4} olho={[-16, 6]} maoE={[-128, -180]} />
    <g transform={`translate(${1470 - S * 128 - 26} ${1450 - S * 180 - 4}) rotate(-6) scale(2.5)`}><Palma5 /></g>
    <Rafa id="p5r19" a={a} k={3} x={660} y={1450} s={S} expr={a > M.deixou ? "sorri" : "calmo"} vira={0.55} incl={3} olho={[18, 4]} maoE={[-60, -128]} maoD={[mx, my]} />
    <g transform={`translate(${hx + 40 + 14 * pouso} ${hy - 24 + 10 * pouso}) rotate(${lerp(30, -4, g)}) scale(1.45)`}><rect x={-80} y={-42} width={160} height={84} rx={20} fill="#fffaf0" stroke={L} strokeWidth={6} /><path d="M-48 -42 L-48 42 M48 -42 L48 42" stroke="#c98f5a" strokeWidth={18} /><path d="M-24 -12 L24 -12 M-24 12 L18 12" stroke="#8d7a63" strokeWidth={7} strokeLinecap="round" /></g>
    <Ov id="p5o19" a={a} k={1} x={260} y={1180} s={1.8} expr={a > M.deixou ? "doce" : "reza"} vira={0.6} olho={[20, -8]} incl={6} maoE={[-10, -106]} maoD={[10, -106]} />
  </g>
  <Placa x={1300} y={170} w={900} rot={-1.6} linhas={[["NA MÃO DE *QUEM?*", 104]]} s={salta(a, M.quem - 0.1, 0.28)} />
</V>; };

const P = (de: number, cena: (a: number) => React.ReactNode, z = 1.05, x = 1060, y = 560): Plano => ({ de, cam: push(1.0, z, 960, 540, x, y), cena });
export const PLANOS_5: Plano[] = [
  { ...P(C.p1, c1), virada: true, tremor: (a) => tremor(a, [M.livro], 20, 0.45) },
  P(C.p2, c2, 1.06, 900, 620), P(C.p3, c3, 1.05, 1100, 580), P(C.p4, c4), P(C.p5, c5, 1.04), P(C.p6, c6), P(C.p7, c7), P(C.p8, c8, 1.04), P(C.p9, c9, 1.05, 1070, 620),
  P(C.p10, c10, 1.06, 1150, 450), P(C.p11, c11), P(C.p12, c12, 1.04), P(C.p13, c13, 1.05, 940, 600), P(C.p14, c14, 1.04, 1060, 640), P(C.p15, c15, 1.05, 1300, 560), P(C.p16, c16, 1.03, 960, 560),
  P(C.p17, c17, 1.05, 1010, 560), P(C.p18, c18, 1.05, 960, 640), P(C.p19, c19, 1.06, 1000, 660),
];
export const APOIO_5: Ap[] = [
  { t: M.livro - 0.05, txt: "O LIVRO DO QUE *VOCÊ FEZ*", ate: C.p2 }, { t: M.frio - 0.35, txt: "ESSE DÁ *FRIO NA BARRIGA*", ate: C.p3 }, { t: M.julg - 0.55, txt: "CADA UM VAI SER *JULGADO*", ate: C.p5 }, { t: M.tudo - 0.05, txt: "ATÉ O QUE VOCÊ *APAGOU*", ate: C.p7 },
  { t: M.jesus - 0.05, txt: "O QUE *JESUS* FEZ COM A DÍVIDA", ate: C.p8 }, { t: M.riscou - 0.05, txt: "ELE *RISCOU* A LISTA INTEIRA", ate: C.p10 }, { t: M.pregou - 0.05, txt: "E *PREGOU* NA CRUZ", ate: C.p11 },
  { t: M.ladrao - 0.35, txt: "DO LADO DELE, UM *LADRÃO*", ate: C.p12 }, { t: M.boa - 0.5, txt: "NEM UMA LINHA *BOA*", ate: C.p13 }, { t: M.leu - 0.35, txt: "JESUS NÃO LEU A *LISTA*", ate: C.p15 },
  { t: M.pagina - 0.05, txt: "E A PÁGINA DELE *VIROU*", ate: C.p18 }, { t: M.tam - 0.45, txt: "NÃO É O *TAMANHO* DA LISTA", ate: C.p19 },
];
export const SFX_5: Sfx[] = [
  { t: M.livro, sfx: "baque", forca: 0.6 }, { t: M.livro + 0.4, sfx: "gota", forca: 0.4 }, { t: C.p3, sfx: "pagina", forca: 0.4 }, { t: M.julg - 0.1, sfx: "marca_texto", forca: 0.4 }, { t: C.p4 + 0.1, sfx: "caneta", forca: 0.45 },
  { t: C.p5, sfx: "papel_arranca", forca: 0.4 }, { t: M.apagou - 0.05, sfx: "ding", forca: 0.55 }, { t: M.cel + 0.15, sfx: "boing", forca: 0.45 }, { t: C.p7 + 0.1, sfx: "caneta", forca: 0.35 }, { t: C.p8, sfx: "whoosh", forca: 0.4 },
  { t: M.riscou - 0.05, sfx: "marca_texto", forca: 0.6 }, { t: M.pregou + 0.05, sfx: "tum", forca: 0.55 }, { t: M.cruz, sfx: "luz", forca: 0.4 }, { t: C.p12, sfx: "pagina", forca: 0.4 }, { t: M.leu + 0.35, sfx: "livro_abre", forca: 0.5 },
  { t: C.p15, sfx: "coral_brilho", forca: 0.4 }, { t: C.p16, sfx: "luz", forca: 0.45 }, { t: M.pagina - 0.1, sfx: "pagina", forca: 0.55 }, { t: M.virou + 0.15, sfx: "sinos_alegria", forca: 0.4 }, { t: M.tam, sfx: "papel_arranca", forca: 0.3 }, { t: M.deixou, sfx: "coracao", forca: 0.45 },
];
