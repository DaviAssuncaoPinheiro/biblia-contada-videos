// Ep. 30 — PARTE 1: gancho (H1–H4). Quadro 0: a mão de Deus descendo em cima do diabinho, que se encolhe.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Calendario30, Campo27, Cracha30, Diabo26, Folha26, FundoRaios, J27, Lupa26, LuzMao30, MaoDeus30, Placa, Placar30, PortaRetrato30, Prata30 } from "./kit30";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  forte: w("H1", "forte"), por: w("H1", "por"), nao: w("H1", "não"), agora: w("H1", "agora"), porque: w("H1", "Porque"), cons: w("H1", "consegue"), nn: w("H1", "Não", 3), ta: w("H1", "Tá"), ped: w("H1", "Pedro"), tres: w("H1", "três"),
  perd: w("H2", "perdendo"), ou: w("H2", "Ou"), esq: w("H2", "esqueceu"), mundo: w("H2", "mundo"), esc: w("H2", "Esquece"),
  mostra: w("H3", "mostra"), prim: w("H3", "primeiro"), sabem: w("H3", "sabem"),
  nome: w("H4", "nome"), pess: w("H4", "pessoa"), voce: w("H4", "você"), conhece: w("H4", "conhece"),
};
const HIT = D(M.esc + 0.14), PET = D(M.nn + 0.12);
const C = { p2: D(M.por - 0.1), p3: D(M.porque - 0.1), p4: D(M.ta - 0.02), p5: D(T.H2 - 0.06), p6: D(M.ou - 0.1), p7: D(M.esc - 0.08), p8: D(T.H3 - 0.06), p9: D(M.prim - 0.16), p10: D(T.H4 - 0.06), p11: D(M.voce - 0.2) };

// ---------------------------------------------------------------- P1 — QUADRO 0: o dedo desce
const cena1 = (a: number) => {
  const q = Easing.out(Easing.quad)(k01(a, -0.2, C.p2)), y = lerp(240, 500, q);
  return <V>
    <Campo27 id="c1" />
    <g filter="url(#t2)">
      <g transform={`translate(1160 ${y})`}><LuzMao30 a={a} s={1.1} /></g><ellipse cx={1160} cy={1060} rx={lerp(260, 430, q)} ry={50} fill="#3b2416" opacity={0.16 + 0.12 * q} />
      <Diabo26 x={1160 + 6 * s_(a * 44)} y={1150} s={2.15} ss={[1 + 0.1 * q, 1 - 0.12 * q]} expr="medo" olho={[0, -16]} maoE={[-84, -300 + 10 * s_(a * 17)]} maoD={[84, -300 + 10 * s_(a * 17 + 2)]} fase={a * 9} suor />
      <g transform={`translate(1160 ${y})`}><MaoDeus30 a={a} s={1.1} semLuz /></g>
      <Ov id="c1o" a={a} k={1} x={400} y={1330} s={2.9} expr="surpresa" vira={0.5} olho={[20, -14]} pulo={16 * abs(s_(a * 7))} maoE={[-76, -190 + 8 * s_(a * 14)]} maoD={[84, -204 + 8 * s_(a * 14 + 1)]} />
    </g>
    <Placa x={420} y={176} w={700} rot={-2} linhas={[["DEUS É", 100], ["*MAIS FORTE*", 124]]} s={0.98 + 0.05 * pulso(a, [M.forte], 6)} />
  </V>;
};
// ---------------------------------------------------------------- P2 — por que não acaba agora? o dedo PARA
const cena2 = (a: number) => {
  const ri = a > M.nao + 0.2;
  return <V>
    <g transform="translate(-340 -330) scale(1.32)"><Campo27 id="c2" /></g>
    <g filter="url(#t2)">
      <g transform="translate(1180 330)"><LuzMao30 a={a} s={0.86} /></g><Diabo26 x={1180 + 10 * s_(a * 3)} y={1130} s={2.35} expr={ri ? "sonso" : "medo"} olho={ri ? [-14, 2] : [0, -14]} maoE={ri ? [-150, -150 + 26 * s_(a * 9)] : [-80, -290]} maoD={ri ? [150, -170 + 26 * s_(a * 9 + 1.6)] : [80, -290]} fase={a * 5} />
      <g transform={`translate(1180 ${330 + 5 * s_(a * 3)})`}><MaoDeus30 a={a} s={0.86} semLuz /></g>
      <Ov id="c2o" a={a} k={1} x={400} y={1260} s={3.0} expr={ri ? "firme" : "surpresa"} vira={0.6} olho={[22, -6]} incl={lerp(0, 5, k01(a, M.nao, M.nao + 0.3))} maoE={[-60, -96]} maoD={ri ? [100, -176] : [46, -160]} />
    </g>
    <Placa x={450} y={196} w={800} rot={1.4} linhas={[["POR QUE *NÃO*", 108], ["AGORA?", 124]]} s={salta(a, M.nao - 0.1, 0.26)} />
  </V>;
};
// ---------------------------------------------------------------- P3 — não consegue? queda de braço; NÃO: peteleco
const cena3 = (a: number) => {
  const pe = a >= PET, q = k01(a, PET, PET + 0.55), dobra = Easing.inOut(Easing.quad)(k01(a, PET - 0.34, PET - 0.08)) * (1 - k01(a, PET - 0.04, PET + 0.02));
  return <V>
    <Campo27 id="c3" />
    <g filter="url(#t2)">
      <path d="M560 1080 L590 850 L1530 850 L1560 1080 Z" fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M530 850 L1590 850 L1570 810 L550 810 Z" fill="#dcae74" {...J27} strokeWidth={6} />
      <g transform="translate(1190 620)"><LuzMao30 a={a} s={0.86} /></g>{!pe ? <Diabo26 x={900 + 4 * s_(a * 60)} y={890} s={1.75} rot={9} expr="esforco" olho={[14, 2]} maoE={[60, -120]} maoD={[132, -138]} fase={a * 14} suor garraD garraE />
        : <Diabo26 x={lerp(880, -420, q)} y={860 - 560 * 4 * q * (1 - q) * 0.6} s={1.75} rot={-620 * q} expr="tonto" maoE={[-150, -210]} maoD={[150, -210]} fase={a * 14} />}
      <g transform={`translate(1190 ${620 + (pe ? 0 : 2 * s_(a * 50))}) rotate(8)`}><MaoDeus30 a={a} s={0.86} peteleco={dobra} semLuz /></g>
      <Ov id="c3o" a={a} k={1} x={330} y={1260} s={2.4} expr={pe ? "ri" : "surpresa"} vira={0.5} olho={[20, -8]} pulo={pe ? 24 * abs(s_(a * 9)) : 0} maoE={pe ? [-80, -200] : [-56, -96]} maoD={pe ? [84, -206] : [66, -120]} />
    </g>
    {pe && <Impacto a={a} de={PET} x={1130} y={640} r={360} n={14} />}
    {pe ? <Placa x={960} y={170} w={720} rot={-2} linhas={[["*NÃO!*", 210]]} s={salta(a, PET - 0.06, 0.2)} /> : <Placa x={500} y={160} w={860} rot={1.2} linhas={[["*NÃO* CONSEGUE?", 124]]} s={salta(a, M.cons - 0.3, 0.26)} />}
  </V>;
};
// ---------------------------------------------------------------- P4 — 2 Pedro 3:9
const cena4 = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p4 - 0.08, C.p4 + 0.32)), m1 = suave(a, M.ped - 0.1, M.ped + 0.5), lu = suave(a, M.ped - 0.2, M.tres + 0.4);
  return <V>
    <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(1220 ${lerp(1500, 548, ent)})`}><Folha26 titulo="2 PEDRO 3:9" linhas={[{ txt: "O SENHOR", tam: 140 }, { txt: "*NÃO DEMORA*", tam: 160, m: m1 }]} h={820} w={1100} rot={1} /></g>
    <g filter="url(#t2)"><Ov id="c4o" a={a} k={2} x={330} y={1240} s={2.95} expr={a > M.tres ? "surpresa" : "doce"} vira={0.5} olho={[18, lerp(-10, 6, lu)]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, lerp(-190, -160, lu)]} />
      <g transform={`translate(${330 + 108 * 2.95 + 200} ${1240 + lerp(-190, -160, lu) * 2.95 - 150}) scale(-1 1)`}><Lupa26 s={0.8} rot={-4 + 6 * lu} /></g></g>
  </V>;
};
// ---------------------------------------------------------------- P5 — perdendo a briga (o diabinho mexe no placar)
const cena5 = (a: number) => {
  const n = a < M.perd - 0.35 ? "0" : a < M.perd ? "1" : a < M.perd + 0.35 ? "5" : "9", p = pulso(a, [M.perd - 0.35, M.perd, M.perd + 0.35], 8);
  return <V>
    <Campo27 id="c5" />
    <g filter="url(#t2)"><g transform={`translate(1000 ${500 + 5 * p}) scale(${1.45 + 0.02 * p})`}><Placar30 nd={n} /></g>
      <Diabo26 x={1660} y={1120} s={1.9} espelha expr="ri" olho={[8, -6]} maoD={[158, -262 + 12 * p]} maoE={[-96, -90]} fase={a * 6} coroa={[4, -4, 8 + 5 * s_(a * 6)]} />
      <Ov id="c5o" a={a} k={1} x={280} y={1250} s={2.5} expr="triste" vira={0.5} olho={[20, -12]} maoE={[-34, -172]} maoD={[36, -176]} /></g>
  </V>;
};
// ---------------------------------------------------------------- P6 — esqueceu desse mundo (achados e perdidos)
const Mundo: React.FC<{ a: number }> = ({ a }) => <g transform={`rotate(${4 * s_(a * 2)})`}><circle r={190} fill="#7dbcd3" {...J27} strokeWidth={8} /><path d="M-150 -96 Q-90 -168 -20 -150 Q10 -110 -30 -80 Q-20 -30 -80 -10 Q-130 -30 -150 -96 Z M40 -40 Q100 -90 158 -60 Q176 10 130 70 Q90 90 70 40 Q30 10 40 -40 Z M-60 70 Q-10 50 20 96 Q0 160 -40 150 Q-80 120 -60 70 Z" fill="#a9c77f" {...J27} /><path d="M-66 14 q12 -14 26 0 M30 14 q12 -14 26 0" stroke={L} strokeWidth={8} strokeLinecap="round" fill="none" /><path d="M-30 62 Q0 40 30 62" stroke={L} strokeWidth={8} strokeLinecap="round" fill="none" /><path d="M-128 -140 Q-90 -176 -46 -182" stroke="#fffdf6" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.8} /></g>;
const cena6 = (a: number) => <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#fbe6b8" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 820`} stroke="#f3d596" strokeWidth={34} />)}<rect x={-200} y={820} width={2400} height={500} fill="#d9a566" /><path d="M-200 820 L2200 820" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform={`translate(1080 ${520 + 40 * (1 - salta(a, C.p6, 0.4, 1.2))})`}><Mundo a={a} /></g>
    <path d="M700 560 L1460 552 L1420 1000 L740 1004 Z" fill="#c99a5c" {...J27} strokeWidth={8} /><path d="M700 560 L620 640 L700 700 L712 610 Z M1460 552 L1540 636 L1456 694 L1448 610 Z" fill="#dcb277" {...J27} strokeWidth={7} /><text x={1080} y={760} fontFamily={FONTE.titulo} fontSize={104} fill={COR.tinta} textAnchor="middle">ACHADOS E</text><text x={1080} y={890} fontFamily={FONTE.titulo} fontSize={124} fill="#c8392b" textAnchor="middle">PERDIDOS</text>
    <Ov id="c6o" a={a} k={1} x={350} y={1250} s={2.6} expr="triste" vira={0.6} olho={[22, -4]} incl={6} maoE={[-52, -92]} maoD={[108, -170]} />
  </g>
</V>;
// ---------------------------------------------------------------- P7 — ESQUECE: a ovelha vira o placar em cima do diabinho
const cena7 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, HIT - 0.16, HIT + 0.02)), p = pulso(a, [HIT], 5);
  return <V>
    <Campo27 id="c7" />
    <g filter="url(#t2)">
      <Diabo26 x={1290} y={1090} s={1.9} ss={a > HIT ? [1.3, 0.62] : [1, 1]} expr={a > HIT ? "tonto" : "ri"} maoE={[-130, -70]} maoD={[130, -70]} fase={a * 6} />
      <g transform={`translate(${lerp(760, 1290, q)} ${lerp(560, a > HIT ? 700 : 660, q)}) rotate(${lerp(-26, 8, q) + 3 * p})`}><Placar30 nd="9" s={1.05} /></g>
      <Ov id="c7o" a={a} k={1} x={420} y={1240} s={2.8} ss={amassa(a, [HIT + 0.02], 0.12, 0.35)} expr="firme" vira={0.5} olho={[18, 0]} incl={lerp(-10, 9, q)} maoE={[lerp(-70, 60, q), lerp(-210, -170, q)]} maoD={[lerp(80, 124, q), lerp(-214, -150, q)]} />
    </g>
    {a >= HIT && <Impacto a={a} de={HIT} x={1290} y={860} r={420} n={14} />}{a >= HIT && a < HIT + 0.8 && <Poeira a={a} de={HIT} x={1290} y={1060} />}
    <Placa x={960} y={180} w={1160} rot={-2} linhas={[["*ESQUECE!*", 240]]} s={salta(a, HIT - 0.08, 0.2)} />
  </V>;
};
// ---------------------------------------------------------------- P8 — quatro motivos
const cena8 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={520} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((n) => { const e = salta(a, C.p8 + 0.06 + n * 0.22, 0.34, 1.3); return <g key={n} transform={`translate(${288 + n * 448} ${lerp(-520, 400, e)}) rotate(${(n - 1.5) * 1.6 + 2.2 * s_(a * 2.4 + n)}) scale(1.08)`}><path d="M-90 -290 L-90 -900 M90 -290 L90 -900" stroke="#b9793f" strokeWidth={12} /><path d="M-190 -290 L186 -296 L192 286 L-184 292 Z" fill={["#f6d27a", "#eaa48c", "#a9d6ea", "#b9d59a"][n]} {...J27} strokeWidth={7} /><path d="M-156 -186 L154 -190 L158 250 L-152 254 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-206} fontFamily={FONTE.titulo} fontSize={100} fill={COR.tinta} textAnchor="middle">{n + 1}</text>
    {n === 0 && <g transform="translate(2 44)"><Calendario30 riscados={14} a={a} s={0.62} titulo="" /></g>}
    {n === 1 && <g transform="translate(0 40) rotate(-24)"><path d="M-13 -20 L13 -20 L16 180 L-16 180 Z" fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M-104 -104 L104 -104 L104 -16 L-104 -16 Z" fill="#8a5631" {...J27} strokeWidth={7} /><path d="M-124 -114 L-92 -114 L-92 -6 L-124 -6 Z M92 -114 L124 -114 L124 -6 L92 -6 Z" fill="#f2c94c" {...J27} strokeWidth={6} /></g>}
    {n === 2 && [[-60, 90], [56, 96], [0, 20], [-54, -52], [62, -44]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(1.7)`}><Prata30 gira={0.3 * s_(a * 2 + i)} /></g>)}
    {n === 3 && <g transform="translate(2 34)"><PortaRetrato30 id="c8r" s={0.86} /></g>}
  </g>; })}
    <Ov id="c8o" a={a} k={1} x={lerp(330, 1560, suave(a, C.p8 + 0.2, C.p9))} y={1330} s={2.1} expr="surpresa" olho={[0, -20]} pulo={24 * abs(s_(a * 8))} maoE={[-60, -100]} maoD={[76, -206]} /></g>
</V>;
// ---------------------------------------------------------------- P9 — até os demônios já sabem
const cena9 = (a: number) => { const e = a > M.sabem - 0.5, es = suave(a, M.sabem - 0.2, M.sabem + 0.2); return <V>
  <Campo27 id="c9" />
  <g filter="url(#t2)">
    <g transform="translate(560 440) rotate(-3)"><path d="M0 -270 L0 -700" stroke="#b9793f" strokeWidth={14} /><Calendario30 riscados={8 + 10 * k01(a, C.p9, M.sabem)} a={a} s={1.35} /></g>
    <Diabo26 x={1270} y={1080} s={2.2} expr={e ? "medo" : "sonso"} olho={[-16, e ? -6 : 0]} maoE={e ? [-70, -200] : [-140, -100]} maoD={e ? [70, -200] : [130, -90]} fase={a * (e ? 14 : 5)} suor={e} />
    <Ov id="c9o" a={a} k={1} x={1690} y={1270} s={2.1} esp expr={e ? "ri" : "doce"} vira={0.6} olho={[20, -12]} maoE={[-52, -96]} maoD={[90, -180]} />
  </g>
  {es > 0 && <Balao x={1300} y={170} w={620} h={170} ponta={[1270, 430]} tam={92} txt={["AINDA *NÃO!*"]} s={es} />}
</V>; };
// ---------------------------------------------------------------- P10/P11 — o nome de uma pessoa
const cena10 = (a: number) => <V>
  <FundoRaios a={a} cx={1160} cy={520} /><ellipse cx={1160} cy={540} rx={760} ry={520} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1160 ${lerp(1500, 520, Easing.out(Easing.back(1.2))(k01(a, C.p10 - 0.05, M.nome)))})`}><Cracha30 s={1.75} rot={-3 + 2 * s_(a * 2.4)} /></g>
    <Ov id="cao" a={a} k={1} x={330} y={1250} s={2.7} expr="surpresa" vira={0.6} olho={[22, -10]} incl={5} maoE={[-46, -96]} maoD={[108, -176]} /></g>
  <Brilhos a={a} pts={[[720, 240, 32], [1640, 300, 34], [1560, 820, 28]]} />
</V>;
const cena11 = (a: number) => { const v = a > M.conhece - 0.06; return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#fbe6b8" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke="#f3d596" strokeWidth={34} />)}<ellipse cx={1180} cy={480} rx={620} ry={460} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1240 500) scale(${2.1 + 0.06 * pulso(a, [M.conhece], 6)})`}><PortaRetrato30 id="cbr" rot={3} /></g>
    <Bia id="cbb" a={a} k={3} x={720} y={1420} s={2.9} expr={v ? "espanto" : "calmo"} vira={0.6} olho={[12, 0]} maoE={[-56, -130]} maoD={v ? [16, -190] : [66, -130]} />
    <Ov id="cbo" a={a} k={1} x={290} y={1260} s={2.6} expr={v ? "fala" : "doce"} vira={v ? 0 : 0.6} olho={v ? [0, 0] : [22, -8]} maoE={[-56, -96]} maoD={v ? [96, -180 + 8 * s_(a * 10)] : [66, -110]} /></g>
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.04, 960, 540, 1010, 620), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.03, 960, 540, 1000, 560), tremor: (a) => tremor(a, [PET + 0.02], 13, 0.32), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: cena6 },
  { de: C.p7, cam: (a) => camEntre(a, HIT, HIT + 0.7, [1.0, 960, 540], [1.03, 1000, 540]), tremor: (a) => tremor(a, [HIT + 0.03], 12, 0.3), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.03), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1060, 560), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1060, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.perd - 0.4, txt: "DEUS TÁ *PERDENDO?*", ate: M.ou - 0.15 }, { t: M.esq - 0.05, txt: "ELE *ESQUECEU?*", ate: M.esc - 0.15 }, { t: M.conhece - 0.05, txt: "VOCÊ *CONHECE* ELA", ate: T.I1 - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "coral_brilho", forca: 0.5 }, { t: 0.1, sfx: "whoosh", forca: 0.4 }, { t: M.nao + 0.2, sfx: "risadinha", forca: 0.4 }, { t: PET - 0.05, sfx: "boing", forca: 0.55 }, { t: PET + 0.05, sfx: "whoosh", forca: 0.5 },
  { t: C.p4, sfx: "pagina", forca: 0.45 }, { t: M.ped, sfx: "marca_texto", forca: 0.4 }, ...[-0.35, 0, 0.35].map((d) => ({ t: M.perd + d, sfx: "pop", forca: 0.4 })), { t: C.p6 + 0.1, sfx: "tum", forca: 0.35 }, { t: HIT, sfx: "baque", forca: 0.6 },
  ...[0, 1, 2, 3].map((n) => ({ t: C.p8 + 0.26 + n * 0.22, sfx: "pop", forca: 0.35 })), { t: M.sabem - 0.15, sfx: "boing", forca: 0.4 }, { t: C.p10 + 0.05, sfx: "whoosh", forca: 0.4 }, { t: M.conhece, sfx: "ding", forca: 0.4 },
];
