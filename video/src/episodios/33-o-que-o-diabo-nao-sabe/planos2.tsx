// Ep. 33 — PARTE 2: item 1, SEU PENSAMENTO (I1–I1f). O Diabinho com um copo na testa do Rafa · Salomão · o sonho do rei · Daniel · a oração calada da Bia.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Babilonia33, Balao, Bia, Cadeado33, Campo27, Coracao32, DANIEL33, Diabo26, Ficha33, FundoRaios, IDOSA32, Lupa26, MAGOS33, Pensa33, Placa, Rafa, Ref26, REI33, SALOMAO33, Sala33 } from "./kit33";
import { Ajoelhado, Banco2, Copo2, Estatua2, Grilo2, Onibus2, Plaquinha2, Suor2, Templo2, TronoRei2 } from "./elenco2";

const s_ = Math.sin, abs = Math.abs, L = MASC.linha;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  sabe: w("I1", "sabe"), pens: w("I1", "pensando"),
  salo: w("I1b", "Salomão"), orou: w("I1b", "orou"), deus: w("I1b", "Deus"), cora: w("I1b", "coração"), cada: w("I1b", "cada"), pess: w("I1b", "pessoa"), so: w("I1b", "Só", 2), diabo: w("I1b", "diabo"), nao: w("I1b", "não"),
  quer: w("I1c", "Quer"), rei: w("I1c", "rei"), sonho: w("I1c", "sonho"), e: w("I1c", "e"), magos: w("I1c", "magos"), soq: w("I1c", "Só"), fez: w("I1c", "fez"), exig: w("I1c", "exigência"),
  eu: w("I1c2", "Eu"), nvou: w("I1c2", "não"), voces: w("I1c2", "Vocês"), falar: w("I1c2", "falar"), sonhei: w("I1c2", "sonhei"),
  sil: w("I1d", "Silêncio"), mago: w("I1d", "Mago"), adiv: w("I1d", "adivinho"), enca: w("I1d", "encantador"), ning: w("I1d", "Ninguém"), dan2: w("I1d", "Daniel"), eles: w("I1d", "eles"), falaram: w("I1d", "falaram"), isso: w("I1d", "isso"), ning2: w("I1d", "ninguém", 2),
  ai: w("I1e", "Aí"), dorou: w("I1e", "orou"), eDeus: w("I1e", "E"), contou: w("I1e", "contou"), dsonho: w("I1e", "sonho"),
  ver: w("I1f", "ver"), faz: w("I1f", "faz"), chutar: w("I1f", "chutar"), resto: w("I1f", "resto"), mas: w("I1f", "Mas"), orac: w("I1f", "oração"), calado: w("I1f", "calado"), sona: w("I1f", "só"), mente: w("I1f", "mente"), sodeus: w("I1f", "Só", 2), ouviu: w("I1f", "ouviu"),
};
const C = {
  p1: INI.i1, p2: D(M.salo - 0.07), p3: D(M.deus - 0.08), p4: D(M.cora - 0.2), p5: D(M.diabo - 0.22), p6: D(M.quer - 0.06), p7: D(M.e - 0.06), p8: D(M.soq - 0.06),
  p9: D(M.eu - 0.06), p10: D(M.voces - 0.07), p11: D(M.sil - 0.06), p12: D(M.mago - 0.06), p13: D(M.adiv - 0.06), p14: D(M.enca - 0.06), p15: D(M.ning - 0.06), p16: D(M.eles - 0.06),
  p17: D(M.ai - 0.07), p18: D(M.eDeus - 0.06), p19: D(T.I1f - 0.06), p20: D(M.chutar - 0.2), p21: D(M.mas - 0.06), p22: D(M.sona - 0.06), p23: D(M.sodeus - 0.06),
};
const Luz: React.FC<{ x: number; y?: number; w?: number; o?: number }> = ({ x, y = 900, w: lw = 300, o = 1 }) => <g opacity={o}><path d={`M${x - lw * 0.35} -220 L${x + lw * 0.35} -220 L${x + lw} ${y} L${x - lw} ${y} Z`} fill="#fff6cf" opacity={0.6} /><ellipse cx={x} cy={y * 0.6} rx={lw * 1.1} ry={lw * 1.25} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" /></g>;

// ---------------------------------------------------------------- P1 — o copo na testa: o que você tá pensando?
const c1 = (a: number) => { const ent = Easing.out(Easing.back(1.3))(k01(a, M.sabe - 0.55, M.sabe + 0.05)), dx = -150 * (1 - ent), tr = suave(a, M.pens - 0.35, M.pens + 0.05), br = a > M.pens; return <V>
  <Sala33 janela={null} cor={["#fbe6b8", "#f3d596"]} />
  <g filter="url(#t2)">
    <g transform={`translate(1650 ${300 + 6 * s_(a * 2.4)})`}><Pensa33 id="p2n1" s={0.68} ponta={[-420, 40]} tranca={tr}><g transform="translate(0 6)"><text y={66} fontFamily={FONTE.titulo} fontSize={230} fill="#5f8fb0" textAnchor="middle">{".".repeat(1 + (Math.floor(a * 4) % 3))}</text></g></Pensa33></g>
    <Rafa id="p2r1" a={a} k={2} x={1180} y={1500} s={3.3} expr={br ? "sorri" : a > M.sabe ? "espanto" : "calmo"} vira={-0.15} olho={[-18, 0]} incl={3 * ent + 1.5 * s_(a * 3)} />
    <g transform="translate(650 858)"><path d="M-130 0 L-160 330 M130 0 L160 330 M-146 180 L146 180" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d="M-130 0 L-160 330 M130 0 L160 330 M-146 180 L146 180" stroke="#a86b3c" strokeWidth={22} strokeLinecap="round" /><rect x={-180} y={-18} width={360} height={46} rx={16} fill="#c98a5a" {...J} strokeWidth={7} /></g>
    <Diabo26 x={650 + dx} y={862} s={1.9} rot={4 * ent} expr={br ? "bravo" : "esforco"} olho={[10, 0]} maoE={[-150, -90]} maoD={[92, -206]} fase={a * 6} garraD suor={br} />
    <g transform={`translate(${1006 + dx} 470) scale(-1 1)`}><Copo2 len={176} /></g>
    <Ov id="p2o1" a={a} k={1} x={285} y={1210} s={2.3} expr={br ? "ri" : "surpresa"} vira={0.6} olho={[20, -10]} pulo={br ? 16 * abs(s_(a * 9)) : 0} maoE={[-60, -90]} maoD={br ? [70, -176] : [104, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P2 — Salomão se ajoelha no templo
const c2 = (a: number) => { const d = suave(a, M.orou - 0.25, M.orou + 0.2); return <V>
  <Templo2 a={a} />
  <g filter="url(#t2)">
    {d < 0.5 ? <Ps id="p2s1" a={a} k={2} x={lerp(1240, 1040, suave(a, C.p2, M.orou))} y={1040 - 12 * abs(s_(a * 9))} s={2.5} {...SALOMAO33} expr="calmo" vira={-0.3} />
      : <Ajoelhado id="p2sj" x={1040} y={1040} s={2.5} cor="#7d5ba6"><Ps id="p2s2" a={a} k={2} x={0} y={0} {...SALOMAO33} expr="olhos-fechados" vira={-0.2} maoE={[-96, -210]} maoD={[96, -210]} /></Ajoelhado>}
    <Ov id="p2o2" a={a} k={1} x={440} y={1140} s={2.2} expr={d > 0.5 ? "reza" : "doce"} vira={0.6} olho={[20, -8]} maoE={d > 0.5 ? [-10, -104] : [-64, -70]} maoD={d > 0.5 ? [10, -104] : [100, -150]} />
  </g>
  <Ref26 x={1500} y={240} txt="1 REIS 8:39" s={1.25 * salta(a, M.salo + 0.35, 0.3)} rot={-3} />
</V>; };
// ---------------------------------------------------------------- P3 — Deus, só o senhor…
const c3 = (a: number) => { const u = suave(a, M.deus - 0.1, M.deus + 0.5); return <V>
  <Templo2 a={a} />
  <Luz x={1000} y={940} w={360} o={u} />
  <g filter="url(#t2)">
    <Ajoelhado id="p2sk" x={1000} y={1440} s={3.7} cor="#7d5ba6"><Ps id="p2s3" a={a} k={2} x={0} y={0} {...SALOMAO33} expr="fala" boca={boca(a, "I1b")} vira={0} incl={-7 + 2 * s_(a * 1.8)} maoE={[-100, -214 - 16 * u]} maoD={[100, -214 - 16 * u]} /></Ajoelhado>
    <Ov id="p2o3" a={a} k={1} x={340} y={1230} s={2.1} expr="reza" vira={0.6} olho={[18, -16]} incl={-6 + 2 * s_(a * 2)} maoE={[-10, -104]} maoD={[10, -104]} />
  </g>
  <Brilhos a={a} pts={u > 0.5 ? [[1380, 260, 40], [620, 420, 30], [1520, 640, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- P4 — o coração de cada pessoa. Só ele.
const GENTE = [620, 1110, 1600];
const c4 = (a: number) => { const t = [M.cora - 0.02, M.cada, M.pess], so = suave(a, M.so - 0.1, M.so + 0.25); return <V>
  <FundoRaios a={a} cx={1110} cy={-60} />
  {GENTE.map((x, i) => <Luz key={x} x={x} y={1000} w={190} o={Math.min(1, salta(a, t[i] - 0.1, 0.25, 0) + 0.25 * so)} />)}
  <g filter="url(#t2)">
    <Bia id="p2b4" a={a} k={2} x={GENTE[0]} y={1330} s={2.7} expr={a > t[0] ? "sorri" : "calmo"} vira={0.1} />
    <Rafa id="p2r4" a={a} k={3} x={GENTE[1]} y={1330} s={2.7} expr={a > t[1] ? "sorri" : "calmo"} />
    <Ps id="p2i4" a={a} k={4} x={GENTE[2]} y={1330} s={2.7} {...IDOSA32} expr={a > t[2] ? "sorri" : "calmo"} vira={-0.1} />
    {GENTE.map((x, i) => <g key={x} transform={`translate(${x} 872)`}><circle r={130 * salta(a, t[i], 0.3)} fill="#ffe08a" opacity={0.85} filter="url(#bri2)" /><g transform={`scale(${salta(a, t[i], 0.3, 2)})`}><Coracao32 s={0.78} bate={0.5 + 0.5 * s_(a * 9 + i)} /></g></g>)}
    <Ov id="p2o4" a={a} k={1} x={265} y={1220} s={2} expr={a > M.so ? "ri" : "doce"} vira={0.6} olho={[18, -14]} pulo={a > M.so ? 14 * abs(s_(a * 9)) : 0} maoE={[-30, -108]} maoD={a > M.so ? [66, -228] : [30, -108]} />
  </g>
  <Placa x={1360} y={200} w={520} rot={-3} linhas={[["SÓ *ELE*", 150]]} s={salta(a, M.so - 0.06, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P5 — o diabo? só vê um cadeado
const c5 = (a: number) => { const e = Easing.out(Easing.back(1.2))(k01(a, C.p5, C.p5 + 0.4)), n = a > M.nao - 0.05, lx = lerp(800, 1230, e); return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <g filter="url(#t2)">
    <Rafa id="p2r5" a={a} k={2} x={1230} y={1540} s={3.5} expr="sorri" vira={-0.15} />
    <Diabo26 x={730} y={1130} s={2.15} expr={n ? "tonto" : "sonso"} olho={[12, 4]} maoE={n ? [-70, -280] : [-140, -90]} maoD={[(lx - 190 - 730) / 2.15, (880 + 150 - 1130) / 2.15]} fase={a * 7} garraD suor={n} />
    <g transform={`translate(${lx} 870)`}><g transform="scale(-1 1)"><Lupa26 s={1.45} /></g><circle r={180} fill="#eaf6fa" /><g transform={`scale(${1 + 0.16 * salta(a, M.nao - 0.04, 0.2, 2) * Math.exp(-3 * Math.max(0, a - M.nao))})`}><Cadeado33 s={1.55} rot={n ? 6 * s_(a * 22) * Math.exp(-3 * (a - M.nao)) : 0} /></g><circle r={197} fill="none" stroke={L} strokeWidth={44} /><circle r={197} fill="none" stroke="#f2c94c" strokeWidth={28} /><path d="M-140 -80 Q-110 -140 -40 -156" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" /></g>
    <Ov id="p2o5" a={a} k={1} x={270} y={1220} s={2.2} expr={n ? "ri" : "firme"} vira={0.6} olho={[20, -6]} pulo={n ? 18 * abs(s_(a * 9)) : 0} maoE={[-60, -90]} maoD={[80, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P6 — um rei da Babilônia teve um sonho
const c6 = (a: number) => { const ac = M.e - 0.34, ak = a > ac, pl = ak ? Math.sin(Math.PI * k01(a, ac, ac + 0.35)) : 0, nv = salta(a, M.sonho - 0.12, 0.35); return <V>
  <Babilonia33 id="p2bab6" a={a} janela={960} />
  <g filter="url(#t2)">
    <g transform="translate(1340 1120)"><TronoRei2 parte="fundo" /></g>
    <Ps id="p2k6" a={a} k={2} x={1340} y={1120 - 90 * pl} s={2.55} {...REI33} expr={ak ? "espanto" : "olhos-fechados"} incl={ak ? 0 : 11 + 3 * s_(a * 3)} maoE={ak ? [-118, -290] : [-60, -120]} maoD={ak ? [118, -290] : [60, -120]} />
    <g transform="translate(1340 1120)"><TronoRei2 parte="frente" /></g>
    {!ak && [0, 1, 2].map((i) => { const p = (a * 0.8 + i / 3) % 1; return <text key={i} x={1580 + p * 130} y={360 - p * 210} fontFamily={FONTE.titulo} fontSize={70 + p * 70} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" opacity={1 - p * 0.5}>Z</text>; })}
    {nv > 0 && <g transform={`translate(760 ${440 + 8 * s_(a * 2.6)})`}><g transform={`scale(${nv})`}><Pensa33 id="p2n6" s={0.82} ponta={[500, -40]}><text y={62} fontFamily={FONTE.titulo} fontSize={200} fill="#d8392b" textAnchor="middle">{ak ? "???" : "?"}</text></Pensa33></g></g>}
    <Ov id="p2o6" a={a} k={1} x={290} y={1190} s={2.25} expr={ak ? "surpresa" : "fala"} boca={boca(a, "I1c")} vira={ak ? 0.7 : 0} olho={ak ? [22, -12] : [0, 0]} pulo={24 * pl} maoE={ak ? [-96, -170] : [-60, -80]} maoD={ak ? [96, -176] : [86, -184]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — chamou todos os magos (fila cheia de pose)
const Rolo: React.FC = () => <g transform="rotate(-12)"><rect x={-18} y={-74} width={36} height={104} rx={8} fill="#fbeed4" {...J} /><path d="M-24 -74 L24 -74 M-24 30 L24 30" stroke="#a86b3c" strokeWidth={14} strokeLinecap="round" /><path d="M-18 -30 L18 -30" stroke="#c8392b" strokeWidth={9} /></g>;
const Bola: React.FC = () => <g transform="translate(8 -34)"><circle r={36} fill="#bfe0ec" {...J} /><path d="M-22 -10 q6 -16 22 -18" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M-26 30 L26 30 L34 48 L-34 48 Z" fill="#f2c94c" {...J} /></g>;
const Vara: React.FC<{ a: number }> = ({ a }) => <g transform={`rotate(${14 + 8 * s_(a * 5)})`}><path d="M0 24 L0 -96" stroke={L} strokeWidth={15} strokeLinecap="round" /><path d="M0 24 L0 -96" stroke="#7a4a2b" strokeWidth={7} strokeLinecap="round" /><path transform="translate(0 -108)" d="M0 -30 L9 -9 L30 -7 L13 8 L19 30 L0 17 L-19 30 L-13 8 L-30 -7 L-9 -9 Z" fill="#ffe08a" {...J} /></g>;
const PROP = (i: number, a: number) => (i === 0 ? <Rolo /> : i === 1 ? <Bola /> : <Vara a={a} />);
const c7 = (a: number) => <V>
  <Babilonia33 id="p2bab7" a={a} janela={520} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => { const q = k01(a, C.p7 + i * 0.3, C.p7 + 0.85 + i * 0.3), e = Easing.out(Easing.quad)(q), anda = q < 1; return <Ps key={i} id={`p2m7${i}`} a={a} k={2 + i} x={lerp(2350 + i * 260, 720 + i * 450, e)} y={1270 - (anda ? 40 * abs(s_(a * 11 + i)) : 0)} s={2.65} {...MAGOS33[i]} expr={anda ? "calmo" : "olhos-fechados"} vira={-0.55} incl={anda ? 4 * s_(a * 11 + i) : -9} maoE={[-74, -180]} maoD={[58, -150]} objD={PROP(i, a)} />; })}
    <Ov id="p2o7" a={a} k={1} x={260} y={1200} s={2.2} expr={a > M.magos ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} incl={a > M.magos ? 9 : 0} maoE={[-70, -96]} maoD={[118, -140 + 8 * s_(a * 9)]} />
  </g>
</V>;
// ---------------------------------------------------------------- P8 — só que ele fez uma exigência
const c8 = (a: number) => { const d = salta(a, M.fez - 0.15, 0.3, 1.6), ex = salta(a, M.exig - 0.05, 0.3, 2); return <V>
  <Babilonia33 id="p2bab8" a={a} janela={1640} />
  <g filter="url(#t2)">
    <Ps id="p2k8" a={a} k={2} x={1020} y={1620} s={3.8} {...REI33} expr="firme" vira={-0.1} incl={-3 * d} maoE={[-56, -140]} maoD={[lerp(66, 100, d), lerp(-130, -276, d)]} dedoD />
    <g transform={`translate(1650 360) rotate(8) scale(${ex})`}><circle r={130} fill="#fffaf0" {...J} strokeWidth={9} /><text y={82} fontFamily={FONTE.titulo} fontSize={235} fill="#d8392b" textAnchor="middle">!</text></g>
    <Ov id="p2o8" a={a} k={1} x={330} y={1240} s={2.25} expr={a > M.exig ? "surpresa" : "doce"} vira={0.6} olho={[20, -16]} incl={lerp(0, -9, suave(a, M.exig, M.exig + 0.3))} maoE={[-60, -90]} maoD={[60, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P9 — eu não vou contar o sonho
const c9 = (a: number) => { const tr = suave(a, M.nvou - 0.05, M.nvou + 0.35), nega = a > M.nvou && a < M.nvou + 0.9 ? s_((a - M.nvou) * 13) : 0; return <V>
  <Babilonia33 id="p2bab9" a={a} janela={1500} />
  <g filter="url(#t2)">
    <g transform={`translate(1530 ${380 + 7 * s_(a * 2.4)})`}><Pensa33 id="p2n9" s={0.98} ponta={[-430, 40]} tranca={tr}><g transform="translate(0 6) scale(0.66)"><Estatua2 k={4} /></g></Pensa33></g>
    <Ps id="p2k9" a={a} k={2} x={880} y={1560} s={3.55} {...REI33} expr="fala" boca={boca(a, "I1c2")} vira={0.45 * nega} incl={3 * nega} maoE={[34, -168]} maoD={[-34, -150]} />
    <Ov id="p2o9" a={a} k={1} x={270} y={1220} s={2.15} expr="surpresa" vira={0.6} olho={[20, -14]} maoE={[-48, -150]} maoD={[48, -150]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — vocês é que vão me falar o que eu sonhei
const c10 = (a: number) => { const ap = salta(a, M.falar - 0.1, 0.3); return <V>
  <Babilonia33 id="p2bab10" a={a} janela={360} />
  <g filter="url(#t2)">
    <Ps id="p2k10" a={a} k={2} x={680} y={1430} s={3.15} {...REI33} expr="fala" boca={boca(a, "I1c2")} vira={0.55} incl={3 * s_(a * 4)} maoE={[-60, -150]} maoD={[lerp(70, 124, ap), lerp(-140, -214, ap)]} dedoD />
    <Ps id="p2m101" a={a} k={3} x={1340} y={1530} s={2.35} {...MAGOS33[1]} expr="espanto" vira={-0.7} incl={-4} />
    <Ps id="p2m102" a={a} k={4} x={1730} y={1560} s={2.35} {...MAGOS33[2]} expr="espanto" vira={-0.7} incl={5} />
    <Ov id="p2o10" a={a} k={1} x={260} y={1210} s={1.95} expr="surpresa" vira={0.6} olho={[20, -10]} maoE={[-60, -90]} maoD={[96, -156]} />
  </g>
  <Balao x={1440} y={300} w={780} h={350} tam={118} txt={["O QUE EU", "*SONHEI?*"]} ponta={[870, 620]} s={salta(a, M.falar - 0.05, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P11 — silêncio
const c11 = (a: number) => { const olha = a > M.sil + 0.45; return <V>
  <Babilonia33 id="p2bab11" janela={960} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <Ps key={i} id={`p2m11${i}`} a={0.5} k={2 + i} x={750 + i * 470} y={1300} s={2.75} {...MAGOS33[i]} expr="espanto" vira={olha ? [0.8, -0.8, -0.8][i] : 0} incl={0} maoE={[-52, -124]} maoD={[52, -124]} />)}
    {[0, 1, 2].map((i) => <Suor2 key={i} a={a} x={910 + i * 470} y={430} s={1.2} f={i * 0.3} />)}
    <g transform="translate(440 945) scale(1.4)"><Grilo2 a={a} /></g>
    <Ov id="p2o11" a={a} k={1} x={220} y={1190} s={2} expr="surpresa" vira={olha ? 0.7 : 0} olho={olha ? [22, -4] : [0, 0]} maoE={[-60, -80]} maoD={[60, -80]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12–P14 — mago · adivinho · encantador (um close em cada)
const closeMago = (i: number, t0: number, nome: string, tam: number, cor: string, raio: string) => (a: number) => { const b = suave(a, t0 + 0.18, t0 + 0.5); return <V>
  <FundoRaios a={a} cx={1060} cy={560} cor={cor} cor2={raio} />
  <g filter="url(#t2)">
    <Ps id={`p2c${i}`} a={a} k={2 + i} x={1060 + 70 * b} y={1800 - 40 * b} s={lerp(4.4, 3.9, b)} {...MAGOS33[i]} expr={b > 0.5 ? "triste" : "espanto"} vira={[-0.3, 0.5, -0.5][i]} incl={[-6, 7, -7][i] * b} maoE={[-70, -170]} maoD={[62, -190]} objD={PROP(i, a)} />
    <Suor2 a={a} x={1330 + 40 * b} y={500} s={1.7} f={i * 0.2} />
    <Ov id={`p2o1${2 + i}`} a={a} k={1} x={310} y={1230} s={2.3} expr={b > 0.5 ? "firme" : "surpresa"} vira={0.6} olho={[20, -12]} incl={4 * s_(a * 3)} maoE={[-60, -90]} maoD={[92, -150]} objD={<g transform={`translate(0 0) rotate(8) scale(${0.55 * salta(a, t0 + 0.22, 0.25, 2)})`}><Plaquinha2 txt="X" w={190} tam={170} /></g>} />
  </g>
  <Placa x={1500} y={170} w={nome.length * tam * 0.5 + 150} rot={-3} linhas={[[nome, tam]]} s={salta(a, t0 - 0.04, 0.22)} />
</V>; };
const c12 = closeMago(0, M.mago, "MAGO?", 130, "#cfe3d8", "#bcd8ca");
const c13 = closeMago(1, M.adiv, "ADIVINHO?", 120, "#f6d9bd", "#f0c7a4");
const c14 = closeMago(2, M.enca, "ENCANTADOR?", 108, "#ddd0ea", "#cebce0");
// ---------------------------------------------------------------- P15 — ninguém sabia · Daniel 2
const c15 = (a: number) => <V>
  <Babilonia33 id="p2bab15" a={a} janela={1300} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <Ps key={i} id={`p2m15${i}`} a={a} k={2 + i} x={1010 + i * 370} y={1310 + 24 * suave(a, C.p15, C.p15 + 0.5)} s={2.55} {...MAGOS33[i]} expr="triste" vira={-0.5} incl={[8, -7, 9][i] + 2 * s_(a * 2 + i)} maoE={[-22, -130]} maoD={[22, -130]} />)}
    <Ov id="p2o15" a={a} k={1} x={310} y={1230} s={2.35} expr="firme" vira={0} pulo={10 * abs(s_(a * 5))} maoE={[-30, -120]} maoD={[122, -96]} objD={<g transform="translate(26 8) scale(0.6)"><Plaquinha2 txt="0 X 3" w={340} tam={140} /></g>} />
  </g>
  <Ref26 x={1480} y={220} txt="DANIEL 2" s={1.4 * salta(a, M.dan2 - 0.04, 0.3)} rot={-3} />
</V>;
// ---------------------------------------------------------------- P16 — eles mesmos falaram: isso ninguém consegue
const c16 = (a: number) => { const h = salta(a, M.ning2 - 0.1, 0.28, 1.8); return <V>
  <Babilonia33 id="p2bab16" a={a} janela={960} />
  <g filter="url(#t2)">
    {[0, 1, 2].map((i) => <Ps key={i} id={`p2m16${i}`} a={a} k={2 + i} x={680 + i * 500} y={1290 - 36 * h} s={2.75} {...MAGOS33[i]} expr={a > M.falaram - 0.3 && a < M.isso + 1 ? "fala" : "triste"} boca={boca(a, "I1d")} vira={[0.25, 0, -0.25][i]} incl={[-7, 6, -6][i] * h} maoE={[lerp(-60, -116, h), lerp(-130, -226, h)]} maoD={[lerp(60, 116, h), lerp(-130, -226, h)]} />)}
    <Ov id="p2o16" a={a} k={1} x={260} y={1210} s={2} expr={h > 0.5 ? "ri" : "doce"} vira={0.6} olho={[20, -10]} maoE={[lerp(-60, -100, h), lerp(-80, -170, h)]} maoD={[lerp(60, 100, h), lerp(-80, -170, h)]} />
  </g>
  <Placa x={1300} y={190} w={1000} rot={-2} linhas={[["NINGUÉM *CONSEGUE*", 100]]} s={salta(a, M.ning2 - 0.08, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P17 — aí Daniel orou
const Janelao: React.FC<{ a: number }> = ({ a }) => <g><rect x={-200} y={-200} width={2320} height={1500} fill="#f6dfae" />{Array.from({ length: 11 }, (_, r) => <path key={r} d={`M-200 ${r * 90} L2120 ${r * 90}`} stroke="#ecd096" strokeWidth={6} />)}
  <g transform="translate(1330 0)" filter="url(#t2)"><path d="M-340 760 L-340 420 Q-340 90 0 90 Q340 90 340 420 L340 760 Z" fill="#bfe0ec" {...J} strokeWidth={10} /><circle cx={120} cy={300} r={96} fill="#ffe08a" {...J} />{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36 + a * 8} 120 300)`} d="M120 184 L120 144" stroke="#e8ad35" strokeWidth={11} strokeLinecap="round" />)}<path d="M-336 620 Q-160 540 20 610 T336 590 L336 756 L-336 756 Z" fill="#b9d59a" {...J} /><path d="M-390 760 L390 760 L380 806 L-380 806 Z" fill="#fffaf0" {...J} strokeWidth={7} /></g>
  <rect x={-200} y={900} width={2320} height={400} fill="#d9a566" /><path d="M-200 900 L2120 900" stroke={L} strokeWidth={6} /></g>;
const c17 = (a: number) => { const d = suave(a, M.dorou - 0.1, M.dorou + 0.3); return <V>
  <Janelao a={a} />
  <path d="M1220 150 L1560 420 L1000 1100 L480 900 Z" fill="#fff6cf" opacity={0.35 + 0.3 * d} />
  <g filter="url(#t2)">
    <Ajoelhado id="p2dj" x={1000} y={1230} s={3.1} cor="#a9cfe0"><Ps id="p2d17" a={a} k={2} x={0} y={0} {...DANIEL33} expr="olhos-fechados" vira={0.4} incl={-4 - 4 * d} maoE={[-17, -186 - 12 * d]} maoD={[17, -186 - 12 * d]} /></Ajoelhado>
    <Ov id="p2o17" a={a} k={1} x={420} y={1200} s={2.2} expr="reza" vira={0.6} olho={[18, -10]} incl={-4 + 2 * s_(a * 2)} maoE={[-10, -104]} maoD={[10, -104]} />
  </g>
  <Brilhos a={a} pts={[[800, 330, 30], [1760, 200, 34], [1240, 620, 24]]} />
</V>; };
// ---------------------------------------------------------------- P18 — Deus contou o sonho inteiro
const c18 = (a: number) => { const ab = 1 - suave(a, M.contou - 0.22, M.contou + 0.14), k = 4 * k01(a, M.contou - 0.05, M.dsonho + 0.2); return <V>
  <FundoRaios a={a} cx={1300} cy={500} />
  <g filter="url(#t2)">
    <g transform={`translate(1300 ${505 + 6 * s_(a * 2.2)})`}><Pensa33 id="p2n18" s={1.9} ponta={[-360, 70]} tranca={ab}><ellipse rx={260} ry={220} fill="#fff1b8" /><g transform="translate(0 6) scale(0.87)"><Estatua2 k={k} /></g></Pensa33></g>
    <Ajoelhado id="p2dk" x={520} y={1180} s={2.7} cor="#a9cfe0"><Ps id="p2d18" a={a} k={2} x={0} y={0} {...DANIEL33} expr={a > M.contou + 0.1 ? "espanto" : "olhos-fechados"} vira={0.7} incl={-6} maoE={[-12, -190]} maoD={[12, -190]} /></Ajoelhado>
    <Ov id="p2o18" a={a} k={1} x={190} y={1210} s={1.8} expr={a > M.contou + 0.1 ? "surpresa" : "reza"} vira={0.6} olho={[22, -14]} maoE={[-10, -104]} maoD={a > M.dsonho ? [86, -186] : [10, -104]} />
  </g>
  <Placa x={1660} y={790} w={500} rot={-4} linhas={[["O SONHO", 90], ["*INTEIRO*", 118]]} s={salta(a, M.dsonho - 0.06, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P19 — o diabo pode ver o que você faz
const Binoculo: React.FC = () => <g>{[-52, 52].map((x) => <g key={x} transform={`translate(${x} 0)`}><circle r={52} fill="#4e575f" {...J} strokeWidth={8} /><circle r={32} fill="#a9d6ea" {...J} /><path d="M-18 -8 q6 -14 20 -16" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}<rect x={-14} y={-14} width={28} height={28} fill="#4e575f" {...J} /></g>;
const c19 = (a: number) => { const sobe = Easing.out(Easing.back(1.2))(k01(a, C.p19, C.p19 + 0.5)), rega = a > M.faz - 0.35; return <V>
  <Campo27 id="p2c19" />
  <g filter="url(#t2)">
    <Diabo26 x={720} y={lerp(1240, 990, sobe)} s={2.3} expr="sonso" maoE={[-44, -178]} maoD={[44, -178]} fase={a * 6} garraE garraD />
    <g transform={`translate(720 ${lerp(1240, 990, sobe) - 437}) scale(1.05)`}><Binoculo /></g>
    <g transform="translate(720 960)">{[[-240, 40, 130], [-90, -20, 160], [90, -10, 150], [240, 50, 120], [0, 80, 190]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 4 * s_(a * 3 + i)} r={r} fill={i % 2 ? "#8fb36b" : "#9dc077"} {...J} strokeWidth={7} />)}</g>
    <g transform="translate(1780 1110)"><path d="M-80 0 L80 0 L60 130 L-60 130 Z" fill="#c8674c" {...J} strokeWidth={7} /><path d="M0 0 Q-6 -90 0 -150" stroke="#5f8347" strokeWidth={14} fill="none" /><path d="M-2 -70 q-70 -10 -80 -60 q60 -10 80 60 M2 -100 q70 -10 80 -60 q-60 -10 -80 60" fill="#8fb36b" {...J} /><g transform={`translate(0 -160) scale(${1 + 0.2 * suave(a, M.faz, M.faz + 0.5)})`}>{[0, 72, 144, 216, 288].map((g) => <circle key={g} cx={30 * Math.cos((g * Math.PI) / 180)} cy={30 * Math.sin((g * Math.PI) / 180)} r={24} fill="#f2b7a6" {...J} />)}<circle r={18} fill="#ffe08a" {...J} /></g></g>
    <Rafa id="p2r19" a={a} k={3} x={1220} y={1300} s={2.6} expr="sorri" vira={0.5} incl={4} maoD={[88, -176 + (rega ? 6 * s_(a * 8) : 0)]} objD={<g transform={`rotate(${rega ? 24 : 0})`}><path d="M-10 -10 L96 -10 L86 80 L0 80 Z M96 10 L164 -26 L176 -6 L92 50 M6 -10 Q40 -74 84 -10" fill="#7fa3c4" {...J} strokeWidth={6} />{rega && [0, 1, 2].map((i) => { const p = (a * 1.6 + i / 3) % 1; return <circle key={i} cx={176 + p * 40 + i * 8} cy={-10 + p * 120} r={9} fill="#a9d6ea" {...J} strokeWidth={3} />; })}</g>} />
    <Ov id="p2o19" a={a} k={1} x={240} y={1200} s={2.1} expr="firme" vira={0.6} olho={[22, -10]} maoE={[-60, -90]} maoD={[108, -168]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P20 — e chutar o resto: a ficha cheia de chute errado
const c20 = (a: number) => { const risco = suave(a, M.resto - 0.08, M.resto + 0.14), escreve = M.resto + 0.22, fome = a > escreve, v = [a > M.chutar + 0.1 ? "TRISTE?" : "", fome ? "FOME?" : "", "?", "?"], mexe = a < M.chutar + 0.5 || (a > M.resto - 0.1 && a < escreve + 0.3) ? s_(a * 30) : 0; return <V>
  <FundoRaios a={a} cx={1250} cy={540} />
  <g filter="url(#t2)">
    <g transform={`translate(1350 590) rotate(${2 + 0.6 * s_(a * 3)})`}><Ficha33 s={1.3} v={v} k={4} />{risco > 0 && <path d={`M${1.3 * -110} ${1.3 * -2} L${1.3 * (-110 + 270 * risco)} ${1.3 * -12}`} stroke="#d8392b" strokeWidth={20} strokeLinecap="round" />}</g>
    <Diabo26 x={690} y={1150} s={2.3} expr={fome ? "susto" : "esforco"} olho={[14, 2]} maoE={[-150, -90]} maoD={[140 + 6 * mexe, -240 + 4 * mexe]} fase={a * 8} garraD suor={fome} />
    <g transform={`translate(${1012 + 14 * mexe} ${598 + 10 * mexe}) rotate(52)`}><path d="M-22 -130 L22 -130 L22 40 L0 90 L-22 40 Z" fill="#f2c94c" {...J} strokeWidth={7} /><path d="M-22 40 L0 90 L22 40 Z" fill="#fbeed4" {...J} /><path d="M-22 -130 L22 -130 L22 -96 L-22 -96 Z" fill="#eaa48c" {...J} /></g>
    <Ov id="p2o20" a={a} k={1} x={260} y={1220} s={2.15} expr="ri" vira={0.6} olho={[20, -8]} pulo={14 * abs(s_(a * 8))} maoE={[-40, -150]} maoD={[92, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P21 — mas aquela oração que você fez calado (no ônibus)
const c21 = (a: number) => { const tr = suave(a, M.calado - 0.25, M.calado + 0.1), bal = 6 * s_(a * 7), esp = Easing.out(Easing.back(1.1))(k01(a, M.orac, M.orac + 0.5)); return <V>
  <Onibus2 a={a} fora={<g transform={`translate(1580 ${lerp(1100, 800, esp)})`}><Diabo26 x={0} y={0} s={1.6} expr={tr > 0.7 ? "bravo" : "sonso"} olho={[-14, 0]} maoE={[-118, -196]} maoD={[118, -196]} fase={a * 6} /></g>} />
  <g filter="url(#t2)">
    <Banco2 x={940} y={1080 + bal * 0.3} s={1.25} />
    <Bia id="p2b21" a={a} k={2} x={940} y={1420 + bal} s={2.95} expr="olhos-fechados" vira={0.1} incl={-4 + 1.5 * s_(a * 2)} maoE={[-12, -172]} maoD={[14, -172]} />
    <Banco2 x={330} y={1150 + bal * 0.3} s={0.95} />
    <Ov id="p2o21" a={a} k={1} x={330} y={1190 + bal} s={2.15} expr="reza" vira={0.3} incl={3 * s_(a * 2)} maoE={[-10, -104]} maoD={[10, -104]} />
    <g transform={`translate(1370 ${235 + 8 * s_(a * 2.4)})`}><Pensa33 id="p2n21" s={0.68} ponta={[-560, 180]} tranca={tr}><g transform="translate(0 16)"><Coracao32 s={1.1} bate={0.5 + 0.5 * s_(a * 6)} /></g></Pensa33></g>
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — só na mente? (ele cola o ouvido na nuvem)
const c22 = (a: number) => { const enc = suave(a, C.p22, C.p22 + 0.35), m = a > M.mente; return <V>
  <Onibus2 a={a} />
  <g filter="url(#t2)">
    <Bia id="p2b22" a={a} k={2} x={880} y={1780} s={4} expr="olhos-fechados" vira={0} incl={-3 + 1.2 * s_(a * 2)} />
    <Diabo26 x={lerp(2100, 1760, enc)} y={820} s={1.9} rot={-16 * enc} expr={m ? "tonto" : "esforco"} olho={[-14, 0]} maoE={[-130, -200]} maoD={[60, -90]} fase={a * 6} suor={m} />
    <g transform={`translate(1360 ${300 + 6 * s_(a * 2.4)})`}><Pensa33 id="p2n22" s={0.95} ponta={[-330, 120]} tranca={1} /></g>
    {m && <text x={1760} y={250} fontFamily={FONTE.titulo} fontSize={200 * salta(a, M.mente, 0.25)} fill="#d8392b" stroke="#fffaf0" strokeWidth={20} paintOrder="stroke" textAnchor="middle">?</text>}
    <Ov id="p2o22" a={a} k={1} x={260} y={1220} s={2.2} expr="doce" vira={0.6} olho={[18, -12]} incl={5} maoE={[-60, -86]} maoD={[2, -146]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P23 — só Deus ouviu: a nuvem vira luz e sobe
const c23 = (a: number) => { const u = suave(a, C.p23, C.p23 + 0.95), o = a > M.ouviu; return <V>
  <Onibus2 a={a} />
  <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd98a" opacity={0.35 * u} />
  <path d={`M${1180 - 160 * u} -220 L${1540 + 160 * u} -220 L1330 900 L600 700 Z`} fill="#fff6cf" opacity={0.65 * u} />
  <g filter="url(#t2)">
    <Bia id="p2b23" a={a} k={2} x={880} y={1620} s={3.5} expr={o ? "sorri" : "olhos-fechados"} vira={0.3} incl={-7 * u} maoE={[-12, -172]} maoD={[14, -172]} />
    <g transform={`translate(${1340} ${lerp(330, 225, u)})`}><ellipse rx={300 + 120 * u} ry={230 + 100 * u} fill="#fff1b8" opacity={0.95 * u} filter="url(#bri2)" /><g opacity={1 - k01(a, C.p23 + 0.15, C.p23 + 0.6)}><Pensa33 id="p2n23" s={0.9} ponta={[-330, 160]} tranca={1} /></g><g opacity={k01(a, C.p23 + 0.15, C.p23 + 0.6)} transform={`scale(${1 + 0.15 * s_(a * 3)})`}><Coracao32 s={1.25} bate={0.5 + 0.5 * s_(a * 7)} /></g></g>
    {Array.from({ length: 9 }, (_, i) => { const p = ((a - C.p23) * 0.8 + i / 9) % 1; return <circle key={i} cx={lerp(960, 1340, p) + 60 * s_(i * 2.3)} cy={lerp(620, 210, p)} r={10 + (i % 3) * 5} fill="#fffdf0" stroke="#e8ad35" strokeWidth={4} opacity={u * s_(Math.PI * p)} />; })}
    <Ov id="p2o23" a={a} k={1} x={280} y={1220} s={2.2} expr={o ? "ri" : "surpresa"} vira={0.6} olho={[20, -20]} incl={-9 * u} maoE={[-10, -104]} maoD={[10, -104]} />
  </g>
  <Brilhos a={a} pts={u > 0.4 ? [[1020, 200, 36], [1700, 420, 40], [1560, 760, 26], [520, 420, 30]] : []} />
</V>; };

export const PLANOS_2: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 520), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.04), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1000, 520), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.03), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1050, 500), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.02), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04), tremor: (a) => tremor(a, [M.ning2], 10, 0.3), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.06, 960, 540, 1050, 560), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1150, 560), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1000, 540), cena: c21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1100, 460), cena: c22 },
  { de: C.p23, cam: push(1.0, 1.06, 960, 540, 1100, 440), cena: c23 },
];
export const APOIO_2: Ap[] = [
  { t: M.sabe - 0.05, txt: "O QUE VOCÊ *PENSA*?", ate: C.p2 - 0.05 },
  { t: M.cora - 0.05, txt: "SÓ DEUS VÊ O *CORAÇÃO*", ate: M.so - 0.15 },
  { t: M.diabo - 0.05, txt: "ELE SÓ VÊ O *CADEADO*", ate: C.p6 - 0.05 },
  { t: M.sonho - 0.05, txt: "UM SONHO *MISTERIOSO*", ate: C.p7 - 0.05 },
  { t: M.exig - 0.05, txt: "TINHA UMA *CONDIÇÃO*", ate: C.p9 - 0.05 },
  { t: M.nvou - 0.05, txt: "O REI *NÃO CONTA*", ate: C.p10 - 0.05 },
  { t: M.sil - 0.05, txt: "... *SILÊNCIO* ...", ate: C.p12 - 0.05 },
  { t: M.ning - 0.05, txt: "NINGUÉM *SABIA*", ate: C.p16 - 0.05 },
  { t: M.dorou - 0.05, txt: "DANIEL FOI *ORAR*", ate: C.p18 - 0.05 },
  { t: M.ver - 0.05, txt: "ELE VÊ SÓ POR *FORA*", ate: C.p20 - 0.05 },
  { t: M.chutar - 0.05, txt: "E O RESTO? *CHUTA*", ate: C.p21 - 0.05 },
  { t: M.calado - 0.05, txt: "SEM DIZER *NADA*", ate: C.p23 - 0.05 },
  { t: M.sodeus - 0.02, txt: "SÓ DEUS *OUVIU*", ate: INI.cta - 0.05 },
];
export const SFX_2: Sfx[] = [
  { t: M.sabe - 0.4, sfx: "boing", forca: 0.4 }, { t: M.pens - 0.05, sfx: "cadeado", forca: 0.5 },
  { t: M.orou, sfx: "pano", forca: 0.35 }, { t: M.salo + 0.35, sfx: "carimbo", forca: 0.35 }, { t: M.deus, sfx: "coral_brilho", forca: 0.35 },
  { t: M.cora, sfx: "coracao", forca: 0.45 }, { t: M.cada, sfx: "pop", forca: 0.35 }, { t: M.pess, sfx: "pop", forca: 0.35 }, { t: M.so, sfx: "luz", forca: 0.45 },
  { t: C.p5 + 0.05, sfx: "whoosh", forca: 0.35 }, { t: M.nao, sfx: "cadeado", forca: 0.55 },
  { t: M.sonho - 0.1, sfx: "pop", forca: 0.4 }, { t: M.e - 0.34, sfx: "boing", forca: 0.45 }, { t: C.p7 + 0.1, sfx: "multidao", forca: 0.3 }, { t: M.exig, sfx: "ding", forca: 0.45 },
  { t: M.nvou + 0.15, sfx: "cadeado", forca: 0.45 }, { t: M.falar, sfx: "pop", forca: 0.4 }, { t: M.sil + 0.1, sfx: "vento_seco", forca: 0.3 }, { t: M.sil + 0.55, sfx: "gota", forca: 0.4 },
  { t: M.mago, sfx: "tum", forca: 0.4 }, { t: M.adiv, sfx: "tum", forca: 0.45 }, { t: M.enca, sfx: "tum", forca: 0.5 }, { t: M.dan2, sfx: "carimbo", forca: 0.4 }, { t: M.ning2, sfx: "baque", forca: 0.5 },
  { t: M.dorou, sfx: "luz", forca: 0.35 }, { t: M.contou, sfx: "coral_brilho", forca: 0.5 }, { t: M.dsonho, sfx: "sino", forca: 0.4 },
  { t: C.p19 + 0.1, sfx: "risadinha", forca: 0.35 }, { t: M.chutar + 0.1, sfx: "caneta", forca: 0.45 }, { t: M.resto, sfx: "caneta", forca: 0.4 }, { t: M.resto + 0.22, sfx: "pop", forca: 0.35 },
  { t: M.calado, sfx: "cadeado", forca: 0.35 }, { t: M.mente, sfx: "pop", forca: 0.3 }, { t: C.p23 + 0.1, sfx: "luz_passa", forca: 0.45 }, { t: M.ouviu, sfx: "coral_brilho", forca: 0.45 },
];
