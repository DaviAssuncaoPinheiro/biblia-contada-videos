// Ep. 26 — PARTE 2, item 1 "QUEM MANDA LÁ": trono de papelão vazio · quem já te mandou pra lá · um só Juiz · a caneta que não é de ninguém daqui.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, balanco, tremor, Velocidade } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Leque } from "../25-quem-ja-morreu/elenco4";
import { Banco, IgrejaCasca } from "../23-e-pecado-ou-nao/elenco6_igreja";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, CanetaJuiz, Corrente20, Cozinha, CUNHADO_PRE, Diabo26, Mesa, Placa, Polo, Ref26, Teatro26, TronoPapelao } from "./kit26";
import { Balanca, CadeiraJuiz, CarroGrande, Coque2, Dedo, FrenteIrma, IRMA, Martelo, MesaJuiz, MOTORISTA, Pedestal, Rua, Suporte, Tribunal26 } from "./elenco2";

const L = MASC.linha, s_ = Math.sin;
const M = {
  um: w("I1", "Um"), quem: w("I1", "quem"), la: w("I1", "lá"),
  alg: w("I1b", "Alguém"), ja: w("I1b", "já"), mandou: w("I1b", "mandou"), inf: w("I1b", "inferno"), briga: w("I1b", "briga"), fam: w("I1b", "família"), igr: w("I1b", "igreja"),
  tiago: w("I1c", "Tiago"), so: w("I1c", "só"), um1: w("I1c", "um"), juiz: w("I1c", "juiz"), salvar: w("I1c", "salvar"), destruir: w("I1c", "destruir"), voce: w("I1c", "você"), prox: w("I1c", "próximo"),
  essa: w("I1d", "Essa"), diabo: w("I1d", "diabo"), nem: w("I1d", "Nem"), teu: w("I1d", "teu"), cunh: w("I1d", "cunhado"),
};
const C = {
  b0: D(M.alg - 0.08), b1: D(w("I1b", "Na") - 0.06), b2: D(w("I1b", "Na", 2) - 0.06), b3: D(w("I1b", "Até") - 0.06),
  c1: D(M.tiago - 0.06), c2: D(M.so + 0.05), c3: D(w("I1c", "que") - 0.04), c4: D(M.voce - 0.62), c5: D(w("I1c", "quem") + 0.2),
  d1: D(M.essa - 0.08), d2: D(M.nem - 0.06),
};
const Sol: React.FC<{ a: number; x: number; y: number; r?: number; op?: number; cor?: string }> = ({ a, x, y, r = 1500, op = 0.4, cor = "#fff6c8" }) => <g opacity={op}>{Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * Math.PI * 2 + a * 0.07; return <path key={i} d={`M${x} ${y} L${x + r * Math.cos(g - 0.09)} ${y + r * Math.sin(g - 0.09)} L${x + r * Math.cos(g + 0.09)} ${y + r * Math.sin(g + 0.09)} Z`} fill={cor} />; })}</g>;

// ---------------------------------------------------------------- I1 — trono de papelão VAZIO; o diabinho tenta subir, a corrente estica e ele escorrega
const cI1 = (a: number) => {
  const pux = M.la - 0.1, vai = suave(a, INI.i1 + 0.35, pux), volta = Easing.out(Easing.cubic)(k01(a, pux, pux + 0.3)), cai = a >= pux + 0.3;
  const x = lerp(lerp(1610, 1300, vai), 1520, volta), y = lerp(935, 850, vai) + (935 - lerp(935, 850, vai)) * volta - (a > pux ? 90 * s_(Math.PI * volta) : 0);
  const [sx, sy] = amassa(a, [pux + 0.3], 0.26, 0.4);
  return <V>
    <Teatro26 a={a} abre={1} cai={1} id="p2a">
      <path d={`M880 100 L1040 100 L${1260 + 14 * s_(a * 2)} 910 L${660 + 14 * s_(a * 2)} 910 Z`} fill="#fff3b0" opacity={0.55} style={{ mixBlendMode: "screen" }} />
      <ellipse cx={960} cy={900} rx={330} ry={50} fill="#fff6c8" opacity={0.85} />
      <g filter="url(#t2)">
        {/* o cenário tombado, deitado no chão */}
        <path d="M150 862 L470 846 L520 900 L130 912 Z M1420 850 L1760 862 L1800 916 L1400 902 Z" fill="#e98a55" {...{ stroke: L, strokeWidth: 5, strokeLinejoin: "round" }} />
        <g transform="translate(960 905)"><TronoPapelao s={1.22} /></g>
        {[[-148, -560, -24], [70, -250, 30]].map(([dx, dy, r], i) => <path key={i} transform={`translate(${960 + dx} ${905 + dy}) rotate(${r})`} d="M-52 -18 L52 -18 L52 18 L-52 18 Z" fill="#fff8e0" opacity={0.92} stroke={L} strokeWidth={3} />)}
        <path d="M1836 900 a26 26 0 1 0 0.1 0" fill="none" stroke={L} strokeWidth={14} />
      </g>
      <g filter="url(#t2)">
        <Corrente20 a={a} cor="#c3ced3" corS="#8fa0a6" elo={46} pts={[[x + 20, y - 120], [lerp(x, 1840, 0.5), lerp(y + 40, 900, 0.2) - (vai > 0.8 ? 30 : -50)], [1836, 908]]} />
        <Diabo26 x={x} y={y} s={1.75} preso ss={[sx, sy]} rot={lerp(-12 * vai, 16, volta) * (cai ? Math.exp(-3 * (a - pux - 0.3)) : 1)} expr={a < pux ? (a < INI.i1 + 0.5 ? "sonso" : "esforco") : cai ? "tonto" : "susto"} olho={[-8, -2]} fase={a * 5}
          maoE={[lerp(-120, -205, vai) + 100 * volta, lerp(-60, -190, vai) + 130 * volta]} maoD={[110, lerp(-60, -100, vai)]} suor={a > INI.i1 + 0.8 && a < pux} />
      </g>
      <Poeira a={a} de={pux + 0.3} x={1520} y={930} s={1.5} />
    </Teatro26>
    <Placa x={1400} y={212} w={880} rot={1.4 + balanco(a, [M.quem], 3)} linhas={[["*QUEM MANDA?*", 140]]} s={salta(a, M.quem - 0.06, 0.26)} />
  </V>;
};
// ---------------------------------------------------------------- I1b0 — "alguém já te mandou…": a ovelha magoada, os dedos chegando
const cB0 = (a: number) => {
  const d = (t: number) => Easing.out(Easing.back(1.5))(k01(a, t, t + 0.3)), tr = suave(a, M.mandou, M.inf);
  return <V>
    <rect x={-300} y={-300} width={2520} height={1700} fill="#cfe6ea" /><Sol a={a} x={960} y={640} op={0.55} cor="#f3fbf6" />
    <ellipse cx={960} cy={700} rx={620} ry={520} fill="#fff3c8" opacity={0.75} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ov id="p2b0" a={a} k={1} x={960} y={1290} s={3.5 + 0.12 * suave(a, C.b0, C.b1)} expr={a > M.mandou - 0.05 ? "chora" : "triste"} lagrima={suave(a, M.inf, M.inf + 0.6) * 0.8} vira={0} olho={[0, a > M.mandou ? 4 : 0]} orelha={0.25 + 0.7 * tr} incl={-3 * tr} maoE={[-20, -86]} maoD={[20, -86]} />
      <g transform={`translate(${lerp(-200, 520, d(M.ja - 0.12))} ${600 + 10 * s_(a * 7)}) rotate(9)`}><Dedo manga="#e8913f" pele="#d8a077" /></g>
      <g transform={`translate(${lerp(2120, 1400, d(M.mandou - 0.1))} ${480 + 10 * s_(a * 7 + 2)}) scale(-1 1) rotate(12)`}><Dedo manga="#5f8fb0" /></g>
      <g transform={`translate(${lerp(2120, 1430, d(M.inf - 0.1))} ${860 + 8 * s_(a * 7 + 4)}) scale(-1 1) rotate(-8)`}><Dedo manga="#8a6aa6" pele="#f8d3b4" /></g>
    </g>
  </V>;
};
/** boca gritando por cima de quem está de cara brava (expr "firme") */
const Grito: React.FC<{ a: number; vira: number; incl?: number; y?: number; f?: number }> = ({ a, vira, incl = 0, y = -263, f = 16 }) => <g transform={`rotate(${incl} 0 -246)`}><ellipse cx={vira * 14} cy={y + 2} rx={10} ry={6 + 7 * Math.abs(s_(a * f))} fill={MASC.boca} stroke={L} strokeWidth={3.4} /></g>;
// ---------------------------------------------------------------- I1b1 — BRIGA: motorista meio corpo fora, buzinando
const cB1 = (a: number) => {
  const g = C.b1 + 0.06, k = salta(a, g, 0.22, 2), sac = s_(a * 34) * 5 * (a < M.briga + 0.4 ? 1 : 0.4);
  return <V>
    <Rua a={a} />
    <g filter="url(#t2)"><Ps id="p2mot" a={a} k={3} x={1330 + sac} y={1105} s={2.45} esp {...MOTORISTA} expr="firme" frente={<Grito a={a} vira={0.4} f={17} />} rot={-11 + 2 * s_(a * 20)} vira={0.4} maoD={[128, -224 + 10 * s_(a * 22)]} dedoD maoE={[-104, -286 + 26 * s_(a * 18)]} /></g>
    <g transform={`translate(${1330 + sac * 0.6} 742)`}><CarroGrande a={a} /></g>
    <Velocidade a={a} de={g} ate={C.b2} x={990} y={860} r={70} n={7} abre={90} />
    <g filter="url(#t2)"><Ov id="p2bri" a={a} k={1} x={400} y={1150} s={2.6} rot={-7 * k} expr="surpresa" vira={0.5} olho={[17, -5]} orelha={0.5} maoE={[-84, -130]} maoD={[92, -148]} /></g>
    <Balao x={730} y={318} w={780} h={190} txt={["*VAI PRA LÁ!*"]} tam={120} ponta={[1096, 500]} s={k} rot={-3 + s_(a * 30)} />
  </V>;
};
// ---------------------------------------------------------------- I1b2 — FAMÍLIA: almoço de domingo, o cunhado com o garfo
const Garfo: React.FC = () => <g transform="translate(12 -4) rotate(58)"><path d="M0 16 L0 -54" stroke={L} strokeWidth={13} strokeLinecap="round" /><path d="M0 16 L0 -54" stroke="#dfe6e9" strokeWidth={6} strokeLinecap="round" /><path d="M-14 -88 L-14 -66 Q0 -52 14 -66 L14 -88 M0 -88 L0 -60" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" /><ellipse cy={-88} rx={22} ry={17} fill="#c46a3a" stroke={L} strokeWidth={4} /></g>;
const cB2 = (a: number) => {
  const g = C.b2 + 0.06, k = salta(a, g, 0.22, 2), [, qy] = amassa(a, [g + 0.05], 0.12, 0.4);
  return <V>
    <Cozinha a={a} retrato={false} />
    <g filter="url(#t2)">
      <Ps id="p2tio" a={a} k={3} x={1490} y={1190} s={2.75} esp {...CUNHADO_PRE} expr="firme" vira={0.45} incl={6} rot={-4} maoD={[124, -222 + 9 * s_(a * 19)]} objD={<Garfo />} maoE={[-84, -150]} frente={<><Polo /><Grito a={a} vira={0.45} incl={6} /></>} />
      <Ov id="p2fam" a={a} k={1} x={430} y={1130} s={2.55} rot={-6 * k} expr="medo" vira={0.5} olho={[17, -5]} orelha={0.6} maoE={[-52, -124]} maoD={[52, -124]} />
    </g>
    <g filter="url(#t2)" transform={`translate(0 ${(1 - qy) * -90})`}>
      <Mesa x0={-80} x1={2000} y0={880} />
      {[430, 1480].map((x) => <g key={x} transform={`translate(${x} 876)`}><ellipse rx={120} ry={22} fill="#fffaf0" stroke={L} strokeWidth={5} /><ellipse rx={74} ry={12} fill="#f2cf7a" stroke={L} strokeWidth={3} /></g>)}
      <g transform="translate(950 876)"><ellipse rx={170} ry={26} fill="#fffaf0" stroke={L} strokeWidth={5} /><path d="M-104 -10 C-110 -100 40 -130 90 -60 C120 -20 90 -4 40 -2 L-60 -2 Z" fill="#d98b3f" stroke={L} strokeWidth={5} /><path d="M80 -50 L128 -84 M128 -84 l14 -14 M128 -84 l18 4" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M80 -50 L134 -90" stroke="#fbeed4" strokeWidth={8} strokeLinecap="round" /><path d="M-60 -70 Q-20 -96 30 -80" stroke="#f3bd6a" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      {[710, 1190].map((x) => <path key={x} transform={`translate(${x} 872)`} d="M-30 -104 L30 -104 L22 0 L-22 0 Z" fill="#f29a3c" stroke={L} strokeWidth={5} />)}
    </g>
    <Balao x={770} y={315} w={820} h={190} txt={["*TÁ PERDIDO!*"]} tam={120} ponta={[1240, 450]} s={k} rot={2 + s_(a * 30)} />
  </V>;
};
// ---------------------------------------------------------------- I1b3 — IGREJA: a irmã de coque, leque e Bíblia debaixo do braço
const cB3 = (a: number) => {
  const g = C.b3 + 0.08, k = salta(a, g, 0.24, 2), ab = 13 * s_(a * 12), ang = salta(a, M.igr - 0.05, 0.3);
  return <V>
    <IgrejaCasca a={a} />
    <Banco x={180} y={900} w={560} /><Banco x={1780} y={900} w={560} />
    <g filter="url(#t2)">
      <Ps id="p2irm" a={a} k={3} x={1450} y={1280} s={2.85} esp {...IRMA} expr="firme" vira={0.45} incl={4 + 3 * s_(a * 5)} maoD={[118 + 8 * ang, -236]} dedoD maoE={[-70, -150]} atras={<Coque2 />} frente={<><FrenteIrma /><g transform="translate(-58 -130)"><Leque rot={-26 + ab} /></g><Grito a={a} vira={0.45} incl={4 + 3 * s_(a * 5)} y={-269} f={15} /></>} />
      <Ov id="p2igr" a={a} k={1} x={440} y={1190} s={2.6} rot={-7 * k} expr={a > M.igr ? "chora" : "surpresa"} lagrima={suave(a, M.igr, M.igr + 0.6)} vira={0.45} olho={[16, -4]} orelha={0.3 + 0.6 * suave(a, g, M.igr + 0.3)} maoE={[-18, -90]} maoD={[24, -92]} />
    </g>
    <Balao x={800} y={320} w={860} h={190} txt={["*VAI QUEIMAR!*"]} tam={120} ponta={[1190, 505]} s={k} rot={-2 + (a < M.igr + 0.3 ? s_(a * 30) : 0)} />
  </V>;
};
// ---------------------------------------------------------------- I1c1 — silêncio: o tribunal claro, a mesa enorme, UMA cadeira
const sala = (a: number, luz: number, caneta = true) => <g>
  <Tribunal26 a={a} />
  <g transform="translate(960 940)"><CadeiraJuiz luz={luz} /><MesaJuiz />
    {caneta && <g filter="url(#t2)" transform="translate(380 -296)"><g transform="translate(0 -46)"><CanetaJuiz s={0.86} rot={10 + 1.5 * s_(a * 2)} brilho={0.6 + 0.2 * s_(a * 3)} /></g><Suporte /></g>}
  </g>
</g>;
const cC1 = (a: number) => <V>
  {sala(a, 0.25 + 0.3 * suave(a, M.tiago, C.c2))}
  <Brilhos a={a} pts={[[1330, 420, 30], [1440, 560, 22], [700, 330, 20], [1180, 260, 24]]} />
  <Ref26 x={1430} y={172} txt="TIAGO 4:12" s={1.5 * salta(a, M.tiago + 0.45, 0.28)} rot={2} />
</V>;
// ---------------------------------------------------------------- I1c2 — "um juiz": a luz enche a cadeira, o 1 dourado
const cC2 = (a: number) => {
  const um = salta(a, M.um1 - 0.04, 0.34, 2.2), luz = suave(a, M.um1 - 0.15, M.um1 + 0.2);
  return <V>
    <g transform="translate(960 540) scale(1.3) translate(-960 -470)">{sala(a, 0.3 + 0.7 * luz)}</g>
    <Sol a={a} x={960} y={370} r={900} op={0.5 * luz} />
    {um > 0 && <g transform={`translate(960 ${380 + 6 * s_(a * 3)}) scale(${um})`}><circle r={172} fill="#fff6c8" filter="url(#bri2)" /><text y={150} fontFamily={FONTE.titulo} fontSize={440} fill="#f2b934" stroke={L} strokeWidth={20} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">1</text></g>}
    <Brilhos a={a} pts={[[700, 250, 34], [1230, 330, 28], [760, 560, 22], [1190, 620, 24]]} />
    <Placa x={960} y={822} w={1140} rot={-1.4} linhas={[["*UM SÓ* É O JUIZ", 148]]} s={salta(a, M.juiz - 0.05, 0.26)} />
  </V>;
};
// ---------------------------------------------------------------- I1c3 — "pode salvar e destruir": a balança e o martelo
const cC3 = (a: number) => {
  const s = suave(a, M.salvar - 0.1, M.salvar + 0.35), d = M.destruir + 0.04, m = a < d ? 46 * suave(a, d - 0.55, d - 0.14) * (1 - k01(a, d - 0.1, d)) : 0;
  const incl = 3 * s_(a * 3) * (1 - s) - 13 * s + 26 * suave(a, d, d + 0.25) + balanco(a, [d], 5, 2, 3);
  return <V>
    <Tribunal26 a={a} />
    <ellipse cx={620} cy={480} rx={420} ry={420} fill="#fff6b8" opacity={0.35 + 0.55 * s} filter="url(#bri2)" />
    <g transform="translate(960 1400) scale(1.9)"><MesaJuiz /></g>
    <g filter="url(#t2)">
      <g transform="translate(660 846) scale(1.28)"><Balanca incl={incl} coracao={salta(a, M.salvar - 0.05, 0.3, 2.4)} /></g>
      <g transform="translate(1400 790) scale(1.35)"><Martelo rot={m} /></g>
    </g>
    <Velocidade a={a} de={d} ate={d + 0.25} x={1400} y={760} r={120} n={9} abre={260} />
    <Brilhos a={a} pts={[[330, 430, 30], [640, 260, 24], [960, 520, 28]]} />
  </V>;
};
// ---------------------------------------------------------------- I1c4 — todo mundo disputando a escadinha pra pegar a caneta… "e VOCÊ?": congelam
const Degraus: React.FC = () => <g filter="url(#t2)">{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${520 + i * 310} ${1010 - i * 62} L${830 + i * 310} ${1010 - i * 62} L${830 + i * 310} 1200 L${520 + i * 310} 1200 Z`} fill={i % 2 ? "#eeddb6" : "#e4cfa2"} stroke={L} strokeWidth={5} /><path d={`M${508 + i * 310} ${1010 - i * 62} L${842 + i * 310} ${1010 - i * 62} L${842 + i * 310} ${1032 - i * 62} L${508 + i * 310} ${1032 - i * 62} Z`} fill="#fbf4e2" stroke={L} strokeWidth={5} /></g>)}</g>;
const Luz: React.FC<{ a: number; k: number }> = ({ a, k }) => k <= 0 ? null : <g opacity={k} style={{ mixBlendMode: "screen" }}><path d={`M720 -100 L1200 -100 L${1960 + 10 * s_(a)} 1100 L-40 1100 Z`} fill="#fff1b0" opacity={0.6} /></g>;
const cC4 = (a: number) => {
  const F = M.voce - 0.02, t = Math.min(a, F), viu = a >= F, pl = (f: number, amp = 26) => amp * Math.abs(s_(t * 9 + f)), fl = viu ? Math.exp(-6 * (a - F)) : 0;
  return <V>
    <Tribunal26 a={a} />
    <g filter="url(#t2)" transform="translate(1770 470)"><Pedestal alt={520} /><g transform="translate(0 -10)"><g transform="translate(0 -44)"><CanetaJuiz s={1} rot={8 + 4 * s_(t * 14)} brilho={0.8} /></g><Suporte /></g></g>
    <Degraus />
    <Luz a={a} k={viu ? 1 : 0} />
    <g filter="url(#t2)">
      <Ov id="p2esc" a={a} k={1} x={300} y={1045 - pl(0, 30)} s={2.3} expr={viu ? "surpresa" : "firme"} vira={viu ? 0 : 0.5} olho={viu ? [0, -10] : [16, -10]} rot={viu ? 0 : 8} maoD={[118, -206]} maoE={[-78, -84]} />
      <Ps id="p2esm" a={a} k={2} x={690 + (viu ? 0 : 20 * s_(t * 13))} y={1010 - pl(1.4)} s={1.9} {...MOTORISTA} expr={viu ? "espanto" : "clama"} boca={viu ? 0 : 0.8} vira={viu ? 0 : 0.5} rot={viu ? 0 : 8} maoD={[112, -300]} maoE={[-80, -170]} />
      <Ps id="p2esi" a={a} k={3} x={1045 + (viu ? 0 : 18 * s_(t * 15 + 2))} y={950 - pl(2.8)} s={1.9} {...IRMA} expr={viu ? "espanto" : "firme"} vira={viu ? 0 : 0.45} rot={viu ? 0 : -4} maoD={[110, -296]} maoE={[-90, -200]} atras={<Coque2 />} frente={<FrenteIrma />} />
      <Ps id="p2esu" a={a} k={4} x={1390 + (viu ? 0 : 16 * s_(t * 12 + 4))} y={890 - pl(4.1)} s={2} {...CUNHADO_PRE} expr={viu ? "espanto" : "firme"} vira={viu ? 0 : 0.5} rot={viu ? 0 : 9} maoD={[116, -292]} dedoD maoE={[-70, -140]} frente={<Polo />} />
    </g>
    {fl > 0.02 && <rect x={-300} y={-300} width={2520} height={1700} fill="#fffbe6" opacity={0.85 * fl} />}
  </V>;
};
// ---------------------------------------------------------------- I1c5 — "…julgar o próximo?": o cunhado abaixa o dedo devagar; a ovelha recolhe a pata
const Gota: React.FC<{ x: number; y: number; a: number; de: number }> = ({ x, y, a, de }) => a < de ? null : <path transform={`translate(${x} ${y + 60 * suave(a, de, de + 1)}) scale(${salta(a, de, 0.2)})`} d="M0 -30 q26 40 0 56 q-26 -16 0 -56 z" fill="#bfe0f0" stroke={L} strokeWidth={5} />;
const cC5 = (a: number) => {
  const baixa = suave(a, C.c5 + 0.1, M.prox + 0.35), rec = suave(a, M.prox - 0.05, M.prox + 0.25), [sx, sy] = amassa(a, [M.prox + 0.2], 0.08, 0.3);
  return <V>
    <Tribunal26 a={a} />
    <Luz a={a} k={1} />
    <g filter="url(#t2)">
      <Ps id="p2c5c" a={a} k={4} x={1380} y={1330} s={3.05} {...CUNHADO_PRE} expr={baixa > 0.6 ? "triste" : "espanto"} vira={lerp(0, -0.55, suave(a, M.prox, M.prox + 0.3))} incl={7 * baixa} maoD={[lerp(118, 46, baixa), lerp(-292, -112, baixa)]} dedoD maoE={[lerp(-76, -36, rec), -108]} frente={<Polo />} />
      <Ov id="p2c5o" a={a} k={1} x={520} y={1220} s={3} ss={[sx, sy]} expr={rec > 0.5 ? "triste" : "surpresa"} vira={lerp(0, 0.4, suave(a, M.prox + 0.3, M.prox + 0.6))} olho={[rec > 0.5 ? 6 : 0, rec * 6]} orelha={0.7 * rec} maoD={[lerp(150, 14, rec), lerp(-152, -82, rec)]} maoE={[-20, -82]} />
    </g>
    <Gota x={1600} y={400} a={a} de={C.c5 + 0.3} /><Gota x={750} y={540} a={a} de={M.prox + 0.1} />
  </V>;
};
// ---------------------------------------------------------------- I1d1 — o diabinho estica o braço de macarrão… e a corrente puxa de volta
const PUX = M.diabo + 0.08;
const cD1 = (a: number) => {
  const est = suave(a, M.essa + 0.45, PUX - 0.04), vt = Easing.out(Easing.back(1.6))(k01(a, PUX, PUX + 0.26)), [sx, sy] = amassa(a, [PUX + 0.26], 0.24, 0.4);
  const x = lerp(lerp(490, 650, est), 450, vt), e = est * (1 - vt);
  return <V>
    <Tribunal26 a={a} />
    <Sol a={a} x={1470} y={360} r={900} op={0.45} />
    <g filter="url(#t2)">
      <g transform="translate(1470 610)"><Pedestal alt={330} /><g transform={`translate(0 -10) rotate(${balanco(a, [PUX], 4)})`}><g transform="translate(0 -44)"><CanetaJuiz s={1.3} rot={6 + 1.5 * s_(a * 2)} brilho={1} /></g><Suporte /></g></g>
      <path d="M70 872 a30 30 0 1 0 0.1 0" fill="none" stroke={L} strokeWidth={16} />
      <Corrente20 a={a} cor="#c3ced3" corS="#8fa0a6" elo={50} pts={[[70, 885], [lerp(70, x, 0.5), 960 - 130 * e], [x - 30, 830]]} />
      <Diabo26 x={x} y={985} s={2.3} preso ss={[sx, sy]} rot={14 * e - 10 * vt * (1 - suave(a, PUX + 0.3, PUX + 0.7))} expr={a < M.essa + 0.45 ? "sonso" : a < PUX ? "esforco" : a < PUX + 0.45 ? "susto" : "tonto"} olho={[9, -5]} fase={a * 5}
        maoD={[lerp(118, (1400 - 640) / 2.3, e), lerp(-60, -214, e)]} maoE={[-110 - 30 * vt, -60 - 140 * vt * (1 - suave(a, PUX + 0.4, PUX + 0.8))]} suor={a > M.essa + 0.6 && a < PUX} />
    </g>
    <Poeira a={a} de={PUX + 0.24} x={390} y={985} s={1.7} />
    <Brilhos a={a} pts={[[1330, 260, 32], [1640, 340, 26], [1590, 160, 20]]} />
  </V>;
};
// ---------------------------------------------------------------- I1d2 — "nem na do teu cunhado": na ponta do pé… a caneta sobe e ele cai sentado
const QUEDA = M.cunh + 0.1, CHAO = 990;
const Pernas: React.FC = () => <g><path d="M-138 -40 Q0 -66 138 -40 Q168 2 96 12 Q0 26 -96 12 Q-168 2 -138 -40 Z" fill="#5f8fb0" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M-40 -26 Q-30 -6 -36 12 M40 -26 Q30 -6 36 12" fill="none" stroke={L} strokeWidth={4} opacity={0.4} />{[-1, 1].map((l) => <g key={l}>
  <path d={`M${l * 60} -96 L${l * 188} -22`} stroke={L} strokeWidth={88} strokeLinecap="round" /><path d={`M${l * 60} -96 L${l * 188} -22`} stroke="#54606e" strokeWidth={76} strokeLinecap="round" />
  <g transform={`translate(${l * 210} -30) rotate(${l * 16})`}><ellipse rx={48} ry={60} fill="#8a5631" stroke={L} strokeWidth={7} /><ellipse cy={6} rx={30} ry={40} fill="none" stroke="#d9b27a" strokeWidth={6} /></g>
</g>)}</g>;
const cD2 = (a: number) => {
  const sobe = Easing.in(Easing.quad)(k01(a, M.teu - 0.1, QUEDA - 0.02)), ponta = suave(a, C.d2, M.teu + 0.1), cai = Easing.in(Easing.quad)(k01(a, QUEDA - 0.08, QUEDA + 0.12)), sent = a >= QUEDA + 0.12, olha = a > QUEDA + 0.34;
  const [sx, sy] = amassa(a, [QUEDA + 0.12], 0.2, 0.45), y = lerp(1045 - 60 * ponta - 8 * s_(a * 22) * (1 - cai), 1185, cai);
  return <V>
    <Tribunal26 a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(880 ${lerp(400, -420, sobe)})`}><CanetaJuiz s={1.02} rot={12 + 4 * s_(a * 8)} brilho={1} /></g>
      <clipPath id="p2chao"><rect x={-300} y={-300} width={2520} height={CHAO + 300} /></clipPath>
      <g clipPath={sent ? "url(#p2chao)" : undefined}><Ps id="p2d2c" a={a} k={4} x={600} y={y} s={2.4} ss={sent ? [sx, sy] : [1 - 0.05 * ponta, 1 + 0.07 * ponta * (1 - cai)]} rot={sent ? 0 : 6 * ponta - 16 * cai} {...CUNHADO_PRE} expr={!sent ? "firme" : olha ? "triste" : "espanto"} vira={sent && olha ? 0 : 0.4} incl={olha ? 8 * suave(a, QUEDA + 0.34, QUEDA + 0.6) : -8 * ponta}
        maoD={sent ? [96, -112] : [lerp(70, 96, ponta), lerp(-150, -322, ponta)]} maoE={sent ? [-96, -112] : [-100, -170 - 20 * s_(a * 18)]} frente={<Polo />} /></g>
      {sent && <g transform={`translate(600 ${CHAO + 20}) scale(${sx * 1.15} ${sy * 1.15})`}><Pernas /></g>}
    </g>
    <Poeira a={a} de={QUEDA + 0.12} x={600} y={CHAO + 20} s={2.6} />
    {olha && <g transform={`translate(840 ${440 + 60 * suave(a, QUEDA + 0.34, C.d2 + 1.6)})`}><path d="M0 -30 q26 40 0 56 q-26 -16 0 -56 z" fill="#bfe0f0" stroke={L} strokeWidth={5} /></g>}
    <Placa x={1350} y={430} w={890} rot={-2 + balanco(a, [QUEDA + 0.12], 3)} linhas={[["NEM *DO TEU*", 140], ["*CUNHADO*", 200]]} s={salta(a, M.teu - 0.08, 0.26)} />
  </V>;
};

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: cI1 },
  { de: C.b0, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cB0 },
  { de: C.b1, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cB1 },
  { de: C.b2, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: cB2 },
  { de: C.b3, cam: push(1.0, 1.06, 960, 540, 900, 580), cena: cB3 },
  { de: C.c1, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: cC1 },
  { de: C.c2, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: cC2 },
  { de: C.c3, cam: push(1.0, 1.05), cena: cC3 },
  { de: C.c4, cam: push(1.0, 1.04, 960, 540, 960, 520), cena: cC4 },
  { de: C.c5, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: cC5 },
  { de: C.d1, cam: push(1.0, 1.05, 960, 540, 940, 560), cena: cD1 },
  { de: C.d2, cam: push(1.0, 1.05, 960, 540, 900, 560), tremor: (a) => tremor(a, [QUEDA + 0.12], 12, 0.3), cena: cD2 },
];
export const APOIO_2: Ap[] = [
  { t: M.alg - 0.05, txt: "JÁ TE *CONDENARAM*?", ate: C.c1 - 0.05 },
  { t: M.salvar - 0.05, txt: "SÓ ELE *SALVA* E *DESTRÓI*", ate: C.c4 - 0.05 },
  { t: M.voce - 0.02, txt: "E *VOCÊ*, QUEM É PRA JULGAR?", ate: C.d1 - 0.05 },
  { t: M.essa - 0.05, txt: "A CANETA *NÃO É DO DIABO*", ate: C.d2 - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: M.quem - 0.05, sfx: "pop", forca: 0.4 }, { t: M.la - 0.1, sfx: "corrente", forca: 0.4 }, { t: M.la + 0.2, sfx: "boing", forca: 0.35 },
  { t: M.ja - 0.1, sfx: "pop", forca: 0.3 }, { t: M.mandou - 0.08, sfx: "pop", forca: 0.35 }, { t: M.inf - 0.08, sfx: "pop", forca: 0.4 },
  { t: C.b1 + 0.06, sfx: "tum", forca: 0.4 }, { t: C.b2 + 0.06, sfx: "tum", forca: 0.4 }, { t: C.b3 + 0.08, sfx: "tum", forca: 0.4 },
  { t: C.c1, sfx: "luz", forca: 0.4 }, { t: M.tiago + 0.45, sfx: "pagina", forca: 0.4 }, { t: M.um1, sfx: "coral_brilho", forca: 0.45 }, { t: M.salvar - 0.05, sfx: "ding", forca: 0.35 }, { t: M.destruir + 0.04, sfx: "baque", forca: 0.45 },
  { t: C.c4, sfx: "multidao", forca: 0.3 }, { t: M.voce - 0.02, sfx: "impacto_luz", forca: 0.5 }, { t: M.prox + 0.2, sfx: "pop", forca: 0.3 },
  { t: M.essa, sfx: "coral_brilho", forca: 0.3 }, { t: PUX, sfx: "corrente", forca: 0.5 }, { t: PUX + 0.2, sfx: "boing", forca: 0.45 },
  { t: M.teu - 0.1, sfx: "whoosh", forca: 0.4 }, { t: QUEDA + 0.12, sfx: "baque", forca: 0.55 },
];
