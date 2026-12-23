// Ep. 40 — PARTE 2 (I1–I1f): O AR. O sopro na Bia, o boneco de barro, o fôlego que Deus dá a todos, as vinte mil vezes e a conta que não veio.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Praca38 } from "../38-mulheres-que-todo-mundo-julgou/kit38";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { ADAO40, BARRO40, Bia, Cama40, Campo27, Coracao32, DESERTO40, Eden40, Folha26, FundoRaios, HOMENS38, J27, Livro39, Nair, PAULO34, Placa, POVO35, Quadrinho, Rafa, Sala33, Sopro40 } from "./kit40";
import { BonecoAreia, CataVento, Clicker, Conta, Dedos, Envelope, Monte, Pata, PoVoa, Prancheta, Presente, TerraGira, Varinha } from "./elenco2";

const s_ = Math.sin, abs = Math.abs;
const M = {
  la: w("I1b", "Lá"), homem: w("I1b", "homem"), do_: w("I1b", "do"), tava: w("I1b", "Tava"), pronto: w("I1b", "pronto"), olho: w("I1b", "Olho"), mao: w("I1b", "mão"), boca: w("I1b", "boca"), mas: w("I1b", "Mas"), mexia: w("I1b", "mexia"),
  ai: w("I1c", "Aí"), soprou: w("I1c", "soprou"), nariz: w("I1c", "nariz"), e: w("I1c", "E"), abriu: w("I1c", "abriu"), olho2: w("I1c", "olho"),
  naosoprou: w("I1d", "E"), dia: w("I1d", "dia"), paulo: w("I1d", "Paulo"), atos: w("I1d", "Atos"), eh: w("I1d", "é", 2), todo: w("I1d", "todo"), vida: w("I1d", "vida"), ea: w("I1d", "e", 3),
  jo: w("I1d2", "O"), se: w("I1d2", "se"), puxa: w("I1d2", "puxasse"), todo2: w("I1d2", "todo"), virava: w("I1d2", "virava"), na: w("I1d2", "Na"),
  voce: w("I1e", "Você"), respira: w("I1e", "respira"), dia2: w("I1e", "dia"), quantas: w("I1e", "Quantas"), nenhuma: w("I1e", "Nenhuma"),
  resp: w("I1f", "Respira"), fundo: w("I1f", "fundo"), isso: w("I1f", "Isso"), foi: w("I1f", "foi"), presente: w("I1f", "presente"), ele: w("I1f", "E"), mandou: w("I1f", "mandou"), conta: w("I1f", "conta"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.la), p3: c(M.homem), p4: c(M.olho), p5: c(M.mas), p6: c(M.ai), p7: c(M.e), p8: D(M.abriu - 0.16), p9: c(M.naosoprou), p10: c(M.paulo),
  p11: c(M.eh), p12: c(M.ea), p13: c(M.jo), p14: c(M.se), p15: c(M.todo2), p16: c(M.voce), p17: c(M.quantas), p18: c(M.resp), p19: c(M.isso), p20: c(M.ele),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
/** faixa de luz que desce do céu */
const Raio: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 260, o = 0.75 }) => <g filter="url(#bri2)" opacity={o}><path d={`M${x - w * 0.3} -200 L${x + w * 0.3} -200 L${x + w} ${y} L${x - w} ${y} Z`} fill="#fff1a8" /></g>;

// ---------------------------------------------------------------- 1 — o ar chegando na Bia
const c1 = (a: number) => { const k = suave(a, INI.i1 + 0.25, INI.i1 + 1.35), chegou = a > INI.i1 + 1.15, enche = suave(a, INI.i1 + 1.1, INI.i1 + 1.8); return <V>
  <Campo27 id="p21" /><Luz x={1010} y={520} rx={620} ry={540} o={0.6} />
  <g filter="url(#t2)">
    <Bia id="p21b" a={a} x={1040} y={1590 - 26 * enche} s={3.4} ss={[1 + 0.02 * enche, 1 + 0.025 * enche]} expr={chegou ? "sorri" : "olhos-fechados"} incl={-5 * enche} vira={-0.25} maoE={[-56, -124]} maoD={[56, -124]} />
    <Ov id="p21o" a={a} k={1} x={1650} y={1130} s={2.1} expr={chegou ? "ri" : "doce"} vira={-0.5} olho={[-22, -6]} maoE={[-116, -140]} maoD={[60, -74]} objFrente={<g><g transform="translate(-116 -140)"><CataVento giro={a * (chegou ? 520 : 120)} /></g><Pata x={-116} y={-140} /></g>} />
  </g>
  <g transform="translate(975 612)"><Sopro40 a={a} k={k} s={1.5} /></g>
</V>; };
// ---------------------------------------------------------------- 2 — a terra se juntando (luz do céu)
const c2 = (a: number) => { const k = suave(a, C.p2, C.p3 + 0.1); return <V>
  <Eden40 a={a} /><Raio x={1180} y={990} w={420} o={0.8} />
  <g transform="translate(1180 970)"><Monte k={k} />{Array.from({ length: 26 }, (_, i) => { const p = (k * 1.6 + i / 26) % 1, l = i % 2 ? 1 : -1; return <circle key={i} cx={l * lerp(620, 40, p) * (0.6 + (i % 5) * 0.1)} cy={-20 - 260 * s_(p * Math.PI) * (0.4 + (i % 7) * 0.09)} r={9 + (i % 3) * 5} fill={i % 3 ? "#b57f50" : "#d9a873"} {...J27} strokeWidth={3} />; })}</g>
  <g filter="url(#t2)"><Ov id="p22o" a={a} k={1} x={430} y={1110} s={2.55} expr="surpresa" vira={0.55} olho={[22, lerp(-6, 8, k)]} incl={5 * k} maoE={[-70, -70]} maoD={[120, -150]} /></g>
</V>; };
// ---------------------------------------------------------------- 3 — o boneco sobe do chão
const c3 = (a: number) => { const k = suave(a, C.p3, M.tava - 0.15), p = a >= M.pronto - 0.08; return <V>
  <Eden40 a={a} /><Raio x={880} y={1040} w={380} o={0.75} />
  <clipPath id="p23c"><rect x={-200} y={-300} width={2400} height={1330} /></clipPath>
  <g clipPath="url(#p23c)"><g filter="url(#t2)"><Ps id="p23b" a={a} k={2} x={900} y={lerp(1880, 1035, k)} s={2.45} {...BARRO40} expr="olhos-fechados" maoE={[-70, -126]} maoD={[70, -126]} /></g></g>
  <g transform="translate(900 1050)"><Monte k={1 - 0.55 * k} /><TerraGira a={a} rx={290} ry={760} o={1 - suave(a, M.tava - 0.25, M.tava + 0.25)} /></g>
  <g filter="url(#t2)"><Ov id="p23o" a={a} k={1} x={1490} y={1100} s={2.25} expr={p ? "ri" : "surpresa"} vira={-0.55} olho={[-22, p ? 0 : lerp(6, -14, k)]} pulo={p ? 30 * abs(s_((a - M.pronto) * 7)) * (a < M.pronto + 0.45 ? 1 : 0) : 0} maoE={p ? [-130, -200] : [-90, -90]} maoD={p ? [110, -190] : [70, -70]} /></g>
  {p && <Brilhos a={a} pts={[[640, 300, 32], [1180, 260, 28], [690, 560, 24], [1150, 620, 30]]} />}
</V>; };
// ---------------------------------------------------------------- 4 — olho, mão, boca (a varinha)
const c4 = (a: number) => {
  const q1 = suave(a, M.mao - 0.18, M.mao + 0.04), q2 = suave(a, M.boca - 0.18, M.boca + 0.04), i = a >= M.boca - 0.08 ? 2 : a >= M.mao - 0.08 ? 1 : 0;
  const olho: [number, number] = [842, 405], mao: [number, number] = [1198, 560], bc: [number, number] = [790, 566];
  const tip: [number, number] = [lerp(lerp(olho[0], mao[0], q1), bc[0], q2), lerp(lerp(olho[1], mao[1], q1), bc[1], q2)];
  return <V>
    <Eden40 a={a} /><Luz x={780} y={470} rx={560} ry={520} o={0.45} />
    <g filter="url(#t2)">
      <Ps id="p24b" a={a} k={2} x={760} y={1672} s={4.2} {...BARRO40} expr="olhos-fechados" maoE={[-62, -120]} maoD={[88, -262]} />
      <Ov id="p24o" a={a} k={1} x={1600} y={1180} s={2.3} expr="fala" boca={boca(a, "I1b")} vira={-0.5} olho={[-22, -8]} maoE={[-118, -148]} maoD={[60, -70]} />
    </g>
    <Varinha x0={1329} y0={840} x1={tip[0] + 26} y1={tip[1] + 14} a={a} />
    <g transform="translate(1329 840) scale(2.3)"><Pata x={0} y={0} r={15} /></g>
    <Placa x={1530} y={280} w={520} rot={2} s={salta(a, [M.olho, M.mao, M.boca][i] - 0.07, 0.22)} linhas={[[["OLHO", "MÃO", "BOCA"][i], 165]]} />
  </V>;
};
// ---------------------------------------------------------------- 5 — mas não se mexia (a cutucada)
const c5 = (a: number) => { const T0 = M.mexia - 0.12, p = suave(a, C.p5, T0), bal = a >= T0 ? 8 * s_((a - T0) * 11) * Math.exp(-2.2 * (a - T0)) : 0, volta = suave(a, T0 + 0.15, T0 + 0.4); return <V>
  <Eden40 a={a} />
  <g filter="url(#t2)">
    <Ps id="p25b" a={a} k={2} x={1210} y={1050} s={2.5} rot={bal} {...BARRO40} expr="olhos-fechados" piscar={false} maoE={[-70, -126]} maoD={[70, -126]} />
    <Ov id="p25o" a={a} k={1} x={lerp(640, 740, p) - 40 * volta} y={1070} s={2.2} expr={a >= T0 + 0.25 ? "surpresa" : "firme"} vira={0.55} olho={[22, -14]} incl={6 * p - 10 * volta} maoE={[-80, -70]} maoD={[lerp(70, 130, p) - 50 * volta, lerp(-80, -150, p)]} />
  </g>
  {a >= T0 && a < T0 + 0.35 && <Impacto a={a} de={T0} x={1030} y={740} r={130} n={9} />}
  {a >= T0 + 0.2 && <g transform={`translate(1520 420) rotate(8) scale(${salta(a, T0 + 0.2, 0.25, 1.6)})`}><text fontFamily={FONTE.titulo} fontSize={230} fill="#c8392b" stroke="#3b2416" strokeWidth={10} paintOrder="stroke" textAnchor="middle">?</text></g>}
</V>; };
// ---------------------------------------------------------------- 6 — o sopro no nariz (close)
const c6 = (a: number) => { const k = suave(a, C.p6 + 0.05, M.nariz), ch = suave(a, M.nariz - 0.1, M.nariz + 0.5); return <V>
  <Eden40 a={a} /><Raio x={240} y={700} w={420} o={0.9} /><Luz x={560} y={360} rx={520} ry={360} o={0.75} />
  <g filter="url(#t2)">
    <Ps id="p26b" a={a} k={2} x={1270} y={1668} s={4.05} {...BARRO40} expr="olhos-fechados" piscar={false} incl={-4 * ch} vira={-0.45} maoE={[-62, -120]} maoD={[62, -120]} />
    <Ov id="p26o" a={a} k={1} x={350} y={1130} s={2.1} expr="reza" vira={0.5} incl={-6} maoE={[-16, -126]} maoD={[16, -126]} />
  </g>
  <g transform="translate(1226 530) rotate(9)"><Sopro40 a={a} k={k} s={1.65} /></g>
  {a >= M.nariz && <Brilhos a={a} pts={[[1100, 430, 34], [1420, 610, 30], [1010, 620, 26]]} />}
</V>; };
// ---------------------------------------------------------------- 7 — o barro vira gente (do nariz pra fora)
const c7 = (a: number) => { const X = 1120, Y = 1052, S = 2.5, r = 40 + 960 * suave(a, C.p7 + 0.12, C.p8 - 0.05); return <V>
  <Eden40 a={a} /><Luz x={X} y={560} rx={520} ry={600} o={0.85} />
  <g filter="url(#t2)"><Ps id="p27b" a={a} k={2} x={X} y={Y} s={S} {...BARRO40} expr="olhos-fechados" piscar={false} maoE={[-74, -128]} maoD={[74, -128]} /></g>
  <clipPath id="p27c"><circle cx={X} cy={Y - 285 * S} r={r} /></clipPath>
  <g clipPath="url(#p27c)"><g filter="url(#t2)"><Ps id="p27v" a={a} k={2} x={X} y={Y} s={S} {...ADAO40} expr="olhos-fechados" piscar={false} maoE={[-74, -128]} maoD={[74, -128]} /></g></g>
  <circle cx={X} cy={Y - 285 * S} r={r} fill="none" stroke="#fffdf2" strokeWidth={26} opacity={0.85 * (1 - k01(r, 700, 1000))} />
  <Brilhos a={a} pts={[0, 1, 2, 3, 4, 5].map((i) => [X + Math.cos(i * 1.05) * r, Y - 285 * S + Math.sin(i * 1.05) * r, 34] as [number, number, number])} />
  <g filter="url(#t2)"><Ov id="p27o" a={a} k={1} x={440} y={1080} s={2.15} expr="surpresa" vira={0.55} olho={[22, -14]} incl={-6} maoE={[-24, -150]} maoD={[24, -150]} /></g>
</V>; };
// ---------------------------------------------------------------- 8 — ABRIU O OLHO (batida principal)
const c8 = (a: number) => { const O = M.olho2 - 0.04, ab = a >= O, q = suave(a, O + 0.02, O + 0.32), fl = ab ? Math.max(0, 1 - (a - O) * 4) : 0; return <V>
  <Eden40 a={a} /><Luz x={1180} y={480} rx={700} ry={560} o={ab ? 0.9 : 0.4} />
  {ab && <Impacto a={a} de={O} x={1180} y={470} r={470} n={18} />}
  <g filter="url(#t2)">
    <Ps id="p28v" a={a} k={2} x={1180} y={1852} s={4.6} {...ADAO40} expr={ab ? "espanto" : "olhos-fechados"} piscar={false} vira={-0.1} maoE={[-62, -120]} maoD={[62, -120]} />
    <Ov id="p28o" a={a} k={1} x={lerp(470, 540, q)} y={1040} s={2} rot={-72 * q} pulo={60 * s_(q * Math.PI)} expr={ab ? "medo" : "doce"} vira={0.45} olho={[22, -16]} maoE={ab ? [-120, -190] : [-60, -90]} maoD={ab ? [120, -200] : [100, -160]} />
  </g>
  {fl > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill="#fffdf2" opacity={fl * 0.7} />}
</V>; };
// ---------------------------------------------------------------- 9 — não só naquele dia: o mesmo sopro em toda gente
const FILA: { x: number; t: number }[] = [{ x: 280, t: 0.25 }, { x: 760, t: 0.65 }, { x: 1220, t: 1.05 }, { x: 1680, t: 1.45 }];
const c9 = (a: number) => {
  const g = (i: number) => { const t = C.p9 + FILA[i].t, on = a >= t + 0.3; return { a, k: i, x: FILA[i].x, y: 985 - (on ? 14 * Math.exp(-4 * (a - t - 0.3)) : 0), s: 1.95, expr: (on ? "sorri" : "calmo") as "sorri" | "calmo" }; };
  const ox = lerp(520, 1450, suave(a, C.p9 + 0.1, C.p10 - 0.2));
  return <V>
    <Campo27 id="p29" /><Luz x={960} y={520} rx={1000} ry={420} o={0.5} />
    <g filter="url(#t2)">
      <Ps id="p29a" {...ADAO40} {...g(0)} /><Ps id="p29d" {...DESERTO40[1]} {...g(1)} /><Nair id="p29n" {...g(2)} /><Rafa id="p29r" {...g(3)} />
    </g>
    {FILA.map((f, i) => { const k = k01(a, C.p9 + f.t - 0.1, C.p9 + f.t + 0.35); return <g key={i} transform={`translate(${f.x - 34} 446)`}><g opacity={1 - k01(a, C.p9 + f.t + 0.55, C.p9 + f.t + 0.9)}><Sopro40 a={a} k={k} s={0.5} /></g></g>; })}
    <g filter="url(#t2)"><Ov id="p29o" a={a} k={1} x={ox} y={1085 - 24 * abs(s_(a * 8))} s={1.3} passo={s_(a * 8)} expr="ri" vira={0.45} maoE={[-70, -70]} maoD={[92, -170]} objFrente={<g><g transform="translate(92 -170)"><CataVento giro={a * 600} /></g><Pata x={92} y={-170} /></g>} /></g>
  </V>;
};
// ---------------------------------------------------------------- 10 — Paulo falou em Atenas
const c10 = (a: number) => <V>
  <Praca38 a={a} />
  <g transform={`translate(1390 540) scale(${0.78 * salta(a, M.atos - 0.12, 0.3, 1.2) || 0.001})`}><Folha26 titulo="ATOS 17:25" linhas={[{ txt: "DEUS DÁ", tam: 150 }, { txt: "A *VIDA* E A", tam: 130 }, { txt: "*RESPIRAÇÃO*", tam: 138, m: suave(a, M.atos + 0.3, M.atos + 1.0) }]} h={860} w={1040} rot={1.5} /></g>
  <g filter="url(#t2)">
    <Ps id="p210p" a={a} k={2} x={630} y={1440} s={2.95} {...PAULO34} expr="fala" boca={boca(a, "I1d")} vira={0.45} incl={3 * s_(a * 2.4)} maoE={[-54, -140]} maoD={[116, -224 - 14 * s_(a * 4)]} />
    <Ov id="p210o" a={a} k={1} x={220} y={1070} s={1.7} sentada expr="doce" vira={0.5} olho={[22, -16]} maoE={[-40, -90]} maoD={[40, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- 11 — Deus dá a vida pra todo mundo
const GENTE = [HOMENS38[3], POVO35[3], HOMENS38[0], POVO35[1]], GX = [260, 680, 1270, 1690];
const c11 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={60} /><Raio x={960} y={1100} w={900} o={0.6} />
  <g filter="url(#t2)">
    {GENTE.map((p, i) => { const on = a >= M.todo - 0.1 + i * 0.16 + 0.35; return <Ps key={i} id={`p211g${i}`} a={a + i} k={i} x={GX[i]} y={1170} s={2.1} {...p} expr={on ? "sorri" : "calmo"} vira={i < 2 ? 0.35 : -0.35} maoE={[-30, -170]} maoD={[30, -170]} />; })}
    <Ov id="p211o" a={a} k={1} x={970} y={1070} s={1.85} expr="feliz" vira={0.3 * s_(a * 3)} olho={[0, -14]} maoE={[-52, -120]} maoD={[52, -120]} objFrente={<g><g transform={`translate(0 -112) scale(${0.34 * (salta(a, M.todo - 0.3, 0.3) || 0.001)})`}><Coracao32 bate={abs(s_(a * 7))} /></g><Pata x={-50} y={-112} /><Pata x={50} y={-112} /></g>} />
  </g>
  {GX.map((x, i) => { const t = M.todo - 0.1 + i * 0.16, k = suave(a, t, t + 0.4); return a < t ? null : <g key={i} transform={`translate(${lerp(960, x, k)} ${lerp(40, 340, k)})`}><g filter="url(#t2)"><Coracao32 s={0.62 * (0.4 + 0.6 * k)} bate={abs(s_(a * 7 + i))} /></g></g>; })}
</V>;
// ---------------------------------------------------------------- 12 — e a respiração (a ovelha puxa o ar)
const c12 = (a: number) => { const k = suave(a, C.p12, C.p12 + 0.6), ch = suave(a, C.p12 + 0.4, C.p13 - 0.1); return <V>
  <Campo27 id="p212" /><Luz x={1180} y={620} rx={620} ry={520} o={0.75} />
  <g filter="url(#t2)"><Ov id="p212o" a={a} k={1} x={1200} y={1330} s={3.55} ss={[1 + 0.07 * ch, 1 + 0.05 * ch]} expr={ch > 0.35 ? "reza" : "surpresa"} incl={-8 * ch} vira={-0.3} maoE={[-30, -104]} maoD={[30, -104]} /></g>
  <g transform="translate(1155 718) rotate(5)"><Sopro40 a={a} k={k} s={1.35} /></g>
</V>; };
// ---------------------------------------------------------------- 13 — o livro de Jó
const c13 = (a: number) => { const e = salta(a, C.p13 + 0.03, 0.3, 1.3), y = 1108 - 14 * abs(s_(a * 3)); return <V>
  <FundoRaios a={a} cx={960} cy={720} /><Luz x={960} y={700} rx={700} ry={520} />
  <g filter="url(#t2)"><Ov id="p213o" a={a} k={1} x={960} y={y} s={3} expr="fala" boca={boca(a, "I1d2")} vira={0.12 * s_(a * 2)} olho={[0, 0]} incl={3 * s_(a * 2.4)} maoE={[-74, -68]} maoD={[74, -68]} objFrente={<g><g transform={`translate(0 -54) scale(${0.44 * e || 0.001})`}><Livro39 nome="JÓ 34" cor="#8a5a9e" /></g><Pata x={-66} y={-66} r={15} /><Pata x={66} y={-66} r={15} /></g>} /></g>
</V>; };
// ---------------------------------------------------------------- 14 — se Deus puxasse o ar de volta
const c14 = (a: number) => { const k = suave(a, M.puxa - 0.1, M.puxa + 0.9); return <V>
  <Campo27 id="p214" /><Raio x={1650} y={520} w={300} o={0.9} />
  <g filter="url(#t2)">
    <Ov id="p214o" a={a} k={1} x={640} y={1090} s={2.5} expr={a > M.puxa + 0.5 ? "surpresa" : "fala"} boca={boca(a, "I1d2")} vira={0.55} olho={[22, lerp(2, -14, k)]} maoE={[-70, -80]} maoD={[128, -126]} />
    <g transform="translate(1010 782)"><ellipse rx={130} ry={28} fill="#c98f5a" {...J27} strokeWidth={6} /><g transform="translate(0 -6) scale(1.3)"><BonecoAreia id="p214a" /></g></g>
    <g transform="translate(960 775) scale(2.5)"><Pata x={0} y={4} r={15} /></g>
  </g>
  <g transform="translate(1600 250) rotate(-34)"><Sopro40 a={a} k={k} s={0.95} /></g>
</V>; };
// ---------------------------------------------------------------- 15 — todo mundo virava pó (leve, o vento leva)
const c15 = (a: number) => { const k = k01(a, M.virava - 0.2, C.p16 + 0.25), fica = 1 - suave(a, M.virava - 0.1, M.na + 0.75); return <V>
  <Campo27 id="p215" /><Luz x={1060} y={520} rx={600} ry={500} o={0.6} />
  <g filter="url(#t2)">
    <Ov id="p215o" a={a} k={1} x={420} y={1130} s={2.35} expr={a > M.na - 0.1 ? "surpresa" : a > M.virava ? "doce" : "triste"} vira={0.55} olho={[22, lerp(-6, -12, k)]} incl={4 * k} maoE={[-80, -70]} maoD={[a > M.virava + 0.2 ? 80 + 26 * s_(a * 9) : 100, a > M.virava + 0.2 ? -220 : -110]} />
    <g transform="translate(1060 850)"><ellipse rx={210} ry={44} fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M-60 36 L-46 260 L46 260 L60 36" fill="#a06a41" {...J27} strokeWidth={6} /><g transform="translate(0 -8) scale(1.85)"><BonecoAreia id="p215a" fica={fica} /><PoVoa k={k} /></g></g>
  </g>
  <g transform="translate(1010 500)" opacity={0.85 * (1 - k01(a, M.na, M.na + 0.6))}><Sopro40 a={a} k={k01(a, M.virava - 0.4, M.virava + 0.3)} s={0.55} /></g>
</V>; };
// ---------------------------------------------------------------- 16 — vinte mil vezes por dia
const Puff: React.FC<{ a: number; x: number; y: number; f: number }> = ({ a, x, y, f }) => { const p = (a * 1.1 + f) % 1; return <g transform={`translate(${x} ${y})`} opacity={Math.min(1, (1 - p) * 3)}><Sopro40 a={a} k={p * 1.5} s={0.26} /></g>; };
const c16 = (a: number) => {
  const n = Math.round((20000 * suave(a, M.respira - 0.1, M.dia2 - 0.1)) / 10) * 10, txt = n.toLocaleString("pt-BR"), ap = abs(s_(a * 14)) * (a < M.dia2 ? 1 : 0);
  const q = (i: number) => salta(a, C.p16 + 0.02 + i * 0.3, 0.3, 1.2);
  return <V>
    <FundoRaios a={a} cx={960} cy={540} />
    <Quadrinho id="p216q1" x={70} y={235} w={560} h={570} k={q(0)} rot={-2} fundo="#f6e0ae"><g transform="translate(300 340) scale(0.55)"><Cama40 parte="fundo" /><g filter="url(#t2)"><Bia id="p216b1" a={a} x={0} y={440} s={2.4} expr="olhos-fechados" incl={-6} maoE={[-40, -100]} maoD={[40, -100]} /></g><Cama40 parte="frente" /></g><Puff a={a} x={285} y={270} f={0} /><text x={450} y={120} fontFamily={FONTE.titulo} fontSize={90} fill="#4f7f96" stroke="#3b2416" strokeWidth={4} paintOrder="stroke" textAnchor="middle" transform={`translate(0 ${8 * s_(a * 3)})`}>z z z</text></Quadrinho>
    <Quadrinho id="p216q2" x={680} y={235} w={560} h={570} k={q(1)} rot={1.5} fundo="#cfe6ee"><g filter="url(#t2)"><Bia id="p216b2" a={a} x={280} y={890} s={2.3} expr="sorri" maoE={[-50, -150]} maoD={[30, -218 - 14 * abs(s_(a * 5))]} objD={<g transform="translate(6 -4) rotate(-40)"><path d="M0 0 L-40 0" stroke="#3b2416" strokeWidth={13} strokeLinecap="round" /><path d="M0 0 L-40 0" stroke="#d9d4cb" strokeWidth={6} strokeLinecap="round" /><ellipse cx={-48} rx={14} ry={10} fill="#d9d4cb" {...J27} strokeWidth={3} /></g>} /></g><path d="M-10 470 L570 462 L570 600 L-10 600 Z" fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M100 420 Q110 520 165 520 Q220 520 230 420 Z" fill="#e2705a" {...J27} strokeWidth={5} /><ellipse cx={165} cy={420} rx={66} ry={14} fill="#f2c94c" {...J27} strokeWidth={4} /><Puff a={a} x={255} y={245} f={0.35} /></Quadrinho>
    <Quadrinho id="p216q3" x={1290} y={235} w={560} h={570} k={q(2)} rot={-1} fundo="#dcead0"><g filter="url(#t2)"><Bia id="p216b3" a={a} x={280} y={890} s={2.3} expr="calmo" olho={[0, 8]} maoE={[-48, -148 + 6 * s_(a * 18)]} maoD={[48, -148 - 6 * s_(a * 18)]} /></g><path d="M-10 540 L570 532 L570 600 L-10 600 Z" fill="#c98f5a" {...J27} strokeWidth={6} /><path d="M140 525 L162 395 L398 395 L420 525 Z" fill="#b9b2a8" {...J27} strokeWidth={5} /><circle cx={280} cy={460} r={18} fill="#fffaf0" {...J27} strokeWidth={3} /><path d="M130 525 L430 525 L440 548 L120 548 Z" fill="#d9d4cb" {...J27} strokeWidth={4} /><Puff a={a} x={255} y={245} f={0.7} /></Quadrinho>
    <Placa x={1020} y={945} w={720} rot={-1} s={1 + 0.06 * Math.max(0, 1 - abs(a - M.dia2) * 5)} linhas={[[`*${txt}*`, 150], ["VEZES POR DIA", 72]]} />
    <g filter="url(#t2)"><Ov id="p216o" a={a} k={1} x={400} y={1078} s={1.45} expr={a > M.dia2 - 0.2 ? "surpresa" : "firme"} vira={0.55} olho={[22, 0]} maoE={[-70, -80]} maoD={[120, -135]} objFrente={<g><g transform="translate(120 -135)"><Clicker aperta={ap} /></g><Pata x={120} y={-128} /></g>} /></g>
  </V>;
};
// ---------------------------------------------------------------- 17 — quantas você pediu? nenhuma
const c17 = (a: number) => { const n = a >= M.nenhuma - 0.08, car = k01(a, M.nenhuma - 0.08, M.nenhuma + 0.15); return <V>
  <Sala33 janela={1700} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)">
    <Bia id="p217b" a={a} x={520} y={1500} s={3.05} expr={n ? "espanto" : "calmo"} vira={0.35} incl={n ? -4 : 4 * s_(a * 4)} maoE={[-116, -226]} maoD={[116, -226]} />
    <Ov id="p217o" a={a} k={1} x={1350} y={1140} s={2.6} expr={n ? "ri" : "fala"} boca={boca(a, "I1e")} vira={-0.45} olho={[-22, -8]} pulo={n ? 0 : 6 * abs(s_(a * 6))} ss={n ? amassa(a, [M.nenhuma - 0.08], 0.08, 0.3) : undefined} maoE={[-118, -108]} maoD={[-4, -92]} objFrente={<g><g transform={`translate(-66 -88) rotate(${-6 + 3 * s_(a * 3)})`}><Prancheta carimbo={n ? car : 0} /></g><Pata x={-114} y={-94} /><Pata x={-18} y={-88} /></g>} />
  </g>
  {n && <Impacto a={a} de={M.nenhuma - 0.08} x={1180} y={920} r={240} n={12} />}
  <Placa x={1400} y={205} w={720} rot={-2} s={salta(a, M.nenhuma - 0.06, 0.22)} linhas={[["*NENHUMA!*", 160]]} />
</V>; };
// ---------------------------------------------------------------- 18 — respira fundo aí
const c18 = (a: number) => { const k = suave(a, M.resp, M.fundo + 0.35) - 0.55 * suave(a, M.fundo + 0.45, C.p19), r = 270 + 270 * k, ins = a < M.fundo + 0.4; return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cfe9ef" />
  <circle cx={960} cy={560} r={r + 190} fill="#e3f3f4" /><circle cx={960} cy={560} r={r} fill="#fff8dc" stroke="#7fb3c8" strokeWidth={16} /><circle cx={960} cy={560} r={r + 70} fill="none" stroke="#fffdf2" strokeWidth={12} strokeDasharray="30 34" />
  <g filter="url(#t2)">
    <Bia id="p218b" a={a} x={700} y={1650 - 40 * k} s={3.5} ss={[1 + 0.05 * k, 1 + 0.03 * k]} expr={ins ? "olhos-fechados" : "sorri"} vira={0} maoE={[-30, -168]} maoD={[30, -168]} />
    <Ov id="p218o" a={a} k={1} x={1340} y={1190 - 24 * k} s={2.75} ss={[1 + 0.08 * k, 1 + 0.05 * k]} expr={ins ? "reza" : "doce"} vira={0} maoE={[-24, -100]} maoD={[24, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 19 — o que entrou agora foi presente
const c19 = (a: number) => { const P = M.foi - 0.1, k = suave(a, C.p19, P + 0.05), e = salta(a, P, 0.3, 1.5), lc = salta(a, M.presente - 0.06, 0.25, 2); return <V>
  <Campo27 id="p219" /><Luz x={1130} y={780} rx={560} ry={460} o={a >= P ? 0.95 : 0.5} />
  <g filter="url(#t2)">
    <Bia id="p219b" a={a} x={1150} y={1390} s={3.05} expr={a >= M.presente ? "sorri" : a >= P ? "espanto" : "calmo"} vira={-0.2} olho={[-4, 10]} maoE={[-52, -148]} maoD={[52, -148]} frente={<g><g transform={`translate(0 -156) scale(${e || 0.001})`}><Presente laco={lc} /></g><Dedos pts={[[-50, -138], [50, -138]]} /></g>} />
    <Ov id="p219o" a={a} k={1} x={520} y={1100} s={2.3} expr={a >= M.presente ? "ri" : "surpresa"} vira={0.55} olho={[22, -6]} pulo={a >= M.presente ? 22 * abs(s_((a - M.presente) * 8)) : 0} maoE={[-70, -80]} maoD={[130, -150]} />
  </g>
  {a < P + 0.15 && <g transform="translate(1140 890) rotate(8)"><Sopro40 a={a} k={k * 1.1} s={0.68} /></g>}
  {a >= P && <Brilhos a={a} pts={[[870, 720, 34], [1440, 760, 30], [1390, 1000, 26], [900, 990, 24]]} />}
</V>; };
// ---------------------------------------------------------------- 20 — e nem mandou a conta
const c20 = (a: number) => { const sai = suave(a, C.p20 + 0.05, M.mandou), z = salta(a, M.mandou - 0.05, 0.3, 2), r = a >= M.mandou; return <V>
  <Sala33 janela={null} cor={["#fbe6b8", "#f3d596"]} /><Luz x={1260} y={580} rx={560} ry={520} o={0.7} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(1080, 1335, sai)} ${lerp(760, 620, sai)}) rotate(${lerp(-10, 3, sai)}) scale(${0.55 + 0.45 * sai})`}><Conta z={z || 0.001} /></g>
    <Ov id="p220o" a={a} k={1} x={680} y={1190} s={2.85} expr={r ? "ri" : "surpresa"} vira={0.5} olho={[22, -8]} incl={r ? 5 * s_(a * 9) : 0} maoE={[-112, -130]} maoD={[lerp(120, 132, sai), lerp(-120, -150, sai)]} objFrente={<g><g transform="translate(-112 -124) rotate(-12) scale(0.9)"><Envelope /></g><Pata x={-88} y={-112} /></g>} />
  </g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.06, 960, 540, 1060, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1020, 600), cena: c2 },
  { de: C.p3, cam: push(1.04, 1.0, 960, 560, 960, 540), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 920, 520), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.03), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.09, 960, 540, 1140, 500), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04, 960, 540, 1040, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1100, 520), tremor: (a) => tremor(a, [M.olho2 - 0.02], 13, 0.35), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c10 },
  { de: C.p11, cam: push(1.05, 1.0), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.07, 960, 540, 1150, 640), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 960, 660), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.06, 960, 540, 1040, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.03), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c17 },
  { de: C.p18, cena: c18 },
  { de: C.p19, cam: push(1.0, 1.07, 960, 540, 1060, 640), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04, 960, 540, 1100, 540), cena: c20 },
];
export const APOIO_2: Ap[] = [
  { t: M.na - 0.05, txt: "NA MESMA *HORA*", ate: C.p16 - 0.03 },
  { t: M.resp - 0.04, txt: "RESPIRA *FUNDO*", ate: C.p19 - 0.03 },
];
export const SFX_2: Sfx[] = [
  { t: INI.i1 + 0.3, sfx: "whoosh", forca: 0.3 }, { t: C.p2, sfx: "whoosh", forca: 0.25 }, { t: C.p3, sfx: "tum", forca: 0.25 }, { t: M.pronto - 0.05, sfx: "pop", forca: 0.4 },
  { t: M.olho - 0.05, sfx: "pop", forca: 0.3 }, { t: M.mao - 0.05, sfx: "pop", forca: 0.3 }, { t: M.boca - 0.05, sfx: "pop", forca: 0.3 }, { t: M.mexia - 0.12, sfx: "baque", forca: 0.3 },
  { t: C.p6 + 0.1, sfx: "whoosh", forca: 0.45 }, { t: C.p7 + 0.15, sfx: "coral_brilho", forca: 0.4 }, { t: M.olho2 - 0.04, sfx: "tum", forca: 0.55 }, { t: C.p9 + 0.25, sfx: "whoosh", forca: 0.25 },
  { t: M.atos - 0.1, sfx: "pagina", forca: 0.45 }, { t: M.todo - 0.05, sfx: "pop", forca: 0.3 }, { t: C.p12, sfx: "whoosh", forca: 0.25 }, { t: C.p13 + 0.05, sfx: "pagina", forca: 0.4 },
  { t: M.puxa, sfx: "whoosh", forca: 0.3 }, { t: M.virava - 0.1, sfx: "whoosh", forca: 0.3 }, ...[0, 1, 2].map((i) => ({ t: C.p16 + 0.05 + i * 0.3, sfx: "pop", forca: 0.24 })),
  { t: M.nenhuma - 0.08, sfx: "baque", forca: 0.3 }, { t: M.presente - 0.05, sfx: "coral_brilho", forca: 0.35 }, { t: M.mandou - 0.05, sfx: "pop", forca: 0.45 },
];
