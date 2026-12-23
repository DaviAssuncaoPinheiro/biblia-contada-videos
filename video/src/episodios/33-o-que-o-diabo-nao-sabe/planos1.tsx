// Ep. 33 — PARTE 1: gancho (H1–H4). Quadro 0: o Diabinho de olho gigante na lupa, olhando pra VOCÊ, com a sua ficha na mão.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Cadeado33, Campo27, Coracao32, Diabo26, Ficha33, Folha26, FundoRaios, J27, Lupa26, Pensa33, Placa, PortaRetrato30, Sala33 } from "./kit33";
import { PELE } from "../../estilo/v2/pessoa2";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  sabe: w("H1", "sabe"), tudo: w("H1", "tudo"), nao: w("H1", "Não"), tem: w("H1", "Tem"), ideia: w("H1", "ideia"), ta: w("H1", "Tá"), reis: w("H1", "Reis"), nove: w("H1", "nove"),
  dentro: w("H2", "dentro"), lendo: w("H2", "lendo"), esc: w("H2", "Esquece"),
  quatro: w("H3", "quatro"), prim: w("H3", "primeira"), cab: w("H3", "cabeça"), agora: w("H3", "agora"),
  quarta: w("H4", "quarta"), sentiu: w("H4", "sentiu"), ele: w("H4", "ele"), nunca: w("H4", "nunca"), sentir: w("H4", "sentir"),
};
const HIT = D(M.esc + 0.14), NAO = D(M.nao + 0.06);
const C = { p2: D(M.nao - 0.1), p3: D(M.tem - 0.02), p4: D(M.ta - 0.06), p5: D(T.H2 - 0.06), p6: D(M.esc - 0.08), p7: D(T.H3 - 0.06), p8: D(M.prim - 0.16), p9: D(T.H4 - 0.06), p10: D(M.ele - 0.14) };

/** olho enorme do Diabinho dentro da lupa (lente raio 130) */
export const OlhoLupa: React.FC<{ a: number }> = ({ a }) => { const px = 26 * s_(a * 2.6), py = 10 * s_(a * 1.9); return <g><circle r={128} fill="#4a3a56" /><ellipse rx={96} ry={104} fill="#ffe9a8" stroke={L} strokeWidth={7} /><circle cx={px} cy={py} r={40} fill={L} /><circle cx={px + 14} cy={py - 15} r={13} fill="#fffdf6" /><path d="M-118 -74 Q0 -128 118 -52 L126 -128 L-126 -128 Z" fill="#4a3a56" /><path d="M-112 -72 Q0 -122 112 -52" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; };

// ---------------------------------------------------------------- P1 — QUADRO 0: ele tá te olhando
export const cena1 = (a: number) => { const z = Easing.out(Easing.quad)(k01(a, -0.2, C.p2)); return <V>
  <g transform="translate(-300 -260) scale(1.3)"><Campo27 id="c1" /></g>
  <g filter="url(#t2)">
    <Diabo26 x={1130} y={1420 + 6 * s_(a * 3)} s={lerp(3.3, 3.5, z)} expr="sonso" olho={[-6 + 8 * s_(a * 2.6), 2]} maoE={[-196, -96]} maoD={[118, -96]} fase={a * 5} garraD />
    <g transform={`translate(${1246 + 5 * s_(a * 2.2)} ${lerp(784, 742, z)})`}><Lupa26 s={1.75} rot={4 * s_(a * 2.2)}><OlhoLupa a={a} /></Lupa26></g>
    <Ov id="c1o" a={a} k={1} x={330} y={1300} s={2.75} expr="surpresa" vira={0.4} olho={[18, -8]} pulo={12 * abs(s_(a * 7))} maoE={[-70, -196 + 8 * s_(a * 14)]} maoD={[92, -186 + 8 * s_(a * 14 + 1)]} />
  </g>
  <Placa x={440} y={186} w={760} rot={-2} linhas={[["ELE SABE", 104], ["*TUDO?*", 156]]} s={0.98 + 0.06 * pulso(a, [M.tudo], 6)} />
</V>; };
// ---------------------------------------------------------------- P2 — NÃO: a ficha só tem "?"
const cena2 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={520} />
  <g filter="url(#t2)">
    <g transform={`translate(1190 ${lerp(760, 610, salta(a, C.p2, 0.3, 1.4))}) rotate(${3 + 1.5 * s_(a * 5)})`}><Ficha33 s={1.34} k={k01(a, C.p2 + 0.02, C.p2 + 0.5) * 4} /></g>
    <Diabo26 x={1700} y={1180} s={1.75} espelha expr="susto" olho={[8, -2]} maoE={[-96, -236]} maoD={[130, -190]} fase={a * 11} suor />
    <Ov id="c2o" a={a} k={1} x={360} y={1290} s={2.9} expr="ri" vira={0.5} pulo={20 * abs(s_(a * 9))} maoE={[-84, -200]} maoD={[112, -196]} />
  </g>
  {a >= NAO && <Impacto a={a} de={NAO} x={440} y={210} r={330} n={12} />}
  <Placa x={440} y={210} w={620} rot={-3} linhas={[["*NÃO!*", 220]]} s={salta(a, NAO - 0.08, 0.2)} />
</V>;
// ---------------------------------------------------------------- P3 — ele não faz ideia
const cena3 = (a: number) => <V>
  <g transform="translate(-240 -240) scale(1.24)"><Campo27 id="c3" /></g>
  <g filter="url(#t2)">
    <Diabo26 x={1230} y={1180} s={2.75} rot={3 * s_(a * 3)} expr="tonto" maoE={[-150, -90]} maoD={[60 + 6 * s_(a * 12), -268]} fase={a * 6} suor />
    {[[-330, -560, 0], [330, -640, 1.4], [10, -900, 2.6]].map(([x, y, f], i) => <g key={i} transform={`translate(${1230 + x} ${1180 + y + 16 * s_(a * 4 + f)}) rotate(${10 * s_(a * 3 + f)}) scale(${salta(a, C.p3 + 0.1 + i * 0.22, 0.3)})`}><text fontFamily={FONTE.titulo} fontSize={250} fill="#d8392b" stroke="#fffaf0" strokeWidth={22} paintOrder="stroke" textAnchor="middle" y={80}>?</text></g>)}
    <Ov id="c3o" a={a} k={1} x={390} y={1270} s={2.8} expr={a > M.ideia - 0.2 ? "ri" : "firme"} vira={0.6} olho={[20, -6]} maoE={[-58, -92]} maoD={a > M.ideia - 0.2 ? [30, -196] : [108, -178]} />
  </g>
</V>;
// ---------------------------------------------------------------- P4 — 1 Reis 8:39
const cena4 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p4 - 0.08, C.p4 + 0.32)), m1 = suave(a, M.reis - 0.1, M.reis + 0.6); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1230 ${lerp(1500, 548, ent)})`}><Folha26 titulo="1 REIS 8:39" linhas={[{ txt: "SÓ DEUS SABE", tam: 136 }, { txt: "*O CORAÇÃO*", tam: 170, m: m1 }]} h={820} w={1120} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="c4o" a={a} k={2} x={320} y={1240} s={2.9} expr={a > M.nove - 0.3 ? "doce" : "surpresa"} vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.6)} maoE={[-46, -120]} maoD={a > M.nove - 0.3 ? [44, -122] : [112, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P5 — ele dentro da sua cabeça, lendo
const cena5 = (a: number) => { const ab = salta(a, C.p5 + 0.12, 0.4, 1.1), vira = k01(a, M.lendo, M.lendo + 0.25); return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <g filter="url(#t2)">
    {/* cabeção de perfil frontal, com a tampa aberta */}
    <path d="M620 1200 Q640 1010 860 980 L1420 980 Q1640 1010 1660 1200 Z" fill="#e58a3c" {...J27} strokeWidth={9} /><path d="M1010 900 L1270 900 L1290 1030 Q1140 1090 990 1030 Z" fill="#c98f66" {...J27} strokeWidth={8} />
    <path d="M740 470 C740 860 900 985 1140 985 C1380 985 1540 860 1540 470 Z" fill={PELE.morena} {...J27} strokeWidth={10} />
    <path d="M740 470 C738 560 720 600 690 610 C650 600 650 700 700 716 Q740 724 760 700 M1540 470 C1542 560 1560 600 1590 610 C1630 600 1630 700 1580 716 Q1540 724 1520 700" fill={PELE.morena} {...J27} strokeWidth={9} />
    <path d="M905 690 q50 -40 100 0 M1275 690 q50 -40 100 0" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" /><ellipse cx={955} cy={740} rx={30} ry={36} fill={L} /><ellipse cx={1325} cy={740} rx={30} ry={36} fill={L} /><circle cx={966} cy={726} r={10} fill="#fffdf6" /><circle cx={1336} cy={726} r={10} fill="#fffdf6" /><path d="M1060 868 Q1140 846 1220 868" stroke={L} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M744 470 C760 150 960 60 1140 60 C1320 60 1520 150 1536 470 Z" fill="#fff3d6" {...J27} strokeWidth={10} />
    {/* o Diabinho de poltrona, lendo o jornal */}
    <g transform="translate(1140 520)"><path d="M-190 -30 Q-196 -270 0 -280 Q196 -270 190 -30 Z" fill="#7fa36b" {...J27} strokeWidth={8} /><Diabo26 x={0} y={0} s={1.05} expr="sonso" olho={[-8 + 16 * vira, 6]} maoE={[-124, -96]} maoD={[124, -96]} fase={a * 4} garraE garraD /><path d="M-236 -60 Q-240 -110 -196 -112 Q-160 -112 -160 -70 L-160 0 L-230 0 Z M236 -60 Q240 -110 196 -112 Q160 -112 160 -70 L160 0 L230 0 Z" fill="#95b980" {...J27} strokeWidth={7} />
      <g transform={`translate(0 ${-58 + 4 * s_(a * 3)})`}><path d="M-134 -64 L0 -52 L134 -64 L134 56 L0 68 L-134 56 Z" fill="#fffaf0" {...J27} strokeWidth={6} /><path d="M0 -52 L0 68" stroke={L} strokeWidth={5} /><text x={-68} y={-6} fontFamily={FONTE.titulo} fontSize={40} fill={L} textAnchor="middle">SEUS</text><text x={68} y={-6} fontFamily={FONTE.titulo} fontSize={29} fill="#c8392b" textAnchor="middle">SEGREDOS</text><path d="M-112 18 L-22 24 M-112 38 L-40 42 M22 24 L112 18 M22 42 L96 38" stroke="#b9a98c" strokeWidth={6} strokeLinecap="round" /></g></g>
    <path d="M744 470 Q1140 540 1536 470 L1530 520 Q1140 596 750 520 Z" fill="#3a2a22" {...J27} strokeWidth={8} />
    <g transform={`translate(${1536 + 130 * ab} ${470 - 60 * ab}) rotate(${62 * ab})`}><path d="M-792 0 C-776 -330 -576 -424 -396 -424 C-216 -424 -16 -330 0 0 Q-396 70 -792 0 Z" fill="#3a2a22" {...J27} strokeWidth={10} opacity={ab > 0.02 ? 1 : 1} /></g>
    <Ov id="c5o" a={a} k={1} x={330} y={1290} s={2.7} expr="surpresa" vira={0.6} olho={[22, -16]} incl={4} maoE={[-46, -170]} maoD={[54, -172]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — ESQUECE: a ovelha tranca a tampa e ele voa
const cena6 = (a: number) => { const q = k01(a, HIT, HIT + 0.6), p = pulso(a, [HIT], 5), h = Easing.in(Easing.quad)(k01(a, HIT - 0.14, HIT)); return <V>
  <Campo27 id="c6" />
  <g filter="url(#t2)">
    <Diabo26 x={lerp(1240, 1900, q)} y={lerp(640, 760, q) - 620 * 4 * q * (1 - q) * 0.7} s={1.5} rot={540 * q} expr={q > 0 ? "tonto" : "susto"} maoE={[-150, -200]} maoD={[150, -200]} fase={a * 12} />
    <g transform={`translate(1130 ${1080 + 8 * p})`}><path d="M-430 220 Q-420 20 -230 -10 L230 -10 Q420 20 430 220 Z" fill="#e58a3c" {...J27} strokeWidth={9} /><path d="M-330 -420 C-330 -100 -190 20 0 20 C190 20 330 -100 330 -420 Z" fill={PELE.morena} {...J27} strokeWidth={10} /><path d="M-190 -210 q46 -38 92 0 M98 -210 q46 -38 92 0" stroke={L} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-90 -86 Q0 -20 90 -86" stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${lerp(-150, 0, h)}) rotate(${lerp(-10, 0, h)})`}><path d="M-346 -410 C-346 -640 -170 -730 0 -730 C170 -730 346 -640 346 -410 Q0 -350 -346 -410 Z" fill="#3a2a22" {...J27} strokeWidth={10} /><path d="M-230 -590 Q-160 -670 -50 -684" stroke="#6b5344" strokeWidth={16} strokeLinecap="round" fill="none" /></g>{a > HIT && <g transform="translate(0 -380)"><Cadeado33 s={salta(a, HIT, 0.22, 2) * 1.25} /></g>}</g>
    <Ov id="c6o" a={a} k={1} x={400} y={1250} s={2.7} ss={amassa(a, [HIT + 0.02], 0.12, 0.35)} expr="firme" vira={0.5} olho={[18, -6]} incl={lerp(-10, 8, h)} maoE={[-66, -110]} maoD={[lerp(60, 124, h), lerp(-230, -190, h)]} />
  </g>
  {a >= HIT && <Impacto a={a} de={HIT} x={1130} y={680} r={400} n={14} />}{a >= HIT && a < HIT + 0.8 && <Poeira a={a} de={HIT} x={1130} y={1060} />}
  <Placa x={960} y={176} w={1160} rot={-2} linhas={[["*ESQUECE!*", 236]]} s={salta(a, HIT - 0.08, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P7 — quatro coisas trancadas
const cena7 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={520} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((n) => { const e = salta(a, C.p7 + 0.06 + n * 0.22, 0.34, 1.3); return <g key={n} transform={`translate(${288 + n * 448} ${lerp(-520, 400, e)}) rotate(${(n - 1.5) * 1.6 + 2.2 * s_(a * 2.4 + n)}) scale(1.08)`}><path d="M-90 -290 L-90 -900 M90 -290 L90 -900" stroke="#b9793f" strokeWidth={12} /><path d="M-190 -290 L186 -296 L192 286 L-184 292 Z" fill={["#a9d6ea", "#f6d27a", "#b9d59a", "#eaa48c"][n]} {...J27} strokeWidth={7} /><path d="M-156 -186 L154 -190 L158 250 L-152 254 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-206} fontFamily={FONTE.titulo} fontSize={100} fill={L} textAnchor="middle">{n + 1}</text>
    {n === 0 && <g transform="translate(6 0)"><Pensa33 id="c7p" s={0.42} ponta={[-150, 360]}><text y={56} fontFamily={FONTE.titulo} fontSize={190} fill="#5f8fb0" textAnchor="middle">...</text></Pensa33></g>}
    {n === 1 && <g transform="translate(0 20)"><path d="M-116 -84 Q0 -124 116 -84 Q140 0 110 62 Q30 92 -30 74 L-84 124 L-76 58 Q-140 10 -116 -84 Z" fill="#fffdf6" {...J27} strokeWidth={7} /><text y={42} fontFamily={FONTE.titulo} fontSize={136} fill="#d8392b" textAnchor="middle">!</text></g>}
    {n === 2 && <g transform="translate(2 34)"><PortaRetrato30 id="c7r" s={0.86} /></g>}
    {n === 3 && <g transform="translate(0 20)"><Coracao32 s={0.95} bate={0.5 + 0.5 * s_(a * 8)} /></g>}
    <g transform="translate(0 270)"><Cadeado33 s={0.78 * salta(a, C.p7 + 0.4 + n * 0.22, 0.24, 2)} /></g></g>; })}
    <Diabo26 x={lerp(400, 1500, suave(a, C.p7 + 0.3, C.p8))} y={1220} s={1.55} expr="esforco" olho={[0, -14]} maoE={[-70, -330]} maoD={[70, -330]} fase={a * 12} suor />
    <Ov id="c7o" a={a} k={1} x={1720} y={1250} s={1.75} esp expr="ri" vira={0.4} olho={[14, -4]} pulo={14 * abs(s_(a * 8))} maoE={[-56, -96]} maoD={[80, -196]} /></g>
</V>;
// ---------------------------------------------------------------- P8 — a primeira tá na sua cabeça agora
const cena8 = (a: number) => { const v = a > M.cab - 0.1, tr = suave(a, M.agora - 0.3, M.agora); return <V>
  <g transform="translate(-240 -240) scale(1.24)"><Campo27 id="c8" /></g>
  <g filter="url(#t2)">
    <Diabo26 x={1640} y={1200} s={2.1} espelha expr={tr > 0.6 ? "susto" : "sonso"} olho={[10, -10]} maoE={[-96, -80]} maoD={[tr > 0.6 ? 130 : 96, -276]} fase={a * 6} />
    <g transform={`translate(1090 ${330 + 8 * s_(a * 2.4)})`}><Pensa33 id="c8p" s={1.16} ponta={[-400, 300]} tranca={tr}><g transform="translate(0 10)"><text y={70} fontFamily={FONTE.titulo} fontSize={250} fill="#5f8fb0" textAnchor="middle">{".".repeat(1 + (Math.floor(a * 4) % 3))}</text></g></Pensa33></g>
    <Ov id="c8o" a={a} k={1} x={470} y={1330} s={3.2} expr={v ? "fala" : "doce"} vira={v ? 0 : 0.5} olho={v ? [0, 0] : [16, -16]} maoE={[-60, -96]} maoD={v ? [92, -176 + 8 * s_(a * 10)] : [30, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — uma coisa que você já sentiu
const Peito: React.FC<{ a: number; x: number; y: number; k: number }> = ({ a, x, y, k }) => <g transform={`translate(${x} ${y})`} opacity={k}><circle r={230 + 14 * s_(a * 5)} fill="#ffe08a" opacity={0.75} filter="url(#bri2)" /><Coracao32 s={0.7} bate={0.5 + 0.5 * s_(a * 6)} /></g>;
const cena9 = (a: number) => { const q = suave(a, M.quarta, M.sentiu + 0.1); return <V>
  <Sala33 janela={1610} />
  <ellipse cx={1010} cy={620} rx={820} ry={620} fill="#fff3bf" opacity={0.85 * q} filter="url(#bri2)" />
  <g filter="url(#t2)"><Bia id="c9b" a={a} k={2} x={1010} y={1480} s={3.3} expr={q > 0.4 ? "sorri" : "calmo"} vira={0} maoE={[-24, -132]} maoD={[26, -128]} />
    <Ov id="c9o" a={a} k={1} x={360} y={1270} s={2.7} expr={q > 0.4 ? "doce" : "surpresa"} vira={0.6} olho={[20, -12]} incl={4} maoE={[-46, -96]} maoD={[108, -170]} /></g>
  <Peito a={a} x={1010} y={860} k={q} /><Brilhos a={a} pts={[[690, 300, 32], [1330, 250, 34], [1380, 760, 28]]} />
</V>; };
// ---------------------------------------------------------------- P10 — e ele nunca vai sentir (do lado de fora do vidro)
const cena10 = (a: number) => { const n = a > M.nunca; return <V>
  <Sala33 janela={null} />
  <ellipse cx={620} cy={620} rx={700} ry={560} fill="#fff3bf" opacity={0.9} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(1390 440)"><rect x={-370} y={-370} width={740} height={760} fill="#bfe0ec" {...J27} strokeWidth={10} /><clipPath id="c10v"><rect x={-364} y={-364} width={728} height={748} /></clipPath><g clipPath="url(#c10v)"><path d="M-370 250 Q-120 170 80 240 T370 210 L370 400 L-370 400 Z" fill="#b9d59a" {...J27} /><Diabo26 x={10} y={470} s={2.35} rot={3 * s_(a * 2)} expr={n ? "medo" : "sonso"} olho={[-14, 4]} maoE={[-118, -196]} maoD={[118, -196]} fase={a * 4} /><ellipse cx={-10} cy={70} rx={110} ry={60} fill="#fffdf6" opacity={0.5 + 0.2 * s_(a * 3)} /></g><path d="M-250 -330 L-330 -210 M-150 -340 L-340 -70" stroke="#fffdf6" strokeWidth={16} strokeLinecap="round" opacity={0.8} /><path d="M0 -370 L0 -330 M-370 0 L-340 0 M370 0 L340 0" stroke={L} strokeWidth={10} /><rect x={-370} y={-370} width={740} height={760} fill="none" stroke="#fffaf0" strokeWidth={26} /><rect x={-386} y={-386} width={772} height={792} fill="none" {...J27} strokeWidth={8} /><path d="M-420 404 L420 404 L410 446 L-410 446 Z" fill="#fffaf0" {...J27} strokeWidth={7} /></g>
    <Bia id="c10b" a={a} k={2} x={690} y={1400} s={2.8} expr="sorri" maoE={[-24, -132]} maoD={[26, -128]} />
    <Ov id="c10o" a={a} k={1} x={280} y={1250} s={2.4} expr={n ? "doce" : "surpresa"} vira={0.6} olho={[22, -8]} maoE={[-46, -96]} maoD={[96, -150]} /></g>
  <Peito a={a} x={690} y={860} k={0.95} />
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1120, 600), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.03, 960, 540, 1000, 540), tremor: (a) => tremor(a, [NAO + 0.02], 12, 0.3), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1140, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.08, 960, 540, 1120, 420), cena: cena5 },
  { de: C.p6, cam: (a) => camEntre(a, HIT, HIT + 0.7, [1.0, 960, 540], [1.03, 1000, 540]), tremor: (a) => tremor(a, [HIT + 0.03], 12, 0.3), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.03), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 860, 540), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1000, 600), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena10 },
];
export const APOIO_1: Ap[] = [
  { t: M.ideia - 0.5, txt: "NÃO FAZ *IDEIA*", ate: M.ta - 0.12 }, { t: M.lendo - 0.05, txt: "ELE *LÊ* A SUA MENTE?", ate: M.esc - 0.15 }, { t: M.sentiu - 0.05, txt: "VOCÊ JÁ *SENTIU*", ate: M.ele - 0.18 }, { t: M.nunca - 0.05, txt: "ELE? *NUNCA*", ate: T.I1 - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "boing", forca: 0.45 }, { t: M.tudo, sfx: "pop", forca: 0.35 }, { t: NAO, sfx: "baque", forca: 0.55 }, ...[0, 1, 2].map((i) => ({ t: C.p3 + 0.16 + i * 0.22, sfx: "pop", forca: 0.35 })), { t: C.p4, sfx: "pagina", forca: 0.45 }, { t: M.reis, sfx: "marca_texto", forca: 0.4 },
  { t: C.p5 + 0.14, sfx: "whoosh", forca: 0.4 }, { t: M.lendo, sfx: "papel_arranca", forca: 0.3 }, { t: HIT, sfx: "cadeado", forca: 0.6 }, { t: HIT + 0.06, sfx: "whoosh", forca: 0.45 }, ...[0, 1, 2, 3].map((n) => ({ t: C.p7 + 0.26 + n * 0.22, sfx: "pop", forca: 0.35 })),
  { t: M.agora - 0.02, sfx: "cadeado", forca: 0.45 }, { t: M.sentiu - 0.1, sfx: "coracao", forca: 0.5 }, { t: M.nunca, sfx: "vento_seco", forca: 0.3 },
];
void Ps; void Balao;
