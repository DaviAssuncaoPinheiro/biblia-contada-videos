// Ep. 34 — PARTE 1: gancho (H1–H4). Quadro 0: na porta do céu, a ovelhinha espreme casa, carro e dinheiro numa mala que não fecha.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Cadeado33, Carimbo34, Carro34, Casa34, Ceu32, ChaoNuvem, Coracao32, CopoAgua34, Dinheiro34, Esteira34, Folha26, FundoRaios, J27, JESUS2, Mala34, Nair, Placa, PortaCeu, Rafa, RaioX34, Sala33, Tio, Tunica34, Ze } from "./kit34";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  nada: w("H1", "nada"), ceu: w("H1", "céu"), leva: w("H1", "Leva"), ta: w("H1", "Tá"), apo: w("H1", "Apocalipse"), treze: w("H1", "treze"),
  imag: w("H2", "imagina"), mao: w("H2", "mão"), esq: w("H2", "Esquece"), casa: w("H2", "casa"), carro: w("H2", "carro"), din: w("H2", "dinheiro"), briga: w("H2", "briga"),
  quatro: w("H3", "quatro"), passam: w("H3", "passam"), prim: w("H3", "primeira"), saiu: w("H3", "saiu"),
  quarta: w("H4", "quarta"), lembra: w("H4", "lembra"), mas: w("H4", "Mas"), deus: w("H4", "Deus"),
};
const HIT = D(M.leva + 0.12), ESQ = D(M.esq + 0.1);
const C = { p2: D(M.leva - 0.08), p3: D(M.ta - 0.08), p4: D(T.H2 - 0.06), p5: D(M.esq - 0.08), p6: D(M.casa - 0.16), p7: D(M.din - 0.16), p8: D(T.H3 - 0.06), p9: D(M.prim - 0.14), p10: D(T.H4 - 0.06), p11: D(M.mas - 0.06) };

/** porta do céu + nuvens (fundo do gancho) */
const Ceu: React.FC<{ a: number; px?: number; s?: number; y?: number }> = ({ a, px = 1400, s = 1.35, y = 900 }) => <><Ceu32 a={a} /><g transform={`translate(${px} ${y})`} filter="url(#t2)"><PortaCeu s={s} abre={1} a={a} /></g><ellipse cx={px} cy={520} rx={520} ry={520} fill="#fff6cf" opacity={0.6} filter="url(#bri2)" /><ChaoNuvem y={870} a={a} /></>;

// ---------------------------------------------------------------- P1 — QUADRO 0: a mala não fecha
export const cena1 = (a: number) => { const e = abs(s_(a * 9)), z = Easing.out(Easing.quad)(k01(a, -0.2, C.p2)); return <V>
  <Ceu a={a} px={1500} s={1.5} y={960} />
  <g filter="url(#t2)">
    <g transform={`translate(1180 1130) scale(${lerp(2.0, 2.08, z)}) rotate(${1.6 * s_(a * 12)})`}><Mala34 aberta={0.96} adesivo="CÉU"><g transform={`translate(0 ${70 - 10 * e})`}><g transform="translate(120 0) rotate(13)"><Dinheiro34 s={0.95} /></g><g transform="translate(-104 -4) rotate(-10)"><Casa34 s={0.92} /></g><g transform="translate(24 -74) rotate(7)"><Carro34 s={0.62} a={a} /></g></g></Mala34></g>
    <Ov id="c1o" a={a} k={1} x={440} y={1290 - 10 * e} s={2.85} expr="surpresa" vira={0.5} olho={[18, -8]} incl={6 + 4 * s_(a * 9)} maoE={[-74, -190]} maoD={[126, -196 + 12 * e]} />
  </g>
  <Placa x={430} y={186} w={720} rot={-2} linhas={[["NÃO LEVA", 112], ["*NADA?*", 160]]} s={0.98 + 0.06 * pulso(a, [M.nada], 6)} />
</V>; };
// ---------------------------------------------------------------- P2 — LEVA, SIM: o raio-X dá verde
const cena2 = (a: number) => { const x = lerp(-60, 0, suave(a, C.p2, HIT)); return <V>
  <Ceu a={a} px={420} s={1.1} />
  <g filter="url(#t2)"><g transform="translate(1160 960) scale(1.34)"><Esteira34 a={a} /><RaioX34 parte="fundo" luz={a >= HIT ? 1 : 0} a={a} /><g transform={`translate(${x} -14)`}><g transform="translate(0 -140)"><Coracao32 s={1.1} bate={0.5 + 0.5 * s_(a * 9)} /></g></g><RaioX34 parte="frente" luz={a >= HIT ? 1 : 0} a={a} /></g>
    <Ov id="c2o" a={a} k={1} x={360} y={1290} s={2.85} expr="ri" vira={0.5} pulo={24 * abs(s_(a * 9))} maoE={[-84, -204]} maoD={[108, -200]} /></g>
  {a >= HIT && <Impacto a={a} de={HIT} x={470} y={210} r={330} n={12} />}
  <Placa x={470} y={206} w={760} rot={-3} linhas={[["*LEVA, SIM!*", 176]]} s={salta(a, HIT - 0.08, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P3 — Ap 14:13
const cena3 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m1 = suave(a, M.apo + 0.1, M.treze); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, ent)})`}><Folha26 titulo="APOCALIPSE 14:13" linhas={[{ txt: "O QUE ELES FIZERAM", tam: 106 }, { txt: "*VAI COM ELES*", tam: 154, m: m1 }]} h={820} w={1120} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={320} y={1240} s={2.9} expr={a > M.treze - 0.3 ? "feliz" : "surpresa"} vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — chegar de mão vazia
const cena4 = (a: number) => { const v = salta(a, M.mao - 0.1, 0.3, 1.4); return <V>
  <Ceu a={a} px={1470} s={1.45} y={960} />
  <g filter="url(#t2)"><g transform="translate(1470 1130)"><path d="M-330 -260 L330 -260 L316 60 L-316 60 Z" fill="#fffaf0" {...J27} strokeWidth={7} /><path d="M-360 -296 L360 -296 L350 -250 L-350 -250 Z" fill="#f2c94c" {...J27} strokeWidth={7} /><text y={-84} fontFamily={FONTE.titulo} fontSize={92} fill={L} textAnchor="middle">BAGAGEM?</text></g>
    <Rafa id="c4r" a={a} x={900} y={1340} s={2.7} expr={a > M.mao - 0.1 ? "triste" : "calmo"} vira={0} maoE={[lerp(-50, -118, v), lerp(-60, -168, v)]} maoD={[lerp(50, 118, v), lerp(-60, -168, v)]} />
    <Ov id="c4o" a={a} k={1} x={330} y={1280} s={2.6} expr={a > M.mao ? "triste" : "surpresa"} vira={0.6} olho={[20, -10]} maoE={[-56, -96]} maoD={[104, -150]} /></g>
</V>; };
// ---------------------------------------------------------------- P5 — ESQUECE
const cena5 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)"><Rafa id="c5r" a={a} x={1330} y={1420} s={3.1} expr="espanto" vira={-0.2} maoE={[-96, -150]} maoD={[96, -150]} /><Ov id="c5o" a={a} k={1} x={570} y={1330} s={3.1} ss={amassa(a, [ESQ], 0.12, 0.35)} expr="firme" vira={0.3} olho={[8, -4]} maoE={[-70, -110]} maoD={[lerp(60, 124, k01(a, ESQ - 0.12, ESQ)), -190]} /></g>
  {a >= ESQ && <Impacto a={a} de={ESQ} x={960} y={200} r={460} n={14} />}
  <Placa x={960} y={186} w={1060} rot={-2} linhas={[["*ESQUECE!*", 216]]} s={salta(a, ESQ - 0.08, 0.2)} />
</V>;
// ---------------------------------------------------------------- P6 — a casa fica, o carro fica (raio-X vermelho)
const cena6 = (a: number) => { const b = a > M.carro - 0.12, t0 = b ? M.carro : M.casa, bat = t0 + 0.28, x = lerp(-560, 0, Easing.out(Easing.cubic)(k01(a, t0 - 0.2, t0 + 0.2))) + (a > bat ? -420 * Easing.in(Easing.quad)(k01(a, bat + 0.14, bat + 0.6)) : 0); return <V>
  <Ceu a={a} px={1720} s={1.0} />
  <g filter="url(#t2)"><g transform="translate(1150 960) scale(1.42)"><Esteira34 a={a} vel={a > bat ? -1.4 : 1.4} /><RaioX34 parte="fundo" luz={a >= bat ? -1 : 0} a={a} /><g transform={`translate(${x} -14)`}>{b ? <Carro34 a={a} s={1.02} /> : <Casa34 s={1.06} />}</g><RaioX34 parte="frente" luz={a >= bat ? -1 : 0} a={a} /></g>
    <Ov id="c6o" a={a} k={1} x={300} y={1290} s={2.6} expr={a >= bat ? "firme" : "surpresa"} vira={0.6} olho={[20, -8]} maoE={[-60, -96]} maoD={a >= bat ? [122, -204 + 10 * s_(a * 20)] : [106, -160]} /></g>
  <g transform="translate(470 250)"><Carimbo34 k={k01(a, bat - 0.06, bat + 0.08)} txt="FICA" s={1.5} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — e o dinheiro ainda dá briga
const cena7 = (a: number) => { const p = 34 * s_(a * 8), br = a > M.briga - 0.25; return <V>
  <Sala33 janela={960} cor={["#f8e2b6", "#f1d498"]} />
  <g filter="url(#t2)"><Tio id="c7t" a={a} x={480 + p} y={1370} s={2.75} expr={br ? "firme" : "espanto"} vira={0.5} incl={-7} maoE={[-20, -150]} maoD={[132, -170]} /><Nair id="c7n" a={a} x={1440 + p} y={1370} s={2.75} expr={br ? "firme" : "espanto"} vira={-0.5} incl={7} maoD={[20, -150]} maoE={[-132, -170]} />
    <g transform={`translate(${960 + p} 1050) rotate(${6 * s_(a * 8)}) scale(${1 + 0.05 * s_(a * 16)} 1)`}><Dinheiro34 s={1.75} /></g>
    <Ov id="c7o" a={a} k={1} x={170} y={1130} s={1.75} expr={br ? "medo" : "surpresa"} vira={0.6} olho={[20, -6]} maoE={[-66, -176]} maoD={[80, -176]} /></g>
  {br && [[-160, -40], [170, -60], [0, -150]].map(([x, y], i) => <g key={i} transform={`translate(${960 + x + p} ${640 + y}) scale(${salta(a, M.briga - 0.2 + i * 0.08, 0.2, 2)})`}><path d="M0 -44 L12 -14 L44 -18 L20 6 L34 38 L0 20 L-34 38 L-20 6 L-44 -18 L-12 -14 Z" fill="#f2c94c" {...J27} /></g>)}
</V>; };
// ---------------------------------------------------------------- P8 — quatro malas passam no verde
const cena8 = (a: number) => <V>
  <Ceu a={a} px={960} s={1.7} y={980} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((n) => { const e = salta(a, C.p8 + 0.04 + n * 0.2, 0.32, 1.4), g = salta(a, M.passam - 0.05 + n * 0.09, 0.2, 2); return <g key={n} transform={`translate(${300 + n * 440} ${lerp(1500, 900, e) - 14 * abs(s_(a * 5 + n))})`}><Mala34 s={0.94} cor={["#7dbcd3", "#f2c063", "#9fbf7a", "#e2705a"][n]} cor2={["#5a98b0", "#d39a35", "#7a9c56", "#b8503d"][n]} adesivo={String(n + 1)} /><g transform="translate(150 -290)"><g transform={`scale(${g})`}><circle r={52} fill="#7fbf5a" {...J27} strokeWidth={7} /><path d="M-24 2 L-6 22 L27 -20" stroke="#fffdf6" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g></g>; })}
    <Ov id="c8o" a={a} k={1} x={960} y={606} s={1.5} expr="ri" pulo={18 * abs(s_(a * 8))} maoE={[-100, -210]} maoD={[100, -210]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — a primeira já saiu da sua mão
const cena9 = (a: number) => { const u = suave(a, M.saiu - 0.15, M.saiu + 0.75); return <V>
  <Sala33 janela={1600} />
  <ellipse cx={1180} cy={480} rx={700} ry={500} fill="#fff3bf" opacity={0.7 * u} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="c9r" a={a} x={820} y={1400} s={3.0} expr={u > 0.3 ? "sorri" : "calmo"} vira={0.5} maoE={[-40, -90]} maoD={[118, -178]} /><g transform={`translate(${lerp(1190, 1440, u)} ${lerp(640, 250, u)}) rotate(${10 * s_(a * 3)})`}><Tunica34 s={lerp(1.15, 0.95, u)} /></g>
    <Ov id="c9o" a={a} k={1} x={300} y={1280} s={2.5} expr={u > 0.3 ? "ri" : "surpresa"} vira={0.6} olho={[22, lerp(-6, -18, u)]} maoE={[-50, -100]} maoD={[104, -176]} /></g>
  <Brilhos a={a} pts={[[1300, 180, 30], [1620, 330, 34], [1200, 480, 26]]} />
</V>; };
// ---------------------------------------------------------------- P10 — a quarta você nem lembra
const cena10 = (a: number) => { const q = a > M.lembra - 0.3; return <V>
  <g transform="translate(-120 0)"><Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} /></g>
  <g filter="url(#t2)"><Ze id="c10z" a={a} x={820} y={1420} s={3.0} expr={q ? "espanto" : "calmo"} vira={0.3} incl={q ? 5 : 0} maoE={[-60, -90]} maoD={q ? [50, -276] : [60, -90]} />
    <g transform={`translate(1430 560) scale(${salta(a, M.quarta - 0.1, 0.32, 1.4)}) rotate(${3 * s_(a * 2.6)})`}><Mala34 s={1.5} cor="#e2705a" cor2="#b8503d" adesivo="4" /><g transform="translate(0 40)"><Cadeado33 s={0.9} /></g></g>
    {q && [[1010, 330, 0], [560, 300, 1.6]].map(([x, y, f], i) => <text key={i} x={x} y={y + 14 * s_(a * 4 + f)} fontFamily={FONTE.titulo} fontSize={230} fill="#d8392b" stroke="#fffaf0" strokeWidth={22} paintOrder="stroke" textAnchor="middle">?</text>)}
    <Ov id="c10o" a={a} k={1} x={290} y={1270} s={2.5} expr="surpresa" vira={0.6} olho={[20, -10]} maoE={[-50, -100]} maoD={[104, -160]} /></g>
</V>; };
// ---------------------------------------------------------------- P11 — mas Deus lembra (o copo d'água nas mãos de Jesus)
const cena11 = (a: number) => { const l = suave(a, C.p11, M.deus + 0.4); return <V>
  <FundoRaios a={a} cx={1220} cy={520} /><ellipse cx={1220} cy={560} rx={760} ry={620} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" /><ChaoNuvem y={930} a={a} />
  <g filter="url(#t2)"><Ps id="c11j" a={a} k={2} x={1220} y={1440} s={3.2} {...JESUS2} expr="sorri" vira={-0.1} maoE={[-34, -146]} maoD={[34, -146]} /><g transform="translate(1220 1000)"><CopoAgua34 s={1.35} a={a} luz={l} /></g>
    <Ov id="c11o" a={a} k={2} x={430} y={1290} s={2.8} expr="doce" vira={0.6} olho={[22, -8]} incl={4} maoE={[-40, -120]} maoD={[42, -122]} /></g>
  <Brilhos a={a} pts={[[800, 260, 34], [1640, 300, 36], [1560, 760, 28]]} />
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1080, 620), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.03, 960, 540, 1100, 560), tremor: (a) => tremor(a, [HIT + 0.02], 11, 0.3), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.07, 960, 540, 960, 620), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 960, 600), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.07, 960, 540, 1160, 600), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.mao - 0.05, txt: "DE MÃO *VAZIA?*", ate: M.esq - 0.15 }, { t: M.briga - 0.05, txt: "E AINDA DÁ *BRIGA*", ate: T.H3 - 0.15 }, { t: M.passam + 0.1, txt: "ESSAS *PASSAM*", ate: M.prim - 0.2 }, { t: M.saiu, txt: "JÁ SAIU DA *SUA MÃO*", ate: T.H4 - 0.15 }, { t: M.deus - 0.05, txt: "DEUS *LEMBRA*", ate: T.I1 - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "boing", forca: 0.45 }, { t: M.nada, sfx: "pop", forca: 0.35 }, { t: HIT, sfx: "ding", forca: 0.6 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.apo + 0.1, sfx: "marca_texto", forca: 0.4 }, { t: ESQ, sfx: "baque", forca: 0.55 },
  { t: M.casa + 0.28, sfx: "carimbo", forca: 0.5 }, { t: M.carro + 0.28, sfx: "carimbo", forca: 0.5 }, { t: M.briga - 0.1, sfx: "pano", forca: 0.45 }, ...[0, 1, 2, 3].map((n) => ({ t: C.p8 + 0.2 + n * 0.2, sfx: "pop", forca: 0.35 })), { t: M.passam, sfx: "ding", forca: 0.45 },
  { t: M.saiu, sfx: "whoosh", forca: 0.4 }, { t: M.lembra - 0.2, sfx: "pop", forca: 0.35 }, { t: M.deus, sfx: "coral_brilho", forca: 0.45 },
];

