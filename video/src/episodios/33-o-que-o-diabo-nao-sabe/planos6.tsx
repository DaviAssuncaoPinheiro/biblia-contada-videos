// Ep. 33 — PARTE 6, item 4 "SER PERDOADO" (I4–I4h + J1): o presente · a cruz que não foi dos anjos · os anjos espiando ·
// a OVELHA PERDIDA (a mascote) e o plano dela nos ombros de Jesus · a festa na vila · o rolo de erros do Diabinho que fica em branco.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { Arvore2, Casa2, Flores2, Morro2, Nuvem2, Pedra2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Cruz31 } from "../31-os-livros-que-deus-tem/kit31";
import { boca, D, INI, k01, lerp, lerpP, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { ANJO33, Bia, Campo27, Ceu32, Coracao32, Diabo26, IDOSA32, J27, JESUS2, Ovelhinha33, Placa, Rafa, Rebanho33, Ref26, Sala33, Tio, VIZ33 } from "./kit33";
import { Cerca6, Galho6, Mato6, NoOmbro6, Nuvem6, Presente6, Rolo6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs, L = J27.stroke as string;
const M = {
  quarta: w("I4", "quarta"), nunca: w("I4", "nunca"), sentir: w("I4", "sentir"),
  quatro: w("I4b", "Quatro"), ele: w("I4b", "ele"), nsabe: w("I4b", "não"), ser: w("I4b", "ser"), perdoado: w("I4b", "perdoado"),
  reb: w("I4c", "rebelaram"), teve: w("I4c", "não"), cruz: w("I4c", "cruz"), heb: w("I4c", "Hebreus"), anjo: w("I4c", "anjo"), socorrer: w("I4c", "socorrer"), foi: w("I4c", "Foi"), gente: w("I4c", "gente"),
  ateos: w("I4d", "até"), anjos: w("I4d", "anjos"), olhar: w("I4d", "olhar"), perto: w("I4d", "perto"), porque: w("I4d", "Porque"), igual: w("I4d", "igual"),
  explicou: w("I4e", "explicou"), hist: w("I4e", "história"), um: w("I4e", "Um"), cem: w("I4e", "cem"), uma: w("I4e", "uma", 2), perdeu: w("I4e", "perdeu"),
  deixou: w("I4f", "deixou"), noventa: w("I4f", "noventa"), atras: w("I4f", "atrás"), procurou: w("I4f", "Procurou"), ate: w("I4f", "até"), achar: w("I4f", "achar"), quando: w("I4f", "quando"), achou: w("I4f", "achou"), ndeu: w("I4f", "não"), bronca: w("I4f", "bronca"), botou: w("I4f", "Botou"), ombro: w("I4f", "ombro"),
  chamou: w("I4g", "chamou"), viz: w("I4g", "vizinhos"), comem: w("I4g", "comemorar"), falou: w("I4g", "falou"),
  ceu: w("J1", "céu"), festa: w("J1", "festa"), pessoa: w("J1", "pessoa"), volta: w("J1", "volta"),
  contar: w("I4h", "contar"), u1: w("I4h", "Um"), por: w("I4h", "por"), u2: w("I4h", "um"), soEle: w("I4h", "só"), acontece: w("I4h", "acontece"), depois: w("I4h", "depois"), perdoa: w("I4h", "perdoa"),
};
const C = {
  s1: INI.i4, s2: D(T.I4b - 0.08), s3: D(w("I4b", "o") - 0.06), s4: D(T.I4c - 0.08), s4b: D(M.teve - 0.08), s5: D(M.heb - 0.08), s6: D(M.anjo - 0.4), s7: D(M.socorrer - 0.05),
  s8: D(T.I4d - 0.08), s9: D(M.olhar - 0.12), s10: D(M.porque - 0.08), s11: D(T.I4e - 0.08), s12: D(M.um - 0.08), s13: D(M.perdeu + 0.22), s14: D(M.noventa - 0.06),
  s15: D(M.procurou - 0.5), s16: D(M.achar - 0.1), s17: D(M.ndeu - 0.3), s18: D(M.bronca + 0.45), s19: D(M.comem - 0.05), s20: D(T.J1 - 0.08),
  s21: D(T.I4h - 0.08), s22: D(M.u1 - 0.1), s23: D(M.depois - 0.12),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const Raios: React.FC<{ x: number; y: number; a: number; o?: number; cor?: string; n?: number }> = ({ x, y, a, o = 0.55, cor = "#fff6cf", n = 16 }) => <g transform={`translate(${x} ${y})`} opacity={o}>{Array.from({ length: n }, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n + a * 5})`} d="M0 0 L-54 -1500 L54 -1500 Z" fill={cor} />)}</g>;
/** morro de dia com sol (fundo do calvário e da busca) */
const Morros: React.FC<{ id: string; a: number; ceu?: [string, string] }> = ({ id, a, ceu = ["#bfe2ee", "#c9dcae"] }) => <g><rect x={-200} y={-200} width={2320} height={1480} fill={ceu[0]} /><Nuvem2 x={420 + 18 * s_(a * 0.5)} y={320} s={0.9} /><Nuvem2 x={1640 - 14 * s_(a * 0.4)} y={180} s={0.8} /><Morro2 id={`${id}a`} longe d="M-200 700 Q300 540 800 660 Q1400 520 2120 680 L2120 1300 L-200 1300 Z" cor={ceu[1]} /></g>;
const Coracoes: React.FC<{ a: number; t0: number; x: number; y: number; n?: number; dx?: number }> = ({ a, t0, x, y, n = 5, dx = 420 }) => <g>{Array.from({ length: n }, (_, i) => { if (a < t0 + i * 0.12) return null; const p = ((a - t0 - i * 0.12) * 0.45) % 1; return <g key={i} transform={`translate(${x + ((i * 0.618) % 1 - 0.5) * dx * 2 + 16 * s_(a * 3 + i)} ${y - 320 * p})`} opacity={Math.sin(Math.PI * Math.min(0.92, p + 0.08))}><Coracao32 s={0.2 + (i % 2) * 0.07} bate={0.5} /></g>; })}</g>;

// ---------------------------------------------------------------- S1 — a quarta: um presente que o Diabinho nunca ganhou
const c1 = (a: number) => { const cai = Easing.in(Easing.quad)(k01(a, C.s1 + 0.05, M.quarta + 0.12)), p = pulso(a, [M.quarta + 0.12], 8), n = a > M.nunca - 0.05; return <V>
  <Sala33 janela={null} cor={["#fdf0cf", "#f8e2ac"]} />
  <Raios x={1000} y={640} a={a} o={0.6} />
  <g filter="url(#t2)">
    <Diabo26 x={1560} y={1170} s={2.4} espelha expr={n ? "medo" : "sonso"} olho={[14, -2]} rot={-4 - 3 * s_(a * 3)} maoE={[-70, -90]} maoD={[n ? 150 : 110, n ? -175 + 8 * s_(a * 18) : -110]} fase={a * 5} garraD={n} />
    <g transform={`translate(1000 ${lerp(-260, 930, cai)}) scale(${1 + 0.07 * p} ${1 - 0.09 * p})`}><Presente6 a={a} s={1.25} /></g>
    <Ov id="p6o1" a={a} k={1} x={430} y={1200} s={2.55} expr={a > M.sentir - 0.2 ? "doce" : "surpresa"} vira={0.6} olho={[22, lerp(-20, 4, cai)]} incl={3 * s_(a * 2)} maoE={[-44, -110]} maoD={a > M.sentir - 0.2 ? [30, -130] : [115, -165]} />
  </g>
  <Poeira a={a} de={M.quarta + 0.12} x={1000} y={930} s={2.2} />
  <Brilhos a={a} pts={a > M.quarta + 0.2 ? [[690, 470, 40], [1310, 520, 32], [760, 830, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- S2 — chacoalha no ouvido, cheira… não entende
const c2 = (a: number) => { const T2 = M.nsabe - 0.15, cheira = a > T2, sh = cheira ? 0 : s_((a - C.s2) * 26), bob = cheira ? abs(s_((a - T2) * 9)) : 0; return <V>
  <Sala33 janela={null} cor={["#fdf0cf", "#f8e2ac"]} />
  <Raios x={1100} y={560} a={a} o={0.45} />
  <g filter="url(#t2)">
    <Diabo26 x={1420} y={1420} s={3.4} expr={cheira ? "tonto" : "esforco"} olho={[-14, 4]} rot={cheira ? -10 - 4 * bob : 5 * sh} maoE={[cheira ? -170 : -175, cheira ? -120 : -240 + 14 * sh]} maoD={[cheira ? -60 : -80, cheira ? -100 : -130 + 14 * sh]} fase={a * 9} />
    <g transform={`translate(${cheira ? 880 : 900 + 22 * sh} ${cheira ? 1020 - 14 * bob : 800 + 30 * sh}) rotate(${cheira ? 4 : 12 * sh})`}><Presente6 a={a} s={1.0} /></g>
    <Ov id="p6o2" a={a} k={1} x={330} y={1240} s={2.4} expr={cheira ? "ri" : "surpresa"} vira={0.6} olho={[22, -6]} incl={cheira ? 4 * s_(a * 7) : 7} maoE={[-60, -90]} maoD={cheira ? [34, -176] : [105, -150]} />
  </g>
  {!cheira && <g fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" opacity={0.7}><path d={`M${560 - 14 * abs(sh)} 520 q-40 50 0 110 M${520 - 20 * abs(sh)} 480 q-60 80 0 190`} /></g>}
  {cheira && <g fill="none" stroke={L} strokeWidth={8} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${1120 + i * 14} ${690 - i * 46} q40 -26 66 0 t60 -6`} opacity={0.35 + 0.4 * abs(s_(a * 9 + i))} />)}</g>}
  {cheira && <g transform={`translate(1560 330) rotate(${8 * s_(a * 4)}) scale(${salta(a, T2 + 0.15, 0.3)})`}><text fontFamily={FONTE.titulo} fontSize={300} fill="#d8392b" stroke="#fffaf0" strokeWidth={26} paintOrder="stroke" textAnchor="middle">?</text></g>}
</V>; };
// ---------------------------------------------------------------- S3 — a Bia abre: a luz sai
const c3 = (a: number) => { const ab = Easing.out(Easing.back(1.2))(k01(a, M.ser - 0.05, M.ser + 0.45)); return <V>
  <Sala33 janela={null} cor={["#fdf0cf", "#f8e2ac"]} />
  <g filter="url(#t2)">
    <g transform="translate(900 1000)"><Presente6 a={a} s={1.15} abre={ab} /></g>
    <Bia id="p6b3" a={a} k={2} x={1390} y={1360} s={2.75} expr={ab > 0.5 ? "sorri" : "calmo"} vira={-0.5} incl={-6 * ab} maoE={[-128, -150]} maoD={[60, -150 - 40 * ab]} />
    <Ov id="p6o3" a={a} k={1} x={400} y={1190} s={2.3} expr={ab > 0.5 ? "ri" : "doce"} vira={0.7} olho={[22, -16]} pulo={ab > 0.5 ? 16 * abs(s_((a - M.ser) * 8)) : 0} maoE={ab > 0.5 ? [-108, -175] : [-20, -110]} maoD={ab > 0.5 ? [112, -185] : [20, -110]} />
    <Diabo26 x={lerp(1800, 1830, ab)} y={lerp(800, 620, ab)} s={1.25} espelha expr={ab > 0.3 ? "susto" : "sonso"} rot={-14 * ab} maoE={ab > 0.3 ? [-40, -230] : [-100, -80]} maoD={ab > 0.3 ? [60, -230] : [100, -80]} fase={a * 10} />
  </g>
  <Brilhos a={a} pts={ab > 0.4 ? [[640, 330, 44], [1180, 250, 36], [760, 620, 30], [1650, 420, 30], [1050, 140, 28]] : []} />
</V>; };
// ---------------------------------------------------------------- S4 — os anjos que se rebelaram: o Diabinho joga a auréola fora
const c4 = (a: number) => { const j = k01(a, M.reb - 0.1, M.reb + 0.7); return <V>
  <Ceu32 a={a} y={900} />
  <g filter="url(#t2)">
    <Diabo26 x={1180} y={990} s={2.3} expr="bravo" olho={[j > 0 ? 10 : -6, 0]} rot={j > 0 ? 6 : -3 * s_(a * 3)} maoE={[-96, -90]} maoD={j > 0 ? [190, -190 + 60 * j] : [90, -330]} fase={a * 6} />
    <g transform={`translate(${j > 0 ? lerp(1387, 1760, j) : 1387} ${j > 0 ? 231 + 760 * j * j - 260 * j : 231}) rotate(${600 * j})`}><ellipse rx={118} ry={40} fill="none" stroke={L} strokeWidth={34} /><ellipse rx={118} ry={40} fill="none" stroke="#f8dc8f" strokeWidth={21} /></g>
    <Ov id="p6o4" a={a} k={1} x={430} y={1100} s={2.4} expr={j > 0.1 ? "triste" : "surpresa"} vira={0.6} olho={[22, j > 0.5 ? 6 : -10]} incl={5} maoE={[-30, -130]} maoD={[30, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- S4b — não teve cruz pra eles: ele olha de longe, atrás da cerca
const c4b = (a: number) => <V>
  <Morros id="p6c" a={a} />
  <Raios x={1330} y={470} a={a} o={0.5} cor="#ffedaa" />
  <Sol2 x={1330} y={470} r={150} />
  <Morro2 id="p6c2" d="M-200 900 Q300 800 760 920 Q1340 640 2120 900 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <Flores2 pts={[[1030, 900], [1650, 880], [1780, 960], [1180, 990]]} /><Tufos pts={[[960, 940], [1560, 860], [760, 1000]]} />
  <g filter="url(#t2)">
    <g transform="translate(1330 850) scale(1.3)"><Cruz31 /></g>
    <Diabo26 x={330} y={930} s={1.6} expr="medo" olho={[14, -6]} maoE={[-62, -106]} maoD={[62, -106]} fase={a * 2} />
    <Cerca6 x0={-60} x1={700} y={960} h={210} />
    <Ov id="p6o4b" a={a} k={1} x={1010} y={1180} s={2.05} expr="doce" vira={0.6} olho={[20, -16]} incl={-4 + 1.5 * s_(a * 2)} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
</V>;
// ---------------------------------------------------------------- S5 — Hebreus 2:16
const c5 = (a: number) => <V>
  <Ceu32 a={a} y={950} quente />
  <g filter="url(#t2)">
    <Ps id="p6j5" a={a} k={2} x={1420} y={1420} s={3.1} {...JESUS2} expr="sorri" vira={-0.5} incl={-4 + 1.5 * s_(a * 2)} maoE={[-112, -200 + 4 * s_(a * 3)]} maoD={[40, -160]} />
    <Ov id="p6o5" a={a} k={1} x={420} y={1180} s={2.45} expr="feliz" vira={0.6} olho={[22, -16]} incl={-3 + 2 * s_(a * 2.4)} maoE={[-44, -104]} maoD={[112, -186 + 6 * s_(a * 6)]} />
  </g>
  <Ref26 x={840} y={390} txt="HB 2:16" s={1.9 * salta(a, M.heb - 0.02, 0.3)} rot={-4} />
  <Brilhos a={a} pts={[[640, 620, 34], [1050, 220, 30], [1820, 330, 34]]} />
</V>;
// ---------------------------------------------------------------- S6 — não foi anjo que ele veio socorrer: ele passa por eles e desce
const c6 = (a: number) => { const u = suave(a, C.s6, C.s7 + 0.2); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe0ec" /><Luz x={1400} y={200} rx={700} ry={450} />
  <Morro2 id="p6f" d="M-200 1000 Q600 880 1200 960 Q1700 900 2120 940 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    {[[400, 640, 1.35], [720, 600, 1.45], [1040, 650, 1.3]].map(([x, y, s], i) => <Ps key={i} id={`p6an${i}`} a={a} k={i + 3} x={x} y={y + 8 * s_(a * 2 + i * 2)} s={s} {...ANJO33} expr="sorri" vira={0.6} incl={6} maoE={[-70, -140]} maoD={i === 1 ? [118, -170] : [112, -250 + 14 * s_(a * 8 + i)]} />)}
    <Nuvem6 x={720} y={560} w={900} a={a} h={90} />
    <Ps id="p6j6" a={a} k={2} x={lerp(1440, 1520, u)} y={lerp(1020, 1240, u)} s={lerp(2.3, 2.7, u)} {...JESUS2} expr="sorri" vira={-0.6} incl={-6} maoE={[-150, -130]} maoD={[60, -130]} />
    <Ov id="p6o6" a={a} k={1} x={lerp(560, 640, u)} y={1160} s={1.85} expr="surpresa" vira={0.7} olho={[22, -6]} maoE={[-60, -90]} maoD={[112, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- S7 — foi GENTE: todo mundo chegando na cruz, Jesus abraça
const c7 = (a: number) => { const ch = Easing.out(Easing.quad)(k01(a, C.s7 - 0.3, M.gente + 0.2)); const g = (x0: number, x1: number, i: number) => ({ x: lerp(x0, x1, ch), y: 1200 - (ch < 1 ? 16 * abs(s_(a * 9 + i)) : 0) }); const ab = suave(a, M.foi - 0.3, M.gente); return <V>
  <Morros id="p6g" a={a} ceu={["#fbe3ac", "#d3dfa4"]} />
  <Raios x={1140} y={420} a={a} o={0.6} />
  <Morro2 id="p6g2" d="M-200 920 Q500 800 1100 860 Q1600 820 2120 940 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    <g transform="translate(1140 890) scale(1.45)"><Cruz31 /></g>
    <Ps id="p6v0" a={a} k={3} {...g(-260, 190, 0)} s={2.0} {...IDOSA32} expr="sorri" vira={0.6} maoE={[-60, -130]} maoD={[96, -190]} />
    <Tio id="p6v1" a={a} k={4} {...g(-60, 500, 1)} s={2.05} expr="sorri" vira={0.6} maoE={[-70, -140]} maoD={[104, -200]} />
    <Ps id="p6v2" a={a} k={5} {...g(200, 830, 2)} s={2.1} {...VIZ33[0]} expr="sorri" vira={0.5} maoE={[-70, -140]} maoD={[80, -170]} />
    <Ps id="p6j7" a={a} k={2} x={1560} y={1320} s={2.85} {...JESUS2} expr={ab > 0.7 ? "olhos-fechados" : "sorri"} vira={-0.6} incl={-7 * ab} maoE={lerpP([-124, -210], [-118, -168], ab)} maoD={lerpP([110, -210], [40, -168], ab)} />
    <Rafa id="p6v3" a={a} k={6} x={lerp(940, 1350, ch)} y={1300} s={2.15} expr={ab > 0.6 ? "olhos-fechados" : "sorri"} vira={0.5} incl={9 * ab} rot={6 * ab} maoE={[-40, -150]} maoD={[100, -205]} />
    <g transform="translate(1560 1320) scale(2.85)" opacity={ab > 0.6 ? 1 : 0}><circle cx={-118} cy={-168} r={14} fill="#ecbd96" stroke={L} strokeWidth={4} /></g>
    <Ov id="p6o7" a={a} k={1} x={lerp(300, 640, ch)} y={1240} s={1.6} expr="ri" vira={0.6} pulo={ch < 1 ? 20 * abs(s_(a * 9)) : 0} olho={[18, -14]} maoE={[-90, -170]} maoD={[96, -178]} />
  </g>
  <Coracoes a={a} t0={M.gente} x={1420} y={520} dx={240} />
</V>; };
// ---------------------------------------------------------------- S8 — até os anjos queriam olhar: três cabeças na beira da nuvem
const Anjos: React.FC<{ a: number; id: string; pos: [number, number, number, number][]; expr?: "espanto" | "sorri" | "calmo"; olho?: number }> = ({ a, id, pos, expr = "espanto", olho = -0.6 }) => <>{pos.map(([x, y, s, rot], i) => <Ps key={i} id={`${id}${i}`} a={a} k={i + 3} x={x} y={y + 6 * s_(a * 2.4 + i * 2)} s={s} rot={rot} {...ANJO33} expr={expr} vira={olho} incl={rot * 0.6} maoE={[-52, -168]} maoD={[52, -168]} />)}</>;
const c8 = (a: number) => { const p = (d: number) => Easing.out(Easing.back(1.5))(k01(a, d, d + 0.35)); const p1 = p(C.s8 + 0.1), p2 = p(M.ateos - 0.05), p3 = p(M.anjos - 0.05); return <V>
  <Ceu32 a={a} y={2000} />
  <Morro2 id="p6h" d="M-200 960 Q500 860 1100 940 Q1600 880 2120 920 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <Luz x={1300} y={260} rx={600} ry={420} />
  <g filter="url(#t2)">
    <clipPath id="p6cl8"><rect x={500} y={-200} width={1800} height={860} /></clipPath>
    <g clipPath="url(#p6cl8)"><Anjos a={a} id="p6k" pos={[[1340, lerp(1000, 640, p3), 1.6, -3]]} />
      <Anjos a={a} id="p6l" pos={[[1080, lerp(1150, 800, p1), 1.75, -13], [1610, lerp(1150, 790, p2), 1.75, 12]]} /></g>
    <Nuvem6 x={1340} y={560} w={940} a={a} h={150} />
    {[[1010, 575], [1160, 590], [1270, 585], [1410, 585], [1540, 590], [1690, 575]].map(([x, y], i) => <circle key={i} cx={x} cy={y + lerp(330, 0, i < 2 ? p1 : i < 4 ? p3 : p2)} r={24} fill="#f8d3b4" stroke={L} strokeWidth={6} opacity={(i < 2 ? p1 : i < 4 ? p3 : p2) > 0.8 ? 1 : 0} />)}
    <Ov id="p6o8" a={a} k={1} x={430} y={1170} s={2.35} expr="ri" vira={0.7} olho={[22, -20]} incl={-9} maoE={[-44, -96]} maoD={[108 + 16 * s_(a * 11), -188]} />
  </g>
  <Ref26 x={580} y={360} txt="1 PE 1:12" s={1.35 * salta(a, C.s8 + 0.35, 0.3)} rot={-4} />
</V>; };
// ---------------------------------------------------------------- S9 — olhar isso de perto: close dos curiosos (a ovelha espreme junto)
const c9 = (a: number) => { const d = suave(a, M.perto - 0.3, M.perto + 0.2); return <V>
  <Ceu32 a={a} y={2000} quente />
  <g filter="url(#t2)">
    <Anjos a={a} id="p6m" olho={-0.2} pos={[[1190, 1440 + 60 * d, 3.1, -4], [620, 1570 + 70 * d, 3.0, -10], [1720, 1550 + 70 * d, 3.0, 10]]} />
    <g transform="translate(230 780) scale(1.6)"><Ov id="p6o9" a={a} k={1} x={0} y={160} s={1} expr="surpresa" vira={0.6} olho={[18, 18]} incl={8 * d} maoE={[-40, -96]} maoD={[50, -96]} /></g>
    <Nuvem6 x={960} y={880 + 50 * d} w={2200} a={a} h={260} />
    {[[500, 892], [720, 900], [1070, 892], [1310, 892], [1600, 900], [1840, 892]].map(([x, y], i) => <circle key={i} cx={x} cy={y + 50 * d} r={40} fill="#f8d3b4" stroke={L} strokeWidth={8} />)}
  </g>
  <Brilhos a={a} pts={[[360, 300, 34], [900, 180, 28], [1500, 220, 36], [1860, 420, 26]]} />
</V>; };
// ---------------------------------------------------------------- S10 — nunca viram nada igual: lá embaixo, o abraço
const c10 = (a: number) => <V>
  <Ceu32 a={a} y={2000} quente />
  <Raios x={1180} y={800} a={a} o={0.7} />
  <Morro2 id="p6n" d="M-200 960 Q500 880 1100 930 Q1600 890 2120 950 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    <clipPath id="p6cl10"><rect x={600} y={-200} width={1500} height={570} /></clipPath>
    <g clipPath="url(#p6cl10)"><Anjos a={a} id="p6p" olho={-0.1} expr="espanto" pos={[[1050, 540, 1.15, -12], [1330, 500, 1.2, 0], [1610, 540, 1.15, 12]]} /></g>
    <Nuvem6 x={1330} y={290} w={880} a={a} h={130} />
    <Ps id="p6j10" a={a} k={2} x={1340} y={1330} s={2.4} {...JESUS2} expr="olhos-fechados" vira={-0.5} incl={-9} maoE={[-112, -158]} maoD={[20, -176]} />
    <Rafa id="p6r10" a={a} k={6} x={1050} y={1330} s={2.2} expr="olhos-fechados" vira={0.5} incl={11} rot={6} maoE={[-30, -170]} maoD={[104, -196]} />
    <g transform="translate(1340 1330) scale(2.4)"><circle cx={-116} cy={-160} r={14} fill="#ecbd96" stroke={L} strokeWidth={4} /></g>
    <Ov id="p6o10" a={a} k={1} x={380} y={1180} s={2.1} expr={a > M.igual - 0.15 ? "chora" : "doce"} lagrima={a > M.igual - 0.15 ? k01(a, M.igual - 0.15, M.igual + 0.5) : 0} vira={0.7} olho={[20, -10]} incl={5 + 2 * s_(a * 2)} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
  <Coracoes a={a} t0={C.s10} x={1190} y={720} dx={260} />
</V>;
// ---------------------------------------------------------------- S11 — Jesus conta uma história
const c11 = (a: number) => { const h = salta(a, M.hist - 0.15, 0.35, 1.4); return <V>
  <Campo27 id="p6q" />
  <g filter="url(#t2)">
    <Pedra2 x={1420} y={1060} s={5} />
    <Ps id="p6j11" a={a} k={2} x={1420} y={1340} s={2.85} {...JESUS2} expr={a > M.explicou - 0.2 ? "fala" : "sorri"} boca={boca(a, "I4e")} vira={-0.55} incl={-4 + 1.5 * s_(a * 2.4)} maoE={[-126, -190 - 24 * suave(a, M.explicou, M.hist)]} maoD={[60, -148]} />
    <Ov id="p6o11" a={a} k={1} x={470} y={1140} s={2.3} sentada expr={a > M.hist ? "surpresa" : "doce"} vira={0.7} olho={[22, -16]} incl={-5 + 2 * s_(a * 2)} maoE={[-22, -96]} maoD={[22, -96]} />
  </g>
  {h > 0 && <g transform={`translate(850 ${420 + 8 * s_(a * 2.4)}) scale(${h})`} filter="url(#t2)">{[[190, 170, 20], [240, 205, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" stroke={L} strokeWidth={6} />)}<ellipse rx={210} ry={150} fill="#fffdf6" stroke={L} strokeWidth={8} /><g transform="translate(-6 82) scale(1.05)"><Ovelhinha33 a={a} /></g></g>}
</V>; };
// ---------------------------------------------------------------- S12 — cem ovelhas → 99
const c12 = (a: number) => { const t99 = M.uma, v = a >= t99, p = pulso(a, [t99], 7); return <V>
  <Campo27 id="p6s" />
  <g filter="url(#t2)">
    <Rebanho33 a={a} n={11} x0={-20} x1={1300} y={820} s={1.25} />
    <Ps id="p6j12" a={a} k={2} x={1560} y={1300} s={2.8} {...JESUS2} cajado expr={v ? "espanto" : "sorri"} vira={-0.6} incl={v ? 4 : -3} maoE={[-118, -215 + (v ? 0 : 14 * abs(s_(a * 9)))]} maoD={[84, -160]} />
    <Ov id="p6o12" a={a} k={1} x={lerp(540, -260, k01(a, C.s12 + 0.25, t99))} y={1200 - 22 * abs(s_(a * 8))} s={1.95} expr="ri" vira={-0.8} olho={[-22, -14]} incl={-6} maoE={[-112, -170]} maoD={[30, -96]} />
    <g transform={`translate(${lerp(300, -420, k01(a, C.s12 + 0.15, t99 - 0.1))} ${590 + 40 * s_(a * 7)})`}>{[-1, 1].map((l) => <path key={l} d="M0 0 C30 -54 76 -30 44 2 C66 30 24 46 0 8 Z" transform={`scale(${l * (0.55 + 0.45 * abs(s_(a * 14)))} 1)`} fill="#f2a03c" stroke={L} strokeWidth={5} strokeLinejoin="round" />)}<path d="M0 -12 L0 18" stroke={L} strokeWidth={10} strokeLinecap="round" /></g>
  </g>
  <Placa x={v ? 880 : 1060} y={360} w={430} rot={v ? 4 : -3} linhas={[[v ? "*99*" : "100", 220]]} s={salta(a, M.cem - 0.25, 0.28) * (1 + 0.12 * p)} />
</V>; };
// ---------------------------------------------------------------- S13 — a mascote sozinha, longe, no mato alto
const Perdida: React.FC<{ a: number }> = ({ a }) => <g>
  <Morros id="p6t" a={a} ceu={["#c9e4ea", "#c9dcae"]} /><Sol2 x={1560} y={240} r={60} />
  <Morro2 id="p6t2" d="M-200 760 Q500 680 1100 740 Q1700 660 2120 760 L2120 1300 L-200 1300 Z" cor="#b5cd88" />
  <g filter="url(#t2)"><Arvore2 id="p6ta" x={1700} y={780} s={1.3} seed={5} />{[[120, 790, 170], [380, 760, 140], [700, 780, 160], [1240, 770, 150], [1500, 810, 190]].map(([x, y, h], i) => <Mato6 key={i} x={x} y={y} h={h} a={a + i} cor="#9dbb74" />)}</g>
</g>;
const c13 = (a: number) => <V>
  <Perdida a={a} />
  <Morro2 id="p6t3" d="M-200 900 Q600 850 1200 900 Q1700 860 2120 900 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)">
    <Mato6 x={800} y={900} h={300} a={a} /><Mato6 x={1150} y={890} h={330} a={a + 2} />
    <Ov id="p6o13" a={a} k={1} x={960} y={950} s={1.7} expr="triste" vira={-0.5 * s_((a - C.s13) * 2.6)} olho={[-14 * s_((a - C.s13) * 2.6), 4]} incl={6 * s_(a * 1.3)} orelha={0.8} lagrima={k01(a, C.s13 + 0.5, C.s13 + 1.3)} maoE={[-20, -100]} maoD={[20, -100]}
      objFrente={<g transform="translate(46 -118)"><Galho6 s={1.15} rot={-8} /></g>} />
    <Mato6 x={690} y={1030} h={230} a={a + 1} /><Mato6 x={960} y={1070} h={180} a={a + 3} w={300} n={12} /><Mato6 x={1250} y={1030} h={250} a={a + 4} />
    <Mato6 x={220} y={1120} h={300} a={a + 5} w={320} n={11} /><Mato6 x={1720} y={1120} h={320} a={a + 6} w={320} n={11} />
  </g>
</V>;
// ---------------------------------------------------------------- S14 — deixou as 99 e foi atrás
const c14 = (a: number) => { const u = k01(a, C.s14, C.s15 + 0.3), passo = abs(s_(a * 9)); return <V>
  <Campo27 id="p6u" />
  <g filter="url(#t2)">
    <Rebanho33 a={a * 0.3} n={9} x0={-60} x1={960} y={840} s={1.15} />
    <Ps id="p6j14" a={a} k={2} x={lerp(1660, 1500, u)} y={1250 - 24 * passo} s={2.45} rot={-7 + 2 * s_(a * 9)} {...JESUS2} cajado expr="espanto" vira={-0.85} incl={-3} maoE={[-96 + 40 * s_(a * 9), -170]} maoD={[108, -170]} />
    <Ov id="p6o14" a={a} k={1} x={1170 - 50 * u} y={632 - 5 * abs(s_(a * 6))} s={0.62} expr="feliz" vira={-0.6} />
    <g transform={`translate(${1045 - 50 * u + 10 * s_(a * 5)} ${500 + 12 * s_(a * 7)}) scale(0.45)`}>{[-1, 1].map((l) => <path key={l} d="M0 0 C30 -54 76 -30 44 2 C66 30 24 46 0 8 Z" transform={`scale(${l * (0.55 + 0.45 * abs(s_(a * 14)))} 1)`} fill="#f2a03c" stroke={L} strokeWidth={9} strokeLinejoin="round" />)}</g>
  </g>
  <Poeira a={a} de={C.s14 + 0.15} x={1700} y={1060} s={1.6} /><Poeira a={a} de={C.s14 + 0.75} x={1620} y={1060} s={1.4} />
</V>; };
// ---------------------------------------------------------------- S15 — procurou: em cima da pedra, chamando
const c15 = (a: number) => { const g = 1 + 0.04 * abs(s_(a * 10)); return <V>
  <Perdida a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1360 1100) scale(8.5 7)"><Pedra2 x={0} y={0} /></g>
    <Ps id="p6j15" a={a} k={2} x={1360} y={990} s={2.3 * g} {...JESUS2} cajado expr="clama" vira={-0.8} incl={-6 + 4 * s_(a * 4)} maoE={[-52, -262]} maoD={[92, -160]} />
    <Ov id="p6o15" a={a} k={1} x={360} y={930} s={1.3} expr="surpresa" vira={0.7} olho={[22, -16]} maoE={[-20, -100]} maoD={[20, -100]} objFrente={<g transform="translate(46 -118)"><Galho6 s={1.1} rot={-8} /></g>} />
    <Mato6 x={260} y={1000} h={210} a={a} /><Mato6 x={470} y={1010} h={190} a={a + 2} /><Mato6 x={360} y={1060} h={150} a={a + 4} w={300} n={12} />
  </g>
  <g fill="none" stroke={L} strokeWidth={11} strokeLinecap="round">{[0, 1, 2].map((i) => { const p = ((a - C.s15) * 1.6 + i / 3) % 1; return <path key={i} d={`M${1090 - 460 * p} ${330 - 90 * p} q${-70 - 30 * p} ${90 + 40 * p} 0 ${180 + 80 * p}`} opacity={1 - p} />; })}</g>
</V>; };
// ---------------------------------------------------------------- S16 — até achar: afasta o mato, abaixa… e ela levanta o rosto
const c16 = (a: number) => { const ab = suave(a, M.achar - 0.05, M.achar + 0.45), ax = suave(a, M.quando - 0.2, M.achou - 0.05), ve = a >= M.achou - 0.05, lev = suave(a, M.achou - 0.05, M.achou + 0.35); return <V>
  <Perdida a={a} />
  <Morro2 id="p6w" d="M-200 930 Q600 870 1200 930 Q1700 890 2120 930 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <Luz x={760} y={780} rx={520} ry={420} o={0.8 * lev} />
  <g filter="url(#t2)">
    <Ps id="p6j16" a={a} k={2} x={lerp(1480, 1340, ax)} y={lerp(1270, 1500, ax)} s={2.9} {...JESUS2} expr="sorri" vira={-0.75} rot={lerp(-3, -12, ax)} incl={lerp(0, -5, ax)} maoE={lerpP([-150, -200], [-134, -150], ax)} maoD={[70, -150]} />
    <Ov id="p6o16" a={a} k={1} x={680} y={1130} s={2.45} expr={ve ? (a > M.achou + 0.35 ? "doce" : "surpresa") : "triste"} vira={lerp(-0.2, 0.7, lev)} olho={[lerp(0, 22, lev), lerp(10, -18, lev)]} incl={lerp(12, -6, lev)} orelha={1 - lev} maoE={[-20, -98]} maoD={[20, -98]} objFrente={<g transform="translate(46 -118)"><Galho6 s={1.15} rot={-8} /></g>} />
    <Mato6 x={350} y={1130} h={520 - 0} a={a} abre={ab} l={-1} w={330} n={11} /><Mato6 x={960} y={1140} h={470} a={a + 2} abre={ab} l={1} w={280} n={10} />
    <Mato6 x={130} y={1140} h={420} a={a + 3} abre={ab * 0.5} l={-1} /><Mato6 x={1800} y={1140} h={360} a={a + 4} />
  </g>
  {ve && <Impacto a={a} de={M.achou - 0.02} x={680} y={640} r={360} n={12} />}
  <Brilhos a={a} pts={ve ? [[330, 500, 40], [990, 420, 34], [1080, 800, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- S17 — não deu bronca: ela se encolhe… ele só sorri e tira o galho
const c17 = (a: number) => { const tira = suave(a, M.bronca - 0.15, M.bronca + 0.3), ok = a > M.bronca, enc = 1 - suave(a, M.bronca - 0.1, M.bronca + 0.2); return <V>
  <Perdida a={a} />
  <Luz x={900} y={560} rx={760} ry={520} o={0.7} />
  <g filter="url(#t2)">
    <Ps id="p6j17" a={a} k={2} x={1350} y={1640} s={3.65} {...JESUS2} expr="sorri" vira={-0.75} incl={-9} maoE={lerpP([-150, -150], [-118, -250], tira)} maoD={[60, -150]} />
    <Ov id="p6o17" a={a} k={1} x={610} y={1330} s={3.3} ss={[1 + 0.05 * enc, 1 - 0.08 * enc]} expr={ok ? "surpresa" : "medo"} vira={0.55} olho={[16, -14]} incl={lerp(-9, 0, enc) + (enc > 0.5 ? 9 + 1.5 * s_(a * 30) : 0)} orelha={enc} piscar={enc > 0.5} maoE={[-34, -128]} maoD={[34, -128]} />
    <g transform={`translate(${lerp(772, 917, tira)} ${lerp(955, 728, tira)})`}><Galho6 s={2.3} rot={lerp(-8, 24, tira)} /></g>
    {tira > 0.02 && <g transform="translate(1350 1640) scale(3.65)"><circle cx={lerp(-148, -119, tira)} cy={lerp(-182, -244, tira)} r={15} fill="#ecbd96" stroke={L} strokeWidth={4} /></g>}
    <Mato6 x={120} y={1160} h={330} a={a} /><Mato6 x={1830} y={1160} h={300} a={a + 2} />
  </g>
</V>; };
// ---------------------------------------------------------------- S18 — botou no ombro (O PLANO DO VÍDEO)
const c18 = (a: number) => { const sobe = Easing.out(Easing.cubic)(k01(a, C.s18, M.ombro + 0.1)), luz = suave(a, M.botou - 0.3, M.ombro + 0.3); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#fbdc95" />
  <Raios x={990} y={470} a={a} o={0.75} cor="#fdecba" n={18} />
  <Luz x={990} y={460} rx={620} ry={520} o={0.9} cor="#fff6d0" />
  <circle cx={990} cy={470} r={350 + 8 * s_(a * 2)} fill="#ffe9a4" stroke="#e8ad35" strokeWidth={6} opacity={0.85} />
  <circle cx={990} cy={470} r={262} fill="#fff2c4" opacity={0.9} />
  <Nuvem2 x={250 + 14 * s_(a * 0.5)} y={370} s={1.1} /><Nuvem2 x={1730 - 12 * s_(a * 0.4)} y={300} s={1.0} />
  <Morro2 id="p6x" longe d="M-200 800 Q300 660 820 790 Q1400 640 2120 780 L2120 1300 L-200 1300 Z" cor="#e3d692" />
  <Morro2 id="p6x2" d="M-200 920 Q500 820 1100 920 Q1650 830 2120 900 L2120 1300 L-200 1300 Z" cor="#bfcf80" />
  <Flores2 pts={[[180, 960], [340, 900, 1.3], [470, 990], [1640, 920, 1.3], [1790, 990], [1520, 1000]]} />
  <g filter="url(#t2)"><NoOmbro6 id="p6y" a={a} x={990} y={1420} s={2.55} sobe={sobe} expr={a > M.ombro - 0.15 ? "reza" : "doce"} jexpr={a > M.ombro + 0.1 ? "olhos-fechados" : "sorri"} incl={-4 * suave(a, M.ombro - 0.1, M.ombro + 0.5)} /></g>
  <Coracoes a={a} t0={M.ombro + 0.05} x={960} y={640} n={6} dx={620} />
  <Brilhos a={a} pts={luz > 0.5 ? [[430, 420, 44], [1530, 300, 40], [1620, 640, 30], [360, 720, 28], [1380, 130, 30]] : [[430, 420, 26]]} />
</V>; };
// ---------------------------------------------------------------- S19 — chamou os vizinhos: festa na vila
const Vila6: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe2ee" /><Luz x={960} y={300} rx={800} ry={440} /><Sol2 x={1780} y={170} r={56} />
  <g filter="url(#t2)"><Casa2 x={-60} y={800} w={400} h={330} /><Casa2 x={330} y={780} w={280} h={240} cor="#eed9aa" /><Casa2 x={1330} y={780} w={300} h={260} cor="#eed9aa" /><Casa2 x={1620} y={810} w={380} h={360} /></g>
  <rect x={-200} y={780} width={2320} height={500} fill="#e6cd98" /><path d="M-200 780 L2120 780" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">{[250, 400].map((y0, r) => <g key={r}><path d={`M-60 ${y0} Q960 ${y0 + 190} 1980 ${y0 - 20}`} fill="none" stroke={L} strokeWidth={4} />{Array.from({ length: 17 }, (_, i) => { const u = (i + 0.5) / 17, x = -60 + 2040 * u, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + 190) + u * u * (y0 - 20); return <path key={i} transform={`translate(${x} ${y}) rotate(${8 * s_(a * 3 + i + r)})`} d="M-34 0 L34 0 L0 66 Z" fill={["#e2705a", "#f2c94c", "#8fc0a9", "#a9d6ea", "#e2a0b8"][(i + r * 2) % 5]} {...J27} strokeWidth={4} />; })}</g>)}</g>
</g>;
const Mesa6: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-290 0 L290 0 L300 60 L-300 60 Z" fill="#fffaf0" {...J27} strokeWidth={6} /><path d="M-250 60 L-220 60 L-224 230 L-252 230 Z M250 60 L220 60 L224 230 L252 230 Z" fill="#a86b3c" {...J27} />{[-240, -160, -80, 0, 80, 160, 240].map((i) => <path key={i} d={`M${i - 40} 60 q40 44 80 0`} fill="#e2705a" {...J27} strokeWidth={4} />)}<g transform="translate(-170 -6)"><path d="M-80 0 C-86 -62 86 -62 80 0 Z" fill="#dba460" {...J27} strokeWidth={5} /><path d="M-36 -36 l16 22 M-2 -42 l16 22 M32 -36 l16 22" stroke={L} strokeWidth={4} opacity={0.6} /></g><g transform="translate(110 0)"><path d="M-90 -86 L90 -86 L86 0 L-86 0 Z" fill="#f6d6a0" {...J27} strokeWidth={5} /><path d="M-92 -88 q23 36 46 2 q23 34 46 0 q23 34 46 0 q23 34 46 -2 Q60 -122 0 -120 Q-70 -120 -92 -88 Z" fill="#fffaf0" {...J27} strokeWidth={5} />{[-48, 0, 48].map((q) => <circle key={q} cx={q} cy={-122} r={15} fill="#d8392b" {...J27} strokeWidth={4} />)}</g></g>;
const c19 = (a: number) => { const p = (i: number) => 24 * abs(s_(a * 7 + i * 1.7)); return <V>
  <Vila6 a={a} />
  <g filter="url(#t2)">
    <Ps id="p6z0" a={a} k={3} x={170} y={1130 - p(0)} s={2.05} {...VIZ33[0]} expr="sorri" vira={0.6} maoE={[-110, -290]} maoD={[108, -200]} />
    <Ps id="p6z1" a={a} k={4} x={520} y={1010 - p(1)} s={1.9} {...VIZ33[1]} expr="sorri" vira={0.5} maoE={[-108, -200]} maoD={[112, -290]} />
    <Ps id="p6z2" a={a} k={5} x={880} y={1000 - p(2)} s={1.85} {...VIZ33[2]} expr="sorri" vira={0.5} maoE={[-112, -286]} maoD={[112, -286]} />
    <Mesa6 x={640} y={850} />
    <Ps id="p6z3" a={a} k={6} x={1800} y={1140 - p(3)} s={2.0} {...VIZ33[3]} expr="sorri" vira={-0.6} maoE={[-108, -290]} maoD={[100, -200]} />
    <NoOmbro6 id="p6za" a={a} x={1400} y={1290} s={2.05} expr="ri" coroa aceno />
  </g>
  {Array.from({ length: 34 }, (_, i) => { const q = ((a - C.s19) * 0.35 + i * 0.137) % 1; return <rect key={i} x={((i * 331) % 1900) + 20 * s_(a * 3 + i)} y={-40 + 960 * q} width={18} height={28} fill={["#e2705a", "#f2c94c", "#8fc0a9", "#a9d6ea", "#e2a0b8"][i % 5]} stroke={L} strokeWidth={3} transform={`rotate(${a * 200 + i * 47} ${((i * 331) % 1900) + 9} ${-26 + 960 * q})`} />; })}
</V>; };
// ---------------------------------------------------------------- S20 — J1: "no céu tem festa por uma pessoa só que volta" (Lucas 15:7)
const c20 = (a: number) => { const fe = suave(a, M.festa - 0.2, M.festa + 0.2); return <V>
  <Ceu32 a={a} y={900} quente />
  <g filter="url(#t2)">
    {[[190, 800, 1.4, -8], [520, 700, 1.25, 5], [1690, 760, 1.4, 8]].map(([x, y, s, r], i) => <Ps key={i} id={`p6fa${i}`} a={a} k={i + 3} x={x} y={y - 30 * fe * abs(s_(a * 6 + i * 2))} s={s} rot={r} {...ANJO33} expr="sorri" vira={x < 960 ? 0.5 : -0.5} maoE={lerpP([-66, -130], [-112, -300 + 24 * s_(a * 9 + i)], fe)} maoD={lerpP([66, -130], [112, -300 - 24 * s_(a * 9 + i)], fe)} />)}
  </g>
  <ChaoFesta a={a} />
  <g filter="url(#t2)"><NoOmbro6 id="p6zb" a={a} x={1100} y={1470} s={2.55} expr={a > M.pessoa ? "ri" : "doce"} coroa jexpr={a > M.volta + 0.2 ? "sorri" : "fala"} boca={boca(a, "J1")} incl={-3 + 2 * s_(a * 2.2)} /></g>
  <Ref26 x={1610} y={180} txt="LUCAS 15:7" s={1.2 * salta(a, M.ceu, 0.3)} rot={4} />
  {Array.from({ length: 30 }, (_, i) => { if (a < M.festa - 0.1) return null; const q = ((a - M.festa) * 0.4 + i * 0.137) % 1; return <rect key={i} x={((i * 331) % 1900) + 20 * s_(a * 3 + i)} y={-40 + 1100 * q} width={18} height={28} fill={["#e2705a", "#f2c94c", "#8fc0a9", "#a9d6ea", "#e2a0b8"][i % 5]} stroke={L} strokeWidth={3} transform={`rotate(${a * 200 + i * 47} ${((i * 331) % 1900) + 9} ${-26 + 1100 * q})`} />; })}
</V>; };
const ChaoFesta: React.FC<{ a: number }> = ({ a }) => <g><Nuvem6 x={960} y={760} w={2400} a={a} h={460} /></g>;
// ---------------------------------------------------------------- S21–S23 — o diabo conta os erros; depois do "me perdoa", o rolo fica em branco
const Quarto6: React.FC = () => <g><Sala33 janela={null} cor={["#e4eef0", "#d3e4e6"]} /></g>;
const c21 = (a: number) => <V>
  <Quarto6 />
  <g filter="url(#t2)">
    <Diabo26 x={820} y={1120} s={2.5} expr="sonso" olho={[14, 6 + 4 * s_(a * 5)]} rot={2 * s_(a * 3)} maoE={[-30, -196]} maoD={[190, -270 + 4 * s_(a * 12)]} fase={a * 6} garraE garraD />
    <g transform={`translate(1270 ${lerp(470, 440, suave(a, C.s21, C.s21 + 0.4))})`}><Rolo6 h={570 * Easing.out(Easing.quad)(k01(a, C.s21, M.contar + 0.3)) + 40} /></g>
    <Ov id="p6o21" a={a} k={1} x={280} y={1180} s={2.0} expr="firme" vira={0.6} olho={[22, -6]} maoE={[-30, -110]} maoD={[30, -110]} />
  </g>
</V>;
const c22 = (a: number) => { const ns = [M.u1, M.por, M.u2], n = ns.filter((t) => a >= t - 0.04).length, olha = a > M.soEle - 0.1, luz = suave(a, M.acontece - 0.2, C.s23); return <V>
  <Quarto6 />
  <Luz x={1900} y={80} rx={900} ry={700} o={0.95 * luz} />
  <g filter="url(#t2)">
    <Diabo26 x={760} y={1300} s={3.1} expr={olha ? (a > M.acontece ? "susto" : "medo") : "sonso"} olho={olha ? [16, -14] : [12, 6]} rot={olha ? -5 : 3 * s_(a * 9)} maoE={[-60, -150]} maoD={olha ? [180, -200] : [150, -120 - 90 * pulso(a, ns, 9)]} fase={a * 6} garraE />
    <g transform="translate(1370 330)"><Rolo6 h={660} /></g>
    <Ov id="p6o22" a={a} k={1} x={210} y={1240} s={1.7} expr={olha ? "ri" : "firme"} vira={0.6} olho={[20, olha ? -14 : -4]} maoE={[-50, -100]} maoD={olha ? [108, -176] : [40, -110]} />
  </g>
  {!olha && n > 0 && <g transform={`translate(${[390, 650, 1010][n - 1]} ${[440, 340, 410][n - 1]}) rotate(${[-10, 5, -4][n - 1]}) scale(${salta(a, ns[n - 1] - 0.04, 0.22, 2)})`}><text y={90} fontFamily={FONTE.titulo} fontSize={300} fill="#d8392b" stroke="#fffaf0" strokeWidth={28} paintOrder="stroke" textAnchor="middle">{n}</text></g>}
</V>; };
const c23 = (a: number) => { const ap = Easing.inOut(Easing.quad)(k01(a, C.s23 + 0.05, M.perdoa - 0.1)), v = k01(a, M.perdoa - 0.05, M.perdoa + 0.3), sx = abs(Math.cos(Math.PI * v)); return <V>
  <Quarto6 />
  <Luz x={1240} y={500} rx={760} ry={620} o={0.75} />
  <g filter="url(#t2)">
    <Diabo26 x={620} y={1200} s={2.6} expr={v > 0.6 ? "tonto" : "susto"} olho={[16, 0]} rot={v > 0.6 ? 5 * s_(a * 7) : -3} maoE={v > 0.6 ? [-110, -230] : [-30, -150]} maoD={[210, -250]} fase={a * 9} garraE garraD />
    <g transform={`translate(1210 420) scale(${Math.max(0.06, sx)} 1)`}><Rolo6 h={590} apaga={ap} verso={v > 0.5} /></g>
    <Ov id="p6o23" a={a} k={1} x={1680} y={1190} s={2.15} expr="ri" vira={-0.4} pulo={10 * abs(s_(a * 8))} maoE={[-112 - 14 * s_(a * 14), -188]} maoD={[50, -96]} />
  </g>
  <Brilhos a={a} pts={ap > 0.5 ? [[1000, 300, 38], [1480, 420, 32], [1420, 900, 30], [920, 760, 26]] : []} />
  {v > 0.6 && <g transform={`translate(300 420) rotate(${-8 + 6 * s_(a * 5)}) scale(${salta(a, M.perdoa + 0.15, 0.25)})`}><text fontFamily={FONTE.titulo} fontSize={250} fill="#d8392b" stroke="#fffaf0" strokeWidth={24} paintOrder="stroke" textAnchor="middle">?</text></g>}
</V>; };

export const PLANOS_6: Plano[] = [
  { de: C.s1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c1 },
  { de: C.s2, cam: push(1.0, 1.06, 960, 540, 1040, 600), cena: c2 },
  { de: C.s3, cam: push(1.0, 1.05, 960, 540, 940, 540), cena: c3 },
  { de: C.s4, cam: push(1.0, 1.04, 960, 540, 1100, 540), cena: c4 },
  { de: C.s4b, cam: push(1.0, 1.07, 960, 540, 900, 620), cena: c4b },
  { de: C.s5, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c5 },
  { de: C.s6, cam: push(1.0, 1.04), cena: c6 },
  { de: C.s7, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c7 },
  { de: C.s8, cam: push(1.0, 1.05, 960, 540, 1150, 500), cena: c8 },
  { de: C.s9, cam: push(1.0, 1.07, 960, 540, 960, 600), cena: c9 },
  { de: C.s10, cam: push(1.0, 1.06, 960, 540, 1180, 640), cena: c10 },
  { de: C.s11, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c11 },
  { de: C.s12, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c12 },
  { de: C.s13, cam: push(1.0, 1.1, 960, 540, 960, 660), cena: c13 },
  { de: C.s14, cam: push(1.0, 1.04), cena: c14 },
  { de: C.s15, cam: push(1.0, 1.05, 960, 540, 1150, 540), cena: c15 },
  { de: C.s16, cam: push(1.0, 1.07, 960, 540, 820, 660), cena: c16 },
  { de: C.s17, cam: push(1.0, 1.04, 960, 540, 860, 600), cena: c17 },
  { de: C.s18, cam: push(1.0, 1.07, 960, 540, 960, 500), cena: c18 },
  { de: C.s19, cam: push(1.0, 1.05, 960, 540, 1060, 580), cena: c19 },
  { de: C.s20, cam: push(1.0, 1.06, 960, 540, 1020, 520), cena: c20 },
  { de: C.s21, cam: push(1.0, 1.04, 960, 540, 1000, 580), cena: c21 },
  { de: C.s22, cam: push(1.0, 1.05, 960, 540, 900, 600), cena: c22 },
  { de: C.s23, cam: push(1.0, 1.04), cena: c23 },
];
export const APOIO_6: Ap[] = [
  { t: M.nunca - 0.05, txt: "ELE *NUNCA* VAI SENTIR", ate: C.s2 }, { t: M.perdoado - 0.05, txt: "SER *PERDOADO*", ate: T.I4c - 0.15 },
  { t: M.cruz - 0.05, txt: "PRA ELES, NÃO TEVE *CRUZ*", ate: C.s5 }, { t: M.anjo - 0.05, txt: "NÃO FOI POR *ANJO*", ate: C.s7 }, { t: M.foi - 0.05, txt: "FOI POR *GENTE*", ate: C.s8 },
  { t: M.olhar - 0.05, txt: "ATÉ OS *ANJOS* QUISERAM VER", ate: C.s10 }, { t: M.porque + 0.3, txt: "NUNCA VIRAM NADA *IGUAL*", ate: C.s11 },
  { t: M.hist - 0.05, txt: "UMA *HISTÓRIA*", ate: C.s12 }, { t: M.perdeu - 0.05, txt: "UMA SE *PERDEU*", ate: C.s14 }, { t: M.atras - 0.05, txt: "ELE FOI *ATRÁS*", ate: C.s15 },
  { t: M.ate - 0.05, txt: "ATÉ *ACHAR*", ate: C.s17 }, { t: M.ndeu - 0.05, txt: "SEM *BRONCA*", ate: C.s18 }, { t: M.ombro - 0.05, txt: "NO *OMBRO*", ate: C.s19 },
  { t: M.comem - 0.05, txt: "VAMOS *COMEMORAR!*", ate: C.s20 }, { t: M.festa - 0.05, txt: "FESTA POR *UMA* PESSOA", ate: C.s21 },
  { t: M.contar - 0.05, txt: "ELE SABE *CONTAR*", ate: C.s22 }, { t: M.depois - 0.05, txt: "DEPOIS DO *ME PERDOA*", ate: INI.final - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: M.quarta + 0.12, sfx: "tum", forca: 0.45 }, { t: M.quarta + 0.2, sfx: "coral_brilho", forca: 0.3 }, { t: C.s2 + 0.05, sfx: "tilintar", forca: 0.35 }, { t: M.nsabe + 0.05, sfx: "pop", forca: 0.35 },
  { t: M.ser, sfx: "coral_brilho", forca: 0.55 }, { t: M.reb + 0.05, sfx: "whoosh", forca: 0.35 }, { t: C.s4b, sfx: "vento_seco", forca: 0.3 }, { t: M.heb, sfx: "pagina", forca: 0.45 }, { t: M.gente, sfx: "coracao", forca: 0.45 },
  { t: M.ateos, sfx: "pop", forca: 0.35 }, { t: M.anjos, sfx: "pop", forca: 0.4 }, { t: C.s10 + 0.05, sfx: "coral_brilho", forca: 0.35 },
  { t: M.hist - 0.12, sfx: "pop", forca: 0.3 }, { t: M.cem - 0.2, sfx: "ding", forca: 0.4 }, { t: M.uma, sfx: "baque", forca: 0.35 }, { t: C.s13 + 0.05, sfx: "vento_seco", forca: 0.4 },
  { t: C.s14 + 0.1, sfx: "poeira", forca: 0.45 }, { t: C.s15 + 0.1, sfx: "multidao", forca: 0.2 }, { t: M.achar, sfx: "pano", forca: 0.4 }, { t: M.achou, sfx: "luz", forca: 0.55 }, { t: M.bronca, sfx: "pop", forca: 0.4 },
  { t: C.s18 + 0.02, sfx: "abraco", forca: 0.55 }, { t: M.ombro, sfx: "coral_brilho", forca: 0.6 }, { t: C.s19, sfx: "sinos_alegria", forca: 0.45 }, { t: M.festa, sfx: "sinos_alegria", forca: 0.4 },
  { t: C.s21 + 0.05, sfx: "papel_arranca", forca: 0.35 }, ...[M.u1, M.por, M.u2].map((t) => ({ t, sfx: "pop", forca: 0.4 })), { t: C.s23 + 0.05, sfx: "luz_passa", forca: 0.55 }, { t: M.perdoa, sfx: "pagina", forca: 0.45 },
];
