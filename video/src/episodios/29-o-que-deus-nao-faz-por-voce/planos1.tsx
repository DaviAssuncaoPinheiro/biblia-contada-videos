// Ep. 29 — PARTE 1: gancho (H1–H4). Quadro 0: Rafa de pernas pro ar no sofá, e tudo caindo do céu no colo dele.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Sala7 } from "../27-nao-vai-existir-no-ceu/elenco7";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Celular29, Folha26, FundoRaios, J27, JESUS2, Lupa26, Moldura29, Placa, PortaVelha, Rafa, Sofa29 } from "./kit29";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  tudo: w("H1", "tudo"), nao: w("H1", "Não"), seu: w("H1", "seu"), ta: w("H1", "Tá"), mat: w("H1", "Mateus"), vq: w("H1", "vinte"),
  orar: w("H2", "orar"), sentar: w("H2", "sentar"), esp: w("H2", "esperar"), esq: w("H2", "Esquece"),
  coisas: w("H3", "coisas"), prim: w("H3", "primeira"), bloq: w("H3", "bloqueou"),
  quadro: w("H4", "quadro"), bat: w("H4", "batendo"), falta: w("H4", "Falta"), voce: w("H4", "Você"), nunca: w("H4", "nunca"),
};
const HIT = D(M.esq + 0.14), CAI = D(M.nao + 0.14);
const C = { p2: D(M.nao - 0.08), p3: D(M.ta - 0.06), p4: D(T.H2 - 0.06), p5: D(M.sentar - 0.12), p6: D(M.esq - 0.06), p7: D(T.H3 - 0.06), p8: D(M.prim - 0.2), p9: D(T.H4 - 0.06), p10: D(M.falta - 0.06) };

// ------------------------------------------------------------------ coisas que caem do céu
const Caixa: React.FC<{ cor: string; laco: string }> = ({ cor, laco }) => <g><path d="M-62 -48 L62 -48 L56 60 L-56 60 Z" fill={cor} {...J27} strokeWidth={5} /><path d="M-72 -72 L72 -72 L72 -42 L-72 -42 Z" fill={cor} {...J27} strokeWidth={5} /><path d="M-13 -72 L13 -72 L13 60 L-13 60 Z" fill={laco} {...J27} /><path d="M0 -72 C-54 -122 -66 -82 0 -72 C54 -122 66 -82 0 -72 Z" fill={laco} {...J27} strokeWidth={5} /></g>;
const Vaga: React.FC = () => <g><path d="M-72 -92 L68 -96 L74 90 L-68 94 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-28} fontFamily={FONTE.titulo} fontSize={56} fill="#c8392b" textAnchor="middle">VAGA</text>{[0, 1, 2].map((i) => <path key={i} d={`M-46 ${4 + i * 26} L${46 - i * 14} ${2 + i * 26}`} stroke={L} strokeWidth={6} opacity={0.45} strokeLinecap="round" />)}</g>;
const Chave: React.FC = () => <g><circle cy={-52} r={40} fill="#f6c945" {...J27} strokeWidth={6} /><circle cy={-52} r={16} fill="#fbe6b8" {...J27} /><path d="M-11 -14 L11 -14 L11 82 L-11 82 Z M11 40 L40 40 L40 58 L11 58 Z M11 68 L32 68 L32 84 L11 84 Z" fill="#f6c945" {...J27} strokeWidth={5} /></g>;
const Saco: React.FC = () => <g><path d="M-28 -52 C-104 0 -92 80 0 80 C92 80 104 0 28 -52 Z" fill="#c99a5c" {...J27} strokeWidth={5} /><path d="M-36 -86 Q0 -66 36 -86 L28 -52 L-28 -52 Z" fill="#dcb277" {...J27} strokeWidth={5} /><circle cy={16} r={32} fill="#f6c945" {...J27} /><path d="M0 -4 L0 36" stroke={L} strokeWidth={6} strokeLinecap="round" /></g>;
const COISAS = [<Caixa key="a" cor="#e2705a" laco="#f6c945" />, <Vaga key="b" />, <Chave key="c" />, <Saco key="d" />, <Caixa key="e" cor="#7fb6cf" laco="#fffaf0" />];
export const Bloco: React.FC = () => <g><path d="M-290 -150 L290 -156 L296 150 L-296 154 Z" fill="#c08a52" {...J27} strokeWidth={8} /><path d="M-290 -150 L290 -156 L246 -206 L-246 -202 Z" fill="#dcae74" {...J27} strokeWidth={8} />{[-262, 262].map((x) => [-120, 122].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={10} fill="#8a5631" stroke={L} strokeWidth={3} />))}<text y={52} fontFamily={FONTE.titulo} fontSize={136} fill="#fffaf0" stroke={L} strokeWidth={14} paintOrder="stroke" textAnchor="middle">SUA PARTE</text></g>;

/** sofá com alguém sentado: (x, y) = chão, s = escala de tudo; a pessoa vem em coordenadas do sofá (pés em y≈10) */
const sofa = (x: number, y: number, s: number, quem: React.ReactNode, bate = 0) => <g transform={`translate(${x} ${y}) scale(${s})`}><Sofa29 parte="tras" />{quem}<Sofa29 parte="frente" pernas={quem ? "#4f6f95" : undefined} bate={bate} /></g>;

// ---------------------------------------------------------------- P1 — QUADRO 0: tudo cai do céu
const feixe = (a: number, op = 1) => <g opacity={op}><path d="M700 -100 L1340 -100 L1720 1200 L320 1200 Z" fill="#fff6c8" opacity={0.72 + 0.06 * s_(a * 5)} filter="url(#bri2)" /></g>;
const cena1 = (a: number) => <V>
  <Sala7 a={a} />{feixe(a)}
  <g filter="url(#t2)">
    {sofa(1040, 1150, 2.2, <Rafa id="h1r" a={a} k={2} x={0} y={-24} s={1} expr="sorri" esp incl={3 * s_(a * 5)} maoE={[-82, -262]} maoD={[82, -262]} />, 5 * s_(a * 9))}
    {[[640, 330, 0], [1500, 330, 1], [1330, 600, 2], [720, 640, 3], [1680, 690, 4]].map(([x, y, i]) => <g key={i} transform={`translate(${x + 14 * s_(a * 3 + i)} ${y + 150 * a - 20}) rotate(${(i % 2 ? 1 : -1) * (12 + 26 * a)}) scale(1.12)`}>{COISAS[i]}</g>)}
    <Ov id="h1o" a={a} k={1} x={270} y={1240} s={2.3} expr="surpresa" vira={0.4} olho={[16, -18]} pulo={26 * abs(s_(a * 7))} maoE={[-76, -190 + 8 * s_(a * 14)]} maoD={[84, -204 + 8 * s_(a * 14 + 1)]} />
  </g>
  <Placa x={960} y={142} w={1560} rot={-1} linhas={[["DEUS FAZ *TUDO* POR VOCÊ?", 142]]} s={0.98 + 0.05 * pulso(a, [M.tudo], 6)} />
</V>;
// ---------------------------------------------------------------- P2 — NÃO: cai a caixa "SUA PARTE" no colo
const cena2 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, CAI - 0.22, CAI)), bt = a >= CAI, p = pulso(a, [CAI], 5), pu = suave(a, M.seu - 0.3, M.seu + 0.2);
  return <V>
    <g transform="translate(-300 -190) scale(1.3)"><Sala7 a={a} /></g>{feixe(a, 1 - k01(a, C.p2, CAI))}
    <g filter="url(#t2)">
      {sofa(1040, 1270 + 20 * p, 2.6, <Rafa id="h2r" a={a} k={2} x={0} y={-24 + 12 * p} s={1} expr={bt ? "espanto" : "sorri"} olho={[bt ? -4 : 0, bt ? 12 : -10]} maoE={bt ? [-88, -160] : [-82, -262]} maoD={bt ? [88, -160] : [82, -262]} />)}
      <g transform={`translate(1040 ${lerp(-300, 980, q) + 20 * p}) rotate(${2 * s_(a * 2)}) scale(${1.05 + 0.06 * p} ${1.05 - 0.12 * p})`}><Bloco /></g>
      <Ov id="h2o" a={a} k={1} x={270} y={1250} s={2.6} ss={amassa(a, [CAI + 0.04], 0.14, 0.4)} expr={pu > 0.3 ? "firme" : bt ? "surpresa" : "feliz"} vira={0.5} olho={[20, -4]} maoE={[-62, -96]} maoD={[lerp(70, 122, pu), lerp(-190, -168, pu)]} />
    </g>
    {bt && <Impacto a={a} de={CAI} x={1020} y={700} r={420} n={14} />}
    {bt && a < CAI + 0.8 && <Poeira a={a} de={CAI} x={1020} y={1040} />}
    <Placa x={1020} y={150} w={620} rot={-2} linhas={[["*NÃO!*", 200]]} s={salta(a, M.nao - 0.02, 0.2) * (1 - k01(a, M.seu - 0.5, M.seu - 0.36))} /><Placa x={1020} y={150} w={1180} rot={1} linhas={[["NÃO NO *SEU LUGAR*", 150]]} s={salta(a, M.seu - 0.34, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P3 — Mateus 5:24
const cena3 = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m1 = suave(a, M.mat + 0.1, M.mat + 0.7), lu = suave(a, M.mat, M.vq + 0.4);
  return <V>
    <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(1220 ${lerp(1500, 548, ent)})`}><Folha26 titulo="MATEUS 5:24" linhas={[{ txt: "VAI", tam: 130 }, { txt: "*PRIMEIRO*", tam: 170, m: m1 }, { txt: "FAZER AS PAZES", tam: 128 }]} h={880} w={1100} rot={1} /></g>
    <g filter="url(#t2)"><Ov id="h3o" a={a} k={2} x={330} y={1240} s={2.95} expr={a > M.vq ? "surpresa" : "doce"} vira={0.5} olho={[18, lerp(-10, 6, lu)]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, lerp(-190, -160, lu)]} />
      <g transform={`translate(${330 + 108 * 2.95 + 200} ${1240 + lerp(-190, -160, lu) * 2.95 - 150}) scale(-1 1)`}><Lupa26 s={0.8} rot={-4 + 6 * lu} /></g></g>
  </V>;
};
// ---------------------------------------------------------------- P4 — só orar
const cena4 = (a: number) => <V>
  <Sala7 a={a} /><ellipse cx={1060} cy={560} rx={620} ry={560} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="h4r" a={a} k={2} x={1130} y={1420} s={3.1} expr="olhos-fechados" incl={-3 + 2 * s_(a * 3)} maoE={[-10, -168]} maoD={[10, -168]} />
    <Ov id="h4o" a={a} k={1} x={470} y={1260} s={2.6} expr="reza" incl={4 + 2 * s_(a * 3 + 1)} maoE={[-8, -128]} maoD={[10, -128]} /></g>
  <Brilhos a={a} pts={[[760, 260, 30], [1480, 320, 34], [1540, 640, 24]]} />
</V>;
// ---------------------------------------------------------------- P5 — sentar no sofá e esperar: o tempo passa (barba cresce, folhinhas voam)
const cena5 = (a: number) => {
  const b = suave(a, C.p5 + 0.5, C.p6 - 0.35), dia = 1 + Math.floor(364 * Easing.in(Easing.quad)(k01(a, C.p5 + 0.25, C.p6 - 0.1)));
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      {sofa(980, 1060, 2.2, <><Rafa id="h5r" a={a} k={2} x={0} y={-24} s={1} expr={b > 0.6 ? "triste" : "calmo"} olho={[0, b > 0.6 ? 6 : -10]} incl={2 * s_(a * 2)} maoE={[-34, -118]} maoD={[34, -118]} />
        {b > 0.02 && <g transform={`translate(0 ${-24 - 262}) scale(1 ${b})`}><path d="M-46 -14 Q-50 40 -26 84 Q-14 62 -4 104 Q8 62 22 88 Q50 40 46 -14 Q26 14 12 4 Q0 -4 -12 4 Q-26 14 -46 -14 Z" fill="#2f2018" {...J27} /></g>}</>)}
      <Ov id="h5o" a={a} k={1} x={290} y={1240} s={2.4} expr={b > 0.6 ? "surpresa" : "doce"} vira={0.5} olho={[20, 0]} maoE={[-58, -96]} maoD={[70, -110]} />
      <g transform={`translate(1610 330) rotate(${3 + 2 * s_(a * 20) * k01(a, C.p5 + 0.3, C.p5 + 0.5)})`}><path d="M-170 -180 L170 -180 L170 190 L-170 190 Z" fill="#fffdf6" {...J27} strokeWidth={7} /><path d="M-170 -180 L170 -180 L170 -92 L-170 -92 Z" fill="#d8392b" {...J27} strokeWidth={7} /><text y={-112} fontFamily={FONTE.titulo} fontSize={66} fill="#fffaf0" textAnchor="middle">DIA</text><text y={116} fontFamily={FONTE.titulo} fontSize={190} fill={COR.tinta} textAnchor="middle">{dia}</text></g>
      {a > C.p5 + 0.3 && [0, 1, 2, 3].map((i) => { const t = (a * 1.7 + i * 0.25) % 1; return <path key={i} transform={`translate(${1560 - 520 * t} ${600 + 520 * t}) rotate(${-200 * t + i * 40})`} d="M-60 -60 L60 -64 L64 58 L-58 62 Z" fill="#fffdf6" {...J27} opacity={1 - t * 0.4} />; })}
    </g>
  </V>;
};
// ---------------------------------------------------------------- P6 — ESQUECE!: a ovelha puxa o sofá e ele voa
const cena6 = (a: number) => {
  const q = Easing.out(Easing.cubic)(k01(a, HIT, HIT + 0.5)), v = k01(a, HIT, HIT + 0.62);
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(${-330 * q} 0) rotate(${-7 * q} 700 1100)`}>{sofa(980, 1060, 2.2, null)}</g>
      <g transform={`translate(${1180 + 300 * v} ${lerp(1400, 1330, v) - 420 * 4 * v * (1 - v) * 0.45}) rotate(${18 * s_(v * Math.PI)})`}><Rafa id="h6r" a={a} k={2} x={0} y={0} s={2.75} expr={a > HIT ? "espanto" : "calmo"} maoE={a > HIT ? [-88, -250 + 10 * s_(a * 18)] : [-34, -118]} maoD={a > HIT ? [88, -250 + 10 * s_(a * 18 + 2)] : [34, -118]} /></g>
      <Ov id="h6o" a={a} k={1} x={lerp(330, 240, q)} y={1240} s={2.7} expr="firme" vira={0.3} olho={[14, 0]} incl={lerp(4, -16, q)} maoE={[60, -120]} maoD={[108, -130]} />
    </g>
    {a >= HIT && <Impacto a={a} de={HIT} x={1000} y={760} r={420} n={14} />}
    <Placa x={760} y={190} w={1160} rot={-2} linhas={[["*ESQUECE!*", 250]]} s={salta(a, HIT - 0.12, 0.2)} />
  </V>;
};
// ---------------------------------------------------------------- P7 — quatro cartões
const Cartao29: React.FC<{ n: number; a: number }> = ({ n, a }) => <g><path d="M-190 -290 L186 -296 L192 286 L-184 292 Z" fill={["#f6d27a", "#eaa48c", "#a9d6ea", "#b9d59a"][n]} {...J27} strokeWidth={7} /><path d="M-156 -186 L154 -190 L158 250 L-152 254 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-206} fontFamily={FONTE.titulo} fontSize={100} fill={COR.tinta} textAnchor="middle">{n + 1}</text>
  {n === 0 && <g transform="translate(2 32)"><Celular29 estado="bloqueado" s={0.66} a={a} /></g>}
  {n === 1 && <g transform="translate(2 40)"><circle r={124} fill="#c3ae88" {...J27} strokeWidth={7} /><path d="M-70 -50 q30 -26 60 -6 M26 50 q30 14 54 -10 M-30 78 q16 10 34 4 M50 -66 l14 20" stroke={L} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" /></g>}
  {n === 2 && <g transform="translate(2 36)"><path d="M0 -130 C70 -40 92 0 92 42 C92 96 50 128 0 128 C-50 128 -92 96 -92 42 C-92 0 -70 -40 0 -130 Z" fill="#7dbcd3" {...J27} strokeWidth={7} /><path d="M-50 44 Q-46 84 -10 94" stroke="#fffdf6" strokeWidth={13} strokeLinecap="round" fill="none" /></g>}
  {n === 3 && <g transform="translate(2 226)"><PortaVelha s={0.46} a={a} /></g>}
</g>;
const cena7 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={520} />
  <g filter="url(#t2)">{[0, 1, 2, 3].map((n) => { const e = salta(a, C.p7 + 0.06 + n * 0.24, 0.34, 1.3); return <g key={n} transform={`translate(${288 + n * 448} ${lerp(-520, 400, e)}) rotate(${(n - 1.5) * 1.6 + 2.2 * s_(a * 2.4 + n)}) scale(1.08)`}><path d="M-90 -290 L-90 -900 M90 -290 L90 -900" stroke="#b9793f" strokeWidth={12} /><Cartao29 n={n} a={a} /></g>; })}
    <Ov id="h7o" a={a} k={1} x={lerp(330, 1560, suave(a, C.p7 + 0.2, C.p7 + 2.6))} y={1330} s={2.1} expr={a > M.coisas + 0.6 ? "surpresa" : "doce"} olho={[0, -20]} pulo={24 * abs(s_(a * 8))} maoE={[-60, -100]} maoD={[76, -206]} /></g>
</V>;
// ---------------------------------------------------------------- P8 — alguém que você bloqueou
const cena8 = (a: number) => { const b = a > M.bloq - 0.06, p = pulso(a, [M.bloq], 6), esc = suave(a, M.bloq - 0.1, M.bloq + 0.2); return <V>
  <Sala7 a={a} />
  <g filter="url(#t2)">
    <Bia id="h8b" a={a} k={3} x={760} y={1420} s={3.0} expr={b ? "espanto" : "calmo"} vira={b ? 0 : 0.5} olho={b ? [0, 0] : [12, 6]} maoE={[-56, -130]} maoD={[104, -190]} />
    <Ov id="h8o" a={a} k={1} x={250} y={1250} s={2.4} expr={b ? "surpresa" : "doce"} vira={0.6} olho={[22, -14]} incl={6} maoE={[-52, -92]} maoD={b ? [30, -150] : [70, -110]} />
    <g transform={`translate(1360 ${590 + 8 * s_(a * 2)}) scale(${1 + 0.08 * p})`}><Celular29 estado={b ? "bloqueado" : "digitando"} k={0} s={1.55} rot={5} a={a} /></g>
    <g transform={`translate(1076 ${1420 - 190 * 3})`}><circle r={33} fill="#dfae88" {...J27} strokeWidth={6} /></g>
  </g>
  {b && <Impacto a={a} de={M.bloq} x={1360} y={590} r={330} n={12} />}
  {esc < 0 && null}
</V>; };
// ---------------------------------------------------------------- P9/P10 — o quadro famoso
const museu = (a: number, bate: number, id: string) => <><rect x={-300} y={-300} width={2520} height={1700} fill="#dfe8cf" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 210} -300 L${-200 + i * 210} 900`} stroke="#d2dec0" strokeWidth={70} />)}<rect x={-300} y={880} width={2520} height={500} fill="#c98f5a" /><path d="M-300 880 L2220 880 M-300 850 L2220 850" stroke={L} strokeWidth={6} />
  <path d="M960 -300 L560 900 L1560 900 L1160 -300 Z" fill="#fff6c8" opacity={0.6} filter="url(#bri2)" />
  <g transform="translate(1060 460)" filter="url(#t2)"><Moldura29 id={`${id}m`} s={1.22}><rect x={-400} y={-280} width={800} height={560} fill="#cfe0ee" /><circle cx={330} cy={-210} r={46} fill="#fbe2a0" {...J27} /><path d="M-400 120 Q0 60 400 130 L400 300 L-400 300 Z" fill="#b9d08e" {...J27} /><g transform="translate(-120 262) scale(0.66)"><PortaVelha a={a} /></g><Ps id={`${id}j`} a={a} k={0} x={200} y={360} s={1.5} {...JESUS2} esp vira={0.6} olho={[8, 0]} maoD={[96 + 12 * bate, -206]} maoE={[-62, -120]} /></Moldura29></g></>;
const batida = (a: number) => Math.max(0, s_((a - M.bat + 0.1) * 11)) * k01(a, M.bat - 0.14, M.bat) * (1 - k01(a, M.falta - 0.3, M.falta - 0.1));
const Boina: React.FC = () => <g><path d="M-78 -8 C-96 -58 -40 -84 10 -78 C74 -72 98 -34 74 -8 C30 8 -34 8 -78 -8 Z" fill="#c8392b" {...J27} strokeWidth={5} /><path d="M6 -78 q4 -16 14 -20" stroke={L} strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
const cena9 = (a: number) => <V>{museu(a, batida(a), "h9")}
  <g filter="url(#t2)"><Ov id="h9o" a={a} k={1} x={230} y={1250} s={2.35} expr={a > M.quadro ? "surpresa" : "feliz"} vira={0.6} olho={[22, -14]} incl={4} maoE={[-40, -100]} maoD={[92, -176]} /><g transform={`translate(${250} ${1250 - 268 * 2.35}) rotate(-6) scale(2.0)`}><Boina /></g></g>
</V>;
const cena10 = (a: number) => { const u = k01(a, C.p10, M.voce), px = 800 + 150 * s_(u * 5.2), py = lerp(120, 760, (u * 1.7) % 1), cam = a > M.voce - 0.06; return <V>
  <g transform="translate(-1160 -440) scale(2.1)">{museu(a, 0, "ha")}</g>
  <g filter="url(#t2)">{!cam && <g transform={`translate(${px} ${py + 60})`}><Lupa26 s={1.0} rot={10 * s_(a * 3)} /></g>}
    <Ov id="hao" a={a} k={1} x={cam ? 380 : 300} y={1250} s={cam ? 3.1 : 2.7} expr={cam ? "fala" : "surpresa"} vira={cam ? 0 : 0.6} olho={cam ? [0, 0] : [22, lerp(-20, 0, u)]} pulo={cam ? 10 * abs(s_(a * 7)) : 0} maoE={[-58, -96]} maoD={cam ? [96, -186 + 6 * s_(a * 10)] : [100, -176]} /></g>
  {cam ? <Placa x={700} y={150} w={940} rot={-1.4} linhas={[["VOCÊ JÁ *REPAROU?*", 122]]} s={salta(a, M.nunca - 0.1, 0.26)} /> : <Placa x={700} y={150} w={880} rot={-1.4} linhas={[["*FALTA* UMA COISA", 122]]} s={salta(a, M.falta, 0.26)} />}
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.035, 960, 540, 960, 540), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1000, 560), tremor: (a) => tremor(a, [CAI + 0.03], 13, 0.32), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.07, 960, 540, 1040, 540), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: cena5 },
  { de: C.p6, cam: (a) => camEntre(a, HIT, HIT + 0.8, [1.0, 960, 540], [1.03, 960, 540]), tremor: (a) => tremor(a, [HIT + 0.06], 12, 0.3), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.03), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1080, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.12, 960, 540, 1000, 480), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 960, 540), cena: cena10 },
];
export const APOIO_1: Ap[] = [
  { t: M.orar - 0.05, txt: "É SÓ *ORAR* E ESPERAR?", ate: M.esq - 0.1 }, { t: M.prim - 0.05, txt: "A 1ª É SOBRE *ALGUÉM*", ate: M.bloq - 0.1 }, { t: M.quadro - 0.05, txt: "UM QUADRO *FAMOSO*", ate: M.falta - 0.15 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "coral_brilho", forca: 0.45 }, { t: 0.4, sfx: "tilintar", forca: 0.4 }, { t: 1.0, sfx: "pop", forca: 0.35 }, { t: CAI - 0.2, sfx: "whoosh", forca: 0.45 }, { t: CAI, sfx: "baque", forca: 0.6 }, { t: M.seu - 0.3, sfx: "pop", forca: 0.4 },
  { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.mat + 0.2, sfx: "marca_texto", forca: 0.4 }, { t: C.p5 + 0.3, sfx: "pagina", forca: 0.35 }, { t: C.p5 + 0.9, sfx: "pagina", forca: 0.35 }, { t: HIT, sfx: "boing", forca: 0.5 }, { t: HIT + 0.06, sfx: "whoosh", forca: 0.45 },
  ...[0, 1, 2, 3].map((n) => ({ t: C.p7 + 0.26 + n * 0.24, sfx: "pop", forca: 0.35 })), { t: M.bloq, sfx: "cadeado", forca: 0.55 }, { t: M.bat, sfx: "tum", forca: 0.45 }, { t: M.bat + 0.57, sfx: "tum", forca: 0.4 }, { t: M.falta, sfx: "pop", forca: 0.4 }, { t: M.nunca, sfx: "ding", forca: 0.35 },
];
