// Ep. 28 — PARTE 2, item 1 "OS TRÊS REIS": reizinhos da vó · Mateus escreve · coroas viram turbantes (2, 4, 12) · ouro, incenso e mirra ·
// a viagem · "na CASA!" · o menino de dois anos · os sábios de joelhos.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Pergaminho2 } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Camelo28, CasaBelem28, MAGOS, MARIA2, Menino28, MeninoSemLuz, Ouro, Pessoa2Mago, Placa, Presente28, Presepio28, Ref26, SalaVo28 } from "./elenco2";
import { FundoRaios } from "./kit28";

const s_ = Math.sin, L = "#3b2416";
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  um: w("I1", "Um"), tres: w("I1", "três"), reis: w("I1", "reis"),
  mateus: w("I1b", "Mateus"), fala: w("I1b", "fala"), uns: w("I1b", "uns"), magos: w("I1b", "magos"), doO: w("I1b", "do"), oriente: w("I1b", "oriente"),
  tresP: w("I1b", "Três"), presentes: w("I1b", "presentes"), ouro: w("I1b", "ouro"), incenso: w("I1b", "incenso"), mirra: w("I1b", "mirra"),
  e: w("I1c", "E"), nao: w("I1c", "não"), noite: w("I1c", "noite"), ta: w("I1c", "Tá"), entraram: w("I1c", "entraram"), casa: w("I1c", "casa"), casa2: w("I1c", "Casa", 2), eJ: w("I1c", "E", 2), dois: w("I1c", "dois"), anos: w("I1c", "anos"),
  pensa: w("I1d", "Pensa"), homens: w("I1d", "homens"), com: w("I1d", "com"), ouroD: w("I1d", "ouro"), longe: w("I1d", "longe"), pra: w("I1d", "pra"), se: w("I1d", "se"), ajoelhar: w("I1d", "ajoelhar"), frente: w("I1d", "frente"), uma: w("I1d", "uma"), crianca: w("I1d", "criança"),
};
const C = {
  p2: D(M.mateus - 0.06), p3: D(M.uns - 0.06), p4: D(M.tresP - 0.06), p5: D(M.e - 0.06), p6: D(M.ta - 0.06), p7: D(M.casa2 - 0.06),
  p8: D(M.eJ - 0.06), p9: D(M.pensa - 0.06), p10: D(M.com - 0.06), p11: D(M.pra - 0.06),
};

// ---------------------------------------------------------------- cenários próprios
/** deserto do oriente ao amanhecer dourado */
const Deserto: React.FC<{ id: string; a: number; rolo?: number }> = ({ id, a, rolo = 0 }) => <g>
  <defs><linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0ea" /><stop offset="0.6" stopColor="#fde6bb" /></linearGradient></defs>
  <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}g)`} /><circle cx={1700} cy={330} r={250} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" /><circle cx={1700} cy={330} r={84} fill="#fbdc7c" stroke={L} strokeWidth={4} />
  {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((i * 760 + a * 14) % 2300) - 150} ${270 + (i % 2) * 90})`} d="M-90 20 q-30 -36 14 -46 q8 -44 62 -30 q34 -36 70 4 q50 -6 40 36 q24 22 -10 36 Z" fill="#fffaf0" {...J} strokeWidth={4} />)}
  <g transform={`translate(${-rolo * 0.3} 0)`}><path d="M-200 690 Q200 550 640 660 T1420 610 T2300 640 L2300 1300 L-200 1300 Z" fill="#f2d59a" stroke={L} strokeWidth={5} /></g>
  <path d="M-200 800 Q380 700 940 790 T2300 760 L2300 1300 L-200 1300 Z" fill="#e8bf7c" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">{[[150, 800, 1], [1810, 760, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-18 0 C-6 -110 -4 -200 16 -290 L46 -286 C28 -200 24 -110 26 0 Z" fill="#a8713f" {...J} />{[-160, -110, -40, 10, 60].map((g, i) => <path key={g} transform={`translate(32 -292) rotate(${g + 3 * s_(a * 1.6 + i)})`} d="M0 0 Q70 -46 170 -6 Q90 -2 0 14 Z" fill={i % 2 ? "#6fab69" : "#5f9a5c"} {...J} />)}</g>)}</g>
  <path d="M-200 920 Q500 870 1100 920 T2300 900 L2300 1300 L-200 1300 Z" fill="#dcae6c" stroke={L} strokeWidth={5} />
  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${60 + i * 141} ${960 + (i % 3) * 30} q22 -10 44 0`} fill="none" stroke={L} strokeWidth={4} opacity={0.3} strokeLinecap="round" />)}
</g>;
/** tampo de mesa de madeira em primeiro plano */
const Tampo: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -100, x1 = 2020 }) => <g><path d={`M${x0} ${y} L${x1} ${y} L${x1} 1300 L${x0} 1300 Z`} fill="#b9793f" {...J} strokeWidth={6} /><path d={`M${x0} ${y - 16} L${x1} ${y - 16} L${x1} ${y + 34} L${x0} ${y + 34} Z`} fill="#cf9356" {...J} strokeWidth={6} />{[120, 210].map((d, i) => <path key={d} d={`M${x0 + 30 + i * 60} ${y + d} q200 -14 420 0 t420 0 t420 0`} fill="none" stroke={L} strokeWidth={3} opacity={0.3} />)}</g>;
const Coroa: React.FC = () => <g><path d="M-34 12 L-40 -26 L-22 -10 L-11 -34 L0 -12 L11 -34 L22 -10 L40 -26 L34 12 C16 5 -16 5 -34 12 Z" fill="#edbd4f" {...J} strokeWidth={4} /><circle cy={0} r={4.5} fill="#b8432e" /></g>;
const queixo = (k: number) => k <= 0 ? null : <g><ellipse cx={0} cy={-262 + 14 * k} rx={10 + 5 * k} ry={8 + 18 * k} fill="#7a3327" {...J} strokeWidth={3.6} /><ellipse cx={0} cy={-254 + 24 * k} rx={7 + 3 * k} ry={5 * k} fill="#ee9a8e" /></g>;

// ---------------------------------------------------------------- P1 — "Um: os três reis.": close nos reizinhos de barro, tremem, a ovelha cutuca
const c1 = (a: number) => {
  const tr = a > M.tres - 0.04 ? Math.exp(-2.2 * (a - M.tres)) * 4 : 0, cut = suave(a, M.tres - 0.2, M.tres) - 0.4 * suave(a, M.tres + 0.15, M.tres + 0.3) + 0.4 * suave(a, M.reis - 0.1, M.reis + 0.05);
  return <V>
    <g transform="translate(-520 -300) scale(1.5)"><SalaVo28 a={a} id="p2s1" aparador={false} /></g>
    <Tampo y={935} />
    <g filter="url(#t2)">
      <g transform="translate(2632 915)"><Presepio28 s={3.3} a={a} id="p2pr" tremem={Math.min(1.6, tr)} tira={["pastor", "bichos"]} /></g>
      <Ov id="p2o1" a={a} k={1} x={lerp(505, 520, cut)} y={1020} s={2.5} rot={7 * cut} expr={a > M.tres + 0.1 ? "surpresa" : "feliz"} vira={0.65} olho={[18, -3]} maoD={[lerp(70, 134, cut), lerp(-90, -128, cut)]} maoE={[-70, -70]} />
    </g>
    <Impacto a={a} de={M.tres} x={900} y={700} r={50} />
    <Brilhos a={a} pts={[[960, 200, 26], [1560, 300, 20], [760, 360, 18]]} />
  </V>;
};
// ---------------------------------------------------------------- P2 — "Mateus só fala": o evangelista escreve e a ovelha espia
const c2 = (a: number) => {
  const esc = s_(a * 17) * 10, esp = salta(a, C.p2 + 0.05, 0.4, 1.4), px = 1275 + esc + 90 * k01(a, C.p2, C.p3);
  return <V>
    <CasaBelem28 id="p2c2" a={a} />
    <g filter="url(#t2)">
      <Pessoa2Mago id="p2mt" a={a} k={3} x={1180} y={1330} s={2.95} tunica="#8fb0a6" faixa="#8a5631" manto={{ tipo: "capa", cor: "#a58563", cor2: "#8a6c4d" }} cabeloTipo="curto" cabelo="#e3ddd0" barba="longa" barbaCor="#ece6da" expr={a > M.fala ? "sorri" : "calmo"} vira={a > M.fala ? -0.45 : 0.15} incl={5} maoE={[-52, -178]} maoD={[(px - 1180) / 2.95 - 6, -188 + s_(a * 23) * 2]} />
      <Ov id="p2o2" a={a} k={1} x={450} y={lerp(1420, 1140, esp)} s={2.5} expr={a > M.fala ? "surpresa" : "feliz"} vira={0.7} olho={[18, 5]} incl={9 + 2 * s_(a * 3)} maoD={[96, -150]} maoE={[-30, -150]} />
    </g>
    <Tampo y={840} />
    <g filter="url(#t2)">
      <g transform="translate(1180 885) rotate(-2)"><path d="M-340 -40 L340 -52 L360 90 L-360 100 Z" fill="#f4e1b9" {...J} strokeWidth={5} />{[-8, 22, 52].map((y, i) => <path key={y} d={`M-290 ${y} q40 -10 80 0 t80 0 t80 0 t80 0 t80 0`} fill="none" stroke={L} strokeWidth={5} opacity={0.55} strokeLinecap="round" pathLength={1} strokeDasharray={`${k01(a, C.p2 + i * 0.4, C.p2 + 0.55 + i * 0.4)} 2`} />)}{[-360, 360].map((x) => <rect key={x} x={x - 24} y={-62} width={48} height={176} rx={22} fill="#e8cf96" {...J} />)}</g>
      <g transform="translate(1650 812)"><path d="M-44 0 Q-60 -60 -22 -76 L-22 -94 L22 -94 L22 -76 Q60 -60 44 0 Z" fill="#6f93b8" {...J} strokeWidth={5} /></g>
      <g transform={`translate(${px} 790) rotate(${24 + esc * 0.6})`}><path d="M0 70 C-6 20 -44 -60 -10 -190 C40 -150 56 -60 14 20 Z" fill="#fffaf0" {...J} strokeWidth={5} /><path d="M0 76 L-4 -150 M-8 -40 L-26 -64 M-6 -90 L24 -120" fill="none" stroke={L} strokeWidth={3.4} /></g>
      <circle cx={px - 2} cy={798} r={30} fill={PELE.media} {...J} strokeWidth={8} />
    </g>
    <Placa x={1600} y={215} w={430} linhas={[["MATEUS", 96]]} rot={3} s={salta(a, M.mateus, 0.3)} />
  </V>;
};
// ---------------------------------------------------------------- P3 — "uns magos do oriente": coroa voa, vira turbante; e quantos eram? 2, 4, 12
const FILA: Record<number, [number, number, number][]> = {
  3: [[700, 1000, 2.3], [1130, 1000, 2.3], [1560, 1000, 2.3]],
  2: [[850, 1000, 2.4], [1400, 1000, 2.4]],
  4: [[650, 1000, 2], [1000, 1000, 2], [1350, 1000, 2], [1700, 1000, 2]],
  12: [...Array.from({ length: 6 }, (_, i) => [620 + i * 240, 770, 1.25] as [number, number, number]), ...Array.from({ length: 6 }, (_, i) => [500 + i * 250, 1050, 1.55] as [number, number, number])],
};
const c3 = (a: number) => {
  const t12 = M.oriente + 0.45, n = a >= t12 ? 12 : a >= M.oriente - 0.04 ? 4 : a >= M.doO - 0.04 ? 2 : 3, de = n === 12 ? t12 : n === 4 ? M.oriente - 0.04 : n === 2 ? M.doO - 0.04 : C.p3;
  const tur = a >= M.magos - 0.04;
  return <V>
    <Deserto id="p2d3" a={a} />
    <g filter="url(#t2)">
      {FILA[n].map(([x, y, s], i) => { const p = n === 3 ? 1 : salta(a, de + (i % 6) * 0.025, 0.2, 2.2), j = n === 12 ? i % 5 : i; return <Pessoa2Mago key={`${n}-${i}`} id={`p2m3-${n}-${i}`} a={a} k={i + 2} x={x} y={y - 18 * Math.abs(s_(a * 6 + i)) * (n > 2 ? 1 : 0)} s={s * Math.max(0.05, p)} {...MAGOS[j]} cabeca={tur ? "turbante" : "coroa"} cabecaCor={tur ? MAGOS[j].cabecaCor : undefined} cabeloTipo="curto" expr={tur ? (n === 12 ? "sorri" : "espanto") : "calmo"} vira={-0.25} />; })}
      <Ov id="p2o3" a={a} k={1} x={240} y={1050} s={2.1} expr={a > M.doO ? "surpresa" : "ri"} vira={0.6} olho={[18, -6]} incl={8 * s_(a * 6)} maoD={[92, a > M.doO ? -210 : -110]} maoE={[-70, -90]} />
    </g>
    {tur && n === 3 && FILA[3].map(([x, y, s], i) => { const t = a - M.magos + 0.04; return <g key={i} transform={`translate(${x + (i - 1) * 420 * t} ${y - 366 * s - 700 * t + 420 * t * t}) rotate(${(i - 1 || 1) * 420 * t}) scale(${s})`} filter="url(#t2)"><Coroa /></g>; })}
    {tur && FILA[3].map(([x, y, s]) => <Impacto key={x} a={a} de={M.magos - 0.04} x={x} y={y - 350 * s} r={90} />)}
    {a >= M.doO - 0.04 && <Placa x={1560} y={190} w={360} linhas={[[`*${n}?*`, 150]]} rot={n === 4 ? -3 : 3} s={0.6 + 0.4 * salta(a, de, 0.2, 2.6)} />}
  </V>;
};
// ---------------------------------------------------------------- P4 — "Três foram os presentes: ouro, incenso e mirra": um por palavra na mesa
const c4 = (a: number) => {
  const ts = [M.ouro, M.incenso, M.mirra], xs = [820, 1230, 1630], bate = ts.filter((t) => a >= t).length, peso = ts.reduce((z, t) => z + (a >= t ? Math.exp(-8 * (a - t)) * s_((a - t) * 34) : 0), 0);
  const espera = a < M.ouro - 0.15;
  return <V>
    <FundoRaios a={a} cx={1220} cy={560} />
    <g filter="url(#t2)">
      <Ov id="p2o4" a={a} k={1} x={320} y={1000 - 50 * Math.abs(peso)} s={2.45} expr={bate === 3 ? "ri" : bate ? "surpresa" : "feliz"} vira={0.65} olho={[18, -4]} maoE={bate === 3 ? [-110, -200] : [-70, -80]} maoD={espera ? [88, -210 + 8 * s_(a * 9)] : [120, -150]} />
    </g>
    <g filter="url(#t2)">{xs.map((x, i) => <Pessoa2Mago key={i} id={`p2m4${i}`} a={a} k={i + 2} x={x} y={1150 - (a >= ts[i] ? 24 * Math.max(0, s_((a - ts[i]) * 12)) * Math.exp(-4 * (a - ts[i])) : 4 * s_(a * 5 + i))} s={2.25} {...MAGOS[i]} expr={a >= ts[i] ? "sorri" : "calmo"} vira={-0.15} />)}</g>
    <g transform={`translate(0 ${10 * peso})`}>
      <g filter="url(#t2)"><Tampo y={830} x0={560} /></g>
      {xs.map((x, i) => { const t = ts[i], cai = Easing.in(Easing.quad)(k01(a, t - 0.2, t)), sq = a >= t ? 0.16 * Math.exp(-10 * (a - t)) * Math.cos((a - t) * 24) : 0; return <g key={i}>
        {a < t - 0.2 && <ellipse cx={x} cy={832} rx={130} ry={24} fill="none" stroke={L} strokeWidth={6} strokeDasharray="20 16" strokeDashoffset={-a * 40} opacity={salta(a, M.tresP + i * 0.14, 0.2)} />}
        {a >= t - 0.2 && <g transform={`translate(${x} ${lerp(-200, 832, cai)}) scale(${1 + sq} ${1 - sq})`} filter="url(#t2)">{i === 0 ? <g transform="scale(2.1)"><Ouro /></g> : <Presente28 tipo={i as 1 | 2} s={2.1} a={a} />}</g>}
        <Poeira a={a} de={t} x={x} y={832} s={1.5} /><Impacto a={a} de={t} x={x} y={650} r={180} />
      </g>; })}
    </g>
    {espera && <Placa x={1420} y={165} w={660} linhas={[["*3* PRESENTES", 100]]} rot={-3} s={salta(a, M.tresP, 0.3)} />}
    <Brilhos a={a} pts={[[720, 420, a > M.ouro ? 34 : 0], [1420, 360, 26], [1830, 520, 28]]} />
  </V>;
};
// ---------------------------------------------------------------- P5 — "não chegaram naquela noite": meses de viagem; o bebê vai crescendo
const Folhinha: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-52} y={-60} width={104} height={120} rx={8} fill="#fffaf0" {...J} /><path d="M-52 -60 L52 -60 L52 -26 L-52 -26 Z" fill="#d8553f" {...J} />{[0, 1, 2].map((i) => <path key={i} d={`M-32 ${-2 + i * 20} l64 0`} stroke={L} strokeWidth={5} opacity={0.35} strokeDasharray="12 10" />)}</g>;
const c5 = (a: number) => {
  const anda = k01(a, C.p5, C.p6), cresce = k01(a, M.nao, M.noite + 0.3), menino = a > M.noite - 0.05;
  return <V>
    <Deserto id="p2d5" a={a} rolo={400 * anda} />
    <g filter="url(#t2)">
      {[0, 1].map((i) => { const x = 1050 - i * 450 + 220 * anda, y = 905 - 10 * Math.abs(s_(a * 6 + i)); return <g key={i} transform={`translate(${x} ${y})`}>
        <Camelo28 s={0.9} a={a + i * 0.6} anda manta={i ? "#4b8f96" : "#c25a41"} />
        <clipPath id={`p2cl5${i}`}><rect x={-200} y={-800} width={400} height={445} /></clipPath>
        <g clipPath={`url(#p2cl5${i})`}><Pessoa2Mago id={`p2m5${i}`} a={a} k={i + 3} x={0} y={-186} s={0.9} {...MAGOS[i]} expr="sorri" vira={0.6} /></g>
      </g>; })}
      <Ov id="p2o5" a={a} k={1} x={260 + 140 * anda} y={985 - 30 * Math.abs(s_(a * 8))} s={1.6} expr="ri" passo={s_(a * 8)} vira={0.6} maoE={[-70, -90]} maoD={[90, -170 + 25 * s_(a * 10)]} />
    </g>
    {Array.from({ length: 7 }, (_, i) => { const u = (a - C.p5) * 0.75 + i / 7; const t = u % 1; return u < i / 7 + 0.02 ? null : <g key={i} filter="url(#t2)"><Folhinha x={1500 - 1700 * t} y={300 + 150 * s_(i * 2.3) + 70 * s_(t * 9 + i)} r={t * 300 + i * 40} s={0.9} /></g>; })}
    <g transform="translate(1690 320) scale(0.82)">
      <circle r={250} fill="#fff6dc" {...J} strokeWidth={10} /><clipPath id="p2med"><circle r={242} /></clipPath>
      <g clipPath="url(#p2med)" filter="url(#t2)">{menino ? <Menino28 id="p2mn5" a={a} x={0} y={215} s={1.55 * (0.8 + 0.2 * salta(a, M.noite - 0.05, 0.3, 2.4))} /> : <g transform="translate(14 26)"><Pessoa2Mago.Bebe a={a} s={0.72 + 0.4 * cresce} acordado={a > M.nao} luz={0.5} /></g>}</g>
      <circle r={250} fill="none" {...J} strokeWidth={10} />
    </g>
    <Impacto a={a} de={M.noite - 0.05} x={1690} y={320} r={210} />
  </V>;
};
// ---------------------------------------------------------------- P6 — "Tá escrito que entraram na casa": a porta abre e os sábios entram
const c6 = (a: number) => {
  const abre = suave(a, M.entraram - 0.15, M.entraram + 0.3), ent = suave(a, M.entraram + 0.05, M.casa + 0.45);
  return <V>
    <CasaBelem28 id="p2c6" a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(130 0) scale(${1 - 0.86 * abre} 1) translate(-130 0)`}><path d="M130 860 L130 400 Q130 250 300 250 Q470 250 470 400 L470 860 Z" fill="#a8713f" {...J} strokeWidth={8} />{[215, 300, 385].map((x) => <path key={x} d={`M${x} ${x === 300 ? 262 : 290} L${x} 852`} stroke={L} strokeWidth={4} opacity={0.45} />)}<path d="M130 450 L470 450 M130 730 L470 730" stroke={L} strokeWidth={16} /><circle cx={425} cy={590} r={18} fill="#f2c94c" {...J} /></g>
      {[2, 1, 0].map((i) => { const k = k01(ent, i * 0.16, 0.66 + i * 0.16); if (abre < 0.2) return null; const x = lerp(300, 1500 - i * 370, k), sz = lerp(1.35, 2.15, k); return <Pessoa2Mago key={i} id={`p2m6${i}`} a={a} k={i + 2} x={x} y={lerp(860, 1040 - i * 10, k) - 20 * Math.abs(s_(a * 9 + i)) * (k < 1 ? 1 : 0)} s={sz} {...MAGOS[i]} expr="sorri" vira={0.55} maoD={[36, -168]} maoE={[-6, -168]} objD={<g transform="translate(-14 26) scale(0.55)"><Presente28 tipo={i as 0 | 1 | 2} a={a} /></g>} />; })}
      <Ov id="p2o6" a={a} k={1} x={1750} y={1060} s={1.85} expr={abre > 0.5 ? "ri" : "feliz"} vira={-0.65} olho={[-18, -2]} maoE={[-112, -170]} maoD={[60, -70]} />
    </g>
    <Ref26 x={1450} y={180} txt="MT 2:11" s={1.45 * salta(a, M.ta + 0.1, 0.3)} rot={3} />
  </V>;
};
// ---------------------------------------------------------------- P7 — "Casa!": a ovelha aponta as paredes
const c7 = (a: number) => {
  const p = salta(a, M.casa2 - 0.05, 0.22, 2.4);
  return <V>
    <CasaBelem28 id="p2c7" a={a} />
    <g filter="url(#t2)"><Ov id="p2o7" a={a} k={1} x={720} y={1150 - 30 * p} s={2.9} expr="ri" vira={0.1} maoE={[lerp(-60, -168, p), lerp(-80, -196, p)]} maoD={[lerp(60, 168, p), lerp(-80, -196, p)]} incl={-6 * p} /></g>
    <Placa x={1430} y={330} w={640} linhas={[["*CASA!*", 190]]} rot={-4} s={p} />
    <Impacto a={a} de={M.casa2} x={235} y={580} r={90} /><Impacto a={a} de={M.casa2 + 0.08} x={1235} y={590} r={90} />
  </V>;
};
// ---------------------------------------------------------------- P8 — "podia ter até dois anos": o menino já anda; queixo dos sábios cai
const c8 = (a: number) => {
  const vem = k01(a, C.p8, M.anos + 0.1), anda = vem < 1 ? 1 : 0, q = salta(a, M.dois - 0.04, 0.25, 2.2);
  return <V>
    <CasaBelem28 id="p2c8" a={a} />
    <g filter="url(#t2)">
      {[0, 1].map((i) => <Pessoa2Mago key={i} id={`p2m8${i}`} a={a} k={i + 2} x={350 + i * 400} y={1190} s={2.35} {...MAGOS[i]} expr={q > 0 ? "espanto" : "sorri"} vira={0.5} incl={-4 * q} maoE={[-84, -130 - 40 * q]} maoD={[80, -130 - 40 * q]} frente={queixo(q)} />)}
      <Menino28 id="p2mn8" a={a} x={lerp(1780, 1430, vem)} y={1010 - 16 * Math.abs(s_(a * 9)) * anda} s={2.55} rot={5 * s_(a * 9) * anda} olho={[-16, 0]} maoE={[-84 - 20 * s_(a * 9), -160]} maoD={[84 - 20 * s_(a * 9), -160]} />
      <Ov id="p2o8" a={a} k={1} x={1080} y={1060} s={1.55} expr={q > 0 ? "surpresa" : "feliz"} vira={0.65} olho={[18, -3]} maoD={[100, -150]} maoE={q > 0 ? [-80, -200] : [-70, -70]} />
    </g>
    <Ref26 x={1500} y={185} txt="MT 2:16" s={1.45 * salta(a, M.dois, 0.3)} rot={-3} />
    <Impacto a={a} de={M.dois - 0.04} x={510} y={300} r={70} />
  </V>;
};
// ---------------------------------------------------------------- P9 — "Pensa na cena: homens de estudo": os sábios com rolos, lupa e mapa do céu
const Mapa: React.FC = () => <g transform="translate(0 -6)"><path d="M-62 -46 L62 -42 L58 44 L-58 40 Z" fill="#dcebf0" {...J} strokeWidth={3.4} /><path d="M-40 18 L-14 -18 L14 2 L40 -24" fill="none" stroke={L} strokeWidth={2.4} />{[[-40, 18], [-14, -18], [14, 2], [40, -24]].map(([x, y]) => <path key={x} d={`M${x} ${y - 9} L${x + 3} ${y - 3} L${x + 9} ${y} L${x + 3} ${y + 3} L${x} ${y + 9} L${x - 3} ${y + 3} L${x - 9} ${y} L${x - 3} ${y - 3} Z`} fill="#f6c945" stroke={L} strokeWidth={2} />)}</g>;
const c9 = (a: number) => {
  const le = a > M.homens;
  return <V>
    <Deserto id="p2d9" a={a} />
    <g filter="url(#t2)">
      <Pessoa2Mago id="p2m90" a={a} k={2} x={680} y={1190} s={2.4} {...MAGOS[0]} expr={le ? "sorri" : "calmo"} vira={-0.35} incl={5 + 3 * s_(a * 2.2)} maoE={[-46, -168]} maoD={[46, -168]} frente={<g transform="translate(0 -170)"><Pergaminho2 w={104} h={84} /></g>} />
      <Pessoa2Mago id="p2m91" a={a} k={3} x={1170} y={1190} s={2.4} {...MAGOS[1]} expr={le ? "firme" : "calmo"} vira={0.1} incl={-4} maoE={[-46, -176]} maoD={[46, -176]} frente={<g transform="translate(0 -178)"><Mapa /></g>} />
      <Pessoa2Mago id="p2m92" a={a} k={4} x={1660} y={1190} s={2.4} {...MAGOS[2]} expr={le ? "espanto" : "calmo"} vira={-0.55} maoD={[58 + 8 * s_(a * 3), -214]} maoE={[-60, -130]} objD={<g transform="translate(-6 -34)"><path d="M6 30 L-2 4" stroke={L} strokeWidth={14} strokeLinecap="round" /><circle cy={-18} r={30} fill="#eaf6fa" fillOpacity={0.6} stroke={L} strokeWidth={10} /><circle cy={-18} r={30} fill="none" stroke="#f2c94c" strokeWidth={5} /></g>} />
      <Ov id="p2o9" a={a} k={1} x={270} y={1070} s={2} expr={le ? "doce" : "feliz"} vira={0.65} olho={[18, -6]} incl={7 + 2 * s_(a * 4)} maoD={[104, -150]} maoE={[-30, -176]} objFrente={<g transform="translate(14 -189)" fill="none" stroke={L} strokeWidth={4.5}><circle cx={-27} r={19} /><circle cx={27} r={19} /><path d="M-8 -2 q8 -7 16 0" /></g>} />
    </g>
    <Brilhos a={a} pts={[[960, 300, 24], [1420, 420, 20], [1800, 560, 18]]} />
  </V>;
};
// ---------------------------------------------------------------- P10 — "com ouro na mão, vindo de longe…": o ouro, a poeira, o caminho enorme
const c10 = (a: number) => {
  const mostra = salta(a, M.ouroD - 0.08, 0.3, 1.8), long = suave(a, M.longe - 0.35, M.longe + 0.3), s = lerp(2.95, 2.45, long), x = lerp(1140, 1340, long);
  return <V>
    <Deserto id="p2d10" a={a} />
    <g filter="url(#t2)">
      {Array.from({ length: 16 }, (_, i) => { const k = i / 15; return <ellipse key={i} cx={lerp(1330, 420, k) + 60 * s_(k * 7) + (i % 2) * 34} cy={lerp(1030, 668, Math.sqrt(k))} rx={lerp(30, 7, k)} ry={lerp(12, 3, k)} fill="#a87a42" opacity={0.75} />; })}
      <g transform="translate(560 790)"><Camelo28 s={0.55} a={a} /></g>
      <Pessoa2Mago id="p2m10" a={a} k={2} x={x} y={1010 + (s - 2.45) * 520} s={s} {...MAGOS[0]} expr={mostra > 0.5 ? "sorri" : "calmo"} vira={-0.2} maoE={[-34, lerp(-120, -150, mostra)]} maoD={[34, lerp(-120, -150, mostra)]} frente={<g transform={`translate(0 ${lerp(-98, -128, mostra)}) scale(0.62)`}><Ouro /></g>} />
      {[-1, 1].map((l) => <circle key={l} cx={x + l * 36 * s} cy={1010 + (s - 2.45) * 520 + lerp(-120, -150, mostra) * s + 4 * s} r={12 * s} fill={PELE.media} {...J} strokeWidth={6} />)}
      <Ov id="p2o10" a={a} k={1} x={330} y={1065 - 14 * Math.abs(s_(a * 6))} s={1.85} cajado expr={a > M.longe ? "triste" : "surpresa"} vira={0.6} olho={[18, -3]} passo={s_(a * 6) * 0.6} maoD={[84, -90]} maoE={a > M.longe - 0.1 ? [-20, -222 + 6 * s_(a * 12)] : [-80, -90]} />
    </g>
    <Brilhos a={a} pts={[[x - 190, 580, 30 * mostra], [x + 200, 640, 26 * mostra], [x + 150, 430, 20 * mostra]]} />
  </V>;
};
// ---------------------------------------------------------------- P11 — "pra se ajoelhar na frente de uma criança": um a um; o menino toca o turbante
const c11 = (a: number) => {
  const k1 = suave(a, M.pra - 0.05, M.pra + 0.4), k2 = suave(a, M.se, M.se + 0.45), k3 = suave(a, M.ajoelhar - 0.1, M.ajoelhar + 0.3), prost = suave(a, M.ajoelhar + 0.35, M.frente + 0.3), toca = suave(a, M.frente + 0.2, M.uma + 0.15), ov = a > M.ajoelhar + 0.1;
  return <V>
    <CasaBelem28 id="p2c11" a={a} />
    <ellipse cx={1420} cy={600} rx={560} ry={500} fill="#fff1b8" opacity={0.55 + 0.35 * toca} filter="url(#bri2)" />
    <g filter="url(#t2)" transform="translate(0 -48)">
      <Ps id="p2mar" a={a} k={5} x={1720} y={928} s={2.08} {...MARIA2} expr="sorri" vira={-0.6} incl={-7} maoE={[-40, -160]} maoD={[14, -172]} />
      <Pessoa2Mago.Joelho id="p2j1" a={a} k={2} x={230} y={900} s={1.95} kj={k1} pre={MAGOS[1]} incl={8 * k1} maoE={[lerp(-66, -6, k1), -170]} maoD={[lerp(66, 30, k1), -170]} />
      <Pessoa2Mago.Joelho id="p2j2" a={a} k={3} x={560} y={860} s={1.9} kj={k2} pre={MAGOS[2]} incl={9 * k2} maoE={[lerp(-66, -4, k2), -168]} maoD={[lerp(66, 32, k2), -168]} />
      <Pessoa2Mago.Prostrado id="p2j3" a={a} x={800} y={885} s={2.3} kj={k3} b={prost} pre={MAGOS[0]} />
      <MeninoSemLuz id="p2mn11" a={a} x={1360} y={920} s={2.4} olho={[-18, 6]} incl={-6 * toca} maoE={[lerp(-66, -164, toca), lerp(-130, -204, toca) + 4 * s_(a * 7) * (toca >= 1 ? 1 : 0)]} maoD={[60, -140]} />
      <Ov id="p2o11" a={a} k={1} x={420} y={ov ? 985 : 975} s={1.6} sentada={ov} expr={ov ? "reza" : "doce"} vira={0.65} olho={[18, 0]} incl={ov ? 12 * suave(a, M.ajoelhar, M.frente) : 0} maoE={[-6, -92]} maoD={[34, -92]} />
    </g>
    <Brilhos a={a} pts={[[1180, 492, 34 * toca], [1560, 330, 28], [1230, 280, 22], [1010, 450, 18 * toca]]} />
  </V>;
};

const tc = (de: number) => (a: number) => tremor(a, [de], 9, 0.3);
export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cena: c1, cam: push(1, 1.06, 960, 560, 920, 600) },
  { de: C.p2, cena: c2, cam: push(1.0, 1.05, 960, 540, 1050, 560) },
  { de: C.p3, cena: c3, cam: push(1.0, 1.04) },
  { de: C.p4, cena: c4, cam: push(1.0, 1.05, 960, 540, 1100, 560) },
  { de: C.p5, cena: c5, cam: push(1.0, 1.04) },
  { de: C.p6, cena: c6, cam: push(1.0, 1.05, 900, 540, 960, 580) },
  { de: C.p7, cena: c7, cam: push(1.03, 1.07, 900, 560), tremor: tc(M.casa2) },
  { de: C.p8, cena: c8, cam: push(1.0, 1.05, 960, 560, 960, 600) },
  { de: C.p9, cena: c9, cam: push(1.0, 1.05, 960, 560, 1000, 560) },
  { de: C.p10, cena: c10, cam: push(1.04, 1.0) },
  { de: C.p11, cena: c11, cam: push(1.0, 1.06, 960, 540, 1060, 580) },
];
export const APOIO_2: Ap[] = [
  { t: M.tres - 0.05, txt: "ERAM *TRÊS REIS*?", ate: C.p2 - 0.05 },
  { t: M.fala - 0.05, txt: "A BÍBLIA SÓ FALA...", ate: C.p3 - 0.05 },
  { t: M.magos - 0.05, txt: "UNS *MAGOS* DO ORIENTE", ate: C.p4 - 0.05 },
  { t: M.ouro - 0.05, txt: "OURO, INCENSO E *MIRRA*", ate: C.p5 - 0.05 },
  { t: M.nao - 0.05, txt: "NÃO FOI NAQUELA *NOITE*", ate: C.p6 - 0.05 },
  { t: M.entraram - 0.05, txt: "ENTRARAM NA *CASA*", ate: C.p7 - 0.05 },
  { t: M.dois - 0.05, txt: "ATÉ *DOIS ANOS*", ate: C.p9 - 0.05 },
  { t: M.homens - 0.05, txt: "HOMENS DE *ESTUDO*", ate: C.p10 - 0.05 },
  { t: M.longe - 0.05, txt: "VINDO DE *LONGE*", ate: C.p11 - 0.05 },
  { t: M.ajoelhar - 0.05, txt: "DE *JOELHOS* PRA UMA CRIANÇA" },
];
export const SFX_2: Sfx[] = [
  { t: M.tres, sfx: "tilintar", forca: 0.5 }, { t: C.p2, sfx: "caneta", forca: 0.4 }, { t: M.magos, sfx: "whoosh", forca: 0.5 },
  { t: M.doO, sfx: "pop", forca: 0.4 }, { t: M.oriente, sfx: "pop", forca: 0.45 }, { t: M.oriente + 0.45, sfx: "boing", forca: 0.45 },
  { t: M.ouro, sfx: "tum", forca: 0.55 }, { t: M.incenso, sfx: "tum", forca: 0.55 }, { t: M.mirra, sfx: "tum", forca: 0.6 },
  { t: C.p5, sfx: "pagina", forca: 0.5 }, { t: M.noite, sfx: "pop", forca: 0.45 }, { t: M.entraram - 0.15, sfx: "porta", forca: 0.5 },
  { t: M.casa2, sfx: "baque", forca: 0.6 }, { t: M.dois, sfx: "boing", forca: 0.45 }, { t: C.p9, sfx: "pagina", forca: 0.3 },
  { t: M.ouroD, sfx: "tilintar", forca: 0.45 }, { t: M.ajoelhar, sfx: "pano", forca: 0.35 }, { t: M.uma, sfx: "coral_brilho", forca: 0.5 },
];
