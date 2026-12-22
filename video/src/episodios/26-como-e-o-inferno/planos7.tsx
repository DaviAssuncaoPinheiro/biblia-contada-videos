// Ep. 26 — PARTE 7 (final, F1–F3): com quem está a chave? A corrida da ovelha pro abraço de Jesus. Depois, responder com carinho.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { amassa, balanco } from "../../estilo/dinamica";
import { Forma, manga } from "../../estilo/v2/base";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { JESUS2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Arvore2, Ceu2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { AviaoCoracao, ChamaPapel, ChaveOuro, CUNHADO_PRE, Diabo26, Placa, Polo, Teatro26 } from "./kit26";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  diabo: w("F1", "diabo"), quem: w("F1", "quem"), xing: w("F1", "xingou"), ta: w("F1", "Tá", 3), morreu: w("F1", "morreu"), nao: w("F1", "não", 3),
  medo: w("F2", "medo"), la: w("F2", "lá"), nc: w("F2", "não"), corre: w("F2", "corre"), deus: w("F2", "Deus"), corre2: w("F2", "Corre", 2), ele: w("F2", "ele"),
  e: w("F3", "E"), mandou: w("F3", "mandou"), resp: w("F3", "Responde"), esse: w("F3", "esse"),
};
const C = { p2: D(w("F1", "Não", 2) - 0.06), p3: D(M.ta - 0.06), p4: D(w("F2", "Então") - 0.06), p5: D(M.nc - 0.06), p6: D(M.corre2 - 0.22), p7: D(M.ele + 0.12), p8: D(M.mandou - 0.06), p9: D(M.resp - 0.04) };
const ABRACO = C.p7;

const Coracao: React.FC<{ x: number; y: number; s: number; rot?: number; cor?: string }> = ({ x, y, s, rot = 0, cor = "#e2705a" }) => <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M0 -10 C-12 -30 -40 -16 -24 6 L0 28 L24 6 C40 -16 12 -30 0 -10 Z" fill={cor} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />;
const Gota: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -18 q16 24 0 34 q-16 -10 0 -34 z" fill="#bfdcea" stroke={L} strokeWidth={3} strokeLinejoin="round" />;

/** campo dourado de fim de tarde clara, em camadas; d = quanto o mundo já correu (paralaxe) */
const Ouro: React.FC<{ a: number; d?: number; id: string; frente?: boolean }> = ({ a, d = 0, id }) => <g>
  <Ceu2 id={id} />
  <rect x={-300} y={-300} width={2520} height={1500} fill="#ffe2a0" opacity={0.34} />
  <Sol2 x={1500 - d * 0.04} y={260} r={96} halo={1.2} />
  <g transform={`translate(${-d * 0.1} 0)`}><Nuvem2 x={300} y={200} s={1.15} /><Nuvem2 x={1000} y={130} s={0.8} /><Nuvem2 x={2050} y={220} s={1} /></g>
  <g transform={`translate(${-d * 0.25} 0)`}><Morro2 id={`${id}a`} longe d="M-300 640 Q200 500 700 610 T1700 580 T2700 600 T3600 560 L3600 1300 L-300 1300 Z" cor="#e8d69a" /></g>
  <g transform={`translate(${-d * 0.55} 0)`} filter="url(#t2)"><Morro2 id={`${id}b`} d="M-300 770 Q300 650 900 740 T2000 730 T3100 720 T4000 740 L4000 1300 L-300 1300 Z" cor="#e9c56a" /><Arvore2 x={140} y={760} s={1.15} /><Arvore2 x={1960} y={750} s={1} seed={8} /><Arvore2 x={2900} y={760} s={1.1} seed={5} /></g>
  <g transform={`translate(${-d} 0)`} filter="url(#t2)">
    <path d="M-600 880 Q500 830 1400 870 T3400 860 T4600 870 L4600 1400 L-600 1400 Z" fill="#c9bd62" {...J} />
    <path d="M-600 940 Q600 905 1400 950 T3400 930 T4600 950 L4600 1010 Q3000 995 1400 1020 T-600 1005 Z" fill="#f3dda2" opacity={0.9} />
    {Array.from({ length: 40 }, (_, i) => { const x = -300 + i * 110 + (i % 3) * 22, y = 862 + (i % 4) * 9, r = 5 * s_(a * 2.6 + i); return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 20 Q-4 -20 2 -52" fill="none" stroke="#a98a3a" strokeWidth={4} /><ellipse cx={2} cy={-60} rx={8} ry={17} fill="#f2c94c" stroke={L} strokeWidth={2.6} /></g>; })}
  </g>
</g>;
const Primeiro: React.FC<{ d?: number }> = ({ d = 0 }) => <g transform={`translate(${-d * 1.6} 0)`} filter="url(#t2)">
  <Tufos pts={Array.from({ length: 24 }, (_, i) => [-200 + i * 190, 1050 + (i % 3) * 14, 1.7] as [number, number, number])} />
  <Flores2 pts={Array.from({ length: 20 }, (_, i) => [-120 + i * 228 + (i % 2) * 40, 1045 + (i % 4) * 9, 1.7] as [number, number, number])} />
</g>;
const Campo: React.FC<{ id: string }> = ({ id }) => <><Ceu2 id={id} /><Sol2 x={1700} y={180} r={74} /><Nuvem2 x={760} y={230} s={0.8} /><Nuvem2 x={120} y={170} s={0.8} /><Morro2 id={`${id}a`} longe d="M-200 640 Q400 480 1000 610 T2200 560 L2200 1300 L-200 1300 Z" cor="#c9dcae" /><g filter="url(#t2)"><Arvore2 x={140} y={770} s={1.25} /><Arvore2 x={1800} y={750} s={1.1} seed={8} /></g><Morro2 id={`${id}b`} d="M-200 800 Q500 720 1100 790 T2200 770 L2200 1300 L-200 1300 Z" cor="#a9c77f" /><Tufos pts={[[90, 930], [820, 880], [1220, 960], [1800, 900]]} /><Flores2 pts={[[240, 1000], [980, 1030], [1700, 1010]]} /></>;

// ------------------------------------------------------------------ Jesus de joelhos (a túnica faz uma poça no chão)
type Pt = [number, number];
const Ajoelhado: React.FC<{ id: string; x: number; y: number; s: number; maoE: Pt; maoD: Pt; incl?: number; vira?: number; expr?: Pessoa2Props["expr"]; lagrima?: number; marcas?: boolean }> = ({ id, x, y, s, maoE, maoD, incl = 0, vira = -0.5, expr = "sorri", lagrima = 0, marcas }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={4} cy={4} rx={146} ry={15} fill={L} opacity={0.16} />
  <clipPath id={`${id}clip`}><rect x={-400} y={-600} width={800} height={572} /></clipPath>
  <g clipPath={`url(#${id}clip)`}><g transform="translate(0 80)"><Pessoa2 id={id} {...JESUS2} expr={expr} vira={vira} incl={incl} maoE={maoE} maoD={maoD} lagrima={lagrima} /></g></g>
  <path d="M-60 -44 C-72 -30 -124 -20 -120 -2 C-86 14 -30 8 0 6 C40 12 100 14 126 -2 C128 -20 82 -30 62 -44 Z" fill="#fffaf0" {...J} strokeWidth={4} />
  <path d="M-58 -30 C-84 -32 -108 -18 -104 -6 M-14 -34 C-24 -18 -40 -8 -62 -4 M18 -32 C26 -16 46 -6 78 -6" fill="none" stroke={L} strokeWidth={2.6} opacity={0.4} strokeLinecap="round" />
  <path d="M46 -42 C74 -34 108 -20 122 -4 C106 4 84 6 70 4 C66 -14 56 -30 34 -40 Z" fill="#c2513a" {...J} strokeWidth={4} />
  {marcas && [[maoE, -1], [maoD, 1]].map(([m, l]) => { const p = m as Pt; return <ellipse key={l as number} cx={p[0] + (l as number) * 8} cy={p[1] + 80} rx={3.6} ry={4.4} fill="#a9503f" />; })}
</g>;

// ------------------------------------------------------------------ F1a: o diabinho vira os bolsos: nada
const Bolso: React.FC<{ x: number; l: number; k: number }> = ({ x, l, k }) => k <= 0 ? <path d={`M${x - 24} -84 Q${x} -68 ${x + 24} -84`} fill="none" stroke={L} strokeWidth={4} /> : <g transform={`translate(${x} -82) rotate(${-l * 34 * k}) scale(${k})`}>
  <path d="M-20 0 L20 0 L34 56 Q30 76 0 72 Q-30 76 -34 56 Z" fill="#fffaf0" {...J} strokeWidth={4} /><path d="M-22 52 Q0 62 22 52 M-6 14 L-12 40" fill="none" stroke={L} strokeWidth={2.4} opacity={0.45} />
</g>;
const cena1 = (a: number) => {
  const t = M.diabo - 0.36, k = salta(a, t, 0.3, 2), enc = suave(a, M.diabo + 0.1, M.diabo + 0.4), tr = balanco(a, [t + 0.25], 5, 3, 3);
  const mt = k01(a, t + 0.3, t + 1.4);
  return <V>
    <g transform="translate(-290 -250) scale(1.3)"><Teatro26 a={a} abre={1} cai={1} id="p7t1"><g /></Teatro26></g>
    <g filter="url(#t2)">
      <g transform={`translate(960 915) rotate(${tr * 0.4}) scale(2.5)`}>
        <Diabo26 x={0} y={0} preso expr={enc > 0.5 ? "sonso" : a < t ? "esforco" : "susto"} fase={a * 4} olho={[0, 0]} maoE={[lerp(lerp(-50, -150, k), -168, enc), lerp(lerp(-70, -40, k), -150, enc)]} maoD={[lerp(lerp(50, 150, k), 168, enc), lerp(lerp(-70, -40, k), -150, enc)]} suor={a > M.diabo + 0.2} />
        <Bolso x={-62} l={-1} k={k} /><Bolso x={62} l={1} k={k} />
      </g>
      {mt > 0 && <g transform={`translate(${1140 + 330 * mt + 30 * s_(a * 11)} ${720 - 420 * mt + 26 * s_(a * 8)}) rotate(${12 * s_(a * 9)})`}>{[-1, 1].map((l) => <path key={l} d={`M0 0 C${l * 44} -46 ${l * 70} -8 ${l * 36} 8 C${l * 54} 34 ${l * 14} 36 0 8 Z`} transform={`scale(${0.55 + 0.45 * abs(s_(a * 22))} 1)`} fill="#d9c09a" {...J} strokeWidth={3.4} />)}<path d="M0 -14 L0 22" stroke={L} strokeWidth={9} strokeLinecap="round" /></g>}
    </g>
  </V>;
};

// ------------------------------------------------------------------ F1b: o cunhado apalpa os bolsos, sorriso amarelo
const cena2 = (a: number) => {
  const sem = suave(a, M.xing - 0.05, M.xing + 0.3), bate = (f: number) => (1 - sem) * abs(s_(a * 13 + f)), am = sem > 0.5;
  return <V>
    <Campo id="p7g2" />
    <g filter="url(#t2)">
      <path d="M-100 690 L2100 680 L2100 730 L-100 740 Z" fill="#d9a566" {...J} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-40 + i * 134} 550 L${10 + i * 134} 518 L${60 + i * 134} 550 L${60 + i * 134} 840 L${-40 + i * 134} 840 Z`} fill={i % 2 ? "#f1d9a6" : "#ead0a0"} {...J} />)}
      <Ps id="p7c2" a={a} k={3} x={960} y={1064} s={2.6} {...CUNHADO_PRE} expr={am ? "sorri" : "espanto"} vira={am ? 0 : 0.5 * s_(a * 6)} incl={am ? 7 : -3 * s_(a * 6)}
        maoE={[lerp(-40 - 22 * bate(0), -122, sem), lerp(-108 + 8 * bate(0), -186, sem)]} maoD={[lerp(40 + 22 * bate(1.6), 122, sem), lerp(-108 + 8 * bate(1.6), -186, sem)]}
        frente={<g><Polo />{[-1, 1].map((l) => <path key={l} d={`M${l * 16} -118 L${l * 50} -122 L${l * 48} -92 Q${l * 32} -84 ${l * 18} -90 Z`} fill="#4f7c9b" {...J} strokeWidth={3} opacity={am ? 1 : 0.35} />)}
          {am && [-1, 1].map((l) => <g key={`b${l}`} transform={`translate(${l * 58} -112) rotate(${-l * 32}) scale(${salta(a, M.xing + 0.05, 0.3, 2) * 0.8})`}><path d="M-18 0 L18 0 L30 50 Q26 70 0 66 Q-26 70 -30 50 Z" fill="#fffaf0" {...J} strokeWidth={3.6} /><path d="M-18 46 Q0 55 18 46" fill="none" stroke={L} strokeWidth={2.4} opacity={0.45} /></g>)}
          {am && <g>{[-1, 1].map((l) => <ellipse key={l} cx={l * 36} cy={-282} rx={11} ry={6} fill="#e8786a" opacity={0.7} />)}<path d="M-18 -268 Q0 -255 18 -268 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" /></g>}</g>} />
      {!am && [-1, 1].map((l) => <path key={l} d={`M${960 + l * 240} ${754} l${l * 50} -14 M${960 + l * 238} ${796} l${l * 54} 8 M${960 + l * 228} ${712} l${l * 40} -34`} stroke={L} strokeWidth={7} strokeLinecap="round" opacity={abs(s_(a * 13 + l))} />)}
      {am && <Gota x={1140} y={260 + 40 * k01(a, M.xing + 0.2, M.xing + 0.8)} s={1.9} />}
    </g>
  </V>;
};

// ------------------------------------------------------------------ F1c: as mãos com as marcas e a chave; a câmera sobe até o rosto
const Mao: React.FC<{ x: number; y: number; l: number }> = ({ x, y, l }) => {
  // mão aberta, palma pra cima e dedos separados (l = -1 esquerda da tela, 1 direita; polegar pra fora)
  const dedo = (d: string, sw: number) => <><path d={d} fill="none" stroke={L} strokeWidth={sw + 10} strokeLinecap="round" /><path d={d} fill="none" stroke={PELE.media} strokeWidth={sw} strokeLinecap="round" /></>;
  return <g transform={`translate(${x} ${y}) scale(${l} 1) rotate(8)`}>
    {dedo("M48 20 Q104 8 124 -52", 34)}
    {dedo("M-48 -20 L-62 -104", 28)}{dedo("M-15 -28 L-20 -136", 30)}{dedo("M19 -28 L22 -140", 30)}{dedo("M50 -18 L62 -116", 29)}
    <path d="M-62 -36 C-22 -50 34 -50 64 -34 C76 2 70 52 42 90 C18 104 -24 104 -44 90 C-64 52 -74 6 -62 -36 Z" fill={PELE.media} {...J} strokeWidth={5} />
    <path d="M36 -4 C6 14 2 48 12 84 M-52 -6 C-24 4 4 2 30 -12" fill="none" stroke={L} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
    <ellipse cx={-10} cy={46} rx={8} ry={11} fill="#9c4a3c" stroke="#7a3327" strokeWidth={3} transform="rotate(-18 -10 46)" />
  </g>;
};
const cena3 = (a: number) => {
  const bri = 0.55 + 0.45 * suave(a, M.morreu - 0.1, M.morreu + 0.5), flut = 7 * s_(a * 2.6), sobe = suave(a, M.morreu, M.nao), hx = 1220, hy = 850;
  return <V>
    <Ouro a={a} id="p7g3" />
    <ellipse cx={1220} cy={330} rx={620} ry={520} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p7j3" a={a} k={9} x={1220} y={1420} s={3.7} {...JESUS2} expr="calmo" vira={-0.55} incl={-7 * sobe} maoE={[-52, -150]} maoD={[52, -150]} />
      {[-1, 1].map((l) => { const m = manga([1220 + l * 172, 610], [hx + l * 150, hy + 92], 0.3, l, 54, 76); return <Forma key={l} d={m.d} fill="#fffaf0" linha={L} sw={5} peso={0} pig={false} />; })}
      <ellipse cx={hx} cy={hy - 10} rx={300} ry={120} fill="#fff1b8" opacity={0.8 * bri} filter="url(#bri2)" />
      <Mao x={hx - 108} y={hy} l={-1} /><Mao x={hx + 108} y={hy} l={1} />
      <g transform={`translate(${hx + 124} ${hy - 38 + flut}) rotate(90)`}><ChaveOuro s={0.95} brilho={0.35 * bri} /></g>
      <Ov id="p7o3" a={a} k={1} x={390} y={1290} s={2.45} expr="doce" vira={0.75} incl={8 + 1.5 * s_(a * 2.4)} olho={[18, -10]} maoE={[-14, -104]} maoD={[62, -112]} lagrima={0.5 * sobe} />
    </g>
    <Brilhos a={a} pts={[[hx - 180, hy - 120, 30], [hx + 190, hy - 130, 24], [hx + 60, hy - 170, 18], [1700, 520, 26]]} />
    <Placa x={500} y={240} w={880} rot={-2} linhas={[["TÁ COM", 150], ["*JESUS*", 220]]} s={salta(a, M.nao - 0.05, 0.26)} />
  </V>;
};

// ------------------------------------------------------------------ F2a: com medo atrás da árvore… e foge
const cena4 = (a: number) => {
  const foge = M.la - 0.04, f = Easing.in(Easing.quad)(k01(a, foge, C.p5 + 0.1)), corre = a > foge, tre = corre ? 0 : 4 * s_(a * 38);
  const x = lerp(780, -200, f), pensa = salta(a, M.medo - 0.2, 0.3) * (1 - k01(a, foge, foge + 0.2));
  return <V>
    <Campo id="p7g4" />
    <g filter="url(#t2)">
      {pensa > 0 && <g transform={`translate(330 260) scale(${pensa * 0.82})`}>
        <circle cx={250} cy={190} r={24} fill="#fffaf0" {...J} /><circle cx={200} cy={150} r={38} fill="#fffaf0" {...J} />
        <path d="M-210 40 C-280 -10 -240 -110 -160 -100 C-150 -200 -10 -230 40 -160 C100 -220 220 -170 200 -90 C280 -70 270 60 180 60 C170 130 40 150 0 100 C-50 160 -180 130 -210 40 Z" fill="#fffaf0" {...J} strokeWidth={5} />
        {[-90, 20, 120].map((cx, i) => <g key={cx} transform={`translate(${cx} ${62 - (i === 1 ? 6 : 0)})`}><ChamaPapel a={a} seed={i * 2} s={i === 1 ? 0.86 : 0.62} palito={false} /></g>)}
      </g>}
      <g transform={`translate(${x + tre} ${corre ? 1040 - 46 * abs(s_(a * 15)) : 1050})`}>
        <g transform={`rotate(${corre ? -14 : 0}) scale(${corre ? 2.5 : 2.6} ${corre ? 2.5 : 2.34})`}>
          <Ov id="p7o4" a={a} k={2} x={0} y={0} expr="medo" vira={corre ? -0.9 : 0.6} olho={corre ? [-14, 0] : [14, -12]} incl={corre ? -8 : -6} orelha={1} passo={corre ? s_(a * 15) : 0} maoE={corre ? [-150, -130 + 40 * s_(a * 15)] : [-30, -140]} maoD={corre ? [20, -70 - 30 * s_(a * 15)] : [50, -146]} />
        </g>
      </g>
      {/* árvore grande na frente */}
      <g transform={`translate(${1300 + 5 * balanco(a, [foge + 0.1], 3, 3, 3)} 1120)`}>
        <path d="M-90 0 C-50 -130 -76 -420 -56 -640 L96 -640 C80 -420 70 -140 130 0 Z" fill="#a37450" {...J} strokeWidth={6} /><path d="M-6 -90 C10 -240 -20 -380 4 -520 M46 -140 C40 -260 56 -340 48 -460" fill="none" stroke={L} strokeWidth={4} opacity={0.4} />
        <g transform={`rotate(${1.4 * s_(a * 2.2)} 0 -640)`}>{[[-200, -720, 170], [40, -860, 210], [280, -720, 180], [40, -680, 170]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#9dbb7c" : "#8cac6c"} {...J} strokeWidth={5} />)}</g>
      </g>
      {!corre && <><Gota x={610} y={430 + 26 * ((a * 1.6) % 1)} s={1.6} /><path d="M580 620 l-30 -8 M586 680 l-34 10 M596 740 l-28 24" stroke={L} strokeWidth={6} strokeLinecap="round" opacity={abs(s_(a * 14))} /></>}
    </g>
    {corre && <><Poeira a={a} de={foge} x={880} y={1040} s={2.6} /><Poeira a={a} de={foge + 0.25} x={600} y={1040} s={2} />
      <g stroke={L} strokeWidth={7} strokeLinecap="round" opacity={0.7}>{[560, 680, 800].map((y, i) => <path key={y} d={`M${x + 240 + i * 26} ${y} l${170 - i * 20} 0`} />)}</g></>}
  </V>;
};

// ------------------------------------------------------------------ F2b: "não corre de Deus": freia e olha pra trás
const cena5 = (a: number) => {
  const fr = M.corre - 0.02, f = Easing.out(Easing.cubic)(k01(a, C.p5 - 0.05, fr + 0.22)), x = lerp(1100, 440, f), olha = a > M.deus - 0.12;
  const abre = suave(a, C.p5, M.deus), [sx, sy] = amassa(a, [fr + 0.18], 0.14, 0.36), corre = a < fr;
  return <V>
    <Ouro a={a} id="p7g5" />
    <ellipse cx={1470} cy={600} rx={520} ry={470} fill="#fff1b8" opacity={0.5 + 0.4 * abre} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ajoelhado id="p7j5" x={1470} y={1000} s={2.35} vira={-0.75} incl={-5} maoE={[lerp(-96, -146, abre), lerp(-150, -196, abre)]} maoD={[lerp(96, 146, abre), lerp(-150, -196, abre)]} expr="calmo" marcas />
      <g transform={`translate(${x} ${1000 - (corre ? 40 * abs(s_(a * 15)) : 0)}) rotate(${corre ? -15 : a < fr + 0.3 ? 14 : 0}) scale(${2.3 * sx} ${2.3 * sy})`}>
        <Ov id="p7o5" a={a} k={2} x={0} y={0} expr={olha ? "surpresa" : "medo"} vira={olha ? 0.9 : -0.9} olho={olha ? [18, 0] : [-16, 0]} incl={olha ? 7 : -5} orelha={olha ? 0.3 : 1} passo={corre ? s_(a * 15) : a < fr + 0.3 ? -0.9 : 0} maoE={corre ? [-150, -120] : olha ? [-20, -104] : [-140, -180]} maoD={corre ? [30, -70] : olha ? [66, -70] : [140, -170]} lagrima={olha ? suave(a, M.deus, M.deus + 0.4) * 0.6 : 0} />
      </g>
    </g>
    {a > fr && <><Poeira a={a} de={fr} x={x - 60} y={990} s={2.8} /><Poeira a={a} de={fr + 0.14} x={x - 130} y={1000} s={2} /></>}
    {a > fr && a < fr + 0.45 && <path d={`M${x + 120} 1004 l260 0 M${x + 170} 1030 l180 0`} stroke={L} strokeWidth={7} strokeLinecap="round" opacity={0.7} />}
    <Primeiro />
    <Brilhos a={a} pts={[[1180, 300, 28], [1800, 420, 22], [1760, 760, 18]]} />
  </V>;
};

// ------------------------------------------------------------------ F2c: "corre pra ele": a corrida e o pulo
/** pano da touca e pontas da faixa voando atrás (coordenadas da ovelha, correndo pra direita) */
const Voando: React.FC<{ a: number; k: number }> = ({ a, k }) => { const o = 16 * s_(a * 22), p = 14 * s_(a * 22 + 2); return <g transform={`scale(${k} 1)`}>
  <path d={`M-30 -270 C-90 ${-292 + o} -130 ${-250 - o} -196 ${-286 + p} L-176 ${-244 + p} L-204 ${-214 + p} C-140 ${-190 - o} -100 ${-232 + o} -44 -200 Z`} fill={MASC.pano} {...J} strokeWidth={4} />
  <path d={`M-40 -86 C-100 ${-100 + p} -126 ${-60 - p} -176 ${-86 + o} L-170 ${-58 + o} C-130 ${-40 - p} -96 ${-74 + p} -40 -68 Z`} fill={MASC.faixa} {...J} strokeWidth={4} />
</g>; };
const cena6 = (a: number) => {
  const u = a - C.p6, pula = C.p7 - 0.3, j = k01(a, pula, C.p7 + 0.06), d = 1150 * u - 260 * u * u * u, x = lerp(lerp(330, 720, k01(a, C.p6, pula)), 1190, j);
  const y = 990 - (a < pula ? 66 * abs(s_(u * 12.5)) : 300 * s_(Math.PI * 0.62 * j)), jx = lerp(2060, 1470, Easing.out(Easing.quad)(k01(a, C.p6, C.p7)));
  const passo = a < pula ? s_(u * 25) : 0.9, ciclo = s_(u * 12.5);
  return <V>
    <Ouro a={a} d={d} id="p7g6" />
    <ellipse cx={jx} cy={600} rx={560} ry={520} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ajoelhado id="p7j6" x={jx} y={1000} s={2.45} vira={-0.75} incl={-6} maoE={[-150, -198]} maoD={[140, -204]} expr="sorri" marcas />
      <g stroke="#fffaf0" strokeWidth={10} strokeLinecap="round">{[0, 1, 2, 3].map((i) => { const xx = x - 300 - ((a * 900 + i * 130) % 260); return <path key={i} d={`M${xx} ${y - 520 + i * 130} l-170 0`} />; })}</g>
      {a < pula && [0, 1, 2, 3].map((i) => { const q = (u * 3.4 + i / 4) % 1; return <circle key={i} cx={x - 110 - q * 340} cy={996 - q * 56} r={44 * (1 - q * 0.6)} fill="#f8ecc8" stroke={L} strokeWidth={4} opacity={1 - q} />; })}
      <g transform={`translate(${x} ${y}) rotate(${a < pula ? 14 + 3 * ciclo : lerp(16, 24, j)}) scale(2.4)`}>
        <Voando a={a} k={1} />
        <Ov id="p7o6" a={a} k={2} x={0} y={0} expr="ri" vira={0.85} olho={[18, -2]} incl={-4} orelha={0.5} passo={passo} maoE={a < pula ? [-120 + 110 * (0.5 + 0.5 * ciclo), -92] : [60, -190]} maoD={a < pula ? [90 + 60 * (0.5 - 0.5 * ciclo), -130] : [178, -150]} />
      </g>
      {/* lágrimas de alegria ficando pra trás */}
      {[0, 1, 2].map((i) => { const q = (u * 2.6 + i / 3) % 1; return <g key={i} opacity={1 - q}><Gota x={x - 60 - q * 260} y={y - 470 + i * 34 + q * 60} s={1.2} /></g>; })}
    </g>
    <Primeiro d={d} />
  </V>;
};

// ------------------------------------------------------------------ F2d: O ABRAÇO
const Bracinho: React.FC<{ de: Pt; ate: Pt; l: number; sleeve?: boolean; mao?: boolean }> = ({ de, ate, l, sleeve = true, mao = true }) => {
  const m = manga(de, ate, 0.26, l, 17, 20);
  return <g>
    {mao && <g transform={`translate(${ate[0]} ${ate[1]}) rotate(${m.ang})`}><circle cx={9} cy={0} r={15} fill={PELE.media} {...J} strokeWidth={4} /><path d={`M6 ${l * -13} q7 ${l * -8} 12 ${l * -1}`} fill={PELE.media} stroke={L} strokeWidth={3.4} strokeLinecap="round" /><ellipse cx={7} cy={1} rx={3.4} ry={4} fill="#a9503f" /></g>}
    {sleeve && <Forma d={m.d} fill="#fffaf0" linha={L} sw={4} peso={0} pig={false} />}
  </g>;
};
const Petalas: React.FC<{ a: number; t: number }> = ({ a, t }) => <g>{Array.from({ length: 34 }, (_, i) => { const q = ((a - t) * (0.16 + (i % 5) * 0.035) + i * 0.137) % 1, x = ((i * 197) % 1960) + 60 * s_(a * 2 + i), y = -60 + q * 1140; return <path key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + a * (i % 2 ? 90 : -70)}) scale(${1 + (i % 3) * 0.35})`} d="M0 -16 C14 -12 14 8 0 16 C-14 8 -14 -12 0 -16 Z" fill={["#f2a7a0", "#fffaf0", "#e2705a", "#ffd9a0"][i % 4]} stroke={L} strokeWidth={2.4} />; })}</g>;
const cena7 = (a: number) => {
  const t = ABRACO, u = a - t, ap = Easing.out(Easing.back(2))(k01(a, t, t + 0.34)), bal = 2.2 * s_(u * 4.2), [sx, sy] = amassa(a, [t + 0.02], 0.1, 0.4);
  const jx = 1090, jy = 1010, S = 2.55, ox = lerp(712, 800, ap), oy = 990;
  const P = (x: number, y: number): string => `translate(${x} ${y})`;
  return <V>
    <Ouro a={a} id="p7g7" />
    <g transform="translate(980 560)">{Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2 + u * 0.18; return <path key={i} d={`M0 0 L${1600 * Math.cos(g - 0.07)} ${1600 * s_(g - 0.07)} L${1600 * Math.cos(g + 0.07)} ${1600 * s_(g + 0.07)} Z`} fill="#fff6d0" opacity={0.5 * k01(a, t, t + 0.3)} />; })}</g>
    <ellipse cx={980} cy={580} rx={560} ry={520} fill="#fff6c8" opacity={0.95} filter="url(#bri2)" />
    {/* flores brotando em volta */}
    <g filter="url(#t2)">{[[250, 930], [390, 990], [540, 915], [1480, 940], [1640, 995], [1770, 910], [130, 1010], [1570, 870]].map(([x, y], i) => { const k = salta(a, t + 0.05 + i * 0.05, 0.3, 2.4); return k > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${k * (1.5 + (i % 3) * 0.3)}) rotate(${5 * s_(a * 3 + i)})`}><path d="M0 34 L0 0" stroke="#5f7f46" strokeWidth={6} />{[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cy={-15} rx={10} ry={15} transform={`rotate(${g})`} fill={["#e2705a", "#fffaf0", "#f2a7a0"][i % 3]} stroke={L} strokeWidth={3} />)}<circle r={8} fill="#f2c94c" stroke={L} strokeWidth={3} /></g>; })}</g>
    <g filter="url(#t2)" transform={`rotate(${bal * 0.5} ${jx - 80} ${jy})`}>
      <g transform={`translate(${jx} ${jy}) scale(${sx} ${sy}) translate(${-jx} ${-jy})`}>
        <Ajoelhado id="p7j7" x={jx} y={jy} s={S} vira={-0.55} incl={-12 - bal * 0.6} maoE={[-44, -196]} maoD={[44, -196]} expr="sorri" lagrima={suave(a, t + 0.4, t + 1) * 0.55} />
        {/* braço de trás: a manga passa por trás dela */}
        <g transform={`${P(jx, jy)} scale(${S})`}><Bracinho de={[-44, -142]} ate={[-150, -112]} l={-1} mao={false} /></g>
        <g transform={`translate(${ox} ${oy}) rotate(${lerp(20, 8, ap) + bal}) scale(2.0)`}>
          <Ov id="p7o7" a={a} k={2} x={0} y={0} expr={u < 0.2 ? "ri" : "doce"} vira={0.55} incl={lerp(2, 11, ap)} orelha={0.55} passo={-0.5 * (1 - ap) + 0.15 * s_(u * 5)} maoE={[36, -128]} maoD={[152, -138]} lagrima={suave(a, t + 0.2, t + 0.9) * 0.8} />
        </g>
        {/* mão de trás aparecendo no ombro dela e o braço da frente envolvendo */}
        <g transform={`${P(jx, jy)} scale(${S})`}>
          <Bracinho de={[-44, -142]} ate={[lerp(-178, -154, ap), -120]} l={-1} sleeve={false} />
          <Bracinho de={[50, -144]} ate={[lerp(-150, -108, ap), lerp(-60, -76, ap)]} l={1} />
        </g>
      </g>
    </g>
    <Petalas a={a} t={t} />
    {[[560, 640, 0.1], [1500, 560, 0.25], [640, 420, 0.45], [1450, 780, 0.6]].map(([x, y, dt], i) => { const k = salta(a, t + dt, 0.3, 2.2); return k > 0 && <Coracao key={i} x={x + 10 * s_(a * 3 + i)} y={y - 60 * (a - t - dt)} s={k * (1.7 - (i % 2) * 0.4)} rot={i % 2 ? 12 : -12} />; })}
    <Primeiro />
    <rect x={-300} y={-300} width={2520} height={1700} fill="#fffaf0" opacity={0.75 * (1 - k01(a, t, t + 0.3))} />
    <Brilhos a={a} pts={[[360, 420, 34], [1620, 360, 30], [480, 780, 22], [1700, 700, 24], [1330, 250, 20]]} />
    <Placa x={960} y={150} w={1140} rot={-1.6} linhas={[["CORRE *PRA ELE*", 154]]} s={salta(a, t + 0.04, 0.26)} />
  </V>;
};

// ------------------------------------------------------------------ F3a: braço dado com Jesus; chega a mensagem do cunhado
const Telefone: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><rect x={-250} y={-330} width={500} height={660} rx={66} fill="#4a3a78" {...J} strokeWidth={8} /><rect x={-218} y={-276} width={436} height={552} rx={28} fill="#fdf6e4" stroke={L} strokeWidth={5} /><rect x={-60} y={-312} width={120} height={16} rx={8} fill="#2f2452" />{children}</g>;
const cena8 = (a: number) => {
  const chega = C.p8 + 0.12, k = salta(a, chega, 0.28, 2), vib = 7 * s_(a * 60) * Math.exp(-5 * Math.max(0, a - chega)) * (a > chega ? 1 : 0), doce = a > chega + 0.5;
  return <V>
    <Campo id="p7g8" />
    <g filter="url(#t2)">
      <Ps id="p7j8" a={a} k={4} x={1550} y={1200} s={2.75} {...JESUS2} expr="sorri" vira={-0.6} incl={-6 + 1.5 * s_(a * 2)} maoE={[-118, -126]} maoD={[60, -130]} />
      <Ov id="p7o8" a={a} k={2} x={1030} y={1150} s={2.65} expr={doce ? "doce" : a > chega ? "surpresa" : "feliz"} vira={doce ? 0.35 : -0.6} olho={doce ? [8, 0] : [-18, 6]} incl={doce ? 8 : -5} maoE={[-150, -92]} maoD={[132, -104]} />
      <g transform={`translate(${430 + vib} ${590 + 6 * s_(a * 2.6)}) rotate(${-5 + vib * 0.4})`}><Telefone>
        {/* quem mandou: o cunhado */}
        <circle cy={-176} r={74} fill="#a9d6ea" stroke={L} strokeWidth={4} />
        <clipPath id="p7av"><circle cy={-176} r={72} /></clipPath><g clipPath="url(#p7av)"><g transform="translate(0 76) scale(0.82)"><Pessoa2 id="p7av1" {...CUNHADO_PRE} expr="firme" maoE={[-50, -130]} maoD={[50, -130]} /></g></g>
        {k > 0 && <g transform={`translate(0 68) scale(${k})`}><path d="M-196 -128 L188 -134 Q204 -134 204 -116 L204 112 Q204 130 186 130 L-150 134 L-208 172 L-196 104 Z" fill="#fffaf0" {...J} strokeWidth={6} />
          {[["VAI PRO", -24], ["INFERNO!", 78]].map(([t, y]) => <text key={t} y={y as number} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={96} fill="#c8392b">{t}</text>)}</g>}
      </Telefone></g>
      {/* o casco segurando o aparelho */}
      <g transform="translate(668 908)"><circle r={36} fill={MASC.casco} {...J} strokeWidth={6} /><path d="M-18 -14 q14 -14 30 -8" fill="none" stroke="#b98557" strokeWidth={6} strokeLinecap="round" /></g>
    </g>
    {a > chega && a < chega + 0.5 && <path d="M150 330 l-44 -34 M130 450 l-60 -6 M714 300 l40 -38 M736 420 l58 -10" stroke={L} strokeWidth={9} strokeLinecap="round" />}
  </V>;
};
// ------------------------------------------------------------------ F3b: ela responde com o vídeo: o aviãozinho com coração pousa no cunhado
const cena9 = (a: number) => {
  const env = M.resp + 0.14, pousa = M.esse + 0.14, p = suave(a, env, pousa), lido = a > pousa + 0.14, em = suave(a, pousa + 0.14, pousa + 0.6);
  const px = lerp(980, 640, p), py = lerp(690, 600, p) - 300 * s_(Math.PI * p), toque = pulso(a, [env - 0.08], 9);
  return <V>
    <Campo id="p7g9" />
    <g filter="url(#t2)">
      <Ps id="p7c9" a={a} k={3} x={400} y={1180} s={2.7} {...CUNHADO_PRE} expr={lido ? "chora" : p > 0.3 ? "espanto" : "firme"} boca={lido ? 0 : undefined} vira={0.55} incl={lido ? 8 * em : -3} maoE={lido ? [-18, -176] : [-52, -120]} maoD={[64, -214]} lagrima={lido ? em * 0.7 : 0}
        frente={<g><Polo />{lido && [-1, 1].map((l) => <ellipse key={l} cx={l * 36 + 6} cy={-282} rx={11} ry={6} fill="#e8786a" opacity={0.7 * em} />)}</g>} />
      {/* cerca entre os dois */}
      <path d="M-100 870 L780 862 L780 908 L-100 918 Z" fill="#d9a566" {...J} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-20 + i * 118} 820 L${22 + i * 118} 790 L${64 + i * 118} 820 L${64 + i * 118} 1200 L${-20 + i * 118} 1200 Z`} fill={i % 2 ? "#f1d9a6" : "#ead0a0"} {...J} />)}
      <Ps id="p7j9" a={a} k={4} x={1640} y={1130} s={2.45} {...JESUS2} expr="sorri" vira={-0.7} incl={-6} maoE={[-108, -132]} maoD={[62, -130]} />
      <Ov id="p7o9" a={a} k={2} x={1215} y={1100} s={2.3} expr="doce" vira={-0.6} olho={[-16, 0]} incl={-5 + 1.5 * s_(a * 2.6)} maoE={[-136, -122 + 16 * toque]} maoD={[134, -104]} />
      <g transform="translate(905 822) rotate(-10) scale(0.95)"><rect x={-58} y={-108} width={116} height={216} rx={20} fill="#4a3a78" {...J} strokeWidth={5} /><rect x={-48} y={-92} width={96} height={180} rx={8} fill="#fdf6e4" stroke={L} strokeWidth={3} /><circle cy={4} r={34 + 8 * toque} fill="#5f9a52" stroke={L} strokeWidth={4} /><path d="M-18 4 L18 -13 L6 23 L0 8 Z" fill="#fffaf0" /></g>
      <circle cx={955} cy={858} r={22} fill={MASC.casco} {...J} />
      {a > env && <>
        <path d={`M980 690 Q${lerp(980, 810, p)} ${lerp(690, 340, p)} ${px} ${py}`} fill="none" stroke="#fffaf0" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" opacity={1 - k01(a, pousa, pousa + 0.3)} />
        <g transform={`translate(${px} ${py}) rotate(${p < 1 ? 26 * Math.cos(Math.PI * p) : -8}) scale(-1.25 1.25)`}><AviaoCoracao s={1} /></g>
      </>}
    </g>
    {lido && [0, 1, 2].map((i) => { const q = k01(a, pousa + 0.16 + i * 0.16, pousa + 1 + i * 0.16); return q > 0 && <Coracao key={i} x={575 + i * 34 + 14 * s_(a * 5 + i)} y={560 - 230 * q} s={(1.5 - i * 0.25) * salta(a, pousa + 0.16 + i * 0.16, 0.25)} rot={i % 2 ? 14 : -14} />; })}
    <Placa x={1052} y={180} w={860} rot={-1.6} linhas={[["RESPONDE", 118], ["*COM ESSE VÍDEO*", 108]]} s={salta(a, M.esse - 0.2, 0.26)} />
  </V>;
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.06, 960, 540, 960, 620), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 960, 500), cena: cena2 },
  { de: C.p3, cam: (a) => camEntre(a, M.morreu - 0.05, M.nao + 0.05, [2.0, 1205, 800], [1.0, 960, 540]), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 900, 620), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 960, 525), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 900, 560), cena: cena9 },
];
export const APOIO_7: Ap[] = [
  { t: w("F1", "Não") - 0.05, txt: "NÃO TÁ COM O *DIABO*", ate: C.p2 - 0.05 },
  { t: C.p2 + 0.05, txt: "NEM COM QUEM TE *XINGOU*", ate: C.p3 - 0.05 },
  { t: w("F2", "se") - 0.05, txt: "TÁ COM *MEDO* DE IR PRA LÁ?", ate: C.p5 - 0.05 },
  { t: M.nc - 0.05, txt: "NÃO CORRE *DE DEUS*", ate: C.p6 - 0.04 },
  { t: C.p8 + 0.05, txt: "E QUEM JÁ TE *MANDOU*?", ate: C.p9 - 0.05 },
];
export const SFX_7: Sfx[] = [
  { t: M.diabo - 0.34, sfx: "boing", forca: 0.4 }, { t: C.p2 + 0.1, sfx: "tum", forca: 0.3 }, { t: C.p2 + 0.4, sfx: "tum", forca: 0.3 }, { t: M.xing + 0.1, sfx: "gota", forca: 0.4 },
  { t: C.p3, sfx: "coral_brilho", forca: 0.45 }, { t: M.nao - 0.05, sfx: "impacto_luz", forca: 0.4 },
  { t: M.medo, sfx: "coracao", forca: 0.4 }, { t: M.la - 0.02, sfx: "whoosh", forca: 0.45 }, { t: M.corre, sfx: "poeira", forca: 0.5 }, { t: M.deus, sfx: "luz", forca: 0.4 },
  { t: C.p6, sfx: "whoosh", forca: 0.5 }, { t: C.p7 - 0.28, sfx: "whoosh", forca: 0.35 }, { t: ABRACO, sfx: "abraco", forca: 0.6 }, { t: ABRACO + 0.06, sfx: "sinos_alegria", forca: 0.5 },
  { t: C.p8 + 0.12, sfx: "ding", forca: 0.45 }, { t: M.resp + 0.06, sfx: "pop", forca: 0.4 }, { t: M.resp + 0.16, sfx: "whoosh", forca: 0.4 }, { t: M.esse + 0.14, sfx: "coracao", forca: 0.5 },
];
