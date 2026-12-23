// Ep. 39 — PARTE 5 (I3–I3g, J1, J2): Mateus, o que todo mundo odiava. A mesa do imposto, "vem comigo", o almoço, o médico, o livro e a mesa de hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Coracao32, Etiqueta38, FundoRaios, HOMENS38, Interroga37, J27, JESUS2, JesusSenta38, Livro39, MATEUS39, MesaBaixa38, MesaImposto39, POVO35, Rafa, Rua38, Sala33, SIMAO38 } from "./kit39";
import { Bagunca5, Bandeja5, Bolsinha5, CanoRoma5, Curativo5, Esteto5, FolhaDivida5, MaoPena5, Mesa5, Moeda5, Pano5, Porta5 } from "./elenco5";

const s_ = Math.sin, abs = Math.abs;
const P = {
  tres: w("I3", "Três"), odiava: w("I3", "odiava"),
  mat: w("I3b", "Mateus"), pra: w("I3b", "pra"), cob: w("I3b", "E"), fama: w("I3b", "fama"), lad: w("I3b", "ladrão"),
  um: w("I3c", "Um"), passou: w("I3c", "passou"), frente: w("I3c", "frente"), com: w("I3c", "com"), falou: w("I3c", "E", 2),
  vem: w("J1", "Vem"),
  ele: w("I3d", "E"), largou: w("I3d", "largou"), asm: w("I3d", "as"), tudo: w("I3d", "tudo"), almoco: w("I3d", "E", 2), com2: w("I3d", "com"), so: w("I3d", "Só"), mal: w("I3d", "mal"),
  relig: w("I3e", "Os"), porq: w("I3e", "por"), jresp: w("I3e", "E"),
  quem: w("J2", "Quem"), medico: w("J2", "médico"), eh: w("J2", "é"),
  mao: w("I3f", "E"), anot: w("I3f", "anotava"), div: w("I3f", "dívida"), escr: w("I3f", "escreveu"), prim: w("I3f", "primeiro"), livro: w("I3f", "livro"),
  entao: w("I3g", "Então"), esc: w("I3g", "esconder"), bag: w("I3g", "bagunça"), foi: w("I3g", "Foi"), mesa: w("I3g", "mesa"), parou: w("I3g", "parou"),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.mat), p3: c(P.pra), p4: c(P.cob), p5: c(P.um), p6: c(P.frente), p7: c(P.com), p8: c(P.falou), p9: c(P.ele), p10: c(P.asm), p11: c(P.almoco),
  p12: c(P.com2), p13: c(P.relig), p14: c(P.porq), p15: c(P.jresp), p16: c(P.eh), p17: c(P.mao), p18: c(P.escr), p19: c(P.entao), p20: c(P.bag), p21: c(P.foi),
};
const PARA = D(P.frente + 0.3);

const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.8 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
/** moeda na mão */
const naMao = <g transform="translate(8 -18)"><Moeda5 s={0.55} /></g>;

// ---------------------------------------------------------------- P1 — a mesa do imposto e o povo virando a cara
const c1 = (a: number) => { const v = suave(a, P.tres + 0.5, P.tres + 1.1), e = salta(a, P.odiava - 0.08, 0.25, 1.6); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5a1" a={a} k={1} x={lerp(330, 275, v)} y={1250} s={2.45} {...POVO35[0]} expr="firme" vira={lerp(0.5, -0.6, v)} incl={-7 * v} maoE={[40, -170]} maoD={[-40, -160]} />
    <Ps id="p5a2" a={a} k={3} x={lerp(1610, 1670, v)} y={1250} s={2.45} {...POVO35[1]} expr="firme" vira={lerp(-0.5, 0.6, v)} incl={7 * v} maoE={[40, -160]} maoD={[-40, -170]} />
    <Ps id="p5m1" a={a} k={2} x={1010} y={1290} s={3} {...MATEUS39} expr="triste" vira={0.4 * s_(a * 2.4)} maoE={[-58, -168]} maoD={[58, -168]} />
    <g transform="translate(990 830) scale(1.25)"><MesaImposto39 /></g>
    <Ov id="p5o1" a={a} k={1} x={520} y={1220} s={1.75} expr="triste" vira={0.55} olho={[22, -14]} incl={3 * s_(a * 2)} maoE={[-70, -80]} maoD={[96, -160]} />
  </g>
  {a >= P.odiava - 0.08 && <g transform={`translate(1360 330) scale(${e * 1.35})`}><Etiqueta38 txt="ODIADO" rot={7 + 2 * s_(a * 6)} /></g>}
</V>; };
// ---------------------------------------------------------------- P2 — contando moeda (close)
const c2 = (a: number) => { const f = (a - C.p2) * 2.6, n = Math.floor(f), q = f - n; return <V>
  <Sala33 janela={1650} cor={["#fbe6b8", "#f3d596"]} />
  <g filter="url(#t2)">
    <Ps id="p5m2" a={a} k={2} x={780} y={1540} s={3.6} {...MATEUS39} expr="calmo" vira={0.35} incl={4 + s_(a * 3)} maoE={[-44, -184]} maoD={[62, -192 - 14 * abs(s_(f * Math.PI))]} objD={naMao} />
    <g transform="translate(800 985) scale(1.5)"><MesaImposto39 moedas={false} placa={false} /></g>
    {Array.from({ length: Math.min(9, n + 2) }, (_, k) => <ellipse key={k} cx={1110 + (k % 2) * 4} cy={950 - k * 20} rx={58} ry={19} fill={k % 2 ? "#f2c94c" : "#e0b04a"} {...J27} strokeWidth={4} />)}
    <g transform={`translate(1110 ${lerp(720, 935 - Math.min(9, n + 2) * 20, q * q)})`}><Moeda5 s={1.5} giro={q * 6} /></g>
    {[0, 1, 2].map((k) => <ellipse key={k} cx={420} cy={950 - k * 20} rx={58} ry={19} fill="#f2c94c" {...J27} strokeWidth={4} />)}
    <Ov id="p5o2" a={a} k={1} x={1570} y={1220} s={2.15} expr="surpresa" vira={-0.55} olho={[-22, lerp(-12, 6, q)]} maoE={[-116, -150]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — pra mandar pra Roma
const c3 = (a: number) => <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5m3" a={a} k={2} x={320} y={1330} s={2.6} {...MATEUS39} expr="calmo" vira={0.55} maoE={[-50, -120]} maoD={[82, -232]} objD={naMao} />
    <CanoRoma5 a={a} de={C.p3} x0={650} y0={780} x1={1500} y1={990} />
    <Ov id="p5o3" a={a} k={1} x={1000} y={1190} s={1.9} expr="surpresa" vira={0.6} olho={[24, -10]} maoE={[-70, -90]} maoD={[118, -170]} />
  </g>
</V>;
// ---------------------------------------------------------------- P4 — fama de ladrão: a fila brava e a ovelha abraçando a bolsinha
const c4 = (a: number) => { const t = a >= P.fama - 0.08, tr = t ? 3 * s_(a * 40) : 0; return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    {([[1760, 3, 1.95, 1060], [1470, 2, 2.25, 1150], [1110, 0, 2.6, 1270]] as const).map(([x, h, s, y], i) => <Ps key={h} id={`p5f${h}`} a={a + i} k={i} x={x - 90 * suave(a, C.p4, C.p4 + 1.2)} y={y - 12 * abs(s_(a * 6 + i)) * (a < C.p4 + 1.2 ? 1 : 0)} s={s} {...POVO35[h]} expr={t && i === 2 ? "fala" : "firme"} vira={-0.55} incl={t ? -5 : 0} maoE={i === 2 ? [-112, -196] : [-50, -120]} maoD={[50, -120]} />)}
    <Ov id="p5o4" a={a} k={1} x={430 + tr} y={1160} s={2.45} expr={t ? "medo" : "surpresa"} vira={0.45} olho={[20, -12]} incl={t ? -6 : 0} maoE={[-14, -112]} maoD={[14, -112]} objD={<g transform="translate(-14 2)"><Bolsinha5 s={0.8} rot={t ? 5 * s_(a * 20) : 0} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P5 — Jesus passando; todo mundo desvia
const c5 = (a: number) => { const k = k01(a, C.p5, C.p6), d = suave(a, P.passou - 0.4, P.passou + 0.3); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5d1" a={a} k={1} x={lerp(560, 190, d)} y={1130} s={2} {...POVO35[2]} expr="espanto" vira={0.5} rot={-6 * d} maoE={[-70, -170]} maoD={[30, -160]} />
    <Ps id="p5d2" a={a} k={3} x={lerp(1420, 1760, d)} y={1130} s={2} {...POVO35[4]} expr="espanto" vira={-0.5} rot={6 * d} maoE={[-30, -160]} maoD={[70, -170]} />
    <Ps id="p5j5" a={a} k={2} x={lerp(820, 1130, k)} y={1420 - 16 * abs(s_(a * 6.5))} s={3} {...JESUS2} expr="sorri" vira={0.45} incl={2 * s_(a * 3.2)} maoE={[-62, -124]} maoD={[68, -130]} />
    <Ov id="p5o5" a={a} k={1} x={lerp(320, 580, k)} y={1250 - 20 * abs(s_(a * 8))} s={1.9} passo={s_(a * 8)} expr="feliz" vira={0.55} olho={[22, -16]} maoE={[-70, -80]} maoD={[80, -100]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — ele PARA na frente da mesa
const c6 = (a: number) => { const k = k01(a, C.p6, PARA), p = a >= PARA; return <V>
  <Rua38 a={a} /><Luz x={1310} y={560} rx={420} ry={520} o={p ? 0.85 : 0.3} />
  <g filter="url(#t2)">
    <Ps id="p5m6" a={a} k={2} x={560} y={1240} s={2.55} {...MATEUS39} expr={p ? "espanto" : "calmo"} vira={p ? 0.55 : -0.2} maoE={[-52, -168]} maoD={[52, -168]} />
    <g transform="translate(560 850) scale(1.15)"><MesaImposto39 /></g>
    <Ps id="p5j6" a={a} k={2} x={lerp(1640, 1310, k)} y={1390 - (p ? 0 : 16 * abs(s_(a * 9)))} s={2.85} {...JESUS2} expr="sorri" vira={p ? -0.55 : -0.2} incl={p ? -3 : 0} maoE={[-62, -124]} maoD={[62, -124]} />
    <Ov id="p5o6" a={a} k={1} x={1750} y={1200} s={1.8} expr={p ? "surpresa" : "feliz"} vira={-0.55} olho={[-22, -10]} maoE={[-96, -140]} maoD={[60, -90]} />
  </g>
  {p && <Impacto a={a} de={PARA} x={1310} y={980} r={260} n={12} />}
</V>; };
// ---------------------------------------------------------------- P7 — com as moedas em cima e tudo
const c7 = (a: number) => <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5m7" a={a} k={2} x={1180} y={1350} s={3.2} {...MATEUS39} expr="espanto" vira={0.45} incl={3 * s_(a * 2)} maoE={[-60, -188]} maoD={[60, -188]} />
    <g transform="translate(1120 800) scale(1.9)"><MesaImposto39 placa={false} /></g>
    <g transform={`translate(1120 1000) scale(${1 + 0.03 * s_(a * 5)})`}><path d="M-260 -80 L260 -86 L266 80 L-254 86 Z" fill="#fffaf0" {...J27} /><text y={54} fontSize={140} fill="#c8392b" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>IMPOSTO</text></g>
    <Brilhos a={a * 1.4} pts={[[560, 660, 34], [770, 720, 26], [1520, 640, 30], [1720, 720, 24]]} />
    <Ov id="p5o7" a={a} k={1} x={310} y={1210} s={2.2} expr="surpresa" vira={0.5} olho={[20, lerp(-14, 6, suave(a, P.com, P.com + 0.5))]} maoE={[-60, -90]} maoD={[122, -150]} />
  </g>
</V>;
// ---------------------------------------------------------------- P8 — J1: vem comigo
const c8 = (a: number) => { const e = suave(a, C.p8, P.vem + 0.1); return <V>
  <FundoRaios a={a} cx={720} cy={540} /><Luz x={720} y={560} rx={560} ry={560} o={0.9} />
  <g filter="url(#t2)">
    <Ps id="p5j8" a={a} k={2} x={700} y={1630} s={3.7} {...JESUS2} expr={a >= P.vem ? "fala" : "sorri"} boca={boca(a, "J1")} vira={0.35} incl={3} maoE={[-60, -120]} maoD={[lerp(70, 128, e), lerp(-130, -194, e)]} />
    <Ov id="p5o8" a={a} k={1} x={1610} y={1230} s={2.05} expr="doce" vira={-0.55} olho={[-22, -16]} incl={-5 + 2 * s_(a * 3)} maoE={[-30, -140]} maoD={[30, -140]} />
  </g>
  <Balao x={1450} y={340} w={780} h={250} txt={["VEM *COMIGO*"]} tam={112} ponta={[900, 610]} s={salta(a, P.vem - 0.1, 0.25, 1.3)} />
</V>; };
// ---------------------------------------------------------------- P9 — quem, eu? (a ovelha derruba a moeda)
const c9 = (a: number) => { const eu = a >= P.largou - 0.08, vx = eu ? 0.1 : a < C.p9 + 0.22 ? -0.6 : 0.6, q = Easing.in(Easing.quad)(k01(a, C.p9 + 0.2, C.p9 + 0.75)); return <V>
  <Rua38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5m9" a={a} k={2} x={800} y={1540} s={3.55} {...MATEUS39} expr="espanto" vira={vx} incl={vx * 8} maoE={[-52, -180]} maoD={eu ? [8, -208] : [62, -178]} />
    <g transform="translate(800 1010) scale(1.4)"><MesaImposto39 placa={false} /></g>
    {eu && <g transform={`translate(1190 380) scale(${salta(a, P.largou - 0.08, 0.22, 1.8) * 0.85})`}><Interroga37 rot={10 + 4 * s_(a * 8)} /></g>}
    <Ov id="p5o9" a={a} k={1} x={1580} y={1200} s={2.1} expr="surpresa" vira={-0.5} olho={[-20, lerp(-8, 14, q)]} incl={-7 * q} maoE={[-118, -150]} maoD={[96, -190]} />
    <g transform={`translate(${1330 - 60 * q} ${lerp(880, 1010, q) - 90 * s_(q * Math.PI)})`}><Moeda5 s={1.5} giro={a * 12} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — largou a mesa e foi atrás
const c10 = (a: number) => { const k = k01(a, C.p10, C.p11); return <V>
  <Rua38 a={a} /><Luz x={1500} y={540} rx={480} ry={520} o={0.7} />
  <g filter="url(#t2)">
    <g transform="translate(560 820) scale(0.85)"><MesaImposto39 moedas={false} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const q = k01(a, C.p10 + i * 0.1, C.p10 + i * 0.1 + 0.7), x = 430 + i * 80 + q * (i % 2 ? 220 : 60), y = lerp(795, 1020 + (i % 3) * 20, Easing.bounce(q)); return <g key={i} transform={`translate(${x} ${y})`}><Moeda5 s={1.1} giro={q < 1 ? a * 9 + i : 0.3} /></g>; })}
    <Ps id="p5j10" a={a} k={2} x={lerp(1540, 1650, k)} y={1280 - 14 * abs(s_(a * 7))} s={2.5} {...JESUS2} expr="sorri" vira={-0.45} maoE={[-84, -150]} maoD={[62, -124]} />
    <Ps id="p5m10" a={a} k={2} x={lerp(850, 1100, k)} y={1390 - 20 * abs(s_(a * 7 + 1.5))} s={2.85} {...MATEUS39} expr="sorri" vira={0.55} incl={5} maoE={[-80, -150]} maoD={[80, -180]} />
    <Ov id="p5o10" a={a} k={1} x={245} y={1200} s={1.75} expr="ri" vira={0.4} pulo={24 * abs(s_(a * 7))} maoE={[-100, -180]} maoD={[100, -180]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — o almoço
const c11 = (a: number) => <V>
  <Sala33 janela={300} />
  <g filter="url(#t2)">
    <Ps id="p5al1" a={a} k={1} x={640} y={1180} s={2.25} {...POVO35[2]} expr="sorri" vira={0.5} incl={4 * s_(a * 5)} maoE={[-50, -150]} maoD={[60, -170]} />
    <Ps id="p5al2" a={a} k={3} x={1650} y={1180} s={2.25} {...POVO35[4]} expr="sorri" vira={-0.5} incl={-4 * s_(a * 5 + 1)} maoE={[-60, -170]} maoD={[50, -150]} />
    <Ps id="p5j11" a={a} k={2} x={1140} y={1230} s={2.65} {...JESUS2} expr="sorri" vira={-0.15} incl={3 * s_(a * 3)} maoE={[-74, -170]} maoD={[74, -170]} />
    <g transform="translate(1140 885) scale(1.45)"><MesaBaixa38 /></g>
    <Ov id="p5o11" a={a} k={1} x={lerp(170, 330, suave(a, C.p11, C.p11 + 0.9))} y={1180 - 14 * abs(s_(a * 7))} s={2.05} passo={a < C.p11 + 0.9 ? s_(a * 9) : 0} expr="feliz" vira={0.5} olho={[20, -8]} maoE={[10, -82]} maoD={[108, -82]} objD={<g transform="translate(-36 -4)"><Bandeja5 s={0.82} /></g>} />
  </g>
</V>;
// ---------------------------------------------------------------- P12 — os amigos dele: só gente mal falada (panorâmica)
const AMIGOS = [{ x: 500, p: MATEUS39, t: "", s: 2.8 }, { x: 1050, p: JESUS2, t: "", s: 2.9 }, { x: 1600, p: POVO35[1], t: "MAL FALADA", s: 2.75 }, { x: 2150, p: POVO35[5], t: "MAL FALADO", s: 2.75 }];
const c12 = (a: number) => { const dx = -520 * suave(a, P.so - 0.55, P.mal + 0.1); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)">
    <g transform={`translate(${dx} 0)`}>{AMIGOS.map((f, i) => <Ps key={i} id={`p5am${i}`} a={a + i * 0.7} k={i} x={f.x} y={1340 - 10 * abs(s_(a * 6 + i * 2))} s={f.s} {...f.p} expr="sorri" vira={i % 2 ? -0.35 : 0.35} incl={4 * s_(a * 4 + i * 2)} maoE={[-70, -150]} maoD={[70, -150]} />)}
      {AMIGOS.map((f, i) => f.t ? <g key={i} transform={`translate(${f.x} 800) scale(${salta(a, P.mal - 0.3 + (i - 2) * 0.22, 0.22, 1.6) || 0.001})`}><Etiqueta38 txt={f.t} rot={i % 2 ? 4 : -4} /></g> : null)}</g>
    <g transform="translate(960 1005) scale(2.6 1.1)"><MesaBaixa38 /></g>
    <Ov id="p5o12" a={a} k={1} x={150} y={1170} s={1.8} expr="ri" vira={0.55} incl={5 * s_(a * 6)} maoE={[-70, -110]} maoD={[80, -200]} objD={<g transform="translate(0 -6)"><Bolinho /></g>} />
  </g>
</V>; };
const Bolinho: React.FC = () => <path d="M-30 6 C-32 -26 32 -26 30 6 C24 18 -24 18 -30 6 Z" fill="#dba460" {...J27} />;
// ---------------------------------------------------------------- P13 — os religiosos na porta
const c13 = (a: number) => { const e = suave(a, C.p13, C.p13 + 0.55), cruz = { maoE: [34, -168] as [number, number], maoD: [-34, -160] as [number, number] }; return <V>
  <Porta5 />
  <g filter="url(#t2)">
    <Ps id="p5r1" a={a} k={1} x={930} y={lerp(1150, 1100, e)} s={2.2} {...HOMENS38[1]} expr="firme" vira={-0.45} {...cruz} />
    <Ps id="p5r3" a={a} k={3} x={1580} y={lerp(1150, 1100, e)} s={2.2} {...HOMENS38[0]} expr="firme" vira={-0.55} incl={3 * s_(a * 2.6)} {...cruz} />
    <Ps id="p5r2" a={a} k={2} x={1260} y={lerp(1300, 1210, e)} s={2.65} {...SIMAO38} expr="firme" vira={-0.5} incl={a > P.relig + 1 ? -6 : 0} {...cruz} />
    <Ov id="p5o13" a={a} k={1} x={350} y={1190} s={2.2} expr="surpresa" vira={0.55} olho={[22, -14]} incl={-4 * suave(a, P.relig + 0.3, P.relig + 0.8)} maoE={[-16, -82]} maoD={[96, -82]} objD={<g transform="translate(-52 -4)"><Bandeja5 s={0.85} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P14 — por que ele come com essa gente?
const c14 = (a: number) => <V>
  <FundoRaios a={a} cx={600} cy={560} />
  <g filter="url(#t2)">
    <Ps id="p5h14" a={a} k={1} x={220} y={1350} s={2.5} {...HOMENS38[1]} expr="firme" vira={0.55} maoE={[34, -168]} maoD={[-34, -160]} />
    <Ps id="p5s14" a={a} k={2} x={700} y={1590} s={3.55} {...SIMAO38} expr="fala" boca={0.3 + 0.6 * abs(s_(a * 13))} vira={0.45} incl={4 + 3 * s_(a * 4)} maoE={[-60, -120]} maoD={[116, -200]} dedoD />
    <Ov id="p5o14" a={a} k={1} x={1550} y={1240} s={2.15} expr="triste" vira={-0.55} olho={[-22, -10]} maoE={[-30, -100]} maoD={[30, -100]} />
  </g>
  <Balao x={1365} y={350} w={880} h={330} txt={["POR QUE ELE COME", "*COM ESSA GENTE?*"]} tam={84} ponta={[900, 560]} s={salta(a, C.p14 + 0.05, 0.25, 1.3)} />
</V>;
// ---------------------------------------------------------------- P15 — J2: Jesus sentado responde
const c15 = (a: number) => <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={1300} y={600} rx={520} ry={540} />
  <g filter="url(#t2)">
    <g transform="translate(1290 1300) scale(3.05)"><JesusSenta38 id="p5j15" a={a} expr={a >= P.quem ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.35} incl={2 * s_(a * 2)} maoE={a >= P.medico - 0.1 ? [-92, -184] : [-60, -130]} maoD={[50, -126]} /></g>
    <Ov id="p5o15" a={a} k={1} x={430} y={1180} s={1.95} sentada expr="doce" vira={0.6} olho={[24, -12]} incl={5 + 2 * s_(a * 2.4)} maoE={[-50, -90]} maoD={[50, -90]} />
  </g>
  <Balao x={520} y={420} w={820} h={300} txt={["QUEM PRECISA", "*DE MÉDICO*..."]} tam={98} ponta={[1090, 560]} s={salta(a, P.quem - 0.08, 0.25, 1.3)} />
</V>;
// ---------------------------------------------------------------- P16 — é quem tá doente: a ovelha médica
const c16 = (a: number) => { const b = abs(s_(a * 7)); return <V>
  <FundoRaios a={a} cx={1280} cy={700} />
  <g filter="url(#t2)">
    <Ps id="p5m16" a={a} k={2} x={1310} y={1530} s={3.3} {...MATEUS39} expr="sorri" vira={-0.45} incl={-4} maoE={[-96, -140]} maoD={[70, -140]} />
    <g transform="translate(1310 920)"><Coracao32 s={0.85} bate={b} /></g>
    <g transform="translate(1366 884)"><Curativo5 rot={-28} s={salta(a, C.p16 + 0.35, 0.22, 1.8) || 0.001} /></g>
    <Ov id="p5o16" a={a} k={1} x={520} y={1270} s={2.6} expr="firme" vira={0.45} olho={[22, 6]} incl={6 + 2 * b} maoE={[-60, -90]} maoD={[118, -130]} />
    <Esteto5 hx={545} hy={772} px={lerp(1000, 1190, suave(a, C.p16, C.p16 + 0.45))} py={940} larg={150} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — a mão que anotava dívida
const c17 = (a: number) => { const r = k01(a, P.div - 0.12, P.div + 0.22), m = suave(a, P.div - 0.32, P.div - 0.12), px = r > 0 ? lerp(560, 1280, r) : lerp(760 + 70 * s_(a * 9), 560, m), py = r > 0 ? 566 - 30 * r : lerp(880 + 12 * s_(a * 18), 566, m); return <V>
  <g><rect x={-200} y={-200} width={2320} height={1480} fill="#b87c4c" />{[120, 420, 760, 1050].map((y) => <path key={y} d={`M-200 ${y} L2120 ${y - 20}`} stroke="#8a5631" strokeWidth={8} opacity={0.6} />)}</g>
  <g filter="url(#t2)">
    <g transform="translate(940 560) rotate(-1.5)"><FolhaDivida5 risco={r} /></g>
    <g transform={`translate(${px} ${py})`}><MaoPena5 pele={PELE.media} s={1.05} /></g>
    <Ov id="p5o17" a={a} k={1} x={220} y={1240} s={1.85} expr={a > P.div ? "surpresa" : "firme"} vira={0.55} olho={[22, -10]} maoE={[-70, -90]} maoD={[100, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P18 — escreveu o primeiro livro
const c18 = (a: number) => { const t = P.prim - 0.1, pronto = a >= t, e = salta(a, t, 0.35, 1.5); return <V>
  <FundoRaios a={a} cx={860} cy={640} />{pronto && <Luz x={860} y={760} rx={560 * e} ry={480 * e} o={0.95} />}
  <g filter="url(#t2)">
    <Ps id="p5m18" a={a} k={2} x={860} y={1430} s={3.3} {...MATEUS39} expr={pronto ? "sorri" : "calmo"} vira={pronto ? 0.2 : 0} incl={pronto ? 3 * s_(a * 3) : 7} maoE={pronto ? [-66, -128] : [-50, -168]} maoD={pronto ? [66, -128] : [40 + 16 * s_(a * 14), -172]} frente={pronto ? <g transform={`translate(0 -108) scale(${0.46 * e})`}><Livro39 nome="MATEUS" /></g> : undefined} />
    {!pronto && <g><g transform="translate(860 960) scale(1.6)"><path d="M-280 -40 Q-140 -84 0 -36 Q140 -84 280 -40 L292 90 Q140 52 0 96 Q-140 52 -292 90 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><path d="M0 -36 L0 96" stroke="#3b2416" strokeWidth={4} />{[-10, 16, 42].map((y, i) => <path key={y} d={`M-240 ${y} q110 -28 200 2 M40 ${y + 2} q${100 * k01(a, C.p18 + i * 0.2, C.p18 + i * 0.2 + 0.4)} -30 ${200 * k01(a, C.p18 + i * 0.2, C.p18 + i * 0.2 + 0.4)} -2`} stroke="#3b2416" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}</g>
      <g transform={`translate(${985 + 60 * s_(a * 14)} 940) scale(1.4)`}><path d="M0 0 L16 -34 Q-6 -110 52 -190 Q92 -140 66 -84 Q50 -44 24 -30 Z" fill="#fffaf0" {...J27} /></g></g>}
    {pronto && <Brilhos a={a * 1.5} pts={[[470, 720, 34], [1260, 700, 30], [500, 990, 24], [1220, 960, 34]]} />}
    <Ov id="p5o18" a={a} k={1} x={1560} y={1220} s={2.15} expr={pronto ? "ri" : "surpresa"} vira={-0.55} olho={[-22, -6]} pulo={pronto ? 22 * abs(s_((a - t) * 7)) * Math.max(0, 1 - (a - t) * 0.6) : 0} maoE={pronto ? [-110, -200] : [-90, -120]} maoD={pronto ? [100, -200] : [60, -90]} />
  </g>
  {pronto && <Impacto a={a} de={t} x={860} y={1060} r={300} n={14} />}
</V>; };
// ---------------------------------------------------------------- P19 — Rafa tentando esconder a bagunça
const c19 = (a: number) => { const k = suave(a, P.esc - 0.4, P.esc + 0.35); return <V>
  <Sala33 janela={1660} />
  <g filter="url(#t2)">
    <Rafa id="p5r19" a={a} x={820} y={1330} s={3.05} expr="espanto" vira={0.5 * s_((a - C.p19) * 5)} incl={3 * s_(a * 6)} maoE={[lerp(-90, -80, k), lerp(-230, -162, k)]} maoD={[lerp(90, 80, k), lerp(-230, -162, k)]} />
    <g transform="translate(830 890)"><Mesa5 /><Bagunca5 a={a} /><g transform={`translate(0 ${lerp(-520, 0, k)}) scale(1 ${lerp(0.7, 1, k)})`}><Pano5 a={a} /></g></g>
    <Ov id="p5o19" a={a} k={1} x={1620} y={1220} s={2.1} expr="doce" vira={-0.55} olho={[-22, -4]} incl={-5 + 3 * s_(a * 3)} maoE={[-110, -160]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — a ovelha puxa o pano
const c20 = (a: number) => { const k = suave(a, P.bag + 0.15, P.bag + 0.75); return <V>
  <Sala33 janela={300} cor={["#fbe9c4", "#f4dcaa"]} />
  <g filter="url(#t2)">
    <Rafa id="p5r20" a={a} x={1330} y={1370} s={3.15} expr={k > 0.4 ? "triste" : "espanto"} vira={-0.45} incl={5 * k} maoE={[-70, -200 + 40 * k]} maoD={[76, -228]} />
    <g transform="translate(1110 890)"><Mesa5 /><Bagunca5 a={a} /><g transform={`translate(${-640 * k} ${40 * k}) rotate(${-9 * k})`}><Pano5 a={a} /></g></g>
    <Ov id="p5o20" a={a} k={1} x={lerp(480, 290, k)} y={1220} s={2.1} expr={k > 0.7 ? "surpresa" : "firme"} vira={0.55} olho={[22, -6]} incl={-10 * k} maoE={[20, -150]} maoD={[126, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — foi bem ali, na mesa, que Jesus parou
const c21 = (a: number) => { const k = suave(a, C.p21, P.mesa - 0.1), p = a >= P.mesa - 0.1, riso = a >= P.parou - 0.1; return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={1310} y={520} rx={520} ry={560} o={0.9} />
  <g filter="url(#t2)">
    <Rafa id="p5r21" a={a} x={460} y={1330} s={3} expr={riso ? "sorri" : p ? "espanto" : "triste"} vira={0.55} incl={riso ? 4 : 0} maoE={[-60, -130]} maoD={riso ? [34, -176] : [66, -150]} />
    <Ps id="p5j21" a={a} k={2} x={lerp(1760, 1330, k)} y={1390 - (p ? 0 : 14 * abs(s_(a * 8)))} s={3.05} {...JESUS2} expr="sorri" vira={-0.5} incl={p ? -5 + 1.5 * s_(a * 2) : 0} maoE={p ? [-108, -168] : [-62, -124]} maoD={[62, -124]} />
    <g transform="translate(900 940) scale(0.8)"><Mesa5 /><Bagunca5 a={a} /></g>
    <Ov id="p5o21" a={a} k={1} x={1720} y={1170} s={1.85} expr={riso ? "ri" : "feliz"} vira={-0.55} olho={[-22, -14]} pulo={riso ? 18 * abs(s_(a * 8)) : 0} maoE={[-90, -150]} maoD={[90, -150]} />
  </g>
</V>; };

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 990, 570), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 850, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 800, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1000, 580), tremor: (a) => tremor(a, [PARA], 9, 0.25), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.07, 960, 540, 1100, 700), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 800, 520), cena: c8 },
  { de: C.p9, cam: push(1.03, 1.0), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.03), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 1200, 540), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 800, 500), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1150, 540), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1100, 700), cena: c16 },
  { de: C.p17, cam: push(1.04, 1.0), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 900, 620), tremor: (a) => tremor(a, [P.prim - 0.08], 11, 0.3), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 850, 620), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.07, 960, 540, 1100, 560), cena: c21 },
];
export const APOIO_5: Ap[] = [
  { t: P.lad - 0.45, txt: "FAMA DE *LADRÃO*", ate: C.p5 - 0.05 },
  { t: PARA + 0.05, txt: "ELE *PAROU*", ate: C.p7 - 0.05 },
  { t: P.tudo - 0.6, txt: "LARGOU *TUDO*", ate: C.p11 - 0.05 },
  { t: P.so + 0.05, txt: "SÓ GENTE *MAL FALADA*", ate: C.p13 - 0.05 },
  { t: P.livro - 0.05, txt: "O *PRIMEIRO* LIVRO", ate: C.p19 - 0.05 },
  { t: P.esc - 0.05, txt: "NÃO PRECISA *ESCONDER*", ate: C.p20 - 0.05 },
  { t: P.parou - 0.5, txt: "BEM ALI, *NA MESA*", ate: INI.i4 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: P.odiava - 0.06, sfx: "carimbo", forca: 0.45 }, { t: C.p2 + 0.35, sfx: "pop", forca: 0.22 }, { t: C.p2 + 0.75, sfx: "pop", forca: 0.22 }, { t: C.p3, sfx: "whoosh", forca: 0.35 }, { t: P.fama - 0.08, sfx: "boing", forca: 0.3 },
  { t: C.p5, sfx: "whoosh", forca: 0.3 }, { t: PARA, sfx: "tum", forca: 0.5 }, { t: C.p8, sfx: "coral_brilho", forca: 0.3 }, { t: C.p9 + 0.72, sfx: "ding", forca: 0.35 }, { t: C.p10 + 0.1, sfx: "ding", forca: 0.3 },
  { t: C.p11, sfx: "whoosh", forca: 0.3 }, { t: P.mal - 0.3, sfx: "pop", forca: 0.3 }, { t: P.mal - 0.08, sfx: "pop", forca: 0.3 }, { t: C.p14 + 0.05, sfx: "pop", forca: 0.35 }, { t: P.quem - 0.08, sfx: "pop", forca: 0.3 },
  { t: C.p16 + 0.45, sfx: "coracao", forca: 0.4 }, { t: C.p17, sfx: "caneta", forca: 0.4 }, { t: P.div - 0.12, sfx: "marca_texto", forca: 0.45 }, { t: P.prim - 0.08, sfx: "impacto_luz", forca: 0.45 }, { t: P.esc - 0.4, sfx: "pano", forca: 0.4 }, { t: P.bag + 0.15, sfx: "pano", forca: 0.45 }, { t: P.mesa - 0.1, sfx: "coral_brilho", forca: 0.3 },
];
