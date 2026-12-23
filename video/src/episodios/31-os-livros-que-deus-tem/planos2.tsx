// Ep. 31 — PARTE 2, item 1 "SEUS DIAS" (I1–I1f): o livro azul · Salmo 139:16 · três páginas · Davi, o esquecido · o óleo · "você veio por acidente".
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Harpa2, Pessoa2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Cordeiro5 } from "../25-quem-ja-morreu/elenco5";
import { D, ET, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Campo27, DAVI31, Folha26, FundoRaios, IRMAOS31, JESSE31, Livro31, LivroFechado31, Lupa26, LuzMao30, MaoDeus30, Pena31, Placa, Rafa, Ref26, SAMUEL31 } from "./kit31";
import { Bebe31 } from "./planos1";
import { BalaoFeio, Chifre, Coroa, Dia, Dias, FolhaCab, Janela, Nota, Num, PaginaAzul, Sala, Suor, Vira } from "./elenco2";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  livro: w("I1", "livro"), dias: w("I1", "dias"),
  salmo: w("I1b", "Salmo"), todos: w("I1b", "todos"), escr: w("I1b", "escritos"), antes: w("I1b", "antes"),
  tds: w("I1b2", "Todos"), nasc: w("I1b2", "nasceu"), quase: w("I1b2", "quase"), desist: w("I1b2", "desistiu"), hoje: w("I1b2", "hoje"),
  cantou: w("I1c", "cantou"), davi: w("I1c", "Davi"), filho: w("I1c", "filho"), pai: w("I1c", "pai"), esq: w("I1c", "esqueceu"),
  prof: w("I1d", "profeta"), rei: w("I1d", "rei"), mostrou: w("I1d", "mostrou"), sete: w("I1d", "sete"), nem: w("I1d", "nem"), oitavo: w("I1d", "oitavo"), fora: w("I1d", "fora"), ovelhas: w("I1d", "ovelhas"),
  esq2: w("I1e", "esqueceu"), mas: w("I1e", "Mas"), escr2: w("I1e", "escrito"), menino: w("I1e", "menino"), ser: w("I1e", "ser"),
  alg: w("I1f", "alguém"), falou: w("I1f", "falou"), veio: w("I1f", "veio"), acid: w("I1f", "acidente"), essa: w("I1f", "essa"), leu: w("I1f", "leu"),
};
const C = {
  p2: D(T.I1b - 0.06), p3: D(M.todos - 0.1), p4: D(M.antes - 0.08), p5: D(w("I1b2", "O") - 0.08), p6: D(w("I1b2", "O", 2) - 0.08), p7: D(w("I1b2", "E") - 0.06),
  p8: D(M.cantou - 0.08), p9: D(w("I1c", "O") - 0.08), p10: D(T.I1d - 0.08), p11: D(w("I1d", "O", 2) - 0.08), p12: D(w("I1d", "E") - 0.08), p13: D(w("I1d", "que") - 0.08),
  p14: D(T.I1e - 0.08), p15: D(M.mas - 0.08), p16: D(M.menino - 0.4), p17: D(T.I1f - 0.08), p18: D(M.veio - 0.08), p19: D(M.essa - 0.08),
};
const UNG = D(M.ser - 0.08), PAF = D(M.essa + 0.34), LIVRO = D(M.livro);

// ---------------------------------------------------------------- P1 — o livro azul gigante cai aberto e quase leva a ovelha
const c1 = (a: number) => {
  const k = Easing.in(Easing.quad)(k01(a, LIVRO - 0.38, LIVRO)), d = a > LIVRO ? Math.exp(-6 * (a - LIVRO)) : 0;
  return <V>
    <Campo27 id="p2a" />
    <g filter="url(#t2)">
      <ellipse cx={1180} cy={1010} rx={680 * k} ry={60} fill={L} opacity={0.18 * k} />
      <g transform={`translate(1180 ${lerp(-560, 660, k)}) rotate(${lerp(-12, -1, k)}) scale(${1 + 0.07 * d} ${1 - 0.09 * d})`}><Livro31 qual="dias" a={a} s={1.3} luz={0.7 * k} vira={k01(a, LIVRO + 0.2, LIVRO + 0.75)} esq={<Dias n={lerp(0, 9, k01(a, M.dias - 0.2, M.dias + 0.6))} />} dir={<Dias n={lerp(0, 9, k01(a, M.dias + 0.2, C.p2))} />} /></g>
      <Ov id="p2o1" a={a} k={1} x={420 - 80 * d} y={1180} s={2.4} rot={-16 * d} expr={a > LIVRO && a < LIVRO + 0.8 ? "medo" : "surpresa"} vira={0.6} olho={[20, -10]} incl={-8 * d} orelha={-1.4 * d} maoE={[-118, -150 + 26 * s_(a * 22) * d]} maoD={[lerp(70, 118, d), lerp(-90, -190, k)]} />
      {a > LIVRO && Array.from({ length: 9 }, (_, i) => { const u = k01(a, LIVRO + i * 0.03, LIVRO + 1 + i * 0.05); return u < 1 ? <g key={i} transform={`translate(${lerp(720, -160, u)} ${430 - i * 34 + 150 * s_(u * 4 + i) - 120 * u})`}><Dia s={0.8} rot={-500 * u + i * 40} /></g> : null; })}
    </g>
    {a > LIVRO && <><Poeira a={a} de={LIVRO} x={640} y={1010} /><Poeira a={a} de={LIVRO} x={1720} y={1000} /></>}
    <Brilhos a={a} pts={[[960, 160, 30], [1770, 230, 34]]} />
  </V>;
};
// ---------------------------------------------------------------- P2 — Salmo 139:16 (a folha desce)
const c2 = (a: number) => { const e = Easing.out(Easing.back(1.2))(k01(a, C.p2, C.p2 + 0.45)); return <V>
  <FundoRaios a={a} cx={1280} cy={560} cor="#d7eaf0" cor2="#c2dfe8" />
  <g transform={`translate(1290 ${lerp(-500, 590, e) + 7 * s_(a * 2.4)})`}><Folha26 titulo="SALMO 139:16" linhas={[{ txt: "" }, { txt: "" }]} h={640} w={940} rot={1.2} />{[30, 110, 190].map((y, i) => <path key={y} d={`M-350 ${y} q50 -10 100 0 t100 0 t100 0 t100 0 ${i < 2 ? "t100 0 t100 0" : ""}`} fill="none" stroke="#c9b184" strokeWidth={10} strokeLinecap="round" />)}</g>
  <g filter="url(#t2)"><Ov id="p2o2" a={a} k={2} x={400} y={1260} s={2.8} expr={a > M.salmo + 0.6 ? "doce" : "surpresa"} vira={0.6} olho={[20, -8]} incl={3 * s_(a * 3)} maoE={[-60, -90]} maoD={[118, -168 + 8 * s_(a * 5)]} /></g>
</V>; };
// ---------------------------------------------------------------- P3 — TODOS OS DIAS / ESCRITOS
const c3 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={560} /><ellipse cx={1180} cy={600} rx={860} ry={560} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
  <g transform={`translate(1240 ${620 + 10 * (1 - salta(a, C.p3, 0.3))})`}><Folha26 titulo="SALMO 139:16" linhas={[{ txt: "*TODOS* OS DIAS", tam: 130, m: 0 }, { txt: "ESCRITOS", tam: 180, m: suave(a, M.escr - 0.05, M.escr + 0.4) }]} h={740} w={1120} rot={-1} /></g>
  <g filter="url(#t2)">
    <Ov id="p2o3" a={a} k={1} x={330} y={1320} s={2.7} expr={a > M.escr ? "ri" : "surpresa"} vira={0.6} olho={[22, -6]} incl={5} maoE={[-52, -90]} maoD={[110, -176]} />
    <g transform={`translate(${lerp(720, 790, suave(a, M.escr - 0.2, M.escr + 0.3))} ${850 - 6 * s_(a * 5)}) scale(0.7)`}><Lupa26 rot={4 * s_(a * 4)} /></g>
  </g>
</V>;
// ---------------------------------------------------------------- P4 — antes de qualquer um existir: a pena escreve sozinha, os dias se acendem
const c4 = (a: number) => {
  const n = 12 * k01(a, C.p4 + 0.25, M.tds - 0.05), i = Math.min(11, Math.floor(n)), pg = i < 6 ? 0 : 1, col = i % 3, lin = Math.floor(i / 3) % 2;
  const px = 1060 + (pg ? 1 : -1) * 250 * 1.28 + (col - 1) * 134 * 1.28, py = 690 - 10 * 1.28 + (lin - 0.5) * 190 * 1.28, f = n % 1;
  const todos = a > M.tds - 0.04, pag = (de: number) => <g>{[0, 1, 2, 3, 4, 5].map((j) => <g key={j} transform={`translate(${((j % 3) - 1) * 134} ${(Math.floor(j / 3) - 0.5) * 190})`}><Dia aceso={todos ? 1 : Math.max(0, Math.min(1, (n - de - j) * 2))} s={1 + (todos ? 0.12 * Math.exp(-6 * (a - M.tds)) : 0)} /></g>)}</g>;
  return <V>
    <FundoRaios a={a} cx={1500} cy={120} /><LuzMao30 s={1.5} a={a} />
    <g transform="translate(1560 620)"><LuzMao30 s={1.2} a={a} /></g>
    <g filter="url(#t2)">
      <g transform="translate(1060 690)"><Livro31 qual="dias" a={a} s={1.28} luz={0.5} esq={pag(0)} dir={pag(6)} /></g>
      <g transform={`translate(${1640 + 10 * s_(a * 2)} ${330 + 8 * s_(a * 3)}) rotate(38)`}><MaoDeus30 a={a} s={0.6} semLuz /></g>
      {!todos && <g transform={`translate(${px - 30 + 60 * f} ${py + 30 + 10 * s_(a * 34)})`}><Pena31 s={1.15} rot={4 + 4 * s_(a * 17)} /></g>}
      <Ov id="p2o4" a={a} k={1} x={220} y={1230} s={2.15} expr={todos ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} incl={4} maoE={todos ? [-104, -170] : [-52, -92]} maoD={todos ? [104, -170] : [110, -150]} />
    </g>
    <Placa x={1120} y={165} w={520} rot={-2} linhas={[["*TODOS.*", 140]]} s={salta(a, M.tds - 0.04, 0.22)} />
  </V>;
};
// ---------------------------------------------------------------- P5 — página 1: o dia em que você nasceu
const c5 = (a: number) => <V>
  <PaginaAzul /><ellipse cx={1250} cy={560} rx={620} ry={460} fill="#fff0ae" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1250 ${690 - 12 * abs(s_(a * 3))}) scale(${1.65 * (0.9 + 0.1 * salta(a, C.p5, 0.35))})`}><Bebe31 a={a} /></g>
    <Ov id="p2o5" a={a} k={1} x={450} y={1240} s={2.7} expr="doce" vira={0.6} olho={[20, 2]} incl={7 + 2 * s_(a * 3)} maoE={[-30, -120]} maoD={[112, -168 + 12 * s_(a * 6)]} />
  </g>
  <Brilhos a={a} pts={[[850, 300, 30], [1680, 340, 34], [1660, 820, 26]]} />
  {ET("NASCEU", M.nasc - 0.15, 1350, 170, 100, -3)}
  <Vira k={k01(a, C.p5 - 0.02, C.p5 + 0.28)} />
</V>;
// ---------------------------------------------------------------- P6 — página 2: o dia em que você quase desistiu (a ovelha encosta)
const Pernas: React.FC = () => <g stroke={L} strokeWidth={4.5} strokeLinejoin="round"><path d="M-118 -52 C-126 -104 -70 -116 -30 -100 L40 -62 L-20 -34 C-60 -30 -110 -30 -118 -52 Z" fill="#4f6f95" /><path d="M118 -52 C126 -104 70 -116 30 -100 L-50 -58 L14 -30 C54 -26 110 -30 118 -52 Z" fill="#5c7fa8" /><ellipse cx={-48} cy={-40} rx={32} ry={17} fill="#fffaf0" /><ellipse cx={40} cy={-36} rx={32} ry={17} fill="#fffaf0" /></g>;
const c6 = (a: number) => { const t = suave(a, M.quase - 0.3, M.quase + 0.3), toca = suave(a, C.p6 + 0.3, M.desist); return <V>
  <Sala chao={880} cor="#d9e6e4" cor2="#c8d9d8" potes={false} />
  <Janela id="p2jan6" x={1530} y={260} w={300} h={380}><circle cx={1760} cy={350} r={55} fill="#f6c945" stroke={L} strokeWidth={5} /><path d="M1500 560 Q1660 470 1860 560 L1860 660 L1500 660 Z" fill="#a9c77f" stroke={L} strokeWidth={5} /></Janela>
  <path d="M1540 660 L1820 660 L1360 1100 L860 1100 Z" fill="#fff6c8" opacity={0.55} />
  <g filter="url(#t2)">
    <clipPath id="p2sent"><rect x={-300} y={-600} width={600} height={528} /></clipPath>
    <ellipse cx={1150} cy={1020} rx={330} ry={34} fill={L} opacity={0.15} />
    <g transform={`translate(1150 1130)`}>
      <g transform="scale(2.5)"><g clipPath="url(#p2sent)"><Rafa id="p2r6" a={a} k={3} x={0} y={0} s={1} expr="triste" vira={-0.15 - 0.2 * toca} incl={lerp(6, 17, t) - 6 * toca} maoE={[-34, -112]} maoD={[30, -110]} /></g><Pernas /></g>
    </g>
    <Ov id="p2o6" a={a} k={1} sentada x={lerp(650, 790, toca)} y={1050} s={2.35} expr="doce" vira={0.6} olho={[20, -6]} incl={lerp(4, 16, toca)} maoD={[lerp(70, 140, toca), lerp(-100, -150, toca) + 4 * s_(a * 4)]} />
  </g>
  <Vira k={k01(a, C.p6 - 0.02, C.p6 + 0.28)} />
</V>; };
// ---------------------------------------------------------------- P7 — página 3: E HOJE
const c7 = (a: number) => <V>
  <PaginaAzul cor="#fff6d6" /><ellipse cx={1180} cy={560} rx={760} ry={520} fill="#ffe588" opacity={0.85} filter="url(#bri2)" />
  <g transform="translate(1180 560)" opacity={0.55}><g transform={`rotate(${a * 10})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-60 -900 L60 -900 Z" fill="#fffaf0" transform={`rotate(${(i * 360) / 14})`} />)}</g></g>
  <g filter="url(#t2)">
    <Rafa id="p2r7" a={a} k={3} x={1180} y={1400} s={3.1} expr={a > M.hoje + 0.1 ? "sorri" : "calmo"} vira={0} incl={2 * s_(a * 2.5)} />
    <Ov id="p2o7" a={a} k={1} x={450} y={1270} s={2.6} expr="feliz" vira={0.5} olho={[20, -6]} incl={5} maoD={[120, -170 + 14 * s_(a * 9)]} />
  </g>
  <Placa x={1180} y={150} w={520} rot={-2} linhas={[["*HOJE*", 160]]} s={salta(a, M.hoje - 0.06, 0.22)} />
  <Vira k={k01(a, C.p7 - 0.02, C.p7 + 0.28)} />
</V>;
// ---------------------------------------------------------------- P8 — quem cantou isso: Davi no pasto com a harpa
const c8 = (a: number) => { const canta = 0.5 + 0.5 * s_(a * 9); return <V>
  <Campo27 id="p2d8" />
  <g filter="url(#t2)">
    <Ps id="p2dv8" a={a} k={4} x={1120} y={1270} s={2.6} {...DAVI31} expr="clama" boca={canta} vira={0.15} incl={6 * s_(a * 3)} maoE={[-6, -138 + 8 * s_(a * 18)]} maoD={[50, -150]} objD={<g transform="scale(1.7) translate(-8 8)"><Harpa2 /></g>} />
    {[[1590, 980, 1.9, false], [1790, 870, 1.35, true]].map(([x, y, s, e], i) => <g key={i} transform={`translate(${x} ${y as number - 8 * abs(s_(a * 5 + i))}) scale(${e ? -(s as number) : s} ${s})`}><Cordeiro5 a={a + i} /></g>)}
    <Ov id="p2o8" a={a} k={1} sentada x={470} y={1090} s={2.4} expr="doce" vira={0.6} olho={[20, -6]} incl={10 * s_(a * 3)} maoE={[-70, -130 + 14 * s_(a * 6)]} maoD={[70, -130 - 14 * s_(a * 6)]} />
    {[0, 0.33, 0.66].map((f) => <Nota key={f} a={a} f={f} x={1420} y={620} />)}{[0.15, 0.6].map((f) => <Nota key={f} a={a} f={f} x={780} y={560} />)}
  </g>
  <Placa x={1540} y={210} w={480} rot={2.5} linhas={[["*DAVI*", 160]]} s={salta(a, M.davi - 0.06, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P9 — o retrato da família: sete filhos e um lugar vazio
const Fantasma: React.FC<{ a: number; k: number }> = ({ a, k }) => <g fill="#fffaf0" fillOpacity={0.5} stroke="#c8392b" strokeWidth={8 + 3 * k} strokeDasharray="20 14" strokeDashoffset={-a * 30} strokeLinecap="round"><circle cy={-300} r={56} /><path d="M-72 -12 C-64 -120 -56 -200 -52 -236 Q0 -252 52 -236 C56 -200 64 -120 72 -12 Z" /></g>;
const c9 = (a: number) => { const k = salta(a, M.esq - 0.08, 0.26); return <V>
  <Sala chao={950} />
  <g filter="url(#t2)">
    <path d="M460 270 L1870 262 L1876 940 L456 946 Z" fill="#e0a53a" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <rect x={500} y={306} width={1330} height={598} fill="#cfe3b8" stroke={L} strokeWidth={6} />
    <clipPath id="p2ret"><rect x={500} y={306} width={1330} height={598} /></clipPath>
    <g clipPath="url(#p2ret)">
      <path d="M500 700 Q900 600 1300 690 T1830 660 L1830 920 L500 920 Z" fill="#a9c77f" stroke={L} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <Ps key={i} id={`p2rt${i}`} a={a} k={i + 2} x={930 + i * 260} y={770} s={1.22} {...IRMAOS31[i]} expr="sorri" vira={0} />)}
      {[4, 5, 6].map((i, j) => <Ps key={i} id={`p2rt${i}`} a={a} k={i + 2} x={[1150, 1420, 1690][j]} y={955} s={1.34} {...IRMAOS31[i]} expr="sorri" vira={0} />)}
      <Ps id="p2rtj" a={a} k={9} x={890} y={965} s={1.45} {...JESSE31} expr={a > M.esq ? "espanto" : "sorri"} vira={0} />
      <g transform={`translate(640 930) scale(${1.45 * (1 + 0.07 * k)})`}><Fantasma a={a} k={k} /></g>
    </g>
    {a > M.esq - 0.08 && <text x={640} y={620} fontSize={180 * k} fontFamily="sans-serif" fontWeight={900} fill="#c8392b" stroke="#fffaf0" strokeWidth={12} paintOrder="stroke" textAnchor="middle">?</text>}
    <Ov id="p2o9" a={a} k={1} x={220} y={1180} s={2.05} expr={a > M.esq - 0.08 ? "triste" : "surpresa"} vira={0.6} olho={[20, -12]} incl={a > M.esq ? -8 : 3} maoE={[-52, -84]} maoD={[118, -160]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — Samuel chega com o chifre de óleo
const c10 = (a: number) => { const e = suave(a, C.p10, M.prof + 0.7), passo = abs(s_(a * 9)) * (1 - e); return <V>
  <Sala />
  <path d="M1390 860 L1390 330 Q1390 210 1580 210 Q1770 210 1770 330 L1770 860 Z" fill="#cfe8ef" stroke={L} strokeWidth={8} /><path d="M1390 740 Q1580 660 1770 740 L1770 860 L1390 860 Z" fill="#a9c77f" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">
    <Ps id="p2js10" a={a} k={3} x={760} y={1240} s={2.3} {...JESSE31} expr={a > M.prof + 0.4 ? "sorri" : "espanto"} vira={0.5} maoE={[-70, -130]} maoD={[108, -168 + 10 * s_(a * 5)]} />
    <Ps id="p2sm10" a={a} k={5} x={lerp(1800, 1360, e)} y={1260 - 26 * passo} s={2.45} {...SAMUEL31} expr="calmo" vira={-0.45} incl={3 * s_(a * 5) * (1 - e)} maoE={[-96, -190]} maoD={[62, -130]} objE={<g transform="translate(-14 -30) rotate(14) scale(0.62)"><Chifre /></g>} />
    <Ov id="p2o10" a={a} k={1} x={300} y={1180} s={2.15} expr="surpresa" vira={0.6} olho={[20, -10]} maoE={[-56, -90]} maoD={[112, -150]} />
    {a > M.rei - 0.1 && <g transform={`translate(1080 ${360 - 10 * s_(a * 4)}) scale(${1.3 * salta(a, M.rei - 0.1, 0.3)})`}><circle r={92} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" /><Coroa /></g>}
  </g>
  <Brilhos a={a} pts={[[960, 290, 26], [1220, 330, 30]]} />
</V>; };
// ---------------------------------------------------------------- P11 — sete filhos em fila, posando
const c11 = (a: number) => { const alt = [1.85, 1.68, 1.95, 1.72, 1.88, 1.62, 1.55]; return <V>
  <Sala chao={900} />
  <g filter="url(#t2)">
    <Ps id="p2js11" a={a} k={3} x={1765} y={1160} s={2.05} {...JESSE31} expr="sorri" vira={-0.5} incl={-4} maoE={[-116, -200 + 8 * s_(a * 6)]} maoD={[30, -176]} />
    {alt.map((s, i) => { const t = lerp(M.mostrou, M.sete + 0.3, i / 6), p = salta(a, t, 0.25); return <Ps key={i} id={`p2ir${i}`} a={a} k={i + 2} x={420 + i * 182} y={1130 - 30 * s_(Math.PI * k01(a, t, t + 0.25))} s={s} {...IRMAOS31[i]} expr={p > 0 ? "sorri" : "firme"} vira={(i % 2 ? -1 : 1) * 0.3} incl={(i % 2 ? -1 : 1) * 5 * p} maoE={i % 3 === 0 ? [-30, -150] : [-66, -128]} maoD={i % 3 === 1 ? [96, -250] : [66, -128]} />; })}
    <Ov id="p2o11" a={a} k={1} x={180} y={1170} s={1.75} expr="feliz" vira={0.6} olho={[20, -14]} maoE={[-50, -90]} maoD={[92, -186 + 14 * abs(s_(a * 12))]} />
  </g>
  {alt.map((s, i) => { const t = lerp(M.mostrou, M.sete + 0.3, i / 6); return <g key={i} transform={`translate(${420 + i * 182} ${1130 - 362 * s - 78})`}><Num n={i + 1} s={salta(a, t, 0.22)} /></g>; })}
</V>; };
// ---------------------------------------------------------------- P12 — e o oitavo?
const c12 = (a: number) => { const n = a > M.oitavo - 0.1 ? 8 : 7; return <V>
  <Sala chao={860} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <Ps key={i} id={`p2ib${i}`} a={a} k={i + 2} x={120 + i * 190} y={950} s={1.5} {...IRMAOS31[i]} expr="calmo" vira={0.5} />)}
    <Ps id="p2js12" a={a} k={3} x={1620} y={1350} s={2.7} {...JESSE31} expr={a > M.oitavo ? "espanto" : "sorri"} vira={-0.4} incl={a > M.oitavo ? 6 : -3} maoE={[-92, -160 - 30 * suave(a, M.oitavo, M.oitavo + 0.25)]} maoD={[92, -160 - 30 * suave(a, M.oitavo, M.oitavo + 0.25)]} />
    <Ov id="p2o12" a={a} k={1} x={800} y={1290} s={2.85} expr={a > M.oitavo - 0.1 ? "surpresa" : "firme"} vira={0.3} olho={[8, -2]} incl={-5} maoE={[-30, -110]} maoD={[112, -176]} />
    <g transform={`translate(${800 + 112 * 2.85 + 20} ${1290 - 176 * 2.85 - 80})`}><Num n={n} s={1.25 + 0.3 * Math.exp(-7 * Math.max(0, a - (n === 8 ? M.oitavo - 0.1 : C.p12)))} /></g>
  </g>
  <Balao x={620} y={360} w={580} h={150} ponta={[760, 500]} tam={90} txt={["E O *OITAVO?*"]} s={salta(a, M.oitavo - 0.12, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P13 — pela janela: lá fora, Davi com as ovelhas
const c13 = (a: number) => <V>
  <Sala chao={950} />
  <Janela id="p2jan13" x={740} y={290} w={1040} h={600}>
    <path d="M700 640 Q1000 500 1300 620 T1820 560 L1820 900 L700 900 Z" fill="#c9dcae" stroke={L} strokeWidth={5} /><path d="M700 760 Q1100 690 1400 750 T1820 730 L1820 900 L700 900 Z" fill="#a9c77f" stroke={L} strokeWidth={5} />
    <circle cx={1640} cy={390} r={62} fill="#f6c945" stroke={L} strokeWidth={5} />
    <g filter="url(#t2)">
      <Ps id="p2dv13" a={a} k={4} x={1230} y={880} s={1.45} {...DAVI31} expr="sorri" vira={-0.2} incl={4 * s_(a * 3)} maoE={[-84, -150]} maoD={[86, -190 + 20 * s_(a * 7)]} />
      {[[920, 850, 1.35, false], [1520, 840, 1.45, true], [1680, 760, 0.9, true]].map(([x, y, s, e], i) => <g key={i} transform={`translate(${x} ${(y as number) - 10 * abs(s_(a * 5 + i * 2))}) scale(${e ? -(s as number) : s} ${s})`}><Cordeiro5 a={a + i} /></g>)}
    </g>
  </Janela>
  <g filter="url(#t2)"><Ov id="p2o13" a={a} k={1} x={360} y={1220} s={2.45} expr={a > M.fora ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} incl={4} maoE={[-56, -90]} maoD={[128, -158 + 6 * s_(a * 8)]} /></g>
  <Ref26 x={1260} y={165} txt="1SM 16:11" s={salta(a, C.p13 + 0.25, 0.25)} rot={-2} />
</V>;
// ---------------------------------------------------------------- P14 — o pai esqueceu: Davi chega correndo, suado
const c14 = (a: number) => { const e = Easing.out(Easing.quad)(k01(a, C.p14, C.p14 + 0.8)), x = lerp(2050, 1160, e), pula = abs(s_(a * 12)) * (1 - e), y = 1290 - 50 * pula, arf = 0.03 * s_(a * 11) * e; return <V>
  <Sala />
  <path d="M1390 860 L1390 330 Q1390 210 1580 210 Q1770 210 1770 330 L1770 860 Z" fill="#cfe8ef" stroke={L} strokeWidth={8} /><path d="M1390 740 Q1580 660 1770 740 L1770 860 L1390 860 Z" fill="#a9c77f" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">
    <Ps id="p2js14" a={a} k={3} x={640} y={1180} s={1.95} {...JESSE31} expr="espanto" vira={0.6} maoE={[-60, -130]} maoD={[44, -300]} />
    <Ov id="p2o14" a={a} k={1} x={260} y={1190} s={2} expr="surpresa" vira={0.65} olho={[22, -8]} maoE={[-56, -90]} maoD={[108, -150]} />
    <Ps id="p2dv14" a={a} k={4} x={x} y={y} s={2.55} ss={[1 - arf, 1 + arf]} {...DAVI31} expr="espanto" vira={-0.35} rot={-9 * (1 - e)} maoE={[-90, -150 - 50 * pula]} maoD={[90, -150 + 40 * pula]} />
    <g transform={`translate(${x + 30} ${y - 350 * 2.55})`}><FolhaCab s={2} rot={-20 + 8 * s_(a * 8)} /></g>
    <Suor a={a} x={x - 140} y={y - 800} l={-1} /><Suor a={a} x={x + 140} y={y - 790} f={0.4} /><Suor a={a} x={x + 130} y={y - 660} f={0.7} />
  </g>
  {a < C.p14 + 1 && <Poeira a={a} de={C.p14 + 0.5} x={1300} y={1000} />}
</V>; };
// ---------------------------------------------------------------- P15 — Deus já tinha escrito: o desenho dele de coroa
const c15 = (a: number) => { const k = suave(a, M.mas + 0.15, M.escr2 + 0.5); return <V>
  <FundoRaios a={a} cx={1220} cy={520} cor="#d7eaf0" cor2="#c2dfe8" />
  <g filter="url(#t2)">
    <g transform="translate(1220 600)"><Livro31 qual="dias" a={a} s={1.25} luz={0.8} esq={<Dias n={9 * k01(a, M.mas, M.escr2)} />}
      dir={<g><clipPath id="p2coroa"><rect x={-210} y={lerp(250, -300, k)} width={420} height={600} /></clipPath><g clipPath="url(#p2coroa)"><ellipse cx={0} cy={-40} rx={170} ry={220} fill="#fff0ae" /><g transform="translate(0 225) scale(1.15)"><Pessoa2 id="p2pag" {...DAVI31} cabeca="coroa" manto={{ tipo: "capa", cor: "#c8392b", cor2: "#9a2f24" }} expr="sorri" /></g></g></g>} /></g>
    <g transform={`translate(${1532 + 120 * s_(a * 9) * (k < 1 ? 1 : 0)} ${lerp(880, 330, k)}) rotate(${5 * s_(a * 13)})`}><Pena31 s={1.1} /></g>
    <Ps id="p2dv15" a={a} k={4} x={280} y={1300} s={2.2} {...DAVI31} expr={a > M.escr2 ? "espanto" : "calmo"} vira={0.7} maoE={[-60, -130]} maoD={[40, -180]} />
    <g transform={`translate(${280 + 30 * 2.2} ${1300 - 350 * 2.2})`}><FolhaCab s={1.6} rot={-20} /></g>
    <Ov id="p2o15" a={a} k={1} x={590} y={1190} s={1.75} expr={a > M.escr2 ? "ri" : "surpresa"} vira={0.6} olho={[20, -14]} maoE={[-56, -90]} maoD={[116, -172]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P16 — GOLPE: o óleo dourado na cabeça dele
const c16 = (a: number) => {
  const q = suave(a, C.p16 + 0.05, UNG - 0.15), f = k01(a, UNG - 0.14, UNG), on = a >= UNG, hx = lerp(1320, 1100, q), hy = lerp(520, 345, q);
  const DX = 900, DY = 1420, S = 2.6, topo = DY - 358 * S;
  return <V>
    <Sala chao={880} />
    {on && <><ellipse cx={DX} cy={600} rx={620} ry={520} fill="#ffe27a" opacity={0.85} filter="url(#bri2)" /><g transform={`translate(${DX} 620) rotate(${a * 14})`} opacity={0.5 * k01(a, UNG, UNG + 0.2)}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 0 L-70 -800 L70 -800 Z" fill="#fff6c8" transform={`rotate(${i * 30})`} />)}</g></>}
    <g filter="url(#t2)">
      {[0, 1, 2].map((i) => <Ps key={i} id={`p2ic${i}`} a={a} k={i + 2} x={110 + i * 195} y={1010 + (i % 2) * 30} s={1.6} {...IRMAOS31[i]} expr={on ? "espanto" : "calmo"} vira={0.6} />)}
      <Ps id="p2sm16" a={a} k={5} x={1560} y={1340} s={2.7} {...SAMUEL31} expr="sorri" vira={-0.6} incl={-6} maoE={[(hx + 110 - 1560) / 2.7, (hy - 60 - 1340) / 2.7]} maoD={[60, -130]} />
      <Ps id="p2dv16" a={a} k={4} x={DX} y={DY} s={S} ss={amassa(a, [UNG], 0.05, 0.3)} {...DAVI31} expr={on ? (a > UNG + 0.25 ? "sorri" : "olhos-fechados") : "espanto"} vira={0.1} maoE={[-66, -128]} maoD={[66, -128]} />
      <g transform={`translate(${hx} ${hy})`}><Chifre rot={lerp(20, -26, q)} /></g>
      {f > 0 && <path d={`M${hx - 6} ${hy + 30} C${hx - 90} ${hy + 40} ${DX + 40} ${topo - 90} ${DX + 6} ${lerp(hy + 40, topo + 14, f)}`} fill="none" stroke={L} strokeWidth={36} strokeLinecap="round" />}
      {f > 0 && <path d={`M${hx - 6} ${hy + 30} C${hx - 90} ${hy + 40} ${DX + 40} ${topo - 90} ${DX + 6} ${lerp(hy + 40, topo + 14, f)}`} fill="none" stroke="#f6c945" strokeWidth={26} strokeLinecap="round" />}
      {on && (() => { const d = suave(a, UNG, UNG + 0.5); return <path d={`M${DX - 100 * (0.4 + 0.6 * d)} ${topo + 30} Q${DX} ${topo - 24} ${DX + 100 * (0.4 + 0.6 * d)} ${topo + 30} q4 ${40 + 90 * d} -16 ${44 + 94 * d} q-18 -6 -14 ${-40 - 60 * d} q-14 -22 -34 -4 q-8 ${20 + 30 * d} -22 ${10 + 20 * d} q-10 -26 -30 -32 q-30 -6 -42 20 q2 ${30 + 60 * d} -16 ${34 + 60 * d} q-20 -4 -12 ${-50 - 60 * d} q-14 -4 -14 -4 Z`} fill="#f6c945" stroke={L} strokeWidth={5} strokeLinejoin="round" />; })()}
      <Ov id="p2o16" a={a} k={1} x={360} y={1250} s={2} expr={on ? "ri" : "surpresa"} vira={0.6} olho={[20, -14]} pulo={on ? 30 * abs(s_((a - UNG) * 9)) : 0} maoE={on ? [-104, -172] : [-56, -90]} maoD={on ? [104, -172] : [108, -150]} />
    </g>
    {on && <Impacto a={a} de={UNG} x={DX} y={topo + 30} r={330} n={14} />}
    <Brilhos a={a} pts={on ? [[640, 330, 40], [1180, 640, 30], [620, 700, 26], [1760, 240, 36]] : [[1500, 200, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- P17/P18 — hoje: "você veio por acidente"
const Parque: React.FC<{ id: string }> = ({ id }) => <><Campo27 id={id} /></>;
const c17 = (a: number) => { const b = salta(a, M.falou - 0.1, 0.28), mal = a > M.falou; return <V>
  <Parque id="p2h17" />
  <g filter="url(#t2)">
    <Bia id="p2b17" a={a} k={3} x={1100} y={1330} s={2.6} expr={mal ? "espanto" : "sorri"} vira={mal ? 0.3 : -0.3} incl={mal ? 7 : 2 * s_(a * 3)} />
    <Ov id="p2o17" a={a} k={1} x={420} y={1220} s={2.4} expr={mal ? "medo" : "feliz"} vira={0.6} olho={[20, -12]} maoE={[-56, -90]} maoD={mal ? [96, -170] : [84, -100 + 20 * s_(a * 7)]} />
    {b > 0 && <g transform={`translate(1400 ${255 + 6 * s_(a * 9)}) scale(${b}) rotate(3)`}><BalaoFeio a={a} w={820} h={300} ponta={[-130, 210]} linhas={[["VOCÊ VEIO POR", 90], ["*ACIDENTE*", 130]]} /></g>}
  </g>
</V>; };
const c18 = (a: number) => { const k = suave(a, C.p18, C.p19), g = salta(a, M.acid - 0.06, 0.25); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#cdd5dc" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-100 + i * 190} ${-100 + ((i * 97) % 200) + ((a * 260) % 200)} l-20 90`} stroke="#aab6c2" strokeWidth={12} strokeLinecap="round" />)}
  <g filter="url(#t2)">
    <Bia id="p2b18" a={a} k={3} x={720} y={1560} s={3.3} expr="triste" vira={0.2} incl={lerp(4, 13, k)} lagrima={0.5 * k01(a, M.acid, C.p19)} />
    <Ov id="p2o18" a={a} k={1} x={220} y={1240} s={1.95} expr="firme" vira={0.6} olho={[20, -14]} incl={-6} maoE={[-52, -92]} maoD={[76, -110]} objD={<g transform="translate(14 -40)"><LivroFechado31 qual="dias" s={0.26} rot={8} /></g>} />
    <g transform={`translate(${lerp(1460, 1350, k)} ${lerp(330, 440, k)}) rotate(-4) scale(${1 + 0.06 * g})`}><BalaoFeio a={a} w={880} h={420} linhas={[["VOCÊ VEIO POR", 92], ["*ACIDENTE*", 156]]} /></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — a ovelha amassa o balão com o livro; Bia abraça o livro
const c19 = (a: number) => {
  const bate = k01(a, PAF - 0.16, PAF), on = a >= PAF, m = k01(a, PAF, PAF + 0.35), voo = suave(a, PAF + 0.12, M.leu - 0.08), tem = voo >= 1;
  const lx = lerp(lerp(560, 690, bate), 1130, voo), ly = lerp(lerp(440, 560, bate), 1350 - 158 * 2.7, voo) - 170 * s_(Math.PI * voo);
  return <V>
    <Parque id="p2h19" />
    {tem && <ellipse cx={1150} cy={640} rx={520} ry={460} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />}
    <g filter="url(#t2)">
      <Bia id="p2b19" a={a} k={3} x={1150} y={1350} s={2.7} ss={amassa(a, [M.leu - 0.08], 0.07, 0.3)} expr={tem ? "sorri" : on ? "espanto" : "triste"} vira={tem ? 0 : -0.5} incl={tem ? -5 + 2 * s_(a * 4) : 6} maoE={tem ? [-64, -142] : [-66, -128]} maoD={tem ? [64, -142] : [66, -128]} />
      <Ov id="p2o19" a={a} k={1} x={lerp(380, 470, bate)} y={1240 - 70 * s_(Math.PI * k01(a, PAF - 0.3, PAF + 0.1))} s={2.3} expr={tem ? "ri" : "firme"} vira={0.6} olho={[20, -10]} incl={lerp(-10, 12, bate)} maoE={[-56, -90]} maoD={voo > 0 ? [108, -120] : [lerp(60, 110, bate), lerp(-220, -150, bate)]} />
      {m < 1 && <g transform={`translate(${760 - 240 * m} ${420 + 500 * m * m}) rotate(${-4 - 60 * m}) scale(${1 - 0.65 * m} ${(1 - 0.65 * m) * (1 - 0.3 * Math.min(1, m * 5))})`}><BalaoFeio a={a} w={760} h={300} linhas={on ? [] : [["VOCÊ VEIO POR", 80], ["*ACIDENTE*", 120]]} /></g>}
      {on && Array.from({ length: 8 }, (_, i) => { const u = k01(a, PAF, PAF + 0.7), g = (i / 8) * Math.PI * 2; return u < 1 ? <path key={i} transform={`translate(${760 + Math.cos(g) * 460 * u} ${420 + Math.sin(g) * 300 * u + 300 * u * u}) rotate(${i * 45 + 300 * u}) scale(${1 - u * 0.6})`} d="M-40 -20 L30 -34 L14 32 Z" fill="#b9aec4" stroke={L} strokeWidth={5} strokeLinejoin="round" /> : null; })}
      <g transform={`translate(${lx} ${ly})`}><LivroFechado31 qual="dias" s={tem ? 0.62 : 0.5} rot={tem ? -5 + 2 * s_(a * 4) : lerp(-30, 14, bate) + 360 * voo} /></g>
      {tem && [-1, 1].map((l) => <circle key={l} cx={1150 + l * 66 * 2.7} cy={1350 - 142 * 2.7} r={33} fill="#ecbd96" stroke={L} strokeWidth={9} />)}
    </g>
    {on && <Impacto a={a} de={PAF} x={760} y={430} r={330} n={12} />}
    {tem && <Brilhos a={a} pts={[[800, 500, 32], [1560, 460, 36], [1520, 830, 26]]} />}
    <Placa x={1380} y={175} w={900} rot={-2} linhas={[["NÃO LEU O *LIVRO*", 104]]} s={salta(a, M.leu - 0.08, 0.22)} />
  </V>;
};

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.04, 960, 540, 1060, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1200, 620), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 1150, 620), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1000, 640), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1180, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 900, 640), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.03, 960, 540, 960, 700), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.08, 960, 540, 1240, 580), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.06, 960, 540, 1300, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.06, 960, 540, 900, 600), tremor: (a) => tremor(a, [UNG], 14, 0.35), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c19 },
];
export const APOIO_2: Ap[] = [
  { t: LIVRO - 0.05, txt: "CADA DIA SEU TEM *PÁGINA*", ate: C.p2 },
  { t: M.antes - 0.05, txt: "ANTES DE O DIA *EXISTIR*", ate: M.tds - 0.1 },
  { t: w("I1b2", "O") - 0.05, txt: "O DIA DO SEU *PRIMEIRO CHORO*", ate: C.p6 },
  { t: M.quase - 0.05, txt: "O DIA DO *QUASE DESISTI*", ate: C.p7 },
  { t: M.cantou - 0.05, txt: "QUEM *CANTOU* ISSO?", ate: M.davi - 0.1 },
  { t: M.filho - 0.05, txt: "O FILHO QUE O PAI *ESQUECEU*", ate: T.I1d - 0.1 },
  { t: M.prof - 0.05, txt: "SAMUEL FOI ESCOLHER UM *REI*", ate: C.p11 },
  { t: w("I1d", "lá") - 0.05, txt: "CUIDANDO DAS *OVELHAS*", ate: C.p14 },
  { t: M.esq2 - 0.45, txt: "O PAI *ESQUECEU*", ate: M.mas - 0.1 },
  { t: M.escr2 - 0.05, txt: "DEUS JÁ TINHA *ESCRITO*", ate: C.p16 },
  { t: M.ser - 0.05, txt: "O ESQUECIDO VIROU *REI*", ate: C.p17 },
  { t: M.alg - 0.05, txt: "JÁ TE DISSERAM *ISSO?*", ate: C.p18 },
];
export const SFX_2: Sfx[] = [
  { t: LIVRO, sfx: "tum", forca: 0.55 }, { t: LIVRO + 0.05, sfx: "livro_abre", forca: 0.5 }, { t: C.p2, sfx: "pagina", forca: 0.45 }, { t: M.escr, sfx: "marca_texto", forca: 0.45 },
  { t: C.p4 + 0.2, sfx: "caneta", forca: 0.4 }, { t: M.tds, sfx: "coral_brilho", forca: 0.4 }, { t: C.p5, sfx: "pagina", forca: 0.45 }, { t: C.p6, sfx: "pagina", forca: 0.4 }, { t: C.p7, sfx: "pagina", forca: 0.4 }, { t: M.hoje, sfx: "luz", forca: 0.4 },
  { t: C.p8, sfx: "passaros", forca: 0.3 }, { t: M.davi, sfx: "ding", forca: 0.4 }, { t: M.esq, sfx: "pop", forca: 0.45 }, { t: C.p10, sfx: "porta", forca: 0.4 }, { t: M.rei - 0.1, sfx: "tilintar", forca: 0.35 },
  ...[0, 2, 4, 6].map((i) => ({ t: lerp(M.mostrou, M.sete + 0.3, i / 6), sfx: "pop", forca: 0.3 })), { t: M.oitavo, sfx: "boing", forca: 0.35 }, { t: C.p14, sfx: "whoosh", forca: 0.45 }, { t: M.escr2 - 0.1, sfx: "caneta", forca: 0.45 },
  { t: UNG, sfx: "impacto_luz", forca: 0.6 }, { t: UNG + 0.1, sfx: "coral_brilho", forca: 0.5 }, { t: M.falou - 0.1, sfx: "baque", forca: 0.35 }, { t: PAF, sfx: "papel_arranca", forca: 0.55 }, { t: M.leu - 0.08, sfx: "abraco", forca: 0.45 },
];
