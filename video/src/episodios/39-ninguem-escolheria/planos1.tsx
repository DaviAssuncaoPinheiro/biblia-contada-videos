// Ep. 39 — PARTE 1: gancho (H1–H4). Quadro 0: a luz cai no menino sujo de terra, com os "perfeitos" de cara feia atrás. DEUS ESCOLHEU QUEM?!
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Campo27, DAVI31, Estrada39, Folha26, FundoRaios, IRMAOS39, J27, JESSE39, MARCOS39, MATEUS39, Ovelhinha33, Placa, Quintal39, RAABE39, Rafa, Sala33, Trouxa39 } from "./kit39";

const s_ = Math.sin, abs = Math.abs;
const M = {
  nunca: w("H1", "Nunca"), esc: w("H1", "Tá"), mat: w("H1", "Mateus"),
  pronto: w("H2", "pronto."), ler: w("H2", "Ler"), parar: w("H2", "Parar"), esq: w("H2", "Esquece."),
  ning: w("H3", "ninguém"), prim: w("H3", "primeira,"), pai: w("H3", "pai"), esqueceu: w("H3", "esqueceu"),
  quarta: w("H4", "quarta"), largou: w("H4", "largou"), talvez: w("H4", "Talvez"), tamb: w("H4", "também."),
};
const ESQ = D(M.esq + 0.08);
const C = { p2: D(M.nunca - 0.1), p3: D(M.esc - 0.1), p4: D(T.H2 - 0.06), p4b: D(M.ler - 0.1), p5: D(M.esq - 0.08), p6: D(T.H3 - 0.06), p7: D(M.prim - 0.2), p7b: D(M.esqueceu - 0.12), p8: D(T.H4 - 0.06), p9: D(M.talvez - 0.1) };

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number) => <V>
  <Quintal39 a={a} />
  <path d="M760 -120 L1160 -120 L1500 1200 L420 1200 Z" fill="#fff3a8" opacity={0.62 + 0.08 * s_(a * 5)} /><ellipse cx={960} cy={700} rx={560} ry={520} fill="#fffbe0" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="c1a" a={a + 0.7} k={0} x={300} y={1400} s={2.75} {...IRMAOS39[0]} expr="firme" vira={0.5} olho={[22, 4]} maoE={[-50, -120]} maoD={[54, -120]} />
    <Ps id="c1b" a={a + 1} k={1} x={1640} y={1390} s={2.7} {...IRMAOS39[2]} expr="espanto" vira={-0.5} olho={[-22, 4]} maoE={[-50, -120]} maoD={[54, -120]} />
    <Ps id="c1d" a={a} k={2} x={950} y={1500 - 8 * abs(s_(a * 5))} s={3.05} {...DAVI31} expr="espanto" vira={0.05} incl={2 * s_(a * 3)} maoE={[-34, -176]} maoD={[34, -176]} />
    <g fill="#8a5a3a" opacity={0.75}><path d="M846 742 q22 -14 44 2 q-18 18 -44 -2 Z" /><path d="M1016 690 q20 -10 34 6 q-18 14 -34 -6 Z" /></g>
    <Ov id="c1o" a={a} k={1} x={1300} y={1350} s={2.05} expr="surpresa" vira={-0.35} olho={[-20, -14]} maoE={[-122, -196]} maoD={[92, -196]} />
  </g>
  <Placa x={960} y={160} w={1600} rot={-1.3} linhas={[["DEUS ESCOLHEU *QUEM?!*", 158]]} />
</V>;
// ---------------------------------------------------------------- P2 — a fila da gente boa e o carimbo
const cena2 = (a: number) => <V>
  <FundoRaios a={a} cx={1100} cy={520} />
  <g filter="url(#t2)"><g transform="translate(1180 540) rotate(-2)"><path d="M-520 -400 L520 -408 L528 396 L-514 404 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-250} fontFamily={FONTE.titulo} fontSize={120} fill="#3b2416" textAnchor="middle">SÓ GENTE BOA</text><path d="M-440 -205 L440 -211" {...J27} strokeWidth={6} />
      <clipPath id="c2k"><rect x={-500} y={-190} width={1000} height={580} /></clipPath><g clipPath="url(#c2k)">{[4, 0, 1].map((h, i) => <Ps key={h} id={`c2p${i}`} a={a + i} k={i} x={-320 + i * 320} y={620} s={1.9} {...IRMAOS39[h]} expr="sorri" maoE={[-50, -110]} maoD={[50, -110]} />)}</g>
      <g transform={`translate(0 90) rotate(-9) scale(${salta(a, M.nunca + 0.02, 0.18, 1.3) || 0.001})`}><rect x={-400} y={-120} width={800} height={240} rx={22} fill="#fffaf0" opacity={0.9} /><rect x={-400} y={-120} width={800} height={240} rx={22} fill="none" stroke="#c8392b" strokeWidth={18} /><text y={78} fontFamily={FONTE.titulo} fontSize={218} fill="#c8392b" textAnchor="middle">NUNCA!</text></g></g>
    <Ov id="c2o" a={a} k={1} x={330} y={1320} s={2.5} expr="firme" vira={0.5} olho={[20, -8]} ss={amassa(a, [M.nunca + 0.06], 0.07, 0.3)} maoE={[-46, -110]} maoD={[118, -190]} /></g>
</V>;
// ---------------------------------------------------------------- P3 — Mateus 9:13
const cena3 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.05, C.p3 + 0.35)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, e)})`}><Folha26 titulo="MATEUS 9:13" linhas={[{ txt: "NÃO VIM CHAMAR", tam: 118 }, { txt: "JUSTOS, MAS", tam: 118 }, { txt: "*PECADORES*", tam: 160, m: suave(a, M.mat - 0.1, M.mat + 0.5) }]} h={860} w={1140} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={310} y={1240} s={2.85} expr="fala" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4/P4b/P5 — a lista de "ficar pronto"
const Lista: React.FC<{ a: number }> = ({ a }) => <g><path d="M-400 -400 L400 -406 L408 400 L-396 406 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><text y={-268} fontFamily={FONTE.titulo} fontSize={104} fill="#c8392b" textAnchor="middle">FICAR PRONTO</text><path d="M-340 -228 L340 -233" {...J27} strokeWidth={6} />
  {[["LER TUDO", M.ler], ["PARAR DE ERRAR", M.parar]].map(([t, q], i) => { const k = salta(a, (q as number) - 0.08, 0.22, 1.3); return <g key={i} transform={`translate(-330 ${-90 + i * 200})`}><rect x={0} y={-56} width={84} height={84} rx={10} fill="none" {...J27} strokeWidth={9} /><g transform={`scale(${k || 0.001})`}><text x={116} y={20} fontFamily={FONTE.titulo} fontSize={i ? 80 : 100} fill="#3b2416">{t}</text></g></g>; })}
  {[0, 1].map((i) => <path key={i} d={`M-330 ${290 + i * 44} L${250 - i * 120} ${286 + i * 44}`} stroke="#3b2416" strokeWidth={7} opacity={0.22} strokeLinecap="round" />)}</g>;
const cena4 = (a: number) => <V>
  <Sala33 janela={330} />
  <g filter="url(#t2)"><Bia id="c4b" a={a} x={1080} y={1520} s={3.3} expr="triste" vira={-0.15} incl={2 * s_(a * 2)} maoE={[-30, -170]} maoD={[60, -110]} />
    <Ov id="c4o" a={a} k={1} x={450} y={1330} s={2.4} expr="triste" vira={0.5} olho={[20, -12]} maoE={[-46, -110]} maoD={[100, -160]} />
    {[0, 1, 2].map((i) => { const k = salta(a, T.H2 + 0.75 + i * 0.35, 0.25, 1.3); return <g key={i} transform={`translate(${1370 + i * 62} ${430 - i * 74}) scale(${k || 0.001})`}><circle r={18 + i * 12} fill="#fffaf0" {...J27} /></g>; })}</g>
</V>;
const cena4b = (esq: boolean) => (a: number) => { const v = esq ? k01(a, ESQ, ESQ + 0.5) : 0; return <V>
  <Sala33 janela={null} cor={esq ? ["#fbe9c4", "#f4dcaa"] : ["#e9e3ee", "#dcd4e4"]} />{esq && <ellipse cx={900} cy={500} rx={760} ry={600} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />}
  <g filter="url(#t2)"><Bia id={esq ? "c5b" : "c4c"} a={a} x={530} y={1500} s={3.05} expr={esq ? "espanto" : "triste"} vira={0.45} olho={[18, -6]} maoE={[-40, -110]} maoD={[60, -150]} />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1290 + l * 700 * v * v} ${520 - 160 * v + 760 * v * v}) rotate(${2 + l * 70 * v})`}><clipPath id={`rs${esq ? 1 : 0}${l}`}><path d={l < 0 ? "M-440 -440 L20 -440 L-24 -220 L26 0 L-24 220 L20 440 L-440 440 Z" : "M440 -440 L20 -440 L-24 -220 L26 0 L-24 220 L20 440 L440 440 Z"} /></clipPath><g clipPath={`url(#rs${esq ? 1 : 0}${l})`}><Lista a={a} /></g></g>)}
    <Ov id={esq ? "c5o" : "c4p"} a={a} k={1} x={esq ? 1290 : 1650} y={1340} s={2.1} expr={esq ? "ri" : "firme"} vira={esq ? 0 : -0.5} olho={esq ? [0, 0] : [-18, -14]} pulo={esq ? 26 * abs(s_(a * 8)) : 0} maoE={esq ? [-110, -210] : [-104, -170]} maoD={esq ? [110, -210] : [46, -110]} /></g>
  {esq && a >= ESQ && <Impacto a={a} de={ESQ} x={1290} y={480} r={480} n={14} />}
  {esq && <Placa x={1200} y={200} w={1060} rot={-2} linhas={[["*ESQUECE!*", 210]]} s={salta(a, ESQ - 0.04, 0.2)} />}
</V>; };
// ---------------------------------------------------------------- P6 — as quatro
const QUATRO = [DAVI31, RAABE39, MATEUS39, MARCOS39];
const cena6 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={480} /><ellipse cx={960} cy={520} rx={900} ry={520} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">{QUATRO.map((p, i) => { const e = Math.min(1, salta(a, C.p6 - 0.02 + i * 0.16, 0.28, 1.12)), X = [270, 730, 1190, 1650][i]; return <g key={i} transform={`translate(0 ${lerp(900, 0, e)})`}><Ps id={`c6p${i}`} a={a + i} k={i} x={X} y={1190} s={i ? 2.45 : 2.25} {...p} expr={(["espanto", "triste", "espanto", "triste"] as const)[i]} vira={i < 2 ? 0.2 : -0.2} maoE={[-34, -130]} maoD={[34, -130]} /><g transform={`translate(${X} 150)`}><circle r={66} fill="#c8392b" {...J27} strokeWidth={6} /><text y={36} fontFamily={FONTE.titulo} fontSize={102} fill="#fffaf0" textAnchor="middle">{i + 1}</text></g></g>; })}
    <Ov id="c6o" a={a} k={1} x={960} y={1240} s={1.35} expr="surpresa" vira={0.4 * s_(a * 3)} maoE={[-98, -190]} maoD={[98, -190]} /></g>
</V>;
// ---------------------------------------------------------------- P7 — o pai mostra os filhos, orgulhoso
const cena7 = (a: number) => <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">{[1, 4, 2].map((h, i) => <Ps key={h} id={`c7h${h}`} a={a + i} k={i} x={[1130, 1430, 1730][i]} y={1120} s={1.95} {...IRMAOS39[h]} expr="sorri" vira={-0.3} maoE={[-46, -110]} maoD={[46, -110]} />)}
    <Ps id="c7j" a={a} k={0} x={690} y={1400} s={2.9} {...JESSE39} expr="sorri" vira={0.3} maoE={[-40, -120]} maoD={[130, -210]} />
    <Ov id="c7o" a={a} k={1} x={250} y={1300} s={2.05} expr="firme" vira={0.5} olho={[20, -10]} maoE={[-46, -110]} maoD={[92, -180]} /></g>
</V>;
const cena7b = (a: number) => <V>
  <Campo27 id="c7b" />
  <g filter="url(#t2)"><g transform="translate(1570 760)"><Ovelhinha33 s={1.3} /></g><g transform="translate(1790 860) scale(-1 1)"><Ovelhinha33 s={1.5} /></g>
    <Ps id="c7d" a={a} k={2} x={1010} y={1470} s={3.1} {...DAVI31} expr="triste" vira={-0.2} olho={[-14, 0]} incl={3} maoE={[-38, -116]} maoD={[38, -116]} />
    <Ov id="c7q" a={a} k={1} x={430} y={1330} s={2.45} expr="triste" vira={0.5} olho={[20, -14]} incl={5} maoE={[-46, -110]} maoD={[124, -170]} /></g>
</V>;
// ---------------------------------------------------------------- P8 — a quarta largou tudo
const cena8 = (a: number) => { const k = k01(a, C.p8, C.p9), q = k01(a, M.largou, M.largou + 0.35); return <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)"><Ps id="c8m" a={a} k={2} x={lerp(900, 1120, k)} y={1450 - 14 * abs(s_(a * 7))} s={3.05} {...MARCOS39} expr="triste" vira={0.5} olho={[16, 8]} incl={4} maoE={[-46, -104]} maoD={[46, -104]} />
    <g transform={`translate(${lerp(760, 560, q)} ${lerp(820, 1000, q * q)}) rotate(${-60 * q})`}><Trouxa39 s={1.2} /></g>
    <Ov id="c8o" a={a} k={1} x={260} y={1310} s={2.2} expr="surpresa" vira={0.6} olho={[22, -8]} maoE={[-46, -110]} maoD={[118, -200]} /></g>
  <g transform={`translate(1640 330) scale(${salta(a, M.quarta - 0.1, 0.24, 1.4) || 0.001})`}><circle r={120} fill="#c8392b" {...J27} strokeWidth={8} /><text y={64} fontFamily={FONTE.titulo} fontSize={182} fill="#fffaf0" textAnchor="middle">4</text></g>
</V>; };
// ---------------------------------------------------------------- P9 — talvez você também
const cena9 = (a: number) => { const e = salta(a, M.tamb - 0.12, 0.24, 1.3); return <V>
  <Sala33 janela={330} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)"><Rafa id="c9r" a={a} x={1200} y={1520} s={3.2} expr={a > M.tamb - 0.1 ? "espanto" : "triste"} vira={-0.25} olho={[-10, 6]} maoE={[-44, -140]} maoD={[44, -140]} />
    <g transform="translate(1200 1010) rotate(-3)"><path d="M-190 -120 L190 -126 L196 130 L-184 136 Z" fill="#7a4526" {...J27} strokeWidth={8} /><text y={36} fontFamily={FONTE.titulo} fontSize={96} fill="#f2d98a" textAnchor="middle">BÍBLIA</text><path d="M-190 -120 q70 30 96 108 M-190 -60 q36 10 60 50 M-150 -122 q10 40 -30 62" stroke="#fffaf0" strokeWidth={5} fill="none" opacity={0.9} /></g>
    <Ov id="c9o" a={a} k={2} x={470} y={1310} s={2.6 * (1 + 0.04 * e)} expr="fala" vira={0} olho={[0, 0]} maoE={[-46, -110]} maoD={[96, -190]} /></g>
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.07, 960, 540, 950, 620), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [M.nunca + 0.1], 9, 0.25), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: cena4 },
  { de: C.p4b, cam: push(1.0, 1.05, 960, 540, 1200, 540), cena: cena4b(false) },
  { de: C.p5, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: cena4b(true) },
  { de: C.p6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 760, 560), cena: cena7 },
  { de: C.p7b, cam: push(1.0, 1.06, 960, 540, 1000, 600), cena: cena7b },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1060, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena9 },
];
export const APOIO_1: Ap[] = [{ t: M.pronto - 0.1, txt: "FICAR *PRONTO?*", ate: C.p4b - 0.05 }, { t: M.esqueceu + 0.05, txt: "NEM O PAI *CHAMOU*", ate: C.p8 - 0.05 }];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "coral_brilho", forca: 0.4 }, { t: C.p2, sfx: "whoosh", forca: 0.35 }, { t: M.nunca + 0.04, sfx: "carimbo", forca: 0.5 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.mat - 0.05, sfx: "marca_texto", forca: 0.4 },
  ...[M.ler, M.parar].map((t) => ({ t: t - 0.06, sfx: "pop", forca: 0.32 })), { t: ESQ, sfx: "papel_arranca", forca: 0.5 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p6 + 0.04 + i * 0.16, sfx: "pop", forca: 0.26 })),
  { t: C.p7, sfx: "whoosh", forca: 0.3 }, { t: M.quarta - 0.08, sfx: "pop", forca: 0.4 }, { t: M.largou + 0.3, sfx: "baque", forca: 0.4 }, { t: M.tamb - 0.1, sfx: "ding", forca: 0.3 },
];
