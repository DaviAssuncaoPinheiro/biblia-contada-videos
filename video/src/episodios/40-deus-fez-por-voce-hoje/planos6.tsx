// Ep. 40 — PARTE 6 (I4–I4h): A MÚSICA. O juiz que a gente imagina, Sofonias, o Deus que canta, a mãe e o filho, e o "tá escrito".
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w, boca } from "./comum";
import { Bia, Campo27, DESERTO40, Etiqueta38, Folha26, FundoRaios, J27, JESUS2, JesusSenta38, Livro39, MAE40, Nair, Notas40, Rafa, Rua38, Sala33, Tio, Acampamento40 } from "./kit40";
import { Alfinete6, Bebe6, Carta4, Dedos6, Estante6, Estouro6, FolhaNum6, Fone6, JuizSombra6, LivroAberto6, LivroFechado6, Nuvem6, Porta6, Teia6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs;
const P = {
  quase: w("I4", "quase"), voce: w("I4b", "Você"), olha: w("I4b", "olha"), bal: w("I4b", "e", 1), so: w("I4b", "Que", 2), trab: w("I4b", "Que", 3), trab2: w("I4b", "trabalho"), ele: w("I4b", "e", 2), cans: w("I4b", "cansado"),
  agora: w("I4c", "Agora"), livro: w("I4c", "que"), sof: w("I4c", "Sofonias"), tres: w("I4c", "Três"), caps: w("I4c", "capítulos"), bronca: w("I4c", "bronca"), povo: w("I4c", "porque"),
  soq: w("I4d", "Só"), olha2: w("I4d", "olha"), sen: w("I4d", "o", 2), meio: w("I4d", "tá", 2), noMeio: w("I4d", "meio"), ficar: w("I4d", "Ele"), feliz: w("I4d", "feliz"),
  vai: w("I4e", "E"), cant: w("I4e", "cantando"),
  c1: w("I4f", "Cantando"), deus: w("I4f", "Deus"), por: w("I4f", "Por"), causa: w("I4f", "causa"),
  mae: w("I4g", "Que"), filho: w("I4g", "O", 2), mas: w("I4g", "Mas"), voz: w("I4g", "voz"), para: w("I4g", "E"),
  talvez: w("I4h", "Talvez"), ning: w("I4h", "ninguém"), que: w("I4h", "que"), dfalou: w("I4h", "Deus"), ta: w("I4h", "Tá", 2),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.voce), p3: c(P.bal), p4: c(P.so), p5: c(P.trab), p6: c(P.agora), p7: c(P.livro), p8: c(P.tres), p9: c(P.povo), p10: c(P.soq), p11: c(P.olha2), p12: c(P.sen), p13: c(P.meio), p14: c(P.ficar), p15: c(P.vai),
  p16: D(P.c1 - 0.3), p17: D(P.deus - 0.24), p18: D(P.por + 0.04), p19: D(P.mae + 0.04), p20: c(P.filho), p21: c(P.mas), p22: D(P.voz - 0.12), p23: D(P.para + 0.21), p24: D(P.ning - 0.08), p25: c(P.que), p26: D(P.dfalou - 0.16), p27: D(P.ta - 0.19),
};
const POP = D(P.agora + 0.22);
if (Object.values(C).some((v, i, l) => i > 0 && v - l[i - 1] < 1)) throw new Error("p6: corte curto " + Object.values(C).join(" "));

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.8, cor = "#fff4bd" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const vem = (a: number, t: number, d = 0.25) => salta(a, t, d, 1.5) || 0.001;
/** boca cantando (abre e fecha) */
const canto = (a: number) => 0.55 + 0.45 * abs(s_(a * 5));
const cabecaBaixa = (a: number) => 1.5 * s_(a * 2);

// ---------------------------------------------------------------- P1 — a carta 4 vira e as notas escapam do livro fechado
const c1 = (a: number) => { const t0 = INI.i4 + 0.45, k = k01(a, t0, t0 + 0.5), sx = abs(Math.cos(k * Math.PI)), sai = suave(a, P.quase - 0.25, P.quase + 0.25); return <V>
  <FundoRaios a={a} cx={1100} cy={520} /><Luz x={1100} y={600} rx={640} ry={520} o={0.75} />
  <g filter="url(#t2)">
    <g transform="translate(1100 940)"><LivroFechado6 abre={sai * (0.8 + 0.2 * s_(a * 9))} /></g>
    {sai < 1 && <g transform={`translate(${1100 + 900 * sai} ${480 - 160 * sai}) rotate(${-3 + 30 * sai}) scale(${Math.max(0.04, sx) * (1 - 0.3 * sai)} ${1 - 0.3 * sai})`}><Carta4 frente={k > 0.5} /></g>}
    {a > P.quase - 0.1 && <g transform="translate(1100 750)" opacity={k01(a, P.quase - 0.1, P.quase + 0.2)}><Notas40 a={a * 1.5} n={7} s={1.05} larg={700} /></g>}
    <Ov id="p6o1" a={a} k={1} x={400} y={1240} s={2.4} expr={a > P.quase ? "surpresa" : "feliz"} vira={0.5} olho={[22, -10]} incl={a > P.quase ? 7 : 0} maoE={a > P.quase ? [-104, -196] : [-60, -90]} maoD={a > P.quase ? [20, -150] : [lerp(70, 118, k), lerp(-90, -190, s_(k * Math.PI))]} />
  </g>
</V>; };
// ---------------------------------------------------------------- balão do que a pessoa imagina
const Pensa: React.FC<{ a: number; x: number; y: number; s: number; rabo?: [number, number]; vira?: number; cai?: number }> = ({ a, x, y, s, rabo, vira = 0, cai = 0 }) => <g>
  {rabo && [0.25, 0.55, 0.82].map((u, i) => <circle key={u} cx={lerp(rabo[0], x - 320 * s, u)} cy={lerp(rabo[1], y + 90 * s, u)} r={(14 + 16 * i) * s} fill="#f4f1fb" {...J27} />)}
  <g transform={`translate(${x} ${y}) scale(${s})`}><Nuvem6 a={a} rx={430} ry={340} /><g transform="translate(0 250)"><JuizSombra6 vira={vira} cai={cai} /></g></g>
</g>;
// ---------------------------------------------------------------- P2 — "você acha que Deus olha pra você"
const c2 = (a: number) => { const e = vem(a, C.p2 + 0.1, 0.45); return <V>
  <Sala33 janela={null} cor={["#e9e6f0", "#ddd9e8"]} />
  <g filter="url(#t2)">
    <Bia id="p6b2" a={a} k={2} x={470} y={1600} s={3.25} expr="triste" vira={0.45} olho={[18, -12]} incl={2 * s_(a * 2)} maoE={[-40, -120]} maoD={[34, -150]} />
    <g transform={`translate(1320 470) scale(${e}) translate(-1320 -470)`}><Pensa a={a} x={1320} y={470} s={1.02} rabo={[660, 540]} vira={0.12 * s_(a * 1.5)} /></g>
    <Ov id="p6o2" a={a} k={1} x={1660} y={1170} s={1.8} expr="triste" vira={-0.5} olho={[-22, -18]} incl={-4 + 2 * s_(a * 2.4)} maoE={[-30, -100]} maoD={[30, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — e balança a cabeça
const c3 = (a: number) => { const v = s_((a - C.p3) * 9); return <V>
  <Sala33 janela={null} cor={["#e9e6f0", "#ddd9e8"]} />
  <g filter="url(#t2)">
    <Pensa a={a} x={1120} y={520} s={1.36} vira={v} />
    {[-1, 1].map((l) => <path key={l} d={`M${1120 + l * 165} 270 q${l * 46} 60 0 130 M${1120 + l * 218} 250 q${l * 58} 80 0 176`} fill="none" stroke="#c8392b" strokeWidth={13} strokeLinecap="round" opacity={0.35 + 0.65 * abs(v)} />)}
    <Ov id="p6o3" a={a} k={1} x={400} y={1180} s={2.1} expr="medo" vira={0.5} olho={[24 + 4 * v, -20]} incl={6 * v} maoE={[-34, -130]} maoD={[34, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — "que ele só te aguenta": ela murcha, a ovelha consola
const c4 = (a: number) => { const q = suave(a, C.p4, C.p4 + 0.9); return <V>
  <Sala33 janela={1650} cor={["#efe6dc", "#e5d9cc"]} />
  <g filter="url(#t2)">
    <Bia id="p6b4" a={a} k={2} x={880} y={lerp(1700, 1760, q)} s={3.9} expr={a > P.so + 0.9 ? "chora" : "triste"} vira={0.3} olho={[14, 14]} incl={4 * q} maoE={[-38, -150]} maoD={[38, -150]} />
    <Ov id="p6o4" a={a} k={1} x={lerp(1700, 1390, suave(a, C.p4, C.p4 + 0.55))} y={1180} s={2.25} expr="triste" vira={-0.55} olho={[-24, -10]} incl={-9} passo={a < C.p4 + 0.55 ? s_(a * 12) : 0} maoE={[-122, -150 + 12 * s_(a * 7)]} maoD={[60, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — "você dá trabalho demais / ele já tá cansado"
const c5 = (a: number) => { const cai = suave(a, P.ele, P.cans + 0.2), prep = suave(a, P.cans, C.p6); return <V>
  <Sala33 janela={null} cor={["#e9e6f0", "#ddd9e8"]} />
  <g filter="url(#t2)">
    <Bia id="p6b5" a={a} k={2} x={330} y={1560} s={2.6} expr="chora" vira={0.45} incl={3 + cabecaBaixa(a)} maoE={[-34, -140]} maoD={[30, -156]} />
    <Pensa a={a} x={1220} y={520} s={1.2} rabo={[480, 700]} vira={0.5 * s_(a * 4) * (1 - cai)} cai={cai} />
    <g transform={`translate(1110 230) scale(${vem(a, P.trab2 - 0.1) * 1.3})`}><Etiqueta38 txt="DÁ TRABALHO" rot={-7} /></g>
    {a > P.ele - 0.05 && <g transform={`translate(1030 860) scale(${vem(a, P.cans - 0.25) * 1.3})`}><Etiqueta38 txt="CANSADO DE MIM" rot={5} /></g>}
    <Ov id="p6o5" a={a} k={1} x={1740} y={1170} s={1.8} expr={prep > 0.3 ? "firme" : "triste"} vira={-0.55} olho={[-24, -16]} incl={-5 * prep} maoE={[lerp(-60, -134, prep), lerp(-80, -150, prep)]} maoD={[56, -84]} objE={prep > 0.02 ? <Alfinete6 comp={120} rot={200} /> : undefined} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — a ovelha ESTOURA o balão
const c6 = (a: number) => { const k = k01(a, POP, POP + 0.75), at = suave(a, C.p6, POP), p = a >= POP; return <V>
  <Sala33 janela={1650} cor={p ? ["#fbe6b8", "#f3d596"] : ["#e9e6f0", "#ddd9e8"]} />{p && <Luz x={1150} y={520} rx={700} ry={520} o={0.9 - 0.3 * k} />}
  <g filter="url(#t2)">
    <Bia id="p6b6" a={a} k={2} x={420} y={1540} s={2.9} expr={p ? "espanto" : "triste"} vira={0.5} olho={[20, -8]} maoE={p ? [-96, -190] : [-40, -130]} maoD={p ? [60, -200] : [34, -150]} />
    {!p && <Pensa a={a} x={1190} y={450} s={0.92} cai={1} />}
    <g transform="translate(1190 450)"><Estouro6 k={k} /></g>
    <Ov id="p6o6" a={a} k={1} x={lerp(1760, 1630, at)} y={1210} s={2.1} expr={p ? "ri" : "firme"} vira={-0.55} olho={[-24, -18]} pulo={p ? 34 * abs(s_((a - POP) * 8)) * (1 - k * 0.5) : 0} ss={amassa(a, [POP], 0.08, 0.3)} maoE={[-136, -156]} maoD={p ? [104, -200] : [60, -90]} objE={<Alfinete6 comp={lerp(110, 150, at)} rot={206} />} />
  </g>
  {p && <Impacto a={a} de={POP} x={1350} y={560} r={220} n={14} />}
</V>; };
// ---------------------------------------------------------------- P7 — o livro que quase ninguém lê
const c7 = (a: number) => { const b = k01(a, P.sof - 0.15, P.sof + 0.55); return <V>
  <Sala33 janela={null} cor={["#f6e3bd", "#eed6a6"]} /><Luz x={1100} y={520} rx={460} ry={460} o={0.35 + 0.45 * b} />
  <g filter="url(#t2)">
    <g transform="translate(960 850)"><Estante6 /></g>
    <g transform="translate(1100 560)"><Livro39 nome="SOFONIAS" s={1.5} /></g>
    <g transform="translate(1330 270) scale(0.78)"><Teia6 a={a} /></g>
    {b < 1 && [[960, 290, 36], [1030, 276, 48], [1120, 282, 40], [1200, 270, 46], [1270, 292, 30], [930, 830, 34], [1290, 826, 38], [1070, 470, 30], [1180, 700, 26]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + b * (300 + i * 40)} ${y - b * (120 - (i % 3) * 80)})`} opacity={(1 - b) * 0.8}><circle r={r * (0.75 + b)} fill="#cfc6b4" stroke="#9a8f7c" strokeWidth={3} /></g>)}
    {b > 0.05 && b < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${640 + 40 * i} ${560 + i * 56} q${110 + 90 * b} ${-40} ${260 * b + 80} 0`} stroke="#fffaf0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={1 - b} />)}
    <Ov id="p6o7" a={a} k={1} x={420} y={1160} s={2.25} expr={b > 0.7 ? "surpresa" : b > 0 ? "surpresa" : "feliz"} vira={0.6} olho={[24, -12]} incl={b > 0 && b < 1 ? 10 : -3 * suave(a, C.p7, C.p7 + 0.8)} maoE={[-30, -130]} maoD={[b > 0.7 ? 118 : 40, b > 0.7 ? -190 : -130]} />
    {b > 0.7 && <Brilhos a={a * 1.5} pts={[[860, 330, 34], [1360, 520, 30], [890, 760, 26]]} />}
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — três capítulos, quase tudo bronca
const c8 = (a: number) => { const k1 = k01(a, P.bronca - 0.15, P.bronca + 0.05), k2 = k01(a, P.bronca + 0.2, P.bronca + 0.4); return <V>
  <FundoRaios a={a} cx={1000} cy={520} />
  <g filter="url(#t2)">
    {[1, 2, 3].map((n, i) => <g key={n} transform={`translate(${640 + i * 440} ${560 + 6 * s_(a * 2 + i)}) rotate(${[-3, 1, 4][i]}) scale(${vem(a, P.tres - 0.06 + i * 0.22)})`}><FolhaNum6 n={n} carimbo={i === 0 ? k1 : i === 1 ? k2 : 0} /></g>)}
    <Ov id="p6o8" a={a} k={1} x={220} y={1230} s={2.05} expr={k1 > 0 ? "medo" : "fala"} vira={0.55} olho={[24, -14]} incl={k1 > 0 ? -7 : 0} ss={amassa(a, [P.bronca, P.bronca + 0.35], 0.07, 0.25)} maoE={k1 > 0 ? [-70, -200] : [-60, -90]} maoD={k1 > 0 ? [70, -200] : [118, -180]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — o povo tinha errado feio: cabeça baixa
const c9 = (a: number) => <V>
  <Acampamento40 a={a} mana={false} />
  <g filter="url(#t2)">
    {([[360, 0], [760, 1], [1190, 2], [1590, 3]] as const).map(([x, i]) => { const q = suave(a, C.p9 + i * 0.12, C.p9 + 0.6 + i * 0.12); return <Ps key={i} id={`p6p${i}`} a={a + i} k={i} x={x} y={1230 + 14 * q} s={2.25} {...DESERTO40[i]} expr="triste" incl={(i % 2 ? -8 : 8) * q} maoE={[-20, -112]} maoD={[20, -112]} />; })}
    <g transform="translate(975 935)"><g transform={`scale(${vem(a, C.p9 + 0.2)})`}><Ov id="p6o9" a={a} k={1} x={0} y={170} s={1.55} expr="triste" vira={0.3 * s_(a * 2)} olho={[10, 16]} incl={8 * suave(a, C.p9 + 0.4, C.p9 + 1.1)} maoE={[-18, -80]} maoD={[18, -80]} /></g></g>
  </g>
</V>;
// ---------------------------------------------------------------- P10 — "só que lá no final": a ovelha corre pro fim do livro
const c10 = (a: number) => { const k = suave(a, C.p10, C.p11 - 0.2), x = lerp(430, 1330, k); return <V>
  <FundoRaios a={a} cx={1550} cy={600} /><Luz x={1600} y={620} rx={520 + 120 * k} ry={460} o={0.4 + 0.5 * k} />
  <g filter="url(#t2)">
    <g transform="translate(960 800)"><LivroAberto6 /></g>
    {[[-520, 1], [-180, 2]].map(([dx, n], i) => <g key={n} transform={`translate(${960 + dx} 900) rotate(${i ? 5 : -6}) scale(0.62)`}><FolhaNum6 n={n} carimbo={1} /></g>)}
    {[0, 1, 2].map((i) => { const q = (a * 1.8 + i / 3) % 1; return <g key={i} transform={`translate(960 ${780}) rotate(${-150 * q + 75 - 90})`} opacity={k < 0.9 ? s_(q * Math.PI) : 0}><path d="M0 0 Q200 -60 470 -10" stroke="#fffaf0" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M0 0 Q200 -60 470 -10" stroke="#3b2416" strokeWidth={3} fill="none" /></g>; })}
    <Ov id="p6o10" a={a} k={1} x={x} y={860} s={2} passo={k < 0.98 ? s_(a * 14) : 0} rot={k < 0.98 ? 8 : 0} pulo={k < 0.98 ? 22 * abs(s_(a * 14)) : 0} expr={k > 0.85 ? "surpresa" : "firme"} vira={0.6} olho={[24, -6]} maoE={[-110, -130 - 40 * s_(a * 14)]} maoD={[110, -130 + 40 * s_(a * 14)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — olha o que tá escrito: ela levanta a última folha e sai LUZ
const c11 = (a: number) => { const k = suave(a, C.p11 + 0.05, P.olha2 + 0.8), px = lerp(1650, 1010, k), py = lerp(880, 476, k) - 260 * s_(k * Math.PI); return <V>
  <Sala33 janela={null} cor={["#f6e3bd", "#eed6a6"]} />
  <Luz x={1330} y={640} rx={260 + 640 * k} ry={200 + 440 * k} o={0.95} cor="#fff3b0" />
  <g opacity={k}>{Array.from({ length: 11 }, (_, i) => { const g = Math.PI * (1.04 + i * 0.092) + 0.02 * s_(a * 3 + i); return <path key={i} d={`M1330 900 L${1330 + 1200 * Math.cos(g - 0.022)} ${900 + 1200 * Math.sin(g - 0.022)} L${1330 + 1200 * Math.cos(g + 0.022)} ${900 + 1200 * Math.sin(g + 0.022)} Z`} fill="#fff1a8" opacity={0.6} />; })}</g>
  <g filter="url(#t2)">
    <g transform="translate(960 880)"><LivroAberto6 /></g>
    <path d={`M960 858 Q${(960 + px) / 2 + 60} ${py - 90} ${px} ${py} Q${px + 80} ${py + 190} ${px + 40} ${py + 380} Q${(960 + px) / 2} ${lerp(1150, 900, k)} 960 1150 Z`} fill="#fbf1d6" {...J27} strokeWidth={6} />
    {[0.3, 0.5, 0.7].map((u) => <path key={u} d={`M${lerp(990, px, 0.12)} ${lerp(858, py, u) + 150} Q${(960 + px) / 2 + 40} ${lerp(858, py, u) + 60} ${px} ${py + u * 260}`} stroke="#3b2416" strokeWidth={7} opacity={0.18} fill="none" strokeLinecap="round" />)}
    <Brilhos a={a * 1.6} pts={[[1180, 520, 34], [1470, 420, 30], [1650, 640, 26], [1330, 300, 28]]} />
    <Ov id="p6o11" a={a} k={1} x={740} y={920} s={2.25} expr={k > 0.6 ? "surpresa" : "firme"} vira={0.55} olho={[22, 4]} maoE={[-60, -90]} maoD={[lerp(70, 118, k), lerp(-90, -196, k)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — Sofonias 3:17: no meio de você
const c12 = (a: number) => { const m1 = suave(a, P.noMeio - 0.12, P.noMeio + 0.5); return <V>
  <FundoRaios a={a} cx={1230} cy={540} /><Luz x={1230} y={560} rx={900} ry={620} o={0.7} />
  <g transform={`translate(1230 ${lerp(640, 560, suave(a, C.p12, C.p12 + 0.3))})`}><Folha26 titulo="SOFONIAS 3:17" linhas={[{ txt: "O SENHOR, SEU DEUS,", tam: 100 }, { txt: a > P.meio - 0.1 ? "ESTÁ *NO MEIO*" : " ", tam: 128, m: m1 }, { txt: a > P.noMeio + 0.2 ? "*DE VOCÊ*" : " ", tam: 128, m: suave(a, P.noMeio + 0.2, P.noMeio + 0.8) }]} h={840} w={1140} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="p6o12" a={a} k={1} x={390} y={1200} s={2.5} expr="fala" boca={boca(a, "I4d")} vira={0.55} olho={[24, -10]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[118, -184]} /></g>
</V>; };
// ---------------------------------------------------------------- P13 — Jesus no meio da gente
const c13 = (a: number) => <V>
  <Campo27 id="p6c13" /><Luz x={1060} y={520} rx={620} ry={520} o={0.75} />
  <g filter="url(#t2)">
    <Nair id="p6n13" a={a} k={1} x={360} y={1320} s={2.35} expr="sorri" vira={0.55} incl={4 + 2 * s_(a * 2)} maoE={[-30, -130]} maoD={[50, -150]} />
    <Rafa id="p6r13" a={a} k={3} x={1760} y={1290} s={2.25} expr="sorri" vira={-0.55} incl={-5 + 2 * s_(a * 2.3)} maoE={[-60, -140]} maoD={[50, -116]} />
    <g transform="translate(1060 1290) scale(2.75)"><JesusSenta38 id="p6j13" a={a} expr="sorri" vira={0.25 * s_(a * 1.8)} incl={2 * s_(a * 2)} maoE={[-84, -160]} maoD={[84, -160]} /></g>
    <Bia id="p6b13" a={a} k={2} x={1470} y={1400} s={2.3} expr="calmo" vira={-0.6} olho={[-22, -16]} maoE={[-50, -130]} maoD={[30, -140]} />
    <Ov id="p6o13" a={a} k={1} x={690} y={1110} s={1.7} sentada expr="doce" vira={0.55} olho={[22, -14]} incl={6 + 2 * s_(a * 2.6)} maoE={[-30, -90]} maoD={[60, -110]} />
  </g>
</V>;
// ---------------------------------------------------------------- P14 — muito feliz com você (close)
const c14 = (a: number) => { const q = suave(a, P.feliz - 0.2, P.feliz + 0.3); return <V>
  <FundoRaios a={a} cx={800} cy={520} /><Luz x={800} y={520} rx={700} ry={560} o={0.85} />
  <g filter="url(#t2)">
    <Ps id="p6j14" a={a} k={2} x={760} y={1660} s={3.7} {...JESUS2} expr="sorri" vira={0.45} incl={3 + 2 * s_(a * 2.4)} maoE={[-70, -130]} maoD={[120, -176]} />
    <Bia id="p6b14" a={a} k={3} x={1370} y={1580} s={3.1} expr={q > 0.5 ? "sorri" : "espanto"} vira={-0.5} olho={[-20, -10]} incl={-3} maoE={[-20, -150]} maoD={[40, -130]} />
    <Ov id="p6o14" a={a} k={1} x={1720} y={1180} s={1.75} expr="ri" vira={-0.55} pulo={26 * abs(s_(a * 7))} maoE={[-96, -200]} maoD={[80, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — e vai se alegrar em você... cantando
const c15 = (a: number) => { const ct = a > P.cant - 0.08; return <V>
  <FundoRaios a={a} cx={720} cy={620} /><Luz x={720} y={620} rx={860} ry={600} o={0.7} />
  <g transform="translate(720 670)"><Folha26 titulo="SOFONIAS 3:17" linhas={[{ txt: "MUITO FELIZ", tam: 112, m: 1 }, { txt: "COM VOCÊ,", tam: 112, m: 1 }, { txt: ct ? "*CANTANDO*" : " ", tam: 164, m: suave(a, P.cant, P.cant + 0.5) }]} h={760} w={1120} rot={1.2} /></g>
  <g filter="url(#t2)">
    {ct && <g transform="translate(1600 660)"><Notas40 a={a * 1.4} n={6} s={1.1} larg={360} /></g>}
    <Ov id="p6o15" a={a} k={1} x={1610} y={1210} s={2.4} expr={ct ? "ri" : "fala"} boca={boca(a, "I4e")} vira={-0.55} olho={[-24, -10]} pulo={ct ? 30 * abs(s_(a * 8)) : 0} maoE={[-118, -184]} maoD={ct ? [100, -200] : [56, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — CANTANDO (a batida principal)
const Coro: React.FC<{ a: number; pts: [number, number, number][] }> = ({ a, pts }) => <>{pts.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Notas40 a={a * 1.15 + i * 0.37} n={6} s={s} larg={520} /></g>)}</>;
const c16 = (a: number) => { const k = vem(a, C.p16, 0.35), b = 8 * s_(a * 5); return <V>
  <Campo27 id="p6c16" />
  <Luz x={960} y={340} rx={1100} ry={620} o={0.85} />
  <g opacity={0.55}>{Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2 + a * 0.12; return <path key={i} d={`M760 500 L${760 + 1800 * Math.cos(g - 0.06)} ${500 + 1800 * Math.sin(g - 0.06)} L${760 + 1800 * Math.cos(g + 0.06)} ${500 + 1800 * Math.sin(g + 0.06)} Z`} fill="#fff2b4" />; })}</g>
  <path d="M1190 -200 L1470 -200 L1700 1150 L1020 1150 Z" fill="#fff6c8" opacity={0.6} filter="url(#bri2)" />
  <Coro a={a + 2} pts={[[300, 960, 1.15], [1080, 800, 0.9], [1680, 900, 1.2]]} />
  <g filter="url(#t2)">
    <Ps id="p6j16" a={a} k={2} x={720} y={1110 - 10 * abs(s_(a * 4))} s={2.25} {...JESUS2} expr="fala" boca={canto(a)} vira={0.3} incl={4 * s_(a * 3)} maoE={[-126, -214 + b]} maoD={[126, -214 - b]} ss={[0.9 + 0.1 * k, 0.9 + 0.1 * k]} />
    <Bia id="p6b16" a={a} k={3} x={1340} y={1085} s={1.9} expr="espanto" vira={-0.45} olho={[-18, -16]} incl={-3} maoE={[-84, -150]} maoD={[84, -150]} />
    <Ov id="p6o16" a={a} k={1} x={1720} y={1045} s={1.7} expr="ri" vira={-0.5} pulo={55 * abs(s_(a * 6.5))} incl={8 * s_(a * 6.5)} maoE={[-104, -200]} maoD={[104, -200]} />
  </g>
  <Impacto a={a} de={C.p16} x={720} y={520} r={360} n={18} />
  <Brilhos a={a * 1.6} pts={[[300, 430, 34], [1110, 330, 30], [1640, 300, 34], [220, 700, 26], [1060, 880, 28]]} />
</V>; };
// ---------------------------------------------------------------- P17 — Deus. (perto dele)
const c17 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={480} /><Luz x={1180} y={480} rx={760} ry={620} o={0.9} />
  <Coro a={a + 1.3} pts={[[500, 900, 1.3], [1780, 1000, 1.3]]} />
  <g filter="url(#t2)">
    <Ps id="p6j17" a={a} k={2} x={1180} y={1740} s={3.95} {...JESUS2} expr="fala" boca={canto(a)} vira={-0.25} incl={-5 + 4 * s_(a * 3)} maoE={[-116, -176]} maoD={[116, -176]} />
    <Ov id="p6o17" a={a} k={1} x={330} y={1240} s={2.25} expr="doce" vira={0.6} olho={[24, -18]} incl={8 + 3 * s_(a * 3)} maoE={[-20, -112]} maoD={[20, -112]} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — por sua causa: a Bia com a mão no peito
const c18 = (a: number) => { const m = suave(a, C.p18, P.causa); return <V>
  <FundoRaios a={a} cx={900} cy={520} /><Luz x={900} y={520} rx={720} ry={620} o={0.9} cor="#fff1b8" />
  <Coro a={a + 2.6} pts={[[330, 1000, 1.05], [1560, 760, 0.9]]} />
  <g filter="url(#t2)">
    <Bia id="p6b18" a={a} k={2} x={920} y={1650} s={4} expr={a > P.causa - 0.1 ? "sorri" : "calmo"} vira={0.05} olho={[0, -6]} incl={3 * m} lagrima={0} maoE={[-62, -110]} maoD={[lerp(56, -4, m), lerp(-130, -198, m)]} />
    <Ov id="p6o18" a={a} k={1} x={1610} y={1210} s={2.2} expr="doce" vira={-0.6} olho={[-22, -16]} incl={-9} maoE={[-84, -124]} maoD={[30, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- mãe e filho (a mesma composição volta com Jesus)
const colo = (a: number) => 4 * s_(a * 2.6);
const Ninho: React.FC<{ a: number; x: number; y: number; s: number; vira: number; incl: number; estado: "chora" | "ouve" | "sorri"; canta: boolean }> = ({ a, x, y, s, vira, incl, estado, canta }) => { const r = colo(a); return <g transform={`rotate(${r * 0.5} ${x} ${y})`}>
  <Ps id={`p6m${Math.round(x)}`} a={a} k={2} x={x} y={y} s={s} {...MAE40} expr={canta ? "fala" : "sorri"} boca={canto(a)} vira={vira} incl={incl} maoE={[-70, -170]} maoD={[62, -166]} />
  <g transform={`translate(${x + r * 2} ${y - 172 * s}) scale(${0.66 * s}) rotate(${r - 6})`}><Bebe6 estado={estado} a={a} /></g>
  <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`translate(${-36 + r * 0.5} -130)`}><Dedos6 rx={17} ry={13} rot={10} /></g><g transform={`translate(${52 + r * 0.5} -138)`}><Dedos6 rx={17} ry={13} rot={-22} /></g></g>
</g>; };
// ---------------------------------------------------------------- P19 — que nem mãe com o filho no colo
const c19 = (a: number) => <V>
  <Sala33 janela={1640} /><Luz x={1060} y={620} rx={620} ry={560} o={0.7} />
  <g transform="translate(1060 800)"><Notas40 a={a} n={5} s={0.9} larg={700} /></g>
  <g filter="url(#t2)">
    <Ninho a={a} x={1070} y={1420} s={3} vira={-0.3} incl={-8} estado="chora" canta />
    <Ov id="p6o19" a={a} k={1} x={360} y={1220} s={2.15} expr="doce" vira={0.6} olho={[24, -6]} incl={5 * s_(a * 3)} maoE={[-70, -100]} maoD={[104, -172 + 24 * s_(a * 6)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P20 — o filho nem entende a música (detalhe)
const c20 = (a: number) => <V>
  <FundoRaios a={a} cx={1150} cy={620} />
  <g filter="url(#t2)">
    <path d="M430 330 Q380 900 1150 980 Q1900 960 1900 500 L2100 1300 L300 1300 Z" fill="#e58a7a" {...J27} strokeWidth={8} />
    <g transform={`translate(${1150 + 14 * s_(a * 12)} 640) scale(4.3) rotate(${-7 + 2 * s_(a * 12)})`}><Bebe6 estado="chora" a={a} /></g>
    <path d="M2100 700 Q1650 1010 1160 985 L1150 1100 Q1700 1180 2100 960 Z" fill="#e58a7a" {...J27} strokeWidth={8} />
    <g transform="translate(1120 1000) scale(5)"><Dedos6 rx={24} ry={15} rot={4} /></g>
    {[0, 1, 2].map((i) => { const q = ((a - C.p20) * 0.8 + i / 3) % 1, bate = q > 0.55; return <g key={i} transform={`translate(${bate ? lerp(830, 640 - i * 60, (q - 0.55) / 0.45) : lerp(120, 830, q / 0.55)} ${bate ? lerp(330 + i * 40, 130, (q - 0.55) / 0.45) : 330 + i * 40 + 30 * s_(q * 9)}) rotate(${bate ? q * 300 : 0})`} opacity={k01(q, 0, 0.1) * (1 - k01(q, 0.8, 1))}><path d="M22 0 L22 -100 Q58 -88 56 -52" fill="none" stroke="#3b2416" strokeWidth={15} strokeLinecap="round" /><path d="M22 0 L22 -100 Q58 -88 56 -52" fill="none" stroke="#3f8a5c" strokeWidth={8} strokeLinecap="round" /><ellipse cy={4} rx={30} ry={22} fill="#3f8a5c" {...J27} /></g>; })}
    <Ov id="p6o20" a={a} k={1} x={300} y={1180} s={2.05} expr="surpresa" vira={0.6} olho={[24, -4]} incl={-6 + 3 * s_(a * 5)} maoE={[-80, -196]} maoD={[80, -196]} />
  </g>
</V>;
// ---------------------------------------------------------------- P21 — mas ele conhece aquela voz
const c21 = (a: number) => <V>
  <Sala33 janela={1700} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={1150} y={620} rx={700} ry={580} o={0.75} />
  <g filter="url(#t2)">
    <Ninho a={a} x={1190} y={1540} s={3.85} vira={-0.55} incl={-13} estado={a > P.voz - 0.55 ? "ouve" : "chora"} canta />
    {[0, 1, 2, 3].map((i) => { const q = ((a - C.p21) * 0.9 + i / 4) % 1; return <g key={i} transform={`translate(${lerp(990, 790, q) - 120 * s_(q * Math.PI)} ${lerp(620, 900, q)})`} opacity={s_(q * Math.PI)}><path d="M12 0 L12 -58 Q34 -50 32 -28" fill="none" stroke="#3b2416" strokeWidth={10} strokeLinecap="round" /><ellipse cy={2} rx={17} ry={13} fill={i % 2 ? "#c8392b" : "#e0962f"} {...J27} strokeWidth={3.5} /></g>; })}
    <Ov id="p6o21" a={a} k={1} x={330} y={1230} s={2.2} expr="surpresa" vira={0.55} olho={[24, -12]} incl={11} maoE={[-96, -184]} maoD={[60, -96]} />
  </g>
</V>;
// ---------------------------------------------------------------- P22 — ...e para de chorar (o sorriso)
const c22 = (a: number) => <V>
  <FundoRaios a={a} cx={820} cy={600} /><Luz x={820} y={600} rx={760} ry={520} o={0.9} />
  <g filter="url(#t2)">
    <path d="M100 420 Q120 1000 800 960 Q1480 940 1500 500 L1700 1300 L-100 1300 Z" fill="#e58a7a" {...J27} strokeWidth={8} />
    <g transform={`translate(830 640) scale(${4.5 + 0.2 * k01(a, C.p22, C.p23)}) rotate(${-5 + 1.5 * s_(a * 2.6)})`}><Bebe6 estado={a > P.voz + 0.1 ? "sorri" : "ouve"} a={a} /></g>
    <g transform="translate(800 960) scale(5)"><Dedos6 rx={24} ry={15} rot={-4} /></g>
    <Brilhos a={a * 1.5} pts={[[230, 300, 30], [1120, 300, 34], [1290, 560, 26]]} />
    <Ov id="p6o22" a={a} k={1} x={1620} y={1190} s={2.3} expr={a > P.voz + 0.1 ? "ri" : "surpresa"} vira={-0.6} olho={[-24, -8]} incl={-6} maoE={[-40, -120]} maoD={[40, -120]} />
  </g>
</V>;
// ---------------------------------------------------------------- P23 — espelho: agora é Jesus, e ela encosta a cabeça
const c23 = (a: number) => { const e = suave(a, C.p23, C.p23 + 0.65), r = colo(a); return <V>
  <Sala33 janela={1640} /><Luz x={1060} y={620} rx={660} ry={580} o={0.8} />
  <g transform="translate(1060 800)"><Notas40 a={a + 1} n={5} s={0.9} larg={820} /></g>
  <g filter="url(#t2)"><g transform={`rotate(${r * 0.4} 1070 1520)`}>
    <Ps id="p6j23" a={a} k={2} x={1000} y={1500} s={3.05} {...JESUS2} expr="olhos-fechados" vira={0.4} incl={6} maoE={[-64, -130]} maoD={[126, -168]} />
    <Bia id="p6b23" a={a} k={3} x={lerp(1590, 1500, e)} y={1560} s={2.65} rot={-10 * e} expr={e > 0.6 ? "sorri" : "calmo"} vira={-0.3} incl={-3 * e} maoE={[-20, -156]} maoD={[24, -130]} />
    <g transform="translate(1542 962)"><g transform="scale(3.05)"><Dedos6 rx={18} ry={14} rot={30} /></g></g>
  </g>
    <Ov id="p6o23" a={a} k={1} x={360} y={1220} s={2.15} expr="doce" vira={0.6} olho={[24, -10]} incl={9} maoE={[-20, -112]} maoD={[20, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — talvez hoje ninguém tenha falado: todo mundo passa
const c24 = (a: number) => { const t = a - C.p24; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Tio id="p6t24" a={a} k={1} x={420 - 300 * t} y={1070 - 12 * abs(s_(a * 8))} s={1.9} expr="calmo" vira={-0.6} maoE={[-30, -160]} maoD={[30, -160]} frente={<g transform="translate(-10 -172) scale(0.6)"><Fone6 /></g>} />
    <Nair id="p6n24" a={a} k={3} x={1620 + 260 * t} y={1080 - 12 * abs(s_(a * 8 + 1))} s={1.95} expr="calmo" vira={0.6} maoE={[-40, -116]} maoD={[50, -116]} />
    <Rafa id="p6r24" a={a} k={2} x={920} y={1370} s={2.75} expr="triste" vira={0.5 * suave(a, C.p24, C.p24 + 0.5) - 0.3 * suave(a, C.p24 + 0.6, C.p25)} incl={3} maoE={[-52, -118]} maoD={[52, -118]} />
    <Ov id="p6o24" a={a} k={1} x={1330} y={1150} s={1.75} expr="triste" vira={-0.6} olho={[-24, -8]} maoE={[-96, -150]} maoD={[30, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — "que tá feliz de te ver": celular sem mensagem, a ovelha abana
const c25 = (a: number) => { const olhou = suave(a, P.que + 0.8, P.que + 1.2), s = 3.6, x = 700, y = 1500; return <V>
  <Sala33 janela={1600} cor={["#efe6dc", "#e5d9cc"]} />
  <g filter="url(#t2)">
    <Rafa id="p6r25" a={a} k={2} x={x} y={y} s={s} expr={olhou > 0.7 ? "calmo" : "triste"} vira={0.55 * olhou} olho={[lerp(4, 22, olhou), lerp(16, 4, olhou)]} maoE={[-46, -124]} maoD={[44, -124]} />
    <g transform={`translate(${x} ${y}) scale(${s})`}><g transform="translate(0 -158) scale(0.86)"><Fone6 vazio /></g>{[-36, 36].map((px) => <g key={px} transform={`translate(${px} -130)`}><Dedos6 pele={PELE.morena} rx={13} ry={15} /></g>)}</g>
    <Ov id="p6o25" a={a} k={1} x={1510} y={1200} s={2.35} expr="feliz" vira={-0.6} olho={[-24, -8]} pulo={18 * abs(s_(a * 7))} maoE={[-112, -190 + 30 * s_(a * 14)]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P26 — Deus falou: Jesus de braços abertos na porta
const c26 = (a: number) => { const e = suave(a, C.p26, C.p26 + 0.4); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)"><g transform="translate(1250 1090) scale(1.33)"><Porta6 /></g></g>
  <Luz x={1250} y={560} rx={380} ry={500} o={0.9} />
  <g filter="url(#t2)">
    <Ps id="p6j26" a={a} k={2} x={1250} y={1150} s={2.2} {...JESUS2} expr="fala" boca={boca(a, "I4h")} vira={-0.35} maoE={[lerp(-60, -124, e), lerp(-130, -200, e)]} maoD={[lerp(60, 124, e), lerp(-130, -200, e)]} />
    <Rafa id="p6r26" a={a} k={3} x={520} y={1420} s={2.7} expr={e > 0.6 ? "sorri" : "espanto"} vira={0.6} olho={[22, -6]} maoE={[-52, -124]} maoD={[52, -124]} />
    <Ov id="p6o26" a={a} k={1} x={1750} y={1180} s={1.75} expr="feliz" vira={-0.55} olho={[-24, -12]} maoE={[-118, -150]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — tá escrito
const c27 = (a: number) => { const e = suave(a, C.p27, C.p27 + 0.35); return <V>
  <FundoRaios a={a} cx={1340} cy={760} /><Luz x={1340} y={760} rx={620} ry={420} o={0.9} />
  <g filter="url(#t2)">
    <g transform="translate(960 640) scale(1.02)"><LivroAberto6 marca /></g>
    <Ov id="p6o27" a={a} k={1} x={430} y={690} s={1.7} expr="feliz" vira={0.55} olho={[24, 14]} incl={6} rot={4} maoE={[-60, -90]} maoD={[lerp(80, 122, e), lerp(-160, -108, e)]} objD={<g><path d="M0 0 L250 130" stroke="#3b2416" strokeWidth={15} strokeLinecap="round" /><path d="M0 0 L250 130" stroke="#c98f5a" strokeWidth={7} strokeLinecap="round" /><circle cx={258} cy={134} r={15} fill="#c8392b" {...J27} strokeWidth={3} /></g>} />
    <Brilhos a={a * 1.6} pts={[[1140, 520, 30], [1720, 600, 34], [1520, 430, 26]]} />
  </g>
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1050, 520), cena: c2 },
  { de: C.p3, cam: push(1.02, 1.09, 960, 540, 1040, 500), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 920, 620), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [POP + 0.02], 9, 0.3), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.08, 960, 540, 1060, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: c8 },
  { de: C.p9, cam: push(1.05, 1.0, 960, 620, 960, 540), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 900, 560, 1120, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.07, 960, 540, 1100, 540), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c12 },
  { de: C.p13, cam: push(1.08, 1.0, 1040, 560, 960, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 940, 570), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 860, 560), cena: c15 },
  { de: C.p16, cam: push(1.1, 1.0, 860, 520, 960, 540), tremor: (a) => tremor(a, [C.p16 + 0.04], 10, 0.4), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.07, 960, 540, 1100, 520), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.09, 960, 540, 930, 560), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1030, 600), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1080, 580), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.07, 960, 540, 1000, 620), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.06, 960, 540, 840, 590), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.06, 960, 540, 1100, 580), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.07, 960, 540, 880, 580), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.06, 960, 540, 1100, 620), cena: c27 },
];
export const APOIO_6: Ap[] = [
  { t: P.olha, txt: "É ISSO QUE VOCÊ *ACHA*?", ate: C.p3 - 0.05 },
  { t: P.livro + 0.3, txt: "QUASE NINGUÉM *LÊ*", ate: C.p8 - 0.05 },
  { t: P.talvez + 1.0, txt: "TALVEZ *HOJE*...", ate: C.p25 - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.6, sfx: "pagina", forca: 0.45 }, { t: P.quase - 0.1, sfx: "coral_brilho", forca: 0.25 }, { t: C.p2 + 0.1, sfx: "pop", forca: 0.3 }, { t: P.trab2 - 0.1, sfx: "baque", forca: 0.25 }, { t: P.cans - 0.25, sfx: "baque", forca: 0.25 },
  { t: POP, sfx: "pop", forca: 0.6 }, { t: P.sof - 0.15, sfx: "whoosh", forca: 0.35 }, ...[0, 1, 2].map((i) => ({ t: P.tres - 0.06 + i * 0.22, sfx: "pop", forca: 0.26 })), { t: P.bronca - 0.05, sfx: "baque", forca: 0.3 }, { t: P.bronca + 0.3, sfx: "baque", forca: 0.3 },
  { t: C.p10, sfx: "pagina", forca: 0.45 }, { t: C.p11 + 0.15, sfx: "coral_brilho", forca: 0.4 }, { t: P.noMeio - 0.1, sfx: "marca_texto", forca: 0.4 }, { t: P.cant, sfx: "marca_texto", forca: 0.4 },
  { t: C.p16, sfx: "coral_brilho", forca: 0.6 }, { t: C.p18, sfx: "coral_brilho", forca: 0.3 }, { t: P.voz + 0.1, sfx: "pop", forca: 0.22 }, { t: C.p26, sfx: "coral_brilho", forca: 0.3 }, { t: C.p27, sfx: "pagina", forca: 0.4 },
];
