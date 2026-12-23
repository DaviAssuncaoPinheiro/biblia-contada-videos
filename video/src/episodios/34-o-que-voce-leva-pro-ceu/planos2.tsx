// Ep. 34 — PARTE 2: item 1, O QUE VOCÊ DEU (I1–I1g). Mala azul 1 · o homem do celeiro (Lc 12) · Dorcas (At 9) · a entrada já foi paga; o que você dá te espera lá.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, arco, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Agulha2, Bau2, Bilhete2, CamaFrente2, CamaFundo2, CeleiroCai, Presente2, Trilho2 } from "./elenco2";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Balcao34, Campo27, Carimbo34, Celeiro34, Ceu32, ChaoNuvem, DORCAS34, Dinheiro34, FAZENDEIRO34, Feixe33, FundoRaios, J27, JESUS2, Mala34, Painel34, PEDRO34, Placa, PortaCeu, Rafa, Ref26, Saco34, Sala33, Tio, Trigal30, TrigalFrente30, Tunica34, Tv34, VIUVAS34 } from "./kit34";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  um: w("I1", "Um"), leva: w("I1", "leva"), que: w("I1", "que"), deu: w("I1", "deu"),
  colheu: w("I1b", "colheu"), tanto: w("I1b", "tanto"), mais: w("I1b", "mais"), semOnde: w("I1b", "tinha"), guardar: w("I1b", "guardar"), ai: w("I1b", "Aí"), derrubar: w("I1b", "derrubar"), e: w("I1b", "e"), fazer: w("I1b", "fazer"), maior: w("I1b", "maior"),
  agora: w("I1c", "agora"), descansa: w("I1c", "descansa"), come: w("I1c", "come"), bebe: w("I1c", "bebe"), tem: w("I1c", "Tem"), muitos: w("I1c", "muitos"), anos: w("I1c", "anos"),
  so: w("I1d", "Só"), ultima: w("I1d", "última"), deus: w("I1d", "Deus"), tudo: w("I1d", "tudo"), guardou: w("I1d", "guardou"), vai: w("I1d", "vai"), ficar: w("I1d", "ficar"), quem: w("I1d", "quem"),
  dorcas: w("I1e", "Dorcas"), cost: w("I1e", "costurava"), pra: w("I1e", "pra"), tinha: w("I1e", "tinha"), quando: w("I1e", "Quando"), morreu: w("I1e", "morreu"), casa: w("I1e", "casa"), viuva: w("I1e", "viúva"), chora: w("I1e", "chorando"), mostrando: w("I1e", "mostrando"), roupa: w("I1e", "roupa", 2), fez: w("I1e", "fez"),
  ning: w("I1f", "Ninguém"), guard2: w("I1f", "guardou"), mostr: w("I1f", "Mostraram"), deu2: w("I1f", "deu"), ai2: w("I1f", "Aí"), orou: w("I1f", "orou"), dorc2: w("I1f", "Dorcas"), abriu: w("I1f", "abriu"), olhos: w("I1f", "olhos"), viva: w("I1f", "viva"),
  olha: w("I1g", "olha"), nao: w("I1g", "não"), compra: w("I1g", "compra"), quem2: w("I1g", "Quem"), pagou: w("I1g", "pagou"), jesus: w("I1g", "Jesus"), so2: w("I1g", "Só"), da: w("I1g", "dá"), frente: w("I1g", "frente"), espera: w("I1g", "espera"), la: w("I1g", "lá"),
};
const C = {
  p1: INI.i1, p2: D(T.I1b - 0.06), p3: D(w("I1b", "que", 2) - 0.06), p4: D(M.ai - 0.06), p5: D(M.e - 0.06), p6: D(T.I1c - 0.06), p7: D(M.agora - 0.06), p8: D(M.tem - 0.08),
  p9: D(T.I1d - 0.06), p10: D(M.deus - 0.15), p11: D(M.vai - 0.08),
  p12: D(T.I1e - 0.06), p13: D(T.I1e + 1.66), p14: D(M.pra - 0.04), p15: D(M.quando - 0.06), p16: D(M.casa - 0.08), p17: D(M.mostrando - 0.1),
  p18: D(T.I1f - 0.06), p19: D(M.mostr - 0.06), p20: D(M.ai2 - 0.06), p21: D(M.dorc2 - 0.08),
  p22: D(T.I1g - 0.06), p23: D(M.quem2 - 0.08), p24: D(M.so2 - 0.08), p25: D(w("I1g", "vai") - 0.08),
};
const DEU = D(M.deu + 0.04), CAI = D(M.derrubar + 0.05), ACORDA = D(M.viva - 0.02);

const O = (x: number) => Easing.out(Easing.cubic)(x);
const Sol: React.FC<{ a: number; x: number; y: number; r?: number; op?: number }> = ({ x, y, r = 600, op = 0.7 }) => <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill="#fff6cf" opacity={op} filter="url(#bri2)" />;
const Lagrima: React.FC<{ x: number; y: number; a: number; f?: number; s?: number }> = ({ x, y, a, f = 0, s = 1 }) => { const k = (a * 0.9 + f) % 1; return <path transform={`translate(${x} ${y + 46 * k}) scale(${s})`} d="M0 -14 Q11 4 0 10 Q-11 4 0 -14 Z" fill="#8fd0e6" stroke={L} strokeWidth={3} opacity={1 - k * 0.6} />; };

// ---------------------------------------------------------------- P1 — Um: o que você deu (mala azul 1)
const p1 = (a: number) => {
  const tira = suave(a, M.leva - 0.1, M.leva + 0.2), desce = suave(a, C.p1, M.leva - 0.15);
  const tv: [number, number] = [lerp(1130, 1500, tira), lerp(lerp(640, 790, desce), 640, tira)];
  const voa = k01(a, M.leva + 0.12, M.que + 0.22), [gx, gy] = arco(a, M.leva + 0.12, M.que + 0.22, [640, 700], [960, 800], 230);
  return <V>
    <Ceu32 a={a} /><Sol a={a} x={960} y={520} /><ChaoNuvem y={990} a={a} />
    <g filter="url(#t2)">
      <g transform="translate(960 1150)"><Mala34 s={1.75} cor="#7dbcd3" cor2="#5a98b0" aberta={1} adesivo="1">{voa >= 1 && <g transform="translate(0 4) scale(0.66)"><Presente2 rot={-6} /></g>}</Mala34></g>
      <Rafa id="p2r1" a={a} x={1560} y={1370} s={2.75} expr={a > M.leva ? (a > DEU ? "sorri" : "espanto") : "sorri"} vira={-0.6} maoE={[(tv[0] + 130 - 1560) / 2.75, (tv[1] - 90 - 1370) / 2.75]} maoD={a > M.leva ? [(tv[0] + 190 - 1560) / 2.75, (tv[1] - 20 - 1370) / 2.75] : [-20, -160]} />
      <g transform={`translate(${tv[0]} ${tv[1]}) rotate(${lerp(-8, 6, tira)})`}><Tv34 s={1.15} /></g>
      <Ov id="p2o1" a={a} k={1} x={360} y={1270} s={2.6} expr={a > DEU ? "ri" : a > M.leva - 0.1 ? "firme" : "surpresa"} vira={0.6} olho={[20, -6]} pulo={a > DEU ? 22 * abs(s_((a - DEU) * 9)) : 0} maoE={[-30, -110]} maoD={a < M.leva + 0.12 ? [108, -184] : voa < 1 ? [126, -196] : [112, -150]} />
      {voa < 1 && <g transform={`translate(${a < M.leva + 0.12 ? 640 : gx} ${a < M.leva + 0.12 ? 720 : gy}) rotate(${360 * O(voa) - 6}) scale(0.95)`}><Presente2 /></g>}
    </g>
    <g transform="translate(1330 280)"><Carimbo34 k={k01(a, DEU - 0.08, DEU + 0.06)} ok s={1.45} /></g>
    {a >= DEU && <Impacto a={a} de={DEU} x={1330} y={280} r={360} n={12} />}
  </V>; };

// ---------------------------------------------------------------- P2 — um homem colheu tanto
const p2 = (a: number) => { const br = 0.04 * abs(s_(a * 7)); return <V>
  <Trigal30 id="p2t2" a={a} />
  <g filter="url(#t2)">
    {[[230, 900, 1.5, -6, 0], [1700, 880, 1.6, 5, 0.25], [1480, 930, 1.3, -4, 0.55], [1860, 990, 1.2, 8, 0.9]].map(([x, y, s, r, d], i) => <g key={i} transform={`translate(${x} ${y}) scale(${salta(a, M.colheu - 0.5 + d, 0.3)})`}><Feixe33 s={s} rot={r} /></g>)}
    <Ps id="p2f2" a={a} k={2} x={1150} y={1330 - 26 * abs(s_(a * 6))} s={2.8} {...FAZENDEIRO34} expr="sorri" vira={-0.2} ss={[1 + br, 1 - br]} maoE={[-116, -296]} maoD={[116, -296]} />
    <g transform={`translate(590 ${920 - 8 * abs(s_(a * 6))})`}><Feixe33 s={1.55} rot={6 * s_(a * 6)} /></g>
    <Ov id="p2o2" a={a} k={1} x={520} y={1250} s={2.3} expr="ri" vira={0.5} pulo={16 * abs(s_(a * 6 + 1))} maoE={[-8, -112]} maoD={[62, -120]} />
  </g>
  <TrigalFrente30 a={a} y={1180} />
  <Ref26 x={1540} y={140} txt="LUCAS 12:18" s={1.15 * salta(a, C.p2 + 0.35, 0.3)} rot={2} />
</V>; };

// ---------------------------------------------------------------- P3 — não tinha onde guardar
const p3 = (a: number) => { const ch = lerp(0.45, 1.35, suave(a, C.p3, M.guardar)), aperto = suave(a, M.semOnde - 0.1, M.guardar + 0.1); return <V>
  <Campo27 id="p2t3" />
  <g filter="url(#t2)">
    <g transform="translate(1060 930)"><Celeiro34 s={1.62} cheio={ch} /></g>
    {[[1560, 930, 1.25, M.mais - 0.3], [1720, 960, 1.35, M.mais], [1640, 840, 1.15, M.mais + 0.25], [760, 960, 1.2, M.guardar - 0.25], [1500, 1040, 1.3, M.guardar]].map(([x, y, s, t], i) => <g key={i} transform={`translate(${x} ${lerp(y - 700, y, Easing.in(Easing.quad)(k01(a, t - 0.25, t)))}) scale(${a < t - 0.25 ? 0 : 1})`}><g transform={`scale(${amassa(a, [t], 0.2)[0]} ${amassa(a, [t], 0.2)[1]})`}><Saco34 s={s} /></g></g>)}
    <Ps id="p2f3" a={a} k={2} x={330} y={1360} s={2.6} {...FAZENDEIRO34} expr="espanto" vira={0.4} incl={6 * s_(a * 4)} maoE={[-70, -130]} maoD={[34 + 8 * s_(a * 14), -336]} />
    <Ov id="p2o3" a={a} k={1} x={1190} y={lerp(1220, 1290, aperto)} s={2.15} expr={a > M.guardar - 0.2 ? "medo" : "surpresa"} vira={-0.2} olho={[-8, -10]} maoE={[-110, -190]} maoD={[110, -190]} />
    <path d={`M880 1100 L900 ${lerp(1100, 960, aperto)} Q1030 ${lerp(1100, 860, aperto)} 1170 ${lerp(1100, 920, aperto)} Q1320 ${lerp(1100, 870, aperto)} 1460 1100 Z`} fill="#f2c94c" {...J27} strokeWidth={7} />
  </g>
</V>; };

// ---------------------------------------------------------------- P4 — vou derrubar tudo
const p4 = (a: number) => { const k = k01(a, CAI, CAI + 0.62), pensa = a < CAI - 0.35; const bate = a < CAI ? lerp(-1, -38, suave(a, CAI - 0.5, CAI - 0.12)) + 70 * Easing.in(Easing.quad)(k01(a, CAI - 0.12, CAI)) : 32 - 10 * k; return <V>
  <Campo27 id="p2t4" />
  <g filter="url(#t2)">
    <g transform="translate(1230 950)"><CeleiroCai s={1.55} k={k} /></g>
    <Ps id="p2f4" a={a} k={2} x={400} y={1360} s={2.75} {...FAZENDEIRO34} expr={pensa ? "firme" : a < CAI ? "fala" : "sorri"} boca={boca(a, "I1b")} vira={0.4} incl={pensa ? 8 : 0} maoE={[-60, -120]} maoD={pensa ? [22, -236] : [118, -270]} />
    <Ov id="p2o4" a={a} k={1} x={800} y={1220} s={2.0} expr={a < CAI ? "firme" : "surpresa"} vira={0.6} olho={[20, -10]} maoE={[-20, -110]} maoD={[100, -150]} />
    <g transform={`translate(1000 920) rotate(${bate})`}><path d="M-9 0 L-9 -150 L9 -150 L9 0 Z" fill="#b97a48" {...J27} /><rect x={-52} y={-196} width={104} height={64} rx={14} fill="#8a8f96" {...J27} strokeWidth={6} /></g>
  </g>
  {[[900, 950], [1230, 970], [1560, 950], [1080, 930]].map(([x, y], i) => <Poeira key={i} a={a} de={CAI + 0.08 + i * 0.1} x={x} y={y} s={3.2} />)}
  {a >= CAI && <Impacto a={a} de={CAI} x={1050} y={780} r={220} n={10} />}
  <g transform={`translate(760 250) scale(${salta(a, C.p4 + 0.15, 0.3) * (a < CAI - 0.3 ? 1 : 1 - k01(a, CAI - 0.3, CAI - 0.15))})`} filter="url(#t2)"><ellipse rx={230} ry={170} fill="#fffdf6" {...J27} strokeWidth={8} /><circle cx={-160} cy={160} r={34} fill="#fffdf6" {...J27} strokeWidth={7} /><circle cx={-204} cy={226} r={18} fill="#fffdf6" {...J27} strokeWidth={6} /><g transform="translate(0 100)"><Celeiro34 s={0.5} cheio={0.6} /></g></g>
</V>; };

// ---------------------------------------------------------------- P5 — um celeiro maior (não cabe na tela)
const p5 = (a: number) => { const u = Easing.out(Easing.back(1.1))(k01(a, C.p5, M.maior)), hit = M.maior + 0.02; return <V>
  <Campo27 id="p2t5" />
  <g filter="url(#t2)">
    <g transform={`translate(1060 ${lerp(2400, 950, u)}) scale(${amassa(a, [hit], 0.08)[0]} ${amassa(a, [hit], 0.08)[1]})`}><Celeiro34 s={3.5} cheio={0.55} /></g>
    <Ps id="p2f5" a={a} k={2} x={320} y={1270} s={2.25} {...FAZENDEIRO34} expr={a > M.maior - 0.2 ? "sorri" : "espanto"} vira={0.5} maoE={[-100, -250]} maoD={[108, -310]} />
    <Ov id="p2o5" a={a} k={1} x={1590} y={1230} s={2.1} expr="surpresa" vira={-0.6} olho={[-18, -22]} incl={-8} maoE={[-90, -140]} maoD={[60, -90]} reacao={a > hit} />
  </g>
  {[[800, 960], [1060, 970], [1320, 960]].map(([x, y], i) => <Poeira key={i} a={a} de={C.p5 + 0.2 + i * 0.12} x={x} y={y} s={3.6} />)}
</V>; };

// ---------------------------------------------------------------- P6/P7 — a rede: descansa, come, bebe
const Rede: React.FC<{ a: number; frente?: boolean }> = ({ a, frente }) => frente
  ? <g><path d="M-330 -150 Q-200 -96 -40 -112 Q140 -130 330 -150 Q250 40 0 44 Q-250 40 -330 -150 Z" fill="#e2705a" {...J27} strokeWidth={6} />{[-180, -90, 0, 90, 180].map((x) => <path key={x} d={`M${x} -108 Q${x * 0.92} -40 ${x * 0.82} 30`} stroke="#f2c94c" strokeWidth={15} fill="none" strokeLinecap="round" />)}<path d="M-330 -150 Q-200 -96 -40 -112 Q140 -130 330 -150" stroke="#fffaf0" strokeWidth={14} fill="none" strokeLinecap="round" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-220 + i * 40} ${34 - abs(i - 5.5) * 5} l${3 * s_(a * 5 + i)} 36`} stroke={L} strokeWidth={6} strokeLinecap="round" />)}</g>
  : <g><path d="M-330 -150 L-520 -330 M330 -150 L520 -330" stroke="#8a5631" strokeWidth={11} strokeLinecap="round" /><path d="M-330 -150 Q-200 -210 0 -200 Q200 -210 330 -150 Q150 -80 0 -80 Q-150 -80 -330 -150 Z" fill="#b8503d" {...J27} strokeWidth={6} /></g>;
const Postes: React.FC = () => <g>{[-1, 1].map((l) => <path key={l} d={`M${960 + l * 700} 1100 L${960 + l * 716} 330 Q${960 + l * 722} 300 ${960 + l * 748} 330 L${960 + l * 770} 1100 Z`} fill="#b97a48" {...J27} strokeWidth={7} />)}</g>;
const Uva: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>{[[-22, 0], [0, 4], [22, 0], [-11, 20], [11, 20], [0, 38]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} fill="#8a4f9e" {...J27} />)}<path d="M0 -12 q4 -16 20 -20" stroke="#5f8347" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
const p6 = (a: number) => { const bal = 26 * s_(a * 3); return <V>
  <Campo27 id="p2t6" />
  <g filter="url(#t2)">
    {[[330, 1000, 1.5], [1560, 1000, 1.6], [1730, 1030, 1.4], [1630, 900, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Saco34 s={s} /></g>)}
    <Postes />
    <g transform={`translate(${960 + bal} 960)`}><g transform="scale(1.6)"><Rede a={a} /></g>
      <Ps id="p2f6" a={a} k={2} x={0} y={140} s={2.55} {...FAZENDEIRO34} expr="fala" boca={boca(a, "I1c")} vira={0} incl={5 * s_(a * 2.4)} maoE={[-30 + 6 * s_(a * 8), -176]} maoD={[100, -150]} />
      <g transform="scale(1.6)"><Rede a={a} frente /></g></g>
    <Ov id="p2o6" a={a} k={1} x={290} y={1250} s={2.15} expr="doce" vira={0.6} olho={[20, -6]} maoE={[-20, -110]} maoD={[120, -160 + 18 * s_(a * 3)]} />
  </g>
</V>; };
const p7 = (a: number) => { const co = a >= M.come - 0.1, be = a >= M.bebe - 0.1, bal = 12 * s_(a * 2.6); return <V>
  <Campo27 id="p2t7" />
  <g filter="url(#t2)">
    {[[200, 990, 1.4], [330, 1040, 1.5], [1800, 1000, 1.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Saco34 s={s} /></g>)}
    <g transform={`translate(${1150 + bal} 980)`}><g transform="scale(1.6)"><Rede a={a} /></g>
      <Ps id="p2f7" a={a} k={2} x={0} y={150} s={2.7} {...FAZENDEIRO34} expr={be ? "sorri" : co ? "olhos-fechados" : "sorri"} vira={-0.2} incl={co && !be ? -8 : 4} maoE={co ? [-38, -228 + 8 * s_(a * 12)] : [-86, -150]} maoD={be ? [112, -282] : [88, -160]} />
      <g transform={`translate(${co ? -100 : -232} ${co ? -468 : -255})`}><Uva s={1.6} /></g>
      <g transform={`translate(${be ? 316 : 254} ${be ? -600 : -285}) rotate(${be ? -16 : 0})`}><path d="M-44 -46 L44 -46 Q40 22 0 26 Q-40 22 -44 -46 Z" fill="#f2c94c" {...J27} strokeWidth={6} /><path d="M0 26 L0 62 M-28 66 L28 66" stroke={L} strokeWidth={10} strokeLinecap="round" /></g>
      <g transform="scale(1.6)"><Rede a={a} frente /></g></g>
    <Ov id="p2o7" a={a} k={1} x={400} y={1280} s={2.3} expr={be ? "ri" : "doce"} vira={0.6} olho={[20, -10]} maoE={[-30, -106]} maoD={[112, -128]} />
    <g transform={`translate(668 ${1000 + 6 * s_(a * 5)})`}><ellipse rx={112} ry={24} fill="#d9a566" {...J27} /><g transform="translate(-42 -40)"><Uva /></g><circle cx={32} cy={-28} r={34} fill="#e0483a" {...J27} /><path d="M32 -60 l8 -18" stroke={L} strokeWidth={7} strokeLinecap="round" /></g>
  </g>
  <Balao x={470} y={420} w={700} h={270} tam={90} ponta={[950, 520]} s={salta(a, M.descansa - 0.08, 0.25)} txt={a < M.come - 0.08 ? ["DESCANSA,"] : a < M.bebe - 0.08 ? ["DESCANSA,", "COME,"] : ["DESCANSA,", "COME, *BEBE*"]} />
</V>; };

// ---------------------------------------------------------------- P8 — comida pra muitos anos
const p8 = (a: number) => { const ano = Math.min(30, 1 + Math.floor(29 * k01(a, M.muitos - 0.3, M.anos + 0.15))); return <V>
  <Campo27 id="p2t8" />
  <g filter="url(#t2)">
    <g transform="translate(1650 880)"><Celeiro34 s={1.05} /></g>
    {Array.from({ length: 21 }, (_, i) => { const lin = i < 7 ? 0 : i < 13 ? 1 : i < 18 ? 2 : 3, col = i - [0, 7, 13, 18][lin], x = 640 + col * 130 + lin * 66, y = 1040 - lin * 118, t = C.p8 + 0.02 + i * 0.045; return <g key={i} transform={`translate(${x} ${y}) scale(${salta(a, t, 0.22)})`}><Saco34 s={1.12} /></g>; })}
    <Ps id="p2f8" a={a} k={2} x={1030} y={lerp(900, 610, suave(a, C.p8, C.p8 + 1.0))} s={1.55} {...FAZENDEIRO34} expr="sorri" maoE={[-110, -250]} maoD={[110, -250]} />
    <Ov id="p2o8" a={a} k={1} x={300} y={1270} s={2.45} expr="surpresa" vira={0.6} olho={[22, -16]} maoE={[-30, -110]} maoD={[112, -190]} />
    <g transform={`translate(1640 360) rotate(${3 * s_(a * 3)})`}><path d="M-170 -170 L170 -170 L170 170 L-170 170 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><path d="M-170 -170 L170 -170 L170 -88 L-170 -88 Z" fill="#c8392b" {...J27} strokeWidth={6} /><text y={-106} fontFamily={FONTE.titulo} fontSize={70} fill="#fffaf0" textAnchor="middle">ANO</text><text y={120} fontFamily={FONTE.titulo} fontSize={190} fill={L} textAnchor="middle">{ano}</text>{[-90, 90].map((x) => <path key={x} d={`M${x} -196 L${x} -148`} stroke={L} strokeWidth={15} strokeLinecap="round" />)}</g>
  </g>
</V>; };

// ---------------------------------------------------------------- P9 — a última noite: o embarque chama
const p9 = (a: number) => { const desce = salta(a, C.p9 + 0.1, 0.4, 1.3), mala = salta(a, M.ultima - 0.1, 0.3), viu = a >= M.ultima - 0.15; return <V>
  <Campo27 id="p2t9" />
  <g filter="url(#t2)">
    <g transform="translate(330 900)"><Celeiro34 s={1.0} /></g>
    <Painel34 x={1420} y={lerp(-300, 250, desce)} s={1.05} linhas={[["VOO", "HOJE", "#4f8a36"], ["EMBARQUE", a % 0.5 < 0.33 ? "AGORA" : "", "#c8392b"]]} />
    <Ps id="p2f9" a={a} k={2} x={1000} y={1350} s={2.7} {...FAZENDEIRO34} expr={viu ? "espanto" : "sorri"} vira={viu ? 0.6 : -0.2} incl={viu ? 5 : 0} maoE={viu ? [-84, -190] : [-70, -130]} maoD={viu ? [96, -196] : [70, -130]} />
    <g transform={`translate(1420 1050) scale(${mala})`}><Mala34 s={0.92} cor="#e0a93a" cor2="#b9822a" adesivo="IDA" /></g>
    <Ov id="p2o9" a={a} k={1} x={1680} y={1240} s={2.0} expr={viu ? "doce" : "feliz"} vira={-0.6} olho={[-20, -10]} maoE={[-104, -170]} maoD={[50, -100]} />
  </g>
  {viu && <Impacto a={a} de={M.ultima - 0.1} x={1420} y={900} r={260} n={10} />}
</V>; };

// ---------------------------------------------------------------- P10 — e tudo isso que você guardou
const p10 = (a: number) => { const luz = suave(a, C.p10, M.deus + 0.35); return <V>
  <Campo27 id="p2t10" />
  <g opacity={luz} transform="translate(1500 -120)">{[-44, -22, 0, 22, 44].map((g, i) => <path key={g} transform={`rotate(${g + 14 + 2 * s_(a * 2 + i)})`} d="M-30 0 L30 0 L130 1500 L-130 1500 Z" fill="#fff3b0" opacity={0.55} />)}</g>
  <Sol a={a} x={1500} y={80} r={460} op={0.85 * luz} />
  <g filter="url(#t2)">
    <g transform="translate(430 950)"><Celeiro34 s={1.75} /></g>
    {[[800, 990, 1.25], [930, 1040, 1.35], [120, 1020, 1.35], [260, 1060, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.16 * Math.max(0, 1 - abs(a - M.tudo - i * 0.12) * 6)})`}><Saco34 s={s} /></g>)}
    <Ps id="p2f10" a={a} k={2} x={1320} y={1360} s={2.85} {...FAZENDEIRO34} expr="espanto" vira={a > M.tudo ? -0.5 : 0.3} incl={a > M.tudo ? -4 : 7} maoE={a > M.tudo ? [-122, -200] : [-40, -168]} maoD={a > M.tudo ? [60, -150] : [44, -168]} />
    <Ov id="p2o10" a={a} k={1} x={1710} y={1230} s={2.0} expr="reza" vira={-0.3} olho={[-6, -22]} incl={-8} />
  </g>
  <Brilhos a={a} pts={[[1180, 170, 30], [1680, 300, 36], [1500, 420, 24]]} />
</V>; };

// ---------------------------------------------------------------- P11 — vai ficar pra quem?
const p11 = (a: number) => { const t = M.ficar, cai = Easing.in(Easing.quad)(k01(a, t - 0.14, t + 0.04)), oi = a > t + 0.04; return <V>
  <Campo27 id="p2t11" />
  <g filter="url(#t2)">
    <g transform="translate(960 940)"><Celeiro34 s={2.3} /></g>
    {[[1500, 970, 1.35], [1660, 1010, 1.45], [360, 1000, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Saco34 s={s} /></g>)}
    <Ov id="p2o11" a={a} k={1} x={330} y={1280} s={2.5} expr={oi ? "surpresa" : "triste"} vira={oi ? 0.2 : -0.6 * s_(a * 5)} olho={oi ? [8, -8] : [-10, 0]} incl={oi ? 10 : 0} maoE={oi ? [-118, -150] : [-60, -90]} maoD={oi ? [118, -150] : [60, -90]} />
  </g>
  <g transform={`translate(960 ${lerp(-420, 520, cai)}) rotate(${-3 + 6 * (oi ? Math.exp(-6 * (a - t)) * s_((a - t) * 26) : 0)})`}>
    <path d="M-30 90 L30 90 L14 300 L0 330 L-14 300 Z" fill="#b97a48" {...J27} strokeWidth={6} />
    <Placa x={0} y={0} w={720} rot={0} linhas={[["PRA *QUEM?*", 150]]} s={1 + 0.14 * Math.max(0, 1 - abs(a - M.quem - 0.04) * 7)} />
  </g>
  {oi && <Impacto a={a} de={t + 0.04} x={960} y={520} r={470} n={14} />}
</V>; };

// ---------------------------------------------------------------- P12 — a Dorcas
const Janela: React.FC<{ a: number }> = ({ a }) => <><Sala33 janela={null} cor={["#fbe6b8", "#f5d89c"]} /><g filter="url(#t2)" transform="translate(460 430)"><rect x={-230} y={-260} width={460} height={480} fill="#bfe0ec" {...J27} strokeWidth={10} /><circle cx={110} cy={-150} r={52} fill="#ffe08a" {...J27} /><path d="M-224 120 Q-100 40 20 110 Q140 50 224 110 L224 214 L-224 214 Z" fill="#a9c77f" {...J27} /><path d="M0 -260 L0 220 M-230 -20 L230 -20" stroke={L} strokeWidth={10} /><path d="M-262 240 L262 240" stroke="#9c6338" strokeWidth={30} strokeLinecap="round" /><path d={`M-250 -280 Q${-150 + 8 * s_(a * 2)} -60 -236 220 L-270 220 L-270 -280 Z M250 -280 Q${150 - 8 * s_(a * 2)} -60 236 220 L270 220 L270 -280 Z`} fill="#e2705a" {...J27} /></g><Sol a={a} x={560} y={460} r={500} op={0.5} /><rect x={-200} y={880} width={2400} height={500} fill="#d9a566" /><path d="M-200 880 L2200 880" stroke={L} strokeWidth={6} /></>;
const Pilha: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 14 - 7} ${-i * 46})`}><path d="M-120 -44 Q0 -58 120 -44 L126 0 Q0 14 -126 0 Z" fill={["#7fb3c8", "#f2c063", "#b98bb0", "#9fbf7a", "#e2705a"][i % 5]} {...J27} strokeWidth={5} /><path d="M-90 -22 Q0 -32 90 -22" stroke="#fffaf0" strokeWidth={6} fill="none" strokeDasharray="14 10" /></g>)}</g>;
const p12 = (a: number) => { const oi = a >= M.dorcas - 0.1; return <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    <Pilha x={1700} y={1000} n={5} s={1.2} />
    <Ps id="p2d12" a={a} k={2} x={1160} y={1400} s={3.2} {...DORCAS34} expr={oi ? "sorri" : "calmo"} vira={oi ? -0.15 : 0.3} incl={oi ? 4 : 0} maoE={[-30, -150]} maoD={oi ? [104 + 8 * s_(a * 12), -268] : [30, -150]} />
    <g transform="translate(1080 920) scale(0.9)"><Tunica34 cor="#f2c063" coracao={false} /></g>
    <Ov id="p2o12" a={a} k={1} x={380} y={1270} s={2.4} expr="ri" vira={0.6} olho={[20, -8]} maoE={[-20, -110]} maoD={[96, -130]} />
    <g transform={`translate(640 ${955 + 4 * s_(a * 6)}) rotate(${a * 40})`}><circle r={62} fill="#e2705a" {...J27} strokeWidth={6} /><path d="M-50 -30 Q0 10 52 -22 M-60 6 Q0 46 58 12 M-36 -52 Q26 -24 44 40" stroke="#b8503d" strokeWidth={6} fill="none" /></g>
  </g>
  <Placa x={1540} y={200} w={520} rot={2} linhas={[["*DORCAS*", 130]]} s={salta(a, M.dorcas - 0.06, 0.25)} />
</V>; };

// ---------------------------------------------------------------- P13 — costurava
const p13 = (a: number) => { const v = s_(a * 9), ax = 960 + 80 * v, ay = 900 - 90 * abs(v); return <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    <Pilha x={1680} y={1060} n={Math.min(7, 3 + Math.floor((a - C.p13) * 2.4))} s={1.3} />
    <Ps id="p2d13" a={a} k={2} x={1060} y={1420} s={3.3} {...DORCAS34} expr="sorri" vira={-0.15} incl={3 * v} maoE={[-70, -156]} maoD={[(ax - 1060) / 3.3 + 8, (ay - 1420) / 3.3 - 6]} />
    <path d="M700 900 Q960 850 1220 920 L1270 1140 Q980 1190 660 1130 Z" fill="#7fb3c8" {...J27} strokeWidth={7} /><path d="M710 1080 Q980 1130 1230 1088" stroke="#fffaf0" strokeWidth={8} fill="none" strokeDasharray="18 12" />
    <Agulha2 x={ax - 6} y={ay + 16} fio={[840, 960]} rot={-30 + 20 * v} />
    <Ov id="p2o13" a={a} k={1} x={380} y={1270} s={2.4} expr="feliz" vira={0.6} olho={[20, 4 * v]} incl={3 * v} maoE={[-22, -112]} maoD={[112, -140]} />
    <g transform="translate(670 910)"><path d="M-40 -56 L40 -56 L30 56 L-30 56 Z" fill="#c8392b" {...J27} strokeWidth={5} /><path d="M-52 -74 L52 -74 L40 -54 L-40 -54 Z M-40 56 L40 56 L52 76 L-52 76 Z" fill="#b97a48" {...J27} /><path d="M-30 -20 L30 -32 M-30 8 L30 -4 M-30 36 L30 24" stroke="#8a2a20" strokeWidth={5} /><path d={`M34 -10 Q120 ${-60 + 20 * v} 170 50`} stroke="#c8392b" strokeWidth={6} fill="none" /></g>
  </g>
</V>; };

// ---------------------------------------------------------------- P14 — pra quem não tinha (entrega + abraço)
const p14 = (a: number) => { const k = suave(a, C.p14, M.tinha - 0.05), ab = a >= M.tinha + 0.1, tx = lerp(840, 1150, k), v = VIUVAS34[0]; return <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    <Ps id="p2d14" a={a} k={2} x={ab ? lerp(770, 930, suave(a, M.tinha + 0.1, M.tinha + 0.4)) : 770} y={1400} s={3.0} {...DORCAS34} expr="sorri" vira={0.6} incl={ab ? 9 : 0} maoE={ab ? [70, -170] : [(tx - 150 - 770) / 3, -170]} maoD={ab ? [134, -198] : [(tx - 90 - 770) / 3, -200]} />
    <Ps id="p2v14" a={a} k={3} x={1340} y={1400} s={3.0} {...v} tunica="#b9a58a" expr={ab ? "sorri" : "triste"} vira={-0.6} incl={ab ? -9 : 0} maoE={ab ? [-106, -170] : [-44, -150]} maoD={ab ? [-40, -130] : [44, -150]} />
    <g transform={`translate(${ab ? 1190 : tx} ${ab ? 915 : lerp(760, 830, k)}) scale(${ab ? 0.95 : 1})`}><Tunica34 cor="#f2c063" /></g>
    <Ov id="p2o14" a={a} k={1} x={280} y={1260} s={2.2} expr={ab ? "ri" : "doce"} vira={0.6} olho={[22, -8]} maoE={ab ? [-56, -170] : [-20, -110]} maoD={ab ? [56, -170] : [40, -110]} />
  </g>
  {ab && [[1060, 420], [1180, 340], [960, 350]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y - 90 * k01(a, M.tinha + 0.1 + i * 0.12, M.tinha + 1)}) scale(${salta(a, M.tinha + 0.1 + i * 0.12, 0.25) * (1.3 - i * 0.2)})`} d="M0 30 C-58 -6 -46 -52 -18 -46 Q0 -42 0 -22 Q0 -42 18 -46 C46 -52 58 -6 0 30 Z" fill="#e2705a" {...J27} strokeWidth={6} />)}
</V>; };

// ---------------------------------------------------------------- P15 — quando ela morreu (a cadeira dela, a costura parada, sol)
const p15 = (a: number) => { const u = suave(a, C.p15, C.p16); return <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1160 1000) scale(1.25)"><path d="M-170 -470 L170 -470 L160 -190 L-160 -190 Z" fill="#c98a54" {...J27} strokeWidth={7} /><path d="M-90 -450 L-90 -210 M0 -450 L0 -210 M90 -450 L90 -210" stroke="#9c6338" strokeWidth={22} /><path d="M-200 -200 L200 -200 L190 -150 L-190 -150 Z" fill="#b97a48" {...J27} strokeWidth={7} />{[-165, 165].map((x) => <path key={x} d={`M${x - 16} -150 L${x + 16} -150 L${x + 12} 40 L${x - 12} 40 Z`} fill="#9c6338" {...J27} />)}
      <path d="M-150 -236 Q0 -262 140 -226 L170 -60 Q60 -30 40 -90 L-130 -180 Z" fill="#7fb3c8" {...J27} strokeWidth={6} /><path d="M-60 -200 q60 30 130 40" stroke="#fffaf0" strokeWidth={6} strokeDasharray="14 10" fill="none" /></g>
    <Agulha2 x={1100} y={730} fio={[1300, 880]} rot={-62} />
    <Pilha x={1660} y={1040} n={3} s={1.15} />
    <Ov id="p2o15" a={a} k={1} x={lerp(520, 660, u)} y={1290} s={2.6} expr="triste" vira={0.5} olho={[18, 4]} incl={8} orelha={0.6} maoE={[-20, -112]} maoD={[118, -128]} />
  </g>
  <Brilhos a={a} pts={[[780, 300, 26], [860, 520, 20], [700, 180, 22]]} />
</V>; };

// ---------------------------------------------------------------- P16 — a casa encheu de viúva, chorando
const VX = [440, 800, 1180, 1550];
const p16 = (a: number) => <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    {VIUVAS34.map((v, i) => { const t = C.p16 + 0.05 + i * 0.27, e = O(k01(a, t, t + 0.4)), x = lerp(i < 2 ? -250 : 2200, VX[i], e); return <Ps key={i} id={`p2v16${i}`} a={a} k={i + 1} x={x} y={1290 + (i % 2) * 50 - (e < 1 ? 16 * abs(s_(a * 14)) : 0)} s={2.5} {...v} expr="chora" lagrima={1} vira={i < 2 ? 0.35 : -0.35} incl={i < 2 ? 5 : -5} maoE={i % 2 ? [-24, -236] : [-60, -130]} maoD={i % 2 ? [60, -130] : [24, -236]} />; })}
    <Ov id="p2o16" a={a} k={1} x={980} y={1300} s={1.9} expr="triste" orelha={0.6} vira={s_(a * 2.4) * 0.6} olho={[14 * s_(a * 2.4), -8]} maoE={[-84, -140]} maoD={[84, -140]} />
  </g>
  {VX.map((x, i) => a > C.p16 + 0.5 + i * 0.27 && <Lagrima key={i} x={x + (i < 2 ? 70 : -70)} y={570 + (i % 2) * 50} a={a} f={i * 0.3} s={1.5} />)}
  <Ref26 x={1540} y={150} txt="ATOS 9:39" s={1.15 * salta(a, M.viuva - 0.1, 0.3)} rot={2} />
</V>;

// ---------------------------------------------------------------- P17 — mostrando a roupa que ela fez
const CORES = ["#7fb3c8", "#e2705a", "#f2c94c", "#b98bb0"];
const p17 = (a: number) => <V>
  <Janela a={a} />
  <g filter="url(#t2)">
    {VIUVAS34.map((v, i) => { const t = M.mostrando - 0.05 + i * 0.22, u = salta(a, t, 0.3, 1.5), x = [310, 750, 1180, 1620][i], y = 1310 + (i % 2) * 30, s = 2.45, mao = lerp(-130, -214, u); return <g key={i}><Ps id={`p2v17${i}`} a={a} k={i + 1} x={x} y={y} s={s} {...v} expr={a > M.fez - 0.15 ? "sorri" : "chora"} lagrima={1} vira={0} incl={(i % 2 ? -4 : 4)} maoE={[-52, mao]} maoD={[52, mao]} />
      <g transform={`translate(${x} ${y + mao * s - 4}) rotate(${3 * s_(a * 6 + i)}) scale(${lerp(0.7, 1.12, u)})`}><Tunica34 cor={CORES[i]} coracao={i !== 2} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={x + l * 61 * s} cy={y + mao * s} r={29} fill={v.pele} {...J27} />)}</g>; })}
    <Ov id="p2o17" a={a} k={1} x={965} y={1190} s={1.5} expr="doce" maoE={[-44, -118]} maoD={[44, -118]} />
    <g transform="translate(965 1018) scale(0.5)"><Tunica34 cor="#9fbf7a" /></g>
  </g>
  <Brilhos a={a} pts={[[500, 260, 30], [960, 200, 36], [1420, 250, 30]]} />
</V>;

// ---------------------------------------------------------------- P18 — ninguém mostrou o que ela guardou (baú vazio)
const p18 = (a: number) => { const ab = salta(a, M.guard2 - 0.55, 0.35, 1.3); return <V>
  <Sala33 janela={null} cor={["#e2dccd", "#d5cdb9"]} />
  <rect x={-200} y={880} width={2400} height={500} fill="#cbb98f" /><path d="M-200 880 L2200 880" stroke={L} strokeWidth={6} />
  <g filter="url(#t2)">
    <g transform="translate(1180 960)"><Bau2 s={1.6} abre={ab} /></g>
    {[[840, 520], [1520, 470]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M-40 0 Q0 -30 40 0 M-24 24 Q0 6 24 24" stroke={L} strokeWidth={5} fill="none" opacity={0.3} />)}
    <g transform={`translate(1180 ${lerp(640, 470, k01(a, M.guard2 - 0.2, M.guard2 + 0.6)) + 16 * s_(a * 9)}) scale(${salta(a, M.guard2 - 0.25, 0.25)})`}><ellipse cx={-24} rx={26} ry={15} fill="#d8cdbd" {...J27} transform="rotate(-30 -24 0)" /><ellipse cx={24} rx={26} ry={15} fill="#d8cdbd" {...J27} transform="rotate(30 24 0)" /><ellipse rx={9} ry={26} fill="#8a7460" {...J27} /></g>
    <Ov id="p2o18" a={a} k={1} x={480} y={1260} s={2.55} expr={a > M.guard2 - 0.2 ? "surpresa" : "feliz"} vira={0.6} olho={[22, a > M.guard2 ? -12 : 4]} incl={a > M.guard2 ? 0 : 9} maoE={a > M.guard2 ? [-112, -150] : [-40, -100]} maoD={[120, -156]} />
  </g>
</V>; };

// ---------------------------------------------------------------- P19 — mostraram o que ela deu
const p19 = (a: number) => <V>
  <FundoRaios a={a} cx={960} cy={520} /><Sol a={a} x={960} y={430} r={800} op={0.75} />
  <g filter="url(#t2)">
    {[[300, 0], [740, 1], [1180, 2], [1620, 3]].map(([x, i]) => { const u = salta(a, C.p19 + i * 0.09, 0.35, 1.5), y = lerp(1100, 470 - (i === 1 || i === 2 ? 70 : 0), u) + 10 * s_(a * 5 + i), pele = VIUVAS34[i].pele!; return <g key={i}>
      {[-1, 1].map((l) => <g key={l}><path d={`M${x + l * 170} 1200 Q${x + l * 190} ${y + 260} ${x + l * 126} ${y + 70}`} stroke={L} strokeWidth={66} fill="none" strokeLinecap="round" /><path d={`M${x + l * 170} 1200 Q${x + l * 190} ${y + 260} ${x + l * 126} ${y + 70}`} stroke={VIUVAS34[i].tunica} strokeWidth={54} fill="none" strokeLinecap="round" /></g>)}
      <g transform={`translate(${x} ${y}) rotate(${4 * s_(a * 4 + i)})`}><Tunica34 s={1.42} cor={CORES[i]} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={x + l * 130} cy={y + 68} r={32} fill={pele} {...J27} />)}</g>; })}
    <Ov id="p2o19" a={a} k={1} x={960} y={1270} s={2.2} expr="ri" pulo={26 * abs(s_(a * 7))} maoE={[-108, -212]} maoD={[108, -212]} />
  </g>
  <Brilhos a={a} pts={[[140, 260, 36], [520, 200, 28], [1400, 180, 32], [1800, 300, 38]]} />
</V>;

// ---------------------------------------------------------------- P20 — Pedro orou
const Quarto: React.FC<{ a: number; l?: number }> = ({ a, l = 0.7 }) => <><Sala33 janela={null} cor={["#f6e3bd", "#eed4a0"]} /><g filter="url(#t2)" transform="translate(1530 360)"><rect x={-190} y={-220} width={380} height={400} fill="#bfe0ec" {...J27} strokeWidth={10} /><circle cx={60} cy={-100} r={56} fill="#ffe08a" {...J27} /><path d="M0 -220 L0 180 M-190 -20 L190 -20" stroke={L} strokeWidth={10} /><path d="M-222 200 L222 200" stroke="#9c6338" strokeWidth={28} strokeLinecap="round" /></g>
  <path d="M1360 160 L1700 160 L1240 1200 L380 1200 Z" fill="#fff3b0" opacity={0.45 * l} /><Sol a={a} x={1500} y={340} r={480} op={0.6 * l} /><rect x={-200} y={900} width={2400} height={500} fill="#d9a566" /><path d="M-200 900 L2200 900" stroke={L} strokeWidth={6} /></>;
const p20 = (a: number) => <V>
  <Quarto a={a} l={suave(a, M.orou - 0.3, M.orou + 0.5) * 0.7 + 0.4} />
  <g filter="url(#t2)">
    <g transform="translate(1180 800) scale(0.95)"><CamaFundo2 />
      <g transform="translate(-60 -52) rotate(-90) translate(0 200)"><Ps id="p2d20" a={a} k={2} x={0} y={0} s={1.5} {...DORCAS34} expr="olhos-fechados" maoE={[-20, -170]} maoD={[20, -170]} /></g>
      <CamaFrente2 topo={-90} /></g>
    <Ps id="p2p20" a={a} k={3} x={520} y={1370} s={2.55} {...PEDRO34} expr="olhos-fechados" vira={0.6} incl={10} maoE={[30, -176]} maoD={[62, -180]} />
    <path d="M360 1010 Q520 950 690 1020 Q720 1100 600 1120 L400 1110 Q320 1090 360 1010 Z" fill="#d9a566" {...J27} strokeWidth={6} />
    <Ov id="p2o20" a={a} k={1} x={230} y={1180} s={1.8} expr="reza" vira={0.6} olho={[12, 0]} />
  </g>
  <Brilhos a={a} pts={[[1100, 300, 24], [900, 430, 30], [1260, 480, 20]]} />
</V>;

// ---------------------------------------------------------------- P21 — Dorcas abriu os olhos, viva!
const p21 = (a: number) => { const ab = a >= M.abriu + 0.12, sobe = salta(a, M.olhos - 0.04, 0.4, 1.4), viva = a >= ACORDA, rot = lerp(-90, 0, sobe); return <V>
  <Quarto a={a} l={viva ? 1.2 : 0.8} />
  {viva && <g transform="translate(960 500)" opacity={0.6}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0 L-60 -1400 L60 -1400 Z" fill="#ffe9a0" transform={`rotate(${i * 22.5 + a * 14})`} />)}</g>}
  <g filter="url(#t2)">
    {viva && VIUVAS34.map((v, i) => { const x = [180, 440, 1520, 1780][i], u = salta(a, ACORDA - 0.06 + i * 0.03, 0.25); return <Ps key={i} id={`p2v21${i}`} a={a} k={i + 1} x={x} y={lerp(1800, 1260 + (i % 2) * 40, u) - 80 * abs(s_((a - ACORDA) * 8 + i))} s={2.0} {...v} expr="clama" boca={1} vira={i < 2 ? 0.4 : -0.4} maoE={[-112, -296]} maoD={[112, -296]} />; })}
    <g transform="translate(1000 830) scale(1.2)"><CamaFundo2 />
      <g transform={`translate(${lerp(-60, -90, sobe)} ${lerp(-52, -20, sobe)}) rotate(${rot}) translate(0 ${lerp(230, 190, sobe)})`}><Ps id="p2d21" a={a} k={2} x={0} y={0} s={lerp(1.7, 2.1, sobe)} {...DORCAS34} expr={ab ? (a > M.olhos + 0.25 ? "sorri" : "calmo") : "olhos-fechados"} maoE={viva ? [-112, -290] : [-30, -150]} maoD={viva ? [112, -290] : [30, -150]} /></g>
      <CamaFrente2 topo={-80} /></g>
    <Ov id="p2o21" a={a} k={1} x={830} y={1290} s={1.7} expr={viva ? "ri" : ab ? "surpresa" : "reza"} pulo={viva ? 70 * abs(s_((a - ACORDA) * 8)) : 0} vira={-0.4} olho={[-14, -16]} maoE={viva ? [-108, -210] : [-10, -100]} maoD={viva ? [108, -210] : [10, -100]} />
  </g>
  {viva && <Impacto a={a} de={ACORDA} x={960} y={260} r={520} n={16} />}
  <Brilhos a={a} pts={viva ? [[300, 240, 40], [700, 130, 30], [1250, 150, 40], [1640, 260, 34], [960, 90, 28]] : []} />
</V>; };

// ---------------------------------------------------------------- P22 — isso não compra o céu
const p22 = (a: number) => { const emp = suave(a, M.nao - 0.12, M.nao + 0.12), dx = lerp(a < M.nao - 0.12 ? lerp(1400, 1120, suave(a, C.p22, M.nao - 0.3)) : 1120, 1380, emp); return <V>
  <Ceu32 a={a} /><g transform="translate(300 930)" filter="url(#t2)"><PortaCeu s={0.85} a={a} /></g><ChaoNuvem y={930} a={a} />
  <g filter="url(#t2)">
    <Ov id="p2o22" a={a} k={1} x={740} y={1030} s={2.45} expr={a > M.nao - 0.12 ? "firme" : "feliz"} vira={0.5} olho={[20, 0]} incl={a > M.nao ? 6 * s_((a - M.nao) * 9) : 0} maoE={[-70, -120]} maoD={[lerp(100, 126, emp), -150]} />
    <g transform="translate(800 1160)"><Balcao34 s={1.2} /></g>
    <Tio id="p2t22" a={a} x={1600} y={1390} s={2.8} expr={a > M.nao ? "espanto" : "sorri"} vira={-0.6} maoE={[(dx + 80 - 1600) / 2.8, -225]} maoD={[50, -130]} />
    <g transform={`translate(${dx} 778)`}><Dinheiro34 s={1.05} /></g>
  </g>
  {a >= M.nao + 0.05 && <g transform={`translate(1190 330) scale(${salta(a, M.nao + 0.05, 0.25, 2)}) rotate(-8)`} filter="url(#t2)"><circle r={110} fill="#fffaf0" stroke="#c8392b" strokeWidth={24} /><text y={38} fontFamily={FONTE.titulo} fontSize={104} fill={L} textAnchor="middle">R$</text><path d="M-74 -74 L74 74" stroke="#c8392b" strokeWidth={24} /></g>}
</V>; };

// ---------------------------------------------------------------- P23 — quem pagou a entrada foi Jesus
const p23 = (a: number) => { const sai = salta(a, M.quem2 - 0.02, 0.35, 1.3), pg = k01(a, M.pagou - 0.05, M.pagou + 0.1); return <V>
  <FundoRaios a={a} cx={1360} cy={520} /><Sol a={a} x={1360} y={520} r={720} op={0.8} /><ChaoNuvem y={940} a={a} />
  <g filter="url(#t2)">
    <Ps id="p2j23" a={a} k={2} x={1400} y={1450} s={3.25} {...JESUS2} expr="sorri" vira={-0.3} maoE={[-132, -170]} maoD={[30, -150]} />
    <g transform={`translate(${lerp(1100, 800, sai)} ${lerp(900, 640, sai)}) scale(${lerp(0.2, 1.05, sai)})`}><Bilhete2 rot={-5} pago={pg} /></g>
    <Ov id="p2o23" a={a} k={1} x={330} y={1290} s={2.5} expr={a > M.jesus - 0.1 ? "ri" : "surpresa"} vira={0.5} olho={[20, -12]} pulo={a > M.jesus ? 20 * abs(s_((a - M.jesus) * 9)) : 0} maoE={[-40, -110]} maoD={[112, -184]} />
  </g>
  {pg >= 1 && <Impacto a={a} de={M.pagou + 0.1} x={865} y={665} r={300} n={12} />}
  <Brilhos a={a} pts={[[480, 300, 30], [1080, 260, 36], [1780, 380, 34], [1800, 780, 26]]} />
</V>; };

// ---------------------------------------------------------------- P24 — o que você dá...
const p24 = (a: number) => { const vai = suave(a, M.da - 0.25, M.da + 0.15), [gx, gy] = arco(a, M.da - 0.25, M.da + 0.15, [700, 760], [1180, 640], 150); return <V>
  <Ceu32 a={a} /><g transform="translate(1760 560)" filter="url(#t2)"><PortaCeu s={0.55} a={a} /></g><ChaoNuvem y={990} a={a} />
  <g filter="url(#t2)">
    <Trilho2 a={a} x0={950} y0={790} x1={1980} y1={520} />
    <Rafa id="p2r24" a={a} x={460} y={1360} s={2.75} expr="sorri" vira={0.6} maoE={vai < 0.5 ? [40, -176] : [-30, -140]} maoD={vai < 0.5 ? [88, -214] : [118, -230]} />
    <g transform={`translate(${gx} ${gy}) rotate(${-14 * vai}) scale(1.05)`}><Presente2 /></g>
    <Ov id="p2o24" a={a} k={1} x={1180} y={1280} s={2.2} expr="ri" vira={-0.3} olho={[-10, -16]} maoE={[-108, -190]} maoD={[80, -200]} />
  </g>
  <Brilhos a={a} pts={[[1300, 330, 26], [1060, 250, 30]]} />
</V>; };

// ---------------------------------------------------------------- P25 — vai na frente e te espera lá
const p25 = (a: number) => { const u = suave(a, C.p25, M.espera - 0.05), x = lerp(360, 1010, u), y = lerp(760, 560, u), chegou = a >= M.espera - 0.05, z = suave(a, M.espera - 0.05, M.la); return <V>
  <Ceu32 a={a} quente={false} /><Sol a={a} x={1150} y={480} r={820} op={0.9} />
  <g filter="url(#t2)"><g transform="translate(1180 800)"><PortaCeu s={0.92} a={a} /></g></g>
  <ChaoNuvem y={890} a={a} />
  <g filter="url(#t2)">
    <Trilho2 a={a} x0={-80} y0={1010} x1={1030} y1={690} />
    <g transform={`translate(${x} ${y - (chegou ? 14 * abs(s_((a - M.espera) * 6)) * Math.exp(-(a - M.espera)) : 0)}) rotate(${chegou ? 0 : -16}) scale(${1.05 + 0.1 * z})`}><Presente2 /></g>
    <Ps id="p2j25" a={a} k={2} x={1610} y={1340} s={2.6} {...JESUS2} expr="sorri" vira={-0.6} maoE={chegou ? [-126, -190] : [-70, -140]} maoD={[46, -140]} />
    <Ov id="p2o25" a={a} k={1} x={420} y={1330} s={2.1} expr={chegou ? "feliz" : "surpresa"} vira={0.6} olho={[20, -14]} maoE={[-60, -96]} maoD={chegou ? [104 + 14 * s_(a * 9), -216] : [110, -160]} />
  </g>
  <g transform={`translate(720 300) scale(${salta(a, M.espera, 0.3, 1.6)}) rotate(-4)`} filter="url(#t2)"><path d="M-300 -76 L260 -76 L340 0 L260 76 L-300 76 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><circle cx={260} r={16} fill="#f2c94c" {...J27} /><text x={-30} y={30} fontFamily={FONTE.titulo} fontSize={88} fill="#c8392b" textAnchor="middle">É SEU!</text></g>
  <Brilhos a={a} pts={chegou ? [[860, 420, 34], [1200, 330, 30], [1160, 640, 26], [820, 640, 28], [1420, 260, 36]] : [[1420, 260, 30]]} />
</V>; };

export const PLANOS_2: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: p1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: p2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: p3 },
  { de: C.p4, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: p4 },
  { de: C.p5, cam: push(1.06, 1.0, 960, 640, 960, 540), cena: p5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: p6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: p7 },
  { de: C.p8, cam: push(1.05, 1.0, 960, 580, 960, 540), cena: p8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: p9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: p10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: p11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: p12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 960, 640), cena: p13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 1060, 600), cena: p14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: p15 },
  { de: C.p16, cam: push(1.0, 1.04, 960, 540, 960, 600), cena: p16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: p17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: p18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 960, 500), cena: p19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 800, 620), cena: p20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 960, 600), tremor: (a) => tremor(a, [ACORDA + 0.02], 12, 0.3), cena: p21 },
  { de: C.p22, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: p22 },
  { de: C.p23, cam: push(1.0, 1.06, 960, 540, 1000, 600), cena: p23 },
  { de: C.p24, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: p24 },
  { de: C.p25, cam: push(1.0, 1.07, 960, 540, 1100, 520), cena: p25 },
];
export const APOIO_2: Ap[] = [
  { t: M.leva - 0.05, txt: "O QUE VOCÊ *DEU*", ate: T.I1b - 0.15 }, { t: M.tanto - 0.05, txt: "COLHEU *DEMAIS*", ate: M.ai - 0.15 }, { t: M.derrubar - 0.05, txt: "DERRUBAR *TUDO*", ate: T.I1c - 0.15 },
  { t: M.muitos - 0.05, txt: "PRA MUITOS *ANOS*", ate: T.I1d - 0.15 }, { t: M.ultima - 0.05, txt: "A *ÚLTIMA* NOITE", ate: M.vai - 0.15 }, { t: M.cost - 0.05, txt: "ELA *COSTURAVA*", ate: M.quando - 0.15 }, { t: M.roupa - 0.05, txt: "A ROUPA QUE *ELA FEZ*", ate: T.I1f - 0.15 },
  { t: M.guard2 - 0.55, txt: "O QUE ELA *GUARDOU?*", ate: M.mostr - 0.15 }, { t: M.deu2 - 0.3, txt: "O QUE ELA *DEU*", ate: M.ai2 - 0.15 }, { t: M.orou - 0.3, txt: "PEDRO *OROU*", ate: M.dorc2 - 0.15 }, { t: M.viva - 0.05, txt: "*VIVA!*", ate: T.I1g - 0.15 },
  { t: M.compra - 0.05, txt: "ISSO NÃO *COMPRA* O CÉU", ate: M.quem2 - 0.15 }, { t: M.jesus - 0.05, txt: "QUEM PAGOU FOI *JESUS*", ate: M.so2 - 0.15 }, { t: M.frente - 0.05, txt: "VAI NA *FRENTE*", ate: M.espera - 0.15 }, { t: M.espera, txt: "E TE ESPERA *LÁ*", ate: INI.cta - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: M.leva - 0.05, sfx: "boing", forca: 0.35 }, { t: M.leva + 0.12, sfx: "whoosh", forca: 0.4 }, { t: DEU, sfx: "carimbo", forca: 0.55 }, { t: C.p2 + 0.35, sfx: "pop", forca: 0.3 }, { t: M.mais, sfx: "baque", forca: 0.3 }, { t: M.guardar, sfx: "baque", forca: 0.4 },
  { t: CAI, sfx: "baque", forca: 0.55 }, { t: CAI + 0.15, sfx: "papel_arranca", forca: 0.5 }, { t: C.p5, sfx: "whoosh", forca: 0.45 }, { t: M.maior, sfx: "tum", forca: 0.55 }, { t: M.descansa - 0.08, sfx: "pop", forca: 0.3 }, { t: M.come, sfx: "mastigar", forca: 0.35 }, { t: M.bebe, sfx: "tilintar", forca: 0.4 }, { t: M.muitos, sfx: "pagina", forca: 0.4 },
  { t: C.p9 + 0.1, sfx: "ding", forca: 0.45 }, { t: M.ultima - 0.1, sfx: "pop", forca: 0.35 }, { t: M.deus, sfx: "luz", forca: 0.45 }, { t: M.ficar + 0.04, sfx: "tum", forca: 0.55 },
  { t: M.dorcas, sfx: "pop", forca: 0.35 }, { t: M.cost, sfx: "pano", forca: 0.35 }, { t: M.tinha + 0.1, sfx: "abraco", forca: 0.45 }, { t: C.p16, sfx: "porta", forca: 0.4 }, ...[0, 1, 2, 3].map((i) => ({ t: M.mostrando - 0.05 + i * 0.22, sfx: "pano", forca: 0.3 })),
  { t: M.guard2 - 0.5, sfx: "porta", forca: 0.3 }, { t: M.mostr, sfx: "coral_brilho", forca: 0.4 }, { t: M.orou, sfx: "luz", forca: 0.35 }, { t: M.abriu + 0.12, sfx: "ding", forca: 0.45 }, { t: ACORDA, sfx: "sinos_alegria", forca: 0.55 },
  { t: M.nao, sfx: "boing", forca: 0.4 }, { t: M.pagou + 0.05, sfx: "carimbo", forca: 0.5 }, { t: M.jesus, sfx: "coral_brilho", forca: 0.4 }, { t: M.da - 0.2, sfx: "whoosh", forca: 0.35 }, { t: M.espera, sfx: "sino", forca: 0.45 },
];
