// Ep. 31 — PARTE 1: gancho (H1–H4). Quadro 0: o livro gigante aberto na luz, e o dedo de Deus apontando pra linha do SEU nome.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Biblioteca31, Campo27, Folha26, FundoRaios, J27, Livro31, LivroFechado31, Lupa26, LuzMao30, MaoDeus30, Pena31, Placa, TxtPag } from "./kit31";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  livro: w("H1", "livro"), nome: w("H1", "nome"), um: w("H1", "Um", 2), pelo: w("H1", "Pelo"), quatro: w("H1", "quatro"), ap: w("H1", "Apocalipse"), doze: w("H1", "doze"), e: w("H1", "e"), foram: w("H1", "foram"), ab: w("H1", "abertos"),
  cad: w("H2", "caderninho"), anot: w("H2", "anotando"), erro: w("H2", "erro"), esc: w("H2", "Esquece"),
  prim: w("H3", "primeiro"), hoje: w("H3", "hoje"), tava: w("H3", "tava"), antes: w("H3", "antes"), nascer: w("H3", "nascer"),
  quarto: w("H4", "quarto"), nm: w("H4", "nome"), da: w("H4", "dá"), seu: w("H4", "seu"), la: w("H4", "lá"),
};
const HIT = D(M.esc + 0.14), CAI = [0, 1, 2, 3].map((n) => D(lerp(M.um + 0.16, M.quatro + 0.12, n / 3)));
const C = { p2: D(M.um - 0.1), p3: D(M.ap - 0.1), p4: D(M.e - 0.08), p5: D(T.H2 - 0.06), p6: D(M.anot - 0.1), p7: D(M.esc - 0.08), p8: D(T.H3 - 0.06), p9: D(M.antes - 0.1), p10: D(T.H4 - 0.06), p11: D(M.da - 0.16) };
const LIV = ["dias", "bem", "fez", "vida"] as const;

/** linha pontilhada "o seu nome entra aqui" */
const Linha: React.FC<{ y?: number; k?: number }> = ({ y = 0, k = 1 }) => <path d={`M-190 ${y} L${-190 + 380 * k} ${y}`} stroke="#c8392b" strokeWidth={10} strokeDasharray="26 16" strokeLinecap="round" />;

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number) => {
  const q = Easing.out(Easing.quad)(k01(a, -0.3, 0.9));
  return <V>
    <FundoRaios a={a} cx={1150} cy={560} />
    <g filter="url(#t2)">
      <g transform={`translate(1130 ${640 + 6 * s_(a * 3)})`}><Livro31 qual="vida" a={a} s={1.6} rot={-1.5} vira={lerp(0.7, 1, k01(a, -0.1, 0.55))} linhas={0} esq={<g>{[-190, -110, -30, 50, 130, 210].map((y, i) => <path key={i} d={`M-180 ${y} q45 -9 90 0 t90 0 t${60 + ((i * 53) % 80)} 0`} fill="none" stroke="#a48d6f" strokeWidth={9} strokeLinecap="round" />)}</g>}
        dir={<g><TxtPag y={-96} linhas={[["TEM O", 112], ["*SEU NOME?*", 96]]} /><Linha y={118} /></g>} /></g>
      <g transform={`translate(${lerp(1560, 1400, q) + 10 * s_(a * 9)} ${lerp(930, 902, q)}) rotate(80)`}><MaoDeus30 a={a} s={0.86} semLuz /></g>
      <Ov id="c1o" a={a} k={1} x={330} y={1320} s={2.85} expr="surpresa" vira={0.55} olho={[22, -10]} pulo={14 * abs(s_(a * 7))} maoE={[-78, -192 + 8 * s_(a * 13)]} maoD={[86, -204 + 8 * s_(a * 13 + 1)]} />
    </g>
    <Brilhos a={a} pts={[[700, 180, 34], [1800, 330, 36], [560, 420, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- P2 — um, não: quatro caem do céu
const cena2 = (a: number) => <V>
  <Campo27 id="c2" />
  <g filter="url(#t2)">{LIV.map((q, n) => { const t = CAI[n], k = Easing.in(Easing.quad)(k01(a, t - 0.24, t)), d = a > t ? Math.exp(-7 * (a - t)) : 0; return a < t - 0.24 ? null : <g key={q} transform={`translate(${560 + n * 356} ${lerp(-500, 660, k)}) rotate(${[-3, 2, -2, 3][n]}) scale(${1 + 0.12 * d} ${1 - 0.14 * d})`}><ellipse cx={0} cy={282} rx={220} ry={26} fill="#3b2416" opacity={0.2 * k} /><LivroFechado31 qual={q} n={String(n + 1)} s={0.92} /></g>; })}
    <Ov id="c2o" a={a} k={1} x={210} y={1200} s={2.15} expr={a > CAI[3] ? "ri" : "surpresa"} vira={0.6} olho={[20, -12]} pulo={CAI.reduce((s, t) => s + (a > t && a < t + 0.34 ? 60 * s_(Math.PI * (a - t) / 0.34) : 0), 0)} ss={amassa(a, CAI, 0.1, 0.25)} maoE={[-74, -180]} maoD={[84, -190]} /></g>
  {CAI.map((t, n) => a > t && a < t + 0.7 ? <Poeira key={n} a={a} de={t} x={560 + n * 356} y={930} /> : null)}
  <Placa x={1090} y={170} w={1000} rot={-1.4} linhas={[["PELO MENOS *QUATRO*", 116]]} s={salta(a, M.quatro - 0.1, 0.24)} />
</V>;
// ---------------------------------------------------------------- P3 — Ap 20:12
const cena3 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)); return <V>
  <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1220 ${lerp(1500, 548, ent)})`}><Folha26 titulo="APOCALIPSE 20:12" linhas={[{ txt: "E OS LIVROS", tam: 140 }, { txt: "*FORAM ABERTOS*", tam: 132, m: suave(a, M.doze - 0.4, M.doze + 0.3) }]} h={820} w={1120} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="c3o" a={a} k={2} x={330} y={1240} s={2.95} expr="surpresa" vira={0.5} olho={[18, -4]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, -180]} /></g>
</V>; };
// ---------------------------------------------------------------- P4 — os quatro se abrem na biblioteca do céu
const cena4 = (a: number) => <V>
  <Biblioteca31 a={a} /><ellipse cx={1000} cy={520} rx={620} ry={420} fill="#fff3bf" opacity={0.8 * k01(a, M.foram - 0.1, M.ab)} filter="url(#bri2)" />
  <g filter="url(#t2)">{LIV.map((q, n) => { const k = Easing.out(Easing.back(1.3))(k01(a, M.foram - 0.16 + n * 0.13, M.foram + 0.2 + n * 0.13)); return <g key={q} transform={`translate(${[560, 1010, 1430, 990][n]} ${[430, 300, 470, 700][n] + 8 * s_(a * 2.4 + n)})`}><Livro31 qual={q} a={a} abre={Math.max(0.02, k)} s={[0.5, 0.46, 0.5, 0.72][n]} rot={[-8, 3, 9, 0][n]} linhas={7} luz={0} /></g>; })}
    <Ov id="c4o" a={a} k={1} x={300} y={1230} s={2.2} expr={a > M.ab ? "ri" : "surpresa"} vira={0.6} olho={[20, -16]} pulo={16 * abs(s_(a * 7))} maoE={[-76, -196]} maoD={[86, -204]} /></g>
  <Brilhos a={a} pts={[[760, 160, 30], [1290, 200, 30], [1640, 720, 28]]} />
</V>;
// ---------------------------------------------------------------- P5/P6 — o caderninho dos erros (o que você imagina)
const ERROS = ["MENTI", "GRITEI", "FUREI A FILA", "XINGUEI NO TRÂNSITO", "DE NOVO"];
const Caderno: React.FC<{ n: number }> = ({ n }) => <g><path d="M-250 -320 L250 -326 L256 330 L-246 336 Z" fill="#c8392b" {...J27} strokeWidth={7} /><path d="M-226 -290 L232 -296 L236 306 L-222 312 Z" fill="#fffaf0" {...J27} strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx={-200 + i * 50} cy={-306} r={9} fill={L} /><path d={`M${-200 + i * 50} -306 q-16 -44 4 -52 q16 6 -2 50`} fill="none" stroke="#8d8478" strokeWidth={7} /></g>)}
  <text y={-200} fontFamily={FONTE.titulo} fontSize={76} fill="#c8392b" textAnchor="middle">SEUS ERROS</text>{ERROS.map((e, i) => { const len = Math.max(0, Math.min(e.length, Math.floor(n * 5 * 12 - i * 12))); return <g key={i}><path d={`M-196 ${-88 + i * 88} L204 ${-92 + i * 88}`} stroke="#d9c9ae" strokeWidth={4} /><text x={-192} y={-102 + i * 88} fontFamily={FONTE.titulo} fontSize={Math.min(60, 820 / e.length)} fill={COR.tinta}>{e.slice(0, len === 12 && e.length > 12 ? e.length : len)}</text></g>; })}</g>;
const cena5 = (a: number) => <V>
  <Campo27 id="c5" />
  <g filter="url(#t2)"><g transform={`translate(1130 ${lerp(-300, 640, Easing.out(Easing.back(1.1))(k01(a, C.p5 - 0.1, C.p5 + 0.4)))}) rotate(-4)`}><Caderno n={0} /></g>
    <g transform={`translate(${1360 + 16 * s_(a * 5)} ${430 + 8 * s_(a * 7)})`}><Pena31 s={1.5} rot={6} /></g>
    <Ov id="c5o" a={a} k={1} x={380} y={1270} s={2.8} expr="medo" vira={0.6} olho={[20, -12]} incl={-4} maoE={[-30, -170]} maoD={[36, -176]} /></g>
</V>;
const cena6 = (a: number) => { const n = 0.12 + 0.88 * k01(a, C.p6, M.esc - 0.3); return <V>
  <g transform="translate(-200 -140) scale(1.16)"><Campo27 id="c6" /></g>
  <g filter="url(#t2)"><g transform="translate(1160 560) rotate(-2) scale(1.45)"><Caderno n={n} /><g transform={`translate(${-190 + 380 * ((n * 5) % 1)} ${-104 + Math.min(4, Math.floor(n * 5)) * 88 + 8 * s_(a * 40)})`}><Pena31 s={1} rot={4} /></g></g>
    <Ov id="c6o" a={a} k={1} x={330} y={1300} s={2.8} expr={a > M.erro ? "chora" : "triste"} vira={0.6} olho={[20, -6]} incl={-3} maoE={[-34, -172]} maoD={[38, -178]} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — ESQUECE: a ovelha manda o caderninho longe
const cena7 = (a: number) => { const q = k01(a, HIT, HIT + 0.5), b = Easing.in(Easing.quad)(k01(a, HIT - 0.18, HIT)); return <V>
  <Campo27 id="c7" />
  <g filter="url(#t2)"><g transform={`translate(${lerp(1060, 2300, q)} ${lerp(660, 160, q)}) rotate(${-3 + 420 * q}) scale(${lerp(0.95, 0.6, q)})`}><Caderno n={1} /></g>
    <Ov id="c7o" a={a} k={1} x={lerp(420, 560, b)} y={1250} s={2.85} expr={a > HIT + 0.1 ? "ri" : "firme"} vira={0.5} olho={[18, -4]} incl={lerp(-12, 12, b)} ss={amassa(a, [HIT], 0.12, 0.35)} maoE={[-64, -100]} maoD={[lerp(60, 128, b), lerp(-120, -186, b)]} /></g>
  {a >= HIT && <Impacto a={a} de={HIT} x={1010} y={700} r={400} n={14} />}
  <Placa x={960} y={180} w={1160} rot={-2} linhas={[["*ESQUECE!*", 240]]} s={salta(a, HIT - 0.08, 0.2)} />
</V>; };
// ---------------------------------------------------------------- P8 — no primeiro livro, o dia de HOJE já tava lá
const cena8 = (a: number) => { const c = suave(a, M.tava - 0.05, M.tava + 0.45); return <V>
  <FundoRaios a={a} cx={1100} cy={560} cor="#d7eaf0" cor2="#c2dfe8" />
  <g filter="url(#t2)"><g transform={`translate(1130 ${lerp(1500, 600, Easing.out(Easing.back(1.1))(k01(a, C.p8 - 0.1, C.p8 + 0.34)))})`}><Livro31 qual="dias" a={a} s={1.5} rot={-1} vira={k01(a, M.prim + 0.1, M.prim + 0.7)}
      esq={<g>{[0, 1, 2].map((r) => [0, 1, 2].map((q) => <g key={`${r}${q}`} transform={`translate(${-128 + q * 128} ${-150 + r * 150})`}><rect x={-52} y={-58} width={104} height={116} rx={10} fill="#eaf4f6" {...J27} strokeWidth={4} /><path d="M-52 -24 L52 -24" stroke={L} strokeWidth={4} /><path d="M-30 14 q15 -8 30 0 t30 0" fill="none" stroke="#a48d6f" strokeWidth={6} strokeLinecap="round" /></g>))}</g>}
      dir={<g><TxtPag y={-60} linhas={[["O DIA DE", 88], ["*HOJE*", 190]]} /><ellipse cx={0} cy={20} rx={190} ry={108} fill="none" stroke="#c8392b" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 1`} transform="rotate(-6)" /></g>} /></g>
    <Ov id="c8o" a={a} k={1} x={290} y={1290} s={2.6} expr={a > M.hoje ? "surpresa" : "doce"} vira={0.6} olho={[22, -8]} incl={4} maoE={[-56, -96]} maoD={[108, -186]} /></g>
</V>; };
// ---------------------------------------------------------------- P9 — antes de você nascer: o bebê e o livro
export const Bebe31: React.FC<{ a: number }> = ({ a }) => <g transform={`rotate(${2 * s_(a * 2.4)})`}><path d="M-210 40 C-240 -80 -130 -120 0 -110 C140 -120 240 -70 214 50 C190 170 70 190 0 186 C-90 190 -190 160 -210 40 Z" fill="#a9d6ea" {...J27} strokeWidth={7} /><path d="M-150 120 Q0 20 160 130 M-120 -60 Q-20 40 60 176" fill="none" stroke="#7fb6cf" strokeWidth={8} strokeLinecap="round" />
  <circle cx={0} cy={-120} r={112} fill="#f8d3b4" {...J27} strokeWidth={7} /><path d="M-18 -226 Q-4 -262 26 -244 Q6 -240 8 -224" fill="#8a5631" {...J27} strokeWidth={5} /><path d="M-58 -118 q16 14 32 0 M26 -118 q16 14 32 0 M-14 -82 q14 12 28 0" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" /><ellipse cx={-70} cy={-88} rx={18} ry={11} fill="#f2a79a" opacity={0.7} /><ellipse cx={70} cy={-88} rx={18} ry={11} fill="#f2a79a" opacity={0.7} /></g>;
const cena9 = (a: number) => <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#fbe6b8" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke="#f3d596" strokeWidth={34} />)}<rect x={-200} y={880} width={2400} height={400} fill="#d9a566" /><path d="M-200 880 L2200 880" stroke={L} strokeWidth={6} />
  <ellipse cx={1240} cy={360} rx={760} ry={460} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><g transform={`translate(1240 ${290 + 8 * s_(a * 2.6)})`}><Livro31 qual="dias" a={a} s={0.72} luz={0} linhas={6} dir={<TxtPag linhas={[["*HOJE*", 150]]} />} /></g>
    <g transform={`translate(1240 ${820 - 10 * abs(s_(a * 2.4))}) scale(1.25)`}><Bebe31 a={a} /></g><path d="M860 860 L1620 860 L1560 1140 L920 1140 Z" fill="#c98f5a" {...J27} strokeWidth={8} />{[960, 1080, 1200, 1320, 1440, 1540].map((x) => <path key={x} d={`M${x} 880 L${lerp(x, 1240, 0.1)} 1130`} stroke="#a86b3c" strokeWidth={10} />)}<path d="M836 836 L1644 836 L1640 884 L840 884 Z" fill="#dcae74" {...J27} strokeWidth={7} />
    <Ov id="c9o" a={a} k={1} x={440} y={1270} s={2.7} expr="doce" vira={0.6} olho={[20, 4]} incl={5} maoE={[-52, -94]} maoD={[126, -150 + 8 * s_(a * 4)]} /></g>
  <Brilhos a={a} pts={[[820, 200, 30], [1680, 260, 32]]} />
</V>;
// ---------------------------------------------------------------- P10/P11 — o quarto: só nome. O seu tá lá?
const NOMES = ["ANA", "PEDRO", "MARIA", "JOÃO", "RUTE"];
const lista = (xs: string[], tam = 70) => <g>{xs.map((n, i) => <text key={n} y={-190 + i * 98} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.tinta} textAnchor="middle">{n}</text>)}</g>;
const cena10 = (a: number) => <V>
  <FundoRaios a={a} cx={1120} cy={560} />
  <g filter="url(#t2)"><g transform={`translate(1130 ${580 + 6 * s_(a * 3)})`}><Livro31 qual="vida" a={a} s={1.45} abre={Easing.out(Easing.back(1.1))(k01(a, C.p10 - 0.1, C.p10 + 0.4))} esq={lista(NOMES, 80)} dir={lista(["DAVI", "ESTER", "TOMÉ", "MARTA", "LUCAS"], 80)} /></g>
    <Ov id="cao" a={a} k={1} x={290} y={1290} s={2.6} expr="surpresa" vira={0.6} olho={[22, -10]} incl={5} maoE={[-50, -96]} maoD={[96, -190]} /></g>
</V>;
const cena11 = (a: number) => { const d = suave(a, C.p11, M.seu + 0.1), v = a > M.la - 0.04, my = lerp(250, 800, d); return <V>
  <rect x={-200} y={-200} width={2400} height={1500} fill="#fffaf0" /><ellipse cx={1180} cy={820} rx={820} ry={420} fill="#fff0ae" opacity={0.9} filter="url(#bri2)" /><path d="M120 -200 L150 1300" stroke="#e0a53a" strokeWidth={90} /><path d="M66 -200 L96 1300 M176 -200 L206 1300" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)"><g transform={`translate(0 ${-40 * d})`}>{["MARTA", "LUCAS"].map((n, i) => <g key={n}><text x={1180} y={270 + i * 250} fontFamily={FONTE.titulo} fontSize={170} fill={COR.tinta} textAnchor="middle">{n}</text><path d={`M700 ${310 + i * 250} L1660 ${304 + i * 250}`} stroke="#d9c49a" strokeWidth={7} /></g>)}
      <path d="M740 860 L1620 860" stroke="#c8392b" strokeWidth={14} strokeDasharray="44 26" strokeLinecap="round" />{a > M.seu - 0.05 && <g transform={`translate(1180 800) scale(${salta(a, M.seu - 0.05, 0.26)}) rotate(-2)`}><text y={24} fontFamily={FONTE.titulo} fontSize={220} fill="#c8392b" textAnchor="middle">VOCÊ?</text></g>}</g>
    <g transform={`translate(${lerp(1180, 2350, suave(a, M.seu - 0.2, M.seu + 0.14))} ${my - 40}) scale(-1.5 1.5)`}><Lupa26 rot={v ? 4 * s_(a * 9) : -4} /></g>
    <Ov id="cbo" a={a} k={1} x={400} y={1330} s={2.7} expr={v ? "fala" : "surpresa"} vira={v ? 0 : 0.6} olho={v ? [0, 0] : [22, 0]} maoE={[-56, -96]} maoD={[118, v ? -190 : -176]} /></g>
</V>; };
void LuzMao30; void pulso;

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.02), tremor: (a) => tremor(a, CAI, 8, 0.2), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1000, 540), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1060, 560), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena6 },
  { de: C.p7, cam: (a) => camEntre(a, HIT, HIT + 0.6, [1.0, 960, 540], [1.03, 1000, 540]), tremor: (a) => tremor(a, [HIT + 0.02], 12, 0.3), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1160, 600), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1080, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: cena11 },
];
export const APOIO_1: Ap[] = [
  { t: M.cad - 0.4, txt: "DEUS COM UM *CADERNINHO?*", ate: M.anot - 0.1 }, { t: M.antes - 0.05, txt: "ANTES DE VOCÊ *NASCER*", ate: T.H4 - 0.1 }, { t: M.nm - 0.3, txt: "SÓ TEM *NOME*", ate: M.da - 0.18 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "livro_abre", forca: 0.5 }, { t: 0.12, sfx: "coral_brilho", forca: 0.45 }, ...CAI.map((t) => ({ t, sfx: "tum", forca: 0.45 })), { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.doze - 0.3, sfx: "marca_texto", forca: 0.4 }, { t: M.foram - 0.1, sfx: "livro_abre", forca: 0.5 }, { t: M.ab, sfx: "luz", forca: 0.4 },
  { t: C.p6 + 0.05, sfx: "caneta", forca: 0.45 }, { t: HIT, sfx: "baque", forca: 0.55 }, { t: HIT + 0.08, sfx: "whoosh", forca: 0.5 }, { t: M.prim + 0.1, sfx: "pagina", forca: 0.45 }, { t: M.tava, sfx: "marca_texto", forca: 0.4 }, { t: C.p10, sfx: "livro_abre", forca: 0.45 }, { t: M.seu - 0.05, sfx: "pop", forca: 0.4 },
];
