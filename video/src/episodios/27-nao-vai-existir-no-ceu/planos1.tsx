// Ep. 27 — PARTE 1: gancho (H1–H4). Quadro 0: a aliança escorrega do dedo do Seu Zé na porta do céu e a ovelha pula pra pegar.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, balanco, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Arvore2, Ceu2, Flores2, Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { SalaTia } from "../23-e-pecado-ou-nao/quiz";
import { Sofa } from "../17-como-vencer-a-tentacao/elenco2";
import { boca, D, k01, lerp, lerpP, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Alianca, Beto, Caixinha, Campo27, Carla, Cartao27, ChaoNuvem, Folha26, FundoRaios, J27, Lia, Lupa26, Nair, Placa, PortaCeu, Raios27, Ze } from "./kit27";

const L = MASC.linha, s_ = Math.sin;
const M = {
  nao: w("H1", "não"), cas: w("H1", "casado"), e: w("H1", "E"), jesus: w("H1", "Jesus"), ta: w("H1", "Tá"), mat: w("H1", "Mateus"), v22: w("H1", "vinte"), v30: w("H1", "trinta"),
  igual: w("H2", "igual"), so: w("H2", "só"), bol: w("H2", "boleto"), esq: w("H2", "Esquece"),
  quatro: w("H3", "quatro"), nao3: w("H3", "não"), e3: w("H3", "E"), prim: w("H3", "primeira"), assunto: w("H3", "assunto"), casa: w("H3", "casa"),
  q4: w("H4", "quarta"), fez: w("H4", "fez"), e4: w("H4", "e", 3), nunca: w("H4", "nunca"), nin: w("H4", "ninguém"),
};
const HIT = D(M.esq + 0.16);
const C = { p2: D(M.e - 0.08), p3: D(M.ta - 0.08), p4: D(T.H2 - 0.06), p5: D(M.so - 0.08), p6: D(M.esq - 0.06), p7: D(T.H3 - 0.06), p8: D(M.e3 - 0.06), p9: D(T.H4 - 0.06), p10: D(M.e4 - 0.08) };

// ---------------------------------------------------------------- P1 — QUADRO 0: a aliança no ar
const cena1 = (a: number) => {
  // a aliança sobe do dedo, gira no alto e cai nas patas da ovelha na palavra "casado"
  const pega = M.cas + 0.08, u = k01(a, -0.3, pega), ax = lerp(700, 960, u), ay = lerp(690, 560, u) - 150 * 4 * u * (1 - u), pegou = a >= pega, ps = pulso(a, [pega], 6), pul = 60 * s_(Math.PI * k01(a, M.cas - 0.42, pega + 0.12));
  return <V>
    <Ceu2 id="g1" /><Nuvem2 x={250} y={250} s={1.1} /><Nuvem2 x={1700} y={200} s={1.2} />
    <g transform="translate(960 960)"><Raios27 a={a} r={1200} op={0.55} /></g>
    <g transform="translate(960 1000)" filter="url(#t2)"><PortaCeu s={1.12} abre={0.9} a={a} /></g>
    <ChaoNuvem y={1000} a={a} />
    <g filter="url(#t2)">
      <Ze id="g1z" a={a} k={2} x={430 - 6 * ps} y={1330} s={2.72} expr={pegou ? "triste" : "espanto"} vira={0.5} incl={4 + 2 * s_(a * 5)} maoE={[-64, -150]} maoD={[lerp(92, 84, u), lerp(-226, -214, u) + 5 * s_(a * 17) * (1 - u)]} />
      <Nair id="g1n" a={a} k={3} x={1490 + 6 * ps} y={1330} s={2.66} esp expr="espanto" vira={0.5} incl={4 + 2 * s_(a * 4.4 + 1)} maoE={[-30, -252]} maoD={[96, -206 + 6 * s_(a * 15)]} />
      <Ov id="g1o" a={a} k={1} x={960} y={1200 - pul} s={2.15} ss={amassa(a, [pega + 0.14], 0.1, 0.35)} expr={pegou ? "ri" : "surpresa"} olho={[lerp(-14, 0, u), -22]} maoE={pegou ? [-36, -258] : [-84, -222 + 6 * s_(a * 18)]} maoD={pegou ? [36, -258] : [84, -222 + 6 * s_(a * 18 + 1)]} />
      <g transform={`translate(${pegou ? 960 : ax} ${pegou ? 588 - pul : ay})`}><Alianca s={pegou ? 1.22 + 0.2 * ps : 1.6} rot={pegou ? 0 : a * 420} gira={pegou ? 1 : Math.cos(a * 9)} brilho={0.8} /></g>
    </g>
    {a >= pega && <Impacto a={a} de={pega} x={960} y={580} r={210} n={12} />}
    <Placa x={960} y={176} w={1290} rot={-1.3 + 0.3 * s_(a * 2)} linhas={[["NO CÉU, VOCÊ *NÃO*", 138], ["VAI SER *CASADO*", 158]]} s={0.98 + 0.05 * pulso(a, [M.nao, M.cas], 6)} />
  </V>;
};
// ---------------------------------------------------------------- P2 — "quem falou isso foi Jesus"
const cena2 = (a: number) => {
  const ent = Easing.out(Easing.cubic)(k01(a, C.p2 - 0.1, C.p2 + 0.42)), g = salta(a, M.jesus - 0.05, 0.28);
  return <V>
    <Ceu2 id="g2" /><Nuvem2 x={300} y={190} s={1.1} /><g transform="translate(1290 1010)" filter="url(#t2)"><PortaCeu s={1.24} abre={1} a={a} /></g><ellipse cx={1290} cy={560} rx={620} ry={620} fill="#fff6cf" opacity={0.75} filter="url(#bri2)" /><ChaoNuvem y={1010} a={a} fase={2} />
    <g filter="url(#t2)">
      <Ps id="g2j" a={a} k={2} x={lerp(1420, 1300, ent)} y={1330} s={lerp(2.75, 3.25, ent)} esp {...JESUS2} expr={a > M.jesus ? "sorri" : "calmo"} vira={0.35} incl={2 * s_(a * 2.2)} maoE={[-62, -140]} maoD={[lerp(70, 120, g), lerp(-140, -218, g)]} />
      <Ov id="g2o" a={a} k={3} x={420} y={1230} s={2.7} expr={a > M.jesus ? "feliz" : "surpresa"} vira={0.55} olho={[20, -8]} incl={-3 + 2 * s_(a * 3)} pulo={14 * Math.abs(s_(a * 6)) * k01(a, M.jesus, M.jesus + 0.3)} maoE={[-52, -96]} maoD={[92, -156]} />
      <g transform={`translate(${420 + 92 * 2.7 + 40} ${1230 - 176 * 2.7 - 14 * 2.7 * Math.abs(s_(a * 6)) * k01(a, M.jesus, M.jesus + 0.3)})`}><Alianca s={1.05} rot={8 * s_(a * 4)} brilho={0.7} /></g>
    </g>
    <Placa x={520} y={210} w={820} rot={-2} linhas={[["*JESUS* FALOU", 150]]} s={g} />
    <Brilhos a={a} pts={[[880, 170, 30], [1720, 320, 34], [840, 700, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- P3 — Mateus 22:30
const cena3 = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m1 = suave(a, M.mat, M.mat + 0.5), m2 = suave(a, M.v22 + 0.1, M.v30 + 0.2), lu = suave(a, M.mat - 0.1, M.v30 + 0.1);
  return <V>
    <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(1220 ${lerp(1500, 548, ent)})`}><Folha26 titulo="MATEUS 22:30" linhas={[{ txt: "“NA RESSURREIÇÃO...", tam: 104 }, { txt: "*NEM SE CASAM,*", tam: 138, m: m1 }, { txt: "NEM SE DÃO EM", tam: 100 }, { txt: "*CASAMENTO.*”", tam: 138, m: m2 }]} h={880} w={1100} rot={1} /></g>
    <g filter="url(#t2)"><Ov id="g3o" a={a} k={2} x={330} y={1240} s={2.95} expr={a > M.v30 ? "surpresa" : "doce"} vira={0.5} olho={[18, lerp(-10, 6, lu)]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, lerp(-190, -160, lu)]} />
      <g transform={`translate(${330 + 108 * 2.95 + 200} ${1240 + lerp(-190, -160, lu) * 2.95 - 150}) scale(-1 1)`}><Lupa26 s={0.8} rot={-4 + 6 * lu} /></g></g>
  </V>;
};
// ---------------------------------------------------------------- P4/P5 — o céu "igual à sua vida": a casinha na nuvem
const Varal: React.FC<{ a: number }> = ({ a }) => <g><path d="M0 0 L0 -330 M520 0 L520 -330" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M0 0 L0 -330 M520 0 L520 -330" stroke="#b9793f" strokeWidth={13} strokeLinecap="round" /><path d="M0 -310 Q260 -270 520 -310" fill="none" stroke={L} strokeWidth={5} />{[[70, "#e2705a"], [190, "#a9d6ea"], [310, "#f6d27a"], [420, "#b5d08d"]].map(([x, c], i) => <g key={i} transform={`translate(${x} ${-298 + 14 * s_(((x as number) / 520) * Math.PI)}) rotate(${5 * s_(a * 3 + i)})`}>{i % 2 ? <path d="M-34 0 L34 0 L30 112 L4 112 L0 50 L-4 112 L-30 112 Z" fill={c as string} {...J27} /> : <path d="M-32 0 L-14 0 Q0 14 14 0 L32 0 L58 34 L40 50 L30 40 L30 112 L-30 112 L-30 40 L-40 50 L-58 34 Z" fill={c as string} {...J27} />}</g>)}</g>;
const CasaNuvem: React.FC<{ a: number }> = ({ a }) => <g>
  <path d="M-330 0 L-330 -330 L330 -330 L330 0 Z" fill="#fbe2ae" {...J27} strokeWidth={6} /><path d="M-390 -316 L-210 -540 L210 -540 L390 -316 Z" fill="#d8604a" {...J27} strokeWidth={6} />{[-120, 0, 120].map((x) => <path key={x} d={`M${x * 0.7} -536 L${x * 1.2} -320`} stroke={L} strokeWidth={3} opacity={0.35} />)}
  <path d="M190 -500 L190 -620 L262 -620 L262 -440 Z" fill="#c9a07a" {...J27} strokeWidth={5} /><path d={`M226 -640 q${20 + 6 * s_(a * 3)} -30 0 -60 q-24 -30 6 -64`} fill="none" stroke="#fffdf6" strokeWidth={16} strokeLinecap="round" opacity={0.9} />
  <path d="M-60 0 L-60 -220 L60 -220 L60 0 Z" fill="#8a5631" {...J27} strokeWidth={5} /><circle cx={38} cy={-108} r={8} fill="#f2c94c" stroke={L} strokeWidth={3} />{[-210, 200].map((x) => <g key={x}><rect x={x - 70} y={-236} width={140} height={130} rx={6} fill="#a9d6ea" {...J27} strokeWidth={5} /><path d={`M${x} -236 L${x} -106 M${x - 70} -171 L${x + 70} -171`} stroke={L} strokeWidth={4} /><path d={`M${x - 84} -100 L${x + 84} -100 L${x + 74} -70 L${x - 74} -70 Z`} fill="#b9793f" {...J27} /></g>)}
  <g transform="translate(-300 -560)"><path d="M0 60 L0 0" stroke={L} strokeWidth={8} /><path d="M-44 -20 L44 -44 M-36 -2 L36 -24 M-26 14 L28 -4" stroke={L} strokeWidth={7} strokeLinecap="round" /></g>
</g>;
const FundoCeu: React.FC<{ id: string; a: number }> = ({ id, a }) => <><Ceu2 id={id} /><Sol2 x={1700} y={170} r={76} /><Nuvem2 x={300 + 20 * s_(a * 0.5)} y={180} s={1.3} /><Nuvem2 x={1300} y={130} s={0.8} /></>;
const cena4 = (a: number) => {
  const flu = 10 * s_(a * 1.8), va = s_(a * 9);
  return <V>
    <FundoCeu id="g4" a={a} />
    <g transform={`translate(0 ${flu})`}>
      <g filter="url(#t2)"><g transform="translate(1240 850)"><CasaNuvem a={a} /></g><g transform="translate(40 880) scale(1.12)"><Varal a={a} /></g></g>
      <ChaoNuvem y={870} a={a} fase={1} />
      <g filter="url(#t2)">
        <Ze id="g4z" a={a} k={4} x={1620} y={1080} s={1.85} esp expr="sorri" vira={0.3} maoE={[-60, -120]} maoD={[78, -196 + 8 * s_(a * 6)]} objD={<g transform="translate(0 -6)"><rect x={-20} y={-24} width={40} height={42} rx={6} fill="#e2705a" {...J27} strokeWidth={3.4} /><path d="M20 -14 q20 10 0 24" fill="none" stroke={L} strokeWidth={5} /></g>} />
        <Ov id="g4o" a={a} k={1} x={470 + 14 * va} y={1200} s={2.55} expr="feliz" vira={0.45} olho={[16, 10]} incl={5 * va} maoE={[lerp(56, 74, (va + 1) / 2), -86]} maoD={[lerp(92, 112, (va + 1) / 2), -158]} />
        <g transform={`translate(${790 + 60 * va} 1020) rotate(${9 * va})`}><path d="M0 0 L-40 -560" stroke={L} strokeWidth={26} strokeLinecap="round" /><path d="M0 0 L-40 -560" stroke="#d9a566" strokeWidth={16} strokeLinecap="round" /><path d="M-56 -10 L60 -18 L92 96 L-78 104 Z" fill="#f2c94c" {...J27} strokeWidth={5} /><path d="M-30 20 L-44 96 M4 14 L4 98 M36 12 L56 94" stroke={L} strokeWidth={3} /></g>
        {[0, 1, 2].map((i) => { const u = (a * 1.4 + i / 3) % 1; return <circle key={i} cx={930 + 200 * u} cy={1040 - 90 * u - 30 * i} r={26 * (1 - u * 0.5)} fill="#fffdf6" stroke={L} strokeWidth={3.5} opacity={1 - u} />; })}
      </g>
    </g>
  </V>;
};
const Boleto: React.FC<{ x: number; y: number; rot: number; f: number; s?: number }> = ({ x, y, rot, f, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{[-1, 1].map((l) => <path key={l} transform={`scale(${l} ${0.55 + 0.45 * f})`} d="M70 -10 C130 -96 196 -88 222 -48 C196 -46 190 -28 176 -20 C160 -22 150 -4 136 0 C116 -4 100 12 70 24 Z" fill="#fffdf6" {...J27} />)}<path d="M-92 -58 L90 -62 L94 60 L-88 64 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-14} fontFamily={FONTE.titulo} fontSize={44} fill="#c8392b" textAnchor="middle">BOLETO</text>{[-70, -58, -50, -36, -26, -20, -4, 6, 18, 26, 40, 48, 62, 70].map((q, i) => <path key={q} d={`M${q} 6 L${q + 1} 48`} stroke={L} strokeWidth={i % 3 ? 4 : 8} />)}</g>;
const cena5 = (a: number, soFundo = false) => {
  const t = a - C.p5; return <V>
    <FundoCeu id="g5" a={a} /><g transform={`translate(0 ${10 * s_(a * 1.8)})`}><g filter="url(#t2)" transform="translate(1530 900) scale(1.12)"><CasaNuvem a={a} /></g><ChaoNuvem y={900} a={a} fase={1} /></g>
    <g filter="url(#t2)">{[[1360, 720, 0.0, 1.5], [1500, 560, 0.18, 1.25], [1240, 780, 0.32, 1.65], [1580, 700, 0.5, 1.2]].map(([x, y, d, s], i) => { const u = Math.max(0, t - d + 0.35); return <Boleto key={i} x={x - 330 * u + 40 * s_(a * 5 + i)} y={y - 360 * u * u * 0.55 - 60 * u} rot={-8 + 10 * s_(a * 4 + i)} f={s_(a * 22 + i)} s={s} />; })}
      {!soFundo && <Ov id="g5o" a={a} k={2} x={440} y={1260} s={3.0} expr="ri" vira={0.4} olho={[16, -16]} incl={4 * s_(a * 5)} pulo={12 * Math.abs(s_(a * 6))} maoE={[-60, -96]} maoD={[98, -212 + 12 * s_(a * 13)]} />}</g>
    {!soFundo && <Placa x={620} y={176} w={1080} rot={-1.6} linhas={[["SÓ QUE *SEM BOLETO*", 118]]} s={salta(a, M.bol - 0.1, 0.24)} />}
  </V>;
};
// ---------------------------------------------------------------- P6 — ESQUECE!: a cena inteira era uma folha de papel, que a ovelha arranca
const cena6 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, HIT - 0.06, HIT + 0.42));
  return <V>
    <FundoRaios a={a} cx={960} cy={540} />
    <g transform="translate(960 1010)" filter="url(#t2)"><PortaCeu s={0.98} abre={1} a={a} /></g><ChaoNuvem y={1010} a={a} fase={3} />
    <g transform={`translate(${-1500 * q} ${620 * q * q - 120 * q}) rotate(${-34 * q} 200 200)`}><g clipPath="url(#g6c)"><clipPath id="g6c"><path d="M-60 -60 L1980 -60 L1980 1140 L-60 1140 Z" /></clipPath><rect x={-60} y={-60} width={2040} height={1200} fill="#fffaf0" /><g transform="translate(40 24) scale(0.958)"><clipPath id="g6d"><rect width={1920} height={1080} /></clipPath><g clipPath="url(#g6d)">{cena5(a, true)}</g></g><rect x={40} y={24} width={1840} height={1034} fill="none" stroke={L} strokeWidth={7} /></g><path d="M1980 -60 L1980 1140" stroke={L} strokeWidth={9} /></g>
    {a >= HIT && <Impacto a={a} de={HIT} x={960} y={330} r={340} n={14} />}
    <g filter="url(#t2)"><Ov id="g6o" a={a} k={2} x={lerp(1700, 1560, q)} y={1220} s={2.5} esp expr="firme" vira={0.4} incl={8 * (1 - q)} maoE={[-60, -90]} maoD={[lerp(110, 130, q), lerp(-200, -110, q)]} pulo={18 * s_(Math.PI * q)} /></g>
    <Placa x={960} y={330} w={1240} rot={-2.4} linhas={[["*ESQUECE!*", 290]]} s={salta(a, HIT - 0.06, 0.2, 2.2)} />
  </V>;
};
// ---------------------------------------------------------------- P7 — quatro cartões caem do alto e ganham X
const cena7 = (a: number) => <V>
  <Campo27 id="g7" />
  <g filter="url(#t2)">{([0, 1, 2, 3] as const).map((i) => { const t = M.quatro - 0.18 + i * 0.12, k = Easing.out(Easing.back(1.3))(k01(a, t, t + 0.36)), x = 330 + i * 420, y = lerp(-420, 400, k), r = balanco(a, [t + 0.3], 6, 1.6, 2.4), x0 = M.nao3 - 0.02 + i * 0.17; return <g key={i} transform={`translate(${x} ${y}) rotate(${r} 0 -900)`}>
    <path d="M-100 -190 L-100 -900 M100 -190 L100 -900" stroke={L} strokeWidth={14} /><path d="M-100 -190 L-100 -900 M100 -190 L100 -900" stroke="#e8c98a" strokeWidth={6} /><g transform={`scale(${1 + 0.07 * pulso(a, [x0 + 0.16], 7)})`}><Cartao27 n={i} s={1.28} capa={i === 3} riscado={i === 3 ? 0 : k01(a, x0, x0 + 0.28)} /></g></g>; })}
    <Ov id="g7o" a={a} k={1} x={960} y={1130} s={1.75} expr={a > M.nao3 ? "surpresa" : "feliz"} olho={[16 * s_((a - C.p7) * 3), -22]} incl={3 * s_(a * 3)} maoE={[-92, -150]} maoD={[92, -150]} pulo={16 * Math.abs(s_(a * 5.4))} /></g>
</V>;
// ---------------------------------------------------------------- P8 — a sala: ela olha de lado, ele engole seco
const cena8 = (a: number) => {
  const olha = salta(a, M.assunto - 0.1, 0.24), ep = s_(a * 7);
  return <V>
    <g transform="translate(-110 -120) scale(1.12)"><SalaTia a={a} semSofa /></g>
    <g filter="url(#t2)"><g transform="translate(960 1190) scale(2.45)"><Sofa parte="tras" w={700} cor="#7fb0a8" afunda={0} /></g>
      <Carla id="g8c" a={a} k={2} x={450} y={1330} s={2.75} expr={a > M.assunto ? "firme" : "calmo"} vira={lerp(0, 0.6, olha)} incl={5 * olha} maoE={[-52, -130]} maoD={[40, -130]} />
      <Beto id="g8b" a={a} k={3} x={1470} y={1330} s={2.75} expr={a > M.assunto ? "espanto" : "calmo"} vira={lerp(0, 0.35, olha)} incl={6 * olha + (a > M.assunto ? 1.2 * s_(a * 30) : 0)} maoE={[-46, -128]} maoD={[lerp(56, 26, olha), lerp(-128, -236, olha)]} />
      <Ov id="g8o" a={a} k={1} x={960} y={1170} s={2.2} expr={a > M.casa ? "ri" : "doce"} olho={[24 * s_((a - C.p8) * 4.2), -4]} maoE={[-34, -104]} maoD={[lerp(34, 12, (ep + 1) / 2), lerp(-104, -150, (ep + 1) / 2)]} objFrente={<g transform="translate(-8 -74)"><path d="M-40 -36 L40 -36 L30 40 L-30 40 Z" fill="#fffaf0" {...J27} />{[-24, 0, 24].map((x) => <path key={x} d={`M${x - 7} -34 L${x + 7} -34 L${x * 0.74 + 5} 38 L${x * 0.74 - 5} 38 Z`} fill="#e2453a" />)}{[-28, -10, 8, 26, -18, 0, 18].map((x, i) => <circle key={i} cx={x} cy={-42 - (i > 3 ? 14 : 0)} r={12} fill="#fff6d8" stroke={L} strokeWidth={3} />)}</g>} />
      <path d={`M150 930 Q300 ${884 + 4 * s_(a * 3)} 460 896 Q700 960 960 966 Q1230 960 1460 896 Q1640 ${884 + 4 * s_(a * 3 + 1)} 1770 930 L1810 1200 L110 1200 Z`} fill="#f2b7a6" {...J27} strokeWidth={5.5} /><path d="M140 1000 Q520 950 960 1036 Q1400 950 1786 1000" fill="none" stroke="#fffaf0" strokeWidth={20} opacity={0.85} /><path d="M130 1050 Q520 1000 960 1084 Q1400 1000 1792 1050" fill="none" stroke="#e2705a" strokeWidth={12} opacity={0.8} /></g>
    <Placa x={960} y={150} w={1080} rot={-1.4} linhas={[["VAI DAR *ASSUNTO*", 150]]} s={salta(a, M.assunto - 0.04, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P9/P10 — a Lia esconde a caixinha
const Praca: React.FC<{ id: string }> = ({ id }) => <><Campo27 id={id} /><g filter="url(#t2)"><Arvore2 x={1500} y={860} s={1.9} seed={4} /><path d="M-100 860 L2100 850 L2100 1200 L-100 1200 Z" fill="#ecd9b0" stroke={L} strokeWidth={5} /><path d="M100 930 L700 926 M900 990 L1700 984 M200 1040 L640 1038" stroke={L} strokeWidth={3} opacity={0.25} /></g><Flores2 pts={[[120, 900], [1780, 910], [1660, 980]]} /></>;
const cena9 = (a: number) => {
  const vira = suave(a, M.fez - 0.5, M.fez), tr = 2 * s_(a * 26) * pulso(a, [M.fez], 3);
  return <V>
    <Praca id="g9" />
    <g filter="url(#t2)">
      <g transform={`translate(${lerp(1290, 1210, vira)} ${lerp(980, 930, vira)}) rotate(${lerp(10, 4, vira)})`}><Caixinha s={1.7} treme={tr * 3} /></g>
      <Lia id="g9l" a={a} k={2} x={940} y={1330} s={3.25} expr={a > M.fez - 0.1 ? "espanto" : "sorri"} vira={lerp(-0.3, 0.4, vira)} incl={-3 + 2 * s_(a * 3)} maoE={[-70, -140 + 4 * s_(a * 6)]} maoD={[96, -146]} />
      <Ov id="g9o" a={a} k={1} x={330} y={1240} s={2.5} expr={a > M.fez - 0.2 ? "doce" : "doce"} vira={0.6} olho={[24, 0]} incl={lerp(0, 12, vira)} maoE={[-58, -84]} maoD={[62, -92]} /></g>
    <Placa x={420} y={190} w={680} rot={-2} linhas={[["E A *4ª*...", 190]]} s={salta(a, M.q4 - 0.08, 0.26)} />
  </V>;
};
const cena10 = (a: number) => {
  const sh = salta(a, M.nin - 0.25, 0.26), b = pulso(a, [M.e4 + 0.1, M.nunca + 0.1, M.nin], 6);
  return <V>
    <Praca id="g10" /><ellipse cx={1120} cy={760} rx={560} ry={420} fill="#fff1b8" opacity={0.55} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Lia id="g10l" a={a} k={5} x={1420} y={1560} s={4.1} esp expr={sh > 0.5 ? "espanto" : "triste"} vira={0.3} incl={3} maoE={[-60, -120]} maoD={lerpP([86, -170], [18, -246], Math.min(1, sh))} dedoD={sh > 0.3} />
      <g transform="translate(905 1010) rotate(-4)"><Caixinha s={2.15 + 0.1 * b} treme={4 * s_(a * 40) * b} /></g>
      <Ov id="g10o" a={a} k={2} x={330} y={1290} s={2.9} expr="surpresa" vira={0.6} olho={[24, 8]} incl={10 + 2 * s_(a * 3)} maoE={[-58, -90]} maoD={[104, -120]} /></g>
    <Placa x={520} y={180} w={900} rot={-1.6} linhas={[["*NINGUÉM* SABE", 146]]} s={salta(a, M.nin - 0.05, 0.24)} />
  </V>;
};

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.035, 960, 540, 960, 520), tremor: (a) => tremor(a, [M.cas + 0.08], 8, 0.24), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 900, 640), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 860, 520), cena: (a) => cena5(a) },
  { de: C.p6, cam: (a) => camEntre(a, HIT, HIT + 0.8, [1.0, 960, 540], [1.04, 960, 520]), tremor: (a) => tremor(a, [HIT + 0.06], 14, 0.34), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.05), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.07, 960, 540, 960, 520), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 1000, 600), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1000, 620), cena: cena10 },
];
export const APOIO_1: Ap[] = [
  { t: M.igual - 0.05, txt: "O CÉU IGUAL À *SUA VIDA*?", ate: M.so - 0.1 }, { t: M.quatro - 0.05, txt: "*4 COISAS* QUE NÃO VÃO EXISTIR", ate: M.e3 - 0.08 }, { t: M.fez - 0.3, txt: "AQUELA COISA QUE *VOCÊ FEZ*", ate: M.e4 - 0.08 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "tilintar", forca: 0.5 }, { t: M.cas + 0.06, sfx: "ding", forca: 0.5 }, { t: C.p2 + 0.02, sfx: "coral_brilho", forca: 0.35 }, { t: M.jesus, sfx: "pop", forca: 0.35 }, { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.mat + 0.1, sfx: "marca_texto", forca: 0.4 }, { t: M.v22 + 0.2, sfx: "marca_texto", forca: 0.4 },
  { t: C.p4 + 0.1, sfx: "passaros", forca: 0.3 }, { t: C.p5 + 0.05, sfx: "whoosh", forca: 0.4 }, { t: M.bol, sfx: "pop", forca: 0.4 }, { t: HIT - 0.04, sfx: "papel_arranca", forca: 0.6 }, { t: HIT + 0.1, sfx: "baque", forca: 0.55 },
  { t: M.quatro - 0.1, sfx: "whoosh", forca: 0.35 }, { t: M.nao3 + 0.14, sfx: "marca_texto", forca: 0.4 }, { t: M.nao3 + 0.34, sfx: "marca_texto", forca: 0.4 }, { t: M.nao3 + 0.52, sfx: "marca_texto", forca: 0.4 }, { t: M.assunto, sfx: "boing", forca: 0.35 }, { t: M.casa + 0.1, sfx: "risadinha", forca: 0.3 }, { t: M.q4 - 0.06, sfx: "pop", forca: 0.4 }, { t: M.fez, sfx: "cadeado", forca: 0.45 }, { t: M.nin, sfx: "tum", forca: 0.4 },
];
void Poeira; void boca;
