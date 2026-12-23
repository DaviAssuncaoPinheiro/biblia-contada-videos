// Ep. 34 — PARTE 4: item 2, QUEM VOCÊ TROUXE (I2–I2h). André só aparece puxando alguém pela mão; a mala amarela "2" passa no fim.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Carimbo34, Celular29, Ceu32, ChaoNuvem, Coracao32, DISC32, Esteira34, FILHO30, FundoRaios, GREGOS34, ANDRE34, Igrejinha, J27, JESUS2, Lupa26, Mala34, PAULO34, PEDRO34, Placa, PortaCeu, Praia27, Rafa, RaioX34, Ref26, Campo27, IDOSA32 } from "./kit34";
import { Bilhete4, Cabeca4, Cesta4, CoroaGente4, Pulpito4 } from "./elenco4";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const AM = { cor: "#f2c063", cor2: "#d39a35", adesivo: "2" };
const P = {
  quem: w("I2", "quem"), trouxe: w("I2", "trouxe"),
  andre: w("I2b", "André"), doze: w("I2b", "doze"), quase: w("I2b", "Quase"), dele: w("I2b", "dele"), biblia: w("I2b", "Bíblia"), prega: w("I2b", "pregação"), mas: w("I2b", "Mas"), coisa: w("I2b", "coisa"),
  ele: w("I2c", "Ele"), jesus: w("I2c", "Jesus"), e: w("I2c", "e"), buscar: w("I2c", "buscar"), irmao: w("I2c", "irmão"), vem: w("I2c", "Vem"), achei: w("I2c", "achei"),
  menino: w("I2d", "menino"), paes: w("I2d", "pães"), foi1: w("I2d", "Foi", 1), estr: w("I2d", "estrangeiros"), foi2: w("I2d", "Foi", 2),
  toda: w("I2e", "Toda"), vez: w("I2e", "vez"), aparece: w("I2e", "aparece"), ta: w("I2e", "tá"), alguem: w("I2e", "alguém"),
  sabe: w("I2f", "E"), pedro: w("I2f", "Pedro"), num: w("I2f", "Num"), tres: w("I2f", "três"), creram: w("I2f", "creram"), tudo: w("I2f", "tudo"), convite: w("I2f", "convite"),
  paulo: w("I2g", "Paulo"), minha: w("I2g", "a"), coroa: w("I2g", "coroa"), sao: w("I2g", "são"), voces: w("I2g", "vocês"), tess: w("I2g", "Primeira"),
  aquela: w("I2h", "Aquela"), chamou: w("I2h", "chamou"), hoje: w("I2h", "hoje"), pe: w("I2h", "pé"), ela: w("I2h", "ela"), com: w("I2h", "com"),
};
const C = {
  p2: D(P.andre - 0.08), p3: D(P.quase - 0.08), p4: D(P.biblia - 0.22), p5: D(P.mas - 0.06), p6: D(P.ele - 0.08), p7: D(P.e - 0.08), p8: D(P.buscar - 0.08), p9: D(P.vem - 0.1),
  p10: D(P.menino - 0.14), p11: D(P.estr - 0.3), p12: D(P.toda - 0.08), p13: D(P.sabe - 0.08), p14: D(P.num - 0.08), p15: D(P.creram - 0.04), p16: D(P.tudo - 0.06),
  p17: D(P.paulo - 0.08), p18: D(P.minha - 0.08), p19: D(P.tess - 0.08), p20: D(P.aquela - 0.1), p21: D(P.chamou + 0.6), p22: D(P.ela - 0.12),
};

/** puxando pela mão: `lider` anda pra direita na frente, `seg` vem tropeçando atrás; as mãos se encontram no meio */
type Gente = Partial<React.ComponentProps<typeof Ps>>;
const Puxa: React.FC<{ id: string; a: number; x: number; y: number; s?: number; s2?: number; gap?: number; lider?: Gente; seg: Gente; maoY?: number; trote?: number }> = ({ id, a, x, y, s = 2.5, s2 = s, gap = 500, lider = ANDRE34, seg, maoY = 420, trote = 1 }) => {
  const q = abs(s_(a * 9)) * 18 * trote, q2 = abs(s_(a * 9 - 1)) * 18 * trote, hx = x - gap / 2, hy = y - maoY;
  const { maoE, ...ps } = seg;
  return <g>
    <Ps id={`${id}s`} a={a} k={3} x={x - gap} y={y - q2} s={s2} rot={7 * trote} expr="espanto" vira={0.6} maoE={maoE ?? [-84, -180 + 20 * s_(a * 9) * trote]} {...ps} maoD={[(hx - (x - gap)) / s2 - 6, (hy - (y - q2)) / s2]} />
    <Ps id={`${id}l`} a={a} k={2} x={x} y={y - q} s={s} rot={5 * trote} expr="sorri" vira={0.5} maoD={[96, -196 + 8 * s_(a * 9)]} {...lider} maoE={[(hx - x) / s + 6, (hy - (y - q)) / s]} />
    <circle cx={hx} cy={hy} r={13 * Math.max(s, s2) * 0.9} fill={(lider.pele ?? PELE.media) as string} {...J27} strokeWidth={4 * s} />
    <path d={`M${hx - 18} ${hy - 6} q10 12 0 24 M${hx + 4} ${hy - 10} q10 14 2 28`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>;
};
const Vento: React.FC<{ a: number; x: number; y: number; n?: number }> = ({ a, x, y, n = 4 }) => <g stroke="#fffaf0" strokeWidth={14} strokeLinecap="round" fill="none">{Array.from({ length: n }, (_, i) => { const u = (a * 2.6 + i * 0.27) % 1; return <path key={i} d={`M${x - u * 260} ${y + i * 92} l-170 0`} opacity={1 - u} />; })}</g>;
const Praia: React.FC<{ a: number; id: string }> = ({ a, id }) => <><Praia27 id={id} a={a} /></>;
const Saguao: React.FC<{ a: number; px?: number; s?: number; y?: number }> = ({ a, px = 1500, s = 1.35, y = 960 }) => <><Ceu32 a={a} /><g transform={`translate(${px} ${y})`} filter="url(#t2)"><PortaCeu s={s} abre={1} a={a} /></g><ChaoNuvem y={870} a={a} /></>;
/** rede de pesca pendurada na mão (coordenadas locais da pessoa) */
const Rede4: React.FC = () => <g fill="none" stroke="#8a7355" strokeWidth={3} strokeLinecap="round"><path d="M0 0 Q-60 40 -52 118 Q-6 150 40 116 Q44 44 0 0 Z" fill="#e8d9b0" fillOpacity={0.55} stroke={L} />{[-34, -12, 10, 28].map((x) => <path key={x} d={`M${x * 0.4} 10 Q${x * 1.5} 70 ${x} 134`} />)}{[34, 62, 90, 116].map((y) => <path key={y} d={`M-46 ${y} Q-4 ${y + 18} 38 ${y - 2}`} />)}<circle cx={-30} cy={140} r={7} fill="#c98a5a" stroke={L} /><circle cx={20} cy={138} r={7} fill="#c98a5a" stroke={L} /></g>;

// ---------------------------------------------------------------- P1 — a mala amarela abre e sai uma PESSOA
const c1 = (a: number) => { const ab = salta(a, P.quem - 0.1, 0.3, 1.4), sai = salta(a, P.quem + 0.08, 0.42, 1.3), sus = a > P.quem + 0.1, z = salta(a, INI.i2, 0.3, 1.2), trem = a < P.quem - 0.1 ? 3 * s_(a * 34) : 0; return <V>
  <Saguao a={a} px={420} s={1.15} />
  <g filter="url(#t2)">
    <g transform={`translate(1250 1010) rotate(${trem}) scale(${2 * lerp(0.9, 1, z)})`}><Mala34 {...AM} aberta={ab}>{sai > 0 && <Bia id="p4b1" a={a} x={0} y={lerp(380, 118, sai)} s={1.06} expr={a > P.trouxe - 0.1 ? "sorri" : "fala"} vira={-0.4} maoE={[-70, -130]} maoD={[108 + 22 * s_(a * 14), -282]} />}</Mala34></g>
    <Ov id="p4o1" a={a} k={1} x={440} y={1180} s={2.5} expr={sus ? (a > P.trouxe + 0.2 ? "ri" : "surpresa") : "feliz"} pulo={sus ? 70 * Math.max(0, s_(Math.PI * k01(a, P.quem + 0.1, P.quem + 0.55))) : 0} vira={0.6} olho={[22, -8]} incl={sus ? -8 : 0} maoE={sus ? [-126, -190] : [-60, -90]} maoD={sus ? [112, -212] : [96, -130]} />
  </g>
  {a >= P.quem && a < P.quem + 0.6 && <Impacto a={a} de={P.quem} x={1250} y={300} r={430} n={12} />}
</V>; };
// ---------------------------------------------------------------- P2/P3 — a foto dos doze (André espremido no canto)
const DOZE = [...DISC32, ...DISC32.map((d, i) => ({ ...d, tunica: ["#5f8f9a", "#a9764a", "#7a8fbf", "#9b7a58"][i] })), ...DISC32.slice(0, 3).map((d, i) => ({ ...d, tunica: ["#8aa06a", "#c99a45", "#96648a"][i] }))];
const Foto: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-650} y={-372} width={1300} height={748} fill="#fffaf0" {...J27} strokeWidth={8} />
  <rect x={-620} y={-342} width={1240} height={640} fill="#bfe0ec" {...J27} /><path d="M-620 -130 L620 -130 L620 298 L-620 298 Z" fill="#f3dca6" /><path d="M-620 -130 q60 -18 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 l40 0 L620 -40 L-620 -40 Z" fill="#7cc0d8" {...J27} />
  <circle cx={470} cy={-250} r={50} fill="#ffe08a" {...J27} />
  {DOZE.slice(0, 6).map((d, i) => <Ps key={i} id={`p4f${i}`} a={a} k={i} x={-400 + i * 138} y={90} s={0.93} {...d} expr="sorri" />)}
  {DOZE.slice(6, 11).map((d, i) => <Ps key={i} id={`p4f${i + 6}`} a={a} k={i} x={-330 + i * 146} y={272} s={1.0} {...d} expr={i % 2 ? "sorri" : "calmo"} />)}
  <Ps id="p4fj" a={a} k={2} x={468} y={272} s={1.22} {...JESUS2} expr="sorri" vira={-0.2} />
  <g transform="translate(-548 244) rotate(-7)"><Ps id="p4fa" a={a} k={5} x={0} y={0} s={0.9} {...ANDRE34} expr="sorri" vira={0.4} /></g>
  <text x={0} y={358} fontFamily={FONTE.titulo} fontSize={60} fill={L} textAnchor="middle">OS DOZE</text>
</g>;
const c2 = (a: number) => { const e = salta(a, C.p2 - 0.05, 0.3, 1.1), k = k01(a, P.doze - 0.3, P.doze + 0.1); return <V>
  <FundoRaios a={a} cx={1100} cy={540} />
  <g filter="url(#t2)"><g transform={`translate(1150 ${lerp(1500, 588, e)}) rotate(-1.5)`}><Foto a={a} />
    <ellipse cx={-540} cy={70} rx={118} ry={196} fill="none" stroke="#d8392b" strokeWidth={17} strokeLinecap="round" pathLength={100} strokeDasharray={`${100 * k} 100`} opacity={k > 0 ? 1 : 0} /></g>
    <Ov id="p4o2" a={a} k={1} x={250} y={1260} s={2.1} expr={k > 0.5 ? "surpresa" : "feliz"} vira={0.6} olho={[22, -10]} maoD={[118, -176]} /></g>
</V>; };
const c3 = (a: number) => { const u = suave(a, C.p3, C.p3 + 0.35); return <V>
  <FundoRaios a={a} cx={960} cy={540} />
  <g filter="url(#t2)"><g transform={`translate(${lerp(1150, 2040, u)} ${lerp(588, 360, u)}) scale(${lerp(1, 2.25, u)}) rotate(-1.5)`}><Foto a={a} />
    <ellipse cx={-540} cy={70} rx={118} ry={196} fill="none" stroke="#d8392b" strokeWidth={12} /></g>
    <Ov id="p4o3" a={a} k={1} x={1620} y={1240} s={2.1} expr="surpresa" vira={-0.6} olho={[-22, -10]} maoE={[-110, -186]} maoD={[50, -196]} incl={8} /></g>
  <Placa x={1290} y={330} w={940} rot={2.5} linhas={[["QUEM É *ESSE?*", 132]]} s={salta(a, P.quase + 0.35, 0.25)} />
</V>; };
// ---------------------------------------------------------------- P4 — nenhuma pregação: púlpito vazio com teia
const c4 = (a: number) => { const x = 560 + 90 * suave(a, C.p4, P.prega + 0.4); return <V>
  <Campo27 id="p4c" />
  <g filter="url(#t2)"><g transform="translate(1340 1000) scale(1.55)"><Pulpito4 /></g>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 110} ${1010 - (i % 2) * 40})`}><path d="M-52 -46 L52 -46 L52 -20 L-52 -20 Z M-40 -20 L-46 40 M40 -20 L46 40" fill="#a86b3c" {...J27} strokeWidth={8} /></g>)}
    <Ov id="p4o4" a={a} k={1} x={x} y={1190} s={2.45} expr={a > P.prega ? "triste" : "surpresa"} vira={0.6} olho={[24, -6]} incl={7 + 3 * s_(a * 4)} maoE={[-60, -90]} maoD={[120, -176]} objD={<g transform="translate(70 -74)"><Lupa26 s={0.5} /></g>} /></g>
  <g transform="translate(1340 210)"><text fontFamily={FONTE.titulo} fontSize={96} fill="#c8392b" stroke="#fffaf0" strokeWidth={16} paintOrder="stroke" textAnchor="middle" transform={`scale(${salta(a, P.prega - 0.1, 0.25)}) rotate(-3)`}>NENHUMA</text></g>
</V>; };
// ---------------------------------------------------------------- P5 — repara numa coisa: a lupa acha o André
const c5 = (a: number) => { const e = salta(a, C.p5, 0.35, 1.3), m = suave(a, P.coisa - 0.2, P.coisa + 0.3); return <V>
  <FundoRaios a={a} cx={1250} cy={540} /><ellipse cx={1250} cy={540} rx={560} ry={460} fill="#fff3bf" opacity={0.8 * m} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1260 ${lerp(1300, 520, e)}) scale(2.55)`}>
      <clipPath id="p4lupa"><circle r={128} /></clipPath>
      <g transform="rotate(-42)"><path d="M-20 140 L20 140 L26 330 L-26 330 Z" fill="#a86b3c" {...J27} strokeWidth={4} /></g>
      <circle r={136} fill="#d5eef4" stroke={L} strokeWidth={5} />
      <g clipPath="url(#p4lupa)"><Ps id="p4a5" a={a} k={3} x={0} y={330} s={1.12} {...ANDRE34} expr={m > 0.5 ? "sorri" : "calmo"} vira={-0.2} maoD={[62, -196 - 20 * m]} maoE={[-70, -130]} /></g>
      <circle r={136} fill="none" stroke="#f2c94c" strokeWidth={15} /><circle r={144} fill="none" stroke={L} strokeWidth={4} /><circle r={128} fill="none" stroke={L} strokeWidth={3} />
      <path d="M-96 -54 Q-74 -96 -32 -108" stroke="#fffdf6" strokeWidth={13} fill="none" strokeLinecap="round" />
    </g>
    <Ov id="p4o5" a={a} k={1} x={470} y={1180} s={2.5} expr={m > 0.5 ? "ri" : "surpresa"} vira={0.6} olho={[24, -10]} maoE={[-70, -100]} maoD={[126, -168]} /></g>
  <Brilhos a={a} pts={[[800, 330, 30], [1760, 260, 36], [1720, 760, 26]]} />
</V>; };
// ---------------------------------------------------------------- P6 — conheceu Jesus
const c6 = (a: number) => { const v = a > P.jesus - 0.1; return <V>
  <Praia a={a} id="p4p6" />
  <ellipse cx={1450} cy={520} rx={430} ry={460} fill="#fff3bf" opacity={0.6} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="p4j6" a={a} k={2} x={1470} y={1280} s={2.75} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-104, -186]} maoD={[60, -130]} />
    <Ps id="p4a6" a={a} k={4} x={lerp(640, 760, suave(a, C.p6, P.jesus))} y={1270} s={2.6} {...ANDRE34} expr={v ? "sorri" : "espanto"} vira={0.6} maoE={v ? [-30, -150] : [-66, -130]} maoD={v ? [30, -160] : [66, -130]} />
    <Ov id="p4o6" a={a} k={1} x={250} y={1190} s={2.0} expr={v ? "ri" : "surpresa"} vira={0.6} olho={[24, -8]} pulo={v ? 26 * abs(s_(a * 7)) : 0} maoE={[-100, -180]} maoD={[104, -184]} /></g>
  {v && [0, 1, 2].map((i) => { const u = (a - P.jesus) * 0.8 - i * 0.18; return u > 0 && <g key={i} transform={`translate(${900 + i * 90} ${430 - u * 180 - i * 20})`} opacity={1 - k01(u, 0.5, 0.9)}><Coracao32 s={0.45} /></g>; })}
</V>; };
// ---------------------------------------------------------------- P7 — e a primeira coisa: SAI CORRENDO
const c7 = (a: number) => { const u = k01(a, C.p7 + 0.45, C.p8), corre = u > 0, x = lerp(1000, -150, Easing.in(Easing.quad)(u)); return <V>
  <Praia a={a} id="p4p7" />
  <g filter="url(#t2)"><Ps id="p4j7" a={a} k={2} x={1620} y={1280} s={2.6} {...JESUS2} expr="sorri" vira={-0.6} maoE={[-80, -150]} maoD={[60, -130]} />
    <g transform={`translate(${x} 1250) scale(${corre ? -1 : 1} 1)`}><Ps id="p4a7" a={a} k={4} x={0} y={corre ? -24 * abs(s_(a * 16)) : 0} s={2.6} rot={corre ? 13 : 0} {...ANDRE34} expr={corre ? "sorri" : "espanto"} vira={0.6} maoE={corre ? [-100, -150 + 50 * s_(a * 16)] : [-60, -130]} maoD={corre ? [100, -170 - 50 * s_(a * 16)] : [40, -268]} /></g>
    <Ov id="p4o7" a={a} k={1} x={330} y={1180} s={2.05} rot={corre ? -10 * s_(Math.PI * k01(a, C.p8 - 0.5, C.p8)) : 0} expr={corre ? "surpresa" : "feliz"} vira={x > 330 ? 0.6 : -0.6} olho={[x > 330 ? 22 : -22, -8]} maoE={[-114, -176]} maoD={[110, -180]} /></g>
  {corre && <g transform={`translate(${x + 470} 0)`}><g transform="scale(-1 1)"><Vento a={a} x={0} y={520} /></g></g>}
  {corre && <Poeira a={a} de={C.p7 + 0.5} x={950} y={1010} s={2} />}
</V>; };
// ---------------------------------------------------------------- P8 — foi buscar o irmão (Pedro tropeçando com a rede)
const c8 = (a: number) => { const x = lerp(1180, 1330, suave(a, C.p8, C.p9 + 0.2)); return <V>
  <Praia a={a} id="p4p8" />
  <g filter="url(#t2)">
    <Puxa id="p4x8" a={a} x={x} y={1260} s={2.6} gap={560} seg={{ ...PEDRO34, maoE: [-96, -200], objE: <Rede4 /> }} />
    <Ov id="p4o8" a={a} k={1} x={1710} y={1190} s={2.0} expr="ri" vira={-0.6} olho={[-22, -8]} pulo={18 * abs(s_(a * 9))} maoE={[-112, -190]} maoD={[60, -90]} /></g>
  <Vento a={a} x={520} y={470} />
  <Poeira a={a} de={P.buscar} x={420} y={1000} s={2} />
  <Placa x={1400} y={190} w={720} rot={-2} linhas={[["O *IRMÃO!*", 128]]} s={salta(a, P.irmao - 0.12, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P9 — "Vem ver quem eu achei!"
const c9 = (a: number) => { const x = lerp(640, 900, Easing.out(Easing.cubic)(k01(a, C.p9, P.achei))), tr = 1 - k01(a, P.achei - 0.1, P.achei + 0.3); return <V>
  <Praia a={a} id="p4p9" />
  <ellipse cx={1660} cy={520} rx={430} ry={480} fill="#fff3bf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="p4j9" a={a} k={2} x={1650} y={1270} s={2.65} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-118, -212]} maoD={[116, -210]} />
    <Puxa id="p4x9" a={a} x={x + 180} y={1280} s={2.45} gap={500} trote={tr} lider={{ ...ANDRE34, expr: "fala", vira: -0.3, maoD: [112, -188] }} seg={{ ...PEDRO34, maoE: [-80, -130], expr: a > P.achei ? "sorri" : "espanto", objE: <g transform="scale(0.85)"><Rede4 /></g> }} />
    <Ov id="p4o9" a={a} k={1} x={170} y={1200} s={1.5} expr="ri" vira={0.6} pulo={20 * abs(s_(a * 8))} maoE={[-100, -190]} maoD={[104, -192]} /></g>
  <Balao x={1080} y={180} w={760} h={230} tam={72} ponta={[x + 200, 420]} txt={["VEM VER", "*QUEM EU ACHEI!*"]} s={salta(a, P.vem - 0.05, 0.25)} />
  <Ref26 x={1650} y={870} txt="JOÃO 1:41" s={salta(a, P.achei + 0.1, 0.25)} />
</V>; };
// ---------------------------------------------------------------- P10 / P11 — a mesma pose: o menino; os gregos
const MENINO = { ...FILHO30, barba: "nenhuma" as const, tunica: "#e9a64c", faixa: "#8a5631", cabeloTipo: "cacheado" as const, pele: PELE.media };
const FoiAndre: React.FC<{ a: number; t: number }> = ({ a, t }) => <Placa x={1330} y={180} w={760} rot={-2.5} linhas={[["FOI *ANDRÉ!*", 122]]} s={salta(a, t - 0.06, 0.22)} />;
const c10 = (a: number) => { const x = lerp(820, 990, suave(a, C.p10, P.foi1 + 0.3)); return <V>
  <Campo27 id="p4c10" />
  <g filter="url(#t2)"><Ps id="p4j10" a={a} k={2} x={1620} y={1270} s={2.65} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-100, -172]} maoD={[70, -130]} />
    <Puxa id="p4x10" a={a} x={x + 90} y={1250} s={2.5} s2={1.8} gap={450} maoY={330} seg={{ ...MENINO, expr: "sorri", maoE: [-70, -130], objE: <g transform="translate(-30 66) scale(0.82)"><Cesta4 /></g> }} />
    <Ov id="p4o10" a={a} k={1} x={180} y={1200} s={1.6} expr="ri" vira={0.6} olho={[22, -4]} pulo={14 * abs(s_(a * 9))} maoE={[-60, -90]} maoD={[118, -150]} /></g>
  <FoiAndre a={a} t={P.foi1} />
</V>; };
const c11 = (a: number) => { const x = lerp(760, 930, suave(a, C.p11, P.foi2 + 0.3)); return <V>
  <Campo27 id="p4c11" />
  <g filter="url(#t2)"><Ps id="p4j11" a={a} k={2} x={1620} y={1270} s={2.65} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-100, -172]} maoD={[70, -130]} />
    <Ps id="p4g2" a={a} k={5} x={x - 660} y={1230 - 16 * abs(s_(a * 9 - 2))} s={2.15} {...GREGOS34[1]} expr="sorri" vira={0.6} maoD={[112, -160]} maoE={[-70, -130]} />
    <Puxa id="p4x11" a={a} x={x + 90} y={1250} s={2.5} s2={2.3} gap={470} maoY={360} seg={{ ...GREGOS34[0], expr: "sorri" }} />
    <Ov id="p4o11" a={a} k={1} x={1190} y={1210} s={1.4} expr="ri" vira={0.5} pulo={14 * abs(s_(a * 9))} maoE={[-96, -180]} maoD={[100, -176]} /></g>
  <FoiAndre a={a} t={P.foi2} />
</V>; };
// ---------------------------------------------------------------- P12 — toda vez: três quadrinhos puxando alguém
const c12 = (a: number) => { const ts = [C.p12, P.aparece - 0.15, P.ta - 0.1], cor = ["#bfe0ec", "#fbe6b8", "#d9ebc4"]; return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  {[0, 1, 2].map((i) => { const e = salta(a, ts[i], 0.24, 1.5); return e > 0 && <g key={i} transform={`translate(${340 + i * 620} 590) scale(${e}) rotate(${(i - 1) * 1.5})`} filter="url(#t2)">
    <rect x={-290} y={-320} width={580} height={640} fill="#fffaf0" {...J27} strokeWidth={7} /><clipPath id={`p4q${i}`}><rect x={-270} y={-300} width={540} height={600} /></clipPath>
    <g clipPath={`url(#p4q${i})`}><rect x={-270} y={-300} width={540} height={600} fill={cor[i]} /><path d="M-270 170 Q0 130 270 180 L270 300 L-270 300 Z" fill={["#f3dca6", "#d9a566", "#a9c97f"][i]} {...J27} />
      {i === 0 && <Puxa id="p4q0x" a={a} x={110} y={390} s={1.55} gap={270} seg={{ ...PEDRO34 }} />}
      {i === 1 && <Puxa id="p4q1x" a={a} x={110} y={390} s={1.55} gap={270} seg={{ ...IDOSA32, expr: "sorri" }} />}
      {i === 2 && <g><Ov id="p4o12" a={a} k={1} x={-130} y={285 - 26 * abs(s_(a * 9 - 1))} s={1.05} rot={9} expr="surpresa" vira={0.6} maoE={[-96, -170]} maoD={[132, -150]} />
        <Ps id="p4q2a" a={a} k={2} x={110} y={390 - 18 * abs(s_(a * 9))} s={1.55} rot={5} {...ANDRE34} expr="sorri" vira={0.5} maoE={[-132, -160]} maoD={[90, -196]} /></g>}
    </g></g>; })}
  <g transform="translate(1400 160)"><Carimbo34 k={k01(a, P.alguem - 0.1, P.alguem + 0.05)} txt="DE NOVO!" s={1.15} rot={-6} /></g>
</V>; };
// ---------------------------------------------------------------- P13 — sabe quem era o irmão? PEDRO
const c13 = (a: number) => { const r = a >= P.pedro - 0.05; return <V>
  <FundoRaios a={a} cx={1180} cy={560} /><ellipse cx={1180} cy={580} rx={520} ry={520} fill="#fff3bf" opacity={r ? 0.85 : 0.2} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p4p13" a={a} k={3} x={1200} y={1370} s={3.0} {...PEDRO34} expr={r ? "sorri" : "calmo"} maoE={r ? [-108, -180] : [-60, -110]} maoD={r ? [108, -180] : [60, -110]} />
    {!r && <g transform={`translate(1200 620) rotate(${4 * s_(a * 6)})`}><circle r={190} fill="#4a3f39" {...J27} strokeWidth={9} /><text y={104} fontFamily={FONTE.titulo} fontSize={300} fill="#fffaf0" textAnchor="middle">?</text></g>}
    <Ov id="p4o13" a={a} k={1} x={420} y={1200} s={2.45} expr={r ? "ri" : "surpresa"} vira={0.6} olho={[24, -10]} pulo={r ? 40 * abs(s_((a - P.pedro) * 7)) : 0} maoE={r ? [-110, -200] : [-60, -90]} maoD={r ? [112, -204] : [30, -150]} /></g>
  {r && a < P.pedro + 0.5 && <Impacto a={a} de={P.pedro} x={1200} y={560} r={520} n={14} />}
  <Placa x={1330} y={180} w={1040} rot={-2} linhas={[["O IRMÃO ERA *PEDRO*", 90]]} s={salta(a, P.pedro - 0.06, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P14 — três mil num dia
const FILAS = [{ y: 640, s: 0.55, n: 24 }, { y: 700, s: 0.68, n: 20 }, { y: 775, s: 0.83, n: 16 }, { y: 870, s: 1.02, n: 13 }, { y: 990, s: 1.25, n: 10 }, { y: 1140, s: 1.5, n: 8 }];
const c14 = (a: number) => { const u = suave(a, C.p14, P.creram), n = Math.round((3000 * u) / 10) * 10; return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ec" /><circle cx={1760} cy={130} r={70} fill="#ffe08a" />
  <path d="M-100 600 L-100 330 L180 330 L180 420 L420 420 L420 280 L700 280 L700 440 L980 440 L980 340 L1260 340 L1260 410 L1560 410 L1560 300 L2020 300 L2020 600 Z" fill="#f6e3bd" {...J27} />
  {[40, 280, 520, 820, 1090, 1380, 1700].map((x) => <path key={x} d={`M${x} 560 l0 -70 q26 -40 52 0 l0 70 Z`} fill="#d9b98c" {...J27} />)}
  <rect x={-200} y={590} width={2400} height={700} fill="#e9d3a4" />
  {FILAS.map((f, j) => <g key={j}>{Array.from({ length: f.n }, (_, i) => { const x = 430 + (i + (j % 2) * 0.5) * (1540 / f.n), ordem = ((i * 7 + j * 11) % 31) / 31, t = C.p14 + (j * 0.09 + ordem * 0.75) * (P.creram - C.p14) * 0.8, e = salta(a, t, 0.22, 2); return e > 0 && <g key={i} transform={`translate(${x} ${f.y - 8 * abs(s_(a * 6 + i + j))}) scale(${f.s * e})`}><Cabeca4 i={i * 5 + j * 3} feliz={a > P.creram - 0.4} /></g>; })}</g>)}
  <g filter="url(#t2)"><path d="M-60 900 L560 900 L540 1200 L-60 1200 Z" fill="#c98a4e" {...J27} strokeWidth={7} /><path d="M-80 870 L580 870 L570 920 L-80 920 Z" fill="#dcae74" {...J27} strokeWidth={7} />
    <Ps id="p4p14" a={a} k={3} x={330} y={885} s={1.9} {...PEDRO34} expr="fala" vira={0.6} maoD={[112, -232 + 16 * s_(a * 8)]} maoE={[-84, -160]} />
    <Ov id="p4o14" a={a} k={1} x={100} y={885} s={1.2} expr="ri" vira={0.6} pulo={14 * abs(s_(a * 8))} maoE={[-96, -184]} maoD={[100, -188]} /></g>
  <Placa x={1400} y={190} w={720} rot={-2} linhas={[[`*${n.toLocaleString("pt-BR")}*`, 170]]} s={salta(a, P.tres - 0.2, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P15 — lá no fundo, o André sorrindo
const c15 = (a: number) => { const e = suave(a, C.p15, C.p16); return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ec" /><path d="M-200 520 L2200 520 L2200 1300 L-200 1300 Z" fill="#e9d3a4" />
  <path d="M-100 540 L-100 250 L380 250 L380 370 L700 370 L700 210 L1120 210 L1120 360 L1500 360 L1500 260 L2020 260 L2020 540 Z" fill="#f6e3bd" {...J27} />
  <g transform={`translate(${-60 * e} 0)`}>
    {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${i * 190} ${600 - 10 * abs(s_(a * 6 + i))}) scale(1.15)`}><Cabeca4 i={i * 7} feliz /></g>)}
    <ellipse cx={1020} cy={620} rx={400} ry={440} fill="#fff3bf" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ps id="p4a15" a={a} k={2} x={1040} y={1360} s={2.9} {...ANDRE34} expr="sorri" vira={-0.3} maoE={[-50, -130]} maoD={[30, -150]} />
      <Ov id="p4o15" a={a} k={1} x={520} y={1180} s={2.0} expr="doce" vira={0.6} olho={[22, -12]} incl={6} maoE={[-60, -96]} maoD={[126, -160]} /></g>
  </g>
  {/* costas da multidão em primeiro plano, só nas bordas */}
  <g filter="url(#t2)">{[[60, 0], [330, 1], [1650, 2], [1900, 3]].map(([x, i]) => <g key={i} transform={`translate(${x} ${1060 + 12 * s_(a * 3 + i)})`}><path d="M-190 260 Q-180 -70 0 -80 Q180 -70 190 260 Z" fill={["#e2705a", "#7fa36b", "#7fb3c8", "#b98bb0"][i]} {...J27} strokeWidth={8} /><circle cy={-150} r={104} fill={["#4a2f1f", "#2f2119", "#6b3f24", "#d9d4ca"][i]} {...J27} strokeWidth={8} /></g>)}</g>
  <Brilhos a={a} pts={[[760, 300, 30], [1360, 340, 36], [1420, 700, 24]]} />
</V>; };
// ---------------------------------------------------------------- P16 — começou num convite: o bilhete cai na água e as ondas abrem
const c16 = (a: number) => { const q = P.convite, u = k01(a, C.p16, q), px = 1240, py = 800, bx = lerp(900, px, u), by = lerp(-80, py, Easing.in(Easing.quad)(u)); return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ec" /><path d="M-200 470 q300 -90 640 -10 q420 -110 860 -10 q360 -80 900 10 L2200 600 L-200 600 Z" fill="#b9d59a" {...J27} />
  <rect x={-200} y={560} width={2400} height={740} fill="#7cc0d8" />
  {[640, 720, 960, 1040].map((y, i) => <path key={y} d={`M${-200 + ((a * 50 + i * 90) % 160)} ${y} ${Array.from({ length: 15 }, () => "q40 -18 80 0 t80 0").join(" ")}`} fill="none" stroke="#a9dbe8" strokeWidth={7} strokeLinecap="round" />)}
  {a >= q - 0.05 && [0, 1, 2, 3, 4].map((i) => { const v = (a - q) * 1.5 - i * 0.2; return v > 0 && v < 1.6 && <ellipse key={i} cx={px} cy={py + 30} rx={80 + v * 620} ry={24 + v * 170} fill="none" stroke="#fffdf6" strokeWidth={14 - v * 6} opacity={1 - v / 1.6} />; })}
  <g filter="url(#t2)">
    <g transform={`translate(${bx} ${a >= q ? py + 6 * s_(a * 6) : by})`}><Bilhete4 s={1.25} rot={a >= q ? -5 + 3 * s_(a * 5) : lerp(-40, -5, u) + 14 * s_(a * 9)} /></g>
    {a >= q && [-2, -1, 1, 2].map((i) => { const v = k01(a, q, q + 0.45); return v < 1 && <path key={i} transform={`translate(${px + i * 130 * v} ${py - 40 - 200 * s_(Math.PI * v) * (3 - abs(i)) * 0.6})`} d="M0 -26 Q22 8 0 16 Q-22 8 0 -26 Z" fill="#a9dbe8" {...J27} />; })}
    <path d="M-100 900 Q260 850 600 900 L660 1200 L-100 1200 Z" fill="#f3dca6" {...J27} strokeWidth={6} />
    <Ov id="p4o16" a={a} k={1} x={330} y={1130} s={2.1} expr={a >= q ? "ri" : "surpresa"} vira={0.6} olho={[24, lerp(-16, 4, u)]} maoE={[-70, -100]} maoD={[118, a >= q ? -206 : -170]} /></g>
</V>; };
// ---------------------------------------------------------------- P17 — Paulo escreve pros amigos
const c17 = (a: number) => <V>
  <Campo27 id="p4c17" />
  <g filter="url(#t2)">
    {[[1330, DISC32[1]], [1560, DISC32[3]], [1780, DISC32[0]]].map(([x, d], i) => <Ps key={i} id={`p4am${i}`} a={a} k={i + 1} x={x as number} y={1250 - (i === 1 ? 60 : 0)} s={2.15} {...(d as object)} expr={a > P.minha - 0.6 ? "sorri" : "calmo"} vira={-0.6} />)}
    <Ps id="p4pa17" a={a} k={2} x={760} y={1280} s={2.65} {...PAULO34} expr="fala" vira={0.5} maoD={[120, -186 + 12 * s_(a * 7)]} maoE={[-20, -150]} />
    <Ov id="p4o17" a={a} k={1} x={240} y={1190} s={1.95} expr="feliz" vira={0.6} olho={[22, -10]} maoE={[-30, -130]} maoD={[96, -146]} objFrente={<g transform={`translate(34 -138) rotate(${-6 + 2 * s_(a * 3)})`}><path d="M-62 -76 L62 -80 L66 76 L-58 80 Z" fill="#fbeed4" {...J27} />{[-48, -22, 4, 30, 54].map((y) => <path key={y} d={`M-40 ${y} L42 ${y - 3}`} stroke="#8a7460" strokeWidth={6} strokeLinecap="round" />)}</g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P18 — a minha coroa... são vocês
const c18 = (a: number) => { const e = salta(a, P.coroa - 0.25, 0.4, 1.4); return <V>
  <FundoRaios a={a} cx={1100} cy={520} /><ellipse cx={1150} cy={560} rx={700} ry={480} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1190 ${790 + 8 * s_(a * 2.4)}) rotate(${1.5 * s_(a * 1.8)})`}><g transform={`scale(${e})`}><CoroaGente4 a={a} t={P.sao - 0.08} s={1.22} /></g></g>
    <Ov id="p4o18" a={a} k={1} x={290} y={1190} s={2.3} expr={a > P.voces ? "ri" : "surpresa"} vira={0.6} olho={[24, -8]} incl={4} maoE={[-70, -100]} maoD={[122, -186]} /></g>
  <Brilhos a={a} pts={[[560, 330, 32], [1800, 280, 40], [1760, 850, 28], [1120, 180, 30]]} />
</V>; };
// ---------------------------------------------------------------- P19 — Paulo abraça os amigos, coroado (1 Ts 2:19)
const c19 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={560} /><ChaoNuvem y={940} a={a} />
  <g filter="url(#t2)">
    <Ps id="p4am4" a={a} k={1} x={640} y={1300} s={2.25} {...DISC32[1]} expr="sorri" vira={0.4} maoD={[96, -190]} />
    <Ps id="p4am5" a={a} k={3} x={1390} y={1300} s={2.25} {...DISC32[3]} expr="sorri" vira={-0.4} maoE={[-96, -190]} />
    <Ps id="p4pa19" a={a} k={2} x={1010} y={1340} s={2.7} {...PAULO34} expr="sorri" maoE={[-128, -196]} maoD={[126, -196]} />
    <g transform="translate(1010 420)"><CoroaGente4 a={a} t={0} s={0.42} /></g>
    <Ov id="p4o19" a={a} k={1} x={230} y={1190} s={1.9} expr="ri" vira={0.6} pulo={22 * abs(s_(a * 7))} maoE={[-100, -196]} maoD={[104, -200]} /></g>
  <Ref26 x={1610} y={250} txt="1 TS 2:19" s={salta(a, P.tess + 0.05, 0.25) * 1.25} />
</V>;
// ---------------------------------------------------------------- P20 — hoje: "VEM COMIGO?"
const Fone: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}>{children}</g>;
const c20 = (a: number) => { const env = a >= P.chamou - 0.1, u = suave(a, P.chamou - 0.1, P.chamou + 0.35); return <V>
  <rect x={-200} y={-200} width={1160} height={1500} fill="#fbe6b8" /><rect x={960} y={-200} width={1200} height={1500} fill="#cfdde6" />
  <rect x={-200} y={900} width={2400} height={400} fill="#d9a566" /><path d="M-200 900 L2200 900 M960 -200 L960 1300" stroke={L} strokeWidth={12} />
  <g filter="url(#t2)">
    <Bia id="p4b20" a={a} x={560} y={1330} s={2.55} expr={env ? "sorri" : "calmo"} vira={0.3} maoE={[-30, -140]} maoD={[76, -156]} objD={<g transform="translate(10 -30) rotate(8)"><rect x={-26} y={-46} width={52} height={92} rx={9} fill="#2f2a3a" {...J27} strokeWidth={3} /><rect x={-19} y={-37} width={38} height={72} rx={4} fill="#bfe0ec" /></g>} />
    <Rafa id="p4r20" a={a} x={1420} y={1340} s={2.55} expr={a > P.chamou + 0.3 ? "espanto" : "triste"} incl={a > P.chamou + 0.3 ? 0 : 9} vira={-0.3} maoE={[-70, -150]} maoD={[30, -150]} objE={<g transform="translate(-6 -34) rotate(-8)"><rect x={-26} y={-46} width={52} height={92} rx={9} fill="#2f2a3a" {...J27} strokeWidth={3} /><rect x={-19} y={-37} width={38} height={72} rx={4} fill={env && u > 0.9 ? "#cfe8b4" : "#8d9aa0"} /></g>} />
    <Ov id="p4o20" a={a} k={1} x={200} y={1180} s={1.6} expr="feliz" vira={0.6} olho={[24, -10]} maoE={[-60, -90]} maoD={[122, -170]} />
  </g>
  <Fone x={lerp(760, 1340, u)} y={330 - 110 * s_(Math.PI * u)}><g transform={`scale(${salta(a, P.aquela + 0.05, 0.25)})`}><Balao x={0} y={0} w={640} h={160} tam={76} ponta={u < 0.5 ? [-120, 180] : [60, 180]} txt={["*VEM COMIGO?*"]} /></g></Fone>
</V>; };
// ---------------------------------------------------------------- P21 — hoje tá de pé: Bia leva o Rafa pela mão até a igreja
const c21 = (a: number) => { const x = lerp(560, 760, k01(a, C.p21, C.p22 + 0.3)); return <V>
  <Campo27 id="p4c21" />
  <ellipse cx={1470} cy={560} rx={460} ry={480} fill="#fff3bf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform="translate(1490 940) scale(0.93)"><Igrejinha abre={1} sino={16 * s_(a * 7)} /></g>
    <Puxa id="p4x21" a={a} x={x + 230} y={1270} s={2.45} s2={2.5} gap={460} maoY={390} trote={0.55} lider={{ mulher: true, tunica: "#7fb08a", faixa: "#f2c063", cabeloTipo: "longo", cabelo: "#7a4526", pele: PELE.media, barba: "nenhuma", expr: "sorri", vira: 0.3 }} seg={{ tunica: "#e58a3c", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3a2517", barba: "curta", barbaCor: "#3a2517", pele: PELE.morena, expr: "sorri", rot: 0 }} />
    <Ov id="p4o21" a={a} k={1} x={1180} y={1190} s={1.45} expr="ri" vira={-0.5} olho={[-22, -8]} pulo={18 * abs(s_(a * 8))} maoE={[-104, -186]} maoD={[60, -90]} /></g>
  <Brilhos a={a} pts={[[1150, 330, 28], [1800, 300, 34]]} />
</V>; };
// ---------------------------------------------------------------- P22 — ela vai com você: os dois na porta do céu; a mala amarela PASSA
const HIT = D(P.com + 0.08);
const c22 = (a: number) => { const u = Easing.out(Easing.cubic)(k01(a, C.p22 - 0.1, HIT)), luz = a >= HIT ? 1 : 0; return <V>
  <Saguao a={a} px={1330} s={1.45} y={960} />
  <g filter="url(#t2)">
    <g transform="translate(400 930) scale(0.95)"><RaioX34 parte="fundo" luz={luz} a={a} /><g transform={`translate(${lerp(-200, 0, u)} -8)`}><Mala34 {...AM} s={0.72} /></g><RaioX34 parte="frente" luz={luz} a={a} /></g>
    <Puxa id="p4x22" a={a} x={lerp(1420, 1500, u)} y={1270} s={2.35} gap={430} maoY={370} trote={0.3} lider={{ mulher: true, tunica: "#7fb08a", faixa: "#f2c063", cabeloTipo: "longo", cabelo: "#7a4526", pele: PELE.media, barba: "nenhuma", expr: "sorri", vira: -0.2, maoD: [70, -130] }} seg={{ tunica: "#e58a3c", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3a2517", barba: "curta", barbaCor: "#3a2517", pele: PELE.morena, expr: "sorri", rot: 0, maoE: [-66, -130] }} />
    <Ov id="p4o22" a={a} k={1} x={710} y={1190} s={1.55} expr={luz ? "ri" : "doce"} vira={0.5} olho={[20, -10]} pulo={luz ? 24 * abs(s_((a - HIT) * 7)) : 0} maoE={[-118, -176]} maoD={[100, -150]} /></g>
  {a >= HIT && a < HIT + 0.6 && <Impacto a={a} de={HIT} x={400} y={420} r={360} n={12} />}
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 1000, 580), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.07, 960, 540, 1200, 520), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.03), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1000, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 540, 1000, 600), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1180, 560), tremor: (a) => tremor(a, [P.pedro], 11, 0.3), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.08, 960, 540, 1000, 580), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1100, 700), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1180, 600), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1000, 500), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.03), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c22 },
];
export const APOIO_4: Ap[] = [
  { t: P.trouxe - 0.05, txt: "QUEM VOCÊ *TROUXE*", ate: C.p2 - 0.1 }, { t: P.prega - 0.05, txt: "SEM PREGAÇÃO *NENHUMA*", ate: C.p5 - 0.1 }, { t: P.coisa - 0.3, txt: "REPARA *NUMA COISA*", ate: C.p6 - 0.1 },
  { t: P.e - 0.05, txt: "A *PRIMEIRA* COISA", ate: C.p9 - 0.1 }, { t: P.paes - 0.05, txt: "O MENINO DOS *CINCO PÃES*", ate: C.p11 - 0.1 }, { t: P.estr - 0.05, txt: "OS *ESTRANGEIROS*", ate: C.p12 - 0.1 },
  { t: P.vez - 0.05, txt: "SEMPRE TRAZENDO *ALGUÉM*", ate: C.p13 - 0.1 }, { t: P.creram - 0.05, txt: "NUM *DIA SÓ*", ate: C.p16 - 0.1 }, { t: P.convite - 0.05, txt: "COMEÇOU NUM *CONVITE*", ate: C.p17 - 0.1 },
  { t: P.voces - 0.05, txt: "MINHA COROA SÃO *VOCÊS*", ate: C.p20 - 0.1 }, { t: P.pe - 0.05, txt: "HOJE TÁ *DE PÉ*", ate: C.p22 - 0.05 }, { t: P.com - 0.05, txt: "VAI *COM VOCÊ*", ate: INI.i3 - 0.05 },
];
export const SFX_4: Sfx[] = [
  { t: P.quem - 0.1, sfx: "pop", forca: 0.55 }, { t: P.quem + 0.1, sfx: "boing", forca: 0.4 }, { t: C.p2, sfx: "whoosh", forca: 0.35 }, { t: P.doze - 0.2, sfx: "caneta", forca: 0.4 }, { t: P.quase + 0.35, sfx: "pop", forca: 0.4 },
  { t: P.prega, sfx: "vento_seco", forca: 0.35 }, { t: C.p5, sfx: "whoosh", forca: 0.35 }, { t: P.coisa, sfx: "ding", forca: 0.35 }, { t: P.jesus, sfx: "coral_brilho", forca: 0.35 }, { t: C.p7 + 0.45, sfx: "whoosh", forca: 0.55 },
  { t: P.buscar, sfx: "poeira", forca: 0.4 }, { t: P.vem, sfx: "pop", forca: 0.45 }, { t: P.foi1, sfx: "pop", forca: 0.45 }, { t: P.foi2, sfx: "pop", forca: 0.45 },
  { t: C.p12, sfx: "pop", forca: 0.4 }, { t: P.aparece - 0.15, sfx: "pop", forca: 0.4 }, { t: P.ta - 0.1, sfx: "boing", forca: 0.4 }, { t: P.alguem - 0.05, sfx: "carimbo", forca: 0.55 },
  { t: P.pedro, sfx: "tum", forca: 0.55 }, { t: C.p14 + 0.1, sfx: "multidao", forca: 0.4 }, { t: P.creram, sfx: "sinos_alegria", forca: 0.3 }, { t: P.convite, sfx: "gota", forca: 0.55 },
  { t: C.p17, sfx: "pagina", forca: 0.35 }, { t: P.coroa - 0.2, sfx: "luz", forca: 0.45 }, ...[0, 2, 4].map((i) => ({ t: P.sao + i * 0.13, sfx: "pop", forca: 0.3 })), { t: C.p19, sfx: "abraco", forca: 0.4 },
  { t: P.aquela + 0.05, sfx: "pop", forca: 0.35 }, { t: P.chamou - 0.1, sfx: "whoosh", forca: 0.35 }, { t: C.p21, sfx: "sino", forca: 0.35 }, { t: HIT, sfx: "ding", forca: 0.6 },
];
