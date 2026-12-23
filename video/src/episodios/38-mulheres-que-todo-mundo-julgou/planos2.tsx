// Ep. 38 — PARTE 2: item 1, A DO PERFUME (I1–I1f). A porta, a casa de Simão, os pés de Jesus, o pensamento, a resposta e a Bia de hoje.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Ajoelha38, Balao, Bia, CasaSimao38, Dedo38, Etiqueta38, Frasco38, FundoRaios, Gota38, HOMENS38, JESUS2, JesusSenta38, Lupa26, MesaBaixa38, PERFUME38, Placa, Sala33, SIMAO38 } from "./kit38";
import { Abano2, Bacia2, Cartao2, Entrada2, Jarro2, Lenco2, Nuvem2P, Pes2, Tapete2 } from "./elenco2";

const s_ = Math.sin, abs = Math.abs;
const M = {
  sem: w("I1", "sem"),
  simao: w("I1b", "Simão,"), e: w("I1b", "E"), mulher: w("I1b", "mulher"), chamava: w("I1b", "chamava"), pecadora: w("I1b", "pecadora."),
  chorava: w("I1c", "Só"), lagr: w("I1c", "As"), caiam: w("I1c", "caíam"), secava: w("I1c", "e"), cabelo: w("I1c", "cabelo."),
  esimao: w("I1d", "E"), se: w("I1d", "se"), quem: w("I1d", "quem"), so: w("I1d", "Só"), ejesus: w("I1d", "E", 3), resp: w("I1d", "respondeu:"),
  voce: w("J1", "Você"), agua: w("J1", "água"), ela: w("J1", "Ela"), lagJ: w("J1", "lágrimas."),
  eela: w("I1e", "E,"), tao: w("J2", "perdoados."), vai: w("J2", "Vai"),
  talvez: w("I1f", "Talvez"), chama: w("I1f", "chama"), erro: w("I1f", "erro."), viu: w("I1f", "Simão"), passado: w("I1f", "passado"), jviu: w("I1f", "Jesus"), choro: w("I1f", "choro."), seu: w("I1f", "E"), oseu: w("I1f", "seu.", 1),
};
const C = {
  p2: D(w("I1b", "Jesus") - 0.08), p3: D(M.simao - 0.08), p4: D(M.e - 0.08), p5: D(M.chamava - 0.08), p6: D(w("I1c", "Ela") - 0.08), p7: D(M.chorava - 0.08), p8: D(M.lagr - 0.08),
  p9: D(M.secava - 0.08), p10: D(M.esimao - 0.08), p11: D(M.se - 0.08), p12: D(M.so - 0.08), p13: D(M.ejesus - 0.08), p14: D(w("J1", "Simão,") - 0.08), p15: D(M.voce - 0.08),
  p16: D(M.ela - 0.08), p17: D(M.eela - 0.08), p18: D(w("J2", "Os") - 0.08), p19: D(M.tao - 0.08), p20: D(M.talvez - 0.08), p21: D(M.chama - 0.08), p22: D(M.viu - 0.08),
  p23: D(M.jviu - 0.08), p24: D(M.seu - 0.08),
};

// P1 — a cortina abre: ela com o frasco, a ovelha espiando
const c1 = (a: number) => { const k = suave(a, INI.i1 + 0.15, INI.i1 + 1.1), p = suave(a, INI.i1 + 0.4, M.sem); return <V>
  <Entrada2 a={a} k={k} />
  <g filter="url(#t2)">
    <g opacity={k01(a, INI.i1, INI.i1 + 0.35)}><Ps id="p2m1" a={a} k={2} x={960} y={lerp(1230, 1300, p)} s={lerp(2.45, 2.8, p)} {...PERFUME38} expr={a > M.sem - 0.2 ? "triste" : "calmo"} vira={lerp(0, 0.45, suave(a, M.sem - 0.3, M.sem + 0.2)) - 0.1} maoE={[-32, -176]} maoD={[32, -176]}
      frente={<g><g transform="translate(0 -150) scale(0.62)"><Frasco38 /></g>{[-1, 1].map((l) => <circle key={l} cx={l * 30} cy={-176} r={13} fill={PELE.media} stroke="#3b2416" strokeWidth={4} />)}</g>} /></g>
    <Ov id="p2o1" a={a} k={1} x={350 + 40 * p} y={1070} s={2.2} expr={a > M.sem - 0.2 ? "surpresa" : "doce"} vira={0.6} olho={[24, -8]} incl={9} maoE={[-52, -96]} maoD={[92, -128]} />
  </g>
  <Placa x={1600} y={350} w={560} rot={3} linhas={[["SEM", 120], ["*CONVITE*", 120]]} s={salta(a, M.sem - 0.08, 0.3, 1.6)} />
</V>; };
// P2 — Jesus comendo na casa de Simão
const c2 = (a: number) => <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s2" a={a} k={3} x={350} y={1070} s={2.1} {...SIMAO38} expr="calmo" vira={0.45} maoE={[-66, -128]} maoD={[108, -182 - 8 * s_(a * 3)]} />
    <g transform="translate(1340 1050) scale(2.45)"><JesusSenta38 id="p2j2" a={a} expr="sorri" vira={-0.4} maoE={[-84, -168 - 10 * s_(a * 3.4)]} maoD={[50, -130]} /></g>
    <g transform="translate(960 930)"><MesaBaixa38 s={1.05} /></g>
    <Ov id="p2o2" a={a} k={1} x={lerp(700, 790, suave(a, C.p2, C.p3))} y={1090} s={1.75} expr="feliz" vira={0.5} olho={[20, -14]} pulo={8 * abs(s_(a * 7))} maoE={[-30, -96]} maoD={[108, -98]}
      objD={<g transform="translate(-48 -8)"><ellipse rx={76} ry={16} fill="#d9a441" stroke="#3b2416" strokeWidth={4} /><path d="M-40 -4 Q-38 -46 0 -48 Q40 -46 42 -4 Z" fill="#e2a660" stroke="#3b2416" strokeWidth={4} /></g>} />
  </g>
</V>;
// P3 — Simão, religioso e respeitado
const c3 = (a: number) => <V>
  <CasaSimao38 a={a} />
  <ellipse cx={1180} cy={480} rx={480} ry={480} fill="#fff6cf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p2s3" a={a} k={3} x={1180} y={1430} s={3.25} {...SIMAO38} expr={a > C.p3 + 1.4 ? "sorri" : "firme"} vira={-0.2} incl={-5 - 3 * suave(a, C.p3 + 1.2, C.p3 + 1.7)} maoE={[-20, -182]} maoD={[76, -182]} />
    <Ov id="p2o3" a={a} k={1} x={470} y={1130} s={2.15} expr="firme" vira={0.55} olho={[22, -16]} maoE={[-44, -100]} maoD={[118, -172]} objD={<Abano2 rot={14 + 22 * s_(a * 8)} />} />
  </g>
</V>;
// P4 — entra a mulher e todo mundo vira a cabeça
const c4 = (a: number) => { const v = suave(a, M.mulher - 0.1, M.mulher + 0.25), x = lerp(120, 370, suave(a, C.p4, M.mulher + 0.5)); const gente = [[HOMENS38[3], 930], [SIMAO38, 1330], [HOMENS38[4], 1720]] as const; return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    {gente.map(([h, px], i) => <Ps key={i} id={`p2g4${i}`} a={a + i} k={i + 1} x={px} y={1190} s={2.3} {...h} expr={v > 0.5 ? (i === 1 ? "firme" : "espanto") : "sorri"} vira={lerp(i === 2 ? -0.35 : 0.4, -0.6, suave(a, M.mulher - 0.1 + i * 0.14, M.mulher + 0.25 + i * 0.14))} />)}
    <g transform="translate(1340 950)"><MesaBaixa38 s={0.95} /></g>
    <Ps id="p2m4" a={a} k={2} x={x} y={1150 - 8 * abs(s_(a * 7)) * (1 - v)} s={2.45} {...PERFUME38} expr="triste" vira={0.35} maoE={[-32, -176]} maoD={[32, -176]} frente={<g><g transform="translate(0 -150) scale(0.62)"><Frasco38 /></g>{[-1, 1].map((l) => <circle key={l} cx={l * 30} cy={-176} r={13} fill={PELE.media} stroke="#3b2416" strokeWidth={4} />)}</g>} />
    <Ov id="p2o4" a={a} k={1} x={660} y={1120} s={1.7} expr={v > 0.4 ? "surpresa" : "feliz"} vira={lerp(0.5, -0.6, v)} olho={[lerp(20, -22, v), -12]} maoE={[-60, -90]} maoD={[60, -90]} />
  </g>
</V>; };
// P5 — a etiqueta que a cidade colou nela
const c5 = (a: number) => { const t = M.pecadora - 0.06, e = salta(a, t, 0.25, 1.2); return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    {[[HOMENS38[1], 250, 0.6], [HOMENS38[2], 1690, -0.6]].map(([h, x, v], i) => <Ps key={i} id={`p2c5${i}`} a={a + i} k={i + 1} x={x as number} y={1330} s={2.5} {...(h as object)} expr="fala" vira={v as number} incl={(v as number) * 12 + 3 * s_(a * 7 + i)} {...(i ? { maoE: [-42, -262] } : { maoD: [42, -262] })} />)}
    <Ps id="p2m5" a={a} k={2} x={960} y={1470} s={3.4} ss={amassa(a, [t + 0.08], 0.05, 0.3)} {...PERFUME38} expr={a > t ? "chora" : "triste"} vira={-0.15} incl={4} lagrima={k01(a, t + 0.2, C.p6)} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ov id="p2o5" a={a} k={1} x={560} y={1200} s={1.85} expr="firme" vira={0.55} olho={[24, -16]} maoE={[-50, -100]} maoD={[112, -170 - 6 * s_(a * 9)]} />
  </g>
  {e > 0 && <g transform={`translate(975 830) scale(${lerp(2, 1, Math.min(1, e)) * 1.25})`}><Etiqueta38 txt="PECADORA" rot={-5} /></g>}
</V>; };
// P6 — ela se ajoelha aos pés de Jesus, sem dizer nada
const c6 = (a: number) => { const k = suave(a, C.p6, C.p6 + 0.7); return <V>
  <CasaSimao38 a={a} />
  <ellipse cx={1280} cy={470} rx={470} ry={470} fill="#fff6cf" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(1340 1060) scale(2.7)"><JesusSenta38 id="p2j6" a={a} expr="calmo" vira={-0.45} incl={-6} maoE={[-52, -132]} maoD={[52, -132]} /></g>
    <g transform={`translate(${lerp(800, 850, k)} ${lerp(980, 1100, k)}) scale(2.75)`}><Ajoelha38 id="p2m6" a={a} {...PERFUME38} expr={k > 0.8 ? "olhos-fechados" : "triste"} vira={0.45} incl={14 * k} /></g>
    <Ov id="p2o6" a={a} k={1} x={300} y={1100} s={2} expr="triste" vira={0.55} olho={[22, 6]} incl={6 * k} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
</V>; };
// P7 — só chorava
const c7 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={480} />
  <g filter="url(#t2)">
    <g transform="translate(1210 1300) scale(4)"><Ajoelha38 id="p2m7" a={a} {...PERFUME38} expr="chora" vira={-0.15} incl={9} lagrima={0.2 + 0.8 * ((a * 1.3) % 1)} /></g>
    <Ov id="p2o7" a={a} k={1} x={450} y={1180} s={2.4} expr="chora" vira={0.55} olho={[22, -10]} incl={-5} maoE={[-40, -100]} maoD={[120, lerp(-130, -176, suave(a, C.p7, C.p7 + 0.6))]} objD={<Lenco2 />} />
  </g>
</V>;
// P8 — as lágrimas caindo nos pés de Jesus
const c8 = (a: number) => <V>
  <Tapete2 />
  <g filter="url(#t2)">
    <g transform="translate(1210 930) scale(1.35)"><Pes2 brilho={k01(a, M.caiam, C.p9)} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const t = C.p8 + 0.05 + i * 0.4, k = k01(a, t, t + 0.55), x = [1010, 1390, 1090, 1330, 1040][i], chao = 850; return a < t ? null : k < 1 ? <g key={i} transform={`translate(${x} ${lerp(130, chao, k * k)})`}><Gota38 s={2.6} /></g> : <g key={i} transform={`translate(${x} ${chao})`} fill="none" stroke="#5fa8c8" strokeWidth={8} strokeLinecap="round"><path d="M-44 -8 q6 -20 22 -24 M44 -8 q-6 -20 -22 -24 M0 -22 l0 -20" opacity={Math.max(0, 1 - (a - t - 0.55) * 1.6)} /><ellipse cy={10} rx={30} ry={8} fill="#9fd3e8" stroke="#3b2416" strokeWidth={3} /></g>; })}
    <Ov id="p2o8" a={a} k={1} x={430} y={1070} s={2.45} expr="triste" vira={0.6} olho={[24, lerp(-10, 14, (a * 2.5) % 1)]} incl={6} maoE={[-22, -116]} maoD={[22, -116]} />
  </g>
</V>;
// P9 — secando com o cabelo; o perfume derramado
const c9 = (a: number) => { const u = s_((a - C.p9) * 5.5) * 46, hx = 1180 + u, fx = 1320 + u * 1.3; return <V>
  <Tapete2 />
  <ellipse cx={1420} cy={900} rx={340} ry={220} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(1370 1000) scale(0.82)"><Pes2 brilho={1} /></g>
    <g strokeLinejoin="round" strokeLinecap="round"><path d={`M700 300 Q900 290 960 470 Q${1010 + u * 0.4} 680 ${1230 + u} 770 Q${1370 + u} 820 ${1400 + u} 940 Q${1372 + u} 925 ${1352 + u} 962 Q${1316 + u} 925 ${1282 + u} 968 Q${1246 + u} 925 ${1206 + u} 962 Q${1010 + u * 0.4} 900 860 760 Q760 640 700 300 Z`} fill="#5a3420" stroke="#3b2416" strokeWidth={14} /><path d={`M930 560 Q${1010 + u * 0.4} 760 ${1220 + u} 850 M900 640 Q${980 + u * 0.4} 800 ${1170 + u} 890 M950 500 Q${1050 + u * 0.4} 710 ${1290 + u} 820`} stroke="#8a5a3a" strokeWidth={7} fill="none" /></g>
    <g transform="translate(640 1180) scale(3.25)"><Ajoelha38 id="p2m9" a={a} {...PERFUME38} expr="olhos-fechados" vira={0.5} incl={15} maoE={[lerp(56, 76, 0.5 + u / 92), -196]} maoD={[(hx - 640) / 3.25, -192]} /></g>
    <circle cx={hx + 20} cy={842} r={40} fill={PELE.media} stroke="#3b2416" strokeWidth={7} />
    <Ov id="p2o9" a={a} k={1} x={1790} y={1100} s={1.65} expr="doce" vira={-0.55} olho={[-22, 10]} maoE={[-96, -140]} maoD={[40, -100]} objE={<g transform="rotate(-70)"><g transform="translate(0 62) scale(0.9)"><Frasco38 /></g></g>} />
    <path d={`M1628 852 Q1560 880 ${1545 + 4 * s_(a * 14)} 975`} stroke="#3b2416" strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M1628 852 Q1560 880 ${1545 + 4 * s_(a * 14)} 975`} stroke="#f6cf6a" strokeWidth={11} fill="none" strokeLinecap="round" />
    <ellipse cx={1540} cy={1008} rx={lerp(40, 150, k01(a, C.p9, C.p10))} ry={22} fill="#f6cf6a" stroke="#3b2416" strokeWidth={4} />
  </g>
  <Brilhos a={a} pts={[[1180, 720, 30], [1330, 650, 24], [1620, 720, 34], [1470, 780, 22], [1110, 990, 24], [1700, 620, 26]]} />
</V>; };
// P10 — Simão olha torto e começa a pensar
const c10 = (a: number) => <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s10" a={a} k={3} x={1150} y={1480} s={3.25} {...SIMAO38} expr="firme" vira={lerp(0.2, -0.6, suave(a, C.p10, C.p10 + 0.4))} incl={-4} maoE={[30, -168]} maoD={[-30, -184]} />
    {[[1430, 420, 24], [1525, 345, 38], [1660, 255, 62]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * salta(a, C.p10 + 0.45 + i * 0.2, 0.22, 2)} fill="#fffdf6" stroke="#3b2416" strokeWidth={8} />)}
    <Ov id="p2o10" a={a} k={1} x={470} y={1140} s={2.2} expr="firme" vira={0.6} olho={[24, -18]} incl={-7} maoE={[-52, -108]} maoD={[52, -108]} />
  </g>
</V>;
// P11 — SE ELE SOUBESSE… (a ovelha lê o pensamento)
const c11 = (a: number) => { const sus = a > M.quem - 0.05; return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s11" a={a} k={3} x={620} y={1450} s={2.75} {...SIMAO38} expr="firme" vira={-0.35} incl={-5} maoE={[-70, -130]} maoD={[34, -250]} />
    <g transform={`translate(1360 ${350 + 8 * s_(a * 2.2)})`}><Nuvem2P linhas={["SE ELE", "SOUBESSE…"]} tam={108} s={salta(a, C.p11, 0.35, 1.3)} /></g>
    {[[830, 560, 20], [890, 500, 30]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" stroke="#3b2416" strokeWidth={8} />)}
    <Ov id="p2o11" a={a} k={1} x={1430} y={1140} s={2.2} expr={sus ? "medo" : "doce"} pulo={sus ? 26 * Math.max(0, s_(k01(a, M.quem - 0.05, M.quem + 0.3) * Math.PI)) : 0} vira={-0.35} olho={[-10, -24]} incl={sus ? 8 : -5} maoE={sus ? [-76, -206] : [-50, -100]} maoD={sus ? [76, -206] : [50, -100]} />
  </g>
</V>; };
// P12 — só pensou
const c12 = (a: number) => <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s12" a={a} k={3} x={1490} y={1110} s={2.2} {...SIMAO38} expr="calmo" vira={lerp(-0.5, 0.5, suave(a, C.p12 + 0.3, C.p12 + 0.75))} maoE={[-40, -130]} maoD={[40, -130]} />
    <g transform="translate(1660 270)"><Nuvem2P linhas={["..."]} tam={300} s={0.34} /></g>
    <Ov id="p2o12" a={a} k={1} x={680} y={1340} s={3.2} expr={a > C.p12 + 0.5 ? "firme" : "surpresa"} vira={0.3} olho={[18, -4]} incl={-6 + 4 * suave(a, C.p12, C.p12 + 0.5)} maoE={[-84, -110]} maoD={[lerp(60, 112, suave(a, C.p12, C.p12 + 0.25)), lerp(-100, -140, suave(a, C.p12, C.p12 + 0.25))]} />
  </g>
</V>;
// P13 — E Jesus respondeu (batida principal)
const c13 = (a: number) => { const h = M.resp - 0.05, v = suave(a, C.p13 + 0.15, h + 0.1); return <V>
  <FundoRaios a={a} cx={960} cy={420} />
  <ellipse cx={960} cy={440} rx={520} ry={500} fill="#fff6cf" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p2j13" a={a} k={2} x={960} y={1500} s={3.6} {...JESUS2} expr={a > h ? "calmo" : "sorri"} vira={lerp(-0.15, 0.55, v)} incl={3 * v} maoE={[-80, -118]} maoD={[80, -118]} />
    <Ps id="p2s13" a={a} k={3} x={1670} y={1230} s={1.9} ss={amassa(a, [h], 0.09, 0.35)} {...SIMAO38} expr={a > h ? "espanto" : "calmo"} vira={-0.55} maoE={[-86, -190]} maoD={[60, -130]} />
    <Ov id="p2o13" a={a} k={1} x={320} y={1150} s={2} expr={a > h ? "surpresa" : "feliz"} vira={0.6} olho={[24, -18]} maoE={[-50, -100]} maoD={[108, -176]} />
  </g>
  {a < h && <g transform="translate(1680 340)"><Nuvem2P linhas={["..."]} tam={300} s={0.34} /></g>}
  <Impacto a={a} de={h} x={1680} y={340} r={90} n={9} />
</V>; };
// P14 — "Simão, tá vendo essa mulher?"
const c14 = (a: number) => { const k = suave(a, C.p14 + 0.1, C.p14 + 0.6); return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s14" a={a} k={3} x={1650} y={1140} s={2.35} {...SIMAO38} expr="espanto" vira={-0.6} maoE={[-40, -176]} maoD={[60, -130]} />
    <g transform="translate(1100 1075) scale(2.55)"><JesusSenta38 id="p2j14" a={a} expr={boca(a, "J1") > 0 ? "fala" : "calmo"} boca={boca(a, "J1")} vira={0.45} maoE={[lerp(-60, -128, k), lerp(-130, -196, k)]} maoD={[52, -132]} /></g>
    <g transform="translate(470 1120) scale(2.5)"><Ajoelha38 id="p2m14" a={a} {...PERFUME38} expr="triste" vira={0.45} incl={6} /></g>
    <Ov id="p2o14" a={a} k={1} x={1430} y={1140} s={1.55} expr="firme" vira={-0.6} olho={[-24, -6]} maoE={[-122, -150]} maoD={[50, -100]} />
  </g>
</V>; };
// P15 — nem água pro pé: a bacia vazia
const c15 = (a: number) => { const g = k01(a, M.agua - 0.1, M.agua + 0.6); return <V>
  <CasaSimao38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p2s15" a={a} k={3} x={1480} y={1420} s={3} {...SIMAO38} expr={a > M.agua ? "triste" : "calmo"} vira={-0.35} incl={8 * suave(a, M.agua, M.agua + 0.4)} maoE={[-20, -170]} maoD={[20, -170]} />
    <g transform="translate(940 1010) scale(1.3)"><Bacia2 /></g>
    <Ov id="p2o15" a={a} k={1} x={400} y={1110} s={2.25} expr={g > 0.5 ? "triste" : "surpresa"} vira={0.55} olho={[22, 8]} maoE={[40, -120]} maoD={[118, -172]} objD={<Jarro2 rot={lerp(70, 140, suave(a, C.p15 + 0.2, M.agua)) + 6 * s_(a * 20) * g} />} />
    {a > M.agua && <g transform={`translate(${830} ${lerp(690, 780, g)})`} opacity={1 - g}><circle r={14} fill="#e8cf9c" stroke="#3b2416" strokeWidth={3} /><circle cx={26} cy={14} r={9} fill="#e8cf9c" stroke="#3b2416" strokeWidth={3} /></g>}
  </g>
</V>; };
// P16 — antes e depois: a bacia seca x os pés lavados
const c16 = (a: number) => { const e = salta(a, M.lagJ - 0.45, 0.35, 1.3); return <V>
  <FundoRaios a={a} cx={1390} cy={500} />
  <g transform="translate(450 500) rotate(-3) scale(0.9)"><Cartao2 titulo="SIMÃO" cor="#d8d2c4"><g transform="translate(0 190) scale(1.05)"><Bacia2 /></g></Cartao2></g>
  <g transform={`translate(1470 500) rotate(2.5) scale(${0.9 + 0.1 * e})`}><Cartao2 titulo="ELA" cor="#cfe8ee"><clipPath id="p2c16"><rect x={-328} y={-230} width={656} height={550} /></clipPath><g clipPath="url(#p2c16)"><g transform="translate(0 284) scale(0.92)"><Pes2 brilho={1} /></g>{[0, 1, 2].map((i) => { const k = (a * 1.4 + i / 3) % 1; return <g key={i} transform={`translate(${[-110, 130, 20][i]} ${lerp(-220, 220, k)})`}><Gota38 s={2.4} /></g>; })}</g></Cartao2></g>
  <g filter="url(#t2)"><Ov id="p2o16" a={a} k={1} x={960} y={1150} s={1.9} expr={e > 0 ? "doce" : "triste"} vira={e > 0 ? 0.55 : -0.55} olho={[e > 0 ? 24 : -24, -12]} maoE={[-60, -100]} maoD={e > 0 ? [112, -178] : [60, -100]} /></g>
  <Brilhos a={a} pts={[[1130, 420, 30], [1680, 390, 26], [1610, 640, 34], [1180, 690, 22]]} />
</V>; };
// P17 — e, pra ela, ele falou
const c17 = (a: number) => { const k = suave(a, C.p17, C.p17 + 0.9); return <V>
  <CasaSimao38 a={a} />
  <ellipse cx={1100} cy={520} rx={560} ry={480} fill="#fff6cf" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1290 1260) rotate(${-9 * k}) scale(3.05)`}><JesusSenta38 id="p2j17" a={a} expr="sorri" vira={-0.55} incl={-7 * k} maoE={[-86, -160]} maoD={[30, -130]} /></g>
    <g transform="translate(560 1210) scale(3)"><Ajoelha38 id="p2m17" a={a} {...PERFUME38} expr="chora" vira={0.55} incl={lerp(14, -6, k)} lagrima={0.6} /></g>
    <Ov id="p2o17" a={a} k={1} x={180} y={1110} s={1.7} expr="doce" vira={0.6} olho={[24, -10]} maoE={[-40, -110]} maoD={[40, -110]} />
  </g>
</V>; };
// P18 — os seus pecados
const c18 = (a: number) => <V>
  <FundoRaios a={a} cx={1160} cy={460} />
  <ellipse cx={1160} cy={460} rx={560} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p2j18" a={a} k={2} x={1180} y={1500} s={3.55} {...JESUS2} expr={boca(a, "J2") > 0 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.35} incl={-6} maoE={[-112, -214]} maoD={[62, -134]} />
    <Ov id="p2o18" a={a} k={1} x={420} y={1120} s={2.3} expr="reza" vira={0.45} incl={5 * s_(a * 2)} maoE={[-16, -130]} maoD={[16, -130]} />
  </g>
</V>;
// P19 — tão perdoados; vai em paz (ela levanta sorrindo)
const c19 = (a: number) => { const t = M.vai - 0.12, k = suave(a, t, t + 0.45), em = a >= t + 0.1; return <V>
  <CasaSimao38 a={a} />
  <ellipse cx={720} cy={440} rx={440} ry={520} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform="translate(1520 1110) scale(2.45)"><JesusSenta38 id="p2j19" a={a} expr={boca(a, "J2") > 0 ? "fala" : "sorri"} boca={boca(a, "J2")} vira={-0.5} maoE={[-108, -186]} maoD={[50, -132]} /></g>
    {!em ? <g transform={`translate(720 ${1220 - 90 * k}) scale(2.8)`}><Ajoelha38 id="p2m19" a={a} {...PERFUME38} expr="chora" vira={0.45} lagrima={0.7} /></g>
      : <Ps id="p2m19b" a={a} k={2} x={720} y={lerp(1330, 1220, k)} s={2.8} ss={amassa(a, [t + 0.45], 0.05, 0.3)} {...PERFUME38} expr="sorri" vira={0.35} maoE={[-30, -184]} maoD={[30, -184]} />}
    <Ov id="p2o19" a={a} k={1} x={240} y={1120} s={1.85} expr={em ? "ri" : "doce"} vira={0.5} olho={[22, -16]} pulo={em ? 30 * abs(s_((a - t) * 8)) : 0} maoE={em ? [-110, -200] : [-40, -110]} maoD={em ? [110, -200] : [40, -110]} />
  </g>
  <Balao x={1290} y={160} w={560} h={170} tam={88} txt={["VAI EM *PAZ*"]} ponta={[1450, 300]} s={salta(a, M.vai - 0.08, 0.3, 1.5)} />
</V>; };
// P20 — hoje: a Bia ainda com a etiqueta velha
const etiqErro = (x: number, y: number, s: number, rot: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><Etiqueta38 txt="ERRO" rot={rot} cor="#a8503f" /></g>;
const c20 = (a: number) => <V>
  <Sala33 cor={["#e9dfee", "#dccfe4"]} />
  <g filter="url(#t2)">
    <Bia id="p2b20" a={a} k={2} x={1000} y={1400} s={3} expr="triste" vira={lerp(0.1, -0.35, suave(a, C.p20 + 0.6, C.p20 + 1))} incl={lerp(9, 4, suave(a, C.p20 + 0.6, C.p20 + 1))} maoE={[-70, -130]} maoD={[70, -130]} />
    <Ov id="p2o20" a={a} k={1} x={480} y={1120} s={2.1} expr="triste" vira={0.55} olho={[24, -14]} incl={5} maoE={[-40, -100]} maoD={[120, lerp(-110, -150, suave(a, C.p20 + 0.4, C.p20 + 0.9))]} />
  </g>
  {etiqErro(1000, 850, 1.4, -6 + 2 * s_(a * 3))}
</V>;
// P21 — gente que te chama pelo seu erro
const c21 = (a: number) => { const k = salta(a, C.p21 + 0.05, 0.3, 1.3); return <V>
  <Sala33 cor={["#e9dfee", "#dccfe4"]} janela={null} />
  <g filter="url(#t2)">
    <Bia id="p2b21" a={a} k={2} x={960} y={1540} s={3.7} expr="chora" vira={0.15 * s_(a * 4)} incl={5} maoE={[-70, -100]} maoD={[70, -100]} />
    <g transform={`translate(${lerp(-200, 560, k) + 16 * s_(a * 8)} 490) rotate(8) scale(-1.1 1.1)`}><Dedo38 /></g>
    <g transform={`translate(${lerp(2100, 1360, k) - 16 * s_(a * 8)} 560) rotate(-8) scale(1.1)`}><Dedo38 manga="#c98468" pele={PELE.escura} /></g>
    <Ov id="p2o21" a={a} k={1} x={360} y={1170} s={2} expr="firme" vira={0.45} olho={[18, -18]} maoE={[-118, -184]} maoD={[118, -184]} />
  </g>
  {etiqErro(960, 920, 1.7 * (1 + 0.15 * Math.max(0, 1 - abs(a - M.erro) * 5)), -5)}
</V>; };
// P22/P23 — duas lentes (antes e depois de propósito)
const lente = (quem: "simao" | "jesus") => (a: number) => { const jes = quem === "jesus", c = jes ? C.p23 : C.p22, t = jes ? M.choro : M.passado, e = salta(a, c + 0.05, 0.3, 1.2); return <V>
  <Sala33 cor={jes ? ["#fbe6b8", "#f3d596"] : ["#dcdad6", "#ccc9c4"]} janela={null} />
  {jes && <ellipse cx={600} cy={500} rx={460} ry={500} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />}
  <g filter="url(#t2)">
    {jes ? <Ps id="p2j23" a={a} k={2} x={560} y={1400} s={2.65} {...JESUS2} expr="calmo" vira={0.5} incl={4} maoE={[-66, -128]} maoD={[112, -180]} />
      : <Ps id="p2s22" a={a} k={3} x={560} y={1400} s={2.65} {...SIMAO38} expr="firme" vira={0.5} incl={-5} maoE={[-66, -128]} maoD={[112, -180]} />}
    <Bia id={`p2bl${quem}`} a={a} k={2} x={1720} y={1270} s={2.35} expr={jes ? "chora" : "triste"} vira={-0.45} incl={-5} maoE={[-30, -130]} maoD={[30, -130]} />
    <Ov id={`p2ol${quem}`} a={a} k={1} x={1190} y={1240} s={1.5} expr={jes ? "doce" : "firme"} vira={jes ? -0.6 : 0.5} olho={jes ? [-22, -16] : [20, -18]} incl={jes ? 0 : 5 * s_(a * 9)} maoE={[-50, -100]} maoD={[50, -100]} />
    <g transform={`translate(1110 ${500 + 6 * s_(a * 2.4)}) scale(${-1.65 * (0.8 + 0.2 * e)} ${1.65 * (0.8 + 0.2 * e)})`}>
      <Lupa26><g transform="scale(-1 1)"><clipPath id={`p2lp${quem}`}><circle r={130} /></clipPath><g clipPath={`url(#p2lp${quem})`}>
        <rect x={-140} y={-140} width={280} height={280} fill={jes ? "#fff1c4" : "#bdb8ae"} />
        <Bia id={`p2in${quem}`} a={a} k={2} x={0} y={jes ? 446 : 400} s={jes ? 1.5 : 1.3} expr={jes ? "chora" : "triste"} lagrima={jes ? 0.3 + 0.7 * ((a * 1.2) % 1) : 0} maoE={[-66, -128]} maoD={[66, -128]} />
        {!jes && <g><rect x={-140} y={-140} width={280} height={280} fill="#6b665e" opacity={0.35} /><g transform="translate(0 4) scale(0.62)"><Etiqueta38 txt="ERRO" rot={-10} /></g></g>}
      </g></g></Lupa26>
    </g>
  </g>
  <Placa x={1530} y={170} w={jes ? 560 : 640} rot={2} linhas={[[jes ? "*O CHORO*" : "*O PASSADO*", 108]]} s={salta(a, t - 0.08, 0.3, 1.5)} />
</V>; };
// P24 — e ele vê o seu
const c24 = (a: number) => { const k = k01(a, C.p24 + 0.08, C.p24 + 0.6); return <V>
  <Sala33 />
  <ellipse cx={1220} cy={520} rx={620} ry={540} fill="#fff6cf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p2j24" a={a} k={2} x={1280} y={1500} s={3.2} {...JESUS2} expr="sorri" vira={-0.45} incl={-6} maoE={[-118, -218]} maoD={[60, -136]} />
    <Bia id="p2b24" a={a} k={2} x={580} y={1420} s={3} expr={a > M.oseu ? "sorri" : "chora"} vira={0.45} incl={6} lagrima={a > M.oseu ? 0 : 0.5} maoE={[-60, -128]} maoD={[50, -150]} />
    <Ov id="p2o24" a={a} k={1} x={200} y={1130} s={1.6} expr="doce" vira={0.6} olho={[24, -14]} maoE={[-40, -110]} maoD={[40, -110]} />
  </g>
  <g transform={`translate(${lerp(668, 862, k)} ${lerp(540, 770, k * k)})`}><Gota38 s={2.2} /></g>
  <Brilhos a={a} pts={k >= 1 ? [[810, 730, 30], [920, 750, 24], [870, 690, 22]] : []} />
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1180, 500), cena: c3 },
  { de: C.p4, cam: push(1.03, 1.0), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 1000, 640), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1200, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1150, 800), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 1100, 700), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1150, 500), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.04), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 800, 600), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.07, 960, 540, 960, 430), tremor: (a) => tremor(a, [M.resp - 0.05], 12, 0.35), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.04), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 940, 700), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.03), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 1180, 460), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.03), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: lente("simao") },
  { de: C.p23, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: lente("jesus") },
  { de: C.p24, cam: push(1.0, 1.06, 960, 540, 900, 600), cena: c24 },
];
export const APOIO_2: Ap[] = [
  { t: w("I1b", "respeitado.") - 0.1, txt: "HOMEM *RESPEITADO*", ate: C.p4 - 0.06 },
  { t: M.so, txt: "SÓ *PENSOU*", ate: C.p13 - 0.04 },
  { t: C.p18 + 0.1, txt: "SEUS *PECADOS*", ate: C.p19 - 0.04 },
  { t: M.seu + 0.1, txt: "ELE VÊ O *SEU*", ate: INI.cta - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: INI.i1 + 0.15, sfx: "whoosh", forca: 0.4 }, { t: M.sem - 0.08, sfx: "carimbo", forca: 0.45 }, { t: C.p2, sfx: "pop", forca: 0.3 }, { t: C.p3, sfx: "whoosh", forca: 0.3 },
  { t: M.mulher - 0.1, sfx: "whoosh", forca: 0.4 }, { t: M.pecadora - 0.06, sfx: "carimbo", forca: 0.55 }, { t: C.p7, sfx: "gota", forca: 0.35 },
  { t: C.p8 + 0.6, sfx: "gota", forca: 0.5 }, { t: C.p8 + 1.4, sfx: "gota", forca: 0.4 }, { t: C.p9 + 0.1, sfx: "coral_brilho", forca: 0.3 },
  { t: C.p10 + 0.45, sfx: "pop", forca: 0.25 }, { t: C.p11, sfx: "pop", forca: 0.45 }, { t: M.quem - 0.05, sfx: "boing", forca: 0.4 }, { t: C.p12, sfx: "pop", forca: 0.3 },
  { t: M.resp - 0.05, sfx: "baque", forca: 0.5 }, { t: C.p14 + 0.1, sfx: "whoosh", forca: 0.3 }, { t: C.p15 + 0.1, sfx: "pop", forca: 0.3 }, { t: M.agua, sfx: "poeira", forca: 0.35 },
  { t: M.lagJ - 0.45, sfx: "ding", forca: 0.4 }, { t: C.p18, sfx: "luz", forca: 0.4 }, { t: M.vai - 0.1, sfx: "sinos_alegria", forca: 0.35 },
  { t: C.p20, sfx: "pagina", forca: 0.4 }, { t: C.p21 + 0.05, sfx: "whoosh", forca: 0.45 }, { t: C.p22 + 0.05, sfx: "pop", forca: 0.35 }, { t: C.p23 + 0.05, sfx: "luz", forca: 0.4 }, { t: C.p24 + 0.6, sfx: "gota", forca: 0.45 },
];
