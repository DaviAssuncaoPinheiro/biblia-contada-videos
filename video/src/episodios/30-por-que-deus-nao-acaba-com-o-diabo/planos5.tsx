// Ep. 30 — PARTE 5: item 3 "O GOLPE DELE" (I3–I3f). A armadilha vira · Judas e as moedas · a festa · o plano · o recibo · o espinho de Paulo · o vitral.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Cruz20 } from "../20-maldicao-de-familia/elenco_final";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Campo27, CoroaPapel, Diabo26, Folha26, FundoRaios, JUDAS30, Lupa26, MaoDeus30, Mesa, PAULO30, Placa, Prata30, Rafa, Ref26, Terra29 } from "./kit30";
import { Bolo, Carta, Confete, Corda, CorRemendo, Espinho, J5, PECA, PlacaSeta, Quepe, Recibo, Rolo, Tumulo, Vitral } from "./elenco5";

const L = "#3b2416", s_ = Math.sin, abs = Math.abs;
const M = {
  tres: w("I3", "Três"), deus: w("I3", "Deus"), ate: w("I3", "até"), golpe: w("I3", "golpe"),
  sat: w("I3b", "Satanás"), entrou: w("I3b", "entrou"), judas2: w("I3b", "Judas", 2), trinta: w("I3b", "trinta"), moedas: w("I3b", "moedas"), e: w("I3b", "veio"), cruz: w("I3b", "cruz"),
  festa: w("I3c", "festa"), achou: w("I3c", "Achou"),
  cruzd: w("I3d", "cruz"), plano: w("I3d", "plano"), paulo: w("I3d", "Paulo"), soub: w("I3d", "soubessem"), nao: w("I3d", "não"), gloria: w("I3d", "glória"),
  pagou: w("I3e", "pagou"), pela: w("I3e", "pela"), derrota: w("I3e", "derrota"),
  so: w("I3e2", "só"), pl2: w("I3e2", "Paulo"), espinho: w("I3e2", "espinho"), ele: w("I3e2", "Ele"), satan: w("I3e2", "Satanás"), pediu: w("I3e2", "Pediu"), tres3: w("I3e2", "três"), vezes: w("I3e2", "vezes"), tirar: w("I3e2", "tirar"),
  tirou: w("I3e3", "tirou"), resp: w("I3e3", "Respondeu"), graca: w("I3e3", "graça"), sufic: w("I3e3", "suficiente"), efoi: w("I3e3", "foi"), escreveu: w("I3e3", "escreveu"), metade: w("I3e3", "metade"), novo: w("I3e3", "Novo"),
  virou: w("I3f", "virou"), elef: w("I3f", "ele"), sabe: w("I3f", "sabe"), fizeram: w("I3f", "fizeram"), voce: w("I3f", "você"),
};
const C = {
  coch: D(T.I3b - 0.06), moe: D(M.judas2 - 0.06), cruz: D(M.e - 0.18), festa: D(T.I3c - 0.06), achou: D(M.achou - 0.06), rolo: D(T.I3d - 0.06), lupa: D(M.paulo - 0.06), susto: D(M.nao - 0.08),
  paga: D(T.I3e - 0.06), rec: D(M.pela - 0.06), tum: D(T.I3e2 - 0.06), esp: D(M.pl2 - 0.06), cart: D(M.ele - 0.06), pede: D(M.pediu - 0.06), luz: D(T.I3e3 - 0.05), folha: D(M.resp - 0.06), escr: D(M.efoi - 0.18), pilha: D(M.escreveu - 0.1),
  rafa: D(T.I3f - 0.06), vit: D(M.elef - 0.06),
};
const Sala: React.FC<{ parede?: string; faixa?: string; chao?: number }> = ({ parede = "#fbe6b8", faixa = "#f3d596", chao = 860 }) => <><rect x={-200} y={-200} width={2400} height={1500} fill={parede} />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} ${chao}`} stroke={faixa} strokeWidth={34} />)}<rect x={-200} y={chao} width={2400} height={600} fill="#d9a566" /><path d={`M-200 ${chao} L2200 ${chao}`} stroke={L} strokeWidth={6} /></>;
const Janela: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-150 150 L-150 -70 Q0 -220 150 -70 L150 150 Z" fill="#a9d6ea" {...J5} strokeWidth={12} /><path d="M-150 90 Q-40 40 60 90 T150 80 L150 150 L-150 150 Z" fill="#b9cf86" {...J5} /><path d="M0 -144 L0 150 M-150 0 L150 0" stroke={L} strokeWidth={8} /></g>;

// 1 — armadilha: a mão vira a placa e a corda pega o diabinho
const c1 = (a: number) => {
  const vira = lerp(1, -1, suave(a, M.ate - 0.15, M.ate + 0.2)), pega = a >= M.golpe, q = Easing.out(Easing.back(1.6))(k01(a, M.golpe, M.golpe + 0.4));
  const bal = pega ? 9 * s_((a - M.golpe) * 7) * Math.exp(-(a - M.golpe)) : 0, dx = 1500 + bal * 6, dy = lerp(1000, 330, q);
  const mao = suave(a, M.deus - 0.2, M.ate - 0.2), sai = suave(a, M.ate + 0.25, M.golpe + 0.2);
  return <V>
    <Campo27 id="p5a" />
    <g filter="url(#t2)">
      <path d="M1850 1100 L1840 130 L1920 130 L1940 1100 Z M1870 180 Q1680 120 1470 160 L1470 196 Q1690 180 1860 250 Z" fill="#8a5631" {...J5} />
      <PlacaPos x={1040} y={1000} vira={vira} />
      {!pega ? <><ellipse cx={720} cy={1000} rx={150} ry={34} fill="none" stroke={L} strokeWidth={20} /><ellipse cx={720} cy={1000} rx={150} ry={34} fill="none" stroke="#d9a566" strokeWidth={11} />
        <Corda d="M870 1000 Q1150 1090 1420 900" />
        <Diabo26 x={1520} y={1030} s={1.75} espelha expr={a > M.ate ? "susto" : "sonso"} olho={[14, a > M.ate ? -8 : 4]} maoE={[60, -110 + 16 * s_(a * 12)]} maoD={[130, -90 - 16 * s_(a * 12)]} fase={a * 6} garraD garraE />
      </> : <><Corda d={`M1500 170 L${dx} ${dy - 40}`} /><g transform={`rotate(${bal} 1500 170)`}><Diabo26 x={1500} y={dy - 40} s={1.75} rot={180} expr="tonto" maoE={[-130, -40 + 30 * s_(a * 9)]} maoD={[130, -40 - 30 * s_(a * 9)]} fase={a * 10} /></g><Corda d={`M${dx - 60} ${dy - 20} Q${dx} ${dy + 14} ${dx + 60} ${dy - 20}`} /></>}
      {a < M.golpe + 0.2 && <g transform={`translate(${lerp(1240, 1215, sai)} ${lerp(-260, 600, mao) - 800 * sai}) rotate(14)`}><MaoDeus30 a={a} s={0.62} /></g>}
      <Ov id="p51o" a={a} k={1} x={330} y={1180} s={2.4} expr={pega ? "ri" : "surpresa"} vira={0.6} olho={[20, pega ? -16 : 0]} pulo={pega ? 20 * abs(s_(a * 9)) : 0} maoE={pega ? [-84, -200] : [-60, -90]} maoD={pega ? [92, -206] : [70, -110]} />
    </g>
    {pega && <Impacto a={a} de={M.golpe} x={1500} y={800} r={300} n={12} />}{pega && a < M.golpe + 0.8 && <Poeira a={a} de={M.golpe} x={1500} y={1010} />}
  </V>;
};
const PlacaPos: React.FC<{ x: number; y: number; vira: number }> = ({ x, y, vira }) => <g transform={`translate(${x} ${y})`}><PlacaSeta vira={vira} /></g>;

// 2 — o cochicho no ouvido de Judas
const c2 = (a: number) => {
  const en = a > M.entrou, ch = suave(a, C.coch, M.sat + 0.2);
  return <V>
    <Terra29 id="p5b" a={a} />
    <g filter="url(#t2)">
      <Ps {...JUDAS30} id="p5j" a={a} x={880} y={1370} s={3.05} expr={en ? "firme" : "espanto"} vira={en ? -0.3 : 0.5} incl={en ? -4 : 5 * ch} maoE={[-60, -130]} maoD={[50, -150]} />
      <Diabo26 x={lerp(1800, 1255, ch)} y={750 + 14 * s_(a * 4)} s={1.45} rot={-10} expr="sonso" olho={[-14, 0]} maoE={[-126, -140 + 6 * s_(a * 16)]} maoD={[80, -80]} fase={a * 8} />
      {ch > 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M${1108 - i * 2} ${500 + i * 36} q-14 -12 -28 0 t-28 0`} fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.7 * abs(s_(a * 6 + i))} />)}
      <Ov id="p52o" a={a} k={1} x={300} y={1220} s={2.35} expr={en ? "medo" : "triste"} vira={0.6} olho={[22, -10]} incl={4} maoE={[-30, -150]} maoD={[60, -168]} />
    </g>
    <Ref26 x={1620} y={170} txt="LC 22:3" s={salta(a, M.sat - 0.2, 0.3)} />
  </V>;
};
// 3 — trinta moedas
const c3 = (a: number) => {
  const t0 = C.moe + 0.05, t1 = M.moedas, n = Math.round(30 * k01(a, t0 + 0.35, t1 + 0.35)), p = pulso(a, [t1 + 0.35], 6);
  return <V>
    <Sala parede="#f6dfae" faixa="#eccf90" chao={900} />
    <g filter="url(#t2)">
      <Janela x={360} y={470} />
      <Ps {...JUDAS30} id="p5j3" a={a} x={1420} y={1230} s={2.8} expr={a > M.trinta ? "sorri" : "calmo"} vira={-0.6} olho={[-20, 8]} maoE={[-126, -150]} maoD={[56, -128]} />
      <Mesa x0={600} x1={1300} y0={850} alt={120} cor="#8fb0a6" />
      <g transform={`translate(940 850) scale(${1 + 0.04 * s_(a * 22) * (a < t1 + 0.3 ? 1 : 0)} 1)`}><path d="M-90 -250 Q-230 -150 -200 -40 Q-160 14 0 12 Q160 14 200 -40 Q230 -150 90 -250 Z" fill="#b9793f" {...J5} strokeWidth={7} /><ellipse cy={-254} rx={100} ry={28} fill="#5e4a36" {...J5} /><path d="M-96 -226 Q0 -196 96 -226" fill="none" stroke="#f2c94c" strokeWidth={14} strokeLinecap="round" /></g>
      {Array.from({ length: 30 }, (_, i) => { const u = k01(a, t0 + i * ((t1 - t0) / 30), t0 + i * ((t1 - t0) / 30) + 0.38); return u > 0 && u < 1 ? <g key={i} transform={`translate(${940 + ((i * 53) % 130) - 65} ${lerp(-40, 596, u * u)}) scale(1.6)`}><Prata30 gira={a * 9 + i} /></g> : null; })}
      {[[-290, -16], [-250, -18], [262, -16], [300, -14]].map(([x, y], i) => a > t0 + 0.6 + i * 0.25 ? <g key={i} transform={`translate(${940 + x} ${850 + y}) scale(1.3)`}><Prata30 gira={0.4 * i} /></g> : null)}
      <Ov id="p53o" a={a} k={1} x={330} y={1240} s={2.4} expr="triste" vira={0.6} olho={[22, -6]} incl={7} maoE={[-52, -92]} maoD={[60, -100]} />
    </g>
    <Placa x={1740} y={300} w={300} rot={-3} linhas={[[String(n), 190]]} s={1 + 0.14 * p} />
  </V>;
};
// 4 — e veio a cruz (de longe, de dia, com luz)
const c4 = (a: number) => <V>
  <Campo27 id="p5d" />
  <g filter="url(#t2)">
    <path d="M760 900 Q1050 520 1300 500 Q1580 520 1900 900 Z" fill="#c2b27a" {...J5} />
    <g transform="translate(1300 512)"><Cruz20 h={310} brilho={0.5 + 0.5 * suave(a, C.cruz, M.cruz + 0.2)} a={a} /></g>
    <path d="M700 900 Q1300 800 2100 900 L2100 1200 L700 1200 Z" fill="#a9c77f" {...J5} />
    <Ov id="p54o" a={a} k={1} x={430} y={1250} s={2.8} expr="chora" vira={0.7} olho={[22, -10]} incl={lerp(0, 8, suave(a, C.cruz, M.cruz))} lagrima={k01(a, C.cruz + 0.2, C.festa)} maoE={[-24, -130]} maoD={[30, -132]} />
  </g>
</V>;
// 5 — a festa do diabinho
const Band: React.FC<{ a: number }> = ({ a }) => <g><path d="M-100 90 Q480 250 960 100 Q1440 250 2020 90" fill="none" stroke={L} strokeWidth={5} />{Array.from({ length: 19 }, (_, i) => { const x = -60 + i * 112, u = ((x + 100) % 1060) / 1060, y = 94 + 300 * u * (1 - u) * 1.05; return <path key={i} d={`M${x - 30} ${y} L${x + 30} ${y} L${x + 8 * s_(a * 4 + i)} ${y + 72} Z`} fill={["#c8392b", "#f2c94c", "#7fa3c4"][i % 3]} {...J5} />; })}</g>;
const c5 = (a: number) => <V>
  <Sala parede="#f8d9c4" faixa="#f1c3a8" chao={900} />
  <g filter="url(#t2)">
    <Band a={a} />
    <Diabo26 x={1180 + 60 * s_(a * 5)} y={790 - 60 * abs(s_(a * 8))} s={1.85} rot={8 * s_(a * 5)} expr="ri" maoE={[-150, -250 + 40 * s_(a * 10)]} maoD={[150, -250 - 40 * s_(a * 10)]} coroa={[2, 2, 8 * s_(a * 8)]} fase={a * 9} />
    <Mesa x0={760} x1={1640} y0={880} alt={110} />
    <g transform="translate(1200 890)"><Bolo a={a} /></g>
    <Ov id="p55o" a={a} k={1} x={360} y={1230} s={2.6} expr="firme" vira={0.6} olho={[20, -8]} maoE={[44, -118]} maoD={[-44, -96]} />
  </g>
  <Confete t={a} />
</V>;
// 6 — achou que tinha ganhado
const c6 = (a: number) => { const e = salta(a, C.achou, 0.35); return <V>
  <FundoRaios a={a} cx={1180} cy={520} />
  <g filter="url(#t2)">
    <path d="M880 920 L1480 920 L1500 1200 L860 1200 Z" fill="#c98f5a" {...J5} strokeWidth={7} /><path d="M900 940 L1460 1160 M1460 940 L900 1160" stroke={L} strokeWidth={6} opacity={0.5} />
    <Diabo26 x={1180} y={930} s={2.6 * (0.92 + 0.08 * e)} expr="ri" maoE={[-160, -90]} maoD={[118, -262 + 8 * s_(a * 9)]} coroa={[0, 0, -6 + 4 * s_(a * 4)]} fase={a * 6} garraD />
    <g transform={`translate(${1180 + 118 * 2.6} ${930 + (-262 + 8 * s_(a * 9)) * 2.6})`}><path d="M-64 -110 L64 -110 Q60 -16 12 -4 L12 30 L46 50 L-46 50 L-12 30 L-12 -4 Q-60 -16 -64 -110 Z M-64 -96 q-40 4 -18 48 q10 16 36 14 M64 -96 q40 4 18 48 q-10 16 -36 14" fill="#f2c94c" {...J5} strokeWidth={6} /></g>
    <Ov id="p56o" a={a} k={1} x={380} y={1240} s={2.7} expr="doce" vira={0.6} olho={[20, -6]} incl={-8} maoE={[44, -118]} maoD={[-44, -96]} />
  </g>
  <Confete t={a} n={46} />
</V>; };
// 7 — o rolo desenrola atrás dele
const c7 = (a: number) => {
  const k = suave(a, C.rolo + 0.15, M.plano + 0.2), v = a > M.cruzd;
  return <V>
    <Sala parede="#f8d9c4" faixa="#f1c3a8" chao={930} />
    <g filter="url(#t2)">
      <g transform="translate(1340 100)"><Rolo k={k} id="p5r7" /></g>
      <Diabo26 x={760} y={1060} s={1.9} expr={v ? "sonso" : "ri"} olho={[14, -8]} maoE={v ? [-100, -90] : [-150, -240]} maoD={v ? [110, -130] : [150, -240]} coroa={[0, 0, 6]} fase={a * (v ? 4 : 9)} />
      <Ov id="p57o" a={a} k={1} x={300} y={1220} s={2.3} expr={v ? "surpresa" : "firme"} vira={0.6} olho={[22, -14]} maoE={[-56, -96]} maoD={v ? [150, -190] : [-30, -100]} />
    </g>
    <Confete t={a} n={28} op={1 - k01(a, M.cruzd, M.plano + 0.3)} />
  </V>;
};
// 8 — ele lê com a lupa; o confete para no ar; Paulo escreve
const c8 = (a: number) => {
  const sc = suave(a, C.lupa, M.soub + 0.2), lx = lerp(1050, 1010, sc), ly = lerp(330, 500, sc);
  return <V>
    <Sala parede="#f8d9c4" faixa="#f1c3a8" chao={930} />
    <g filter="url(#t2)">
      <g transform="translate(1010 130)"><Rolo k={1} id="p5r8" /></g>
      <Ps {...PAULO30} id="p5p8" a={a} x={1690} y={1140} s={2.1} expr="fala" boca={abs(s_(a * 9))} vira={-0.6} maoE={[-84, -170]} maoD={[-6, -160]} objE={<g transform="rotate(-8)"><path d="M-44 -54 L44 -58 L48 58 L-40 62 Z" fill="#fbf1d6" {...J5} /><path d="M-26 -30 L28 -32 M-24 -6 L30 -8 M-22 18 L20 16" stroke={L} strokeWidth={4} opacity={0.6} /></g>} />
      <Diabo26 x={580} y={1110} s={2.25} expr="sonso" olho={[16, -8]} maoE={[-90, -80]} maoD={[132, -160]} coroa={[0, 0, 12]} fase={a * 3} garraD />
      <g transform={`translate(${lx} ${ly})`}><Lupa26 s={0.95} rot={76} /></g>
      <Ov id="p58o" a={a} k={1} x={180} y={1230} s={2.0} expr="doce" vira={0.6} olho={[22, -10]} maoE={[-50, -90]} maoD={[60, -90]} />
    </g>
    <Confete t={M.paulo} n={34} />
    <Ref26 x={1680} y={200} txt="1CO 2:8" s={salta(a, M.paulo + 0.15, 0.3)} />
  </V>;
};
// 9 — se soubessem... cai a ficha e a coroa
const c9 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, M.nao + 0.45, M.nao + 1.2)), z = salta(a, M.nao, 0.3);
  return <V>
    <FundoRaios a={a} cx={1400} cy={470} />
    <g filter="url(#t2)">
      <g transform="translate(1430 500)"><ellipse rx={420} ry={440} fill="#fff1a8" filter="url(#bri2)" opacity={0.9} /><path d="M-50 340 L-50 -90 L-220 -90 L-220 -190 L-50 -190 L-50 -330 L50 -330 L50 -190 L220 -190 L220 -90 L50 -90 L50 340 Z" fill="#b9793f" {...J5} strokeWidth={8} /></g>
      <Diabo26 x={840} y={1200} s={3.1} ss={amassa(a, [M.nao], 0.1, 0.3)} expr={a > M.nao ? "susto" : "sonso"} olho={[12, -6]} maoE={[-96, -130 - 60 * z]} maoD={[96, -130 - 60 * z]} fase={a * (a > M.nao ? 16 : 4)} suor={a > M.nao} />
      <g transform={`translate(${840 + 300 * q} ${380 + 640 * q}) rotate(${8 + 220 * q}) scale(2.7)`}><CoroaPapel /></g>
      <Ov id="p59o" a={a} k={1} x={270} y={1240} s={2.4} expr={a > M.nao + 0.3 ? "ri" : "doce"} vira={0.6} olho={[20, -10]} maoE={[-60, -90]} maoD={[96, -184]} />
    </g>
    <Brilhos a={a} pts={[[1720, 220, 30], [1150, 190, 26], [1780, 760, 26]]} />
  </V>;
};
// 10 — o diabinho paga (e a caixinha imprime o recibo)
const c10 = (a: number) => {
  const pg = a > M.pagou, h = 40 + 380 * suave(a, M.pagou, C.rec);
  return <V>
    <Sala parede="#cfe3d6" faixa="#bcd8c8" chao={900} />
    <g filter="url(#t2)">
      <Janela x={1680} y={420} />
      <Diabo26 x={1480} y={960} s={2.1} expr={pg ? "ri" : "sonso"} olho={[-14, 6]} maoE={[-148, -130 + 30 * s_(a * 11)]} maoD={[110, -110]} coroa={[0, 0, 8]} fase={a * 6} />
      <Mesa x0={560} x1={1340} y0={860} alt={110} cor="#7fa3c4" />
      <path d={`M780 ${610 - h} L1000 ${606 - h} L1000 640 L780 640 Z`} fill="#fffdf6" {...J5} />{Array.from({ length: Math.floor(h / 46) }, (_, i) => <path key={i} d={`M806 ${640 - h + i * 46} L${940 + (i % 3) * 14} ${640 - h + i * 46}`} stroke={L} strokeWidth={8} opacity={0.55} strokeLinecap="round" />)}
      <g transform={`translate(890 866) scale(1 ${1 + 0.03 * s_(a * 30)})`}><path d="M-200 0 L-170 -240 L170 -240 L200 0 Z" fill="#e2705a" {...J5} strokeWidth={7} /><rect x={-120} y={-262} width={240} height={34} rx={10} fill="#8a5631" {...J5} />{[0, 1, 2].map((r) => [0, 1, 2, 3].map((i) => <circle key={`${r}${i}`} cx={-90 + i * 60} cy={-160 + r * 46} r={17} fill="#fbeed4" {...J5} />))}</g>
      {[0, 1, 2, 3, 4].map((i) => { const u = k01(a, C.paga + 0.1 + i * 0.22, C.paga + 0.5 + i * 0.22); return u > 0 ? <g key={i} transform={`translate(${lerp(1170, 1090 + (i % 3) * 56, u)} ${lerp(690, 840 - Math.floor(i / 3) * 26, u) - 160 * 4 * u * (1 - u) * 0.5}) scale(1.5)`}><Prata30 gira={u * 7} /></g> : null; })}
      <Ov id="p5ao" a={a} k={1} x={290} y={1230} s={2.4} expr="surpresa" vira={0.6} olho={[22, -10]} maoE={[-56, -96]} maoD={[90, -170]} />
    </g>
  </V>;
};
// 11 — GOLPE: o recibo diz DERROTA
const c11 = (a: number) => {
  const d = k01(a, M.derrota - 0.08, M.derrota + 0.18), e = salta(a, C.rec, 0.4, 1.1), hit = a > M.derrota;
  return <V>
    <FundoRaios a={a} cx={960} cy={560} />
    <g filter="url(#t2)">
      <g transform="translate(1770 940) scale(0.56)"><Tumulo a={a} abre={suave(a, M.derrota, M.derrota + 0.5)} /></g>
      <g transform={`translate(880 ${lerp(-720, 232, e)}) rotate(-1.5)`}><Recibo derrota={d} /></g>
      <Diabo26 x={1455} y={1110} s={1.75} ss={amassa(a, [M.derrota + 0.04], 0.14, 0.35)} expr={hit ? "susto" : "ri"} olho={[-14, 0]} maoE={hit ? [-90, -270] : [-130, -110]} maoD={hit ? [90, -270] : [110, -110]} fase={a * (hit ? 18 : 5)} suor={hit} coroa={hit ? null : [0, 0, 8]} />
      <Ov id="p5bo" a={a} k={1} x={265} y={1220} s={2.2} expr={hit ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} pulo={hit ? 22 * abs(s_(a * 9)) : 0} maoE={hit ? [-80, -200] : [-56, -96]} maoD={hit ? [100, -200] : [80, -130]} />
    </g>
    {hit && <Impacto a={a} de={M.derrota} x={880} y={780} r={520} n={14} />}
  </V>;
};
// 12 — e não foi só na cruz: o túmulo aberto
const c12 = (a: number) => <V>
  <Campo27 id="p5e" />
  <g filter="url(#t2)">
    <path d="M1420 760 Q1620 520 1900 760 Z" fill="#c2b27a" {...J5} /><g transform="translate(1660 640)"><Cruz20 h={210} brilho={0.6} a={a} /></g>
    <g transform="translate(1020 960) scale(1.3)"><Tumulo a={a} abre={suave(a, C.tum - 0.3, C.tum + 0.55)} /></g>
    <Diabo26 x={1740} y={1110} s={1.3} espelha expr="medo" maoE={[-90, -220]} maoD={[90, -220]} fase={a * 14} suor />
    <Ov id="p5co" a={a} k={1} x={330} y={1180} s={2.5} expr="ri" vira={0.5} olho={[18, -8]} pulo={46 * abs(s_(a * 6))} maoE={[-86, -206]} maoD={[96, -210]} />
  </g>
  <Brilhos a={a} pts={[[700, 420, 30], [1360, 330, 34], [860, 260, 24]]} />
</V>;
// 13 — Paulo e o espinho
const BracoEsp: React.FC<{ k: number; a: number }> = ({ k, a }) => k <= 0 ? null : <g transform={`translate(88 -204) rotate(${4 * s_(a * 8)}) scale(${k})`}><Espinho s={0.95} rot={14} /></g>;
const c13 = (a: number) => {
  const k = salta(a, M.espinho - 0.1, 0.3), ai = a > M.espinho - 0.05;
  return <V>
    <Terra29 id="p5f" a={a} />
    <g filter="url(#t2)">
      <Ps {...PAULO30} id="p5p13" a={a} x={1060} y={1300} s={2.9} expr={ai ? "triste" : "calmo"} vira={ai ? 0.6 : 0} olho={ai ? [16, 6] : [0, 0]} incl={ai ? 5 : 0} maoE={[-66, -140]} maoD={[128, -190]} frente={<BracoEsp k={k} a={a} />} />
      <Ov id="p5do" a={a} k={1} x={390} y={1230} s={2.4} expr={ai ? "medo" : "doce"} vira={0.6} olho={[22, -6]} maoE={[-52, -92]} maoD={[90, -150]} />
    </g>
    {ai && <Impacto a={a} de={M.espinho - 0.05} x={1316} y={680} r={130} n={9} />}
  </V>;
};
// 14 — o mensageiro de Satanás
const c14 = (a: number) => {
  const q = suave(a, C.cart, M.satan);
  return <V>
    <Terra29 id="p5g" a={a} />
    <g filter="url(#t2)">
      <Ps {...PAULO30} id="p5p14" a={a} x={730} y={1290} s={2.6} expr="firme" vira={0.6} olho={[18, 0]} maoE={[-66, -140]} maoD={[104, -170]} frente={<g transform="translate(80 -196)"><Espinho s={0.95} rot={12} /></g>} />
      <g transform={`translate(${lerp(500, 0, q)} ${8 * s_(a * 9)})`}>
        <Diabo26 x={1420} y={950} s={2.1} expr={a > M.satan ? "ri" : "sonso"} olho={[-14, 0]} maoE={[-118, -74]} maoD={[108, -84]} fase={a * 8} garraE />
        <g transform="translate(1420 945) scale(2.1)"><Quepe cor="#8a2f4a" /></g>
        <g transform="translate(1290 780) rotate(-5)"><Carta w={520} h={230} /><rect x={-230} y={20} width={460} height={82} fill="#fffaf0" {...J5} /><text y={84} fontFamily={FONTE.titulo} fontSize={66} fill="#8a2f4a" textAnchor="middle">DE: SATANÁS</text></g>
      </g>
      <Ov id="p5eo" a={a} k={1} x={230} y={1230} s={2.1} expr="firme" vira={0.6} olho={[22, -4]} maoE={[-50, -90]} maoD={[94, -160]} />
    </g>
  </V>;
};
// 15 — pediu três vezes
const c15 = (a: number) => {
  const ts = [M.pediu + 0.05, M.tres3, M.vezes + 0.05];
  return <V>
    <Sala parede="#e8d6b8" faixa="#dfc9a4" chao={930} />
    <g filter="url(#t2)">
      <Janela x={360} y={440} />
      <Ps {...PAULO30} id="p5p15" a={a} x={1000} y={1330} s={2.9} expr="olhos-fechados" incl={-6 + 3 * s_(a * 4)} maoE={[-8, -176]} maoD={[10, -178]} frente={<g transform="translate(46 -196)"><Espinho s={0.85} rot={30} /></g>} />
      <Ov id="p5fo" a={a} k={1} x={380} y={1240} s={2.3} expr="reza" vira={0.4} incl={5} maoE={[-6, -120]} maoD={[8, -122]} />
    </g>
    {ts.map((t, i) => { const e = salta(a, t - 0.06, 0.25); return e > 0 ? <g key={i} transform={`translate(${1420 + i * 150} ${430 - i * 100}) scale(${e}) rotate(${(i - 1) * 7})`} filter="url(#tinta)"><circle r={74} fill="#fffaf0" stroke={L} strokeWidth={8} /><text y={42} fontFamily={FONTE.titulo} fontSize={120} fill="#c8392b" textAnchor="middle">{i + 1}</text></g> : null; })}
  </V>;
};
// 16 — Deus não tirou: a luz desce, o espinho fica
const Facho: React.FC<{ a: number; x: number; k: number }> = ({ a, x, k }) => <g opacity={k}><path d={`M${x - 150} -200 L${x + 150} -200 L${x + 430} 1200 L${x - 430} 1200 Z`} fill="#fff3bf" opacity={0.75} /><ellipse cx={x} cy={120} rx={420 + 20 * s_(a * 4)} ry={260} fill="#fff1a8" filter="url(#bri2)" /></g>;
const c16 = (a: number) => <V>
  <Sala parede="#e8d6b8" faixa="#dfc9a4" chao={930} />
  <Facho a={a} x={1180} k={suave(a, C.luz, M.tirou)} />
  <g filter="url(#t2)">
    <Ps {...PAULO30} id="p5p16" a={a} x={1020} y={1330} s={2.9} expr={a > M.tirou ? "espanto" : "olhos-fechados"} vira={0.3} olho={[8, -10]} incl={lerp(-6, 6, suave(a, C.luz, M.tirou))} maoE={[-30, -160]} maoD={[126, -190]} frente={<g transform="translate(84 -204)"><circle cy={-28} r={46 + 3 * s_(a * 7)} fill="none" stroke="#d8392b" strokeWidth={4} strokeDasharray="10 8" /><Espinho s={0.95} rot={14} /></g>} />
    <Ov id="p5go" a={a} k={1} x={360} y={1240} s={2.4} expr="surpresa" vira={0.6} olho={[20, -16]} maoE={[-52, -92]} maoD={[70, -168]} />
  </g>
  <Brilhos a={a} pts={[[1500, 320, 30], [940, 130, 24], [1660, 640, 26]]} />
</V>;
// 17 — a minha graça basta
const c17 = (a: number) => {
  const e = Easing.out(Easing.back(1.1))(k01(a, C.folha - 0.05, C.folha + 0.45));
  return <V>
    <FundoRaios a={a} cx={1260} cy={520} /><ellipse cx={1260} cy={560} rx={820} ry={600} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
    <g transform={`translate(1270 ${lerp(-520, 570, e)})`}><Folha26 titulo="2CO 12:9" linhas={[{ txt: "MINHA GRAÇA", tam: 130, m: suave(a, M.graca, M.graca + 0.5) }, { txt: "*BASTA*", tam: 190, m: suave(a, M.sufic - 0.1, M.sufic + 0.4) }]} h={700} w={980} rot={1} /></g>
    <g filter="url(#t2)">
      <Ps {...PAULO30} id="p5p17" a={a} x={520} y={1250} s={2.4} expr={a > M.sufic ? "sorri" : "espanto"} vira={0.6} olho={[14, -10]} maoE={[-30, -160]} maoD={[62, -170]} frente={<g transform="translate(58 -200)"><Espinho s={0.8} rot={26} /></g>} />
      <Ov id="p5ho" a={a} k={1} x={190} y={1250} s={2.0} expr="doce" vira={0.6} olho={[22, -12]} maoE={[-30, -130]} maoD={[40, -132]} />
    </g>
  </V>;
};
// 18 — Paulo escreve; a ovelha carteira leva
const c18 = (a: number) => {
  const esc = 16 * s_(a * 14), v = k01(a, M.efoi + 0.9, M.efoi + 1.6);
  return <V>
    <Sala parede="#f6dfae" faixa="#eccf90" chao={930} />
    <g filter="url(#t2)">
      <Janela x={1640} y={420} />
      <Ps {...PAULO30} id="p5p18" a={a} x={1110} y={1200} s={2.7} expr="sorri" vira={-0.2} incl={-4} maoE={[-70, -124]} maoD={[30 + esc * 0.4, -124]} />
      <Mesa x0={720} x1={1520} y0={866} alt={100} cor="#7fa3c4" />
      <path d="M940 850 L1180 844 L1196 884 L926 890 Z" fill="#fbf1d6" {...J5} />
      <g transform={`translate(${1192 + esc} 860) rotate(34)`}><path d="M0 0 Q-30 -90 10 -190 Q44 -100 8 -6 Z" fill="#fffaf0" {...J5} /></g>
      <g transform="translate(1360 850)"><path d="M-40 -60 L40 -60 L34 6 L-34 6 Z" fill="#b7694c" {...J5} /></g>
      <Ov id="p5io" a={a} k={1} x={400} y={1210} s={2.5} expr="feliz" vira={0.6} olho={[18, -4]} maoE={[-60, -90]} maoD={[118, -150]} />
      <g transform="translate(400 1210) scale(2.5)"><Quepe /><path d="M-44 -140 L40 -40" stroke="#8a5631" strokeWidth={11} strokeLinecap="round" /><path d="M10 -66 L80 -64 L76 -12 L14 -14 Z" fill="#b9793f" {...J5} strokeWidth={3} /></g>
      <g transform={`translate(${lerp(960, 400 + 134 * 2.5, v)} ${lerp(840, 1210 - 165 * 2.5, v) - 130 * 4 * v * (1 - v)}) rotate(${-20 * (1 - v) - 8})`}><Carta w={180} h={116} /></g>
    </g>
  </V>;
};
// 19 — a pilha de 13 cartas passa da altura dele
const c19 = (a: number) => {
  const ts = Array.from({ length: 13 }, (_, i) => C.pilha + 0.05 + i * ((M.novo - 0.2 - C.pilha) / 13));
  const n = ts.filter((t) => a >= t).length, topo = 980 - n * 52;
  return <V>
    <Sala parede="#f6dfae" faixa="#eccf90" chao={930} />
    <g filter="url(#t2)">
      <Janela x={330} y={430} />
      <Ps {...PAULO30} id="p5p19" a={a} x={760} y={1090} s={1.95} expr={n > 9 ? "espanto" : "sorri"} vira={0.6} olho={[18, -14]} incl={n > 9 ? 8 : 0} maoE={[-66, -130]} maoD={[108, -170]} frente={<g transform="translate(78 -198)"><Espinho s={0.85} rot={20} /></g>} />
      {ts.map((t, i) => { if (a < t) return null; const u = Easing.in(Easing.quad)(k01(a, t, t + 0.2)); return <g key={i} transform={`translate(${1180 + 16 * s_(i * 2.7)} ${lerp(-60, 950 - i * 52, u)}) rotate(${3 * s_(i * 4.1)})`}><Carta w={320} h={60} cor={["#fdf0cf", "#f6e0b4", "#fffaf0"][i % 3]} /></g>; })}
      <g transform={`translate(1180 ${Math.max(topo, 300)})`}><Ov id="p5jo" a={a} k={1} x={0} y={0} s={0.9} expr="ri" maoE={[-84, -190]} maoD={[92, -196]} /><g transform="scale(0.9)"><Quepe /></g></g>
      <Diabo26 x={1760} y={1100} s={1.5} espelha expr="bravo" olho={[14, -10]} maoE={[-100, -60]} maoD={[100, -60]} fase={a * 6} />
    </g>
    <Placa x={1650} y={300} w={440} rot={3} linhas={[[`${n} CARTAS`, 76]]} s={salta(a, C.pilha + 0.1, 0.3)} />
    <Ref26 x={1650} y={480} txt="2CO 12:9" s={salta(a, M.metade, 0.3)} />
  </V>;
};
// 20 — hoje: o Rafa com o coração remendado
const c20 = (a: number) => <V>
  <Sala parede="#cfe0e8" faixa="#bfd4de" chao={900} />
  <g filter="url(#t2)">
    <Janela x={1560} y={420} />
    <g transform="translate(1800 900)"><path d="M-60 -90 L60 -90 L44 0 L-44 0 Z" fill="#c25a41" {...J5} />{[-40, 0, 40].map((x, i) => <path key={x} d={`M0 -90 Q${x * 2} ${-190 + i * 8} ${x * 1.8} -240 Q${x * 0.4} -180 0 -90 Z`} fill="#9dbb7c" {...J5} />)}</g>
    <Rafa id="p5rf" a={a} x={1040} y={1330} s={2.9} expr="triste" vira={-0.3} olho={[-8, 10]} incl={5 + 1.5 * s_(a * 2)} maoE={[-46, -150]} maoD={[46, -150]} />
    <g transform={`translate(1040 ${890 + 5 * s_(a * 3)}) scale(1.25)`}><CorRemendo /></g>
    {[-1, 1].map((l) => <circle key={l} cx={1040 + l * 132} cy={912 + 5 * s_(a * 3)} r={36} fill="#ecbd96" {...J5} />)}
    <Ov id="p5ko" a={a} k={1} x={430} y={1240} s={2.5} expr="doce" vira={0.6} olho={[22, -4]} incl={lerp(0, 8, suave(a, C.rafa, M.virou))} maoE={[-52, -92]} maoD={[126, -142]} />
  </g>
</V>;
// 21 — a mão encaixa o pedaço no vitral
const c21 = (a: number) => {
  const q = suave(a, C.vit + 0.25, M.fizeram), posta = a >= M.fizeram, sai = suave(a, M.fizeram + 0.15, M.fizeram + 0.9);
  const px = lerp(1420, 960, q), py = lerp(250, 500, q);
  return <V>
    <FundoRaios a={a} cx={960} cy={500} />
    <g filter="url(#t2)">
      <g transform="translate(960 500)"><Vitral a={a} id="p5vt" posta={posta} /></g>
      {!posta && <g transform={`translate(${px} ${py}) rotate(${30 * (1 - q)})`}><path d={PECA} fill="#e0483a" {...J5} strokeWidth={9} /></g>}
      <g transform={`translate(${lerp(px + 60, 1330, sai)} ${lerp(py - 46, -200, sai)}) rotate(20)`}><MaoDeus30 a={a} s={0.55} /></g>
      <Rafa id="p5rf2" a={a} x={1650} y={1270} s={2.3} expr={posta ? "sorri" : "espanto"} vira={-0.6} olho={[-18, -10]} maoE={[-40, -170]} maoD={[50, -130]} />
      <Ov id="p5lo" a={a} k={1} x={300} y={1220} s={2.3} expr={posta ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} maoE={[-52, -92]} maoD={[120, -170]} />
      <g transform="translate(576 830) rotate(-6)"><ellipse rx={130} ry={130} fill="#fff1a8" filter="url(#bri2)" opacity={0.9} /><path d="M-30 -44 Q0 -80 30 -44" fill="none" stroke={L} strokeWidth={9} /><path d="M-40 -44 L40 -44 L34 46 L-34 46 Z" fill="#ffe27a" {...J5} /><path d="M-48 -52 L48 -52 L48 -36 L-48 -36 Z M-46 44 L46 44 L46 62 L-46 62 Z" fill="#8a5631" {...J5} /></g>
    </g>
    {posta && <><Impacto a={a} de={M.fizeram} x={1000} y={510} r={300} n={12} /><Brilhos a={a} pts={[[640, 220, 34], [1330, 280, 30], [1360, 760, 34], [620, 640, 26]]} /></>}
  </V>;
};

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.04, 960, 540, 1060, 560), cena: c1 },
  { de: C.coch, cam: push(1.0, 1.06, 960, 540, 1040, 500), cena: c2 },
  { de: C.moe, cam: push(1.0, 1.05, 960, 540, 980, 580), cena: c3 },
  { de: C.cruz, cam: push(1.0, 1.05, 960, 540, 1140, 500), cena: c4 },
  { de: C.festa, cam: push(1.0, 1.05, 960, 540, 1060, 580), cena: c5 },
  { de: C.achou, cam: push(1.0, 1.06, 960, 540, 1100, 520), cena: c6 },
  { de: C.rolo, cam: push(1.0, 1.04, 960, 540, 1040, 520), cena: c7 },
  { de: C.lupa, cam: push(1.0, 1.05, 960, 540, 1000, 520), cena: c8 },
  { de: C.susto, cam: push(1.0, 1.07, 960, 540, 880, 520), cena: c9 },
  { de: C.paga, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c10 },
  { de: C.rec, cam: push(1.0, 1.03, 960, 540, 960, 560), tremor: (a) => tremor(a, [M.derrota + 0.03], 13, 0.34), cena: c11 },
  { de: C.tum, cam: push(1.0, 1.05, 960, 540, 1020, 580), cena: c12 },
  { de: C.esp, cam: push(1.0, 1.06, 960, 540, 1080, 580), cena: c13 },
  { de: C.cart, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c14 },
  { de: C.pede, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: c15 },
  { de: C.luz, cam: push(1.0, 1.05, 960, 540, 1040, 520), cena: c16 },
  { de: C.folha, cam: push(1.0, 1.04, 960, 540, 1040, 560), cena: c17 },
  { de: C.escr, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c18 },
  { de: C.pilha, cam: push(1.0, 1.04, 960, 540, 1060, 540), cena: c19 },
  { de: C.rafa, cam: push(1.0, 1.06, 960, 540, 1020, 600), cena: c20 },
  { de: C.vit, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c21 },
];
export const APOIO_5: Ap[] = [
  { t: M.deus - 0.05, txt: "DEUS *VIRA* O JOGO", ate: C.coch - 0.1 },
  { t: M.sat - 0.05, txt: "SATANÁS ENTROU EM *JUDAS*", ate: C.moe - 0.1 }, { t: M.judas2 - 0.02, txt: "JUDAS VENDEU *JESUS*", ate: C.cruz - 0.05 }, { t: M.e - 0.05, txt: "E VEIO A *CRUZ*", ate: C.festa - 0.1 },
  { t: M.achou - 0.05, txt: "ACHOU QUE TINHA *GANHADO*", ate: C.rolo - 0.1 }, { t: M.cruzd - 0.05, txt: "A CRUZ JÁ ESTAVA *ALI*", ate: C.lupa - 0.1 }, { t: M.soub - 0.05, txt: "SE ELES *SOUBESSEM...*", ate: C.paga - 0.15 },
  { t: M.so - 0.3, txt: "E NÃO FOI *SÓ* NA CRUZ", ate: C.esp - 0.1 }, { t: M.espinho - 0.05, txt: "UM *ESPINHO* NA CARNE", ate: C.cart - 0.1 }, { t: M.pediu - 0.02, txt: "PEDIU *TRÊS VEZES*", ate: C.luz - 0.05 }, { t: M.tirou - 0.3, txt: "DEUS *NÃO* TIROU", ate: C.folha - 0.05 },
  { t: M.escreveu - 0.05, txt: "COM ESPINHO E *TUDO*", ate: M.metade - 0.15 }, { t: M.metade - 0.05, txt: "QUASE *METADE* DO NOVO TESTAMENTO", ate: C.rafa - 0.1 },
  { t: M.virou - 0.2, txt: "SE DEUS VIROU *AQUILO...*", ate: M.sabe - 0.15 }, { t: M.fizeram - 0.05, txt: "O QUE FIZERAM COM *VOCÊ*", ate: INI.i4 - 0.1 },
];
export const SFX_5: Sfx[] = [
  { t: M.deus - 0.1, sfx: "luz", forca: 0.4 }, { t: M.ate, sfx: "whoosh", forca: 0.45 }, { t: M.golpe, sfx: "boing", forca: 0.55 },
  { t: M.sat, sfx: "vento_seco", forca: 0.3 }, ...[0, 1, 2, 3, 4].map((i) => ({ t: C.moe + 0.45 + i * 0.27, sfx: "tilintar", forca: 0.35 })), { t: C.cruz + 0.1, sfx: "coral_brilho", forca: 0.35 },
  { t: C.festa + 0.05, sfx: "sinos_alegria", forca: 0.4 }, { t: C.festa + 0.5, sfx: "risadinha", forca: 0.4 }, { t: C.achou + 0.05, sfx: "pop", forca: 0.4 },
  { t: C.rolo + 0.15, sfx: "papel_arranca", forca: 0.35 }, { t: M.paulo, sfx: "pagina", forca: 0.4 }, { t: M.nao, sfx: "boing", forca: 0.45 },
  { t: M.pagou, sfx: "tilintar", forca: 0.45 }, { t: C.rec + 0.05, sfx: "papel_arranca", forca: 0.4 }, { t: M.derrota, sfx: "carimbo", forca: 0.6 }, { t: M.derrota + 0.1, sfx: "impacto_luz", forca: 0.45 },
  { t: C.tum + 0.1, sfx: "luz", forca: 0.45 }, { t: M.espinho - 0.05, sfx: "pop", forca: 0.45 }, { t: C.cart + 0.1, sfx: "porta", forca: 0.3 },
  ...[M.pediu + 0.05, M.tres3, M.vezes + 0.05].map((t) => ({ t, sfx: "pop", forca: 0.4 })), { t: C.luz + 0.1, sfx: "luz_passa", forca: 0.4 }, { t: C.folha + 0.05, sfx: "livro_abre", forca: 0.4 }, { t: M.graca, sfx: "marca_texto", forca: 0.4 },
  { t: C.escr + 0.1, sfx: "caneta", forca: 0.4 }, ...[0, 3, 6, 9, 12].map((i) => ({ t: C.pilha + 0.2 + i * ((M.novo - 0.2 - C.pilha) / 13), sfx: "pagina", forca: 0.3 })), { t: C.rafa + 0.15, sfx: "coracao", forca: 0.35 }, { t: M.fizeram, sfx: "coral_brilho", forca: 0.55 },
];
