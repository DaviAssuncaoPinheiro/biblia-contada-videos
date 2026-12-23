// Ep. 39 — PARTE 4 (I2–I2g): Raabe, a mal falada. Janela no muro, espiões no linho, cordão vermelho, o muro cai e o nome dela em Mateus 1.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { MARTA2, PELE, Pessoa2, REI2, CRIANCA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Sala33, Coracao32, Cordao39, Dedo38, Elmo39, ESPIAO39, Etiqueta38, Folha26, FundoRaios, HOMENS38, JESSE39, Jerico39, Linho39, Livro39, Muro39, Placa, RAABE39, Rua38, SOLDADO39 } from "./kit39";
import { Bebe4, Bigode4, Casa4, Feixe4, Fofoca4, J4, Marcador4, Medalhao4, Moedas4, Pes4, Poeira4, Porta4, Telhado4 } from "./elenco4";

const s_ = Math.sin, abs = Math.abs;
const M = {
  cidade: w("I2", "cidade"), inteira: w("I2", "inteira"), aponta: w("I2", "apontava."),
  raabe: w("I2b", "Raabe"), viver: w("I2b", "viver,"), em: w("I2b", "em"), jerico: w("I2b", "Jericó."), cima: w("I2b", "cima"),
  dois: w("I2c", "Dois"), entraram: w("I2c", "entraram"), rei: w("I2c", "E"), sold: w("I2c", "soldado"), ela: w("I2c", "E", 2), telhado: w("I2c", "telhado,"), debaixo: w("I2c", "debaixo"), linho: w("I2c", "linho."),
  falou: w("I2d", "E"), eDeus: w("I2d", "é", 2), ceu: w("I2d", "céu"), terra: w("I2d", "terra."), elaSo: w("I2d", "Ela"), ouvido: w("I2d", "ouvido"), dele: w("I2d", "dele."), acred: w("I2d", "acreditou."),
  eles: w("I2e", "Eles"), cordao: w("I2e", "cordão"), verm: w("I2e", "vermelho"), quando: w("I2e", "E,"), muro: w("I2e", "muro"), caiu: w("I2e", "caiu,"), casa: w("I2e", "casa"), saiu: w("I2e", "saiu"),
  naoAcabou: w("I2f", "E"), abre: w("I2f", "Abre"), familia: w("I2f", "família"), oNome: w("I2f", "O"), la: w("I2f", "lá."), nome: w("I2f", "Raabe."),
  oque: w("I2g", "O"), naoAp: w("I2g", "não"), apaga: w("I2g", "apaga"), lista: w("I2g", "lista"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(M.cidade), p3: c(M.raabe), p4: c(M.em), p5: c(M.cima), p6: c(M.dois), p7: c(M.rei), p8: c(M.ela), p9: c(M.debaixo), p10: c(M.falou), p11: c(M.eDeus), p12: c(M.elaSo), p13: c(M.dele),
  p14: c(M.eles), p15: c(M.cordao), p16: c(M.quando), p17: c(M.casa), p18: c(M.naoAcabou), p19: c(M.abre), p20: c(M.familia), p21: c(M.oNome), p22: c(M.oque), p23: c(M.naoAp),
};
const CAI = D(M.caiu - 0.12);
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
/** Raabe dentro da janela do Muro39 */
const NaJanela = (a: number, id: string, expr: "triste" | "sorri" | "espanto" | "calmo", vira = 0, mao?: [number, number]) => <g transform="translate(0 375) scale(1.35)"><Pessoa2 id={id} {...RAABE39} expr={expr} piscar={pisca(a, 3)} vira={vira} maoE={[-52, -120]} maoD={mao ?? [52, -120]} /></g>;

// ---------------------------------------------------------------- P1 — a janela do muro e os dedos apontando
const c1 = (a: number) => { const q = salta(a, INI.i2 + 0.12, 0.4, 1.3), q2 = salta(a, INI.i2 + 0.45, 0.4, 1.3); return <V>
  <Jerico39 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1100 1250) scale(1.6)"><Muro39 id="p4m1" a={a} dentro={NaJanela(a, "p4r1", "triste", -0.3)} /></g>
    <Ps id="p4h1a" a={a} k={1} x={290} y={1440} s={2.35} {...HOMENS38[1]} expr="fala" vira={0.5} maoE={[-52, -120]} maoD={[lerp(60, 110, q), lerp(-130, -252, q)]} dedoD />
    <g transform={`translate(${lerp(2100, 1520, q2)} ${740 + 8 * s_(a * 9)})`}><Dedo38 manga="#7f9b6b" s={0.95} rot={8} /></g>
    <Ov id="p4o1" a={a} k={2} x={730} y={1200} s={1.85} expr="triste" vira={0.5} olho={[22, -16]} incl={-4 + 2 * s_(a * 3)} maoE={[-60, -90]} maoD={[30, -140]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — close: "mal falada"
const c2 = (a: number) => { const e = salta(a, M.inteira - 0.1, 0.22, 1.6), n = 14 * s_(a * 8); return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)">
    <Ps id="p4r2" a={a} k={2} x={940} y={1720} s={3.8} {...RAABE39} expr="triste" vira={-0.12} incl={4 + s_(a * 2)} maoE={[-60, -120]} maoD={[60, -120]} />
    <g transform={`translate(${1350 - n} 640)`}><Dedo38 manga="#7f9b6b" s={0.95} rot={6} /></g>
    <g transform={`translate(${1400 + n} 300)`}><Dedo38 manga="#c2704a" s={0.85} rot={-18} /></g>
    <g transform={`translate(${540 + n} 470) scale(-1 1)`}><Dedo38 manga="#8f79b0" s={0.85} rot={-8} /></g>
    <g transform="translate(940 915)"><Etiqueta38 txt="MAL FALADA" s={1.35 * e} rot={-4} /></g>
    <Ov id="p4o2" a={a} k={1} x={330} y={1300} s={2.1} expr="firme" vira={0.5} olho={[22, -10]} incl={3} maoE={[-70, -100]} maoD={[86, -196 + 8 * s_(a * 8)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — se vendia pra viver: as moedas pesam
const c3 = (a: number) => { const p = suave(a, C.p3 + 0.1, M.viver + 0.4), mao = lerp(-206, -172, p); return <V>
  <Casa4 a={a} janela={300} />
  <g filter="url(#t2)">
    <Ps id="p4r3" a={a} k={2} x={1180} y={1470} s={3.05} {...RAABE39} expr="triste" vira={-0.25} incl={3 + 5 * p} maoE={[-34, mao]} maoD={[34, mao]} />
    <g transform={`translate(1194 ${1470 + mao * 3.05 - 6})`}><Moedas4 s={1.35} /></g>
    <Ov id="p4o3" a={a} k={1} x={470} y={1290} s={2.3} expr="triste" vira={0.55} olho={[22, -10]} incl={5 + 2 * s_(a * 2)} maoE={[-46, -110]} maoD={[lerp(70, 116, p), lerp(-90, -156, p)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — Jericó, a casa no muro (geral)
const c4 = (a: number) => <V>
  <Jerico39 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1180 940) scale(1.12)"><Muro39 id="p4m4" a={a} dentro={NaJanela(a, "p4r4", "calmo", -0.4, [96 + 16 * s_(a * 7), -250])} /></g>
    <Ov id="p4o4" a={a} k={1} x={330} y={1230} s={2.35} expr="surpresa" vira={0.5} olho={[24, -16]} maoE={[-50, -100]} maoD={[112, -178 + 6 * s_(a * 6)]} />
  </g>
  <Placa x={1540} y={180} w={560} rot={2} linhas={[["*JERICÓ*", 150]]} s={salta(a, M.jerico - 0.1, 0.24, 1.3)} />
</V>;
// ---------------------------------------------------------------- P5 — em cima do muro: a janela
const c5 = (a: number) => <V>
  <Jerico39 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(820 1420) scale(2.05)"><Muro39 id="p4m5" a={a} dentro={NaJanela(a, "p4r5", "calmo", 0.45)} /></g>
    <Ov id="p4o5" a={a} k={2} x={1590} y={1270} s={2.35} expr="feliz" vira={-0.55} olho={[-24, -18]} incl={-5 + 2 * s_(a * 3)} maoE={[-108, -188 + 8 * s_(a * 7)]} maoD={[56, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P6 — os espiões na ponta do pé; a ovelha de bigode
const c6 = (a: number) => { const k = k01(a, C.p6, C.p7 - 0.2), abre = suave(a, M.entraram - 0.2, M.entraram + 0.2), pe = (f: number) => -34 * abs(s_(a * 7.5 + f)); const ox = lerp(150, 330, k), oy = 1300 + pe(2) * 0.6, os = 1.95; return <V>
  <Rua38 a={a} />
  <g transform="translate(1600 1140)"><Porta4 abre={abre} dentro={<Ps id="p4r6" a={a} k={2} x={30} y={260} s={2.35} {...RAABE39} expr={abre > 0.5 ? "espanto" : "calmo"} vira={-0.45} maoE={[-52, -120]} maoD={[52, -120]} />} /></g>
  <g filter="url(#t2)">
    {ESPIAO39.map((p, i) => <Ps key={i} id={`p4e6${i}`} a={a + i} k={i} x={lerp(360, 560, k) + i * 450} y={1390 + pe(i)} s={2.55} rot={5} {...p} expr="firme" vira={i ? 0.5 : -0.5 + 1.0 * k01(a, C.p6 + 0.8, C.p6 + 1.0)} maoE={[-46, -176]} maoD={[76, -176]} />)}
    <Ov id="p4o6" a={a} k={1} x={ox} y={oy} s={os} expr="firme" vira={0} olho={[20 * s_(a * 4), 0]} passo={a * 2} maoE={[-70, -100]} maoD={[70, -100]} />
    <g transform={`translate(${ox} ${oy}) scale(${os})`}><Bigode4 /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — o rei aponta, os soldados correm
const c7 = (a: number) => { const ap = salta(a, C.p7 + 0.05, 0.3, 1.5), k = k01(a, M.sold - 0.3, C.p8), pulo = (f: number) => -40 * abs(s_(a * 9 + f)); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p4k7" a={a} k={2} x={400} y={1440} s={3} {...REI2} expr="firme" vira={0.45} maoE={[-70, -130]} maoD={[lerp(60, 122, ap), lerp(-130, -222, ap)]} dedoD />
    {[0, 1].map((i) => <Ps key={i} id={`p4s7${i}`} a={a + i} k={i} x={1070 + i * 430 + 150 * k} y={1330 + pulo(i * 1.6)} s={2.45} rot={9} {...SOLDADO39} frente={<Elmo39 />} expr="firme" vira={0.45} maoE={[-96, -150 + 40 * s_(a * 9 + i)]} maoD={[96, -160 - 40 * s_(a * 9 + i)]} />)}
    <Ov id="p4o7" a={a} k={1} x={870} y={1290} s={1.75} expr="medo" vira={0.5} olho={[22, -10]} incl={-7} maoE={[-30, -120]} maoD={[36, -120]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — ela esconde os dois no telhado
const c8 = (a: number) => { const d = suave(a, M.telhado + 0.1, M.debaixo - 0.1), joga = s_(a * 9); return <V>
  <Telhado4 a={a} />
  <g filter="url(#t2)">
    {ESPIAO39.map((p, i) => <Ps key={i} id={`p4e8${i}`} a={a + i} k={i} x={520 + i * 370} y={1270 + 360 * d + i * 20} s={2.4} {...p} expr="espanto" vira={i ? -0.3 : 0.45} maoE={[-52, -130]} maoD={[52, -130]} />)}
    <g transform="translate(700 1110)"><Linho39 s={2.05} /></g>
    <Ps id="p4r8" a={a} k={2} x={1500} y={1420} s={2.85} {...RAABE39} expr="firme" vira={-0.5} incl={-4} maoE={[-118, -188 + 22 * joga]} maoD={[30, -150]} objE={<Feixe4 s={0.55} rot={-60 + 12 * joga} />} />
    {[0, 1, 2].map((i) => { const q = (a * 1.5 + i / 3) % 1; return <g key={i} transform={`translate(${lerp(1140, 700 + i * 120, q)} ${lerp(820, 760, q) - 190 * s_(q * Math.PI)})`}><Feixe4 s={0.6} rot={-200 * q + i * 60} /></g>; })}
    <Ov id="p4o8" a={a} k={1} x={180} y={1230} s={1.85} expr="surpresa" vira={0.55} olho={[24, -12]} maoE={[-60, -100]} maoD={[96, -176 + 20 * joga]} objD={<Feixe4 s={0.42} rot={50} />} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — a batida cômica: pés de fora, ovelha em cima
const c9 = (a: number) => { const t = M.linho, mexe = a > t ? 14 * s_((a - t) * 26) * Math.exp(-3 * (a - t)) : 4 * s_(a * 5), pula = a > t ? 60 * s_(Math.min(1, (a - t) / 0.35) * Math.PI) : 0; return <V>
  <Telhado4 a={a} sx={1500} />
  <g filter="url(#t2)">
    <Ps id="p4s9a" a={a} k={1} x={205 + 30 * s_(a * 1.8)} y={1330} s={2.35} {...SOLDADO39} frente={<Elmo39 />} expr="firme" vira={-0.55} incl={-5} maoE={[-70, -262]} maoD={[52, -120]} />
    <Ps id="p4s9b" a={a} k={3} x={1715 - 30 * s_(a * 1.8 + 1)} y={1330} s={2.35} {...SOLDADO39} frente={<Elmo39 />} expr="espanto" vira={0.55} incl={5} maoE={[-52, -120]} maoD={[70, -262]} />
    <g transform={`translate(${920 + mexe * 0.6} 1045)`}><Linho39 s={2.05} /></g>
    <g transform="translate(455 975)"><Pes4 l={-1} s={1.45} mexe={mexe} /></g>
    <g transform="translate(1385 985)"><Pes4 l={1} s={1.45} mexe={-mexe} cor="#93a77a" /></g>
    <Ov id="p4o9" a={a} k={1} x={920 + mexe * 0.6} y={660 - pula} s={1.6} sentada expr={a > t && a < t + 0.6 ? "surpresa" : "doce"} vira={0.25 * s_(a * 2.5)} incl={6 * s_(a * 3)} maoE={[-84, -84]} maoD={[84, -84]} />
    {[0, 1].map((i) => { const q = (a * 0.8 + i * 0.5) % 1; return <g key={i} transform={`translate(${1100 + 90 * q + i * 20} ${420 - 130 * q}) rotate(${12 * s_(a * 4 + i)})`} opacity={1 - q * q}><ellipse rx={19} ry={14} fill="#3b2416" /><path d="M16 -2 L16 -66 Q40 -56 42 -34" fill="none" stroke="#3b2416" strokeWidth={8} strokeLinecap="round" /></g>; })}
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — "eu sei que o Deus de vocês..."
const c10 = (a: number) => { const sobe = suave(a, C.p10, C.p10 + 0.6), alto = suave(a, M.falou + 1.4, M.falou + 1.9); return <V>
  <Telhado4 a={a} sx={1760} />
  <g filter="url(#t2)">
    {ESPIAO39.map((p, i) => <Ps key={i} id={`p4e10${i}`} a={a + i} k={i} x={270 + i * 330} y={lerp(1520, 1290, sobe) + i * 24} s={2.2} {...p} expr={a > M.falou + 1.5 ? "sorri" : "calmo"} vira={0.55} incl={i ? 5 : -4} maoE={[-52, -120]} maoD={[52, -120]} />)}
    <g transform="translate(430 1150)"><Linho39 s={1.55} /></g>
    <Ps id="p4r10" a={a} k={2} x={1470} y={1500} s={3.15} {...RAABE39} expr="fala" boca={boca(a, "I2d")} vira={-0.45} incl={2 * s_(a * 2.4)} maoE={[lerp(-40, -108, alto), lerp(-160, -214, alto)]} maoD={[30, -168]} />
    <Ov id="p4o10" a={a} k={1} x={950} y={1290} s={1.85} expr="doce" vira={0.5} olho={[22, -14]} incl={-4 + 3 * s_(a * 2)} maoE={[-40, -110]} maoD={[40, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — Deus no céu e na terra
const c11 = (a: number) => <V>
  <Telhado4 a={a} sx={1780} /><Luz x={700} y={260} rx={700} ry={560} o={0.85} />
  <g filter="url(#t2)">
    <Ps id="p4r11" a={a} k={2} x={620} y={1750} s={4} {...RAABE39} expr="fala" boca={boca(a, "I2d")} vira={0.35} incl={-7 + 2 * s_(a * 2)} maoE={[-16, -194]} maoD={[16, -194]} />
    <Ov id="p4o11" a={a} k={1} x={1530} y={1300} s={2.25} expr="reza" vira={-0.45} incl={-6 + 2 * s_(a * 2.4)} maoE={[-14, -122]} maoD={[14, -122]} />
  </g>
  <Balao x={1420} y={340} w={820} h={300} txt={["DEUS NO *CÉU*", "E NA *TERRA*"]} tam={104} ponta={[880, 700]} s={salta(a, C.p11 + 0.05, 0.25, 1.3)} />
</V>;
// ---------------------------------------------------------------- P12 — só tinha ouvido falar
const c12 = (a: number) => <V>
  <Casa4 a={a} janela={960} />
  <g filter="url(#t2)">
    <Ps id="p4r12" a={a} k={2} x={1430} y={1450} s={2.95} {...RAABE39} expr="calmo" vira={-0.5} incl={-7 + 1.5 * s_(a * 3)} maoE={[-66, -268]} maoD={[52, -120]} />
    <Ov id="p4o12" a={a} k={1} x={560} y={1420} s={3.1} expr="surpresa" vira={-0.3} olho={[-20, -4]} incl={6 + 2 * s_(a * 3)} maoE={[-108, -188]} maoD={[60, -80]} />
    {[0, 1, 2].map((i) => { const q = (a * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${80 + 130 * q} 760) scale(${0.6 + 0.6 * (1 - q)})`} d="M-30 -80 Q40 0 -30 80" fill="none" stroke="#c8392b" strokeWidth={15} strokeLinecap="round" opacity={0.95 - q * 0.6} />; })}
    {[0, 1].map((i) => { const q = (a * 1.3 + i / 2) % 1; return <path key={i} transform={`translate(${1010 + 140 * q} 640) scale(${0.7 + 0.5 * q})`} d="M-30 -70 Q34 0 -30 70" fill="none" stroke="#c8392b" strokeWidth={14} strokeLinecap="round" opacity={1 - q * 0.7} />; })}
  </g>
</V>;
// ---------------------------------------------------------------- P13 — e acreditou: o coração acende
const c13 = (a: number) => { const t = M.acred - 0.05, on = k01(a, t, t + 0.25), bate = a > t ? abs(s_((a - t) * 7)) * Math.exp(-1.6 * (a - t)) : 0; return <V>
  <FundoRaios a={a} cx={960} cy={720} /><Luz x={960} y={800} rx={380 + 320 * on} ry={340 + 280 * on} o={0.25 + 0.7 * on} />
  <g filter="url(#t2)">
    <Ps id="p4r13" a={a} k={2} x={940} y={1500} s={3.2} {...RAABE39} expr={a > t ? "sorri" : "calmo"} vira={0} incl={2 * s_(a * 2)} maoE={[-58, -172]} maoD={[58, -172]} />
    <g transform="translate(940 915)" filter={on < 1 ? `grayscale(${1 - on}) brightness(${1 + 0.2 * (1 - on)})` : undefined}><Coracao32 s={0.95 + 0.12 * on} bate={bate} cara={a > t ? "feliz" : "sono"} /></g>
    <Ov id="p4o13" a={a} k={1} x={1590} y={1290} s={2.2} expr={a > t ? "ri" : "doce"} vira={-0.55} olho={[-22, -8]} pulo={a > t ? 24 * abs(s_((a - t) * 8)) * Math.exp(-2 * (a - t)) : 0} maoE={[-104, -170]} maoD={[60, -100]} />
  </g>
  {a > t && <Brilhos a={a} pts={[[560, 520, 34], [1330, 470, 30], [640, 860, 24], [1250, 800, 26]]} />}
</V>; };
// ---------------------------------------------------------------- P14 — os espiões entregam o cordão
const c14 = (a: number) => { const k = suave(a, C.p14, C.p14 + 0.9), sx = lerp(96, 122, k), x1 = 460 + (sx + 8) * 3, x2 = 1450 - 128 * 3, y = 1460 - 194 * 3; return <V>
  <Telhado4 a={a} />
  <g filter="url(#t2)">
    <Ps id="p4e14b" a={a} k={3} x={175} y={1420} s={2.6} {...ESPIAO39[1]} expr="sorri" vira={0.5} maoE={[-52, -120]} maoD={[52, -120]} />
    <Ps id="p4e14" a={a} k={1} x={460} y={1460} s={3} {...ESPIAO39[0]} expr="fala" vira={0.45} maoE={[-52, -120]} maoD={[sx, -194]} />
    <Ps id="p4r14" a={a} k={2} x={1450} y={1460} s={3} {...RAABE39} expr={k > 0.7 ? "sorri" : "calmo"} vira={-0.45} incl={-3} maoE={[-122, -194]} maoD={[52, -120]} />
    <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 190 + 14 * s_(a * 5)} ${x2} ${y}`} fill="none" stroke="#3b2416" strokeWidth={34} strokeLinecap="round" /><path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 190 + 14 * s_(a * 5)} ${x2} ${y}`} fill="none" stroke="#d8392b" strokeWidth={24} strokeLinecap="round" />
    <Ov id="p4o14" a={a} k={1} x={1790} y={1260} s={1.7} expr="feliz" vira={-0.55} olho={[-22, -8]} incl={-4 + 3 * s_(a * 4)} maoE={[-108, -170]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — detalhe: o cordão vermelho na janela
const Mao4: React.FC<{ l: 1 | -1 }> = ({ l }) => <g transform={`scale(${l} 1)`}><path d="M60 -170 Q190 -130 168 20 L66 40 Q76 -40 20 -90 Z" fill="#3f9a94" {...J4} strokeWidth={6} /><path d="M40 -12 Q112 -34 136 16 Q138 62 86 66 Q30 66 22 36 Q16 6 40 -12 Z" fill={PELE.morena} {...J4} strokeWidth={6} /><path d="M40 -6 Q4 -10 6 10 Q16 24 48 16" fill={PELE.morena} {...J4} strokeWidth={6} /></g>;
const c15 = (a: number) => { const no = salta(a, M.verm - 0.2, 0.3, 1.8), puxa = 18 * s_(a * 9) * (1 - k01(a, M.verm, M.verm + 0.5)); return <V>
  <rect x={-300} y={-300} width={2520} height={1700} fill="#e8cb98" />{[150, 420, 700, 940].map((y, r) => <path key={y} d={`M-300 ${y} L2220 ${y - 6} ${Array.from({ length: 8 }, (_, i) => `M${-100 + i * 300 + (r % 2) * 150} ${y} l0 -200`).join(" ")}`} stroke="#b98d55" strokeWidth={6} fill="none" />)}
  <clipPath id="p4j15"><path d="M300 800 L300 320 Q780 -40 1260 320 L1260 800 Z" /></clipPath><path d="M300 800 L300 320 Q780 -40 1260 320 L1260 800 Z" fill="#8a6a4a" {...J4} strokeWidth={10} />
  <g filter="url(#t2)"><g clipPath="url(#p4j15)"><Ps id="p4r15" a={a} k={2} x={780} y={1280} s={2.75} {...RAABE39} expr={a > M.verm ? "sorri" : "calmo"} vira={0.15} incl={5 + 1.5 * s_(a * 3)} maoE={[-60, -120]} maoD={[60, -120]} /></g>
    <path d="M250 752 L1310 744 L1310 826 L250 834 Z" fill="#b98d55" {...J4} strokeWidth={6} />
    <g transform={`translate(780 812) scale(${lerp(0.6, 1, no)})`}><Cordao39 a={a} s={1.45} /></g>
    <g transform={`translate(${660 - puxa} 760)`}><Mao4 l={-1} /></g><g transform={`translate(${900 + puxa} 760)`}><Mao4 l={1} /></g>
    <Ov id="p4o15" a={a} k={1} x={1600} y={1250} s={2.35} expr="surpresa" vira={-0.55} olho={[-24, 2]} incl={-6 + 2 * s_(a * 3)} maoE={[-118, -150]} maoD={[50, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — o muro cai
const c16 = (a: number) => { const q = Easing.in(Easing.quad)(k01(a, CAI, CAI + 0.75)), po = k01(a, CAI + 0.15, CAI + 1.3); return <V>
  <Jerico39 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1100 1000) scale(1.28)"><Muro39 id="p4m16" a={a} caido={q} cordao dentro={NaJanela(a, "p4r16", a > CAI ? "espanto" : "calmo", -0.2)} /></g>
    <Poeira4 x={520} y={990} k={po} s={1.15} /><Poeira4 x={1690} y={990} k={po} s={1.15} />
    <Ov id="p4o16" a={a} k={1} x={290} y={1270} s={2.2} expr={a > CAI ? "surpresa" : "firme"} vira={0.55} olho={[24, -16]} pulo={a > CAI ? 34 * abs(s_((a - CAI) * 9)) * Math.exp(-2.4 * (a - CAI)) : 0} incl={a < CAI ? 3 * s_(a * 22) * k01(a, M.muro, CAI) : -5} maoE={[-84, -176]} maoD={[84, -176]} />
  </g>
  {a > CAI + 0.1 && <Impacto a={a} de={CAI + 0.1} x={1100} y={860} r={620} n={16} />}
</V>; };
// ---------------------------------------------------------------- P17 — a família do cordão sai viva
const c17 = (a: number) => { const k = suave(a, C.p17, M.saiu + 0.3), ab = suave(a, M.saiu - 0.1, M.saiu + 0.3), pulo = (f: number) => -14 * abs(s_(a * 8 + f)) * (1 - k); return <V>
  <Jerico39 a={a} /><Luz x={880} y={640} rx={700} ry={520} />
  <g filter="url(#t2)">
    <g transform="translate(1590 930) scale(1.15)"><Muro39 id="p4m17" a={a} caido={1} cordao /></g>
    <Poeira4 x={1400} y={1010} k={0.95} s={0.7} />
    <g transform={`translate(0 ${lerp(70, 0, k)})`}>
      <Ps id="p4f17a" a={a} k={1} x={560} y={1390 + pulo(0)} s={2.55} {...JESSE39} expr="sorri" vira={0.4} incl={5 * ab} maoE={[-52, -120]} maoD={[lerp(60, 120, ab), lerp(-120, -196, ab)]} />
      <Ps id="p4f17b" a={a} k={3} x={1200} y={1390 + pulo(2)} s={2.5} {...MARTA2} expr="sorri" vira={-0.4} incl={-5 * ab} maoE={[lerp(-60, -120, ab), lerp(-120, -196, ab)]} maoD={[52, -120]} />
      <Ps id="p4r17" a={a} k={2} x={880} y={1420 + pulo(1)} s={2.75} {...RAABE39} expr={a > M.saiu ? "sorri" : "calmo"} vira={0.1} maoE={[-56, -130]} maoD={[56, -130]} />
      <Ps id="p4f17c" a={a} k={0} x={1070} y={1370 + pulo(3)} s={1.6} {...CRIANCA2} expr="sorri" vira={-0.2} maoE={[-52, -150]} maoD={[80, -250]} />
    </g>
    <Ov id="p4o17" a={a} k={1} x={210} y={1270} s={1.95} expr="ri" vira={0.5} olho={[22, -10]} pulo={22 * abs(s_(a * 7))} maoE={[-96, -190]} maoD={[96, -190]} />
  </g>
  <Brilhos a={a} pts={[[1610, 560, 34], [1760, 660, 30], [1620, 760, 24]]} />
</V>; };
// ---------------------------------------------------------------- P18 — não acabou aí
const c18 = (a: number) => { const e = salta(a, C.p18, 0.35, 1.3); return <V>
  <FundoRaios a={a} cx={760} cy={620} />
  <g filter="url(#t2)">
    <Ps id="p4r18" a={a} k={2} x={1490} y={1420} s={2.75} {...RAABE39} expr="espanto" vira={-0.5} olho={[-18, 6]} incl={-4} maoE={[-70, -170]} maoD={[52, -120]} />
    <g transform={`translate(${lerp(200, 760, e)} 0)`}>
      <Ov id="p4o18" a={a} k={1} x={0} y={1190} s={3} expr="fala" boca={abs(s_(a * 11))} vira={0.25} olho={[12, 0]} incl={-3 + 3 * s_(a * 5)} maoE={[-62, -84]} maoD={[62, -84]} />
      <g transform={`translate(0 960) rotate(${2 * s_(a * 5)})`}><Livro39 nome="BÍBLIA" cor="#7a4526" s={0.8} /></g>
      <g transform="translate(0 1190) scale(3)">{[-1, 1].map((l) => <circle key={l} cx={l * 46} cy={-78} r={13} fill="#8a5631" stroke="#3b2416" strokeWidth={4} />)}</g>
    </g>
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — Mateus 1, a lista
const c19 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p19 - 0.05, C.p19 + 0.35)), desce = suave(a, C.p19 + 0.5, C.p20); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><Luz x={1200} y={560} rx={820} ry={600} o={0.7} />
  <g transform={`translate(1200 ${lerp(1500, 570, e)})`}><Folha26 titulo="MATEUS 1" w={940} h={900} rot={-1} linhas={["ABRAÃO", "ISAQUE", "SALMOM", "RAABE", "BOAZ"].map((txt) => ({ txt, tam: 104 }))} /></g>
  <g filter="url(#t2)">
    <Ov id="p4o19" a={a} k={2} x={420} y={1280} s={2.6} expr={a > M.abre + 0.9 ? "surpresa" : "fala"} vira={0.55} olho={[22, lerp(-16, 2, desce)]} incl={3 + 2 * s_(a * 3)} maoE={[-46, -110]} maoD={[114, lerp(-236, -130, desce)]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — a família de Jesus
const rosto = (id: string, p: typeof RAABE39, a: number) => <g transform="translate(0 680) scale(2.25)"><Pessoa2 id={id} {...p} expr="sorri" piscar={pisca(a, 2)} /></g>;
const c20 = (a: number) => { const t = (i: number) => C.p20 + i * 0.22, ln = (i: number) => k01(a, t(i) + 0.08, t(i) + 0.3); const N: [number, number][] = [[300, 700], [720, 450], [1140, 700], [1580, 500]]; return <V>
  <FundoRaios a={a} cx={1580} cy={500} /><Luz x={1580} y={500} rx={420} ry={420} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <path key={i} d={`M${N[i][0]} ${N[i][1]} L${lerp(N[i][0], N[i + 1][0], ln(i))} ${lerp(N[i][1], N[i + 1][1], ln(i))}`} stroke="#3b2416" strokeWidth={16} strokeLinecap="round" strokeDasharray={i === 2 ? "4 40" : undefined} />)}
    <Medalhao4 id="a" x={N[0][0]} y={N[0][1]} r={165} nome="RAABE" cor="#f6c9bb" s={salta(a, t(0), 0.25, 1.4)}>{rosto("p4t0", RAABE39, a)}</Medalhao4>
    <Medalhao4 id="b" x={N[1][0]} y={N[1][1]} r={150} nome="BOAZ" cor="#cfe0dc" s={salta(a, t(1), 0.25, 1.4)}>{rosto("p4t1", JESSE39 as typeof RAABE39, a)}</Medalhao4>
    <Medalhao4 id="c" x={N[2][0]} y={N[2][1]} r={150} nome="DAVI" cor="#dbe8b8" s={salta(a, t(2), 0.25, 1.4)}>{rosto("p4t2", { tunica: "#e6c06a", faixa: "#8a5631", cabeloTipo: "cacheado", cabelo: "#a35c30", barba: "curta", barbaCor: "#a35c30", cabeca: "coroa", pele: PELE.clara } as typeof RAABE39, a)}</Medalhao4>
    <Medalhao4 id="d" x={N[3][0]} y={N[3][1]} r={215} nome="JESUS" cor="#fff1b8" s={salta(a, t(3), 0.3, 1.5)}><g transform={`rotate(${3 * s_(a * 3)})`}><Bebe4 /></g></Medalhao4>
    <Ov id="p4o20" a={a} k={1} x={720} y={1290} s={1.85} expr="surpresa" vira={0.5} olho={[22, -16]} maoE={[-60, -100]} maoD={[118, -172]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — o nome dela tá lá: RAABE
const c21 = (a: number) => { const k = suave(a, M.oNome + 0.25, M.nome + 0.15), tip = lerp(640, 1350, k), bate = salta(a, M.nome - 0.08, 0.3, 2.4), z = 1 + (a > M.nome ? 0.08 * bate : 0); return <V>
  <FundoRaios a={a} cx={1000} cy={520} /><Luz x={1000} y={520} rx={860} ry={520} />
  <g filter="url(#t2)">
    <path d="M520 250 L1490 240 L1504 1150 L508 1160 Z" fill="#fbf1d6" {...J4} strokeWidth={8} />
    <text x={1005} y={340} fontFamily={FONTE.titulo} fontSize={90} fill="#c8392b" textAnchor="middle">MATEUS 1</text><text x={1000} y={450} fontFamily={FONTE.titulo} fontSize={82} fill="#3b2416" opacity={0.55} textAnchor="middle">SALMOM</text>
    <path d={`M640 602 L${Math.max(641, tip)} 592`} stroke="#f7d24a" strokeWidth={208} opacity={0.85} />
    <g transform={`translate(1000 608) scale(${z})`}><text y={74} fontFamily={FONTE.titulo} fontSize={230} fill="#c8392b" textAnchor="middle">RAABE</text></g>
    <Ps id="p4r21" a={a} k={2} x={1700} y={1380} s={2.55} {...RAABE39} expr={a > M.la ? "sorri" : "espanto"} vira={-0.55} incl={-5} maoE={[-30, -172]} maoD={[30, -172]} />
    <Ov id="p4o21" a={a} k={1} x={tip - 330} y={1350} s={2.2} expr={a > M.nome ? "ri" : "firme"} vira={0.5} olho={[20, -18]} passo={k < 1 ? a * 2 : 0} maoE={[-60, -100]} maoD={[108, -186]} />
    <g transform={`translate(${tip} 706)`}><Marcador4 dx={-105} dy={232} /></g>
  </g>
  {a > M.nome && <Brilhos a={a} pts={[[620, 470, 34], [1420, 450, 30], [1400, 780, 26]]} />}
</V>; };
// ---------------------------------------------------------------- P22 — o que falam do seu passado
const Fone: React.FC = () => <g transform="translate(10 -44) rotate(-6) scale(0.9)"><rect x={-40} y={-66} width={80} height={132} rx={14} fill="#2f2a3a" {...J4} /><rect x={-31} y={-52} width={62} height={104} rx={6} fill="#d5d0cc" /></g>;
const c22 = (a: number) => <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <Bia id="p4b22" a={a} x={640} y={1470} s={3.05} expr="triste" vira={0.35} incl={4 + 1.5 * s_(a * 2)} maoE={[-40, -110]} maoD={[86, -176]} objD={<Fone />} />
    {([["SEMPRE ERRA", 1350, 330, -3], ["NÃO PRESTA", 1180, 570, 3], ["LEMBRA DAQUILO?", 1400, 800, -2]] as const).map(([t, x, y, r], i) => <g key={t} transform={`translate(${x} ${y + 8 * s_(a * 3 + i)})`}><Fofoca4 txt={t} rot={r} s={salta(a, C.p22 + 0.02 + i * 0.32, 0.22, 1.5)} /></g>)}
    <Ov id="p4o22" a={a} k={1} x={1760} y={1310} s={1.8} expr="firme" vira={-0.55} olho={[-22, -16]} incl={-5 + 3 * s_(a * 6)} maoE={[-108, -176]} maoD={[50, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P23 — a lista de Deus
const c23 = (a: number) => { const e = salta(a, C.p23, 0.35, 1.15), some = k01(a, M.apaga - 0.1, M.apaga + 0.35), m = suave(a, M.apaga + 0.35, M.lista + 0.1), feliz = a > M.apaga + 0.2; return <V>
  <FundoRaios a={a} cx={1280} cy={540} /><Luz x={1280} y={540} rx={640} ry={620} o={0.95} />
  <g transform={`translate(1310 570) scale(${e})`}><g filter="url(#t2)"><path d="M-330 -350 L330 -358 L340 350 L-322 360 Z" fill="#fffaf0" {...J4} strokeWidth={8} />{[-1, 1].map((l) => <path key={l} d={`M-362 ${l * 354 - 26} L362 ${l * 354 - 30} Q384 ${l * 354} 362 ${l * 354 + 28} L-362 ${l * 354 + 32} Q-384 ${l * 354} -362 ${l * 354 - 26} Z`} fill="#f2c94c" {...J4} strokeWidth={6} />)}
    <text y={-220} fontFamily={FONTE.titulo} fontSize={104} fill="#3b2416" textAnchor="middle">LISTA DE DEUS</text>
    {[-130, -50, 210, 285].map((y, i) => <path key={y} d={`M-220 ${y} L${150 + (i % 2) * 60} ${y - 4}`} stroke="#3b2416" strokeWidth={14} opacity={0.22} strokeLinecap="round" />)}
    <path d={`M-220 82 L${-220 + 440 * m} 76`} stroke="#f7d24a" strokeWidth={180} opacity={0.85} /><text y={152} fontFamily={FONTE.titulo} fontSize={210} fill="#c8392b" textAnchor="middle">BIA</text></g></g>
  <g filter="url(#t2)">
    <Bia id="p4b23" a={a} x={440} y={1450} s={2.9} expr={feliz ? "sorri" : "espanto"} vira={0.45} olho={[18, -6]} maoE={[-40, -110]} maoD={[54, -176]} />
    <Ov id="p4o23" a={a} k={1} x={870} y={1310} s={1.75} expr={feliz ? "ri" : "surpresa"} vira={0.45} olho={[22, -14]} pulo={feliz ? 20 * abs(s_(a * 8)) * Math.exp(-(a - M.apaga)) : 0} maoE={[-60, -100]} maoD={[108, -184]} />
  </g>
  {some < 1 && <g transform={`translate(${760 - 200 * some} ${200 - 120 * some})`} opacity={1 - some}><Fofoca4 txt="NÃO PRESTA" s={1 - 0.5 * some} rot={-20 * some} /></g>}
  {feliz && <Brilhos a={a} pts={[[900, 300, 34], [1720, 380, 30], [1730, 820, 28], [900, 660, 24]]} />}
</V>; };

export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 940, 620), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1150, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 1180, 520), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 900, 620), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 920, 600), tremor: (a) => tremor(a, [M.linho + 0.02], 8, 0.25), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1200, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 800, 520), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.09, 960, 540, 950, 700), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 940, 640), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.07, 960, 540, 800, 700), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [CAI + 0.05, CAI + 0.45], 16, 0.4), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 900, 640), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 820, 640), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1200, 520), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.06, 960, 540, 1150, 560), cena: c23 },
];
export const APOIO_4: Ap[] = [
  { t: M.aponta - 0.75, txt: "A CIDADE *APONTAVA*", ate: C.p2 - 0.05 },
  { t: M.cima - 0.05, txt: "EM CIMA DO *MURO*", ate: C.p6 - 0.05 },
  { t: M.dois + 0.25, txt: "DOIS *ESPIÕES*", ate: C.p7 - 0.05 },
  { t: M.saiu - 0.1, txt: "SAIU *VIVO*", ate: C.p18 - 0.05 },
];
export const SFX_4: Sfx[] = [
  { t: C.p2, sfx: "whoosh", forca: 0.3 }, { t: M.inteira - 0.08, sfx: "carimbo", forca: 0.4 }, { t: M.viver, sfx: "tilintar", forca: 0.35 }, { t: M.jerico - 0.08, sfx: "pop", forca: 0.35 },
  { t: M.entraram - 0.2, sfx: "porta", forca: 0.35 }, { t: C.p7 + 0.05, sfx: "tum", forca: 0.35 }, { t: M.sold, sfx: "poeira", forca: 0.35 }, { t: M.telhado - 0.3, sfx: "pano", forca: 0.4 }, { t: M.linho, sfx: "boing", forca: 0.4 },
  { t: C.p11 + 0.05, sfx: "pop", forca: 0.32 }, { t: M.acred - 0.05, sfx: "coracao", forca: 0.45 }, { t: M.acred + 0.05, sfx: "luz", forca: 0.3 }, { t: M.verm - 0.15, sfx: "pano", forca: 0.35 },
  { t: CAI, sfx: "baque", forca: 0.6 }, { t: CAI + 0.2, sfx: "poeira", forca: 0.5 }, { t: M.saiu, sfx: "abraco", forca: 0.4 }, { t: C.p19, sfx: "pagina", forca: 0.45 },
  ...[0, 1, 2, 3].map((i) => ({ t: C.p20 + i * 0.22, sfx: "pop", forca: 0.26 })), { t: M.oNome + 0.3, sfx: "marca_texto", forca: 0.45 }, { t: M.nome, sfx: "impacto_luz", forca: 0.35 },
  ...[0, 1, 2].map((i) => ({ t: C.p22 + 0.04 + i * 0.32, sfx: "pop", forca: 0.25 })), { t: M.apaga, sfx: "luz_passa", forca: 0.4 }, { t: M.lista, sfx: "ding", forca: 0.3 },
];
