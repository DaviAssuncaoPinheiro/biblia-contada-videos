// Ep. 32 — PARTE 1: gancho (H1–H4). Quadro 0: Jesus de pé na luz do céu, e a ovelha chegando com o travesseiro ("foi descansar?").
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Ceu32, Folha26, FundoRaios, J27, JESUS2, Martelo32, Mundo32, Placa, Rafa, Sofa29, Travesseiro32, Trono32 } from "./kit32";
import { Ampulheta6 } from "../30-por-que-deus-nao-acaba-com-o-diabo/elenco6";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  desc: w("H1", "descansar"), nao: w("H1", "Não"), tem: w("H1", "Tem"), quatro: w("H1", "quatro"), agora: w("H1", "agora"), ta: w("H1", "Tá", 2), hb: w("H1", "Hebreus"), vinte: w("H1", "vinte"),
  sent: w("H2", "sentado"), so: w("H2", "só"), fim: w("H2", "fim"), esc: w("H2", "Esquece"), prim: w("H3", "primeira"), seu: w("H3", "seu"), enq: w("H3", "enquanto"), video: w("H3", "vídeo"),
  quarta: w("H4", "quarta"), unica: w("H4", "única"), de: w("H4", "de"), pe: w("H4", "pé"), mot: w("H4", "motivo"), lindo: w("H4", "lindo"),
};
const HIT = D(M.nao + 0.12), HIT2 = D(M.esc + 0.14), LEV = D(M.de - 0.05);
const C = { p2: D(M.nao - 0.08), p3: D(M.tem - 0.08), p4: D(M.ta - 0.08), p5: D(T.H2 - 0.06), p6: D(M.so - 0.08), p7: D(M.esc - 0.08), p8: D(T.H3 - 0.06), p9: D(M.enq - 0.08), p10: D(T.H4 - 0.06), p11: D(M.mot - 0.24) };

// ---------------------------------------------------------------- P1 — QUADRO 0: "foi DESCANSAR?"
export const cena1 = (a: number) => { const q = Easing.out(Easing.quad)(k01(a, -0.3, 0.7)); return <V>
  <Ceu32 a={a} y={980} quente /><FundoLuz x={1330} />
  <g filter="url(#t2)">
    <Ps id="g1j" a={a} k={2} x={1340} y={1480} s={3.35} {...JESUS2} expr={a > M.desc ? "sorri" : "calmo"} vira={lerp(-0.1, -0.5, q)} incl={-1 + 1.5 * s_(a * 2)} maoE={[lerp(-70, -104, q), lerp(-140, -196, q)]} maoD={[70, -138]} />
    <Ov id="g1o" a={a} k={1} x={lerp(300, 420, q)} y={1330} s={2.75} expr="surpresa" vira={0.6} olho={[22, -16]} pulo={16 * abs(s_(a * 7))} maoE={[-40, -112]} maoD={[118, -132]} />
    <g transform={`translate(${lerp(540, 670, q)} ${965 - 44 * abs(s_(a * 7))}) rotate(${-8 + 4 * s_(a * 6)})`}><Travesseiro32 s={1.5} /></g>
  </g>
  <Placa x={620} y={210} w={1040} rot={-2} linhas={[["FOI *DESCANSAR?*", 150]]} />
  <Brilhos a={a} pts={[[960, 470, 32], [1800, 300, 36], [1740, 860, 28]]} />
</V>; };
const FundoLuz: React.FC<{ x: number }> = ({ x }) => <ellipse cx={x} cy={520} rx={520} ry={560} fill="#fffbe6" opacity={0.7} filter="url(#bri2)" />;
// ---------------------------------------------------------------- P2 — NÃO: o travesseiro voa
const cena2 = (a: number) => { const v = k01(a, HIT, HIT + 0.55), b = Easing.in(Easing.quad)(k01(a, HIT - 0.16, HIT)); return <V>
  <Ceu32 a={a} y={980} quente /><FundoLuz x={1330} />
  <g filter="url(#t2)">
    <Ps id="g2j" a={a} k={2} x={1340} y={1500} s={3.4} {...JESUS2} expr="sorri" vira={-0.3} incl={lerp(3, -3, b)} maoE={[lerp(-70, -118, b), lerp(-150, -224, b)]} maoD={[72, -138]} />
    <g transform={`translate(${lerp(840, 260, v)} ${lerp(720, -260, v)}) rotate(${-10 - 420 * v})`}><Travesseiro32 s={1.5} /></g>
    <Ov id="g2o" a={a} k={1} x={360} y={1330} s={2.6} expr={a > HIT ? "ri" : "surpresa"} vira={0.4} olho={[18, -20]} ss={amassa(a, [HIT], 0.1, 0.3)} maoE={[-76, -190]} maoD={[84, -200]} />
  </g>
  {a >= HIT && <Impacto a={a} de={HIT} x={860} y={720} r={330} n={12} />}
  <Placa x={620} y={230} w={760} rot={-3} linhas={[["*NÃO!*", 260]]} s={salta(a, HIT - 0.06, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P3 — quatro coisas agora: quatro janelas redondas
const TQ = [0, 1, 2, 3].map((n) => D(lerp(M.quatro - 0.04, M.agora - 0.2, n / 3)));
const Janela: React.FC<{ id: string; x: number; k: number; n: number; children: React.ReactNode }> = ({ id, x, k, n, children }) => k <= 0 ? null : <g transform={`translate(${x} 560) scale(${k})`}><clipPath id={id}><circle r={206} /></clipPath><circle r={206} fill={["#fdeebf", "#e9dcc0", "#d2e9ef", "#fff3c4"][n]} /><g clipPath={`url(#${id})`}>{children}</g><circle r={206} fill="none" stroke={L} strokeWidth={10} /><circle cx={-150} cy={-150} r={52} fill="#c8392b" {...J27} strokeWidth={6} /><text x={-150} y={-122} fontFamily={FONTE.titulo} fontSize={82} fill="#fffaf0" textAnchor="middle">{n + 1}</text></g>;
const cena3 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={560} cor="#d7eaf0" cor2="#c2dfe8" />
  <g filter="url(#t2)">
    <Janela id="g3a" x={330} k={salta(a, TQ[0], 0.28)} n={0}><Ps id="g3j1" a={a} x={0} y={640} s={2.2} {...JESUS2} expr="olhos-fechados" incl={3 * s_(a * 2)} maoE={[-14, -186]} maoD={[14, -186]} /></Janela>
    <Janela id="g3b" x={760} k={salta(a, TQ[1], 0.28)} n={1}><path d="M-220 90 L220 84 L220 240 L-220 240 Z" fill="#dcae74" {...J27} strokeWidth={7} /><g transform={`translate(120 130) rotate(${-34 + 26 * abs(s_(a * 9))})`}><Martelo32 s={1.05} /></g></Janela>
    <Janela id="g3c" x={1190} k={salta(a, TQ[2], 0.28)} n={2}><g transform="translate(0 -30)"><Mundo32 s={0.68} rot={5 * s_(a * 2)} /></g><path d="M-230 130 Q-150 60 -96 84 Q0 150 96 84 Q150 60 230 130 L230 240 L-230 240 Z" fill="#e9b48c" {...J27} strokeWidth={7} /></Janela>
    <Janela id="g3d" x={1600} k={salta(a, TQ[3], 0.28)} n={3}><ellipse rx={150} ry={170} fill="#fffdf0" filter="url(#bri2)" /><Ps id="g3j4" a={a} x={0} y={180} s={0.96} {...JESUS2} expr="sorri" maoE={[-104, -210]} maoD={[104, -210]} /></Janela>
    <Ov id="g3o" a={a} k={1} x={960} y={1260} s={1.7} expr="ri" vira={0} olho={[0, -26]} pulo={TQ.reduce((s, t) => s + (a > t && a < t + 0.3 ? 50 * s_(Math.PI * (a - t) / 0.3) : 0), 0)} maoE={[-86, -200]} maoD={[86, -200]} />
  </g>
  <Placa x={960} y={190} w={1060} rot={-1.4} linhas={[["4 COISAS *AGORA*", 140]]} s={salta(a, M.quatro - 0.06, 0.24)} />
</V>;
// ---------------------------------------------------------------- P4 — Hb 7:25
const cena4 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p4 - 0.06, C.p4 + 0.34)); return <V>
  <Ceu32 a={a} y={980} />
  <g transform={`translate(1210 ${lerp(1500, 548, ent)})`}><Folha26 titulo="HEBREUS 7:25" linhas={[{ txt: "ELE VIVE", tam: 150 }, { txt: "*PRA ORAR*", tam: 150, m: suave(a, M.hb, M.hb + 0.6) }, { txt: "POR VOCÊ", tam: 150 }]} h={840} w={1080} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="g4o" a={a} k={2} x={330} y={1240} s={2.95} expr={a > M.vinte ? "doce" : "fala"} vira={0.5} olho={[18, -4]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P5/P6 — o que você imagina: sentado, esperando
/** Jesus sentado no trono (os pés somem atrás do estrado) */
export const JesusTrono32: React.FC<{ id: string; a: number; expr?: "calmo" | "sorri" | "triste" | "olhos-fechados"; vira?: number; sobe?: number }> = ({ id, a, expr = "calmo", vira = 0, sobe = 0 }) => <g><Trono32 parte="fundo" a={a} /><clipPath id={`${id}c`}><rect x={-500} y={-1400} width={1000} height={lerp(1362, 1470, sobe)} /></clipPath><g clipPath={`url(#${id}c)`}><Ps id={id} a={a} x={0} y={lerp(130, 40, sobe)} s={lerp(1.62, 1.8, sobe)} {...JESUS2} expr={expr} vira={vira} maoE={sobe > 0.5 ? [-96, -186] : [-94, -118]} maoD={sobe > 0.5 ? [96, -186] : [94, -118]} /></g>{sobe < 0.5 && <Trono32 parte="frente" />}</g>;
const cena5 = (a: number) => <V>
  <Ceu32 a={a} y={930} />
  <g filter="url(#t2)"><g transform="translate(1180 1010) scale(1.16)"><JesusTrono32 id="g5j" a={a} /></g>
    <Ov id="g5o" a={a} k={1} x={390} y={1270} s={2.6} expr="triste" vira={0.6} olho={[20, -18]} incl={-4 + 2 * s_(a * 2)} maoE={[-40, -120]} maoD={[34, -176]} /></g>
</V>;
const cena6 = (a: number) => <V>
  <Ceu32 a={a} y={930} />
  <g filter="url(#t2)"><g transform="translate(1440 1010) scale(1.05)"><JesusTrono32 id="g6j" a={a} vira={-0.5} /></g>
    <g transform={`translate(800 620) rotate(${2 * s_(a * 4)}) scale(1.35)`}><Ampulheta6 a={a} k={k01(a, C.p6 - 0.4, C.p7 + 0.6)} /></g>
    <Ov id="g6o" a={a} k={1} x={300} y={1270} s={2.4} expr="medo" vira={0.6} olho={[22, -10]} incl={3 * s_(a * 3)} maoE={[-30, -170]} maoD={[36, -176]} /></g>
</V>;
const cena7 = (a: number) => { const v = k01(a, HIT2, HIT2 + 0.5), b = Easing.in(Easing.quad)(k01(a, HIT2 - 0.18, HIT2)); return <V>
  <Ceu32 a={a} y={930} quente />
  <g filter="url(#t2)"><g transform={`translate(${lerp(1080, 2400, v)} ${lerp(680, 60, v)}) rotate(${360 * v}) scale(1.35)`}><Ampulheta6 a={a} k={0.6} rot={v > 0 ? 5 : 0} /></g>
    <Ov id="g7o" a={a} k={1} x={lerp(420, 600, b)} y={1260} s={2.85} expr={a > HIT2 + 0.1 ? "ri" : "firme"} vira={0.5} olho={[18, -4]} incl={lerp(-12, 12, b)} ss={amassa(a, [HIT2], 0.12, 0.35)} maoE={[-64, -100]} maoD={[lerp(60, 128, b), lerp(-120, -186, b)]} /></g>
  {a >= HIT2 && <Impacto a={a} de={HIT2} x={1030} y={700} r={400} n={14} />}
  <Placa x={960} y={190} w={1160} rot={-2} linhas={[["*ESQUECE!*", 240]]} s={salta(a, HIT2 - 0.08, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P8 — a primeira tem o seu nome: ele ora com o seu nome no peito
const cena8 = (a: number) => <V>
  <Ceu32 a={a} y={980} quente /><FundoLuz x={1300} />
  <g filter="url(#t2)">
    <Ps id="g8j" a={a} k={2} x={1340} y={1560} s={3.7} {...JESUS2} expr="olhos-fechados" vira={-0.25} incl={-3 + 1.6 * s_(a * 2.2)} maoE={[-13, -178]} maoD={[13, -178]} />
    <Ov id="g8o" a={a} k={1} x={330} y={1300} s={2.65} expr={a > M.seu ? "surpresa" : "reza"} vira={0.6} olho={[20, -18]} maoE={a > M.seu ? [-62, -100] : [-12, -160]} maoD={a > M.seu ? [104, -196] : [14, -160]} />
  </g>
  <g transform={`translate(720 ${430 + 8 * s_(a * 3)}) scale(${salta(a, M.seu - 0.12, 0.28)}) rotate(-3)`}><path d="M-300 -120 Q0 -160 300 -126 Q344 0 300 108 Q200 134 120 124 L300 230 L30 134 Q-160 140 -300 112 Q-344 0 -300 -120 Z" fill="#fffdf6" {...J27} strokeWidth={8} /><text y={48} fontFamily={FONTE.titulo} fontSize={138} fill="#c8392b" textAnchor="middle">SEU NOME</text></g>
</V>;
// ---------------------------------------------------------------- P9 — você, vendo esse vídeo
const cena9 = (a: number) => <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#f8e2b6" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke="#f1d498" strokeWidth={34} />)}<rect x={-200} y={900} width={2400} height={400} fill="#d9a566" /><path d="M-200 900 L2200 900" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)"><g transform="translate(500 1200) scale(2.15)"><Sofa29 parte="tras" /><Rafa id="g9r" a={a} x={0} y={-40} s={1} expr={a > M.video ? "espanto" : "calmo"} vira={0.5} maoD={[96, -168]} maoE={[-60, -130]} /><Sofa29 parte="frente" pernas="#4f6f95" /></g>
    <g transform={`translate(1300 ${560 + 8 * s_(a * 3)}) rotate(4)`}><rect x={-250} y={-450} width={500} height={900} rx={64} fill="#4a3a30" {...J27} strokeWidth={9} /><clipPath id="g9c"><rect x={-222} y={-420} width={444} height={840} rx={42} /></clipPath><g clipPath="url(#g9c)"><rect x={-222} y={-420} width={444} height={840} fill="#fdeebf" />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + a * 6})`} d="M0 0 L700 -90 L700 90 Z" fill="#fff8dc" />)}
        <Ps id="g9j" a={a} x={60} y={560} s={1.75} {...JESUS2} expr="olhos-fechados" vira={-0.2} maoE={[-13, -178]} maoD={[13, -178]} /><Ov id="g9o" a={a} k={1} x={-120} y={450} s={1.1} expr="ri" vira={0} pulo={18 * abs(s_(a * 7))} maoE={[-70, -100]} maoD={[80, -210 + 14 * s_(a * 14)]} /></g><path d="M-64 -434 L64 -434" stroke="#1f1712" strokeWidth={18} strokeLinecap="round" /></g></g>
</V>;
// ---------------------------------------------------------------- P10 — a quarta: ele levanta
const cena10 = (a: number) => { const u = Easing.out(Easing.back(1.4))(k01(a, LEV, LEV + 0.34)); return <V>
  <Ceu32 a={a} y={930} quente />
  <g filter="url(#t2)"><g transform="translate(1200 1010) scale(1.16)"><JesusTrono32 id="gaj" a={a} expr={a > LEV ? "sorri" : "calmo"} sobe={a < LEV ? 0 : u} vira={-0.2} /></g>
    <Ov id="gao" a={a} k={1} x={360} y={1270} s={2.55} expr={a > LEV ? "surpresa" : "doce"} vira={0.6} olho={[22, -22]} pulo={a > LEV ? 40 * abs(s_((a - LEV) * 8)) * Math.exp(-2 * (a - LEV)) : 0} maoE={a > LEV ? [-78, -190] : [-50, -96]} maoD={a > LEV ? [86, -200] : [54, -100]} /></g>
  <Brilhos a={a} pts={a > LEV ? [[760, 300, 40], [1700, 260, 40], [1760, 760, 30]] : []} />
  <Placa x={500} y={220} w={640} rot={-3} linhas={[["DE *PÉ!*", 210]]} s={salta(a, M.pe - 0.1, 0.22)} />
</V>; };
const cena11 = (a: number) => <V>
  <Ceu32 a={a} y={1000} quente /><FundoLuz x={1260} />
  <g filter="url(#t2)"><Ps id="gbj" a={a} k={2} x={1270} y={1640} s={3.9} {...JESUS2} expr="sorri" vira={-0.35} incl={-2 + 1.6 * s_(a * 2)} maoE={[-126, -206 + 4 * s_(a * 3)]} maoD={[126, -206 + 4 * s_(a * 3 + 1)]} />
    <Ov id="gbo" a={a} k={1} x={330} y={1290} s={2.6} expr="doce" vira={0.6} olho={[22, -20]} incl={5} maoE={[-16, -150]} maoD={[18, -150]} /></g>
  <Brilhos a={a} pts={[[700, 240, 34], [1790, 380, 34]]} />
</V>;

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.03), tremor: (a) => tremor(a, [HIT + 0.02], 10, 0.28), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.04), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cena6 },
  { de: C.p7, cam: (a) => camEntre(a, HIT2, HIT2 + 0.6, [1.0, 960, 540], [1.03, 1000, 540]), tremor: (a) => tremor(a, [HIT2 + 0.02], 12, 0.3), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1200, 560), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 1160, 520), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.sent - 0.05, txt: "SÓ *SENTADO?*", ate: M.so - 0.1 }, { t: M.fim - 0.05, txt: "ESPERANDO O *FIM?*", ate: C.p7 - 0.06 }, { t: M.lindo - 0.4, txt: "E O MOTIVO É *LINDO*", ate: T.I1 - 0.14 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "coral_brilho", forca: 0.45 }, { t: HIT, sfx: "baque", forca: 0.5 }, { t: HIT + 0.05, sfx: "whoosh", forca: 0.45 }, ...TQ.map((t) => ({ t, sfx: "pop", forca: 0.42 })), { t: C.p4, sfx: "pagina", forca: 0.45 }, { t: M.hb, sfx: "marca_texto", forca: 0.4 },
  { t: HIT2, sfx: "baque", forca: 0.55 }, { t: HIT2 + 0.08, sfx: "whoosh", forca: 0.5 }, { t: M.seu - 0.1, sfx: "pop", forca: 0.4 }, { t: M.video, sfx: "ding", forca: 0.35 }, { t: LEV, sfx: "impacto_luz", forca: 0.5 }, { t: C.p11, sfx: "luz", forca: 0.4 },
];
