// Ep. 33 — PARTE 5, item 3 "QUEM VOCÊ VAI SER" (I3–I3g): o broto e a árvore · Gideão no lagar · o anjo · HOJE × AMANHÃ · 32.000 → 300 ·
// trombeta e jarro · Isaías 46:10 · a foto velha · os crachás de ERRO e o nome novo.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Borboleta } from "../25-quem-ja-morreu/elenco7";
import { Binoculo } from "../25-quem-ja-morreu/elenco5";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ANJO33, Balao, Bia, Cadeado33, Campo27, Diabo26, Feixe33, Ficha33, FundoRaios, GIDEAO33, J27, Jarro33, JESUS2, Lagar33, LuzMao30, Lupa26, MaoDeus30, Placa, Rafa, Ref26, Sala33, Trombeta33 } from "./kit33";
import { Amanhecer5, Arvore5, Cacho5, Erro5, Livro5, Muro5, Pedrinha5, PernasSentado5, Regador5, Soldado5, Vaso5 } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  sabe: w("I3", "sabe"), quem: w("I3", "quem"), voce: w("I3", "você"), ser: w("I3", "ser"),
  esc: w("I3b", "escondido"), bat: w("I3b", "batendo"), medo: w("I3b", "medo"), inim: w("I3b", "inimigos"), e: w("I3b", "E"), anjo: w("I3b", "anjo"), apar: w("I3b", "apareceu"), oi: w("I3b", "oi"), homem: w("I3b", "homem"), valente: w("I3b", "valente"),
  val: w("I3c", "Valente"), ele: w("I3c", "Ele"), tesc: w("I3c", "escondido"), ele2: w("I3c", "Ele", 2), resp: w("I3c", "respondeu"), minha: w("I3c", "minha"), fraca: w("I3c", "fraca"), eu: w("I3c", "e"), menor: w("I3c", "menor"),
  hoje: w("I3d", "hoje"), deus: w("I3d", "Deus"), tava: w("I3d", "Tava"), amanha: w("I3d", "amanhã"),
  trinta: w("I3e", "trinta"), sold: w("I3e", "soldados"), deus2: w("I3e", "Deus"), deixou: w("I3e", "deixou"), trez: w("I3e", "trezentos"), esse: w("I3e", "E", 2), venceu: w("I3e", "venceu"), com: w("I3e", "com"), tromb: w("I3e", "trombeta"), jarro: w("I3e", "jarro"),
  so: w("I3f", "só"), conta: w("I3f", "conta"), final: w("I3f", "final"), comeco: w("I3f", "começo"), diabo: w("I3f", "O", 2), nao: w("I3f", "não"), eleF: w("I3f", "Ele"), foto: w("I3f", "foto"), antiga: w("I3f", "antiga"),
  chamar: w("I3g", "chamar"), pelo: w("I3g", "pelo"), erro: w("I3g", "erro"), lembra: w("I3g", "lembra"), deusG: w("I3g", "Deus"), chamando: w("I3g", "chamando"), nome: w("I3g", "nome"),
};
const C = {
  p1: INI.i3, p2: D(M.quem - 0.08), p3: D(T.I3b - 0.06), p4: D(M.bat - 0.08), p5: D(M.medo - 0.1), p6: D(M.e - 0.06), p7: D(M.oi - 0.1), p8: D(T.I3c - 0.06), p9: D(M.ele2 - 0.08), p10: D(M.minha - 0.08), p11: D(M.eu - 0.08),
  p12: D(T.I3d - 0.06), p13: D(M.tava - 0.08), p14: D(T.I3e - 0.06), p15: D(M.deus2 - 0.08), p16: D(M.esse - 0.08), p17: D(M.com - 0.08), p18: D(T.I3f - 0.06), p19: D(M.so - 0.08), p20: D(M.diabo - 0.08), p21: D(M.eleF - 0.08),
  p22: D(T.I3g - 0.06), p23: D(M.lembra - 0.06), p24: D(M.chamando - 0.1),
};
const HIT = D(M.jarro);
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const Txt: React.FC<{ x: number; y: number; t: string; tam: number; cor?: string; s?: number }> = ({ x, y, t, tam, cor = "#d8392b", s = 1 }) => s <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}><text fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#fffaf0" strokeWidth={tam * 0.1} paintOrder="stroke" textAnchor="middle" y={tam * 0.34}>{t}</text></g>;
const Galhos: React.FC = () => <g><Binoculo />{[-1, 1].map((l) => <path key={l} d={`M${l * 34} -14 q${l * 26} -30 ${l * 14} -52 q${-l * 30} 6 ${-l * 26} 36 Z`} fill="#8fb36b" stroke={L} strokeWidth={4} />)}</g>;

// ---------------------------------------------------------------- P1 — o Diabinho encara o brotinho: não faz ideia
const c1 = (a: number) => <V>
  <g transform="translate(-240 -240) scale(1.24)"><Campo27 id="p5a" /></g>
  <g filter="url(#t2)">
    <g transform="translate(940 990)"><Vaso5 a={a} tag="VOCÊ" s={1.7} /></g>
    <Diabo26 x={1560} y={1100} s={2.1} espelha rot={-6 * suave(a, C.p1, C.p1 + 0.8)} expr={a > M.sabe ? "tonto" : "sonso"} olho={[10, 8]} maoE={[-116, -90]} maoD={[132, -200]} fase={a * 6} garraD />
    <g transform={`translate(${1345 + 8 * s_(a * 3)} ${660 + 10 * s_(a * 2.3)})`}><Lupa26 s={0.95} rot={8}><circle r={128} fill="#e4f1f5" /><Txt x={0} y={0} t="?" tam={200} /></Lupa26></g>
    <g transform="translate(330 1000)"><path d="M-190 0 L190 0 L200 220 L-200 220 Z" fill="#b9793f" {...J27} strokeWidth={7} /><path d="M-194 70 L194 70 M-197 145 L197 145" stroke={L} strokeWidth={5} /></g>
    <Ov id="p5o1" a={a} k={1} x={330} y={1000} s={2.5} expr="doce" vira={0.6} olho={[20, 4]} maoE={[-60, -96]} maoD={[112, -212]} objD={<g transform="scale(0.9)"><Regador5 a={a} /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P2 — quem você vai ser: a árvore de amanhã aparece; ele não vê
const c2 = (a: number) => { const t = salta(a, M.voce - 0.12, 0.5, 1.3); return <V>
  <FundoRaios a={a} cx={960} cy={430} /><Luz x={960} y={450} rx={600} ry={460} />
  <path d="M-200 920 Q500 870 960 910 T2120 900 L2120 1300 L-200 1300 Z" fill="#a9c77f" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform="translate(960 712)"><g transform={`scale(${t})`} opacity={k01(a, M.voce - 0.12, M.voce + 0.1)}><Arvore5 a={a} s={1.18} /></g></g>
    <g transform="translate(960 1010)"><Vaso5 a={a} s={1.5} /></g>
    <Diabo26 x={1680} y={1110} s={1.75} expr="tonto" maoE={[-40, -200]} maoD={[60, -264]} fase={a * 8} suor />
    <Ov id="p5o2" a={a} k={1} x={330} y={1150} s={2.35} expr={a > M.voce ? "ri" : "surpresa"} vira={0.6} olho={[22, -14]} pulo={a > M.voce ? 16 * abs(s_(a * 8)) : 0} maoE={[-84, -190]} maoD={[112, -186]} />
  </g>
  {t > 0.5 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${[610, 1330, 1240][i] + 40 * s_(a * 2.2 + i * 2)} ${[430, 300, 640][i] + 30 * s_(a * 3 + i)})`} filter="url(#t2)"><Borboleta a={a} k={i * 2} s={1.5} cor={["#f2b934", "#7fc4de", "#e2705a"][i]} /></g>)}
  <Brilhos a={a} pts={[[640, 260, 34], [1320, 520, 30], [1450, 200, 38], [700, 720, 26]]} />
</V>; };

// ---------------------------------------------------------------- Gideão dentro do lagar (fundo → ele → frente)
const Campo: React.FC<{ id: string }> = ({ id }) => <g transform="translate(-160 -200) scale(1.18)"><Campo27 id={id} /></g>;
const Palha: React.FC<{ a: number; de: number; x: number; y: number }> = ({ a, de, x, y }) => { const p = k01(a, de, de + 0.6); return a < de || p >= 1 ? null : <g>{Array.from({ length: 9 }, (_, i) => { const g = -Math.PI * (0.08 + i * 0.105), r = 90 + 260 * p + (i % 3) * 40; return <path key={i} transform={`translate(${x + r * Math.cos(g) * 1.3} ${y + r * Math.sin(g) + 240 * p * p}) rotate(${i * 50 + 300 * p})`} d="M-24 0 L24 0" stroke={i % 2 ? "#d8b04e" : "#f2c94c"} strokeWidth={11} strokeLinecap="round" />; })}</g>; };
// P3 — escondido: espiando de um lado e do outro; a ovelha de vigia
const c3 = (a: number) => { const lado = a < M.esc + 0.45 ? -1 : 1, sobe = salta(a, C.p3 + 0.05, 0.4, 1.4); return <V>
  <Campo id="p5b" />
  <g filter="url(#t2)">
    <g transform="translate(1100 840) scale(1.12)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g3" a={a} k={2} {...GIDEAO33} x={1100} y={lerp(1540, 1290, sobe)} s={2.4} expr="espanto" vira={lado * 0.9} maoE={[-84, -196]} maoD={[84, -196]} />
    <g transform="translate(1100 840) scale(1.12)"><Lagar33 parte="frente" /></g>
    <Cacho5 x={640} y={840} s={1.3} /><Cacho5 x={1600} y={830} s={1.2} />
    <Ov id="p5o3" a={a} k={1} x={300} y={1150} s={2.35} expr="firme" vira={-0.5 + 0.3 * s_(a * 2.6)} maoE={[-20, -188]} maoD={[30, -188]} objFrente={<g transform="translate(-4 -189) scale(1.15)"><Galhos /></g>} />
  </g>
</V>; };
// P4 — batendo trigo dentro do tanque
const BAT = [0, 1, 2, 3, 4, 5].map((i) => M.bat + 0.05 + i * 0.5);
const c4 = (a: number) => { const u = a < M.bat ? 1 : abs(Math.cos(((a - M.bat - 0.05) / 0.5) * Math.PI)); return <V>
  <Campo id="p5c" />
  <g filter="url(#t2)">
    <g transform="translate(1180 880) scale(1.25)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g4" a={a} k={2} {...GIDEAO33} x={1190} y={1370} s={2.7} expr={s_(a * 2.4) > 0.3 ? "espanto" : "firme"} vira={s_(a * 2.4) > 0.3 ? 0.8 : -0.2} maoE={[-92, -186]} maoD={[lerp(52, 112, u), lerp(-160, -318, u)]}
      objD={<g transform={`rotate(${lerp(122, -18, u)})`}><path d="M0 14 L0 -118" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d="M0 14 L0 -118" stroke="#b9793f" strokeWidth={11} strokeLinecap="round" /></g>} />
    <g transform="translate(1180 880) scale(1.25)"><Lagar33 parte="frente" /></g>
    <g transform="translate(1470 915)"><Feixe33 s={1.2} rot={94} /></g><g transform="translate(1390 960)"><Feixe33 s={1.05} rot={70} /></g>
    <Cacho5 x={620} y={880} s={1.4} />
    <Ov id="p5o4" a={a} k={1} x={300} y={1170} s={2.4} expr="surpresa" vira={0.6} olho={[22, -6]} maoE={[-60, -96]} maoD={[92, -170]} objD={<g transform="rotate(16)"><Feixe33 s={0.55} /></g>} />
  </g>
  {BAT.map((t, i) => <Palha key={i} a={a} de={t} x={1250} y={800} />)}
</V>; };
// P5 — com medo dos inimigos: só os olhos de fora; lá longe eles passam
const c5 = (a: number) => { const desce = suave(a, C.p5, C.p5 + 0.35), psiu = a > M.inim - 0.2; return <V>
  <Campo id="p5d" />
  <g filter="url(#t2)">
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1420 + i * 112 - 110 * (a - C.p5)} ${560 + (i % 2) * 20})`}><Soldado5 a={a} f={i * 2} anda s={0.95} cor="#8a6bab" /></g>)}
    <g transform="translate(900 850) scale(1.15)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g5" a={a} k={2} {...GIDEAO33} x={900} y={lerp(1320, 1490, desce)} s={2.5} expr="espanto" vira={0.7} maoE={[-84, -200 - 40 * (1 - desce)]} maoD={[84, -200 - 40 * (1 - desce)]} />
    <g transform="translate(900 850) scale(1.15)"><Lagar33 parte="frente" /></g>
    <Cacho5 x={430} y={850} s={1.3} />
    <path transform={`translate(1070 ${560 + 30 * desce})`} d="M0 -22 q18 28 0 40 q-18 -12 0 -40 Z" fill="#bfdcea" stroke={L} strokeWidth={4} />
    <Ov id="p5o5" a={a} k={1} x={270} y={1160} s={2.3} expr={psiu ? "firme" : "medo"} vira={psiu ? 0.1 : 0.6} olho={[18, -8]} maoE={[-60, -96]} maoD={psiu ? [8, -166] : [96, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6/P7 — o anjo sentado na borda
const AnjoBorda: React.FC<{ a: number; id: string; x: number; y: number; s: number; expr: "sorri" | "fala"; maoE: [number, number]; maoD: [number, number]; boca?: number }> = ({ id, x, y, s, ...p }) => <g>
  <clipPath id={`${id}cl`}><rect x={x - 700} y={-400} width={1400} height={y + 400} /></clipPath>
  <g clipPath={`url(#${id}cl)`}><Ps id={id} k={3} {...ANJO33} x={x} y={y + 138 * s} s={s} vira={-0.55} {...p} /></g>
  <g transform={`translate(${x} ${y}) scale(${s / 2.3})`}><PernasSentado5 a={p.a} /></g>
</g>;
const c6 = (a: number) => { const ap = salta(a, M.anjo - 0.06, 0.45, 1.3), viu = a > M.apar; return <V>
  <Campo id="p5e" />
  <Luz x={1420} y={520} rx={520 * ap} ry={560 * ap} />
  <g filter="url(#t2)">
    <g transform="translate(940 850) scale(1.15)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g6" a={a} k={2} {...GIDEAO33} x={800} y={1330} s={2.45} expr={viu ? "espanto" : "firme"} vira={viu ? 0.9 : -0.6} maoE={viu ? [-112, -250] : [-80, -186]} maoD={viu ? [70, -262] : [80, -186]} />
    <g transform="translate(940 850) scale(1.15)"><Lagar33 parte="frente" /></g>
    <Cacho5 x={470} y={850} s={1.3} />
    {a > M.anjo - 0.06 && <g transform={`translate(0 ${lerp(-500, 0, ap)})`}><AnjoBorda a={a} id="p5an6" x={1440} y={830} s={2.25} expr="sorri" maoE={[-92, -206]} maoD={[104, -240 + 14 * s_(a * 8)]} /></g>}
    <Ov id="p5o6" a={a} k={1} x={250} y={1150} s={2.2} expr={viu ? "ri" : "firme"} vira={0.6} olho={[22, -10]} maoE={[-60, -96]} maoD={viu ? [96, -196] : [60, -150]} />
  </g>
  {a >= M.anjo && <Impacto a={a} de={M.anjo} x={1440} y={420} r={300} n={12} />}
  <Brilhos a={a} pts={[[1150, 260, 34], [1750, 340, 32], [1780, 720, 26]]} />
</V>; };
const c7 = (a: number) => <V>
  <Campo id="p5f" />
  <Luz x={1400} y={560} rx={700} ry={640} />
  <g filter="url(#t2)">
    <g transform="translate(640 900) scale(1.1)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g7" a={a} k={2} {...GIDEAO33} x={520} y={lerp(1590, 1500, suave(a, M.valente - 0.1, M.valente + 0.3))} s={2.4} expr="espanto" vira={0.9} maoE={[-84, -190]} maoD={[84, -190]} />
    <g transform="translate(640 900) scale(1.1)"><Lagar33 parte="frente" /></g>
    <AnjoBorda a={a} id="p5an7" x={1460} y={880} s={2.75} expr="fala" boca={boca(a, "I3b")} maoE={[-118, -210]} maoD={[108, -208]} />
    <Ov id="p5o7" a={a} k={1} x={150} y={1150} s={1.85} expr="ri" vira={0.6} olho={[22, -10]} pulo={14 * abs(s_(a * 8))} maoE={[-70, -190]} maoD={[96, -196]} />
  </g>
  <Balao x={700} y={380} w={820} h={340} tam={130} ponta={[1230, 500]} txt={["HOMEM", "*VALENTE!*"]} s={salta(a, M.homem - 0.12, 0.3)} />
</V>;
// ---------------------------------------------------------------- P8 — Valente?! ele tava escondido (o Diabinho anota MEDROSO)
const c8 = (a: number) => { const eu = a > M.ele - 0.08, ri = a > M.tesc - 0.1; return <V>
  <Campo id="p5h" />
  <g filter="url(#t2)">
    <g transform="translate(760 880) scale(1.1)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g8" a={a} k={2} {...GIDEAO33} x={750} y={1370} s={2.6} expr="espanto" vira={eu ? 0 : -1} incl={eu ? -4 : -8} maoE={[-84, -186]} maoD={eu ? [8, -196] : [84, -186]} dedoD={false} />
    <g transform="translate(760 880) scale(1.1)"><Lagar33 parte="frente" /></g>
    <g transform={`translate(1530 ${lerp(1300, 540, salta(a, M.tesc - 0.2, 0.35, 1.2))}) rotate(${4 + 2 * s_(a * 5)})`}><Ficha33 nome="GIDEÃO" v={["?", "?", a > M.tesc + 0.15 ? "MEDROSO" : "", "?"]} s={0.95} /></g>
    <Diabo26 x={1780} y={1180} s={1.75} espelha expr={ri ? "ri" : "sonso"} olho={[8, 0]} maoE={[-96, -130]} maoD={[140, -240]} garraD fase={a * 9} />
    <Ov id="p5o8" a={a} k={1} x={200} y={1140} s={2.05} expr={eu ? "surpresa" : "feliz"} vira={0.6} olho={[20, -8]} maoE={[-60, -96]} maoD={[108, -168]} />
  </g>
  {!eu && <Txt x={390} y={420} t="?" tam={230} s={salta(a, M.val - 0.05, 0.3)} />}
</V>; };
// P9 — ele mesmo respondeu (Jz 6)
const c9 = (a: number) => <V>
  <Campo id="p5i" />
  <g filter="url(#t2)">
    <g transform="translate(820 940) scale(1.3)"><Lagar33 parte="fundo" /></g>
    <Ps id="p5g9" a={a} k={2} {...GIDEAO33} x={800} y={1570} s={3.3} expr="fala" boca={boca(a, "I3c")} vira={0.35} incl={-3 + 2 * s_(a * 3)} maoE={[-88, -188]} maoD={[6, -184]} />
    <g transform="translate(820 940) scale(1.3)"><Lagar33 parte="frente" /></g>
    <Ov id="p5o9" a={a} k={1} x={1680} y={1180} s={2.1} esp expr="doce" vira={0.5} olho={[18, -8]} maoE={[-60, -96]} maoD={[60, -150]} />
  </g>
  <Ref26 x={1450} y={300} txt="JUÍZES 6:12" s={1.35 * salta(a, C.p9 + 0.2, 0.3)} rot={3} />
</V>;
// P10 — a família mais fraca: todo mundo pequenininho, magrinho, sem conseguir erguer o peso
const c10 = (a: number) => { const cai = a > M.fraca - 0.05, f = (i: number) => (cai ? 0 : 1) * (10 * abs(s_(a * 9 + i))); return <V>
  <Campo id="p5j" />
  <g filter="url(#t2)">
    <path d="M1240 940 L1520 600 L1800 940 Z" fill="#e8cfa0" {...J27} strokeWidth={8} /><path d="M1452 940 L1520 760 L1590 940 Z" fill="#b8734a" {...J27} strokeWidth={6} /><path d="M1520 600 L1520 540" stroke={L} strokeWidth={9} /><path d={`M1520 545 q40 ${-10 + 6 * s_(a * 5)} 80 4 l-78 34 Z`} fill="#e2705a" {...J27} />
    {[{ x: 560, s: 1.35, t: "#b98bb0", m: true }, { x: 800, s: 1.45, t: "#7fa36b" }, { x: 1040, s: 1.25, t: "#6f93b8" }, { x: 1240, s: 0.9, t: "#e2705a" }].map((p, i) => <Ps key={i} id={`p5f${i}`} a={a} k={i + 3} x={p.x} y={990 - f(i)} s={p.s} larg={0.8} tunica={p.t} faixa="#8a5631" mulher={p.m} cabeloTipo={p.m ? "longo" : "curto"} barba={i === 1 ? "longa" : "nenhuma"} cabelo={i === 1 ? "#d8d2c8" : "#6b3f24"} barbaCor="#d8d2c8" expr={cai ? "triste" : "firme"} maoE={i < 3 ? [i === 0 ? -60 : -110, cai ? -90 : -180] : [-50, -120]} maoD={i < 3 ? [i === 2 ? 60 : 110, cai ? -90 : -180] : [50, -120]} />)}
    <g transform={`translate(800 ${cai ? 950 : 990 - 180 * 1.45 - f(0)}) rotate(${cai ? 3 : 2 * s_(a * 9)})`}><path d="M-330 0 L330 0" stroke={L} strokeWidth={20} strokeLinecap="round" />{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 330} 0)`}><circle r={44} fill="#8d929e" {...J27} strokeWidth={6} /><circle r={14} fill="#6b6f7a" /></g>)}</g>
    <Ov id="p5o10" a={a} k={1} x={230} y={1120} s={2} expr={cai ? "triste" : "surpresa"} vira={0.6} olho={[22, -4]} maoE={[-60, -96]} maoD={[96, -170]} />
  </g>
  {cai && <Poeira a={a} de={M.fraca} x={800} y={970} />}
</V>; };
// P11 — o menor da casa: a régua na parede
const c11 = (a: number) => <V>
  <Sala33 janela={null} cor={["#f6e3b2", "#eed59a"]} />
  <g filter="url(#t2)">
    <g transform="translate(1000 0)"><path d="M-46 250 L46 250 L46 1000 L-46 1000 Z" fill="#fffaf0" {...J27} strokeWidth={6} />{Array.from({ length: 19 }, (_, i) => <path key={i} d={`M-46 ${270 + i * 40} l${i % 4 === 0 ? 58 : 32} 0`} stroke={L} strokeWidth={6} />)}</g>
    <Ps id="p5ir1" a={a} k={4} x={1330} y={1090} s={2.15} larg={1.25} tunica="#6f93b8" faixa="#5e4a36" barba="cheia" barbaCor="#4a2f1f" cabelo="#4a2f1f" cabeloTipo="curto" expr="sorri" vira={-0.6} maoE={[-90, -200]} maoD={[90, -200]} />
    <Ps id="p5ir2" a={a} k={5} x={1680} y={1090} s={1.95} larg={1.2} tunica="#7fa36b" faixa="#8a5631" barba="curta" barbaCor="#2f2119" cabelo="#2f2119" cabeloTipo="curto" expr="sorri" vira={-0.6} />
    <Ps id="p5g11" a={a} k={2} {...GIDEAO33} x={760} y={1090} s={1.35} expr="triste" vira={0.4} incl={4} maoE={[-52, -110]} maoD={[52, -110]} />
    <path d={`M700 ${1090 - 372 * 1.35 - 6} L1040 ${1090 - 372 * 1.35 - 6}`} stroke="#d8392b" strokeWidth={12} strokeDasharray="26 16" strokeLinecap="round" />
    <Ov id="p5o11" a={a} k={1} x={320} y={1140} s={2.2} expr="doce" vira={0.6} olho={[20, -2]} maoE={[-60, -96]} maoD={[120, -150 + 6 * s_(a * 6)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P12 — Deus não tava falando do Gideão DE HOJE
const c12 = (a: number) => <V>
  <Muro5 />
  <Luz x={1150} y={430} rx={430} ry={470} o={0.55 + 0.35 * suave(a, M.deus, M.hoje)} cor="#fffdf0" />
  <g filter="url(#t2)">
    <Ps id="p5g12" a={a} k={2} {...GIDEAO33} x={760} y={1120} s={1.9} expr="triste" vira={0.5} incl={6} ss={[1, 1 - 0.02 * abs(s_(a * 9))]} maoE={[-26, -150]} maoD={[30, -150]} objD={<g transform="translate(-14 20) rotate(8)"><Feixe33 s={0.55} /></g>} />
    <Ps id="p5an12" a={a} k={3} {...ANJO33} x={1620} y={1150} s={2.15} expr="sorri" vira={-0.7} maoE={[-132, -262 + 8 * s_(a * 4)]} maoD={[62, -130]} dedoD={false} />
    <Ov id="p5o12" a={a} k={1} x={230} y={1140} s={2.05} expr="triste" vira={0.6} olho={[20, -4]} maoE={[-60, -96]} maoD={[64, -110]} />
  </g>
  <Placa x={760} y={300} w={640} rot={-3} linhas={[["DE *HOJE*", 120]]} s={salta(a, M.hoje - 0.25, 0.25)} />
</V>;
// P13 — PLANO-CHAVE: a luz no muro mostra o Gideão DE AMANHÃ
const c13 = (a: number) => { const sob = Easing.out(Easing.back(1.2))(k01(a, C.p13 + 0.05, C.p13 + 0.7)); return <V>
  <Muro5 />
  <g transform="translate(1300 560)"><Luz x={0} y={0} rx={560} ry={620} o={1} cor="#ffe9a0" />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + a * 9})`} d="M0 0 L-40 -760 L40 -760 Z" fill="#fff6cf" opacity={0.6 * sob} />)}<ellipse rx={400} ry={500} fill="#fff3bf" stroke="#e8ad35" strokeWidth={10} /></g>
  <g filter="url(#t2)">
    <clipPath id="p5cl13"><ellipse cx={1300} cy={560} rx={520} ry={620} /></clipPath>
    <g transform={`translate(0 ${lerp(420, 0, sob)})`} opacity={k01(a, C.p13, C.p13 + 0.3)}>
      <Ps id="p5g13" a={a} k={2} {...GIDEAO33} manto={{ tipo: "capa", cor: "#c8392b", cor2: "#9a2f24" }} larg={1.18} x={1300} y={1040} s={2.3} expr="firme" vira={-0.2} maoE={[-96, -130]} maoD={[92, -238]} objD={<g transform="translate(0 4)"><Trombeta33 s={0.72} rot={-18} /></g>} />
    </g>
    <Ps id="p5g13b" a={a} k={4} {...GIDEAO33} x={620} y={1140} s={1.7} expr="espanto" vira={0.9} incl={-6} maoE={[-70, -130]} maoD={[76, -168]} />
    <Ov id="p5o13" a={a} k={1} x={230} y={1150} s={2.05} expr="surpresa" vira={0.7} olho={[24, -14]} incl={-4} maoE={[-60, -96]} maoD={[108, -186]} />
  </g>
  <Placa x={620} y={300} w={820} rot={-3} linhas={[["DE *AMANHÃ*", 120]]} s={salta(a, M.amanha - 0.6, 0.25)} />
  <Brilhos a={a} pts={[[950, 200, 40], [1760, 260, 42], [1800, 760, 32], [920, 820, 28], [1640, 920, 30]]} />
</V>; };
// ---------------------------------------------------------------- P14 — 32.000 soldados
const Tropa: React.FC<{ a: number }> = ({ a }) => <g>{Array.from({ length: 5 }, (_, l) => Array.from({ length: 17 - (l % 2) }, (_, c) => <g key={`${l}-${c}`} transform={`translate(${40 + c * 116 + (l % 2) * 58} ${560 + l * 112})`}><Soldado5 a={a} f={c * 1.3 + l * 2} s={0.78 + l * 0.07} cor={["#c8674c", "#6f93b8", "#7fa36b"][(c + l) % 3]} /></g>))}</g>;
const c14 = (a: number) => <V>
  <Campo id="p5k" />
  <g filter="url(#t2)">
    <Tropa a={a} />
    <Ov id="p5o14" a={a} k={1} x={230} y={1180} s={2.1} expr="surpresa" vira={0.6} olho={[22, -6]} maoE={[-84, -186]} maoD={[108, -180]} />
  </g>
  <Placa x={1360} y={270} w={760} rot={-2} linhas={[["*32.000*", 190]]} s={salta(a, M.trinta - 0.15, 0.3) * (1 + 0.05 * pulso(a, [M.sold], 6))} />
</V>;
// P15 — Deus deixou só 300: a fila vai embora, a ovelha dá tchau
const c15 = (a: number) => { const k = Easing.inOut(Easing.quad)(k01(a, M.deixou - 0.1, M.trez)), n = a >= M.trez ? 300 : Math.round((32000 - (32000 - 300) * k) / 100) * 100; return <V>
  <Campo id="p5l" />
  <g filter="url(#t2)">
    {[0, 1, 2].map((l) => Array.from({ length: 12 }, (_, c) => <g key={`${l}${c}`} transform={`translate(${620 + c * 150 + l * 60 + (a - C.p15) * (230 + l * 40)} ${640 + l * 130}) `}><Soldado5 a={a} f={c + l * 3} anda s={1 + l * 0.14} cor={["#c8674c", "#6f93b8", "#7fa36b"][(c + l) % 3]} /></g>))}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${600 + i * 150} ${1060 - (i % 2) * 26})`}><Soldado5 a={a} f={i * 2} s={1.9} cor="#c8674c" /></g>)}
    <Ov id="p5o15" a={a} k={1} x={270} y={1150} s={2.35} expr="ri" vira={0.5} olho={[20, -6]} maoE={[-60, -96]} maoD={[100 + 26 * s_(a * 10), -232]} />
  </g>
  <Placa x={1360} y={270} w={760} rot={-2} linhas={[[a >= M.trez ? "*300*" : n.toLocaleString("pt-BR"), 190]]} s={1 + 0.14 * pulso(a, [M.trez], 6)} />
  {a >= M.trez && <Impacto a={a} de={M.trez} x={1360} y={270} r={420} n={12} />}
</V>; };
// ---------------------------------------------------------------- P16 — amanhecer: o medroso na frente dos 300
const Acampa: React.FC<{ a: number; foge?: number }> = ({ a, foge = -1 }) => <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1130 + i * 210} ${870 + (i % 2) * 46})`}><path d="M-70 0 L0 -96 L70 0 Z" fill={i % 2 ? "#b98bb0" : "#8a6bab"} {...J27} /><path d="M-18 0 L0 -44 L18 0 Z" fill="#5e4a78" {...J27} /></g>)}
  {[0, 1, 2, 3, 4, 5].map((i) => { const d = foge >= 0 ? foge * (330 + i * 40) : 0; return <g key={i} transform={`translate(${1170 + i * 126 + d} ${930 + (i % 3) * 26}) rotate(${foge >= 0 ? 12 : 0})`}><Soldado5 a={a} f={i * 2} s={0.62} anda={foge >= 0} lanca={foge < 0} cor="#8a6bab" /></g>; })}</g>;
const c16 = (a: number) => { const ven = salta(a, M.venceu - 0.1, 0.4, 1.4); return <V>
  <Amanhecer5 a={a} />
  <g filter="url(#t2)">
    <Acampa a={a} />
    <path d="M-200 700 Q260 560 700 690 Q980 800 1120 1300 L-200 1300 Z" fill="#a9c77f" {...J27} strokeWidth={7} />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${70 + i * 92} ${672 + (i < 4 ? -10 * i : (i - 6) * 20 + 0)})`}><Soldado5 a={a} f={i * 1.7} s={0.95} cor={["#c8674c", "#6f93b8", "#7fa36b"][i % 3]} /></g>)}
    <Ps id="p5g16" a={a} k={2} {...GIDEAO33} manto={{ tipo: "capa", cor: "#c8392b", cor2: "#9a2f24" }} larg={1.15} x={720} y={1180} s={2.3} expr={ven > 0.5 ? "sorri" : "firme"} vira={0.6} maoE={[-70, -130]} maoD={[lerp(80, 104, ven), lerp(-150, -316, ven)]} objD={<Trombeta33 s={0.65} rot={-20} />} />
    <Ov id="p5o16" a={a} k={1} x={240} y={1160} s={2} expr="firme" vira={0.6} olho={[20, -6]} maoE={[-60, -96]} maoD={[104, -210]} objD={<g transform="translate(6 70)"><Jarro33 s={0.45} a={a} aceso /></g>} />
  </g>
</V>; };
// P17 — GOLPE: trombeta, jarro quebra, as chamas; os inimigos correm largando tudo
const c17 = (a: number) => { const q = k01(a, HIT, HIT + 0.5), foge = a > HIT + 0.05 ? a - HIT - 0.05 : -1, sopra = a > M.tromb - 0.1; return <V>
  <Amanhecer5 a={a} />
  <g filter="url(#t2)">
    <Acampa a={a} foge={foge} />
    {foge >= 0 && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1180 + i * 130 + foge * 90} ${790 - 260 * foge + 420 * foge * foge + (i % 2) * 30}) rotate(${foge * (280 + i * 60)})`}>{i % 2 ? <path d="M-34 -34 Q0 -48 34 -34 Q30 22 0 40 Q-30 22 -34 -34 Z" fill="#cfd6da" {...J27} /> : <path d="M-50 0 L44 0 M44 -14 L70 0 L44 14 Z" stroke={L} strokeWidth={10} fill="#cfd6da" />}</g>)}
    <path d="M-200 880 Q340 760 900 900 Q1100 970 1200 1300 L-200 1300 Z" fill="#a9c77f" {...J27} strokeWidth={7} />
    <Ps id="p5g17" a={a} k={2} {...GIDEAO33} manto={{ tipo: "capa", cor: "#c8392b", cor2: "#9a2f24" }} larg={1.15} x={800} y={1360} s={2.9} expr={a > HIT ? "clama" : "firme"} vira={0.5} incl={sopra ? -4 : 0} maoE={[-112, -188]} maoD={sopra ? [34, -262] : [86, -200]} objD={<Trombeta33 s={0.95} rot={sopra ? 4 : -14} />} />
    <g transform="translate(460 1000)"><Jarro33 s={1.45} a={a} quebra={q} /></g>
    <Ov id="p5o17" a={a} k={1} x={170} y={1190} s={1.95} expr={a > HIT ? "ri" : "firme"} vira={0.5} olho={[18, -6]} pulo={a > HIT ? 24 * abs(s_((a - HIT) * 9)) : 0} maoE={[-84, -196]} maoD={[92, -200]} />
  </g>
  {a >= M.tromb && <g fill="none" stroke="#e8ad35" strokeLinecap="round" transform="translate(1080 450)">{[0, 0.12, 0.24, 0.36].map((d) => { const p = ((a - M.tromb) * 1.6 + d * 2) % 1; return <path key={d} d={`M${60 + 340 * p} ${-90 - 120 * p} Q${130 + 420 * p} 0 ${60 + 340 * p} ${90 + 120 * p}`} strokeWidth={18 * (1 - p)} />; })}</g>}
  {a >= HIT && <Impacto a={a} de={HIT} x={460} y={830} r={420} n={14} />}
</V>; };
// ---------------------------------------------------------------- P18 — Isaías 46:10: a mão de Deus abre lá no fim
const c18 = (a: number) => { const f = suave(a, C.p18 + 0.45, C.p18 + 1.25), desce = Easing.out(Easing.cubic)(k01(a, C.p18, C.p18 + 0.45)); return <V>
  <FundoRaios a={a} cx={960} cy={300} />
  <g filter="url(#t2)">
    <g transform="translate(960 660)"><Livro5 a={a} folheia={f} /></g>
    <g transform={`translate(${lerp(560, 1420, f)} ${lerp(lerp(-200, 610, desce), 620, f)}) `}><MaoDeus30 a={a} s={0.78} semLuz /></g>
    <Ov id="p5o18" a={a} k={1} x={220} y={1180} s={2} expr="surpresa" vira={0.6} olho={[22, -8]} maoE={[-60, -96]} maoD={[104, -180]} />
  </g>
  <Ref26 x={620} y={440} txt="ISAÍAS 46:10" s={1.25 * salta(a, C.p18 + 0.1, 0.3)} rot={3} />
</V>; };
// P19 — o FINAL antes do começo: na última página, você de pé, sorrindo
const c19 = (a: number) => { const fi = salta(a, M.final - 0.12, 0.4, 1.3), co = a > M.comeco - 0.08; return <V>
  <FundoRaios a={a} cx={1280} cy={500} />
  <g filter="url(#t2)">
    <g transform="translate(940 620) scale(1.12)"><Livro5 a={a} /></g>
    <g transform="translate(1310 590)"><Luz x={0} y={0} rx={330 * fi} ry={320 * fi} o={1} cor="#ffe9a0" /></g>
    {fi > 0 && <Rafa id="p5r19" a={a} k={2} x={1310} y={890} s={1.55 * fi} expr="sorri" maoE={[-100, -268]} maoD={[100, -268]} />}
    <Ov id="p5o19" a={a} k={1} x={190} y={1190} s={2} expr={a > M.final ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} maoE={[-60, -96]} maoD={[108, -176]} />
  </g>
  <Placa x={1310} y={200} w={520} rot={3} linhas={[["*FINAL*", 130]]} s={co ? 0 : fi} />
  <Placa x={620} y={400} w={620} rot={-4} linhas={[["COMEÇO", 120]]} s={salta(a, M.comeco - 0.08, 0.25)} />
  <Brilhos a={a} pts={[[1040, 330, 34], [1660, 380, 38], [1580, 820, 28]]} />
</V>; };
// ---------------------------------------------------------------- P20 — o diabo não: o livro trancado na cara dele
const c20 = (a: number) => { const fecha = suave(a, C.p20 + 0.05, C.p20 + 0.35), n = a > M.nao - 0.05; return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <g filter="url(#t2)">
    <g transform={`translate(900 ${590 + 8 * pulso(a, [C.p20 + 0.35], 8)})`}><path d="M-290 -360 L250 -372 L262 372 L-280 384 Z" fill="#8a5631" {...J27} strokeWidth={10} /><path d="M250 -360 L296 -340 L306 350 L262 372 Z" fill="#fbf1d6" {...J27} strokeWidth={7} /><path d="M-240 -310 L204 -320 L212 322 L-232 332 Z" fill="none" stroke="#f2c94c" strokeWidth={11} /><path d="M-290 -20 L304 -34 L306 46 L-288 60 Z" fill="#f2c94c" {...J27} strokeWidth={7} /><g transform="translate(0 6)"><Cadeado33 s={1.3 * salta(a, C.p20 + 0.3, 0.25, 2)} /></g></g>
    <Diabo26 x={lerp(1900, 1500, fecha)} y={1180} s={2.5} espelha expr={n ? "bravo" : "susto"} olho={[12, -4]} maoE={[-90, -90]} maoD={[190, n ? -170 + 10 * s_(a * 16) : -190]} garraD fase={a * 10} suor />
    <Ov id="p5o20" a={a} k={1} x={300} y={1180} s={2.3} expr={n ? "ri" : "firme"} vira={0.6} olho={[20, -6]} maoE={[-60, -96]} maoD={[104, -190]} />
  </g>
  {a >= C.p20 + 0.3 && <Impacto a={a} de={C.p20 + 0.3} x={900} y={590} r={470} n={12} />}
</V>; };
// P21 — ele só tem a foto antiga (e você já é outro)
const c21 = (a: number) => <V>
  <Sala33 janela={null} />
  <Luz x={1420} y={560} rx={460} ry={560} o={0.9} />
  <g filter="url(#t2)">
    <Diabo26 x={340} y={1150} s={1.95} expr={a > M.antiga - 0.1 ? "susto" : "sonso"} olho={[14, -4]} maoE={[-80, -100]} maoD={[190, -200]} garraD fase={a * 6} />
    <g transform={`translate(830 ${lerp(900, 560, salta(a, C.p21, 0.35, 1.2))}) rotate(${-6 + 3 * s_(a * 6)})`}>
      <path d="M-240 -300 L236 -312 L248 130 L216 150 L244 180 L246 290 L-232 300 Z" fill="#fffaf0" {...J27} strokeWidth={8} />
      <clipPath id="p5cl21"><rect x={-200} y={-262} width={400} height={470} /></clipPath>
      <g clipPath="url(#p5cl21)" style={{ filter: "grayscale(1)" }}><rect x={-200} y={-262} width={400} height={470} fill="#b9b4a8" /><Rafa id="p5rv" a={a} k={5} x={0} y={560} s={2} expr="triste" incl={8} maoE={[-52, -110]} maoD={[52, -110]} /></g>
      <rect x={-200} y={-262} width={400} height={470} fill="none" stroke={L} strokeWidth={5} /><path d="M-190 -180 L-60 -60 L-90 20 M120 -240 L70 -130 L180 -40 M-160 190 L-20 110" stroke="#fffaf0" strokeWidth={8} fill="none" opacity={0.85} /><path d="M-60 -310 L70 -314 L66 -264 L-58 -260 Z" fill="#e8cf9e" {...J27} opacity={0.92} />
    </g>
    <Rafa id="p5r21" a={a} k={2} x={1430} y={1290} s={2.75} expr="sorri" vira={-0.3} incl={-3 + 2 * s_(a * 3)} maoE={[-84, -150]} maoD={[120, -290 + 12 * s_(a * 8)]} />
    <Ov id="p5o21" a={a} k={1} x={1780} y={1180} s={1.75} esp expr="ri" vira={0.5} olho={[18, -8]} maoE={[-60, -96]} maoD={[80, -200]} />
  </g>
  <Brilhos a={a} pts={[[1180, 330, 34], [1720, 420, 32], [1150, 800, 26]]} />
</V>;
// ---------------------------------------------------------------- P22 — ele te chama pelo erro: três etiquetas na Bia
const TAGS: [number, number, number][] = [[1000, 780, -9], [800, 930, 8], [1120, 920, -4]];
const TT = [M.chamar, M.pelo + 0.02, M.erro];
const c22 = (a: number) => { const n = TT.filter((t) => a >= t).length, alvo = TAGS[Math.min(2, Math.max(0, n - 1))]; return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <g filter="url(#t2)">
    <Bia id="p5b22" a={a} k={2} x={960} y={1470} s={3.1} expr={n ? "triste" : "calmo"} incl={n * 3} maoE={[-30, -126]} maoD={[30, -126]} />
    {TAGS.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}><Erro5 s={salta(a, TT[i] - 0.05, 0.22, 2)} rot={r} /></g>)}
    <Diabo26 x={1620} y={1180} s={2.2} espelha expr={n > 2 ? "ri" : "sonso"} olho={[12, 0]} maoE={[-90, -90]} maoD={[Math.min(250, (1620 - alvo[0] - 90) / 2.2), (alvo[1] - 1180) / 2.2 + 14 * pulso(a, TT, 9)]} garraD fase={a * 8} />
    <Ov id="p5o22" a={a} k={1} x={300} y={1180} s={2.3} expr={n ? "firme" : "surpresa"} vira={0.6} olho={[20, -6]} incl={n ? 5 : 0} maoE={[-60, -96]} maoD={[104, -150]} />
  </g>
</V>; };
// P23 — lembra: Deus já tá te chamando; as etiquetas caem
const c23 = (a: number) => { const vem = Easing.out(Easing.cubic)(k01(a, C.p23, C.p23 + 0.7)); return <V>
  <Sala33 janela={null} />
  <Luz x={1600} y={520} rx={720 * vem} ry={720} />
  <g filter="url(#t2)">
    <Ps id="p5j23" a={a} k={3} x={lerp(2150, 1540, vem)} y={1400} s={2.85} {...JESUS2} expr="sorri" vira={-0.7} maoE={[-118, -196]} maoD={[60, -130]} />
    <Bia id="p5b23" a={a} k={2} x={740} y={1470} s={3.1} expr={a > M.deusG ? "sorri" : "calmo"} vira={lerp(0, 0.8, suave(a, C.p23 + 0.2, M.deusG))} incl={lerp(8, -3, suave(a, C.p23 + 0.2, M.deusG + 0.2))} maoE={[-30, -126]} maoD={[30, -126]} />
    {TAGS.map(([x, y, r], i) => { const t = M.lembra + 0.12 + i * 0.22, q = Math.max(0, a - t); return <g key={i} transform={`translate(${x - 220 + (i - 1) * 190 * q} ${y - 120 * q + 900 * q * q})`}><Erro5 rot={r + q * 220 * (i % 2 ? 1 : -1)} /></g>; })}
    <Ov id="p5o23" a={a} k={1} x={230} y={1180} s={2.15} expr="ri" vira={0.6} olho={[22, -10]} maoE={[-84, -186]} maoD={[104, -196]} />
  </g>
  <Brilhos a={a} pts={[[1180, 300, 34], [1780, 250, 32], [1050, 760, 24]]} />
</V>; };
// P24 — o nome novo: Jesus entrega a pedrinha branca (segurar)
const c24 = (a: number) => { const k = suave(a, C.p24, M.nome), px = lerp(1180, 900, k), py = lerp(760, 830, k); return <V>
  <FundoRaios a={a} cx={900} cy={620} /><Luz x={950} y={640} rx={800} ry={640} o={0.8} />
  <g filter="url(#t2)">
    <Ps id="p5j24" a={a} k={3} x={1500} y={1400} s={2.9} {...JESUS2} expr="sorri" vira={-0.7} incl={-4} maoE={[(px + 46 - 1500) / 2.9, (py + 40 - 1400) / 2.9]} maoD={[50, -120]} />
    <Bia id="p5b24" a={a} k={2} x={620} y={1470} s={3.1} expr={a > M.nome ? "sorri" : "calmo"} vira={0.7} incl={-3} maoE={[-34, -126]} maoD={[lerp(40, (px - 40 - 620) / 3.1, k), lerp(-130, (py + 40 - 1470) / 3.1, k)]} />
    <g transform={`translate(${px} ${py})`}><Pedrinha5 a={a} s={1.3 + 0.25 * pulso(a, [M.nome], 4)} /></g>
    <Ov id="p5o24" a={a} k={1} x={190} y={1190} s={1.95} expr="doce" vira={0.6} olho={[22, -8]} maoE={[-46, -120]} maoD={[44, -122]} />
  </g>
  <Brilhos a={a} pts={[[700, 280, 30], [1150, 420, 36], [1100, 960, 26], [1800, 320, 32]]} />
</V>; };

export const PLANOS_5: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 960, 500), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1050, 580), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1100, 580), cena: c4 },
  { de: C.p5, cam: push(1.02, 1.07, 960, 540, 940, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1080, 540), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1050, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 1000, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 900, 540), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 900, 620), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 860, 620), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.07, 960, 540, 1100, 520), cena: c13 },
  { de: C.p14, cam: push(1.08, 1.0, 960, 600, 960, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.06, 960, 540, 800, 560), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 900, 560), tremor: (a) => tremor(a, [HIT + 0.02], 14, 0.35), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1060, 540), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1050, 560), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 960, 640), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.07, 960, 540, 960, 620), cena: c24 },
];
export const APOIO_5: Ap[] = [
  { t: M.sabe - 0.05, txt: "ELE NÃO SABE O *DEPOIS*", ate: T.I3b - 0.1 },
  { t: M.esc - 0.05, txt: "GIDEÃO, *ESCONDIDO*", ate: M.medo - 0.15 }, { t: M.medo - 0.05, txt: "COM *MEDO*", ate: M.e - 0.1 }, { t: M.apar - 0.05, txt: "UM *ANJO* APARECEU", ate: M.oi - 0.15 },
  { t: M.tesc - 0.05, txt: "ELE TAVA *ESCONDIDO!*", ate: M.ele2 - 0.12 }, { t: M.fraca - 0.05, txt: "A FAMÍLIA MAIS *FRACA*", ate: M.eu - 0.12 }, { t: M.menor - 0.05, txt: "O *MENOR* DA CASA", ate: T.I3d - 0.1 },
  { t: M.deixou - 0.05, txt: "DEUS *CORTOU* O EXÉRCITO", ate: M.esse - 0.12 }, { t: M.venceu - 0.05, txt: "O MEDROSO *VENCEU*", ate: M.com - 0.12 }, { t: M.tromb - 0.05, txt: "TROMBETA E *JARRO*", ate: T.I3f - 0.1 },
  { t: M.conta - 0.05, txt: "DEUS CONTA O *FIM*", ate: M.diabo - 0.12 }, { t: M.nao - 0.05, txt: "O DIABO, *NÃO*", ate: M.eleF - 0.12 }, { t: M.foto - 0.05, txt: "SÓ TEM A *FOTO ANTIGA*", ate: T.I3g - 0.1 },
  { t: M.erro - 0.05, txt: "PELO SEU *ERRO*?", ate: M.lembra - 0.12 }, { t: M.nome - 0.05, txt: "SEU *NOME NOVO*", ate: INI.i4 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: C.p1 + 0.3, sfx: "gota", forca: 0.3 }, { t: M.voce - 0.1, sfx: "coral_brilho", forca: 0.45 }, { t: C.p3 + 0.08, sfx: "boing", forca: 0.35 }, ...BAT.slice(0, 5).map((t) => ({ t, sfx: "tum", forca: 0.35 })),
  { t: C.p5 + 0.05, sfx: "multidao", forca: 0.3 }, { t: M.anjo - 0.06, sfx: "impacto_luz", forca: 0.55 }, { t: M.homem - 0.1, sfx: "pop", forca: 0.4 }, { t: M.tesc + 0.15, sfx: "caneta", forca: 0.4 }, { t: C.p9 + 0.2, sfx: "pagina", forca: 0.35 },
  { t: M.fraca, sfx: "baque", forca: 0.4 }, { t: M.menor, sfx: "boing", forca: 0.35 }, { t: M.hoje - 0.2, sfx: "pop", forca: 0.4 }, { t: C.p13 + 0.05, sfx: "coral_brilho", forca: 0.55 }, { t: M.amanha - 0.1, sfx: "luz", forca: 0.45 },
  { t: M.trinta - 0.1, sfx: "multidao", forca: 0.4 }, { t: M.deixou, sfx: "vento_seco", forca: 0.3 }, { t: M.trez, sfx: "ding", forca: 0.5 }, { t: M.venceu, sfx: "whoosh", forca: 0.35 },
  { t: M.tromb, sfx: "sino", forca: 0.4 }, { t: HIT, sfx: "porta", forca: 0.5 }, { t: HIT + 0.02, sfx: "impacto_luz", forca: 0.55 }, { t: C.p18 + 0.5, sfx: "livro_abre", forca: 0.5 }, { t: M.final - 0.1, sfx: "luz_passa", forca: 0.45 },
  { t: C.p20 + 0.3, sfx: "cadeado", forca: 0.55 }, { t: C.p21, sfx: "papel_arranca", forca: 0.3 }, ...TT.map((t) => ({ t, sfx: "carimbo", forca: 0.4 })), { t: M.lembra + 0.15, sfx: "papel_arranca", forca: 0.45 }, { t: C.p23 + 0.2, sfx: "luz", forca: 0.4 }, { t: M.nome, sfx: "coral_brilho", forca: 0.55 },
];
