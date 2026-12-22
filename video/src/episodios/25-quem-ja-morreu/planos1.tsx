// Ep. 25 — PARTE 1: gancho (H1–H3). Tudo de dia, na cozinha da mãe. Impacto = a Bíblia batendo na mesa com luz e vento (nada de susto).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { acao, amassa, balanco, congela, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { BibliaGrande, CartaoNum, Vento } from "../23-e-pecado-ou-nao/elenco1";
import { boca, c01, D, fimFala, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w, wf } from "./comum";
import { Balao, Bolo, Cozinha, FotoVo, Mesa, Placa, Xicara } from "./kit25";

const L = MASC.linha;
const s_ = Math.sin;
const M = {
  cuidado: w("H2", "Cuidado"), deus: w("H2", "Deus"), proibiu: w("H2", "proibiu"), perguntar: w("H2", "perguntar"), eles: w("H2", "eles"), ta: w("H2", "Tá"), deut: w("H2", "Deuteronômio"), dez: w("H2", "dezoito"),
  quatro: w("H3", "quatro"), resp: w("H3", "respostas"), e: w("H3", "E"), ultima: w("H3", "última"), mostra: w("H3", "mostra"), quem: w("H3", "quem"), vendo: w("H3", "vendo"), agora: w("H3", "agora"),
};
const HIT = D(M.cuidado + 0.12);
const C = { p2: D(M.cuidado - 0.06), p3: D(M.deus - 0.06), p4: D(M.ta - 0.08), p5: D(T.H3 - 0.06), p6: D(M.e - 0.08) };
const Casco: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-34 -18 Q-34 -40 0 -40 Q34 -40 34 -18 L30 22 Q0 34 -30 22 Z" fill={MASC.casco} stroke={L} strokeWidth={5} /><path d="M0 -8 L0 26" stroke={L} strokeWidth={4.5} strokeLinecap="round" /></g>;

// ---------------------------------------------------------------- P1 — QUADRO 0 / CAPA
const cena1 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.5))(k01(a, -0.18, 0.42)), v = w("H1", "vendo"), bal = balanco(a, [0.2, v], 2.4, 2.4, 3);
  const olha = suave(a, w("H1", "tá") - 0.1, w("H1", "tá") + 0.15);
  const [sx, sy] = amassa(a, [0.1, v], 0.03, 0.3);
  return (
    <V>
      <g transform="translate(-230 -150) scale(1.28)"><Cozinha a={a} retrato={false} gel={false} /></g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.28} />
      <g filter="url(#t2)">
        <Ov id="g1" a={a} k={1} x={520} y={1290} s={3.35} ss={[sx, sy]} expr={olha > 0.5 ? "surpresa" : "doce"} vira={lerp(0.55, 0.1, olha)} olho={[lerp(16, 4, olha), lerp(8, -20, olha)]} incl={lerp(5, -4, olha) + 1.4 * s_(a * 3)} orelha={0.1} maoE={[-58, -92]} maoD={[118, lerp(-70, -118, sobe)]} />
        <g transform={`translate(1090 ${lerp(1010, 772, sobe)}) rotate(${lerp(16, 3, sobe) + bal})`}><FotoVo id="g1" w={300} h={364} brilho={k01(a, 0.35, 1.0)} /></g>
        <Casco x={908} y={lerp(1130, 894, sobe)} s={1.55} rot={-14} />
      </g>
      <Placa x={1330} y={246} w={1090} rot={-1.6 + 0.4 * s_(a * 1.8) + bal * 0.3} linhas={[["QUEM JÁ MORREU", 164], ["*TÁ TE VENDO?*", 196]]} s={1 + 0.035 * pulso(a, [v], 6)} />
    </V>
  );
};

// ---------------------------------------------------------------- P2 — "CUIDADO!": a Bíblia bate na mesa, abre, luz e vento bom
const FOLHAS = Array.from({ length: 12 }, (_, i) => ({ g: -2.9 + i * 0.24 + (i % 3) * 0.1, v: 620 + (i * 157) % 520, r: (i * 73) % 360, c: ["#fffaf0", "#fbeed4", "#f6d27a"][i % 3] }));
const cena2 = (a: number) => {
  const aL = congela(a, [HIT], 4), p = Math.max(0, aL - HIT), cai = Easing.in(Easing.cubic)(k01(a, C.p2 - 0.12, HIT)), abre = Easing.out(Easing.cubic)(k01(aL, HIT, HIT + 0.3)), luz = suave(aL, HIT, HIT + 0.2) * (0.86 + 0.14 * s_(a * 7)), vento = Math.exp(-1.1 * p) * k01(aL, HIT, HIT + 0.12);
  const [sx, sy] = amassa(a, [HIT], 0.12, 0.34), pula = p > 0 ? 70 * s_(Math.PI * k01(aL, HIT, HIT + 0.34)) : 0;
  return (
    <V>
      <Cozinha a={a} retrato={false} vento={vento} luz={0.35 * luz} gel={false} />
      {luz > 0 && <ellipse cx={960} cy={560} rx={900 * luz} ry={600 * luz} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />}
      {p > 0 && Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2 + a * 0.1; return <path key={i} d={`M960 540 L${960 + Math.cos(g - 0.055) * 1700} ${540 + s_(g - 0.055) * 1700} L${960 + Math.cos(g + 0.055) * 1700} ${540 + s_(g + 0.055) * 1700} Z`} fill="#ffe69a" opacity={0.5 * Math.min(1, p * 8)} />; })}
      <g filter="url(#t2)">
        <Ps id="g2j" a={a} k={3} x={1545} y={1190} s={2.45} {...JESUS2} expr={a > HIT + 0.1 ? "fala" : "calmo"} vira={-0.35} maoE={[lerp(-96, -112, cai), lerp(-300, -186, cai)]} maoD={[62, -140]} incl={-2 + 1.2 * s_(a * 2.4)} />
        <Ov id="g2o" a={a} k={1} x={330} y={1150 - pula} s={2.35} expr="surpresa" reacao={p > 0 && p < 0.5} vira={0.5} olho={[18, -4]} orelha={0} maoE={[-92, -150]} maoD={[92, -152]} incl={-9 * vento} rot={-5 * vento} />
      </g>
      <Mesa x0={520} x1={1400} y0={870} alt={130} />
      <g filter="url(#t2)"><g transform={`translate(${620 - 26 * pula * 0.05} ${868 - pula * 0.35}) rotate(${-0.1 * pula})`}><Xicara a={a} s={1.05} /></g><g transform={`translate(1312 ${866 - pula * 0.25})`}><Bolo s={0.52} /></g></g>
      <g transform={`translate(960 ${lerp(-420, 604, cai)}) rotate(${lerp(-14, 0, cai)}) scale(${0.9 * sx} ${0.9 * sy})`}><BibliaGrande abre={abre} a={a} vento={vento} /></g>
      {p > 0 && FOLHAS.map((f, i) => { const x = 960 + Math.cos(f.g) * f.v * p * 1.7, y = 560 + s_(f.g) * f.v * p * 1.5 + 520 * p * p; return <g key={i} transform={`translate(${x} ${y}) rotate(${f.r + p * 300}) scale(${1 - 0.4 * c01(p)} ${Math.cos(p * 6 + i)})`}><path d="M-34 -24 L34 -24 L34 24 L-34 24 Z" fill={f.c} stroke={L} strokeWidth={4} /><path d="M-22 -8 L22 -8 M-22 6 L14 6" stroke={L} strokeWidth={3} opacity={0.5} /></g>; })}
      <Vento a={a} de={HIT + 0.05} ate={HIT + 0.8} ys={[230, 420, 700, 860]} />
      {p > 0 && <Impacto a={a} de={HIT} x={960} y={860} r={300} n={12} />}
      <Placa x={960} y={176} w={860} rot={-2} linhas={[["*CUIDADO!*", 232]]} s={salta(a, HIT - 0.02, 0.24, 2.2)} />
      {a >= HIT && a < HIT + 0.1 && <rect x={-200} y={-200} width={2400} height={1500} fill="#fffbe8" opacity={0.6 * (1 - (a - HIT) / 0.1)} />}
    </V>
  );
};

// ---------------------------------------------------------------- P3 — a ovelha "liga" pra foto numa lata com barbante; PROIBIDO; o barbante solta
const Lata: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M-36 -46 L36 -46 L36 46 L-36 46 Z" fill="#c9d3d6" stroke={L} strokeWidth={5} /><path d="M-36 -20 L36 -20 L36 22 L-36 22 Z" fill="#d8604a" stroke={L} strokeWidth={4} /><ellipse cx={0} cy={-46} rx={36} ry={9} fill="#8fa0a6" stroke={L} strokeWidth={4} /><circle cx={0} cy={1} r={11} fill="#fbeed4" /></g>;
const cena3 = (a: number) => {
  const solta = M.eles + 0.02, q = k01(a, solta, solta + 0.5), pr = a >= M.proibiu, cx = 742, cy = 700, fx = 1330, fy = 640, frouxo = lerp(26, 210, Easing.out(Easing.quad)(q));
  const mx = lerp(fx - 120, cx + 200, q), my = lerp(fy + 20, 1010, Easing.in(Easing.quad)(q));
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} luz={0.12} />
      <Mesa x0={1040} x1={1800} y0={846} alt={150} cor="#7fa3c4" />
      <g filter="url(#t2)">
        <g transform={`translate(${fx} ${fy})`}><FotoVo id="g3" w={270} h={326} pe brilho={k01(a, C.p3 + 0.2, C.p3 + 0.9)} /></g><g transform="translate(1640 846)"><Xicara a={a} s={1.15} cor="#e8a24a" /></g>
        {q < 1 && <g transform={`translate(${lerp(1128, 1040, q)} ${lerp(690, 1020, Easing.in(Easing.quad)(q))}) rotate(${90 + q * 200})`}><Lata /></g>}
        <Ov id="g3o" a={a} k={2} x={470} y={1230} s={3.0} expr={a > solta ? "surpresa" : pr ? "medo" : "fala"} boca={pr ? 0 : 0.3 + 0.5 * Math.abs(s_(a * 14))} vira={0.5} olho={[16, 2]} incl={pr ? -5 : 5 + 2 * s_(a * 5)} orelha={pr ? 0.35 : 0} maoE={[-62, -80]} maoD={[84, -156]} />
        <g transform={`translate(${cx} ${cy}) rotate(-82)`}><Lata /></g>
      </g>
      <path d={`M${cx + 46} ${cy} Q${(cx + mx) / 2} ${cy + frouxo + (pr ? 0 : 7 * s_(a * 30))} ${mx} ${my}`} fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" /><path d={`M${cx + 46} ${cy} Q${(cx + mx) / 2} ${cy + frouxo + (pr ? 0 : 7 * s_(a * 30))} ${mx} ${my}`} fill="none" stroke="#f0e2c0" strokeWidth={4} />
      <Balao x={880} y={250} w={900} h={270} txt={["VÓ, VOCÊ TÁ", "ME OUVINDO?"]} tam={112} ponta={[640, 560]} s={salta(a, C.p3 - 0.06, 0.24)} rot={-1 + 0.6 * s_(a * 2)} />
      {pr && <g transform={`translate(1000 262) rotate(-7) scale(${lerp(1.9, 1, Easing.out(Easing.cubic)(k01(a, M.proibiu, M.proibiu + 0.12)))})`} filter="url(#tinta)"><path d="M-470 -122 L462 -132 L474 118 L-464 130 Z" fill={COR.verm} stroke={COR.tinta} strokeWidth={9} strokeLinejoin="round" /><path d="M-444 -98 L436 -106 L448 94 L-438 104 Z" fill="none" stroke="#fffaf0" strokeWidth={6} /><text y={72} fontFamily={FONTE.titulo} fontSize={208} fill="#fffaf0" textAnchor="middle" letterSpacing={6}>PROIBIDO</text></g>}
      {pr && <Impacto a={a} de={M.proibiu + 0.06} x={930} y={262} r={300} n={12} />}
    </V>
  );
};

// ---------------------------------------------------------------- P4 — "Tá escrito": a página, o marca-texto, e Jesus apontando
const cena4 = (a: number) => {
  const m1 = suave(a, M.deut + 0.1, M.deut + 0.62), m2 = suave(a, M.dez - 0.05, M.dez + 0.4), ent = Easing.out(Easing.cubic)(k01(a, C.p4 - 0.1, C.p4 + 0.28)), ap = salta(a, M.ta, 0.3);
  const f = FONTE.titulo;
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} luz={0.4} />
      <ellipse cx={680} cy={560} rx={900} ry={640} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
      <g transform={`translate(${lerp(-900, 0, ent)} 0) rotate(${lerp(-10, -1.4, ent)} 640 560)`} filter="url(#t2)">
        <path d="M84 60 L1150 44 L1166 1010 L70 1026 Z" fill="#6b3f24" stroke={L} strokeWidth={8} strokeLinejoin="round" /><path d="M112 84 L1122 68 L1136 984 L100 1000 Z" fill="#fbf1d6" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M150 120 L1090 106 L1100 948 L140 962 Z" fill="none" stroke="#dcaa48" strokeWidth={4} opacity={0.8} />
        <text x={620} y={236} fontFamily={f} fontSize={120} fill={COR.verm} textAnchor="middle">DEUTERONÔMIO 18</text><path d="M250 276 L990 270" stroke={COR.tinta} strokeWidth={4} opacity={0.5} />
        {[340, 394, 780, 834, 888].map((y, i) => <path key={y} d={`M190 ${y} L${[1040, 960, 1050, 1000, 720][i]} ${y - 4}`} stroke="#5c4a36" strokeWidth={11} strokeLinecap="round" opacity={0.26} />)}
        <path d={`M176 520 L${176 + 850 * m1} 512`} stroke="#f7d24a" strokeWidth={118} opacity={m1 > 0 ? 0.75 : 0} /><path d={`M176 662 L${176 + 600 * m2} 654`} stroke="#f7d24a" strokeWidth={118} opacity={m2 > 0 ? 0.75 : 0} />
        <text x={180} y={492} fontFamily={f} fontSize={56} fill={COR.verm}>11</text><text x={246} y={556} fontFamily={f} fontSize={110} fill={COR.tinta}>NEM QUEM PERGUNTE</text><text x={246} y={698} fontFamily={f} fontSize={110} fill={COR.tinta}>AOS MORTOS.</text>
      </g>
      <g filter="url(#t2)"><Ps id="g4j" a={a} k={3} x={1545} y={1330} s={3.0} esp {...JESUS2} expr="fala" vira={0.4} incl={2 * s_(a * 2.3)} maoD={[lerp(70, 116, ap), lerp(-140, -224, ap)]} dedoD maoE={[-60, -134]} /></g>
      <Brilhos a={a} pts={[[1130, 130, 34], [90, 560, 26], [1210, 900, 24]]} />
    </V>
  );
};

// ---------------------------------------------------------------- P5 — quatro cartões saltam da Bíblia
const cena5 = (a: number) => (
  <V>
    <Cozinha a={a} retrato={false} gel={false} luz={0.18} />
    <ellipse cx={960} cy={640} rx={820} ry={520} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="g5j" a={a} k={3} x={1680} y={1180} s={2.2} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-108, -214]} maoD={[62, -136]} />
      <Ov id="g5o" a={a} k={1} x={250} y={1130} s={2.2} expr={a > M.quatro ? "feliz" : "doce"} vira={0.5} olho={[14, -16]} maoE={[-70, -66]} maoD={[86, -140]} pulo={12 * Math.abs(s_(a * 5.2))} />
    </g>
    <Mesa x0={470} x1={1450} y0={900} alt={130} />
    <g transform="translate(960 770) scale(0.62)"><BibliaGrande abre={1} a={a} vento={0.45} /></g>
    {[0, 1, 2, 3].map((i) => { const t = M.quatro - 0.18 + i * 0.13, k = Easing.out(Easing.back(1.5))(k01(a, t, t + 0.36)); return k01(a, t, t + 0.1) > 0 ? <g key={i} transform={`translate(${lerp(960, 400 + i * 316, k)} ${lerp(740, 330 + (i % 2) * 24 + 8 * s_(a * 2.6 + i), k)}) rotate(${lerp(40, -6 + i * 4, k)}) scale(${lerp(0.2, 1.16, k)})`}><CartaoNum n={i + 1} brilho={i === 3 ? 0.5 + 0.5 * s_(a * 9) : 0} /></g> : null; })}
  </V>
);

// ---------------------------------------------------------------- P6 — o 4º cartão vem pra frente, vira e fica o laço aberto
const cena6 = (a: number) => {
  const ent = Easing.out(Easing.back(1.3))(k01(a, C.p6, C.p6 + 0.4)), vira = suave(a, M.mostra - 0.02, M.mostra + 0.42), cx = Math.cos(Math.PI * vira), verso = cx < 0, br = pulso(a, [M.vendo, M.agora], 4);
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} cadeira luz={0.3} />
      {Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2 + a * 0.16; return <path key={i} d={`M1090 480 L${1090 + Math.cos(g - 0.07) * 1900} ${480 + s_(g - 0.07) * 1900} L${1090 + Math.cos(g + 0.07) * 1900} ${480 + s_(g + 0.07) * 1900} Z`} fill="#ffe08a" opacity={0.42 * vira} />; })}
      <ellipse cx={1090} cy={480} rx={760} ry={560} fill="#fff1b8" opacity={0.6 + 0.35 * vira} filter="url(#bri2)" />
      <g transform={`translate(1200 ${lerp(900, 450, ent)}) rotate(${lerp(12, -1.5, ent) + s_(a * 2) * 0.7}) scale(${(Math.abs(cx) + 0.02) * (1 + 0.04 * br)} ${1 + 0.04 * br})`}>
        {verso ? <Placa x={0} y={0} w={1190} rot={0} linhas={[["QUEM TÁ", 210], ["*TE VENDO AGORA?*", 170]]} /> : <g transform="scale(2.7)"><CartaoNum n={4} /></g>}
      </g>
      <g filter="url(#t2)"><Ov id="g6o" a={a} k={2} x={330} y={1200} s={2.85} expr={verso ? "surpresa" : "doce"} vira={0.45} olho={[16, -20]} incl={-3 + 2 * s_(a * 2.4)} maoE={[-64, -72]} maoD={[lerp(66, 92, vira), lerp(-70, -150, vira)]} boca={0} /></g>
      <Brilhos a={a} pts={[[520, 160, 34], [1660, 190, 40], [1700, 800, 30], [600, 860, 26]]} />
    </V>
  );
};

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: cena1 },
  { de: C.p2, cam: (a) => camEntre(a, HIT, HIT + 0.9, [1.0, 960, 540], [1.05, 960, 530]), tremor: (a) => tremor(a, [HIT], 14, 0.34), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 900, 520), tremor: (a) => tremor(a, [M.proibiu + 0.06], 8, 0.24), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cena4 },
  { de: C.p5, cam: push(1.02, 1.06), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1000, 520), cena: cena6 },
];
export const APOIO_1: Ap[] = [
  { t: M.deus - 0.05, txt: "DEUS *PROIBIU* ATÉ PERGUNTAR", ate: M.ta - 0.1 }, { t: M.quatro - 0.1, txt: "*4 RESPOSTAS* DA BÍBLIA" }, { t: M.e - 0.05, txt: "A ÚLTIMA MOSTRA *QUEM TE VÊ*" },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.35 }, { t: HIT, sfx: "livro_abre", forca: 0.7 }, { t: HIT, sfx: "impacto_luz", forca: 0.6 }, { t: HIT + 0.1, sfx: "whoosh", forca: 0.4 }, { t: C.p3, sfx: "pop", forca: 0.4 }, { t: M.proibiu + 0.04, sfx: "carimbo_forte", forca: 0.7 }, { t: M.eles + 0.05, sfx: "boing", forca: 0.35 },
  { t: C.p4, sfx: "pagina", forca: 0.5 }, { t: M.deut + 0.1, sfx: "marca_texto", forca: 0.45 }, { t: M.dez, sfx: "marca_texto", forca: 0.45 }, { t: M.quatro - 0.15, sfx: "pop", forca: 0.45 }, { t: M.quatro + 0.1, sfx: "pop", forca: 0.4 }, { t: M.mostra, sfx: "whoosh", forca: 0.35 }, { t: M.mostra + 0.35, sfx: "coral_brilho", forca: 0.45 },
];
void acao; void boca; void fimFala; void INI; void wf; void T;
