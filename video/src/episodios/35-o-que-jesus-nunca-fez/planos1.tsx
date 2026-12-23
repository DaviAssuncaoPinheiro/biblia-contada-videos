// Ep. 35 — PARTE 1: gancho (H1–H4). Quadro 0: no guichê do céu, Jesus RASGA a placa "FECHADO" na cara da câmera; a ovelhinha segura a senha 9.999.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { BalcaoGuiche35, Balao, BARTIMEU35, Carimbo34, Cuia35, Folha26, FundoRaios, Guiche35, J27, Jerico35, JESUS2, Placa, Palmeira35, POVO35, Rafa, Rasga35, Sala33, Senha35 } from "./kit35";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  cansou: w("H1", "cansou"), voce: w("H1", "você?"), nao: w("H1", "Não."), ta: w("H1", "Tá"), joao: w("H1", "João"), sete: w("H1", "sete."),
  ocup: w("H2", "ocupado."), q2: w("H2", "Que", 2), bravo: w("H2", "bravo."), q3: w("H2", "Que", 3), nem: w("H2", "nem"), ouvir: w("H2", "ouvir."), esq: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), nunca: w("H3", "nunca"), prim: w("H3", "primeira,"), todo: w("H3", "todo"), calar: w("H3", "calar"),
  quarta: w("H4", "quarta"), prom: w("H4", "prometeu"), e: w("H4", "e", 2), cump: w("H4", "cumpriu."),
};
const HIT = D(M.nao + 0.06), ESQ = D(M.esq + 0.12);
const C = { p2: D(M.nao - 0.1), p3: D(M.ta - 0.06), p4: D(T.H2 - 0.06), p5: D(M.q2 - 0.08), p6: D(M.q3 - 0.08), p7: D(M.esq - 0.08), p8: D(T.H3 - 0.06), p9: D(M.prim - 0.16), p10: D(M.todo - 0.2), p11: D(T.H4 - 0.06), p12: D(M.e - 0.08) };

// ---------------------------------------------------------------- P1 — QUADRO 0: Jesus começa a rasgar a placa
export const cena1 = (a: number) => { const f = 5 * s_(a * 26), r = 0.3 + 0.1 * abs(s_(a * 7)) + 0.12 * k01(a, 0, C.p2); return <V>
  <Guiche35 />
  <ellipse cx={1180} cy={470} rx={640} ry={560} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="c1j" a={a} k={2} x={1230} y={1530} s={3.5} {...JESUS2} expr="firme" vira={-0.15} incl={1.2 * s_(a * 9)} maoE={[-128, -176]} maoD={[128, -176]} />
    <g transform={`translate(${1230 + f * 0.4} 905) rotate(${0.8 * s_(a * 9)})`}><Rasga35 id="c1r" rasga={r} s={1.12} /></g>
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1230 + l * (452 + 60 * r)} ${905 + l * 6}) scale(${l * 1.5} 1.5)`}><path d="M-30 -34 Q-4 -46 22 -32 Q34 0 22 34 Q-4 46 -30 34 Q-44 24 -30 14 Q-46 6 -32 -4 Q-46 -16 -30 -34 Z" fill="#e0a77b" {...J27} /></g>)}
    <Ov id="c1o" a={a} k={1} x={330} y={1330} s={2.75} expr="surpresa" vira={0.5} olho={[20, -10]} incl={4 + 2 * s_(a * 6)} maoE={[-64, -110]} maoD={[108, -186]} /><g transform={`translate(636 756) rotate(${5 + 3 * s_(a * 6)})`}><Senha35 s={0.92} /></g>
  </g>
  <Placa x={510} y={206} w={860} rot={-2} linhas={[["JESUS *CANSOU*", 134], ["DE VOCÊ?", 160]]} s={0.98 + 0.05 * pulso(a, [M.cansou, M.voce], 6)} />
</V>; };
// ---------------------------------------------------------------- P2 — NÃO! a placa abre no meio
const cena2 = (a: number) => { const r = Easing.out(Easing.cubic)(k01(a, HIT - 0.06, HIT + 0.16)), c = k01(a, HIT + 0.05, HIT + 0.7); return <V>
  <FundoRaios a={a} cx={1160} cy={540} /><ellipse cx={1160} cy={560} rx={760} ry={620} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c2j" a={a} k={2} x={1160} y={1420} s={3.1} {...JESUS2} expr="sorri" vira={-0.1} maoE={[lerp(-100, -150, r), lerp(-170, -220, r)]} maoD={[lerp(100, 150, r), lerp(-170, -220, r)]} />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1160 + l * lerp(180, 560, r)} ${lerp(870, 660, r) + 620 * c * c}) rotate(${l * (16 + 50 * c)}) scale(0.95)`}><path d={l < 0 ? "M-300 -136 L10 -140 L-14 -118 L16 -74 L-18 -30 L14 14 L-16 58 L12 104 L0 140 L-300 136 Z" : "M300 -136 L10 -140 L-14 -118 L16 -74 L-18 -30 L14 14 L-16 58 L12 104 L0 140 L300 136 Z"} fill="#fffaf0" {...J27} strokeWidth={9} /><text x={l * 150} y={52} fontFamily={FONTE.titulo} fontSize={150} fill="#c8392b" textAnchor="middle">{l < 0 ? "FEC" : "ADO"}</text></g>)}
    <Ov id="c2o" a={a} k={1} x={330} y={1300} s={2.75} expr="ri" vira={0.5} pulo={24 * abs(s_(a * 10))} maoE={[-90, -206]} maoD={[96, -206]} /></g>
  {a >= HIT && <Impacto a={a} de={HIT} x={470} y={210} r={330} n={12} />}
  <Placa x={470} y={210} w={560} rot={-3} linhas={[["*NÃO!*", 230]]} s={salta(a, HIT - 0.08, 0.18)} />
</V>; };
// ---------------------------------------------------------------- P3 — João 6:37
const cena3 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m = suave(a, M.joao + 0.3, M.sete); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, ent)})`}><Folha26 titulo="JOÃO 6:37" linhas={[{ txt: "QUEM VEM A MIM", tam: 116 }, { txt: "NÃO MANDO", tam: 146 }, { txt: "*EMBORA*", tam: 168, m }]} h={860} w={1100} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={320} y={1240} s={2.9} expr={a > M.sete - 0.4 ? "feliz" : "surpresa"} vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — "tá ocupado": fila sem fim, persiana desce
const cena4 = (a: number) => { const f = Easing.out(Easing.bounce)(k01(a, M.ocup - 0.25, M.ocup + 0.3)); return <V>
  <Guiche35 fecha={0.12 + 0.86 * f} /><BalcaoGuiche35 y={820} />
  <g filter="url(#t2)"><g transform={`translate(960 ${lerp(-260, 470, salta(a, M.ocup + 0.05, 0.3, 1.2))}) rotate(${2 * s_(a * 5)})`}><Rasga35 id="c4r" txt="OCUPADO" s={0.98} /></g>
    <Rafa id="c4a" a={a} x={1480} y={1400} s={2.7} expr={f > 0.4 ? "triste" : "calmo"} vira={-0.5} maoE={[-96, -196]} maoD={[50, -80]} /><g transform="translate(1212 800)"><Senha35 s={0.85} rot={-6 + 2 * s_(a * 4)} /></g>
    <Ov id="c4o" a={a} k={1} x={380} y={1290} s={2.6} expr={f > 0.4 ? "triste" : "surpresa"} vira={0.5} olho={[20, -14]} maoE={[-60, -100]} maoD={[102, -168]} /></g>
</V>; };
// ---------------------------------------------------------------- P5 — "tá bravo": a nuvenzinha em cima da cabeça
const cena5 = (a: number) => { const t = M.bravo - 0.05, z = pulso(a, [t, t + 0.35], 6); return <V>
  <Sala33 janela={null} cor={["#d9dfe6", "#cbd3dc"]} />
  <g filter="url(#t2)"><Rafa id="c5r" a={a} x={1120} y={1420} s={2.9} expr="triste" vira={-0.2} incl={-4} maoE={[-44, -262]} maoD={[44, -262]} />
    <g transform={`translate(${1120 + 8 * s_(a * 5)} ${190 + 6 * s_(a * 3)}) scale(1.25)`}><path d="M-200 40 Q-250 -20 -180 -50 Q-170 -120 -90 -104 Q-50 -160 20 -124 Q90 -160 120 -96 Q200 -100 196 -36 Q250 10 190 44 Z" fill="#b9c2cc" {...J27} strokeWidth={7} />{[-90, 60].map((x, i) => <path key={x} transform={`translate(${x} 50) scale(${0.7 + 0.5 * z})`} d="M0 0 L-34 62 L-6 58 L-26 118 L38 40 L10 44 L30 0 Z" fill="#f2c94c" {...J27} opacity={i ? 1 : 1} />)}</g>
    <Ov id="c5o" a={a} k={1} x={390} y={1300} s={2.6} expr="medo" vira={0.6} olho={[18, -14]} maoE={[-52, -120]} maoD={[60, -124]} /></g>
</V>; };
// ---------------------------------------------------------------- P6 — "nem quer mais te ouvir": mensagem sem resposta
const cena6 = (a: number) => { const b = [["OI, DEUS...", C.p6 - 0.1], ["TÁ AÍ?", M.nem - 0.05], ["...", M.ouvir - 0.05]] as [string, number][]; return <V>
  <Sala33 janela={null} cor={["#e7dbe6", "#dacbd9"]} />
  <g filter="url(#t2)"><g transform={`translate(1240 560) rotate(${3 + s_(a * 2)}) scale(1.62)`}><rect x={-168} y={-300} width={336} height={600} rx={44} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-148} y={-272} width={296} height={544} rx={26} fill="#f3ead6" {...J27} strokeWidth={3} />
      {b.map(([t, d], i) => <g key={i} transform={`translate(${10 + 10 * i} ${-196 + i * 140}) scale(${salta(a, d, 0.22, 1.6)})`}><path d="M-120 -44 L118 -46 Q130 -46 130 -34 L130 6 L146 34 L112 24 L-118 26 Q-130 26 -130 14 L-130 -34 Q-130 -44 -120 -44 Z" fill="#cfe6b4" {...J27} /><text x={-4} y={10} fontFamily={FONTE.titulo} fontSize={52} fill={L} textAnchor="middle">{t}</text></g>)}
      <text y={236} fontFamily={FONTE.titulo} fontSize={38} fill="#a08f78" textAnchor="middle" opacity={k01(a, M.ouvir - 0.1, M.ouvir + 0.1)}>SEM RESPOSTA</text></g>
    <Ov id="c6o" a={a} k={2} x={470} y={1330} s={3.1} expr="triste" vira={0.6} olho={[20, -8]} incl={3} maoE={[-50, -100]} maoD={[100, -160]} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — ESQUECE
const cena7 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)"><Ps id="c7j" a={a} k={2} x={1310} y={1440} s={3.0} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-110, -200]} maoD={[60, -100]} /><Ov id="c7o" a={a} k={1} x={590} y={1330} s={3.0} ss={amassa(a, [ESQ], 0.12, 0.35)} expr="firme" vira={0.3} olho={[8, -4]} maoE={[-70, -110]} maoD={[lerp(60, 116, k01(a, ESQ - 0.12, ESQ)), -196]} /></g>
  {a >= ESQ && <Impacto a={a} de={ESQ} x={960} y={186} r={460} n={14} />}
  <Placa x={960} y={176} w={1040} rot={-2} linhas={[["*ESQUECE!*", 206]]} s={salta(a, ESQ - 0.08, 0.2)} />
</V>;
// ---------------------------------------------------------------- P8 — as quatro coisas, cada uma carimbada NUNCA
const ICO: React.ReactNode[] = [
  <g key={0}><circle r={88} fill="#fffaf0" {...J27} strokeWidth={8} /><path d="M0 -58 L0 0 L42 26" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /></g>,
  <g key={1}><circle r={88} fill="#e0a77b" {...J27} strokeWidth={8} /><path d="M-52 -24 l34 12 M52 -24 l-34 12" stroke={L} strokeWidth={10} strokeLinecap="round" /><path d="M-34 44 Q0 14 34 44" stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M-14 2 q14 14 28 0" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" /></g>,
  <g key={2}><path d="M-66 88 L-66 -58 Q-66 -92 0 -92 Q66 -92 66 -58 L66 88 Z" fill="#a86b3c" {...J27} strokeWidth={8} /><circle cx={38} cy={6} r={10} fill="#f2c94c" {...J27} /><path d="M-40 -36 L8 -36 L8 -8 L-40 -8 Z" fill="#fffaf0" {...J27} /></g>,
  <g key={3}><path d="M-92 -16 L20 -20 L20 -54 Q26 -72 44 -56 L92 -12 L92 56 L-6 58 Q-22 46 -12 34 Q-26 24 -14 12 L-92 14 Q-106 0 -92 -16 Z" fill="#e0a77b" {...J27} strokeWidth={8} /></g>,
];
const cena8 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={420} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((n) => { const e = salta(a, C.p8 + 0.02 + n * 0.17, 0.3, 1.4); return <g key={n} transform={`translate(${290 + n * 446} ${lerp(-420, 440, e)}) rotate(${(n % 2 ? 2 : -2) + 1.4 * s_(a * 3 + n)})`}><path d="M-188 -276 L186 -280 L192 276 L-186 280 Z" fill={["#bfe0ec", "#d8ecc4", "#fbe0a8", "#f6c9bb"][n]} {...J27} strokeWidth={8} /><text y={-160} fontFamily={FONTE.titulo} fontSize={126} fill={L} textAnchor="middle">{n + 1}</text><g transform="translate(0 40) scale(1.3)">{ICO[n]}</g></g>; })}
    {[0, 1, 2, 3].map((n) => <g key={n} transform={`translate(${290 + n * 446} ${612})`}><Carimbo34 k={k01(a, M.nunca - 0.06 + n * 0.11, M.nunca + 0.06 + n * 0.11)} txt="NUNCA" s={1.12} rot={n % 2 ? 7 : -8} /></g>)}
    <Ov id="c8o" a={a} k={1} x={960} y={1230} s={1.95} expr={a > M.nunca ? "ri" : "surpresa"} pulo={16 * abs(s_(a * 8))} maoE={[-96, -200]} maoD={[96, -200]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — a estrada, o cego
const cena9 = (a: number) => <V>
  <Jerico35 a={a} px={1480} />
  <g filter="url(#t2)"><g transform="translate(250 820)"><Palmeira35 a={a} s={1.35} /></g>
    {[0, 1, 2, 3].map((i) => <Ps key={i} id={`c9p${i}`} a={a + i} x={1180 + i * 190} y={930 + (i % 2) * 26 - 8 * abs(s_(a * 6 + i))} s={1.05} {...POVO35[i + 1]} expr="fala" vira={-0.5} maoE={[-50, -90]} maoD={[50, -90]} />)}
    <Ps id="c9b" a={a} k={2} x={790} y={1330} s={2.6} {...BARTIMEU35} expr="olhos-fechados" vira={0.3} incl={3 * s_(a * 2)} maoE={[-40, -96]} maoD={[104, -190]} />
    <g transform="translate(1062 850)"><Cuia35 s={1.25} moedas={1} /></g>
    <Ov id="c9o" a={a} k={1} x={330} y={1290} s={2.4} expr="triste" vira={0.6} olho={[20, -4]} maoE={[-50, -100]} maoD={[104, -146]} /></g>
</V>;
// ---------------------------------------------------------------- P10 — CALA A BOCA!
const cena10 = (a: number) => { const g = salta(a, M.calar - 0.12, 0.2, 1.8); return <V>
  <Jerico35 a={a} px={420} />
  <g filter="url(#t2)">{[0, 2, 4].map((i, n) => { const x = 420 + n * 540; return <Ps key={i} id={`c10p${i}`} a={a + n} k={1} x={x} y={1130 - 8 * abs(s_(a * 8 + n))} s={2.2} {...POVO35[i]} expr="firme" vira={n === 0 ? 0.4 : n === 2 ? -0.4 : 0} incl={n === 0 ? 5 : n === 2 ? -5 : 0} maoE={n === 2 ? [-104, -150] : [-40, -80]} maoD={n === 2 ? [40, -80] : [12, -206]} />; })}
    <Ps id="c10b" a={a} k={2} x={960} y={1500} s={2.5} {...BARTIMEU35} expr="olhos-fechados" incl={-2} maoE={[-86, -210]} maoD={[86, -210]} />
    <Ov id="c10o" a={a} k={1} x={400} y={1350} s={2.1} expr="medo" vira={0.6} olho={[18, -12]} maoE={[-52, -120]} maoD={[60, -124]} /></g>
  <Balao x={1330} y={180} w={760} h={250} txt={["*CALA A BOCA!*"]} tam={150} ponta={[1050, 420]} s={g * (1 + 0.04 * s_(a * 22))} rot={-2} />
</V>; };
// ---------------------------------------------------------------- P11/P12 — a promessa... e o papel que cai
const promessa = (q: boolean) => (a: number) => { const c = q ? Easing.in(Easing.quad)(k01(a, M.cump - 0.15, M.cump + 0.5)) : 0; return <V>
  <Sala33 janela={q ? null : 1560} cor={q ? ["#dfe2ea", "#cfd4e0"] : undefined} />
  <g filter="url(#t2)"><Rafa id={q ? "c12r" : "c11r"} a={a} x={760} y={1420} s={3.0} expr={q ? "triste" : "firme"} vira={0.3} olho={q ? [14, 14] : [10, -6]} maoE={q ? [-46, -84] : [-86, -246]} maoD={[104, -176]} />
    <g transform={`translate(${1270 + 60 * c} ${lerp(560, 960, c)}) rotate(${4 + 1.5 * s_(a * 3) + 24 * c})`}><path d="M-270 -300 L262 -306 L272 300 L-264 306 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-196} fontFamily={FONTE.titulo} fontSize={104} fill="#c8392b" textAnchor="middle">EU PROMETO</text>{[0, 1, 2].map((i) => <g key={i} transform={`translate(-190 ${-96 + i * 120})`}><rect x={-34} y={-34} width={68} height={68} rx={8} fill="#fffaf0" {...J27} strokeWidth={6} />{q && <path d={`M-22 -22 L22 22 M22 -22 L-22 22`} stroke="#d8392b" strokeWidth={13} strokeLinecap="round" opacity={k01(a, C.p12 + 0.05 + i * 0.12, C.p12 + 0.1 + i * 0.12)} />}<path d={`M66 -6 L${360 - i * 50} -8`} stroke="#cbbd9d" strokeWidth={18} strokeLinecap="round" /></g>)}</g>
    <Ov id={q ? "c12o" : "c11o"} a={a} k={1} x={270} y={1280} s={2.5} expr={q ? "triste" : "surpresa"} vira={0.6} olho={[20, -6]} maoE={[-50, -100]} maoD={[100, -150]} /></g>
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.04, 960, 540, 1000, 560), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [HIT + 0.02], 12, 0.3), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1000, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1240, 560), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.03), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 820, 620), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 960, 640), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 1100, 540), cena: promessa(false) },
  { de: C.p12, cam: push(1.0, 1.04, 960, 540, 1000, 620), cena: promessa(true) },
];
export const APOIO_1: Ap[] = [
  { t: M.bravo - 0.05, txt: "ELE TÁ *BRAVO?*", ate: M.q3 - 0.15 }, { t: M.cump - 0.1, txt: "E NÃO *CUMPRIU*", ate: T.I1 - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "papel_arranca", forca: 0.5 }, { t: M.cansou, sfx: "pop", forca: 0.3 }, { t: HIT, sfx: "papel_arranca", forca: 0.6 }, { t: HIT + 0.04, sfx: "ding", forca: 0.4 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.joao + 0.3, sfx: "marca_texto", forca: 0.4 },
  { t: M.ocup, sfx: "baque", forca: 0.45 }, { t: M.bravo, sfx: "tum", forca: 0.4 }, { t: C.p6, sfx: "pop", forca: 0.35 }, { t: M.nem, sfx: "pop", forca: 0.35 }, { t: ESQ, sfx: "baque", forca: 0.55 },
  ...[0, 1, 2, 3].map((n) => ({ t: M.nunca + n * 0.11, sfx: "carimbo", forca: 0.42 })), { t: M.calar - 0.05, sfx: "pop", forca: 0.4 }, { t: M.prom, sfx: "caneta", forca: 0.35 }, { t: M.cump, sfx: "pagina", forca: 0.4 },
];
