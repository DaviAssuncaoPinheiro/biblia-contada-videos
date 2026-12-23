// Ep. 31 — PARTE 6, item 4 "O LIVRO DA VIDA" (I4–J3): o livro dourado desce · os discípulos e o "não é isso" · Lc 10:20 · famosos x o ladrão · Evódia e Síntique · 1Jo 5:13 · torcer/adivinhar/SABER · Jo 6:37.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bia, Biblioteca31, ChaoNuvem, Diabo26, EVODIA31, Folha26, FundoRaios, IRMAOS31, J27, JESUS2, JOAO31, LADRAO31, Livro31, LivroFechado31, PAULO30, Pena31, Placa, PortaCeu, Raios27, Ref26, SINTIQUE31, Terra29, Tio, TxtPag } from "./kit31";
import { Arame6, Cachecol6, Camera6, CasaIgreja6, Chapeu6, Cracha6, Deitado6, Margarida6, Oculos6, PortaLuz6, Tapete6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs, L = J27.stroke as string;
const M = {
  quarto: w("I4", "quarto"), so: w("I4", "só"), nome: w("I4", "nome"),
  quatro: w("I4b", "Quatro"), livro: w("I4b", "livro"), vida: w("I4b", "vida"),
  disc: w("I4c", "discípulos"), pul: w("I4c", "pulando"), ate: w("I4c", "Até"), dem: w("I4c", "demônios"), ejes: w("I4c", "E"), nao: w("I4c", "não"), imp: w("I4c", "importa"),
  aleg: w("J2", "alegrem"), nomeJ: w("J2", "nome"), ceu: w("J2", "céu"),
  rep: w("I4d", "Repara"), fam: w("I4d", "famosos"), nem: w("I4d", "Nem"), errou: w("I4d", "errou"), lad: w("I4d", "ladrão"), entrou: w("I4d", "entrou"),
  paulo: w("I4d2", "Paulo"), duas: w("I4d2", "duas"), brig: w("I4d2", "brigadas"), falando: w("I4d2", "falando"), escreveu: w("I4d2", "escreveu"), nomed: w("I4d2", "nome"), vidad: w("I4d2", "vida"), com: w("I4d2", "Com"), tudo: w("I4d2", "tudo"),
  da: w("I4e", "dá"), la: w("I4e", "lá"), dasim: w("I4e", "Dá", 2), prim: w("I4e", "Primeira"), eu: w("I4e", "eu"), creem: w("I4e", "creem"), sab: w("I4e", "saberem"), eterna: w("I4e", "eterna"),
  torcer: w("I4f", "torcer"), nao2: w("I4f", "Não", 2), adiv: w("I4f", "adivinhar"), epra: w("I4f", "É", 3), saber: w("I4f", "saber"),
  se: w("I4g", "se"), acha: w("I4g", "acha"), lugar: w("I4g", "lugar"), escuta: w("I4g", "escuta"), falou: w("I4g", "falou"),
  quem: w("J3", "Quem"), eun: w("J3", "eu"), nunca: w("J3", "nunca"), emb: w("J3", "embora"),
};
const C = {
  p1: INI.i4, p2: D(M.quatro - 0.1), p3: D(w("I4c", "Uma") - 0.1), p4: D(M.ate - 0.08), p5: D(M.ejes - 0.08), p6: D(M.aleg - 0.1), p7: D(M.nomeJ - 0.06),
  p8: D(M.rep - 0.08), p9: D(M.nem - 0.08), p10: D(M.lad - 0.09), p11: D(M.paulo - 0.08), p12: D(M.duas - 0.08), p13: D(M.falando - 0.1), p14: D(M.nomed - 0.08), p15: D(M.com - 0.08),
  p16: D(M.da - 0.1), p17: D(M.dasim - 0.08), p18: D(M.eu - 0.08), p19: D(M.sab - 0.08), p20: D(w("I4f", "Não") - 0.08), p21: D(M.nao2 - 0.08), p22: D(M.epra - 0.08),
  p23: D(w("I4g", "E") - 0.08), p24: D(M.escuta - 0.08), p25: D(M.quem - 0.08), p26: D(M.eun - 0.08),
};

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — o quarto: o livro dourado desce na luz
const c1 = (a: number) => { const k = Easing.out(Easing.cubic)(k01(a, C.p1, M.nome + 0.3)), y = lerp(-120, 540, k) + 8 * s_(a * 3); return <V>
  <Biblioteca31 a={a} />
  <path d={`M1010 -200 L1350 -200 L1600 900 L760 900 Z`} fill="#fff3bf" opacity={0.55 + 0.1 * s_(a * 4)} />
  <Luz x={1180} y={y} rx={430} ry={430} />
  <g transform={`translate(1180 ${y})`}><Raios27 a={a} r={470} op={0.55} /></g>
  <g filter="url(#t2)"><g transform={`translate(1180 ${y}) rotate(${3 * s_(a * 2)})`}><LivroFechado31 qual="vida" n="4" s={1.35} /></g>
    <Ov id="p6a" a={a} k={1} x={390} y={1180} s={2.5} expr="surpresa" vira={0.7} olho={[22, lerp(-20, -6, k)]} incl={lerp(-9, -3, k)} maoE={[-70, -90]} maoD={[104, lerp(-200, -160, k)]} /></g>
  <Brilhos a={a} pts={[[850, y - 160, 34], [1520, y - 60, 30], [1450, y + 270, 24], [880, y + 200, 28]]} />
</V>; };
// ---------------------------------------------------------------- P2 — LIVRO DA VIDA; a ovelha sobe na pilha pra ver
const PILHA = ["#4f7fae", "#c4513d", "#6b9a5f", "#8b6aa3"];
const c2 = (a: number) => {
  const ts = [0, 1, 2, 3].map((i) => C.p2 + 0.08 + i * 0.22), h = ts.reduce((t, x) => t + 64 * suave(a, x, x + 0.14), 0), pulo = ts.reduce((t, x) => t + (a > x && a < x + 0.22 ? 50 * s_(Math.PI * (a - x) / 0.22) : 0), 0);
  return <V>
    <Biblioteca31 a={a} />
    <Luz x={1220} y={530} rx={620} ry={560} o={0.9} />
    <g transform="translate(1220 530)"><Raios27 a={a} r={640} op={0.5} /></g>
    <g filter="url(#t2)">
      <g transform={`translate(1220 ${528 + 6 * s_(a * 3)}) scale(${1 + 0.05 * salta(a, M.vida - 0.05, 0.3) - 0.0})`}><LivroFechado31 qual="vida" s={1.68} />
        <g fontFamily={FONTE.titulo} textAnchor="middle" fill="#fffaf0" stroke={L} strokeWidth={8} paintOrder="stroke"><text x={40} y={-90} fontSize={132}>LIVRO DA</text>{a > M.vida - 0.12 && <g transform={`translate(40 150) scale(${salta(a, M.vida - 0.12, 0.28)})`}><text fontSize={256} fill="#c8392b" stroke="#fffaf0" strokeWidth={20}>VIDA</text></g>}</g></g>
      <g transform="translate(440 1010)">{PILHA.map((c, i) => { const q = suave(a, ts[i] - 0.12, ts[i] + 0.06); return q <= 0 ? null : <g key={c} transform={`translate(${lerp(-700, (i % 2 ? 14 : -10), q)} ${-i * 64})`}><Deitado6 cor={c} /></g>; })}</g>
      <Ov id="p6b" a={a} k={1} x={440} y={1010 - h} s={1.75} expr={a > M.vida ? "ri" : "surpresa"} vira={0.7} olho={[22, -4]} pulo={pulo / 1.75} incl={6 * suave(a, ts[3], ts[3] + 0.3)} maoE={[-84, -170]} maoD={[108, -186 + 10 * s_(a * 7)]} />
    </g>
    <Impacto a={a} de={M.vida} x={1260} y={680} r={300} n={12} />
    <Brilhos a={a} pts={[[760, 420, 36], [1720, 300, 40], [1700, 830, 30]]} />
  </V>;
};
// ---------------------------------------------------------------- P3/P4/P5 — a estrada: os discípulos pulando
const DISC: [number, number, number][] = [[560, 2.05, 0], [850, 2.2, 1], [1140, 2.0, 2]];
const PRE = [IRMAOS31[0], IRMAOS31[2], IRMAOS31[4]];
const alt = (a: number, i: number) => 110 * abs(s_((a - C.p3) * 4.6 + i * 1.1));
const HOLD = [90, 135, 105];
const Discipulos: React.FC<{ a: number; id: string; dx?: number; freeze?: number; chapeus?: boolean; y?: number }> = ({ a, id, dx = 0, freeze, chapeus, y = 1100 }) => <>
  {DISC.map(([x, s, i]) => { const f = freeze === undefined ? 0 : suave(a, freeze - 0.16, freeze + 0.02), h = lerp(alt(a, i), HOLD[i], f), parou = f >= 1, t = parou ? freeze! : a, up = s_(t * 11 + i) * 12; return <g key={i}>
    <ellipse cx={x + dx} cy={y + 12} rx={110 - h * 0.3} ry={18} fill={L} opacity={0.18} />
    <Ps id={`${id}${i}`} a={t} k={i + 3} x={x + dx} y={y - h} s={s} {...PRE[i]} expr={parou ? "espanto" : "sorri"} vira={parou ? 0.8 : 0.2} rot={parou ? [-6, 3, -3][i] : 4 * s_(a * 6 + i)} maoE={[-96, -310 + up]} maoD={[96, -310 - up]} />
    {chapeus && (() => { const u = k01(a, M.pul - 0.05 + i * 0.09, M.pul + 0.85 + i * 0.09); return <g transform={`translate(${x + dx + (i - 1) * 70 * u} ${lerp(y - h - 390 * s, 220 + i * 45, s_(Math.PI * Math.min(0.62, u)))}) rotate(${u * (i % 2 ? -300 : 320)}) scale(${s * 0.82})`}>{a > M.pul - 0.05 + i * 0.09 && <Chapeu6 cor={["#e8c069", "#c8674c", "#6f93b8"][i]} />}</g>; })()}
  </g>; })}
</>;
const c3 = (a: number) => { const chega = Easing.out(Easing.quad)(k01(a, C.p3, M.pul)); return <V>
  <Terra29 id="p6t3" a={a} estrada />
  <g filter="url(#t2)">
    <Discipulos a={a} id="p6d3" dx={lerp(-420, 40, chega)} chapeus />
    <Ps id="p6j3" a={a} k={2} x={1620} y={1130} s={2.35} {...JESUS2} expr="sorri" vira={-0.7} maoE={[-84, -170]} maoD={[68, -130]} />
    <Ov id="p6c" a={a} k={1} x={lerp(60, 250, chega)} y={1130} s={1.85} expr="ri" vira={0.6} pulo={44 * abs(s_((a - C.p3) * 6))} maoE={[-96, -200]} maoD={[96, -200]} />
  </g>
</V>; };
const c4 = (a: number) => { const q = Easing.in(Easing.quad)(k01(a, M.dem - 0.15, C.p5 + 0.2)), x = lerp(1330, 2160, q), pula = abs(s_(a * 9)); return <V>
  <Terra29 id="p6t4" a={a} estrada />
  <g filter="url(#t2)">
    {[0, 1].map((i) => <Ps key={i} id={`p6d4${i}`} a={a} k={i + 3} x={560 + i * 340} y={1180 - 36 * abs(s_(a * 7 + i))} s={2.5} {...PRE[i]} expr="sorri" vira={0.8} maoE={[-80, -130]} maoD={[132, -268 + 12 * s_(a * 10 + i)]} dedoD />)}
    <Diabo26 x={x} y={930 - 70 * pula} s={1.5} rot={16} expr="susto" olho={[-16, 0]} maoE={[-130, -200 + 50 * s_(a * 18)]} maoD={[130, -200 - 50 * s_(a * 18)]} fase={a * 14} />
    <Ov id="p6d" a={a} k={1} x={230} y={1180} s={2.1} expr="ri" vira={0.7} olho={[22, -6]} incl={5 * s_(a * 8)} maoE={[-40, -110]} maoD={[118, -176]} />
  </g>
  {[0, 1, 2].map((i) => <Poeira key={i} a={a} de={M.dem + i * 0.28} x={lerp(1330, 2160, Math.min(1, i * 0.24))} y={940} s={1.2} />)}
</V>; };
const c5 = (a: number) => { const dedo = suave(a, M.nao - 0.18, M.nao + 0.02); return <V>
  <Terra29 id="p6t5" a={a} estrada />
  <Luz x={1570} y={560} rx={330} ry={470} o={0.65} />
  <g filter="url(#t2)">
    <Discipulos a={a} id="p6d5" dx={-60} freeze={M.nao} y={1120} />
    <Ps id="p6j5" a={a} k={2} x={1590} y={1200} s={2.7} {...JESUS2} expr={a > M.nao - 0.1 ? "fala" : "sorri"} boca={boca(a, "I4c")} vira={-0.6} maoE={[lerp(-70, -112, dedo), lerp(-130, -186, dedo)]} maoD={[lerp(66, 90, dedo), lerp(-130, -318, dedo)]} dedoD={dedo > 0.5} />
    <Ov id="p6e" a={a} k={1} x={220} y={1130} s={1.9} expr={a > M.nao ? "surpresa" : "ri"} vira={0.7} olho={[22, -6]} pulo={a > M.nao ? 70 : alt(a, 1) * 0.6} maoE={[-96, -196]} maoD={[96, -196]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — close em Jesus: "se alegrem porque..."
const c6 = (a: number) => { const ap = suave(a, M.aleg + 0.3, M.aleg + 0.7); return <V>
  <FundoRaios a={a} cx={1260} cy={380} /><Luz x={1270} y={420} rx={620} ry={520} />
  <g filter="url(#t2)">
    <Ps id="p6j6" a={a} k={2} x={1270} y={1560} s={3.8} {...JESUS2} expr={boca(a, "J2") > 0 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.3} incl={-3} maoE={[lerp(-70, -118, ap), lerp(-130, -300, ap)]} maoD={[74, -130]} />
    {ap > 0.3 && <g transform={`translate(${1270 + (lerp(-70, -118, ap) - 3) * 3.8} ${1560 + (lerp(-130, -300, ap) - 12) * 3.8})`} fill="none" strokeLinecap="round"><path d="M0 0 L-3 -62" stroke={L} strokeWidth={48} /><path d="M0 0 L-3 -62" stroke="#ecbd96" strokeWidth={27} /></g>}
    <Ov id="p6f" a={a} k={1} x={380} y={1240} s={2.4} expr="doce" vira={0.7} olho={[22, -14]} incl={6} maoE={[-52, -92]} maoD={[60, -96]} />
  </g>
  <Brilhos a={a} pts={[[640, 330, 30], [1760, 260, 34], [1740, 800, 24]]} />
</V>; };
// ---------------------------------------------------------------- P7 — o céu se abre: o livro com nomes de luz
const Nomes: React.FC<{ a: number; xs: string[]; de: number }> = ({ a, xs, de }) => <g>{xs.map((n, i) => { const e = salta(a, C.p7 + de + i * 0.22, 0.3); return e <= 0 ? null : <g key={n} transform={`translate(0 ${-130 + i * 132}) scale(${e})`}><ellipse rx={180} ry={56} fill="#ffe680" opacity={0.85} filter="url(#bri2)" /><text y={30} fontFamily={FONTE.titulo} fontSize={92} fill="#8a5a10" textAnchor="middle">{n}</text></g>; })}</g>;
const c7 = (a: number) => <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe3ef" /><Luz x={1100} y={480} rx={1000} ry={700} />
  <g transform="translate(1100 500)"><Raios27 a={a} r={1100} op={0.6} /></g>
  <ChaoNuvem y={930} a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(1110 ${lerp(640, 540, suave(a, C.p7, C.p7 + 0.5))})`}><Livro31 qual="vida" a={a} s={1.18} abre={Easing.out(Easing.back(1.1))(k01(a, C.p7 - 0.05, C.p7 + 0.45))} esq={<Nomes a={a} xs={["PEDRO", "MARTA", "TIAGO"]} de={0.3} />} dir={<Nomes a={a} xs={["ANA", "JOÃO", "RUTE"]} de={0.42} />} /></g>
    <Ov id="p6g" a={a} k={1} x={290} y={1180} s={2.1} expr={a > M.ceu - 0.1 ? "ri" : "surpresa"} vira={0.6} olho={[20, -18]} incl={-7} maoE={[-60, -90]} maoD={[104, -186]} />
  </g>
  <Ref26 x={1640} y={120} txt="LC 10:20" s={1.25 * salta(a, C.p7 + 0.25, 0.3)} />
  <Brilhos a={a} pts={[[520, 330, 40], [1800, 420, 34], [1760, 800, 28], [430, 620, 26], [1100, 110, 30]]} />
</V>;
// ---------------------------------------------------------------- P8 — tapete vermelho dos famosos: riscado
const c8 = (a: number) => { const x = suave(a, M.fam - 0.08, M.fam + 0.28), fl = (f: number) => Math.max(0, 1 - ((a * 2.6 + f) % 1) * 4); return <V>
  <Tapete6 />
  <g filter="url(#t2)">
    {([[720, 0], [1080, 1], [1440, 3]] as const).map(([px, i], n) => <Ps key={n} id={`p6h${n}`} a={a} k={n + 2} x={px} y={1120 - 8 * abs(s_(a * 3 + n))} s={2.15} {...[{ tunica: "#b98bb0", mulher: true, cabeloTipo: "longo" as const, cabelo: "#2f2119", faixa: "#edbd4f" }, { tunica: "#3f4a6b", cabeloTipo: "curto" as const, cabelo: "#d8b04e", faixa: "#edbd4f" }, { tunica: "#d8b04e", mulher: true, cabeloTipo: "longo" as const, cabelo: "#a4552c", faixa: "#c8392b" }][n]} expr={a > M.fam + 0.2 ? "espanto" : "sorri"} vira={i === 0 ? 0.2 : -0.2} maoE={n === 1 ? [-100, -280] : [-52, -150]} maoD={n === 1 ? [64, -130] : [96, -270 - 10 * s_(a * 5 + n)]} frente={<Oculos6 />} />)}
    <g transform="translate(1760 640) scale(1.3)"><Camera6 flash={fl(0)} /></g><g transform="translate(560 540) scale(1.1)"><Camera6 flash={fl(0.5)} /></g>
    <Ov id="p6h" a={a} k={1} x={270} y={1150} s={2.05} expr={a > M.fam ? "firme" : "surpresa"} vira={0.6} olho={[20, -8]} maoE={[-54, -90]} maoD={a > M.fam ? [110, -170] : [66, -110]} />
  </g>
  {x > 0 && <g stroke="#d8392b" strokeWidth={46} strokeLinecap="round" fill="none"><path d={`M620 330 L${620 + 960 * Math.min(1, x * 2)} ${330 + 620 * Math.min(1, x * 2)}`} />{x > 0.5 && <path d={`M1580 330 L${1580 - 960 * (x * 2 - 1)} ${330 + 620 * (x * 2 - 1)}`} />}</g>}
</V>; };
// ---------------------------------------------------------------- P9 — a auréola de arame cai
const c9 = (a: number) => { const t = M.errou - 0.2, q = Easing.in(Easing.quad)(k01(a, t, t + 0.55)), caiu = a > t + 0.15; return <V>
  <FundoRaios a={a} cx={1150} cy={480} cor="#d7eaf0" cor2="#c2dfe8" /><rect x={-200} y={930} width={2320} height={350} fill="#d9a566" /><path d="M-200 930 L2120 930" stroke={L} strokeWidth={7} />
  <g filter="url(#t2)">
    <Ps id="p6i" a={a} k={4} x={1150} y={1470} s={3.4} tunica="#fffaf0" faixa="#8fb0d8" cabeloTipo="curto" cabelo="#4a2f1f" expr={caiu ? "espanto" : a > C.p9 + 0.5 ? "sorri" : "olhos-fechados"} vira={caiu ? 0.5 : -0.1} incl={caiu ? 5 : -5} maoE={caiu ? [-110, -200] : [-10, -176]} maoD={caiu ? [118, -250] : [10, -176]} />
    <g transform={`translate(${lerp(1150, 1560, q)} ${lerp(140, 900, q) - 90 * s_(Math.PI * q) + 5 * s_(a * 6) * (1 - q)}) rotate(${q * 420 + 4 * s_(a * 4)}) scale(1.7)`}><Arame6 /></g>
    <Ov id="p6i2" a={a} k={1} x={370} y={1230} s={2.5} expr={caiu ? "ri" : "firme"} vira={0.6} olho={[22, -8]} incl={caiu ? 8 : 0} maoE={[-52, -90]} maoD={caiu ? [74, -168] : [60, -90]} />
  </g>
  <Impacto a={a} de={t + 0.55} x={1560} y={920} r={110} />
</V>; };
// ---------------------------------------------------------------- P10 — o ladrão entrou
const c10 = (a: number) => { const e = suave(a, C.p10, C.p10 + 0.5); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cfe8ef" /><Luz x={1270} y={500} rx={820} ry={640} />
  <g filter="url(#t2)">
    <g transform="translate(1290 990) scale(1.08)"><PortaCeu a={a} /></g>
    <Ps id="p6l" a={a} k={5} x={lerp(1390, 1270, e)} y={1180 - 14 * abs(s_(a * 7))} s={2.6} {...LADRAO31} expr="sorri" vira={-0.5} incl={3 * s_(a * 5)} maoE={[-108, -206]} maoD={[92, -270 + 14 * s_(a * 10)]} />
    <Ov id="p6j" a={a} k={1} x={640} y={1180} s={2.55} expr="ri" vira={0.7} olho={[22, -8]} incl={5} maoE={[-52, -92]} maoD={[138, -204]} />
    <g transform={`translate(${640 + 160 * 2.55} ${1180 - 202 * 2.55})`}><Cracha6 s={1.35} /></g>
  </g>
  <ChaoNuvem y={1150} a={a} />
  <Brilhos a={a} pts={[[780, 320, 34], [1760, 380, 30], [900, 560, 24]]} />
</V>; };
// ---------------------------------------------------------------- P11 — Paulo escreve pedindo ajuda
const Mesa6: React.FC = () => <g><path d="M-420 0 L420 0 L450 70 L-450 70 Z" fill="#c98f5a" {...J27} strokeWidth={7} /><path d="M-450 70 L450 70 L450 130 L-450 130 Z" fill="#a86b3c" {...J27} strokeWidth={7} /><path d="M-390 130 L-380 420 M390 130 L380 420" stroke={L} strokeWidth={30} /></g>;
const Carta: React.FC<{ n: number }> = ({ n }) => <g><path d="M-190 -20 L190 -30 L230 70 L-220 76 Z" fill="#fffaf0" {...J27} strokeWidth={5} />{[0, 1, 2].map((i) => { const k = Math.max(0, Math.min(1, n * 3 - i)); return k > 0 ? <path key={i} d={`M${-150 - i * 10} ${i * 26} q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} fill="none" stroke="#8d7a63" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /> : null; })}</g>;
const PauloMesa: React.FC<{ a: number; n: number; id: string; x: number; expr?: "firme" | "sorri" | "calmo" }> = ({ a, n, id, x, expr = "calmo" }) => { const u = (n * 3) % 1, px = lerp(-150, 130, n >= 1 ? 1 : u) + 4 * s_(a * 30), py = Math.min(2, Math.floor(n * 3)) * 26 + 3 * s_(a * 37); return <g>
  <Ps id={id} a={a} k={3} x={x} y={1360} s={3} {...PAULO30} expr={expr} vira={-0.25} incl={-5} maoE={[-84, -156]} maoD={[24 + px * 0.2, -158 + 2 * s_(a * 30)]} />
  <g transform={`translate(${x - 40} 850)`}><Mesa6 /><g transform="scale(1.2)"><Carta n={n} /><g transform={`translate(${px} ${py})`}><Pena31 s={0.9} rot={18} /></g></g></g>
</g>; };
const c11 = (a: number) => <V>
  <CasaIgreja6 />
  <g filter="url(#t2)">
    <PauloMesa a={a} n={k01(a, C.p11, C.p12 + 0.2)} id="p6m" x={1220} />
    <Ov id="p6k" a={a} k={1} x={390} y={1220} s={2.5} expr="doce" vira={0.7} olho={[22, 2]} incl={6 + 2 * s_(a * 3)} maoE={[-52, -92]} maoD={[116, -130]} />
    <g transform={`translate(${390 + 130 * 2.5} ${1220 - 130 * 2.5})`}><path d="M-44 0 Q-52 70 0 74 Q52 70 44 0 L28 -10 L-28 -10 Z" fill="#7d6aa3" {...J27} /><ellipse cy={-10} rx={28} ry={10} fill="#2b2430" {...J27} /></g>
  </g>
</V>;
// ---------------------------------------------------------------- P12 — Evódia e Síntique de costas uma pra outra
const Bico: React.FC = () => <g><ellipse cx={0} cy={-268} rx={11} ry={9} fill="#c8674c" stroke={L} strokeWidth={3.4} /><path d="M-32 -322 L-10 -312 M32 -322 L10 -312" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>;
const c12 = (a: number) => { const hum = a > M.brig - 0.1, b = 1 + 0.015 * s_(a * 5); return <V>
  <CasaIgreja6 />
  <g filter="url(#t2)">
    {([[760, "#d8b04e", -0.7], [1110, "#7fa36b", 0], [1460, "#8d8478", 0.7]] as const).map(([x, cor, v], i) => <Ps key={i} id={`p6n${i}`} a={a} k={i + 6} x={x} y={900} s={1.6} tunica={cor} cabeloTipo={i === 1 ? "cacheado" : "curto"} barba={i === 2 ? "cheia" : "nenhuma"} mulher={i === 1} expr={hum ? "triste" : "calmo"} vira={hum ? v * (s_(a * 2.4) > 0 ? 1 : -1) : 0} maoE={[-14, -150]} maoD={[14, -150]} />)}
    <Ps id="p6ev" a={a} k={2} x={730} y={1190} s={2.6 * b} {...EVODIA31} expr="firme" vira={-0.9} incl={-7} maoE={[20, -170]} maoD={[-20, -168]} frente={<Bico />} />
    <Ps id="p6si" a={a} k={5} x={1510} y={1190} s={2.6 * (2 - b)} {...SINTIQUE31} expr="firme" vira={0.9} incl={7} maoE={[20, -168]} maoD={[-20, -170]} frente={<Bico />} />
    <Ov id="p6l2" a={a} k={1} x={250} y={1180} s={1.9} expr={hum ? "medo" : "surpresa"} vira={0.7} olho={[20 * (s_(a * 3) > 0 ? 1 : -0.3), -6]} maoE={[-40, -110]} maoD={[40, -110]} />
  </g>
  {[[900, 1], [1340, -1]].map(([x, l]) => <g key={x} transform={`translate(${x} 330) scale(${salta(a, M.brig - 0.05, 0.3)})`} fill="none" stroke="#c8392b" strokeWidth={13} strokeLinecap="round"><path d={`M${-24 * l} -34 q${30 * l} 6 ${50 * l} -18 M${-20 * l} 4 l${60 * l} 0 M${-24 * l} 40 q${30 * l} -6 ${50 * l} 18`} /></g>)}
</V>; };
// ---------------------------------------------------------------- P13 — ele escreveu (Fp 4:3)
const c13 = (a: number) => <V>
  <CasaIgreja6 />
  <Luz x={1200} y={620} rx={520} ry={420} o={0.6 * suave(a, M.escreveu - 0.2, M.escreveu + 0.3)} />
  <g filter="url(#t2)">
    <PauloMesa a={a} n={k01(a, M.escreveu - 0.3, C.p14)} id="p6o" x={1200} expr="sorri" />
    <Ov id="p6m2" a={a} k={1} x={390} y={1230} s={2.5} expr={a > M.escreveu ? "feliz" : "doce"} vira={0.7} olho={[22, 2]} incl={4 * s_(a * 3)} maoE={[-52, -92]} maoD={[112, -168]} />
  </g>
  <Ref26 x={1600} y={320} txt="FP 4:3" s={1.6 * salta(a, M.escreveu - 0.05, 0.3)} />
</V>;
// ---------------------------------------------------------------- P14 — os dois nomes lado a lado no livro
const c14 = (a: number) => { const nm = (t: string, t0: number) => <g>{a > t0 && <g transform={`scale(${salta(a, t0, 0.3)})`}><ellipse rx={210} ry={90} fill="#ffe680" opacity={0.7} filter="url(#bri2)" /><TxtPag linhas={[[t, 112]]} /></g>}<path d="M-190 96 L190 96" stroke="#d9c49a" strokeWidth={7} /></g>; return <V>
  <FundoRaios a={a} cx={1150} cy={520} /><Luz x={1140} y={530} rx={760} ry={520} />
  <g filter="url(#t2)">
    <g transform={`translate(1140 ${560 + 6 * s_(a * 3)})`}><Livro31 qual="vida" a={a} s={1.45} esq={nm("EVÓDIA", M.nomed)} dir={nm("SÍNTIQUE", M.nomed + 0.55)} /></g>
    <g transform={`translate(${a < M.nomed + 0.55 ? 790 + 170 * suave(a, M.nomed, M.nomed + 0.45) : 1420 + 170 * suave(a, M.nomed + 0.55, M.nomed + 1)} ${790 + 6 * s_(a * 30)})`}><Pena31 s={1.15} rot={14} /></g>
    <Ov id="p6n2" a={a} k={1} x={300} y={1250} s={2.3} expr={a > M.vidad - 0.2 ? "ri" : "surpresa"} vira={0.7} olho={[22, -10]} incl={5} maoE={[-52, -92]} maoD={[104, -176]} />
  </g>
  <Brilhos a={a} pts={[[640, 200, 30], [1780, 280, 34], [1740, 860, 26]]} />
</V>; };
// ---------------------------------------------------------------- P15 — com briga e tudo: elas se olham e riem
const c15 = (a: number) => { const r = a > C.p15 + 0.45, k = suave(a, C.p15, C.p15 + 0.45), q = r ? 10 * abs(s_(a * 9)) : 0; return <V>
  <CasaIgreja6 /><Luz x={1150} y={560} rx={600} ry={460} o={0.7} />
  <g filter="url(#t2)">
    <Ps id="p6ev2" a={a} k={2} x={830} y={1450 - q} s={3.3} {...EVODIA31} expr={r ? "sorri" : "calmo"} vira={lerp(-0.8, 0.8, k)} incl={lerp(-6, 6, k)} maoE={[-50, -140]} maoD={[lerp(40, 112, k), -180]} />
    <Ps id="p6si2" a={a} k={5} x={1520} y={1450 - q} s={3.3} {...SINTIQUE31} expr={r ? "sorri" : "calmo"} vira={lerp(0.8, -0.8, k)} incl={lerp(6, -6, k)} maoE={[lerp(-40, -100, k), -180]} maoD={[50, -140]} />
    <Ov id="p6o2" a={a} k={1} x={250} y={1220} s={2.2} expr="ri" vira={0.7} olho={[22, -6]} pulo={r ? 14 * abs(s_(a * 8)) : 0} maoE={[-90, -186]} maoD={[96, -190]} />
  </g>
  <Placa x={1370} y={150} w={1000} rot={-2} linhas={[["COM BRIGA E *TUDO*", 100]]} s={salta(a, M.com - 0.05, 0.28)} />
</V>; };
// ---------------------------------------------------------------- P16 — Bia pergunta, olhando pra câmera
const c16 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={480} cor="#fbe6b8" cor2="#f6d99a" /><Luz x={1200} y={480} rx={520} ry={480} o={0.75} />
  <g filter="url(#t2)">
    <Bia id="p6p" a={a} k={2} x={1180} y={1580} s={3.9} expr={a > M.la - 0.1 ? "triste" : "calmo"} vira={0} incl={7 * suave(a, M.da, M.da + 0.8)} maoE={[-70, -130]} maoD={[14, -200]} />
    <Ov id="p6p2" a={a} k={1} x={370} y={1240} s={2.4} expr={a > M.la - 0.4 ? "surpresa" : "doce"} vira={0.4} olho={[18, -8]} incl={-6} maoE={[-52, -92]} maoD={[40, -150]} />
  </g>
  {[[1640, 420, 0], [1720, 640, 0.35], [650, 370, 0.7]].map(([x, y, d], i) => { const e = salta(a, C.p16 + 0.3 + d, 0.3); return e <= 0 ? null : <g key={i} transform={`translate(${x} ${y + 12 * s_(a * 3 + i)}) scale(${e}) rotate(${(i - 1) * 10})`}><text y={50} fontFamily={FONTE.titulo} fontSize={170 - i * 20} fill="#c8392b" stroke="#fffaf0" strokeWidth={14} paintOrder="stroke" textAnchor="middle">?</text></g>; })}
</V>;
// ---------------------------------------------------------------- P17 — DÁ. 1 João 5:13
const c17 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p17, C.p17 + 0.4)); return <V>
  <FundoRaios a={a} cx={1220} cy={540} /><Luz x={1220} y={560} rx={880} ry={600} o={0.7} />
  <g transform={`translate(1250 ${lerp(1500, 545, ent)})`}><Folha26 titulo="1 JOÃO 5:13" linhas={[{ txt: "ESCREVI ISSO", tam: 118 }, { txt: "PRA VOCÊS", tam: 130 }]} h={740} w={1000} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="p6q" a={a} k={1} x={380} y={1250} s={2.85} expr={a > M.prim ? "feliz" : "ri"} vira={0.6} olho={[20, -6]} pulo={a < M.prim ? 30 * abs(s_((a - C.p17) * 7)) : 0} incl={3 + 2 * s_(a * 2.4)} maoE={[-96, -188]} maoD={[118, -176]} /></g>
</V>; };
// ---------------------------------------------------------------- P18 — João velhinho escreve, rosto grande
const c18 = (a: number) => { const n = k01(a, C.p18, C.p19), u = (n * 3) % 1, px = lerp(-150, 130, u) + 4 * s_(a * 30); return <V>
  <CasaIgreja6 /><Luz x={1200} y={500} rx={640} ry={520} o={0.8} cor="#ffe7a0" />
  <g filter="url(#t2)">
    <Ps id="p6r" a={a} k={3} x={1220} y={1450} s={3.7} {...JOAO31} expr={a > M.creem - 0.1 ? "sorri" : "calmo"} vira={-0.2} incl={-4} maoE={[-80, -160]} maoD={[30 + px * 0.16, -162 + 2 * s_(a * 30)]} />
    <g transform="translate(1180 840)"><Mesa6 /><g transform="scale(1.3)"><Carta n={n} /><g transform={`translate(${px} ${Math.min(2, Math.floor(n * 3)) * 26})`}><Pena31 s={0.85} rot={18} /></g></g></g>
    <Ov id="p6r2" a={a} k={1} x={360} y={1230} s={2.4} expr="doce" vira={0.7} olho={[22, 0]} incl={7 + 2 * s_(a * 2.6)} maoE={[-52, -92]} maoD={[60, -100]} />
  </g>
  <Brilhos a={a} pts={[[700, 330, 30], [1700, 300, 34]]} />
</V>; };
// ---------------------------------------------------------------- P19 — "saberem": PRA SABER
const c19 = (a: number) => <V>
  <FundoRaios a={a} cx={1220} cy={540} /><Luz x={1220} y={560} rx={880} ry={600} o={0.85} />
  <g transform={`translate(1250 545) scale(${1 + 0.03 * salta(a, M.sab, 0.4)})`}><Folha26 titulo="1 JOÃO 5:13" linhas={[{ txt: "PRA *SABER*", tam: 160, m: suave(a, M.sab, M.sab + 0.45) }, { txt: "QUE TÊM", tam: 110 }, { txt: "A VIDA ETERNA", tam: 110 }]} h={740} w={1000} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="p6s" a={a} k={1} x={380} y={1250} s={2.85} expr={a > M.eterna - 0.1 ? "ri" : "doce"} vira={0.6} olho={[20, -6]} incl={5} maoE={[-30, -112]} maoD={[118, -172]} /></g>
  <Brilhos a={a} pts={[[680, 220, 34], [1800, 300, 40], [1760, 880, 28]]} />
</V>;
// ---------------------------------------------------------------- P20/21/22 — torcer · adivinhar · SABER
const c20 = (a: number) => { const q = abs(s_(a * 8)); return <V>
  <FundoRaios a={a} cx={1000} cy={560} cor="#d7eaf0" cor2="#c2dfe8" /><rect x={-200} y={960} width={2320} height={320} fill="#9dbb7c" /><path d="M-200 960 L2120 960" stroke={L} strokeWidth={7} />
  {Array.from({ length: 36 }, (_, i) => <rect key={i} x={(i * 263) % 1920} y={((i * 157 + a * 260) % 1000) - 40} width={22} height={36} rx={5} transform={`rotate(${i * 37 + a * 90} ${(i * 263) % 1920 + 11} ${((i * 157 + a * 260) % 1000) - 22})`} fill={["#3f7fc4", "#f6c945", "#c8392b", "#fffaf0"][i % 4]} stroke={L} strokeWidth={3} />)}
  <g filter="url(#t2)">
    <Ov id="p6t" a={a} k={1} x={960} y={1180 - 30 * q} s={3.1} expr="medo" vira={0} olho={[0, -16]} objFrente={<g><Cachecol6 />{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 98} -196) scale(${l} 1)`} fill="none" strokeLinecap="round"><path d="M-6 -8 Q4 -30 14 -46" stroke={L} strokeWidth={19} /><path d="M-6 -8 Q4 -30 14 -46" stroke="#8a5631" strokeWidth={11} /><path d="M12 -8 Q4 -30 -6 -46" stroke={L} strokeWidth={19} /><path d="M12 -8 Q4 -30 -6 -46" stroke="#a8703f" strokeWidth={11} /></g>)}</g>} maoE={[-100, -190]} maoD={[100, -190]} />
  </g>
</V>; };
const c21 = (a: number) => { const n = Math.max(3, 10 - Math.floor(k01(a, C.p21 + 0.15, C.p22) * 7)); return <V>
  <Terra29 id="p6t21" a={a} />
  <g filter="url(#t2)">
    <Ov id="p6u" a={a} k={1} x={860} y={1200} s={3.1} expr={s_(a * 5) > 0 ? "triste" : "surpresa"} vira={0.3} olho={[16, 0]} incl={8 * s_(a * 3)} maoE={[-14, -96]} maoD={[108, -148 + 8 * s_(a * 10)]} />
    <g transform={`translate(${860 + 132 * 3.1} ${1200 - 212 * 3.1}) scale(1.6)`}><Margarida6 n={n} /></g>
    {[0, 1, 2, 3].map((i) => { const u = (a * 0.9 + i / 4) % 1; return <ellipse key={i} cx={1330 + 180 * u + 30 * s_(u * 8 + i)} cy={540 + 440 * u} rx={20} ry={44} transform={`rotate(${u * 320 + i * 60} ${1330 + 180 * u} ${540 + 440 * u})`} fill="#fffdf6" stroke={L} strokeWidth={5} />; })}
  </g>
</V>; };
const c22 = (a: number) => { const q = Easing.out(Easing.quad)(k01(a, C.p22, C.p22 + 0.55)), firme = a > C.p22 + 0.2; return <V>
  <FundoRaios a={a} cx={960} cy={620} /><Luz x={960} y={700} rx={620} ry={480} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(760, -200, q)} ${lerp(720, 400, q)}) rotate(${-300 * q}) scale(1.5) translate(0 110)`}><Cachecol6 /></g>
    <g transform={`translate(${lerp(1240, 2150, q)} ${lerp(620, 380, q)}) rotate(${360 * q}) scale(1.6)`}><Margarida6 n={4} /></g>
    <Ov id="p6v" a={a} k={1} x={960} y={1220} s={3.1} expr={firme ? "firme" : "surpresa"} vira={0} maoE={firme ? [-96, -70] : [-120, -180]} maoD={firme ? [4, -100] : [120, -180]} />
  </g>
  <Placa x={1360} y={180} w={880} rot={-2} linhas={[["É PRA *SABER*", 118]]} s={salta(a, M.saber - 0.1, 0.25)} />
  <Brilhos a={a} pts={[[420, 420, 34], [1560, 520, 40], [480, 820, 26], [1520, 870, 30]]} />
</V>; };
// ---------------------------------------------------------------- P23 — Tio do lado de fora, quase indo embora
const Fora: React.FC<{ a: number }> = ({ a }) => <><Terra29 id="p6t23" a={a} /><rect x={-200} y={930} width={2320} height={350} fill="#e6c99a" /><path d="M-200 930 L2120 930" stroke={L} strokeWidth={7} /></>;
const c23 = (a: number) => { const vai = suave(a, M.acha - 0.1, C.p24); return <V>
  <Fora a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1500 960)"><PortaLuz6 a={a} /></g>
    <Tio id="p6w" a={a} k={3} x={lerp(870, 700, vai)} y={1270 - 10 * abs(s_(a * 5)) * (vai > 0 && vai < 1 ? 1 : 0)} s={2.9} expr="triste" vira={lerp(0.4, -0.7, vai)} incl={lerp(8, -13, vai)} maoE={[-52, -122]} maoD={[52, -122]} />
    <Ov id="p6w2" a={a} k={1} x={250} y={1190} s={2} expr="triste" vira={0.7} olho={[22, -10]} incl={5} maoE={[-52, -92]} maoD={vai > 0.3 ? [110, -170] : [60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — Jesus sai da porta e segura o braço dele
const c24 = (a: number) => { const sai = Easing.out(Easing.quad)(k01(a, C.p24, M.falou)), pega = suave(a, M.falou - 0.25, M.falou + 0.1), tx = 760, jx = lerp(1480, 1130, sai); const hx = lerp(jx - 250, tx + 150, pega), hy = lerp(780, 860, pega); return <V>
  <Fora a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1500 960)"><PortaLuz6 a={a} /></g>
    <Tio id="p6x" a={a} k={3} x={tx} y={1280} s={2.9} expr={pega > 0.7 ? "espanto" : "triste"} vira={lerp(-0.7, 0.7, pega)} incl={lerp(-12, 0, pega)} maoE={[-52, -122]} maoD={[(hx - tx) / 2.9, (hy - 1280) / 2.9]} />
    <Ps id="p6jx" a={a} k={2} x={jx} y={1280 - 12 * abs(s_(a * 7)) * (sai < 1 ? 1 : 0)} s={3} {...JESUS2} expr="sorri" vira={-0.7} incl={-4} maoE={[(hx - jx) / 3, (hy - 1280) / 3]} maoD={[68, -130]} />
    <Ov id="p6x2" a={a} k={1} x={250} y={1190} s={2} expr={pega > 0.7 ? "surpresa" : "doce"} vira={0.7} olho={[22, -10]} incl={-4} maoE={[-52, -92]} maoD={[96, -176]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — close: "Quem vem a mim..."
const c25 = (a: number) => <V>
  <FundoRaios a={a} cx={1360} cy={360} cor="#fbe6b8" cor2="#f7d58c" /><Luz x={1360} y={430} rx={600} ry={540} />
  <g filter="url(#t2)">
    <Tio id="p6y" a={a} k={3} x={780} y={1640} s={3.7} expr="chora" lagrima={k01(a, C.p25, C.p26)} vira={0.8} incl={2} maoE={[-52, -122]} maoD={[60, -150]} />
    <Ps id="p6jy" a={a} k={2} x={1400} y={1610} s={4} {...JESUS2} expr="fala" boca={boca(a, "J3")} vira={-0.7} incl={-5} maoE={[-118, -176]} maoD={[68, -130]} />
    <Ov id="p6y2" a={a} k={1} x={230} y={1190} s={1.9} expr="doce" vira={0.7} olho={[22, -12]} incl={6} maoE={[-52, -92]} maoD={[60, -96]} />
  </g>
</V>;
// ---------------------------------------------------------------- P26 — o abraço de lado: "nunca vou mandar embora"
const c26 = (a: number) => { const k = suave(a, C.p26, M.nunca + 0.15), r = 3 * s_(a * 2.4), tx = lerp(760, 900, k), jx = lerp(1420, 1230, k), tinc = lerp(0, 9, k); const braco = (p0: [number, number], p1: [number, number]) => <g fill="none" strokeLinecap="round"><path d={`M${p0[0]} ${p0[1]} Q${(p0[0] + p1[0]) / 2} ${Math.max(p0[1], p1[1]) + 70} ${p1[0]} ${p1[1]}`} stroke={L} strokeWidth={104} /><path d={`M${p0[0]} ${p0[1]} Q${(p0[0] + p1[0]) / 2} ${Math.max(p0[1], p1[1]) + 70} ${p1[0]} ${p1[1]}`} stroke="#fffaf0" strokeWidth={88} /><circle cx={p1[0]} cy={p1[1]} r={40} fill="#ecbd96" stroke={L} strokeWidth={14} /></g>; return <V>
  <FundoRaios a={a} cx={1100} cy={520} cor="#fbe6b8" cor2="#f7d58c" /><Luz x={1100} y={600} rx={780} ry={580} />
  <rect x={-200} y={1000} width={2320} height={300} fill="#e6c99a" /><path d="M-200 1000 L2120 1000" stroke={L} strokeWidth={7} />
  <g filter="url(#t2)">
    <Ps id="p6jz" a={a} k={2} x={jx} y={1500 + r} s={3.6} {...JESUS2} expr="sorri" vira={-0.6} incl={lerp(0, -9, k)} maoE={[-70, -140]} maoD={[68, -130]} />
    <Tio id="p6z" a={a} k={3} x={tx} y={1520 + r} s={3.35} expr={a > M.nunca ? "olhos-fechados" : "chora"} lagrima={1} vira={0.4} incl={tinc} maoE={[-50, -122]} maoD={[62, -160]} />
    {k > 0.02 && braco([jx - 150, 1500 - 222 * 3.6 + 20 + r], [lerp(jx - 260, tx - 175, k), lerp(820, 850, k) + r])}
    <Ov id="p6z2" a={a} k={1} x={270} y={1190} s={2.1} expr={a > M.nunca ? "chora" : "doce"} lagrima={a > M.nunca ? k01(a, M.nunca, M.emb) : 0} vira={0.7} olho={[22, -10]} incl={7} maoE={[-20, -112]} maoD={[20, -112]} />
  </g>
  <Ref26 x={1660} y={170} txt="JO 6:37" s={1.3 * salta(a, M.emb - 0.3, 0.3)} />
  <Brilhos a={a} pts={[[560, 300, 34], [1600, 420, 40], [1700, 760, 28], [500, 560, 24]]} />
</V>; };

export const PLANOS_6: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 560), tremor: (a) => tremor(a, [M.nao], 12, 0.28), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1200, 440), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1100, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1100, 640), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1150, 600), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1150, 520), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.08, 960, 540, 1180, 440), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1180, 460), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.05, 960, 540, 900, 600), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.06, 960, 540, 1050, 560), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 1200, 440), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.06, 960, 540, 1060, 520), cena: c26 },
];
export const APOIO_6: Ap[] = [
  { t: M.so - 0.05, txt: "SÓ TEM *NOME*", ate: C.p2 - 0.05 },
  { t: M.disc - 0.05, txt: "VOLTARAM *PULANDO*", ate: C.p4 - 0.05 }, { t: M.dem - 0.05, txt: "ATÉ OS *DEMÔNIOS*!", ate: C.p5 - 0.05 }, { t: M.nao - 0.05, txt: "NÃO É ISSO QUE *IMPORTA*", ate: C.p6 - 0.05 },
  { t: M.aleg - 0.05, txt: "SE *ALEGREM* POR ISSO", ate: C.p7 - 0.05 }, { t: M.nomeJ - 0.05, txt: "SEU NOME ESCRITO NO *CÉU*", ate: C.p8 - 0.05 },
  { t: M.fam - 0.45, txt: "NÃO É LISTA DE *FAMOSO*", ate: C.p9 - 0.05 }, { t: M.nem - 0.05, txt: "NEM DE QUEM NUNCA *ERROU*", ate: C.p10 - 0.05 }, { t: M.lad - 0.05, txt: "O LADRÃO *ENTROU*", ate: C.p11 - 0.05 },
  { t: M.paulo - 0.05, txt: "PAULO PEDIU *AJUDA*", ate: C.p12 - 0.05 }, { t: M.duas - 0.05, txt: "DUAS MULHERES *BRIGADAS*", ate: C.p13 - 0.05 }, { t: M.nomed - 0.05, txt: "NO LIVRO DA *VIDA*", ate: C.p15 - 0.05 },
  { t: M.da - 0.05, txt: "DÁ PRA *SABER?*", ate: C.p17 - 0.05 }, { t: M.dasim - 0.05, txt: "*DÁ.*", ate: C.p18 - 0.05 }, { t: M.creem - 0.05, txt: "PRA QUEM *CRÊ* EM JESUS", ate: C.p19 - 0.05 },
  { t: M.torcer - 0.6, txt: "NÃO É PRA *TORCER*", ate: C.p21 - 0.05 }, { t: M.nao2 - 0.05, txt: "NEM PRA *ADIVINHAR*", ate: C.p22 - 0.05 },
  { t: M.se - 0.05, txt: "SEM *LUGAR* PRA VOCÊ?", ate: C.p24 - 0.05 }, { t: M.escuta - 0.05, txt: "ESCUTA *JESUS*", ate: C.p25 - 0.05 }, { t: M.quem - 0.05, txt: "QUEM VEM A *MIM*", ate: C.p26 - 0.05 }, { t: M.nunca - 0.05, txt: "*NUNCA* MANDO EMBORA", ate: INI.final - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: C.p1 + 0.05, sfx: "coral_brilho", forca: 0.45 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p2 + 0.1 + i * 0.22, sfx: "pop", forca: 0.3 })), { t: M.vida - 0.05, sfx: "impacto_luz", forca: 0.55 },
  { t: C.p3 + 0.1, sfx: "multidao", forca: 0.35 }, { t: M.pul, sfx: "boing", forca: 0.35 }, { t: M.dem, sfx: "whoosh", forca: 0.45 }, { t: M.nao, sfx: "tum", forca: 0.55 },
  { t: C.p7, sfx: "livro_abre", forca: 0.5 }, { t: M.ceu - 0.05, sfx: "luz", forca: 0.45 }, { t: C.p8 + 0.1, sfx: "pop", forca: 0.3 }, { t: M.fam, sfx: "caneta", forca: 0.45 }, { t: M.errou + 0.35, sfx: "tilintar", forca: 0.45 }, { t: C.p10 + 0.05, sfx: "sinos_alegria", forca: 0.35 },
  { t: C.p11 + 0.1, sfx: "caneta", forca: 0.35 }, { t: M.brig, sfx: "boing", forca: 0.3 }, { t: M.escreveu, sfx: "caneta", forca: 0.4 }, { t: M.nomed, sfx: "ding", forca: 0.4 }, { t: M.nomed + 0.55, sfx: "ding", forca: 0.4 }, { t: C.p15 + 0.5, sfx: "risadinha", forca: 0.4 },
  { t: C.p17, sfx: "pagina", forca: 0.45 }, { t: C.p18 + 0.1, sfx: "caneta", forca: 0.35 }, { t: M.sab, sfx: "marca_texto", forca: 0.4 }, { t: M.torcer - 0.2, sfx: "multidao", forca: 0.3 }, { t: C.p21 + 0.2, sfx: "papel_arranca", forca: 0.3 }, { t: C.p22, sfx: "whoosh", forca: 0.45 }, { t: M.saber - 0.05, sfx: "impacto_luz", forca: 0.45 },
  { t: C.p24, sfx: "porta", forca: 0.4 }, { t: M.falou, sfx: "pano", forca: 0.4 }, { t: M.nunca - 0.1, sfx: "abraco", forca: 0.5 }, { t: M.emb, sfx: "coracao", forca: 0.5 },
];
