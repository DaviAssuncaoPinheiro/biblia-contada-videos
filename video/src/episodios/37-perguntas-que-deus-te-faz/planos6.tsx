// Ep. 37 — PARTE 6: item 4, VOCÊ QUER FICAR CURADO? (I4–I4g, J1, J2). O tanque de Betesda, os 38 anos e o "meu jeito" de hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Sentado5 } from "../36-o-que-deus-nunca-prometeu/elenco5";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Cama37, Campo27, FundoRaios, HOMEM37, J27, JESUS2, Placa, POVO35, Rafa, Rolo37, Sala33, Tio } from "./kit37";
import { Agua6, Caixas6, Calendario6, Cracha6, Lapis6, Lembranca6, Lista6, Medalha6, Muleta6, Ninguem6, Plaquinha6, Respingo6, Saco6, Tanque6 } from "./elenco6";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs, J = J27;
const P = {
  e4: w("I4", "quarta."), a: w("I4", "A", 2),
  em: w("I4b", "Em"), jeru: w("I4b", "Jerusalém"), cheio: w("I4b", "cheio"), de: w("I4b", "De", 2), mexia: w("I4b", "mexia,"), povo: w("I4b", "povo"), corria: w("I4b", "corria,"),
  porque: w("I4b", "porque"), prim: w("I4b", "primeiro"), entrar: w("I4b", "entrar"), curado: w("I4b", "curado."),
  homem: w("I4b2", "E"), fazia: w("I4b2", "fazia"), oito: w("I4b2", "oito"), jesus: w("I4b2", "Jesus"), perg: w("I4b2", "e", 3),
  voce: w("J1", "Você"), quer: w("J1", "quer"),
  trinta: w("I4c", "Trinta"), eclaro: w("I4c", "É", 2), so: w("I4c", "Só"), nao: w("I4c", "não"), sempre: w("I4c", "Sempre"), outro: w("I4c", "outro"), frente: w("I4c", "frente."),
  jp: w("I4d", "Jesus"), queria: w("I4d", "queria."), eele: w("I4d", "E"), dava: w("I4d", "dava."),
  nsoe: w("I4e", "E"), eaq: w("I4e", "É", 3), magoa: w("I4e", "mágoa."), medo1: w("I4e", "Aquele"), medo: w("I4e", "medo."), aquilo: w("I4e", "Aquilo"), chama: w("I4e", "chama"), meu: w("I4e", "meu"),
  ejn: w("I4f", "E"), disc: w("I4f", "discutiu."), so2: w("I4f", "Só"),
  lev: w("J2", "Levanta."), pega: w("J2", "Pega"), cama: w("J2", "cama,"), anda: w("J2", "anda."),
  andou: w("I4g", "E"),
};
const C = {
  p2: D(P.a - 0.08), p3: D(P.em - 0.08), p4: D(P.cheio - 0.08), p5: D(P.de - 0.08), p6: D(P.povo - 0.2), p7: D(P.porque - 0.08), p8: D(P.homem - 0.08),
  p9: D(P.fazia - 0.08), p10: D(P.jesus - 0.08), p11: D(P.perg - 0.08), p12: D(P.trinta - 0.08), p13: D(P.eclaro - 0.08), p14: D(P.so - 0.08),
  p15: D(P.nao - 0.08), p16: D(P.sempre - 0.08), p17: D(P.jp - 0.08), p18: D(P.eele - 0.08), p19: D(P.nsoe - 0.08), p20: D(P.eaq - 0.08),
  p21: D(P.medo1 - 0.08), p22: D(P.aquilo - 0.08), p23: D(P.chama - 0.08), p24: D(P.ejn - 0.08), p25: D(P.so2 - 0.08), p26: D(P.pega - 0.08), p27: D(P.andou - 0.14),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number }> = ({ x, y, rx, ry = rx, op = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff3bf" opacity={op} filter="url(#bri2)" />;
/** o homem dos 38 anos, sentado na esteira. (x,y) = onde senta */
const Homem: React.FC<Omit<React.ComponentProps<typeof Sentado5>, "tunica"> & { cama?: boolean }> = ({ cama = true, ...p }) => <g>{cama && <g transform={`translate(${p.x} ${p.y - 4 * p.s})`}><Cama37 s={p.s * 0.8} /></g>}<Sentado5 {...HOMEM37} {...p} /></g>;
/** Jesus agachado ao lado (nunca espelhado) */
const Agachado: React.FC<Omit<React.ComponentProps<typeof Sentado5>, "tunica">> = (p) => <Sentado5 {...JESUS2} {...p} />;
const Gente: React.FC<Omit<React.ComponentProps<typeof Sentado5>, "tunica"> & { n: number }> = ({ n, ...p }) => <Sentado5 {...POVO35[n]} {...p} />;

// ---------------------------------------------------------------- P1 — a quarta: a carta 4 entra girando
const c1 = (a: number) => { const e = salta(a, INI.i4 + 0.12, 0.35, 1.3), gira = k01(a, INI.i4 + 0.1, P.e4 + 0.2); return <V>
  <FundoRaios a={a} cx={1220} cy={540} /><Luz x={1220} y={560} rx={560} ry={500} />
  <g filter="url(#t2)">
    <g transform={`translate(1220 590) rotate(${lerp(-25, 4, gira) + 3 * s_(a * 4)}) scale(${0.4 + 0.75 * e})`}><path d="M-270 -320 L266 -326 L274 320 L-266 326 Z" fill="#f6c9bb" {...J} strokeWidth={10} /><text y={150} fontFamily={FONTE.titulo} fontSize={470} fill="#c8392b" stroke="#fffaf0" strokeWidth={18} paintOrder="stroke" textAnchor="middle">4</text></g>
    <Ov id="p6o1" a={a} k={1} x={470} y={1050} s={2.6} expr="surpresa" vira={0.55} olho={[22, -6]} incl={5 * s_(a * 5)} maoE={[-60, -100]} maoD={[118, -188]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — parece maldade?
const c2 = (a: number) => <V>
  <FundoRaios a={a} cx={620} cy={500} />
  <g filter="url(#t2)">
    <Ov id="p6o2" a={a} k={2} x={1480} y={1055} s={2.7} expr="triste" vira={-0.45} olho={[-20, -12]} incl={-9 + 3 * s_(a * 3)} maoE={[-44, -148]} maoD={[62, -100]} />
  </g>
  <Placa x={650} y={520} w={980} rot={-3} linhas={[["PARECE", 180], ["*MALDADE?*", 200]]} s={salta(a, C.p2 + 0.05, 0.3, 1.4)} />
</V>;
// ---------------------------------------------------------------- P3 — em Jerusalém, o tanque (geral)
const c3 = (a: number) => { const x = lerp(170, 400, suave(a, C.p3, C.p4)); return <V>
  <Tanque6 a={a} />
  <g filter="url(#t2)">
    <Gente n={1} id="p6g31" a={a} x={620} y={750} s={1.05} expr="calmo" vira={0.5} />
    <Gente n={3} id="p6g32" a={a} x={960} y={725} s={1.0} expr="sorri" />
    <Gente n={2} id="p6g33" a={a} x={1330} y={740} s={1.05} expr="calmo" vira={-0.4} />
    <Muleta6 x={1520} y={800} s={0.8} rot={24} />
    <Gente n={0} id="p6g34" a={a} x={1690} y={940} s={1.35} expr="calmo" vira={-0.6} />
    <Ov id="p6o3" a={a} k={1} x={x} y={1050} s={2.1} expr="surpresa" vira={0.6} olho={[22, -8]} passo={a < C.p4 - 0.5 ? s_(a * 9) : 0} maoE={[-70, -80]} maoD={[120, -168]} />
  </g>
  <Placa x={1270} y={165} w={700} rot={-1.5} linhas={[["JERUSALÉM", 112]]} s={salta(a, P.jeru - 0.05, 0.3, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P4 — cheio de gente (médio): a ovelha leva água
const c4 = (a: number) => <V>
  <Tanque6 a={a} z={1.35} cx={760} cy={560} />
  <g filter="url(#t2)">
    <Gente n={4} id="p6g41" a={a} x={330} y={1090} s={2.5} expr="sorri" vira={0.5} incl={4 * s_(a * 2)} maoE={[-40, -130]} maoD={[50, -130]} />
    <Muleta6 x={680} y={960} s={1.3} rot={-22} />
    <Gente n={3} id="p6g42" a={a} x={840} y={900} s={1.7} expr="calmo" vira={0.3} />
    <Gente n={1} id="p6g43" a={a} x={1550} y={1100} s={2.6} expr="sorri" vira={-0.5} incl={-4} maoE={[-96, -150]} maoD={[40, -130]} />
    <Ov id="p6o4" a={a} k={1} x={1060} y={950} s={2.1} expr="doce" vira={0.6} olho={[24, -12]} incl={5 + 2 * s_(a * 3)} maoE={[24, -128]} maoD={[lerp(78, 112, suave(a, C.p4, C.p4 + 0.8)), -130]} objD={<g transform="translate(6 -20) scale(1.1)"><path d="M-22 -28 L22 -28 L16 26 L-16 26 Z" fill="#c9794a" {...J} strokeWidth={4} /><ellipse cy={-28} rx={22} ry={7} fill="#8ccbe0" {...J} strokeWidth={3} /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P5 — de vez em quando, a água mexia
const c5 = (a: number) => { const m = suave(a, P.mexia - 0.2, P.mexia + 0.2), ach = a > P.mexia - 0.1; return <V>
  <Tanque6 a={a} z={1.75} cx={1030} cy={870} tx={1060} ty={700} mexe={m} />
  {m > 0 && <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const u = (a * 1.1 + i / 7) % 1; return <circle key={i} cx={820 + i * 90} cy={760 - 110 * s_(u * Math.PI)} r={(9 + (i % 3) * 7) * m} fill="#d6eef5" {...J} strokeWidth={4} />; })}</g>}
  <g filter="url(#t2)">
    <Gente n={5} id="p6g51" a={a} x={1660} y={1150} s={2.5} expr={ach ? "espanto" : "calmo"} vira={-0.6} incl={ach ? -7 : 0} maoE={[-70, -150]} maoD={[50, -130]} />
    <Ov id="p6o5" a={a} k={2} x={380} y={1045} s={2.6} expr={ach ? "surpresa" : "doce"} vira={0.6} olho={[22, 8]} incl={ach ? 9 : -3} maoE={ach ? [-96, -190] : [-60, -90]} maoD={[120, ach ? -160 : -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — o povo corria
const c6 = (a: number) => { const t = a - C.p6; return <V>
  <Tanque6 a={a} z={1.3} cx={1200} cy={760} tx={1240} ty={800} mexe={1} />
  <g filter="url(#t2)">
    {[[3, 640, 1120, 2.1, 0], [1, 260, 1230, 2.5, 1.6], [4, -80, 1150, 2.3, 3]].map(([n, x0, y, s, f], i) => <Ps key={n} id={`p6c6${n}`} a={a} k={i} x={x0 + 460 * t} y={y - 34 * abs(s_(a * 11 + f))} s={s} rot={9 + 4 * s_(a * 11 + f)} {...POVO35[n]} expr="espanto" vira={0.7} maoE={[-20, -190 - 30 * s_(a * 11 + f)]} maoD={[112, -200 + 30 * s_(a * 11 + f)]} />)}
    <Ov id="p6o6" a={a} k={1} x={1620} y={1110} s={2.2} pulo={26 * abs(s_(a * 8))} expr="surpresa" vira={-0.6} olho={[-24, -8]} incl={10} maoE={[-112, -200]} maoD={[96, -220]} />
  </g>
  <Poeira x={420} y={1040} a={a} de={C.p6} />
  <Respingo6 a={a} t0={C.p6 + 0.4} x={1160} y={730} r={260} ciclo />
</V>; };
// ---------------------------------------------------------------- P7 — o primeiro a entrar saía curado
const c7 = (a: number) => { const pula = k01(a, C.p7 + 0.5, P.entrar + 0.15), x = lerp(520, 1060, pula), y = lerp(1000, 1250, pula) - 420 * s_(pula * Math.PI), dentro = pula >= 1, sobe = suave(a, P.curado - 0.25, P.curado + 0.15); return <V>
  <Tanque6 a={a} z={1.25} cx={1000} cy={640} mexe={1} />
  {dentro && <Luz x={1060} y={500} rx={440} ry={420} op={0.85 * sobe} />}
  <g filter="url(#t2)">
    <clipPath id="p6agua7"><rect x={-300} y={-400} width={2600} height={1300} /></clipPath>
    <g clipPath={dentro ? "url(#p6agua7)" : undefined}><Ps id="p6h7" a={a} k={3} x={x} y={dentro ? lerp(1250, 1180, sobe) : y} s={2.5} rot={dentro ? 0 : lerp(-6, 24, pula)} {...POVO35[5]} expr={sobe > 0.5 ? "sorri" : "espanto"} vira={0.2} maoE={[-108, -250 - 14 * sobe]} maoD={[108, -250 - 14 * sobe]} /></g>
    {dentro && <Agua6 a={a} x={1060} y={890} w={620} />}
    <Ov id="p6o7" a={a} k={1} x={360} y={1035} s={2.3} expr={a > P.curado ? "ri" : "surpresa"} vira={0.6} olho={[24, -10]} pulo={a > P.curado ? 18 * abs(s_(a * 8)) : 0} maoE={[-70, -90]} maoD={[96, -170]} objD={<g transform={`rotate(${8 + 10 * s_(a * 7)})`}><path d="M0 20 L0 -96" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d="M0 -96 L82 -74 L0 -46 Z" fill="#c8392b" {...J} strokeWidth={4} /></g>} />
  </g>
  <Respingo6 a={a} t0={P.entrar + 0.12} x={1060} y={890} r={430} n={13} />
  <g transform={`translate(1590 390) scale(${salta(a, P.prim - 0.05, 0.3, 1.6)})`}><Medalha6 a={a} /></g>
  {sobe > 0 && <Brilhos a={a} pts={[[800, 330, 34], [1330, 300, 30], [1360, 640, 26], [760, 620, 24]]} />}
</V>; };
// ---------------------------------------------------------------- P8 — um homem estava ali
const c8 = (a: number) => <V>
  <Tanque6 a={a} z={1.4} cx={1250} cy={560} />
  <g filter="url(#t2)">
    <Homem id="p6h8" a={a} x={1180} y={1000} s={2.9} expr="triste" vira={lerp(0.4, -0.5, suave(a, C.p8 + 0.2, C.p8 + 1))} incl={5 * suave(a, C.p8, C.p9)} maoE={[-40, -140]} maoD={[44, -140]} />
    <Ov id="p6o8" a={a} k={1} x={450} y={1000} s={2.2} sentada expr="doce" vira={0.6} olho={[24, -16]} incl={6 + 3 * s_(a * 2.4)} maoE={[-50, -84]} maoD={[lerp(60, 118, suave(a, C.p8 + 0.5, C.p8 + 1.2)), -126]} />
  </g>
</V>;
// ---------------------------------------------------------------- P9 — trinta e oito anos (calendário e barba crescendo)
const c9 = (a: number) => { const k = Easing.inOut(Easing.quad)(k01(a, C.p9 + 0.15, P.oito + 0.2)), n = Math.round(lerp(1, 38, k)); return <V>
  <FundoRaios a={a} cx={1360} cy={460} />
  <g filter="url(#t2)">
    <g transform={`translate(1260 ${440 + 6 * s_(a * 3)}) rotate(2)`}><Calendario6 n={n} vira={n < 38 ? (a * 4) % 1 : 0} /></g>
    <Homem id="p6h9" a={a} x={520} y={1120} s={3.1} {...(n < 9 ? { barba: "curta", cabelo: "#4a2f1e", barbaCor: "#4a2f1e" } : n < 24 ? { barba: "cheia", cabelo: "#6a5240", barbaCor: "#6a5240" } : { barba: "longa", cabelo: "#9a8f82", barbaCor: "#9a8f82" })} expr={n < 30 ? "calmo" : "triste"} vira={0.3} incl={4 * k} maoE={[-40, -140]} maoD={[44, -140]} />
    <Ov id="p6o9" a={a} k={1} x={1730} y={1050} s={1.95} expr={n === 38 ? "surpresa" : "firme"} vira={-0.3} olho={[-16, -22]} incl={-4} maoE={[-100, -190]} maoD={[80, -110]} objE={<g transform={`translate(-6 -20) rotate(${-14 + 8 * s_(a * 9)})`}><path d="M-34 -40 L34 -44 L36 36 L-32 40 Z" fill="#fbf1d6" {...J} strokeWidth={4} /><path d="M-18 -18 L20 -20 M-18 4 L20 2" stroke="#cbbd9d" strokeWidth={5} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — Jesus chegou nele
const c10 = (a: number) => { const u = Easing.out(Easing.cubic)(k01(a, C.p10, C.p11 - 0.1)), jx = lerp(1900, 1420, u); return <V>
  <Tanque6 a={a} />
  <Luz x={jx} y={600} rx={420} ry={480} op={0.7} />
  <g filter="url(#t2)">
    <Homem id="p6h10" a={a} x={460} y={1070} s={2.4} expr={u > 0.7 ? "espanto" : "triste"} vira={lerp(-0.3, 0.6, u)} incl={-6 * u} maoE={[-40, -140]} maoD={[44, -140]} />
    <Ps id="p6j10" a={a} k={2} x={jx} y={1160 - 12 * abs(s_(a * 8)) * (1 - u)} s={2.55} {...JESUS2} expr="sorri" vira={-0.6} incl={-6 * u} maoE={[lerp(-60, -104, u), -140]} maoD={[62, -126]} />
    <Ov id="p6o10" a={a} k={1} x={940} y={1080} s={1.9} expr="ri" vira={lerp(0.6, -0.5, suave(a, C.p10 + 0.5, C.p10 + 0.8))} olho={[0, -14]} pulo={14 * abs(s_(a * 8))} maoE={[-116, -140]} maoD={[110, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — J1: "Você quer ficar curado?"
const c11 = (a: number) => <V>
  <Tanque6 a={a} z={1.6} cx={1100} cy={520} />
  <Luz x={1350} y={520} rx={560} ry={520} op={0.6} />
  <g filter="url(#t2)">
    <Homem id="p6h11" a={a} x={400} y={1330} s={3.1} expr={a > P.quer ? "espanto" : "calmo"} vira={0.6} incl={5} maoE={[-44, -130]} maoD={[44, -130]} />
    <Agachado id="p6j11" a={a} x={1430} y={1210} s={3.35} expr={a > P.voce - 0.05 && a < C.p12 - 0.4 ? "fala" : "sorri"} boca={boca(a, "J1")} vira={-0.55} incl={-7 * suave(a, C.p11, C.p11 + 0.7)} maoE={[lerp(-60, -116, suave(a, P.voce, P.quer)), -150]} maoD={[50, -130]} />
    <Ov id="p6o11" a={a} k={1} x={905} y={1055} s={1.7} expr="doce" vira={lerp(-0.5, 0.5, suave(a, P.quer, P.quer + 0.3))} olho={[0, -20]} incl={-5 + 3 * s_(a * 2.4)} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
  <Balao x={690} y={310} w={750} h={250} txt={["VOCÊ QUER", "FICAR *CURADO?*"]} tam={80} ponta={[1150, 620]} s={salta(a, P.voce - 0.1, 0.3, 1.3)} rot={-2} />
</V>;
// ---------------------------------------------------------------- P12 — trinta e oito anos!
const c12 = (a: number) => { const e = salta(a, P.trinta + 0.3, 0.3, 1.5); return <V>
  <FundoRaios a={a} cx={1300} cy={540} />
  <g filter="url(#t2)">
    <g transform={`translate(1330 560) rotate(${4 + 2 * s_(a * 5)}) scale(${0.3 + 0.7 * e})`}><path d="M-380 -340 L374 -350 L386 340 L-372 348 Z" fill="#fffaf0" {...J} strokeWidth={10} /><text y={110} fontFamily={FONTE.titulo} fontSize={450} fill="#c8392b" textAnchor="middle">38</text><text y={272} fontFamily={FONTE.titulo} fontSize={150} fill={L} textAnchor="middle">ANOS!</text></g>
    <Ov id="p6o12" a={a} k={2} x={500} y={1060} s={2.9} expr="surpresa" vira={0.35} olho={[18, -8]} incl={7 * s_(a * 7) * (1 - k01(a, C.p12, C.p13))} maoE={[-66, -168]} maoD={[66, -168]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — é claro que ele quer, né?
const c13 = (a: number) => <V>
  <Tanque6 a={a} z={1.3} cx={700} cy={560} />
  <g filter="url(#t2)">
    <Homem id="p6h13" a={a} x={1450} y={1110} s={2.7} expr={a > P.eclaro + 0.9 ? "triste" : "calmo"} vira={-0.55} incl={-3} maoE={[-44, -140]} maoD={[44, -140]} />
    <Ov id="p6o13" a={a} k={1} x={600} y={1130} s={2.35} pulo={24 * abs(s_(a * 7))} expr="ri" vira={0.35} olho={[18, -6]} maoE={[-116, -196]} maoD={[108, -186]} objD={<g transform={`rotate(${4 * s_(a * 7)})`}><g transform="scale(0.5)"><Plaquinha6 txt="É CLARO!" w={640} alto={190} tam={140} /></g></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P14 — olha o que ele respondeu (close)
const c14 = (a: number) => <V>
  <FundoRaios a={a} cx={720} cy={560} />
  <g filter="url(#t2)">
    <Homem id="p6h14" a={a} cama={false} x={720} y={1380} s={3.9} expr={a > P.so + 1.3 ? "fala" : "calmo"} vira={lerp(0.5, -0.3, suave(a, C.p14 + 0.4, C.p14 + 1.2))} incl={lerp(-4, 6, suave(a, C.p14, C.p15))} maoE={[-44, -130]} maoD={[lerp(44, 78, suave(a, C.p14 + 0.3, C.p14 + 0.9)), lerp(-130, -240, suave(a, C.p14 + 0.3, C.p14 + 0.9))]} />
    <Ov id="p6o14" a={a} k={2} x={1520} y={1110} s={2.4} expr="surpresa" vira={-0.6} olho={[-24, -10]} incl={-10 * suave(a, P.so, P.so + 0.8)} maoE={[-122, -196]} maoD={[60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P15 — não tem ninguém que me ajuda
const c15 = (a: number) => <V>
  <Tanque6 a={a} z={1.25} cx={900} cy={600} />
  <g filter="url(#t2)">
    <g transform="translate(1500 1100) scale(1.9)"><Ninguem6 a={a} /></g>
    <Homem id="p6h15" a={a} x={830} y={1110} s={2.7} expr="triste" vira={lerp(-0.6, 0.6, suave(a, C.p15 + 0.4, C.p15 + 1.3))} incl={5 * s_(a * 2.4)} maoE={[-104, -150]} maoD={[104, -150]} />
    <Ov id="p6o15" a={a} k={1} x={280} y={1035} s={2.1} expr="triste" vira={0.6} olho={[24, -10]} incl={7} maoE={[-60, -90]} maoD={[lerp(70, 126, suave(a, P.nao + 0.9, P.nao + 1.5)), -140]} />
  </g>
  <Balao x={1310} y={245} w={900} h={250} txt={["NÃO TEM NINGUÉM", "QUE ME *AJUDA*"]} tam={78} ponta={[990, 520]} s={salta(a, C.p15 + 0.05, 0.3, 1.3)} rot={2} />
</V>;
// ---------------------------------------------------------------- P16 — sempre entra outro na minha frente (lembrança)
const c16 = (a: number) => { const u = k01(a, C.p16 + 0.15, P.frente + 0.15), cai = u >= 1, x = lerp(150, 1480, u), y = lerp(960, 1060, u) - 330 * s_(u * Math.PI); return <V>
  <Tanque6 a={a} z={1.35} cx={1150} cy={700} mexe={1} />
  <g filter="url(#t2)">
    <clipPath id="p6agua16"><rect x={-300} y={-400} width={2600} height={1260} /></clipPath>
    <g clipPath={cai ? "url(#p6agua16)" : undefined}><Ps id="p6q16" a={a} k={1} x={x} y={cai ? 1090 : y} s={2.0} rot={cai ? 0 : lerp(8, 28, u)} {...POVO35[3]} expr={cai ? "sorri" : "espanto"} vira={0.7} maoE={[cai ? -108 : -30, -230]} maoD={[112, -220]} /></g>
    {cai && <Agua6 a={a} x={1480} y={850} w={480} h={150} />}
    <Homem id="p6h16" a={a} x={lerp(580, 720, u)} y={1100} s={2.6} expr={a > P.outro ? "triste" : "espanto"} vira={0.6} incl={6} maoE={[20, -160]} maoD={[108, -178 - 8 * s_(a * 9)]} />
    <Ov id="p6o16" a={a} k={2} x={250} y={1045} s={1.75} expr="medo" vira={0.6} olho={[24, -16]} maoE={[-60, -100]} maoD={[120, -120]} />
  </g>
  <Respingo6 a={a} t0={P.frente + 0.1} x={1480} y={850} r={330} />
  <Lembranca6 />
</V>; };
// ---------------------------------------------------------------- P17 — Jesus perguntou se ele queria (caixinhas em branco)
const c17 = (a: number) => <V>
  <FundoRaios a={a} cx={1090} cy={560} />
  <g filter="url(#t2)">
    <g transform={`translate(1090 590) rotate(-2)`}><Caixas6 a={a} k={suave(a, C.p17 + 0.3, P.queria)} /></g>
    <Ps id="p6j17" a={a} k={2} x={370} y={1500} s={3.0} {...JESUS2} expr="calmo" vira={0.6} incl={5 * suave(a, C.p17, P.queria)} maoE={[-52, -120]} maoD={[112, -190]} />
    <Ov id="p6o17" a={a} k={1} x={1670} y={1045} s={2.0} expr={a > P.queria - 0.3 ? "surpresa" : "doce"} vira={-0.6} olho={[-24, -12]} incl={-6 + 3 * s_(a * 3)} maoE={[-104, -180]} maoD={[50, -100]} objE={<g transform={`translate(-6 -10) rotate(${-70 + 6 * s_(a * 8)})`}><Lapis6 s={0.5} /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — ele explicou por que não dava (a lista sem fim)
const c18 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, C.p18 + 0.1, P.dava + 0.3)); return <V>
  <FundoRaios a={a} cx={500} cy={560} />
  <g filter="url(#t2)">
    <Homem id="p6h18" a={a} x={450} y={1110} s={2.75} expr="fala" boca={0.3 + 0.6 * abs(s_(a * 11))} vira={0.5} incl={-4 + 3 * s_(a * 4)} maoE={[-70, -150]} maoD={[112, -190 + 12 * s_(a * 7)]} />
    <Lista6 x={1180} y={150} k={k} linhas={["NINGUÉM AJUDA", "OUTRO ENTRA", "NINGUÉM AJUDA", "OUTRO ENTRA", "NINGUÉM AJUDA", "OUTRO ENTRA", "NINGUÉM AJUDA"]} />
    <Ov id="p6o18" a={a} k={1} x={1720} y={1045} s={1.9} expr="surpresa" vira={-0.55} olho={[-22, lerp(-20, 16, k)]} incl={-8 * k} maoE={[-108, -150]} maoD={[64, -196]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — hoje: não é só doença
const c19 = (a: number) => <V>
  <Sala33 janela={1620} />
  <g filter="url(#t2)">
    <Bia id="p6b19" a={a} x={760} y={1280} s={2.45} expr="calmo" vira={-0.3} maoE={[-30, -130]} maoD={[30, -130]} />
    <Rafa id="p6r19" a={a} x={1160} y={1310} s={2.55} expr="triste" vira={-0.2} incl={4} maoE={[-30, -130]} maoD={[30, -130]} />
    <Tio id="p6t19" a={a} x={1570} y={1280} s={2.45} expr="calmo" vira={-0.5} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ov id="p6o19" a={a} k={1} x={300} y={1035} s={2.25} expr="fala" boca={0.6} vira={0.3 + 0.3 * s_(a * 8)} olho={[14 * s_(a * 8), 0]} incl={6} maoE={[-70, -90]} maoD={[118, -196]} />
  </g>
</V>;
// ---------------------------------------------------------------- P20 — aquela mágoa
const c20 = (a: number) => { const p = suave(a, C.p20, P.magoa + 0.3), y = 875 + 26 * p; return <V>
  <Sala33 janela={320} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <Bia id="p6b20" a={a} x={880} y={1310 + 26 * p} s={3.1} expr="triste" vira={0.2} incl={lerp(0, 9, p)} maoE={[-70, -140]} maoD={[70, -140]} />
    <g transform={`translate(880 ${y})`}><Saco6 txt="MÁGOA" s={1.15} rot={2.5 * s_(a * 6)} cor="#9a7fa8" /></g>
    {[-1, 1].map((l) => <circle key={l} cx={880 + l * 212} cy={y + 8} r={38} fill="#ecbd96" {...J} strokeWidth={6} />)}
    <Ov id="p6o20" a={a} k={1} x={1500} y={1040} s={2.25} expr="firme" vira={-0.6} olho={[-24, -6]} incl={-10 - 3 * s_(a * 7)} maoE={[-128, -96]} maoD={[-20, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — aquele medo
const c21 = (a: number) => { const t = 6 * s_(a * 38) * (a > P.medo - 0.1 ? 1 : 0.3); return <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    <g transform={`translate(${t} 0)`}>
      <Rafa id="p6r21" a={a} x={620} y={1360} s={3.3} expr="espanto" vira={lerp(-0.6, 0.6, suave(a, C.p21 + 0.3, C.p21 + 0.8))} incl={-5} maoE={[-62, -132]} maoD={[62, -132]} />
      <g transform="translate(620 960)"><Saco6 txt="MEDO" s={1.05} cor="#8fa7b8" /></g>
      {[-1, 1].map((l) => <circle key={l} cx={620 + l * 196} cy={960} r={40} fill="#d8a077" {...J} strokeWidth={6} />)}
    </g>
    <Ov id="p6o21" a={a} k={2} x={1400 - t} y={1060} s={2.8} expr="medo" vira={-0.5} olho={[-22, -10]} incl={-8} maoE={[-56, -172]} maoD={[56, -172]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — aquilo que você já até chama de... (o crachá sendo escrito)
const c22 = (a: number) => { const e = suave(a, C.p22 + 0.15, P.chama + 0.05), px = lerp(940, 1650, e); return <V>
  <FundoRaios a={a} cx={1280} cy={560} />
  <g filter="url(#t2)">
    <g transform="translate(1270 560)"><Cracha6 s={6.2} rot={-3} escreve={e} /></g>
    <g transform={`translate(${px} ${640 + 16 * s_(a * 17)}) rotate(${32 + 4 * s_(a * 17)})`}><Lapis6 s={1.1} /></g>
    <Ov id="p6o22" a={a} k={1} x={390} y={1060} s={2.6} expr="surpresa" vira={0.6} olho={[24, -6]} incl={5 * s_(a * 3)} maoE={[-60, -100]} maoD={[116, -186]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P23 — meu jeito (crachá no peito)
const c23 = (a: number) => { const e = salta(a, P.meu - 0.1, 0.3, 2.2); return <V>
  <Sala33 janela={1600} />
  <g filter="url(#t2)">
    <Tio id="p6t23" a={a} x={860} y={1500} s={3.5} expr={a > P.meu + 0.25 ? "firme" : "calmo"} vira={0.15} incl={-5 * suave(a, P.meu, P.meu + 0.4)} maoE={[-84, -130]} maoD={[84, -130]} frente={<g transform={`translate(0 -176) scale(${a < P.meu - 0.1 ? 0 : 0.35 + 0.65 * e})`}><Cracha6 /></g>} />
    <Ov id="p6o23" a={a} k={1} x={1500} y={1100} s={2.3} expr={a > P.meu ? "surpresa" : "doce"} vira={-0.6} olho={[-24, -10]} incl={-6} maoE={[-126, -160]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — Jesus não discutiu
const c24 = (a: number) => { const u = suave(a, P.disc - 0.2, P.disc + 0.5); return <V>
  <Tanque6 a={a} z={1.5} cx={820} cy={520} />
  <Luz x={1330} y={520} rx={620} ry={560} op={0.7} />
  <g filter="url(#t2)">
    <Homem id="p6h24" a={a} x={430} y={1170} s={2.8} expr={u > 0.6 ? "calmo" : "fala"} boca={u > 0.6 ? 0 : 0.4 + 0.5 * abs(s_(a * 11))} vira={0.6} incl={lerp(-6, 3, u)} maoE={[-44, -140]} maoD={[lerp(100, 56, u), lerp(-210, -130, u)]} />
    <Ps id="p6j24" a={a} k={2} x={1320} y={1500} s={3.4} {...JESUS2} expr="sorri" vira={-0.5} incl={-7 * u} maoE={[-70, -120]} maoD={[56, -118]} />
    <Ov id="p6o24" a={a} k={1} x={830} y={945} s={1.8} sentada expr="doce" vira={0.55} olho={[22, -16]} incl={7 * u} maoE={[-30, -90]} maoD={[30, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — LEVANTA! (batida principal)
const c25 = (a: number) => { const boom = a >= P.lev, sobe = suave(a, P.lev + 0.25, P.pega - 0.15), emPe = a >= P.lev + 0.3; return <V>
  <Tanque6 a={a} z={1.15} cx={960} cy={560} />
  <Luz x={960} y={480} rx={boom ? 900 : 500} ry={boom ? 700 : 420} op={boom ? 0.95 : 0.6} />
  {boom && <Impacto a={a} de={P.lev} x={1260} y={640} r={520} n={16} />}
  <g filter="url(#t2)">
    <g transform="translate(1270 1070)"><Cama37 s={1.9} /></g>
    {!emPe ? <Homem id="p6h25" a={a} cama={false} x={1270} y={1100} s={2.6} expr="espanto" vira={-0.6} incl={-5} maoE={[lerp(-50, -112, suave(a, C.p25 + 0.3, P.lev)), -170]} maoD={[44, -140]} />
      : <Ps id="p6h25b" a={a} k={2} x={1270} y={lerp(1330, 1140, sobe)} s={2.6} rot={5 * s_(a * 16) * (1 - sobe * 0.6)} {...HOMEM37} expr="espanto" vira={-0.4} maoE={[-106, -170]} maoD={[92, -160]} />}
    <Ps id="p6j25" a={a} k={3} x={620} y={1200} s={2.75} {...JESUS2} expr={a > P.lev - 0.05 && a < P.lev + 0.7 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={0.6} incl={5} maoE={[-60, -126]} maoD={[lerp(80, 128, suave(a, C.p25, C.p25 + 0.5)), lerp(-130, -172, suave(a, C.p25, C.p25 + 0.5))]} />
    <Ov id="p6o25" a={a} k={1} x={210} y={1040} s={1.8} pulo={boom ? 30 * abs(s_(a * 9)) : 0} expr={boom ? "ri" : "reza"} vira={0.6} olho={[24, -16]} maoE={boom ? [-104, -220] : [-20, -120]} maoD={boom ? [104, -220] : [20, -120]} />
  </g>
  <Balao x={1270} y={225} w={640} h={180} txt={["*LEVANTA!*"]} tam={120} ponta={[800, 500]} s={salta(a, P.lev - 0.08, 0.25, 1.6)} rot={-2} />
</V>; };
// ---------------------------------------------------------------- P26 — pega a sua cama, e anda
const c26 = (a: number) => { const enr = suave(a, C.p26 + 0.05, P.cama - 0.1), ombro = a >= P.cama - 0.1, anda = suave(a, P.anda - 0.15, C.p27), bambo = s_(a * 14) * (1 - 0.6 * anda); return <V>
  <Tanque6 a={a} z={1.15} cx={960} cy={560} />
  <Luz x={960} y={500} rx={700} ry={600} op={0.75} />
  <g filter="url(#t2)">
    {[[0, 500, 1.75], [4, 1420, 1.75], [2, 1760, 1.65]].map(([n, x, s], i) => <Ps key={n} id={`p6p26${n}`} a={a} k={i} x={x} y={930 + 10 * i} s={s} {...POVO35[n]} expr="espanto" vira={x < 960 ? 0.6 : -0.6} maoE={[-52, i === 1 ? -240 : -130]} maoD={[52, i === 1 ? -240 : -130]} />)}
    {!ombro && <g transform="translate(980 1020)"><Cama37 enrola={enr} s={1.7} /></g>}
    <Ps id="p6h26" a={a} k={2} x={lerp(980, 1090, anda)} y={1250 - 22 * abs(s_(a * 9)) * anda} s={2.8} rot={3.5 * bambo} {...HOMEM37} expr={anda > 0.3 ? "sorri" : "espanto"} vira={0.3} maoE={ombro ? [-84, -150] : [-70, -120]} maoD={ombro ? [100, -250] : [70, -120]} atras={ombro ? <g transform="translate(70 -250) rotate(-16)"><Rolo37 s={0.66} /></g> : undefined} />
    <Ov id="p6o26" a={a} k={1} x={370} y={1060} s={2.2} rot={11 * s_(a * 9)} pulo={34 * abs(s_(a * 9))} passo={s_(a * 9)} expr="ri" vira={0.45} maoE={[-112, -180 - 40 * s_(a * 9)]} maoD={[112, -180 + 40 * s_(a * 9)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — e ele andou
const c27 = (a: number) => { const u = k01(a, C.p27, INI.final), s = lerp(2.65, 2.95, u); return <V>
  <Campo27 id="p6c27" />
  <Luz x={1100} y={450} rx={620} ry={560} op={0.85} />
  <g filter="url(#t2)">
    <Ps id="p6h27" a={a} k={2} x={1110} y={lerp(1190, 1270, u) - 26 * abs(s_(a * 9))} s={s} rot={2 * s_(a * 9)} {...HOMEM37} expr="sorri" vira={-0.2} maoE={[-96, -150 + 30 * s_(a * 9)]} maoD={[100, -250]} atras={<g transform="translate(70 -250) rotate(-16)"><Rolo37 s={0.66} /></g>} />
    <Ov id="p6o27" a={a} k={1} x={lerp(420, 500, u)} y={1040} s={2.3} pulo={20 * abs(s_(a * 9))} passo={s_(a * 9)} expr="ri" vira={0.5} olho={[20, -16]} maoE={[-70, -110 - 30 * s_(a * 9)]} maoD={[112, -180]} />
  </g>
  <Brilhos a={a} pts={[[640, 360, 30], [1520, 380, 34], [1600, 720, 26], [720, 620, 24]]} />
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 860, 540), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: c3 },
  { de: C.p4, cam: push(1.06, 1.0, 960, 600, 960, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.08, 960, 540, 1000, 660), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.07, 960, 540, 1060, 540), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1050, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 960, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: c12 },
  { de: C.p13, cam: push(1.04, 1.0, 960, 560, 960, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.08, 960, 540, 800, 560), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.06, 960, 540, 900, 620), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 760, 600), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.06, 960, 540, 1160, 560), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.07, 960, 540, 900, 640), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.05, 960, 540, 1150, 500), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 960, 520), tremor: (a) => tremor(a, [P.lev + 0.02], 13, 0.4), cena: c25 },
  { de: C.p26, cam: push(1.05, 1.0, 960, 540, 960, 540), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.06, 960, 540, 1050, 520), cena: c27 },
];
export const APOIO_6: Ap[] = [
  { t: P.cheio + 0.3, txt: "CHEIO DE *GENTE*", ate: C.p5 - 0.1 },
  { t: P.prim + 0.4, txt: "SÓ O *PRIMEIRO*", ate: C.p8 - 0.1 },
  { t: P.so + 0.4, txt: "OLHA A *RESPOSTA*", ate: C.p15 - 0.1 },
  { t: P.nsoe + 0.1, txt: "NÃO É SÓ *DOENÇA*", ate: C.p20 - 0.1 },
  { t: P.disc - 0.1, txt: "SEM *DISCUTIR*", ate: C.p25 - 0.1 },
  { t: C.p27 + 0.15, txt: "E ELE *ANDOU*", ate: INI.final - 0.1 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.15, sfx: "whoosh", forca: 0.45 }, { t: C.p2 + 0.05, sfx: "carimbo", forca: 0.4 }, { t: P.jeru - 0.05, sfx: "pop", forca: 0.35 }, { t: C.p4 + 0.2, sfx: "multidao", forca: 0.25 },
  { t: P.mexia - 0.1, sfx: "gota", forca: 0.5 }, { t: C.p6, sfx: "poeira", forca: 0.4 }, { t: C.p6 + 0.45, sfx: "gota", forca: 0.45 }, { t: P.prim - 0.05, sfx: "ding", forca: 0.4 }, { t: P.entrar + 0.12, sfx: "baque", forca: 0.35 }, { t: P.curado - 0.1, sfx: "coral_brilho", forca: 0.3 },
  ...[0, 1, 2, 3].map((i) => ({ t: C.p9 + 0.2 + i * 0.3, sfx: "pagina", forca: 0.28 })), { t: C.p10 + 0.3, sfx: "luz_passa", forca: 0.3 }, { t: P.voce - 0.1, sfx: "pop", forca: 0.4 }, { t: P.trinta + 0.3, sfx: "carimbo", forca: 0.45 },
  { t: P.eclaro, sfx: "boing", forca: 0.35 }, { t: C.p15 + 0.05, sfx: "pop", forca: 0.35 }, { t: C.p16 + 0.2, sfx: "whoosh", forca: 0.4 }, { t: P.frente + 0.12, sfx: "gota", forca: 0.5 }, { t: C.p17 + 0.4, sfx: "pop", forca: 0.3 }, { t: C.p18 + 0.15, sfx: "papel_arranca", forca: 0.3 },
  { t: C.p20 + 0.1, sfx: "tum", forca: 0.35 }, { t: C.p21 + 0.1, sfx: "tum", forca: 0.35 }, { t: C.p22 + 0.2, sfx: "caneta", forca: 0.45 }, { t: P.meu - 0.1, sfx: "carimbo", forca: 0.4 },
  { t: P.lev - 0.02, sfx: "impacto_luz", forca: 0.6 }, { t: C.p26 + 0.1, sfx: "pano", forca: 0.4 }, { t: P.cama - 0.1, sfx: "pop", forca: 0.35 }, { t: P.anda, sfx: "sinos_alegria", forca: 0.4 }, { t: C.p27, sfx: "coral_brilho", forca: 0.4 },
];
