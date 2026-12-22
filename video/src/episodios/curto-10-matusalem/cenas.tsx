// Cenas do curto 10 (Matusalém). Uma imagem por frase; a ovelhinha AGE em todas (segura a barba, mede, soma, carimba, constrói, caminha).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Nuvem2, Sol2 } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Ov } from "../14-trombetas-nao-sao-o-fim/comum";
import { Arca5 } from "../25-quem-ja-morreu/elenco5";
import { Placa } from "../25-quem-ja-morreu/kit25";
import { TextoDestaque } from "../23-e-pecado-ou-nao/quiz";
import { FundoRaios } from "../23-e-pecado-ou-nao/elenco1";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { c01, cor2, D, J, k01, L, lerp, Plano, Pt, pulo, s_, salta, Sfx, suave, T, w, wf } from "./comum";
import { PLANO_CTA, SFX_CTA } from "./cta10";
import { Ampulheta, BarbaRio, Bebe, BRANCO, Campo, Capacete, Carimbo10, Castelo, Ceu, Chuva, ENOQUE, Guarda, LAMEQUE, Lapis, Mar, MATUSA, NOE, P } from "./pecas";

const Tag: React.FC<{ x: number; y: number; txt: string; s: number; tam?: number; rot?: number; fundo?: string }> = ({ x, y, txt, s, tam = 62, rot = -2, fundo }) => <Placa x={x} y={y} w={txt.replace(/\*/g, "").length * tam * 0.52 + 74} linhas={[[txt, tam]]} s={s} rot={rot} fundo={fundo} />;
const PX = 540, PY = 330; // placa principal

// ------------------------------------------------------------------ marcas
const K = {
  dil: D(w("H1", "morreu") - 0.06), nome: D(T.A1 - 0.05), num: w("A1", "viveu"), numF: w("A1", "nove"), mil: D(T.A2 - 0.05), lua: D(w("A2", "teria") - 0.05), pisar: w("A2", "Lua"),
  b1: D(T.B1 - 0.05), n187: w("B1", "cento"), lam: w("B1", "filho"), b2: D(T.B2 - 0.05), n182: w("B2", "oitenta"), noe: w("B2", "neto"), b3: D(T.B3 - 0.05), n600: w("B3", "seiscentos"), chuva: w("B3", "veio"), b4: D(T.B4 - 0.05), soma: w("B4", "Novecentos"),
  c1: D(T.C1 - 0.05), avo: w("C1", "avô"), d1: D(T.D1 - 0.05), pai: w("D1", "pai"), nunca: w("D1", "nunca"), d2: D(T.D2 - 0.05), igual: w("D2", "história"), morreu: w("D2", "morreu"), naoo: w("D2", "Enoque"), levou: D(w("D2", "Deus") - 0.06),
  d3: D(T.D3 - 0.05), filho: w("D3", "filho"), paiB: w("D3", "pai"), andou: D(w("D3", "Mas") - 0.05), d4: D(T.D4 - 0.05), quem: D(w("D4", "Escolhe", 2) - 0.05),
};

// ------------------------------------------------------------------ 1. gancho: o velhinho de 969 anos e a barba que não acaba
const Gancho = (a: number) => {
  const mx = 640, my = 1290, s = 2.3, ox = 245 + 5 * s_(a * 3), puxa = 10 * s_(a * 5);
  return <g>
    <Campo a={a} id="g" sol={[905, 640]} arvores />
    <P id="mg" a={a} {...MATUSA} x={mx} y={my} s={s} cajado maoD={[86, -150]} maoE={[-50, -150]} expr="sorri" rot={0.8 * s_(a * 2)} />
    <Ov id="og" a={a} x={ox} y={1310} s={1.75} expr="surpresa" olho={[22, -16]} maoE={[-40, -96]} maoD={[62, -128]} pulo={pulo(a, 0.35, 18, 0.4)} />
    <BarbaRio larg={86} ponta={20} p={[[mx, my - 236 * s], [mx - 30, 1160], [430, 1330 + puxa], [ox + 116, 1310 - 134 * 1.75]]} />
    <g transform={`translate(${ox + 62 * 1.75} ${1310 - 128 * 1.75})`}><circle r={21} fill="#8a5631" {...J} /></g>
  </g>;
};
// ------------------------------------------------------------------ 2. o ano do dilúvio (claro, com sol)
const Diluvio = (a: number) => {
  const t = a - K.dil, b = 14 * s_(a * 2.1);
  return <g>
    <Ceu id="d" c={["#a9c9d8", "#d4e4e4", "#f3ecd4"]} /><Sol2 x={870} y={600} r={66} />
    <Nuvem2 x={230 + t * 16} y={600} s={2} cor="#dfe6ea" /><Nuvem2 x={620 - t * 12} y={510} s={1.7} cor="#eef1ef" />
    <Mar a={a} y={1010} cor="#a5d3e2" vel={34} amp={12} />
    <g filter="url(#t2)" transform={`translate(560 ${1090 + b}) rotate(${2.4 * s_(a * 1.7)}) scale(${lerp(1.45, 1.62, suave(a, K.dil, K.dil + 1.8))})`}><Arca5 /></g>
    <Mar a={a} y={1110} cor="#7fbcd6" vel={70} f={60} />
    <Chuva a={a} y0={620} y1={1420} />
    <g transform={`translate(${300} ${1370 - b * 1.2}) rotate(${-4 * s_(a * 2.3)})`}>
      <Ov id="od" a={a} x={0} y={0} s={1.5} expr="surpresa" olho={[20, -24]} maoD={[56, -150]} objD={<Guarda s={0.92} k={salta(a, K.dil + 0.1, 0.3)} rot={6} />} />
      <path d="M-150 -92 L150 -92 C142 -10 128 50 104 84 L-104 84 C-128 50 -142 -10 -150 -92 Z" fill="#c98a4e" {...J} strokeWidth={6} /><path d="M-80 -90 L-62 82 M0 -90 L0 82 M80 -90 L62 82" {...J} strokeWidth={3.6} opacity={0.55} /><path d="M-150 -78 L150 -78 L146 -50 L-146 -50 Z M-130 24 L130 24 L122 50 L-122 50 Z" fill="#8f98a3" {...J} strokeWidth={4} />
    </g>
    <Mar a={a} y={1390} cor="#5fa6c6" vel={110} f={20} amp={14} />
  </g>;
};
// ------------------------------------------------------------------ 3. MATUSALÉM: a barba cresce junto com o contador
const anos = (a: number) => Math.round(969 * c01(suave(a, K.num, K.numF + 0.12)));
const Nome = (a: number) => {
  const k = anos(a) / 969, c = cor2("#6b4329", BRANCO, k01(k, 0.25, 0.8)), mx = lerp(410, 330, suave(a, K.num - 0.2, K.num + 0.5)), my = 1290, s = 2.05, ox = lerp(790, 850, k), px = lerp(mx + 60, ox - 110, k);
  return <g>
    <Campo a={a} id="n" chao="#cbd592" meio="#dbe0ac" sol={[170, 620]} arvores={false} />
    <P id="mn" a={a} {...MATUSA} cabelo={c} barbaCor={c} barba={k > 0.3 ? "longa" : "cheia"} x={mx} y={my} s={s} expr={a < K.num ? "sorri" : k < 1 ? "espanto" : "sorri"} maoE={[-86, -190]} maoD={a < K.num ? [92, -200] : [60, -150]} />
    {k > 0.04 && <BarbaRio cor={c} larg={lerp(50, 78, k)} ponta={16} p={[[mx, my - 236 * s], [mx + 10, lerp(900, 1240, k)], [lerp(mx, 520, k), lerp(960, 1370, k)], [px, lerp(960, 1140, k)]]} />}
    <Ov id="on" a={a} x={ox} y={1310} s={1.6} rot={k > 0 && k < 1 ? 6 : 0} expr={a < K.num ? "feliz" : k < 1 ? "surpresa" : "ri"} olho={[-22, -14]} vira={-0.6} maoE={[-70, -112]} maoD={a < K.num ? [70, -160] : [-30, -96]} passo={k > 0 && k < 1 ? s_(a * 18) : 0} pulo={pulo(a, K.nome + 0.4, 26)} />
    {k > 0.9 && <circle cx={ox - 70 * 1.6} cy={1310 - 110 * 1.6} r={20} fill="#8a5631" {...J} />}
  </g>;
};
// ------------------------------------------------------------------ 4. nasce no ano mil → vê o homem pisar na Lua (1000 + 969 = 1969)
const AnoMil = (a: number) => <g>
  <Campo a={a} id="m" arvores={false} sol={[900, 600]} chao="#a9c87e" meio="#c3d796" caminho />
  <g filter="url(#t2)" transform="translate(540 1130) scale(1.7)"><Castelo a={a} /></g>
  <g transform={`translate(540 1340) rotate(${3 * s_(a * 3)})`}><Ov id="om" a={a} x={0} y={0} s={1.75} expr="doce" maoE={[-34, -96]} maoD={[34, -96]} /><g transform={`translate(0 -158) scale(${salta(a, K.mil + 0.1, 0.3)})`}><Bebe s={1.45} rot={-8} /></g><circle cx={-58} cy={-120} r={21} fill="#8a5631" {...J} /><circle cx={58} cy={-108} r={21} fill="#8a5631" {...J} /></g>
</g>;
const Lua = (a: number) => {
  const t = a - K.lua, h = 80 * Math.abs(s_(t * 2.6)), fx = lerp(-200, 0, suave(a, K.lua, K.lua + 0.5));
  return <g>
    <Ceu id="l" c={["#a7cfe6", "#cfe3f0", "#f4ecf4"]} />
    <Brilhos a={a} pts={[[140, 560, 26], [930, 520, 22], [300, 700, 16], [860, 860, 20], [520, 560, 15]]} />
    <g transform={`translate(190 ${720 + 8 * s_(a * 1.5)})`}><circle r={104} fill="#8fc6de" {...J} strokeWidth={5} /><path d="M-70 -40 C-40 -84 10 -70 -4 -36 C-14 -6 -60 0 -70 -40 Z M10 10 C50 -10 84 20 60 54 C30 80 -4 50 10 10 Z M-60 46 q20 -10 34 8 q-6 22 -26 16 Z" fill="#a9c87e" {...J} strokeWidth={3.6} /></g>
    <path d="M-300 1200 C100 1090 800 1080 1380 1210 L1380 2200 L-300 2200 Z" fill="#efe6d2" {...J} strokeWidth={5} />
    {[[130, 1330, 70], [910, 1400, 84], [480, 1560, 96], [820, 1230, 40], [200, 1700, 60]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={y} rx={r} ry={r * 0.34} fill="#dccfb4" {...J} strokeWidth={4} /><path d={`M${x - r * 0.7} ${y + r * 0.04} Q${x} ${y + r * 0.3} ${x + r * 0.7} ${y + r * 0.04}`} fill="none" stroke="#fffaf0" strokeWidth={5} opacity={0.8} /></g>)}
    <g transform={`translate(${fx} 0)`}><P id="ml" a={a} {...MATUSA} x={270} y={1310} s={1.7} expr={a > K.pisar - 0.2 ? "espanto" : "sorri"} vira={0.6} maoD={[78, -230]} maoE={[-70, -200]} /><BarbaRio larg={62} ponta={12} p={[[270, 1310 - 236 * 1.7], [262, 1030], [150, 1070 + 20 * s_(a * 2)], [86, 950 + 24 * s_(a * 2 + 1)]]} /></g>
    <g transform={`translate(${655} ${1330 - h}) rotate(${5 * s_(t * 2.6)}) scale(1.7)`}><Ov id="ol" a={a} x={0} y={0} s={1} expr="ri" maoD={[138, -140]} maoE={[-90, -130]} passo={0.6} objD={<g transform={`rotate(${4 * s_(a * 3)})`}><path d="M0 60 L0 -120" {...J} strokeWidth={8} /><path d={`M2 -120 q34 ${-12 + 8 * s_(a * 5)} 78 0 l0 50 q-40 ${12 + 8 * s_(a * 5)} -78 0 Z`} fill="#c2513a" {...J} strokeWidth={4} /><path d="M40 -112 l0 30 M30 -102 l20 0" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" /></g>} /><Capacete /></g>
  </g>;
};
// ------------------------------------------------------------------ 5. a conta: 187 + 182 + 600 = 969 (o papel fica; a cena de baixo muda)
const Conta: React.FC<{ a: number }> = ({ a }) => {
  const z = suave(a, K.b4, K.b4 + 0.4), lin: [string, string, number][] = [["187", "nasce Lameque", K.n187], ["+ 182", "nasce Noé", K.n182], ["+ 600", "vem o dilúvio", K.n600]];
  return <g transform={`translate(540 ${lerp(480, 560, z)}) rotate(${-1 + 0.4 * s_(a * 1.4)}) scale(${lerp(1, 1.1, z) * salta(a, K.b1 + 0.02, 0.28, 1.2)})`}>
    <g filter="url(#tinta)"><path d="M-410 -250 L404 -258 L412 258 L-404 264 Z" fill="#fffaf0" {...J} strokeWidth={7} />{[-150, -50, 50, 150].map((y) => <path key={y} d={`M-390 ${y} L392 ${y - 4}`} stroke="#a9cbd8" strokeWidth={3} />)}<path d="M-300 -250 L-294 256" stroke="#e58f7c" strokeWidth={3} /></g>
    {lin.map(([n, d, t], i) => <g key={n} opacity={k01(a, t, t + 0.12)} transform={`translate(0 ${-134 + i * 104}) scale(${0.8 + 0.2 * salta(a, t, 0.26)})`}><text x={-20} y={0} textAnchor="end" fontFamily={FONTE.titulo} fontSize={112} fill={L}>{n}</text><text x={24} y={-14} fontFamily={FONTE.mao} fontSize={66} fill="#8a5631">{d}</text></g>)}
    <path d="M-290 100 L370 94" stroke={L} strokeWidth={8} strokeLinecap="round" strokeDasharray={670} strokeDashoffset={670 * (1 - suave(a, w("B4", "Soma"), w("B4", "Soma") + 0.3))} />
    {a >= K.soma - 0.05 && <g transform={`translate(20 232) scale(${salta(a, K.soma - 0.05, 0.3, 2.2)}) rotate(-2)`}><TextoDestaque txt="*= 969*" x={0} y={0} tam={158} /></g>}
  </g>;
};
const OvConta: React.FC<{ a: number; expr?: "feliz" | "surpresa" | "ri" | "fala"; x?: number }> = ({ a, expr = "feliz", x = 200 }) => { const esc = [K.n187, K.n182, K.n600, K.soma].some((t) => a > t - 0.15 && a < t + 0.6); return <Ov id="oc" a={a} x={x} y={1330} s={1.5} expr={expr} olho={[12, -26]} maoD={[66 + (esc ? 10 * s_(a * 26) : 0), -176 + (esc ? 8 * s_(a * 19) : 0)]} maoE={[-66, -80]} objD={<Lapis rot={24} s={0.95} />} pulo={pulo(a, K.b1 + 0.15, 24) + pulo(a, K.soma, 60)} />; };
const B1 = (a: number) => <g>
  <Campo a={a} id="b1" arvores={false} sol={[930, 830]} topo={1130} />
  <P id="mb1" a={a} {...MATUSA} cabelo="#8a6f58" barbaCor="#8a6f58" x={690} y={1330} s={1.62} expr={a > K.lam ? "sorri" : "calmo"} vira={-0.2} maoE={[-34, -128]} maoD={[36, -128]} frente={<g transform={`translate(0 -142) scale(${salta(a, K.lam - 0.1, 0.3)})`}><Bebe s={0.95} rot={-14 + 5 * s_(a * 3)} pano="#a9c87e" /></g>} />
  <OvConta a={a} />
</g>;
const B2 = (a: number) => <g>
  <Campo a={a} id="b2" sol={[130, 850]} chao="#d6d694" meio="#e2dcaa" arvores topo={1130} />
  <P id="mb2" a={a} {...MATUSA} cabelo="#c9bfae" barbaCor="#c9bfae" x={880} y={1300} s={1.45} expr="sorri" vira={-0.5} cajado maoD={[70, -140]} />
  <P id="lb2" a={a} k={3} {...LAMEQUE} x={560} y={1340} s={1.48} expr="sorri" maoE={[-34, -128]} maoD={[36, -128]} frente={<g transform={`translate(0 -142) scale(${salta(a, K.noe - 0.1, 0.3)})`}><Bebe s={0.95} rot={12 + 5 * s_(a * 3)} pano="#e58f7c" /></g>} />
  <OvConta a={a} expr={a > K.noe ? "ri" : "feliz"} x={210} />
</g>;
const B3 = (a: number) => { const c = suave(a, K.chuva - 0.2, K.chuva + 0.4); return <g>
  <Campo a={a} id="b3" arvores={false} sol={[930, 830]} topo={1130} ceu={[cor2("#9fcbe0", "#a9c3d2", c), cor2("#d3e6e0", "#cfdde0", c), "#f3ecd4"]} />
  <g filter="url(#t2)" transform="translate(640 1195) scale(1.15)"><Arca5 /></g>
  <Nuvem2 x={lerp(-300, 330, c)} y={840} s={1.9} cor="#dbe3e8" /><Nuvem2 x={lerp(1400, 800, c)} y={810} s={1.8} cor="#e6ebec" />
  {c > 0 && <Chuva a={a} op={0.8 * c} y0={880} y1={1420} />}
  <P id="nb3" a={a} {...NOE} x={740} y={1345} s={1.5} expr={a > K.chuva ? "espanto" : "sorri"} vira={-0.2} maoE={a > K.chuva ? [-70, -250] : [-66, -130]} maoD={a > K.chuva ? [74, -250] : [66, -130]} />
  {a > K.chuva ? <Ov id="oc" a={a} x={250} y={1340} s={1.5} expr="surpresa" olho={[8, -28]} maoD={[50, -150]} maoE={[-60, -110]} objD={<Guarda s={0.9} k={salta(a, K.chuva + 0.05, 0.28)} rot={-6} />} pulo={pulo(a, K.chuva, 30)} /> : <OvConta a={a} x={250} />}
</g>; };
const B4 = (a: number) => <g>
  <FundoRaios a={a} cx={540} cy={620} /><path d="M-300 1300 L1380 1300 L1380 2200 L-300 2200 Z" fill="#cbd592" /><path d="M-300 1300 L1380 1300" {...J} />
  <Impacto a={a} de={K.soma} x={540} y={760} r={330} n={14} />
  <P id="mb4" a={a} {...MATUSA} x={760} y={1380} s={1.45} expr={a > K.soma ? "sorri" : "calmo"} vira={-0.3} maoE={a > K.soma ? [-80, -290] : [-66, -130]} maoD={a > K.soma ? [80, -290] : [66, -130]} rot={2 * s_(a * 6)} />
  <OvConta a={a} x={270} expr={a > K.soma ? "ri" : "feliz"} />
</g>;
// ------------------------------------------------------------------ 6. Noé constrói, o avô assiste, a ovelhinha carrega a tábua
const Obra = (a: number) => { const m = Math.abs(s_((a - K.c1) * 5.2)); return <g>
  <Campo a={a} id="c" arvores={false} sol={[160, 640]} topo={1090} />
  <g filter="url(#t2)" transform="translate(690 1210) scale(1.72)"><Arca5 /><g {...J} strokeWidth={5} stroke="#8a5631"><path d="M-240 0 L-240 -210 M-150 0 L-150 -210 M-262 -130 L-128 -130 M-240 -10 L-150 -130" fill="none" /></g></g>
  <P id="nc" a={a} {...NOE} x={735} y={1330} s={1.6} expr="firme" vira={0.5} maoE={[-50, -120]} maoD={[92 - 10 * m, -176 - 62 * m]} objD={<g transform={`rotate(${40 - 60 * m})`}><path d="M0 16 L0 -66" {...J} strokeWidth={13} /><path d="M0 16 L0 -66" stroke="#c98a4e" strokeWidth={6} /><path d="M-30 -92 L30 -92 L30 -62 L-30 -62 Z" fill="#8f98a3" {...J} /></g>} />
  <P id="mc" a={a} {...MATUSA} x={215} y={1330} s={1.62} expr="sorri" vira={0.5} cajado maoE={a > K.avo ? [-84, -280 + 16 * s_(a * 9)] : [-66, -128]} maoD={[72, -140]} />
  <BarbaRio larg={58} ponta={12} p={[[215, 1330 - 236 * 1.62], [215, 1090], [190, 1180], [150 + 8 * s_(a * 2), 1270]]} />
  <Ov id="oo" a={a} x={lerp(420, 520, suave(a, K.c1, K.c1 + 2.4))} y={1400} s={1.3} expr="feliz" olho={[22, -4]} maoE={[-92, -222]} maoD={[92, -222]} passo={s_(a * 11)} pulo={8 * Math.abs(s_(a * 11))} />
  <g transform={`translate(${lerp(420, 520, suave(a, K.c1, K.c1 + 2.4))} ${1400 - 268 * 1.3 - 10 * Math.abs(s_(a * 11))}) rotate(${3 * s_(a * 5.5)})`}><path d="M-190 -18 L186 -24 L190 16 L-186 22 Z" fill="#c98a4e" {...J} strokeWidth={5} /><path d="M-150 -4 L-40 -6 M10 4 L140 0" {...J} strokeWidth={3} opacity={0.5} /></g>
</g>; };
// ------------------------------------------------------------------ 7. o pai dele
const Pai = (a: number) => { const k = salta(a, K.pai - 0.1, 0.4, 1.3), n = a > K.nunca - 0.05; return <g>
  <Campo a={a} id="p" arvores sol={[540, 700]} chao="#c6d68f" />
  {n && <g opacity={0.9}><Brilhos a={a} pts={[[500, 720, 26], [960, 760, 30], [980, 1000, 22], [560, 940, 18]]} /></g>}
  <P id="mp" a={a} {...MATUSA} x={270} y={1300} s={1.75} expr={a > K.pai ? "sorri" : "calmo"} vira={0.55} cajado maoE={[-66, -130]} maoD={[76, -140]} />
  <BarbaRio larg={64} ponta={12} p={[[272, 1300 - 236 * 1.75], [270, 1060], [230, 1170], [170, 1250]]} />
  <P id="ep" a={a} k={4} {...ENOQUE} x={lerp(1300, 745, k)} y={1300} s={1.95} expr="sorri" vira={-0.4} maoE={[-84, -190]} maoD={n ? [78, -300] : [66, -130]} />
  <Ov id="op" a={a} x={505} y={1400} s={1.3} expr={a > K.pai ? "surpresa" : "feliz"} olho={[a > K.nunca ? 24 : a > K.pai ? 24 * s_((a - K.pai) * 5) : -20, -24]} maoE={[-66, -130]} maoD={[66, -130]} pulo={pulo(a, K.nunca, 60)} />
</g>; };
const PaiHud = (a: number) => <g>
  {a < K.nunca - 0.05 ? <Tag x={PX} y={PY} txt="O PAI: *ENOQUE*" tam={120} s={salta(a, w("D1", "Enoque") - 0.1, 0.28)} /> : <Tag x={PX} y={PY} txt="NUNCA *MORREU*" tam={124} s={salta(a, K.nunca - 0.05, 0.28)} rot={1.5} />}
  <Tag x={270} y={590} txt="FILHO" s={salta(a, K.d1 + 0.15)} /><Tag x={775} y={525} txt="*PAI*" s={salta(a, K.pai + 0.1)} rot={2} />
</g>;
// ------------------------------------------------------------------ 8. Gênesis 5: a ovelhinha carimba "e morreu" em todo mundo, menos em Enoque
const NOMES = ["ADÃO", "SETE", "ENOS", "JAREDE", "ENOQUE"], LY = (i: number) => 520 + i * 122;
const QC = NOMES.slice(0, 4).map((_, i) => lerp(K.igual + 0.05, K.morreu + 0.05, i / 3));
const Gn5 = (a: number) => {
  let sx = 800, sy = 900; const alvo: Pt[] = [...QC.map((_, i): Pt => [735, LY(i) - 28]), [735, LY(4) + 20]], ts = [...QC, K.naoo];
  ts.forEach((t, i) => { const de = i ? ts[i - 1] + 0.1 : K.d2; const k = suave(a, Math.max(de, t - 0.42), t); if (a >= Math.max(de, t - 0.42)) { const o: Pt = i ? alvo[i - 1] : [800, 960]; sx = lerp(o[0], alvo[i][0], k); sy = lerp(o[1], alvo[i][1], k) - (k < 1 ? 60 * s_(k * Math.PI) : 0); } });
  const parou = a > K.naoo - 0.05;
  return <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#e9d2a4" /><path d="M-300 1210 L1380 1190 L1380 2200 L-300 2200 Z" fill="#b98557" {...J} strokeWidth={5} /><path d="M-300 1330 L1380 1316 M-300 1500 L1380 1490" {...J} strokeWidth={3} opacity={0.35} />
    <g filter="url(#tinta)" transform={`rotate(${-0.8} 540 700)`}><path d="M96 246 L980 236 L992 1110 L90 1122 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M118 268 L960 258 L970 1090 L112 1100 Z" fill="none" {...J} strokeWidth={2.6} opacity={0.4} /></g>
    <TextoDestaque txt="GÊNESIS *5*" x={540} y={372} tam={112} />
    {NOMES.map((n, i) => { const e = i === 4, on = e && parou; return <g key={n}>{on && <path d={`M140 ${LY(i) - 86} L940 ${LY(i) - 92} L944 ${LY(i) + 26} L136 ${LY(i) + 32} Z`} fill="#fbe2a0" {...J} strokeWidth={5} />}
      <text x={170} y={LY(i)} fontFamily={FONTE.titulo} fontSize={92} fill={L}>{n}</text>
      {!e && a > QC[i] && <g transform={`translate(715 ${LY(i) - 30}) rotate(${[-5, 3, -3, 4][i]}) scale(${1 + 0.5 * (1 - k01(a, QC[i], QC[i] + 0.12))})`}><rect x={-176} y={-46} width={352} height={92} rx={10} fill="none" stroke="#b8432e" strokeWidth={7} /><text y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill="#b8432e">E MORREU</text></g>}
      {on && <text x={715} y={LY(i) + 6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={110} fill="#3f7a52" transform={`translate(715 ${LY(i)}) scale(${salta(a, w("D2", "não"), 0.26)}) translate(-715 ${-LY(i)})`}>NÃO!</text>}</g>; })}
    <Ov id="o5" a={a} x={parou ? 300 : 250} y={1440} s={1.25} expr={parou ? "surpresa" : "feliz"} olho={parou ? [14, -30] : [24, -20]} maoE={parou ? [-60, -150] : [-66, -70]} maoD={[86, -170]} pulo={QC.reduce((z, t) => z + pulo(a, t - 0.1, 12, 0.25), 0) + pulo(a, K.naoo, 46)} />
    {!parou && <g transform={`translate(${sx} ${sy})`}><Carimbo10 s={1.5} /></g>}
    {parou && <g transform={`translate(${lerp(735, 470, suave(a, K.naoo, K.naoo + 0.35))} ${lerp(LY(4) - 30, 1340, suave(a, K.naoo, K.naoo + 0.35))}) rotate(${70 * suave(a, K.naoo, K.naoo + 0.35)})`}><Carimbo10 s={1.4} /></g>}
  </g>;
};
const Levou = (a: number) => { const t = a - K.levou, y = lerp(1250, 900, suave(a, K.levou, K.levou + 1.7)); return <g>
  <Campo a={a} id="lv" arvores={false} sol={[2000, 0]} topo={1130} ceu={["#fbe7ae", "#dcebe6", "#f8eed2"]} chao="#c6d68f" />
  <path d="M430 -60 L700 -60 L860 1330 L300 1330 Z" fill="#fff3c0" opacity={0.75} /><path d="M500 -60 L640 -60 L720 1330 L440 1330 Z" fill="#fffbe6" opacity={0.8} />
  <ellipse cx={580} cy={1330} rx={290} ry={44} fill="#fff3c0" opacity={0.8} />
  <Nuvem2 x={250 - t * 20} y={600} s={1.7} /><Nuvem2 x={910 + t * 20} y={570} s={1.8} />
  <P id="el" a={a} {...ENOQUE} x={580} y={y} s={1.45} expr="sorri" maoE={[-90, -270]} maoD={[90, -270]} rot={2 * s_(a * 2)} />
  <Nuvem2 x={580} y={y + 30} s={1.35} />
  <Brilhos a={a} pts={[[380, 800, 26], [780, 860, 30], [440, 1130, 20], [740, 1180, 22]]} />
  <Ov id="ov" a={a} x={235} y={1380} s={1.6} expr="surpresa" olho={[22, -30]} vira={0.5} maoE={[-60, -100]} maoD={[84, -205 + 14 * s_(a * 10)]} />
</g>; };
// ------------------------------------------------------------------ 9. 969 x 365
const Colunas = (a: number) => { const h1 = 600 * suave(a, K.filho - 0.1, K.filho + 0.8), h2 = 226 * suave(a, K.paiB - 0.1, K.paiB + 0.45), base = 1330;
  const col = (x: number, h: number, n: string, c: string) => <g><path d={`M${x - 130} ${base} L${x - 126} ${base - h} L${x + 128} ${base - h - 4} L${x + 130} ${base} Z`} fill={c} {...J} strokeWidth={6} />{Array.from({ length: Math.floor(h / 40) }, (_, i) => <path key={i} d={`M${x - 126} ${base - 40 * (i + 1) + 14} l${i % 5 ? 26 : 48} 0`} {...J} strokeWidth={4} />)}{h > 120 && <text x={x + 14} y={base - h / 2 + 34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={118} fill="#fffaf0" stroke={L} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round">{n}</text>}</g>;
  return <g>
    <Campo a={a} id="co" arvores={false} sol={[850, 560]} topo={1180} />
    {col(290, h1, "969", "#c98a4e")}{col(780, h2, "365", "#5f8fb0")}
    <P id="mk" a={a} {...MATUSA} x={290} y={base - h1} s={1.2} expr="sorri" vira={0.4} cajado maoD={[72, -140]} />
    <P id="ek" a={a} k={5} {...ENOQUE} x={780} y={base - h2} s={1.2} expr="sorri" vira={-0.4} maoE={a > K.paiB ? [-76, -280 + 10 * s_(a * 8)] : [-66, -128]} />
    <Ov id="ok" a={a} x={535} y={1400} s={1.25} expr={a > K.paiB ? "surpresa" : "feliz"} olho={[a > K.paiB ? 24 : -24, -26]} maoE={a > K.paiB ? [-60, -90] : [-84, -190]} maoD={a > K.paiB ? [84, -190] : [60, -90]} pulo={pulo(a, K.paiB, 30)} />
  </g>; };
// ------------------------------------------------------------------ 10. andou com Deus: estrada, luz e pegadas
const Estrada: React.FC<{ a: number; id: string; ceu: [string, string, string]; children: React.ReactNode }> = ({ a, id, ceu, children }) => <g>
  <Campo a={a} id={id} arvores caminho ceu={ceu} sol={[540, 760]} topo={1080} chao="#c6d68f" />
  <circle cx={540} cy={760} r={330} fill="#fff3c0" opacity={0.45} />{children}</g>;
const Andou = (a: number) => { const t = a - K.andou, b = 9 * Math.abs(s_(a * 7)); return <Estrada a={a} id="an" ceu={["#a9d2e4", "#f6e6b8", "#fbeec6"]}>
  <g filter="url(#nev2)"><ellipse cx={690} cy={1000} rx={150} ry={390} fill="#ffeeb0" opacity={0.95} /><ellipse cx={690} cy={1000} rx={80} ry={320} fill="#fffdf0" /></g>
  <ellipse cx={690} cy={1350} rx={130} ry={22} fill="#fff6d2" opacity={0.9} />
  <Brilhos a={a} pts={[[540, 760, 24], [790, 830, 30], [810, 1130, 22], [660, 600, 26]]} />
  <P id="ea" a={a} {...ENOQUE} x={400} y={1340 - b} s={1.85} expr="sorri" vira={0.55} maoD={[92, -170]} maoE={[-70, -130 + 12 * s_(a * 7)]} rot={1.6 * s_(a * 7)} />
  <Ov id="oa" a={a} x={lerp(120, 175, c01(t / 1.6))} y={1420 - 26 * Math.abs(s_(a * 8))} s={1.25} expr="ri" olho={[22, -14]} maoE={[-60, -120]} maoD={[70, -130]} passo={s_(a * 8)} />
</Estrada>; };
const Tempo = (a: number) => <g>
  <Campo a={a} id="te" arvores sol={[900, 620]} chao="#cbd592" />
  <g transform={`translate(700 1140) rotate(${1.5 * s_(a * 2)})`}><g transform="translate(0 0)"><Ampulheta a={a - K.d4 + 0.4} s={1.65} /></g></g>
  <Ov id="ot" a={a} x={305} y={1370} s={2} expr={a > w("D4", "não") ? "triste" : "feliz"} olho={[24, -10]} vira={0.5} maoE={[-66, -84]} maoD={[78, -126]} incl={5} />
</g>;
const ComQuem = (a: number) => { const b = 8 * Math.abs(s_(a * 6)); return <Estrada a={a} id="cq" ceu={["#a9d2e4", "#fbe7ae", "#fff3d2"]}>
  <P id="jc" a={a} {...JESUS2} x={650} y={1340 - b} s={2} expr="sorri" vira={-0.4} maoE={[-86, -118]} maoD={[70, -130]} rot={1.2 * s_(a * 6)} />
  <Ov id="oq" a={a} x={325} y={1355 - 12 * Math.abs(s_(a * 6 + 0.6))} s={1.7} expr="ri" olho={[22, -20]} vira={0.4} maoE={[-70, -150 + 12 * s_(a * 6)]} maoD={[90, -138]} passo={s_(a * 6)} rot={-1.5 * s_(a * 6)} />
  <Brilhos a={a} pts={[[200, 800, 26], [900, 820, 28], [480, 620, 22]]} />
</Estrada>; };

// ------------------------------------------------------------------ planos
const zoom = (de: number, ate: number, z0: number, z1: number, x = 540, y = 1000) => (a: number): [number, number, number] => [lerp(z0, z1, suave(a, de, ate)), x, y];
export const PLANOS: Plano[] = [
  { de: 0, cam: zoom(0, 2.1, 1, 1.07, 540, 1000), cena: Gancho, hud: (a) => <Placa x={PX} y={PY} w={760} linhas={[["*969* ANOS", 190]]} rot={-2 + 0.6 * s_(a * 3)} s={1} /> },
  { de: K.dil, cam: zoom(K.dil, K.nome, 1.1, 1, 540, 1050), cena: Diluvio, hud: (a) => <Tag x={PX} y={PY} txt="ANO DO *DILÚVIO*" tam={118} s={salta(a, w("H1", "ano") - 0.05, 0.26)} rot={1.5} /> },
  { de: K.nome, xf: 0.2, cena: Nome, hud: (a) => a < K.num - 0.02 ? <Tag x={PX} y={PY} txt="*MATUSALÉM*" tam={150} s={salta(a, w("A1", "Matusalém") - 0.08, 0.3)} /> : <Placa x={PX} y={PY} w={700} linhas={[[`*${anos(a)}* ANOS`, 172]]} rot={1} s={1 + 0.06 * salta(a, K.numF + 0.1, 0.2)} /> },
  { de: K.mil, xf: 0.2, cam: zoom(K.mil, K.lua, 1, 1.05), cena: AnoMil, hud: (a) => <Tag x={PX} y={PY} txt="ANO *1000*" tam={150} s={salta(a, w("A2", "ano") - 0.05, 0.26)} /> },
  { de: K.lua, xf: 0.2, cena: Lua, hud: (a) => <Tag x={PX} y={PY} txt="1000 + 969 = *1969*" tam={98} s={salta(a, K.pisar - 0.45, 0.26)} rot={1} /> },
  { de: K.b1, xf: 0.2, cena: B1, hud: (a) => <Conta a={a} /> },
  { de: K.b2, xf: 0.2, cena: B2, hud: (a) => <Conta a={a} /> },
  { de: K.b3, xf: 0.2, cena: B3, hud: (a) => <Conta a={a} /> },
  { de: K.b4, xf: 0.13, cena: B4, hud: (a) => <Conta a={a} /> },
  { de: K.c1, xf: 0.2, cam: zoom(K.c1, K.d1, 1, 1.05, 500, 1100), cena: Obra, hud: (a) => <g><Tag x={770} y={668} txt="O NETO" s={salta(a, w("C1", "neto"))} rot={2} /><Tag x={235} y={640} txt="O *AVÔ*" s={salta(a, K.avo)} /></g> },
  { de: K.d1, xf: 0.2, cena: Pai, hud: PaiHud },
  { de: K.d2, xf: 0.2, cena: Gn5 },
  { de: K.levou, xf: 0.2, cam: zoom(K.levou, K.d3, 1.08, 1, 540, 1100), cena: Levou, hud: (a) => <Tag x={PX} y={PY} txt="DEUS O *LEVOU*" tam={124} s={salta(a, w("D2", "levou") - 0.15, 0.26)} /> },
  { de: K.d3, xf: 0.2, cena: Colunas },
  { de: K.andou, xf: 0.2, cam: zoom(K.andou, K.d4, 1, 1.06), cena: Andou, hud: (a) => <Tag x={PX} y={PY} txt="ANDOU COM *DEUS*" tam={114} s={salta(a, w("D3", "andou") - 0.05, 0.26)} /> },
  { de: K.d4, xf: 0.2, cena: Tempo, hud: (a) => <Tag x={PX} y={PY} txt="QUANTO TEMPO? *NÃO*" tam={96} s={salta(a, w("D4", "quanto") - 0.05, 0.26)} rot={1} /> },
  { de: K.quem, xf: 0.2, cam: zoom(K.quem, K.quem + 4, 1, 1.07), cena: ComQuem, hud: (a) => a < T.P1 - 0.05 ? <Tag x={PX} y={PY} txt="*COM QUEM* VOCÊ ANDA?" tam={92} s={salta(a, w("D4", "quem") - 0.05, 0.26)} /> : <Tag x={PX} y={PY} txt="QUER ANDAR COM *ELE*?" tam={92} s={salta(a, T.P1 - 0.05, 0.26)} rot={1.5} /> },
  PLANO_CTA,
];
export const SFX: Sfx[] = [
  ...SFX_CTA,
  { t: 0.02, sfx: "pop", forca: 0.35 }, { t: K.dil, sfx: "agua_derramar", forca: 0.4 }, { t: w("H1", "dilúvio"), sfx: "tum", forca: 0.35 }, { t: K.nome + 0.4, sfx: "pop", forca: 0.3 }, { t: K.num, sfx: "esticar", forca: 0.35 }, { t: K.numF + 0.12, sfx: "ding", forca: 0.35 },
  { t: K.mil, sfx: "whoosh", forca: 0.25 }, { t: K.lua, sfx: "whoosh", forca: 0.3 }, { t: K.pisar, sfx: "ding", forca: 0.3 },
  { t: K.b1, sfx: "pagina", forca: 0.3 }, { t: K.n187, sfx: "caneta", forca: 0.4 }, { t: K.n182, sfx: "caneta", forca: 0.4 }, { t: K.n600, sfx: "caneta", forca: 0.4 }, { t: K.chuva, sfx: "agua_derramar", forca: 0.3 }, { t: K.soma, sfx: "carimbo_forte", forca: 0.5 },
  { t: K.c1 + 0.3, sfx: "martelo", forca: 0.25 }, { t: K.c1 + 0.9, sfx: "martelo", forca: 0.25 }, { t: K.c1 + 1.5, sfx: "martelo", forca: 0.2 }, { t: K.pai, sfx: "whoosh", forca: 0.3 }, { t: K.nunca, sfx: "tum", forca: 0.4 },
  { t: K.d2, sfx: "pagina", forca: 0.3 }, ...QC.map((t) => ({ t, sfx: "carimbo", forca: 0.42 })), { t: K.levou, sfx: "coral_brilho", forca: 0.4 }, { t: K.filho, sfx: "esticar", forca: 0.25 }, { t: K.paiB, sfx: "pop", forca: 0.3 }, { t: K.andou, sfx: "luz", forca: 0.3 }, { t: K.d4 + 0.2, sfx: "tic_tac", forca: 0.25 }, { t: K.quem, sfx: "coral_brilho", forca: 0.3 },
];
void wf;
