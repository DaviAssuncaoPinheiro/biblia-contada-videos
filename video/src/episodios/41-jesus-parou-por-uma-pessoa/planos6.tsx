// Ep. 41 — PARTE 6 (I4–I4h): Tomé, o que duvidou. A sala trancada, o "põe o dedo aqui" e o "meu Senhor".
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { Porta6 } from "../39-ninguem-escolheria/elenco6";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Ajoelha38, ANDRE34, Balao, Bia, Dedo38, FundoRaios, HOMENS38, Interroga37, JESUS2, Lupa26, MaoMarca41, PEDRO34, Placa, Sala33, Sofa29, TOME41, Trancada41 } from "./kit41";
import { Biblia6, Bolha6, Cadeira6, Calendario6, Cesto6, Contorno6, Costas6, Dedos6, J6, JanelaMorro6, Mesa6, Parede6, Pendurada6, Pensa6, PortaBate6, Veu6 } from "./elenco6";
import { FONTE } from "../../estilo/tintaPapel";

const s_ = Math.sin, abs = Math.abs;
const P = {
  a: w("I4", "A"), duv: w("I4", "duvidou."),
  morreu: w("I4b", "Jesus"), dom: w("I4b", "domingo,"), apar: w("I4b", "apareceu"), so: w("I4b", "Só"), um: w("I4b", "um:"), tome: w("I4b", "Tomé."),
  contaram: w("I4c", "Contaram"), falou: w("I4c", "falou:"), acred: w("I4c", "só"), coloc: w("I4c", "colocar"), dedo: w("I4c", "o"), marca: w("I4c", "marca"),
  voce: w("I4d", "Você"), duvida: w("I4d", "dúvida?"), que: w("I4d", "Que", 2), costas: w("I4d", "costas,"), vai: w("I4d", "vai"), embora: w("I4d", "embora?"),
  passou: w("I4e", "Passou"), porta: w("I4e", "A"), ej: w("I4e", "E"), voltou: w("I4e", "voltou."),
  paz0: w("I4f", "Ele"), paz: w("I4f", "paz"), foi: w("I4f", "E"), noT: w("I4f", "Tomé."),
  poe: w("J4", "Põe"), olha: w("J4", "Olha"), maos: w("J4", "mãos."),
  espera: w("I4g", "Espera."), quem: w("I4g", "Quem"), jf: w("I4g", "Jesus"), tom: w("I4g", "Tomé"), falado: w("I4g", "falado,"), antes: w("I4g", "antes."), eleouv: w("I4g", "Ele", 2), ouviu: w("I4g", "ouviu."),
  so2: w("I4h", "só"), falar: w("I4h", "falar:"), meu: w("I4h", "meu"), senhor: w("I4h", "Senhor,"), meu2: w("I4h", "meu", 2), deus: w("I4h", "Deus."),
};
const c = (t: number) => D(t - 0.08);
const C = {
  p2: c(P.morreu), p3: c(P.apar), p4: c(P.so), p5: c(P.contaram), p6: c(P.acred), p7: D(P.dedo - 0.1), p8: c(P.voce), p9: c(P.que),
  p10: c(P.passou), p11: c(P.porta), p12: c(P.ej), p13: c(P.paz0), p14: c(P.foi), p15: c(P.poe), p16: c(P.espera), p17: c(P.jf),
  p18: c(P.falado), p19: c(P.eleouv), p20: c(P.so2), p21: c(P.meu), fim: D(T.F1 - 0.12),
};
type PsP = React.ComponentProps<typeof Ps>;
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.75 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff4bd" opacity={o} filter="url(#bri2)" />;
/** braços cruzados (a pose do gancho) */
const CRUZA = { maoE: [40, -196] as [number, number], maoD: [-36, -176] as [number, number] };
const OCRUZA = { maoE: [36, -108] as [number, number], maoD: [-36, -90] as [number, number] };
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; rot?: number; cor?: string }> = ({ x, y, t, tam = 70, rot = -2, cor = "#3b2416" }) => { const wd = t.length * tam * 0.5 + tam; return <g transform={`translate(${x} ${y}) rotate(${rot})`}><path d={`M${-wd / 2} ${-tam * 0.68} L${wd / 2} ${-tam * 0.72} L${wd / 2 + 4} ${tam * 0.62} L${-wd / 2 - 4} ${tam * 0.68} Z`} fill="#fffaf0" {...J6} strokeWidth={6} /><text y={tam * 0.34} fontSize={tam} fill={cor} textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{t}</text></g>; };

// P1 — a mesma pose do gancho, agora de lado; a ovelha imita
const c1 = (a: number) => { const vira = suave(a, P.duv - 0.3, P.duv), nar = 1.5 * s_(a * 2.6); return <V>
  <Trancada41 px={330} /><Luz x={1250} y={620} rx={620} ry={560} />
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t1" a={a} x={1330} y={1640} s={3.65} expr="firme" vira={-0.6} incl={-6 + nar} olho={[lerp(-18, 4, vira), lerp(2, -12, vira)]} {...CRUZA} />
    <Ov id="p6o1" a={a} k={1} x={560} y={1200} s={2.35} expr="firme" vira={lerp(0.5, -0.55, vira)} olho={[lerp(22, -20, vira), -10]} incl={lerp(5, -8, vira) + nar} {...OCRUZA} />
  </g>
  <Placa x={1420} y={190} w={640} rot={3} linhas={[["*DUVIDOU*", 130]]} s={salta(a, P.duv - 0.06, 0.24)} />
</V>; };
// P2 — Jesus morreu; no domingo o sol nasce
const c2 = (a: number) => { const sol = suave(a, P.dom - 0.4, P.dom + 0.5), ok = a >= P.dom; return <V>
  <Parede6 cor={ok ? "#f6e2b4" : "#dcd3c2"} />
  <g transform={`translate(1130 440) scale(1.18)`}><JanelaMorro6 sol={sol} /></g>
  <Luz x={1130} y={560} rx={820} ry={600} o={0.7 * sol} />
  <g filter="url(#t2)">
    {[[PEDRO34, 260, 1330, 2.4], [ANDRE34, 620, 1250, 2.15], [HOMENS38[1], 1720, 1310, 2.35]].map(([p, x, y, s], i) => <Ps key={i} {...(p as typeof PEDRO34)} id={`p6a2${i}`} a={a + i} k={3} x={x as number} y={y as number} s={s as number} expr={ok ? "espanto" : "triste"} vira={i < 2 ? 0.45 : -0.45} incl={ok ? 0 : (i < 2 ? 9 : -9) + s_(a * 2 + i)} olho={ok ? [i < 2 ? 18 : -18, -12] : [0, 14]} maoE={[-30, -130]} maoD={[30, -130]} />)}
    <Ov id="p6o2" a={a} k={1} x={1190} y={1250} s={1.9} expr={ok ? "surpresa" : "chora"} vira={ok ? -0.25 : -0.1} olho={ok ? [-14, -22] : [0, 12]} incl={ok ? 0 : -7} maoE={[-46, -100]} maoD={ok ? [112, -190] : [30, -158]} objD={<path d="M-22 -14 L16 -22 L26 20 L-6 30 L-24 14 Z" fill="#cfe6ee" {...J6} />} />
  </g>
  {ok && <g transform={`translate(1500 170) scale(${salta(a, P.dom, 0.28)})`}><Txt x={0} y={0} t="DOMINGO" tam={100} rot={3} cor="#c8392b" /></g>}
</V>; };
// P3 — apareceu vivo pros amigos
const c3 = (a: number) => { const e = salta(a, C.p3, 0.4, 1.3), q = suave(a, C.p3, C.p3 + 0.5); return <V>
  <FundoRaios a={a} cx={960} cy={560} /><Luz x={960} y={600} rx={560 + 200 * q} ry={620} o={0.9} />
  <g filter="url(#t2)">
    {[[PEDRO34, 230, 1], [HOMENS38[1], 1500, -1], [ANDRE34, 1790, -1]].map(([p, x, l], i) => <Ps key={i} {...(p as typeof PEDRO34)} id={`p6a3${i}`} a={a + i} k={3} x={x as number} y={1260 - 26 * abs(s_(a * 7 + i * 2)) * q} s={2.15} expr={i === 1 ? "espanto" : "sorri"} vira={(l as number) * 0.5} maoE={[-100, lerp(-130, -262, q)]} maoD={[100, lerp(-130, -262, q)]} />)}
    <Ps {...JESUS2} id="p6j3" a={a} x={950} y={1500} s={3 * (0.7 + 0.3 * e)} expr="sorri" maoE={[lerp(-60, -124, q), lerp(-120, -188, q)]} maoD={[lerp(60, 124, q), lerp(-120, -188, q)]} />
    <Ov id="p6o3" a={a} k={1} x={520} y={1320} s={1.9} pulo={40 * abs(s_(a * 7.5))} expr="ri" vira={0.45} olho={[20, -20]} maoE={[-104, -200]} maoD={[104, -200]} />
  </g>
</V>; };
// P4 — só faltava um: a cadeira vazia
const c4 = (a: number) => { const X = [200, 510, 820, 1130]; return <V>
  <Parede6 /><Luz x={1500} y={600} rx={420} ry={460} o={0.85 * suave(a, P.um - 0.2, P.um + 0.2)} />
  <g filter="url(#t2)">
    <g transform="translate(1500 905)"><Cadeira6 /></g>
    {[PEDRO34, ANDRE34, HOMENS38[1], HOMENS38[2]].map((p, i) => <Ps key={i} {...p} id={`p6a4${i}`} a={a + i} k={3} x={X[i]} y={1190 - 6 * abs(s_(a * 4 + i))} s={1.95} larg={1} expr={a > P.um ? "calmo" : "sorri"} vira={a > P.um ? 0.55 : 0.1} olho={a > P.um ? [20, 0] : [4, 0]} maoE={[-40, -150]} maoD={[40, -150]} />)}
    <g transform="translate(0 900)"><Mesa6 /></g>
    <Ov id="p6o4" a={a} k={1} x={1775} y={1250} s={1.75} expr={a > P.um ? "surpresa" : "fala"} vira={-0.55} olho={[-22, -12]} incl={-5} maoE={[-122, -186 - 14 * abs(s_(a * 6))]} maoD={[46, -100]} />
  </g>
  {X.map((x, i) => { const k = salta(a, C.p4 + 0.1 + i * 0.22, 0.22); return <g key={i} transform={`translate(${x} 430) scale(${k || 0.001})`}><circle r={54} fill="#fffaf0" {...J6} strokeWidth={6} /><text y={28} fontSize={80} fill="#3b2416" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{i + 1}</text></g>; })}
  <g transform={`translate(1500 ${400}) scale(${salta(a, P.um - 0.05, 0.25) || 0.001})`}><circle r={62} fill="#c8392b" {...J6} strokeWidth={6} /><text y={34} fontSize={96} fill="#fffaf0" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>?</text></g>
  <g transform={`translate(1500 640) scale(${salta(a, P.tome - 0.1, 0.25) || 0.001})`}><Pendurada6 txt="TOMÉ" a={a} /></g>
</V>; };
// P5 — Tomé chega com o pão e todo mundo fala ao mesmo tempo
const c5 = (a: number) => { const k = suave(a, C.p5, P.contaram + 0.6), y = lerp(1290, 1370, k) - (k < 1 ? 18 * abs(s_(a * 10)) : 0), s = lerp(2.25, 2.6, k), falou = a >= P.falou - 0.15; return <V>
  <Parede6 /><g transform="translate(960 860) scale(1.05)"><Porta6 fecha={1} /></g>
  <g filter="url(#t2)">
    {[[PEDRO34, 370, 1, 1340], [ANDRE34, 1530, -1, 1340], [HOMENS38[1], 110, 1, 1220], [HOMENS38[2], 1810, -1, 1220]].map(([p, x, l, yy], i) => <Ps key={i} {...(p as typeof PEDRO34)} id={`p6a5${i}`} a={a + i} k={3} x={x as number} y={(yy as number) - 14 * abs(s_(a * 9 + i * 1.7))} s={2.15} expr={i % 2 ? "sorri" : "fala"} boca={0.4 + 0.6 * abs(s_(a * 13 + i))} vira={(l as number) * 0.55} incl={(l as number) * 6} maoE={i > 1 ? [-54, -150] : l === 1 ? [-50, -130] : [-122, -200 + 22 * s_(a * 9 + i)]} maoD={i > 1 ? [54, -150 + 10 * s_(a * 9 + i)] : l === 1 ? [122, -200 + 22 * s_(a * 9 + i)] : [50, -130]} />)}
    <Ps {...TOME41} id="p6t5" a={a} x={960} y={y} s={s} expr={falou ? "firme" : "espanto"} vira={falou ? 0 : 0.5 * s_(a * 5)} maoE={[-52, -154]} maoD={[52, -154]} />
    <g transform={`translate(960 ${y}) scale(${s})`}><g transform="translate(0 -174) scale(0.6)"><Cesto6 /></g><Dedos6 pts={[[-52, -148], [52, -148]]} /></g>
    <Ov id="p6o5" a={a} k={1} x={660} y={1290} s={1.5} expr="ri" pulo={20 * abs(s_(a * 8))} vira={0.4} olho={[18, -20]} maoE={[-100, -180]} maoD={[106, -190]} />
  </g>
  {([["sol", 470, 420, -1], ["coracao", 1420, 340, -1], ["exclama", 1755, 262, 1]] as const).map(([t, x, yy, l], i) => <g key={t} transform={`translate(${x} ${yy + 10 * s_(a * 6 + i * 2)})`}><Bolha6 tipo={t} lado={l} s={salta(a, P.contaram + 0.05 + i * 0.28, 0.25) * 0.95} /></g>)}
</V>; };
// P6 — só acredito se eu colocar
const c6 = (a: number) => { const q = salta(a, P.acred - 0.05, 0.3, 1.4); return <V>
  <Trancada41 px={1780} /><Luz x={900} y={640} rx={620} ry={560} o={0.6} />
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t6" a={a} x={1020} y={1720} s={3.55} expr="fala" boca={0.3 + 0.6 * abs(s_(a * 11))} vira={-0.2} incl={4 * s_(a * 5)} maoE={[-30, -130]} maoD={[lerp(60, 100, q), lerp(-160, -258, q) + 6 * s_(a * 12)]} dedoD />
    <Ov id="p6o6" a={a} k={1} x={370} y={1310} s={2.15} expr="firme" vira={0.45} olho={[18, -12]} incl={-5 + 4 * s_(a * 5)} maoE={[-40, -90]} maoD={[108, -196]} />
  </g>
  <Balao x={1520} y={260} w={620} h={240} txt={["SÓ SE EU", "*TOCAR*"]} tam={94} ponta={[1210, 610]} s={salta(a, P.acred + 0.1, 0.28)} rot={2} />
</V>; };
// P7 — o dedo na marca: o que ele imagina
const c7 = (a: number) => { const k = suave(a, C.p7, P.marca + 0.3); return <V>
  <FundoRaios a={a} cx={720} cy={480} />
  <g filter="url(#t2)">
    <g transform="translate(720 500)"><Pensa6 id="p7" s={1.5} lado={-1}><rect x={-320} y={-260} width={640} height={520} fill="#fdf0c8" /><g transform="translate(-20 20) scale(0.72)"><MaoMarca41 /></g></Pensa6></g>
    <g transform={`translate(${lerp(1220, 790, k)} ${lerp(700, 566, k) + 5 * s_(a * 9)}) rotate(6)`}><Dedo38 manga="#e0a63f" s={1.35} /></g>
    <Ov id="p6o7" a={a} k={1} x={290} y={1180} s={1.8} expr={k > 0.7 ? "medo" : "surpresa"} vira={0.55} olho={[22, -20]} incl={lerp(0, 9, k)} maoE={[-70, -90]} maoD={[96, -110]} />
  </g>
</V>; };
// P8 — a sua dúvida (Bia no sofá, a interrogação pesada)
const c8 = (a: number) => { const g = salta(a, C.p8 + 0.1, 0.35, 1.6), pe = 7 * s_(a * 9), qx = 790, qy = 590 + pe; return <V>
  <Sala33 janela={1720} /><Luz x={1270} y={620} rx={560} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <g transform="translate(1290 1290) scale(2.3)"><Sofa29 parte="tras" /><Bia id="p6b8" a={a} x={0} y={-40} s={1} expr="triste" vira={-0.4} olho={[-14, a > P.duvida ? -16 : 12]} incl={-4} maoE={[-52, -112]} maoD={[52, -112]} /><Sofa29 parte="frente" pernas="#6fab8a" /><g transform="translate(0 -150)"><Biblia6 /></g><Dedos6 pts={[[-62, -146], [62, -146]]} /></g>
    <g transform={`translate(${qx} ${qy}) rotate(${34 + 3 * s_(a * 4)}) scale(${g || 0.001})`}><Interroga37 s={1.8} /></g>
    <Ov id="p6o8" a={a} k={1} x={340} y={1220} s={2.3} ss={[1, 1 - 0.03 * abs(s_(a * 9))]} expr="medo" vira={0.35} olho={[14, -18]} incl={-9} maoE={[-70, -80]} maoD={[147, -201 + pe / 3]} />
  </g>
</V>; };
// P9 — ele vai embora? Não: as costas se viram
const c9 = (a: number) => { const sai = suave(a, C.p9, P.vai), gira = k01(a, P.vai + 0.05, P.vai + 0.45), volta = suave(a, P.vai + 0.3, C.p10), frente = gira >= 0.5, sx = Math.max(0.08, abs(Math.cos(Math.PI * gira)));
  const x = lerp(lerp(1060, 1180, sai), 1050, volta), y = lerp(lerp(1440, 1180, sai), 1480, volta), s = lerp(lerp(2.7, 1.9, sai), 3, volta); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} /><Luz x={x} y={y - 260 * s} rx={420} ry={460} o={0.5 + 0.4 * gira} />
  <g filter="url(#t2)">
    <g transform={`translate(${x} ${y - (volta <= 0 ? 12 * abs(s_(a * 8)) : 0)}) scale(${s * sx} ${s})`}>{!frente && <Costas6 />}</g>
    {frente && <Ps {...JESUS2} id="p6j9" a={a} x={x} y={y} s={s} ss={[sx, 1]} expr="sorri" vira={-0.45} incl={-5} maoE={[-118, -176]} maoD={[46, -112]} />}
    <Bia id="p6b9" a={a} x={420} y={1570} s={3.25} expr={frente ? "sorri" : "triste"} vira={0.5} olho={[20, -4]} maoE={[-34, -170]} maoD={[34, -170]} />
    <Ov id="p6o9" a={a} k={1} x={1660} y={1300} s={2} expr={frente ? "ri" : "triste"} pulo={frente ? 30 * abs(s_(a * 9)) : 0} vira={-0.5} olho={[-20, -12]} maoE={frente ? [-106, -196] : [-118, -150]} maoD={frente ? [106, -196] : [40, -100]} />
  </g>
  {a < P.vai + 0.1 && <g transform="translate(1600 300)"><Pensa6 id="p9" s={salta(a, C.p9 + 0.05, 0.3) * 0.9} lado={-1}><g transform="scale(1.15)"><PortaBate6 k={suave(a, P.costas - 0.35, P.costas - 0.12)} /></g></Pensa6></g>}
</V>; };
// P10 — passou uma semana
const c10 = (a: number) => { const t = k01(a, C.p10, C.p11 - 0.3), dia = Math.min(7, 1 + Math.floor(t * 7)), f = (t * 7) % 1, acorda = t >= 0.92, sol = t >= 1 ? 0.5 : f; return <V>
  <Parede6 cor="#f4e2bd" />
  <g transform="translate(700 500)"><rect x={-240} y={-210} width={480} height={400} rx={24} fill={sol < 0.12 || sol > 0.88 ? "#f6c99a" : "#c4e4ec"} {...J6} strokeWidth={10} /><clipPath id="p10j"><rect x={-236} y={-206} width={472} height={392} rx={20} /></clipPath><g clipPath="url(#p10j)"><circle cx={lerp(-230, 230, sol)} cy={130 - 270 * s_(Math.PI * sol)} r={56} fill="#f6d365" {...J6} /><path d="M-240 130 Q-80 70 40 130 T240 110 L240 200 L-240 200 Z" fill="#b9d59a" {...J6} /></g><path d="M0 -210 L0 190" {...J6} strokeWidth={9} /></g>
  <g transform={`translate(1150 ${480}) rotate(${3 * Math.exp(-6 * f)}) scale(0.95)`}><Calendario6 dia={dia} /></g>
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t10" a={3.2} x={1590} y={1420} s={2.75} expr="firme" vira={-0.45} {...CRUZA} />
    <Ov id="p6o10" a={a} k={1} x={420} y={1180} s={2} sentada={!acorda} expr={acorda ? "surpresa" : "doce"} piscar={!acorda} vira={acorda ? 0.55 : 0.1} olho={acorda ? [22, -8] : [0, 6]} incl={acorda ? 0 : 12 + 3 * s_(a * 5)} maoE={acorda ? [-108, -190] : [-30, -80]} maoD={acorda ? [108, -190] : [30, -80]} />
  </g>
  {!acorda && [0, 1, 2].map((i) => { const p = (a * 0.9 + i / 3) % 1; return <text key={i} x={560 + 90 * p} y={760 - 190 * p} fontSize={50 + 50 * p} fill="#5b4a8a" stroke="#fffaf0" strokeWidth={8} paintOrder="stroke" opacity={1 - p * p} style={{ fontFamily: FONTE.titulo }}>Z</text>; })}
</V>; };
// P11 — a porta trancada: a ovelha testa o cadeado
const c11 = (a: number) => { const tr = a > P.porta + 0.45 ? 7 * s_(a * 46) * Math.max(0, s_(a * 6)) : 0; return <V>
  <g transform={`translate(${800 + tr} 540) scale(2.5) translate(-960 -585)`}><Trancada41 px={960} /></g>
  <Luz x={1460} y={720} rx={460} ry={460} o={0.55} />
  <g filter="url(#t2)">
    <Ov id="p6o11" a={a} k={1} x={1270 + tr * 1.6} y={1230} s={2.4} expr="firme" vira={-0.5} olho={[-22, 0]} incl={-6} maoE={[-132, -173]} maoD={[50, -90]} />
  </g>
  {tr !== 0 && <g stroke="#3b2416" strokeWidth={8} strokeLinecap="round" fill="none"><path d="M610 660 l-50 -26 M600 760 l-58 0 M612 860 l-50 26" /></g>}
  <g transform={`translate(1480 240) scale(${salta(a, P.porta + 0.55, 0.25) || 0.001})`}><Txt x={0} y={0} t="TRANCADA" tam={110} rot={3} cor="#c8392b" /></g>
</V>; };
// P12 — e Jesus voltou: já está do lado de dentro, a porta continua trancada
const c12 = (a: number) => { const ja = salta(a, P.ej + 0.05, 0.4, 1.3), v = a >= P.voltou; return <V>
  <Trancada41 px={620} luz={0} />
  <ellipse cx={1340} cy={620} rx={120 + 420 * ja} ry={140 + 520 * ja} fill="#fff6cf" opacity={0.95} filter="url(#bri2)" />
  <g filter="url(#t2)">
    {ja > 0 && <Ps {...JESUS2} id="p6j12" a={a} x={1360} y={1470} s={3 * (0.6 + 0.4 * ja)} expr="sorri" vira={-0.35} olho={[-16, 4]} maoE={[-110, -160]} maoD={[80, -150]} />}
    <Ov id="p6o12" a={a} k={1} x={360} y={1080} s={2} expr="surpresa" vira={v ? 0.6 * Math.cos((a - P.voltou) * 9) : 0.4} olho={v ? [20 * Math.cos((a - P.voltou) * 9), 0] : [18, 0]} maoE={[-70, -80]} maoD={[130, -215]} />
  </g>
  {v && <g transform={`translate(880 300) scale(${salta(a, P.voltou, 0.25)}) rotate(-8)`}><Interroga37 s={0.8} cor="#e2a24a" /></g>}
  {a >= P.voltou && <Impacto a={a} de={P.voltou} x={1360} y={560} r={330} n={12} />}
</V>; };
// P13 — paz pra todo mundo
const c13 = (a: number) => { const q = suave(a, P.paz - 0.2, P.paz + 0.25); const braco = (l: number): [number, number] => [l * lerp(66, 108, q), lerp(-128, -250, q)]; return <V>
  <Trancada41 px={960} luz={0.85} />
  <g filter="url(#t2)">
    {[[PEDRO34, 190, 1150, 1.95], [ANDRE34, 510, 1090, 1.8], [TOME41, 1400, 1090, 1.8], [HOMENS38[1], 1730, 1150, 1.95]].map(([p, x, y, s], i) => <Ps key={i} {...(p as typeof PEDRO34)} id={`p6a13${i}`} a={a + i} k={3} x={x as number} y={(y as number) - 10 * abs(s_(a * 5 + i)) * q} s={s as number} expr={i === 2 ? "espanto" : "sorri"} vira={(x as number) < 960 ? 0.45 : -0.45} maoE={i === 2 ? [-40, -130] : braco(-1)} maoD={i === 2 ? [40, -130] : braco(1)} />)}
    <Ps {...JESUS2} id="p6j13" a={a} x={960} y={1370} s={2.65} expr="sorri" maoE={[lerp(-60, -118, q), lerp(-130, -212, q)]} maoD={[lerp(60, 118, q), lerp(-130, -212, q)]} />
    <Ov id="p6o13" a={a} k={1} x={660} y={1180} s={1.55} expr="ri" vira={0.4} olho={[18, -20]} pulo={18 * abs(s_(a * 6))} maoE={[-96, -200]} maoD={[96, -200]} />
  </g>
  <g transform={`translate(1480 190) scale(${salta(a, P.paz - 0.05, 0.3) || 0.001})`}><Txt x={0} y={0} t="PAZ" tam={160} rot={3} cor="#c8392b" /></g>
</V>; };
// P14 — direto no Tomé: todo mundo congela, só os dois se mexem
const c14 = (a: number) => { const k = suave(a, C.p14, C.p15 - 0.2), and = k < 1 ? abs(s_(a * 9)) : 0; return <V>
  <Trancada41 px={420} />
  <g filter="url(#t2)">
    {[[PEDRO34, 210, 1200, 2], [ANDRE34, 640, 1100, 1.8], [HOMENS38[1], 1020, 1080, 1.75], [HOMENS38[2], 1840, 1150, 1.9]].map(([p, x, y, s], i) => <Ps key={i} {...(p as typeof PEDRO34)} id={`p6a14${i}`} a={1.3 + i} x={x as number} y={y as number} s={s as number} expr="sorri" vira={(x as number) < 960 ? 0.45 : -0.45} maoE={[-108, -250]} maoD={[108, -250]} />)}
  </g>
  <Veu6 o={0.55} />
  <Luz x={lerp(900, 1280, k)} y={650} rx={520} ry={520} o={0.85} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p6j14" a={a} x={lerp(560, 1050, k)} y={1450 - 20 * and} s={2.85} expr="sorri" vira={0.5} olho={[20, 0]} maoE={[-60, -120 - 18 * and]} maoD={[lerp(66, 100, k), lerp(-120, -170, k)]} />
    <Ps {...TOME41} id="p6t14" a={a} x={1580} y={1450} s={2.75} expr="espanto" vira={-0.55} olho={[-22, 0]} incl={4 * k} {...CRUZA} />
    <Ov id="p6o14" a={a} k={1} x={lerp(230, 620, k)} y={1160} pulo={20 * and} passo={k < 1 ? s_(a * 18) : 0} s={1.45} expr="surpresa" vira={0.5} olho={[20, -16]} maoE={[-60, -90]} maoD={[92, -150]} />
  </g>
</V>; };
// P15 — J4: põe o dedo aqui, olha as minhas mãos (Tomé não encosta)
const c15 = (a: number) => { const e = salta(a, C.p15, 0.32, 1.5), e2 = salta(a, P.olha - 0.05, 0.3, 1.5), bate = P.poe + 0.04; return <V>
  <FundoRaios a={a} cx={960} cy={520} /><Luz x={960} y={520} rx={760} ry={600} o={0.85} />
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t15" a={a} x={1040} y={1470} s={3.1} expr="espanto" vira={a > P.olha ? 0.35 * s_((a - P.olha) * 4) : -0.45} olho={a > P.olha ? [20 * s_((a - P.olha) * 4), 6] : [-20, 8]} lagrima={suave(a, P.maos, P.maos + 0.4)} maoE={[-60, -150]} maoD={[60, -150]} />
    <g transform={`translate(400 ${lerp(1400, 610, e) + 8 * s_(a * 2.6)})`}><MaoMarca41 s={1.6} rot={8} /></g>
    {a >= P.olha - 0.05 && <g transform={`translate(1680 ${lerp(1450, 640, e2) + 8 * s_(a * 2.6 + 2)})`}><MaoMarca41 s={1.45} rot={-8} esp /></g>}
    <Ov id="p6o15" a={a} k={1} x={760} y={1170} s={1.3} expr="surpresa" vira={-0.5} olho={[-22, -12]} maoE={[-80, -150]} maoD={[30, -160]} />
  </g>
  {a >= bate && <Impacto a={a} de={bate} x={400} y={580} r={340} n={14} />}
</V>; };
// P16 — espera... quem contou pra ele?
const c16 = (a: number) => { const e = salta(a, C.p16 + 0.02, 0.35, 1.3), olha = suave(a, P.quem, P.quem + 0.4), lx = 1085, ly = 700 + 6 * s_(a * 3); return <V>
  <Trancada41 px={1600} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p6j16" a={2.2} x={1400} y={1130} s={1.75} expr="sorri" vira={0.4} maoE={[-46, -110]} maoD={[70, -160]} />
    <Ps {...TOME41} id="p6t16" a={2.2} x={1720} y={1130} s={1.75} expr="espanto" vira={-0.45} maoE={[-30, -150]} maoD={[30, -150]} />
  </g>
  <Veu6 o={0.5} />
  <g filter="url(#t2)">
    <Ov id="p6o16" a={a} k={1} x={640} y={1430} s={3.5 * (0.85 + 0.15 * e)} expr={a > P.quem ? "firme" : "surpresa"} vira={lerp(0, 0.45, olha)} olho={[lerp(0, 20, olha), -6]} incl={lerp(0, 8, olha)} maoE={[-60, -90]} maoD={[(lx + 150 - 640) / 3.5, (ly + 170 - 1430) / 3.5]} />
    <g transform={`translate(${lx} ${ly})`}><Lupa26 s={1} /></g>
    <Dedos6 pts={[[lx + 152, ly + 170]]} pele="#fff7ea" />
  </g>
  <Placa x={1370} y={220} w={760} rot={2} linhas={[["QUEM *CONTOU?*", 100]]} s={salta(a, P.quem - 0.05, 0.28)} />
</V>; };
// P17 — o mesmo balão: uma semana antes x agora
const FALA17 = ["O DEDO", "NA *MARCA*"];
const c17 = (a: number) => { const q = salta(a, P.tom - 0.3, 0.35, 1.1), r = salta(a, C.p17, 0.3, 1.1); return <V>
  <Parede6 cor="#f6e2b4" /><Luz x={1440} y={640} rx={520} ry={520} />
  <g filter="url(#t2)"><Ps {...JESUS2} id="p6j17" a={a} x={1500} y={1570} s={2.7} expr="fala" boca={0.3 + 0.6 * abs(s_(a * 11))} vira={-0.35} maoE={[-112, -170]} maoD={[60, -130]} /></g>
  <Balao x={1440} y={300} w={600} h={250} txt={FALA17} tam={96} ponta={[1480, 535]} s={r} />
  <g transform={`translate(${-980 * (1 - q)} 0)`}>
    <path d="M-200 -200 L972 -200 L948 1300 L-200 1300 Z" fill="#cdd8e2" {...J6} strokeWidth={10} />
    <g filter="url(#t2)"><Ps {...TOME41} id="p6t17" a={a} x={420} y={1560} s={2.6} expr="firme" vira={0.35} {...CRUZA} /></g>
    <Balao x={480} y={400} w={600} h={250} txt={FALA17} tam={96} ponta={[430, 590]} s={salta(a, P.tom - 0.05, 0.28)} />
    <Txt x={450} y={1000} t="UMA SEMANA ANTES" tam={66} />
  </g>
  <Txt x={1490} y={1000} t="AGORA" tam={76} rot={2} cor="#c8392b" />
  <g filter="url(#t2)"><Ov id="p6o17" a={a} k={1} x={965} y={1100} s={1.3} expr="surpresa" vira={0.6 * s_((a - C.p17) * 4.5)} olho={[20 * s_((a - C.p17) * 4.5), -16]} maoE={[-108, -176]} maoD={[108, -176]} /></g>
</V>; };
// P18 — as palavras atravessam os sete dias
const c18 = (a: number) => { const k = suave(a, C.p18, P.antes + 0.4), bx = lerp(430, 1390, k), by = lerp(420, 390, k) - 260 * s_(Math.PI * k); return <V>
  <Sala33 janela={null} cor={["#fbe9c4", "#f4dcaa"]} />
  <path d="M430 420 Q925 -40 1420 420" fill="none" stroke="#c99538" strokeWidth={10} strokeDasharray="28 26" strokeLinecap="round" />
  {Array.from({ length: 7 }, (_, i) => { const on = k >= (i + 0.5) / 7; return <g key={i} transform={`translate(${560 + i * 112} ${650 - 40 * s_(Math.PI * (i / 6))}) scale(${on ? 1.12 : 1}) rotate(${i % 2 ? 4 : -4})`}><rect x={-48} y={-54} width={96} height={108} rx={10} fill={on ? "#f6d365" : "#fffaf0"} {...J6} /><text y={28} fontSize={76} fill="#3b2416" textAnchor="middle" style={{ fontFamily: FONTE.titulo }}>{i + 1}</text></g>; })}
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t18" a={a} x={290} y={1430} s={2.45} expr="fala" boca={k < 0.4 ? 0.8 : 0} vira={0.5} maoE={[-46, -120]} maoD={[108, -190]} />
    <Ps {...JESUS2} id="p6j18" a={a} x={1630} y={1430} s={2.45} expr={k > 0.85 ? "sorri" : "calmo"} vira={-0.5} olho={[-20, -10]} incl={-8 * k} maoE={[-70, -140]} maoD={[62, -250]} />
    <Ov id="p6o18" a={a} k={1} x={lerp(720, 1180, k)} y={1300} s={1.75} passo={k < 1 ? s_(a * 18) : 0} pulo={k < 1 ? 14 * abs(s_(a * 9)) : 0} expr="surpresa" vira={0.45} olho={[18, -22]} maoE={[-60, -90]} maoD={[108, -200]} />
    <g transform={`translate(${bx} ${by})`}><Balao x={0} y={0} w={330} h={170} txt={["O DEDO"]} tam={78} ponta={[-150, 90]} /></g>
  </g>
</V>; };
// P19 — ele ouviu: invisível, do lado dele, uma semana antes
const c19 = (a: number) => { const q = suave(a, C.p19, P.ouviu); return <V>
  <Trancada41 px={330} /><rect x={-400} y={-400} width={2800} height={1900} fill="#9fb6d0" opacity={0.22} />
  <Luz x={1350} y={640} rx={360 + 100 * q} ry={500} />
  <g opacity={0.3 + 0.32 * q} filter="url(#t2)"><Ps {...JESUS2} id="p6j19" a={a} x={1350} y={1530} s={3.1} expr="sorri" vira={-0.55} olho={[-22, 2]} incl={-9 * q} maoE={[-46, -110]} maoD={[44, -262]} /></g>
  <g transform="translate(1350 1530) scale(3.1)"><Contorno6 a={a} /></g>
  <g filter="url(#t2)">
    <Ps {...TOME41} id="p6t19" a={a} x={720} y={1540} s={3.1} expr="firme" vira={-0.3} olho={[-8, 0]} {...CRUZA} />
    <Ov id="p6o19" a={a} k={1} x={1720} y={1200} s={1.8} expr="surpresa" vira={-0.55} olho={[-22, -14]} incl={lerp(8, -6, q)} maoE={[-116, -186]} maoD={[40, -100]} />
  </g>
  <Placa x={1370} y={180} w={640} rot={2} linhas={[["ELE *OUVIU*", 112]]} s={salta(a, P.ouviu - 0.1, 0.28)} />
</V>; };
// P20 — o braço cruzado se solta e ele cai de joelhos
const BX = 1140;
const c20 = (a: number) => { const solta = suave(a, C.p20, C.p20 + 0.4), cai = P.falar - 0.25, caiu = a >= cai + 0.18, desce = suave(a, cai, cai + 0.18); return <V>
  <Trancada41 px={1560} /><Luz x={560} y={640} rx={600} ry={600} />
  <g filter="url(#t2)">
    <Ps {...JESUS2} id="p6j20" a={a} x={500} y={1360} s={2.65} expr="sorri" vira={0.5} olho={[20, lerp(0, 12, desce)]} incl={6 * desce} maoE={[-60, -110]} maoD={[108, -170]} />
    {!caiu ? <Ps {...TOME41} id="p6t20" a={a} x={BX} y={1190 + 234 * desce} s={2.6} expr="chora" vira={-0.45} olho={[-20, 0]} maoE={[lerp(40, -74, solta), lerp(-196, -124, solta)]} maoD={[lerp(-36, 74, solta), lerp(-176, -124, solta)]} />
      : <g transform={`translate(${BX} 1190) scale(${2.6 * amassa(a, [cai + 0.18], 0.12)[0]} ${2.6 * amassa(a, [cai + 0.18], 0.12)[1]})`}><Ajoelha38 {...TOME41} id="p6k20" a={a} expr="chora" lagrima={1} vira={-0.45} incl={-6} /></g>}
    <Ov id="p6o20" a={a} k={1} x={1640} y={1180} s={1.95} sentada={caiu} expr={caiu ? "chora" : "surpresa"} vira={-0.55} olho={[-22, -6]} maoE={caiu ? [-20, -112] : [-100, -170]} maoD={caiu ? [20, -112] : [60, -100]} />
  </g>
</V>; };
// P21 — meu Senhor e meu Deus; Jesus levanta ele e abraça
const c21 = (a: number) => { const ergue = P.meu2 + 0.22, de = a >= ergue, k = suave(a, ergue, ergue + 0.35), m = suave(a, P.meu2 - 0.25, ergue); return <V>
  <Trancada41 px={330} luz={1} />
  <g filter="url(#t2)">
    {!de ? <g>
      <Ps {...JESUS2} id="p6j21" a={a} x={lerp(520, 700, m)} y={1350} s={2.8} expr="sorri" vira={0.5} olho={[20, 14]} incl={8} maoE={[-46, -110]} maoD={[lerp(66, 118, m), lerp(-120, -160, m)]} />
      <g transform="translate(1200 1290) scale(3)"><Ajoelha38 {...TOME41} id="p6k21" a={a} expr={a > P.senhor + 0.3 ? "sorri" : "chora"} lagrima={1} vira={-0.4} incl={-7} maoE={[-30, -190]} maoD={[30, -190]} /></g>
    </g> : <g>
      <Ps {...TOME41} id="p6t21" a={a} x={lerp(1200, 1070, k)} y={lerp(1560, 1470, k)} s={2.9} expr="sorri" lagrima={1} vira={-0.35} incl={-8 * k} maoE={[-100, -168]} maoD={[30, -140]} />
      <Ps {...JESUS2} id="p6j21b" a={a} x={lerp(700, 760, k)} y={lerp(1350, 1470, k)} s={2.9} expr="sorri" vira={0.4} incl={7 * k} maoE={[-50, -120]} maoD={[lerp(118, 126, k), lerp(-160, -182, k)]} />
    </g>}
    <Ov id="p6o21" a={a} k={1} x={1700} y={1200} s={1.9} expr={de ? "chora" : "doce"} lagrima={1} pulo={de ? 22 * abs(s_(a * 7)) : 0} vira={-0.55} olho={[-22, -10]} maoE={de ? [-106, -180] : [-20, -112]} maoD={de ? [40, -196] : [20, -112]} />
  </g>
  <Balao x={1440} y={240} w={800} h={250} txt={a >= P.meu2 ? ["MEU *SENHOR*", "E MEU *DEUS*"] : ["MEU *SENHOR*"]} tam={92} ponta={de ? [1120, 480] : [1210, 480]} s={salta(a, P.meu - 0.05, 0.28)} rot={2} />
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.06, 960, 540, 1040, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1040, 500), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1000, 500), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.07, 960, 540, 800, 520), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1050, 560), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.03), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.08, 960, 540, 860, 580), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.04, 960, 540, 1050, 540), tremor: (a) => tremor(a, [P.voltou], 7, 0.3), cena: c12 },
  { de: C.p13, cam: push(1.04, 1.0), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.1, 960, 540, 1180, 580), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.06, 960, 540, 960, 520), tremor: (a) => tremor(a, [P.poe + 0.06], 13, 0.4), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 800, 580), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.03), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: c21 },
];
export const APOIO_6: Ap[] = [
  { t: P.so - 0.02, txt: "SÓ FALTAVA *UM*", ate: C.p5 - 0.05 },
  { t: P.marca - 0.2, txt: "NA *MARCA* DOS PREGOS", ate: C.p8 - 0.05 },
  { t: P.passou, txt: "UMA *SEMANA* DEPOIS", ate: C.p11 - 0.05 },
  { t: P.noT - 0.5, txt: "*DIRETO* NO TOMÉ", ate: C.p15 - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: P.duv, sfx: "carimbo", forca: 0.4 }, { t: C.p2, sfx: "vento", forca: 0.2 }, { t: P.dom - 0.1, sfx: "coral_brilho", forca: 0.35 }, { t: C.p3, sfx: "luz", forca: 0.45 },
  ...[0, 1, 2, 3].map((i) => ({ t: C.p4 + 0.1 + i * 0.22, sfx: "pop", forca: 0.22 })), { t: P.um, sfx: "boing", forca: 0.3 },
  { t: C.p5, sfx: "whoosh", forca: 0.3 }, ...[0, 1, 2].map((i) => ({ t: P.contaram + 0.05 + i * 0.28, sfx: "pop", forca: 0.3 })), { t: P.acred + 0.1, sfx: "pop", forca: 0.45 },
  { t: C.p7, sfx: "whoosh", forca: 0.25 }, { t: C.p8 + 0.1, sfx: "boing", forca: 0.35 }, { t: P.costas - 0.14, sfx: "baque", forca: 0.35 }, { t: P.vai + 0.1, sfx: "coral_brilho", forca: 0.4 },
  { t: C.p10, sfx: "pagina", forca: 0.35 }, { t: C.p10 + 0.7, sfx: "pagina", forca: 0.3 }, { t: P.porta + 0.45, sfx: "tum", forca: 0.3 }, { t: P.ej + 0.05, sfx: "luz", forca: 0.55 }, { t: P.voltou, sfx: "coral_brilho", forca: 0.5 },
  { t: P.paz, sfx: "sinos_alegria", forca: 0.3 }, { t: C.p14, sfx: "whoosh", forca: 0.25 }, { t: P.poe + 0.04, sfx: "tum", forca: 0.6 }, { t: P.olha, sfx: "coracao", forca: 0.4 },
  { t: C.p16, sfx: "boing", forca: 0.25 }, { t: P.tom - 0.2, sfx: "whoosh", forca: 0.35 }, { t: C.p18, sfx: "brilho", forca: 0.3 }, { t: P.ouviu - 0.1, sfx: "ding", forca: 0.4 },
  { t: P.falar - 0.07, sfx: "baque", forca: 0.3 }, { t: P.meu, sfx: "coracao", forca: 0.4 }, { t: P.meu2 + 0.22, sfx: "coral_brilho", forca: 0.5 },
];
