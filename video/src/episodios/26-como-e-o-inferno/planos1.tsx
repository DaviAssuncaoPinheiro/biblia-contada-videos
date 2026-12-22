// Ep. 26 — PARTE 1: gancho (H1–H4). O "inferno que você imagina" é um teatrinho de papelão que DESABA em "Esquece!". Claro, engraçado, nada assustador.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, balanco, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { ANJO2, JESUS2 } from "../../estilo/v2/pessoa2";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Ceu2, Morro2, Nuvem2, Sol2, Tufos, Flores2, Arvore2 } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w, wf } from "./comum";
import { Balao, BibliaGrande, ChamaPapel, ChaveOuro, CoroaPapel, Corrente20, CUNHADO_PRE, Diabo26, Folha26, FundoRaios, Lupa26, Placa, Polo, Teatro26, TridentePapel, TronoPapelao } from "./kit26";

const L = MASC.linha, s_ = Math.sin;
const M = {
  inf: w("H1", "inferno"), fogo: w("H2", "fogo"), trid: w("H2", "tridente"), diabo: w("H2", "diabo"), trono: w("H2", "trono"), esq: w("H2", "Esquece"), la: w("H2", "Lá"), preso: w("H2", "preso"), ta: w("H2", "Tá"), ap: w("H2", "Apocalipse"), vinte: w("H2", "vinte"),
  quatro: w("H3", "quatro"), e: w("H3", "E"), prim: w("H3", "primeira"), vai: w("H3", "vai"), inf2: w("H3", "inferno"),
  q4: w("H4", "quarta"), joao: w("H4", "João"), tres: w("H4", "três"), voce: w("H4", "Você"), cor: w("H4", "cor"), nunca: w("H4", "nunca"), rep: w("H4", "reparou"),
};
const HIT = D(M.esq + 0.2);
const C = { p2: D(M.fogo - 0.62), p3: D(w("H2", "e") - 0.04), p4: D(M.esq - 0.04), p5: D(M.la - 0.08), p6: D(M.ta - 0.06), p7: D(T.H3 - 0.06), p8: D(M.e - 0.06), p9: D(T.H4 - 0.06), p10: D(M.voce - 0.08) };
export const Casco: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-34 -18 Q-34 -40 0 -40 Q34 -40 34 -18 L30 22 Q0 34 -30 22 Z" fill={MASC.casco} stroke={L} strokeWidth={5} /><path d="M0 -8 L0 26" stroke={L} strokeWidth={4.5} strokeLinecap="round" /></g>;

// ---------------------------------------------------------------- P1 — QUADRO 0 / CAPA: a ovelha com a Bíblia puxa a cortina do teatro
const cena1 = (a: number) => {
  const ab = 0.2 + 0.8 * Easing.out(Easing.cubic)(k01(a, 0.0, 1.0)), pux = suave(a, 0, 0.55), [sx, sy] = amassa(a, [0.12, M.inf], 0.03, 0.3);
  return <V>
    <g transform="translate(-150 -110) scale(1.2)"><Teatro26 a={a} abre={ab} id="t1">{[560, 760, 1300, 1500].map((x, i) => <g key={x} filter="url(#t2)" transform={`translate(${x} 880)`}><ChamaPapel a={a} seed={i * 2} s={1.15 + (i % 2) * 0.3} /></g>)}<g filter="url(#t2)"><g transform="translate(1040 870)"><TronoPapelao s={0.95} /></g></g></Teatro26></g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.22} />
    <g filter="url(#t2)">
      <Ov id="g1" a={a} k={1} x={500} y={1300} s={3.35} ss={[sx, sy]} expr={a > M.inf - 0.1 ? "surpresa" : "fala"} boca={a > M.inf ? 0 : boca(a, "H1")} vira={0.34} olho={[15, -8]} incl={-3 + 1.4 * s_(a * 3)} orelha={0.1} maoE={[-46, -100]} maoD={[lerp(112, 96, pux), lerp(-196, -138, pux)]} />
      <g transform={`translate(342 1010) rotate(${-10 + 2 * s_(a * 2.4)}) scale(0.62)`}><BibliaGrande abre={0} a={a} /></g>
      <path d={`M${lerp(872, 820, pux)} ${lerp(640, 836, pux)} Q${lerp(900, 960, pux)} 380 ${lerp(910, 1000, pux)} -60`} fill="none" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d={`M${lerp(872, 820, pux)} ${lerp(640, 836, pux)} Q${lerp(900, 960, pux)} 380 ${lerp(910, 1000, pux)} -60`} fill="none" stroke="#f2c94c" strokeWidth={11} strokeLinecap="round" />
      <Casco x={lerp(872, 820, pux)} y={lerp(646, 842, pux)} s={1.5} rot={-6} />
    </g>
    <Placa x={1356} y={296} w={1070} rot={-1.6 + 0.4 * s_(a * 1.8)} linhas={[["COMO É", 196], ["*O INFERNO?*", 208]]} s={1 + 0.04 * pulso(a, [M.inf], 6)} />
  </V>;
};

// ---------------------------------------------------------------- P2 — chamas de papel sobem em "fogo", tridentes em "tridente"
const cena2 = (a: number) => {
  const f = (i: number) => salta(a, M.fogo - 0.1 + i * 0.05, 0.34, 2), t = (i: number) => salta(a, M.trid - 0.06 + i * 0.07, 0.32, 1.8);
  return <V>
    <Teatro26 a={a} abre={1} id="t2" plateia>
      <g filter="url(#t2)">{[-1, 1].map((l, i) => <g key={l} transform={`translate(${960 + l * 380} ${lerp(1500, 960, t(i))})`}><TridentePapel s={1.55} rot={l * 11 + 2 * s_(a * 4 + i)} /></g>)}
        {[420, 640, 860, 1080, 1300, 1500].map((x, i) => f(i) > 0 && <g key={x} transform={`translate(${x} 940)`}><ChamaPapel a={a} seed={i * 1.9} s={1.5 + (i % 2) * 0.45} k={f(i)} palito={false} /></g>)}</g>
    </Teatro26>
  </V>;
};
// ---------------------------------------------------------------- P3 — o diabinho sobe no trono de papelão, de coroa, se achando
const cena3 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.25))(k01(a, C.p3, C.p3 + 0.5)), ri = pulso(a, [M.trono, M.trono + 0.28], 6);
  return <V>
    <g transform="translate(-410 -330) scale(1.42)"><Teatro26 a={a} abre={1} id="t3">
      <g filter="url(#t2)" transform={`translate(0 ${lerp(620, 0, sobe)})`}><g transform="translate(960 868)"><TronoPapelao s={1.12} /></g>
        <Diabo26 x={960} y={742 - 10 * ri} s={1.18} expr={a > M.trono - 0.1 ? "ri" : "sonso"} fase={a * 4} boca={0.4 + 0.5 * ri} maoE={[-150, -96]} maoD={[146, -196 - 26 * ri]} garraD coroa={[0, 0, -8 + 5 * s_(a * 5)]} />
        <g transform={`translate(${960 + 172} ${800 - 30 * ri})`}><TridentePapel s={0.98} rot={6} /></g></g>
      <g filter="url(#t2)">{[500, 690, 1240, 1430].map((x, i) => <g key={x} transform={`translate(${x} 930)`}><ChamaPapel a={a} seed={i * 1.9} s={1.25 + (i % 2) * 0.3} palito={false} /></g>)}</g>
    </Teatro26></g>
  </V>;
};
// ---------------------------------------------------------------- P4 — "ESQUECE!": o cenário tomba, o trono racha, ele cai sentado
const cena4 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, HIT - 0.12, HIT + 0.24)), c = Easing.in(Easing.quad)(k01(a, HIT - 0.02, HIT + 0.26)), chao = HIT + 0.26, [sx, sy] = amassa(a, [chao], 0.3, 0.45), cr = k01(a, HIT, HIT + 0.75);
  return <V>
    <g transform="translate(-190 -90) scale(1.2)"><Teatro26 a={a} abre={1} cai={q} id="t4">
      <g filter="url(#t2)"><g transform="translate(960 890)"><TronoPapelao s={1.08} quebra={c} /></g>
        {[430, 640, 1290, 1490].map((x, i) => <g key={x} transform={`translate(${x} 925) rotate(${(i < 2 ? -84 : 84) * Easing.in(Easing.quad)(k01(a, HIT - 0.05 + i * 0.05, HIT + 0.3 + i * 0.05))})`}><ChamaPapel a={a} seed={i} s={1.25} palito={false} /></g>)}
        <Diabo26 x={960} y={lerp(764, 930, c)} s={1.2} ss={[sx, sy]} expr={a < HIT ? "susto" : a < chao + 0.5 ? "tonto" : "susto"} fase={a * 5} maoE={[-130, a < chao ? -230 : -40]} maoD={[130, a < chao ? -230 : -40]} chifre={a > chao ? 16 : 0} />
        <g transform={`translate(${lerp(960, 1300, cr)} ${lerp(440, 900, cr * cr) - 260 * s_(Math.PI * cr)}) rotate(${lerp(-8, 372, cr)})`}><CoroaPapel s={1.2} /></g></g>
      <Poeira a={a} de={chao} x={960} y={920} s={2.6} />
    </Teatro26></g>
    {a >= HIT && <Impacto a={a} de={HIT} x={960} y={330} r={330} n={14} />}
    <Placa x={960} y={318} w={1200} rot={-2.4} linhas={[["*ESQUECE!*", 280]]} s={salta(a, HIT - 0.04, 0.2, 2.2)} />
  </V>;
};
// ---------------------------------------------------------------- P5 — "lá, ele é o preso": de gorro listrado, na corrente; o anjo com a chave
const Campo: React.FC<{ id: string }> = ({ id }) => <><Ceu2 id={id} /><Sol2 x={1640} y={190} r={74} /><Nuvem2 x={430} y={210} s={1.2} /><Nuvem2 x={1120} y={150} s={0.9} /><Morro2 id={`${id}a`} longe d="M-200 640 Q400 480 1000 610 T2200 560 L2200 1300 L-200 1300 Z" cor="#c9dcae" /><g filter="url(#t2)"><Arvore2 x={130} y={760} s={1.2} /><Arvore2 x={1830} y={740} s={1.1} seed={8} /></g><Morro2 id={`${id}b`} d="M-200 790 Q500 700 1100 780 T2200 750 L2200 1300 L-200 1300 Z" cor="#a9c77f" /><Tufos pts={[[90, 930], [820, 880], [1220, 960], [1800, 900]]} /><Flores2 pts={[[240, 980], [980, 1010], [1700, 1000]]} /></>;
const cena5 = (a: number) => {
  const cl = M.preso - 0.02, puxa = pulso(a, [cl, cl + 0.5], 5), y0 = 700;
  return <V>
    <Campo id="g5" />
    <g filter="url(#t2)">
      <Diabo26 x={640} y={1030} s={2.35} preso expr={a > cl ? "medo" : "bravo"} fase={a * 4} olho={[8, 0]} rot={3 * s_(a * 6) + 6 * puxa} maoE={[-120, -40]} maoD={[118, -50]} suor={a > cl + 0.3} />
      <Corrente20 a={a} cor="#c3ced3" corS="#8fa0a6" elo={54} pts={[[838, 880], [980, 965 - 60 * puxa], [1140, 940 - 90 * puxa], [1262, 735]]} />
      <Ps id="g5an" a={a} k={2} x={1440} y={1110} s={2.75} {...ANJO2} expr="sorri" vira={-0.4} maoE={[-66, -134]} maoD={[106, -226]} />
      <g transform={`translate(1738 ${y0 - 190}) rotate(${10 * s_(a * 3)})`}><ChaveOuro s={0.92} brilho={0.7} /></g>
    </g>
    <Placa x={620} y={146} w={1080} rot={-1.6} linhas={[["ELE É *O PRESO*", 170]]} s={salta(a, cl - 0.04, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P6 — "Tá escrito: Apocalipse 20" + Jesus
const cena6 = (a: number) => {
  const ent = Easing.out(Easing.cubic)(k01(a, C.p6 - 0.08, C.p6 + 0.28)), m1 = suave(a, M.vinte - 0.05, M.vinte + 0.35), m2 = suave(a, M.vinte + 0.3, M.vinte + 0.7), ap = salta(a, M.ap, 0.3);
  return <V>
    <FundoRaios a={a} cx={700} cy={540} /><ellipse cx={700} cy={560} rx={860} ry={600} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(${lerp(-700, 650, ent)} 546)`}><Folha26 titulo="APOCALIPSE 20" linhas={[{ txt: "“PRENDEU O DRAGÃO,", tam: 112, m: m1 }, { txt: "QUE É O DIABO,", tam: 112 }, { txt: "*E O AMARROU.*”", tam: 150, m: m2 }]} h={820} w={1060} /></g>
    <g filter="url(#t2)"><Ps id="g6j" a={a} k={3} x={1555} y={1330} s={3.05} esp {...JESUS2} expr="fala" boca={boca(a, "H2")} vira={0.4} incl={2 * s_(a * 2.3)} maoD={[lerp(70, 116, ap), lerp(-140, -224, ap)]} dedoD maoE={[-60, -134]} /></g>
    <Brilhos a={a} pts={[[1230, 140, 34], [90, 560, 26], [1260, 900, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- P7 — 4 placas descem no palco por cordas
const cena7 = (a: number) => <V>
  <Teatro26 a={a} abre={1} cena="vazio" id="t7">
    <g filter="url(#t2)">{[0, 1, 2, 3].map((i) => { const t = M.quatro - 0.16 + i * 0.13, k = Easing.out(Easing.back(1.4))(k01(a, t, t + 0.36)), x = 480 + i * 322, y = lerp(-420, 420, k), ult = i === 3, r = balanco(a, [t + 0.3], 7, 1.6, 2.4); return <g key={i} transform={`translate(${x} ${y}) rotate(${r} 0 -900)`}>
      <path d="M-92 -160 L-92 -900 M92 -160 L92 -900" stroke={L} strokeWidth={14} /><path d="M-92 -160 L-92 -900 M92 -160 L92 -900" stroke="#e8c98a" strokeWidth={6} />
      {ult && <ellipse rx={230} ry={260} fill="#fff1b8" opacity={0.6 + 0.35 * s_(a * 8)} filter="url(#bri2)" />}
      <path d="M-136 -164 L134 -170 L138 166 L-132 170 Z" fill={["#f6d27a", "#a9d2df", "#b5d08d", "#ee8468"][i]} stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d="M-116 -144 L114 -149 L118 146 L-112 150 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.4} />
      <text y={98} fontFamily={FONTE.titulo} fontSize={280} fill="#fffaf0" stroke={L} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">{i + 1}</text></g>; })}
      <Ov id="g7o" a={a} k={1} x={960} y={1150} s={1.7} expr={a > M.quatro + 0.3 ? "feliz" : "surpresa"} olho={[0, -20]} incl={2 * s_(a * 3)} maoE={[-92, -150]} maoD={[92, -150]} pulo={16 * Math.abs(s_(a * 5.4))} /></g>
  </Teatro26></V>;
// ---------------------------------------------------------------- P8 — "vai pro inferno!": o cunhado grita, a ovelha voa pra trás
const cena8 = (a: number) => {
  const g = M.vai - 0.04, k = salta(a, g, 0.24, 2), sopro = suave(a, g, g + 0.35), tr = a > g ? 5 * s_(a * 46) * Math.exp(-1.2 * (a - g)) : 0;
  return <V>
    <Campo id="g8" />
    <g filter="url(#t2)">
      <path d="M-100 700 L2100 690 L2100 740 L-100 750 Z" fill="#d9a566" stroke={L} strokeWidth={5} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-40 + i * 134} 560 L${10 + i * 134} 528 L${60 + i * 134} 560 L${60 + i * 134} 820 L${-40 + i * 134} 820 Z`} fill={i % 2 ? "#f1d9a6" : "#ead0a0"} stroke={L} strokeWidth={4.5} strokeLinejoin="round" />)}
      <Ps id="g8c" a={a} k={3} x={1500 + tr} y={1310} s={3.1} esp {...CUNHADO_PRE} expr={a > g ? "clama" : "firme"} boca={a > g ? 0.5 + 0.5 * Math.abs(s_(a * 16)) : 0} vira={0.45} incl={a > g ? 7 : 0} maoD={[lerp(80, 128, sopro), lerp(-130, -226, sopro)]} dedoD maoE={[-62, -96]} frente={<Polo />} />
      <Ov id="g8o" a={a} k={1} x={lerp(500, 400, sopro)} y={1260} s={2.75} rot={lerp(0, -9, sopro)} expr={a > g ? "surpresa" : a > M.prim ? "triste" : "doce"} vira={0.45} olho={[16, -6]} orelha={0.6 * sopro} maoE={[-70, lerp(-70, -120, sopro)]} maoD={[lerp(66, 104, sopro), lerp(-70, -140, sopro)]} />
    </g>
    {a > g && <Impacto a={a} de={g} x={760} y={290} r={420} n={14} />}
    <Balao x={650} y={240} w={1120} h={310} txt={["*VAI PRO INFERNO!*"]} tam={148} ponta={[1376, 560]} s={k} rot={-2 + tr * 0.25} />
  </V>;
};
// ---------------------------------------------------------------- P9 — João 3:16 com um pedaço tapado
const POSTIT: React.FC<{ a: number }> = ({ a }) => <g transform={`rotate(${-3 + 1.5 * s_(a * 4)})`}><path d="M-250 -78 L246 -86 L252 74 L-244 82 Z" fill="#f7d24a" stroke={L} strokeWidth={6} strokeLinejoin="round" /><text y={58} fontFamily={FONTE.titulo} fontSize={170} fill="#c8392b" textAnchor="middle">? ? ?</text></g>;
const cena9 = (a: number) => {
  const ent = Easing.out(Easing.back(1.2))(k01(a, C.p9 - 0.06, C.p9 + 0.34)), lu = suave(a, M.joao - 0.2, M.tres + 0.25), pl = pulso(a, [M.tres + 0.2], 5);
  return <V>
    <FundoRaios a={a} cx={1160} cy={540} cor="#dcebe4" cor2="#bfe0d6" /><ellipse cx={1160} cy={560} rx={860} ry={600} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(1190 ${lerp(1500, 546, ent)})`}><Folha26 titulo="JOÃO 3:16" linhas={[{ txt: "DEUS AMOU O MUNDO DE TAL", tam: 84 }, { txt: "MANEIRA QUE DEU O SEU FILHO...", tam: 74 }, { txt: " ", tam: 90 }]} h={850} w={1080} rot={1.2} /><g transform={`translate(0 262) scale(${1 + 0.08 * pl})`}><POSTIT a={a} /></g></g>
    <g transform={`translate(${lerp(500, 1190, lu)} ${lerp(420, 806, lu)})`} filter="url(#t2)"><Lupa26 s={1.24} rot={lerp(-20, 6, lu)} /></g>
    <g filter="url(#t2)"><Ov id="g9o" a={a} k={2} x={310} y={1230} s={2.9} expr="surpresa" vira={0.5} olho={[17, 4]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -78]} maoD={[104, -150]} /></g>
  </V>;
};
// ---------------------------------------------------------------- P10 — ela recita de cor, de olho fechado… e abre o olho em "nunca reparou"
const cena10 = (a: number) => {
  const ab = a > M.nunca - 0.05, z = suave(a, M.nunca - 0.1, M.nunca + 0.4), rec = ["DEUS AMOU", "O MUNDO", "DE TAL", "MANEIRA…"];
  return <V>
    <Campo id="g10" /><ellipse cx={960} cy={700} rx={820} ry={560} fill="#fff1b8" opacity={0.5 + 0.4 * z} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ov id="g10o" a={a} k={1} x={lerp(620, 700, z)} y={1330} s={lerp(3.2, 3.6, z)} expr={ab ? "surpresa" : "reza"} vira={ab ? 0 : 0.2} incl={ab ? 0 : 6 * s_(a * 4.2)} olho={[0, 0]} maoE={ab ? [-60, -140] : [-12, -104]} maoD={ab ? [60, -140] : [12, -104]} orelha={ab ? 0.2 : 0} /></g>
    {!ab && <Balao x={1360} y={380} w={900} h={420} txt={[rec.slice(0, 2).join(" "), rec.slice(2).join(" ")]} tam={112} ponta={[850, 610]} s={salta(a, C.p10 + 0.08, 0.26)} rot={-1 + s_(a * 3)} />}
    {ab && <Placa x={1400} y={400} w={880} rot={-1.8} linhas={[["VOCÊ NUNCA", 170], ["*REPAROU*", 226]]} s={salta(a, M.nunca, 0.24)} />}
    {ab && <g transform={`translate(1440 ${820 + 8 * s_(a * 3)}) scale(${salta(a, M.rep - 0.1, 0.3)})`} filter="url(#t2)"><g transform="rotate(-4) scale(1.05)"><POSTIT a={a} /></g></g>}
  </V>;
};

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1040, 540), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: cena3 },
  { de: C.p4, cam: (a) => camEntre(a, HIT, HIT + 0.8, [1.0, 960, 540], [1.04, 960, 560]), tremor: (a) => tremor(a, [HIT + 0.16], 15, 0.36), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 860, 560), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.05), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1080, 520), tremor: (a) => tremor(a, [M.vai], 9, 0.28), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1080, 600), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.04), cena: cena10 },
];
export const APOIO_1: Ap[] = [
  { t: M.fogo - 0.05, txt: "FOGO, *TRIDENTE*...", ate: M.diabo - 0.1 }, { t: M.diabo - 0.05, txt: "E O *DIABO NO TRONO*", ate: M.esq - 0.1 }, { t: M.quatro - 0.05, txt: "*4 COISAS* QUE A BÍBLIA DIZ", ate: M.e - 0.08 }, { t: M.q4 - 0.05, txt: "A 4ª TÁ *ESCONDIDA* AQUI", ate: M.voce - 0.08 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "pano", forca: 0.4 }, { t: M.fogo - 0.08, sfx: "pop", forca: 0.4 }, { t: M.trid - 0.04, sfx: "pop", forca: 0.4 }, { t: C.p3 + 0.05, sfx: "whoosh", forca: 0.35 }, { t: M.trono, sfx: "risadinha", forca: 0.35 }, { t: HIT, sfx: "papel_arranca", forca: 0.6 }, { t: HIT + 0.2, sfx: "baque", forca: 0.6 }, { t: HIT + 0.55, sfx: "boing", forca: 0.35 },
  { t: M.preso, sfx: "cadeado", forca: 0.55 }, { t: M.preso + 0.5, sfx: "corrente", forca: 0.3 }, { t: C.p6, sfx: "pagina", forca: 0.45 }, { t: M.vinte, sfx: "marca_texto", forca: 0.45 }, { t: M.vinte + 0.34, sfx: "marca_texto", forca: 0.4 }, { t: M.quatro - 0.1, sfx: "pop", forca: 0.4 }, { t: M.quatro + 0.3, sfx: "pop", forca: 0.4 }, { t: M.vai, sfx: "tum", forca: 0.5 }, { t: C.p9, sfx: "pagina", forca: 0.4 }, { t: M.tres + 0.2, sfx: "ding", forca: 0.35 }, { t: M.nunca, sfx: "pop", forca: 0.4 },
];
void INI; void wf;
