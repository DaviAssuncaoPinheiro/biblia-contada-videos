// Ep. 37 — PARTE 1: gancho (H1–H4). Quadro 0: Adão e a ovelhinha escondidos atrás da árvore, de olho arregalado, com a luz do céu em cima deles.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ADAO37, Bia, Cajado37, Folha26, Folhas37, Fruto37, FundoRaios, Interroga37, J27, Jardim37, MarAberto37, MOISES37, Placa, Rafa, Sala33, Tronco37 } from "./kit37";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  sabe: w("H1", "sabe"), tudo: w("H1", "tudo."), entao: w("H1", "Então,"), faz: w("H1", "faz"), perg: w("H1", "pergunta?"), nao: w("H1", "Não"), nsabe: w("H1", "sabe.", 2),
  imag: w("H2", "imagina"), ordem: w("H2", "ordem."), esq: w("H2", "Esquece."), gen: w("H2", "Gênesis"), tres: w("H2", "três:"), prim: w("H2", "primeira"), homem: w("H2", "homem"), errou: w("H2", "errou"), perg2: w("H2", "pergunta."),
  quatro: w("H3", "quatro"), voce: w("H3", "você."), seg: w("H3", "segunda"), abriu: w("H3", "abriu"),
  quarta: w("H4", "quarta"), obvia: w("H4", "óbvia"), mal: w("H4", "maldade."), so: w("H4", "Só"), resp: w("H4", "responde."),
};
const ESQ = D(M.esq + 0.12);
const C = { p2: D(M.entao - 0.06), p3: D(M.nao - 0.08), p4: D(T.H2 - 0.06), p5: D(M.esq - 0.08), p6: D(M.gen - 0.08), p7: D(M.homem - 0.12), p8: D(T.H3 - 0.06), p9: D(M.seg - 0.12), p10: D(T.H4 - 0.06), p11: D(M.so - 0.08) };
/** facho de luz vindo do alto */
const Facho: React.FC<{ x: number; op?: number }> = ({ x, op = 0.75 }) => <path d={`M${x - 190} -60 L${x + 190} -60 L${x + 640} 1140 L${x - 640} 1140 Z`} fill="#fff3bf" opacity={op} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — QUADRO 0: escondidos atrás da árvore
export const cena1 = (a: number) => { const espia = 26 * s_(a * 3.2); return <V>
  <Jardim37 a={a} /><Facho x={960} />
  <g filter="url(#t2)">
    <Ps id="c1a" a={a} k={2} x={1262 + espia} y={1500} s={3.15} rot={7} {...ADAO37} frente={<Folhas37 />} expr="espanto" vira={-0.45} olho={[-10, -20]} maoE={[-74, -214]} maoD={[60, -120]} />
    <Ov id="c1o" a={a} k={1} x={640 - espia * 0.8} y={1340} s={2.85} rot={-7} expr="surpresa" vira={0.4} olho={[14, -20]} maoE={[-60, -110]} maoD={[92, -196]} />
    <g transform="translate(960 1180)"><path d="M-240 40 Q-160 -40 -168 -260 Q-176 -640 -196 -1300 L196 -1300 Q172 -640 176 -260 Q168 -40 250 40 Z" fill="#a87048" {...J27} strokeWidth={9} /><path d="M-84 -120 Q-98 -420 -80 -760 M14 -60 Q26 -360 6 -700 M100 -160 Q88 -400 106 -640" stroke="#7d4f30" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
    {[[1106, 830, -8], [820, 802, 10]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>{i === 0 ? [0, 1, 2, 3].map((n) => <rect key={n} x={-54} y={-46 + n * 27} width={96} height={26} rx={13} fill="#d8a077" {...J27} strokeWidth={5} />) : <path d="M-40 -34 Q34 -52 46 0 Q36 46 -40 32 Z" fill="#8a5631" {...J27} strokeWidth={5} />}</g>)}
  </g>
  <Placa x={960} y={150} w={1660} rot={-1.4} linhas={[["POR QUE DEUS *PERGUNTA?*", 152]]} s={0.99 + 0.04 * pulso(a, [M.sabe, M.tudo], 6)} />
</V>; };
// ---------------------------------------------------------------- P2 — o ponto de interrogação cai no meio
const cena2 = (a: number) => { const q = Easing.out(Easing.bounce)(k01(a, C.p2, C.p2 + 0.6)); return <V>
  <FundoRaios a={a} cx={1220} cy={520} />
  <g filter="url(#t2)"><ellipse cx={1240} cy={905} rx={280 * q} ry={34} fill="#b98d3a" opacity={0.35} /><g transform={`translate(1240 ${lerp(-420, 520, q)}) rotate(${5 * s_(a * 2.6)})`}><Interroga37 s={2.3} /></g>
    {[[760, 250, 0.62, "#5f9aa8"], [1690, 330, 0.74, "#e0a93a"], [1720, 830, 0.5, "#7fae5c"]].map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${(y as number) + 14 * s_(a * 3 + i)})`}><Interroga37 s={(s as number) * salta(a, C.p2 + 0.5 + i * 0.22, 0.28)} cor={c as string} rot={[-12, 14, -8][i]} /></g>)}
    <Ov id="c2o" a={a} k={1} x={430} y={1320} s={2.95} expr="surpresa" vira={0.5} olho={[20, -14]} incl={5 * s_(a * 2.4)} maoE={[-60, -100]} maoD={[70, -262]} /></g>
</V>; };
// ---------------------------------------------------------------- P3 — não é porque ele não sabe
const cena3 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={540} />
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={1} x={960} y={1440} s={2.9} expr="firme" vira={0} incl={3 * s_(a * 4)} ss={amassa(a, [C.p3 + 0.1], 0.06, 0.3)} maoE={[-128, -208]} maoD={[128, -208]} /></g>
  <Placa x={960} y={330} w={1420} rot={-2} linhas={[["ELE NÃO SABE?", 150], ["*SABE SIM!*", 228]]} s={salta(a, C.p3 + 0.02, 0.24, 1.3)} />
</V>;
// ---------------------------------------------------------------- P4/P5 — o alto-falante das ordens
const Megafone: React.FC<{ a: number }> = ({ a }) => <g transform={`rotate(${3 * s_(a * 16)})`}><path d="M-60 -70 L180 -210 L180 210 L-60 70 Z" fill="#e2705a" {...J27} strokeWidth={8} /><ellipse cx={180} rx={56} ry={212} fill="#c8574a" {...J27} strokeWidth={8} /><ellipse cx={186} rx={26} ry={110} fill="#8f3a30" /><path d="M-60 -70 L-150 -52 L-150 52 L-60 70 Z" fill="#f2c94c" {...J27} strokeWidth={8} /><path d="M-110 58 L-92 168 L-36 160 L-46 72 Z" fill="#8a5631" {...J27} strokeWidth={7} /></g>;
const ordem = (esq: boolean) => (a: number) => { const e = esq ? k01(a, ESQ, ESQ + 0.4) : 0; return <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)"><g transform={`translate(${420 - 900 * e * e} ${330 - 300 * e}) rotate(${22 - 90 * e}) scale(1.05)`}><Megafone a={a} /></g>
    {!esq && ["FAÇA!", "PARE!", "ANDA!"].map((t, i) => { const k = salta(a, C.p4 + 0.5 + i * 0.42, 0.2, 1.4), x = [900, 1420, 1000][i], y = [190, 330, 470][i]; return <g key={t} transform={`translate(${x} ${y}) rotate(${[-5, 4, -3][i]}) scale(${k})`}><path d="M-210 -76 L-120 -86 L-80 -120 L-20 -88 L70 -118 L110 -84 L214 -78 L196 0 L220 72 L110 80 L60 116 L0 82 L-90 114 L-120 80 L-214 76 L-194 0 Z" fill="#fffaf0" {...J27} strokeWidth={7} /><text y={36} fontFamily={FONTE.titulo} fontSize={108} fill="#c8392b" textAnchor="middle">{t}</text></g>; })}
    <Rafa id={esq ? "c5r" : "c4r"} a={a} x={1330} y={1500} s={2.9} expr={esq ? "sorri" : "espanto"} vira={esq ? -0.2 : -0.5} olho={[-18, -12]} incl={esq ? 0 : 5} maoE={esq ? [-50, -110] : [-46, -110]} maoD={esq ? [50, -110] : [52, -318]} />
    <Ov id={esq ? "c5o" : "c4o"} a={a} k={2} x={760} y={1350} s={2.55} expr={esq ? "ri" : "medo"} vira={-0.3} olho={[-18, -10]} pulo={esq ? 20 * abs(s_(a * 8)) : 0} maoE={esq ? [-116, -210] : [-66, -210]} maoD={esq ? [70, -110] : [66, -210]} /></g>
  {esq && a >= ESQ && <Impacto a={a} de={ESQ} x={960} y={250} r={480} n={14} />}
  {esq && <Placa x={1060} y={210} w={1100} rot={-2} linhas={[["*ESQUECE!*", 216]]} s={salta(a, ESQ - 0.04, 0.2)} />}
</V>; };
// ---------------------------------------------------------------- P6 — Gênesis 3:9
const cena6 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p6 - 0.08, C.p6 + 0.32)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, ent)})`}><Folha26 titulo="GÊNESIS 3:9" linhas={[{ txt: "DEUS CHAMOU:", tam: 118 }, { txt: "ONDE VOCÊ", tam: 150 }, { txt: "*TÁ?*", tam: 170, m: suave(a, M.prim, M.prim + 0.7) }]} h={880} w={1100} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c6o" a={a} k={2} x={320} y={1240} s={2.9} expr="fala" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — o homem que errou, com a fruta mordida nas costas
const cena7 = (a: number) => { const q = salta(a, M.perg2 - 0.12, 0.25, 1.5); return <V>
  <Jardim37 a={a} /><Facho x={1000} op={0.6} />
  <g filter="url(#t2)"><Ps id="c7a" a={a} k={2} x={1060} y={1540} s={3.4} {...ADAO37} frente={<Folhas37 />} expr={a > M.errou ? "triste" : "espanto"} vira={-0.2} olho={[-10, a > M.errou ? 12 : -16]} incl={4 * s_(a * 1.8)} maoE={[-56, -120]} maoD={[112, -170]} /><Fruto37 x={1470} y={930} s={1.45} mordido />
    <Ov id="c7o" a={a} k={1} x={430} y={1310} s={2.5} expr="firme" vira={0.6} olho={[22, -8]} maoE={[-54, -100]} maoD={[118, -176]} />
    <g transform="translate(560 300)"><Interroga37 s={1.35 * q} rot={-8} /></g></g>
</V>; };
// ---------------------------------------------------------------- P8 — quatro cartas com pergunta
const CARTA = ["#bfe0ec", "#d8ecc4", "#fbe0a8", "#f6c9bb"];
const cena8 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={420} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((i) => { const e = salta(a, C.p8 + 0.04 + i * 0.16, 0.3, 1.2); return <g key={i} transform={`translate(${330 + i * 420} ${lerp(-420, 400, Math.min(1, e))}) rotate(${[-4, 2, -2, 5][i] + 2 * s_(a * 2.4 + i)})`}><path d="M-182 -270 L178 -276 L186 270 L-178 278 Z" fill={CARTA[i]} {...J27} strokeWidth={8} /><circle cx={-112} cy={-200} r={46} fill="#fffaf0" {...J27} strokeWidth={6} /><text x={-112} y={-176} fontFamily={FONTE.titulo} fontSize={68} fill={L} textAnchor="middle">{i + 1}</text><g transform="translate(10 40)"><Interroga37 s={1.12 + 0.08 * pulso(a, [M.voce + i * 0.05], 5)} /></g></g>; })}
    <Ov id="c8o" a={a} k={1} x={960} y={1430} s={2.5} expr={a > M.voce - 0.1 ? "fala" : "surpresa"} vira={0.3 * s_(a * 3)} olho={[0, a > M.voce - 0.1 ? 0 : -18]} maoE={[-116, -206]} maoD={[116, -206]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — a segunda abriu um mar
const cena9 = (a: number) => { const k = Easing.inOut(Easing.cubic)(k01(a, M.abriu - 0.15, M.abriu + 0.75)); return <V>
  <MarAberto37 a={a} k={lerp(0, 1, k)} />
  <g filter="url(#t2)"><Ps id="c9m" a={a} k={2} x={860} y={1430} s={2.55} {...MOISES37} expr={k > 0.3 ? "espanto" : "firme"} vira={0.1} maoE={[-60, -120]} maoD={[104, -250]} objD={<Cajado37 s={0.62} rot={4 + 3 * s_(a * 3)} />} />
    <Ov id="c9o" a={a} k={1} x={1370} y={1350} s={2.2} expr={k > 0.3 ? "ri" : "surpresa"} vira={-0.3} olho={[-14, -16]} pulo={k > 0.4 ? 24 * abs(s_(a * 8)) : 0} maoE={[-104, -210]} maoD={[104, -210]} /></g>
</V>; };
// ---------------------------------------------------------------- P10 — a quarta
const cena10 = (a: number) => { const e = salta(a, C.p10 + 0.02, 0.3, 1.3); return <V>
  <FundoRaios a={a} cx={1180} cy={540} /><ellipse cx={1180} cy={540} rx={620} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1200 530) rotate(${4 + 3 * s_(a * 3)}) scale(${1.15 * e})`}><path d="M-290 -330 L286 -336 L294 330 L-286 336 Z" fill="#f6c9bb" {...J27} strokeWidth={10} /><text x={-60} y={140} fontFamily={FONTE.titulo} fontSize={440} fill="#c8392b" stroke="#fffaf0" strokeWidth={18} paintOrder="stroke" textAnchor="middle">4</text><g transform="translate(168 30)"><Interroga37 s={1.25} rot={8} cor="#5f9aa8" /></g></g>
    <Ov id="c10o" a={a} k={1} x={440} y={1310} s={2.9} expr={a > M.mal - 0.2 ? "surpresa" : "fala"} vira={0.5} olho={[20, -8]} incl={4 * s_(a * 3)} maoE={[-60, -110]} maoD={a > M.mal - 0.2 ? [38, -226] : [116, -190]} /></g>
</V>; };
// ---------------------------------------------------------------- P11 — ninguém responde: a ovelha com o microfone
const Micro: React.FC = () => <g><path d="M-16 0 L-11 170 L11 170 L16 0 Z" fill="#4a4458" {...J27} strokeWidth={6} /><circle cy={-36} r={50} fill="#b9c2cc" {...J27} strokeWidth={7} /><path d="M-34 -52 L34 -52 M-44 -32 L44 -32 M-34 -12 L34 -12" stroke="#7d8894" strokeWidth={5} /></g>;
const cena11 = (a: number) => <V>
  <Sala33 janela={960} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)"><Bia id="c11b" a={a} x={420} y={1440} s={2.9} expr="calmo" vira={-0.6} olho={[-24, -12]} incl={-3} maoE={[-46, -100]} maoD={[40, -100]} />
    <Rafa id="c11r" a={a + 1} x={1510} y={1440} s={2.9} expr="calmo" vira={0.6} olho={[24, -14]} incl={3} maoE={[-40, -100]} maoD={[46, -100]} />
    <Ov id="c11o" a={a} k={1} x={960} y={1310} s={2.5} expr="surpresa" vira={0.55 * s_(a * 2.6)} maoE={[-108, -170]} maoD={[108, -170]} />
    <g transform="translate(690 858) rotate(-34)"><Micro /></g><g transform="translate(1230 858) rotate(34)"><Micro /></g>
    {[[420, 210], [1510, 210]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${salta(a, C.p11 + 0.15 + i * 0.2, 0.25, 1.4)})`}><path d="M-150 -78 Q-150 -100 -120 -100 L120 -104 Q152 -104 152 -74 L150 60 Q150 86 122 86 L40 86 L0 130 L-14 88 L-122 88 Q-150 88 -150 60 Z" fill="#fffdf6" {...J27} strokeWidth={7} />{[-70, 0, 70].map((d, n) => <circle key={n} cx={d} cy={-8 + 9 * s_(a * 7 - n)} r={17} fill={L} />)}</g>)}</g>
</V>;

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1200, 560), tremor: (a) => tremor(a, [C.p2 + 0.22], 9, 0.25), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1160, 560), cena: ordem(false) },
  { de: C.p5, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: ordem(true) },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1060, 500), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: cena8 },
  { de: C.p9, cam: push(1.04, 1.0, 960, 560, 960, 540), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.faz, txt: "POR QUE ELE *PERGUNTA?*", ate: C.p3 - 0.08 }, { t: M.ordem - 0.4, txt: "SÓ DÁ *ORDEM?*", ate: C.p5 - 0.1 },
  { t: M.obvia - 0.1, txt: "PARECE ATÉ *MALDADE*", ate: C.p11 - 0.1 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.4 }, { t: M.tudo, sfx: "luz", forca: 0.3 }, { t: C.p2 + 0.22, sfx: "baque", forca: 0.45 }, ...[0, 1, 2].map((i) => ({ t: C.p2 + 0.55 + i * 0.22, sfx: "pop", forca: 0.28 })), { t: C.p3 + 0.04, sfx: "carimbo", forca: 0.4 },
  ...[0, 1, 2].map((i) => ({ t: C.p4 + 0.52 + i * 0.42, sfx: "boing", forca: 0.3 })), { t: ESQ, sfx: "pop", forca: 0.55 }, { t: C.p6, sfx: "pagina", forca: 0.45 }, { t: M.prim, sfx: "marca_texto", forca: 0.4 }, { t: M.perg2 - 0.1, sfx: "pop", forca: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ t: C.p8 + 0.1 + i * 0.16, sfx: "pagina", forca: 0.3 })), { t: M.abriu - 0.05, sfx: "whoosh", forca: 0.55 }, { t: C.p10 + 0.1, sfx: "pop", forca: 0.4 }, { t: C.p11 + 0.2, sfx: "pop", forca: 0.3 },
];
void Tronco37;
