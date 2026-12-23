// Ep. 36 — PARTE 4: item 2, NUNCA PROMETEU QUE TODO MUNDO IA GOSTAR (I2–I2g). Jesus em Nazaré (Lucas 4): passa calmo pelo MEIO do povo.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Beirada36, Bia, FundoRaios, J27, JESUS2, Folha26, Mesa, Nair, Nazare36, Placa, POVO35, Quadrinho, Rafa, Sala33, Tio, Ze } from "./kit36";
import { Martelo32 } from "../32-o-que-jesus-ta-fazendo-agora/kit32";
import { FONTE } from "../../estilo/tintaPapel";
import { Bufo4, Estrada4, Igreja4, Joinha4, Mesa4, PlacaPoste4, Rolo4, Subida4, Telefone4, Tigela4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs;
const P = {
  todo: w("I2", "todo"), gostar: w("I2", "gostar"),
  jesus: w("I2b", "Jesus"), a: w("I2b", "a"), cresceu: w("I2b", "cresceu."), ali: w("I2b", "Ali,"), conhecia: w("I2b", "conhecia"),
  leu: w("I2c", "Ele"), falou: w("I2c", "falou"), e: w("I2c", "e"), furioso: w("I2c", "furioso."), levaram: w("I2c", "Levaram"), morro: w("I2c", "morro,"), pra: w("I2c", "pra"),
  viz: w("I2d", "Os"), gente: w("I2d", "Gente"), casa: w("I2d", "casa"), mesa: w("I2d", "mesa"), fez: w("I2d", "fez."),
  oque: w("I2e", "E"), nao1: w("I2e", "Não"), gritou: w("I2e", "gritou."), discutiu: w("I2e", "discutiu."), lucas: w("I2e", "Lucas"), passou: w("I2e", "passou"), meio: w("I2e", "meio"), e2: w("I2e", "E", 3), seguinte: w("I2e", "seguinte."),
  se: w("I2f", "Se"), nem: w("I2f", "nem"), voce: w("I2f", "você"), todo2: w("I2f", "todo"), nemT: w("I2f", "Nem", 2), trab: w("I2f", "trabalho."), nemI: w("I2f", "Nem", 3), igreja: w("I2f", "igreja."),
  entao: w("I2g", "Então"), passa: w("I2g", "Passa"), meioG: w("I2g", "meio."), eg: w("I2g", "E"), andando: w("I2g", "andando."),
};
const C = {
  p2: D(P.todo - 0.08), p3: D(P.jesus - 0.08), p4: D(P.a - 0.08), p5: D(P.ali - 0.08), p6: D(P.leu - 0.08), p8: D(P.e - 0.08), p9: D(P.levaram - 0.08), p10: D(P.pra - 0.08),
  p12: D(P.gente - 0.08), p13: D(P.mesa - 0.08), p14: D(P.oque - 0.08), p15: D(P.nao1 - 0.08), p16: D(P.lucas - 0.08), p17: D(P.passou - 0.08), p18: D(P.e2 - 0.08),
  p20: D(P.se - 0.08), p21: D(P.voce - 0.08), p22: D(P.todo2 - 0.08), p23: D(P.nemT - 0.08), p24: D(P.nemI - 0.08), p25: D(P.entao - 0.08), p26: D(P.passa - 0.08), p27: D(P.eg - 0.08),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry?: number; op?: number; cor?: string }> = ({ x, y, rx, ry = rx, op = 0.8, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={op} filter="url(#bri2)" />;
/** braços cruzados e braço acenando */
const CRUZA = { maoE: [34, -160] as [number, number], maoD: [-34, -144] as [number, number] };
const aceno = (a: number, f: number): [number, number] => [96 + 22 * s_(a * 9 + f), -262 + 6 * abs(s_(a * 9 + f))];

// ---------------------------------------------------------------- P1 — contando as curtidas
const c1 = (a: number) => <V>
  <Sala33 janela={1600} cor={["#dcecef", "#cfe3e8"]} />
  <g filter="url(#t2)">
    <Rafa id="p4r1" a={a} k={3} x={980} y={1440} s={3.1} expr="sorri" vira={0.35} olho={[10, 14]} incl={4 + 2 * s_(a * 3)} maoE={[-30, -130]} maoD={[62, -150]} objD={<g transform="translate(12 -30) scale(0.72)"><Telefone4 a={a} /></g>} />
    <Ov id="p4o1" a={a} k={1} x={390} y={1090} s={2.4} expr="feliz" vira={0.55} olho={[22, -10]} incl={4 * s_(a * 4)} maoE={[-60, -100]} maoD={[106, -196 + 10 * s_(a * 9)]} />
    {[0, 1, 2, 3].map((i) => { const t = INI.i2 + 0.1 + i * 0.45, k = salta(a, t, 0.3); return <g key={i} transform={`translate(${[1340, 1600, 1420, 1700][i]} ${[640, 500, 320, 760][i] - 26 * k01(a, t, t + 2)})`}><Joinha4 s={k} rot={8 * s_(a * 3 + i)} /></g>; })}
  </g>
</V>;
// ---------------------------------------------------------------- P2 — um joinha pra baixo
const c2 = (a: number) => { const t = P.todo + 0.05, k = salta(a, t, 0.3, 2.4); return <V>
  <FundoRaios a={a} cx={720} cy={620} />
  <g filter="url(#t2)">
    <g transform={`translate(720 ${590 + 12 * s_(a * 3)})`}><Joinha4 baixo s={2.3 * k} rot={-8 + 4 * s_(a * 5)} /></g>
    {[[260, 420], [330, 800], [1130, 850]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 10 * s_(a * 4 + i)})`}><Joinha4 s={0.7} rot={i * 8 - 8} /></g>)}
    <Rafa id="p4r2" a={a} k={3} x={1500} y={1490} s={3.1} expr={k > 0.5 ? "triste" : "sorri"} vira={-0.55} olho={[-20, -4]} incl={-6} maoE={[-92, -176]} maoD={[40, -110]} />
    <Ov id="p4o2" a={a} k={1} x={1100} y={1040} s={1.6} expr="surpresa" vira={-0.55} olho={[-22, -14]} maoE={[-108, -200]} maoD={[50, -84]} />
  </g>
  <Placa x={1360} y={210} w={820} rot={2} linhas={[["*TODO MUNDO?*", 108]]} s={salta(a, P.todo - 0.04, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P3 — chegando em Nazaré
const c3 = (a: number) => { const u = k01(a, C.p3, C.p4), x = lerp(520, 860, u); return <V>
  <Nazare36 a={a} morro={false} />
  <g filter="url(#t2)">
    <g transform="translate(250 1040)"><PlacaPoste4 txt="NAZARÉ" s={1.35} /></g>
    <Ps id="p4c3a" a={a} k={4} x={1440} y={1010} s={1.75} {...POVO35[1]} expr="sorri" vira={-0.55} maoD={aceno(a, 0)} />
    <Ps id="p4c3b" a={a} k={5} x={1720} y={1080} s={1.95} {...POVO35[0]} expr="sorri" vira={-0.55} maoE={[-96 - 22 * s_(a * 9 + 1), -260]} />
    <Ps id="p4c3j" a={a} k={2} x={x} y={1080 - 12 * abs(s_(a * 8))} s={2.3} {...JESUS2} expr="sorri" vira={0.45} maoD={aceno(a, 2)} />
    <Ov id="p4o3" a={a} k={1} x={x + 330} y={1070} s={1.45} expr="ri" vira={0.5} olho={[22, -6]} pulo={28 * abs(s_(a * 8))} maoE={[-60, -100]} maoD={[100, -180]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — onde ele cresceu: os risquinhos de altura na parede
const c4 = (a: number) => { const n = (i: number) => salta(a, C.p4 + 0.1 + i * 0.32, 0.25); return <V>
  <Sala33 janela={null} cor={["#f6e3b2", "#efd79c"]} />
  <g filter="url(#t2)">
    <path d="M720 110 L980 110 L980 1060 L720 1060 Z" fill="#e3b778" {...J27} strokeWidth={7} />
    {[["3", 830], ["7", 650], ["12", 440]].map(([t, y], i) => <g key={i} transform={`translate(850 ${y}) scale(${n(i)})`}><path d="M-100 0 L100 -4" stroke="#c8392b" strokeWidth={14} strokeLinecap="round" /><text y={-18} fontFamily={FONTE.titulo} fontSize={64} fill="#3b2416" textAnchor="middle">{t} ANOS</text></g>)}
    <Quadrinho id="p4q4" x={1160} y={270} w={540} h={600} rot={2 + s_(a * 2)} fundo="#bfe0ec">
      <path d="M-20 500 Q270 440 560 500 L560 620 L-20 620 Z" fill="#b9d18c" {...J27} />
      <Ps id="p4men" a={a} k={2} x={270} y={1010} s={2.1} {...JESUS2} barba="nenhuma" expr="sorri" maoD={aceno(a, 0)} />
    </Quadrinho>
    <Ov id="p4o4" a={a} k={1} x={530} y={1030} s={1.85} expr="feliz" vira={0.55} olho={[22, -10]} incl={3 * s_(a * 4)} maoE={[-50, -100]} maoD={[108, lerp(-110, -200, suave(a, C.p4, C.p4 + 0.6))]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — todo mundo conhecia ele desde pequeno
const c5 = (a: number) => <V>
  <g transform="translate(-260 -80) scale(1.15)"><Nazare36 a={a} morro={false} /></g>
  <g filter="url(#t2)">
    <Ps id="p4c5a" a={a} k={4} x={300} y={1400} s={2.9} {...POVO35[4]} expr="sorri" vira={0.5} maoD={aceno(a, 0)} />
    <Ps id="p4c5j" a={a} k={2} x={960} y={1330} s={2.55} {...JESUS2} expr="sorri" vira={0.45 * s_((a - C.p5) * 2.4)} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ps id="p4c5b" a={a} k={5} x={1620} y={1400} s={2.9} {...POVO35[3]} expr="sorri" vira={-0.5} maoE={[-96 - 22 * s_(a * 9 + 2), -260]} />
    <Ov id="p4o5" a={a} k={1} x={1250} y={990} s={1.2} expr="ri" vira={-0.4} pulo={34 * abs(s_(a * 9))} maoE={[-104, -200]} maoD={[104, -200]} />
  </g>
</V>;
// ---------------------------------------------------------------- P6 — ele leu o rolo e falou a verdade
const c6 = (a: number) => { const f = a >= P.falou - 0.05; return <V>
  <Sala33 janela={1680} cor={["#efe2c6", "#e5d3ac"]} />
  <Luz x={1100} y={520} rx={560} op={0.8} />
  <g filter="url(#t2)">
    <Ps id="p4c6a" a={a} k={4} x={230} y={1010} s={1.5} {...POVO35[0]} expr="calmo" vira={0.6} />
    <Ps id="p4c6b" a={a} k={5} x={440} y={1040} s={1.5} {...POVO35[1]} expr={f ? "espanto" : "calmo"} vira={0.6} />
    <Ps id="p4c6j" a={a} k={2} x={1110} y={1500} s={3.3} {...JESUS2} expr={f ? "fala" : "calmo"} boca={abs(s_(a * 11))} vira={f ? -0.35 : 0} incl={f ? -3 : 5} olho={[-4, f ? 0 : 16]} maoE={[-90, -160]} maoD={[90, -160 - 4 * s_(a * 3)]} frente={<Rolo4 />} />
    <Ov id="p4o6" a={a} k={1} x={1620} y={1100} s={1.75} expr="doce" vira={-0.6} olho={[-24, -14]} incl={-6 + 2 * s_(a * 3)} maoE={[-14, -110]} maoD={[14, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — o povo ficou furioso
const c8 = (a: number) => { const k = suave(a, C.p8 + 0.2, P.furioso), e = k > 0.35 ? "firme" : "espanto"; return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)">
    {([[0, 250, 1450, 2.8, 0.5], [3, 1660, 1460, 2.8, -0.5], [2, 640, 1360, 2.45, 0.25], [1, 1280, 1380, 2.45, -0.25]] as const).map(([n, x, y, s, v], i) => <Ps key={i} id={`p4c8${i}`} a={a} k={i + 4} x={x} y={y + 30 * (1 - k) - 6 * abs(s_(a * 10 + i)) * k} s={s} {...POVO35[n]} expr={e} vira={v} incl={v * -8 * k} {...CRUZA} frente={k > 0.6 ? <Bufo4 a={a} f={i * 0.27} /> : null} />)}
    <Ov id="p4o8" a={a} k={1} x={960} y={945} s={1.4} expr="surpresa" vira={s_(a * 5) * 0.6} maoE={[-70, -170]} maoD={[70, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — subindo o morro
const c9 = (a: number) => { const u = (a - C.p9) * 130, chao = (x: number) => 1150 - 0.27 * x; const q = (x: number, f: number) => chao(x) + 40 - 10 * abs(s_(a * 8 + f)); return <V>
  <Subida4 a={a} />
  <g filter="url(#t2)">
    {[0, 2, 3].map((n, i) => { const x = 160 + i * 250 + u; return <Ps key={n} id={`p4c9${i}`} a={a} k={i + 4} x={x} y={q(x, i)} s={1.65} {...POVO35[n]} expr="firme" vira={0.55} rot={-4} maoE={[-60, -130]} maoD={[60, -140]} />; })}
    <Ps id="p4c9j" a={a} k={2} x={1180 + u} y={q(1180 + u, 4)} s={2.05} {...JESUS2} expr="calmo" vira={0.3} />
    <Ov id="p4o9" a={a} k={1} x={1480 + u} y={q(1480 + u, 2)} s={1.3} rot={-6} expr="surpresa" vira={-0.6} olho={[-24, 4]} maoE={[-100, -150]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — lá em cima: os vizinhos de um lado, Jesus tranquilo
const c10 = (a: number) => { const e = suave(a, C.p10, P.viz); return <V>
  <Beirada36 a={a} />
  <Luz x={950} y={600} rx={300} ry={420} op={0.7} />
  <g filter="url(#t2)">
    {[[3, 130, 940, 1.7], [0, 330, 1020, 1.9], [1, 560, 960, 1.75]].map(([n, x, y, s], i) => <Ps key={n} id={`p4c10${i}`} a={a} k={i + 4} x={x + 70 * e} y={y} s={s} {...POVO35[n]} expr="firme" vira={0.6} {...CRUZA} />)}
    <Ps id="p4c10j" a={a} k={2} x={960} y={1060} s={2.4} {...JESUS2} expr="calmo" vira={-0.3} incl={2 * s_(a * 2)} />
    <Ov id="p4o10" a={a} k={1} x={1270} y={1020} s={1.35} expr="doce" vira={-0.6} olho={[-24, -12]} incl={-4 + 3 * s_(a * 3)} maoE={[-14, -110]} maoD={[14, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — vizinho almoçando na mesa que ele fez
const c12 = (a: number) => { const m = suave(a, C.p12 + 0.3, P.casa + 0.3); return <V>
  <Sala33 janela={300} />
  <g filter="url(#t2)">
    <Ps id="p4c12" a={a} k={4} x={1180} y={1460} s={3.0} {...POVO35[0]} expr={a > P.casa ? "calmo" : "sorri"} vira={-0.2} incl={3 * s_(a * 5)} maoE={[-84, -168]} maoD={[lerp(92, 22, m), lerp(-168, -238, m)]} objD={<ellipse cy={-6} rx={22} ry={16} fill="#e0a45a" {...J27} />} />
    <g transform="translate(1180 930)"><Mesa4 /><g transform="translate(250 -26)"><Tigela4 /></g></g>
    <Ov id="p4o12" a={a} k={1} x={440} y={1060} s={1.85} expr="surpresa" vira={0.55} olho={[22, 6]} maoE={[-60, -100]} maoD={[112, lerp(-90, -128, suave(a, C.p12, P.casa))]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — a mesa que ele fez (detalhe + lembrança)
const c13 = (a: number) => { const k = salta(a, C.p13, 0.3, 1.2), bate = abs(s_(a * 7)); return <V>
  <Sala33 janela={null} cor={["#e6d6c4", "#d8c6b4"]} />
  <g filter="url(#t2)">
    <Quadrinho id="p4q13" x={1010} y={240} w={720} h={480} k={k} rot={2} fundo="#fbe6b8">
      <Ps id="p4c13j" a={a} k={2} x={300} y={840} s={2.0} {...JESUS2} expr="sorri" vira={0.45} olho={[14, 12]} maoE={[-50, -130]} maoD={[104, -170 - 40 * bate]} objD={<Martelo32 s={0.55} rot={40 + 30 * (1 - bate)} />} />
      <path d="M340 420 L760 414 L760 500 L340 500 Z" fill="#c98f5a" {...J27} />
    </Quadrinho>
    <g transform="translate(1060 890) scale(1.35)"><Mesa4 marca={salta(a, P.fez - 0.15, 0.25)} /></g>
    <Ov id="p4o13" a={a} k={1} x={380} y={1050} s={2.2} expr={a > P.fez ? "feliz" : "surpresa"} vira={0.55} olho={[22, 4]} incl={5} maoE={[-50, -100]} maoD={[120, -122]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — e o que Jesus fez?
const c14 = (a: number) => <V>
  <g transform="translate(-180 -120) scale(1.2)"><Nazare36 a={a} morro={false} /></g>
  <Luz x={1190} y={520} rx={520} op={0.75} />
  <g filter="url(#t2)">
    <Ps id="p4c14" a={a} k={2} x={1210} y={1720} s={3.95} {...JESUS2} expr="calmo" vira={-0.4 + 0.3 * suave(a, C.p14, C.p15)} incl={3 * s_(a * 2.4)} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p4o14" a={a} k={1} x={360} y={1020} s={2.0} expr="surpresa" vira={0.6} olho={[24, -12]} incl={8} maoE={[-60, -90]} maoD={[30, -176]} />
    <text x={470} y={470} transform={`rotate(${8 * s_(a * 5)} 470 430)`} fontFamily={FONTE.titulo} fontSize={200 * salta(a, C.p14 + 0.1, 0.3)} fill="#c8392b" stroke="#fffaf0" strokeWidth={14} paintOrder="stroke" textAnchor="middle">?</text>
  </g>
</V>;
// ---------------------------------------------------------------- P15 — não gritou, não discutiu
const Xis: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : <g transform={`scale(${k})`} stroke="#d8392b" strokeWidth={30} strokeLinecap="round"><path d="M-130 -80 L130 80 M130 -80 L-130 80" /></g>;
const c15 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={640} />
  <g filter="url(#t2)">
    <Ps id="p4c15" a={a} k={2} x={930} y={1500} s={3.15} {...JESUS2} expr={a < P.discutiu ? "olhos-fechados" : "calmo"} vira={0.3 * s_((a - C.p15) * 2)} incl={4 * s_(a * 2.2)} maoE={[-30, -140]} maoD={[30, -140]} />
    <Ov id="p4o15" a={a} k={1} x={360} y={1060} s={1.8} expr="firme" vira={0.6} olho={[24, -8]} maoE={[-60, -90]} maoD={[14, -170]} />
  </g>
  <Balao x={390} y={400} w={500} h={240} tam={110} ponta={[640, 560]} txt={["AAAH!"]} s={salta(a, C.p15 + 0.05, 0.22)} rot={-5} />
  <g transform="translate(390 400)"><Xis k={salta(a, P.gritou + 0.1, 0.2)} /></g>
  <Balao x={1540} y={420} w={500} h={240} tam={88} ponta={[1280, 580]} txt={["MAS EU...", "NÃO, EU!"]} s={salta(a, P.discutiu - 0.45, 0.22)} rot={4} />
  <g transform="translate(1540 420)"><Xis k={salta(a, P.discutiu + 0.2, 0.2)} /></g>
</V>;
// ---------------------------------------------------------------- P16 — Lucas 4
const c16 = (a: number) => <V>
  <FundoRaios a={a} cx={1150} cy={560} />
  <Luz x={1180} y={580} rx={760} ry={540} op={0.6} />
  <g transform={`translate(1190 ${lerp(900, 600, salta(a, C.p16 - 0.08, 0.35, 1.0))})`}><Folha26 titulo="LUCAS 4:30" h={680} w={1000} linhas={[{ txt: "PASSOU PELO", tam: 126 }, { txt: "*MEIO*", tam: 190, m: suave(a, P.lucas + 0.5, P.passou) }]} /></g>
  <g filter="url(#t2)"><Ov id="p4o16" a={a} k={1} x={360} y={1060} s={2.45} expr="fala" boca={abs(s_(a * 9))} vira={0.6} olho={[24, -12]} maoD={[126, -170 + 8 * s_(a * 6)]} maoE={[-60, -90]} /></g>
</V>;
// ---------------------------------------------------------------- P17 — BATIDA: passa pelo meio e o povo abre
type Gente = { n: number; y: number; l: number };
const FILAS: Gente[] = [{ n: 5, y: 800, l: -1 }, { n: 4, y: 800, l: 1 }, { n: 2, y: 860, l: -1 }, { n: 3, y: 860, l: 1 }, { n: 1, y: 945, l: -1 }, { n: 0, y: 945, l: 1 }, { n: 3, y: 1050, l: -1 }, { n: 4, y: 1050, l: 1 }];
const esc = (y: number) => lerp(1.1, 2.15, (y - 780) / 240);
const c17 = (a: number) => { const u = k01(a, C.p17, C.p18 + 0.1), jy = lerp(845, 1085, u), js = esc(jy) * 1.12, passo = abs(s_(a * 7));
  const gente = (g: Gente, i: number) => { const s = esc(g.y), t = C.p17 + (C.p18 - C.p17) * k01(g.y, 845, 1085), o = suave(a, t - 0.55, t + 0.15); return <Ps key={i} id={`p4c17${i}`} a={a} k={i + 4} x={960 + g.l * s * (g.l < 0 ? lerp(285, 440, o) : lerp(215, 400, o))} y={g.y} s={s} rot={g.l * 8 * o} {...POVO35[g.n]} expr={o > 0.5 ? "espanto" : "firme"} vira={-g.l * 0.6} {...(o > 0.5 ? { maoE: [-58, -150] as [number, number], maoD: [58, -150] as [number, number] } : CRUZA)} />; };
  return <V>
    <Nazare36 a={a} morro={false} />
    <Luz x={960} y={jy - 220 * js} rx={200 * js} ry={260 * js} op={0.9} />
    <g filter="url(#t2)">
      {FILAS.filter((g) => g.y <= jy).map(gente)}
      <Ps id="p4c17j" a={a} k={2} x={960} y={jy - 10 * js * passo} s={js} {...JESUS2} expr="calmo" incl={1.5 * s_(a * 7)} maoE={[-62 - 8 * s_(a * 7), -128]} maoD={[62 - 8 * s_(a * 7), -128]} />
      <Ov id="p4o17" a={a} k={1} x={960 - 128 * js} y={jy + 8} s={0.74 * js} expr="feliz" vira={0.25} pulo={16 * passo} maoE={[-60, -90]} maoD={[60, -90]} />
      {FILAS.filter((g) => g.y > jy).map(gente)}
    </g>
  </V>; };
// ---------------------------------------------------------------- P18 — na cidade seguinte, continuou curando
const c18 = (a: number) => { const t = P.seguinte - 0.5, ok = a >= t, pula = ok ? 70 * abs(s_((a - t) * 6)) : 0; return <V>
  <g transform="scale(-1 1) translate(-1920 0)"><Nazare36 a={a} morro={false} /></g>
  <Luz x={1160} y={720} rx={ok ? 420 : 240} op={ok ? 0.95 : 0.6} />
  <g filter="url(#t2)">
    <Ps id="p4c18j" a={a} k={2} x={640} y={1210} s={2.55} {...JESUS2} expr="sorri" vira={0.5} olho={[16, 10]} maoE={[-70, -130]} maoD={[120, -176]} />
    <Ps id="p4c18c" a={a} k={4} x={1190} y={1090 - pula} s={1.55} tunica="#f0a868" faixa="#8a5631" cabeloTipo="curto" cabelo="#4a2f1e" expr={ok ? "sorri" : "triste"} vira={-0.3} maoE={ok ? [-104, -262] : [-50, -120]} maoD={ok ? [104, -262] : [50, -120]} />
    <Ps id="p4c18m" a={a} k={5} x={1610} y={1120} s={1.95} {...POVO35[4]} expr={ok ? "sorri" : "triste"} vira={-0.55} maoE={ok ? [-30, -190] : [-30, -150]} maoD={[30, -150]} />
    <Ov id="p4o18" a={a} k={1} x={210} y={1030} s={1.4} expr={ok ? "ri" : "reza"} vira={0.6} olho={[24, -4]} pulo={ok ? pula * 0.5 : 0} maoE={ok ? [-104, -196] : [-14, -112]} maoD={ok ? [104, -196] : [14, -112]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — nem Jesus agradou a cidade dele
const c20 = (a: number) => { const v = suave(a, P.nem, P.nem + 0.6); return <V>
  <Nazare36 a={a} />
  <g filter="url(#t2)">
    {[[2, 190, 990, 1.75], [1, 430, 1060, 1.95], [5, 690, 990, 1.75]].map(([n, x, y, s], i) => <Ps key={n} id={`p4c20${i}`} a={a} k={i + 4} x={x - 80 * v} y={y} s={s} {...POVO35[n]} expr="firme" vira={lerp(0.5, -0.6, v)} incl={-6 * v} {...CRUZA} />)}
    <Ps id="p4c20j" a={a} k={2} x={1380} y={1400} s={3.0} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-96, -150]} maoD={[60, -126]} />
    <Ov id="p4o20" a={a} k={1} x={940} y={1040} s={1.3} expr="triste" vira={-0.55} olho={[-22, -8]} incl={6} maoE={[-100, -140]} maoD={[50, -90]} />
  </g>
  <Placa x={1340} y={170} w={660} rot={2} linhas={[["NEM *JESUS*", 112]]} s={salta(a, P.nem + 0.15, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P21 — você também não vai
const c21 = (a: number) => <V>
  <FundoRaios a={a} cx={900} cy={620} />
  <g filter="url(#t2)">
    <Bia id="p4b21" a={a} k={3} x={880} y={1720} s={3.9} expr="triste" vira={lerp(-0.4, 0.4, suave(a, C.p21 + 0.2, C.p22 - 0.3))} incl={5} maoE={[-40, -130]} maoD={[40, -130]} />
    <Ov id="p4o21" a={a} k={1} x={1500} y={1070} s={2.05} expr="doce" vira={-0.6} olho={[-24, -8]} incl={-9} maoE={[lerp(-60, -124, suave(a, C.p21, C.p21 + 0.6)), -150]} maoD={[50, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P22 — a mesa da família
const c22 = (a: number) => { const v = suave(a, C.p22 + 0.1, C.p22 + 0.8); return <V>
  <Sala33 janela={960} />
  <g filter="url(#t2)">
    <Tio id="p4t22" a={a} k={4} x={340} y={1230} s={2.35} expr="firme" vira={lerp(0.5, -0.6, v)} incl={-8 * v} {...CRUZA} />
    <Bia id="p4b22" a={a} k={3} x={960} y={1230} s={2.35} expr="triste" vira={lerp(-0.5, 0.5, suave(a, C.p22 + 0.6, C.p23 - 0.3))} incl={6} maoE={[-30, -140]} maoD={[30, -140]} />
    <Nair id="p4n22" a={a} k={5} x={1570} y={1230} s={2.35} expr="firme" vira={lerp(-0.5, 0.6, v)} incl={8 * v} {...CRUZA} />
    <Mesa x0={90} x1={1830} y0={840} />
    <g transform="translate(1260 850)"><Tigela4 /></g>
    <Ov id="p4o22" a={a} k={1} x={610} y={1060} s={1.3} expr="triste" vira={0.6} olho={[22, -12]} maoE={[-50, -80]} maoD={[92, -140]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P23 — no trabalho
const c23 = (a: number) => { const v = suave(a, C.p23 + 0.1, C.p23 + 0.7); return <V>
  <Sala33 janela={300} cor={["#dbe3ea", "#cdd8e2"]} />
  <g filter="url(#t2)">
    <Tio id="p4t23" a={a} k={4} x={1560} y={1360} s={2.7} expr="firme" vira={lerp(-0.4, 0.6, v)} incl={8 * v} {...CRUZA} />
    <Bia id="p4b23" a={a} k={3} x={760} y={1400} s={2.75} expr="triste" vira={0.5} olho={[18, -4]} maoE={[-50, -130]} maoD={[50, -130]} />
    <path d="M470 870 L1070 870 L1100 1300 L440 1300 Z" fill="#a86b3c" {...J27} strokeWidth={7} /><path d="M430 850 L1110 846 L1110 890 L430 894 Z" fill="#c98f5a" {...J27} strokeWidth={7} />
    <path d="M620 850 L640 700 L890 700 L910 850 Z" fill="#b9c2cc" {...J27} strokeWidth={6} /><circle cx={765} cy={776} r={22} fill="#fffaf0" {...J27} />
    <Ov id="p4o23" a={a} k={1} x={220} y={1050} s={1.55} expr="triste" vira={0.6} olho={[24, -10]} incl={7} maoE={[-60, -90]} maoD={[108, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P24 — na igreja
const c24 = (a: number) => { const v = suave(a, C.p24 + 0.05, C.p24 + 0.6); return <V>
  <Igreja4 />
  <g filter="url(#t2)">
    <Ze id="p4z24" a={a} k={4} x={330} y={1190} s={2.25} expr="firme" vira={lerp(0.5, -0.6, v)} incl={-8 * v} {...CRUZA} />
    <Nair id="p4n24" a={a} k={5} x={640} y={1210} s={2.2} expr="firme" vira={lerp(0.5, -0.6, v)} incl={-8 * v} {...CRUZA} />
    <Bia id="p4b24" a={a} k={3} x={1330} y={1400} s={2.9} expr="triste" vira={-0.45} olho={[-16, 6]} incl={-6} maoE={[-30, -140]} maoD={[30, -140]} />
    <Ov id="p4o24" a={a} k={1} x={1700} y={1040} s={1.45} expr="surpresa" vira={-0.6} olho={[-24, -8]} maoE={[-106, -180]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P25 — então faz igual ele
const c25 = (a: number) => { const k = suave(a, C.p25, P.entao + 0.55); return <V>
  <FundoRaios a={a} cx={1140} cy={600} />
  <Luz x={1250} y={520} rx={480} op={0.8} />
  <g filter="url(#t2)">
    <Bia id="p4b25" a={a} k={3} x={650} y={1510} s={3.1} expr={k > 0.6 ? "sorri" : "triste"} vira={0.5} olho={[20, -8]} maoE={[-60, -120]} maoD={[lerp(60, 112, k), lerp(-130, -186, k)]} />
    <Ps id="p4j25" a={a} k={2} x={1330} y={1520} s={3.2} {...JESUS2} expr="sorri" vira={-0.5} olho={[-20, 8]} maoE={[lerp(-70, -122, k), lerp(-130, -176, k)]} maoD={[66, -128]} />
    <Ov id="p4o25" a={a} k={1} x={1730} y={1040} s={1.25} expr="feliz" vira={-0.6} olho={[-24, -8]} pulo={24 * abs(s_(a * 8))} maoE={[-106, -184]} maoD={[60, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P26 — passa pelo meio (Jesus na frente, Bia atrás)
const c26 = (a: number) => { const x = lerp(760, 1010, suave(a, C.p26, C.p27)), passo = abs(s_(a * 8)), o = suave(a, C.p26, P.meioG + 0.1); return <V>
  <g transform="translate(-200 0)"><Nazare36 a={a} morro={false} /></g>
  <g filter="url(#t2)">
    <Ze id="p4z26" a={a} k={4} x={1550 + 130 * o} y={960} s={1.7} rot={8 * o} expr="espanto" vira={-0.6} {...CRUZA} />
    <Tio id="p4t26" a={a} k={5} x={280 - 90 * o} y={970} s={1.7} rot={-8 * o} expr="espanto" vira={0.6} {...CRUZA} />
    <Bia id="p4b26" a={a} k={3} x={x - 340} y={1130 - 14 * passo} s={2.3} expr="sorri" vira={0.5} maoE={[-62 - 20 * s_(a * 8), -128]} maoD={[62 - 20 * s_(a * 8), -128]} />
    <Ps id="p4j26" a={a} k={2} x={x + 140} y={1150 - 14 * abs(s_(a * 8 + 1.5))} s={2.55} {...JESUS2} expr="calmo" vira={0.5} maoE={[-70, -130]} maoD={[80, -140]} />
    <Ov id="p4o26" a={a} k={1} x={x + 480} y={1040} s={1.35} expr="feliz" vira={0.5} pulo={26 * passo} maoE={[-60, -90]} maoD={[96, -150]} />
    <Nair id="p4n26" a={a} k={6} x={1800 + 160 * o} y={1280} s={2.3} rot={9 * o} expr="espanto" vira={-0.6} {...CRUZA} />
  </g>
</V>; };
// ---------------------------------------------------------------- P27 — e continua andando
const c27 = (a: number) => { const u = k01(a, C.p27, INI.i3), passo = abs(s_(a * 8)); return <V>
  <Estrada4 a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(0, 150, u)} ${lerp(0, -40, u)})`}>
      <Ps id="p4j27" a={a} k={2} x={960} y={1060 - 14 * passo} s={2.0} {...JESUS2} expr="sorri" vira={0.5} maoE={[-62 - 14 * s_(a * 8), -128]} maoD={[62 - 14 * s_(a * 8), -128]} />
      <Bia id="p4b27" a={a} k={3} x={650} y={1140 - 14 * abs(s_(a * 8 + 1.5))} s={2.05} expr="sorri" vira={0.55} maoE={[-62 - 20 * s_(a * 8), -128]} maoD={[62 - 20 * s_(a * 8), -128]} />
      <Ov id="p4o27" a={a} k={1} x={320} y={1050} s={1.45} expr="ri" vira={0.55} olho={[22, -8]} pulo={34 * passo} maoE={[-60, -100]} maoD={[104, -176]} />
    </g>
  </g>
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.08, 960, 540, 1100, 560), cena: c6 },
  { de: C.p8, cam: push(1.0, 1.07, 960, 540, 960, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1300, 520), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.08, 960, 540, 760, 640), cena: c10 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 1100, 700), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 1180, 520), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1180, 600), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.08, 960, 540, 960, 580), tremor: (a) => tremor(a, [P.meio], 6, 0.3), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1100, 640), cena: c18 },
  { de: C.p20, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.05, 960, 540, 1250, 600), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.03), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.06, 960, 540, 1150, 600), cena: c27 },
];
export const APOIO_4: Ap[] = [
  { t: P.conhecia - 0.2, txt: "TODOS *CONHECIAM*", ate: C.p6 - 0.05 },
  { t: P.furioso - 0.2, txt: "FICARAM *FURIOSOS*", ate: C.p9 - 0.05 },
  { t: P.viz, txt: "OS *VIZINHOS* DELE", ate: C.p12 - 0.05 },
  { t: P.mesa, txt: "A MESA *DELE*", ate: C.p14 - 0.05 },
  { t: P.meio - 0.1, txt: "PELO *MEIO*", ate: C.p18 - 0.05 },
  { t: P.e2 + 0.2, txt: "SEGUIU *CURANDO*", ate: C.p20 - 0.05 },
  { t: C.p22 + 0.2, txt: "NA *FAMÍLIA*", ate: C.p23 - 0.05 },
  { t: C.p24 + 0.1, txt: "NA *IGREJA*", ate: C.p25 - 0.05 },
  { t: P.andando - 0.4, txt: "CONTINUA *ANDANDO*", ate: INI.i3 - 0.1 },
];
export const SFX_4: Sfx[] = [
  ...[0, 1, 2, 3].map((i) => ({ t: INI.i2 + 0.1 + i * 0.45, sfx: "pop", forca: 0.3 })), { t: P.todo + 0.05, sfx: "tum", forca: 0.45 }, { t: C.p3, sfx: "whoosh", forca: 0.3 },
  ...[0, 1, 2].map((i) => ({ t: C.p4 + 0.1 + i * 0.32, sfx: "caneta", forca: 0.35 })), { t: C.p6, sfx: "pagina", forca: 0.45 }, { t: P.furioso - 0.1, sfx: "tum", forca: 0.4 }, { t: C.p9, sfx: "vento_seco", forca: 0.3 },
  { t: C.p13, sfx: "pop", forca: 0.3 }, { t: P.fez - 0.15, sfx: "ding", forca: 0.35 }, { t: P.gritou + 0.1, sfx: "caneta", forca: 0.5 }, { t: P.discutiu + 0.2, sfx: "caneta", forca: 0.5 }, { t: C.p16, sfx: "pagina", forca: 0.45 },
  { t: C.p17, sfx: "luz_passa", forca: 0.4 }, { t: P.meio, sfx: "impacto_luz", forca: 0.55 }, { t: P.seguinte - 0.5, sfx: "sinos_alegria", forca: 0.35 }, { t: P.nem + 0.15, sfx: "pop", forca: 0.4 },
  { t: C.p22, sfx: "pano", forca: 0.3 }, { t: C.p23, sfx: "pano", forca: 0.3 }, { t: C.p24, sfx: "pano", forca: 0.3 }, { t: C.p25, sfx: "luz", forca: 0.3 }, { t: C.p27, sfx: "coral_brilho", forca: 0.35 },
];
