// Ep. 38 — PARTE 5: a terceira, a que ia no poço ao meio-dia (I3–I3g).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Campo27, Copo38, FundoRaios, Gota38, HOMENS38, Interroga37, JesusSenta38, JESUS2, Placa, Poco38, Pote38, POVO35, Sala33, Samaria38, SAMARITANA38, Etiqueta38, Coracao32 } from "./kit38";
import { Abanador5, Alianca5, BancoLongo5, BiaSentada5, Bola5, Janela5, Papel5, Retrato5, Silhueta5 } from "./elenco5";

const s_ = Math.sin, abs = Math.abs;
const P = {
  meio: w("I3", "meio-dia."), sol: w("I3b", "No"), quando: w("I3b", "quando"), ninguem: w("I3b", "ninguém."), ela: w("I3b", "Ela"), cinco: w("I3b", "cinco"), evc: w("I3b", "E"), povo: w("I3b", "povo"),
  sam: w("I3c", "E"), judeu: w("I3c", "Judeu"), copo: w("I3c", "copo"), ai: w("I3c", "Aí"), pediu: w("I3c", "pediu:"),
  me: w("J4", "Me"), ate: w("I3d", "Ela"), estr: w("I3d", "estranhou."), conv: w("I3d", "E"), falou: w("I3d", "ele"), inteira: w("I3d", "inteirinha."), dos: w("I3d", "Dos"), edo: w("I3d", "E", 2), agora: w("I3d", "agora."),
  sabia: w("I3e", "Ele"), cont: w("I3e", "E"), sentado: w("I3e", "sentado"),
  sabe: w("I3f", "Sabe"), largou: w("I3f", "Largou"), correu: w("I3f", "e"), foi: w("I3f", "Foi"), falava: w("I3f", "falava"), grit: w("I3f", "E", 2), vem: w("I3f", "vem"), homem: w("I3f", "homem"), muita: w("I3f", "E", 3), acred: w("I3f", "acreditou"),
  voce: w("I3g", "Você"), hist: w("I3g", "história"), ja: w("I3g", "Ele"), quer: w("I3g", "E"),
};
const C = [INI.i3, ...[P.sol, P.quando, P.ela, P.evc, P.sam, P.judeu, P.ai, P.me, P.ate, P.conv, P.falou, P.dos, P.edo, P.sabia, P.cont, P.sabe, P.largou, P.correu, P.foi, P.grit, P.homem, P.muita, P.voce, P.hist, P.ja, P.quer].map((t) => D(t - 0.08))];

const SAM = SAMARITANA38;
const mao = (cor = SAM.pele as string) => <circle cx={3} cy={2} r={13} fill={cor} stroke="#3b2416" strokeWidth={4} />;
/** pote no ombro direito, apoiado na mão: use com maoD={[112,-232]} */
const noOmbro = <g><g transform="translate(6 -4) rotate(8)"><Pote38 s={0.66} /></g>{mao()}</g>;
const gotas = (a: number, pts: [number, number][], s = 1.6) => pts.map(([x, y], i) => { const k = (a * 1.1 + i * 0.47) % 1; return <g key={i} transform={`translate(${x} ${y + 70 * k})`} opacity={1 - k * k}><Gota38 s={s} /></g>; });
const luz = (x: number, y: number, rx = 700, ry = 520, o = 0.75) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6cf" opacity={o} filter="url(#bri2)" />;
const sol = (x: number, y: number, a: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.04 * s_(a * 5))})`}><circle r={250} fill="#fff1a8" opacity={0.75} filter="url(#bri2)" />{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14) + 14 * a})`} d="M-20 -176 L20 -176 L0 -262 Z" fill="#f2b93c" stroke="#3b2416" strokeWidth={4} strokeLinejoin="round" />)}<circle r={156} fill="#f8d65a" stroke="#3b2416" strokeWidth={5} /></g>;

// 1 — sol enorme: ela com o pote, a ovelha suando e abanando
const c1 = (a: number) => { const u = k01(a, INI.i3, C[1]), passo = abs(s_(a * 5.5)); return <V>
  <Samaria38 a={a} />{sol(1500, 400, a, 1.05)}
  <g filter="url(#t2)">
    <Ps id="p5a" a={a} k={2} x={lerp(480, 760, u)} y={1520 - 18 * passo} s={3.0} {...SAM} expr="triste" vira={0.3} incl={-4} maoE={[-70, -130]} maoD={[114, -232]} objD={noOmbro} />
    <Ov id="p5o1" a={a} k={1} x={lerp(1330, 1500, u)} y={1070} s={2.15} expr="triste" vira={-0.45} olho={[-20, -6]} passo={s_(a * 9)} incl={5} maoE={[-70, -80]} maoD={[108, -150]} objD={<Abanador5 a={a} />} />
    {gotas(a, [[lerp(1210, 1380, u), 640], [lerp(1470, 1640, u), 690]])}
  </g>
  <Placa x={1400} y={140} w={680} rot={-3} linhas={[["*MEIO-DIA*", 140]]} s={salta(a, P.meio - 0.25, 0.25, 1.5)} />
</V>; };
// 2 — no sol mais quente (close)
const c2 = (a: number) => <V>
  <FundoRaios a={a} cx={1500} cy={260} />{sol(1560, 250, a, 0.9)}
  <g filter="url(#t2)">
    <Ps id="p5b" a={a} k={3} x={760} y={1790} s={4.2} {...SAM} expr="olhos-fechados" vira={-0.1} incl={5 * suave(a, C[1], C[2])} maoE={[-30, -190 - 26 * suave(a, C[1], C[1] + 0.5)]} maoD={[118, -232]} objD={noOmbro} />
    {gotas(a, [[545, 420], [975, 470]], 2.4)}
    <Ov id="p5o2" a={a} k={1} x={1730} y={1120} s={2.0} expr="doce" vira={-0.7} olho={[-24, -10]} incl={-6} maoE={[-116, -176]} maoD={[60, -80]} objE={<Abanador5 a={a} />} />
  </g>
</V>;
// 3 — poço vazio
const c3 = (a: number) => { const v = s_((a - C[2]) * 4.2); return <V>
  <Samaria38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1180 930)"><Poco38 s={1.5} a={a * 2} balde={0.5} /></g>
    <g transform="translate(1520 935)"><Copo38 s={1.1} agua={false} /></g>
    <Ov id="p5o3" a={a} k={1} x={430 + 90 * suave(a, C[2], C[3])} y={1010} s={2.3} expr={a > P.ninguem - 0.1 ? "surpresa" : "doce"} vira={0.6 * v} olho={[22 * v, -4]} incl={6 * v} passo={s_(a * 8)} maoE={[-70, -80]} maoD={[46, -224]} />
  </g>
</V>; };
// 4 — cinco maridos: as alianças
const c4 = (a: number) => { const pos: [number, number][] = [[1040, 450], [1190, 300], [1390, 250], [1590, 300], [1740, 450]]; const n = pos.filter((_, i) => a > P.cinco - 0.35 + i * 0.16).length; return <V>
  <FundoRaios a={a} cx={620} cy={560} />{luz(620, 600, 560, 520)}
  <g filter="url(#t2)">
    <Ps id="p5d" a={a} k={2} x={580} y={1520} s={3.25} {...SAM} expr="triste" vira={0.2} olho={[10, 8]} incl={7 * suave(a, C[3], C[4])} maoE={[-34, -172]} maoD={[34, -172]} />
    {pos.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 8 * s_(a * 3 + i)}) scale(${salta(a, P.cinco - 0.35 + i * 0.16, 0.22, 1.8)})`}><Alianca5 n={i + 1} /></g>)}
    <Ov id="p5o4" a={a} k={1} x={1390} y={1130} s={2.2} expr={n >= 5 ? "surpresa" : "fala"} vira={-0.15} olho={[lerp(-20, 18, n / 5), -22]} maoE={[-60, -90]} maoD={[lerp(20, 118, n / 5), -214]} />
  </g>
</V>; };
// 5 — você sabe como o povo fala: a janela
const janela = (a: number, depois: boolean) => [[0, 1], [1, 3], [2, 4]].map(([i, n]) => { const x = (depois ? 620 : 920) + i * 310, incl = depois ? 0 : [11, -3, -12][i] + 4 * s_(a * 5 + i * 2);
  return <Ps key={i} id={`p5v${depois ? "b" : "a"}${i}`} a={a + i} k={i + 3} x={x} y={1290 - (depois ? 20 * salta(a, C[19] + 0.35 + i * 0.1, 0.2, 2) : 10 * abs(s_(a * 4 + i * 2)))} s={2.35} {...POVO35[n]} expr={depois ? "espanto" : i === 1 ? "espanto" : "fala"} vira={depois ? [0.5, 0.45, 0.4][i] : [0.55, -0.1, -0.55][i]} incl={incl} maoE={depois ? [-44, -196] : i === 2 ? [-40, -236] : [-40, -150]} maoD={depois ? [44, -196] : i === 0 ? [40, -236] : [40, -150]} />; });
const c5 = (a: number) => <V>
  <Janela5 x0={720} x1={1760} a={a} id="p5j5">{janela(a, false)}</Janela5>
  <g filter="url(#t2)">
    <Ov id="p5o5" a={a} k={1} x={360} y={1130} s={2.4} expr="firme" vira={0.55} olho={[22, -10]} incl={9 + 2 * s_(a * 3)} maoE={[-46, -110]} maoD={[96, -218]} />
  </g>
  <g transform={`translate(1240 190) scale(${salta(a, P.povo - 0.1, 0.22, 1.8)})`}><Etiqueta38 txt="FALADA" rot={-4} s={1.6} /></g>
</V>;
// 6 — e ela era samaritana
const c6 = (a: number) => <V>
  <Samaria38 a={a} />{luz(1220, 620, 520, 480, 0.6)}
  <g filter="url(#t2)">
    <Ps id="p5f" a={a} k={2} x={1230} y={1390} s={3.05} {...SAM} expr="calmo" vira={-0.3} incl={3 * s_(a * 2.4)} maoE={[-56, -142]} maoD={[56, -142]} frente={<g transform={`translate(0 ${-86 + 3 * s_(a * 3)})`}><Pote38 s={0.58} /></g>} />
    <Ov id="p5o6" a={a} k={1} x={500} y={1120} s={2.3} expr="fala" vira={0.5} olho={[20, -8]} maoE={[-60, -84]} maoD={[126, -170 - 14 * abs(s_(a * 5))]} />
  </g>
  <Placa x={1420} y={150} w={820} rot={-2} linhas={[["*SAMARITANA*", 120]]} s={salta(a, C[5] + 0.5, 0.25, 1.4)} />
</V>;
// 7 — nem o copo: a linha no chão
const c7 = (a: number) => { const k = suave(a, C[6] + 0.2, P.copo), v = s_((a - C[6]) * 3.4), vira = suave(a, P.copo - 0.2, P.copo + 0.2);
  const copo = <g transform="translate(0 20)"><Copo38 s={0.85} /></g>; return <V>
  <FundoRaios a={a} cx={960} cy={420} />
  <path d="M-400 830 L2400 820 L2400 1500 L-400 1500 Z" fill="#ecd3a0" stroke="#3b2416" strokeWidth={5} />
  <path d={`M960 250 L960 ${250 + 900 * k}`} stroke="#c8392b" strokeWidth={22} strokeDasharray="46 30" strokeLinecap="round" />
  <g filter="url(#t2)">
    <Ps id="p5g1" a={a} k={4} x={lerp(470, 430, vira)} y={1400} s={2.8} {...HOMENS38[3]} expr="firme" vira={lerp(0.4, -0.55, vira)} incl={-6 * vira} maoE={[-52, -130]} maoD={[lerp(92, 66, vira), -165]} objD={copo} />
    <Ps id="p5g2" a={a} k={2} x={1470} y={1400} s={2.8} {...SAM} expr="triste" vira={-0.35} olho={[-16, 10]} incl={5 * vira} maoE={[-86, -165]} maoD={[52, -130]} objE={copo} />
    <Ov id="p5o7" a={a} k={1} x={960} y={885} s={1.75} expr="triste" vira={0.6 * v} olho={[22 * v, -12]} maoE={[-108, -150]} maoD={[108, -150]} />
  </g>
</V>; };
// 8 — Jesus sentado no poço, pede
const sentado = (id: string, a: number, x: number, y: number, s: number, p: Record<string, unknown>) => <g transform={`translate(${x} ${y}) scale(${s})`}><JesusSenta38 id={id} a={a} banco={false} {...p} /></g>;
const c8 = (a: number) => { const ped = suave(a, P.pediu - 0.35, P.pediu + 0.05), chega = suave(a, C[7], C[7] + 1.6); return <V>
  <Samaria38 a={a} />{luz(1260, 500, 560, 480, 0.6)}
  <g filter="url(#t2)">
    <g transform="translate(870 1010)"><Poco38 s={2.0} a={a * 1.6} balde={0.35} /></g>
    {sentado("p5j8", a, 1270, 1070, 2.85, { expr: ped > 0.6 ? "fala" : "sorri", vira: -0.45, maoE: [lerp(-52, -122, ped), lerp(-138, -184, ped)], maoD: [46, -138] })}
    <Ov id="p5o8" a={a} k={1} x={lerp(230, 390, chega)} y={1110} s={2.05} expr="doce" vira={0.6} olho={[22, -16]} passo={chega < 1 ? s_(a * 10) : 0} incl={5} maoE={[-60, -90]} maoD={[92, -124]} objD={<g transform="translate(6 26)"><Copo38 s={0.8} agua={false} /></g>} />
  </g>
</V>; };
// 9 — J4: me dá um pouco de água?
const c9 = (a: number) => <V>
  <FundoRaios a={a} cx={760} cy={480} />{luz(760, 560, 640, 560)}
  <g filter="url(#t2)">
    {sentado("p5j9", a, 760, 1520, 3.9, { expr: "fala", boca: boca(a, "J4"), vira: 0.25, incl: 3 + 1.5 * s_(a * 4), maoE: [-52, -140], maoD: [112, -178 - 8 * suave(a, P.me, P.me + 0.5)] })}
    <Ov id="p5o9" a={a} k={1} x={1620} y={1150} s={2.15} expr="feliz" vira={-0.6} olho={[-24, -8]} incl={-6 + 3 * s_(a * 6)} maoE={[-112, -150]} maoD={[60, -80]} objE={<g transform="translate(-6 24)"><Copo38 s={0.85} agua={false} /></g>} />
  </g>
  <Balao x={1480} y={290} w={720} h={300} txt={["ME DÁ UM", "POUCO DE *ÁGUA?*"]} tam={76} ponta={[990, 590]} s={salta(a, P.me - 0.08, 0.22, 1.4)} />
</V>;
// 10 — ela até estranhou: olha pra trás
const c10 = (a: number) => { const t = P.estr - 0.1, tras = suave(a, t, t + 0.25) - suave(a, t + 0.75, t + 0.95), v = lerp(-0.55, 0.6, tras); return <V>
  <Samaria38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5h" a={a} k={5} x={1100} y={1760} s={4.1} {...SAM} expr="espanto" vira={v} olho={[v * 30, 0]} incl={lerp(-3, 8, tras)} maoE={[lerp(-60, -14, suave(a, C[9], C[9] + 0.35)), lerp(-150, -200, suave(a, C[9], C[9] + 0.35))]} maoD={[70, -150]} />
    <Ov id="p5o10" a={a} k={1} x={380} y={1150} s={2.3} expr="surpresa" vira={lerp(0.6, -0.6, tras)} olho={[lerp(22, -22, tras), -10]} incl={lerp(5, -9, tras)} maoE={[-106, -150]} maoD={[106, -150]} />
  </g>
  <g transform={`translate(1650 380) scale(${salta(a, P.estr - 0.2, 0.22, 2)})`}><Interroga37 s={1.15} rot={10 + 5 * s_(a * 6)} /></g>
</V>; };
// 11 — conversando: a ovelha no jogo de tênis
const c11 = (a: number) => { const lado = Math.floor((a - C[10]) / 0.5) % 2, t = (a - C[10]) % 0.5, v = lerp(lado ? -0.7 : 0.7, lado ? 0.7 : -0.7, k01(t, 0, 0.16)); return <V>
  <Samaria38 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(700 960)"><Poco38 s={1.55} a={a} balde={0.45} /></g>
    {sentado("p5j11", a, 400, 1100, 2.75, { expr: lado ? "fala" : "sorri", vira: 0.5, maoE: [-46, -138], maoD: [lado ? 118 : 70, lado ? -186 : -140] })}
    <Ps id="p5i" a={a} k={2} x={1520} y={1370} s={2.85} {...SAM} expr={lado ? "calmo" : "fala"} vira={-0.5} incl={lado ? -2 : -7} maoE={[lado ? -60 : -112, lado ? -140 : -188]} maoD={[60, -130]} />
    <Ov id="p5o11" a={a} k={1} x={950} y={1100} s={2.05} expr={lado ? "feliz" : "surpresa"} vira={v} olho={[v * 34, -14]} incl={v * 6} maoE={[-52, -90]} maoD={[52, -90]} />
  </g>
</V>; };
// 12 — ele falou da vida dela inteirinha: o varal de retratos
const c12 = (a: number) => <V>
  <Campo27 id="p5c12" />
  <path d="M-200 236 Q960 320 2120 232" stroke="#3b2416" strokeWidth={9} fill="none" />
  <g filter="url(#t2)">
    {[190, 560, 940, 1320, 1700].map((x, i) => { const t = C[11] + 0.1 + i * 0.36, k = salta(a, t, 0.35, 1.6), y = 236 + 42 * (1 - ((x - 960) / 1160) ** 2); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><Retrato5 tipo={i} rot={(i % 2 ? 3 : -3) + 5 * s_(a * 3 + i) * Math.exp(-(a - t))} /></g>; })}
    {sentado("p5j12", a, 330, 1330, 2.35, { expr: "fala", vira: 0.45, maoE: [-46, -138], maoD: [112, -188 - 10 * s_(a * 4)] })}
    <Ps id="p5k" a={a} k={2} x={1600} y={1400} s={2.35} {...SAM} expr="espanto" vira={-0.45} olho={[-16, -18]} incl={-6} maoE={[-30, -196]} maoD={[50, -140]} />
    <Ov id="p5o12" a={a} k={1} x={960} y={1120} s={1.95} expr="surpresa" vira={lerp(-0.6, 0.6, k01(a, C[11], C[12]))} olho={[lerp(-22, 22, k01(a, C[11], C[12])), -24]} incl={lerp(-6, 6, k01(a, C[11], C[12]))} maoE={[-108, -170]} maoD={[108, -170]} />
  </g>
</V>;
// 13 — dos cinco
const c13 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={500} />{luz(960, 520, 900, 480)}
  <g filter="url(#t2)">
    {[240, 600, 960, 1320, 1680].map((x, i) => <g key={i} transform={`translate(${x} ${i % 2 ? 420 : 470}) rotate(${(i % 2 ? 3 : -3) + s_(a * 3 + i)}) scale(${salta(a, C[12] - 0.05 + i * 0.05, 0.2, 1.5)})`}><Silhueta5 n={i + 1} risco={k01(a, P.dos + 0.05 + i * 0.13, P.dos + 0.25 + i * 0.13)} /></g>)}
    <Ov id="p5o13" a={a} k={1} x={lerp(700, 1220, k01(a, P.dos, P.dos + 0.8))} y={1300} s={2.3} expr="surpresa" vira={lerp(-0.4, 0.4, k01(a, P.dos, P.dos + 0.8))} olho={[0, -24]} passo={s_(a * 9)} maoE={[-70, -100]} maoD={[82, -226]} />
  </g>
</V>;
// 14 — e do que tava com ela agora
const c14 = (a: number) => { const k = salta(a, P.edo + 0.25, 0.3, 1.3); return <V>
  <FundoRaios a={a} cx={600} cy={500} />
  <g transform={`translate(1420 540) rotate(${3 + 1.5 * s_(a * 3)}) scale(${k * 1.6})`}><g filter="url(#t2)"><Silhueta5 n={6} risco={0} /><circle cy={-42} r={48} fill="#d9ccb4" /><text y={-14} fontSize={90} fill="#c8392b" textAnchor="middle" fontFamily="sans-serif" fontWeight={900}>?</text></g></g>
  <g filter="url(#t2)">
    <Ps id="p5l" a={a} k={3} x={560} y={1700} s={3.9} {...SAM} expr="triste" vira={0.2} olho={[6, 16]} incl={8 * suave(a, C[13], P.agora)} maoE={[-34, -176]} maoD={[34, -176]} />
    <Ov id="p5o14" a={a} k={1} x={1000} y={1180} s={2.05} expr="doce" vira={-0.55} olho={[-22, -16]} incl={-10} maoE={[-118, -154 - 6 * s_(a * 5)]} maoD={[50, -90]} />
  </g>
  <g transform={`translate(1420 860) scale(${salta(a, P.agora - 0.15, 0.22, 1.8)})`}><Etiqueta38 txt="AGORA" rot={-4} s={1.35} /></g>
</V>; };
// 15 — ele sabia de tudo (e olha com carinho)
const c15 = (a: number) => <V>
  <FundoRaios a={a} cx={1220} cy={480} />{luz(1220, 500, 620, 560)}
  <g filter="url(#t2)">
    <Ps id="p5j15" a={a} k={2} x={1220} y={1700} s={3.95} {...JESUS2} expr={a > P.sabia + 0.55 ? "sorri" : "calmo"} vira={-0.3} incl={-4 * suave(a, C[14], C[15])} maoE={[-20, -188]} maoD={[62, -130]} />
    <g transform={`translate(720 ${430 - 30 * k01(a, C[14], C[15])}) scale(${salta(a, P.sabia + 0.4, 0.25, 1.8) * (1.5 + 0.08 * s_(a * 8))})`}><Coracao32 /></g>
    <Ov id="p5o15" a={a} k={1} x={420} y={1200} s={2.5} expr="doce" vira={0.55} olho={[22, -12]} incl={8} maoE={[-22, -118]} maoD={[30, -118]} />
  </g>
</V>;
// 16 — e continuou sentado ali
const c16 = (a: number) => { const u = suave(a, P.sentado - 0.2, P.sentado + 0.5); return <V>
  <Samaria38 a={a} />{luz(1300, 700, 560 + 80 * u, 460, 0.7)}
  <g filter="url(#t2)">
    <g transform="translate(940 930)"><Poco38 s={1.45} a={a * 0.6} balde={0.4} /></g>
    <g transform="translate(130 1010)"><Pote38 s={1.1} /></g>
    <Ps id="p5m" a={a} k={2} x={430} y={1280} s={2.55} {...SAM} expr={u > 0.6 ? "sorri" : "calmo"} vira={0.45} incl={4 * u} maoE={[-40, -176]} maoD={[40, -176]} />
    {sentado("p5j16", a, 1330, 1060, 2.6, { expr: "sorri", vira: -0.45, incl: -3 * u, maoE: [-60, -140], maoD: [52, -138] })}
    <Ov id="p5o16" a={a} k={1} x={1690} y={1060} s={1.95} sentada={u > 0.3} pulo={u > 0.3 ? 0 : 22} expr={u > 0.6 ? "feliz" : "doce"} vira={-0.6} olho={[-24, -12]} incl={-7 * u} />
  </g>
</V>; };
// 17 — sabe o que ela fez?
const c17 = (a: number) => { const u = suave(a, C[16] + 0.25, P.largou - 0.2); return <V>
  <FundoRaios a={a} cx={1150} cy={480} />{luz(1150, 540, 420 + 420 * u, 480)}
  <g filter="url(#t2)">
    <Ps id="p5n" a={a} k={4} x={1160} y={1560} s={3.45} {...SAM} expr={u > 0.75 ? "sorri" : u > 0.35 ? "espanto" : "calmo"} vira={-0.15} incl={-5 * u} maoE={[-44, -172]} maoD={[44, -172]} frente={<g transform={`translate(0 ${-140 - 8 * u})`}><Pote38 s={0.55} /></g>} />
    <Ov id="p5o17" a={a} k={1} x={390} y={1170} s={2.4} expr={u > 0.6 ? "feliz" : "surpresa"} vira={0.55} olho={[22, -14]} incl={-6 + 3 * s_(a * 5)} pulo={18 * u * abs(s_(a * 9))} maoE={[-30, -120]} maoD={[50, -218]} />
  </g>
</V>; };
// 18 — largou o pote
const c18 = (a: number) => { const q = k01(a, P.largou - 0.08, P.largou + 0.2), sai = Easing.in(Easing.quad)(k01(a, P.largou + 0.2, C[18] + 0.1)), treme = Math.exp(-4 * Math.max(0, a - P.largou - 0.2)); return <V>
  <Samaria38 a={a} />
  <g filter="url(#t2)">
    <Ps id="p5q" a={a} k={2} x={lerp(370, -260, sai)} y={780 - 26 * abs(s_(a * 14)) * (sai > 0 ? 1 : 0)} s={3.6} rot={-9 * sai} {...SAM} expr="sorri" maoE={[-110, -140]} maoD={[110, -140]} />
    <g transform={`translate(850 ${lerp(760, 920, q * q)}) rotate(${q >= 1 ? 7 * s_((a - P.largou) * 17) * treme : 0})`}><Pote38 s={2.5} /></g>
    <Ov id="p5o18" a={a} k={1} x={1500} y={1070} s={2.4} expr="surpresa" vira={-0.6} olho={[-24, lerp(-8, 12, q)]} incl={-9} maoE={[-118, -130]} maoD={[50, -200]} />
  </g>
  <Poeira x={850} y={920} a={a} de={P.largou + 0.2} s={2.2} />
</V>; };
// 19 — e correu pra cidade
const c19 = (a: number) => { const u = k01(a, C[18], C[19]), hop = abs(s_(a * 11)); return <V>
  <Samaria38 a={a} />
  {Array.from({ length: 8 }, (_, i) => { const x = 1900 - ((i * 310 + a * 1600) % 2100); return <path key={i} d={`M${x} ${300 + (i % 4) * 170} l170 0`} stroke="#fffdf6" strokeWidth={14} strokeLinecap="round" />; })}
  <g filter="url(#t2)">
    <Ps id="p5r" a={a} k={2} x={lerp(830, 1360, u)} y={1270 - 60 * hop} s={2.8} rot={10} {...SAM} expr="sorri" vira={0.6} maoE={[-118, -170 - 46 * s_(a * 11)]} maoD={[118, -170 + 46 * s_(a * 11)]} />
    <Ov id="p5o19" a={a} k={1} x={lerp(250, 650, u)} y={1080} s={2.15} rot={11} expr="ri" vira={0.6} olho={[24, -12]} passo={s_(a * 16)} pulo={36 * abs(s_(a * 11 + 1.5))} maoE={[-116, -180]} maoD={[108, -170]} />
  </g>
  <Poeira x={lerp(560, 1090, u)} y={1010} a={a} de={C[18] + 0.05} s={2.4} />
  <Poeira x={lerp(800, 1330, u)} y={1010} a={a} de={C[18] + 0.65} s={2} />
  <Impacto a={a} de={C[18] + 0.04} x={830} y={620} r={560} n={16} />
</V>; };
// 20 — foi atrás do mesmo povo que falava dela
const c20 = (a: number) => { const u = suave(a, C[19], C[19] + 0.55); return <V>
  <Janela5 x0={420} x1={1460} a={a} id="p5j20">{janela(a, true)}</Janela5>
  <g filter="url(#t2)">
    <Ps id="p5s" a={a} k={2} x={lerp(2150, 1690, u)} y={1400 - 40 * abs(s_(a * 11)) * (1 - u)} s={2.75} {...SAM} expr={a > P.falava - 0.3 ? "fala" : "sorri"} vira={-0.6} rot={-7 * (1 - u)} maoE={[-118, -196 - 14 * s_(a * 7)]} maoD={[60, -130]} />
    <Ov id="p5o20" a={a} k={1} x={270} y={1130} s={2.2} expr="ri" vira={0.55} olho={[22, -14]} pulo={16 * abs(s_(a * 7))} maoE={[-60, -90]} maoD={[108, -200]} />
  </g>
</V>; };
// 21 — e gritava: vem ver
const c21 = (a: number) => <V>
  <FundoRaios a={a} cx={800} cy={520} />{luz(800, 600, 700, 540)}
  <g filter="url(#t2)">
    <Ps id="p5t" a={a} k={4} x={790} y={1660 - 14 * abs(s_(a * 8))} s={3.55} {...SAM} expr="clama" boca={boca(a, "I3f")} vira={0.1} incl={-4 + 3 * s_(a * 5)} maoE={[-126, -236 - 12 * s_(a * 8)]} maoD={[126, -236 + 12 * s_(a * 8)]} />
    <Ov id="p5o21" a={a} k={1} x={1640} y={1160} s={2.1} expr="ri" vira={-0.55} olho={[-22, -14]} incl={-7 + 5 * s_(a * 6)} pulo={24 * abs(s_(a * 8))} maoE={[-112, -200]} maoD={[108, -196]} />
  </g>
  <Balao x={1450} y={330} w={620} h={260} txt={["*VEM VER!*"]} tam={120} ponta={[960, 640]} s={salta(a, P.vem - 0.1, 0.22, 1.6)} />
</V>;
// 22 — um homem que sabe tudo (no meio do povo)
const c22 = (a: number) => <V>
  <Samaria38 a={a} />{luz(900, 640, 520, 500, 0.7)}
  <g filter="url(#t2)">
    {([[170, 0, 0.5], [480, 1, 0.55], [1480, 4, -0.55], [1770, 3, -0.5]] as [number, number, number][]).map(([x, n, v], i) => <Ps key={i} id={`p5u${i}`} a={a + i} k={i + 3} x={x} y={1230 - 14 * abs(s_(a * 4 + i * 1.6))} s={2.15} {...POVO35[n]} expr={a > P.homem + 0.7 + i * 0.12 ? "sorri" : "espanto"} vira={v} incl={v * 8} maoE={[-46, -130]} maoD={[46, -130]} />)}
    <Ps id="p5w" a={a} k={2} x={940} y={1370} s={2.75} {...SAM} expr="clama" boca={boca(a, "I3f")} vira={0.35 * s_(a * 2.6)} maoE={[-106, -256 - 10 * s_(a * 7)]} maoD={[106, -256 + 10 * s_(a * 7)]} />
    <Ov id="p5o22" a={a} k={1} x={1220} y={1140} s={1.6} expr="ri" vira={-0.4} olho={[-20, -20]} pulo={28 * abs(s_(a * 8))} maoE={[-108, -190]} maoD={[108, -190]} />
  </g>
  <Balao x={1420} y={250} w={820} h={290} txt={["SABE *TUDO*", "O QUE EU FIZ!"]} tam={88} ponta={[1060, 520]} s={salta(a, P.homem - 0.05, 0.22, 1.5)} />
</V>;
// 23 — muita gente acreditou: todos indo pro poço
const c23 = (a: number) => { const u = k01(a, C[22], C[23]), x0 = lerp(150, 300, u), pula = (i: number) => 22 * abs(s_(a * 7 + i * 1.3)); return <V>
  <Samaria38 a={a} />{luz(1540, 620, 500, 480, 0.75)}
  <g filter="url(#t2)">
    {[3, 0, 4].map((n, i) => <Ps key={i} id={`p5y${i}`} a={a + i} k={i + 3} x={x0 + i * 205} y={1110 - pula(i) + (i % 2) * 40} s={1.95} {...POVO35[n]} expr="sorri" vira={0.55} maoE={[-52, -130]} maoD={[92, -170]} />)}
    <Ps id="p5z" a={a} k={2} x={x0 + 680} y={1230 - pula(3)} s={2.3} {...SAM} expr="sorri" vira={0.5} maoE={[-118, -186]} maoD={[114, -196]} />
    <g transform="translate(1760 960)"><Poco38 s={1.25} a={a} balde={0.4} /></g>
    {sentado("p5j23", a, 1590, 1080, 2.5, { expr: "sorri", vira: -0.55, maoE: [-112 + 14 * s_(a * 9), -244], maoD: [50, -138] })}
    <Ov id="p5o23" a={a} k={1} x={lerp(1120, 1165, u)} y={950} s={1.55} expr="feliz" vira={0.5} olho={[20, -18]} passo={s_(a * 10)} maoE={[-70, -84]} maoD={[104, -196]} />
  </g>
</V>; };
// 24 — hoje: Bia ensaiando a oração bonita
const c24 = (a: number) => <V>
  <Sala33 janela={1600} />{luz(1600, 330, 320, 320, 0.7)}
  <g filter="url(#t2)">
    <Bia id="p5b24" a={a} k={2} x={1050} y={1620} s={3.45} expr={a % 0.9 < 0.6 ? "fala" : "olhos-fechados"} vira={-0.1 + 0.2 * s_(a * 2)} incl={5 * s_(a * 2.4)} maoE={[-70, -180]} maoD={[108, -236 - 14 * s_(a * 5)]} objE={<g><g transform="translate(26 -14)"><Papel5 s={0.72} rot={-6} /></g>{mao("#ecbd96")}</g>} />
    <Ov id="p5o24" a={a} k={1} x={380} y={1160} s={2.35} expr="surpresa" vira={0.55} olho={[22, -14]} incl={8 * s_(a * 2.4)} maoE={[-60, -90]} maoD={[104, -168]} />
  </g>
</V>;
// 25 — amassa o papel
const c25 = (a: number) => { const t = P.hist + 0.05, am = a >= t, voo = k01(a, P.hist + 0.6, C[25]), bx = lerp(930, 1500, voo), by = lerp(830, 560, voo) - 260 * s_(Math.PI * voo); return <V>
  <Sala33 janela={null} cor={["#e9e3ee", "#dcd4e4"]} />
  <g filter="url(#t2)">
    <Bia id="p5b25" a={a} k={3} x={640} y={1660} s={3.6} expr={voo > 0.1 ? "triste" : am ? "firme" : "triste"} vira={voo > 0.1 ? 0.4 : 0.15} incl={am ? -4 : 5} maoE={voo > 0 ? [-58, -130] : [-26, -196]} maoD={voo > 0 ? [lerp(40, 122, Math.min(1, voo * 3)), -232] : [34, -196]} />
    {voo <= 0 && <g transform={`translate(660 ${920 + (am ? 5 * s_(a * 40) : 0)})`}>{am ? <Bola5 s={1.9} rot={a * 60} /> : <Papel5 s={1.7} rot={3 * s_(a * 20)} />}</g>}
    <Ov id="p5o25" a={a} k={1} x={1550} y={1160} s={2.3} expr={voo >= 0.95 ? "surpresa" : "doce"} vira={-0.55} olho={[-22, lerp(4, -14, voo)]} maoE={[-116, lerp(-90, -200, voo)]} maoD={[84, lerp(-90, -200, voo)]} />
    {voo > 0 && <g transform={`translate(${bx} ${by})`}><Bola5 s={1.6} rot={voo * 500} /></g>}
  </g>
</V>; };
// 26 — ele já sabe a sua: Jesus chama pro banco
const c26 = (a: number) => { const u = suave(a, C[25], C[25] + 0.9), bate = abs(s_(a * 8)); return <V>
  <Campo27 id="p5c26" />{luz(1280, 560, 620, 520)}
  <g filter="url(#t2)">
    <g transform="translate(0 1110) scale(2.7)"><BancoLongo5 x0={300} x1={760} /></g>
    {sentado("p5j26", a, 1180, 1110, 2.7, { expr: "sorri", vira: -0.45, incl: -4, maoE: [-60, -142], maoD: [118, -132 - 26 * bate] })}
    <Bia id="p5b26" a={a} k={2} x={lerp(230, 420, u)} y={1330} s={2.6} expr={u > 0.8 ? "sorri" : "calmo"} vira={0.55} olho={[20, 4]} incl={5} maoE={[-40, -176]} maoD={[40, -176]} />
    <Ov id="p5o26" a={a} k={1} x={1730} y={1090} s={1.75} expr="feliz" vira={-0.6} olho={[-24, -8]} incl={-6 + 3 * s_(a * 6)} maoE={[-116, -150 - 20 * bate]} maoD={[60, -80]} />
  </g>
</V>; };
// 27 — e quer conversar com você
const c27 = (a: number) => { const fala = Math.floor((a - C[26]) / 0.7) % 2; return <V>
  <Campo27 id="p5c27" />{luz(960, 520, 820, 540)}
  <g filter="url(#t2)">
    <g transform="translate(0 1130) scale(3.2)"><BancoLongo5 x0={120} x1={545} /></g>
    <g transform="translate(680 1130) scale(3.2)"><BiaSentada5 id="p5b27" a={a} k={2} expr={fala ? "fala" : "sorri"} vira={0.55} incl={4} maoE={[-30, -192]} maoD={[66, -196]} objD={<g><g transform="translate(6 10)"><Copo38 s={0.55} /></g>{mao("#ecbd96")}</g>} /></g>
    {sentado("p5j27", a, 1300, 1130, 3.2, { expr: fala ? "sorri" : "fala", vira: -0.55, incl: -5 + 2 * s_(a * 3), maoE: [fala ? -62 : -100, fala ? -142 : -176], maoD: [52, -138] })}
    <Ov id="p5o27" a={a} k={1} x={1730} y={1040} s={1.7} sentada expr="feliz" vira={-0.65} olho={[-24, -14]} incl={-7 + 3 * s_(a * 4)} />
  </g>
</V>; };

const cenas = [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19, c20, c21, c22, c23, c24, c25, c26, c27];
const CAM: Record<number, ReturnType<typeof push>> = {
  0: push(1.0, 1.06, 960, 540, 960, 600), 1: push(1.0, 1.07, 960, 540, 820, 560), 2: push(1.06, 1.0), 7: push(1.0, 1.05, 960, 540, 1120, 540), 8: push(1.0, 1.05, 960, 540, 900, 540),
  13: push(1.0, 1.05, 960, 540, 800, 560), 14: push(1.0, 1.07, 960, 540, 1100, 500), 15: push(1.07, 1.0), 16: push(1.0, 1.08, 960, 540, 1100, 520), 20: push(1.0, 1.05, 960, 540, 850, 580),
};
export const PLANOS_5: Plano[] = cenas.map((cena, i) => ({
  de: C[i], cena, cam: CAM[i] ?? push(1.0, 1.04), ...(i === 0 ? { virada: true } : {}),
  ...(i === 18 ? { tremor: (a: number) => tremor(a, [C[18] + 0.04], 10, 0.3) } : {}),
}));
export const APOIO_5: Ap[] = [
  { t: P.quando, txt: "NÃO TINHA *NINGUÉM*", ate: C[3] - 0.08 },
  { t: P.copo - 0.1, txt: "NEM O *COPO*", ate: C[7] - 0.08 },
  { t: P.sabia + 0.1, txt: "ELE SABIA DE *TUDO*", ate: C[15] - 0.08 },
  { t: P.sentado - 0.1, txt: "CONTINUOU *ALI*", ate: C[16] - 0.08 },
  { t: P.largou, txt: "LARGOU O *POTE*", ate: C[18] - 0.05 },
  { t: P.acred - 0.1, txt: "MUITA GENTE *ACREDITOU*", ate: C[23] - 0.08 },
  { t: P.quer + 0.15, txt: "ELE QUER *CONVERSAR*", ate: INI.i4 - 0.15 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.02, sfx: "whoosh", forca: 0.4 }, { t: P.meio - 0.2, sfx: "pop", forca: 0.4 }, { t: C[2], sfx: "vento", forca: 0.3 },
  ...[0, 1, 2, 3, 4].map((i) => ({ t: P.cinco - 0.33 + i * 0.16, sfx: "pop", forca: 0.24 })), { t: P.povo - 0.08, sfx: "carimbo", forca: 0.35 }, { t: P.copo - 0.1, sfx: "marca_texto", forca: 0.35 },
  { t: P.me - 0.08, sfx: "pop", forca: 0.35 }, { t: P.estr - 0.15, sfx: "pop", forca: 0.35 }, ...[0, 1, 2, 3, 4].map((i) => ({ t: C[11] + 0.12 + i * 0.36, sfx: "pagina", forca: 0.25 })),
  { t: P.sabia + 0.4, sfx: "coral_brilho", forca: 0.3 }, { t: P.largou + 0.2, sfx: "baque", forca: 0.4 }, { t: C[18], sfx: "whoosh", forca: 0.55 }, { t: P.vem - 0.08, sfx: "pop", forca: 0.4 },
  { t: C[22], sfx: "coral_brilho", forca: 0.3 }, { t: P.hist + 0.05, sfx: "pagina", forca: 0.5 }, { t: P.hist + 0.6, sfx: "whoosh", forca: 0.3 }, { t: C[26], sfx: "coral_brilho", forca: 0.25 },
];
