// Ep. 32 — PARTE 4, item 2 "SEU LUGAR" (I2–I2e, J2): a bancada no céu · a rua das casinhas · os discípulos com medo ·
// o carpinteiro de Nazaré · não é quartinho dos fundos · preparado · a visita · de favor · a plaquinha com o nome.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bancada32, Bia, Ceu32, DISC32, JESUS2, Martelo32, Mesa, PEDRO32, Placa, PlacaNome32, Quarto32, Rafa, Ref26, Serrote32, Sofa29, Travesseiro32 } from "./kit32";
import { Avental4, Balde4, Caixa4, Capacete4, Casinha4, Colchao4, Colchonete4, Dedos4, Mala4, MaoAberta4, Oficina4, Porta4, RuaCeu4, Sala4, Serragem4, Teia4, Vassoura4b } from "./elenco4";

const s_ = Math.sin, abs = Math.abs, L = "#3b2416";
const M = {
  arr: w("I2", "arrumando"), lugar: w("I2", "lugar"),
  muito: w("J2", "muito"), eu: w("J2", "Eu"), prep: w("J2", "preparar"),
  os: w("I2b", "Os"), medo: w("I2b", "medo"), fut: w("I2b", "futuro"), e: w("I2b", "E"), falou: w("I2b", "falou"), casa: w("I2b", "casa"),
  olha: w("I2c", "olha"), arr2: w("I2c", "arrumando"), antes: w("I2c", "Antes"), trab: w("I2c", "trabalhava"), mad: w("I2c", "madeira"), em: w("I2c", "Em"), cham: w("I2c", "chamava"), carp: w("I2c", "carpinteiro"),
  quart: w("I2c2", "quartinho"), fundos: w("I2c2", "fundos"), nao2: w("I2c2", "Não", 2), sobrou: w("I2c2", "sobrou"), eh: w("I2c2", "É", 3), pronto: w("I2c2", "preparado"),
  arruma: w("I2d", "arruma"), pra: w("I2d", "pra"), quer: w("I2d", "quer"), venha: w("I2d", "venha"),
  favor: w("I2e", "favor"), talvez2: w("I2e", "Talvez", 2), sentiu: w("I2e", "sentiu"), seu: w("I2e", "seu"), la: w("I2e", "Lá"), um: w("I2e", "um"), eele: w("I2e", "E"), prom: w("I2e", "prometeu"), eu2: w("I2e", "eu"), volto: w("I2e", "volto"), voces: w("I2e", "vocês"),
};
const HIT = D(M.prom + 0.14); // a martelada que escreve o nome
const C = {
  p1: INI.i2, p2: D(T.J2 - 0.08), p3: D(M.eu - 0.08), p4: D(T.I2b - 0.06), p5: D(M.os - 0.06), p6: D(M.e - 0.08),
  p7: D(T.I2c - 0.06), p8: D(M.antes - 0.06), p9: D(M.em - 0.08), p10: D(T.I2c2 - 0.08), p11: D(M.nao2 - 0.06), p12: D(M.eh - 0.06),
  p13: D(M.arruma - 0.06), p14: D(M.pra - 0.06), p15: D(T.I2e - 0.06), p16: D(M.talvez2 - 0.06), p17: D(M.la - 0.08), p18: D(M.eele - 0.08), p19: D(M.eu2 - 0.08),
};
const MOCO = { ...JESUS2, aureola: false, barba: "curta" as const };
const Xis: React.FC<{ x: number; y: number; a: number; de: number; s?: number }> = ({ x, y, a, de, s = 1 }) => { const k = salta(a, de, 0.22); return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * (2 - Math.min(1, k)) * Math.min(1, k * 1.4)})`} strokeLinecap="round" fill="none"><path d="M-110 -110 L110 110 M110 -110 L-110 110" stroke={L} strokeWidth={66} /><path d="M-110 -110 L110 110 M110 -110 L-110 110" stroke="#d8392b" strokeWidth={46} /></g>; };

// ---------------------------------------------------------------- P1 — na bancada do céu: serrando, a ovelha com a trena
const c1 = (a: number) => {
  const vai = s_(a * 13) * 26, tr = suave(a, M.arr - 0.3, M.arr + 0.35), fim = lerp(770, 1130, tr), hx = 1590 + vai, marca = salta(a, M.lugar - 0.05, 0.25);
  return <V>
    <Ceu32 a={a} y={930} quente />
    <g filter="url(#t2)">
      <g transform="translate(1810 960) scale(0.9)"><Casinha4 porta="#6f93b8" /></g><g transform="translate(170 900) scale(0.62)"><Casinha4 porta="#7fa36b" telhado="#d98a6a" /></g>
      <Ps id="p4j1" a={a} k={2} x={1420} y={1250} s={2.7} {...JESUS2} expr={a > M.lugar ? "sorri" : "calmo"} vira={-0.45} incl={-4 + 2 * s_(a * 6)} maoE={[(fim - 1420) / 2.7, -172]} maoD={[(hx - 1420) / 2.7 - 2, -190]} frente={<Avental4 />} />
      <g transform="translate(1160 820)"><Bancada32 /></g>
      <g transform={`translate(${hx} 738)`}><Serrote32 rot={165} s={0.95} /></g><Dedos4 x={hx} y={740} s={2.5} />
      <Serragem4 a={a} x={1350} y={815} />
      <Ov id="p4o1" a={a} k={1} x={420} y={1170} s={2.45} expr={a > M.lugar ? "ri" : "firme"} vira={0.6} olho={[22, lerp(-10, 6, tr)]} incl={3 + 2 * s_(a * 3)} maoE={[-70, -96]} maoD={[(770 - 420) / 2.45 - 16, -150]} objFrente={<Capacete4 incl={3 + 2 * s_(a * 3)} vira={0.6} />} />
      {/* a trena: sai da caixinha na mão da ovelha até o dedo de Jesus */}
      <path d={`M720 800 L${fim} 786`} stroke={L} strokeWidth={30} strokeLinecap="round" /><path d={`M720 800 L${fim} 786`} stroke="#f2c94c" strokeWidth={20} strokeLinecap="round" />{Array.from({ length: Math.floor((fim - 770) / 34) }, (_, i) => <path key={i} d={`M${790 + i * 34} 791 l0 ${i % 2 ? 8 : 13}`} stroke={L} strokeWidth={3.4} />)}
      <circle cx={722} cy={804} r={44} fill="#e2705a" stroke={L} strokeWidth={6} /><circle cx={722} cy={804} r={15} fill="#fffaf0" stroke={L} strokeWidth={4} /><Dedos4 x={fim} y={786} s={2.4} />
      {marca > 0 && <g transform={`translate(1130 722) scale(${marca})`}><path d="M0 40 C-60 4 -52 -38 -24 -38 Q-8 -38 0 -20 Q8 -38 24 -38 C52 -38 60 4 0 40 Z" fill="#e2604a" stroke={L} strokeWidth={6} /></g>}
    </g>
    <Brilhos a={a} pts={[[960, 300, 34], [1800, 260, 30], [700, 480, 24]]} />
  </V>;
};
// ---------------------------------------------------------------- P2 — J2: "na casa do meu Pai tem muito lugar"
const c2 = (a: number) => <V>
  <RuaCeu4 a={a} />
  <g filter="url(#t2)">
    <Ps id="p4j2" a={a} k={2} x={1400} y={1580} s={3.6} {...JESUS2} expr={boca(a, "J2") > 0 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.35} incl={-3 + 1.5 * s_(a * 2)} maoE={[lerp(-72, -118, suave(a, M.muito - 0.2, M.muito + 0.15)), lerp(-130, -212, suave(a, M.muito - 0.2, M.muito + 0.15))]} maoD={[70, -130]} />
    <Ov id="p4o2" a={a} k={1} x={360} y={1180} s={2.35} expr={a > M.muito ? "surpresa" : "doce"} vira={a > M.muito ? -0.6 + 1.2 * suave(a, M.muito + 0.2, M.muito + 0.6) : 0.6} olho={[22, -10]} maoE={[-60, -96]} maoD={[62, -100]} />
  </g>
  <Ref26 x={1650} y={140} txt="JO 14:2" s={1.2 * salta(a, C.p2 + 0.3, 0.3)} />
  <Brilhos a={a} pts={[[960, 330, 36], [690, 520, 24], [1800, 420, 28]]} />
</V>;
// ---------------------------------------------------------------- P3 — "eu vou preparar um pra vocês": pendura a lanterna na casinha
const c3 = (a: number) => { const acende = salta(a, M.prep + 0.1, 0.3); return <V>
  <Ceu32 a={a} y={900} quente />
  <g filter="url(#t2)">
    <g transform="translate(1810 920) scale(0.75)"><Casinha4 porta="#7fa36b" telhado="#8fb6c9" /></g>
    <g transform="translate(850 930) scale(1.85)"><Casinha4 porta="#6f93b8" /></g>
    <Ps id="p4j3" a={a} k={2} x={1440} y={1210} s={2.6} {...JESUS2} expr={boca(a, "J2") > 0 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.4} incl={-3} maoE={[-106, -190]} maoD={[68, -128]} frente={<Avental4 />} />
    <g transform={`translate(1150 712) rotate(${5 * s_(a * 3)})`}>{acende > 0 && <circle cy={80} r={130 * acende} fill="#ffd873" opacity={0.75} filter="url(#bri2)" />}<path d="M0 0 L0 26" stroke={L} strokeWidth={7} /><path d="M-38 26 L38 26 L30 44 L-30 44 Z M-30 44 L30 44 L40 112 L-40 112 Z M-44 112 L44 112 L36 132 L-36 132 Z" fill={acende > 0 ? "#ffe08a" : "#dfe6e8"} stroke={L} strokeWidth={5} strokeLinejoin="round" /></g><Dedos4 x={1150} y={714} s={2.3} />
    <Ov id="p4o3" a={a} k={1} x={330} y={1190} s={2.2} expr="ri" vira={0.6} olho={[22, -8]} pulo={14 * abs(s_(a * 6))} maoE={[-30, -130]} maoD={[92, -130]} objFrente={<g><g transform="translate(34 -126)"><path d="M-40 6 L40 6 L28 66 L-28 66 Z" fill="#e2705a" stroke={L} strokeWidth={4} />{[[-22, -26, "#f2c94c"], [22, -32, "#e2a0b8"], [0, -50, "#fffaf0"]].map(([x, y, c], i) => <g key={i}><path d={`M0 6 L${x} ${y}`} stroke="#6b9a5f" strokeWidth={5} /><circle cx={x as number} cy={y as number} r={17} fill={c as string} stroke={L} strokeWidth={3.4} /><circle cx={x as number} cy={y as number} r={6} fill="#c98f5a" /></g>)}</g><Capacete4 vira={0.6} /></g>} />
  </g>
  <Brilhos a={a} pts={[[500, 420, 30], [1750, 260, 34], [1220, 250, 24]]} />
</V>; };

// ---------------------------------------------------------------- P4/P5/P6 — os discípulos encolhidos
const TURMA: [number, number, number, number, number][] = [[250, 0, 2.2, 7, 18], [520, 3, 2.3, 4, 6], [1010, 2, 2.25, -6, -20], [760, -1, 2.45, 0, 0]];
const Turma: React.FC<{ a: number; id: string; y?: number; calmo?: number }> = ({ a, id, y = 1170, calmo = 0 }) => <>{TURMA.map(([x, d, s, rot, dx], i) => { const rel = calmo > 0.5, t = rel ? 0 : s_(a * 34 + i * 2) * 5; return <Ps key={i} id={`${id}${i}`} a={a} k={i + 3} x={x + t + lerp(0, -dx, calmo)} y={y + (d === -1 ? 30 : 0)} s={s} rot={lerp(rot, 0, calmo)} {...(d === -1 ? PEDRO32 : DISC32[d])} expr={rel ? "sorri" : i % 2 ? "espanto" : "triste"} vira={rel ? 0.7 : [0.4, 0.3, -0.5, -0.2][i]} olho={[0, 0]} incl={rel ? -4 : [8, -6, -8, 4][i]} maoE={rel ? [-66, -128] : [[-30, -176], [-112, -186], [-108, -190], [-28, -184]][i] as [number, number]} maoD={rel ? [66, -128] : [[112, -188], [104, -176], [32, -178], [24, -176]][i] as [number, number]} />; })}</>;
const Duvida: React.FC<{ a: number; de: number; x: number; y: number; s?: number }> = ({ a, de, x, y, s = 1 }) => { const k = salta(a, de, 0.25); return k <= 0 ? null : <g transform={`translate(${x} ${y + 10 * s_(a * 4 + x)}) scale(${k * s}) rotate(${8 * s_(a * 2 + x)})`}><text y={40} fontFamily={FONTE.titulo} fontSize={150} fill="#6f7fae" stroke={L} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">?</text></g>; };
const c4 = (a: number) => <V>
  <Sala4 a={a} janelaX={1230} />
  <g filter="url(#t2)">
    <Turma a={a} id="p4d4" />
    <Ov id="p4o4" a={a} k={1} x={660} y={1190} s={1.75} expr="medo" vira={0.2} olho={[6, -20]} incl={3 * s_(a * 20)} maoE={[-84, -150]} maoD={[84, -150]} />
    <Ps id="p4j4" a={a} k={2} x={1590} y={1190} s={2.55} {...JESUS2} expr="sorri" vira={-0.7} incl={-4 + 1.5 * s_(a * 2)} maoE={[-96, -150]} maoD={[62, -126]} />
  </g>
  <Ref26 x={1560} y={120} txt="JOÃO 14:2" s={1.3 * salta(a, C.p4 + 0.2, 0.3)} />
</V>;
const c5 = (a: number) => <V>
  <Sala4 a={a} janelaX={1560} parede="#f3dcb0" lista="#ebcd94" />
  <g filter="url(#t2)">
    <g transform="translate(330 0)"><Turma a={a} id="p4d5" y={1270} /></g>
    <Ov id="p4o5" a={a} k={1} x={380} y={1190} s={2.2} expr="medo" vira={0.6} olho={[20, -20]} incl={3 * s_(a * 22)} maoE={[-20, -150]} maoD={[104, -140]} />
  </g>
  <Duvida a={a} de={M.medo - 0.05} x={1010} y={300} /><Duvida a={a} de={M.fut - 0.1} x={1640} y={340} s={1.3} /><Duvida a={a} de={M.fut + 0.15} x={400} y={430} s={0.85} />
</V>;
const c6 = (a: number) => {
  const bal = salta(a, C.p6 + 0.06, 0.3), casa = salta(a, M.casa - 0.3, 0.34), calmo = suave(a, M.casa - 0.15, M.casa + 0.25);
  return <V>
    <Sala4 a={a} janelaX={360} />
    {casa > 0 && <ellipse cx={700} cy={760} rx={620 * casa} ry={460 * casa} fill="#fff1b8" opacity={0.6} filter="url(#bri2)" />}
    <g filter="url(#t2)">
      <g transform="translate(120 0)"><Turma a={a} id="p4d6" y={1330} calmo={calmo} /></g>
      <Ov id="p4o6" a={a} k={1} x={220} y={1180} s={1.95} expr={calmo > 0.5 ? "ri" : "surpresa"} vira={0.7} olho={[22, -20]} maoE={[-60, -96]} maoD={[calmo > 0.5 ? 96 : 40, -170]} />
      <Ps id="p4j6" a={a} k={2} x={1640} y={1200} s={2.6} {...JESUS2} expr="sorri" vira={-0.7} incl={-4} maoE={[-116, -196]} maoD={[62, -126]} />
    </g>
    {bal > 0 && <g transform={`translate(1160 300) scale(${bal})`}>
      <path d="M180 60 Q250 130 320 140 Q250 160 130 120 Z" fill="#fffdf6" stroke={L} strokeWidth={12} strokeLinejoin="round" />
      <rect x={-260} y={-200} width={520} height={370} rx={110} fill="#fffdf6" stroke={L} strokeWidth={8} /><path d="M170 62 Q240 125 300 138 Q235 148 140 112 Z" fill="#fffdf6" />
      {casa > 0 && <g transform={`translate(0 138) scale(${0.8 * casa})`}><Casinha4 porta="#c8674c" />{[0, 1, 2].map((i) => { const u = (a * 0.8 + i / 3) % 1; return <circle key={i} cx={90 + 24 * s_(u * 5)} cy={-378 - u * 40} r={8 + 12 * u} fill="#f0e6d2" stroke={L} strokeWidth={3} opacity={1 - u} />; })}</g>}
    </g>}
  </V>;
};

// ---------------------------------------------------------------- P7 — "olha quem tá arrumando": ele acena com o martelo
const c7 = (a: number) => { const q = Easing.out(Easing.back(1.3))(k01(a, C.p7, C.p7 + 0.45)), bate = abs(s_(a * 8)), hx = 1080 - 20 * bate, hy = 640 - 40 * bate; return <V>
  <Ceu32 a={a} y={930} quente />
  <ellipse cx={1340} cy={500} rx={520} ry={520} fill="#fffbe6" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(830 950) scale(1.15)"><Casinha4 porta="#b98bb0" telhado="#d98a6a" /></g>
    <Ps id="p4j7" a={a} k={2} x={1400} y={lerp(1760, 1390, q)} s={3.1} {...JESUS2} expr="sorri" vira={-0.3} incl={-4 + 3 * s_(a * 4)} maoE={[(hx - 1400) / 3.1, (hy - 1390) / 3.1]} maoD={[86, -176]} frente={<Avental4 />} />
    <g transform={`translate(${hx} ${hy})`}><Martelo32 rot={-48 + 30 * bate} s={0.95} /></g><Dedos4 x={hx} y={hy} s={2.8} />
    <Ov id="p4o7" a={a} k={1} x={360} y={1200} s={2.45} expr={a > M.arr2 ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} pulo={a > M.arr2 ? 22 * abs(s_(a * 8)) : 0} maoE={[-60, -96]} maoD={[132, -186]} />
  </g>
  <Brilhos a={a} pts={[[640, 420, 36], [1820, 300, 34], [1800, 820, 26]]} />
</V>; };
// ---------------------------------------------------------------- P8 — trabalhava com madeira
const c8 = (a: number) => { const vai = s_(a * 12) * 52, hx = 1330 + vai, hy = 708 + vai * 0.25; return <V>
  <Oficina4 a={a} />
  <g filter="url(#t2)">
    <Ps id="p4j8" a={a} k={2} x={1420} y={1330} s={3} {...MOCO} expr="sorri" vira={-0.3} incl={-5 + 3 * s_(a * 6)} maoE={[-118 + vai / 6, -140]} maoD={[(hx - 1420) / 3, (hy - 1330) / 3]} frente={<Avental4 />} />
    <g transform="translate(1100 860) scale(1.05)"><Bancada32 /></g>
    <g transform={`translate(${hx} ${hy})`}><Serrote32 rot={150} s={1.1} /></g><Dedos4 x={hx} y={hy} s={2.8} /><Dedos4 x={1420 + (-118 + vai / 6) * 3} y={912} s={2.6} />
    <Serragem4 a={a} x={1120} y={850} n={18} />
    <Ov id="p4o8" a={a} k={1} x={340} y={1200} s={2.35} expr={a > M.mad ? "ri" : "doce"} vira={0.7} olho={[22, 4]} incl={3 * s_(a * 3)} maoE={[-52, -92]} maoD={[126, -140]} objFrente={<Capacete4 incl={3 * s_(a * 3)} vira={0.7} />} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — Nazaré: "o carpinteiro"
const c9 = (a: number) => { const anda = Easing.out(Easing.quad)(k01(a, C.p9, C.p9 + 1.2)), ap = suave(a, M.cham - 0.1, M.cham + 0.25), vai = s_(a * 11) * 30; return <V>
  <Oficina4 a={a} gente={<g filter="url(#t2)">
    <Ps id="p4n1" a={a} k={4} x={lerp(180, 480, anda)} y={880 - 10 * abs(s_(a * 9)) * (1 - anda)} s={1.55} mulher tunica="#c98aa0" faixa="#7a5478" cabeca="veu" cabecaCor="#fbf2de" cabelo="#4a2f1e" expr="sorri" vira={0.8} maoE={[-60, -126]} maoD={[lerp(66, 120, ap), lerp(-128, -214, ap)]} dedoD={ap > 0.5} />
    <Ps id="p4n2" a={a} k={5} x={lerp(380, 740, anda)} y={890 - 10 * abs(s_(a * 9 + 1)) * (1 - anda)} s={1.65} {...DISC32[2]} expr={a > M.carp - 0.1 ? "fala" : "sorri"} vira={0.7} maoE={[-60, -126]} maoD={[lerp(66, 126, ap), lerp(-128, -196, ap)]} dedoD={ap > 0.5} />
  </g>} />
  <g filter="url(#t2)">
    <Ps id="p4j9" a={a} k={2} x={1560} y={1230} s={2.6} {...MOCO} expr={a > M.carp ? "sorri" : "calmo"} vira={a > M.carp ? -0.7 : -0.2} incl={-3} maoE={[-104, -170]} maoD={[(1610 + vai - 1560) / 2.6, -178]} frente={<Avental4 />} />
    <g transform="translate(1340 850) scale(0.85)"><Bancada32 /></g>
    <g transform={`translate(${1610 + vai} 766)`}><Serrote32 rot={164} s={0.9} /></g><Dedos4 x={1610 + vai} y={768} s={2.4} />
    <Serragem4 a={a} x={1400} y={838} n={10} />
    <Ov id="p4o9" a={a} k={1} x={250} y={1180} s={2.05} expr={a > M.carp ? "ri" : "feliz"} vira={0.6} olho={[20, -12]} maoE={[-52, -92]} maoD={[100, -170]} objFrente={<Capacete4 vira={0.6} />} />
  </g>
  <Balao x={1080} y={270} w={560} h={220} tam={78} ponta={[835, 415]} txt={["O", "*CARPINTEIRO!*"]} s={salta(a, M.carp - 0.25, 0.25)} />
  <Ref26 x={1690} y={140} txt="MC 6:3" s={1.2 * salta(a, C.p9 + 0.4, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P10/P11 — não é quartinho dos fundos; não é o que sobrou
const c10 = (a: number) => <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#d9d2c2" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-150 + i * 132} -200 L${-150 + i * 132} 900`} stroke="#cdc4b0" strokeWidth={8} />)}<rect x={-200} y={900} width={2320} height={400} fill="#b9a183" /><path d="M-200 900 L2120 900" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform={`translate(860 900) rotate(-4)`}><path d="M-250 0 L-250 -700 L250 -700 L250 0 Z" fill="#7d6a58" stroke={L} strokeWidth={8} /><g transform={`rotate(${5 + 1.5 * s_(a * 3)} -230 -640)`}><path d="M-230 -12 L-222 -660 L150 -666 L162 -16 Z" fill="#b08a62" stroke={L} strokeWidth={7} />{[-120, -10, 90].map((x) => <path key={x} d={`M${x} -650 L${x + 6} -30`} stroke={L} strokeWidth={4} opacity={0.45} />)}<path d="M-222 -520 L156 -250 M-222 -150 L156 -160" stroke="#8a6a48" strokeWidth={34} /><circle cx={118} cy={-330} r={20} fill="#8d8478" stroke={L} strokeWidth={5} /></g></g>
    <g transform="translate(590 210)"><Teia4 /></g>
    <g transform="translate(560 930) rotate(-13)"><Vassoura4b /></g><g transform="translate(1130 950) rotate(6) scale(1.1)"><Balde4 /></g>
    <Ps id="p4j10" a={a} k={2} x={1550} y={1200} s={2.6} {...JESUS2} expr="sorri" vira={-0.6} incl={6 * s_(a * 7) * k01(a, M.quart - 0.2, M.quart)} maoE={[-96 + 20 * s_(a * 11), -236]} maoD={[62, -126]} />
    <Ov id="p4o10" a={a} k={1} x={270} y={1180} s={2.15} expr={a > M.quart ? "firme" : "triste"} vira={0.7} olho={[22, -10]} incl={a > M.quart ? 7 * s_(a * 9) : -4} maoE={[-52, -92]} maoD={[60, -90]} />
  </g>
  <Xis x={860} y={520} a={a} de={M.fundos - 0.08} s={1.5} />
</V>;
const c11 = (a: number) => <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#dcd5c4" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-150 + i * 132} -200 L${-150 + i * 132} 880`} stroke="#d0c8b4" strokeWidth={8} />)}<rect x={-200} y={880} width={2320} height={400} fill="#b9a183" /><path d="M-200 880 L2120 880" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform="translate(1210 210) scale(-1 1)"><Teia4 /></g>
    <g transform="translate(700 910) scale(1.18)"><Colchao4 a={a} /></g><g transform="translate(1130 920) scale(1.12)"><Caixa4 /></g>
    <Ps id="p4j11" a={a} k={2} x={1590} y={1200} s={2.6} {...JESUS2} expr="calmo" vira={-0.6} incl={5 * s_(a * 7)} maoE={[-96 + 20 * s_(a * 11), -236]} maoD={[62, -126]} />
    <Ov id="p4o11" a={a} k={1} x={250} y={1180} s={2.15} expr="triste" vira={0.7} olho={[22, 2]} incl={-6 + 3 * s_(a * 4)} maoE={[-30, -168]} maoD={[60, -96]} />
  </g>
  <Xis x={830} y={620} a={a} de={M.sobrou - 0.1} s={1.55} />
</V>;
// ---------------------------------------------------------------- P12 — PREPARADO: tudo pula no lugar
const c12 = (a: number) => { const p = k01(a, M.pronto - 0.16, M.pronto + 0.4), t = M.pronto - 0.04, r = salta(a, t + 0.08, 0.3), q = salta(a, t + 0.16, 0.3); return <V>
  <Quarto32 a={a} pronto={p} />
  <g filter="url(#t2)">
    {r > 0 && <g transform={`translate(960 990) scale(${r} 1)`}><ellipse rx={420} ry={62} fill="#e2705a" stroke={L} strokeWidth={6} /><ellipse rx={320} ry={42} fill="none" stroke="#fbf2de" strokeWidth={12} /></g>}
    {q > 0 && <g transform={`translate(330 420) scale(${q}) rotate(${-4 + 2 * s_(a * 3)})`}><rect x={-120} y={-100} width={240} height={200} rx={10} fill="#c98f5a" stroke={L} strokeWidth={6} /><rect x={-94} y={-74} width={188} height={148} fill="#fffaf0" stroke={L} strokeWidth={4} /><path d="M0 48 C-70 6 -60 -46 -28 -46 Q-8 -46 0 -24 Q8 -46 28 -46 C60 -46 70 6 0 48 Z" fill="#e2604a" stroke={L} strokeWidth={5} /></g>}
    <Ov id="p4o12" a={a} k={1} x={960} y={1010} s={2.1} expr={a > M.pronto ? "ri" : "surpresa"} vira={0.3} olho={[10, -14]} pulo={a > t ? 46 * abs(s_((a - t) * 9)) * Math.exp(-2.5 * (a - t)) : 0} maoE={a > M.pronto ? [-106, -186] : [-52, -92]} maoD={a > M.pronto ? [106, -186] : [52, -92]} />
  </g>
  {a >= t && <><Impacto a={a} de={t} x={1480} y={700} r={330} n={14} /><Poeira a={a} de={t} x={1480} y={950} s={1.6} /><Brilhos a={a} pts={[[560, 420, 38], [1320, 520, 30], [1800, 450, 38], [760, 700, 28], [1180, 780, 24]]} /></>}
  <Placa x={1430} y={190} w={820} rot={-2} linhas={[["*PREPARADO*", 130]]} s={salta(a, M.pronto - 0.08, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P13 — a ovelha arruma o lençol e afofa o travesseiro
const c13 = (a: number) => { const tapa = abs(s_(a * 9)), liso = suave(a, C.p13, C.p13 + 0.7); return <V>
  <g transform="translate(960 600) scale(1.5) translate(-1400 -760)"><Quarto32 a={a} pronto={1} /></g>
  <g filter="url(#t2)">
    <path d={`M1270 556 Q1410 ${lerp(470, 548, liso)} ${lerp(1430, 1580, liso)} 560 L${lerp(1425, 1572, liso)} 650 Q1420 ${lerp(720, 644, liso)} 1270 640 Z`} fill="#f6d27a" stroke={L} strokeWidth={7} strokeLinejoin="round" />
    <g transform={`translate(800 ${500 + 14 * tapa}) scale(${1.06 - 0.08 * tapa} ${0.84 + 0.22 * tapa})`}><Travesseiro32 s={1.6} /></g>
    {tapa < 0.4 && [[-1, 600], [1, 1000]].map(([d, x]) => <path key={x} d={`M${x} 440 l${d * 40} -26 M${x} 500 l${d * 52} -4`} stroke={L} strokeWidth={7} strokeLinecap="round" />)}
    <Ov id="p4o13" a={a} k={1} x={1100} y={970} s={2.35} expr="ri" vira={-0.6} olho={[-20, 2]} incl={-6 + 4 * s_(a * 9)} maoE={[-150, lerp(-222, -186, tapa)]} maoD={[84, -158 + 8 * s_(a * 9)]} />
    <Dedos4 x={1100 + 84 * 2.35} y={970 - 158 * 2.35} s={1.7} cor="#8a5631" />
  </g>
  <Brilhos a={a} pts={[[620, 300, 32], [1700, 420, 28]]} />
</V>; };
// ---------------------------------------------------------------- P14 — corre pra janela: a visita vem
const c14 = (a: number) => { const q = Easing.out(Easing.cubic)(k01(a, C.p14, M.quer)), chega = k01(a, M.quer - 0.2, M.venha + 0.4), x = lerp(200, 640, q); return <V>
  <Quarto32 a={a} pronto={1} />
  <clipPath id="p4jan"><path d="M834 516 L834 270 Q834 124 1000 124 Q1166 124 1166 270 L1166 516 Z" /></clipPath>
  <g clipPath="url(#p4jan)"><rect x={820} y={110} width={360} height={420} fill="#bfe2ee" /><circle cx={1100} cy={200} r={34} fill="#fbe2a0" stroke={L} strokeWidth={5} /><path d="M820 420 Q920 340 1040 400 T1180 390 L1180 530 L820 530 Z" fill="#c9dcae" stroke={L} strokeWidth={4} /><path d="M990 390 L1010 390 L1100 530 L900 530 Z" fill="#fbe6ae" stroke={L} strokeWidth={4} />
    <g filter="url(#t2)"><Rafa id="p4v" a={a} x={1020} y={lerp(470, 640, chega) - 8 * abs(s_(a * 8))} s={lerp(0.45, 0.95, chega)} expr="sorri" vira={-0.2} maoE={[-60, -126]} maoD={[104, -290 + 26 * s_(a * 11)]} /></g></g>
  <path d="M834 516 L834 270 Q834 124 1000 124 Q1166 124 1166 270 L1166 516" fill="none" stroke={L} strokeWidth={9} />
  <g filter="url(#t2)">
    <Ov id="p4o14" a={a} k={1} x={x} y={1010 - 30 * abs(s_(a * 9)) * (1 - q)} s={2.4} passo={(1 - q) * s_(a * 16)} expr={a > M.quer ? "ri" : "surpresa"} vira={0.7} olho={[22, -12]} pulo={a > M.venha - 0.1 ? 26 * abs(s_(a * 9)) : 0} maoE={[-52, -92]} maoD={[108, -186 + (a > M.venha - 0.1 ? 16 * s_(a * 14) : 0)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — morar de favor
const c15 = (a: number) => <V>
  <Sala4 a={a} parede="#cfe0da" lista="#c2d6d0" janelaX={1080} />
  <g filter="url(#t2)">
    {[[1290, 300], [1470, 240], [1660, 310]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><rect x={-64} y={-76} width={128} height={152} fill="#c98f5a" stroke={L} strokeWidth={6} /><rect x={-48} y={-60} width={96} height={120} fill="#fffaf0" stroke={L} strokeWidth={3} /><circle cy={-10} r={24} fill="#ecbd96" stroke={L} strokeWidth={4} /><path d="M-32 58 Q0 4 32 58 Z" fill={["#7fa36b", "#c8674c", "#6f93b8"][i]} stroke={L} strokeWidth={4} /></g>)}
    <g transform="translate(1510 1010) scale(1.25)"><Sofa29 parte="tras" />
      <Ps id="p4s1" a={a} k={3} x={-130} y={-40} s={1} {...DISC32[0]} expr="sorri" vira={0.7} maoE={[-50, -130]} maoD={[50, -130]} /><Ps id="p4s2" a={a} k={5} x={140} y={-40} s={1} mulher tunica="#d8b04e" faixa="#8a5631" cabelo="#2f2119" expr="sorri" vira={-0.6} maoE={[-50, -130]} maoD={[50, -130]} />
      <Sofa29 parte="frente" pernas="#5e6f8a" /></g>
    <Rafa id="p4r" a={a} x={640} y={1180} s={2.4} expr="triste" vira={0.3} olho={[0, 0]} incl={7 + 1.5 * s_(a * 2)} maoE={[-52, -148]} maoD={[92, -148]} />
    <g transform="translate(520 800) rotate(-24) scale(1.2)"><Colchonete4 /></g><Dedos4 x={515} y={826} s={2.3} />
    <g transform={`translate(862 ${822}) rotate(${2 * s_(a * 2)}) scale(1.15)`}><Mala4 /></g><Dedos4 x={862} y={824} s={2.3} />
    <Ov id="p4o15" a={a} k={1} x={240} y={1180} s={1.95} expr="triste" vira={0.7} olho={[22, -16]} incl={5} maoE={[-72, -96]} maoD={[72, -96]} objPeito={<g transform="translate(0 -86) scale(0.6)"><Travesseiro32 /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P16 — a mesa cheia, sem cadeira pra ela
const MESA: [number, number][] = [[870, 0], [1120, 1], [1370, 2], [1620, 3]];
const c16 = (a: number) => <V>
  <Sala4 a={a} parede="#f3d9b0" lista="#eccd9a" janelaX={1250} />
  <g filter="url(#t2)">
    {MESA.map(([x, i]) => <g key={x}><path d={`M${x - 92} 920 L${x - 92} 560 Q${x} 520 ${x + 92} 560 L${x + 92} 920 Z`} fill="#b9793f" stroke={L} strokeWidth={7} /><Ps id={`p4m${i}`} a={a} k={i + 3} x={x} y={1120 - 8 * abs(s_(a * 5 + i * 2))} s={1.9} {...[DISC32[0], { mulher: true, tunica: "#8fb0d8", faixa: "#4f6f95", cabelo: "#a4552c" }, DISC32[3], { mulher: true, tunica: "#d9a05c", faixa: "#8a5631", cabelo: "#2f2119" }][i]} expr="sorri" vira={i % 2 ? -0.8 : 0.8} incl={4 * s_(a * 3 + i)} maoE={[-60, -178]} maoD={[60, -178]} /></g>)}
    <Mesa x0={720} x1={1800} y0={782} />
    {MESA.map(([x]) => <g key={x} transform={`translate(${x} 790)`}><ellipse rx={74} ry={18} fill="#fffaf0" stroke={L} strokeWidth={5} /><path d="M-40 -4 Q0 -48 40 -4 Z" fill="#e3a75a" stroke={L} strokeWidth={5} /></g>)}
    <Bia id="p4b" a={a} x={450} y={1190} s={2.45} expr="triste" vira={0.8} incl={4 + 2 * suave(a, M.sentiu, M.seu)} maoE={[-22, -140]} maoD={[62, -140]} />
    <ellipse cx={500} cy={850} rx={118} ry={30} fill="#fffaf0" stroke={L} strokeWidth={6} /><ellipse cx={500} cy={846} rx={76} ry={17} fill="none" stroke={L} strokeWidth={3} opacity={0.4} /><Dedos4 x={396} y={852} s={2.2} /><Dedos4 x={602} y={852} s={2.2} />
    <Ov id="p4o16" a={a} k={1} x={180} y={1190} s={1.8} expr={a > M.seu ? "chora" : "triste"} vira={0.7} olho={[20, -20]} incl={6} maoE={[-52, -92]} maoD={[112, -150]} />
  </g>
</V>;
// ---------------------------------------------------------------- P17 — lá tem um: a porta com a plaquinha vazia
const c17 = (a: number) => <V>
  <Ceu32 a={a} y={920} quente />
  <g filter="url(#t2)">
    <g transform="translate(960 950)"><Porta4 a={a} /></g>
    <g transform={`translate(960 ${440 + 3 * s_(a * 3)}) scale(${1 + 0.1 * salta(a, M.um - 0.06, 0.24) - 0.1 * k01(a, M.um + 0.2, M.um + 0.4)})`}><PlacaNome32 vazio w={430} rot={2 * s_(a * 2.6)} /></g>
    <Ov id="p4o17" a={a} k={1} x={390} y={1180} s={2.35} expr={a > M.um ? "ri" : "surpresa"} vira={0.7} olho={[22, -20]} pulo={a > M.um ? 20 * abs(s_((a - M.um) * 9)) : 0} maoE={[-52, -92]} maoD={[124, -184]} />
  </g>
  <Brilhos a={a} pts={[[560, 340, 34], [1420, 300, 30], [1500, 760, 26]]} />
</V>;
// ---------------------------------------------------------------- P18 — ele prega O SEU NOME
const c18 = (a: number) => {
  const sobe = suave(a, HIT - 0.34, HIT - 0.12), desce = Easing.in(Easing.quad)(k01(a, HIT - 0.12, HIT)), volta = suave(a, HIT + 0.1, HIT + 0.3);
  const rot = -52 + 34 * sobe * (1 - desce) - 18 * desce + 16 * volta, escrito = a >= HIT, pop = escrito ? 1 + 0.12 * Math.exp(-7 * (a - HIT)) : 1;
  return <V>
    <Ceu32 a={a} y={920} quente />
    <g filter="url(#t2)">
      <g transform="translate(760 950)"><Porta4 a={a} /></g>
      <g transform={`translate(760 520) scale(${pop})`}><PlacaNome32 vazio={!escrito} txt="O SEU NOME" w={480} /></g>
      <Ps id="p4j18" a={a} k={2} x={1430} y={1280} s={2.75} {...JESUS2} expr="sorri" vira={-0.55} incl={-4} maoE={[-146, -290]} maoD={[68, -128]} frente={<Avental4 />} />
      <g transform="translate(1006 478)"><Martelo32 rot={rot} s={0.96} /></g><Dedos4 x={1006} y={478} s={2.5} />
      <Ov id="p4o18" a={a} k={1} x={240} y={1190} s={2.05} expr={escrito ? "chora" : "surpresa"} lagrima={escrito ? k01(a, HIT + 0.2, HIT + 0.9) : 0} vira={0.7} olho={[22, -18]} maoE={escrito ? [-14, -150] : [-52, -92]} maoD={escrito ? [20, -150] : [60, -96]} />
    </g>
    {escrito && <><Impacto a={a} de={HIT} x={790} y={372} r={120} n={12} /><Brilhos a={a} pts={[[430, 330, 34], [1090, 300, 28], [460, 690, 26]]} /></>}
  </V>;
};
// ---------------------------------------------------------------- P19 — "eu volto pra buscar vocês": a mão pra você
const c19 = (a: number) => {
  const k = Easing.out(Easing.back(1.2))(k01(a, M.volto - 0.15, M.volto + 0.4)), mx = lerp(1150, 850, k), my = lerp(820, 760, k) + 8 * s_(a * 2.6), ms = lerp(0.45, 1.3, k);
  return <V>
    <Ceu32 a={a} y={920} quente />
    <g filter="url(#t2)">
      <g transform="translate(1040 990) scale(1.05)"><Porta4 a={a} abre={suave(a, C.p19, M.volto + 0.2)} /></g>
      <Ps id="p4j19" a={a} k={2} x={1420} y={1470} s={3.25} {...JESUS2} expr="sorri" vira={-0.35} incl={-4 + 1.5 * s_(a * 2)} maoE={[-52, -190]} maoD={[76, -136]} />
      {/* braço estendido pra quem assiste */}
      {[["#3b2416", 108], ["#fffaf0", 92]].map(([c, wd]) => <path key={c} d={`M1300 750 Q${(1300 + mx) / 2} ${my + 150} ${mx + 40 * ms} ${my + 88 * ms}`} fill="none" stroke={c as string} strokeWidth={(wd as number) * (0.55 + 0.45 * k)} strokeLinecap="round" />)}
      <g transform={`translate(${mx} ${my})`}><MaoAberta4 s={ms} rot={-24} /></g>
      <Ov id="p4o19" a={a} k={1} x={300} y={1190} s={2.25} expr={a > M.voces - 0.1 ? "ri" : "doce"} vira={0.6} olho={[20, -14]} pulo={a > M.voces - 0.1 ? 22 * abs(s_(a * 8)) : 0} maoE={[-86, -190]} maoD={[60, -100]} />
    </g>
    <Brilhos a={a} pts={[[660, 330, 34], [1800, 300, 30], [1760, 780, 26], [560, 620, 22]]} />
  </V>;
};

export const PLANOS_4: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 1150, 520), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.04), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 1000, 560), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1150, 540), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 900, 520), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 920, 460), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 760, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 620, 600), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.06, 960, 540, 960, 480), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 860, 520), tremor: (a) => tremor(a, [HIT], 11, 0.28), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1000, 580), cena: c19 },
];
export const APOIO_4: Ap[] = [
  { t: M.lugar - 0.05, txt: "UM LUGAR PRA *VOCÊ*", ate: C.p2 - 0.05 }, { t: M.muito - 0.05, txt: "TEM *MUITO* LUGAR", ate: C.p3 - 0.05 }, { t: M.prep - 0.05, txt: "*ELE* VAI PREPARAR", ate: C.p4 - 0.05 },
  { t: M.medo - 0.05, txt: "COM MEDO DO *FUTURO*", ate: C.p6 - 0.05 }, { t: M.falou - 0.05, txt: "ELE FALOU DE UMA *CASA*", ate: C.p7 - 0.05 },
  { t: M.olha - 0.05, txt: "OLHA *QUEM* TÁ ARRUMANDO", ate: C.p8 - 0.05 }, { t: M.trab - 0.05, txt: "ELE ENTENDE DE *MADEIRA*", ate: C.p9 - 0.05 },
  { t: M.quart - 0.05, txt: "NÃO É *QUARTINHO*", ate: C.p11 - 0.05 }, { t: M.sobrou - 0.05, txt: "NÃO É O QUE *SOBROU*", ate: C.p12 - 0.05 },
  { t: M.quer - 0.05, txt: "PRA QUEM VOCÊ *QUER*", ate: C.p15 - 0.05 },
  { t: M.favor - 0.05, txt: "MORANDO DE *FAVOR?*", ate: C.p16 - 0.05 }, { t: M.sentiu - 0.05, txt: "SEM *LUGAR* SEU?", ate: C.p17 - 0.05 }, { t: M.la - 0.05, txt: "LÁ *TEM* UM", ate: C.p18 - 0.05 },
  { t: M.volto - 0.05, txt: "ELE *VOLTA* PRA BUSCAR", ate: INI.i3 - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: C.p1 + 0.3, sfx: "poeira", forca: 0.3 }, { t: M.lugar, sfx: "pop", forca: 0.4 }, { t: C.p2, sfx: "coral_brilho", forca: 0.35 }, { t: M.prep + 0.1, sfx: "luz", forca: 0.35 },
  { t: M.medo - 0.05, sfx: "boing", forca: 0.3 }, { t: C.p6 + 0.06, sfx: "pop", forca: 0.4 }, { t: M.casa - 0.3, sfx: "luz", forca: 0.4 }, { t: C.p7, sfx: "whoosh", forca: 0.4 },
  { t: M.mad, sfx: "tum", forca: 0.3 }, { t: M.carp - 0.25, sfx: "pop", forca: 0.4 },
  { t: M.fundos - 0.08, sfx: "carimbo", forca: 0.45 }, { t: M.sobrou - 0.1, sfx: "carimbo", forca: 0.45 }, { t: M.pronto - 0.04, sfx: "impacto_luz", forca: 0.5 }, { t: M.pronto + 0.1, sfx: "sinos_alegria", forca: 0.35 },
  { t: C.p13 + 0.1, sfx: "pano", forca: 0.4 }, { t: M.venha - 0.1, sfx: "risadinha", forca: 0.3 }, { t: M.um - 0.06, sfx: "pop", forca: 0.35 },
  { t: HIT, sfx: "baque", forca: 0.55 }, { t: HIT + 0.08, sfx: "tilintar", forca: 0.4 }, { t: C.p19, sfx: "porta", forca: 0.35 }, { t: M.volto, sfx: "coral_brilho", forca: 0.45 },
];
