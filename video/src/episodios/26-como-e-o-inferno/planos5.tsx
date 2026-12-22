// Ep. 26 — PARTE 5 (item 3, "COMO É LÁ"): a cortina abre numa parede com bilhete; Jesus avisa; Geena; fogo e escuridão; longe dele; e o lugar sem nada disso. Tudo claro, nunca noite.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { balanco } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Arvore2, Caminho2, Ceu2, Cipreste2, Flores2, Morro2, Muralha2, Nuvem2, Passaros2, Pedra2, Sol2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { PAULO7, Placa, Ref26, Teatro26, TufosPaulo, Xicara, BibliaGrande } from "./kit26";
import { Alfinete, AlcasCamera, Altar, Bilhete, Brinquedo, CartaFF, Cartao, JeremiasCostas, Maquete, Mochila, ParedeTijolo, PenaEscrita, PlacaCuidado, Vela } from "./elenco5";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  como: w("I3", "como"), e: w("I3", "é"), la: w("I3", "lá"),
  quem: w("I3b", "Quem"), avisou: w("I3b", "avisou"), jesus: w("I3b", "Jesus"), pal: w("I3b", "A"), geena: w("I3b", "Geena"), um: w("I3b", "um"), vale: w("I3b", "vale"), jer: w("I3b", "Jerusalém"), marc: w("I3b", "marcado"), pior: w("I3b", "pior"),
  ele: w("I3c", "Ele"), fogo: w("I3c", "fogo"), esc: w("I3c", "escuridão"), lit: w("I3c", "literal"), img: w("I3c", "imagem"), os: w("I3c", "Os"), disc: w("I3c", "discordam"),
  mas: w("I3d", "Mas"), pior2: w("I3d", "pior"), conta: w("I3d", "conta"), longe: w("I3d", "longe"), pres: w("I3d", "presença"), sen: w("I3d", "Senhor"),
  pensa: w("I3e", "Pensa"), abraco: w("I3e", "abraço"), risada: w("I3e", "risada"), paz: w("I3e", "paz"), tudo: w("I3e", "Tudo"), deus: w("I3e", "Deus"), agora: w("I3e", "Agora"), lugar: w("I3e", "lugar"), sem: w("I3e", "sem"), disso: w("I3e", "disso"),
};
const C = {
  c2: D(M.quem - 0.06), c3: D(M.pal - 0.06), c4: D(M.um - 0.06), c5: D(M.marc - 0.06), c6: D(M.ele - 0.06), c7: D(M.lit - 0.35), c8: D(M.os - 0.06),
  c9: D(M.mas - 0.06), c10: D(M.longe - 0.2), c11: D(M.pensa - 0.06), c12: D(M.tudo - 0.06), c13: D(M.agora - 0.06),
};

// ---------------------------------------------------------------- I3 — a ovelha puxa a cortina: parede de tijolo e um bilhete
const cena1 = (a: number) => {
  const t0 = INI.i3, ab = Easing.inOut(Easing.cubic)(k01(a, t0 + 0.05, M.como - 0.02)), vira = suave(a, M.e - 0.08, M.la - 0.02), pux = suave(a, t0 + 0.05, M.como), mostra = suave(a, M.como, M.e);
  return <V>
    <Teatro26 a={a} abre={0.9 * ab} cena="vazio" id="p5t">
      <ParedeTijolo />
      <g filter="url(#t2)" transform={`translate(1150 ${478 + 5 * s_(a * 2)}) rotate(${-2 + balanco(a, [M.la], 5, 2.4, 3)}) scale(${1 + 0.07 * pulso(a, [M.la], 4)})`}><Bilhete vira={vira} /></g>
    </Teatro26>
    <g filter="url(#t2)"><Ov id="p5o1" a={a} k={1} x={570} y={1085} s={2.5} expr={a > M.la + 0.1 ? "doce" : a > M.como ? "surpresa" : "feliz"} vira={a < M.la + 0.1 ? 0.45 : 0} olho={a < M.la + 0.1 ? [16, -4] : [0, 0]} incl={3 * s_(a * 2.6)}
      maoE={[lerp(-40, -122, pux) + 56 * mostra, lerp(-130, -104, pux)]} maoD={[lerp(66, 108, mostra), lerp(-66, -156, mostra)]} /></g>
  </V>;
};

// ---------------------------------------------------------------- I3b — Jesus na estrada do alto, mão no ombro, aponta a placa
const cena2 = (a: number) => {
  const and = Easing.out(Easing.quad)(k01(a, C.c2, M.avisou + 0.3)), dx = lerp(-150, 0, and), pas = (1 - and) * s_(a * 11), bob = Math.abs(pas) * 12, ap = salta(a, M.avisou - 0.08, 0.34), ol = a > M.avisou;
  return <V>
    <Ceu2 id="p5c2" /><Sol2 x={1150} y={170} r={62} /><Nuvem2 x={1500 - (a - C.c2) * 16} y={150} s={1.1} /><Nuvem2 x={420 + (a - C.c2) * 12} y={340} s={0.8} /><Passaros2 pts={[[760, 300, 1], [830, 270, 0.8], [900, 310, 0.7]]} />
    <Morro2 id="p5m1" longe d="M-200 700 Q300 520 800 660 T1600 600 L2200 690 L2200 1300 L-200 1300 Z" cor="#c9dcae" /><Vila2 x={360} y={650} s={0.7} />
    {/* barranco à direita */}
    <g filter="url(#t2)">
      <path d="M1700 760 L2200 730 L2200 1300 L1700 1300 Z" fill="#b9cfc4" {...J} />
      <path d="M1780 990 Q1920 920 2200 960 L2200 1300 L1780 1300 Z" fill="#86a58a" {...J} />
      <path d="M-200 800 Q500 740 1200 800 L1800 815 L1762 880 L1806 950 L1752 1040 L1790 1300 L-200 1300 Z" fill="#a9c77f" {...J} strokeWidth={6} />
      <path d="M-200 900 Q500 830 1200 890 L1776 900 L1786 978 Q1200 1000 500 960 T-200 1040 Z" fill="#efdcae" {...J} />
      <path d="M1800 815 L1762 880 L1806 950 L1752 1040 L1790 1300 L1700 1300 L1684 1040 L1732 950 L1694 880 L1724 820 Z" fill="#c79a62" {...J} strokeWidth={6} />
      <path d="M1712 920 l52 10 M1700 1000 l50 -8 M1704 1090 l60 12" stroke={L} strokeWidth={5} strokeLinecap="round" />
      <Arvore2 x={170} y={820} s={1.15} seed={6} />
      <g transform="translate(1590 870)"><g transform={`rotate(${balanco(a, [M.avisou], 4, 2.4, 3)})`}><PlacaCuidado /></g></g></g>
    <Tufos pts={[[90, 1030], [330, 840], [1480, 1030], [1650, 850]]} /><Flores2 pts={[[220, 1050], [1520, 850], [1430, 1045]]} />
    <g filter="url(#t2)">
      <Ov id="p5o2" a={a} k={1} x={800 + dx} y={985 - bob} s={2.25} passo={pas * 0.7} expr={ol ? "surpresa" : "feliz"} vira={ol ? 0.55 : 0.2} olho={ol ? [18, -10] : [6, -4]} maoE={[-74, -70]} maoD={[60, -84]} />
      <Ps id="p5j2" a={a} k={3} x={1180 + dx} y={990 - bob * 0.8} s={2.2} {...JESUS2} expr="fala" boca={boca(a, "I3b")} vira={ol ? 0.2 : -0.45} incl={-5 + 2 * s_(a * 2)} maoE={[-146, -104]} maoD={[lerp(66, 108, ap), lerp(-130, -262, ap)]} dedoD={ap > 0.4} />
    </g>
  </V>;
};

// ---------------------------------------------------------------- I3b — maquete: o alfinete cai no vale; "GEENA"
const cena3 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, M.geena - 0.3, M.geena)), amas = pulso(a, [M.geena], 9);
  return <V>
    <Maquete a={a} geena={suave(a, M.geena, M.geena + 0.3)} />
    {a > M.geena - 0.32 && <g filter="url(#t2)" transform={`translate(700 ${lerp(-160, 764, q)}) rotate(${balanco(a, [M.geena], 12, 3, 4)}) scale(${1.25 + 0.3 * amas} ${1.25 - 0.3 * amas})`}><Alfinete /></g>}
    {a > M.geena && [0, 1].map((i) => { const p = k01(a, M.geena + i * 0.25, M.geena + 0.8 + i * 0.25); return p > 0 && p < 1 ? <ellipse key={i} cx={700} cy={764} rx={40 + p * 180} ry={16 + p * 60} fill="none" stroke="#e0392b" strokeWidth={10 * (1 - p)} /> : null; })}
    <Placa x={1450} y={500} w={620} rot={-2 + s_(a * 2)} linhas={[["*GEENA*", 200]]} s={salta(a, M.geena + 0.04, 0.26, 2)} />
  </V>;
};

// ---------------------------------------------------------------- I3b — a maquete vira paisagem: o vale de Hinom, de dia
const cena4 = (a: number) => {
  const olha = a > M.jer - 0.1;
  return <V>
    <Ceu2 id="p5c4" /><Sol2 x={1730} y={170} r={60} /><Nuvem2 x={960 + (a - C.c4) * 20} y={190} s={1} /><Passaros2 pts={[[760 + (a - C.c4) * 60, 290, 1], [830 + (a - C.c4) * 60, 262, 0.8]]} />
    <ellipse cx={1300} cy={350} rx={560} ry={250} fill="#fff1b8" opacity={0.85 * suave(a, M.jer - 0.15, M.jer + 0.2)} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M620 560 Q780 400 1000 400 L1660 390 Q1900 420 2200 500 L2200 900 L560 900 Z" fill="#ead3a2" {...J} />
      <g transform="translate(1310 402)"><Vila2 x={-60} y={-46} s={1.1} longe={false} /><Muralha2 x={0} y={0} s={1.16} longe={false} /><Cipreste2 x={-470} y={6} s={0.9} /><Cipreste2 x={460} y={4} s={1} /></g>
      <path d="M700 470 Q1100 500 1500 450 T2200 520 M760 570 Q1100 610 1500 560 T2200 630 M660 660 Q1000 720 1400 670 T2200 750" fill="none" stroke="#b9955c" strokeWidth={6} strokeLinecap="round" />
      {[[820, 540], [1160, 500], [1520, 530], [1800, 600], [940, 650], [1350, 630]].map(([x, y], i) => <Pedra2 key={i} x={x} y={y} s={1.3} cor="#f3e4be" />)}
      {[[1010, 610, 0.5], [1300, 540, 0.42], [1660, 690, 0.55], [1880, 520, 0.45]].map(([x, y, s], i) => <Arvore2 key={i} x={x} y={y} s={s} seed={i + 2} />)}
      <path d="M-200 340 Q180 330 380 450 Q600 590 800 730 L1040 900 L-200 900 Z" fill="#d9bd85" {...J} />
      <path d="M-100 520 Q200 500 420 620 M-100 650 Q240 640 560 760" fill="none" stroke="#a88a55" strokeWidth={6} strokeLinecap="round" />
      <Arvore2 x={90} y={400} s={0.6} seed={4} /><Arvore2 x={470} y={560} s={0.55} seed={11} />
      <path d="M-200 820 Q500 760 1000 830 T2200 800 L2200 1300 L-200 1300 Z" fill="#b5d08d" {...J} />
      <Caminho2 d="M820 1300 Q900 960 1090 890 Q1240 840 1290 816 L1330 822 Q1290 880 1230 930 Q1110 1020 1180 1300 Z" />
      <Arvore2 x={1700} y={960} s={1.5} seed={7} /><Arvore2 x={1400} y={840} s={0.8} seed={13} />
    </g>
    <Tufos pts={[[180, 1040], [760, 900], [1350, 1010], [1560, 890]]} /><Flores2 pts={[[240, 960], [940, 940], [1500, 1040], [1850, 1010]]} />
    <g filter="url(#t2)">
      <g transform={`translate(350 ${800 + 3 * s_(a * 3)}) rotate(-9) scale(1.3)`}><Mochila /></g>
      <Ov id="p5o4" a={a} k={1} x={520} y={1070} s={2.45} expr={olha ? "surpresa" : "feliz"} vira={olha ? 0.55 : lerp(-0.4, 0.4, suave(a, M.vale, M.jer - 0.2))} olho={olha ? [18, -16] : [10, 0]} incl={olha ? -6 : 2 * s_(a * 3)} maoE={[-74, -70]} maoD={olha ? [106, -176] : [66, -70]} objPeito={<AlcasCamera />} />
    </g>
  </V>;
};

// ---------------------------------------------------------------- I3b — memória: altar vazio e rachado, um brinquedo caído, Jeremias de costas
const cena5 = (a: number) => <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#dde4e2" /><rect x={-200} y={340} width={2320} height={900} fill="#eee9d8" />
  <Nuvem2 x={1200 + (a - C.c5) * 22} y={170} s={1.7} cor="#f6f3ea" /><Nuvem2 x={1700 + (a - C.c5) * 16} y={330} s={1.1} cor="#f6f3ea" /><Nuvem2 x={760 + (a - C.c5) * 26} y={300} s={1.3} cor="#f6f3ea" />
  <Morro2 id="p5m5" longe d="M-200 620 Q300 470 800 590 T1700 540 L2200 590 L2200 1300 L-200 1300 Z" cor="#cdd3b8" />
  <g filter="url(#t2)">
    <path d="M-200 780 Q600 720 1200 770 T2200 750 L2200 1300 L-200 1300 Z" fill="#c6c096" {...J} />
    <g transform="translate(1180 850)"><Altar /></g>
    <g transform="translate(470 1000) scale(1.95)"><JeremiasCostas a={a} /></g>
    <g transform="translate(1000 940) scale(1.35)"><Brinquedo a={a} /></g>
    <Arvore2 x={1780} y={830} s={1.05} seed={3} cor="#a8b58a" />
  </g>
  {[[850, 870, 1.6], [930, 868, 1.2], [1500, 866, 1.8], [1570, 880, 1.2], [180, 950, 1.5], [1290, 1010, 1.3], [870, 1030, 1], [1700, 990, 1.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) skewX(${-12 + 9 * s_(a * 2.6 + i)})`}><Tufos pts={[[0, 0, s * 1.6]]} cor="#6f7d4a" sw={4.5} op={1} /></g>)}
  {Array.from({ length: 9 }, (_, i) => { const t = (a - C.c5) * (0.2 + (i % 3) * 0.05) + i * 0.13, x = ((t % 1.2) * 2100) - 100, y = 420 + ((i * 137) % 520) + 40 * s_(t * 14 + i); return <path key={i} transform={`translate(${x} ${y}) rotate(${t * 500 + i * 40})`} d="M-16 0 Q0 -13 16 0 Q0 13 -16 0 Z" fill="#b9a05c" stroke={L} strokeWidth={3} />; })}
  <Ref26 x={1610} y={180} txt="JR 7:31" s={salta(a, M.pior - 0.1, 0.3)} />
</V>;

// ---------------------------------------------------------------- I3c — duas cartas: FOGO e ESCURIDÃO; a ovelha sem entender
const cena6 = (a: number) => {
  const f = k01(a, M.fogo - 0.22, M.fogo + 0.14), e = k01(a, M.esc - 0.2, M.esc + 0.16), conf = a > M.esc + 0.4;
  const olha = conf ? s_((a - M.esc - 0.4) * 6.4 - Math.PI / 2) : a > M.esc - 0.15 ? 1 : a > M.fogo - 0.25 ? -1 : 0;
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#f6e6bf" /><rect x={-200} y={890} width={2320} height={420} fill="#e2b578" /><path d="M-200 890 L2200 890" stroke={L} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${60 + i * 170} -100 L${60 + i * 170} 888`} stroke="#ecd6a4" strokeWidth={26} />)}
    <g filter="url(#t2)">
      <g transform={`translate(420 ${590 + 6 * s_(a * 2.2)}) rotate(-3)`}><CartaFF a={a} vira={f} /></g>
      <g transform={`translate(1500 ${590 + 6 * s_(a * 2.2 + 2)}) rotate(3)`}><CartaFF a={a} vira={e} escura /></g>
      <Ov id="p5o6" a={a} k={1} x={960} y={1030} s={2.2} expr={conf ? "surpresa" : "feliz"} vira={olha * 0.7} olho={[olha * 20, -4]} incl={olha * 5} maoE={conf ? [-104, -148] : [-70, -62]} maoD={conf ? [104, -148] : [70, -62]} />
    </g>
    {conf && <text x={960} y={330 - 10 * s_(a * 5)} fontFamily={FONTE.titulo} fontSize={200} fill="#c8392b" stroke="#fffaf0" strokeWidth={14} paintOrder="stroke" textAnchor="middle" transform={`rotate(${8 * s_(a * 3)} 960 270)`}>?</text>}
    <Ref26 x={1500} y={200} txt="MT 25:30" s={salta(a, M.esc + 0.25, 0.28)} />
  </V>;
};

// ---------------------------------------------------------------- I3c — a mesa redonda: LITERAL x IMAGEM (ninguém ganha)
const Plaquinha: React.FC<{ txt: string; cor: string; s: number; rot: number }> = ({ txt, cor, s, rot }) => s <= 0 ? null : <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-200} y={-70} width={400} height={140} rx={16} fill="#fffaf0" {...J} strokeWidth={7} /><rect x={-184} y={-54} width={368} height={108} rx={10} fill="none" stroke={cor} strokeWidth={6} />
  <text y={34} fontFamily={FONTE.titulo} fontSize={96} fill={cor} textAnchor="middle">{txt}</text>
</g>;
const Mesa2 = (a: number) => {
  const fa = a > M.lit - 0.1 && a < M.img - 0.15, fb = a >= M.img - 0.15 && a < M.os;
  const tenis = a < M.lit - 0.1 ? 0 : a < M.os ? (a < M.img - 0.1 ? -1 : 1) : Math.tanh(4 * s_((a - M.os) * 6.6 - Math.PI / 2));
  const A = salta(a, M.lit - 0.1, 0.28), B = salta(a, M.img - 0.1, 0.28), ha = fa || (a > M.os && tenis < 0), hb = fb || (a > M.os && tenis > 0);
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#e6efdc" /><rect x={-200} y={640} width={2320} height={700} fill="#dcb98a" /><path d="M-200 640 L2200 640" stroke={L} strokeWidth={5} />
    <g filter="url(#t2)">
      <rect x={720} y={110} width={480} height={380} rx={12} fill="#a9d6ea" {...J} strokeWidth={16} /><circle cx={1090} cy={200} r={46} fill="#fbe2a0" stroke={L} strokeWidth={4} /><path d="M728 420 Q860 320 990 400 T1192 380 L1192 482 L728 482 Z" fill="#a9c77f" {...J} /><path d="M960 116 L960 484 M726 300 L1194 300" stroke="#fffaf0" strokeWidth={11} />
      <Nuvem2 x={820 + ((a - C.c7) * 20)} y={200} s={0.6} />
      {[170, 1750].map((x, i) => <g key={x} transform={`translate(${x} 640)`}><path d="M-52 -90 L52 -90 L40 0 L-40 0 Z" fill="#c46a3a" {...J} />{[-44, -18, 8, 34, 52].map((d, j) => <path key={j} d={`M0 -90 q${d * 0.4} -90 ${d * 1.8 + 3 * s_(a * 2 + j + i)} ${-120 - (j % 2) * 44}`} stroke="#6f9a5a" strokeWidth={18} fill="none" strokeLinecap="round" />)}</g>)}
    </g>
    <g filter="url(#t2)">
      <Ov id="p5o7" a={a} k={1} x={960} y={1060} s={2.3} expr={a > M.os ? "surpresa" : "feliz"} vira={tenis * 0.8} olho={[tenis * 22, 0]} incl={tenis * 7} maoE={[-52, -96]} maoD={[52, -96]} />
      <Ps id="p5v7" a={a} k={2} x={420} y={1090} s={2.2} tunica="#8fb0a6" faixa="#8a5631" cabeloTipo="curto" cabelo="#e8e2d6" barba="curta" barbaCor="#efeae0" expr={ha ? "fala" : "sorri"} boca={ha ? boca(a, "I3c") : 0} vira={0.3} incl={ha ? 5 : 0} maoE={[-84, -186]} maoD={[84, -186]}
        frente={<g transform="translate(9 0)" fill="#eaf6fa" fillOpacity={0.3} stroke={L} strokeWidth={4}><circle cx={-19} cy={-289} r={17} /><circle cx={21} cy={-289} r={17} /><path d="M-2 -290 L4 -290" /></g>} />
      <Ps id="p5w7" a={a} k={4} x={1500} y={1090} s={2.2} mulher tunica="#cf7f66" faixa="#8a5631" cabeloTipo="longo" cabelo="#3f2718" pele="#d8a077" expr={hb ? "fala" : "sorri"} boca={hb ? boca(a, "I3c") : 0} vira={-0.3} incl={hb ? -5 : 0} maoE={[-84, -186]} maoD={[84, -186]} />
    </g>
    <g filter="url(#t2)">
      <path d="M180 880 Q180 800 960 800 Q1740 800 1740 880 Q1740 960 960 964 Q180 960 180 880 Z" fill="#c98a4e" {...J} strokeWidth={6} /><path d="M180 880 Q200 960 960 964 Q1720 960 1740 880 L1740 930 Q1710 1030 960 1034 Q210 1030 180 930 Z" fill="#a86b3c" {...J} strokeWidth={6} />
      <path d="M870 1030 L850 1300 L1070 1300 L1050 1030 Z" fill="#a86b3c" {...J} />
      {[650, 1270].map((x, i) => <g key={x} transform={`translate(${x} 866) rotate(${i ? 5 : -5}) scale(0.4 0.3)`}><BibliaGrande abre={1} a={a} /></g>)}
      <g transform="translate(800 900)"><Xicara a={a} s={0.95} /></g><g transform="translate(1120 900)"><Xicara a={a} s={0.95} cor="#e8a24a" /></g>
    </g>
    <g filter="url(#t2)">
      <g transform={`translate(420 ${700 - 26 * pulso(a, [M.lit], 5) + 4 * s_(a * 3)})`}><Plaquinha txt="LITERAL" cor="#c8392b" s={A} rot={-3} /></g>
      <g transform={`translate(1500 ${700 - 26 * pulso(a, [M.img], 5) + 4 * s_(a * 3 + 2)})`}><Plaquinha txt="IMAGEM" cor="#2f66a8" s={B} rot={3} /></g>
    </g>
  </V>;
};

// ---------------------------------------------------------------- I3d — Paulo escreve, para a pena, olha pra você
const cena9 = (a: number) => {
  const para = M.conta - 0.1, t = Math.min(a, para), olha = suave(a, para + 0.1, para + 0.55), mx = 40 + 20 * s_(t * 11), my = -150 + 5 * s_(t * 22);
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#f4dfb2" />
    <g filter="url(#t2)">
      <path d="M1250 620 L1250 270 Q1470 40 1690 270 L1690 620 Z" fill="#a9d6ea" {...J} strokeWidth={18} />
      <circle cx={1560} cy={260} r={54} fill="#fbe2a0" stroke={L} strokeWidth={4} /><path d="M1258 520 Q1380 420 1500 500 T1682 470 L1682 612 L1258 612 Z" fill="#a9c77f" {...J} /><Cipreste2 x={1330} y={600} s={1.3} /><Cipreste2 x={1630} y={590} s={1} />
      <path d="M1220 620 L1720 620 L1720 650 L1220 650 Z" fill="#c98a4e" {...J} />
      <path d="M120 420 L470 420 L470 444 L120 444 Z" fill="#b9793f" {...J} />{[[180, "#f3e6c8"], [260, "#e8d3a4"], [344, "#f3e6c8"]].map(([x, c], i) => <g key={i} transform={`translate(${x} 388)`}><ellipse rx={30} ry={32} fill={c as string} {...J} /><ellipse rx={10} ry={11} fill="#b98557" stroke={L} strokeWidth={3} /></g>)}
      <path d="M420 390 q-6 -46 22 -60 l0 -18 l24 0 l0 18 q28 14 22 60 z" fill="#c46a3a" {...J} />
    </g>
    <path d="M1260 280 L1690 280 L1100 1300 L520 1300 Z" fill="#fff3c0" opacity={0.3 + 0.03 * s_(a)} />
    <g filter="url(#t2)">
      <Ps id="p5pa" a={a} k={4} x={840} y={1310} s={2.85} {...PAULO7} expr={a > para ? "triste" : "calmo"} vira={lerp(0.35, 0, olha)} incl={lerp(8, -4, olha) + 1.2 * s_(a * 1.6)} maoE={[-70, -154]} maoD={[mx, my - 10 * olha]} frente={<TufosPaulo />} />
      <path d="M180 900 L1560 880 L1600 960 L150 980 Z" fill="#c98a4e" {...J} strokeWidth={6} /><path d="M150 980 L1600 960 L1600 1010 L150 1030 Z M230 1026 L230 1300 L300 1300 L300 1024 Z M1450 1012 L1450 1300 L1520 1300 L1520 1010 Z" fill="#a86b3c" {...J} />
      <path d="M640 884 L1140 874 L1180 952 L610 962 Z" fill="#fbf1d6" {...J} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${680 - i * 8} ${896 + i * 20} l${180 + 40 * i + 120 * k01(t, C.c9, para) * (i === 2 ? 1 : 0)} -4`} stroke="#8a6c58" strokeWidth={6} strokeLinecap="round" strokeDasharray="40 12" />)}
      <g transform={`translate(${840 + mx * 2.85 + 18} ${1310 + (my - 10 * olha) * 2.85 + 24}) rotate(${a > para ? 12 : 8 * s_(t * 11)})`}><PenaEscrita /></g>
      <g transform="translate(1360 920) scale(1.3)"><Vela /></g>
    </g>
  </V>;
};

// ---------------------------------------------------------------- I3d — longe dele: a casa com Jesus à porta fica pra trás, o campo perde a cor
const cena10 = (a: number) => {
  const p = suave(a, C.c10 - 0.1, M.sen + 0.6), cinza = suave(a, M.longe - 0.1, M.sen + 0.3);
  const q = 1 - p, x = q * q * 1060 + 2 * q * p * 760 + p * p * 470, y = q * q * 1010 + 2 * q * p * 850 + p * p * 750, s = lerp(1.9, 0.92, p);
  return <V>
    <g style={{ filter: `grayscale(${0.9 * cinza}) brightness(${1 + 0.05 * cinza})` }}>
      <Ceu2 id="p5c10" /><Sol2 x={1060} y={190} r={52} halo={1 - cinza} /><Nuvem2 x={260 + (a - C.c10) * 14} y={560} s={0.8} />
      <Morro2 id="p5m10a" longe d="M-200 640 Q200 540 600 630 T1400 590 L2200 630 L2200 1300 L-200 1300 Z" cor="#c9dcae" />
      <g filter="url(#t2)"><path d="M-200 700 Q500 640 1100 710 T2200 690 L2200 1300 L-200 1300 Z" fill="#a9c77f" {...J} />
        <path d="M1380 862 Q900 900 700 830 Q540 760 330 690 L366 682 Q600 730 800 790 Q1000 846 1620 848 Z" fill="#efdcae" {...J} />
        <path d="M1380 862 Q1000 920 920 1300 L1400 1300 Q1360 940 1620 862 Z" fill="#efdcae" {...J} />
        <Arvore2 x={150} y={830} s={0.95} seed={4} /><Arvore2 x={760} y={718} s={0.45} seed={9} /><Arvore2 x={1040} y={760} s={0.55} seed={2} /></g>
      <Tufos pts={[[120, 960], [560, 900], [780, 1010], [1800, 990]]} /><Flores2 pts={[[240, 1000], [640, 960], [1720, 960]]} />
    </g>
    <ellipse cx={1520} cy={620} rx={lerp(560, 300, p)} ry={lerp(500, 320, p)} fill="#ffdf8a" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M1250 860 L1250 380 L1830 374 L1830 860 Z" fill="#f7e4b8" {...J} strokeWidth={6} /><path d="M1200 392 L1540 170 L1884 384 L1850 420 L1540 232 L1232 428 Z" fill="#d8604a" {...J} strokeWidth={6} /><path d="M1250 388 L1540 208 L1830 382 Z" fill="#f7e4b8" />
      <path d="M1384 860 L1384 500 Q1530 370 1676 500 L1676 860 Z" fill="#ffe9a0" {...J} strokeWidth={8} />
      {[1290, 1724].map((x) => <g key={x}><rect x={x} y={540} width={66} height={90} rx={30} fill="#ffe9a0" {...J} /><path d={`M${x + 33} 542 L${x + 33} 628 M${x + 2} 586 L${x + 64} 586`} stroke={L} strokeWidth={4} /></g>)}
      <path d="M1360 862 L1700 858 L1712 884 L1348 888 Z" fill="#d9b98a" {...J} />
      <Ps id="p5j10" a={a} k={3} x={1530} y={866} s={1.48} {...JESUS2} expr="triste" vira={-0.45} incl={-5} maoE={[-122, -206]} maoD={[60, -130]} />
      <Flores2 pts={[[1230, 880, 1.2], [1300, 892], [1760, 884, 1.2], [1850, 876]]} />
    </g>
    <g filter="url(#t2)" style={{ filter: `grayscale(${0.6 * cinza})` }}><Ov id="p5o10" a={a} k={1} x={x} y={y - Math.abs(s_(a * 7)) * 12 * s * (1 - p * p)} s={s} passo={s_(a * 7) * 0.8 * (1 - p * p)} expr="triste" orelha={0.4 + 0.4 * cinza} vira={p > 0.8 ? 0.55 : -0.45} incl={p > 0.8 ? 6 : -4} olho={p > 0.8 ? [16, 0] : [-12, 4]} maoE={[-60, -58]} maoD={[60, -58]} /></g>
    <Placa x={640} y={360} w={880} rot={-2} linhas={[["*LONGE* DELE", 150]]} s={salta(a, M.pres + 0.3, 0.26)} />
    <Ref26 x={900} y={505} txt="2TS 1:9" s={salta(a, M.sen, 0.28)} />
  </V>;
};

// ---------------------------------------------------------------- I3e — um cartão por palavra: abraço, risada, paz
const POS: [number, number, number][] = [[360, 640, -4], [960, 660, 1.5], [1560, 640, 4]];
const cena11 = (a: number) => {
  const ts = [M.abraco, M.risada, M.paz], ini = [C.c11, M.risada - 0.08, M.paz - 0.08];
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#fbe7b4" />
    {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2 + a * 0.08; return <path key={i} d={`M960 560 L${960 + 1700 * Math.cos(g)} ${560 + 1700 * s_(g)} L${960 + 1700 * Math.cos(g + 0.2)} ${560 + 1700 * s_(g + 0.2)} Z`} fill="#fff4d6" opacity={0.75} />; })}
    {([0, 1, 2] as const).map((n) => {
      if (a < ini[n]) return null;
      const ent = n === 0 ? lerp(0.86, 1, Easing.out(Easing.back(1.6))(k01(a, ini[0], ini[0] + 0.35))) : Easing.out(Easing.back(1.3))(k01(a, ini[n], ini[n] + 0.28));
      const sai = n < 2 ? suave(a, ini[n + 1] - 0.04, ini[n + 1] + 0.3) : suave(a, C.c12 - 0.36, C.c12);
      const [px, py, pr] = POS[n];
      const x = lerp(960, px, sai), y = lerp(590, py, sai) + (n && a < ini[n] + 0.3 ? (1 - ent) * 500 : 0), s = lerp(1.16 + 0.05 * pulso(a, [ts[n]], 5), 0.86, sai);
      return <g key={n} filter="url(#t2)" transform={`translate(${x} ${y}) rotate(${lerp(-1.5 + s_(a * 2) * 0.8, pr, sai)}) scale(${s * (n === 0 ? ent : 0.6 + 0.4 * ent)})`}><Cartao a={a} n={n} id={`a${n}`} /></g>;
    })}
  </V>;
};

// ---------------------------------------------------------------- I3e — tudo pende de fios dourados que sobem pra luz… e depois os fios se soltam
const SOL: [number, number] = [1060, 112];
const CORTES = [M.agora + 0.22, M.agora + 0.62, M.lugar + 0.18];
const ORDEM = [0, 2, 1];
const cartoesPendurados = (a: number) => {
  const limpa = suave(a, M.agora + 0.5, M.sem + 0.05), luz = 1 - limpa, ri = pulso(a, [M.deus], 3);
  const abr = suave(a, M.sem + 0.05, M.sem + 0.55), olha = suave(a, M.sem + 0.5, M.sem + 0.75), lado = olha * Math.tanh(3 * s_((a - M.sem - 0.5) * 4.6));
  return <V>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#fbf4e2" />
    <g opacity={luz}>
      <rect x={-300} y={-300} width={2520} height={1700} fill="#fbe2a6" />
      {Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2 + a * 0.1; return <path key={i} d={`M${SOL[0]} ${SOL[1]} L${SOL[0] + 2100 * Math.cos(g)} ${SOL[1] + 2100 * s_(g)} L${SOL[0] + 2100 * Math.cos(g + 0.17)} ${SOL[1] + 2100 * s_(g + 0.17)} Z`} fill="#fff4d6" opacity={0.7} />; })}
      <circle cx={SOL[0]} cy={SOL[1]} r={230 + 60 * ri} fill="#fff6cf" filter="url(#bri2)" />
    </g>
    {/* a ovelha estava atrás do cartão do meio o tempo todo */}
    {a > CORTES[0] && <g filter="url(#t2)"><Ov id="p5o13" a={a} k={1} x={960} y={880} s={1.9} expr={a > M.sem ? "triste" : "surpresa"} orelha={0.75 * suave(a, M.sem, M.sem + 0.6)} vira={lado * 0.75} olho={[lado * 20, a > M.sem ? 2 : -8]} incl={lado * 6 + 5 * abr * (1 - olha)}
      maoE={[lerp(-70, 34, abr), lerp(-62, -96, abr)]} maoD={[lerp(70, -34, abr), lerp(-62, -78, abr)]} /></g>}
    {ORDEM.map((n, i) => {
      const [px, py, pr] = POS[n], corte = CORTES[i], solto = k01(a, corte, corte + 0.55), some = k01(a, corte + 0.08, corte + 0.55);
      const bal = 1.4 * s_(a * 2 + n * 2) * (1 - solto) + balanco(a, [M.tudo + n * 0.12], 3, 1.4, 1.6);
      const x = px + (n - 1) * 110 * solto, y = py + 190 * solto * solto, top: [number, number] = [x, y - 300], cresce = suave(a, C.c12 + 0.02 + n * 0.08, C.c12 + 0.45 + n * 0.08);
      const d = a < corte ? `M${SOL[0]} ${SOL[1]} L${lerp(SOL[0], top[0], cresce)} ${lerp(SOL[1], top[1], cresce)}`
        : `M${SOL[0]} ${SOL[1]} Q${lerp(SOL[0], px, 0.3) + 60 * s_(a * 12 + n)} ${SOL[1] + 110 * (1 - solto)} ${lerp(lerp(SOL[0], px, 0.6), SOL[0], solto)} ${lerp(lerp(SOL[1], py - 300, 0.6), SOL[1] + 40, solto)}`;
      return <g key={n}>
        <g opacity={1 - limpa}><path d={d} fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" /><path d={d} fill="none" stroke="#f2c94c" strokeWidth={7} strokeLinecap="round" />
          {a > M.deus - 0.3 && a < corte && [0, 1].map((k) => { const u = 1 - ((a * 0.9 + k / 2 + n * 0.2) % 1); return <circle key={k} cx={lerp(SOL[0], top[0], u)} cy={lerp(SOL[1], top[1], u)} r={11} fill="#fff6c8" stroke="#d9a02e" strokeWidth={4} />; })}</g>
        {some < 1 && <g opacity={1 - some} style={{ filter: `grayscale(${k01(a, corte - 0.05, corte + 0.16)})` }}><g filter="url(#t2)" transform={`translate(${x} ${y}) rotate(${pr + bal + (n - 1 || 0.5) * 24 * solto} 0 -300) scale(${0.86 - 0.1 * some})`}><Cartao a={Math.min(a, corte)} n={n as 0 | 1 | 2} id={`b${n}`} /><circle cy={-330} r={15} fill="#f2c94c" {...J} /></g></g>}
        {a >= corte && a < corte + 0.22 && <g transform={`translate(${lerp(SOL[0], px, 0.6)} ${lerp(SOL[1], py - 300, 0.6)})`} stroke="#d9a02e" strokeWidth={8} strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((k) => { const g = (k / 6) * Math.PI * 2, r = 20 + 200 * (a - corte); return <path key={k} d={`M${r * Math.cos(g)} ${r * s_(g)} L${(r + 30) * Math.cos(g)} ${(r + 30) * s_(g)}`} />; })}</g>}
      </g>;
    })}
    <g opacity={luz}><Sol2 x={SOL[0]} y={SOL[1]} r={64 + 10 * ri} halo={0.6} />
      <Brilhos a={a} pts={[[1250, 90, 30], [900, 210, 22], [1200, 270, 24]]} /></g>
    {a < M.agora && <Ref26 x={1610} y={190} txt="TG 1:17" s={salta(a, M.deus - 0.15, 0.3)} />}
  </V>;
};

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 1040, 540), cena: cena1 },
  { de: C.c2, cam: push(1.0, 1.06, 960, 540, 1080, 560), cena: cena2 },
  { de: C.c3, cam: (a) => camEntre(a, C.c3, C.c4, [1.0, 960, 540], [1.12, 900, 580]), cena: cena3 },
  { de: C.c4, cam: (a) => camEntre(a, C.c4, C.c4 + 1.6, [1.2, 1000, 470], [1.0, 960, 540]), cena: cena4 },
  { de: C.c5, cam: push(1.0, 1.07, 960, 540, 940, 620), cena: cena5 },
  { de: C.c6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.c7, cam: push(1.0, 1.04, 960, 540, 960, 600), cena: Mesa2 },
  { de: C.c8, cam: push(1.16, 1.2, 960, 640, 960, 640), cena: Mesa2 },
  { de: C.c9, cam: push(1.0, 1.08, 960, 540, 870, 540), cena: cena9 },
  { de: C.c10, cam: (a) => camEntre(a, C.c10, M.pres + 0.3, [1.24, 1190, 640], [1.0, 960, 540]), cena: cena10 },
  { de: C.c11, cam: push(1.0, 1.03), cena: cena11 },
  { de: C.c12, cam: (a) => camEntre(a, M.sem - 0.1, INI.i4, [1.0, 960, 540], [1.22, 960, 640]), cena: cartoesPendurados },
];
export const APOIO_5: Ap[] = [
  { t: M.quem - 0.05, txt: "QUEM *AMA*, AVISA", ate: M.pal - 0.1 },
  { t: M.vale - 0.05, txt: "UM VALE *DE VERDADE*", ate: M.marc - 0.1 },
  { t: M.marc - 0.05, txt: "UMA *MEMÓRIA* DOLOROSA", ate: M.ele - 0.1 },
  { t: M.fogo - 0.05, txt: "*FOGO*... E ESCURIDÃO", ate: M.lit - 0.4 },
  { t: M.os - 0.05, txt: "OS CRISTÃOS *DISCORDAM*", ate: M.mas - 0.1 },
  { t: M.pior2 - 0.05, txt: "O *PIOR* DE TUDO", ate: M.longe - 0.25 },
  { t: M.abraco - 0.05, txt: "O *ABRAÇO*", ate: M.risada - 0.08 },
  { t: M.risada - 0.05, txt: "A *RISADA*", ate: M.paz - 0.08 },
  { t: M.paz - 0.05, txt: "A *PAZ*", ate: M.tudo - 0.1 },
  { t: M.tudo - 0.05, txt: "TUDO DE BOM VEM *DE DEUS*", ate: M.agora - 0.1 },
  { t: M.agora - 0.05, txt: "SEM *NADA* DISSO", ate: INI.i4 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.08, sfx: "pano", forca: 0.45 }, { t: M.la - 0.14, sfx: "pagina", forca: 0.45 },
  { t: M.avisou - 0.05, sfx: "pop", forca: 0.35 }, { t: C.c3, sfx: "pagina", forca: 0.35 }, { t: M.geena, sfx: "tum", forca: 0.55 }, { t: C.c4, sfx: "whoosh", forca: 0.35 }, { t: C.c4 + 0.3, sfx: "passaros", forca: 0.3 },
  { t: C.c5 + 0.05, sfx: "vento_seco", forca: 0.35 }, { t: M.fogo - 0.18, sfx: "pagina", forca: 0.5 }, { t: M.esc - 0.16, sfx: "pagina", forca: 0.5 }, { t: M.lit - 0.08, sfx: "pop", forca: 0.4 }, { t: M.img - 0.08, sfx: "pop", forca: 0.4 },
  { t: C.c9 + 0.1, sfx: "caneta", forca: 0.4 }, { t: M.pres + 0.3, sfx: "tum", forca: 0.3 },
  { t: M.abraco - 0.05, sfx: "abraco", forca: 0.45 }, { t: M.risada - 0.08, sfx: "risadinha", forca: 0.4 }, { t: M.paz - 0.08, sfx: "passaros", forca: 0.35 }, { t: M.tudo, sfx: "coral_brilho", forca: 0.35 },
  { t: CORTES[0], sfx: "pop", forca: 0.35 }, { t: CORTES[1], sfx: "pop", forca: 0.3 }, { t: CORTES[2], sfx: "pop", forca: 0.25 },
];
