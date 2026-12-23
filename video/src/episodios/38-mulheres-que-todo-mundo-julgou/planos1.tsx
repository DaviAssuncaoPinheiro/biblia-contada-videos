// Ep. 38 — PARTE 1: gancho (H1–H4). Quadro 0: a mulher ajoelhada, a ovelhinha abraçando, e as mãos com pedra levantada em volta.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Ajoelha38, Bia, BracoPedra38, Campo27, Dedo38, DOENTE38, Etiqueta38, Folha26, FundoRaios, HOMENS38, J27, JESUS2, Pedra38, PEDRAS38, PERFUME38, Placa, Praca38, Sala33, SAMARITANA38 } from "./kit38";

const s_ = Math.sin, abs = Math.abs;
const M = {
  jes: w("H1", "Jesus"), nao: w("H1", "não."), esc: w("H1", "Tá"), joao: w("H1", "João"),
  imag: w("H2", "imagina"), jeito: w("H2", "jeito"), povo: w("H2", "povo"), ve: w("H2", "vê.", 2), esq: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), todo: w("H3", "todo"), julg: w("H3", "julgou."), presta: w("H3", "Presta"), fala: w("H3", "fala"),
  quarta: w("H4", "quarta"), aqui: w("H4", "aí."), ja: w("H4", "Já"), pedra: w("H4", "pedra"),
};
const ESQ = D(M.esq + 0.1);
const C = { p2: D(M.jes - 0.1), p3: D(M.esc - 0.08), p4: D(T.H2 - 0.06), p5: D(M.esq - 0.08), p6: D(T.H3 - 0.06), p7: D(M.todo - 0.08), p8: D(M.presta - 0.08), p9: D(T.H4 - 0.06), p10: D(M.ja - 0.1) };
const BR: [number, number, number, number, string, string][] = [[210, 330, 14, 1.25, "#7f9b6b", PELE.media], [1720, 300, -14, 1.3, "#c98468", PELE.escura], [1420, 200, -5, 0.95, "#7fa7c0", PELE.media], [520, 220, 6, 0.95, "#a9a0c4", PELE.clara]];
const bracos = (a: number, so = [3, 2, 0, 1]) => so.map((i) => { const [x, y, r, s, m, p] = BR[i]; return <g key={i} transform={`translate(${x + 6 * s_(a * 5 + i)} ${y + 16 * s_(a * 4.4 + i * 2)})`}><BracoPedra38 manga={m} pele={p} s={s} rot={r + 4 * s_(a * 4 + i)} /></g>; });

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number) => <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">{[0, 3].map((h, i) => <Ps key={h} id={`c1h${h}`} a={a + 0.4 * i} k={i} x={i ? 1500 : 440} y={1290} s={2.3} {...HOMENS38[h]} expr="firme" vira={i ? -0.35 : 0.35} {...(i ? { maoE: [-50, -100], maoD: [70, -330 - 10 * s_(a * 5)], objD: <g transform="translate(0 -26)"><Pedra38 s={0.62} /></g> } : { maoD: [50, -100], maoE: [-70, -330 - 10 * s_(a * 5)], objE: <g transform="translate(0 -26)"><Pedra38 s={0.62} /></g> })} />)}
    <g transform="translate(900 1330) scale(3.5)"><Ajoelha38 id="c1m" a={a} {...PEDRAS38} expr="clama" vira={-0.1} incl={2 * s_(a * 3)} lagrima={1} maoE={[-22, -212]} maoD={[22, -212]} /></g>
    <Ov id="c1o" a={a} k={1} x={1290} y={1330} s={2.2} expr="firme" vira={0.25} olho={[12, -18]} maoE={[-128, -150]} maoD={[96, -196]} />
    {bracos(a, [0, 1])}</g>
  <Placa x={960} y={140} w={1500} rot={-1.3} linhas={[["TODO MUNDO *JULGOU*", 160]]} />
</V>;
// ---------------------------------------------------------------- P2 — Jesus entra na frente dela
const cena2 = (a: number) => { const e = Easing.out(Easing.back(1.2))(k01(a, C.p2 - 0.05, C.p2 + 0.35)); return <V>
  <Praca38 a={a} /><ellipse cx={960} cy={560} rx={620} ry={560} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform="translate(1330 1150) scale(2.5)"><Ajoelha38 id="c2m" a={a} {...PEDRAS38} expr="triste" vira={-0.4} /></g>
    <Ps id="c2j" a={a} k={2} x={lerp(300, 830, e)} y={1420} s={3.05} {...JESUS2} expr="firme" vira={-0.15} maoE={[-150, -196]} maoD={[150, -196]} />
    <Ov id="c2o" a={a} k={1} x={390} y={1330} s={2} expr="firme" vira={-0.3} olho={[-12, -14]} maoE={[-116, -170]} maoD={[70, -120]} />
    {bracos(a, [1]).map((b, i) => <g key={i} transform="translate(120 60)">{b}</g>)}</g>
  <Placa x={960} y={150} w={980} rot={-2} linhas={[["*JESUS NÃO*", 210]]} s={salta(a, M.nao - 0.12, 0.22, 1.35)} />
</V>; };
// ---------------------------------------------------------------- P3 — João 8
const cena3 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.05, C.p3 + 0.35)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, e)})`}><Folha26 titulo="JOÃO 8:10" linhas={[{ txt: "NINGUÉM TE", tam: 150 }, { txt: "*CONDENOU?*", tam: 170, m: suave(a, M.joao - 0.1, M.joao + 0.5) }]} h={840} w={1100} rot={-1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={320} y={1240} s={2.9} expr="fala" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={[112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4/P5 — as etiquetas que o povo cola
const ET: [string, number, number, number][] = [["FALHOU", 1290, 330, 7], ["SEM JEITO", 1330, 620, -5], ["FALADA", 640, 640, 6]];
const espelho = (esq: boolean) => (a: number) => { const v = esq ? k01(a, ESQ, ESQ + 0.5) : 0; return <V>
  <Sala33 janela={esq ? 1560 : null} cor={["#e9e3ee", "#dcd4e4"]} />{esq && <ellipse cx={960} cy={500} rx={700} ry={600} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />}
  <g filter="url(#t2)"><Bia id={esq ? "c5b" : "c4b"} a={a} x={960} y={esq ? 1570 : 1500} s={3.1} expr={esq ? "sorri" : "triste"} vira={0.1} incl={esq ? 0 : 3} maoE={esq ? [-100, -210] : [-40, -110]} maoD={esq ? [100, -210] : [40, -110]} />
    {ET.map(([t, x, y, r], i) => { const k = esq ? 1 : salta(a, [M.jeito, M.povo, M.ve][i] - 0.1, 0.2, 1.5), d = x > 960 ? 1 : -1; return <g key={t} transform={`translate(${x + d * 1100 * v * v} ${y - 300 * v + 500 * v * v}) rotate(${d * 160 * v})`}><Etiqueta38 txt={t} rot={r} s={1.15 * k} /></g>; })}
    {!esq && <g><g transform={`translate(${1560 - 40 * abs(s_(a * 4))} 480)`}><Dedo38 s={0.72} rot={-6} manga="#d49a5a" pele={PELE.morena} /></g><g transform={`translate(${420 + 40 * abs(s_(a * 4 + 1))} 420) scale(-1 1)`}><Dedo38 s={0.72} rot={-6} manga="#7fa7c0" /></g></g>}
    <Ov id={esq ? "c5o" : "c4o"} a={a} k={1} x={330} y={1330} s={2.35} expr={esq ? "ri" : "firme"} vira={0.5} olho={[18, -10]} pulo={esq ? 22 * abs(s_(a * 8)) : 0} maoE={esq ? [-104, -210] : [-46, -110]} maoD={esq ? [104, -210] : [104, -160]} /></g>
  {esq && a >= ESQ && <Impacto a={a} de={ESQ} x={960} y={230} r={480} n={14} />}
  {esq && <Placa x={960} y={190} w={1060} rot={-2} linhas={[["*ESQUECE!*", 210]]} s={salta(a, ESQ - 0.04, 0.2)} />}
</V>; };
// ---------------------------------------------------------------- P6 — as quatro
const QUATRO = [PERFUME38, DOENTE38, SAMARITANA38, PEDRAS38];
const cena6 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={480} /><ellipse cx={960} cy={520} rx={900} ry={520} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">{QUATRO.map((p, i) => { const e = salta(a, C.p6 - 0.02 + i * 0.16, 0.28, 1.12); return <g key={i} transform={`translate(0 ${lerp(900, 0, Math.min(1, e))})`}><Ps id={`c6p${i}`} a={a + i} k={i} x={[270, 730, 1190, 1650][i]} y={1180} s={2.5} {...p} expr="triste" vira={i < 2 ? 0.2 : -0.2} maoE={[-34, -130]} maoD={[34, -130]} /><g transform={`translate(${[270, 730, 1190, 1650][i]} 150)`}><circle r={70} fill="#fffaf0" {...J27} strokeWidth={7} /><text y={36} fontFamily={FONTE.titulo} fontSize={104} fill="#c8392b" textAnchor="middle">{i + 1}</text></g></g>; })}
    <Ov id="c6o" a={a} k={1} x={960} y={1240} s={1.35} expr="surpresa" vira={0.4 * s_(a * 3)} maoE={[-98, -190]} maoD={[98, -190]} /></g>
</V>;
// ---------------------------------------------------------------- P7 — todo mundo julgou
const cena7 = (a: number) => <V>
  <Praca38 a={a} />
  <g filter="url(#t2)">{[1, 0, 3].map((h, i) => <Ps key={h} id={`c7h${h}`} a={a + i} k={i} x={[560, 1010, 1470][i]} y={1360 + (i === 1 ? 40 : 0)} s={2.75} {...HOMENS38[h]} expr={i === 1 ? "fala" : "firme"} vira={[0.3, 0, -0.3][i]} maoE={[-46, -110]} maoD={[46, -110]} />)}
    {[[330, 790, -10, "#7f9b6b"], [1660, 760, 188, "#7fa7c0"]].map(([x, y, r, m], i) => <g key={i} transform={`translate(${(x as number) + 26 * s_(a * 7 + i)} ${y}) rotate(${i ? 6 : -6}) scale(${i ? 1 : -1} 1)`} opacity={r ? 1 : 1}><Dedo38 s={0.95} manga={m as string} /></g>)}
    <Ov id="c7o" a={a} k={1} x={960} y={1330} s={1.85} expr="firme" ss={amassa(a, [C.p7 + 0.1], 0.06, 0.3)} maoE={[-122, -190]} maoD={[122, -190]} /></g>
</V>;
// ---------------------------------------------------------------- P8 — presta atenção no que Jesus fala
const cena8 = (a: number) => <V>
  <Campo27 id="c8" /><ellipse cx={1160} cy={470} rx={660} ry={560} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="c8j" a={a} k={2} x={1190} y={1540} s={3.5} {...JESUS2} expr={a > M.fala - 0.1 ? "fala" : "sorri"} vira={-0.25} maoE={[-116, -190]} maoD={[56, -124]} />
    <Ov id="c8o" a={a} k={1} x={500} y={1330} s={2.7} expr="doce" vira={0.45} olho={[18, -10]} incl={7} maoE={[-50, -108]} maoD={[92, -232]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — a quarta é essa aí
const cena9 = (a: number) => { const e = salta(a, C.p9 + 0.02, 0.28, 1.25); return <V>
  <FundoRaios a={a} cx={1160} cy={540} /><ellipse cx={1160} cy={540} rx={680} ry={540} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1190 540) rotate(${2 + 1.5 * s_(a * 3)}) scale(${e})`}><path d="M-430 -440 L424 -446 L434 436 L-424 444 Z" fill="#fffaf0" {...J27} strokeWidth={10} /><clipPath id="c9k"><rect x={-390} y={-402} width={780} height={800} /></clipPath><g clipPath="url(#c9k)"><rect x={-400} y={-410} width={800} height={820} fill="#f6c9bb" /><g transform="translate(60 520) scale(2.75)"><Ajoelha38 id="c9m" a={a} {...PEDRAS38} expr="triste" vira={-0.2} /></g></g><circle cx={-330} cy={-340} r={92} fill="#c8392b" {...J27} strokeWidth={8} /><text x={-330} y={-292} fontFamily={FONTE.titulo} fontSize={138} fill="#fffaf0" textAnchor="middle">4</text></g>
    <Ov id="c9o" a={a} k={2} x={390} y={1310} s={2.75} expr={a > M.aqui - 0.15 ? "surpresa" : "fala"} vira={0.5} olho={[20, -8]} maoE={[-50, -110]} maoD={[116, -196]} /></g>
</V>; };
// ---------------------------------------------------------------- P10 — a mão com a pedra em primeiro plano
const cena10 = (a: number) => { const k = suave(a, C.p10, M.pedra + 0.1); return <V>
  <Praca38 a={a} />
  <g filter="url(#t2)"><g transform="translate(730 1010) scale(2.15)"><Ajoelha38 id="c10m" a={a} {...PEDRAS38} expr="clama" vira={0.35} maoE={[-22, -212]} maoD={[22, -212]} /></g>
    <Ov id="c10o" a={a} k={1} x={330} y={1120} s={1.95} expr="medo" vira={0.6} olho={[20, -18]} maoE={[-46, -110]} maoD={[112, -186]} />
    <g transform={`translate(${1420 + 8 * s_(a * 16)} ${lerp(640, 420, k)})`}><BracoPedra38 manga="#c98468" pele={PELE.escura} s={2.5} rot={-10 - 5 * k} /></g></g>
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.06, 960, 540, 940, 640), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.05), tremor: (a) => tremor(a, [M.nao - 0.02], 8, 0.25), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: espelho(false) },
  { de: C.p5, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [ESQ + 0.02], 11, 0.3), cena: espelho(true) },
  { de: C.p6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1160, 540), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena10 },
];
export const APOIO_1: Ap[] = [{ t: M.povo - 0.1, txt: "DO JEITO QUE O *POVO* VÊ?", ate: C.p5 - 0.08 }, { t: M.presta + 0.1, txt: "PRESTA *ATENÇÃO*", ate: C.p9 - 0.1 }];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.4 }, { t: C.p2, sfx: "vento", forca: 0.3 }, { t: M.nao - 0.08, sfx: "baque", forca: 0.45 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.joao - 0.05, sfx: "marca_texto", forca: 0.4 },
  ...[M.jeito, M.povo, M.ve].map((t) => ({ t: t - 0.08, sfx: "carimbo", forca: 0.3 })), { t: ESQ, sfx: "pop", forca: 0.55 }, ...[0, 1, 2, 3].map((i) => ({ t: C.p6 + 0.04 + i * 0.16, sfx: "pop", forca: 0.26 })),
  { t: C.p7 + 0.08, sfx: "whoosh", forca: 0.35 }, { t: C.p8, sfx: "coral_brilho", forca: 0.35 }, { t: C.p9 + 0.1, sfx: "pop", forca: 0.4 }, { t: C.p10 + 0.05, sfx: "whoosh", forca: 0.45 },
];
