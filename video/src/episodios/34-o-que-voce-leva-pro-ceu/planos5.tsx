// Ep. 34 — PARTE 5, item 3 "SEU NOME" (I3–I3g): o crachá que passa · o rico sem nome e o mendigo LÁZARO no portão · aqui × no céu · o que FICA · o pastor chama pelo nome.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Vassoura4b, Balde4 } from "../32-o-que-jesus-ta-fazendo-agora/elenco4";
import { Ovelhinha33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Banquete5, Cachorro5, Celular5, Corredor5, CrachaCargo5, CrachaSeu5, Pao5, PlacaFamilia5, Prato5, Sentado5 } from "./elenco5";
import { ANDRE34, Balao, Campo27, Carimbo34, Casarao34, Ceu32, ChaoNuvem, DORCAS34, Esteira34, FundoRaios, GREGOS34, J27, JESUS2, LAZARO34, Lupa26, Mala34, Nome34, Placa, RaioX34, Ref26, RICO34, Sala33, Tio, VIUVAS34 } from "./kit34";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  tres: w("I3", "Três"), leva: w("I3", "leva"), seu: w("I3", "seu"), nome: w("I3", "nome"),
  contou: w("I3b", "contou"), rico: w("I3b", "rico"), festa: w("I3b", "Festa"), dia: w("I3b", "dia"), roupa: w("I3b", "roupa"), e: w("I3b", "E"), portao: w("I3b", "portão"), mendigo: w("I3b", "mendigo"),
  procura: w("I3c", "procura"), rico2: w("I3c", "rico"), nao: w("I3c", "Não"), tem: w("I3c", "tem"), jesus: w("I3c", "Jesus"), falou: w("I3c", "falou"),
  emend: w("I3d", "E"), laz: w("I3d", "Lázaro"), emn: w("I3d", "Em"), parab: w("I3d", "parábola"), nomep: w("I3d", "nome"), nessa: w("I3d", "Nessa"), deu: w("I3d", "deu"), foi: w("I3d", "foi"), mend2: w("I3d", "mendigo", 2),
  aqui: w("I3e", "Aqui"), sabia: w("I3e", "sabia"), orico: w("I3e", "rico"), ninguem: w("I3e", "ninguém"), portao2: w("I3e", "portão"), ceu: w("I3e", "céu"), contrario: w("I3e", "contrário"),
  cargo: w("I3f", "cargo"), fica1: w("I3f", "fica"), seguidor: w("I3f", "seguidor"), fica2: w("I3f", "fica", 2), sobre: w("I3f", "sobrenome"), fica3: w("I3f", "fica", 3),
  talvez: w("I3g", "Talvez"), trab: w("I3g", "trabalha"), ning2: w("I3g", "ninguém"), nome2: w("I3g", "nome"), joao: w("I3g", "João"), chama: w("I3g", "chama"), ovelhas: w("I3g", "ovelhas"), pelo: w("I3g", "pelo"), oseu: w("I3g", "O", 3), ja: w("I3g", "já"), sabe2: w("I3g", "sabe", 2), falar: w("I3g", "falar"),
};
const C = {
  p1: INI.i3, p2: D(M.seu - 0.2), p3: D(M.contou - 0.08), p4: D(M.festa - 0.08), p5: D(M.e - 0.08), p6: D(M.procura - 0.12), p7: D(M.nao - 0.14), p8: D(M.emend - 0.08), p9: D(M.emn - 0.1),
  p10: D(M.parab - 0.12), p11: D(M.nessa - 0.08), p12: D(M.aqui - 0.08), p13: D(M.ninguem - 0.22), p14: D(M.ceu - 0.2), p15: D(M.cargo - 0.14), p16: D(M.seguidor - 0.2), p17: D(M.sobre - 0.2),
  p18: D(M.talvez - 0.08), p19: D(M.ning2 - 0.08), p20: D(M.joao - 0.1), p21: D(M.oseu - 0.08),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const VERDE = { cor: "#9fbf7a", cor2: "#7a9c56" };

// ---------------------------------------------------------------- P1 — a mala verde "3" abre: o crachá sobe brilhando
const c1 = (a: number) => { const cai = salta(a, C.p1 + 0.05, 0.35, 1.3), t = M.tres + 0.22, ab = Easing.out(Easing.back(1.3))(k01(a, t, t + 0.3)), sobe = salta(a, t + 0.18, 0.42, 1.5); return <V>
  <Ceu32 a={a} /><Luz x={1220} y={420} rx={620} ry={480} /><ChaoNuvem y={900} a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(1220 ${lerp(-60, 990, Math.min(1, cai))}) scale(1.6)`}><Mala34 {...VERDE} aberta={ab} adesivo="3" /></g>
    <Ov id="p5o1" a={a} k={1} x={430} y={1150} s={2.5} expr={ab > 0.5 ? "ri" : "surpresa"} vira={0.6} olho={[22, lerp(8, -10, sobe)]} pulo={ab > 0.5 ? 16 * abs(s_((a - t) * 7)) : 0} maoE={ab > 0.5 ? [-96, -185] : [-60, -90]} maoD={ab > 0.5 ? [116, -180] : [70, -90]} />
    {sobe > 0 && <g transform={`translate(1220 ${lerp(640, 345, sobe) + 8 * s_(a * 4)})`}><Luz x={0} y={0} rx={330} ry={230} o={0.9} cor="#fff1a8" /><g transform={`scale(${sobe})`}><CrachaSeu5 s={1.25} rot={3 * s_(a * 3)} /></g></g>}
  </g>
  <Poeira a={a} de={C.p1 + 0.3} x={1220} y={1000} s={2} />
  {sobe > 0.5 && <Brilhos a={a} pts={[[850, 300, 40], [1600, 250, 34], [1620, 560, 26], [860, 560, 28]]} />}
</V>; };
// ---------------------------------------------------------------- P2 — o nome PASSA
const c2 = (a: number) => { const ok = M.nome - 0.04, x = lerp(-430, 0, Easing.out(Easing.cubic)(k01(a, C.p2 - 0.1, ok))); return <V>
  <Ceu32 a={a} /><ChaoNuvem y={900} a={a} />
  <g filter="url(#t2)"><g transform="translate(1180 930) scale(1.4)"><Esteira34 a={a} vel={1.6} /><RaioX34 parte="fundo" luz={a >= ok ? 1 : 0} a={a} /><g transform={`translate(${x} -112)`}><CrachaSeu5 s={0.85} /></g><RaioX34 parte="frente" luz={a >= ok ? 1 : 0} a={a} /></g>
    <Ov id="p5o2" a={a} k={1} x={340} y={1200} s={2.5} expr={a >= ok ? "ri" : "surpresa"} vira={0.6} olho={[22, -6]} pulo={a >= ok ? 22 * abs(s_((a - ok) * 9)) : 0} maoE={[-84, -190]} maoD={[110, -185]} /></g>
  {a >= ok && <Impacto a={a} de={ok} x={1180} y={180} r={220} n={10} />}
</V>; };
// ---------------------------------------------------------------- P3 — o homem muito rico (festa, mesa cheia)
const c3 = (a: number) => { const r = salta(a, M.rico - 0.15, 0.3, 1.5); return <V>
  <Casarao34 id="p5c3" a={a} />
  <g filter="url(#t2)">
    <Ps id="p5r3" a={a} k={2} x={1300} y={1200} s={2.5} {...RICO34} expr="sorri" vira={-0.2} incl={3 * s_(a * 3)} maoE={[-112, -215 - 20 * r]} maoD={[108, -190 - 10 * s_(a * 8)]} frente={<g><path d="M-34 -236 Q0 -168 34 -236" fill="none" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M-34 -236 Q0 -168 34 -236" fill="none" stroke="#ffd45a" strokeWidth={8} strokeLinecap="round" /><circle cy={-196} r={14} fill="#e2453a" stroke={L} strokeWidth={4} /></g>} />
    <g transform="translate(1270 870)"><Banquete5 a={a} /></g>
    <Ov id="p5o3" a={a} k={1} x={390} y={1180} s={2.4} expr="surpresa" vira={0.6} olho={[22, -8]} incl={4} maoE={[-60, -90]} maoD={[118, -140 + 5 * s_(a * 5)]} objD={<g transform="translate(34 -14)"><ellipse rx={66} ry={15} fill="#cfd6da" stroke={L} strokeWidth={4.5} /><g transform="translate(0 -20)"><Pao5 s={0.7} /></g></g>} />
  </g>
  <Brilhos a={a} pts={r > 0.5 ? [[1030, 420, 32], [1590, 380, 36], [1640, 700, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- P4 — festa todo dia, roupa cara
const c4 = (a: number) => { const dias = ["SEG", "TER", "QUA"], t0 = M.festa - 0.06, i = Math.max(0, Math.min(2, Math.floor((a - t0) / 0.34))), vira = a > M.roupa ? 1 : salta(a, t0 + i * 0.34, 0.2, 2), ro = a > M.roupa - 0.12, gira = s_(a * 7); return <V>
  <FundoRaios a={a} cx={1240} cy={520} />
  {Array.from({ length: 34 }, (_, n) => <rect key={n} x={(n * 317) % 1900} y={((n * 143 + a * (240 + (n % 5) * 40)) % 1200) - 60} width={22} height={34} rx={6} fill={["#e2705a", "#7fb3c8", "#f2c94c", "#9fbf7a", "#b98bb0"][n % 5]} stroke={L} strokeWidth={3.5} transform={`rotate(${a * 180 + n * 40} ${(n * 317) % 1900 + 11} ${((n * 143 + a * (240 + (n % 5) * 40)) % 1200) - 43})`} />)}
  <g filter="url(#t2)">
    <Ps id="p5r4" a={a} k={2} x={1260} y={1420} s={3.1} {...RICO34} expr="sorri" vira={0.25 * gira} incl={4 * gira} maoE={ro ? [-124, -170] : [-112, -236 + 14 * gira]} maoD={ro ? [124, -170] : [112, -236 - 14 * gira]} frente={<g><path d="M-36 -238 Q0 -156 36 -238" fill="none" stroke={L} strokeWidth={16} strokeLinecap="round" /><path d="M-36 -238 Q0 -156 36 -238" fill="none" stroke="#ffd45a" strokeWidth={9} strokeLinecap="round" /><circle cy={-188} r={16} fill="#e2453a" stroke={L} strokeWidth={4} />{[-1, 1].map((l) => <path key={l} d={`M${l * 50} -56 L${l * 8} -40`} stroke="#ffd45a" strokeWidth={9} strokeLinecap="round" />)}</g>} />
    <g transform={`translate(600 450) rotate(-4) scale(${0.9 + 0.1 * vira} ${0.3 + 0.7 * vira})`}><path d="M-170 -180 L170 -184 L174 170 L-166 174 Z" fill="#fffaf0" {...J27} strokeWidth={7} /><path d="M-170 -180 L170 -184 L171 -96 L-169 -92 Z" fill="#c8392b" {...J27} strokeWidth={6} />{[-90, 90].map((x) => <path key={x} d={`M${x} -210 L${x} -160`} stroke={L} strokeWidth={18} strokeLinecap="round" />)}<text y={46} fontFamily={FONTE.titulo} fontSize={150} fill={L} textAnchor="middle">{dias[i]}</text><g transform="translate(0 112)">{[-70, 0, 70].map((x, n) => <path key={x} d={`M${x} -30 l9 20 l22 3 l-16 15 l4 22 l-19 -11 l-19 11 l4 -22 l-16 -15 l22 -3 Z`} fill={["#f2c94c", "#e2705a", "#7fb3c8"][n]} {...J27} />)}</g></g>
    <Ov id="p5o4" a={a} k={1} x={400} y={1270} s={2.1} expr={ro ? "surpresa" : "ri"} vira={0.6} olho={[22, -14]} pulo={16 * abs(s_(a * 8))} maoE={[-96, -176]} maoD={[108, -172]} />
  </g>
  {ro && <Brilhos a={a} pts={[[940, 560, 44], [1620, 520, 40], [1560, 850, 30], [960, 860, 34], [1700, 260, 26]]} />}
</V>; };
// ---------------------------------------------------------------- P5 — e no portão, um mendigo (a câmera desce da festa pro portão)
const c5 = (a: number) => { const k = suave(a, C.p5 + 0.15, M.portao + 0.25), s = lerp(1.04, 1.45, k), cx = lerp(960, 1010, k), cy = lerp(470, 830, k), pa = suave(a, M.mendigo - 0.2, M.mendigo + 0.35), rl = a > M.mendigo + 0.3; return <V>
  <g transform={`translate(960 540) scale(${s}) translate(${-cx} ${-cy})`}>
    <Casarao34 id="p5c5" a={a} />
    <g filter="url(#t2)">
      <Sentado5 id="p5l5" a={a} k={3} x={1100} y={1040} s={1.5} {...LAZARO34} expr={rl ? "sorri" : "triste"} vira={-0.5} incl={-4} maoE={[lerp(-40, -92, pa), lerp(-140, -156, pa)]} maoD={[40, -140]} />
      <g transform="translate(1340 1048)"><Cachorro5 a={a} s={1.05} /></g>
      <g transform="translate(985 1075)"><Prato5 /></g>
      <Ov id="p5o5" a={a} k={1} x={690} y={1062} s={1.45} expr="doce" vira={0.6} olho={[22, -8]} maoE={[-60, -80]} maoD={[lerp(60, 126, pa), lerp(-70, -142, pa)]} objD={<g transform="translate(24 -8)"><Pao5 s={0.75} /></g>} />
    </g>
  </g>
  <Ref26 x={1560} y={140} txt="LUCAS 16" s={1.15 * salta(a, M.portao - 0.02, 0.3)} rot={3} />
</V>; };
// ---------------------------------------------------------------- P6 — procura o nome do rico: crachá com "?"
const c6 = (a: number) => { const v = s_(a * 3.6), lx = 1090 + 26 * v, ly = 742 + 8 * s_(a * 5); return <V>
  <Sala33 janela={null} cor={["#f3e3f0", "#e7cfe4"]} />
  <g filter="url(#t2)">
    <Ps id="p5r6" a={a} k={2} x={1430} y={1420} s={3.0} {...RICO34} expr="espanto" vira={-0.4} incl={-3} maoE={[-112, -232]} maoD={[60, -130]} />
    <g transform="translate(1090 726) rotate(-4)"><Nome34 s={0.92} /></g>
    <Ov id="p5o6" a={a} k={1} x={560} y={1260} s={2.6} expr="firme" vira={0.6} olho={[22, -10]} incl={6 + 3 * v} maoE={[-60, -96]} maoD={[(lx - 150 - 560) / 2.6, (ly + 167 - 1260) / 2.6]} />
    <g transform={`translate(${lx} ${ly}) scale(-0.9 0.9)`}><Lupa26><g transform="scale(-1 1)"><text y={62} fontFamily={FONTE.titulo} fontSize={180} fill="#c8392b" textAnchor="middle">?</text></g></Lupa26></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — olha até embaixo do tapete: não tem
const c7 = (a: number) => { const l = Easing.out(Easing.back(1.6))(k01(a, C.p7 + 0.02, M.tem)), hx = 1020, hy = lerp(1000, 868, l); return <V>
  <Sala33 janela={430} cor={["#f3e3f0", "#e7cfe4"]} />
  <g filter="url(#t2)">
    <Ps id="p5r7" a={a} k={2} x={1600} y={1090} s={2.0} {...RICO34} expr="triste" vira={-0.5} incl={5 * suave(a, M.jesus, M.falou)} maoE={[-118, lerp(-130, -196, suave(a, M.jesus - 0.1, M.jesus + 0.2))]} maoD={[118, lerp(-130, -196, suave(a, M.jesus - 0.1, M.jesus + 0.2))]} />
    <path d={`M${hx + 40} 1090 L1780 1072 L1680 968 L1180 960 Z`} fill="#6b4329" opacity={0.18} />
    <path d={`M${hx} ${hy} Q1150 ${lerp(960, 930, l)} 1240 958 L1720 962 L1830 1070 L1160 1082 Q1090 ${lerp(1070, 990, l)} ${hx} ${hy} Z`} fill="#d8604a" {...J27} strokeWidth={7} /><path d="M1300 990 L1680 994 L1736 1046 L1290 1052 Z" fill="none" stroke="#f2c94c" strokeWidth={10} strokeLinejoin="round" />
    <Ov id="p5o7" a={a} k={1} x={680} y={1070} s={2.5} expr="surpresa" vira={0.7} olho={[24, 14]} incl={13} maoE={[-70, -76]} maoD={[(hx - 680) / 2.5, (hy - 1070) / 2.5]} />
  </g>
  <Poeira a={a} de={M.tem - 0.1} x={1130} y={1040} s={1.4} />
  <Placa x={1220} y={190} w={560} rot={-3} linhas={[["*NÃO TEM!*", 118]]} s={salta(a, M.tem - 0.1, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P8 — PLANO-CHAVE: o crachá do mendigo vira: LÁZARO
const c8 = (a: number) => { const HIT = M.laz, f = k01(a, HIT - 0.16, HIT + 0.12), on = f > 0.5, sx = Math.max(0.04, abs(Math.cos(Math.PI * f))), p = salta(a, C.p8 + 0.02, 0.3, 1.4); return <V>
  <FundoRaios a={a} cx={1250} cy={480} cor={on ? "#ffe9a8" : "#d5e6e2"} cor2={on ? "#f8d57c" : "#c3dad5"} />
  {on && <Luz x={1260} y={480} rx={720} ry={520} o={0.95} cor="#fffbe0" />}
  <g filter="url(#t2)">
    <Sentado5 id="p5l8" a={a} k={3} x={430} y={1150} s={2.3} {...LAZARO34} expr={on ? "espanto" : "triste"} vira={0.6} incl={on ? 0 : 5} maoE={[-44, -140]} maoD={on ? [96, -196] : [44, -140]} />
    <g transform={`translate(1270 ${lerp(1300, 500, p)}) rotate(${on ? -3 : 3 * s_(a * 9)}) scale(${sx * (on ? 1 + 0.08 * Math.exp(-6 * (a - HIT)) : 1)} 1)`}><Nome34 nome={on ? "LÁZARO" : undefined} ouro={on} s={1.85} /></g>
    <Ov id="p5o8" a={a} k={1} x={1270} y={1120} s={1.6} expr={on ? "ri" : "surpresa"} vira={-0.2} olho={[-8, -20]} pulo={on ? 30 * abs(s_((a - HIT) * 8)) : 0} maoE={on ? [-110, -200] : [-60, -90]} maoD={on ? [110, -200] : [60, -90]} />
  </g>
  {a >= HIT && <Impacto a={a} de={HIT} x={1270} y={500} r={470} n={16} />}
  {on && <Brilhos a={a} pts={[[820, 330, 44], [1740, 300, 48], [1760, 700, 34], [800, 720, 30], [1270, 200, 36]]} />}
</V>; };
// ---------------------------------------------------------------- P9 — close: o rosto dele
const c9 = (a: number) => <V>
  <FundoRaios a={a} cx={1060} cy={460} cor="#ffe9a8" cor2="#f8d57c" /><Luz x={1060} y={470} rx={560} ry={500} cor="#fffbe0" />
  <g filter="url(#t2)">
    <Ps id="p5l9" a={a} k={3} x={1060} y={1700} s={4.1} {...LAZARO34} expr="sorri" vira={-0.15} incl={3 * s_(a * 2)} lagrima={k01(a, C.p9, C.p9 + 1.1)} maoE={[-10, -174]} maoD={[60, -120]} />
    <Ov id="p5o9" a={a} k={1} x={400} y={1220} s={2.4} expr="doce" vira={0.7} olho={[22, -16]} incl={-5} maoE={[-30, -130]} maoD={[30, -130]} />
  </g>
  <Brilhos a={a} pts={[[650, 330, 36], [1520, 300, 42], [1600, 700, 30]]} />
</V>;
// ---------------------------------------------------------------- P10 — em nenhuma outra parábola: quadrinhos no varal, só um tem nome
const Quadro: React.FC<{ a: number; n: number; t0: number; x: number; children: React.ReactNode; destaque?: boolean }> = ({ a, n, t0, x, children, destaque }) => { const k = salta(a, t0, 0.28, 1.6); return k <= 0 ? null : <g transform={`translate(${x} 470) rotate(${2.2 * s_(a * 2.2 + n * 1.7)}) scale(${k})`}>
  {destaque && <Luz x={0} y={70} rx={270} ry={370} o={0.95} cor="#fff1a8" />}
  <rect x={-172} y={-190} width={344} height={390} fill="#fffaf0" {...J27} strokeWidth={6} />
  <clipPath id={`p5q${n}`}><rect x={-152} y={-170} width={304} height={350} /></clipPath>
  <g clipPath={`url(#p5q${n})`}><rect x={-152} y={-170} width={304} height={350} fill="#bfe0ec" /><path d="M-160 90 Q-40 40 60 80 T170 70 L170 190 L-160 190 Z" fill="#a9c77f" {...J27} />{children}</g>
  <rect x={-152} y={-170} width={304} height={350} fill="none" {...J27} />
  <path d="M-16 -212 L16 -212 L12 -166 L-12 -166 Z" fill="#c98f5a" {...J27} />
  <g transform={`translate(0 ${292 + (destaque ? -6 * abs(s_(a * 7)) : 0)}) rotate(${destaque ? -3 : 0})`}>{destaque ? <Nome34 ouro nome="LÁZARO" s={0.82} /> : <Nome34 s={0.62} />}</g>
</g>; };
const c10 = (a: number) => { const t = C.p10, T4 = M.nomep - 0.1, XS = [530, 915, 1300, 1700]; return <V>
  <Sala33 janela={null} />
  <path d="M-200 262 Q960 330 2120 262" fill="none" stroke={L} strokeWidth={9} />
  <g filter="url(#t2)">
    <Quadro a={a} n={0} t0={t} x={XS[0]}><Ps id="p5q0p" a={a} k={4} x={-40} y={170} s={0.8} {...ANDRE34} expr="sorri" vira={0.5} maoD={[112, -200]} maoE={[-30, -130]} />{[[70, -20], [96, 14], [116, 52], [60, 34], [124, -4]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y + 8 * s_(a * 6 + i)} rx={9} ry={13} fill="#f2c94c" stroke={L} strokeWidth={3} />)}</Quadro>
    <Quadro a={a} n={1} t0={t + 0.14} x={XS[1]}><Ps id="p5q1a" a={a} k={4} x={-52} y={180} s={0.82} {...GREGOS34[1]} expr="olhos-fechados" vira={0.6} incl={9} maoD={[96, -176]} maoE={[-30, -140]} /><Ps id="p5q1b" a={a} k={5} x={54} y={180} s={0.86} {...VIUVAS34[0]} mulher={false} cabeca="turbante" barba="longa" barbaCor="#d9d4ca" expr="olhos-fechados" vira={-0.6} incl={-9} maoE={[-96, -172]} maoD={[30, -140]} /></Quadro>
    <Quadro a={a} n={2} t0={t + 0.28} x={XS[2]}><Sentado5 id="p5q2b" a={a} k={5} x={62} y={172} s={0.66} {...GREGOS34[0]} expr="triste" vira={-0.6} maoE={[-40, -140]} maoD={[40, -140]} /><Ps id="p5q2a" a={a} k={4} x={-56} y={176} s={0.8} {...DORCAS34} mulher={false} cabeca="turbante" barba="curta" barbaCor="#5a3923" expr="sorri" vira={0.6} incl={8} maoD={[108, -150]} maoE={[-30, -140]} /></Quadro>
    <Quadro a={a} n={3} t0={T4} x={XS[3]} destaque={a > T4}><path d="M-70 180 L-70 -80 Q0 -130 70 -80 L70 180" fill="#e6cfa0" {...J27} />{[-40, -10, 20, 50].map((x) => <path key={x} d={`M${x} -96 L${x} 180`} stroke={L} strokeWidth={7} />)}<Sentado5 id="p5q3" a={a} k={3} x={0} y={172} s={0.95} {...LAZARO34} expr="sorri" vira={-0.2} maoE={[-40, -140]} maoD={[40, -140]} /></Quadro>
    <Ov id="p5o10" a={a} k={1} x={180} y={1040} s={1.9} expr={a > T4 ? "ri" : "surpresa"} vira={0.7} olho={[24, -14]} pulo={a > T4 ? 18 * abs(s_((a - T4) * 8)) : 0} maoE={[-60, -90]} maoD={[122, -184 + 6 * s_(a * 6)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — nessa, ele deu: Jesus prende o crachá em Lázaro
const c11 = (a: number) => { const d = suave(a, C.p11 + 0.05, M.deu + 0.1), on = a >= M.deu + 0.1, ab = suave(a, M.foi - 0.1, M.mend2); const bx = lerp(1210, 900, d), by = lerp(780, 872, d); return <V>
  <Ceu32 a={a} quente /><Luz x={1100} y={460} rx={760} ry={560} /><ChaoNuvem y={930} a={a} />
  <g filter="url(#t2)">
    <Ps id="p5l11" a={a} k={3} x={880} y={1340} s={2.65} {...LAZARO34} expr={ab > 0.6 ? "olhos-fechados" : "sorri"} vira={0.6} incl={6 * ab} maoE={[-70, -130]} maoD={[lerp(60, 36, ab), lerp(-130, -196, ab)]} />
    <Ps id="p5j11" a={a} k={2} x={1470} y={1370} s={2.9} {...JESUS2} expr="sorri" vira={-0.6} incl={-6} boca={0} maoE={[(bx + 120 - 1470) / 2.9, (by - 1370) / 2.9]} maoD={[60, -130]} />
    <g transform={`translate(${bx} ${by}) rotate(-4)`}><Nome34 ouro nome="LÁZARO" s={0.62} /></g>
    <Ov id="p5o11" a={a} k={1} x={350} y={1200} s={2.3} expr={on ? "ri" : "doce"} vira={0.7} olho={[22, -14]} pulo={on ? 14 * abs(s_((a - M.deu) * 8)) : 0} maoE={[-84, -180]} maoD={[108, -176]} />
  </g>
  {on && <Brilhos a={a} pts={[[640, 420, 36], [1160, 300, 40], [1780, 420, 32], [600, 760, 26]]} />}
</V>; };
// ---------------------------------------------------------------- P12 — aqui, todo mundo sabia quem era o rico
const Fa: React.FC<{ a: number; id: string; x: number; y: number; s: number; p: Partial<React.ComponentProps<typeof Ps>>; lado: 1 | -1; i: number }> = ({ a, id, x, y, s, p, lado, i }) => { const b = s_(a * 9 + i * 2); return <Ps id={id} a={a} k={i + 4} x={x} y={y - 10 * abs(b)} s={s} {...p} expr="sorri" vira={0.7 * lado} maoD={lado > 0 ? [112, -255 + 18 * b] : [50, -130]} maoE={lado < 0 ? [-112, -255 + 18 * b] : [-50, -130]} />; };
const c12 = (a: number) => <V>
  <Casarao34 id="p5c12" a={a} />
  <g filter="url(#t2)">
    <Fa a={a} id="p5f1" x={700} y={1190} s={2.0} p={VIUVAS34[1]} lado={1} i={0} />
    <Fa a={a} id="p5f2" x={1720} y={1190} s={2.0} p={ANDRE34} lado={-1} i={1} />
    <Ps id="p5r12" a={a} k={2} x={1220} y={1225} s={2.45} {...RICO34} expr="sorri" vira={0.3 * s_(a * 2)} maoE={[-86, -140]} maoD={[108, -250 + 14 * s_(a * 7)]} frente={<g><path d="M-34 -236 Q0 -168 34 -236" fill="none" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M-34 -236 Q0 -168 34 -236" fill="none" stroke="#ffd45a" strokeWidth={8} strokeLinecap="round" /></g>} />
    <Fa a={a} id="p5f3" x={920} y={1330} s={1.9} p={GREGOS34[0]} lado={1} i={2} />
    <Fa a={a} id="p5f4" x={1530} y={1330} s={1.9} p={VIUVAS34[3]} lado={-1} i={3} />
    <Ov id="p5o12" a={a} k={1} x={270} y={1130} s={1.9} expr="surpresa" vira={-0.6} olho={[-20, 8]} maoE={[-118, -110]} maoD={[50, -90]} />
  </g>
  <Placa x={1220} y={170} w={420} rot={-2} linhas={[["*AQUI*", 130]]} s={salta(a, C.p12 + 0.12, 0.25)} />
  <Brilhos a={a} pts={a > M.orico - 0.3 ? [[1010, 480, 34], [1440, 460, 40], [1230, 350, 28]] : []} />
</V>;
// ---------------------------------------------------------------- P13 — ninguém sabia quem era o do portão: passam sem olhar
const c13 = (a: number) => { const u = a - C.p13; return <V>
  <Casarao34 id="p5c13" a={a} festa={false} />
  <g filter="url(#t2)">
    {[[VIUVAS34[2], 420, 210], [GREGOS34[1], 960, 250], [DORCAS34, 1500, 190]].map(([p, x0, v], i) => <Ps key={i} id={`p5pa${i}`} a={a} k={i + 4} x={(x0 as number) + u * (v as number)} y={960 - 14 * abs(s_(a * 8 + i))} s={1.75} {...(p as object)} expr="olhos-fechados" vira={0.9} incl={-4} maoE={[-60 + 24 * s_(a * 8 + i), -130]} maoD={[60 + 24 * s_(a * 8 + i), -130]} />)}
    <Sentado5 id="p5l13" a={a} k={3} x={1070} y={1110} s={2.2} {...LAZARO34} expr="triste" vira={-0.3} incl={-5} maoE={[-40, -140]} maoD={[40, -140]} />
    <g transform="translate(1440 1112)"><Cachorro5 a={a} s={1.4} /></g>
    <g transform="translate(800 1070)"><Prato5 s={1.3} /></g>
    <Ov id="p5o13" a={a} k={1} x={470} y={1140} s={2.1} expr="triste" vira={0.6} olho={[22, -10]} incl={5} maoE={[-60, -90]} maoD={[120, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — no céu, era o contrário (tela dividida)
const c14 = (a: number) => { const d = suave(a, C.p14, C.p14 + 0.3), ch = salta(a, M.contrario - 0.3, 0.3, 1.5); return <V>
  <clipPath id="p5esq"><rect x={-200} y={-200} width={1160} height={1500} /></clipPath><clipPath id="p5dir"><rect x={960} y={-200} width={1200} height={1500} /></clipPath>
  <g clipPath="url(#p5esq)">
    <Casarao34 id="p5c14" a={a} festa />
    <g filter="url(#t2)">
      <Ps id="p5r14" a={a} k={2} x={560} y={1120} s={1.8} {...RICO34} expr="sorri" maoE={[-90, -140]} maoD={[106, -240]} />
      {a > M.contrario - 0.3 && <g transform={`translate(560 830) rotate(-4) scale(${salta(a, M.contrario - 0.3, 0.3, 1.8)})`}><Nome34 s={0.56} /></g>}
      <Fa a={a} id="p5g1" x={250} y={1170} s={1.6} p={VIUVAS34[1]} lado={1} i={0} />
      <Fa a={a} id="p5g2" x={830} y={1170} s={1.6} p={ANDRE34} lado={-1} i={1} />
    </g>
  </g>
  <g clipPath="url(#p5dir)" transform={`translate(${960 * (1 - d)} 0)`}>
    <Ceu32 a={a} quente /><Luz x={1440} y={620} rx={520} ry={500} /><ChaoNuvem y={940} a={a} />
    <g filter="url(#t2)">
      <Ps id="p5an1" a={a} k={5} x={1140} y={1140} s={1.6} {...VIUVAS34[0]} aureola asas tunica="#fffaf0" cabeca="nenhum" cabeloTipo="longo" expr="sorri" vira={0.6} maoD={[104, -262]} maoE={[-80, -240 + 16 * s_(a * 9)]} />
      <Ps id="p5an2" a={a} k={6} x={1770} y={1140} s={1.6} {...GREGOS34[1]} aureola asas barba="nenhuma" expr="sorri" vira={-0.6} maoE={[-104, -262]} maoD={[80, -240 + 16 * s_(a * 9 + 2)]} />
      <Ps id="p5l14" a={a} k={3} x={1455} y={1150} s={1.85} {...LAZARO34} tunica="#fffaf0" expr={ch > 0.5 ? "sorri" : "espanto"} vira={0} maoE={[-70, -150]} maoD={[70, -150]} />
      <g transform={`translate(1455 ${360 + 8 * s_(a * 5)}) scale(${ch})`}><path d="M-330 -80 Q0 -110 330 -80 L314 80 Q0 50 -314 80 Z" fill="#c8392b" {...J27} strokeWidth={8} /><text y={38} fontFamily={FONTE.titulo} fontSize={132} fill="#fffaf0" stroke={L} strokeWidth={9} paintOrder="stroke" textAnchor="middle">LÁZARO!</text></g>
      <Ov id="p5o14" a={a} k={1} x={1620} y={1110} s={1.25} expr="ri" pulo={30 * abs(s_(a * 8))} maoE={[-100, -200]} maoD={[100, -200]} />
    </g>
  </g>
  <path d="M960 -200 L960 1300" stroke={L} strokeWidth={22} /><path d="M960 -200 L960 1300" stroke="#fffaf0" strokeWidth={10} />
  <Placa x={480} y={340} w={360} rot={-2} linhas={[["AQUI", 96]]} />
  <Placa x={1440} y={140} w={480} rot={2} linhas={[["*NO CÉU*", 96]]} s={salta(a, M.ceu - 0.08, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P15–P17 — o que FICA (raio-X vermelho)
const fica = (n: 0 | 1 | 2) => { const t0 = [C.p15, C.p16, C.p17][n], bat = [M.fica1, M.fica2, M.fica3][n] - 0.03; return (a: number) => { const x = lerp(-470, 0, Easing.out(Easing.cubic)(k01(a, t0 - 0.12, t0 + 0.34))), no = a >= bat - 0.28; return <V>
  <Ceu32 a={a} /><ChaoNuvem y={900} a={a} />
  <g filter="url(#t2)"><g transform="translate(1180 955) scale(1.45)"><Esteira34 a={a} vel={a > bat ? -1 : 1.4} /><RaioX34 parte="fundo" luz={no ? -1 : 0} a={a} /><g transform={`translate(${x} -14) scale(0.98)`}>{n === 0 ? <CrachaCargo5 /> : n === 1 ? <Celular5 a={a} /> : <PlacaFamilia5 />}</g><RaioX34 parte="frente" luz={no ? -1 : 0} a={a} /></g>
    <Ov id={`p5o1${5 + n}`} a={a} k={1} x={330} y={1240} s={2.55} ss={amassa(a, [bat], 0.1, 0.3)} expr={a >= bat ? "firme" : "surpresa"} vira={0.6} olho={[22, -6]} incl={a >= bat ? 5 * s_((a - bat) * 16) : 0} maoE={[-60, -96]} maoD={a >= bat ? [118, -200] : [100, -150]} /></g>
  <g transform="translate(1600 420)"><Carimbo34 k={k01(a, bat - 0.07, bat + 0.07)} txt="FICA" s={1.45} rot={-12} /></g>
</V>; }; };
// ---------------------------------------------------------------- P18 — onde você trabalha: passam sem olhar
const UNIF = { tunica: "#6f9f9a" };
const Bone: React.FC = () => <g><path d="M-54 -322 C-54 -372 54 -372 54 -322 Q0 -340 -54 -322 Z" fill="#3f6f6a" {...J27} /><path d="M20 -332 Q60 -338 78 -318 Q48 -314 22 -320 Z" fill="#3f6f6a" {...J27} /></g>;
const c18 = (a: number) => { const u = a - C.p18, v = s_(a * 4.5); return <V>
  <Corredor5 />
  <g filter="url(#t2)">
    {[[ANDRE34, 1500, -330, "#8a8fb8"], [DORCAS34, 2060, -370, "#c77f8f"]].map(([p, x0, vel, cor], i) => <Ps key={i} id={`p5w${i}`} a={a} k={i + 5} x={(x0 as number) + u * (vel as number)} y={950 - 14 * abs(s_(a * 8 + i))} s={1.75} {...(p as object)} tunica={cor as string} expr="calmo" vira={-0.9} maoE={[-60 + 24 * s_(a * 8), -140]} maoD={[24, -170]} objD={<rect x={-14} y={-34} width={30} height={48} rx={6} fill="#3d3648" {...J27} />} />)}
    <g transform={`translate(${920 + 40 * v} 1070) scale(1.45)`}><Vassoura4b /></g>
    <Tio id="p5t18" a={a} k={2} x={700} y={1090} s={2.25} {...UNIF} expr="calmo" vira={0.5} incl={5 + 2 * v} maoD={[(920 + 40 * v - 700) / 2.25, -168]} maoE={[(920 + 40 * v - 700) / 2.25 - 8, -108]} frente={<Bone />} />
    <Ov id="p5o18" a={a} k={1} x={300} y={1110} s={1.7} expr="triste" vira={0.6} olho={[22, -10]} maoE={[-60, -90]} maoD={[96, -112]} objD={<g transform="translate(14 74) scale(0.55)"><Balde4 /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — ninguém sabe o seu nome
const c19 = (a: number) => { const u = a - C.p19; return <V>
  <Corredor5 />
  <g filter="url(#t2)">
    {[[GREGOS34[0], 1500, -520], [VIUVAS34[1], 2100, -620]].map(([p, x0, vel], i) => <g key={i} opacity={0.55}><Ps id={`p5x${i}`} a={a} k={i + 5} x={(x0 as number) + u * (vel as number)} y={1010 - 16 * abs(s_(a * 9 + i))} s={1.9} {...(p as object)} expr="olhos-fechados" vira={-0.9} maoE={[-70, -130]} maoD={[50, -130]} /></g>)}
    <Tio id="p5t19" a={a} k={2} x={1140} y={1610} s={3.7} {...UNIF} expr="triste" vira={-0.1} incl={6 * suave(a, C.p19, M.nome2)} maoE={[-70, -100]} maoD={[70, -100]} frente={<g><Bone /><g transform="translate(0 -168) rotate(-4)"><Nome34 s={0.27} /></g></g>} />
    <Ov id="p5o19" a={a} k={1} x={380} y={1200} s={2.3} expr="triste" vira={0.7} olho={[24, -18]} incl={-6} maoE={[-30, -120]} maoD={[30, -120]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — João 10:3: o pastor chama pelo nome
const c20 = (a: number) => { const u = suave(a, M.pelo - 0.3, M.pelo + 0.4); return <V>
  <Campo27 id="p5p20" /><Luz x={1460} y={430} rx={480} ry={430} />
  <g filter="url(#t2)">
    {[[140, 840, 0.95], [420, 800, 0.85], [690, 850, 1.05], [960, 810, 0.9], [1130, 900, 1.1], [1850, 860, 1.0]].map(([x, y, s], i) => { const t = M.chama + i * 0.2, h = a > t ? 46 * abs(s_(Math.min(Math.PI, (a - t) * 8))) : 0; return <g key={i} transform={`translate(${x} ${y - h})`}><Ovelhinha33 a={a} f={i * 1.7} s={s * 1.3} vira={x > 1500 ? -1 : 1} />{a > t && a < t + 0.5 && <g transform="translate(70 -220)" stroke={L} strokeWidth={8} strokeLinecap="round"><path d="M0 0 L0 -44 M26 10 L52 -20 M-26 10 L-52 -20" /></g>}</g>; })}
    <Ps id="p5j20" a={a} k={2} x={1470} y={1330} s={2.85} {...JESUS2} expr={a < M.pelo ? "fala" : "sorri"} boca={boca(a, "I3g")} vira={-0.5} incl={-5} maoE={[-118, -196 + 12 * s_(a * 3)]} maoD={[lerp(66, 30, u), lerp(-128, -170, u)]} cajado />
    <Ov id="p5o20" a={a} k={1} x={lerp(360, 900, u)} y={1160} s={2.0} expr={a > M.chama ? "ri" : "surpresa"} vira={0.6} olho={[22, -12]} pulo={u > 0 && u < 1 ? 50 * abs(s_(u * Math.PI * 3)) : 10 * abs(s_(a * 7))} maoE={[-96, -176]} maoD={[114, -176]} />
  </g>
  <Ref26 x={1110} y={170} txt="JOÃO 10:3" s={1.4 * salta(a, M.joao + 0.05, 0.3)} rot={-3} />
</V>; };
// ---------------------------------------------------------------- P21 — o seu… ele já sabe falar
const c21 = (a: number) => { const t = M.ja - 0.1, on = a >= t, c = salta(a, M.falar - 0.2, 0.32, 1.6), y = suave(a, t, t + 0.35); return <V>
  <FundoRaios a={a} cx={1500} cy={500} cor={on ? "#ffe9a8" : "#d5e6e2"} cor2={on ? "#f8d57c" : "#c3dad5"} /><Luz x={1500} y={500} rx={620} ry={560} cor="#fffbe0" /><ChaoNuvem y={940} a={a} />
  <g filter="url(#t2)">
    <Ps id="p5j21" a={a} k={2} x={1490} y={1360} s={2.85} {...JESUS2} expr={a < M.falar + 0.4 ? "fala" : "sorri"} boca={boca(a, "I3g")} vira={-0.5} incl={-5} maoE={[-124, -170]} maoD={[50, -150]} />
    <Tio id="p5t21" a={a} k={3} x={610} y={1400} s={2.85} {...UNIF} expr={on ? "sorri" : "triste"} vira={0.6} incl={lerp(12, -3, y)} maoE={[-56, -110]} maoD={[lerp(56, 30, y), lerp(-110, -200, y)]} frente={<Bone />} />
    {c > 0 && <g transform={`translate(600 900) rotate(-5) scale(${c})`}><Luz x={0} y={0} rx={260} ry={170} o={0.8} cor="#fff1a8" /><Nome34 ouro nome="BETO" s={0.82} /></g>}
    <Ov id="p5o21" a={a} k={1} x={1030} y={1150} s={1.75} expr={on ? "ri" : "doce"} vira={-0.7} olho={[-22, -14]} pulo={c > 0 ? 18 * abs(s_((a - M.falar) * 8)) : 0} maoE={[-90, -170]} maoD={[60, -90]} />
  </g>
  <Balao x={1070} y={250} w={470} h={190} tam={88} ponta={[1385, 500]} txt={["SEU *NOME*"]} s={salta(a, M.oseu + 0.05, 0.28)} />
  {c > 0.5 && <Brilhos a={a} pts={[[240, 520, 38], [960, 620, 30], [330, 900, 28], [1840, 260, 34]]} />}
</V>; };

export const PLANOS_5: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.04, 960, 540, 1100, 540), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 1180, 540), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1180, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1080, 720), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04, 960, 540, 1100, 700), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1200, 500), tremor: (a) => tremor(a, [M.laz + 0.02], 13, 0.35), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.07, 960, 540, 1060, 480), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1200, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 1000, 700), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1200, 600), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.07, 960, 540, 1070, 700), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.03, 960, 540, 960, 600), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 1180, 600), cena: fica(0) },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 1180, 600), cena: fica(1) },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1180, 600), cena: fica(2) },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.07, 960, 540, 1140, 540), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1200, 620), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 900, 620), cena: c21 },
];
export const APOIO_5: Ap[] = [
  { t: M.nome - 0.05, txt: "O SEU *NOME*", ate: M.contou - 0.15 }, { t: M.roupa - 0.05, txt: "FESTA *TODO DIA*", ate: M.e - 0.15 }, { t: M.portao - 0.05, txt: "E UM *MENDIGO*", ate: M.procura - 0.2 }, { t: M.jesus - 0.05, txt: "JESUS *NÃO FALOU*", ate: M.emend - 0.15 },
  { t: M.nomep - 0.05, txt: "SÓ *UM* GANHOU NOME", ate: M.nessa - 0.15 }, { t: M.foi - 0.05, txt: "FOI PRO *MENDIGO*", ate: M.aqui - 0.15 }, { t: M.ninguem - 0.05, txt: "E O DO *PORTÃO?*", ate: M.ceu - 0.25 }, { t: M.contrario - 0.05, txt: "ERA O *CONTRÁRIO*", ate: M.cargo - 0.2 },
  { t: M.ning2 - 0.05, txt: "NINGUÉM *SABE?*", ate: M.joao - 0.15 }, { t: M.pelo - 0.05, txt: "ELE CHAMA *PELO NOME*", ate: M.oseu - 0.15 }, { t: M.ja - 0.05, txt: "ELE *JÁ SABE* FALAR", ate: INI.i4 - 0.15 },
];
export const SFX_5: Sfx[] = [
  { t: C.p1 + 0.3, sfx: "baque", forca: 0.35 }, { t: M.tres + 0.4, sfx: "coral_brilho", forca: 0.35 }, { t: M.nome - 0.04, sfx: "ding", forca: 0.55 }, { t: C.p3, sfx: "multidao", forca: 0.3 }, { t: M.dia - 0.3, sfx: "pagina", forca: 0.35 }, { t: M.roupa, sfx: "tilintar", forca: 0.45 },
  { t: M.portao, sfx: "vento_seco", forca: 0.3 }, { t: M.procura + 0.2, sfx: "pop", forca: 0.35 }, { t: C.p7 + 0.05, sfx: "pano", forca: 0.45 }, { t: M.tem - 0.1, sfx: "boing", forca: 0.35 },
  { t: M.laz - 0.14, sfx: "papel_arranca", forca: 0.4 }, { t: M.laz, sfx: "impacto_luz", forca: 0.6 }, { t: C.p9, sfx: "coral_brilho", forca: 0.4 }, ...[0, 0.14, 0.28].map((d) => ({ t: C.p10 + d, sfx: "pop", forca: 0.3 })), { t: M.nomep - 0.1, sfx: "luz", forca: 0.45 }, { t: M.deu + 0.1, sfx: "sino", forca: 0.4 },
  { t: C.p12, sfx: "multidao", forca: 0.35 }, { t: M.ceu - 0.1, sfx: "luz_passa", forca: 0.45 }, { t: M.contrario - 0.25, sfx: "sinos_alegria", forca: 0.4 },
  { t: M.fica1, sfx: "carimbo", forca: 0.55 }, { t: M.fica2, sfx: "carimbo", forca: 0.55 }, { t: M.fica3, sfx: "carimbo", forca: 0.6 },
  { t: C.p18 + 0.2, sfx: "pano", forca: 0.3 }, { t: M.joao + 0.05, sfx: "pagina", forca: 0.4 }, { t: M.chama, sfx: "sino", forca: 0.3 }, { t: M.oseu + 0.05, sfx: "pop", forca: 0.4 }, { t: M.falar - 0.2, sfx: "coral_brilho", forca: 0.55 },
];
