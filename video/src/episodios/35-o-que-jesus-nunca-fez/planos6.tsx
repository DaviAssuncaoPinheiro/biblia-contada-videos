// Ep. 35 — PARTE 6: item 4, NUNCA JOGOU NA CARA (I4–I4j, J3): a promessa rasgada, o galo, o café da manhã na praia e a mesa de hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { Cozinha } from "../27-nao-vai-existir-no-ceu/kit27";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, BarcoG32, Campo27, Fogueira35, FundoRaios, Galo35, J27, JESUS2, Mar32, MarFrente32, Mesa, MOCA35, Pao35, Patio35, PEDRO34, Praia27, Rafa, Rebanho33, Sala33 } from "./kit35";
import { Amo6, Bronca6, Cadeira6, Caderno6, Cafe6, Dedo6, Gotas6, Guardanapo6, MaoCaneta6, Meio6p, Pedra6, Pensa6, Placar6, PraiaLonge6, Prato6, Puf6, Rede6, Risco6, Solto6, Tumulo6, Xis6 } from "./elenco6";
import { FONTE } from "../../estilo/tintaPapel";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const P = {
  quarta: w("I4", "quarta"), pra: w("I4", "Pra"), prom: w("I4", "prometeu"), e: w("I4", "e", 2), cump: w("I4", "cumpriu"),
  quatro: w("I4b", "Quatro"), nunca: w("I4b", "nunca"), jogou: w("I4b", "jogou"), cara: w("I4b", "cara"),
  pedro: w("I4c", "Pedro"), eu: w("I4c", "eu"), mas: w("I4c", "mas"), poucas: w("I4c", "poucas"), falou: w("I4c", "falou"), tres: w("I4c", "três"), nem: w("I4c", "nem"), jes: w("I4c", "Jesus"),
  galo: w("I4d", "galo"), cantou: w("I4d", "cantou"), saiu: w("I4d", "saiu"), chor: w("I4d", "chorando"),
  passou: w("I4e", "Passou"), ress: w("I4e", "ressuscitado"), epedro: w("I4e", "e"), pesc: w("I4e", "pescando"), quem: w("I4e", "quem"), praia: w("I4e", "praia"), jesus: w("I4e", "Jesus", 2),
  voce: w("I4f", "Você"), sabe: w("I4f", "sabe"), aviseiEu: w("I4f", "Eu"), avisei: w("I4f", "avisei"), cade: w("I4f", "Cadê"), promessa: w("I4f", "promessa"),
  nao: w("I4g", "Não"), acend: w("I4g", "acendido"), fogo: w("I4g", "foguinho"), peixe: w("I4g", "peixe"), pao: w("I4g", "pão"),
  vem: w("J3", "Vem"), comer: w("J3", "comer"),
  cafe: w("I4h", "Café"), praq: w("I4h", "pra"), falouq: w("I4h", "falou"), conhecia: w("I4h", "conhecia"), ele: w("I4h", "ele"),
  tres1: w("I4i", "Três"), vezes1: w("I4i", "vezes"), pedro1: w("I4i", "Pedro"), negou: w("I4i", "negou"), tres2: w("I4i", "Três", 2), vezes2: w("I4i", "vezes", 2), jes2: w("I4i", "Jesus"), eu2: w("I4i", "eu"), te: w("I4i", "te"), amo: w("I4i", "amo"), ainda: w("I4i", "E"), cuidar: w("I4i", "cuidar"), ovelhas: w("I4i", "ovelhas"),
  talvez: w("I4j", "Talvez"), prometeu: w("I4j", "prometeu"), parar: w("I4j", "parar"), q2: w("I4j", "Que", 2), voltar: w("I4j", "voltar"), q3: w("I4j", "Que", 3), dif: w("I4j", "diferente"), eele: w("I4j", "E"), coisa: w("I4j", "coisa"), vem2: w("I4j", "vem"), comer2: w("I4j", "comer"),
};
const C = {
  p2: D(P.e - 0.2), p3: D(P.quatro - 0.08), p4: D(P.pedro - 0.09), p5: D(P.eu - 0.08), p6: D(P.poucas - 0.56), p7: D(P.falou - 0.08),
  p8: D(P.galo - 0.1), p9: D(P.saiu - 0.58), p10: D(P.passou - 0.09), p11: D(P.epedro - 0.08), p12: D(P.pesc - 0.08), p13: D(P.quem + 0.18), p14: D(P.jesus - 0.08),
  p15: D(P.voce + 0.8), p16: D(P.cade - 0.08), p17: D(P.nao - 0.08), p18: D(P.acend - 0.1), p19: D(P.peixe - 0.4), p20: D(P.pao - 0.74), p21: D(P.vem - 0.12), p22: D(P.cafe + 0.2),
  p23: D(P.tres1 - 0.08), p24: D(P.tres2 - 0.08), p25: D(P.eu2 - 0.08), p26: D(P.ainda - 0.08), p27: D(P.cuidar - 0.08),
  p28: D(P.talvez - 0.08), p29: D(P.parar - 0.3), p30: D(P.q3 - 0.08), p31: D(P.eele - 0.08), p32: D(P.vem2 - 0.37),
};

// ---------------------------------------------------------------- cenários e atalhos
const Praia: React.FC<{ a: number; id: string }> = ({ a, id }) => <><Praia27 id={id} a={a} /></>;
const Halo: React.FC<{ x: number; y: number; rx?: number; ry?: number; op?: number }> = ({ x, y, rx = 560, ry = 500, op = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff3bf" opacity={op} filter="url(#bri2)" />;

// ---------------------------------------------------------------- 1 — o papel "EU PROMETO" rasga e cai
const c1 = (a: number) => { const r = suave(a, P.quarta - 0.06, P.quarta + 0.3), q = Easing.in(Easing.quad)(k01(a, P.quarta + 0.25, P.pra + 0.5)); const chao: [number, number, number][] = [[660, 900, -24], [1420, 880, 18], [860, 1010, 12], [1250, 1020, -16]]; const meio = [[-135, -165], [140, -140], [-140, 160], [130, 170]]; return <V>
  <Sala33 janela={1600} cor={["#dfe2ea", "#cfd4e0"]} />
  <g filter="url(#t2)">
    {[0, 1, 2, 3].map((p) => { const [mx, my] = meio[p], [fx, fy, fr] = chao[p]; return <Solto6 key={p} id="s1" p={p} x={lerp(1040 + mx * (1 + 0.45 * r), fx, q)} y={lerp(470 + my * (1 + 0.45 * r), fy, q)} rot={lerp((p % 2 ? 9 : -9) * r, fr, q) + 3 * s_(a * 5 + p) * (1 - q)} chato={lerp(1, 0.6, q)} s={lerp(1, 0.86, q)} />; })}
    <Ov id="p6o1" a={a} k={1} x={330} y={1190} s={2.4} expr={a > P.quarta ? "surpresa" : "feliz"} vira={0.6} olho={[22, lerp(-10, 10, q)]} maoE={[-70, -90]} maoD={[118, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 2 — a ovelhinha junta os pedaços
const c2 = (a: number) => { const j = suave(a, C.p2, P.cump + 0.2); return <V>
  <Sala33 janela={null} cor={["#e7dbe6", "#dacbd9"]} />
  <g filter="url(#t2)">
    <Rafa id="p6r2" a={a} x={1530} y={1330} s={2.6} expr="triste" vira={-0.5} olho={[-16, 10]} incl={-7} maoE={[-30, -120]} maoD={[30, -112]} />
    <Solto6 id="s2" p={0} x={lerp(230, 450, j)} y={lerp(930, 880, j)} rot={lerp(-20, 0, j)} chato={0.66} />
    <Solto6 id="s2" p={1} x={lerp(980, 730, j)} y={lerp(1010, 892, j)} rot={lerp(24, 0, j)} chato={0.66} />
    <Solto6 id="s2" p={2} x={lerp(360, 452, j)} y={1070} rot={lerp(14, 0, j)} chato={0.66} />
    <Ov id="p6o2" a={a} k={1} x={1100} y={1110} s={2.15} expr="triste" vira={-0.6} olho={[-22, 12]} sentada incl={-6} maoE={[-122, lerp(-40, -74, j)]} maoD={[-20, -52]} objE={<g transform="scale(0.3)"><Solto6 id="s2m" p={3} x={0} y={0} rot={-12} chato={0.8} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- 3 — o dedo apontando, que Jesus abaixa com calma
const c3 = (a: number) => { const ent = Easing.out(Easing.back(1.2))(k01(a, C.p3, C.p3 + 0.4)), d = suave(a, P.jogou - 0.15, P.cara + 0.2); const px = lerp(3100, 2240, ent), py = 760, th = -11 * d, js = 2.7, jx = 900; const hx = 1215, hy = py - (px - hx) * s_((th * Math.PI) / 180) - 62; return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)">
    <Rafa id="p6r3" a={a} x={420} y={1390} s={2.6} expr={d > 0.6 ? "sorri" : "triste"} vira={0.5} olho={[18, d > 0.6 ? -8 : 8]} incl={lerp(10, 0, d)} maoE={[-40, -150]} maoD={[30, -176]} />
    <g transform={`rotate(${th} ${px} ${py})`}><g transform={`translate(${px - 1080} ${py})`}><Dedo6 /></g></g>
    <Ps id="p6j3" a={a} k={2} x={jx} y={1400} s={js} {...JESUS2} expr={d > 0.5 ? "sorri" : "calmo"} vira={0.5} maoE={[-64, -130]} maoD={[(hx - jx) / js, Math.max(-270, (hy - 1400) / js)]} />
    <Ov id="p6o3" a={a} k={1} x={170} y={1250} s={1.65} expr={d > 0.6 ? "feliz" : "medo"} vira={0.6} olho={[22, -6]} maoE={[-60, -110]} maoD={[90, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 4 — Pedro de peito estufado
const c4 = (a: number) => { const k = salta(a, P.pedro - 0.05, 0.4, 1.6); return <V>
  <Campo27 id="p6c4" />
  <Halo x={1260} y={520} rx={480} op={0.6} />
  <g filter="url(#t2)">
    <Ps id="p6j4" a={a} k={2} x={440} y={1300} s={2.4} {...JESUS2} expr="calmo" vira={0.5} olho={[20, 0]} maoE={[-60, -120]} maoD={[64, -130]} />
    <Ps id="p6p4" a={a} k={1} x={1270} y={1420} s={3.0 + 0.1 * k} {...PEDRO34} larg={1.12 + 0.14 * k} expr="firme" vira={-0.15} incl={-6 * k} maoE={[14, -188]} maoD={[112, -130]} />
    <Ov id="p6o4" a={a} k={1} x={1720} y={1160} s={1.75} expr="firme" vira={-0.6} olho={[-20, -10]} incl={-7 * k} maoE={[-20, -128]} maoD={[92, -108]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 5 — "eu morro, mas não te abandono!"
const c5 = (a: number) => <V>
  <FundoRaios a={a} cx={1360} cy={520} />
  <g filter="url(#t2)">
    <Ps id="p6p5" a={a} k={1} x={1370} y={1700} s={4.2} {...PEDRO34} expr={a < P.mas - 0.1 ? "clama" : "firme"} boca={boca(a, "I4c")} vira={-0.4} incl={-3 + s_(a * 6)} maoE={[8, -178]} maoD={[100, -130]} />
    <Ov id="p6o5" a={a} k={1} x={360} y={1230} s={1.85} expr="surpresa" vira={0.6} olho={[22, -12]} maoE={[-96, -176]} maoD={[104, -184]} />
  </g>
  <Balao x={560} y={450} w={830} h={340} txt={["EU MORRO,", "MAS NÃO TE", "*ABANDONO!*"]} tam={92} ponta={[1110, 640]} s={salta(a, P.eu - 0.06, 0.24)} rot={-2} />
</V>;
// ---------------------------------------------------------------- 6 — poucas horas depois, no pátio
const c6 = (a: number) => { const m = suave(a, C.p6 + 0.1, P.poucas + 0.8), ap = k01(a, P.poucas + 0.55, P.poucas + 0.85), x = lerp(60, 520, m); return <V>
  <Patio35 />
  <g filter="url(#t2)">
    <Ps id="p6p6" a={a} k={1} x={1500} y={1330} s={2.55} {...PEDRO34} expr={ap > 0.4 ? "espanto" : "calmo"} vira={ap > 0.4 ? -0.6 : 0.1} maoE={[-84, -130]} maoD={[44, -150]} />
    <g transform="translate(1040 1060)"><Fogueira35 a={a} s={0.8} peixes={0} /></g>
    <Ps id="p6m6" a={a} k={2} x={x} y={1310 - 14 * abs(s_(a * 9)) * (1 - m)} s={2.45} {...MOCA35} expr={ap > 0.4 ? "fala" : "calmo"} vira={0.6} maoE={[-60, -110]} maoD={[lerp(60, 128, ap), lerp(-130, -222, ap)]} dedoD />
    <Ov id="p6o6" a={a} k={1} x={1790} y={1150} s={1.55} expr={ap > 0.4 ? "medo" : "feliz"} vira={-0.6} olho={[-22, -6]} maoE={[-70, -120]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 7 — três vezes: NÃO CONHEÇO
const c7 = (a: number) => { const ts = [P.tres - 0.05, P.nem - 0.05, P.jes - 0.05], n = ts.filter((t) => a >= t).length, sh = s_(a * 17) * (n ? 1 : 0); return <V>
  <Patio35 />
  <g filter="url(#t2)">
    <Ps id="p6m7" a={a} k={2} x={320} y={1330} s={2.45} {...MOCA35} expr="fala" vira={0.6} maoE={[-60, -110]} maoD={[126, -212]} dedoD />
    <Ps id="p6p7" a={a} k={1} x={1520} y={1430} s={2.85} {...PEDRO34} expr={n >= 3 ? "triste" : "clama"} vira={-0.4 + 0.25 * sh} incl={5 * sh} maoE={[-104 - 18 * sh, -196]} maoD={[94 - 18 * sh, -196]} />
    <Ov id="p6o7" a={a} k={1} x={880} y={1250} s={1.6} expr={n >= 3 ? "triste" : "surpresa"} vira={0.6} olho={[22, -14]} incl={4 * sh} maoE={[-90, -196]} maoD={[90, -196]} />
  </g>
  {ts.map((t, i) => <Balao key={i} x={[990, 930, 1010][i]} y={170 + i * 196} w={660} h={158} txt={["*NÃO* CONHEÇO!"]} tam={72} ponta={[1380, 460 + i * 60]} s={salta(a, t, 0.22, 1.8)} rot={[-3, 2.5, -2][i]} />)}
</V>; };
// ---------------------------------------------------------------- 8 — o galo canta
const c8 = (a: number) => { const k = salta(a, P.galo + 0.12, 0.2, 1.4); return <V>
  <g transform="translate(0 200)"><Patio35 /></g>
  <rect x={-300} y={-300} width={2600} height={305} fill="#fbdcc0" />
  <Halo x={1150} y={430} rx={420} ry={360} />
  <g filter="url(#t2)">
    <g transform="translate(1150 722)"><Galo35 a={a} s={2.3} canta={k * (0.86 + 0.14 * s_(a * 20))} /></g>
    <Ov id="p6o8" a={a} k={1} x={420} y={1240} s={2.3} expr={a > P.cantou - 0.1 ? "medo" : "surpresa"} pulo={a > P.galo + 0.15 ? 30 * Math.max(0, s_(Math.PI * k01(a, P.galo + 0.15, P.galo + 0.55))) : 0} vira={0.6} olho={[22, -18]} maoE={[-96, -186]} maoD={[86, -188]} />
  </g>
  <Balao x={1650} y={250} w={480} h={200} txt={["*COCORICÓ!*"]} tam={82} ponta={[1420, 270]} s={k * (1 + 0.04 * s_(a * 24))} rot={4} />
</V>; };
// ---------------------------------------------------------------- 9 — Pedro congela e vai embora chorando
const c9 = (a: number) => { const sai = a > P.saiu + 0.15, m = suave(a, P.saiu + 0.15, C.p10 + 0.2), passo = sai ? abs(s_(a * 8)) : 0; return <V>
  <Patio35 />
  <g filter="url(#t2)">
    <g transform="translate(1790 488)"><Galo35 a={a} s={0.72} /></g>
    <Ps id="p6p9" a={a} k={1} x={lerp(930, 1330, m)} y={1440 - 14 * passo} s={3.0} {...PEDRO34} expr={sai ? "chora" : "espanto"} vira={sai ? 0.4 : 0.1} incl={sai ? 11 : 0} lagrima={sai ? k01(a, P.saiu + 0.2, P.chor + 0.4) : 0} maoE={sai ? [-60, -110] : [-90, -150]} maoD={sai ? [30, -266] : [90, -150]} />
    <Ov id="p6o9" a={a} k={1} x={lerp(300, 620, m)} y={1220 - 10 * passo} s={1.9} expr={sai ? "triste" : "surpresa"} passo={sai ? s_(a * 10) : 0} vira={0.6} olho={[24, -12]} maoE={[-60, -90]} maoD={[110, -156]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 10 — passou um tempo: ressuscitou
const c10 = (a: number) => { const sobe = suave(a, C.p10, P.ress + 0.3), j = salta(a, P.ress - 0.55, 0.4, 1.3); return <V>
  <Campo27 id="p6c10" />
  <Halo x={1370} y={lerp(760, 520, sobe)} rx={lerp(200, 520, sobe)} ry={lerp(200, 500, sobe)} op={0.85} />
  <g filter="url(#t2)">
    <g transform="translate(610 940)"><Tumulo6 a={a} /></g>
    <g transform={`translate(1380 ${lerp(1500, 1390, j)})`}><Ps id="p6j10" a={a} k={2} x={0} y={0} s={2.6} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-108, -170]} maoD={[108, -170]} /></g>
    <Ov id="p6o10" a={a} k={1} x={520} y={1220} s={2.1} expr={j > 0.5 ? "ri" : "surpresa"} pulo={j > 0.5 ? 34 * abs(s_(a * 8)) : 0} vira={0.6} olho={[22, -8]} maoE={[-96, -200]} maoD={[108, -196]} />
  </g>
  <Brilhos a={a} pts={[[1100, 300, 30], [1720, 380, 36], [1760, 700, 24]]} />
</V>; };
// ---------------------------------------------------------------- 11 — no barco, rede vazia
const c11 = (a: number) => { const b = 10 * s_(a * 2.4); return <V>
  <Mar32 a={a} calmo={1} />
  <g filter="url(#t2)" transform={`translate(0 ${b})`}>
    <g transform="translate(920 830) scale(1.15)"><BarcoG32 parte="fundo" /></g>
    <Ps id="p6p11" a={a} k={1} x={1180} y={1180} s={2.75} {...PEDRO34} expr="triste" vira={0.5} olho={[20, -2]} incl={6} maoE={[-50, -120]} maoD={[116, -172]} />
    <Ov id="p6o11" a={a} k={1} x={500} y={1010} s={2.0} expr="triste" vira={0.6} olho={[20, 4]} maoE={[-60, -96]} maoD={[104, -150]} />
    <g transform="translate(920 830) scale(1.15)"><BarcoG32 parte="frente" /></g>
    <g transform={`translate(${1180 + 128 * 2.75} ${1180 - 172 * 2.75}) scale(2.75) rotate(${3 * s_(a * 2)})`}><Rede6 /></g>
  </g>
  <MarFrente32 a={a} calmo={1} />
</V>; };
// ---------------------------------------------------------------- 12 — alguém bem longe na praia, com fumacinha
const c12 = (a: number) => { const b = 8 * s_(a * 2.4); return <V>
  <Mar32 a={a} calmo={1} />
  <g filter="url(#t2)">
    <g transform="translate(980 700)"><PraiaLonge6 a={a} /><Ps id="p6j12" a={a} k={2} x={620} y={10} s={0.62} {...JESUS2} expr="sorri" maoD={[96, -240 + 24 * s_(a * 6)]} /><g transform="translate(450 6)"><Fogueira35 a={a} s={0.3} /></g></g>
    <g transform={`translate(0 ${b})`}>
      <Ps id="p6p12" a={a} k={1} x={640} y={1230} s={2.5} {...PEDRO34} expr="calmo" vira={0.6} olho={[26, -4]} incl={6} maoE={[-70, -120]} maoD={[60, -190]} />
      <Ov id="p6o12" a={a} k={1} x={220} y={1070} s={1.7} expr="surpresa" vira={0.6} olho={[24, -6]} maoE={[-60, -96]} maoD={[126, -168]} />
      <g transform="translate(360 900) scale(0.95)"><BarcoG32 parte="frente" /></g>
    </g>
  </g>
</V>; };
// ---------------------------------------------------------------- 13 — Pedro aperta os olhos
const c13 = (a: number) => { const z = suave(a, C.p13, C.p14), ab = a > P.praia + 0.35; return <V>
  <Mar32 a={a} calmo={1} />
  <g filter="url(#t2)">
    <Ps id="p6p13" a={a} k={1} x={1180} y={1800 + 40 * z} s={4.4 + 0.25 * z} {...PEDRO34} expr={ab ? "espanto" : "firme"} vira={0.3} olho={[20, -4]} incl={lerp(2, 8, z)} maoE={[-80, -130]} maoD={[80, -130]} />
    <Ov id="p6o13" a={a} k={1} x={390} y={1220} s={2.35} expr={ab ? "surpresa" : "firme"} vira={0.6} olho={[24, -8]} incl={6} maoE={[-60, -90]} maoD={[46, -236]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 14 — é Jesus!
const c14 = (a: number) => { const e = salta(a, C.p14, 0.35, 1.2); return <V>
  <Praia a={a} id="p6b14" />
  <Halo x={1100} y={520} />
  <g filter="url(#t2)">
    <g transform="translate(420 1070)"><Fogueira35 a={a} s={0.95} /></g>
    <Ps id="p6j14" a={a} k={2} x={1140} y={1460} s={3.0 + 0.2 * e} {...JESUS2} expr="sorri" vira={-0.15} maoE={[-70, -120]} maoD={[116, -236 + 20 * s_(a * 9)]} />
    <Ov id="p6o14" a={a} k={1} x={1680} y={1220} s={1.85} expr="ri" pulo={36 * abs(s_(a * 9))} vira={-0.6} olho={[-22, -10]} maoE={[-108, -188]} maoD={[92, -196]} />
  </g>
  <Brilhos a={a} pts={[[720, 300, 34], [1560, 260, 30], [1740, 520, 24]]} />
</V>; };
// ---------------------------------------------------------------- 15 — o que Pedro IMAGINA: a bronca
const c15 = (a: number) => { const g = salta(a, C.p15, 0.35, 1.2), l = salta(a, P.aviseiEu - 0.08, 0.25, 1.7); return <V>
  <Sala33 janela={null} cor={["#d9dfe6", "#cbd3dc"]} />
  <g filter="url(#t2)">
    <g transform={`translate(1270 440) scale(${g})`}><Pensa6 a={a} w={1000} h={620} ate={[-640, 200]}>
      {l <= 0 ? <g>{[-110, 0, 110].map((x, i) => <circle key={x} cx={x} cy={14 * s_(a * 9 - i)} r={32} fill="#8d97a8" {...J27} />)}</g> : <g transform={`scale(${l}) rotate(-3)`}><Bronca6 k={abs(s_(a * 11))} /></g>}
    </Pensa6></g>
    <Ps id="p6p15" a={a} k={1} x={450} y={1440} s={2.75} {...PEDRO34} expr="triste" vira={0.4} olho={[18, -14]} incl={-9} maoE={[-20, -168]} maoD={[24, -176]} />
    <Ov id="p6o15" a={a} k={1} x={1560} y={1250} s={1.6} expr={l > 0 ? "medo" : "triste"} vira={-0.6} olho={[-20, -16]} maoE={[-50, -100]} maoD={[60, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 16 — placar 3 X e "cadê sua promessa?"
const c16 = (a: number) => { const enc = suave(a, C.p16, P.promessa + 0.2); return <V>
  <Sala33 janela={null} cor={["#c9d0dc", "#bbc3d2"]} />
  <g filter="url(#t2)">
    <g transform="translate(770 560)"><Pensa6 a={a} w={1060} h={620} ate={[610, 190]}>
      <g transform="translate(0 -80)">{[-200, 0, 200].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><Xis6 k={k01(a, C.p16 + 0.02 + i * 0.14, C.p16 + 0.14 + i * 0.14)} r={66} /></g>)}</g>
      <g transform={`translate(0 ${110}) scale(${salta(a, P.promessa - 0.2, 0.25)})`}><text y={0} fontFamily={FONTE.titulo} fontSize={88} fill={L} textAnchor="middle">CADÊ A SUA</text><text y={94} fontFamily={FONTE.titulo} fontSize={104} fill="#c8392b" textAnchor="middle">PROMESSA?</text></g>
    </Pensa6></g>
    <Ps id="p6p16" a={a} k={1} x={1600} y={1360} s={lerp(2.7, 2.3, enc)} {...PEDRO34} expr="chora" vira={-0.4} incl={10} maoE={[-16, -150]} maoD={[18, -158]} />
    <Ov id="p6o16" a={a} k={1} x={1300} y={1270} s={1.4} expr="triste" vira={0.5} olho={[18, -6]} maoE={[-34, -206]} maoD={[34, -206]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 17 — "Não." a lista vira fumacinha
const c17 = (a: number) => { const t = P.nao + 0.08, u = k01(a, t, t + 0.75); return <V>
  <Praia a={a} id="p6b17" />
  <Halo x={1300} y={520} />
  <g filter="url(#t2)">
    <Ps id="p6j17" a={a} k={2} x={1340} y={1450} s={3.1} {...JESUS2} expr={a > t + 0.3 ? "sorri" : "calmo"} vira={-0.45} maoE={[lerp(-128, -90, u), lerp(-230, -140, u)]} maoD={[60, -120]} />
    {a < t + 0.16 && <g transform={`translate(640 520) rotate(${-5 + 3 * s_(a * 30) * k01(a, t - 0.1, t)}) scale(${1 - 3 * u})`}><Bronca6 /></g>}
    <g transform="translate(640 520)"><Puf6 k={u} r={270} /></g>
    <Ov id="p6o17" a={a} k={1} x={360} y={1270} s={2.1} expr={a > t + 0.2 ? "ri" : "surpresa"} vira={0.6} olho={[22, -16]} maoE={[-60, -110]} maoD={[92, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 18 — o foguinho
const c18 = (a: number) => { const f = salta(a, P.fogo - 0.18, 0.4, 1.6); return <V>
  <Praia a={a} id="p6b18" />
  <g filter="url(#t2)">
    <Ps id="p6j18" a={a} k={2} x={720} y={1330} s={2.7} {...JESUS2} expr="sorri" vira={0.6} olho={[24, 14]} incl={8} maoE={[30, -130]} maoD={[126, -138 + 8 * s_(a * 10)]} />
    <g transform="translate(700 930)"><Pedra6 w={520} /></g>
    <g transform="translate(1260 970)"><path d="M-150 0 L130 -30 M140 0 L-130 -34" stroke="#7a4a2c" strokeWidth={36} strokeLinecap="round" />{f > 0 && <g transform={`scale(${f})`}><Fogueira35 a={a} s={1.25} peixes={0} /></g>}</g>
    <Ov id="p6o18" a={a} k={1} x={1710} y={1130} s={1.8} expr={f > 0.5 ? "feliz" : "surpresa"} vira={-0.6} olho={[-22, 8]} maoE={[-104, -130]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 19 — peixe assando e ovelhinha com fome
const c19 = (a: number) => <V>
  <Praia a={a} id="p6b19" />
  <g filter="url(#t2)">
    <g transform="translate(760 1070)"><Fogueira35 a={a} s={2.3} /></g>
    <Ov id="p6o19" a={a} k={1} x={1590} y={1260} s={2.6} expr={a > P.peixe + 0.25 ? "fala" : "surpresa"} boca={abs(s_(a * 9))} vira={-0.6} olho={[-26, -6]} incl={-6 + 2 * s_(a * 5)} maoE={[-118, -150 + 10 * s_(a * 8)]} maoD={[20, -84]} />
  </g>
</V>;
// ---------------------------------------------------------------- 20 — as mãos de Jesus partindo o pão
const c20 = (a: number) => { const ab = suave(a, P.pao - 0.2, P.pao + 0.2); return <V>
  <FundoRaios a={a} cx={820} cy={600} />
  <Halo x={820} y={780} rx={420} ry={320} />
  <g filter="url(#t2)">
    <Ps id="p6j20" a={a} k={2} x={830} y={1690} s={4.1} {...JESUS2} expr="sorri" vira={0.1} incl={4} maoE={[lerp(-30, -76, ab), -196]} maoD={[lerp(30, 76, ab), -196]} objE={<g transform="scale(1.25)"><Meio6p l={1} /></g>} objD={<g transform="scale(1.25)"><Meio6p l={-1} /></g>} />
    <Ov id="p6o20" a={a} k={1} x={1610} y={1260} s={2.2} expr="ri" vira={-0.6} olho={[-24, -2]} maoE={[-118, -140]} maoD={[30, -90]} />
  </g>
  {[0, 1, 2].map((i) => { const u = (a * 0.8 + i / 3) % 1; return <circle key={i} cx={790 + i * 45} cy={820 - 130 * u} r={12 + 16 * u} fill="#fffdf6" opacity={0.6 * (1 - u)} />; })}
</V>; };
// ---------------------------------------------------------------- 21 — J3: "Vem comer."
const c21 = (a: number) => <V>
  <Praia a={a} id="p6b21" />
  <Halo x={840} y={500} />
  <g filter="url(#t2)">
    <Ps id="p6j21" a={a} k={2} x={830} y={1420} s={3.2} {...JESUS2} expr={a < P.comer + 0.45 ? "fala" : "sorri"} boca={boca(a, "J3")} vira={0.2} incl={4} maoE={[-70, -130]} maoD={[128, -158]} objD={<g transform="translate(22 6)"><Pao35 s={0.72} /></g>} />
    <g transform="translate(790 990)"><Pedra6 w={600} /></g>
    <g transform="translate(1590 1030)"><Fogueira35 a={a} s={1.1} /></g>
    <Ov id="p6o21" a={a} k={1} x={270} y={1240} s={2.0} expr="doce" vira={0.6} olho={[22, -10]} maoE={[-60, -90]} maoD={[104, -160]} />
  </g>
  <Balao x={1420} y={310} w={640} h={220} txt={["*VEM COMER.*"]} tam={104} ponta={[1040, 530]} s={salta(a, P.vem - 0.08, 0.25)} />
</V>;
// ---------------------------------------------------------------- 22 — Pedro encharcado recebe o pão
const c22 = (a: number) => { const g = suave(a, P.praq - 0.1, P.falouq + 0.15), sor = a > P.conhecia + 0.2, px = 760, ps = 3.5, py = 1570, jx = 1600, js = 2.6, jy = 1420;
  const mP: [number, number] = [lerp(52, 78, g), lerp(-130, -172, g)], mJ: [number, number] = [-126, -178]; const bx = lerp(jx + mJ[0] * js - 16, px + mP[0] * ps + 40, g), by = lerp(jy + mJ[1] * js + 20, py + mP[1] * ps + 24, g); return <V>
  <Praia a={a} id="p6b22" />
  <Halo x={780} y={520} op={0.6} />
  <g filter="url(#t2)">
    <Ps id="p6j22" a={a} k={2} x={jx} y={jy} s={js} {...JESUS2} expr="sorri" vira={-0.5} maoE={[lerp(mJ[0], -60, suave(a, P.falouq + 0.2, P.falouq + 0.6)), lerp(mJ[1], -130, suave(a, P.falouq + 0.2, P.falouq + 0.6))]} maoD={[60, -120]} />
    <g transform="translate(1610 1070)"><Pedra6 w={480} /></g>
    <Ps id="p6p22" a={a} k={1} x={px} y={py} s={ps} {...PEDRO34} expr={sor ? "sorri" : g > 0.6 ? "chora" : "espanto"} vira={0.35} incl={g * 5} lagrima={k01(a, P.falouq, P.ele + 0.3)} maoE={[lerp(-86, -14, g), lerp(-130, -158, g)]} maoD={mP} />
    <g transform={`translate(${bx} ${by})`}><Pao35 s={2.0} /></g>
    <Ov id="p6o22" a={a} k={1} x={280} y={1220} s={1.75} expr={sor ? "doce" : "chora"} lagrima={sor ? 0 : 0.6} vira={0.6} olho={[22, -12]} maoE={[-40, -120]} maoD={[96, -150]} />
  </g>
  <Gotas6 a={a} x={px} y0={560} y1={1080} w={520} />
</V>; };
// ---------------------------------------------------------------- 23 — NEGOU: X X X
const c23 = (a: number) => { const ts = [P.vezes1 - 0.05, P.pedro1 - 0.02, P.negou - 0.02]; return <V>
  <Sala33 janela={null} cor={["#d9dfe6", "#cbd3dc"]} />
  <g filter="url(#t2)">
    <g transform={`translate(720 ${lerp(-260, 500, salta(a, C.p23 - 0.02, 0.35, 1.2))}) rotate(-2)`}><Placar6 k={ts.map((t) => k01(a, t, t + 0.12))} /></g>
    <Ps id="p6p23" a={a} k={1} x={1520} y={1400} s={2.8} {...PEDRO34} expr="triste" vira={-0.4} olho={[-12, 12]} incl={-8} maoE={[-24, -146]} maoD={[26, -140]} />
    <Ov id="p6o23" a={a} k={1} x={420} y={1220} s={1.6} expr="triste" vira={0.6} olho={[22, -16]} maoE={[-60, -100]} maoD={[86, -186]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 24 — três vezes Jesus deixou ele falar
const c24 = (a: number) => { const ts = [P.tres2 - 0.02, P.vezes2 - 0.02, P.jes2 - 0.02]; return <V>
  <Praia a={a} id="p6b24" />
  <Halo x={470} y={520} rx={460} op={0.7} />
  <g filter="url(#t2)">
    <Ps id="p6j24" a={a} k={2} x={450} y={1430} s={3.0} {...JESUS2} expr="sorri" vira={0.55} olho={[24, 0]} incl={4} maoE={[-60, -120]} maoD={[126, -170]} />
    <Ps id="p6p24" a={a} k={1} x={1480} y={1400} s={2.8} {...PEDRO34} expr={a > P.jes2 + 0.3 ? "fala" : "calmo"} vira={-0.55} olho={[-22, -4]} maoE={[10, -186]} maoD={[60, -120]} />
    {ts.map((t, i) => <g key={i} transform={`translate(${760 + i * 210} ${300 + (i === 1 ? -40 : 0) + 8 * s_(a * 4 + i)}) scale(${salta(a, t, 0.24, 1.8)})`}><Amo6 s={0.74} vazio /><text y={32} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">{i + 1}</text></g>)}
    <Ov id="p6o24" a={a} k={1} x={960} y={1240} s={1.65} expr={a > P.jes2 ? "feliz" : "surpresa"} vira={-0.5} olho={[-18, -14]} maoE={[-96, -186]} maoD={[96, -186]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 25 — "eu te amo" cobre cada X
const c25 = (a: number) => { const ts = [P.eu2, P.te, P.amo]; return <V>
  <FundoRaios a={a} cx={960} cy={440} />
  <g filter="url(#t2)">
    <Ps id="p6j25" a={a} k={2} x={300} y={1350} s={2.5} {...JESUS2} expr="sorri" vira={0.55} maoE={[-60, -120]} maoD={[80, -150]} />
    <Ps id="p6p25" a={a} k={1} x={1670} y={1350} s={2.5} {...PEDRO34} expr="fala" boca={boca(a, "I4i")} vira={-0.55} lagrima={0.5} maoE={[-96, -190]} maoD={[30, -186]} />
    <g transform="translate(960 450)"><Placar6 k={[1, 1, 1]} />
      {ts.map((t, i) => { const u = Easing.out(Easing.cubic)(k01(a, t - 0.08, t + 0.12)); return u > 0 && <g key={i} transform={`translate(${lerp(640, -230 + i * 230, u)} ${lerp(120, 62, u)}) scale(${1 + 0.35 * (1 - u)}) rotate(${(i - 1) * 6})`}><Amo6 s={0.9} /></g>; })}</g>
    <Ov id="p6o25" a={a} k={1} x={960} y={1230} s={1.7} expr={a > P.te ? "ri" : "surpresa"} pulo={a > P.amo ? 22 * abs(s_(a * 9)) : 0} olho={[0, -18]} maoE={[-98, -194]} maoD={[98, -194]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 26 — "cuida": Jesus entrega o cajado
const c26 = (a: number) => { const g = suave(a, C.p26, P.ainda + 0.55), x = lerp(890, 985, g); return <V>
  <Campo27 id="p6c26" />
  <Halo x={985} y={620} rx={420} ry={420} op={0.6} />
  <g filter="url(#t2)"><Rebanho33 a={a} n={9} y={820} s={0.85} /></g>
  <g filter="url(#t2)">
    <g transform={`translate(${x} 0)`} fill="none" strokeLinecap="round"><path d="M0 1200 L0 640 Q0 540 70 540 Q136 546 128 624" stroke={L} strokeWidth={40} /><path d="M0 1200 L0 640 Q0 540 70 540 Q136 546 128 624" stroke="#a86b3c" strokeWidth={26} /></g>
    <Ps id="p6j26" a={a} k={2} x={650} y={1420} s={2.8} {...JESUS2} expr="sorri" vira={0.5} maoE={[-60, -120]} maoD={[(x - 650) / 2.8 - 6, -168]} />
    <Ps id="p6p26" a={a} k={1} x={1340} y={1420} s={2.8} {...PEDRO34} expr={g > 0.7 ? "sorri" : "espanto"} vira={-0.5} maoE={[lerp(-80, -122, g), lerp(-130, -148, g)]} maoD={[56, -120]} />
    <Ov id="p6o26" a={a} k={1} x={1750} y={1220} s={1.6} expr="ri" pulo={30 * abs(s_(a * 9))} vira={-0.6} olho={[-22, -8]} maoE={[-100, -170]} maoD={[80, -176]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 27 — a ovelhinha no colo de Pedro
const c27 = (a: number) => { const g = suave(a, C.p27, P.cuidar + 0.45), s = 3.4, px = 900, py = 1400, ox = lerp(1280, 990, g), oy = lerp(980, 1045, g) + 5 * s_(a * 3); return <V>
  <Campo27 id="p6c27" />
  <Halo x={960} y={520} />
  <g filter="url(#t2)"><Rebanho33 a={a} n={10} y={830} s={0.9} /></g>
  <g filter="url(#t2)">
    <Ps id="p6p27" a={a} k={1} x={px} y={py} s={s} {...PEDRO34} expr={g > 0.8 ? "sorri" : "chora"} lagrima={0.7} vira={0.25} olho={[10, 14]} incl={5} maoE={[-18, -118]} maoD={[62, -118]} />
    <Ps id="p6j27" a={a} k={2} x={1480} y={1340} s={2.5} {...JESUS2} expr="sorri" vira={-0.55} maoE={[lerp(-128, -118, g), -148]} maoD={[60, -120]} />
    <Ov id="p6o27" a={a} k={1} x={ox} y={oy} s={1.55} sentada expr={g > 0.8 ? "doce" : "feliz"} vira={-0.25} olho={[-8, -14]} incl={-8 * g} maoE={[-60, -100]} maoD={[50, -92]} />
    {g > 0.8 && [[-15, -109], [63, -109]].map(([x, y]) => <circle key={x} cx={px + x * s} cy={py + y * s} r={13 * s} fill={PEDRO34.pele ?? PELE.media} stroke={L} strokeWidth={4 * s} />)}
  </g>
  <Brilhos a={a} pts={[[560, 330, 28], [1350, 300, 34], [420, 640, 22]]} />
</V>; };

// ---------------------------------------------------------------- 28 — hoje: cabeça baixa na mesa
const Cozi: React.FC<{ a: number }> = ({ a }) => <Cozinha a={a} retrato={false} gel={false} />;
const c28 = (a: number) => <V>
  <Cozi a={a} />
  <g filter="url(#t2)">
    <Rafa id="p6r28" a={a} x={1120} y={lerp(1360, 1390, suave(a, C.p28, C.p28 + 1.4))} s={3.0} expr="triste" vira={-0.2} olho={[-8, 16]} incl={lerp(6, 17, suave(a, C.p28, C.p28 + 1.2))} maoE={[-84, -190]} maoD={[60, -190]} />
    <Mesa x0={560} x1={1760} y0={850} />
    <g transform="translate(1600 872)"><Cafe6 a={a} s={0.9} /></g>
    <g transform="translate(900 870) rotate(-4) scale(1 0.5)"><path d="M-130 -110 L130 -114 L134 110 L-128 114 Z" fill="#fffaf0" {...J27} strokeWidth={7} />{[-60, -10, 40].map((y) => <path key={y} d={`M-96 ${y} L96 ${y - 4}`} stroke="#cbbd9d" strokeWidth={12} strokeLinecap="round" />)}</g>
    <Ov id="p6o28" a={a} k={1} x={300} y={1200} s={2.15} expr="triste" vira={0.6} olho={[24, -6]} incl={6} maoE={[-60, -90]} maoD={[108, -150]} />
  </g>
</V>;
// ---------------------------------------------------------------- 29 — "ia parar, ia voltar": riscados
const c29 = (a: number) => { const l = [["VOU PARAR", P.parar - 0.25, P.parar + 0.12], ["VOU VOLTAR", P.q2, P.voltar + 0.15]] as [string, number, number][]; return <V>
  <Sala33 janela={null} cor={["#e7dbe6", "#dacbd9"]} />
  <g filter="url(#t2)">
    <Rafa id="p6r29" a={a} x={1530} y={1440} s={3.0} expr="triste" vira={-0.5} olho={[-20, 6]} incl={-9} maoE={[-70, -120]} maoD={[50, -110]} />
    <g transform="translate(730 620) rotate(-2)"><Caderno6 w={820} h={620}>
      {l.map(([t, e, r], i) => <g key={t} transform={`translate(0 ${-110 + i * 250})`}><g transform={`scale(${salta(a, e, 0.22, 1.5)})`}><text y={36} fontFamily={FONTE.titulo} fontSize={116} fill={L} textAnchor="middle">{t}</text></g><Risco6 w={640} k={k01(a, r, r + 0.22)} sw={22} /></g>)}
    </Caderno6></g>
    <Ov id="p6o29" a={a} k={1} x={220} y={1250} s={1.7} expr={a > P.voltar ? "chora" : "triste"} lagrima={a > P.voltar ? 0.5 : 0} vira={0.6} olho={[22, -14]} maoE={[-60, -90]} maoD={[104, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 30 — "esse ano vai ser diferente", riscado
const c30 = (a: number) => { const k = suave(a, P.dif - 0.05, P.dif + 0.7), r1 = k01(k, 0, 0.55), r2 = k01(k, 0.45, 1); const px = k < 0.5 ? lerp(-380, 390, r1) : lerp(-340, 350, r2), py = k < 0.5 ? 30 : 190; return <V>
  <Sala33 janela={null} cor={["#dfe2ea", "#cfd4e0"]} />
  <g filter="url(#t2)">
    <g transform={`translate(1040 540) rotate(2) scale(${salta(a, C.p30 - 0.06, 0.25, 1.1)})`}><Caderno6 w={1040} h={760}>
      <text y={-160} fontFamily={FONTE.titulo} fontSize={128} fill={L} textAnchor="middle">ESSE ANO</text><text y={50} fontFamily={FONTE.titulo} fontSize={128} fill={L} textAnchor="middle">VAI SER</text><text y={220} fontFamily={FONTE.titulo} fontSize={160} fill="#c8392b" textAnchor="middle">DIFERENTE</text>
      <g transform="translate(0 20)"><Risco6 w={780} k={r1} sw={26} /></g><g transform="translate(0 180)"><Risco6 w={720} k={r2} sw={26} /></g>
    </Caderno6><g transform={`translate(${px} ${py})`}><MaoCaneta6 /></g></g>
    <Ov id="p6o30" a={a} k={1} x={310} y={1190} s={2.0} expr="triste" vira={0.6} olho={[24, -12]} incl={8} maoE={[-60, -90]} maoD={[60, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 31 — Jesus puxa a cadeira e põe o pão com café
const c31 = (a: number) => { const ch = suave(a, C.p31, P.eele + 0.5), po = suave(a, P.coisa - 0.3, P.coisa + 0.25), ve = a > P.coisa; const jx = lerp(80, 560, ch); return <V>
  <Cozi a={a} />
  <Halo x={jx} y={480} rx={430} op={0.7} />
  <g filter="url(#t2)">
    <Rafa id="p6r31" a={a} x={1350} y={1390} s={2.8} expr={ve ? "espanto" : "triste"} vira={ve ? -0.6 : -0.1} olho={ve ? [-22, -6] : [-6, 14]} incl={lerp(16, 0, po)} maoE={[-70, -184]} maoD={[60, -184]} />
    <Ps id="p6j31" a={a} k={2} x={jx} y={1420 - 10 * abs(s_(a * 8)) * (1 - ch)} s={2.85} {...JESUS2} expr="sorri" vira={0.5} incl={po * 5} maoE={[-84, -170]} maoD={[lerp(84, 126, po), lerp(-170, -188, po)]} />
    <g transform={`translate(${jx - 330} 1150)`}><Cadeira6 /></g>
    <Mesa x0={720} x1={1800} y0={880} />
    <g transform={`translate(${lerp(jx + 360, 1090, po)} ${lerp(860, 882, po)})`}><Prato6 /><g transform="translate(0 6)"><Pao35 s={1.6} /></g></g>
    <g transform={`translate(${lerp(1960, 1660, po)} 896)`}><Cafe6 a={a} s={1.05} /></g>
    <Ov id="p6o31" a={a} k={1} x={1750} y={1160} s={1.55} expr={ve ? "ri" : "surpresa"} pulo={ve ? 24 * abs(s_(a * 9)) : 0} vira={-0.6} olho={[-22, -10]} maoE={[-96, -186]} maoD={[60, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- 32 — "vem comer": os dois à mesa
const c32 = (a: number) => <V>
  <Cozi a={a} />
  <Halo x={960} y={520} rx={820} ry={560} op={0.75} />
  <g filter="url(#t2)">
    <Ps id="p6j32" a={a} k={2} x={470} y={1400} s={2.95} {...JESUS2} expr={a < P.comer2 + 0.3 ? "fala" : "sorri"} boca={boca(a, "I4j")} vira={0.55} incl={4} maoE={[-70, -184]} maoD={[118, -188]} />
    <Rafa id="p6r32" a={a} x={1450} y={1400} s={2.95} expr="sorri" vira={-0.55} lagrima={0.6} incl={-4} maoE={[-96, -188]} maoD={[60, -184]} />
    <Ov id="p6o32" a={a} k={1} x={960} y={1120} s={1.8} expr={a > P.comer2 ? "ri" : "feliz"} olho={[0, 6]} incl={3 * s_(a * 4)} objPeito={Guardanapo6} maoE={[-84, -96]} maoD={[84, -96]} />
    <Mesa x0={180} x1={1740} y0={920} />
    <g transform="translate(720 924)"><Prato6 /><g transform="translate(0 6)"><Pao35 s={1.5} /></g></g>
    <g transform="translate(1200 924)"><Prato6 /><g transform="translate(0 6)"><Pao35 s={1.5} /></g></g>
    <g transform="translate(350 958)"><Cafe6 a={a} s={0.9} /></g>
  </g>
  <Balao x={1120} y={200} w={560} h={190} txt={["*VEM COMER.*"]} tam={86} ponta={[720, 440]} s={salta(a, P.vem2 - 0.08, 0.25)} />
</V>;

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.04, 960, 540, 1000, 580), cena: c1 },
  { de: C.p2, cam: push(1.04, 1.0, 900, 600, 960, 540), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 900, 580), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1000, 580), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c7 },
  { de: C.p8, cam: push(1.03, 1.08, 1000, 540, 1080, 500), tremor: (a) => tremor(a, [P.galo + 0.14], 11, 0.3), cena: c8 },
  { de: C.p9, cam: push(1.05, 1.0, 960, 580, 960, 540), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1060, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04, 960, 540, 1000, 560), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.1, 960, 540, 1180, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.07, 960, 540, 1100, 500), cena: c13 },
  { de: C.p14, cam: push(1.06, 1.0, 1100, 500, 960, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 1040, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1100, 620), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 900, 600), cena: c19 },
  { de: C.p20, cam: push(1.02, 1.08, 900, 600, 860, 640), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 860, 540), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.04), cena: c23 },
  { de: C.p24, cam: push(1.0, 1.04, 960, 540, 940, 560), cena: c24 },
  { de: C.p25, cam: push(1.0, 1.06, 960, 540, 960, 500), cena: c25 },
  { de: C.p26, cam: push(1.0, 1.04, 960, 540, 980, 600), cena: c26 },
  { de: C.p27, cam: push(1.0, 1.06, 960, 540, 980, 620), cena: c27 },
  { de: C.p28, virada: true, cam: push(1.0, 1.05, 960, 540, 1080, 580), cena: c28 },
  { de: C.p29, cam: push(1.0, 1.04, 960, 540, 860, 580), cena: c29 },
  { de: C.p30, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: c30 },
  { de: C.p31, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: c31 },
  { de: C.p32, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c32 },
];
export const APOIO_6: Ap[] = [
  { t: P.ress - 0.4, txt: "JESUS *RESSUSCITOU*", ate: C.p11 - 0.15 },
  { t: P.cuidar, txt: "CUIDA DAS *OVELHAS*", ate: C.p28 - 0.15 }, { t: P.prometeu - 0.3, txt: "VOCÊ TAMBÉM *PROMETEU?*", ate: C.p29 - 0.15 },
];
export const SFX_6: Sfx[] = [
  { t: P.quarta, sfx: "papel_arranca", forca: 0.55 }, { t: C.p2 + 0.2, sfx: "pagina", forca: 0.35 }, { t: C.p3, sfx: "whoosh", forca: 0.45 }, { t: P.jogou, sfx: "pano", forca: 0.3 },
  { t: P.eu, sfx: "pop", forca: 0.4 }, { t: C.p6, sfx: "whoosh", forca: 0.3 }, { t: P.tres, sfx: "pop", forca: 0.4 }, { t: P.nem, sfx: "pop", forca: 0.45 }, { t: P.jes, sfx: "tum", forca: 0.45 },
  { t: P.galo + 0.12, sfx: "sino", forca: 0.4 }, { t: P.saiu, sfx: "gota", forca: 0.3 }, { t: P.ress - 0.5, sfx: "coral_brilho", forca: 0.4 }, { t: C.p11, sfx: "gota", forca: 0.3 },
  { t: P.jesus, sfx: "luz", forca: 0.5 }, { t: C.p15, sfx: "pop", forca: 0.3 }, { t: P.aviseiEu, sfx: "tum", forca: 0.4 }, { t: C.p16, sfx: "carimbo", forca: 0.3 },
  { t: P.nao + 0.08, sfx: "poeira", forca: 0.45 }, { t: P.fogo - 0.15, sfx: "whoosh", forca: 0.3 }, { t: P.pao, sfx: "mastigar", forca: 0.25 }, { t: P.vem, sfx: "ding", forca: 0.35 },
  { t: P.falouq, sfx: "gota", forca: 0.3 }, { t: P.vezes1, sfx: "carimbo", forca: 0.35 }, { t: P.pedro1, sfx: "carimbo", forca: 0.35 }, { t: P.negou, sfx: "carimbo", forca: 0.4 },
  { t: P.eu2, sfx: "coracao", forca: 0.4 }, { t: P.te, sfx: "coracao", forca: 0.45 }, { t: P.amo, sfx: "coracao", forca: 0.55 }, { t: C.p26, sfx: "luz_passa", forca: 0.3 }, { t: P.cuidar + 0.3, sfx: "abraco", forca: 0.5 },
  { t: P.parar + 0.12, sfx: "caneta", forca: 0.35 }, { t: P.voltar + 0.15, sfx: "caneta", forca: 0.35 }, { t: P.dif, sfx: "caneta", forca: 0.45 }, { t: C.p31 + 0.2, sfx: "porta", forca: 0.2 }, { t: P.coisa, sfx: "tilintar", forca: 0.35 }, { t: P.vem2, sfx: "sinos_alegria", forca: 0.3 },
];
