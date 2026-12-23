// Ep. 36 — PARTE 1: gancho (H1–H4). Quadro 0: o navio de Paulo FURA o contrato "VIDA SEM PROBLEMA" e vem pra cima da câmera, com a ovelhinha na proa.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Ampulheta6 } from "../30-por-que-deus-nao-acaba-com-o-diabo/elenco6";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Bolha36, Carimbo34, Contrato36, Folha26, FundoRaios, J27, Lupa26, MarBravo36, MARUJO36, Navio36, OndaFrente36, PAULO34, Placa, Proa36, Rafa, Sala33 } from "./kit36";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  prom: w("H1", "prometeu"), prob: w("H1", "problema?"), nao: w("H1", "Não."), ta: w("H1", "Tá"), joao: w("H1", "João"), tres: w("H1", "três."),
  orar: w("H2", "orar"), dir: w("H2", "direitinho,"), nada: w("H2", "nada"), ruim: w("H2", "ruim"), esq: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), nunca: w("H3", "nunca"), prim: w("H3", "primeira"), afun: w("H3", "afundou"), com: w("H3", "com"), dentro: w("H3", "dentro."),
  quarta: w("H4", "quarta"), voce: w("H4", "você"), cans: w("H4", "cansado"), esp: w("H4", "esperar."),
};
const HIT = D(M.nao + 0.06), ESQ = D(M.esq + 0.12);
const C = { p2: D(M.nao - 0.1), p3: D(M.ta - 0.06), p4: D(T.H2 - 0.06), p5: D(M.nada - 0.1), p6: D(M.esq - 0.08), p7: D(T.H3 - 0.06), p8: D(M.prim - 0.14), p9: D(M.com - 0.08), p10: D(T.H4 - 0.06), p11: D(M.voce - 0.1) };
const Respingo: React.FC<{ a: number; x: number; y: number; n?: number }> = ({ a, x, y, n = 9 }) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => { const p = (a * 1.5 + i / n) % 1, g = -Math.PI * (0.12 + 0.76 * (i / (n - 1))); return <circle key={i} cx={Math.cos(g) * 420 * p} cy={s_(g) * 300 * p + 260 * p * p} r={15 * (1 - p * 0.7)} fill="#eaf6f8" {...J27} strokeWidth={3} />; })}</g>;

// ---------------------------------------------------------------- P1 — QUADRO 0: a proa fura o contrato
export const cena1 = (a: number) => { const b = 10 * s_(a * 3.4), z = 1 + 0.05 * k01(a, 0, C.p2); return <V>
  <MarBravo36 a={a} y={760} amp={60} />
  <g filter="url(#t2)">
    <g transform="translate(960 540)"><path d="M-900 -500 L896 -508 L908 470 L-894 482 Z" fill="#fffaf0" {...J27} strokeWidth={11} /><path d="M-864 -468 L860 -474 L870 438 L-858 448 Z" fill="none" stroke="#d9a441" strokeWidth={8} />
      <path d="M-560 -120 L-420 -196 L-330 -150 L-180 -232 L-40 -176 L110 -240 L240 -172 L400 -210 L500 -110 L640 -80 L590 60 L690 170 L600 300 L640 640 L-640 640 L-600 330 L-700 210 L-590 90 L-660 -40 Z" fill="#74b1c9" {...J27} strokeWidth={9} />
      {[[-560, -120, -40], [-330, -150, 20], [-40, -176, 0], [240, -172, -14], [500, -110, 40], [590, 60, 80], [-590, 90, -80]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r + 4 * s_(a * 9 + i)})`} d="M-46 14 L4 -70 L52 10 Z" fill="#f3e6c8" {...J27} strokeWidth={5} />)}</g>
    <g transform={`translate(960 ${775 + b}) rotate(${2.2 * s_(a * 2.6)}) scale(${z})`}>
      <Ps id="c1m" a={a} k={1} x={345} y={280} s={1.72} {...MARUJO36[0]} expr="espanto" vira={-0.2} maoE={[-70, -236]} maoD={[70, -236]} />
      <Ps id="c1p" a={a} k={2} x={60} y={345} s={2.05} {...PAULO34} expr="espanto" vira={-0.1} maoE={[-86, -128]} maoD={[86, -128]} />
      <Ov id="c1o" a={a} k={1} x={-265} y={262} s={2.2} expr="surpresa" vira={0.1} incl={3 * s_(a * 6)} maoE={[-84, -196]} maoD={[84, -196]} />
      <Proa36 s={1.25} /></g>
    <Respingo a={a} x={960} y={1010} />
  </g>
  <OndaFrente36 a={a * 1.2} y={1040} amp={52} />
  <Placa x={960} y={150} w={1560} rot={-1.4} linhas={[["VIDA SEM *PROBLEMA?*", 196]]} s={0.99 + 0.04 * pulso(a, [M.prom, M.prob], 6)} />
</V>; };
// ---------------------------------------------------------------- P2 — NÃO: a linha da assinatura está em branco
const cena2 = (a: number) => <V>
  <FundoRaios a={a} cx={1100} cy={560} />
  <g filter="url(#t2)"><g transform="translate(1160 600) rotate(2)"><Contrato36 s={1.42} ass="" /></g>
    <Ov id="c2o" a={a} k={1} x={350} y={1310} s={2.8} expr="firme" vira={0.5} olho={[20, 2]} ss={amassa(a, [HIT], 0.08, 0.3)} maoE={[-60, -106]} maoD={[118, -150]} /><g transform="translate(740 880)"><Lupa26 s={0.95} rot={8} /></g></g>
  {a >= HIT && <Impacto a={a} de={HIT} x={1160} y={420} r={430} n={14} />}
  <Placa x={1160} y={420} w={860} rot={-6} linhas={[["*NÃO!*", 330]]} s={salta(a, HIT - 0.08, 0.18)} />
</V>;
// ---------------------------------------------------------------- P3 — João 16:33
const cena3 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m = suave(a, M.joao + 0.2, M.tres - 0.3); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, ent)})`}><Folha26 titulo="JOÃO 16:33" linhas={[{ txt: "VOCÊS VÃO TER", tam: 112 }, { txt: "*PROBLEMAS*", tam: 156, m }, { txt: "MAS EU VENCI O MUNDO", tam: 92 }]} h={860} w={1100} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={320} y={1240} s={2.9} expr={a > M.tres - 0.4 ? "feliz" : "surpresa"} vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — orando direitinho
const cena4 = (a: number) => { const n = Math.min(3, Math.floor(Math.max(0, a - C.p4 - 0.5) / 0.65)); return <V>
  <Sala33 janela={420} /><ellipse cx={1010} cy={560} rx={620} ry={560} fill="#fff3bf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="c4r" a={a} x={1010} y={1440} s={3.2} expr="olhos-fechados" incl={4 + 2 * s_(a * 2)} maoE={[-14, -150]} maoD={[14, -150]} />
    <Ov id="c4o" a={a} k={2} x={380} y={1300} s={2.6} expr="reza" vira={0.4} incl={4 * s_(a * 2)} />
    <g transform="translate(1610 500) rotate(3)"><path d="M-210 -240 L206 -246 L212 244 L-206 250 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-150} fontFamily={FONTE.titulo} fontSize={84} fill={L} textAnchor="middle">OREI</text>{["SEG", "TER", "QUA"].map((t, i) => <g key={t} transform={`translate(-150 ${-60 + i * 106})`}><rect x={-34} y={-34} width={68} height={68} rx={8} fill="#fffaf0" {...J27} strokeWidth={6} />{n > i && <path d="M-22 0 L-4 20 L30 -30" stroke="#4d8f5b" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}<text x={70} y={26} fontFamily={FONTE.titulo} fontSize={72} fill={L}>{t}</text></g>)}</g></g>
</V>; };
// ---------------------------------------------------------------- P5/P6 — a bolha do "nada de ruim"... e o alfinete
const COISA: [React.ReactNode, number, number][] = [
  [<g key={0}><path d="M-90 -110 L88 -116 L92 104 L64 90 L38 108 L10 92 L-18 110 L-46 92 L-86 108 Z" fill="#fffdf6" {...J27} /><text y={-24} fontFamily={FONTE.titulo} fontSize={56} fill="#c8392b" textAnchor="middle">CONTA</text><path d="M-50 20 L50 16 M-50 54 L30 50" stroke="#a08f78" strokeWidth={9} strokeLinecap="round" /></g>, -1, -190],
  [<g key={1}><path d="M-120 34 Q-160 -10 -104 -32 Q-92 -90 -34 -70 Q10 -110 56 -70 Q112 -70 112 -20 Q150 14 104 40 Z" fill="#b9c2cc" {...J27} /><path d="M-10 44 L-34 92 L-8 88 L-24 134 L34 72 L8 74 L24 42 Z" fill="#f2c94c" {...J27} /></g>, 1, -240],
  [<g key={2}><circle r={74} fill="#fbf2de" {...J27} strokeWidth={7} /><path d="M-30 -22 l18 18 M-12 -22 l-18 18 M14 -22 l18 18 M32 -22 l-18 18" stroke={L} strokeWidth={8} strokeLinecap="round" /><path d="M-30 36 Q0 8 30 36" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M8 -74 Q30 -112 62 -92" stroke={L} strokeWidth={8} fill="none" /></g>, 1, 110],
];
const bolha = (estoura: boolean) => (a: number) => { const e = estoura ? k01(a, ESQ, ESQ + 0.3) : 0, i0 = C.p5; return <V>
  <Sala33 janela={null} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)"><Rafa id={estoura ? "c6r" : "c5r"} a={a} x={1060} y={1380} s={2.55} expr={estoura ? (a > ESQ ? "espanto" : "sorri") : "sorri"} vira={0} maoE={estoura && a > ESQ ? [-92, -200] : [-40, -120]} maoD={estoura && a > ESQ ? [92, -200] : [40, -120]} />
    {!estoura && COISA.map(([n, l, y], i) => { const t = i0 + 0.12 + i * 0.5, k = k01(a, t, t + 0.34), v = k01(a, t + 0.34, t + 1.0); return k <= 0 ? null : <g key={i} transform={`translate(${1060 + l * (lerp(1150, 540, k) + 330 * v)} ${540 + y - 120 * s_(v * Math.PI) + 260 * v * v}) rotate(${l * 60 * v})`}>{n}</g>; })}
    <g transform="translate(1060 610)"><Bolha36 r={455} estoura={e} a={a} /></g>
    <Ov id={estoura ? "c6o" : "c5o"} a={a} k={1} x={estoura ? 400 : 330} y={1300} s={2.6} expr={estoura ? "firme" : "surpresa"} vira={0.6} olho={[20, -6]} maoE={[-50, -100]} maoD={[estoura ? lerp(92, 124, k01(a, ESQ - 0.16, ESQ)) : 80, -164]} />
    {estoura && <g transform={`translate(${lerp(640, 724, k01(a, ESQ - 0.16, ESQ))} 872) rotate(-10)`}><path d="M0 0 L-116 0" stroke="#8fa0ab" strokeWidth={9} strokeLinecap="round" transform="translate(116 0)" /><circle r={24} fill="#c8392b" {...J27} /></g>}</g>
  {estoura && a >= ESQ && <Impacto a={a} de={ESQ} x={1060} y={180} r={460} n={14} />}
  {estoura && <Placa x={1060} y={176} w={1040} rot={-2} linhas={[["*ESQUECE!*", 206]]} s={salta(a, ESQ - 0.02, 0.2)} />}
</V>; };
// ---------------------------------------------------------------- P7 — a lista desenrola
const cena7 = (a: number) => { const h = lerp(120, 880, Easing.out(Easing.cubic)(k01(a, C.p7, C.p7 + 0.55))); return <V>
  <FundoRaios a={a} cx={1180} cy={520} />
  <g filter="url(#t2)"><g transform="translate(1180 80)"><path d={`M-470 0 L470 0 L478 ${h} L-478 ${h} Z`} fill="#fffaf0" {...J27} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => { const y = 170 + i * 190, on = h > y + 40; return on ? <g key={i} transform={`translate(-360 ${y})`}><circle r={62} fill={["#bfe0ec", "#d8ecc4", "#fbe0a8", "#f6c9bb"][i]} {...J27} strokeWidth={7} /><text y={28} fontFamily={FONTE.titulo} fontSize={84} fill={L} textAnchor="middle">{i + 1}</text><path d={`M110 -14 L${640 - (i % 2) * 90} -18 M110 30 L${480 + (i % 2) * 70} 26`} stroke="#d8c9a6" strokeWidth={24} strokeLinecap="round" /></g> : null; })}
      {[0, h].map((y, i) => <g key={i} transform={`translate(0 ${y})`}><rect x={-520} y={-30} width={1040} height={60} rx={30} fill="#e9d3a0" {...J27} strokeWidth={7} /><circle cx={-540} r={24} fill="#a86b3c" {...J27} /><circle cx={540} r={24} fill="#a86b3c" {...J27} /></g>)}</g>
    {[0, 1, 2, 3].map((n) => <g key={n} transform={`translate(1390 ${250 + n * 190})`}><Carimbo34 k={k01(a, M.nunca - 0.06 + n * 0.11, M.nunca + 0.06 + n * 0.11)} txt="NUNCA" s={0.92} rot={n % 2 ? 5 : -6} /></g>)}
    <Ov id="c7o" a={a} k={1} x={340} y={1290} s={2.7} expr={a > M.nunca ? "ri" : "surpresa"} vira={0.5} olho={[20, -10]} pulo={12 * abs(s_(a * 7))} maoE={[-60, -110]} maoD={[112, -190]} /></g>
</V>; };
// ---------------------------------------------------------------- P8 — o navio quebra
const cena8 = (a: number) => { const q = Easing.out(Easing.cubic)(k01(a, M.afun + 0.05, M.afun + 0.75)); return <V>
  <MarBravo36 a={a} y={720} amp={64} />
  <g filter="url(#t2)"><g transform={`translate(960 ${810 + 14 * s_(a * 3)}) rotate(${3 * s_(a * 2.4)}) scale(1.02)`}><Navio36 parte="fundo" a={a} quebra={q} />
      <Ov id="c8o" a={a} k={1} x={-330 - 90 * q} y={-78 + 30 * q} s={1.15} rot={-10 * q} expr="medo" vira={0.3} maoE={[-84, -200]} maoD={[84, -200]} />
      <Ps id="c8m" a={a} k={1} x={360 + 90 * q} y={-84 + 30 * q} s={1.05} rot={10 * q} {...MARUJO36[2]} expr="espanto" vira={-0.3} maoE={[-84, -230]} maoD={[84, -230]} /><Navio36 parte="frente" a={a} quebra={q} /></g></g>
  <OndaFrente36 a={a} y={930} amp={64} />
</V>; };
// ---------------------------------------------------------------- P9 — com um homem de Deus dentro
const cena9 = (a: number) => <V>
  <MarBravo36 a={a} y={640} amp={56} />
  <g filter="url(#t2)"><g transform={`translate(0 ${10 * s_(a * 3)}) rotate(${1.6 * s_(a * 2.4)} 960 900)`}><path d="M-200 760 L2200 700 L2200 960 L-200 960 Z" fill="#7d5636" {...J27} strokeWidth={7} />
      <Ps id="c9p" a={a} k={2} x={1140} y={1430} s={3.0} {...PAULO34} expr="calmo" vira={-0.1} maoE={[-20, -150]} maoD={[20, -150]} /><Ov id="c9o" a={a} k={1} x={520} y={1330} s={2.5} expr="medo" vira={0.6} olho={[22, -8]} maoE={[-50, -120]} maoD={[62, -124]} />
      <path d="M-200 980 Q900 1030 2200 960 L2200 1500 L-200 1500 Z" fill="#b98154" {...J27} strokeWidth={8} /></g></g>
</V>;
// ---------------------------------------------------------------- P10 — a quarta
const cena10 = (a: number) => { const e = salta(a, C.p10 + 0.02, 0.3, 1.3); return <V>
  <FundoRaios a={a} cx={1180} cy={540} /><ellipse cx={1180} cy={540} rx={620} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1200 530) rotate(${4 + 3 * s_(a * 3)}) scale(${1.15 * e})`}><path d="M-290 -330 L286 -336 L294 330 L-286 336 Z" fill="#f6c9bb" {...J27} strokeWidth={10} /><text y={140} fontFamily={FONTE.titulo} fontSize={440} fill="#c8392b" stroke="#fffaf0" strokeWidth={18} paintOrder="stroke" textAnchor="middle">4</text></g>
    <Ov id="c10o" a={a} k={1} x={440} y={1310} s={2.9} expr="fala" vira={0.5} olho={[20, -8]} incl={4 * s_(a * 3)} maoE={[-60, -110]} maoD={[116, -190]} /></g>
</V>; };
// ---------------------------------------------------------------- P11 — cansada de esperar, do lado da ampulheta
const cena11 = (a: number) => <V>
  <Sala33 janela={1610} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)"><g transform="translate(1330 640) scale(1.55)"><Ampulheta6 a={a} k={0.35 + 0.1 * k01(a, C.p11, T.I1)} /></g>
    <Bia id="c11b" a={a} x={800} y={1430} s={3.0} expr="triste" vira={0.4} olho={[16, 6]} incl={7 + 1.5 * s_(a * 1.8)} maoE={[-46, -90]} maoD={[50, -232]} />
    <Ov id="c11o" a={a} k={2} x={290} y={1300} s={2.45} expr="triste" vira={0.6} olho={[18, -4]} incl={5} maoE={[-46, -100]} maoD={[56, -190]} /></g>
</V>;

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [HIT + 0.02], 12, 0.3), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.04, 960, 540, 1060, 600), cena: bolha(false) },
  { de: C.p6, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: bolha(true) },
  { de: C.p7, cam: push(1.0, 1.03), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 960, 640), tremor: (a) => tremor(a, [M.afun + 0.1], 9, 0.35), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1080, 480), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.nada, txt: "NADA DE *RUIM?*", ate: C.p6 - 0.1 }, { t: M.com + 0.2, txt: "UM *HOMEM DE DEUS*", ate: C.p10 - 0.1 }, { t: M.cans - 0.1, txt: "CANSOU DE *ESPERAR?*", ate: T.I1 - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "papel_arranca", forca: 0.5 }, { t: 0.1, sfx: "whoosh", forca: 0.4 }, { t: HIT, sfx: "baque", forca: 0.55 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.joao + 0.2, sfx: "marca_texto", forca: 0.4 },
  ...[0, 1, 2].map((i) => ({ t: C.p5 + 0.46 + i * 0.5, sfx: "boing", forca: 0.32 })), { t: ESQ, sfx: "pop", forca: 0.55 }, { t: C.p7, sfx: "pagina", forca: 0.4 }, ...[0, 1, 2, 3].map((n) => ({ t: M.nunca + n * 0.11, sfx: "carimbo", forca: 0.4 })),
  { t: M.afun + 0.08, sfx: "baque", forca: 0.5 }, { t: C.p10 + 0.1, sfx: "pop", forca: 0.4 },
];
