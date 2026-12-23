// Ep. 35 — PARTE 4: item 2, NUNCA TEVE NOJO (I2–I2h + J1). O homem da lepra (Marcos 1:40-42): primeiro o TOQUE, depois a cura.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Caixinha } from "../27-nao-vai-existir-no-ceu/kit27";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Campo27, Folha26, Fora35, FundoRaios, GENERAL30, J27, Jerico35, JESUS2, Placa, POVO35, Quadrinho, Rafa, Sala33 } from "./kit35";
import { Casa4, Curado4, Elmo4, Lep4, Mao4, Riscos4 } from "./elenco4";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const P = {
  dois: w("I2", "Dois:"), jesus: w("I2", "Jesus"), nunca: w("I2", "nunca"), nojo: w("I2", "nojo"),
  naquele: w("I2b", "Naquele"), lepra: w("I2b", "lepra"), morava: w("I2b", "morava"), cidade: w("I2b", "cidade."), e: w("I2b", "E,"), perto: w("I2b", "perto,"), ele: w("I2b", "ele"), gritar: w("I2b", "gritar:"), imp1: w("I2b", "impuro,"), imp2: w("I2b", "impuro."),
  n1: w("I2c", "Ninguém"), mao: w("I2c", "mão."), n2: w("I2c", "Ninguém", 2), pensa: w("I2c", "Pensa"), toque: w("I2c", "toque."),
  ai: w("I2d", "Aí"), joelhos: w("I2d", "joelhos"), fala: w("I2d", "fala:"), se: w("I2d", "se"), voce2: w("I2d", "você", 2), curar: w("I2d", "curar."),
  podia: w("I2e", "Jesus"), longe: w("I2e", "longe."), elefez: w("I2e", "Ele"), servo: w("I2e", "servo"), sem: w("I2e", "sem"), casa: w("I2e", "casa."),
  mas: w("I2f", "Mas"), marcos: w("I2f", "Marcos"), esticou: w("I2f", "esticou"), e2: w("I2f", "e"), encostou: w("I2f", "encostou"),
  eu: w("J1", "Eu"), quero: w("J1", "quero."), fica: w("J1", "Fica"), limpo: w("J1", "limpo."),
  prim: w("I2g", "Primeiro"), otoque: w("I2g", "toque."), depois: w("I2g", "Depois"), cura: w("I2g", "cura."),
  aquilo: w("I2h", "Aquilo"), fez: w("I2h", "fez,"), enunca: w("I2h", "e"), contou: w("I2h", "contou"), voce: w("I2h", "Você", 2), chegar: w("I2h", "chegar"), ele2: w("I2h", "ele", 2), virar: w("I2h", "virar"), nao: w("I2h", "Não"),
};
const C = {
  p2: D(P.nojo - 0.14), p3: D(P.naquele - 0.08), p4: D(P.morava - 0.08), p5: D(P.e - 0.08), p6: D(P.ele - 0.08), p7: D(P.imp1 - 0.08),
  p8: D(P.n1 - 0.08), p9: D(P.n2 - 0.08), p10: D(P.pensa - 0.08), p11: D(P.ai - 0.08), p12: D(P.fala - 0.08), p13: D(P.voce2 - 0.08),
  p14: D(P.podia - 0.08), p15: D(P.elefez - 0.08), p16: D(P.sem - 0.08), p17: D(P.mas - 0.08), p18: D(P.esticou - 0.08), p19: D(P.e2 - 0.08),
  p20: D(P.eu - 0.08), p21: D(P.prim - 0.08), p22: D(P.aquilo - 0.08), p23: D(P.enunca - 0.08), p24: D(P.voce - 0.08), p25: D(P.ele2 - 0.08), p26: D(P.nao - 0.38),
};
const TOCA = P.encostou + 0.04;

/** caixote de onde o povo foge (só um cheirinho em ondas) */
const Caixote: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[-70, 0, 70].map((dx, i) => { const u = (a * 0.8 + i * 0.33) % 1; return <path key={dx} d={`M${dx} ${-190 - u * 90} q22 -24 0 -48 q-22 -24 0 -48`} fill="none" stroke="#8aa06a" strokeWidth={10} strokeLinecap="round" opacity={1 - u} />; })}
  <path d="M-130 0 L-124 -170 L124 -174 L132 0 Z" fill="#c98a5a" {...J27} strokeWidth={7} /><path d="M-124 -118 L126 -120 M-128 -58 L129 -60 M-118 -170 L120 -6 " fill="none" stroke={L} strokeWidth={5} /></g>;
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number; cor?: string }> = ({ x, y, rx, ry = rx, op = 0.8, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={op} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — NOJO? o povo tapa o nariz e recua; Jesus vai chegando
const c1 = (a: number) => { const r = suave(a, INI.i2, P.jesus), j = suave(a, P.jesus - 0.6, C.p2 - 0.45), x = lerp(760, 640, r), k = k01(a, P.nunca, P.nunca + 0.3); return <V>
  <Jerico35 a={a} px={1650} />
  <g filter="url(#t2)">
    <Ps id="p4c1m" a={a} k={3} x={x} y={1400} s={2.7} rot={lerp(0, -9, r)} {...POVO35[1]} expr="firme" vira={0.5} maoD={[8, -266]} maoE={[-104, -176]} />
    <Caixote a={a} x={1070} y={1040} s={1.15} />
    <Ps id="p4c1j" a={a} k={2} x={lerp(2250, 1560, j)} y={1290 - 10 * abs(s_(a * 9)) * (1 - j)} s={2.45} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-96, -150]} maoD={[60, -126]} />
    <Ov id="p4o1" a={a} k={1} x={180} y={1060} s={1.7} expr="medo" vira={0.6} olho={[24, -4]} incl={-7} maoD={[14, -168]} maoE={[-80, -110]} />
  </g>
  <Placa x={1360} y={200} w={620} rot={-2} linhas={[["NOJO?", 150]]} s={salta(a, P.dois, 0.25)} />
  {k > 0 && <path d={`M1080 260 L${1080 + 560 * k} ${260 - 120 * k}`} stroke="#d8392b" strokeWidth={24} strokeLinecap="round" />}
</V>; };
// ---------------------------------------------------------------- P2 — ele chega PERTO, sorrindo
const c2 = (a: number) => { const e = suave(a, C.p2, C.p3); return <V>
  <Jerico35 a={a} px={260} />
  <Luz x={1220} y={560} rx={520} op={0.7} />
  <g filter="url(#t2)">
    <Ps id="p4c2j" a={a} k={2} x={lerp(1330, 1210, e)} y={1630} s={3.55} {...JESUS2} expr="sorri" vira={-0.45} maoE={[-126, -172]} maoD={[80, -130]} />
    <Caixote a={a} x={740} y={1130} s={1.25} />
    <Ov id="p4o2" a={a} k={1} x={310} y={1220} s={2.3} expr="surpresa" vira={0.6} olho={[24, -12]} maoD={[104, -150]} maoE={[-70, -90]} incl={5 * s_(a * 5)} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — quem tinha lepra (médio do homem, rosto bom e triste)
const c3 = (a: number) => { const b = 3 * s_(a * 3); return <V>
  <Fora35 a={a} />
  <g filter="url(#t2)">
    <Lep4 id="p4c3" a={a} k={4} x={1080} y={1520 + b} s={3.3} expr="triste" vira={lerp(-0.2, 0.5, suave(a, P.lepra - 0.4, P.lepra + 0.3))} maoE={[-52, -120]} maoD={[52, -120]} />
    <Ov id="p4o3" a={a} k={1} x={430} y={1210} s={2.2} expr="triste" vira={0.6} olho={[24, -8]} incl={6} maoD={[lerp(60, 114, suave(a, C.p3 + 0.2, P.lepra + 0.3)), -150]} maoE={[-60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — morava fora da cidade (geral: sozinho olhando a cidade longe)
const c4 = (a: number) => { const u = suave(a, C.p4, C.p5); return <V>
  <Fora35 a={a} />
  <path d="M150 1200 Q640 830 1130 1200 Z" fill="#c4d392" {...J27} />
  <g filter="url(#t2)">
    <Lep4 id="p4c4" a={a} k={4} x={lerp(590, 640, u)} y={965} s={1.75} expr="triste" vira={0.6} maoE={[-60, -130]} maoD={[lerp(56, 100, u), lerp(-130, -184, u)]} />
    <Ov id="p4o4" a={a} k={1} x={900} y={1060} s={1.35} expr="triste" vira={0.5} olho={[24, -10]} maoD={[118, lerp(-90, -170, u)]} maoE={[-60, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — vem uma família; ele levanta as mãos
const Familia: React.FC<{ a: number; x: number; y?: number; volta?: number }> = ({ a, x, y = 1110, volta = 0 }) => { const q = (f: number) => 12 * abs(s_(a * 8 + f)), v = volta > 0 ? 0.6 : -0.6, sus = volta > 0 ? "triste" : "espanto"; return <g>
  <Ps id="p4fp" a={a} k={5} x={x} y={y - q(0)} s={1.8} {...POVO35[0]} expr={sus} vira={v} maoE={[-60, -130]} maoD={[60, -130]} />
  <Ps id="p4fm" a={a} k={6} x={x + 230} y={y + 20 - q(1)} s={1.7} {...POVO35[1]} expr={sus} vira={v} maoE={[-70, -150]} maoD={[50, -120]} />
  <Ps id="p4fc" a={a} k={7} x={x + 105} y={y + 60 - q(2)} s={1.15} tunica="#f0a868" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" expr={sus} vira={v} maoE={[-70, -150]} maoD={[70, -150]} />
</g>; };
const c5 = (a: number) => { const x = lerp(1900, 1360, Easing.out(Easing.quad)(k01(a, C.p5, C.p6))), m = salta(a, P.perto - 0.25, 0.3, 1.4); return <V>
  <Fora35 a={a} />
  <g filter="url(#t2)">
    <Familia a={a} x={x} />
    <Lep4 id="p4c5" a={a} k={4} x={480} y={1360} s={2.6} expr={m > 0.3 ? "espanto" : "triste"} vira={0.6} maoE={[lerp(-60, -112, m), lerp(-130, -262, m)]} maoD={[lerp(60, 120, m), lerp(-130, -256, m)]} />
    <Ov id="p4o5" a={a} k={1} x={950} y={1170} s={1.55} expr="surpresa" vira={0.6} olho={[24, -6]} maoD={[118, -160]} maoE={[-70, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — ele tinha que GRITAR
const c6 = (a: number) => { const g = k01(a, P.gritar - 0.15, P.gritar + 0.1), tr = g * 3 * s_(a * 30); return <V>
  <Fora35 a={a} />
  <g filter="url(#t2)">
    <Lep4 id="p4c6" a={a} k={4} x={1180 + tr} y={1760} s={4.0} expr={g > 0.5 ? "clama" : "triste"} vira={0.4} maoE={[-62, -130]} maoD={[lerp(60, 50, g), lerp(-130, -258, g)]} />
    <Ov id="p4o6" a={a} k={1} x={390} y={1220} s={2.25} expr="triste" vira={0.6} olho={[24, -10]} maoE={[lerp(-60, -78, g), lerp(-90, -196, g)]} maoD={[lerp(60, 78, g), lerp(-90, -196, g)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — IMPURO! a família dá meia-volta
const c7 = (a: number) => { const u = k01(a, C.p7 + 0.45, C.p8), x = lerp(1330, 1600, Easing.in(Easing.quad)(u)), vir = a >= C.p7 + 0.45; return <V>
  <Fora35 a={a} />
  <g filter="url(#t2)">
    <Familia a={a} x={x} y={1150} volta={vir ? 1 : 0} />
    <Lep4 id="p4c7" a={a} k={4} x={390} y={1340} s={2.5} expr={a < P.imp2 + 0.3 ? "clama" : "triste"} vira={0.6} maoE={[-108, -250]} maoD={[118, -238]} />
    <Ov id="p4o7" a={a} k={1} x={870} y={1220} s={1.55} expr="triste" vira={u > 0.3 ? 0.6 : -0.6} olho={[u > 0.3 ? 22 : -22, -6]} maoE={[-24, -112]} maoD={[24, -112]} />
  </g>
  <Balao x={860} y={320} w={620} h={210} tam={120} ponta={[520, 610]} txt={["*IMPURO!*"]} s={salta(a, P.imp1 - 0.06, 0.2, 1.8)} rot={-3} />
  <Balao x={1490} y={360} w={430} h={150} tam={76} ponta={[1000, 520]} txt={["IMPURO!"]} s={salta(a, P.imp2 - 0.06, 0.2, 1.8)} rot={3} />
</V>; };
// ---------------------------------------------------------------- P8 — ninguém dava a mão (a ovelhinha quase alcança)
const c8 = (a: number) => { const u = suave(a, P.n1, P.mao + 0.4), ox = lerp(1640, 1480, u); return <V>
  <Campo27 id="p4c8" />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(820, 640, u)} 520) scale(0.95)`}><Ps id="p4p8" a={a} k={6} x={lerp(0, -220, u)} y={430 - 8 * abs(s_(a * 8))} s={1.1} {...POVO35[3]} expr="firme" vira={-0.6} maoE={[-70, -130]} maoD={[60, -130]} /></g>
    <g transform={`translate(${lerp(540, 700, u)} ${800 + 6 * s_(a * 4)})`}><Mao4 esp s={2.0} manga="#a9b3ad" pele="#ecbd96" faixa rot={-4} /></g>
    <Ov id="p4o8" a={a} k={1} x={ox} y={1160} s={2.25} expr="doce" vira={-0.6} olho={[-24, -6]} incl={-7} maoE={[-132, -138]} maoD={[50, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — ninguém abraçava (ele abraça a si mesmo)
const c9 = (a: number) => { const r = 3 * s_(a * 3.4), ap = suave(a, C.p9, P.n2 + 0.6); return <V>
  <g transform="translate(330 -90) scale(1.12)"><Fora35 a={a} /></g>
  <g filter="url(#t2)">
    <Lep4 id="p4c9" peito={false} a={a} k={4} x={720} y={1580} s={3.45} rot={r} expr="olhos-fechados" maoE={[lerp(-20, 40, ap), -170]} maoD={[lerp(20, -40, ap), -148]} />
    <Ov id="p4o9" a={a} k={1} x={1420} y={1200} s={2.3} expr="chora" vira={-0.6} olho={[-24, -4]} incl={-6 + r} maoE={[lerp(-40, 36, ap), -112]} maoD={[lerp(40, -36, ap), -92]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — quanto tempo: risquinhos na parede da caverna
const c10 = (a: number) => { const n = 58 * k01(a, C.p10, P.toque + 0.1), m = [lerp(108, 126, abs(s_(a * 9))), -214] as [number, number]; return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cbbfa4" />
  {[[120, 260, 90], [1760, 230, 70], [620, 130, 60], [1500, 960, 110], [880, 1010, 60]].map(([x, y, r]) => <path key={x} d={`M${x - r} ${y} q${r} ${-r * 0.5} ${2 * r} ${r * 0.2} M${x - r * 0.4} ${y + 34} l${r * 0.7} 6`} fill="none" stroke="#ab9e82" strokeWidth={10} strokeLinecap="round" />)}
  <path d="M-200 960 Q500 900 1100 970 T2200 940 L2200 1300 L-200 1300 Z" fill="#b5a586" {...J27} />
  <g transform="translate(860 270)"><Riscos4 n={n} cols={4} grupos={12} /></g>
  <g filter="url(#t2)">
    <Lep4 id="p4c10" a={a} k={4} x={420} y={1440} s={2.75} expr="triste" vira={0.6} maoE={[-56, -124]} maoD={m} objD={<path d="M6 -14 L34 -8 L28 14 L4 10 Z" fill="#fffaf0" {...J27} strokeWidth={4} />} />
    <Ov id="p4o10" a={a} k={1} x={1720} y={1150} s={1.75} expr="triste" vira={-0.6} olho={[-24, -14]} incl={7} maoE={[-116, -150]} maoD={[50, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — cai de joelhos na frente de Jesus
const c11 = (a: number) => { const q = Easing.in(Easing.quad)(k01(a, P.joelhos - 0.25, P.joelhos + 0.05)), x = lerp(420, 720, suave(a, C.p11, P.joelhos)); return <V>
  <Fora35 a={a} />
  <Luz x={1380} y={580} rx={420} op={0.6} />
  <g filter="url(#t2)">
    <Ps id="p4j11" a={a} k={2} x={1390} y={1390} s={2.75} {...JESUS2} expr={q > 0.5 ? "calmo" : "sorri"} vira={-0.55} olho={[-20, 16]} incl={-5 * q} maoE={[-86, -146]} maoD={[62, -128]} />
    <Lep4 id="p4c11" a={a} k={4} x={x} y={lerp(1330, 1530, q)} s={2.75} rot={8 * q} expr={q > 0.5 ? "chora" : "triste"} vira={0.6} maoE={[lerp(-60, 10, q), lerp(-130, -184, q)]} maoD={[lerp(60, 46, q), lerp(-130, -190, q)]} />
    <Ov id="p4o11" a={a} k={1} x={230} y={1150} s={1.7} expr={q > 0.5 ? "surpresa" : "feliz"} vira={0.6} olho={[24, -4]} pulo={q >= 1 ? 30 * Math.max(0, s_(Math.PI * k01(a, P.joelhos + 0.05, P.joelhos + 0.5))) : 0} maoE={[-90, -110]} maoD={[100, -140]} />
  </g>
  <Poeira a={a} de={P.joelhos} x={x + 30} y={1040} s={2.4} />
</V>; };
// ---------------------------------------------------------------- P12 — close pedindo: se você quiser...
const c12 = (a: number) => { const b = 5 * s_(a * 4); return <V>
  <FundoRaios a={a} cx={900} cy={620} />
  <g filter="url(#t2)">
    <Lep4 id="p4c12" a={a} k={4} x={930} y={1790 + b} s={4.2} rot={4} expr={a > P.se - 0.05 ? "chora" : "triste"} vira={0.45} olho={[16, -16]} maoE={[-6, -198]} maoD={[20, -200]} lagrima={k01(a, P.se, C.p13)} />
    <Ov id="p4o12" a={a} k={1} x={300} y={1220} s={2.15} expr="reza" vira={0.6} olho={[24, -14]} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
  <Balao x={1500} y={300} w={640} h={300} tam={96} ponta={[1150, 610]} txt={["SE VOCÊ", "*QUISER...*"]} s={salta(a, P.se - 0.06, 0.24)} rot={2} />
</V>; };
// ---------------------------------------------------------------- P13 — ...você pode me curar (o olhar de Jesus)
const c13 = (a: number) => { const u = suave(a, C.p13, C.p14); return <V>
  <Fora35 a={a} />
  <Luz x={1150} y={560} rx={600} ry={540} op={0.75} />
  <g filter="url(#t2)">
    <Ps id="p4j13" a={a} k={2} x={1180} y={1680} s={3.85} {...JESUS2} expr="sorri" vira={-0.45} olho={[-18, 16]} incl={lerp(0, -8, u)} maoE={[-60, -120]} maoD={[60, -120]} />
    <g transform={`translate(${lerp(560, 660, u)} 920)`}><Mao4 esp s={1.25} manga="#a9b3ad" faixa rot={14} /></g>
    <g transform={`translate(${lerp(600, 690, u)} 990)`}><Mao4 esp s={1.1} manga="#a9b3ad" rot={6} /></g>
    <Ov id="p4o13" a={a} k={1} x={330} y={830} s={1.7} expr="doce" vira={0.6} olho={[24, -2]} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14–P16 — lembrança: o soldado (curado de longe)
const Soldado: React.FC<Omit<React.ComponentProps<typeof Ps>, "frente">> = (p) => <Ps {...GENERAL30} {...p} frente={<Elmo4 />} />;
const Morro: React.FC<{ d: string; cor?: string }> = ({ d, cor = "#b9cf98" }) => <path d={d} fill={cor} {...J27} />;
const c14 = (a: number) => { const g = suave(a, P.longe - 0.45, P.longe), e = salta(a, C.p14, 0.3, 0.9); return <V>
  <FundoRaios a={a} cx={960} cy={600} />
  <g filter="url(#t2)">
    <Quadrinho id="p4q14" x={260} y={300} w={1420} h={700} k={lerp(0.85, 1, e)} rot={-1} fundo="#bfe0ec">
      <Morro d="M-20 430 Q400 330 760 430 Q1100 270 1460 380 L1460 720 L-20 720 Z" />
      <Morro d="M-20 560 Q600 480 1440 580 L1440 720 L-20 720 Z" cor="#d9dfae" />
      <Luz x={900} y={260} rx={190} op={g} />
      <g transform="translate(1250 410) scale(0.36)"><Casa4 /></g>
      <Ps id="p4j14" a={a} k={2} x={900} y={430} s={0.95} {...JESUS2} expr="sorri" vira={0.4} maoE={[-60, -130]} maoD={[lerp(66, 120, g), lerp(-128, -240, g)]} />
      <Soldado id="p4s14" a={a} k={8} x={330} y={900} s={2.0} expr={g > 0.5 ? "espanto" : "clama"} vira={0.6} maoE={[-70, -130]} maoD={[lerp(56, 30, g), lerp(-180, -176, g)]} />
    </Quadrinho>
    <Ov id="p4o14" a={a} k={1} x={1760} y={1080} s={1.35} expr="surpresa" vira={-0.6} olho={[-24, -12]} maoE={[-110, -184]} maoD={[50, -80]} />
  </g>
  <Placa x={1380} y={180} w={720} rot={-2} linhas={[["DE *LONGE!*", 122]]} s={salta(a, P.longe - 0.08, 0.22)} />
</V>; };
const Servo: React.FC<{ a: number; k: number; id: string }> = ({ a, k, id }) => <g transform={`translate(-60 -70) rotate(${lerp(-84, 0, k)})`}>
  <Ps id={id} a={a} k={9} x={0} y={150} s={0.95} tunica="#e9c46a" faixa={null} cabeloTipo="cacheado" cabelo="#3a2a20" pele="#d8a077" expr={k < 0.35 ? "olhos-fechados" : "sorri"} maoE={k > 0.8 ? [-104, -250] : [-50, -150]} maoD={k > 0.8 ? [108, -250] : [50, -150]} /></g>;
const c15 = (a: number) => { const k = salta(a, P.servo - 0.1, 0.45, 1.3); return <V>
  <FundoRaios a={a} cx={960} cy={600} />
  <g filter="url(#t2)">
    <Quadrinho id="p4q15" x={200} y={290} w={1520} h={720} rot={1} fundo="#bfe0ec">
      <Morro d="M-20 600 Q600 540 1540 610 L1540 740 L-20 740 Z" cor="#d9dfae" />
      <g transform="translate(820 690) scale(1.3)"><Casa4 luz={k01(a, P.servo - 0.3, P.servo)} dentro={<Servo a={a} k={k} id="p4sv15" />} /></g>
      <Soldado id="p4s15" a={a} k={8} x={210} y={950} s={2.0} expr={k > 0.6 ? "sorri" : "espanto"} vira={0.6} maoE={[-60, -130]} maoD={k > 0.6 ? [100, -240] : [60, -150]} />
    </Quadrinho>
    <Ov id="p4o15" a={a} k={1} x={1600} y={1060} s={1.55} expr={k > 0.5 ? "ri" : "surpresa"} vira={-0.6} olho={[-24, -8]} pulo={k > 0.9 ? 30 * abs(s_(a * 8)) : 0} maoE={[-108, -180]} maoD={[104, -184]} />
  </g>
</V>; };
const c16 = (a: number) => { const u = suave(a, C.p16, P.casa - 0.1), PATH = "M700 500 Q980 150 1290 500", chega = k01(a, P.casa - 0.25, P.casa); return <V>
  <FundoRaios a={a} cx={960} cy={600} />
  <g filter="url(#t2)">
    <Quadrinho id="p4q16" x={140} y={290} w={1640} h={720} rot={-0.8} fundo="#bfe0ec">
      <Morro d="M-20 500 Q500 420 900 520 Q1300 410 1660 500 L1660 740 L-20 740 Z" />
      <Morro d="M-20 620 Q700 560 1660 630 L1660 740 L-20 740 Z" cor="#d9dfae" />
      <Luz x={1290} y={500} rx={300 * chega} op={0.9 * chega} />
      <path d={PATH} fill="none" stroke="#fff6cf" strokeWidth={30} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * u} 100`} filter="url(#bri2)" />
      <path d={PATH} fill="none" stroke="#f2b84c" strokeWidth={13} strokeLinecap="round" strokeDasharray="4 34" opacity={u} />
      <g transform="translate(1310 650) scale(0.78)"><Casa4 luz={chega} dentro={<Servo a={a} k={1} id="p4sv16" />} /></g>
      <Ps id="p4j16" a={a} k={2} x={440} y={950} s={2.0} {...JESUS2} expr="sorri" vira={0.5} maoE={[-60, -130]} maoD={[128, -222]} />
      {u < 1 && <circle cx={(1 - u) * (1 - u) * 700 + 2 * u * (1 - u) * 980 + u * u * 1290} cy={(1 - u) * (1 - u) * 500 + 2 * u * (1 - u) * 150 + u * u * 500} r={26} fill="#fff7d8" {...J27} />}
    </Quadrinho>
    <Ov id="p4o16" a={a} k={1} x={1030} y={1075} s={1.25} expr={chega > 0.5 ? "ri" : "surpresa"} vira={0.6} olho={[24, -14]} maoD={[118, -176]} maoE={[-60, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — Marcos 1:41
const c17 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p17 - 0.06, C.p17 + 0.34)), m = suave(a, P.marcos + 0.4, P.esticou); return <V>
  <FundoRaios a={a} cx={1180} cy={560} /><Luz x={1180} y={580} rx={800} ry={560} op={0.6} />
  <g transform={`translate(1180 ${lerp(1500, 620, e)})`}><Folha26 titulo="MARCOS 1:41" h={680} linhas={[{ txt: "*ESTICOU*", tam: 170, m }, { txt: "A MÃO", tam: 170, m: k01(a, P.esticou - 0.5, P.esticou) }]} /></g>
  <g filter="url(#t2)"><Ov id="p4o17" a={a} k={1} x={330} y={1180} s={2.4} expr="fala" boca={abs(s_(a * 9))} vira={0.6} olho={[24, -10]} maoD={[126, -166 + 8 * s_(a * 7)]} maoE={[-60, -90]} /></g>
</V>; };
// ---------------------------------------------------------------- P18 — detalhe: a mão de Jesus vindo, devagar
const c18 = (a: number) => { const u = k01(a, C.p18, C.p19), x = lerp(1600, 1180, Easing.out(Easing.quad)(u)); return <V>
  <Fora35 a={a} />
  <Luz x={x - 120} y={560} rx={480} op={0.85} />
  <g filter="url(#t2)">
    <Lep4 id="p4c18" a={a} k={4} x={480} y={1640} s={3.7} rot={-2 * u} expr="espanto" vira={0.55} olho={[18, -4]} maoE={[-60, -120]} maoD={[40, -150]} />
    <g transform={`translate(${x} ${540 + 8 * s_(a * 3)})`}><Mao4 s={2.05} rot={-6} /></g>
    <Ov id="p4o18" a={a} k={1} x={1440} y={1200} s={1.6} expr="surpresa" vira={-0.6} olho={[-22, -16]} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — ENCOSTOU NELE (batida principal)
const c19 = (a: number) => { const t = Easing.out(Easing.cubic)(k01(a, C.p19, TOCA)), lz = Easing.out(Easing.quad)(k01(a, TOCA, TOCA + 0.6)), ok = a >= TOCA; return <V>
  <Fora35 a={a} />
  <Luz x={930} y={820} rx={180 + 980 * lz} ry={150 + 780 * lz} op={ok ? 0.9 : 0} cor="#ffd98a" />
  <Luz x={930} y={820} rx={420 * lz} op={0.8 * lz} cor="#fff6cf" />
  <g filter="url(#t2)">
    {[[190, 2], [420, 3], [1770, 4]].map(([x, n], i) => <Ps key={x} id={`p4p19${i}`} a={a} k={i + 5} x={x} y={900} s={1.4} {...POVO35[n]} expr={ok ? "espanto" : "firme"} vira={x < 900 ? 0.6 : -0.6} maoE={ok && i !== 1 ? [-60, -250] : [-60, -130]} maoD={ok && i === 1 ? [20, -262] : [60, -130]} />)}
    <Lep4 id="p4c19" a={a} k={4} x={785} y={1480} s={2.9} expr={!ok ? "espanto" : a < TOCA + 0.4 ? "chora" : "olhos-fechados"} lagrima={k01(a, TOCA + 0.1, C.p20)} vira={0.5} maoE={[-56, -130]} maoD={[30, -150]} />
    <Ps id="p4j19" a={a} k={2} x={1340} y={1380} s={3.0} {...JESUS2} expr="sorri" vira={-0.5} olho={[-20, 10]} maoE={[lerp(-86, -128, t), lerp(-214, -181, t)]} maoD={[64, -130]} />
    <Ov id="p4o19" a={a} k={1} x={320} y={1170} s={1.75} expr={ok ? "chora" : "surpresa"} vira={0.6} olho={[24, -6]} maoE={ok ? [-14, -112] : [-60, -100]} maoD={ok ? [14, -112] : [60, -100]} />
  </g>
  {ok && <Impacto a={a} de={TOCA} x={935} y={835} r={170} n={14} />}
  {ok && <Brilhos a={a} pts={[[700, 330, 34], [1010, 250, 26], [1760, 320, 30], [560, 660, 22], [1120, 900, 24]]} />}
</V>; };
// ---------------------------------------------------------------- P20 — EU QUERO. FICA LIMPO.
const c20 = (a: number) => <V>
  <FundoRaios a={a} cx={760} cy={520} /><Luz x={760} y={500} rx={640} ry={580} op={0.9} />
  <g filter="url(#t2)">
    <Ps id="p4j20" a={a} k={2} x={730} y={1730} s={4.2} {...JESUS2} expr={a < P.fica - 0.1 ? "fala" : "sorri"} boca={abs(s_(a * 11))} vira={0.1} incl={3 * s_(a * 2.5)} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ov id="p4o20" a={a} k={1} x={1560} y={1200} s={2.1} expr="doce" vira={-0.6} olho={[-24, -10]} incl={-6 + 2 * s_(a * 4)} maoE={[-14, -110]} maoD={[14, -110]} />
  </g>
  <Balao x={1430} y={330} w={760} h={340} tam={118} ponta={[940, 590]} txt={["EU QUERO.", "*FICA LIMPO.*"]} s={salta(a, P.eu - 0.06, 0.24)} rot={2} />
</V>;
// ---------------------------------------------------------------- P21 — 1 o toque · 2 a cura
const Rotulo: React.FC<{ txt: string; s: number }> = ({ txt, s }) => s <= 0 ? null : <g transform={`translate(370 72) rotate(-2) scale(${s})`}><rect x={-230} y={-52} width={460} height={104} rx={10} fill="#fffaf0" {...J27} strokeWidth={7} /><text y={28} fontFamily={FONTE.titulo} fontSize={76} fill="#c8392b" textAnchor="middle">{txt}</text></g>;
const c21 = (a: number) => { const e1 = salta(a, C.p21, 0.26, 1.2), e2 = salta(a, P.depois - 0.12, 0.26, 1.2), t = suave(a, C.p21, P.otoque), cai = k01(a, P.depois + 0.15, P.cura + 0.3), limpo = a >= P.cura - 0.12; return <V>
  <FundoRaios a={a} cx={1070} cy={600} />
  <g filter="url(#t2)">
    <Quadrinho id="p4q21a" x={300} y={300} w={740} h={700} k={e1} rot={-1.5} fundo="#fbe6b8">
      <Luz x={360} y={400} rx={220 * t} op={0.9} cor="#fff6cf" />
      <g transform={`translate(${lerp(120, 215, t)} 420)`}><Mao4 esp s={1.25} manga="#a9b3ad" faixa rot={4} /></g>
      <g transform={`translate(${lerp(640, 505, t)} 388)`}><Mao4 s={1.25} rot={-4} /></g>
      <Rotulo txt="1. O TOQUE" s={1} />
    </Quadrinho>
    <Quadrinho id="p4q21b" x={1100} y={300} w={740} h={700} k={e2} rot={1.5} fundo="#bfe0ec">
      <path d="M-20 560 Q370 500 760 560 L760 720 L-20 720 Z" fill="#d9dfae" {...J27} />
      <Luz x={370} y={380} rx={320} op={limpo ? 0.95 : 0.2} />
      {limpo ? <Curado4 id="p4c21c" a={a} k={4} x={370} y={910} s={2.05} expr="sorri" maoE={[-120, -256]} maoD={[120, -256]} /> : <Lep4 id="p4c21l" a={a} k={4} x={370} y={910} s={2.05} expr="espanto" maoE={[-90, -170]} maoD={[90, -170]} />}
      {cai > 0 && [[250, 250, -1], [500, 320, 1], [300, 520, -1], [470, 540, 1]].map(([x, y, l], i) => <g key={i} transform={`translate(${x + l * 150 * cai} ${y + 330 * cai * cai}) rotate(${l * (30 + 150 * cai) + i * 20})`}><path d="M-74 -16 Q0 -34 74 -14 L70 12 Q0 -6 -72 14 Z" fill="#fbf2de" {...J27} /></g>)}
      {limpo && <Brilhos a={a} pts={[[110, 230, 30], [630, 200, 34], [650, 430, 22], [90, 450, 24]]} />}
      <Rotulo txt="2. A CURA" s={salta(a, P.cura - 0.25, 0.22)} />
    </Quadrinho>
    <Ov id="p4o21" a={a} k={1} x={150} y={1045} s={1.45} expr={limpo ? "ri" : "doce"} vira={0.6} olho={[24, -14]} pulo={limpo ? 34 * abs(s_(a * 8)) : 0} maoD={[100, -176]} maoE={limpo ? [-80, -190] : [-60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — hoje: aquilo que você fez (a caixinha atrás das costas)
const c22 = (a: number) => { const u = suave(a, C.p22, P.fez), treme = 3 * s_(a * 22) * k01(a, P.fez - 0.2, P.fez); return <V>
  <Sala33 janela={1620} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(1420, 1330, u) + treme} 1050) rotate(8)`}><Caixinha s={1.45} /></g>
    <Rafa id="p4r22" a={a} k={3} x={980} y={1390} s={2.95} expr="triste" vira={lerp(0.5, -0.5, suave(a, P.fez - 0.4, P.fez))} maoE={[-52, -122]} maoD={[lerp(120, 100, u), -132]} />
    <Ov id="p4o22" a={a} k={1} x={380} y={1200} s={2.2} expr="surpresa" vira={0.6} olho={[24, 2]} incl={9} maoD={[104, -130]} maoE={[-60, -90]} />
  </g>
  <Placa x={1430} y={200} w={720} rot={2} linhas={[["*SEGREDO*", 122]]} s={salta(a, P.fez - 0.06, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P23 — nunca contou (detalhe da caixinha; a ovelhinha faz "shh")
const c23 = (a: number) => { const tr = 4 * s_(a * 28) * k01(a, P.contou - 0.1, P.contou + 0.2) * (1 - k01(a, P.contou + 0.5, P.contou + 0.9)), u = suave(a, C.p23, C.p24); return <V>
  <Sala33 janela={null} cor={["#e6d6c4", "#d8c6b4"]} />
  <Luz x={1180} y={620} rx={520} ry={420} op={0.55} />
  <g filter="url(#t2)">
    <g transform={`translate(${1180 + tr} ${830 - 20 * u}) rotate(${-3 + tr * 0.4}) scale(${lerp(2.5, 2.75, u)})`}><Caixinha /></g>
    <g transform={`translate(1430 ${880 - 20 * u})`}><Mao4 s={1.7} manga="#e58a45" pele="#d8a077" rot={12} /></g>
    <Ov id="p4o23" a={a} k={1} x={420} y={1200} s={2.45} expr="firme" vira={0.5} olho={[20, -2]} incl={-6} maoD={[12, -166]} maoE={[-70, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — se ele chegar perto...
const c24 = (a: number) => { const u = suave(a, C.p24, C.p25), passo = abs(s_(a * 7)) * (1 - k01(a, C.p25 - 0.3, C.p25)); return <V>
  <Sala33 janela={1600} />
  <Luz x={lerp(1760, 1330, u)} y={580} rx={420} op={0.75} />
  <g filter="url(#t2)">
    <g transform="translate(415 1020) rotate(-8)"><Caixinha s={1.0} /></g>
    <Rafa id="p4r24" a={a} k={3} x={590} y={1360} s={2.55} expr="triste" vira={u < 0.5 ? 0.5 : -0.5} incl={-7 * u} maoE={[-100, -130]} maoD={[52, -124]} />
    <Ps id="p4j24" a={a} k={2} x={lerp(1950, 1270, u)} y={1360 - 16 * passo} s={lerp(2.3, 2.75, u)} {...JESUS2} expr="sorri" vira={-0.55} maoE={[lerp(-70, -112, u), lerp(-130, -172, u)]} maoD={[66, -128]} />
    <Ov id="p4o24" a={a} k={1} x={160} y={1080} s={1.4} expr="medo" vira={0.6} olho={[24, -6]} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — ...ele vai virar o rosto (olhos fechados, esperando)
const c25 = (a: number) => { const e = suave(a, C.p25, P.virar), tr = 3 * s_(a * 26) * e; return <V>
  <Sala33 janela={null} cor={["#e6d6c4", "#d8c6b4"]} />
  <Luz x={1600} y={560} rx={400} op={0.7} />
  <g filter="url(#t2)">
    <Ps id="p4j25" a={a} k={2} x={1590} y={1560} s={3.3} {...JESUS2} expr="calmo" vira={-0.55} olho={[-22, 4]} maoE={[-60, -120]} maoD={[60, -120]} />
    <Rafa id="p4r25" a={a} k={3} x={780 + tr - 50 * e} y={1720 + 40 * e} s={4.0} rot={-6 * e} expr="olhos-fechados" vira={-0.45} incl={-6 * e} maoE={[-34, -190]} maoD={[24, -186]} />
    <Ov id="p4o25" a={a} k={1} x={230} y={1140} s={1.7} expr="medo" vira={0.5} incl={-8 * e} maoE={[lerp(-50, -34, e), lerp(-100, -178, e)]} maoD={[lerp(50, 34, e), lerp(-100, -178, e)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P26 — NÃO VAI: o abraço
const c26 = (a: number) => { const k = Easing.out(Easing.back(1.2))(k01(a, P.nao - 0.14, P.nao + 0.2)), lz = k01(a, P.nao, P.nao + 0.5), jx = lerp(1290, 1180, k), rx = lerp(620, 690, k); return <V>
  <Sala33 janela={1650} />
  <Luz x={960} y={640} rx={500 + 450 * lz} ry={450 + 300 * lz} op={0.5 + 0.45 * lz} cor="#ffd98a" />
  <g filter="url(#t2)">
    <Rafa id="p4r26" a={a} k={3} x={rx} y={1460} s={2.9} rot={5 * k} expr={k > 0.5 ? "sorri" : "espanto"} vira={0.45} maoE={[-70, -130]} maoD={[110, -176]} />
    <Ps id="p4j26" a={a} k={2} x={jx} y={1430} s={3.1} {...JESUS2} expr="sorri" vira={-0.5} incl={-7 * k} maoE={[lerp(-100, -130, k), lerp(-230, -184, k)]} maoD={[lerp(110, 50, k), lerp(-200, -130, k)]} />
    <Ov id="p4o26" a={a} k={1} x={1680} y={1180} s={1.95} expr={k > 0.5 ? "ri" : "surpresa"} vira={-0.6} olho={[-24, -10]} pulo={k > 0.5 ? 30 * abs(s_(a * 9)) : 0} maoE={[-106, -184]} maoD={[104, -188]} />
  </g>
  {a >= P.nao && <Brilhos a={a} pts={[[520, 380, 30], [960, 250, 36], [1540, 330, 28], [380, 700, 22]]} />}
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.04, 960, 540, 900, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 1200, 620), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1160, 560), cena: c6 },
  { de: C.p7, cam: push(1.03, 1.0), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1050, 760), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 760, 600), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1200, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 700), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.07, 960, 540, 960, 600), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04, 960, 540, 1150, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.03), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 680), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.03), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 850, 560), cena: c18 },
  { de: C.p19, cam: push(1.02, 1.09, 960, 540, 930, 760), tremor: (a) => tremor(a, [TOCA + 0.02], 9, 0.3), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 800, 520), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.03), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04, 960, 540, 1100, 700), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.06, 960, 540, 800, 540), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.06, 960, 540, 960, 640), cena: c26 },
];
export const APOIO_4: Ap[] = [
  { t: P.cidade - 0.6, txt: "FORA DA *CIDADE*", ate: C.p5 - 0.05 },
  { t: P.n2, txt: "NENHUM *ABRAÇO*", ate: C.p10 - 0.05 },
  { t: P.joelhos - 0.05, txt: "CAI DE *JOELHOS*", ate: C.p12 - 0.05 },
  { t: P.servo - 0.05, txt: "O SERVO *SAROU*", ate: C.p16 - 0.05 },
  { t: P.contou - 0.1, txt: "NUNCA *CONTOU*", ate: C.p24 - 0.05 },
  { t: P.nao - 0.04, txt: "NÃO *VAI.*", ate: INI.i3 - 0.15 },
];
export const SFX_4: Sfx[] = [
  { t: P.dois, sfx: "pop", forca: 0.4 }, { t: P.nunca, sfx: "caneta", forca: 0.5 }, { t: C.p2, sfx: "whoosh", forca: 0.3 }, { t: C.p3, sfx: "pano", forca: 0.3 }, { t: C.p4, sfx: "vento_seco", forca: 0.35 },
  { t: P.perto - 0.2, sfx: "boing", forca: 0.25 }, { t: P.imp1, sfx: "tum", forca: 0.45 }, { t: P.imp2, sfx: "tum", forca: 0.3 }, { t: C.p8, sfx: "vento_seco", forca: 0.25 }, { t: C.p10, sfx: "caneta", forca: 0.4 }, { t: P.toque - 0.45, sfx: "caneta", forca: 0.4 },
  { t: P.joelhos, sfx: "poeira", forca: 0.55 }, { t: P.se - 0.05, sfx: "pop", forca: 0.3 }, { t: C.p14, sfx: "pagina", forca: 0.35 }, { t: P.longe - 0.05, sfx: "luz", forca: 0.4 }, { t: P.servo, sfx: "sinos_alegria", forca: 0.25 }, { t: C.p16 + 0.1, sfx: "luz_passa", forca: 0.35 },
  { t: C.p17, sfx: "pagina", forca: 0.45 }, { t: P.marcos + 0.4, sfx: "marca_texto", forca: 0.35 }, { t: C.p18, sfx: "luz", forca: 0.3 }, { t: TOCA, sfx: "impacto_luz", forca: 0.65 }, { t: TOCA + 0.12, sfx: "coral_brilho", forca: 0.45 },
  { t: P.eu - 0.05, sfx: "pop", forca: 0.3 }, { t: C.p21, sfx: "pop", forca: 0.4 }, { t: P.depois - 0.1, sfx: "pop", forca: 0.4 }, { t: P.depois + 0.2, sfx: "pano", forca: 0.45 }, { t: P.cura, sfx: "ding", forca: 0.45 },
  { t: P.fez - 0.05, sfx: "cadeado", forca: 0.45 }, { t: P.contou, sfx: "baque", forca: 0.3 }, { t: P.chegar, sfx: "coracao", forca: 0.45 }, { t: P.virar, sfx: "coracao", forca: 0.55 }, { t: P.nao, sfx: "abraco", forca: 0.55 }, { t: P.nao + 0.2, sfx: "coral_brilho", forca: 0.4 },
];
