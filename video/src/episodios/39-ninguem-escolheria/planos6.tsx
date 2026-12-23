// Ep. 39 — PARTE 6 (I4–I4g): o que desistiu. João Marcos larga a viagem, Barnabé não desiste dele, Paulo manda buscar, e ele escreve um livro.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, BARNABE39, Campo27, Carta39, Estrada39, FundoRaios, J27, JESUS2, JesusSenta38, Livro39, MARCOS39, PAULO34, Pena39, Placa, Rafa, Sala33, Trouxa39 } from "./kit39";
import { Algema6, Pulseiras6, Ampulheta6, BibliaDeitada6, Cadeira6, Calendario6, Cela6, Globo6, Mapa6, MARCOS_GRANDE6, Mochila6, PAULO_VELHO6, PlacaCasa6, Porta6, Prateleira6, RafaSentado6, Rasgo6, Tampo6, Tinteiro6, Xicara6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs;
const M = {
  largou: w("I4", "largou"), joao: w("I4b", "João"), com: w("I4b", "com"), pra: w("I4b", "pra"), e: w("I4b", "E", 2), ele: w("I4b", "ele"), voltou: w("I4b", "voltou"), a: w("I4b", "A"), nem: w("I4b", "nem"),
  quem: w("I4b2", "Quem"), voce: w("I4b2", "Você"), jan: w("I4b2", "janeiro"), fev: w("I4b2", "Em", 2), ja: w("I4b2", "já"), parou: w("I4b2", "parou"),
  passou: w("I4c", "Passou"), barn: w("I4c", "e"), paulo: w("I4c", "E", 2), nao: w("I4c", "não"), esse: w("I4c", "Esse"),
  dois: w("I4d", "Os"), disc: w("I4d", "discutiram"), cada: w("I4d", "e"), barn2: w("I4d", "E", 2), levou: w("I4d", "levou"), todo: w("I4d", "Todo"),
  so: w("I4e", "Só"), final: w("I4e", "final"), anos: w("I4e", "Anos"), escr: w("I4e", "e"), traz: w("I4e", "traz"), marc: w("I4e", "Marcos"), elem: w("I4e", "Ele"),
  sabe: w("I4f", "E"), livro: w("I4f", "livro"), marcos: w("I4f", "Marcos"), contou: w("I4f", "contou"), pro: w("I4f", "pro"),
  entao: w("I4g", "Então"), parou2: w("I4g", "parou"), volta: w("I4g", "e"), lugar: w("I4g", "O"), ta: w("I4g", "tá"),
};
const c = (t: number) => D(t - 0.08);
const C = [INI.i4, ...[M.joao, M.pra, M.e, M.ele, M.a, M.quem, M.voce, M.fev, M.passou, M.barn, M.paulo, M.esse, M.dois, M.cada, M.barn2, M.todo, M.so, M.anos, M.escr, M.traz, M.elem, M.sabe, M.marcos, M.contou, M.pro, M.entao, M.volta, M.lugar].map(c)];
const RASGA = D(M.disc + 0.02);

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
const trouxaD = (s = 1) => <g transform={`scale(${-s} ${s})`}><Trouxa39 /></g>;
const passo = (a: number, f = 0) => -14 * abs(s_(a * 7 + f));

// ---------------------------------------------------------------- P1 — a carta 4; a trouxa cai no meio do caminho
const c1 = (a: number) => { const e = salta(a, C[0] + 0.05, 0.35, 1.2), q = Easing.in(Easing.quad)(k01(a, M.largou - 0.1, M.largou + 0.3)); return <V>
  <Estrada39 a={a} /><Luz x={700} y={650} rx={520} ry={480} />
  <g filter="url(#t2)">
    <g transform={`translate(690 640) rotate(${-3 + s_(a * 2.4)}) scale(${e})`}><path d="M-340 -370 L334 -376 L344 376 L-334 384 Z" fill="#fffaf0" {...J27} strokeWidth={10} /><clipPath id="p6card"><rect x={-304} y={-336} width={608} height={680} /></clipPath><g clipPath="url(#p6card)"><rect x={-320} y={-340} width={640} height={700} fill="#cfe6ee" /><Ps id="p6m1" a={a} x={0} y={940} s={3.05} {...MARCOS39} expr="triste" vira={0.2} /></g><circle cx={270} cy={-300} r={84} fill="#c8392b" {...J27} strokeWidth={8} /><text x={270} y={-256} fontFamily={FONTE.titulo} fontSize={124} fill="#fffaf0" textAnchor="middle">4</text></g>
    <g transform={`translate(1320 ${lerp(560, 950, q)}) rotate(${lerp(12 * s_(a * 3), -8, q)})`}><Trouxa39 s={1.55} /></g>
    <Ov id="p6o1" a={a} k={1} x={1650} y={1150} s={2} expr={q >= 1 ? "surpresa" : "doce"} vira={-0.55} olho={[-24, lerp(-14, 8, q)]} maoE={[-118, -150]} maoD={[62, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — três animados na estrada
const c2 = (a: number) => { const k = k01(a, C[1], C[2]), e = salta(a, M.com - 0.15, 0.4, 1.1); return <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6p2" a={a} k={1} x={lerp(2150, 1430, Math.min(1, e))} y={1220 + passo(a, 1)} s={2.45} {...PAULO34} expr="sorri" vira={-0.35} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ps id="p6b2" a={a} k={3} x={lerp(-260, 480, Math.min(1, e))} y={1230 + passo(a, 2)} s={2.5} {...BARNABE39} expr="sorri" vira={0.35} maoE={[-70, -130]} maoD={[80, -150]} />
    <Ps id="p6m2" a={a} k={2} x={lerp(940, 1000, k)} y={1330 + passo(a)} s={2.95} {...MARCOS39} expr="sorri" vira={0.1} maoE={[-66, -130]} maoD={[66, -130]} frente={<g><g transform="translate(0 -130) scale(0.14) rotate(-4)"><Mapa6 a={a} k={1} /></g>{[-84, 84].map((x) => <circle key={x} cx={x} cy={-130} r={13} fill={PELE.clara} {...J27} strokeWidth={4} />)}</g>} />
    <g transform={`translate(1710 ${1110 + passo(a, 3)}) scale(1.45)`}><Mochila6 /></g>
    <Ov id="p6o2" a={a} k={1} x={1710} y={1110 + passo(a, 3)} s={1.45} passo={a * 3} expr="ri" vira={-0.4} maoE={[-80, -150]} maoD={[86, -150]} />
  </g>
  <Placa x={1390} y={170} w={760} rot={-2} linhas={[["JOÃO *MARCOS*", 112]]} s={salta(a, C[1] + 0.08, 0.25, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P3 — o mapa: de cidade em cidade
const c3 = (a: number) => { const k = suave(a, C[2], C[3] - 0.35); return <V>
  <FundoRaios a={a} cx={760} cy={560} />
  <g filter="url(#t2)">
    <g transform={`translate(760 ${560 + 6 * s_(a * 2)}) rotate(-2)`}><Mapa6 a={a} k={k} /></g>
    <Ov id="p6o3" a={a} k={1} x={1620} y={1180} s={2.3} expr={k > 0.6 ? "ri" : "fala"} vira={-0.55} olho={[-24, -8]} incl={-4 + 3 * s_(a * 3)} maoE={[-122, lerp(-90, -170, k)]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — no meio do caminho, ele para
const c4 = (a: number) => { const k = suave(a, C[3], C[3] + 0.9), olha = suave(a, M.e + 0.8, M.e + 1.25); return <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6b4" a={a} k={3} x={lerp(1310, 1480, k01(a, C[3], C[4]))} y={860 + passo(a, 2)} s={1.3} {...BARNABE39} expr="sorri" vira={0.5} />
    <Ps id="p6p4" a={a} k={1} x={lerp(1550, 1720, k01(a, C[3], C[4]))} y={850 + passo(a, 1)} s={1.3} {...PAULO34} expr="calmo" vira={0.5} />
    <Ps id="p6m4" a={a} k={2} x={lerp(520, 690, k)} y={1470 + passo(a) * (1 - k)} s={3.5} {...MARCOS39} expr={olha > 0.5 ? "triste" : "calmo"} vira={lerp(0.45, -0.55, olha)} incl={4 * olha} maoE={[-60, -130]} maoD={[76, -185]} objD={trouxaD(0.55)} />
    <Ov id="p6o4" a={a} k={1} x={1610} y={1200} s={1.85} passo={k < 1 ? a * 3 : 0} expr={olha > 0.3 ? "surpresa" : "feliz"} vira={-0.55} olho={[-22, -10]} maoE={[-100, -150]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — voltou pra casa
const c5 = (a: number) => { const k = k01(a, C[4], C[5]), e = salta(a, M.voltou - 0.1, 0.25, 1.3); return <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6b5" a={a} k={3} x={1420} y={900} s={1.55} {...BARNABE39} expr="triste" vira={-0.55} maoE={[-100, -200]} maoD={[60, -120]} />
    <Ps id="p6p5" a={a} k={1} x={1700} y={905} s={1.55} {...PAULO34} expr="firme" vira={-0.55} />
    <g transform={`translate(330 940) scale(${e})`}><PlacaCasa6 /></g>
    <Ps id="p6m5" a={a} k={2} x={lerp(1010, 660, k)} y={1370 + passo(a)} s={2.85} {...MARCOS39} expr="triste" vira={-0.55} incl={-6} maoE={[-60, -120]} maoD={[76, -185]} objD={trouxaD(0.55)} />
    <Ov id="p6o5" a={a} k={1} x={250} y={1180} s={1.65} expr="triste" vira={0.55} olho={[22, -10]} maoE={[-60, -90]} maoD={[112, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — a Bíblia nem explica por quê
const c6 = (a: number) => { const vira = a > M.nem - 0.1, p = (a - C[5]) * 2.6 % 1, perg = salta(a, M.nem + 0.25, 0.3, 1.6); return <V>
  <FundoRaios a={a} cx={960} cy={620} /><Luz x={960} y={700} rx={620} ry={450} />
  <g filter="url(#t2)">
    <Ov id="p6o6" a={a} k={1} x={960} y={1270} s={3.3} expr={vira ? "surpresa" : "doce"} vira={0.25 * s_(a * 4)} olho={[10 * s_(a * 5), 16]} incl={perg * 5} maoE={[-76, -84]} maoD={[76, -84]}
      objPeito={<g transform="translate(0 -74)"><path d="M-100 -34 Q-50 -52 0 -32 Q50 -52 100 -34 L104 40 Q50 24 0 44 Q-50 24 -104 40 Z" fill="#7a4526" {...J27} /><path d="M-90 -36 Q-46 -50 0 -28 Q46 -50 90 -36 L92 28 Q46 14 0 34 Q-46 14 -92 28 Z" fill="#fffaf0" {...J27} />{[-22, -6, 10].map((y) => <path key={y} d={`M-74 ${y} q30 -8 60 4 M14 ${y + 4} q30 -12 60 -4`} stroke="#8c7b6a" strokeWidth={4} fill="none" />)}<path d={`M0 -28 Q${90 - 180 * p} ${-72} ${90 - 180 * p} ${-32} L${90 - 180 * p} 26 Q${45 - 90 * p} 4 0 34 Z`} fill="#fbeed0" {...J27} strokeWidth={3} /></g>} />
    <g transform={`translate(1500 ${420 + 12 * s_(a * 5)}) rotate(${10 * s_(a * 3)}) scale(${perg})`}><text y={90} fontFamily={FONTE.titulo} fontSize={330} fill="#c8392b" stroke="#3b2416" strokeWidth={18} paintOrder="stroke" textAnchor="middle">?</text></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — quem nunca, né?
const c7 = (a: number) => <V>
  <Sala33 janela={1520} />
  <g filter="url(#t2)">
    <Rafa id="p6r7" a={a} x={800} y={1600} s={3.6} expr={a > M.quem + 0.9 ? "sorri" : "espanto"} vira={0.05} incl={4 + 3 * s_(a * 3)} maoE={[-60, -120]} maoD={[62, -262]} />
    <Ov id="p6o7" a={a} k={1} x={1540} y={1210} s={2.1} expr="doce" vira={-0.15} incl={-6} maoE={[-60, -90]} maoD={[104, lerp(-120, -230, salta(a, C[6] + 0.25, 0.3, 1.4))]} />
  </g>
</V>;
// ---------------------------------------------------------------- P8 — janeiro: Bíblia aberta com festa
const CONF = ["#c8392b", "#f2c94c", "#5f9aa8", "#7fa36b", "#a98ac0"];
const Confete: React.FC<{ a: number; de: number }> = ({ a, de }) => <g>{Array.from({ length: 34 }, (_, i) => { const t = Math.max(0, a - de), x = 120 + ((i * 397) % 1700), y = -80 - ((i * 173) % 420) + t * (380 + (i % 5) * 70); return <rect key={i} x={x + 30 * s_(a * 3 + i)} y={y} width={22} height={38} rx={4} fill={CONF[i % 5]} stroke="#3b2416" strokeWidth={3} transform={`rotate(${a * 200 + i * 47} ${x + 30 * s_(a * 3 + i) + 11} ${y + 19})`} />; })}</g>;
const c8 = (a: number) => { const e = salta(a, M.voce + 0.5, 0.3, 1.5), j = salta(a, M.jan - 0.15, 0.25, 1.6); return <V>
  <Sala33 janela={null} /><Confete a={a} de={C[7]} />
  <g filter="url(#t2)">
    <Rafa id="p6r8" a={a} x={860} y={1520 - 18 * abs(s_(a * 6))} s={3.2} expr="sorri" vira={0.15} incl={3 * s_(a * 5)} maoE={[-84, -150]} maoD={[84, -150]} frente={<g transform={`translate(0 -150) scale(${e})`}><path d="M-92 -56 Q-46 -74 0 -52 Q46 -74 92 -56 L96 46 Q46 28 0 50 Q-46 28 -96 46 Z" fill="#7a4526" {...J27} /><path d="M-82 -56 Q-42 -70 0 -46 Q42 -70 82 -56 L84 34 Q42 18 0 40 Q-42 18 -84 34 Z" fill="#fffaf0" {...J27} />{[-36, -18, 0, 16].map((y) => <path key={y} d={`M-66 ${y} q26 -8 52 4 M14 ${y + 4} q26 -12 52 -4`} stroke="#8c7b6a" strokeWidth={3.6} fill="none" />)}{[-92, 92].map((x) => <circle key={x} cx={x} cy={2} r={13} fill={PELE.morena} {...J27} strokeWidth={4} />)}</g>} />
    <g transform={`translate(1520 450) rotate(${4 + 3 * s_(a * 3)}) scale(${j})`}><Calendario6 mes="JANEIRO" /></g>
    <Ov id="p6o8" a={a} k={1} x={330} y={1200} s={2.2} expr="ri" vira={0.5} pulo={20 * abs(s_(a * 6 + 1))} maoE={[-104, -190]} maoD={[104, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — fevereiro: a Bíblia virou apoio de xícara
const c9 = (a: number) => { const t = M.ja - 0.08, q = Easing.in(Easing.quad)(k01(a, t - 0.3, t)), troca = k01(a, M.fev - 0.05, M.fev + 0.35), bate = a >= t ? Math.exp(-9 * (a - t)) : 0; return <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <g transform="translate(1500 430)"><Calendario6 mes="FEVEREIRO" />{troca < 1 && <g transform={`translate(${-260 * troca} ${560 * troca * troca}) rotate(${-70 * troca})`}><Calendario6 mes="JANEIRO" /></g>}</g>
    <Ov id="p6o9" a={a} k={1} x={360} y={1060} s={2.35} expr={a > t ? "surpresa" : "doce"} vira={0.55} olho={[24, a > t ? 12 : -12]} incl={5} maoE={[-60, -90]} maoD={[108, -160]} />
    <Tampo6 y={880} />
    <g transform={`translate(1050 900) scale(1.6 ${1.6 * (1 - 0.08 * bate)})`}><BibliaDeitada6 /></g>
    <g transform={`translate(1050 ${lerp(360, 710, q)}) scale(1.35)`}><Xicara6 a={a} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — passou um tempo
const c10 = (a: number) => { const k = k01(a, C[9], C[10]); return <V>
  <Campo27 id="p6c10" />
  <g filter="url(#t2)">
    <g transform={`translate(1150 610) rotate(${lerp(0, 180, suave(a, C[9] + 0.05, C[9] + 0.55))}) scale(2.1)`}><Ampulheta6 k={a > C[9] + 0.55 ? k01(a, C[9] + 0.55, C[10] + 0.4) : 0.85} /></g>
    <Ov id="p6o10" a={a} k={1} x={560} y={1170} s={2.6} expr="doce" vira={0.5} olho={[24, -8]} incl={-5 + 8 * s_(a * 4)} maoE={[-60, -90]} maoD={[116, -180]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — Barnabé quis levar ele de novo
const c11 = (a: number) => { const k = suave(a, C[10], C[11] - 0.4), x = lerp(520, 800, k); return <V>
  <Estrada39 a={a} /><Luz x={x + 200} y={520} rx={520} ry={460} />
  <g filter="url(#t2)">
    <Ps id="p6m11" a={a} k={2} x={x} y={1400 + passo(a) * (1 - k)} s={3} {...MARCOS39} expr={a > M.barn + 1.2 ? "sorri" : "triste"} vira={0.4} incl={lerp(8, 0, k)} maoE={[-60, -120]} maoD={[50, -140]} />
    <Ps id="p6b11" a={a} k={3} x={x + 420} y={1420 + passo(a, 1) * (1 - k)} s={3.15} {...BARNABE39} expr="sorri" vira={-0.45} incl={-5} maoE={[-118, -218]} maoD={[60, -120]} />
    <Ov id="p6o11" a={a} k={1} x={1660} y={1170} s={1.8} passo={k < 1 ? a * 3 : 0} expr="feliz" vira={-0.55} olho={[-22, -12]} maoE={[-96, -170]} maoD={[70, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — Paulo: não!
const c12 = (a: number) => { const n = salta(a, M.nao - 0.08, 0.22, 1.5); return <V>
  <FundoRaios a={a} cx={760} cy={600} />
  <g filter="url(#t2)">
    <Ps id="p6p12" a={a} k={1} x={720} y={1660} s={3.8} {...PAULO34} expr="firme" vira={0.25} incl={a > M.nao ? 5 * s_((a - M.nao) * 14) * Math.exp(-3 * (a - M.nao)) : 0} maoE={[52, -168]} maoD={[-52, -150]} />
    <Ov id="p6o12" a={a} k={1} x={1590} y={1210} s={2.15} expr={a > M.nao - 0.08 ? "medo" : "surpresa"} vira={-0.55} olho={[-24, -14]} incl={a > M.nao ? 8 : 0} maoE={[-60, -110]} maoD={[60, -110]} />
  </g>
  <Balao x={1440} y={360} w={620} h={300} txt={["*NÃO!*"]} tam={210} ponta={[950, 690]} s={n} />
</V>; };
// ---------------------------------------------------------------- P13 — esse aí deixou a gente na mão (por cima do ombro)
const c13 = (a: number) => <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6m13" a={a} k={2} x={1030} y={1420} s={3.1} {...MARCOS39} expr="triste" vira={-0.3} olho={[-14, 8]} incl={5 + 3 * suave(a, C[12], C[13])} lagrima={k01(a, M.esse + 0.9, M.esse + 1.6) * 0.8} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ps id="p6p13" a={a} k={1} x={180 + 30 * suave(a, C[12], C[12] + 0.5)} y={1750} s={3.9} {...PAULO34} expr="firme" vira={0.6} maoE={[-60, -120]} maoD={[118, -205 + 5 * s_(a * 9)]} dedoD />
    <Ov id="p6o13" a={a} k={1} x={1620} y={1200} s={2.05} expr="triste" vira={-0.55} olho={[-22, -12]} incl={-6} maoE={[-122, -170]} maoD={[60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P14 — discutiram feio: o mapa rasga
const c14 = (a: number) => { const q = Easing.out(Easing.quad)(k01(a, RASGA, RASGA + 0.45)), t = a < RASGA ? 6 * s_(a * 40) : 0; return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)">
    <Ps id="p6p14" a={a} k={1} x={330} y={1420} s={2.95} {...PAULO34} expr={a < RASGA ? "fala" : "firme"} vira={a < RASGA ? 0.55 : -0.5} maoE={[-60, -120]} maoD={a < RASGA ? [118, -190] : [-40, -150]} />
    <Ps id="p6b14" a={a} k={3} x={1590} y={1420} s={2.95} {...BARNABE39} expr={a < RASGA ? "fala" : "triste"} vira={a < RASGA ? -0.55 : 0.5} maoE={a < RASGA ? [-118, -190] : [40, -150]} maoD={[60, -120]} />
    <g transform={`translate(${960 + t - 130 * q} ${420 + 60 * q}) rotate(${-16 * q}) scale(1.05)`}><Rasgo6 l={-1} /></g>
    <g transform={`translate(${960 + t + 130 * q} ${420 + 60 * q}) rotate(${16 * q}) scale(1.05)`}><Rasgo6 l={1} /></g>
    <Ov id="p6o14" a={a} k={1} x={960} y={1140} s={1.75} expr={a < RASGA ? "medo" : "chora"} vira={0.6 * s_((a - C[13]) * 6)} olho={[20 * s_((a - C[13]) * 6), -10]} maoE={[-96, -150]} maoD={[96, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — cada um foi pra um lado
const c15 = (a: number) => { const k = suave(a, C[14], C[15] + 0.2); return <V>
  <Campo27 id="p6c15" />
  <path d="M860 1200 Q900 900 640 830 Q380 760 -100 780 L-100 880 Q340 850 560 920 Q760 980 660 1200 Z M1060 1200 Q1020 900 1280 830 Q1540 760 2020 780 L2020 880 Q1580 850 1360 920 Q1160 980 1260 1200 Z" fill="#f0dfb0" {...J27} />
  <g filter="url(#t2)">
    <Ps id="p6p15" a={a} k={1} x={lerp(720, 230, k)} y={lerp(1060, 920, k) + passo(a)} s={lerp(2.3, 1.75, k)} {...PAULO34} expr="firme" vira={-0.55} maoE={[-70, -130]} maoD={[60, -120]} />
    <Ps id="p6b15" a={a} k={3} x={lerp(1200, 1690, k)} y={lerp(1060, 920, k) + passo(a, 2)} s={lerp(2.3, 1.75, k)} {...BARNABE39} expr="triste" vira={0.55} maoE={[-60, -120]} maoD={[70, -130]} />
    <Ov id="p6o15" a={a} k={1} x={960} y={1110} s={2.3} expr="triste" vira={0.6 * s_((a - C[14]) * 3.4)} olho={[22 * s_((a - C[14]) * 3.4), -8]} incl={6 * s_((a - C[14]) * 3.4)} maoE={[-116, -120]} maoD={[116, -120]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — Barnabé levou o Marcos
const c16 = (a: number) => { const k = k01(a, C[15], C[16]), x = lerp(640, 900, k); return <V>
  <Estrada39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6m16" a={a} k={2} x={x + 290} y={1310 + passo(a)} s={2.6} {...MARCOS39} expr="sorri" vira={-0.3} incl={-4} maoE={[-60, -120]} maoD={[76, -190]} objD={trouxaD(0.75)} />
    <Ps id="p6b16" a={a} k={3} x={x} y={1330 + passo(a, 0.5)} s={2.8} {...BARNABE39} expr="sorri" vira={0.45} incl={4} maoE={[-60, -120]} maoD={[124, -212]} />
    <g transform={`translate(${lerp(340, 440, k)} ${1130 + passo(a, 2)}) scale(1.75)`}><Mochila6 /></g>
    <Ov id="p6o16" a={a} k={1} x={lerp(340, 440, k)} y={1130 + passo(a, 2)} s={1.75} passo={a * 3} expr="ri" vira={0.55} olho={[22, -12]} maoE={[-70, -100]} maoD={[108, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — todo mundo precisa de um Barnabé
const c17 = (a: number) => { const e = suave(a, C[16], C[16] + 0.6); return <V>
  <FundoRaios a={a} cx={900} cy={620} /><Luz x={900} y={680} rx={640} ry={480} />
  <g filter="url(#t2)">
    <Ps id="p6m17" a={a} k={2} x={lerp(640, 700, e)} y={1600} s={3.45} {...MARCOS39} expr="sorri" vira={0.25} incl={6 * e + s_(a * 3)} lagrima={0.5} maoE={[-40, -130]} maoD={[50, -130]} />
    <Ps id="p6b17" a={a} k={3} x={lerp(1150, 1080, e)} y={1630} s={3.6} {...BARNABE39} expr="sorri" vira={-0.3} incl={-6 * e} maoE={[-126, -200]} maoD={[30, -150]} />
    <Ov id="p6o17" a={a} k={1} x={1640} y={1150} s={1.85} expr="doce" vira={-0.55} incl={-8 + 4 * s_(a * 3)} maoE={[-20, -120]} maoD={[20, -120]} />
  </g>
  <Placa x={1400} y={190} w={950} rot={-1.5} linhas={[["TODO MUNDO PRECISA", 78], ["DE UM *BARNABÉ*", 108]]} s={salta(a, M.todo + 0.05, 0.25, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P18 — só que olha o final
const c18 = (a: number) => { const k = suave(a, M.so + 0.25, M.final + 0.15); return <V>
  <FundoRaios a={a} cx={1150} cy={560} />
  <g filter="url(#t2)">
    <g transform="translate(1150 580) rotate(-2)"><path d="M-430 -340 L430 -346 L436 340 L-424 346 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><text y={-20} fontFamily={FONTE.titulo} fontSize={170} fill="#c8392b" textAnchor="middle">O FINAL</text>{[110, 180, 250].map((y, i) => <path key={y} d={`M-300 ${y} L${300 - i * 90} ${y - 3}`} stroke="#3b2416" strokeWidth={9} opacity={0.22} strokeLinecap="round" />)}
      {k < 1 && <g transform={`translate(-430 0) scale(${1 - k} 1)`}><path d="M0 -340 L860 -346 L866 340 L6 346 Z" fill="#f3dfb0" {...J27} strokeWidth={9} /><text x={430} y={50} fontFamily={FONTE.titulo} fontSize={300} fill="#8c7b6a" textAnchor="middle">...</text></g>}</g>
    <Ov id="p6o18" a={a} k={1} x={380} y={1210} s={2.75} expr={k > 0.7 ? "ri" : "fala"} vira={k > 0.7 ? 0.1 : 0.5} olho={k > 0.7 ? [0, 0] : [22, -10]} maoE={[-60, -100]} maoD={[126, lerp(-200, -140, k)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — Paulo preso, cela clara
const c19 = (a: number) => <V>
  <Cela6 a={a} jx={1400} />
  <g filter="url(#t2)">
    <Ps id="p6p19" a={a} k={1} x={780} y={1340} s={3.1} {...PAULO_VELHO6} expr="calmo" vira={0.3 + 0.2 * suave(a, C[18], C[19])} olho={[14, -8]} incl={-3 + 2 * s_(a * 1.6)} maoE={[-52, -150]} maoD={[52, -150]} frente={<Pulseiras6 />} />
    <Ov id="p6o19" a={a} k={1} x={1520} y={1170} s={1.95} expr="doce" vira={-0.55} olho={[-24, -10]} incl={-5} maoE={[-96, -110]} maoD={[50, -96]} objE={<g transform="translate(-6 30) scale(0.9)"><Tinteiro6 /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P20 — escreveu uma carta (detalhe da mão)
const c20 = (a: number) => { const k = k01(a, C[19], C[20] - 0.2), lin = (k * 3) % 1, n = Math.min(2, Math.floor(k * 3)); const hx = 640 + 560 * lin, hy = 560 + n * 120 + 10 * s_(a * 22); return <V>
  <Cela6 a={a} jx={1500} /><Tampo6 y={420} />
  <g filter="url(#t2)">
    <path d="M520 450 L1350 440 L1390 960 L480 975 Z" fill="#fbeed0" {...J27} strokeWidth={7} />
    {[0, 1, 2].map((i) => i <= n && <path key={i} d={`M620 ${590 + i * 120} q40 -26 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`} pathLength={1} strokeDasharray="1 2" strokeDashoffset={i < n ? 0 : 1 - lin} fill="none" stroke="#5a4030" strokeWidth={12} strokeLinecap="round" />)}
    <g transform={`translate(${hx} ${hy})`}><Pena39 s={1.7} rot={8} /><path d="M70 -40 C170 -20 420 90 700 230 L620 420 C420 260 200 130 60 60 Z" fill="#a9cfe0" {...J27} strokeWidth={7} /><path d="M10 -62 Q70 -100 116 -52 Q140 0 96 56 Q40 80 12 36 Q-18 -16 10 -62 Z" fill={PELE.media} {...J27} strokeWidth={6} /><path d="M14 -40 Q40 -46 52 -22 M20 -4 Q46 -12 60 10" fill="none" stroke="#3b2416" strokeWidth={5} strokeLinecap="round" /><g transform="translate(150 20) rotate(24) scale(2.3)"><Algema6 dx={60} dy={50} /></g></g>
    <Ov id="p6o20" a={a} k={1} x={260} y={1150} s={1.95} expr="doce" vira={0.55} olho={[22, -6]} incl={4} maoE={[-60, -90]} maoD={[92, -150]} objD={<g transform="translate(8 24)"><Tinteiro6 /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — TRAZ O MARCOS
const c21 = (a: number) => { const e = salta(a, C[20], 0.45, 1.05); return <V>
  <FundoRaios a={a} cx={880} cy={580} /><Luz x={880} y={580} rx={800} ry={580} o={0.95} />
  <g filter="url(#t2)">
    <g transform={`translate(860 ${lerp(760, 610, e)})`}><Carta39 linhas={["TRAZ O", "MARCOS"]} tam={170} s={1.55 + 0.06 * suave(a, C[20], C[21])} rot={-2 + 0.8 * s_(a * 2)} /></g>
    <Ov id="p6o21" a={a} k={1} x={1650} y={1200} s={1.9} expr={a > M.marc ? "chora" : "surpresa"} vira={-0.55} olho={[-24, -14]} maoE={[-60, -120]} maoD={[30, -120]} />
  </g>
  <Brilhos a={a} pts={[[240, 340, 34], [1520, 300, 30], [1600, 640, 24], [200, 800, 26]]} />
</V>; };
// ---------------------------------------------------------------- P22 — Marcos lê: ele me ajuda muito
const c22 = (a: number) => <V>
  <Sala33 janela={1500} /><Luz x={760} y={620} rx={620} ry={520} />
  <g filter="url(#t2)">
    <Ps id="p6m22" a={a} k={2} x={860} y={1500} s={3.85} {...MARCOS_GRANDE6} expr={a > M.elem + 0.45 ? "sorri" : "chora"} vira={0.1} olho={[0, 14]} incl={4 + 1.5 * s_(a * 2)} lagrima={0.3 + 0.6 * k01(a, C[21], C[22])} maoE={[-70, -150]} maoD={[70, -150]} frente={<g transform="translate(0 -146)"><Carta39 linhas={["TRAZ O", "MARCOS"]} tam={120} s={0.22} rot={-3} />{[-74, 74].map((x) => <circle key={x} cx={x} cy={2} r={13} fill={PELE.clara} {...J27} strokeWidth={4} />)}</g>} />
    <Ov id="p6o22" a={a} k={1} x={1540} y={1220} s={2.15} expr="chora" vira={-0.55} olho={[-24, -8]} incl={-7} maoE={[-30, -120]} maoD={[30, -120]} />
  </g>
</V>;
// ---------------------------------------------------------------- P23 — o segundo livro do Novo Testamento?
const c23 = (a: number) => { const q = salta(a, M.livro - 0.1, 0.3, 1.6); return <V>
  <Sala33 janela={null} />
  <g filter="url(#t2)">
    <Prateleira6 x0={620} x1={1900} y={760} />
    {[["MATEUS", "#4f8a68", 800], ["LUCAS", "#c2513a", 1400], ["JOÃO", "#5f86ad", 1700]].map(([n, cor, x], i) => <g key={n as string} transform={`translate(${x} ${590 - 40 * salta(a, C[22] + i * 0.1, 0.2, 1) * (1 - k01(a, C[22] + 0.2 + i * 0.1, C[22] + 0.45 + i * 0.1))})`}><Livro39 nome={n as string} cor={cor as string} s={0.9} /></g>)}
    <g transform={`translate(1100 590) scale(${1 + 0.05 * s_(a * 6) * q})`}><path d="M-130 -170 L130 -174 L134 166 L-128 170 Z" fill="#fffaf0" opacity={0.7} stroke="#c8392b" strokeWidth={10} strokeDasharray="30 18" strokeDashoffset={-a * 40} /><text y={80} fontFamily={FONTE.titulo} fontSize={230} fill="#c8392b" textAnchor="middle" transform={`scale(${q || 0.001})`}>?</text></g>
    <Ov id="p6o23" a={a} k={1} x={360} y={1150} s={2.5} expr={a > M.livro + 0.6 ? "surpresa" : "fala"} vira={0.5} olho={[24, -12]} incl={4 * s_(a * 2.4)} maoE={[-60, -100]} maoD={[126, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — Marcos!
const c24 = (a: number) => { const e = salta(a, C[23], 0.4, 1.3); return <V>
  <FundoRaios a={a} cx={1140} cy={540} /><Luz x={1140} y={540} rx={520} ry={520} o={0.95} />
  <g filter="url(#t2)">
    <Ps id="p6m24" a={a} k={2} x={470} y={1480} s={3.05} {...MARCOS_GRANDE6} expr={a > M.marcos + 0.8 ? "sorri" : "espanto"} vira={0.45} olho={[18, -6]} maoE={[-30, -150]} maoD={[34, -150]} />
    <g transform={`translate(1150 600) scale(${e})`}><Livro39 nome="MARCOS" cor="#c98a2e" s={1.75} rot={-3 + 1.5 * s_(a * 2)} /></g>
    <Ov id="p6o24" a={a} k={1} x={1680} y={1180} s={1.8} expr="ri" vira={-0.55} pulo={22 * abs(s_(a * 6)) * Math.max(0, 1 - (a - C[23]) * 0.7)} maoE={[-104, -190]} maoD={[80, -200]} />
  </g>
  <Brilhos a={a} pts={[[820, 300, 34], [1490, 330, 30], [1500, 800, 24], [790, 780, 26]]} />
</V>; };
// ---------------------------------------------------------------- P25 — ele escreve a história de Jesus
const c25 = (a: number) => { const k = k01(a, C[24], C[25]), nuv = salta(a, C[24] + 0.15, 0.35, 1.2); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)">
    <g transform={`translate(1480 420) scale(${nuv})`}>{[[-390, 250, 26], [-320, 190, 38]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" {...J27} />)}<ellipse rx={330} ry={300} fill="#fffdf6" {...J27} strokeWidth={7} /><clipPath id="p6j25"><ellipse rx={322} ry={292} /></clipPath><g clipPath="url(#p6j25)"><Ps id="p6j25j" a={a} k={2} x={0} y={790} s={2.3} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-70, -130]} maoD={[70, -130]} /></g></g>
    <Ps id="p6m25" a={a} k={2} x={700} y={1400} s={2.95} {...MARCOS_GRANDE6} expr="sorri" vira={0.4} olho={[12, 10]} incl={5} maoE={[-60, -150]} maoD={[70 + 20 * s_(a * 9), -142]} objD={<g transform="translate(6 -4)"><Pena39 s={0.5} /></g>} />
    <Tampo6 y={1000} />
    <g transform="translate(760 990)"><path d="M-210 -40 L190 -44 L220 40 L-230 46 Z" fill="#fbeed0" {...J27} />{[-18, 8].map((y, i) => <path key={y} d={`M-170 ${y} q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - k01(k * 2, i, i + 1)} stroke="#5a4030" strokeWidth={6} fill="none" />)}</g>
    <Ov id="p6o25" a={a} k={1} x={250} y={1120} s={1.85} expr="doce" vira={0.55} olho={[22, -6]} maoE={[-60, -90]} maoD={[100, -140]} objD={<g transform="translate(8 24)"><Tinteiro6 /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P26 — pro mundo inteiro
const c26 = (a: number) => { const gente: [number, number, object, number][] = [[560, 1010, MARCOS_GRANDE6, 0.45], [800, 500, BARNABE39, 0.3], [1500, 500, PAULO34, -0.3], [1740, 1010, { ...BARNABE39, tunica: "#a98ac0", cabeca: "nenhum", barba: "nenhuma", mulher: true, manto: undefined, cabelo: "#3a2419", pele: PELE.escura }, -0.45]]; const P: [number, number][] = [[660, 760], [860, 300], [1440, 300], [1640, 760]]; const t = k01(a, C[25], C[26] - 0.1) * 3, i = Math.min(2, Math.floor(t)), f = t - i, bx = lerp(P[i][0], P[i + 1][0], f), by = lerp(P[i][1], P[i + 1][1], f) - 130 * s_(Math.PI * f); return <V>
  <FundoRaios a={a} cx={1150} cy={620} />
  <g filter="url(#t2)">
    <g transform="translate(1150 700) scale(1.1)"><Globo6 a={a} /></g>
    {gente.map(([x, y, p, vr], j) => <Ps key={j} id={`p6g${j}`} a={a + j} k={j} x={x} y={y} s={1.25} {...p} expr="sorri" vira={vr} maoE={[-80, -190]} maoD={[80, -190]} />)}
    <g transform={`translate(${bx} ${by}) rotate(${-12 + 24 * f})`}><Livro39 nome="MARCOS" cor="#c98a2e" s={0.62} /></g>
    <Ov id="p6o26" a={a} k={1} x={200} y={1100} s={1.75} expr="ri" vira={0.55} olho={[22, -16]} pulo={20 * abs(s_(a * 7))} maoE={[-80, -130]} maoD={[108, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — você começou e parou
const c27 = (a: number) => { const z = suave(a, C[26], C[26] + 0.8); return <V>
  <Sala33 janela={1600} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <Rafa id="p6r27" a={a} x={1150} y={1500} s={3.25} expr="triste" vira={-0.3} olho={[-10, 14]} incl={lerp(0, 7, z) + 1.5 * s_(a * 2)} maoE={[-60, -120]} maoD={[60, -120]} />
    <Tampo6 y={890} />
    <g transform="translate(800 915) scale(1.25)"><BibliaDeitada6 /></g>
    <g transform="translate(790 762) scale(1.05)"><Xicara6 a={a} /></g>
    <Ov id="p6o27" a={a} k={1} x={300} y={1150} s={2} expr={a > M.parou2 ? "triste" : "doce"} vira={0.55} olho={[24, -6]} incl={5} maoE={[-60, -90]} maoD={[112, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P28 — dá pra voltar: tira a xícara e abre
const c28 = (a: number) => { const t = M.volta + 0.55, tira = suave(a, C[27] + 0.05, C[27] + 0.6), abre = salta(a, t, 0.35, 1.3), hx = lerp(-24, -104, tira); return <V>
  <Sala33 janela={1600} />{a > t && <Luz x={960} y={800} rx={600 * Math.min(1, abre)} ry={420} o={0.95} />}
  <g filter="url(#t2)">
    <Rafa id="p6r28" a={a} x={960} y={1460} s={3.15} expr={a > t ? "sorri" : "calmo"} vira={lerp(-0.2, 0, tira)} olho={[0, 12]} maoE={[hx, a > t ? -118 : -175 - 30 * s_(Math.PI * tira)]} maoD={[60, -120]} objE={<g transform="translate(-6 40) scale(0.36)"><Xicara6 a={a} /></g>} />
    <Tampo6 y={930} />
    {a < t ? <g transform="translate(960 955) scale(1.3)"><BibliaDeitada6 /></g>
      : <g transform={`translate(960 900) scale(${0.85 + 0.15 * abre})`}><path d="M-330 -70 Q-160 -110 0 -62 Q160 -110 330 -70 L372 66 Q180 30 0 84 Q-180 30 -372 66 Z" fill="#7a4526" {...J27} strokeWidth={7} /><path d="M-308 -74 Q-154 -106 0 -54 Q154 -106 308 -74 L342 48 Q170 16 0 68 Q-170 16 -342 48 Z" fill="#fffaf0" {...J27} />{[-46, -18, 10].map((y) => <path key={y} d={`M-260 ${y + 12} q100 -36 220 6 M40 ${y + 18} q120 -42 220 -6`} stroke="#8c7b6a" strokeWidth={6} fill="none" />)}</g>}
    <Ov id="p6o28" a={a} k={1} x={1650} y={1150} s={1.95} expr={a > t ? "ri" : "feliz"} vira={-0.55} olho={[-24, 6]} pulo={a > t ? 24 * abs(s_((a - t) * 7)) : 0} maoE={[-108, -170]} maoD={[70, -130]} />
  </g>
  {a > t && <Brilhos a={a} pts={[[560, 800, 30], [1360, 780, 34], [700, 730, 22]]} />}
</V>; };
// ---------------------------------------------------------------- P29 — o seu lugar ainda está lá
const c29 = (a: number) => { const chega = suave(a, M.lugar + 0.3, M.ta - 0.12), sentou = a >= M.ta - 0.12, abraco = suave(a, M.ta - 0.05, M.ta + 0.3), et = salta(a, C[28] + 0.05, 0.25, 1.4), fecha = suave(a, M.ta, M.ta + 0.55); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={900} y={560} rx={720} ry={560} o={0.95} />
  <g filter="url(#t2)">
    <g transform="translate(1690 900)"><Porta6 fecha={fecha} /></g>
    <Ov id="p6o29" a={a} k={1} x={1640} y={1120} s={1.6} expr={fecha > 0.8 ? "ri" : "feliz"} vira={-0.5} olho={[-22, -8]} maoE={[-60, -90]} maoD={[112, -160]} />
    <g transform="translate(640 1130) scale(2.7)"><Cadeira6 />{sentou && <g transform={`translate(0 ${-22 * Math.max(0, 1 - (a - M.ta + 0.12) * 5)})`}><RafaSentado6 id="p6r29s" a={a} expr={abraco > 0.5 ? "sorri" : "calmo"} vira={0.4} incl={7 * abraco} maoE={[-30, -150]} maoD={[30, -150]} /></g>}</g>
    <g transform="translate(1170 1130) scale(2.7)"><JesusSenta38 id="p6j29" a={a} expr="sorri" vira={-0.45} incl={-5 * abraco} maoE={[lerp(-80, -130, abraco), lerp(-160, -185, abraco)]} maoD={[60, -150]} /></g>
    {!sentou && <Rafa id="p6r29" a={a} x={lerp(-60, 610, chega)} y={1150 + passo(a) * (chega < 1 ? 1 : 0)} s={2.7} expr="sorri" vira={0.45} maoE={[-60, -120]} maoD={[60, -120]} />}
  </g>
  <Placa x={1610} y={150} w={560} rot={-2} linhas={[["O SEU *LUGAR*", 86]]} s={et} />
</V>; };

const CENAS = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22, c23, c24, c25, c26, c27, c28, c29];
const CAM: Record<number, ReturnType<typeof push>> = {
  0: push(1.0, 1.05, 960, 540, 900, 580), 1: push(1.06, 1.0), 3: push(1.0, 1.07, 960, 540, 800, 560), 5: push(1.0, 1.06, 960, 540, 960, 600),
  6: push(1.0, 1.06, 960, 540, 860, 520), 11: push(1.0, 1.07, 960, 540, 820, 540), 16: push(1.0, 1.06, 960, 540, 920, 580), 20: push(1.0, 1.06, 960, 540, 880, 580), 21: push(1.0, 1.07, 960, 540, 800, 540), 28: push(1.05, 1.0),
};
export const PLANOS_6: Plano[] = CENAS.map((cena, i) => ({ de: C[i], cena, cam: CAM[i] ?? push(1.0, 1.04), ...(i === 0 ? { virada: true } : {}), ...(i === 13 ? { tremor: (a: number) => tremor(a, [RASGA + 0.02], 11, 0.3) } : {}) }));

export const APOIO_6: Ap[] = [
  { t: M.pra - 0.05, txt: "DE CIDADE EM *CIDADE*", ate: C[3] - 0.05 },
  { t: M.voltou - 0.05, txt: "*VOLTOU* PRA CASA", ate: C[5] - 0.05 },
  { t: M.parou - 0.05, txt: "JÁ *PAROU*", ate: C[9] - 0.05 },
  { t: M.levou - 0.3, txt: "BARNABÉ NÃO *DESISTIU*", ate: C[16] - 0.05 },
  { t: M.anos, txt: "ANOS *DEPOIS*", ate: C[19] - 0.05 },
  { t: M.livro, txt: "O SEGUNDO *LIVRO*", ate: C[23] - 0.05 },
  { t: M.pro - 0.05, txt: "PRO *MUNDO* INTEIRO", ate: C[26] - 0.05 },
  { t: M.volta + 0.6, txt: "DÁ PRA *VOLTAR*", ate: C[28] - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: C[0] + 0.05, sfx: "pop", forca: 0.4 }, { t: M.largou + 0.25, sfx: "baque", forca: 0.4 }, { t: C[1], sfx: "whoosh", forca: 0.3 }, { t: C[2], sfx: "pagina", forca: 0.4 }, { t: M.voltou - 0.1, sfx: "pop", forca: 0.3 },
  { t: M.nem, sfx: "pagina", forca: 0.4 }, { t: M.nem + 0.25, sfx: "pop", forca: 0.35 }, { t: M.voce + 0.5, sfx: "ding", forca: 0.3 }, { t: M.fev, sfx: "pagina", forca: 0.45 }, { t: M.ja - 0.08, sfx: "baque", forca: 0.35 },
  { t: M.nao - 0.06, sfx: "pop", forca: 0.45 }, { t: RASGA, sfx: "papel_arranca", forca: 0.55 }, { t: M.todo + 0.05, sfx: "coral_brilho", forca: 0.3 }, { t: M.final - 0.1, sfx: "pagina", forca: 0.45 },
  { t: C[20], sfx: "coral_brilho", forca: 0.4 }, { t: M.marcos - 0.08, sfx: "ding", forca: 0.4 }, { t: C[25], sfx: "whoosh", forca: 0.3 }, { t: M.volta + 0.55, sfx: "coral_brilho", forca: 0.35 }, { t: M.ta - 0.1, sfx: "pop", forca: 0.3 }, { t: M.ta + 0.5, sfx: "baque", forca: 0.3 },
];
