// Ep. 41 — PARTE 4 (I2–I2i): a mãe de Naim. O lencinho, as duas multidões, "não chora", o enterro que parou, o moço que sentou; hoje, a Bia na rua cheia.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { ANDRE34, Balao, Bia, Campo27, JESUS2, Lupa26, Maca41, MOCO41, Naim41, PEDRO34, POVO35, Rua38, VIUVA41 } from "./kit41";
import { Alcas4, ANTES4, azul, Casco4, Cortejo4, Dedos4, Estrada4, Flor4, L4, Lencinho4, MaosVazias4, MARIDO4, Mochila4, PlacaNaim4, Sombra4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs;
const M = {
  nem: w("I2", "nem"), jesus: w("I2b", "Jesus"), naim: w("I2b", "Naim"), porta: w("I2b", "E"), saindo: w("I2b", "vinha", 2), enterro: w("I2b", "enterro"),
  era: w("I2c", "Era"), ela: w("I2c", "Ela"), marido: w("I2c", "marido"), agora: w("I2c", "Agora"), filho: w("I2c", "filho", 2),
  duas: w("I2d", "Duas"), meio: w("I2d", "E"), jviu: w("I2d", "Jesus"), viu: w("I2d", "viu"),
  ninguem: w("I2e", "Ninguém"), pediu: w("I2e", "pediu"), ele: w("I2e", "Ele"), nao: w("J2", "Não"), encostou: w("I2f", "encostou"), e2: w("I2f", "E"), parou: w("I2f", "parou"),
  falou: w("I2g", "Ele"), moco: w("I2g", "moço"), levanta: w("I2g", "levanta"), e3: w("I2g", "E"), sentou: w("I2g", "sentou"), comecou: w("I2g", "E", 2), falar: w("I2g", "falar"),
  lucas: w("I2h", "Lucas"), detalhe: w("I2h", "detalhe"), entregou: w("I2h", "entregou"), mae: w("I2h", "mãe"),
  voce: w("I2i", "você"), orar: w("I2i", "nem"), so: w("I2i", "Só"), e4: w("I2i", "E"), ve: w("I2i", "vê"), nomeio: w("I2i", "no"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.jesus), p3: c(M.naim), p4: c(M.porta), p5: c(M.saindo), p6: c(M.era), p7: c(M.ela), p8: c(M.agora), p9: c(M.duas), p10: c(M.meio), p11: D(M.jviu - 0.15),
  p12: c(M.ninguem), p14: c(M.ele), p15: c(M.nao), p16: c(M.encostou), p17: c(M.e2), p18: c(M.falou), p19: c(M.e3), p20: c(M.comecou), p21: c(M.lucas), p22: c(M.entregou), p23: c(M.mae),
  p24: c(M.voce), p25: D(M.so - 0.15), p26: c(M.e4), p27: c(M.nomeio),
};
const SENTA = D(M.sentou - 0.3);

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.75 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
const Veu: React.FC<{ o: number; cor?: string }> = ({ o, cor = "#fffdf6" }) => <rect x={-400} y={-400} width={2800} height={1900} fill={cor} opacity={o} />;
const Facho: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => <g opacity={o}><path d={`M${x - w * 0.35} -100 L${x + w * 0.35} -100 L${x + w} ${y} L${x - w} ${y} Z`} fill="#fff3a8" opacity={0.6} /><Luz x={x} y={y - w} rx={w * 1.5} ry={w * 1.7} o={0.85} /></g>;

// 1 — o rosto da viúva; a ovelha estende um lencinho
const c1 = (a: number) => { const k = suave(a, INI.i2 + 0.3, INI.i2 + 1.2), hx = lerp(810, 882, k), hy = lerp(880, 802, k); return <V>
  <Naim41 a={a} /><Veu o={0.35} /><Luz x={1150} y={500} rx={560} ry={520} />
  <g filter="url(#t2)">
    <Ps id="p4a" a={a} k={2} x={1150} y={1424} s={3.2} {...VIUVA41} expr={a > M.nem + 0.3 ? "calmo" : "triste"} vira={-0.4 * k} olho={[-18, 6]} incl={-5 + 3 * k} lagrima={0.35 + 0.25 * s_(a * 1.6)} maoE={[-70, -188]} maoD={[34, -124]} />
    <Ov id="p4o1" a={a} k={1} x={480} y={1180} s={2.4} expr="doce" vira={0.55} incl={4} maoE={[-70, -70]} maoD={[(hx - 480) / 2.4, (hy - 1180) / 2.4]} />
    <Lencinho4 x={hx + 56} y={hy - 4} s={1.15} rot={-10 + 3 * s_(a * 3)} />
    <Casco4 x={hx} y={hy} s={2.2} /><Dedos4 x={944} y={806} s={2.5} rot={-20} />
  </g>
</V>; };
// 2 — Jesus chegando na estrada com gente alegre; ovelha de mochilinha
const c2 = (a: number) => { const d = 190 * suave(a, C.p2, C.p3), pulo = (i: number) => 16 * abs(s_(a * 6.5 + i)); return <V>
  <Campo27 id="p4c2" /><Estrada4 />
  <g filter="url(#t2)">
    {[POVO35[0], POVO35[1], POVO35[4]].map((p, i) => <Ps key={i} id={`p4b${i}`} a={a + i} k={3} x={[40, 250, 450][i] + d} y={940 - pulo(i + 1)} s={1.55} {...p} expr="sorri" vira={0.4} maoE={[-70, -140]} maoD={i === 1 ? [96, -250] : [66, -130]} />)}
    <Ps {...PEDRO34} id="p4b3" a={a} x={620 + d} y={1070 - pulo(2)} s={2.05} expr="sorri" vira={0.45} maoE={[-66, -130]} maoD={[70, -140]} />
    <Ps id="p4j2" a={a} k={2} x={960 + d} y={1240 - pulo(0)} s={2.7} {...JESUS2} expr="sorri" vira={0.4} incl={2} maoE={[-80, -130]} maoD={[80, -140]} />
    <Mochila4 x={1500 + d * 0.6} y={1090 - pulo(3)} s={1.85} />
    <Ov id="p4o2" a={a} k={1} x={1500 + d * 0.6} y={1090 - pulo(3)} s={1.85} expr="ri" vira={0.4} passo={s_(a * 9)} maoE={[-60, -100]} maoD={[112, -180 - 16 * s_(a * 9)]} />
    <Alcas4 x={1500 + d * 0.6} y={1090 - pulo(3)} s={1.85} />
  </g>
</V>; };
// 3 — a placa: NAIM
const c3 = (a: number) => { const b = 4 * s_(a * 5) * Math.exp(-(a - C.p3) * 1.2); return <V>
  <Campo27 id="p4c3" /><Estrada4 /><Luz x={1350} y={520} rx={520} ry={420} o={0.6} />
  <g filter="url(#t2)">
    {[JESUS2, PEDRO34, ANDRE34, POVO35[3], POVO35[1]].map((p, i) => <Ps key={i} id={`p4d${i}`} a={a + i} k={3} x={90 + i * 150 + 90 * suave(a, C.p3, C.p4)} y={870 - 10 * abs(s_(a * 6.5 + i))} s={i === 0 ? 1.35 : 1.15} {...p} expr="sorri" vira={0.45} />)}
    <PlacaNaim4 x={1450} y={1010} bal={b} />
    <Mochila4 x={830} y={1190} s={2.7} />
    <Ov id="p4o3" a={a} k={1} x={830} y={1190} s={2.7} expr="fala" vira={0.5} olho={[22, -14]} incl={5} maoE={[-70, -90]} maoD={[132, -200]} />
    <Alcas4 x={830} y={1190} s={2.7} />
  </g>
</V>; };
// 4 — na porta da cidade: o grupo chega
const c4 = (a: number) => { const d = 150 * suave(a, C.p4, C.p5); return <V>
  <Naim41 a={a} />
  <g filter="url(#t2)">
    {[PEDRO34, POVO35[1], POVO35[0]].map((p, i) => <Ps key={i} id={`p4e${i}`} a={a + i} k={3} x={[330, 170, 10][i] + d} y={950 - i * 22 - 12 * abs(s_(a * 7 + i))} s={1.5} {...p} expr="sorri" vira={0.5} />)}
    <Ps id="p4j4" a={a} k={2} x={520 + d} y={1110 - 12 * abs(s_(a * 7))} s={2.15} {...JESUS2} expr="sorri" vira={0.5} olho={[18, 0]} maoE={[-60, -120]} maoD={[92, -150]} />
    <Mochila4 x={1500} y={1060} s={1.8} />
    <Ov id="p4o4" a={a} k={1} x={1500} y={1060} s={1.8} expr="surpresa" vira={-0.45} olho={[-22, -6]} maoE={[-120, -180 - 10 * s_(a * 6)]} maoD={[60, -80]} />
    <Alcas4 x={1500} y={1060} s={1.8} />
  </g>
</V>; };
// 5 — do arco sai a outra fila, de cabeça baixa
const c5 = (a: number) => { const q = suave(a, C.p5, C.p6 + 0.3); return <V>
  <Naim41 a={a} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3].map((i) => <Ps key={i} id={`p4f${i}`} a={a + i} k={3} x={[800, 920, 1040, 1150][i]} y={lerp(850, 900, q) - (i % 2) * 20 - 6 * abs(s_(a * 4 + i))} s={1.15} {...azul(POVO35[i], i)} expr="triste" incl={-8} vira={-0.2} maoE={[-30, -150]} maoD={[30, -150]} />)}
    <Cortejo4 id="p4g5" a={a} mx={lerp(1260, 1190, q)} my={lerp(800, 850, q)} sm={lerp(0.62, 0.78, q)} s={lerp(1.25, 1.5, q)} />
    <Ps id="p4v5" a={a} k={2} x={lerp(830, 720, q)} y={lerp(1090, 1210, q) - 9 * abs(s_(a * 4))} s={lerp(2, 2.5, q)} {...VIUVA41} expr="triste" incl={-8} vira={-0.2} lagrima={0.5} maoE={[-14, -150]} maoD={[14, -150]} />
    <Ov id="p4o5" a={a} k={1} x={250} y={1100} s={1.95} expr="triste" vira={0.55} olho={[22, -4]} incl={-3 - 7 * q} maoE={[-14, -100]} maoD={[14, -100]} />
  </g>
</V>; };
// 6 — filho único: ela ao lado da maca; a ovelha põe uma flor
const c6 = (a: number) => { const q = suave(a, C.p6 + 0.2, C.p6 + 1.2), hx = lerp(560, 660, q), hy = lerp(600, 735, q), bob = 5 * s_(a * 3.5); return <V>
  <Naim41 a={a} /><Veu o={0.3} /><Luz x={1250} y={420} rx={560} ry={460} o={0.6} />
  <g filter="url(#t2)">
    <Ps id="p4v6" a={a} k={2} x={1340} y={1140 + bob} s={2.75} {...VIUVA41} expr="triste" vira={-0.4} olho={[-14, 14]} incl={-7} lagrima={0.3 + 0.5 * k01(a, C.p6, C.p7)} maoE={[-56, -142]} maoD={[34, -130]} />
    <g transform={`translate(1110 ${905 + bob}) scale(1.55)`}><Maca41 id="p4m6" lenco /></g>
    <Dedos4 x={1184} y={752 + bob} s={2.3} rot={70} />
    <Ov id="p4o6" a={a} k={1} x={390} y={1150} s={2.3} expr="doce" vira={0.55} incl={6} maoE={[-70, -70]} maoD={[(hx - 390) / 2.3, (hy - 1150) / 2.3]} />
    <Flor4 x={hx + 16} y={hy - 62} s={2.3} talo rot={10 + 4 * s_(a * 3)} cor="#f6d365" /><Casco4 x={hx} y={hy} s={2.1} />
  </g>
</V>; };
// 7 e 8 — a lembrança no porta-retrato: primeiro some o marido, depois o filho
const Retrato: React.FC<{ a: number; marido: number; filho: number; triste: boolean }> = ({ a, marido, filho, triste }) => <g transform={`translate(1150 610) rotate(${-1.5 + 0.6 * s_(a * 1.6)})`}>
  <path d="M-455 -385 L455 -391 L461 385 L-449 391 Z" fill="#b07a48" stroke={L4} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-400} y={-330} width={800} height={660} rx={18} fill={triste ? "#dbe3ee" : "#fbe0a8"} stroke={L4} strokeWidth={5} />
  <clipPath id="p4rt"><rect x={-398} y={-328} width={796} height={656} rx={16} /></clipPath>
  <g clipPath="url(#p4rt)">
    <path d="M-400 200 Q0 140 400 210 L400 340 L-400 340 Z" fill={triste ? "#c3cfdd" : "#c9dcae"} stroke={L4} strokeWidth={4} />
    {marido > 0 && <g transform="translate(-245 420) scale(1.75)"><Sombra4 a={a} /></g>}
    <g opacity={1 - marido}><Ps id="p4rm" a={a} k={3} x={-245} y={420} s={1.75} {...MARIDO4} expr="sorri" /></g>
    {filho > 0 && <g transform="translate(245 420) scale(1.6)"><Sombra4 a={a + 1} /></g>}
    <g opacity={1 - filho}><Ps id="p4rf" a={a + 1} k={3} x={245} y={420} s={1.6} {...MOCO41} expr="sorri" /></g>
    <Ps id="p4re" a={a} k={2} x={0} y={430} s={1.75} {...(filho > 0.5 ? VIUVA41 : ANTES4)} expr={triste ? "triste" : "sorri"} incl={triste ? -6 : 0} lagrima={triste ? 0.4 : 0} />
  </g>
</g>;
const c7 = (a: number) => { const m = suave(a, M.marido - 0.25, M.marido + 0.35); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#f3dcae" /><Luz x={1150} y={560} rx={760} ry={560} o={0.7} />
  <path d="M-400 980 L2400 970 L2400 1500 L-400 1500 Z" fill="#b97b48" stroke={L4} strokeWidth={5} />
  <g filter="url(#t2)">
    <Retrato a={a} marido={m} filho={0} triste={m > 0.6} />
    <Ov id="p4o7" a={a} k={1} x={450} y={1060} s={2.4} expr={m > 0.6 ? "triste" : "doce"} vira={0.55} olho={[20, -8]} maoE={[-60, -80]} maoD={[108, -146]} />
    <Casco4 x={709} y={710} s={2.2} />
  </g>
</V>; };
const c8 = (a: number) => { const f = suave(a, M.filho - 0.3, M.filho + 0.3); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#e6dccb" /><Luz x={1150} y={560} rx={520} ry={480} o={0.6} />
  <path d="M-400 980 L2400 970 L2400 1500 L-400 1500 Z" fill="#b97b48" stroke={L4} strokeWidth={5} />
  <g filter="url(#t2)">
    <Retrato a={a} marido={1} filho={f} triste />
    <Ov id="p4o8" a={a} k={1} x={450} y={1060} s={2.4} expr={f > 0.6 ? "chora" : "triste"} vira={0.55} olho={[20, -8]} incl={-6 * f} lagrima={f} maoE={[-60, -80]} maoD={[108, -146]} />
    <Casco4 x={709} y={710} s={2.2} />
  </g>
</V>; };
// 9 — duas multidões de frente uma pra outra; a ovelha bem no meio
const c9 = (a: number) => { const q = suave(a, C.p9, C.p9 + 1.2), lado = s_((a - C.p9) * 3.4 - 0.9), pula = (i: number) => 14 * abs(s_(a * 6 + i)); return <V>
  <Naim41 a={a} />
  <rect x={-400} y={-400} width={1360} height={1900} fill="#ffd45e" opacity={0.2} /><rect x={960} y={-400} width={1440} height={1900} fill="#5f7fb8" opacity={0.3} />
  <g filter="url(#t2)">
    {[POVO35[5], POVO35[4], POVO35[1], POVO35[3]].map((p, i) => <React.Fragment key={i}>
      <Ps id={`p4l${i}`} a={a + i} k={3} x={60 + i * 150 - 200 * (1 - q)} y={(i % 2 ? 920 : 880) - pula(i)} s={1.5} {...p} expr="sorri" vira={0.55} maoE={[-70, -140]} maoD={i % 2 ? [90, -250] : [66, -130]} />
      <Ps id={`p4r${i}`} a={a + i + 2} k={3} x={1860 - i * 150 + 200 * (1 - q)} y={i % 2 ? 920 : 880} s={1.5} {...azul(POVO35[i], i)} expr="triste" vira={-0.55} incl={-7} />
    </React.Fragment>)}
    <Ps id="p4j9" a={a} k={2} x={560 - 200 * (1 - q)} y={1080 - pula(0)} s={2.15} {...JESUS2} expr="calmo" vira={0.55} olho={[18, 0]} maoE={[-60, -120]} maoD={[66, -130]} />
    <Ps id="p4v9" a={a} k={2} x={1360 + 200 * (1 - q)} y={1080} s={2.15} {...VIUVA41} expr="triste" vira={-0.45} incl={-8} lagrima={0.4} maoE={[-14, -150]} maoD={[14, -150]} />
    <Ov id="p4o9" a={a} k={1} x={960} y={1055} s={1.55} expr={lado < 0 ? "feliz" : "triste"} vira={0.6 * lado} olho={[24 * lado, -6]} incl={5 * lado} maoE={[-118, -150]} maoD={[118, -150]} />
  </g>
</V>; };
// 10 — no mar de cabeças, um facho de luz só nela
const c10 = (a: number) => { const f = suave(a, M.meio + 0.1, M.meio + 1.1); const fila = (n: number, y: number, s: number, x0: number, dx: number, pula?: [number, number]) => Array.from({ length: n }, (_, i) => { const x = x0 + i * dx; if (pula && x > pula[0] && x < pula[1]) return null; return <Ps key={i} id={`p4s${s * 100}x${i}`} a={a + i * 0.7} k={3} x={x} y={y + (i % 2) * 18 - 5 * abs(s_(a * 4 + i))} s={s} {...(x < 960 ? POVO35[i % 6] : azul(POVO35[i % 6], i))} expr={x < 960 ? "calmo" : "triste"} vira={x < 960 ? 0.35 : -0.35} />; }); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#ecd3a0" /><path d="M-400 -400 L2400 -400 L2400 330 Q960 280 -400 340 Z" fill="#c4e4ec" stroke={L4} strokeWidth={5} />
  <g filter="url(#t2)">
    {fila(17, 640, 0.95, -20, 124)}
    {fila(12, 830, 1.3, 30, 172, [960, 1460])}
    <Veu o={0.34 * f} cor="#8496b8" />
    <Facho x={1210} y={930} w={210} o={f} />
    <Ps id="p4v10" a={a} k={2} x={1210} y={950} s={1.65} {...VIUVA41} expr="triste" vira={-0.4} incl={-7} lagrima={0.4} maoE={[-16, -150]} maoD={[16, -150]} />
    <Ps id="p4j10" a={a} k={2} x={360} y={1300} s={2.5} {...JESUS2} expr="calmo" vira={0.6} olho={[20, -4]} maoE={[-60, -120]} maoD={[66, -130]} />
    <Ov id="p4o10" a={a} k={1} x={1660} y={1110} s={1.7} expr="surpresa" vira={-0.55} olho={[-22, -10]} maoE={[-126, -170]} maoD={[50, -80]} />
  </g>
</V>; };
// 11 — Jesus viu ela
const c11 = (a: number) => { const q = suave(a, C.p11, M.viu + 0.2); return <V>
  <Naim41 a={a} /><Veu o={0.38} cor="#8496b8" /><Facho x={1630} y={820} w={130} />
  <g filter="url(#t2)">
    <Ps id="p4v11" a={a} k={2} x={1630} y={850} s={1.15} {...VIUVA41} expr="triste" incl={-8} vira={-0.4} />
    <Luz x={760} y={480} rx={470} ry={480} o={0.5} />
    <Ps id="p4j11" a={a} k={2} x={780} y={1640} s={3.85} {...JESUS2} expr={a > M.viu ? "triste" : "calmo"} vira={0.55 * q} olho={[20 * q, -2]} incl={5 * q} maoE={[-60, -120]} maoD={[60, -120]} />
    <Ov id="p4o11" a={a} k={1} x={1440} y={1230} s={2.05} expr="doce" vira={lerp(-0.5, 0.45, q)} maoE={[-14, -100]} maoD={[14, -100]} />
  </g>
  <Brilhos a={a} pts={[[1520, 420, 30], [1760, 520, 26], [1660, 340, 34]]} />
</V>; };
// 12 — ninguém chamou, ninguém pediu: as mãos vazias
const c12 = (a: number) => { const q = suave(a, C.p12, C.p12 + 1.4), y = 560 + 14 * s_(a * 1.8), b = salta(a, M.pediu - 0.1, 0.35); return <V>
  <rect x={-400} y={-400} width={2800} height={1900} fill="#e8d5ae" />{[[180, 700], [460, 640], [1420, 660], [1760, 720]].map(([x, yy], i) => <g key={i} transform={`translate(${x} ${yy})`} opacity={0.35}><path d="M-110 -700 L110 -700 L140 0 L-140 0 Z" fill="#93a5c1" stroke={L4} strokeWidth={5} /><ellipse cx={-50} cy={22} rx={46} ry={24} fill="#ecbd96" stroke={L4} strokeWidth={5} /><ellipse cx={56} cy={22} rx={46} ry={24} fill="#ecbd96" stroke={L4} strokeWidth={5} /></g>)}
  <Luz x={760} y={540} rx={560} ry={430} />
  <g filter="url(#t2)">
    <g transform={`translate(760 ${y}) scale(1.12)`}><MaosVazias4 abre={q} /></g>
    <Ov id="p4o12" a={a} k={1} x={1560} y={1130} s={2.35} expr="triste" vira={-0.55} olho={[-22, 4]} incl={-6 * q} maoE={[-30, -100]} maoD={[14, -96]} />
  </g>
  {b > 0 && <Balao x={1500} y={300} w={340} h={180} txt={["..."]} tam={140} ponta={[1530, 500]} s={b} />}
</V>; };
// 14 — ele chegou perto
const c14 = (a: number) => { const q = suave(a, C.p14, C.p15 - 0.15), passo = (1 - k01(a, C.p15 - 0.35, C.p15 - 0.1)) * 16 * abs(s_(a * 8.5)); return <V>
  <Naim41 a={a} /><Luz x={1350} y={520} rx={520} ry={500} o={0.55} />
  <g filter="url(#t2)">
    <g transform="translate(1800 830) scale(0.62)"><Maca41 id="p4m14" lenco /></g>
    <Ov id="p4o14" a={a} k={1} x={lerp(90, 380, q)} y={1070 - passo} s={1.75} expr="doce" vira={0.5} passo={passo / 16} maoE={[-60, -90]} maoD={[60, -100]} />
    <Ps id="p4v14" a={a} k={2} x={1370} y={1300} s={2.6} {...VIUVA41} expr={q > 0.65 ? "calmo" : "triste"} vira={-0.45 * q} olho={[-18, -4]} incl={lerp(-9, 0, q)} lagrima={0.5} maoE={[-20, -148]} maoD={[20, -148]} />
    <Ps id="p4j14" a={a} k={2} x={lerp(330, 870, q)} y={1330 - passo} s={2.7} {...JESUS2} expr="calmo" vira={0.5} olho={[18, 0]} maoE={[-70, -120]} maoD={[lerp(66, 92, q), lerp(-130, -172, q)]} />
  </g>
</V>; };
// 15 — NÃO CHORA
const c15 = (a: number) => { const q = suave(a, C.p15, C.p15 + 0.35), b = salta(a, M.nao - 0.06, 0.25); return <V>
  <Naim41 a={a} /><Veu o={0.35} /><Luz x={960} y={520} rx={820} ry={560} />
  <g filter="url(#t2)">
    <Ps id="p4v15" a={a} k={2} x={1230} y={1570} s={3.5} {...VIUVA41} expr="calmo" vira={-0.5} olho={[-20, -2]} lagrima={0.45} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ps id="p4j15" a={a} k={2} x={640} y={1590} s={3.6} {...JESUS2} expr={a < M.nao + 0.5 ? "fala" : "sorri"} vira={0.45} olho={[18, 2]} incl={5} maoE={[-60, -120]} maoD={[lerp(92, 121, q), lerp(-168, -215, q)]} />
    <Ov id="p4o15" a={a} k={1} x={1730} y={1140} s={1.65} expr="doce" vira={-0.55} maoE={[-14, -100]} maoD={[14, -100]} />
  </g>
  <Balao x={1390} y={145} w={600} h={160} txt={["*NÃO CHORA*"]} tam={88} ponta={[880, 440]} s={b} />
</V>; };
// 16 — a mão dele encosta na maca
const c16 = (a: number) => { const q = suave(a, C.p16, M.encostou + 0.35), hx = lerp(880, 985, q), hy = lerp(690, 828, q), toca = k01(a, M.encostou + 0.3, M.encostou + 0.8); return <V>
  <Naim41 a={a} /><Veu o={0.3} />
  <Luz x={990} y={830} rx={120 + 260 * toca} ry={100 + 220 * toca} o={0.9 * toca} />
  <g filter="url(#t2)">
    <Ov id="p4o16" a={a} k={1} x={1420} y={1000} s={1.95} expr="surpresa" vira={-0.55} olho={[-22, 16]} maoE={[-60, -110]} maoD={[60, -110]} />
    <Ps id="p4j16" a={a} k={2} x={600} y={1310} s={2.95} {...JESUS2} expr="calmo" vira={0.5} olho={[18, 12]} incl={4 * q} maoE={[-60, -120]} maoD={[(hx - 600) / 2.95, (hy - 1310) / 2.95]} />
    <g transform="translate(1390 945) scale(1.55)"><Maca41 id="p4m16" lenco /></g>
    <Dedos4 x={hx + 26} y={hy + 2} s={2.9} rot={82} />
  </g>
  {toca > 0 && <Brilhos a={a} pts={[[960, 740, 34], [1100, 800, 26], [920, 920, 30]]} />}
</V>; };
// 17 — o enterro parou: TUDO congela, só Jesus e ela se mexem
const c17 = (a: number) => <V>
  <Naim41 a={1} /><Veu o={0.55} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3].map((i) => <Ps key={i} id={`p4z${i}`} a={1} k={3} x={[80, 250, 1700, 1860][i]} y={880 + (i % 2) * 30} s={1.4} {...(i < 2 ? POVO35[i + 3] : azul(POVO35[i], i))} expr="espanto" vira={i < 2 ? 0.5 : -0.5} maoE={[-70, -150]} maoD={[80, -170]} />)}
    <Cortejo4 id="p4g17" a={1} mx={1110} my={790} sm={0.9} s={1.6} expr="espanto" anda={0} />
    <Ov id="p4o17" a={1} k={1} x={1640} y={960} s={1.65} expr="surpresa" vira={-0.45} passo={0.9} rot={-9} maoE={[-118, -170]} maoD={[100, -60]} />
    <Flor4 x={760} y={500} s={2} rot={35} /><Flor4 x={1340} y={430} s={1.7} rot={-20} cor="#f6d365" /><Flor4 x={1500} y={600} s={1.4} rot={70} cor="#b9a5cf" />
    <Ps id="p4j17" a={a} k={2} x={460} y={1250} s={2.55} {...JESUS2} expr="calmo" vira={0.5} olho={[18, -2]} incl={3 * s_(a * 3)} maoE={[-60, -120]} maoD={[lerp(92, 118, suave(a, C.p17, C.p18)), -170]} />
    <Ps id="p4v17" a={a} k={2} x={840} y={1340} s={2.4} {...VIUVA41} expr="espanto" vira={lerp(0.35, -0.5, suave(a, C.p17 + 0.3, C.p17 + 0.9))} lagrima={0.4} maoE={[-22, -160]} maoD={[22, -160]} />
  </g>
</V>;
// 18 — "moço, levanta"
const c18 = (a: number) => { const b = salta(a, M.moco - 0.08, 0.25), m = a > M.levanta + 0.2 ? 6 * s_(a * 26) * k01(a, M.levanta + 0.2, C.p19) : 0; return <V>
  <Naim41 a={a} /><Veu o={0.3} /><Luz x={740} y={800} rx={520} ry={300} o={0.6 + 0.3 * k01(a, M.levanta, C.p19)} />
  <g filter="url(#t2)">
    <Ps id="p4j18" a={a} k={2} x={1560} y={1430} s={2.95} {...JESUS2} expr={a > M.moco - 0.1 && a < M.levanta + 0.7 ? "fala" : "calmo"} vira={-0.55} olho={[-18, 12]} maoE={[-112, -168]} maoD={[60, -120]} />
    <g transform={`translate(${830 + m} 955) scale(1.5)`}><Maca41 id="p4m18" lenco /></g>
    <Ov id="p4o18" a={a} k={1} x={250} y={1140} s={2} expr="medo" vira={0.55} olho={[22, 8]} maoE={[-22, -150]} maoD={[22, -150]} />
  </g>
  <Balao x={1330} y={150} w={780} h={165} txt={["MOÇO, *LEVANTA*"]} tam={82} ponta={[1470, 420]} s={b} />
</V>; };
// 19 — o moço sentou (batida principal)
const c19 = (a: number) => { const q = salta(a, SENTA, 0.36, 1.6), v = k01(a, SENTA, C.p20 + 0.2); return <V>
  <Naim41 a={a} /><Veu o={0.2} /><Luz x={960} y={560} rx={760} ry={560} o={0.9} />
  <g filter="url(#t2)">
    <Ps id="p4j19" a={a} k={2} x={1730} y={1180} s={2.25} {...JESUS2} expr="sorri" vira={-0.55} maoE={[-86, -150]} maoD={[60, -120]} />
    <g transform="translate(940 1000) scale(2.1)"><Maca41 id="p4m19" lenco><g transform={`translate(0 ${190 * (1 - q)})`}><Ps id="p4f19" a={a} x={-20} y={158} s={1.35} {...MOCO41} expr="espanto" maoE={[-104, lerp(-130, -246, Math.min(1, q))]} maoD={[104, lerp(-130, -246, Math.min(1, q))]} /></g></Maca41></g>
    <Ov id="p4o19" a={a} k={1} x={220} y={1100} s={1.75} expr="surpresa" pulo={50 * abs(s_(k01(a, SENTA, SENTA + 0.6) * Math.PI))} vira={0.55} olho={[22, -10]} maoE={[-112, -200]} maoD={[112, -200]} />
  </g>
  {a >= SENTA && <>
    <Impacto a={a} de={SENTA} x={900} y={470} r={430} n={14} />
    {[[-640, -250], [-420, -420], [-80, -470], [300, -430], [610, -270], [-560, 40], [560, 30]].map(([dx, dy], i) => <Flor4 key={i} x={900 + dx * Math.min(1, v * 1.8)} y={760 + dy * Math.min(1, v * 1.8) + 120 * v * v} s={1.8} rot={v * 260 + i * 50} cor={["#e58a7a", "#f6d365", "#b9a5cf"][i % 3]} />)}
  </>}
</V>; };
// 20 — e começou a falar!
const Fala4: React.FC<{ a: number; de: number }> = ({ a, de }) => <g fill="none" stroke={L4} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
  {[0, 1, 2].map((i) => <path key={i} d={`M1040 ${230 + i * 92} q25 -34 50 0 t50 0 t50 0 q20 30 44 -6 t50 4 t56 -4 q18 -26 40 0 t50 0`} strokeDasharray={900} strokeDashoffset={900 * (1 - k01(a, de + i * 0.22, de + i * 0.22 + 0.4))} />)}
  {[[1540, 262], [1600, 390]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 12 * s_(a * 9 + i * 2)})`}><ellipse cx={-12} cy={24} rx={17} ry={13} fill="#c2513a" strokeWidth={5} /><path d="M5 24 L5 -34 Q30 -26 30 -4" /></g>)}
</g>;
const c20 = (a: number) => { const g = s_(a * 13); return <V>
  <Naim41 a={a} /><Luz x={560} y={620} rx={560} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <g transform="translate(640 1080) scale(2.2)"><Maca41 id="p4m20" lenco><Ps id="p4f20" a={a} x={-70} y={158} s={1.35} {...MOCO41} expr={abs(s_(a * 14)) > 0.45 ? "fala" : "sorri"} vira={0.4} incl={5 * s_(a * 7)} maoE={[-108, -186 - 40 * g]} maoD={[108, -186 + 40 * g]} /></Maca41></g>
    <Ov id="p4o20" a={a} k={1} x={1560} y={1150} s={2.3} expr="surpresa" vira={-0.55} olho={[-22, -12]} incl={3 * s_(a * 7)} maoE={[-90, -150]} maoD={[60, -90]} />
  </g>
  <Balao x={1330} y={300} w={760} h={330} txt={[]} ponta={[760, 640]} s={salta(a, C.p20, 0.22)} />
  <Fala4 a={a} de={C.p20 + 0.1} />
</V>; };
// 21 — um detalhe lindo: Jesus pega na mão do rapaz
const c21 = (a: number) => { const q = suave(a, C.p21 + 0.3, M.detalhe + 0.5), hx = 945, hy = lerp(890, 820, q); return <V>
  <Naim41 a={a} /><Veu o={0.3} /><Luz x={945} y={820} rx={260 + 60 * q} ry={230 + 50 * q} o={0.9} />
  <g filter="url(#t2)">
    <Ps id="p4f21" a={a} k={3} x={1250} y={1330} s={2.6} {...MOCO41} expr="sorri" vira={-0.45} olho={[-18, 0]} maoE={[(hx + 10 - 1250) / 2.6, (hy - 1330) / 2.6]} maoD={[60, -120]} />
    <Ps id="p4j21" a={a} k={2} x={620} y={1350} s={2.75} {...JESUS2} expr="sorri" vira={0.5} olho={[18, 4]} incl={4} maoE={[-60, -120]} maoD={[lerp(70, (hx - 30 - 620) / 2.75, q), (lerp(930, hy, q) - 1350) / 2.75]} />
    {q > 0.9 && <Dedos4 x={hx} y={hy} s={2.5} rot={10} />}
    <Ov id="p4o21" a={a} k={1} x={1710} y={1110} s={1.75} expr="doce" vira={-0.55} incl={-5} maoE={[-63, -97]} maoD={[50, -80]} />
    <g transform={`translate(1496 ${760 + 5 * s_(a * 3)}) rotate(12) scale(0.8)`}><Lupa26 /></g><Casco4 x={1600} y={940 + 5 * s_(a * 3)} s={1.8} />
  </g>
  <Brilhos a={a} pts={[[870, 720, 30], [1040, 760, 26], [950, 950, 34]]} />
</V>; };
// 22 — entregou o filho pra mãe
const c22 = (a: number) => { const q = suave(a, C.p22, C.p23 - 0.2), fx = lerp(890, 1040, q), hx = (fx + 1430) / 2; return <V>
  <Naim41 a={a} /><Luz x={1220} y={620} rx={560} ry={480} o={0.7} />
  <g filter="url(#t2)">
    <Ps id="p4v22" a={a} k={2} x={1430} y={1300} s={2.6} {...VIUVA41} expr={q > 0.5 ? "sorri" : "espanto"} vira={-0.5} lagrima={0.4} maoE={[(hx + 14 - 1430) / 2.6, -172]} maoD={[30, -150]} />
    <Ps id="p4f22" a={a} k={3} x={fx} y={1300 - 10 * abs(s_(a * 9)) * (1 - q)} s={2.55} {...MOCO41} expr="sorri" vira={0.45} olho={[18, 0]} maoE={[-60, -120]} maoD={[(hx - 14 - fx) / 2.55, -175]} />
    <Ps id="p4j22" a={a} k={2} x={470} y={1320} s={2.7} {...JESUS2} expr="sorri" vira={0.5} olho={[18, 0]} maoE={[-60, -120]} maoD={[Math.min(128, (fx - 110 - 470) / 2.7), -190]} />
    <Dedos4 x={hx} y={1300 - 173 * 2.57} s={2.4} rot={8} />
    <Ov id="p4o22" a={a} k={1} x={200} y={1130} s={1.55} expr="feliz" vira={0.55} maoE={[-60, -100]} maoD={[60, -190]} />
  </g>
</V>; };
// 23 — o abraço; atrás, as duas multidões viraram uma só
const c23 = (a: number) => { const q = suave(a, C.p23, C.p23 + 0.3), ap = 40 * (1 - q); return <V>
  <Naim41 a={a} /><Luz x={1150} y={520} rx={760} ry={560} o={0.7} />
  <g filter="url(#t2)">
    {[POVO35[0], VIUVA41, POVO35[1], POVO35[3], POVO35[4], POVO35[2], POVO35[5]].map((p, i) => { const P = i === 1 ? POVO35[4] : p; return <Ps key={i} id={`p4u${i}`} a={a + i} k={3} x={100 + i * 290} y={880 - 30 * abs(s_(a * 8 + i))} s={1.35} {...P} expr="sorri" maoE={[-96, -262]} maoD={[96, -262]} />; })}
    <Ps id="p4v23" a={a} k={2} x={990 - ap} y={1520} s={3.25} {...VIUVA41} expr="sorri" vira={0.4} incl={9 * q} lagrima={0.55} maoE={[-40, -130]} maoD={[108, -168]} />
    <Ps id="p4f23" a={a} k={3} x={1350 + ap} y={1530} s={3.25} {...MOCO41} expr="sorri" vira={-0.4} incl={-9 * q} maoE={[-118, -150]} maoD={[40, -130]} />
    <Dedos4 x={1360} y={975} s={2.7} rot={15} />
    <Ov id="p4o23" a={a} k={1} x={370} y={1190} s={2.3} expr="doce" lagrima={1} vira={0.5} pulo={8 * abs(s_(a * 8))} maoE={[-22, -140]} maoD={[22, -140]} />
  </g>
</V>; };
// 24 — hoje: nem orar a Bia consegue; a rua inteira passa apressada
const Passa: React.FC<{ a: number; y: number; s: number; vel: number; n: number; id: string }> = ({ a, y, s, vel, n, id }) => <g opacity={0.92}>{Array.from({ length: n }, (_, i) => { const vai = i % 2 ? -1 : 1, x = ((((i * 2300) / n + vai * a * vel) % 2300) + 2300) % 2300 - 190; return <g key={i} transform={`translate(${x} ${y}) rotate(${vai * 7})`}><path d={`M${-vai * 90} -440 l${-vai * 90} 0 M${-vai * 100} -300 l${-vai * 130} 0 M${-vai * 90} -150 l${-vai * 80} 0`} transform={`scale(${s / 2})`} stroke={L4} strokeWidth={8} opacity={0.35} strokeLinecap="round" fill="none" /><Ps id={`${id}${i}`} a={a + i} k={3} x={0} y={-18 * abs(s_(a * 13 + i))} s={s} {...POVO35[i % 6]} expr="calmo" vira={vai * 0.6} maoE={[-70, -150]} maoD={[70, -120]} /></g>; })}</g>;
const c24 = (a: number) => { const q = suave(a, M.orar - 0.15, M.orar + 0.35); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Passa a={a} y={900} s={1.5} vel={620} n={6} id="p4w" />
    <Luz x={900} y={620} rx={360} ry={420} o={0.45} />
    <Bia id="p4b24" a={a} x={900} y={1180} s={2.85} expr={q > 0.5 ? "chora" : "triste"} vira={0} olho={[0, 12]} incl={-7 * q} maoE={[lerp(-8, -52, q), lerp(-178, -112, q)]} maoD={[lerp(8, 52, q), lerp(-178, -112, q)]} />
    <Ov id="p4o24" a={a} k={1} x={1470} y={1100} s={1.85} expr="triste" vira={-0.55} olho={[-22, -12]} maoE={[-118, -130]} maoD={[60, -80]} />
  </g>
</V>; };
// 25 — só chora (o lencinho voltou)
const c25 = (a: number) => { const k = suave(a, C.p25, C.p25 + 0.6), hx = lerp(1180, 1105, k), hy = lerp(900, 812, k); return <V>
  <Rua38 a={a} /><Veu o={0.45} /><Luz x={780} y={500} rx={520} ry={520} />
  <g filter="url(#t2)">
    <Bia id="p4b25" a={a} x={780} y={1500} s={3.4} expr="chora" vira={0.3 * k} olho={[14 * k, 8]} incl={4} lagrima={(a * 1.3) % 1} maoE={[-40, -130]} maoD={[82, -200]} />
    <Ov id="p4o25" a={a} k={1} x={1520} y={1190} s={2.4} expr="doce" vira={-0.55} incl={-4} maoE={[(hx - 1520) / 2.4, (hy - 1190) / 2.4]} maoD={[70, -70]} />
    <Lencinho4 x={hx - 56} y={hy - 6} s={1.15} rot={10 + 3 * s_(a * 3)} /><Casco4 x={hx} y={hy} s={2.2} /><Dedos4 x={1042} y={816} s={2.6} rot={20} />
  </g>
</V>; };
// 26 — e ele vê você: do outro lado da rua, olhando só pra ela
const c26 = (a: number) => { const q = suave(a, C.p26, C.p26 + 0.4); return <V>
  <Rua38 a={a} /><Veu o={0.34} cor="#8496b8" /><Facho x={450} y={1010} w={210} o={q} />
  <g filter="url(#t2)">
    <Passa a={a + 0.4} y={830} s={0.95} vel={520} n={5} id="p4x" />
    <Luz x={1420} y={560} rx={260} ry={340} o={0.85} />
    <Ps id="p4j26" a={a} k={2} x={1420} y={950} s={1.9} {...JESUS2} expr="calmo" vira={-0.55} olho={[-20, 6]} incl={-3} maoE={[-60, -120]} maoD={[60, -120]} />
    <Bia id="p4b26" a={a} x={450} y={1380} s={2.55} expr={a > M.ve + 0.2 ? "espanto" : "chora"} vira={0.55 * suave(a, M.ve - 0.1, M.ve + 0.3)} olho={[16, -6]} lagrima={0.4} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ov id="p4o26" a={a} k={1} x={1750} y={1090} s={1.6} expr="fala" vira={-0.55} olho={[-22, 0]} maoE={[-128, -150]} maoD={[50, -80]} />
  </g>
</V>; };
// 27 — no meio da multidão: abre caminho e chega
const c27 = (a: number) => { const q = suave(a, C.p27, INI.i3 - 0.25), passo = (1 - q) * 14 * abs(s_(a * 10)); return <V>
  <Rua38 a={a} /><Luz x={lerp(1080, 960, q)} y={560} rx={lerp(300, 720, q)} ry={lerp(380, 560, q)} o={0.85} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3, 4, 5].map((i) => { const l = i < 3 ? -1 : 1, j = i % 3, x = 960 + l * (lerp(80 + j * 200, 520 + j * 190, q)); return <Ps key={i} id={`p4y${i}`} a={a + i} k={3} x={x} y={900 + (j % 2) * 30} s={1.45} {...POVO35[i]} expr="espanto" vira={-l * 0.5} maoE={[-66, -130]} maoD={[66, -130]} />; })}
    <Ps id="p4j27" a={a} k={2} x={lerp(1150, 930, q)} y={lerp(960, 1320, q) - passo} s={lerp(1.6, 2.7, q)} {...JESUS2} expr="sorri" vira={lerp(-0.3, -0.5, q)} olho={[-18, 6]} maoE={[lerp(-70, -105, q), lerp(-130, -180, q)]} maoD={[60, -120]} />
    <Bia id="p4b27" a={a} x={430} y={1340} s={2.55} expr={q > 0.6 ? "sorri" : "espanto"} vira={0.5} olho={[18, -4]} lagrima={0.35} maoE={[-30, -150]} maoD={[30, -150]} />
    <Ov id="p4o27" a={a} k={1} x={1650} y={1100} s={1.8} expr="ri" pulo={34 * abs(s_(a * 9))} vira={-0.5} maoE={[-112, -210]} maoD={[112, -210]} />
  </g>
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.06, 960, 540, 1000, 500), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1100, 540), cena: c3 },
  { de: C.p4, cam: push(1.08, 1.0, 960, 600, 960, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 930, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.03), cena: c7 },
  { de: C.p8, cam: push(1.03, 1.09, 1000, 560, 1080, 570), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.1, 960, 540, 1080, 650), cena: c10 },
  { de: C.p11, cam: push(1.02, 1.08, 960, 540, 880, 500), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 850, 560), cena: c12 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 960, 500), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.1, 960, 540, 990, 700), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [C.p17 + 0.02], 7, 0.3), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 900, 600), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [SENTA], 14, 0.4), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 960, 640), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04), cena: c22 },
  { de: C.p23, cam: push(1.02, 1.08, 1100, 560, 1150, 540), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.05, 960, 540, 900, 520), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.05, 960, 540, 840, 500), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.05), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.03), cena: c27 },
];
export const APOIO_4: Ap[] = [
  { t: M.nem - 0.05, txt: "NEM PEDIU *AJUDA*", ate: C.p2 - 0.05 },
  { t: M.saindo, txt: "SAINDO UM *ENTERRO*", ate: C.p6 - 0.05 },
  { t: M.duas, txt: "DUAS *MULTIDÕES*", ate: C.p10 - 0.05 },
  { t: M.pediu - 0.6, txt: "NINGUÉM *PEDIU*", ate: C.p14 - 0.05 },
  { t: M.parou - 0.3, txt: "O ENTERRO *PAROU*", ate: C.p18 - 0.05 },
  { t: M.detalhe, txt: "UM DETALHE *LINDO*", ate: C.p22 - 0.05 },
  { t: M.orar, txt: "NEM *ORAR*", ate: C.p25 - 0.05 },
  { t: M.ve, txt: "ELE VÊ *VOCÊ*", ate: INI.i3 - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: INI.i2 + 0.02, sfx: "whoosh", forca: 0.35 }, { t: C.p3, sfx: "pop", forca: 0.3 }, { t: M.enterro, sfx: "tum", forca: 0.3 },
  { t: C.p7, sfx: "pagina", forca: 0.4 }, { t: M.marido, sfx: "whoosh", forca: 0.2 }, { t: M.filho, sfx: "whoosh", forca: 0.2 },
  { t: C.p10 + 0.2, sfx: "coral_brilho", forca: 0.3 }, { t: M.viu, sfx: "tum", forca: 0.35 }, { t: M.nao - 0.04, sfx: "pop", forca: 0.3 },
  { t: M.encostou + 0.3, sfx: "coral_brilho", forca: 0.3 }, { t: C.p17 + 0.02, sfx: "baque", forca: 0.4 }, { t: M.moco - 0.06, sfx: "pop", forca: 0.35 },
  { t: SENTA, sfx: "baque", forca: 0.55 }, { t: SENTA + 0.04, sfx: "coral_brilho", forca: 0.55 },
  ...[0, 1, 2].map((i) => ({ t: C.p20 + 0.1 + i * 0.22, sfx: "pop", forca: 0.25 })), { t: C.p21, sfx: "pagina", forca: 0.3 }, { t: C.p23 + 0.05, sfx: "coral_brilho", forca: 0.35 },
  { t: C.p24, sfx: "whoosh", forca: 0.4 }, { t: M.ve, sfx: "coral_brilho", forca: 0.35 }, { t: C.p27, sfx: "whoosh", forca: 0.3 },
];
