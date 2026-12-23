// Ep. 39 — PARTE 2 (I1–I1g): Um, o que nem foi chamado. Samuel na casa de Jessé, os sete em fila, o coração, o menino do pasto.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Trombeta33 } from "../33-o-que-o-diabo-nao-sabe/kit33";
import { BancoLongo5, BiaSentada5 } from "../38-mulheres-que-todo-mundo-julgou/elenco5";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Campo27, Chifre39, Coracao32, DAVI31, FundoRaios, IRMAOS39, JESSE39, JESUS2, JesusSenta38, Lupa26, Nair, Ovelhinha33, Placa, Quintal39, Rafa, Sala33, SAMUEL39, Tio } from "./kit39";
import { Bandeirinhas2, Cerca2, Coroa2, J2, Pensa2, Placar2, Regua2, Tapete2, Terra2 } from "./elenco2";

const s_ = Math.sin, abs = Math.abs;
const P = {
  deus: w("I1b", "Deus"), prox: w("I1b", "próximo"), na: w("I1b", "na"), e: w("I1b", "E"),
  prim: w("I1c", "O"), alto: w("I1c", "alto,"), cara: w("I1c", "com"), rei: w("I1c", "rei."), sam: w("I1c", "Samuel"), esse: w("I1c", "é"),
  falou: w("I1c", "E", 2), nao: w("I1c", "não"), homem: w("I1c", "O", 2), apar: w("I1c", "aparência."), eu: w("I1c", "Eu"), coracao: w("I1c", "coração."),
  passa: w("I1d", "Passaram"), sete: w("I1d", "sete."), nenhum: w("I1d", "Nenhum."), perg: w("I1d", "E"), acabou: w("I1d", "acabou?"), tem: w("I1d", "Não"),
  jesse: w("I1e", "E"), ah: w("I1e", "ah,"), menor: w("I1e", "tem"), la: w("I1e", "Tá"),
  pai: w("I1f", "O"), lembrou: w("I1f", "lembrou"), era: w("I1f", "E"), ele: w("I1f", "ele."), davi: w("I1f", "Davi."),
  talvez: w("I1g", "Talvez"), aquele: w("I1g", "aquele"), chamar: w("I1g", "lembra"), sabe: w("I1g", "Deus"), pasto: w("I1g", "pasto"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.deus), p3: c(P.na), p4: c(P.e), p5: c(P.prim), p6: c(P.cara), p7: c(P.sam), p8: c(P.falou), p9: c(P.homem), p10: c(P.eu),
  p11: c(P.passa), p12: c(P.perg), p13: c(P.tem), p14: c(P.jesse), p15: c(P.la), p16: c(P.pai), p17: c(P.era), p18: c(P.talvez + 0.38), p19: c(P.chamar), p20: c(P.sabe),
};

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
const REI = IRMAOS39[0];

// ---------------------------------------------------------------- P1 — a festa é lá dentro, o menino espia da cerca
const c1 = (a: number) => <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <path d="M-200 1200 L-200 250 L900 262 L910 1200 Z" fill="#e8c79a" {...J2} strokeWidth={6} /><path d="M-200 262 L950 274 L950 214 L-200 204 Z" fill="#c98f5a" {...J2} strokeWidth={6} />
    <clipPath id="p2jan"><rect x={90} y={360} width={690} height={520} rx={40} /></clipPath>
    <rect x={90} y={360} width={690} height={520} rx={40} fill="#ffe7a6" />
    <g clipPath="url(#p2jan)"><Bandeirinhas2 x0={90} x1={780} y={382} a={a} />
      {[0, 1].map((i) => <Ps key={i} id={`p2f${i}`} a={a + i} k={i} x={[250, 640][i]} y={1210 - 22 * abs(s_(a * 6 + i * 1.6))} s={1.85} {...IRMAOS39[[1, 5][i]]} expr="sorri" vira={i ? -0.3 : 0.3} maoE={[-108, -250]} maoD={[108, -250]} />)}
      <Ps id="p2fj" a={a} k={2} x={445} y={1240 - 12 * abs(s_(a * 6 + 3))} s={1.95} {...JESSE39} expr="sorri" maoE={[-90, -180]} maoD={[90, -180]} />
    </g>
    <rect x={90} y={360} width={690} height={520} rx={40} fill="none" {...J2} strokeWidth={14} /><path d="M60 880 L810 876 L804 920 L66 924 Z" fill="#fffaf0" {...J2} strokeWidth={6} />
    <Ps id="p2d1" a={a} k={2} x={1340 - 26 * suave(a, INI.i1 + 0.4, INI.i1 + 1.3)} y={1400 - 30 * suave(a, INI.i1 + 0.2, INI.i1 + 1)} s={2.55} {...DAVI31} expr="triste" vira={-0.5} olho={[-22, 2]} incl={-6 + 2 * s_(a * 2)} maoE={[-70, -150]} maoD={[60, -150]} />
    <Cerca2 x0={1100} x1={2050} y={850} />
    <Ov id="p2o1" a={a} k={1} x={990} y={1150} s={1.7} expr="triste" vira={0.5} olho={[22, -16]} incl={4 * s_(a * 2.2)} maoE={[-118, -172]} maoD={[86, -96]} />
  </g>
</V>;
// ---------------------------------------------------------------- P2 — Samuel chega com o chifre; a ovelha estende o tapete
const c2 = (a: number) => { const k = k01(a, C.p2, C.p3), x = lerp(1680, 1270, k), passo = abs(s_(a * 6.5)); return <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <Tapete2 x0={300} x1={lerp(560, 1060, suave(a, C.p2, C.p2 + 2.2))} y={1000} a={a} />
    <Ps id="p2s2" a={a} k={1} x={x} y={1110 - 14 * passo} s={2.4} {...SAMUEL39} expr="sorri" vira={-0.45} incl={2 * s_(a * 6.5)} maoE={[-104, -168]} maoD={[62, -120]} objE={<g transform="translate(-10 -4)"><Chifre39 s={0.72} /></g>} />
    <Ov id="p2o2" a={a} k={2} x={lerp(380, 640, suave(a, C.p2, C.p2 + 2.2))} y={1120} s={1.85} passo={a * 3} expr="feliz" vira={0.55} olho={[22, -6]} incl={6} maoE={[-20, -60]} maoD={[128, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — a casa de um homem chamado Jessé
const c3 = (a: number) => <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2j3" a={a} k={2} x={690} y={1420} s={2.95} {...JESSE39} expr="sorri" vira={0.35} incl={6 * suave(a, P.na + 0.5, P.na + 1) * (1 - suave(a, P.na + 1.5, P.na + 1.9))} maoE={[-116, -184]} maoD={[86, -150]} />
    <Ps id="p2s3" a={a} k={1} x={1560} y={1500} s={3.15} {...SAMUEL39} expr="sorri" vira={-0.55} olho={[-22, 0]} maoE={[-84, -150]} maoD={[60, -120]} objE={<Chifre39 s={0.66} />} />
    <Ov id="p2o3" a={a} k={3} x={1120} y={1200} s={1.6} expr="ri" vira={0} incl={9 * s_(a * 3)} maoE={[-118, -150]} maoD={[118, -150]} />
  </g>
  <Placa x={1420} y={170} w={720} rot={1.5} linhas={[["CASA DE *JESSÉ*", 96]]} s={salta(a, w("I1b", "Jessé.") - 0.1, 0.25)} />
</V>;
// ---------------------------------------------------------------- P4 — os filhos em fila (a câmera corre pela fila)
const c4 = (a: number) => { const dx = lerp(0, -1400, suave(a, C.p4 + 0.15, C.p5 + 0.1)); return <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(${dx} 0)`}>
      {IRMAOS39.map((p, i) => { const e = salta(a, C.p4 - 0.12 + i * 0.13, 0.26, 1.4); return <Ps key={i} id={`p2l${i}`} a={a + i} k={i} x={640 + i * 390} y={lerp(1800, 1240, e) - 8 * abs(s_(a * 5 + i))} s={(i ? 2.35 : 2.65) - (i % 3) * 0.08} {...p} expr={i % 3 === 1 ? "firme" : "sorri"} vira={-0.2} maoE={i % 2 ? [-60, -140] : [-66, -128]} maoD={i === 0 ? [40, -176] : [66, -128]} />; })}
    </g>
    <Ov id="p2o4" a={a} k={1} x={250} y={1260} s={1.75} passo={a * 2.6} expr="firme" vira={0.55} olho={[22, -10]} maoE={[-70, -100]} maoD={[108, -196 + 26 * s_(a * 9)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — o mais velho, visto de baixo: alto, bonito
const c5 = (a: number) => { const k = suave(a, C.p5, C.p6); return <V>
  <FundoRaios a={a} cx={900} cy={380} /><Luz x={900} y={420} rx={560} ry={560} />
  <g filter="url(#t2)">
    <Ps id="p2r5" a={a} k={4} x={900} y={lerp(1700, 1600, k)} s={3.9} {...REI} expr="sorri" vira={0.12} incl={-3 + 2 * s_(a * 2.4)} maoE={[-66, -150]} maoD={[60, -168]} />
    <Ov id="p2o5" a={a} k={1} x={1620} y={1140} s={1.75} expr="surpresa" vira={-0.6} olho={[-22, -22]} incl={-12} maoE={[-116, -190]} maoD={[64, -90]} />
  </g>
  <Brilhos a={a * 2} pts={[[935, 1600 - 262 * 3.9 + 100 * (1 - k), 34 * salta(a, P.alto + 0.4, 0.2) + 0.1], [1240, 470, 30], [590, 560, 26]]} />
</V>; };
// ---------------------------------------------------------------- P6 — cara de rei: a coroa imaginária pousa
const c6 = (a: number) => { const e = salta(a, C.p6 + 0.12, 0.45, 1.6); return <V>
  <FundoRaios a={a} cx={720} cy={520} />
  <g filter="url(#t2)">
    <Ps id="p2r6" a={a} k={4} x={720} y={1500} s={3.15} {...REI} expr="firme" vira={0.3} olho={[12, -4]} maoE={[-84, -150]} maoD={[50, -176]} />
    <g transform={`translate(${720 + 6} ${lerp(-60, 392, Math.min(1.08, e))}) rotate(${3 * s_(a * 3)})`}><Coroa2 a={a} s={1.3} /></g>
    <Ov id="p2o6" a={a} k={1} x={1500} y={1180} s={2.15} expr="fala" vira={-0.55} olho={[-22, -10]} incl={-4 + 3 * s_(a * 8)} maoE={[-62, -146]} maoD={[-14, -128]} objFrente={<g transform="translate(-10 -158) scale(-0.66 0.66)"><Trombeta33 /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — Samuel pensa: É ESSE!
const c7 = (a: number) => <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2r7" a={a} k={4} x={1600} y={1180} s={1.9} {...REI} expr="sorri" vira={-0.3} maoE={[-66, -150]} maoD={[50, -170]} />
    <g transform="translate(1600 500)"><Coroa2 a={a} s={0.75} /></g>
    <Ps id="p2s7" a={a} k={1} x={520} y={1640} s={3.55} {...SAMUEL39} expr={a > P.esse - 0.1 ? "sorri" : "calmo"} vira={0.45} olho={[20, -6]} incl={3 * s_(a * 2.4)} maoE={[-60, -130]} maoD={[50, -190]} objD={<g transform="translate(14 -10)"><Chifre39 s={0.62} rot={8} /></g>} />
    <Ov id="p2o7" a={a} k={2} x={1180} y={1200} s={1.65} expr={a > P.esse ? "ri" : "doce"} vira={-0.4} olho={[-20, -14]} pulo={a > P.esse ? 20 * abs(s_(a * 8)) : 0} maoE={[-112, -186]} maoD={[112, -186]} />
  </g>
  <Pensa2 x={1150} y={330} de={[720, 460]} txt="É ESSE!" a={a} s={salta(a, P.sam + 0.45, 0.3, 1.3)} />
</V>;
// ---------------------------------------------------------------- P8 — Deus fala: não olha pra altura (a coroa se apaga)
const c8 = (a: number) => { const l = suave(a, C.p8, C.p8 + 0.5), some = 1 - suave(a, P.nao + 0.1, P.nao + 1.2), cai = suave(a, P.nao + 0.5, P.nao + 1.1); return <V>
  <Quintal39 a={a} />
  <g opacity={l}><path d="M330 -100 L760 -100 L1060 1200 L-40 1200 Z" fill="#fff3a8" opacity={0.6 + 0.08 * s_(a * 5)} /><Luz x={540} y={420} rx={520} ry={600} o={0.85} /></g>
  <g filter="url(#t2)">
    <Ps id="p2r8" a={a} k={4} x={1500} y={1300} s={2.5} {...REI} expr={some < 0.4 ? "espanto" : "sorri"} vira={-0.35} maoE={[-66, -150]} maoD={[50, -170]} />
    <g transform={`translate(1505 ${362 - 90 * (1 - some)})`}><Coroa2 a={a} s={1.05} o={some} /></g>
    <Ps id="p2s8" a={a} k={1} x={540} y={1500} s={3.2} {...SAMUEL39} expr="espanto" vira={0.05} olho={[0, -18]} incl={-7 * l} maoE={[-112, -196]} maoD={[60, -130]} />
    <g transform={`translate(1085 1100) rotate(${80 * cai * cai})`}><Regua2 h={600} /></g>
    <Ov id="p2o8" a={a} k={2} x={960} y={1085} s={1.55} expr="surpresa" vira={-0.3} olho={[-14, -22]} maoE={[-76, -130]} maoD={[92, -110]} />
  </g>
  <Brilhos a={a} pts={[[330, 330, 30], [810, 280, 34], [230, 620, 24]]} />
</V>; };
// ---------------------------------------------------------------- P9 — o homem vê a aparência: lupa na capa
const c9 = (a: number) => { const lx = 640 + 110 * s_((a - C.p9) * 2.8), ly = 800 + 60 * s_((a - C.p9) * 5.6); return <V>
  <Sala33 janela={null} cor={["#fbe6b8", "#f3d596"]} />
  <g filter="url(#t2)">
    <Ps id="p2r9" a={a} k={4} x={560} y={1470} s={3.05} {...REI} expr="sorri" vira={0.3} incl={-4} maoE={[-96, -180]} maoD={[60, -130]} />
    <Ps id="p2s9" a={a} k={1} x={1500} y={1430} s={2.75} {...SAMUEL39} expr="firme" vira={-0.5} olho={[-22, 8]} incl={-5} maoE={[(lx + 170 - 1500) / 2.75, (ly + 190 - 1430) / 2.75]} maoD={[60, -120]} />
    <g transform={`translate(${lx} ${ly})`}><Lupa26 s={1}><Brilhos a={a * 2} pts={[[-30, -20, 34], [44, 30, 22]]} /></Lupa26></g>
    <Ov id="p2o9" a={a} k={2} x={1030} y={1200} s={1.6} expr="doce" vira={-0.5} olho={[-20, -14]} maoE={[-118, -184]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — eu vejo o coração (o menino lá no pasto)
const BATE = D(P.coracao - 0.05);
const c10 = (a: number) => { const e = salta(a, BATE, 0.3, 2), bate = a > BATE ? abs(s_((a - BATE) * 7)) : 0, vem = suave(a, C.p10, BATE); return <V>
  <FundoRaios a={a} cx={960} cy={760} /><Luz x={960} y={760} rx={620} ry={560} />
  <g filter="url(#t2)">
    <Ps id="p2d10" a={a} k={2} x={960} y={1460} s={3.15} {...DAVI31} expr={a > BATE ? "sorri" : "calmo"} vira={0.05} incl={2 * s_(a * 2)} maoE={[-96, -130]} maoD={[96, -130]} />
    <g transform="translate(960 850)">
      <circle r={175 * Math.max(0.001, vem)} fill="#bfe6f2" opacity={0.92} {...J2} strokeWidth={12} stroke="#3b2416" />
      <g transform={`scale(${e || 0.001})`}><Coracao32 s={1.2} bate={bate} /></g>
    </g>
    <Ov id="p2o10" a={a} k={1} x={330} y={1180} s={2} expr={a > BATE ? "ri" : "surpresa"} vira={0.55} olho={[22, 2]} maoE={[-70, -100]} maoD={[126, -150]} />
  </g>
  {a >= BATE && <Impacto a={a} de={BATE} x={960} y={850} r={380} n={14} />}
  <Brilhos a={a} pts={[[640, 600, 32], [1330, 540, 28], [1420, 900, 34], [520, 880, 22]]} />
</V>; };
// ---------------------------------------------------------------- P11 — passaram sete; nenhum
const t7 = (i: number) => C.p11 + 0.05 + i * ((P.nenhum - C.p11) / 7);
const c11 = (a: number) => { const n = Array.from({ length: 7 }, (_, i) => i).filter((i) => a >= t7(i)).length; return <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <g transform={`translate(600 530) scale(${1 + 0.05 * salta(a, P.nenhum, 0.2) * (1 - k01(a, P.nenhum + 0.2, P.nenhum + 0.5))})`}><Placar2 n={n} /></g>
    {IRMAOS39.map((p, i) => { const u = (a - t7(i) + 0.12) * 1000, x = i === 6 ? Math.min(1560, 1120 + u) : 1120 + u; return x > 2150 || a < t7(i) - 0.12 ? null : <Ps key={i} id={`p2p${i}`} a={a + i} k={i} x={x} y={1220 - 16 * abs(s_(a * 9 + i))} s={2.2} {...p} expr="espanto" vira={i === 6 && x >= 1560 ? -0.5 : 0.4} incl={6} maoE={[-100, -180]} maoD={[100, -180]} />; })}
    <Ov id="p2o11" a={a} k={1} x={260} y={1180} s={1.7} expr={a > P.nenhum ? "surpresa" : "firme"} vira={0.5} olho={[20, -10]} maoE={[-60, -90]} maoD={[118, -200 + 20 * s_(a * 14)]} objD={<g transform="rotate(30)"><path d="M-10 -56 L10 -56 L10 20 L0 36 L-10 20 Z" fill="#c8392b" {...J2} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — Samuel coça a cabeça: acabou?
const c12 = (a: number) => <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s12" a={a} k={1} x={780} y={1520} s={3.35} {...SAMUEL39} expr={a > P.acabou ? "fala" : "firme"} boca={boca(a, "I1d")} vira={0.25} olho={[10, -10]} incl={-6 + 1.5 * s_(a * 3)} maoE={[-84, -150]} maoD={[76, -288 + 9 * s_(a * 17)]} objE={<Chifre39 s={0.62} />} />
    <Ov id="p2o12" a={a} k={2} x={1560} y={1200} s={2} expr="surpresa" vira={-0.5} olho={[-22, -10]} incl={8 * s_(a * 2.4)} maoE={[-96, -96]} maoD={[66, -214]} />
  </g>
  <Balao x={1390} y={310} w={620} h={220} txt={["*ACABOU?*"]} tam={120} ponta={[1010, 520]} s={salta(a, P.acabou - 0.12, 0.26, 1.3)} />
</V>;
// ---------------------------------------------------------------- P13 — não tem mais nenhum? (a ovelha procura no jarro)
const c13 = (a: number) => <V>
  <Sala33 janela={960} />
  <g filter="url(#t2)">
    <Ps id="p2s13" a={a} k={1} x={360} y={1400} s={2.75} {...SAMUEL39} expr="fala" boca={boca(a, "I1d")} vira={0.5} olho={[20, 0]} maoE={[-60, -120]} maoD={[108, -184]} />
    <Ps id="p2j13" a={a} k={2} x={1590} y={1400} s={2.75} {...JESSE39} expr="calmo" vira={-0.4} olho={[-18, -12]} incl={6} maoE={[-30, -262]} maoD={[60, -120]} />
    <Ov id="p2o13" a={a} k={3} x={960} y={1010} s={1.9} expr="surpresa" vira={0.35 * s_(a * 6)} olho={[18 * s_(a * 6), 16]} incl={10 + 5 * s_(a * 6)} maoE={[-70, -46]} maoD={[70, -46]} />
    <g transform="translate(960 1010)"><path d="M-170 -60 L170 -60 Q230 30 170 180 L-170 180 Q-230 30 -170 -60 Z" fill="#c98a5a" {...J2} strokeWidth={6} /><path d="M-186 -88 L186 -88 L182 -52 L-182 -52 Z" fill="#a86b3c" {...J2} strokeWidth={6} /><path d="M-196 40 Q0 72 196 40" stroke="#a86b3c" strokeWidth={12} fill="none" /></g>
  </g>
</V>;
// ---------------------------------------------------------------- P14 — ah! tem o menor: a mão na testa e o dedo no morro
const c14 = (a: number) => { const k = suave(a, P.menor - 0.15, P.menor + 0.2); return <V>
  <Quintal39 a={a} />
  <g transform="translate(1580 565)" filter="url(#t2)"><Luz x={0} y={-70} rx={170} ry={150} /><g transform="translate(-110 6)"><Ovelhinha33 s={0.62} a={a} /></g><g transform="translate(110 14)"><Ovelhinha33 s={0.55} a={a} vira={-1} f={2} /></g><Ps id="p2d14" a={a} x={0} y={8} s={0.55} {...DAVI31} expr="sorri" maoD={[100, -250 + 30 * s_(a * 8)]} /></g>
  <g filter="url(#t2)">
    <Ps id="p2j14" a={a} k={2} x={860} y={1520} s={3.3} {...JESSE39} expr={a < P.menor ? "espanto" : "fala"} boca={boca(a, "I1e")} vira={lerp(0, 0.5, k)} olho={[20 * k, -8 * k]} incl={-4 + 8 * k} maoE={[-60, -126]} maoD={[lerp(40, 124, k), lerp(-318, -246, k)]} dedoD={k > 0.6} />
    <Ov id="p2o14" a={a} k={1} x={270} y={1190} s={1.9} expr={a < P.menor ? "surpresa" : "ri"} vira={0.55} olho={[22, -12]} maoE={[-96, -130]} maoD={[120, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — lá, cuidando das ovelhas
const c15 = (a: number) => <V>
  <Campo27 id="p2c15" />
  <g filter="url(#t2)">
    <g transform="translate(330 900)"><Ovelhinha33 s={1.5} a={a} /></g><g transform="translate(1800 830)"><Ovelhinha33 s={1.25} a={a} vira={-1} f={2} /></g>
    <Ps id="p2d15" a={a} k={2} x={860} y={1430} s={3} {...DAVI31} expr="sorri" vira={0.25} incl={5 * s_(a * 2.6)} maoE={[-30, -168]} maoD={[62, -176]} frente={<g transform="translate(10 -168)"><g transform="scale(0.62) translate(-6 100)"><Ovelhinha33 a={a} f={1} /></g></g>} />
    <Ov id="p2o15" a={a} k={1} x={1460} y={1190} s={2.05} cajado expr="doce" vira={-0.5} olho={[-20, -6]} incl={4 * s_(a * 2.6 + 1)} maoE={[-118, -150]} maoD={[84, -100]} />
  </g>
</V>;
// ---------------------------------------------------------------- P16 — o pai nem lembrou; ele chega correndo, sujo de terra
const c16 = (a: number) => { const k = suave(a, C.p16, P.lembrou + 0.7), corre = 1 - k; return <V>
  <Quintal39 a={a} />
  <g filter="url(#t2)">
    {[1, 2, 3].map((h, i) => <Ps key={h} id={`p2b${h}`} a={a + i} k={i} x={180 + i * 255} y={1060} s={1.75} {...IRMAOS39[h]} expr="espanto" vira={0.5} olho={[20, 4]} maoE={[-70, -140]} maoD={[70, -140]} />)}
    <Ps id="p2j16" a={a} k={4} x={920} y={1150} s={2.05} {...JESSE39} expr="triste" vira={0.5} olho={[20, 6]} incl={7} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ps id="p2d16" a={a} k={2} x={lerp(1980, 1390, k)} y={1400 - 34 * abs(s_(a * 10)) * corre - 6 * abs(s_(a * 4))} s={2.7} {...DAVI31} expr={k < 0.95 ? "espanto" : "sorri"} vira={-0.4} rot={-8 * corre} maoE={k < 0.95 ? [-90, -190 + 40 * s_(a * 10)] : [-66, -128]} maoD={k < 0.95 ? [90, -190 - 40 * s_(a * 10)] : [66, -128]} frente={<Terra2 />} />
    {corre > 0.05 && [0, 1, 2].map((i) => <circle key={i} cx={lerp(1980, 1390, k) + 210 + i * 80} cy={1010 - i * 24 + 10 * s_(a * 12 + i)} r={34 - i * 7} fill="#eadbae" {...J2} strokeWidth={3} opacity={corre} />)}
    <Ov id="p2o16" a={a} k={1} x={330} y={1250} s={1.65} expr="surpresa" vira={0.6} olho={[22, -10]} maoE={[-116, -190]} maoD={[116, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — era ele: o azeite na cabeça do Davi
const CAI = D(P.davi - 0.1);
const c17 = (a: number) => { const sobe = suave(a, C.p17, P.ele), vira = suave(a, P.ele, CAI), cai = k01(a, CAI - 0.15, CAI + 0.15), luz = suave(a, CAI, CAI + 0.3);
  const SX = 500, SY = 1370, SS = 2.85, mx = lerp(80, 116, sobe), my = lerp(-180, -266, sobe), hx = SX + mx * SS, hy = SY + my * SS, ang = 34 * vira;
  const g = (ang * Math.PI) / 180, bx = hx + 1.45 * (72 * Math.cos(g) - -10 * Math.sin(g)), by = hy + 1.45 * (72 * Math.sin(g) + -10 * Math.cos(g));
  return <V>
    <Quintal39 a={a} />
    <g opacity={0.35 + 0.65 * luz}><path d="M820 -120 L1200 -120 L1500 1200 L520 1200 Z" fill="#fff3a8" opacity={0.65} /><Luz x={1010} y={700} rx={560} ry={540} o={0.85} /></g>
    <g filter="url(#t2)">
      <Ps id="p2d17" a={a} k={2} x={1010} y={1640} s={3.05} {...DAVI31} expr={a > CAI + 0.25 ? "sorri" : "espanto"} vira={-0.1} olho={[-8, -18 * (1 - luz)]} maoE={[-34, -176]} maoD={[34, -176]} frente={<Terra2 />} />
      <Ps id="p2s17" a={a} k={1} x={SX} y={SY} s={SS} {...SAMUEL39} expr="sorri" vira={0.45} olho={[20, 10]} maoE={[-60, -120]} maoD={[mx, my]} />
      {cai > 0 && <g fill="none" strokeLinecap="round"><path d={`M${bx} ${by} Q${bx + 46} ${by + 10} ${bx + 50} ${lerp(by, 660, cai)}`} stroke="#3b2416" strokeWidth={26} /><path d={`M${bx} ${by} Q${bx + 46} ${by + 10} ${bx + 50} ${lerp(by, 660, cai)}`} stroke="#f2c94c" strokeWidth={17} /></g>}
      {cai >= 1 && <path d={`M${bx - 10} 654 Q${bx + 50} 618 ${bx + 116} 656 Q${bx + 118} ${690 + 16 * luz} ${bx + 96} ${686 + 12 * luz} Q${bx + 86} 662 ${bx + 60} 668 Q${bx + 40} ${700 + 24 * luz} ${bx + 24} 666 Q${bx} 660 ${bx - 10} 654 Z`} fill="#f2c94c" {...J2} />}
      <g transform={`translate(${hx} ${hy}) rotate(${ang}) scale(-1.45 1.45)`}><Chifre39 /></g>
      <Ov id="p2o17" a={a} k={3} x={1620} y={1220} s={1.95} expr={a > CAI ? "ri" : "surpresa"} vira={-0.55} olho={[-20, -12]} pulo={a > CAI ? 26 * abs(s_((a - CAI) * 7)) : 0} maoE={[-116, -200]} maoD={[100, -210]} />
    </g>
    {a >= CAI && <Impacto a={a} de={CAI} x={1010} y={760} r={520} n={16} />}
    {a >= CAI && <Brilhos a={a} pts={[[770, 500, 34], [1290, 440, 32], [1360, 780, 28], [700, 800, 24], [1180, 320, 26]]} />}
  </V>; };
// ---------------------------------------------------------------- P18 — talvez você também: ele vendo a turma na mesa
const c18 = (a: number) => <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} />
  <Luz x={520} y={520} rx={520} ry={420} o={0.9} />
  <g filter="url(#t2)">
    <Bandeirinhas2 x0={120} x1={1000} y={300} a={a} />
    <Rafa id="p2rf" a={a} x={260} y={1130 - 14 * abs(s_(a * 7))} s={1.85} expr="sorri" vira={0.35} maoD={[96, -210]} />
    <Nair id="p2na" a={a} x={580} y={1130 - 12 * abs(s_(a * 7 + 1.3))} s={1.8} expr="sorri" maoE={[-96, -200]} />
    <Tio id="p2ti" a={a} x={900} y={1130 - 14 * abs(s_(a * 7 + 2.6))} s={1.85} expr="sorri" vira={-0.35} />
    <path d="M60 850 L1100 842 L1110 900 L50 908 Z" fill="#c98f5a" {...J2} strokeWidth={6} /><path d="M110 906 L1050 900 L1040 1200 L120 1200 Z" fill="#a9683f" {...J2} strokeWidth={6} />
    <g transform="translate(580 846)"><path d="M-100 0 L-96 -74 Q0 -98 96 -74 L100 0 Z" fill="#f6c9bb" {...J2} /><path d="M-96 -74 Q0 -50 96 -74" fill="none" {...J2} />{[-40, 0, 40].map((x) => <g key={x}><path d={`M${x} -90 l0 -34`} stroke="#5f8fb0" strokeWidth={10} /><ellipse cx={x} cy={-138} rx={9} ry={14 + 3 * s_(a * 14 + x)} fill="#f2a83c" {...J2} strokeWidth={3} /></g>)}</g>
    <Bia id="p2bi" a={a} x={1520} y={1530} s={3.15} expr="triste" vira={-0.5} olho={[-22, 4]} incl={3 + 2 * s_(a * 2)} maoE={[-20, -140]} maoD={[30, -140]} />
    <Ov id="p2o18" a={a} k={1} x={1150} y={1230} s={1.6} expr="triste" vira={0.55} olho={[22, -18]} maoE={[-70, -80]} maoD={[120, -150 + 10 * s_(a * 3)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P19 — ninguém lembrou de chamar: a foto sem ela
const c19 = (a: number) => <V>
  <FundoRaios a={a} cx={1100} cy={600} />
  <g filter="url(#t2)">
    <Bia id="p2b19" a={a} x={560} y={1560} s={3.4} expr="triste" vira={0.45} olho={[16, 14]} incl={5} maoE={[-60, -130]} maoD={[108, -184]} />
    <g transform={`translate(1270 ${700 + 10 * s_(a * 2)}) rotate(${3 - 2 * suave(a, C.p19, C.p20)})`}>
      <path d="M-350 -300 L350 -308 L358 300 L-344 308 Z" fill="#fffaf0" {...J2} strokeWidth={8} />
      <clipPath id="p2foto"><rect x={-310} y={-264} width={620} height={440} /></clipPath><rect x={-310} y={-264} width={620} height={440} fill="#c4e4ec" />
      <g clipPath="url(#p2foto)"><Rafa id="p2rf2" a={a} x={-200} y={390} s={1.3} expr="sorri" /><Nair id="p2na2" a={a} x={0} y={390} s={1.28} expr="sorri" /><Tio id="p2ti2" a={a} x={200} y={390} s={1.3} expr="sorri" /></g>
      <rect x={-310} y={-264} width={620} height={440} fill="none" {...J2} />
      <text y={260} fontSize={66} fill="#3b2416" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>a turma toda</text>
    </g>
    <Ov id="p2o19" a={a} k={1} x={1740} y={1220} s={1.65} expr="triste" vira={-0.55} olho={[-22, -4]} incl={6} maoE={[-122, -140]} maoD={[56, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P20 — Deus sabe em que pasto você tá: Jesus senta do lado
const c20 = (a: number) => { const e = suave(a, C.p20, C.p20 + 0.7), olha = a > C.p20 + 0.55; return <V>
  <Campo27 id="p2c20" /><Luz x={960} y={560} rx={760} ry={520} o={0.65} />
  <g filter="url(#t2)">
    <g transform="translate(110 860)"><Ovelhinha33 s={0.95} a={a} /></g><g transform="translate(1800 900)"><Ovelhinha33 s={1.3} a={a} vira={-1} f={2} /></g>
    <g transform="translate(960 1150) scale(2.55)"><BancoLongo5 x0={-280} x1={280} />
      <g transform={`translate(${lerp(330, 112, e)} ${-18 * abs(s_(e * Math.PI * 2)) * (1 - e)})`} opacity={k01(a, C.p20 - 0.05, C.p20 + 0.15)}><JesusSenta38 id="p2je" a={a} banco={false} expr="sorri" vira={-0.45} maoE={[-70, -150]} maoD={[40, -150]} /></g>
      <g transform="translate(-112 0)"><BiaSentada5 id="p2bs" a={a} expr={olha ? "sorri" : "triste"} vira={olha ? 0.45 : -0.1} incl={olha ? 3 : 8} maoE={[-30, -150]} maoD={[30, -150]} /></g>
    </g>
    <Ov id="p2o20" a={a} k={2} x={330} y={1170} s={1.75} expr={olha ? "ri" : "surpresa"} vira={0.55} olho={[22, -12]} maoE={[-70, -90]} maoD={[120, -170]} />
  </g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c3 },
  { de: C.p4, cena: c4 },
  { de: C.p5, cam: push(1.0, 1.07, 960, 540, 900, 500), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 800, 520), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 860, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 800, 500), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 800, 700), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.08, 960, 540, 960, 700), tremor: (a) => tremor(a, [BATE + 0.02], 10, 0.3), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.03), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 900, 520), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c14 },
  { de: C.p15, cam: push(1.07, 1.0, 900, 600, 960, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 1100, 580), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.08, 960, 540, 1000, 640), tremor: (a) => tremor(a, [CAI + 0.02], 8, 0.3), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 1250, 580), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.06, 960, 540, 960, 540), cena: c20 },
];
export const APOIO_2: Ap[] = [
  { t: P.e + 0.9, txt: "FILHOS EM *FILA*", ate: C.p5 - 0.05 },
  { t: P.nao, txt: "NÃO É A *ALTURA*", ate: C.p9 - 0.05 },
  { t: P.coracao - 0.05, txt: "DEUS VÊ O *CORAÇÃO*", ate: C.p11 - 0.05 },
  { t: P.nenhum - 0.05, txt: "*NENHUM!*", ate: C.p12 - 0.05 },
  { t: P.lembrou - 0.1, txt: "NEM *LEMBROU*", ate: C.p17 - 0.05 },
  { t: P.sabe + 0.1, txt: "DEUS SABE *ONDE*", ate: INI.cta - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: INI.i1 + 0.02, sfx: "whoosh", forca: 0.3 }, { t: C.p2, sfx: "pop", forca: 0.3 }, ...[0, 2, 4, 6].map((i) => ({ t: C.p4 + i * 0.13, sfx: "pop", forca: 0.24 })),
  { t: C.p6 + 0.3, sfx: "ding", forca: 0.3 }, { t: P.sam + 0.45, sfx: "pop", forca: 0.35 }, { t: C.p8, sfx: "coral_brilho", forca: 0.35 }, { t: BATE, sfx: "ding", forca: 0.45 },
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ t: t7(i), sfx: "pop", forca: 0.24 })), { t: P.acabou - 0.1, sfx: "pop", forca: 0.3 }, { t: P.menor - 0.1, sfx: "ding", forca: 0.3 },
  { t: C.p16, sfx: "whoosh", forca: 0.35 }, { t: CAI, sfx: "coral_brilho", forca: 0.45 }, { t: C.p20 + 0.5, sfx: "ding", forca: 0.3 },
];
