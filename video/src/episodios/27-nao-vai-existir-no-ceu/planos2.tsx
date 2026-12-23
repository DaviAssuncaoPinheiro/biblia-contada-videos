// Ep. 27 — PARTE 2, item 1 "CASAMENTO": cartão que bate · saduceus · a viúva dos sete · Mt 22:30 · Calma! · Zé e Nair · Ef 5:32 · convite · festa.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, balanco, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { PatioTemplo } from "../22-oferta-que-deus-recusa/elenco6";
import { CestaPao, Jarro7, Taca7, Uvas7 } from "../25-quem-ja-morreu/elenco7";
import { Rolo } from "../25-quem-ja-morreu/elenco4";
import { D, INI, k01, lerp, Ov, Plano, pulso, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Alianca, Balao, Cartao27, CARLA_PRE, BETO_PRE, Convite, Igrejinha, LIA_PRE, Mesa, Nair, NAIR_PRE, Placa, Raios27, Ref26, Ze, ZE_PRE } from "./kit27";
import { ALT, Bandeirinhas, Buque, Convidado, Coracao, Flor, Grinalda, IRMAO, Jardim, Lembranca, Lencinho, NOIVA, Palquinho, PlacaFlor, Rico, SADUS } from "./elenco2";

const L = MASC.linha, s_ = Math.sin;
const M = {
  um: w("I1", "Um"), cas: w("I1", "casamento"),
  uns: w("I1b", "Uns"), tent: w("I1b", "tentaram"), jes: w("I1b", "Jesus"), perg: w("I1b", "pergunta"),
  uma: w("I1b", "uma"), viuva: w("I1b", "viúva"), sete: w("I1b", "sete"), outro: w("I1b", "outro"),
  no: w("I1b", "No"), ela: w("I1b", "ela"), esposa: w("I1b", "esposa"),
  e: w("I1c", "E"), jesus: w("I1c", "Jesus"), ress: w("I1c", "ressurreição"), ning: w("I1c", "ninguém"), casa: w("I1c", "casa"), nem: w("I1c", "nem"), casamento: w("I1c", "casamento"),
  calma: w("I1d", "Calma"), ele: w("I1d", "Ele"), voce: w("I1d", "você"), amar: w("I1d", "amar"), nem2: w("I1d", "Nem"), dormiu: w("I1d", "dormiu"), vida: w("I1d", "vida"), inteira: w("I1d", "inteira"),
  paulo: w("I1e", "Paulo"), casP: w("I1e", "casamento"), figura: w("I1e", "figura"), cristo: w("I1e", "Cristo"), igreja: w("I1e", "igreja"), convite: w("I1e", "convite"), ceu: w("I1e", "céu"), festa: w("I1e", "festa"),
};
const C = {
  b1: D(M.uns - 0.06), b2: D(M.uma - 0.06), b3: D(M.no - 0.06), c1: D(M.e - 0.06), c2: D(M.ning - 0.06),
  d1: D(M.calma - 0.07), d2: D(M.ele - 0.06), d3: D(M.nem2 - 0.06), d4: D(M.dormiu - 0.06), d5: D(M.inteira - 0.27),
  e1: D(M.paulo - 0.06), e2: D(w("I1e", "É", 2) - 0.06), e3: D(w("I1e", "O", 3) - 0.05),
};
const Sol: React.FC<{ a: number; x: number; y: number; r?: number; op?: number; cor?: string }> = ({ a, x, y, r = 1500, op = 0.4, cor = "#fff6c8" }) => <g opacity={op}>{Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2 + a * 0.07; return <path key={i} d={`M${x} ${y} L${x + r * Math.cos(g - 0.09)} ${y + r * Math.sin(g - 0.09)} L${x + r * Math.cos(g + 0.09)} ${y + r * Math.sin(g + 0.09)} Z`} fill={cor} />; })}</g>;

// ---------------------------------------------------------------- I1 — o cartão gigante bate, as alianças saltam, o buquê cai da pata
const BATE = M.um + 0.12;
const cI1 = (a: number) => {
  const cai = Easing.in(Easing.quad)(k01(a, INI.i1, BATE)), y = lerp(-500, 612, cai), [sx, sy] = amassa(a, [BATE], 0.14, 0.4);
  const sal = M.cas - 0.08, voo = Easing.out(Easing.quad)(k01(a, sal, sal + 0.55));
  const bq = Easing.in(Easing.quad)(k01(a, BATE + 0.05, BATE + 0.6)), [bx, by] = [lerp(720, 830, bq), lerp(640, 900, bq)];
  return <V>
    <Jardim a={a} id="p2j1" />
    <Bandeirinhas y={-10} a={a} />
    <Sol a={a} x={1240} y={600} r={1100} op={0.45} />
    <g filter="url(#t2)">
      <g transform="translate(1240 1010)"><ellipse rx={420 * (0.4 + 0.6 * cai)} ry={46} fill={L} opacity={0.16} /></g>
      <g transform={`translate(1240 ${y + 390}) scale(${sx} ${sy}) translate(0 -390)`}><Cartao27 n={0} s={1.9} rot={lerp(-16, -3, cai) + balanco(a, [BATE], 3)} /></g>
      {[-1, 1].map((l) => voo > 0 && <g key={l} transform={`translate(${1240 + l * 450 * voo} ${lerp(650, 440 + l * 50, voo) - 160 * s_(Math.PI * voo) + 14 * s_(a * 5 + l)})`}><Alianca s={1.55 * salta(a, sal, 0.2)} gira={Math.cos((a - sal) * 7 + (l > 0 ? 0 : 0.6))} rot={l * 18} brilho={0.7} /></g>)}
      <Ov id="p2i1" a={a} k={1} x={480} y={1060} s={2.45} expr="surpresa" reacao={a > BATE} vira={0.45} olho={[14, a > sal ? -10 : 4]} orelha={0.25} pulo={60 * s_(Math.PI * k01(a, BATE, BATE + 0.35))} maoD={[108, a > BATE ? -180 : -130]} maoE={[-96, a > BATE ? -170 : -80]} />
      <g transform={`translate(${bx} ${by})`}><Buque s={2.1} rot={20 + 190 * bq} /></g>
    </g>
    <Poeira a={a} de={BATE} x={1240} y={990} s={3} />
    <Impacto a={a} de={BATE} x={1240} y={1000} r={430} n={10} />
  </V>;
};

// ---------------------------------------------------------------- I1b1 — os saduceus cochicham; Jesus tranquilo
const cB1 = (a: number) => {
  const emp = M.tent + 0.05, p = salta(a, emp, 0.25, 2.4), cochicho = s_(a * 9);
  const vem = suave(a, C.b1, C.b1 + 0.5);
  return <V>
    <PatioTemplo a={a} gente={false} />
    <Sol a={a} x={1630} y={500} r={800} op={0.35} />
    <g filter="url(#t2)">
      <Ps id="p2s1" a={a} k={2} x={lerp(380, 470, vem) + 12 * p} y={1120} s={2.15} {...SADUS[0]} expr="firme" vira={0.6} rot={4 + 4 * p} incl={9 + 2 * cochicho} maoD={[96, -250]} maoE={[-70, -132]} frente={<Rico esperto />} />
      <Ps id="p2s2" a={a} k={3} x={lerp(690, 760, vem) + 80 * p} y={1100} s={2.15} {...SADUS[1]} expr={a > emp && a < emp + 0.5 ? "espanto" : "firme"} vira={a < M.jes ? -0.6 : 0.6} rot={11 * p - 6 * suave(a, emp + 0.3, emp + 0.8)} incl={-6} maoD={[lerp(60, 116, suave(a, M.jes, M.perg)), lerp(-140, -240, suave(a, M.jes, M.perg))]} dedoD={a > M.jes} maoE={[-86, -170]} frente={<Rico esperto={a < emp || a > emp + 0.5} />} />
      <Ps id="p2s3" a={a} k={4} x={lerp(980, 1070, vem) + 90 * p} y={1130} s={2.1} {...SADUS[2]} expr="firme" vira={0.55} rot={7 * p} maoD={[60, -176]} maoE={[-48, -178]} frente={<Rico esperto />} />
      <Ps id="p2jes1" a={a} k={1} x={1610} y={1130} s={2.4} {...JESUS2} expr="sorri" vira={-0.45} maoD={[58, -150]} maoE={[-58, -150]} />
      <Ov id="p2esp" a={a} k={1} x={170} y={1110} s={1.75} expr="firme" vira={0.7} olho={[16, 0]} incl={10 + 2 * s_(a * 2)} maoD={[84, -196]} maoE={[-56, -80]} />
    </g>
    <g opacity={0.9}>{a > M.uns + 0.1 && a < M.jes && [0, 1, 2].map((i) => <path key={i} d={`M${615 + i * 24} ${350 - i * 14} q16 26 0 52`} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" opacity={s_(a * 14 - i) > 0 ? 1 : 0.25} />)}</g>
  </V>;
};

// ---------------------------------------------------------------- I1b2 — teatro de recorte: a noiva e os sete irmãos, um depois do outro
const T7 = Array.from({ length: 7 }, (_, i) => M.viuva + 0.06 + i * 0.3);
const cB2 = (a: number) => {
  const n = T7.filter((t) => a >= t).length, ult = n ? T7[n - 1] : -9, susto = k01(n, 1, 7);
  const [bsx, bsy] = amassa(a, T7, 0.06, 0.25);
  return <V>
    <Palquinho a={a} id="p2pa" />
    <g filter="url(#t2)">
      {Array.from({ length: 7 }, (_, i) => {
        const x = 770 + i * 160, t = T7[i], passo = suave(a, t - 0.3, t - 0.05), s = ALT(i, 1.58);
        const giro = k01(a, t - 0.02, t + 0.14), virou = giro >= 0.5, sx = Math.abs(Math.cos(giro * Math.PI));
        const ent = salta(a, C.b2 + 0.03 + i * 0.07, 0.25, 1.8);
        return <g key={i} transform={`translate(${x} ${virou ? 915 : 915 + 70 * passo - 36 * s_(Math.PI * passo)}) scale(${sx * ent} ${ent})`}>
          {virou ? <PlacaFlor s={s * 1.02} cor={["#f29aa0", "#fffaf0", "#f6b8a8", "#f6c453"][i % 4]} />
            : <Ps id={`p2ir${i}`} a={a} k={i} x={0} y={0} s={s} {...IRMAO(i)} expr={passo > 0.5 ? "espanto" : "sorri"} vira={-0.3} />}
        </g>;
      })}
      <Ps id="p2noi2" a={a} k={2} x={540} y={1010} s={1.95} ss={[bsx, bsy]} {...NOIVA} expr={n === 0 ? "sorri" : n > 4 ? "chora" : "espanto"} vira={0.4} maoD={[lerp(66, 30, susto), lerp(-150, -250, susto)]} maoE={[lerp(-40, -40, susto), lerp(-150, -240, susto)]} frente={<g><Grinalda /></g>} />
      <Ov id="p2conta" a={a} k={1} x={270} y={1100} s={1.85} expr={n === 0 ? "feliz" : n < 4 ? "surpresa" : "medo"} orelha={susto} vira={0.5} olho={[14, -3]} pulo={14 * pulso(a, T7, 9)}
        maoD={[n % 2 ? 118 : 96, n ? -190 + (n % 2) * -20 : -90]} maoE={[n > 3 ? -52 : -70, n > 3 ? -160 : -80]} reacao={a > ult && a < ult + 0.15 && n > 3} />
    </g>
    {n > 0 && <g transform={`translate(1440 265) scale(${1 + 0.22 * pulso(a, T7, 12)})`}>
      <circle r={132} fill="#fffaf0" stroke={L} strokeWidth={9} filter="url(#tinta)" />
      <text y={66} fontFamily={FONTE.titulo} fontSize={200} fill="#c8392b" textAnchor="middle">{n}</text>
    </g>}
    <Brilhos a={a} pts={[[1180, 210, 24], [1690, 330, 28], [380, 340, 22]]} />
  </V>;
};

// ---------------------------------------------------------------- I1b3 — "No céu, ela é esposa de quem?": sete puxando o véu, "EU!"
const XV = [150, 370, 590, 1300, 1465, 1620, 1765];
const cB3 = (a: number) => {
  const puxa = (i: number) => (i < 3 ? -1 : 1) * 14 * Math.max(0, s_(a * 6 + i * 1.7));
  const balao = salta(a, M.esposa - 0.16, 0.26, 2), eu = a < M.esposa - 0.16;
  const vEsq = puxa(0), vDir = puxa(4);
  return <V>
    <Palquinho a={a} id="p2pb" />
    <g filter="url(#t2)">
      {XV.map((x, i) => { const sobe = salta(a, M.no + 0.05 + i * 0.07, 0.22, 2.2), lado = i < 3 ? 1 : -1, s = ALT(i, 1.55);
        return <Ps key={i} id={`p2iv${i}`} a={a} k={i} x={x + puxa(i)} y={1000 - 22 * Math.max(0, s_(a * 9 + i * 2))} s={s} rot={-lado * 5} {...IRMAO(i)} expr="clama" boca={0.5 + 0.5 * s_(a * 13 + i)} vira={0.4 * lado}
          maoD={lado > 0 ? [96, -196] : [lerp(66, 96, sobe), lerp(-130, -330, sobe)]} maoE={lado > 0 ? [lerp(-66, -96, sobe), lerp(-130, -330, sobe)] : [-96, -196]} />; })}
      {/* o véu esticado dos dois lados */}
      <path d={`M916 540 C760 560 620 660 ${XV[0] + 140 + vEsq} 668 L${XV[0] + 160 + vEsq} 708 C600 700 800 670 900 660 Z M1004 540 C1160 560 1290 660 ${XV[6] - 140 + vDir} 668 L${XV[6] - 160 + vDir} 708 C1320 700 1120 670 1020 660 Z`} fill="#fffdf6" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <Ps id="p2noi3" a={a} k={2} x={960} y={1180} s={2.15} {...NOIVA} expr="espanto" vira={0.75 * s_(a * 4.2)} incl={5 * s_(a * 4.2)} maoD={[92, -184]} maoE={[-92, -184]} frente={<Grinalda />} />
      <Ov id="p2duv" a={a} k={1} x={720} y={1130} s={1.6} expr="surpresa" vira={0.3 * s_(a * 4.2)} incl={9 * s_(a * 3)} olho={[10 * s_(a * 4.2), -6]} maoD={[126, -140]} maoE={[-126, -140]} />
    </g>
    {eu && [[370, 250], [1500, 250], [1760, 330]].map(([x, y], i) => i === 0 ? null : <Balao key={i} x={x} y={y} w={230} h={130} txt={["*EU!*"]} tam={84} ponta={[x - 40, y + 130]} s={salta(a, M.no + 0.1 + i * 0.16, 0.2, 2)} rot={(i - 1) * 4} />)}
    {eu && <Balao x={1020} y={175} w={230} h={130} txt={["*EU!*"]} tam={84} ponta={[1070, 290]} s={salta(a, M.no + 0.08, 0.2, 2)} rot={-5} />}
    <Balao x={960} y={225} w={780} h={180} txt={["É *DE QUEM?*"]} tam={112} ponta={[960, 385]} s={balao} rot={-2 + balanco(a, [M.esposa], 3)} />
  </V>;
};

// ---------------------------------------------------------------- I1c1 — "E Jesus:": close sereno, dedo levantado, Mt 22:30
const cC1 = (a: number) => {
  const ergue = salta(a, M.jesus - 0.02, 0.35, 1.3);
  return <V>
    <PatioTemplo a={a} gente={false} />
    <Sol a={a} x={1420} y={520} r={1300} op={0.55} />
    <ellipse cx={1420} cy={520} rx={520} ry={520} fill="#fff6c8" opacity={0.7} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p2jc" a={a} k={1} x={1420} y={1650} s={3.8} {...JESUS2} expr={a < M.ress ? "sorri" : "fala"} boca={0.5 + 0.5 * s_(a * 12)} vira={-0.35} incl={-3 + 2 * s_(a * 1.6)} maoD={[lerp(70, 100, ergue), lerp(-150, -268, ergue)]} dedoD={false} maoE={[-52, -158]}
        frente={ergue > 0.5 ? <g transform="translate(106 -276)"><path d="M0 0 L2 -36" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M0 0 L2 -36" stroke={PELE.media} strokeWidth={10} strokeLinecap="round" /></g> : undefined} />
      <Ov id="p2ouve" a={a} k={1} x={470} y={1200} s={2.7} expr={a < M.ress ? "feliz" : "surpresa"} vira={0.6} olho={[15, -8]} incl={-7 + 2 * s_(a * 2)} maoD={[30, -100]} maoE={[-20, -100]} />
    </g>
    <Ref26 x={1225} y={150} txt="MATEUS 22:30" s={1.2 * salta(a, M.jesus + 0.35, 0.3)} rot={2} />
    <Brilhos a={a} pts={[[830, 420, 26], [960, 660, 20], [1800, 250, 30], [700, 280, 18]]} />
  </V>;
};
// ---------------------------------------------------------------- I1c2 — "ninguém casa": queixo cai, o rolo despenca, as alianças viram luz
const Poeirinha: React.FC<{ a: number; de: number; x: number; y: number }> = ({ a, de, x, y }) => a < de ? null : <g>{Array.from({ length: 22 }, (_, i) => { const k = k01(a, de + (i % 5) * 0.06, de + 1.4 + (i % 5) * 0.12), g = i * 2.4, r = 40 + 220 * k * (0.4 + ((i * 7) % 10) / 14); return <path key={i} transform={`translate(${x + r * Math.cos(g)} ${y + r * Math.sin(g) * 0.6 - 120 * k}) scale(${(1 - k) * (0.7 + (i % 3) * 0.3)})`} d="M0 -28 Q4 -4 28 0 Q4 4 0 28 Q-4 4 -28 0 Q-4 -4 0 -28 Z" fill="#ffd95a" stroke="#c99538" strokeWidth={4} />; })}</g>;
const cC2 = (a: number) => {
  const q = salta(a, M.casa - 0.05, 0.3, 2), diss = suave(a, M.casa + 0.25, M.nem + 0.5), rolo = Easing.in(Easing.quad)(k01(a, M.casa + 0.1, M.casa + 0.55)), pega = suave(a, M.casa + 0.3, M.casamento);
  return <V>
    <PatioTemplo a={a} gente={false} />
    <Sol a={a} x={980} y={260} r={900} op={0.5 * diss} />
    <g filter="url(#t2)">
      <Ps id="p2q1" a={a} k={2} x={400} y={1210} s={2.45} {...SADUS[0]} expr="espanto" vira={0.3} olho={[0, 0]} rot={-6 * q} incl={-6 * q} maoD={[96, -188]} maoE={[-100, -176]} frente={<Rico queixo={q} />} />
      <Ps id="p2q2" a={a} k={3} x={780} y={1180} s={2.45} {...SADUS[1]} expr="espanto" vira={0.45} rot={3 * q} maoD={[88, lerp(-200, -140, rolo)]} maoE={[-88, lerp(-200, -140, rolo)]} frente={<Rico queixo={q} />} />
      <g transform={`translate(${lerp(780, 590, rolo)} ${lerp(730, 850, rolo)}) rotate(${-65 * rolo})`}><Rolo k={0.3 + 0.7 * rolo} w={170} h={170} /></g>
      <Ps id="p2q3" a={a} k={4} x={1140} y={1230} s={2.4} {...SADUS[2]} expr="espanto" vira={0.5} rot={5 * q} maoD={[40, -236]} maoE={[-96, -140]} frente={<Rico queixo={q * 0.8} />} />
      <Ps id="p2jq" a={a} k={1} x={1650} y={1190} s={2.55} {...JESUS2} expr="sorri" vira={-0.5} maoD={[74, -200]} maoE={[-96, -204]} />
      <Ov id="p2pega" a={a} k={1} x={160} y={1120} s={1.6} expr={diss > 0.2 ? "ri" : "surpresa"} vira={0.5} olho={[14, -10]} pulo={30 * s_(Math.PI * pega)} maoD={[lerp(80, 126, pega), lerp(-90, -214, pega)]} maoE={[-70, -90]} />
    </g>
    {[[1040, 190], [1320, 270]].map(([x, y], i) => <g key={i}>
      <g transform={`translate(${x} ${y + 10 * s_(a * 3 + i * 2)})`} opacity={1 - diss}><Alianca s={1.15 + 0.5 * diss} rot={i ? 16 : -16} gira={0.8 + 0.2 * s_(a * 3 + i)} brilho={0.6 + diss * 0.4} /></g>
      <Poeirinha a={a} de={M.casa + 0.3 + i * 0.12} x={x} y={y} />
    </g>)}
    <Brilhos a={a} pts={[[900, 130, 22], [1520, 180, 26], [1180, 330, 18]]} />
  </V>;
};

// ---------------------------------------------------------------- I1d1 — "Calma!": a ovelha entra na frente
const cD1 = (a: number) => {
  const g = M.calma + 0.04, ent = salta(a, C.d1, 0.24, 1.6), [sx, sy] = amassa(a, [g + 0.14], 0.08, 0.35), abre = salta(a, C.d1 + 0.08, 0.22, 2.2);
  return <V>
    <Jardim a={a} id="p2j7" />
    <Bandeirinhas y={-20} a={a} fase={2} />
    <Sol a={a} x={760} y={640} r={1300} op={0.6} />
    <g filter="url(#t2)">
      <Ov id="p2calma" a={a} k={1} x={lerp(100, 760, ent)} y={1215} s={3.35} ss={[sx, sy]} rot={-8 * (1 - ent)} expr="surpresa" olho={[0, 0]} maoE={[lerp(-70, -160, abre), lerp(-70, -170, abre)]} maoD={[lerp(70, 160, abre), lerp(-70, -170, abre)]} boca={1} />
    </g>
    <Poeira a={a} de={C.d1 + 0.18} x={760} y={1060} s={2.6} />
    <Placa x={1470} y={340} w={680} rot={2 + balanco(a, [g], 4)} linhas={[["*CALMA!*", 185]]} s={salta(a, g - 0.04, 0.24, 2)} />
  </V>;
};
// ---------------------------------------------------------------- I1d2 — ela ia largando a mão; ele puxa de volta
const Mao2: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-46 -6 Q-30 -40 6 -30 Q44 -36 48 -2 Q50 30 10 32 Q-40 36 -46 -6 Z" fill="#f8d3b4" stroke={L} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-18 -18 Q4 -8 2 14 M-2 -28 Q22 -18 24 8 M16 -28 Q38 -16 40 4" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" />
</g>;
const cD2 = (a: number) => {
  const solta = suave(a, C.d2 + 0.15, M.voce - 0.05), puxa = salta(a, M.voce + 0.1, 0.35, 1.8), volta = suave(a, M.voce + 0.1, M.voce + 0.45);
  const gap = 190 * solta * (1 - volta), yz = 1250, s = 2.55, xz = 720, xn = 1270 + 90 * solta * (1 - puxa) - 40 * puxa, meio = 990 - 30 * puxa;
  const hz = meio - gap / 2 - 6, hn = meio + gap / 2 + 6, hy = 850;
  const junto = a > M.voce + 0.45;
  return <V>
    <Jardim a={a} id="p2j8" />
    <Sol a={a} x={990} y={500} r={1100} op={0.3 + 0.3 * volta} />
    <g filter="url(#t2)">
      <Ze id="p2ze" a={a} k={2} x={xz} y={yz} s={s} expr={junto ? "sorri" : solta > 0.5 ? "triste" : "calmo"} vira={0.55} incl={junto ? 6 : 2} rot={-5 * puxa} maoD={[(hz - xz) / s, (hy - yz) / s]} maoE={[-66, -128]} />
      <Nair id="p2nair" a={a} k={3} x={xn} y={yz} s={s} expr={junto ? "sorri" : "triste"} vira={junto ? -0.55 : lerp(-0.4, 0.45, solta)} rot={-6 * puxa * (1 - suave(a, M.amar, M.amar + 0.4))} incl={junto ? -7 : 5 * solta} maoE={[(hn - xn) / s, (hy - yz) / s]} maoD={[66, -128]} />
      {junto && <Mao2 x={meio} y={hy} s={1.25} />}
      <Ov id="p2torce" a={a} k={1} x={260} y={1130} s={1.9} expr={junto ? "ri" : solta > 0.4 ? "medo" : "feliz"} vira={0.55} olho={[14, -4]} orelha={junto ? 0 : solta} pulo={50 * s_(Math.PI * k01(a, M.amar, M.amar + 0.4))} maoD={[junto ? 56 : 108, junto ? -160 : -150]} maoE={[junto ? -56 : -30, junto ? -160 : -100]} />
    </g>
    {[0, 1, 2, 3].map((i) => { const t = M.amar + i * 0.18, k = k01(a, t, t + 1.3); return <Coracao key={i} x={meio + [-60, 70, -10, 30][i] + 26 * s_(a * 3 + i)} y={720 - 470 * k} s={salta(a, t, 0.25) * (1.5 - 0.2 * (i % 2)) * (1 - 0.4 * k)} />; })}
  </V>;
};
// ---------------------------------------------------------------- I1d3 — "nem que vai esquecer": close dos dois de mãos dadas
const cD3 = (a: number) => {
  const chega = suave(a, C.d3, M.dormiu - 0.1), ap = salta(a, M.nem2 + 0.25, 0.3, 2.4);
  const yz = 1430, s = 3.25, xz = 690 + 30 * chega, xn = 1260 - 30 * chega, hy = 885, meio = 975;
  return <V>
    <Jardim a={a} id="p2j9" arco />
    <ellipse cx={975} cy={560} rx={720} ry={520} fill="#fff3c4" opacity={0.6} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ze id="p2ze3" a={a} k={2} x={xz} y={yz} s={s} rot={3 * chega} expr="sorri" vira={0.6} incl={7 * chega} maoD={[(meio - 10 - xz) / s, (hy - yz) / s]} maoE={[-66, -128]} />
      <Nair id="p2nair3" a={a} k={3} x={xn} y={yz} s={s} rot={-3 * chega} expr={chega > 0.55 ? "sorri" : "calmo"} vira={-0.6} incl={-7 * chega} maoE={[(meio + 10 - xn) / s, (hy - yz) / s]} maoD={[66, -128]} />
      <Mao2 x={meio} y={hy - 8 * ap} s={1.6 + 0.2 * s_(Math.PI * k01(a, M.nem2 + 0.25, M.nem2 + 0.7))} />
      <g transform={`translate(${meio + 16} ${hy - 26})`}><Alianca s={0.42} brilho={0.5 + 0.4 * s_(a * 6)} rot={14} /></g>
      <Ov id="p2esp3" a={a} k={1} x={225} y={1140} s={1.75} expr="doce" vira={0.6} incl={10 + 3 * s_(a * 2.4)} maoD={[28, -138]} maoE={[-28, -138]} />
    </g>
    {[0, 1, 2, 3, 4].map((i) => { const k = ((a * 0.34 + i * 0.21) % 1); return <Coracao key={i} x={[320, 1620, 1760, 460, 975][i] + 30 * s_(a * 2 + i)} y={760 - 620 * k} s={(0.8 + 0.25 * (i % 2)) * s_(Math.PI * k)} />; })}
  </V>;
};
// ---------------------------------------------------------------- I1d4 — "dormiu do seu lado a vida inteira": três porta-retratos
const cD4 = (a: number) => {
  const ts = [C.d4 + 0.03, M.dormiu + 0.36, M.dormiu + 0.72];
  return <V>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#f3d9a8" />
    {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${-60 + i * 118} -100 L${-60 + i * 118} 830`} stroke="#eccb8f" strokeWidth={48} />)}
    <Sol a={a} x={960} y={-60} r={1700} op={0.4} />
    <g filter="url(#t2)">
      <path d="M-100 800 L2020 800 L2020 850 L-100 850 Z" fill="#a86b3c" stroke={L} strokeWidth={6} />
      <path d="M-100 850 L2020 850 L2020 1200 L-100 1200 Z" fill="#c98a4e" stroke={L} strokeWidth={6} />
      {([0, 1, 2] as const).map((n) => { const k = salta(a, ts[n], 0.28, 2); return k > 0 && <g key={n} transform={`translate(${450 + n * 545} ${525 - 8 * s_(a * 2 + n)})`}><Lembranca n={n} id={`p2lb${n}`} s={k * (1 + 0.04 * pulso(a, [ts[n]], 5))} rot={[-4, 2, -2][n]} /></g>; })}
      <Ov id="p2lbo" a={a} k={1} x={185} y={1130} s={1.6} expr={a > ts[2] ? "chora" : "doce"} lagrima={suave(a, ts[2], ts[2] + 0.4) * 0.6} vira={0.6} olho={[14, -10]} maoD={[a > ts[2] ? 46 : 104, a > ts[2] ? -158 : -176]} objD={<g transform="scale(1.1)"><Lencinho /></g>} maoE={[-40, -90]} />
      {[722, 1268, 1830].map((x, i) => <g key={x} transform={`translate(${x} 802)`}><path d="M-30 -52 L30 -52 L22 0 L-22 0 Z" fill="#8fc0a9" stroke={L} strokeWidth={5} /><Flor y={-72} s={1.1} cor={["#f29aa0", "#fffaf0", "#f6c453"][i]} /></g>)}
    </g>
    {ts.map((t, i) => <Brilhos key={i} a={a} pts={[[230 + i * 545, 300, 30 * pulso(a, [t], 3)], [680 + i * 545, 740, 24 * pulso(a, [t], 3)]]} />)}
  </V>;
};
// ---------------------------------------------------------------- I1d5 — o abraço; a ovelha enxuga os olhos
const cD5 = (a: number) => {
  const ab = salta(a, C.d5 + 0.04, 0.45, 1.3), ap = 1 + 0.02 * s_(a * 4), enx = s_(a * 9);
  return <V>
    <Jardim a={a} id="p2j11" arco />
    <ellipse cx={1180} cy={560} rx={640} ry={560} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
    <Sol a={a} x={1180} y={480} r={1200} op={0.35} />
    <g filter="url(#t2)">
      <Nair id="p2nab" a={a} k={3} x={lerp(1660, 1475, ab)} y={1310} s={2.85} ss={[ap, 1]} rot={-7 * ab} expr="olhos-fechados" vira={-0.55} incl={-9 * ab} maoE={[-126, -186]} maoD={[58, -156]} />
      <Ze id="p2zab" a={a} k={2} x={lerp(800, 985, ab)} y={1310} s={2.9} ss={[ap, 1]} rot={6 * ab} expr="sorri" vira={0.5} incl={9 * ab} maoD={[lerp(70, 176, ab), lerp(-130, -186, ab)]} maoE={[-54, -148]} />
      <Ov id="p2choro" a={a} k={1} x={370} y={1150} s={2.45} expr="chora" lagrima={0.5 + 0.4 * s_(a * 2)} vira={0.4} olho={[10, 0]} incl={-4 + 2 * enx} maoD={[40 + 6 * enx, -174]} objD={<g transform="rotate(8)"><Lencinho /></g>} maoE={[-54, -88]} />
    </g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const t = C.d5 + 0.1 + i * 0.12, k = k01(a, t, t + 1.4); return <Coracao key={i} x={[830, 1620, 720, 1740, 1210, 1500][i] + 20 * s_(a * 3 + i)} y={560 - 380 * k - (i % 3) * 60} s={salta(a, t, 0.25) * (1.3 - 0.25 * (i % 3))} />; })}
  </V>;
};

// ---------------------------------------------------------------- I1e1 — a aliança da Nair brilha e vira janela: Cristo com a igreja
const POVO: [number, number, number, object][] = [[-250, 250, 1.0, ZE_PRE], [-135, 270, 1.05, NAIR_PRE], [-20, 245, 1.0, BETO_PRE], [-190, 340, 1.12, LIA_PRE], [-60, 355, 1.15, CARLA_PRE]];
const cE1 = (a: number) => {
  const sai = suave(a, M.figura - 0.25, M.figura + 0.3), mx = 690, my = 640;
  const x = lerp(mx, 1290, sai), y = lerp(my, 575, sai) - 120 * s_(Math.PI * sai), R = lerp(62, 370, sai);
  const brilha = salta(a, M.casP - 0.1, 0.35);
  return <V>
    <Jardim a={a} id="p2j12" />
    <Bandeirinhas y={-40} a={a} fase={1} />
    <g filter="url(#t2)">
      <Nair id="p2n12" a={a} k={3} x={380} y={1280} s={2.6} expr="sorri" vira={0.45} incl={5} maoD={[(mx - 380) / 2.6 - 6, (my + 62 - 1280) / 2.6]} maoE={[-40, -150]} />
    </g>
    <g transform={`translate(${x} ${y})`}>
      <g opacity={brilha}><Raios27 a={a} r={lerp(200, 640, sai)} op={0.6} /></g>
      <circle r={R * 1.3} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
      {sai > 0.02 && <g>
        <clipPath id="p2jan"><circle r={R} /></clipPath>
        <g clipPath="url(#p2jan)"><g transform={`scale(${R / 370})`}>
          <rect x={-400} y={-400} width={800} height={800} fill="#cfe6ef" />
          <circle cx={130} cy={-60} r={250} fill="#fff6c8" opacity={0.9} />
          <path d="M-400 190 Q0 110 400 190 L400 400 L-400 400 Z" fill="#a9c77f" stroke={L} strokeWidth={5} />
          <g filter="url(#t2)">
            <g transform="translate(-135 190) scale(0.34)"><Igrejinha /></g>
            {POVO.map(([px, py, ps, pre], i) => <Ps key={i} id={`p2pv${i}`} a={a} k={i} x={px} y={py + 6 * Math.abs(s_(a * 4 + i))} s={ps} {...pre} expr="sorri" vira={0.5} />)}
            <Ps id="p2jan_j" a={a} k={1} x={165} y={370} s={1.62} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-112, -216]} maoD={[84, -190]} />
          </g>
        </g></g>
      </g>}
      {sai < 0.02 ? <Alianca s={(1 + 0.25 * s_(a * 7)) * (0.7 + 0.5 * brilha)} rot={-10} brilho={0.8} /> : <g fill="none"><circle r={R} stroke={L} strokeWidth={lerp(26, 56, sai)} /><circle r={R} stroke="#e8ad35" strokeWidth={lerp(18, 42, sai)} /><circle r={R - 2} stroke="#fbdc7c" strokeWidth={lerp(8, 16, sai)} /><path d={`M${-R * 0.82} ${-R * 0.45} Q${-R * 0.55} ${-R * 0.85} ${-R * 0.15} ${-R * 0.96}`} stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" /></g>}
    </g>
    <g filter="url(#t2)">
      <Ov id="p2o12" a={a} k={1} x={790} y={1160} s={1.8} expr={sai > 0.5 ? "ri" : "surpresa"} vira={lerp(-0.2, 0.55, sai)} olho={[lerp(-6, 14, sai), -12]} pulo={24 * s_(Math.PI * k01(a, M.cristo, M.cristo + 0.4))} maoD={[104, -168]} maoE={[-60, -96]} />
    </g>
    <Ref26 x={1290} y={140} txt="EF 5:32" s={1.15 * salta(a, M.paulo + 0.15, 0.3)} rot={-2} />
    <Brilhos a={a} pts={[[960, 260, 30 * brilha], [1760, 320, 34 * sai], [1700, 850, 24 * sai], [880, 560, 22 * sai]]} />
  </V>;
};
// ---------------------------------------------------------------- I1e2 — "é o convite": abre na mão da ovelha
const cE2 = (a: number) => {
  const ent = salta(a, C.e2, 0.3, 1.8), abre = suave(a, M.convite + 0.2, M.convite + 0.75);
  return <V>
    <Jardim a={a} id="p2j13" />
    <Sol a={a} x={890} y={580} r={1300} op={0.65} />
    <ellipse cx={890} cy={580} rx={480} ry={480} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(890 ${590 + 8 * s_(a * 3)})`}><Convite s={1.2 * ent} rot={-4 * (1 - abre)} abre={abre} /></g>
      <Ov id="p2o13" a={a} k={1} x={1450} y={1180} s={2.7} expr={abre > 0.5 ? "ri" : "surpresa"} vira={-0.55} olho={[-15, -4]} pulo={26 * s_(Math.PI * k01(a, M.convite + 0.45, M.convite + 0.8))} maoE={[(1112 - 1450) / 2.7, (760 - 1180) / 2.7]} maoD={[96, -168]} />
    </g>
    <Brilhos a={a} pts={[[520, 300, 34], [1220, 250, 30], [430, 780, 22], [1750, 320, 26], [1130, 930, 18]]} />
  </V>;
};
// ---------------------------------------------------------------- I1e3 — "o céu é a festa": o convite abre em tela cheia sobre a mesa enorme
const GENTE: object[] = [
  { tunica: "#f0a868", cabeloTipo: "cacheado", cabelo: "#3f2718", pele: PELE.escura }, CARLA_PRE, BETO_PRE, { tunica: "#8fc0a9", mulher: true, cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#e2705a", pele: PELE.clara }, LIA_PRE,
  { tunica: "#e6c06a", cabeloTipo: "curto", cabelo: "#241713", pele: PELE.media }, { tunica: "#b79ad0", mulher: true, cabeloTipo: "cacheado", cabelo: "#241713", pele: PELE.escura }, { tunica: "#a9cfe0", cabeloTipo: "curto", cabelo: "#a35c30", barba: "curta", pele: PELE.clara },
];
const cE3 = (a: number) => {
  const abre = suave(a, C.e3 + 0.12, M.ceu + 0.55);
  return <V>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#fde6a6" />
    <ellipse cx={960} cy={380} rx={1200} ry={620} fill="#fffbe6" filter="url(#bri2)" />
    <Sol a={a} x={960} y={300} r={1700} op={0.75} cor="#ffffff" />
    <Bandeirinhas y={-30} a={a} /><Bandeirinhas y={90} a={a} fase={3} n={18} />
    <g filter="url(#t2)">
      {GENTE.slice(0, 4).map((p, i) => <Convidado key={i} id={`p2g${i}`} a={a} x={[130, 370, 620, 1330][i]} y={890} s={1.55} p={p} brinda={i % 2 === 0} vira={i < 3 ? 0.3 : -0.3} />)}
      {GENTE.slice(4).map((p, i) => <Convidado key={i} id={`p2h${i}`} a={a} x={[250, 500, 1150, 1470][i]} y={960} s={1.7} p={p} brinda={i % 2 === 1} vira={i < 2 ? 0.35 : -0.25} />)}
      <Ze id="p2zf" a={a} k={2} x={800} y={1020 + 8 * Math.abs(s_(a * 5))} s={2.05} expr="sorri" vira={0.35} incl={7} maoD={[70, -150]} maoE={[-96, -250]} />
      <Nair id="p2nf" a={a} k={3} x={1000} y={1020 + 8 * Math.abs(s_(a * 5 + 1.4))} s={2.05} expr="sorri" vira={-0.35} incl={-7} maoE={[-30, -150]} maoD={[96, -250]} />
      <Mesa x0={-80} x1={1600} y0={830} alt={190} />
      {[[110, "u"], [330, "p"], [560, "j"], [900, "u"], [1130, "p"], [1370, "u"]].map(([x, t], i) => <g key={i} transform={`translate(${x} 840)`}>{t === "u" ? <Uvas7 s={1.05} /> : t === "p" ? <CestaPao s={1.05} /> : <Jarro7 s={1} />}</g>)}
      {[220, 450, 700, 1020, 1250].map((x, i) => <g key={x} transform={`translate(${x} ${852})`}><Taca7 s={1.05} /><g transform={`translate(${i % 2 ? 62 : -62} 8)`}><Flor y={-24} s={1.05} cor={["#f29aa0", "#fffaf0", "#f6c453", "#f6b8a8", "#fffaf0"][i]} /></g></g>)}
      <Ps id="p2jf" a={a} k={1} x={1650} y={1110} s={2.4} {...JESUS2} expr="sorri" vira={-0.45} incl={-4} maoE={[-120, -236 + 6 * s_(a * 3)]} maoD={[92, -200]} />
      <Ov id="p2of" a={a} k={1} x={150} y={1110} s={1.75} expr="ri" pulo={40 * Math.abs(s_(a * 6))} vira={0.3} maoD={[108, -190]} objD={<g transform="translate(6 -4) rotate(14)"><Taca7 s={0.85} /></g>} maoE={[-108, -170]} />
    </g>
    <Brilhos a={a} pts={[[330, 260, 30], [700, 190, 24], [1230, 280, 30], [1560, 200, 26], [960, 350, 20]]} />
    {/* as duas folhas do convite abrindo */}
    {abre < 0.999 && [-1, 1].map((l) => <g key={l} transform={`translate(${960 + l * 1000} 540) scale(${1 - abre} 1) translate(${-l * 1000} 0)`} filter="url(#t2)">
      <path d={l < 0 ? "M-1040 -600 L0 -600 L0 600 L-1040 600 Z" : "M0 -600 L1040 -600 L1040 600 L0 600 Z"} fill="#fffaf0" stroke={L} strokeWidth={10} />
      <path d={l < 0 ? "M-900 -490 L-40 -490 L-40 490 L-900 490" : "M900 -490 L40 -490 L40 490 L900 490"} fill="none" stroke="#e8ad35" strokeWidth={14} />
      <clipPath id={`p2cv${l}`}><rect x={l < 0 ? -500 : 0} y={-500} width={500} height={1000} /></clipPath>
      <g clipPath={`url(#p2cv${l})`}><Coracao x={0} y={0} s={5} /></g>
    </g>)}
  </V>;
};

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 580), tremor: (a) => tremor(a, [BATE], 14, 0.3), cena: cI1 },
  { de: C.b1, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cB1 },
  { de: C.b2, cam: push(1.0, 1.03, 960, 540, 960, 600), cena: cB2 },
  { de: C.b3, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: cB3 },
  { de: C.c1, cam: push(1.0, 1.06, 960, 540, 1100, 520), cena: cC1 },
  { de: C.c2, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: cC2 },
  { de: C.d1, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cD1 },
  { de: C.d2, cam: push(1.0, 1.06, 960, 540, 980, 600), cena: cD2 },
  { de: C.d3, cam: push(1.0, 1.06, 960, 540, 975, 600), cena: cD3 },
  { de: C.d4, cam: push(1.0, 1.04), cena: cD4 },
  { de: C.d5, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cD5 },
  { de: C.e1, cam: push(1.0, 1.04, 960, 540, 1050, 560), cena: cE1 },
  { de: C.e2, cam: push(1.0, 1.06, 960, 540, 920, 580), cena: cE2 },
  { de: C.e3, cam: push(1.07, 1.0, 960, 600, 960, 540), cena: cE3 },
];
export const APOIO_2: Ap[] = [
  { t: M.uns - 0.05, txt: "UMA *PEGADINHA* PRA JESUS", ate: C.b2 - 0.05 },
  { t: M.viuva - 0.05, txt: "VIÚVA DE *SETE* IRMÃOS", ate: C.b3 - 0.05 },
  { t: M.ning - 0.05, txt: "LÁ, *NINGUÉM* CASA", ate: C.d1 - 0.05 },
  { t: M.amar - 0.05, txt: "NÃO VAI *AMAR MENOS*", ate: C.d3 - 0.05 },
  { t: M.nem2 - 0.02, txt: "NEM VAI *ESQUECER*", ate: C.d4 - 0.05 },
  { t: M.vida - 0.05, txt: "A *VIDA INTEIRA* DO SEU LADO", ate: C.e1 - 0.05 },
  { t: M.casP - 0.05, txt: "O CASAMENTO É UMA *FIGURA*", ate: M.cristo - 0.1 },
  { t: M.cristo - 0.05, txt: "DE *CRISTO* COM A IGREJA", ate: C.e2 - 0.05 },
  { t: M.ceu - 0.05, txt: "O CÉU É A *FESTA*", ate: INI.cta - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: BATE, sfx: "tum", forca: 0.55 }, { t: M.cas - 0.08, sfx: "tilintar", forca: 0.45 },
  { t: M.tent + 0.05, sfx: "boing", forca: 0.3 }, { t: M.perg, sfx: "risadinha", forca: 0.3 },
  ...T7.map((t) => ({ t, sfx: "pop", forca: 0.35 })),
  { t: M.no + 0.08, sfx: "multidao", forca: 0.3 }, { t: M.esposa - 0.16, sfx: "pop", forca: 0.4 },
  { t: C.c1, sfx: "luz", forca: 0.35 }, { t: M.jesus + 0.35, sfx: "pagina", forca: 0.4 },
  { t: M.casa + 0.5, sfx: "baque", forca: 0.3 }, { t: M.casa + 0.3, sfx: "coral_brilho", forca: 0.4 },
  { t: M.calma + 0.04, sfx: "tum", forca: 0.5 },
  { t: M.voce + 0.1, sfx: "whoosh", forca: 0.3 }, { t: M.amar, sfx: "coracao", forca: 0.4 },
  { t: C.d4 + 0.03, sfx: "pop", forca: 0.3 }, { t: M.dormiu + 0.36, sfx: "pop", forca: 0.3 }, { t: M.dormiu + 0.72, sfx: "pop", forca: 0.3 },
  { t: C.d5 + 0.1, sfx: "abraco", forca: 0.45 },
  { t: M.casP - 0.1, sfx: "ding", forca: 0.4 }, { t: M.figura - 0.2, sfx: "whoosh", forca: 0.35 },
  { t: C.e2, sfx: "pop", forca: 0.35 }, { t: M.convite + 0.2, sfx: "livro_abre", forca: 0.45 },
  { t: C.e3 + 0.12, sfx: "whoosh", forca: 0.45 }, { t: M.ceu + 0.3, sfx: "sinos_alegria", forca: 0.4 },
];
