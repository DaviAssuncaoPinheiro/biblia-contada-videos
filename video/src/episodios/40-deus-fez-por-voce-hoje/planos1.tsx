// Ep. 40 — PARTE 1: gancho (H1–H4). Quadro 0: a Bia no celular, e Jesus segurando uma pedra gigante em cima dela. E VOCÊ NEM VIU.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Cama40, Campo27, Cesto40, Folha26, FundoRaios, J27, JESUS2, Monte40, Notas40, Pedrao40, Placa, Rua38, Sala33, Sopro40 } from "./kit40";

const s_ = Math.sin, abs = Math.abs;
const M = {
  viu: w("H1", "nem"), esc: w("H1", "Tá"), atos: w("H1", "Atos"),
  seu: w("H2", "seu"), cel: w("H2", "celular."), esq: w("H2", "Esquece."), com: w("H2", "Começou", 2),
  ele: w("H3", "ele"), terc: w("H3", "terceira"), costas: w("H3", "costas."),
  quarta: w("H4", "quarta"), bib: w("H4", "Bíblia,"), quase: w("H4", "quase"), contou: w("H4", "contou."),
};
const ESQ = D(M.esq + 0.08);
const C = { p2: D(M.viu - 0.5), p3: D(M.esc - 0.1), p4: D(T.H2 - 0.06), p5: D(M.esq - 0.08), p5b: D(M.com - 0.1), p6: D(T.H3 - 0.06), p7: D(M.terc - 0.2), p8: D(T.H4 - 0.06), p9: D(M.quase - 0.14) };
/** celular na mão de quem segura (origem = mão) */
export const Fone40: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = -6 }) => <g transform={`rotate(${rot}) scale(${s})`}><rect x={-38} y={-92} width={76} height={136} rx={14} fill="#2f2a3a" {...J27} strokeWidth={4} /><path d="M-10 -78 l20 0" stroke="#6b6478" strokeWidth={5} strokeLinecap="round" /></g>;

/** Bia olhando o celular (o celular fica na FRENTE da roupa); use no lugar de <Bia> */
export const BiaFone40: React.FC<React.ComponentProps<typeof Bia>> = (p) => <g><Bia {...p} maoE={[-44, -112]} maoD={[46, -112]} /><g transform={`translate(${p.x} ${p.y}) rotate(${p.incl ?? 0}) scale(${p.s})`}><path d="M62 -206 Q104 -150 30 -152 L22 -178 Q60 -178 40 -214 Z" fill="none" /><g transform="translate(6 -168)"><Fone40 s={0.62} /></g>{[[-22, -166], [32, -152]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={15} ry={13} fill="#eebd98" {...J27} strokeWidth={4.5} />)}</g></g>;

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number) => { const t = 5 * s_(a * 9), d = 8 * s_(a * 3); return <V>
  <Rua38 a={a} /><ellipse cx={960} cy={560} rx={760} ry={560} fill="#fff6cf" opacity={0.55} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="c1j" a={a + 0.8} k={2} x={1190} y={1570 + d * 0.4} s={2.45} {...JESUS2} expr="calmo" vira={-0.15} maoE={[-118, -396]} maoD={[118, -396]} />
    <g transform={`translate(${1050 + t} ${302 + d})`}><Pedrao40 s={1.22} rot={2 * s_(a * 3)} /></g>
    <BiaFone40 id="c1b" a={a + 0.8} x={760} y={1620} s={2.72} expr="calmo" vira={0.05} incl={2} olho={[2, 16]} />
    <Ov id="c1o" a={a} k={1} x={270} y={1310} s={2.1} expr="surpresa" vira={0.35} olho={[16, -24]} maoE={[-104, -200]} maoD={[104, -200]} />
  </g>
  <Placa x={990} y={215} w={1300} rot={-1.3} linhas={[["E VOCÊ *NEM VIU*", 172]]} />
</V>; };
// ---------------------------------------------------------------- P2 — de perto: ela no celular, a ovelha apontando pra cima
const cena2 = (a: number) => { const q = suave(a, M.viu + 0.1, M.viu + 0.8); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)"><Ps id="c2j" a={a} k={2} x={1420} y={1300} s={2.35} {...JESUS2} expr={q > 0.5 ? "sorri" : "calmo"} vira={0.3} maoE={[lerp(-112, -40, q), lerp(-396, -290, q)]} maoD={[lerp(112, 130, q), lerp(-396, -230, q)]} /><g transform={`translate(${lerp(1420, 1830, q)} ${lerp(150, 700, q * q)})`}><Pedrao40 s={0.95} rot={50 * q} /></g>
    <BiaFone40 id="c2b" a={a} x={830} y={1590} s={3.35} expr="calmo" vira={-0.05} olho={[2, 16]} incl={3 * s_(a * 5)} />
    <Ov id="c2o" a={a} k={1} x={270} y={1320} s={2.3} expr="fala" vira={0.5} olho={[20, -14]} pulo={16 * abs(s_(a * 9))} maoE={[-46, -110]} maoD={[118, -220]} /></g>
</V>; };
// ---------------------------------------------------------------- P3 — Atos 17:25
const cena3 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.05, C.p3 + 0.35)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, e)})`}><Folha26 titulo="ATOS 17:25" linhas={[{ txt: "ELE MESMO DÁ", tam: 122 }, { txt: "A TODOS A VIDA", tam: 122 }, { txt: "*E O FÔLEGO*", tam: 156, m: suave(a, M.atos - 0.1, M.atos + 0.6) }]} h={860} w={1140} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={310} y={1240} s={2.85} expr="fala" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4/P5 — acordou e pegou o celular
const quarto = (esq: boolean) => (a: number) => { const v = esq ? k01(a, ESQ, ESQ + 0.5) : 0, p = suave(a, M.cel - 0.55, M.cel - 0.15); return <V>
  <Sala33 janela={300} />{esq && <ellipse cx={1080} cy={500} rx={760} ry={600} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />}
  <g filter="url(#t2)"><g transform="translate(1090 760) scale(1.28)"><Cama40 parte="fundo" /><Bia id={esq ? "c5b" : "c4b"} a={a} x={0} y={440} s={2.4} expr={esq ? "espanto" : p > 0.3 ? "calmo" : "olhos-fechados"} vira={esq ? 0 : 0.35 * p} olho={esq ? [0, -6] : [20 * p, 4]} maoE={[-46, -110]} maoD={esq ? [100, -220] : [lerp(60, 96, p), lerp(-90, -226, p)]} objD={esq ? undefined : <Fone40 s={0.62} />} /><Cama40 parte="frente" /></g>
    {esq && <g transform={`translate(${1240 + 620 * v} ${480 - 500 * v + 420 * v * v}) rotate(${400 * v})`}><Fone40 s={2.6} /></g>}
    <Ov id={esq ? "c5o" : "c4o"} a={a} k={1} x={290} y={1330} s={2.3} expr={esq ? "ri" : "firme"} vira={0.5} olho={[20, -10]} pulo={esq ? 26 * abs(s_(a * 8)) : 0} ss={esq ? amassa(a, [ESQ], 0.07, 0.3) : undefined} maoE={esq ? [-110, -210] : [-46, -110]} maoD={esq ? [110, -210] : [108, -170]} /></g>
  {esq && a >= ESQ && <Impacto a={a} de={ESQ} x={1090} y={430} r={480} n={14} />}
  {esq && <Placa x={960} y={190} w={1060} rot={-2} linhas={[["*ESQUECE!*", 210]]} s={salta(a, ESQ - 0.04, 0.2)} />}
</V>; };
// ---------------------------------------------------------------- P5b — começou bem antes: Jesus do lado da cama, ela dormindo de manhã
const cena5b = (a: number) => <V>
  <Sala33 janela={1580} cor={["#fbe9c4", "#f4dcaa"]} /><ellipse cx={560} cy={500} rx={700} ry={620} fill="#fff3bf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform="translate(1180 800) scale(1.12)"><Cama40 parte="fundo" /><Bia id="c5c" a={a} x={0} y={440} s={2.4} expr="olhos-fechados" incl={-7} maoE={[-40, -100]} maoD={[40, -100]} /><Cama40 parte="frente" /></g>
    <Ps id="c5j" a={a} k={2} x={490} y={1510} s={3.05} {...JESUS2} expr="sorri" vira={0.4} olho={[18, 4]} maoE={[-46, -110]} maoD={[118, -160]} />
    <Ov id="c5d" a={a} k={1} x={1720} y={1310} s={1.85} expr="doce" vira={-0.5} olho={[-20, -8]} maoE={[-50, -150]} maoD={[30, -176]} /></g>
</V>;
// ---------------------------------------------------------------- P6 — os quatro presentes
const X4 = [260, 726, 1194, 1660];
const cena6 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={480} /><ellipse cx={960} cy={520} rx={900} ry={520} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">{X4.map((X, i) => { const e = Math.min(1.1, salta(a, C.p6 + 0.02 + i * 0.2, 0.28, 1.2)); return <g key={i} transform={`translate(${X} 430) rotate(${[-3, 2, -2, 3][i]}) scale(${e || 0.001})`}><path d="M-205 -300 L202 -304 L208 296 L-200 302 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><rect x={-172} y={-268} width={344} height={420} rx={14} fill={["#cfe6ee", "#fbe0a8", "#cfe3b4", "#f3cfc0"][i]} {...J27} strokeWidth={5} />
      <clipPath id={`c6k${i}`}><rect x={-170} y={-266} width={340} height={416} rx={12} /></clipPath><g clipPath={`url(#c6k${i})`}>{i === 0 ? <g transform="translate(150 -30)"><Sopro40 a={a} k={1} s={0.62} /></g> : i === 1 ? <g transform="translate(0 90)"><Cesto40 s={1.05} /></g> : i === 2 ? <g transform="translate(-330 -260) scale(0.34 0.42)"><Monte40 a={a} /></g> : <g transform="translate(0 170)"><Notas40 a={a + 2} n={7} s={0.9} larg={110} /></g>}</g>
      <text y={264} fontFamily={FONTE.titulo} fontSize={118} fill={i === 3 ? "#c8392b" : "#3b2416"} textAnchor="middle">{i + 1}</text></g>; })}
    <Ov id="c6o" a={a} k={1} x={960} y={1290} s={1.75} expr="feliz" vira={0.4 * s_(a * 3)} maoE={[-104, -200]} maoD={[104, -200]} /></g>
</V>;
// ---------------------------------------------------------------- P7 — a terceira, pelas costas: Jesus segurando a pilha de problemas
const CX: [number, number, number, string, string][] = [[1590, 850, 5, "SUSTO", "#d98a5f"], [1620, 590, -4, "PERIGO", "#c9764a"], [1540, 330, -12, "PROBLEMA", "#e0a45f"]];
const cena7 = (a: number) => { const b = 5 * s_(a * 10); return <V>
  <Campo27 id="c7" />
  <g filter="url(#t2)">{CX.map(([x, y, r, t, c], i) => <g key={t} transform={`translate(${x + b * (i + 1) * 0.6} ${y}) rotate(${r + b * 0.25})`}><path d="M-250 -122 L250 -126 L254 122 L-246 126 Z" fill={c} {...J27} strokeWidth={8} /><path d="M-250 -122 L250 -126 M-30 -124 L-28 -40 L30 -41 L30 -125" fill="none" {...J27} strokeWidth={5} opacity={0.5} /><text y={70} fontFamily={FONTE.titulo} fontSize={98} fill="#fffaf0" stroke="#3b2416" strokeWidth={5} paintOrder="stroke" textAnchor="middle">{t}</text></g>)}
    <Ps id="c7j" a={a} k={2} x={1120} y={1330} s={2.75} {...JESUS2} expr="calmo" vira={0.6} olho={[22, -8]} incl={5} maoE={[60, -250]} maoD={[122, -200]} />
    <BiaFone40 id="c7b" a={a} x={560} y={1590} s={3.2} expr="calmo" vira={-0.1} olho={[-2, 16]} />
    <Ov id="c7o" a={a} k={1} x={180} y={1310} s={1.65} expr="surpresa" vira={0.5} olho={[22, -14]} maoE={[-46, -120]} maoD={[112, -200]} /></g>
</V>; };
// ---------------------------------------------------------------- P8 — a quarta tá na Bíblia
const BibliaAberta: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-440 20 Q-230 -70 0 0 Q230 -70 440 20 L452 330 Q230 250 0 320 Q-230 250 -452 330 Z" fill="#7a4526" {...J27} strokeWidth={8} /><path d="M-410 0 Q-220 -92 0 -20 Q220 -92 410 0 L420 290 Q220 212 0 286 Q-220 212 -420 290 Z" fill="#fffaf0" {...J27} strokeWidth={6} /><path d="M0 -20 L0 286" {...J27} strokeWidth={5} />{[60, 110, 160, 210].map((y, i) => <path key={y} d={`M-350 ${y - 20} Q-200 ${y - 74} -50 ${y - 20} M50 ${y - 20} Q200 ${y - 74} ${350 - i * 30} ${y - 24}`} stroke="#3b2416" strokeWidth={8} opacity={0.22} fill="none" strokeLinecap="round" />)}</g>;
const cena8 = (a: number) => { const e = salta(a, C.p8 + 0.04, 0.3, 1.2); return <V>
  <FundoRaios a={a} cx={1160} cy={600} /><ellipse cx={1160} cy={560} rx={760} ry={560} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g transform="translate(1160 720)"><Notas40 a={a + 1} n={6} s={1.25} larg={560} /></g>
  <g filter="url(#t2)"><g transform={`translate(1160 700) scale(${e || 0.001})`}><BibliaAberta s={1.25} /></g>
    <Ov id="c8o" a={a} k={2} x={390} y={1310} s={2.75} expr="surpresa" vira={0.5} olho={[20, -2]} maoE={[-50, -110]} maoD={[116, -196]} /></g>
  <g transform={`translate(1730 220) scale(${salta(a, M.quarta - 0.1, 0.24, 1.4) || 0.001})`}><circle r={116} fill="#c8392b" {...J27} strokeWidth={8} /><text y={62} fontFamily={FONTE.titulo} fontSize={176} fill="#fffaf0" textAnchor="middle">4</text></g>
</V>; };
const cena9 = (a: number) => <V>
  <Campo27 id="c9" /><ellipse cx={960} cy={500} rx={760} ry={580} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g transform="translate(1500 860)"><Notas40 a={a + 2} n={5} s={1.2} larg={480} /></g>
  <g filter="url(#t2)"><Ov id="c9o" a={a} k={2} x={870} y={1500} s={3.9} expr={a > M.contou - 0.1 ? "surpresa" : "fala"} vira={0.12} olho={[0, 0]} incl={-4} maoE={[-70, -186]} maoD={[70, -110]} /></g>
</V>;

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.06, 960, 540, 950, 600), tremor: (a) => tremor(a, [0.05], 6, 0.4), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 860, 560), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 1100, 520), cena: quarto(false) },
  { de: C.p5, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: quarto(true) },
  { de: C.p5b, cam: push(1.0, 1.04), cena: cena5b },
  { de: C.p6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1160, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.08, 960, 540, 890, 600), cena: cena9 },
];
export const APOIO_1: Ap[] = [{ t: M.seu - 0.05, txt: "O SEU DIA *COMEÇOU* AQUI?", ate: C.p5 - 0.05 }, { t: M.costas - 0.5, txt: "PELAS SUAS *COSTAS*", ate: C.p8 - 0.03 }];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "tum", forca: 0.4 }, { t: C.p2, sfx: "whoosh", forca: 0.3 }, { t: M.viu + 0.85, sfx: "baque", forca: 0.3 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.atos - 0.05, sfx: "marca_texto", forca: 0.4 },
  { t: M.cel - 0.2, sfx: "pop", forca: 0.3 }, { t: ESQ, sfx: "pop", forca: 0.55 }, { t: C.p5b, sfx: "coral_brilho", forca: 0.35 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p6 + 0.08 + i * 0.2, sfx: "pop", forca: 0.26 })),
  { t: C.p7 + 0.05, sfx: "whoosh", forca: 0.4 }, { t: C.p8 + 0.05, sfx: "pagina", forca: 0.4 }, { t: M.quarta - 0.08, sfx: "pop", forca: 0.4 }, { t: C.p9, sfx: "coral_brilho", forca: 0.3 },
];
