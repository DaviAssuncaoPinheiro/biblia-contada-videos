// Ep. 35 — PARTE 5: item 3, JESUS NUNCA ESPEROU NINGUÉM MELHORAR (I3–I3f, com J2): Zaqueu, Lucas 19.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Campo27, Figueira35, FundoRaios, Jerico35, JESUS2, Mesa, Palmeira35, Pao35, Peixe35, Placa, POVO35, Rafa, Sala33, Sofa29 } from "./kit35";
import { Bagunca5, Banca5, Calendario5, Cartao5, Costas5, Escada5, Moeda5, Pilha5, Plaquinha5, Porta5, Saco5, Selo5, Zaca } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const P = {
  esperou: w("I3", "esperou"), ninguem: w("I3", "ninguém"), melhorar: w("I3", "melhorar"), pra: w("I3", "pra"), perto: w("I3", "perto."),
  zaq: w("I3b", "Zaqueu"), chefe: w("I3b", "chefe"), de: w("I3b", "de", 1), imposto: w("I3b", "imposto."), rico: w("I3b", "Rico."), e: w("I3b", "E"), porque: w("I3b", "porque"), fama: w("I3b", "fama"), mais: w("I3b", "mais."),
  baix: w("I3c", "baixinho,"), ver: w("I3c", "ver"), ai: w("I3c", "Aí"), subiu: w("I3c", "subiu"), arv: w("I3c", "árvore,"), menino: w("I3c", "menino."),
  chega: w("I3d", "chega"), olha: w("I3d", "olha"), chama: w("I3d", "chama"), nome: w("I3d", "nome."),
  j2: w("J2", "Zaqueu,"), desce: w("J2", "desce"), hoje: w("J2", "Hoje"), ficar: w("J2", "ficar"), casa: w("J2", "casa."),
  e3: w("I3e", "E"), ordem: w("I3e", "ordem."), zaq3: w("I3e", "Zaqueu"), moeda: w("I3e", "moeda."), jesus: w("I3e", "Jesus"), foi: w("I3e", "foi"), ele: w("I3e", "Ele"), mudou: w("I3e", "mudou"),
  voce: w("I3f", "Você"), falando: w("I3f", "falando:"), quando: w("I3f", "quando"), parar: w("I3f", "parar"), volto: w("I3f", "volto"), so: w("I3f", "Só"), com: w("I3f", "com", 2), e4: w("I3f", "é"), chega4: w("I3f", "chega"),
};
const C = {
  p2: D(P.pra - 0.08), p3: D(P.zaq - 0.08), p4: D(P.de - 0.08), p5: D(P.e - 0.08), p6: D(P.porque - 0.08),
  p7: D(P.baix - 0.57), p8: D(P.ai - 0.08), p9: D(P.subiu - 0.08), p10: D(P.chega - 0.43), p11: D(P.olha - 0.08),
  p12: D(P.j2 - 0.08), p13: D(P.hoje - 0.08), p14: D(P.e3 - 0.08), p15: D(P.zaq3 - 0.08), p16: D(P.jesus - 0.08), p17: D(P.ele - 0.08),
  p18: D(P.voce - 0.08), p19: D(P.quando - 0.08), p20: D(P.so - 0.08), p21: D(P.e4 - 0.08),
};
const T5: React.FC<{ x: number; y: number; t: number; c?: string; rot?: number; s?: number; children: string }> = ({ x, y, t, c = L, rot = 0, s = 1, children }) => <text transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fontFamily={FONTE.titulo} fontSize={t} fill={c} stroke="#fffaf0" strokeWidth={14} paintOrder="stroke" textAnchor="middle">{children}</text>;

// ---------------------------------------------------------------- P1 — escada "melhora primeiro" e a porta das exigências
const c1 = (a: number) => { const k = 1 + 3.4 * k01(a, INI.i3, P.esperou + 0.35), q = 3 * k01(a, P.ninguem - 0.2, P.melhorar + 0.4); return <V>
  <Campo27 id="p51" />
  <g filter="url(#t2)">
    <g transform="translate(860 1010)"><Escada5 k={k} q={q} /></g>
    <Bia id="p51b" a={a} x={590} y={1200} s={2.2} expr={a > P.ninguem ? "triste" : "espanto"} vira={0.6} olho={[16, -14]} incl={-6} maoE={[-60, -110]} maoD={[30, -190]} />
    <Ov id="p51o" a={a} k={1} x={300} y={1230} s={2.05} expr={a > P.ninguem ? "triste" : "surpresa"} vira={0.6} olho={[22, -16]} maoE={[-60, -80]} maoD={[108, -172 + 6 * s_(a * 6)]} />
  </g>
  <Placa x={1110} y={190} w={700} rot={-2} linhas={[["MELHORA", 110], ["*PRIMEIRO*", 124]]} s={salta(a, INI.i3 + 0.15, 0.3, 1.2)} />
</V>; };
// ---------------------------------------------------------------- P2 — Jesus passa por fora da escada e chega direto
const c2 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, C.p2, P.perto + 0.3)), x = lerp(1750, 1170, k), y = 1390 - 16 * abs(s_(a * 11)) * (1 - k); return <V>
  <Campo27 id="p52" />
  <g filter="url(#t2)">
    <g transform="translate(1240 850) scale(0.62)"><Escada5 k={4.4} q={3} /></g>
    <Bia id="p52b" a={a} x={640} y={1390} s={2.7} expr={k > 0.75 ? "sorri" : "espanto"} vira={0.6} olho={[20, -4]} maoE={[-70, -130]} maoD={[k > 0.75 ? 100 : 60, -170]} />
    <Ps id="p52j" a={a} k={2} x={x} y={y} s={2.75} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-120, -184]} maoD={[62, -110]} />
    <Ov id="p52o" a={a} k={1} x={230} y={1260} s={2.0} expr="ri" pulo={22 * abs(s_(a * 9))} vira={0.6} maoE={[-96, -190]} maoD={[96, -190]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — a banca de imposto: ZAQUEU carimba
const c3 = (a: number) => { const bate = abs(s_(a * 6)), e = salta(a, P.zaq - 0.05, 0.3, 1.3); return <V>
  <Jerico35 a={a} px={520} />
  <g filter="url(#t2)">
    <Zaca id="p53z" a={a} x={1180} y={1200} s={2.7} expr="sorri" vira={-0.2} incl={3 * s_(a * 3)} maoE={[-96, -150]} maoD={[96, -176 - 60 * bate]} objD={<Selo5 />} />
    <Banca5 x0={640} x1={1900} y={830} />
    <path d="M820 812 L1020 806 L1028 838 L826 842 Z" fill="#fffaf0" stroke={L} strokeWidth={5} />
    <g transform="translate(1680 830)"><Pilha5 n={6 + 16 * k01(a, C.p3, C.p4)} s={1.2} /></g>
    <g transform={`translate(1190 ${955}) scale(${e})`}><path d="M-250 -78 L248 -84 L254 78 L-244 84 Z" fill="#fffaf0" stroke={L} strokeWidth={8} strokeLinejoin="round" /><text y={46} fontFamily={FONTE.titulo} fontSize={136} fill="#c8392b" textAnchor="middle">ZAQUEU</text></g>
    <Ov id="p53o" a={a} k={1} x={330} y={1250} s={2.35} expr="surpresa" vira={0.6} olho={[24, -8]} incl={4} maoE={[-60, -90]} maoD={[108, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — RICO: a pilha cresce
const c4 = (a: number) => { const n = 24 + 84 * suave(a, C.p4, P.rico + 0.45); return <V>
  <FundoRaios a={a} cx={1250} cy={620} />
  <g filter="url(#t2)">
    <Zaca id="p54z" a={a} x={720} y={1620} s={3.6} expr={a > P.rico ? "sorri" : "fala"} vira={0.3} olho={[14, -6]} incl={-4 + 2 * s_(a * 5)} maoE={[-70, -130]} maoD={[100, -232 + 8 * s_(a * 9)]} objD={<Moeda5 x={18} y={-24} s={1.1} g={a * 4} />} />
    <g transform="translate(1330 1130)"><Pilha5 n={n} cols={5} s={1.45} /></g>
    <Ov id="p54o" a={a} k={1} x={1740} y={1210} s={2.1} expr="surpresa" vira={-0.6} olho={[-20, -18]} incl={-8} maoE={[-104, -176]} maoD={[56, -100]} />
  </g>
  {a > P.rico && <Brilhos a={a} pts={[[1100, 330, 34], [1560, 300, 26], [1600, 620, 30]]} />}
</V>; };
// ---------------------------------------------------------------- P5 — a cidade não gostava dele: cochicho de braços cruzados
const c5 = (a: number) => <V>
  <Jerico35 a={a} px={1500} />
  <g filter="url(#t2)">
    {[[0, 390, 9, 0.5], [3, 880, -7, -0.4], [4, 1350, -10, -0.5]].map(([i, x, r, v], n) => <Ps key={n} id={`p55p${n}`} a={a + n} k={n} x={x} y={1330} s={2.55} rot={r * suave(a, C.p5 + n * 0.1, C.p5 + 0.7)} {...POVO35[i]} expr={a > P.e + 0.6 && n === 1 ? "fala" : "firme"} vira={v} olho={[v * 30, 4]} maoE={[34, -158]} maoD={[-34, -146]} />)}
    <Ov id="p55o" a={a} k={1} x={1690} y={1270} s={2.0} expr="triste" vira={-0.6} olho={[-22, -6]} incl={-6} maoE={[-70, -150]} maoD={[50, -90]} />
  </g>
  {[["psst...", 700, 380, -8], ["é ELE...", 1220, 330, 7]].map(([t, x, y, r], i) => <T5 key={i} x={x as number} y={(y as number) + 8 * s_(a * 6 + i)} t={84} rot={r as number} s={salta(a, P.e + 0.25 + i * 0.55, 0.22, 1.8)}>{t as string}</T5>)}
</V>;
// ---------------------------------------------------------------- P6 — fama de cobrar a mais: puxa a moeda
const c6 = (a: number) => { const g = 16 * s_(a * 13), puxa = suave(a, P.mais - 0.1, P.mais + 0.2), hx = 990 + g + 60 * puxa; return <V>
  <Sala33 janela={null} cor={["#d6ecea", "#c6e2e0"]} />
  <g filter="url(#t2)">
    <Zaca id="p56z" a={a} x={1360 + g + 40 * puxa} y={1180} s={2.35} rot={6} expr="sorri" vira={-0.5} maoE={[(hx + 55 - (1360 + g + 40 * puxa)) / 2.35, -188]} maoD={[80, -140]} />
    <Ps id="p56p" a={a} k={3} x={610 + g * 0.5} y={1250} s={2.55} {...POVO35[5]} rot={-6 + 9 * puxa} expr={puxa > 0.5 ? "espanto" : "triste"} vira={0.5} maoE={[-70, -130]} maoD={[(hx - 55 - (610 + g * 0.5)) / 2.55, -200]} />
    <Banca5 x0={1080} x1={2000} y={880} />
    <g transform="translate(1640 880)"><Pilha5 n={18 + (puxa > 0.8 ? 3 : 0)} s={1.1} /></g>
    <Moeda5 x={hx} y={742} s={2.5} g={0.5 * s_(a * 5)} />
    <Ov id="p56o" a={a} k={1} x={280} y={1280} s={1.95} expr="triste" vira={0.6} olho={[22, -10]} maoE={[-60, -90]} maoD={[104, -168]} />
  </g>
  <Placa x={1370} y={210} w={780} rot={3} linhas={[["TAXA *+ TAXA*", 120]]} s={salta(a, P.fama - 0.05, 0.25)} />
</V>; };
// ---------------------------------------------------------------- P7 — baixinho: a muralha de costas, só o turbante aparece
const c7 = (a: number) => { const t0 = C.p7 + 0.15, pula = a < t0 ? 0 : abs(s_((a - t0) * Math.PI / 0.68)), y = 1180 - 390 * pula; return <V>
  <Jerico35 a={a} px={1450} />
  <g filter="url(#t2)">
    <Zaca id="p57z" a={a} x={1020} y={y} s={1.75} torto={6 * s_(a * 9)} expr={a > P.ver ? "triste" : "espanto"} maoE={[-96, -240]} maoD={[96, -240]} />
    {[[430, "#7fa36b", undefined, 0], [720, "#c98aa0", "#f3dfe4", 24], [990, "#e0905a", "#fbf2de", 0], [1270, "#7fb3c8", undefined, 18], [1550, "#f2c063", "#bfd9c4", 4], [1830, "#b98bb0", undefined, 20]].map(([x, t, v, dy], i) => <g key={i} transform={`translate(${x} ${1200 + (dy as number)}) rotate(${1.5 * s_(a * 2 + i)}) scale(2.3)`}><Costas5 tunica={t as string} veu={v as string | undefined} cabelo={["#4a2f1f", "#2f2119", "#cfc8bd"][i % 3]} /></g>)}
    <Ov id="p57o" a={a} k={1} x={250} y={1240} s={2.0} expr={a > P.ver ? "triste" : "surpresa"} pulo={26 * pula} vira={0.6} olho={[22, -20]} maoE={[-60, -90]} maoD={[108, -186]} />
  </g>
  {a > P.ver - 0.1 && <T5 x={1330} y={230} t={130} c="#c8392b" rot={6} s={salta(a, P.ver - 0.1, 0.25, 2)}>CADÊ?!</T5>}
</V>; };
// ---------------------------------------------------------------- P8 — corre com a capa voando
const c8 = (a: number) => { const k = k01(a, C.p8, C.p9), x = lerp(820, 1240, k), q = abs(s_(a * 13)), y = 1230 - 46 * q; return <V>
  <g transform={`translate(${-260 * k} 0)`}><Jerico35 a={a} px={700} /><g transform="translate(1900 900)"><Palmeira35 a={a} s={1.5} /></g></g>
  <g filter="url(#t2)">
    <g transform={`translate(${x} ${y}) rotate(12) scale(2.6)`}><path d={`M-20 -236 Q-110 ${-270 + 18 * s_(a * 15)} -196 ${-226 + 24 * s_(a * 15 + 1)} Q-160 -190 -188 ${-116 + 22 * s_(a * 15 + 2)} Q-110 -130 -40 -96 Z`} fill="#e0a93a" stroke={L} strokeWidth={4} strokeLinejoin="round" /></g>
    <Zaca id="p58z" a={a} x={x} y={y} s={2.6} rot={12} manto={undefined} torto={-14 + 8 * s_(a * 13)} expr="sorri" vira={0.5} maoE={[-100, -150 - 40 * q]} maoD={[104, -210 + 50 * q]} />
    <Ov id="p58o" a={a} k={1} x={lerp(230, 560, k)} y={1280} s={1.9} rot={10} pulo={40 * abs(s_(a * 13 + 1.5))} expr="surpresa" vira={0.6} maoE={[-90, -140]} maoD={[104, -160]} />
  </g>
  <Poeira a={a} de={C.p8} x={x - 180} y={1050} s={1.8} />
  <g stroke="#fffaf0" strokeWidth={16} strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const u = (a * 3 + i * 0.27) % 1; return <path key={i} d={`M${x - 420 - u * 220} ${520 + i * 110} l-180 0`} opacity={1 - u} />; })}</g>
</V>; };
// ---------------------------------------------------------------- P9 — sobe na figueira atrapalhado, a ovelhinha empurra
const c9 = (a: number) => { const k = suave(a, C.p9 + 0.1, P.arv + 0.55), sobe = k + 0.05 * s_(a * 14) * (1 - k), fy = lerp(840, 660, sobe), nele = a > P.menino - 0.15; return <V>
  <Jerico35 a={a} px={330} />
  <g filter="url(#t2)">
    <g transform="translate(1100 1200)"><Figueira35 parte="tras" a={a} s={1.25} /></g>
    <Zaca id="p59z" a={a} x={1340} y={fy} s={1.6} rot={11 * s_(a * 11) * (1 - k * 0.8)} torto={24 - 6 * s_(a * 6)} expr={nele ? "sorri" : "espanto"} vira={nele ? -0.5 : 0.2} maoE={[-86, nele ? -150 : -250 + 24 * s_(a * 12)]} maoD={[86, nele ? -240 : -250 - 24 * s_(a * 12)]} />
    <Ov id="p59o" a={a} k={1} x={1455} y={1320 - (840 - fy) * 0.7} s={2.3} pulo={k < 0.95 ? 14 * abs(s_(a * 14)) : 0} expr={nele ? "ri" : "firme"} vira={-0.2} olho={[-4, -24]} maoE={[-74, -232]} maoD={[nele ? 112 : 96, nele ? -150 : -186]} />
  </g>
  {!nele && <g stroke={L} strokeWidth={8} fill="none" strokeLinecap="round">{[-1, 1].map((l) => <path key={l} d={`M${1340 + l * 180} ${fy - 260} q${l * 40} -20 ${l * 60} 10 M${1340 + l * 180} ${fy - 200} q${l * 30} -4 ${l * 56} 22`} />)}</g>}
</V>; };
// ---------------------------------------------------------------- P10 — a multidão chega com Jesus debaixo da árvore
const c10 = (a: number) => { const k = Easing.out(Easing.quad)(k01(a, C.p10, P.olha - 0.1)), jx = lerp(380, 1070, k), q = (f: number) => 12 * abs(s_(a * 9 + f)) * (1 - k); return <V>
  <Jerico35 a={a} px={520} />
  <g filter="url(#t2)">
    <g transform="translate(1340 1010)"><Figueira35 parte="tras" a={a} /></g>
    <Zaca id="p510z" a={a} x={1530} y={510} s={1.05} torto={14} expr="espanto" vira={-0.6} olho={[-20, 16]} maoE={[-90, -170]} maoD={[80, -150]} />
    <g transform="translate(1340 1010)"><Figueira35 parte="frente" a={a} /></g>
    {[1, 0, 4, 3].map((i, n) => <Ps key={i} id={`p510p${i}`} a={a + n} x={jx - 760 + n * 185 + (n > 1 ? 40 : 0)} y={1030 + (n % 2) * 30 - q(n)} s={1.35} {...POVO35[i]} expr={n % 2 ? "fala" : "sorri"} vira={0.5} />)}
    <Ps id="p510j" a={a} k={2} x={jx} y={1180 - q(2)} s={1.9} {...JESUS2} expr="sorri" vira={0.3} maoE={[-70, -120]} maoD={[86, -140]} />
    <Ov id="p510o" a={a} k={1} x={1730} y={1190} s={1.85} expr="feliz" vira={-0.5} olho={[-10, -24]} incl={-6} maoE={[-84, -206]} maoD={[60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — por cima do ombro: Jesus olha pra cima, Zaqueu congela atrás da folha; "ZAQUEU!"
const c11 = (a: number) => { const sobe = suave(a, C.p11 + 0.05, C.p11 + 0.45), tr = a > P.chama ? 3 * s_(a * 40) : 0, b = salta(a, P.chama - 0.05, 0.22, 1.9); return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#bfe0ec" />
  <g filter="url(#t2)">
    <g transform="translate(800 1530) scale(1.7)"><Figueira35 parte="tras" a={a} /></g>
    <g transform={`translate(${tr} 0)`}><Zaca id="p511z" a={a} x={1130} y={730} s={1.75} torto={12} expr="espanto" vira={-0.5} olho={[-18, 18]} maoE={[-50, -160]} maoD={[lerp(90, 20, sobe), lerp(-140, -236, sobe)]} />
      <g transform={`translate(1208 ${lerp(720, 300, sobe)}) rotate(${-14 + 2 * s_(a * 6)}) scale(1.05)`}><path d="M0 -118 C96 -80 100 40 0 112 C-100 40 -96 -80 0 -118 Z" fill="#7fa35b" stroke={L} strokeWidth={6} /><path d="M0 -100 L0 136 M0 -50 L44 -76 M0 -8 L56 -36 M0 -30 L-48 -62 M0 24 L-54 -4" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g></g>
    <g transform="translate(800 1530) scale(1.7)"><Figueira35 parte="frente" a={a} /></g>
    <g transform={`translate(330 ${1560 - 30 * suave(a, C.p11, P.chama)}) rotate(${5 * suave(a, C.p11, P.olha + 0.6)}) scale(2.8)`}><Costas5 tunica="#fffaf0" cabelo="#7a4a2b" manto="#c2513a" halo /></g>
    <Ov id="p511o" a={a} k={1} x={1680} y={1250} s={2.15} expr="surpresa" vira={-0.6} olho={[-22, -18]} incl={-7} maoE={[-100, -186]} maoD={[50, -96]} />
  </g>
  <Balao x={520} y={390} w={640} h={230} txt={["*ZAQUEU!*"]} tam={140} ponta={[390, 600]} s={b} rot={-3} />
</V>; };
// ---------------------------------------------------------------- P12 — close de Jesus sorrindo: DESCE DEPRESSA!
const c12 = (a: number) => <V>
  <FundoRaios a={a} cx={1190} cy={520} />
  <g filter="url(#t2)">
    {[[1820, 130, 2.1], [1600, -40, 1.8], [1900, 420, 1.3]].map(([x, y, r], i) => <path key={i} transform={`translate(${x + 8 * s_(a * 1.6 + i)} ${y}) scale(${r})`} d="M-100 20 Q-130 -40 -70 -60 Q-60 -110 0 -96 Q60 -116 78 -60 Q134 -40 100 20 Q90 64 30 52 Q-10 78 -44 54 Q-96 62 -100 20 Z" fill={i % 2 ? "#9fbf7a" : "#8fb36b"} stroke={L} strokeWidth={6 / r} />)}
    <Ps id="p512j" a={a} k={2} x={1220} y={1540} s={3.5} {...JESUS2} expr={a > P.desce + 0.5 ? "sorri" : "fala"} vira={0.2} olho={[8, -18]} incl={-4 + 1.5 * s_(a * 3)} maoE={[-100, -150]} maoD={[114, -206 + 14 * s_(a * 6)]} />
    <Ov id="p512o" a={a} k={1} x={360} y={1300} s={2.25} expr="ri" pulo={18 * abs(s_(a * 8))} vira={0.6} olho={[20, -18]} maoE={[-90, -170]} maoD={[100, -184]} />
  </g>
  <Balao x={520} y={440} w={730} h={360} txt={["DESCE", "*DEPRESSA!*"]} tam={140} ponta={[990, 640]} s={salta(a, P.desce - 0.15, 0.25, 1.6)} rot={-2} />
</V>;
// ---------------------------------------------------------------- P13 — "hoje eu vou ficar na sua casa": Zaqueu quase cai de alegria
const c13 = (a: number) => { const g = salta(a, P.ficar, 0.3, 1.6), bal = 9 * s_(a * 12) - 26 * g; return <V>
  <Jerico35 a={a} px={1250} />
  <g filter="url(#t2)">
    <g transform="translate(560 1410) scale(1.3)"><Figueira35 parte="tras" a={a} /></g>
    <Zaca id="p513z" a={a} x={820} y={760} s={1.85} rot={bal} torto={-20 + 10 * s_(a * 9)} expr="sorri" vira={0.4} maoE={[-110, -240 + 26 * s_(a * 15)]} maoD={[110, -240 - 26 * s_(a * 15)]} />
    <g transform="translate(560 1410) scale(1.3)"><Figueira35 parte="frente" a={a} /></g>
    <Ps id="p513j" a={a} k={2} x={1620} y={1450} s={2.45} {...JESUS2} expr="sorri" vira={-0.4} olho={[-18, -16]} maoE={[-114, -212]} maoD={[60, -110]} />
    <Ov id="p513o" a={a} k={1} x={330} y={1280} s={2.0} expr="medo" vira={0.6} olho={[18, -20]} rot={4 * s_(a * 9)} maoE={[-112, -168]} maoD={[118, -188]} />
  </g>
  <Balao x={1420} y={300} w={800} h={340} txt={["HOJE EU VOU FICAR", "*NA SUA CASA!*"]} tam={96} ponta={[1600, 610]} s={salta(a, C.p13, 0.22, 1.5)} rot={2} />
</V>; };
// ---------------------------------------------------------------- P14 — olha a ordem: 1 Jesus foi, 2 Zaqueu mudou
const c14 = (a: number) => { const e1 = salta(a, C.p14 + 0.02, 0.3, 1.3), e2 = salta(a, P.ordem - 0.15, 0.3, 1.3); return <V>
  <FundoRaios a={a} cx={960} cy={500} />
  <g filter="url(#t2)">
    <g transform={`translate(${lerp(-400, 480, e1)} 590) rotate(${-2 + s_(a * 3)})`}><Cartao5 id="p5c1" n={1} txt="JESUS FOI" cor="#d8ecc4"><Ps id="p514j" a={a} x={0} y={450} s={1.5} {...JESUS2} expr="sorri" vira={0.4} maoD={[90, -170]} /></Cartao5></g>
    <g transform={`translate(${lerp(2320, 1440, e2)} 590) rotate(${2 - s_(a * 3)})`}><Cartao5 id="p5c2" n={2} txt="ZAQUEU MUDOU" cor="#fbe0a8"><Zaca id="p514z" a={a} x={0} y={450} s={1.5} expr="sorri" vira={-0.3} maoD={[86, -190]} objD={<Moeda5 x={18} y={-18} s={0.9} g={a * 5} />} /></Cartao5></g>
    <Ov id="p514o" a={a} k={1} x={960} y={1220} s={2.05} expr="fala" vira={a < P.ordem - 0.1 ? -0.5 : 0.5} maoE={a < P.ordem - 0.1 ? [-112, -180] : [-60, -90]} maoD={a < P.ordem - 0.1 ? [60, -90] : [112, -180]} />
  </g>
  <T5 x={1150} y={180} t={116} rot={-2} s={salta(a, P.ordem - 0.25, 0.25, 1.6)}>OLHA A ORDEM</T5>
</V>; };
// ---------------------------------------------------------------- P15 — o jantar: o saco de moedas ainda fechado
const c15 = (a: number) => { const olha = a > P.moeda - 0.35; return <V>
  <Sala33 janela={1620} />
  <g filter="url(#t2)">
    <Ps id="p515j" a={a} k={2} x={650} y={1150} s={2.6} {...JESUS2} expr="sorri" vira={0.45} incl={2 * s_(a * 2.4)} maoE={[-76, -140]} maoD={[92, -158 - 14 * abs(s_(a * 4))]} />
    <Zaca id="p515z" a={a} x={1230} y={1150} s={2.3} expr={olha ? "espanto" : "sorri"} vira={olha ? 0.6 : -0.5} olho={olha ? [22, 12] : [-18, -4]} incl={olha ? 7 : -3 + 2 * s_(a * 5)} maoE={[-70, -150 - 16 * abs(s_(a * 5))]} maoD={[86, -150]} />
    <Mesa x0={360} x1={1860} y0={810} />
    <g transform="translate(720 822)"><Pao35 s={1.2} /></g><g transform="translate(950 796)"><ellipse cy={20} rx={130} ry={24} fill="#fffaf0" stroke={L} strokeWidth={5} /><Peixe35 s={1.1} /></g><g transform="translate(1090 822)"><Pao35 s={0.9} /></g>
    <g transform="translate(1620 830)"><Saco5 s={1.25} rot={olha ? 3 * s_(a * 22) : 0} /></g>
    <Ov id="p515o" a={a} k={1} x={330} y={1230} s={1.9} expr={olha ? "surpresa" : "feliz"} vira={0.6} olho={[22, -6]} maoE={[-50, -100]} maoD={[108, -140]} objD={<g transform="translate(16 6)"><Pao35 s={0.62} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — Jesus foi primeiro
const c16 = (a: number) => { const e = salta(a, P.foi - 0.15, 0.28, 1.6); return <V>
  <Sala33 janela={null} cor={["#e3eed2", "#d3e3be"]} />
  <g filter="url(#t2)">
    <Ps id="p516j" a={a} k={2} x={700} y={1500} s={3.25} {...JESUS2} expr="sorri" vira={0.3} incl={2 * s_(a * 3)} maoE={[-80, -130]} maoD={[120, -190]} />
    <g transform={`translate(1430 480) rotate(3) scale(${e})`}><Cartao5 id="p5c3" n={1} txt="JESUS FOI" cor="#d8ecc4" h={440}><T5 x={0} y={60} t={120} c="#c8392b">PRIMEIRO</T5><path d="M-190 130 L170 130 M110 80 L180 130 L110 180" stroke={L} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Cartao5></g>
    <Ov id="p516o" a={a} k={1} x={1430} y={1270} s={1.95} expr="ri" pulo={16 * abs(s_(a * 8))} vira={-0.3} maoE={[-96, -200]} maoD={[96, -200]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — só depois ele muda: abre o saco e devolve
const c17 = (a: number) => { const voa = (i: number) => k01(a, C.p17 + 0.08 + i * 0.13, C.p17 + 0.55 + i * 0.13); return <V>
  <Sala33 janela={null} />
  <g filter="url(#t2)">
    <Ps id="p517a" a={a} k={1} x={330} y={1300} s={2.3} {...POVO35[3]} expr="espanto" vira={0.5} maoE={[-70, -130]} maoD={[104, -186]} />
    <Ps id="p517b" a={a} k={3} x={1590} y={1300} s={2.3} {...POVO35[4]} expr="espanto" vira={-0.5} maoE={[-104, -186]} maoD={[70, -130]} />
    <Zaca id="p517z" a={a} x={960} y={1240} s={2.4} expr="sorri" vira={0.4 * s_(a * 6)} maoE={[-64, -140]} maoD={[64, -140]} />
    <g transform="translate(960 978)"><Saco5 s={1.2} aberto rot={5 * s_(a * 9)} /></g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const k = voa(i), l = i % 2 ? 1 : -1; return k <= 0 ? null : <Moeda5 key={i} x={lerp(960, l < 0 ? 570 : 1350, k)} y={lerp(790, 870, k) - 330 * s_(Math.PI * k) + (i >> 1) * 6} s={1.9} g={a * 8 + i} />; })}
    <Ov id="p517o" a={a} k={1} x={640} y={1300} s={1.75} expr="ri" pulo={30 * abs(s_(a * 9))} vira={0.5} maoE={[-96, -190]} maoD={[92, -196]} />
  </g>
  <Placa x={1300} y={190} w={880} rot={2} linhas={[["2 · ZAQUEU *MUDOU*", 100]]} s={salta(a, P.mudou - 0.15, 0.22)} />
  <g transform="translate(1730 1020) rotate(-2)"><path d="M-130 -38 L130 -42 L132 36 L-128 40 Z" fill="#fffaf0" stroke={L} strokeWidth={5} /><text y={19} fontFamily={FONTE.titulo} fontSize={54} fill={L} textAnchor="middle">LUCAS 19</text></g>
</V>; };
// ---------------------------------------------------------------- P18 — hoje: "segunda eu volto" empurrada no calendário
const c18 = (a: number) => { const u = suave(a, P.falando - 0.2, P.falando + 0.1) * 0.5 + suave(a, P.falando + 0.45, P.falando + 0.7) * 0.5, hx = lerp(92, 134, u), px = 530 + hx * 2.4 + 14; return <V>
  <Sala33 janela={null} cor={["#e7dbe6", "#dacbd9"]} />
  <g filter="url(#t2)">
    <g transform="translate(1300 520)"><Calendario5 /></g>
    <g transform="translate(540 1150) scale(1.75)"><Sofa29 parte="tras" /></g>
    <Rafa id="p518r" a={a} x={530} y={1250} s={2.4} expr={u > 0.9 ? "sorri" : "calmo"} vira={0.45} olho={[18, 0]} incl={-4} maoE={[-70, -130]} maoD={[hx, -228]} />
    <g transform="translate(540 1150) scale(1.75)"><Sofa29 parte="frente" pernas="#4f6d8f" bate={4 * s_(a * 6)} /></g>
    <g transform={`translate(${px} 690) rotate(${3 * u})`}><Plaquinha5 /></g>
    <Ov id="p518o" a={a} k={1} x={1670} y={1230} s={1.95} expr="triste" vira={-0.6} olho={[-22, -12]} incl={-7} maoE={[-84, -104]} maoD={[60, -96]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — se arruma no espelho pra "ficar pronto"
const c19 = (a: number) => { const q = s_(a * 9), ok = a > P.volto - 0.1, n = k01(a, P.parar, P.volto); return <V>
  <Sala33 janela={null} cor={["#d6ecea", "#c6e2e0"]} />
  <g filter="url(#t2)">
    <ellipse cx={1020} cy={520} rx={430} ry={540} fill="#a86b3c" stroke={L} strokeWidth={9} />
    <clipPath id="p5esp"><ellipse cx={1020} cy={520} rx={384} ry={494} /></clipPath><ellipse cx={1020} cy={520} rx={384} ry={494} fill="#e4f4f8" stroke={L} strokeWidth={6} />
    <g clipPath="url(#p5esp)"><path d={`M${660 + 30 * q} 300 L820 90 M${720 + 30 * q} 420 L790 320`} stroke="#fff" strokeWidth={26} strokeLinecap="round" />
      <Rafa id="p519r" a={a} x={1060} y={1420} s={2.8} expr={ok ? "triste" : "firme"} vira={0.25 * s_(a * 3)} incl={5 * s_(a * 3)} maoE={ok ? [-22, -216] : [-90, -140]} maoD={[ok ? 26 : 80, ok ? -212 : -268 + 14 * q]} objD={ok ? undefined : <g transform="translate(-6 -12) rotate(-20)"><path d="M-30 -8 L30 -8 L30 6 L-30 6 Z M-24 6 l0 18 M-12 6 l0 18 M0 6 l0 18 M12 6 l0 18 M24 6 l0 18" fill="#e2705a" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>} /></g>
    <g transform="translate(330 1550) scale(2.7)"><Costas5 tunica="#e0905a" cabelo="#2f2119" curto /></g>
    <Ov id="p519o" a={a} k={1} x={1650} y={1260} s={2.15} expr={ok ? "surpresa" : "feliz"} vira={-0.6} olho={[-22, -6]} maoE={[-108, -160]} maoD={[50, -90]} objE={<g transform="translate(-10 -20)"><path d="M-22 -20 L22 -20 L26 40 L-26 40 Z M-10 -40 L10 -40 L10 -20 L-10 -20 Z" fill="#9fccdd" stroke={L} strokeWidth={5} strokeLinejoin="round" /></g>} />
  </g>
  <g transform="translate(1680 380)" filter="url(#t2)"><circle r={130} fill="#fffaf0" stroke={L} strokeWidth={12} /><path d={`M0 0 L${80 * s_(n * 12.5 + a)} ${-80 * Math.cos(n * 12.5 + a)}`} stroke={L} strokeWidth={14} strokeLinecap="round" /><path d={`M0 0 L${54 * s_(n * 3 + 1)} ${-54 * Math.cos(n * 3 + 1)}`} stroke="#c8392b" strokeWidth={16} strokeLinecap="round" /></g>
  {ok && <T5 x={1560} y={190} t={96} c="#c8392b" rot={5} s={salta(a, P.volto - 0.1, 0.25, 1.8)}>QUASE...</T5>}
</V>; };
// ---------------------------------------------------------------- P20 — toc toc: Jesus já está na porta
const c20 = (a: number) => { const b = abs(s_(a * 11)) * (a < P.com + 0.45 ? 1 : 0); return <V>
  <Campo27 id="p520" />
  <g filter="url(#t2)">
    <path d="M250 1010 L250 140 L1240 140 L1240 1010 Z" fill="#f6dba0" stroke={L} strokeWidth={8} /><path d="M200 160 L750 -110 L1290 160 Z" fill="#c8674c" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <g transform="translate(700 1010) scale(0.9)"><Porta5 /></g>
    <Ps id="p520j" a={a} k={2} x={1200} y={1200} s={2.55} {...JESUS2} expr="sorri" vira={-0.15} incl={-3 + 2 * s_(a * 3)} maoE={[-122 + 22 * b, -212]} maoD={[70, -110]} />
    <Ov id="p520o" a={a} k={1} x={1690} y={1250} s={2.1} expr="ri" pulo={14 * abs(s_(a * 7))} vira={-0.6} olho={[-20, -10]} maoE={[-112, -170]} maoD={[60, -100]} />
  </g>
  {[0, 1].map((i) => <T5 key={i} x={560 + i * 270} y={400 + i * 110} t={150} c="#c8392b" rot={i ? 8 : -9} s={salta(a, C.p20 + 0.08 + i * 0.3, 0.22, 2)}>TOC</T5>)}
</V>; };
// ---------------------------------------------------------------- P21 — Rafa abre todo desarrumado e Jesus entra
const c21 = (a: number) => { const k = suave(a, C.p21 + 0.15, P.chega4 + 0.4), feliz = a > P.chega4 - 0.05; return <V>
  <Sala33 janela={null} />
  <g filter="url(#t2)">
    <g transform="translate(1310 1040)"><Porta5 abre /></g>
    <Ps id="p521j" a={a} k={2} x={lerp(1440, 1170, k)} y={1330 - 14 * abs(s_(a * 9)) * (1 - k)} s={2.5} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-116, -180]} maoD={[70, -120]} />
    <Rafa id="p521r" a={a} x={560} y={1330} s={2.5} rot={-4} tunica="#a9cfe0" expr={feliz ? "sorri" : "espanto"} vira={0.5} incl={-6} maoE={[-60, -270 + 8 * s_(a * 8)]} maoD={[104, -170]} frente={<g transform="rotate(-6 0 -246)"><Bagunca5 a={a} /></g>} />
    <Ov id="p521o" a={a} k={1} x={880} y={1290} s={1.75} expr="ri" pulo={feliz ? 34 * abs(s_(a * 9)) : 0} vira={0.3} maoE={[-94, -190]} maoD={[94, -190]} />
  </g>
  {a > P.chega4 && <Impacto a={a} de={P.chega4} x={960} y={200} r={470} n={12} />}
  <Placa x={1050} y={200} w={720} rot={-2} linhas={[["ELE CHEGA", 116], ["*PRIMEIRO*", 150]]} s={salta(a, P.chega4 - 0.08, 0.22)} />
</V>; };

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.05, 960, 540, 1200, 520), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 1180, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1100, 600), cena: c4 },
  { de: C.p5, cam: push(1.06, 1.0), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.07, 960, 540, 990, 700), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04, 960, 540, 1020, 480), cena: c7 },
  { de: C.p8, cam: push(1.02, 1.05), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.03, 960, 540, 1340, 520), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1300, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 900, 460), tremor: (a) => tremor(a, [P.chama + 0.02], 9, 0.3), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 1150, 520), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04, 960, 540, 900, 500), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.03), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.07, 960, 540, 1350, 640), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c16 },
  { de: C.p17, cam: push(1.04, 1.0), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 1000, 620), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1040, 520), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.04, 960, 540, 960, 600), cena: c21 },
];
export const APOIO_5: Ap[] = [
  { t: P.perto - 0.2, txt: "ELE CHEGA *PERTO*", ate: C.p3 - 0.1 },
  { t: P.rico - 0.05, txt: "E MUITO *RICO*", ate: C.p5 - 0.1 },
  { t: P.baix - 0.05, txt: "ELE ERA *BAIXINHO*", ate: P.ver - 0.15 },
  { t: P.menino - 0.15, txt: "QUE NEM *MENINO*", ate: C.p10 - 0.1 },
  { t: P.moeda - 0.6, txt: "NEM UMA *MOEDA*", ate: C.p16 - 0.1 },
  { t: P.parar - 0.3, txt: "QUANDO EU *PARAR...*", ate: P.volto - 0.2 },
];
export const SFX_5: Sfx[] = [
  { t: INI.i3 + 0.15, sfx: "baque", forca: 0.4 }, { t: P.ninguem, sfx: "pop", forca: 0.3 }, { t: P.perto, sfx: "ding", forca: 0.35 },
  { t: P.zaq, sfx: "carimbo", forca: 0.4 }, { t: P.imposto, sfx: "carimbo", forca: 0.4 }, { t: P.rico, sfx: "ding", forca: 0.45 }, { t: P.e + 0.25, sfx: "pop", forca: 0.3 }, { t: P.e + 0.8, sfx: "pop", forca: 0.3 }, { t: P.mais, sfx: "pop", forca: 0.45 },
  { t: C.p7 + 0.2, sfx: "pop", forca: 0.3 }, { t: C.p7 + 0.9, sfx: "pop", forca: 0.3 }, { t: C.p8, sfx: "papel_arranca", forca: 0.3 }, { t: P.arv, sfx: "tum", forca: 0.4 }, { t: C.p11 + 0.1, sfx: "pagina", forca: 0.35 }, { t: P.chama, sfx: "baque", forca: 0.45 },
  { t: P.desce, sfx: "pop", forca: 0.4 }, { t: P.ficar, sfx: "ding", forca: 0.45 }, { t: C.p14, sfx: "pagina", forca: 0.4 }, { t: P.ordem - 0.15, sfx: "pagina", forca: 0.4 }, { t: P.foi, sfx: "carimbo", forca: 0.45 },
  ...[0, 1, 2].map((i) => ({ t: C.p17 + 0.5 + i * 0.26, sfx: "ding", forca: 0.3 })), { t: P.falando - 0.1, sfx: "pop", forca: 0.35 }, { t: P.volto, sfx: "pop", forca: 0.3 },
  { t: C.p20 + 0.08, sfx: "tum", forca: 0.5 }, { t: C.p20 + 0.38, sfx: "tum", forca: 0.5 }, { t: P.chega4, sfx: "ding", forca: 0.5 },
];
