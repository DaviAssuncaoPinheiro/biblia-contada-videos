// Ep. 29 — PARTE 4, item 2 "SUA PARTE" (I2 → I2f): sofá e a pedra na porta · Lázaro · "tirem a pedra" · o povo empurra · a múmia sai pulando · as três pedras do Rafa.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Sala7 } from "../27-nao-vai-existir-no-ceu/elenco7";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, FundoRaios, J27, JESUS2, MARIA2, MARTA2, Placa, Rafa, Raios27, Sofa29, Terra29, Tumulo29 } from "./kit29";
import { Ataduras, Curriculo, Esteto, MUMIA, PortaCasa, POVO, Rocha, Tenis } from "./elenco4";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  deus: w("I2", "Deus"), parte: w("I2", "parte"), laz: w("I2b", "Lázaro"), ha: w("I2b", "há"), jes: w("I2b", "Jesus"), voz: w("I2b", "só"), so: w("I2b", "Só"), olhou: w("I2b", "olhou"), tum: w("I2b", "túmulo"), disse: w("I2b", "disse"),
  tirem: w("J1", "Tirem"), pedraJ: w("J1", "pedra"),
  esp: w("I2c", "Espera"), quem: w("I2c", "Quem"), empQ: w("I2c", "empurrar"), cons: w("I2c", "Consegue"), mas: w("I2c", "Mas"), povo: w("I2c", "povo"),
  apedra: w("I2d", "A"), eles: w("I2d", "eles"), mil: w("I2d", "milagre"), ele: w("I2d", "ele"),
  saiu: w("I2e", "saiu"), jesus: w("I2e", "Jesus"), des: w("I2e", "desamarrem"), ate: w("I2e", "Até"), sobrou: w("I2e", "sobrou"),
  entao: w("I2f", "Então"), sua: w("I2f", "sua"), emp: w("I2f", "empurra"), cv: w("I2f", "currículo"), aco: w("I2f", "A", 2), cons2: w("I2f", "consulta"), oprim: w("I2f", "O", 2), passo: w("I2f", "passo"), aparte: w("I2f", "A", 3), imp: w("I2f", "impossível"), com: w("I2f", "é"),
};
const C = {
  s2: D(M.parte - 0.06), b1: D(M.laz - 0.06), b2: D(M.ha - 0.06), b3: D(M.jes - 0.06), b4: D(M.so - 0.06), b5: D(M.tum - 0.06), j1: D(M.disse - 0.1),
  c1: D(M.esp - 0.06), c2: D(M.quem - 0.06), c3: D(M.cons - 0.06), c4: D(M.mas - 0.06), d1: D(M.apedra - 0.06), d2: D(M.ele - 0.06),
  e1: D(M.saiu - 0.08), e2: D(M.jesus - 0.06), e3: D(M.des - 0.06), e4: D(M.ate - 0.06), e5: D(M.sobrou - 0.06),
  f1: D(M.entao - 0.06), f2: D(M.sua - 0.08), f3: D(M.emp - 0.04), f4: D(M.aco - 0.04), f5: D(M.oprim - 0.04), f6: D(M.aparte - 0.06),
};
type Pt = [number, number];
/** gota de suor/cuspe */
const Gota: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M0 -18 q15 22 0 32 q-15 -10 0 -32 Z" fill="#bfdcea" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />;
const sofa = (x: number, y: number, s: number, quem: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}><Sofa29 parte="tras" /><Sofa29 parte="frente" />{quem}</g>;
const Travesseiro: React.FC = () => <path d="M-330 -214 Q-250 -268 -170 -222 Q-150 -160 -200 -146 Q-290 -128 -330 -156 Q-352 -186 -330 -214 Z" fill="#f2c063" {...J27} />;

// ---------------------------------------------------------------- I2 — Rafa deitado de mãos postas; a pedra na porta
const casa = (a: number, id: string, abreOlho: boolean, ov: React.ReactNode) => <V>
  <Sala7 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1570 890)"><PortaCasa /></g>
    <g transform="translate(1570 700)"><Rocha r={270} rot={-6} /></g>
    {sofa(600, 1000, 1.55, <><Travesseiro />
      <g transform={`translate(215 ${-212 - 3 * s_(a * 2.4)}) rotate(-90)`}><Rafa id={id} a={a} k={2} x={0} y={0} s={1.3} expr={abreOlho ? "calmo" : "olhos-fechados"} maoE={[84, -196 + 3 * s_(a * 3)]} maoD={[86, -186 + 3 * s_(a * 3)]} /></g></>)}
    {ov}
  </g>
  <Brilhos a={a} pts={[[240, 420, 26], [560, 330, 34], [860, 440, 24]]} />
</V>;
const cI2a = (a: number) => {
  const olhaP = a < M.deus + 0.55 || a > M.deus + 1.35;
  return casa(a, "p4r1", false, <Ov id="p4o1" a={a} k={1} x={1180} y={1045} s={1.75} expr={olhaP ? "surpresa" : "doce"} vira={olhaP ? 0.8 : -0.8} olho={[olhaP ? 22 : -22, -4]} incl={olhaP ? 6 : -8} maoD={olhaP ? [112, -170] : [56, -84]} maoE={[-56, -82]} />);
};
const cI2b = (a: number) => <V>
  <Sala7 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1690 890)"><PortaCasa /></g>
    <g transform="translate(1690 700)"><Rocha r={270} rot={-6} /></g>
    {sofa(820, 1230, 2.5, <><Travesseiro />
      <g transform={`translate(215 ${-212 - 3 * s_(a * 2.4)}) rotate(-90)`}><Rafa id="p4r2" a={a} k={2} x={0} y={0} s={1.3} expr={a > M.parte + 0.6 ? "calmo" : "olhos-fechados"} maoE={[84, -196]} maoD={[86, -186]} /></g></>)}
    <Ov id="p4o2" a={a} k={1} x={1470} y={1150} s={2.2} expr="firme" vira={-0.85} olho={[-22, -6]} incl={-7 + 2 * s_(a * 3)} maoE={[-118, -150 + 10 * abs(s_(a * 9))]} maoD={[60, -84]} />
  </g>
</V>;

// ---------------------------------------------------------------- I2b — Betânia: o túmulo fechado
const chora = (a: number, id: string, x: number, y: number, s: number, pre: typeof MARTA2, k: number) => <Ps id={id} a={a} k={k} x={x} y={y} s={s} {...pre} expr="chora" vira={-0.4} incl={6 + 2 * s_(a * 2 + k)} lagrima={(a * 0.8 + k * 0.4) % 1} maoE={[-14, -240]} maoD={[30, -150]} />;
const cB1 = (a: number) => <V>
  <Terra29 id="p4t1" a={a} />
  <g filter="url(#t2)">
    <g transform="translate(590 870)"><Tumulo29 s={1.05} /></g>
    {[0, 1].map((i) => <Ps key={i} id={`p4p1${i}`} a={a} k={4 + i} x={150 + i * 190} y={960 + i * 30} s={1.35} {...POVO[i]} expr="triste" vira={0.7} incl={8} maoE={[-20, -150]} maoD={[20, -150]} />)}
    {chora(a, "p4mt1", 1120, 1020, 1.7, MARTA2, 2)}
    {chora(a, "p4ma1", 1360, 1050, 1.7, MARIA2, 3)}
    <Ps id="p4j1" a={a} k={1} x={1680} y={1050} s={2} {...JESUS2} expr="triste" vira={-0.6} incl={-5} maoE={[-84, -170]} maoD={[50, -130]} />
    <Ov id="p4o3" a={a} k={1} x={640} y={1070} s={1.55} expr="triste" vira={0.2} olho={[0, -14]} maoD={[30, -150]} maoE={[-56, -84]} />
  </g>
</V>;
const PlacaDia: React.FC<{ n: number; s: number }> = ({ n, s }) => s <= 0 ? null : <g transform={`scale(${s}) rotate(${(n % 2 ? 1 : -1) * 4})`}><path d="M-12 40 L12 40 L12 190 L-12 190 Z" fill="#b9793f" {...J27} /><path d="M-92 -96 L92 -100 L96 72 L-90 76 Z" fill={["#f6d27a", "#eaa48c", "#a9d6ea", "#b9d59a"][n - 1]} {...J27} strokeWidth={8} /><text y={44} fontFamily="'Luckiest Guy'" fontSize={150} fill="#fffaf0" stroke={L} strokeWidth={12} paintOrder="stroke" textAnchor="middle">{n}</text></g>;
const cB2 = (a: number) => {
  const ts = [0, 1, 2, 3].map((i) => M.ha + 0.08 + i * 0.27), n = ts.filter((t) => a >= t).length;
  return <V>
    <Terra29 id="p4t2" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(760 850)"><Tumulo29 s={1.1} /></g>
      {ts.map((t, i) => <g key={i} transform={`translate(${330 + i * 290} ${lerp(260, 420, salta(a, t, 0.3)) + (i === 0 || i === 3 ? 70 : 0)})`}><PlacaDia n={i + 1} s={salta(a, t, 0.26)} /></g>)}
      {chora(a, "p4mt2", 1520, 1150, 1.8, MARTA2, 2)}
      <Ov id="p4o4" a={a} k={1} x={190} y={1150} s={1.9} expr={n >= 4 ? "surpresa" : "triste"} vira={0.5} olho={[14, -20]} incl={-4} maoE={[-60, -100]} maoD={[36 + n * 8, -150 - n * 14]} />
    </g>
  </V>;
};
const cB3 = (a: number) => <V>
  <Terra29 id="p4t3" a={a} />
  <g filter="url(#t2)">
    <g transform="translate(520 870)"><Tumulo29 s={1.0} /></g>
    {a > M.voz - 0.05 && [0, 1, 2, 3].map((i) => { const t = (a * 1.1 + i * 0.25) % 1; return <path key={i} transform={`translate(${1270 - 560 * t} ${520 + 130 * t}) scale(${0.6 + 1.3 * t})`} d="M0 -90 Q-60 0 0 90" fill="none" stroke="#e8a21c" strokeWidth={14} strokeLinecap="round" opacity={1 - t * 0.8} />; })}
    <Ps id="p4j3" a={a} k={1} x={1510} y={1330} s={2.9} {...JESUS2} expr={a > M.voz ? "fala" : "calmo"} boca={boca(a, "I2b")} vira={-0.6} maoE={[-112, -206]} maoD={[60, -140]} />
    <Ov id="p4o5" a={a} k={1} x={330} y={1180} s={2.0} expr="surpresa" vira={0.7} olho={[20, -18]} incl={a > M.voz ? -12 + 3 * s_(a * 9) : 0} orelha={0.3} maoE={[-70, -170]} maoD={[60, -90]} />
  </g>
</V>;
// "só que, antes, ele olhou": Jesus para a mão no ar e olha; a ovelha espia junto
const cB4 = (a: number) => {
  const vira = suave(a, M.olhou - 0.25, M.olhou + 0.2);
  return <V>
    <Terra29 id="p4t4" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(470 900)"><Tumulo29 s={0.95} /></g>
      <Ps id="p4j4" a={a} k={1} x={1350} y={1500} s={3.7} {...JESUS2} expr="calmo" vira={lerp(0, -0.95, vira)} incl={-4 * vira} maoE={[-70, -190 - 24 * (1 - vira)]} maoD={[66, -128]} />
      <Ov id="p4o6" a={a} k={1} x={760} y={1170} s={1.9} expr={vira > 0.6 ? "surpresa" : "doce"} vira={lerp(0.8, -0.8, vira)} olho={[lerp(20, -20, vira), -10]} maoE={[-70, -140 * vira - 80 * (1 - vira)]} maoD={[60, -90]} />
    </g>
  </V>;
};
const cB5 = (a: number) => <V>
  <Terra29 id="p4t5" a={a} />
  <g filter="url(#t2)">
    <g transform="translate(960 930)"><Tumulo29 s={1.45} /></g>
    <Ps id="p4j5" a={a} k={1} x={1700} y={1400} s={2.7} {...JESUS2} expr="firme" vira={-1} maoD={[50, -130]} maoE={[-60, -140]} />
    <Ov id="p4o7" a={a} k={1} x={250} y={1180} s={2.1} expr="surpresa" vira={0.8} olho={[20, -8]} incl={6 + 3 * s_(a * 4)} maoE={[-60, -90]} maoD={[108, -150]} />
  </g>
</V>;

// ---------------------------------------------------------------- J1 — TIREM A PEDRA
const cJ1 = (a: number) => {
  const ap = salta(a, M.tirem - 0.1, 0.3);
  return <V>
    <FundoRaios a={a} cx={1330} cy={560} />
    <g filter="url(#t2)">
      <g transform="translate(260 760)"><Rocha r={300} /></g>
      <Ps id="p4j6" a={a} k={1} x={1380} y={1690} s={3.8} {...JESUS2} expr={a > M.tirem - 0.05 && a < M.pedraJ + 0.5 ? "fala" : "firme"} boca={boca(a, "J1")} vira={-0.35} maoE={[lerp(-60, -132, ap), lerp(-130, -212, ap)]} maoD={[60, -126]} />
      <Ov id="p4o8" a={a} k={1} x={500} y={1200} s={1.9} expr={a > M.tirem ? "surpresa" : "doce"} vira={0.7} olho={[20, -20]} maoE={[-64, -150]} maoD={[60, -90]} />
    </g>
    <Placa x={1300} y={150} w={1040} rot={-1.5} linhas={[["*TIREM A PEDRA*", 122]]} s={salta(a, M.tirem, 0.24)} />
  </V>;
};

// ---------------------------------------------------------------- I2c — "Espera." (a ovelha freia e olha pra câmera)
const cC1 = (a: number) => {
  const q = Easing.out(Easing.cubic)(k01(a, C.c1, M.esp + 0.12)), bt = a >= M.esp + 0.1;
  return <V>
    <Terra29 id="p4t6" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(330 900)"><Tumulo29 s={0.8} /></g>
      <Ps id="p4j7" a={a} k={1} x={1690} y={1000} s={1.6} {...JESUS2} expr="sorri" vira={-0.6} maoE={[-70, -150]} />
      <g transform={`translate(${lerp(-200, 960, q)} 1330) rotate(${lerp(14, -7, q) * (1 - suave(a, M.esp + 0.12, M.esp + 0.45))})`}>
        <Ov id="p4o9" a={a} k={1} x={0} y={0} s={3.1} expr={bt ? "firme" : "surpresa"} vira={0} olho={[0, 0]} maoE={[-70, -112]} maoD={[lerp(60, 112, salta(a, M.esp, 0.25)), lerp(-90, -186, salta(a, M.esp, 0.25))]} />
      </g>
    </g>
    <Poeira a={a} de={C.c1 + 0.1} x={760} y={1020} s={2} />
    <Placa x={1400} y={200} w={720} rot={3} linhas={[["*ESPERA!*", 150]]} s={salta(a, M.esp + 0.05, 0.22)} />
  </V>;
};
// "quem levanta um morto não consegue empurrar uma pedra?": no pensamento, um dedo e a pedra voa
const pensa = (a: number, voo: number) => <g>
  <g transform="translate(610 560)" filter="url(#t2)">
    <path d="M-370 0 C-450 -80 -370 -210 -260 -180 C-240 -290 -60 -300 -10 -230 C50 -310 240 -290 260 -180 C390 -200 450 -60 370 10 C450 100 350 220 240 180 C210 280 40 290 -20 220 C-90 290 -260 260 -270 180 C-400 210 -460 80 -370 0 Z" fill="#fffdf6" {...J27} strokeWidth={8} />
    <circle cx={430} cy={130} r={42} fill="#fffdf6" {...J27} strokeWidth={7} /><circle cx={505} cy={180} r={24} fill="#fffdf6" {...J27} strokeWidth={6} />
    <path d="M-240 150 L220 150" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <g transform={`translate(${-20 + 8 * s_(a * 3)} ${lerp(56, -100, voo) + 10 * s_(a * 5) * voo}) rotate(${-14 * voo + 4 * s_(a * 4)})`}><Rocha r={96} rot={50 * voo} /></g>
    {voo > 0.2 && [-150, -60, 80].map((x) => <path key={x} d={`M${x} 130 L${x} ${110 - 40 * voo}`} stroke="#e8a21c" strokeWidth={10} strokeLinecap="round" />)}
  </g>
</g>;
const cC2 = (a: number) => {
  const voo = suave(a, M.empQ - 0.3, M.empQ + 0.4), dedo = salta(a, M.quem + 0.2, 0.3);
  return <V>
    <FundoRaios a={a} cx={1400} cy={600} />
    {pensa(a, voo)}
    <g filter="url(#t2)">
      <Ps id="p4j8" a={a} k={1} x={1470} y={1380} s={2.9} {...JESUS2} expr={voo > 0.5 ? "sorri" : "calmo"} vira={-0.45} dedoD maoD={[lerp(60, 118, dedo), lerp(-130, -262, dedo)]} maoE={[-62, -122]} />
      <Ov id="p4oa" a={a} k={1} x={330} y={1220} s={1.9} expr="surpresa" vira={0.6} olho={[16, -20]} incl={8 + 3 * s_(a * 3)} maoD={[36, -154]} maoE={[-56, -84]} />
    </g>
  </V>;
};
const cC3 = (a: number) => {
  const sai = Easing.in(Easing.quad)(k01(a, M.cons + 0.1, M.cons + 0.9));
  return <V>
    <FundoRaios a={a} cx={1180} cy={560} />
    <g filter="url(#t2)">
      <g transform={`translate(${lerp(400, 250, sai)} ${lerp(520, -340, sai)}) rotate(${220 * sai})`}><Rocha r={170} /></g>
      {[0, 1, 2].map((i) => sai > 0.05 && <path key={i} d={`M${330 + i * 80} ${lerp(720, 260, sai)} l${-10} 120`} stroke={L} strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
      <Ps id="p4j9" a={a} k={1} x={1130} y={1790} s={3.9} {...JESUS2} expr={a > M.cons + 0.15 ? "sorri" : "calmo"} vira={-0.15} incl={-5} dedoD maoD={[112, -262 - 10 * salta(a, M.cons, 0.25)]} maoE={[-62, -120]} />
      <Ov id="p4ob" a={a} k={1} x={420} y={1230} s={2.3} expr={a > M.cons + 0.2 ? "ri" : "surpresa"} vira={0.5} olho={[10, -22]} pulo={24 * s_(Math.PI * k01(a, M.cons + 0.15, M.cons + 0.55))} maoE={[-76, -186]} maoD={[84, -200]} />
    </g>
    <Placa x={1470} y={170} w={790} rot={2} linhas={[["*CONSEGUE.*", 122]]} s={salta(a, M.cons, 0.24)} />
  </V>;
};
// "mas ele mandou o povo empurrar": cospe na mão, e empurra; a ovelha empurra o último da fila
const empurrador = (a: number, id: string, i: number, x: number, y: number, s: number, forca: number, fase: number) => {
  const t = abs(s_(a * 9 + fase));
  return <Ps id={id} a={a} k={3 + i} x={x - 16 * t * forca} y={y} s={s} {...POVO[i]} expr={forca > 0.5 ? (t > 0.4 ? "olhos-fechados" : "firme") : "firme"} vira={-0.8 * forca} rot={-15 * forca - 2 * t * forca} maoE={[lerp(-14, -138, forca), lerp(-180, -196, forca)]} maoD={[lerp(16, -92, forca), lerp(-180 - 12 * t, -238, forca)]} />;
};
const cC4 = (a: number) => {
  const f = suave(a, M.povo - 0.14, M.povo + 0.12), av = suave(a, M.povo + 0.1, C.d1 + 0.3);
  return <V>
    <Terra29 id="p4t7" a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(${430 - 90 * av} 730)`}><Rocha r={300} rot={-24 * av} /></g>
      {empurrador(a, "p4e1", 0, 930 - 90 * av, 1030, 1.75, f, 0)}
      {empurrador(a, "p4e2", 2, 1190 - 90 * av, 1050, 1.75, f, 1.3)}
      <Ov id="p4oc" a={a} k={1} x={1430 - 90 * av} y={1060} s={1.7} expr={f > 0.5 ? "firme" : "doce"} vira={-0.85} olho={[-20, 0]} rot={-16 * f} maoE={[lerp(-20, -124, f), lerp(-110, -138, f)]} maoD={[lerp(20, -40, f), lerp(-110, -156, f)]} />
      <Ps id="p4ja" a={a} k={1} x={1720} y={1000} s={1.65} {...JESUS2} expr="sorri" vira={-0.7} maoE={[-108, -186]} />
    </g>
    {f < 0.5 && [0, 1].map((i) => <g key={i}>{[0, 1, 2].map((j) => { const t = (a * 3 + j * 0.33) % 1; return <Gota key={j} x={900 + i * 260 - 36 + j * 34} y={620 + 70 * t} s={0.9} rot={-25 + j * 25} />; })}</g>)}
    {f > 0.6 && [[860, 500], [1130, 520], [1410, 700]].map(([x, y], i) => { const t = (a * 2 + i * 0.3) % 1; return <Gota key={i} x={x - 90 * av + 40 * t} y={y - 50 * t} s={1.2} rot={40} />; })}
    {f > 0.6 && <Poeira a={a} de={M.povo + 0.15} x={720} y={1020} s={1.8} />}
  </V>;
};

// ---------------------------------------------------------------- I2d — tela dividida: a pedra é deles, o milagre é dele
const cD1 = (a: number) => {
  const dir = suave(a, M.mil - 0.25, M.mil + 0.1);
  return <V>
    <clipPath id="p4esq"><rect x={-200} y={-200} width={1160} height={1500} /></clipPath>
    <clipPath id="p4dir"><rect x={960} y={-200} width={1200} height={1500} /></clipPath>
    <g clipPath="url(#p4esq)">
      <Terra29 id="p4t8" a={a} />
      <g filter="url(#t2)">
        <g transform="translate(150 730)"><Rocha r={260} rot={-8 * s_(a * 2)} /></g>
        {empurrador(a, "p4e3", 0, 560, 990, 1.45, 1, 0)}
        {empurrador(a, "p4e4", 1, 750, 1020, 1.45, 1, 1.4)}
        <Ov id="p4od" a={a} k={1} x={880} y={1070} s={1.3} expr="firme" vira={-0.85} olho={[-20, 0]} rot={-14} maoE={[-118, -140]} maoD={[-40, -154]} />
      </g>
    </g>
    <g clipPath="url(#p4dir)">
      <FundoRaios a={a} cx={1440} cy={620} />
      <g opacity={0.35 + 0.65 * dir}><g transform="translate(1440 660)"><Raios27 a={a} r={620} op={0.8} /></g></g>
      <g filter="url(#t2)"><Ps id="p4jb" a={a} k={1} x={1440} y={1130} s={1.9} {...JESUS2} expr={dir > 0.5 ? "sorri" : "calmo"} vira={-0.2} maoE={[-100, lerp(-130, -250, dir)]} maoD={[100, lerp(-130, -250, dir)]} /></g>
      {dir > 0.4 && <Brilhos a={a} pts={[[1150, 560, 34], [1720, 500, 40], [1760, 760, 24], [1120, 800, 26]]} />}
    </g>
    <path d="M960 -200 L960 1300" stroke={L} strokeWidth={26} /><path d="M960 -200 L960 1300" stroke="#fffaf0" strokeWidth={12} />
    <Placa x={480} y={340} w={780} rot={-2} linhas={[["A PEDRA: *ELES*", 90]]} s={salta(a, M.apedra - 0.02, 0.24)} />
    <Placa x={1440} y={250} w={860} rot={2} linhas={[["O MILAGRE: *ELE*", 90]]} s={salta(a, M.mil - 0.02, 0.24)} />
  </V>;
};
const cD2 = (a: number) => {
  const r = suave(a, C.d2 + 0.08, C.e1 - 0.25), dx = -90 * r;
  return <V>
    <Terra29 id="p4t9" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(920 900)"><Tumulo29 s={1.15} rola={r} /></g>
      {r > 0.4 && <g transform="translate(920 660)"><Raios27 a={a} r={560 * r} op={0.55 * r} /></g>}
      {empurrador(a, "p4e5", 0, 1390 + dx, 1050, 1.6, 1, 0)}
      {empurrador(a, "p4e6", 2, 1600 + dx, 1070, 1.6, 1, 1.3)}
      <Ov id="p4oe" a={a} k={1} x={1800 + dx} y={1080} s={1.55} expr="firme" vira={-0.85} olho={[-20, 0]} rot={-15} maoE={[-122, -138]} maoD={[-40, -156]} />
    </g>
    {r > 0.3 && <Brilhos a={a} pts={[[720, 500, 36], [1140, 420, 44], [1200, 700, 26], [820, 800, 24]]} />}
  </V>;
};

// ---------------------------------------------------------------- I2e — Lázaro sai pulando
const pulaL = (a: number) => {
  const t0 = M.saiu - 0.08, u = k01(a, t0, t0 + 1.35), h = abs(s_(u * Math.PI * 3));
  return { x: lerp(620, 920, u), y: lerp(850, 1080, u) - 130 * h * (u < 1 ? 1 : 0), s: lerp(1.25, 2.05, u), sq: u < 1 && h < 0.25 ? 0.9 : 1 };
};
const cE1 = (a: number) => {
  const p = pulaL(a);
  return <V>
    <Terra29 id="p4ta" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(620 890)"><Tumulo29 s={1.1} rola={1} /></g>
      <g transform="translate(620 660)"><Raios27 a={a} r={620} op={0.45} /></g>
      <Ps id="p4mt3" a={a} k={2} x={1300} y={1040} s={1.65} {...MARTA2} expr="espanto" vira={-0.8} rot={6 * pulso(a, [M.saiu], 3)} maoE={[-30, -250]} maoD={[34, -250]} />
      <Ps id="p4ma3" a={a} k={3} x={1490} y={1070} s={1.65} {...MARIA2} expr="espanto" vira={-0.8} maoE={[-84, -210]} maoD={[60, -200]} />
      <Ps id="p4jc" a={a} k={1} x={1750} y={1060} s={1.9} {...JESUS2} expr="sorri" vira={-0.7} maoE={[-90, -170]} />
      <Ov id="p4of" a={a} k={1} x={220} y={1090} s={1.8} expr="surpresa" vira={0.7} olho={[20, -6]} pulo={40 * s_(Math.PI * k01(a, M.saiu, M.saiu + 0.45))} maoE={[-84, -188]} maoD={[92, -190]} orelha={0.3} />
      <Ps id="p4lz1" a={a} k={5} x={p.x} y={p.y} s={p.s} ss={[1, p.sq]} rot={7 * s_(a * 11)} {...MUMIA} expr="sorri" maoE={[-44, -140]} maoD={[44, -140]} frente={<Ataduras a={a} />} />
    </g>
    <Impacto a={a} de={M.saiu} x={720} y={640} r={380} n={14} />
    <Poeira a={a} de={M.saiu + 0.4} x={770} y={1010} s={2} />
  </V>;
};
const cE2 = (a: number) => <V>
  <Terra29 id="p4tb" a={a} />
  <g filter="url(#t2)">
    <g transform="translate(420 870)"><Tumulo29 s={0.9} rola={1} /></g>
    <Ps id="p4lz2" a={a} k={5} x={700} y={1130 - 46 * abs(s_(a * 8))} s={1.9} rot={6 * s_(a * 8)} {...MUMIA} expr="sorri" vira={0.5} maoE={[-44, -140]} maoD={[44, -140]} frente={<Ataduras a={a} />} />
    <Ps id="p4jd" a={a} k={1} x={1450} y={1380} s={2.95} {...JESUS2} expr={a > M.jesus + 0.3 ? "fala" : "sorri"} boca={boca(a, "I2e")} vira={-0.55} maoE={[-118, -196]} maoD={[60, -130]} />
    <Ov id="p4og" a={a} k={1} x={220} y={1170} s={2} expr="ri" vira={0.6} pulo={22 * abs(s_(a * 8 + 1))} maoE={[-72, -170]} maoD={[92, -176]} />
  </g>
</V>;
/** faixa esticada entre o corpo do Lázaro e a mão de quem puxa */
const tira = (a: number, de: Pt, ate: Pt) => { const d = `M${de[0]} ${de[1]} Q${(de[0] + ate[0]) / 2} ${(de[1] + ate[1]) / 2 + 50 * s_(a * 10 + ate[0])} ${ate[0]} ${ate[1]}`; return <g><path d={d} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d={d} fill="none" stroke="#f4ecd8" strokeWidth={24} strokeLinecap="round" /></g>; };
const cE3 = (a: number) => {
  const u = k01(a, C.e3 + 0.1, C.e4), giro = Math.cos((a - C.e3) * 13), puxa = 22 * s_(a * 9);
  return <V>
    <Terra29 id="p4tc" a={a} />
    <g filter="url(#t2)">
      <Ps id="p4lz3" a={a} k={5} x={960} y={1140} s={2.25} ss={[abs(giro) < 0.2 ? 0.2 * (giro < 0 ? -1 : 1) : giro, 1]} {...MUMIA} expr="sorri" maoE={[-90, -200]} maoD={[90, -200]} frente={<Ataduras a={a} solta={u * 0.86} />} />
      {tira(a, [900, 850], [644 - puxa, 768])}{tira(a, [1020, 790], [1286 + puxa, 778])}
      <Ps id="p4mt4" a={a} k={2} x={470 - puxa} y={1090} s={1.8} {...MARTA2} expr="sorri" vira={0.7} rot={-10} maoD={[92, -180]} maoE={[60, -150]} />
      <Ps id="p4ma4" a={a} k={3} x={1460 + puxa} y={1090} s={1.8} {...MARIA2} expr="sorri" vira={-0.7} rot={10} maoE={[-92, -176]} maoD={[-60, -146]} />
      <Ps id="p4je" a={a} k={1} x={1770} y={1020} s={1.6} {...JESUS2} expr="sorri" vira={-0.8} />
      <Ov id="p4oh" a={a} k={1} x={180} y={1120} s={1.6} expr="ri" vira={0.7} incl={8 * s_(a * 13)} maoE={[-60, -170]} maoD={[92, -186]} />
    </g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${790 - i * 26} ${560 + i * 150} q170 ${60 + 20 * s_(a * 9 + i)} 340 0`} fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" opacity={0.45} />)}
  </V>;
};
const Coracao: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-60 0 -52 -50 -22 -50 C-6 -50 0 -36 0 -30 C0 -36 6 -50 22 -50 C52 -50 60 0 0 40 Z" fill="#e2453a" {...J27} strokeWidth={5} />;
const cE4 = (a: number) => {
  const j = Easing.out(Easing.back(1.4))(k01(a, C.e4, C.e4 + 0.4)), ap = 1 + 0.02 * s_(a * 6);
  return <V>
    <FundoRaios a={a} cx={900} cy={600} />
    <g filter="url(#t2)">
      <g transform={`translate(900 0) scale(${ap} 1) translate(-900 0)`}>
        <Ps id="p4lz4" a={a} k={5} x={900} y={1270} s={2.55} {...MUMIA} cabeloTipo="curto" cabelo="#4a2f1e" expr="sorri" maoE={[-116, -186]} maoD={[116, -186]} frente={<Ataduras a={a} solta={0.93} />} />
        <Ps id="p4mt5" a={a} k={2} x={lerp(300, 610, j)} y={1290} s={2.3} {...MARTA2} expr="chora" lagrima={(a * 0.9) % 1} vira={0.6} rot={6} maoD={[118, -182]} maoE={[40, -150]} />
        <Ps id="p4ma5" a={a} k={3} x={lerp(1500, 1190, j)} y={1290} s={2.3} {...MARIA2} expr="sorri" vira={-0.6} rot={-6} maoE={[-118, -176]} maoD={[-40, -146]} />
      </g>
      <Ps id="p4jf" a={a} k={1} x={1700} y={1210} s={2} {...JESUS2} expr="sorri" vira={-0.7} maoE={[-30, -160]} maoD={[30, -160]} />
      <Ov id="p4oi" a={a} k={1} x={180} y={1200} s={1.9} expr="chora" vira={0.6} olho={[18, -10]} maoD={[36, -156]} maoE={[-56, -90]} />
    </g>
    {[0, 1, 2].map((i) => <Coracao key={i} x={[640, 1150, 900][i] + 14 * s_(a * 3 + i)} y={[380, 360, 250][i] - 60 * k01(a, C.e4, C.e5)} s={salta(a, C.e4 + 0.3 + i * 0.22) * [0.9, 0.8, 1.2][i]} />)}
  </V>;
};
// "até na hora de soltar sobrou serviço pra alguém": a ovelha enrolando as faixas num novelo
const cE5 = (a: number) => {
  const r = 50 + 80 * k01(a, C.e5, C.f1), gx = 8 * s_(a * 14), gy = 8 * Math.cos(a * 14);
  return <V>
    <Terra29 id="p4td" a={a} />
    <g filter="url(#t2)">
      <Ps id="p4mt6" a={a} k={2} x={1010} y={900} s={1.25} {...MARTA2} expr="sorri" vira={0.5} maoD={[96, -170]} />
      <Ps id="p4lz5" a={a} k={5} x={1180} y={905} s={1.3} {...MUMIA} cabeloTipo="curto" cabelo="#4a2f1e" expr="sorri" frente={<Ataduras a={a} solta={0.93} />} />
      <Ps id="p4ma6" a={a} k={3} x={1350} y={900} s={1.25} {...MARIA2} expr="sorri" vira={-0.5} maoE={[-96, -170]} />
      <Ps id="p4jg" a={a} k={1} x={1680} y={1180} s={2.2} {...JESUS2} expr={a > M.sobrou + 0.5 ? "sorri" : "calmo"} vira={-0.8} maoE={[-116, -180]} maoD={[60, -130]} />
      <Ov id="p4oj" a={a} k={1} x={480} y={1180} s={2.7} expr={a > M.sobrou + 0.55 ? "surpresa" : "firme"} vira={a > M.sobrou + 0.55 ? 0 : 0.5} olho={a > M.sobrou + 0.55 ? [0, 0] : [16, 8]} maoE={[34 + gx, -124 + gy]} maoD={[118 - gx, -130 - gy]} />
      {tira(a, [690, 850], [1200, 1060])}
      <g transform={`translate(685 ${850}) rotate(${a * 260})`}><circle r={r} fill="#f4ecd8" {...J27} strokeWidth={7} /><path d={`M${-r * 0.8} ${-r * 0.3} Q0 ${-r * 0.8} ${r * 0.8} ${-r * 0.2} M${-r * 0.9} ${r * 0.2} Q0 ${-r * 0.2} ${r * 0.85} ${r * 0.35} M${-r * 0.5} ${r * 0.75} Q0 ${r * 0.35} ${r * 0.5} ${r * 0.7}`} stroke={L} strokeWidth={5} fill="none" opacity={0.55} /></g>
      {[0, 1].map((i) => <path key={i} d={`M${1190 + i * 30} 1075 q60 -30 120 6 t110 -4`} stroke="#f4ecd8" strokeWidth={22} fill="none" strokeLinecap="round" />)}
    </g>
    {a > M.sobrou + 0.55 && <g><Gota x={650} y={430} s={2} rot={-20} /></g>}
  </V>;
};

// ---------------------------------------------------------------- I2f — a sua pedra
const ICONE = [<Curriculo key="c" />, <Esteto key="e" />, <Tenis key="t" />];
const cF1 = (a: number) => {
  const u = suave(a, M.entao + 0.1, M.entao + 0.9), de = u >= 0.999;
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      {sofa(620, 1010, 1.6, <Travesseiro />)}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1180 + i * 290} ${860 - (1 - salta(a, C.f1 + 0.5 + i * 0.16, 0.34)) * 900})`}><Rocha r={135}>{ICONE[i]}</Rocha></g>)}
      <g transform={`translate(${lerp(1000, 760, u)} ${lerp(690, 1130, u)}) rotate(${-90 * (1 - u)})`}><Rafa id="p4r3" a={a} k={2} x={0} y={0} s={2.1} expr={de ? "firme" : "espanto"} vira={0.6 * u} maoE={[-84, -170]} maoD={[de ? 96 : 84, -170]} /></g>
      <Ov id="p4ok" a={a} k={1} x={210} y={1150} s={2} expr={de ? "ri" : "surpresa"} vira={0.7} olho={[20, -8]} pulo={de ? 20 * abs(s_(a * 9)) : 0} maoE={[-76, -180]} maoD={[92, -176]} />
    </g>
    {[0, 1, 2].map((i) => <Poeira key={i} a={a} de={C.f1 + 0.76 + i * 0.16} x={1180 + i * 290} y={1000} s={1.4} />)}
  </V>;
};
// "a pedra que tá na sua mão": Rafa olha as três, arregaça as mangas
const PX = [700, 1180, 1660];
const cF2 = (a: number) => {
  const q = suave(a, M.sua - 0.05, M.sua + 0.35);
  return <V>
    <Terra29 id="p4te" a={a} />
    <g filter="url(#t2)">
      {[1, 2].map((i) => <g key={i} transform={`translate(${1000 + i * 420} 800)`}><Rocha r={160}>{ICONE[i]}</Rocha></g>)}
      <g transform={`translate(1010 ${740 + 6 * s_(a * 4)})`}><Rocha r={270}>{ICONE[0]}</Rocha></g>
      <Rafa id="p4r4" a={a} k={2} x={520} y={1270} s={2.6} expr="firme" vira={0.8} maoD={[lerp(60, 92, q), lerp(-130, -196, q)]} maoE={[lerp(-60, 30, q), lerp(-130, -160, q)]} />
      <Ov id="p4ol" a={a} k={1} x={170} y={1170} s={1.8} expr="firme" vira={0.7} olho={[20, -6]} incl={6 * s_(a * 6)} maoD={[92, -176]} maoE={[-70, -150]} />
    </g>
  </V>;
};
// uma pedra por palavra: cada uma rola pra direita quando ele empurra
const TE = [M.emp + 0.5, M.cons2, M.passo - 0.2];
const rolada = (a: number, i: number) => suave(a, i === 0 ? M.cv : TE[i], (i === 0 ? M.cv : TE[i]) + 0.6);
const pedras = (a: number, i: number, rid: string) => {
  const q = rolada(a, i), t = abs(s_(a * 10)), x = PX[i] + 120 * q;
  return <V>
    <Terra29 id={`p4tf${i}`} a={a} />
    <g filter="url(#t2)">
      {[0, 1, 2].map((j) => <g key={j} transform={`translate(${PX[j] + 120 * rolada(a, j)} 830)`}><Rocha r={175} rot={40 * rolada(a, j)}>{ICONE[j]}</Rocha></g>)}
      <Rafa id={rid} a={a} k={2} x={x - 290 - 12 * t} y={1110} s={1.85} expr={t > 0.5 && q < 0.95 ? "olhos-fechados" : "firme"} vira={0.8} rot={14} maoD={[116, -212]} maoE={[84, -176]} />
      <Ov id={`${rid}o`} a={a} k={1} x={x - 525 - 10 * t} y={1140} s={1.35} expr={q > 0.9 ? "ri" : "firme"} vira={0.8} olho={[20, 0]} rot={q > 0.9 ? 0 : 13} pulo={q > 0.9 ? 24 * abs(s_(a * 9)) : 0} maoD={[116, -150]} maoE={[66, -124]} />
    </g>
    {q > 0.1 && <Poeira a={a} de={(i === 0 ? M.cv : TE[i]) + 0.1} x={PX[i] + 60} y={1010} s={1.7} />}
    {q > 0.9 && <Brilhos a={a} pts={[[PX[i] + 250, 680, 36], [PX[i] + 190, 590, 24]]} />}
  </V>;
};
const clampX = (x: number, z: number) => Math.min(1920 - 960 / z, Math.max(960 / z, x));
const camP = (i: number, z = 1.3) => (a: number, de: number, ate: number) => camEntre(a, de, ate, [z, clampX(PX[i] - 150, z), 1080 - 540 / z], [z + 0.05, clampX(PX[i] - 90, z + 0.05), 1080 - 540 / (z + 0.05)]);
// "a parte impossível é com ele"
const cF6 = (a: number) => {
  const ab = salta(a, M.aparte, 0.4), p = pulso(a, [M.imp], 4);
  return <V>
    <FundoRaios a={a} cx={1420} cy={620} />
    <g transform="translate(1420 640)"><Raios27 a={a} r={900} op={0.75} /></g>
    <ellipse cx={1420} cy={660} rx={420 + 30 * p} ry={520} fill="#fffbe6" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p4jh" a={a} k={1} x={1420} y={1240} s={2.2} {...JESUS2} expr="sorri" vira={-0.2} maoE={[lerp(-60, -150, ab), lerp(-130, -222, ab)]} maoD={[lerp(60, 150, ab), lerp(-130, -222, ab)]} />
      <Rafa id="p4r8" a={a} k={2} x={520} y={1240} s={2.2} expr={a > M.com ? "sorri" : "espanto"} vira={0.8} maoE={[-20, -168]} maoD={[30, -168]} />
      <Ov id="p4om" a={a} k={1} x={830} y={1140} s={1.6} expr={a > M.com ? "ri" : "surpresa"} vira={0.7} olho={[20, -16]} pulo={a > M.com ? 30 * abs(s_(a * 8)) : 0} maoE={[-70, -160]} maoD={[92, -186]} />
    </g>
    <Brilhos a={a} pts={[[960, 420, 36], [1860, 480, 30], [1010, 760, 22], [1830, 820, 26]]} />
    <Placa x={1390} y={170} w={940} rot={-1.5} linhas={[["O *IMPOSSÍVEL*", 128]]} s={salta(a, M.imp - 0.04, 0.28)} />
  </V>;
};

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 580), cena: cI2a },
  { de: C.s2, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: cI2b },
  { de: C.b1, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: cB1 },
  { de: C.b2, cam: push(1.0, 1.04), cena: cB2 },
  { de: C.b3, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cB3 },
  { de: C.b4, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: cB4 },
  { de: C.b5, cam: push(1.0, 1.1, 960, 540, 960, 620), cena: cB5 },
  { de: C.j1, cam: push(1.0, 1.05, 960, 540, 1160, 520), cena: cJ1 },
  { de: C.c1, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: cC1 },
  { de: C.c2, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cC2 },
  { de: C.c3, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: cC3 },
  { de: C.c4, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: cC4 },
  { de: C.d1, cam: push(1.0, 1.02), cena: cD1 },
  { de: C.d2, cam: push(1.0, 1.06, 960, 540, 920, 580), cena: cD2 },
  { de: C.e1, cam: push(1.0, 1.04, 960, 540, 940, 580), tremor: (a) => tremor(a, [M.saiu + 0.02], 12, 0.32), cena: cE1 },
  { de: C.e2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cE2 },
  { de: C.e3, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: cE3 },
  { de: C.e4, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cE4 },
  { de: C.e5, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: cE5 },
  { de: C.f1, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: cF1 },
  { de: C.f2, cam: push(1.0, 1.05, 960, 540, 860, 580), cena: cF2 },
  { de: C.f3, cam: camP(0), cena: (a) => pedras(a, 0, "p4r5") },
  { de: C.f4, cam: camP(1), cena: (a) => pedras(a, 1, "p4r6") },
  { de: C.f5, cam: camP(2), cena: (a) => pedras(a, 2, "p4r7") },
  { de: C.f6, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cF6 },
];
export const APOIO_4: Ap[] = [
  { t: M.deus - 0.05, txt: "ELE NÃO FAZ A *SUA PARTE*", ate: M.laz - 0.15 },
  { t: M.laz - 0.05, txt: "LÁZARO: *4 DIAS* MORTO", ate: M.jes - 0.1 },
  { t: M.jes - 0.05, txt: "BASTAVA A *VOZ* DELE", ate: M.so - 0.1 },
  { t: M.so - 0.05, txt: "SÓ QUE, *ANTES*...", ate: M.disse },
  { t: M.quem - 0.05, txt: "ELE NÃO MOVERIA UMA *PEDRA?*", ate: M.cons - 0.1 },
  { t: M.mas - 0.05, txt: "MANDOU *O POVO* EMPURRAR", ate: M.apedra - 0.1 },
  { t: M.saiu - 0.05, txt: "E LÁZARO *SAIU!*", ate: M.des - 0.1 },
  { t: M.des - 0.05, txt: "*DESAMARREM* ELE", ate: M.ate - 0.1 },
  { t: M.sobrou - 0.05, txt: "SOBROU SERVIÇO PRA *ALGUÉM*", ate: M.entao - 0.1 },
  { t: M.sua - 0.05, txt: "E A PEDRA NA *SUA MÃO?*", ate: M.emp - 0.05 },
  { t: M.cv - 0.05, txt: "O *CURRÍCULO*", ate: M.aco - 0.05 },
  { t: M.cons2 - 0.05, txt: "A *CONSULTA*", ate: M.oprim - 0.05 },
  { t: M.oprim - 0.05, txt: "O *PRIMEIRO PASSO*", ate: M.aparte - 0.05 },
  { t: M.com - 0.05, txt: "É COM *ELE*" },
];
export const SFX_4: Sfx[] = [
  { t: M.deus, sfx: "pop", forca: 0.3 }, { t: C.b1, sfx: "vento_seco", forca: 0.3 },
  ...[0, 1, 2, 3].map((i) => ({ t: M.ha + 0.08 + i * 0.27, sfx: "pop", forca: 0.4 })),
  { t: M.voz, sfx: "luz_passa", forca: 0.35 }, { t: M.tirem, sfx: "tum", forca: 0.45 }, { t: M.esp, sfx: "boing", forca: 0.45 }, { t: M.empQ, sfx: "whoosh", forca: 0.4 }, { t: M.cons, sfx: "ding", forca: 0.4 }, { t: M.povo, sfx: "poeira", forca: 0.4 }, { t: M.apedra, sfx: "pop", forca: 0.35 }, { t: M.mil, sfx: "coral_brilho", forca: 0.35 },
  { t: C.d2 + 0.1, sfx: "poeira", forca: 0.5 }, { t: C.d2 + 0.5, sfx: "luz", forca: 0.45 }, { t: M.saiu, sfx: "boing", forca: 0.6 }, { t: M.saiu + 0.45, sfx: "boing", forca: 0.4 }, { t: M.saiu + 0.9, sfx: "risadinha", forca: 0.35 }, { t: M.des, sfx: "pano", forca: 0.55 }, { t: M.des + 0.45, sfx: "whoosh", forca: 0.4 }, { t: C.e4 + 0.2, sfx: "abraco", forca: 0.5 }, { t: M.sobrou, sfx: "pano", forca: 0.35 },
  { t: C.f1 + 0.6, sfx: "baque", forca: 0.45 }, { t: M.cv, sfx: "poeira", forca: 0.45 }, { t: M.cons2, sfx: "poeira", forca: 0.45 }, { t: M.passo - 0.2, sfx: "poeira", forca: 0.45 }, { t: M.imp, sfx: "coral_brilho", forca: 0.55 },
];
