// Ep. 41 — PARTE 1: gancho (H1–H4). Quadro 0: o teto aberto, a maca descendo, Jesus parando tudo pra olhar um homem.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { AMIGOS41, Barro41, Bia, Campo27, Casa41, Folha26, FundoRaios, GUARDAS41, J27, JESUS2, Maca41, MALCO41, Oliveiras41, PARADO41, Placa, Porrete41, POVO35, Rua38, TOME41, Trancada41, VIUVA41 } from "./kit41";

const s_ = Math.sin, abs = Math.abs;
const M = {
  pessoa: w("H1", "pessoa"), nao: w("H1", "não"), famosa: w("H1", "famosa."), esc: w("H1", "Tá"), lucas: w("H1", "Lucas"),
  inc: w("H2", "incomoda"), gente: w("H2", "gente"), maior: w("H2", "maior"), esq: w("H2", "Esquece."),
  ele: w("H3", "ele"), terc: w("H3", "terceira"), prender: w("H3", "prender"),
  so: w("H4", "só"), vendo: w("H4", "vendo."),
};
const ESQ = D(M.esq + 0.06);
const C = { p2: D(M.pessoa - 0.3), p3: D(M.nao - 0.18), p4: D(M.esc - 0.1), p5: D(T.H2 - 0.06), p6: D(M.gente - 0.3), p7: D(M.esq - 0.1), p8: D(T.H3 - 0.06), p9: D(M.terc - 0.2), p10: D(T.H4 - 0.06), p11: D(M.so - 0.16) };
/** barro em cima do chapéu da ovelha (origem = topo do chapéu) */
export const Monte41: React.FC = () => <g><path d="M-70 14 Q-60 -34 -14 -40 Q30 -58 58 -14 Q74 6 66 18 Q0 34 -70 14 Z" fill="#c99a66" {...J27} strokeWidth={4} /><path d="M-26 -10 l18 -8 M14 -14 l18 6" {...J27} strokeWidth={3} opacity={0.5} fill="none" /></g>;
/** ovelha com barro na cabeça */
export const OvBarro: React.FC<React.ComponentProps<typeof Ov>> = (p) => <g><Ov {...p} /><g transform={`translate(${p.x} ${(p.y as number) - (p.pulo ?? 0)}) scale(${p.s})`}><g transform="translate(0 -296)"><Monte41 /></g></g></g>;

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number) => { const y = 40 * suave(a, 0, 2.4), b = 1.4 * s_(a * 2.4); return <V>
  <Casa41 a={a} buraco={1} bx={1190} porta={false} />
  <g transform="translate(1190 170)"><Barro41 a={a + 0.5} larg={620} /></g>
  <g filter="url(#t2)">
    {POVO35.slice(0, 2).map((p, i) => <Ps key={i} id={`c1p${i}`} a={a + i} k={3} x={[1660, 1850][i]} y={[1230, 1300][i]} s={1.95} {...p} expr="espanto" vira={-0.5} olho={[-14, -18]} maoE={[-90, -210]} maoD={[70, -180]} />)}
    <g transform={`translate(1240 ${630 + y}) rotate(${b}) scale(1.5)`}><Maca41 id="c1" cordas={760}><Ps id="c1h" a={a + 0.7} x={-80} y={158} s={1.35} {...PARADO41} expr="espanto" vira={-0.4} olho={[-16, 6]} maoE={[-104, -262]} maoD={[60, -200]} /></Maca41></g>
    <Ps id="c1j" a={a + 0.7} k={2} x={450} y={1590} s={3.2} {...JESUS2} expr="sorri" vira={0.45} olho={[20, -10]} incl={3} maoE={[-46, -110]} maoD={[126, -236]} />
    <OvBarro id="c1o" a={a} k={1} x={1170} y={1310} s={1.6} expr="surpresa" vira={-0.1} olho={[0, -26]} maoE={[-104, -196]} maoD={[104, -196]} />
  </g>
  <Placa x={500} y={196} w={880} rot={-2} linhas={[["ELE PAROU *TUDO*", 138]]} />
</V>; };
// ---------------------------------------------------------------- P2 — a pessoa: rosto do homem
const cena2 = (a: number) => <V>
  <Casa41 a={a} buraco={1} bx={960} porta={false} /><ellipse cx={960} cy={560} rx={760} ry={560} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1010 ${930 + 5 * s_(a * 3)}) scale(2.5)`}><Maca41 id="c2" cordas={700}><Ps id="c2h" a={a} k={2} x={-60} y={158} s={1.35} {...PARADO41} expr={a > M.pessoa + 0.4 ? "sorri" : "triste"} vira={0.1} maoE={[-34, -210]} maoD={[34, -210]} /></Maca41></g>
    <OvBarro id="c2o" a={a} k={1} x={1640} y={1290} s={2.1} expr="doce" vira={-0.5} olho={[-22, -10]} maoE={[-104, -180]} maoD={[46, -110]} /></g>
</V>;
// ---------------------------------------------------------------- P3 — não era gente famosa: a ovelha com a lista VIP
const cena3 = (a: number) => { const x = salta(a, M.famosa - 0.05, 0.22, 1.5); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)"><path d="M-60 1000 L1980 1000 L2100 1300 L-200 1300 Z" fill="#c8392b" {...J27} strokeWidth={6} />
    {[[VIUVA41, 960, "triste"], [PARADO41, 1330, "calmo"], [TOME41, 1690, "firme"]].map(([p, X, e], i) => <Ps key={i} id={`c3p${i}`} a={a + i * 0.5} k={3} x={X as number} y={1150 + 10 * i} s={2.05} {...(p as typeof TOME41)} expr={e as "calmo"} vira={-0.35} maoE={[-34, -120]} maoD={[34, -120]} />)}
    <Ov id="c3o" a={a} k={1} x={400} y={1320} s={2.75} expr={a > M.famosa ? "surpresa" : "firme"} vira={0.35} olho={[16, 4]} maoE={[-46, -120]} maoD={[62, -118]} />
    <g transform="translate(700 850) rotate(5)"><path d="M-150 -190 L150 -194 L156 190 L-146 196 Z" fill="#a8703f" {...J27} strokeWidth={7} /><path d="M-126 -150 L126 -154 L130 166 L-122 170 Z" fill="#fffaf0" {...J27} strokeWidth={4} /><rect x={-50} y={-212} width={100} height={44} rx={10} fill="#aeb9be" {...J27} /><text y={-66} fontFamily={FONTE.titulo} fontSize={62} fill="#3b2416" textAnchor="middle">FAMOSOS</text>{[0, 56, 112].map((y) => <path key={y} d={`M-90 ${y} L90 ${y - 2}`} stroke="#3b2416" strokeWidth={8} opacity={0.2} strokeLinecap="round" />)}<g transform={`translate(0 50) rotate(-12) scale(${x || 0.001})`}><text y={40} fontFamily={FONTE.titulo} fontSize={132} fill="#c8392b" stroke="#fffaf0" strokeWidth={10} paintOrder="stroke" textAnchor="middle">ZERO</text></g></g>
    <ellipse cx={560} cy={1006} rx={36} ry={30} fill="#7a4a2c" {...J27} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — Lucas 7
const cena4 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p4 - 0.05, C.p4 + 0.35)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, e)})`}><Folha26 titulo="LUCAS 7:13" linhas={[{ txt: "JESUS VIU ELA", tam: 142 }, { txt: "E TEVE *COMPAIXÃO*", tam: 122, m: suave(a, M.lucas, M.lucas + 0.5) }]} h={760} w={1140} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c4o" a={a} k={2} x={310} y={1240} s={2.85} expr="fala" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P5 — "eu incomodo Deus": a Bia querendo falar e desistindo
const cena5 = (a: number) => { const q = suave(a, M.inc - 0.1, M.inc + 0.4); return <V>
  <Campo27 id="c5" /><ellipse cx={1480} cy={440} rx={560} ry={520} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c5j" a={a} k={2} x={1470} y={1180} s={2.25} {...JESUS2} expr="calmo" vira={0.45} olho={[16, 4]} maoE={[-46, -110]} maoD={[46, -110]} />
    <Bia id="c5b" a={a} x={780} y={1520} s={3.1} expr={q > 0.5 ? "triste" : "fala"} vira={lerp(0.5, -0.15, q)} olho={[lerp(18, -4, q), lerp(-6, 12, q)]} incl={-3 * q} maoE={[-40, -112]} maoD={[lerp(118, 24, q), lerp(-236, -168, q)]} />
    <Ov id="c5o" a={a} k={1} x={250} y={1310} s={1.95} expr={q > 0.5 ? "triste" : "feliz"} vira={0.5} olho={[20, -12]} maoE={[-46, -110]} maoD={[106, -176]} /></g>
</V>; };
// ---------------------------------------------------------------- P6 — a fila de gente com problema maior
const cena6 = (a: number) => { const X = [560, 960, 1350, 1700]; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">{POVO35.concat(AMIGOS41 as typeof POVO35).slice(0, 4).map((p, i) => { const h = [1.0, 1.25, 1.55, 1.9][i], e = Math.min(1.06, salta(a, C.p6 + 0.02 + i * 0.17, 0.26, 1.2)); return <g key={i}><Ps id={`c6p${i}`} a={a + i} k={3} x={X[i]} y={1210} s={1.75} {...p} expr="triste" vira={-0.2} maoE={[-84, -330]} maoD={[84, -330]} /><g transform={`translate(${X[i] + 3 * s_(a * 6 + i)} 590) scale(${e || 0.001})`}><path d={`M-150 ${-150 * h} L150 ${-154 * h} L154 0 L-148 4 Z`} fill={["#d9a863", "#d98a5f", "#c9764a", "#b95a42"][i]} {...J27} strokeWidth={7} /><path d={`M-24 ${-152 * h} L-22 ${-104 * h} L24 ${-104 * h} L24 ${-153 * h}`} fill="#fbeed4" opacity={0.6} {...J27} strokeWidth={3} /></g></g>; })}
    <Bia id="c6b" a={a} x={190} y={1180} s={1.45} expr="triste" vira={0.5} olho={[18, -14]} maoE={[-30, -150]} maoD={[30, -150]} />
    <Ov id="c6o" a={a} k={1} x={390} y={1330} s={1.5} expr="surpresa" vira={0.5} olho={[20, -24]} maoE={[-100, -190]} maoD={[60, -120]} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — ESQUECE
const cena7 = (a: number) => { const v = k01(a, ESQ, ESQ + 0.5); return <V>
  <Campo27 id="c7" /><ellipse cx={1050} cy={480} rx={820} ry={600} fill="#fff3bf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c7j" a={a} k={2} x={1290} y={1500} s={3} {...JESUS2} expr="sorri" vira={-0.45} olho={[-18, 4]} maoE={[-120, -170]} maoD={[46, -110]} /><Bia id="c7b" a={a} x={700} y={1500} s={2.85} expr="espanto" vira={0.5} olho={[20, -4]} maoE={[-46, -110]} maoD={[46, -110]} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1500 + i * 60 + 700 * v} ${760 - i * 90 - 560 * v + 460 * v * v}) rotate(${(200 + 80 * i) * v})`}><path d="M-90 -80 L90 -84 L92 80 L-88 82 Z" fill={["#d9a863", "#d98a5f", "#c9764a"][i]} {...J27} strokeWidth={6} opacity={a < ESQ ? 0 : 1} /></g>)}
    <Ov id="c7o" a={a} k={1} x={250} y={1320} s={2.05} expr="ri" pulo={26 * abs(s_(a * 8))} ss={amassa(a, [ESQ], 0.07, 0.3)} maoE={[-110, -210]} maoD={[110, -210]} /></g>
  {a >= ESQ && <Impacto a={a} de={ESQ} x={1500} y={620} r={360} n={12} />}
  <Placa x={960} y={190} w={1060} rot={-2} linhas={[["*ESQUECE!*", 210]]} s={salta(a, ESQ - 0.04, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P8 — os quatro retratos
const X4 = [260, 726, 1194, 1660];
const cena8 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={480} /><ellipse cx={960} cy={520} rx={900} ry={520} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">{X4.map((X, i) => { const e = Math.min(1.1, salta(a, C.p8 + 0.02 + i * 0.18, 0.28, 1.2)), P = [PARADO41, VIUVA41, MALCO41, TOME41][i]; return <g key={i} transform={`translate(${X} 430) rotate(${[-3, 2, -2, 3][i]}) scale(${e || 0.001})`}><path d="M-205 -300 L202 -304 L208 296 L-200 302 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><rect x={-172} y={-268} width={344} height={420} rx={14} fill={["#cfe6ee", "#fbe0a8", "#cfe3b4", "#f3cfc0"][i]} {...J27} strokeWidth={5} /><clipPath id={`c8k${i}`}><rect x={-170} y={-266} width={340} height={416} rx={12} /></clipPath><g clipPath={`url(#c8k${i})`}><Ps id={`c8p${i}`} a={a + i} k={3} x={0} y={540} s={2} {...P} expr={(["sorri", "triste", "firme", "calmo"] as const)[i]} vira={0} /></g><text y={264} fontFamily={FONTE.titulo} fontSize={118} fill={i === 2 ? "#c8392b" : "#3b2416"} textAnchor="middle">{i + 1}</text></g>; })}
    <Ov id="c8o" a={a} k={1} x={960} y={1290} s={1.75} expr="feliz" vira={0.4 * s_(a * 3)} maoE={[-104, -200]} maoD={[104, -200]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — a terceira tinha ido lá pra prender ele
const cena9 = (a: number) => { const an = suave(a, C.p9, C.p9 + 1.1); return <V>
  <Oliveiras41 a={a} /><ellipse cx={420} cy={480} rx={520} ry={560} fill="#fff6cf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">{GUARDAS41.map((p, i) => <Ps key={i} id={`c9g${i}`} a={a + i} k={3} x={[1470, 1690, 1890][i] + 160 * (1 - an)} y={[1130, 1200, 1140][i] - (an < 1 ? 12 * abs(s_(a * 9 + i)) : 0)} s={1.9} {...p} expr="firme" vira={-0.5} maoD={[88, -180]} maoE={[-46, -110]} objD={<Porrete41 s={0.95} rot={8} />} />)}
    <Ps id="c9m" a={a} k={2} x={1180 + 190 * (1 - an)} y={1420 - (an < 1 ? 14 * abs(s_(a * 9)) : 0)} s={2.75} {...MALCO41} expr="firme" vira={-0.45} olho={[-18, 0]} maoE={[-118, -190]} maoD={[46, -110]} />
    <Ps id="c9j" a={a} k={2} x={430} y={1450} s={2.85} {...JESUS2} expr="calmo" vira={0.45} olho={[18, 0]} maoE={[-46, -110]} maoD={[46, -110]} />
    <Ov id="c9o" a={a} k={1} x={800} y={1190} s={1.6} expr="surpresa" vira={0.4} olho={[20, -20]} maoE={[-100, -190]} maoD={[100, -190]} /></g>
</V>; };
// ---------------------------------------------------------------- P10/11 — Tomé: só acredito vendo
const cena10 = (a: number) => <V>
  <Trancada41 px={1500} /><ellipse cx={860} cy={520} rx={640} ry={540} fill="#fff6cf" opacity={0.65} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c10t" a={a} k={2} x={930} y={1520} s={3.2} {...TOME41} expr="firme" vira={-0.2} esp maoE={[40, -196]} maoD={[-36, -176]} /><Ov id="c10o" a={a} k={1} x={330} y={1310} s={2.2} expr="surpresa" vira={0.5} olho={[20, -14]} maoE={[-46, -110]} maoD={[104, -180]} /></g>
</V>;
const cena11 = (a: number) => { const n = 5 * s_(a * 7); return <V>
  <FundoRaios a={a} cx={960} cy={520} /><ellipse cx={1160} cy={520} rx={760} ry={560} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c11t" a={a} k={2} x={1230} y={1640} s={3.7} {...TOME41} expr="fala" vira={-0.05} incl={n * 0.5} maoE={[-100, -214]} maoD={[46, -112]} /><Ov id="c11o" a={a} k={1} x={440} y={1370} s={2.9} expr="firme" vira={0.4} olho={[16, -8]} incl={n} maoE={[-30, -150]} maoD={[34, -160]} /></g>
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 900, 560), tremor: (a) => tremor(a, [0.05], 6, 0.4), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 900, 500), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 930, 520), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena11 },
];
export const APOIO_1: Ap[] = [{ t: M.gente, txt: "PROBLEMA *MAIOR* QUE O SEU?", ate: C.p7 - 0.05 }, { t: M.prender - 0.45, txt: "FOI LÁ PRA *PRENDER* ELE", ate: C.p10 - 0.03 }, { t: M.so - 0.05, txt: "SÓ ACREDITO *VENDO*", ate: T.I1 - 0.1 }];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "baque", forca: 0.45 }, { t: C.p2, sfx: "coral_brilho", forca: 0.3 }, { t: C.p3, sfx: "whoosh", forca: 0.3 }, { t: M.famosa - 0.03, sfx: "carimbo", forca: 0.4 }, { t: C.p4, sfx: "pagina", forca: 0.45 }, { t: M.lucas, sfx: "marca_texto", forca: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ t: C.p6 + 0.06 + i * 0.17, sfx: "pop", forca: 0.25 })), { t: ESQ, sfx: "pop", forca: 0.55 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p8 + 0.08 + i * 0.18, sfx: "pop", forca: 0.24 })),
  { t: C.p9 + 0.05, sfx: "tum", forca: 0.45 }, { t: C.p10, sfx: "whoosh", forca: 0.3 }, { t: C.p11, sfx: "pop", forca: 0.3 },
];
