// Ep. 28 — PARTE 1: gancho (H1–H4). Quadro 0: as três coroas voam da cabeça dos "reis" com um tapa da ovelha.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { BibliaGrande, CampoBelem28, Folha26, FundoRaios, J27, Lupa26, MAGOS, Placa, Presente28, Presepio28, SalaVo28, Vo } from "./kit28";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  tres: w("H1", "Três"), nao: w("H1", "não"), eram: w("H1", "três", 2), nem: w("H1", "Nem"), reis: w("H1", "reis", 2), ta: w("H1", "Tá"), mat: w("H1", "Mateus"), um: w("H1", "um"),
  voce: w("H2", "Você"), igual: w("H2", "igualzinho"), pres: w("H2", "presépio"), esq: w("H2", "Esquece"),
  coisas: w("H3", "coisas"), bib: w("H3", "Bíblia"), seg: w("H3", "segunda"), avo: w("H3", "avó"), brig: w("H3", "brigar"),
  qta: w("H4", "quarta"), bib4: w("H4", "Bíblia"), falta: w("H4", "falta"), vai: w("H4", "Vai"), olhar: w("H4", "olhar"),
};
const HIT = D(M.esq + 0.16);
const C = { p2: D(M.nao - 0.1), p3: D(M.ta - 0.06), p4: D(T.H2 - 0.06), p5: D(M.pres - 0.3), p6: D(M.esq - 0.06), p7: D(T.H3 - 0.06), p8: D(M.seg - 0.32), p9: D(T.H4 - 0.06), p10: D(M.falta - 0.18) };

/** COROA de rei solta; ~150 de largura, base em y=0 */
export const Coroa28: React.FC<{ s?: number; rot?: number; cor?: string }> = ({ s = 1, rot = 0, cor = "#e2705a" }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-74 0 L-86 -92 L-40 -48 L0 -112 L40 -48 L86 -92 L74 0 Q0 18 -74 0 Z" fill="#f6c945" {...J27} strokeWidth={6} /><path d="M-72 -14 Q0 6 72 -14" fill="none" stroke="#e0a52f" strokeWidth={10} />{[-86, 0, 86].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? -116 : -96} r={11} fill={cor} {...J27} strokeWidth={4} />)}<circle cy={-30} r={13} fill={cor} {...J27} strokeWidth={4} /><path d="M-62 -58 L-54 -22" stroke="#fff3c4" strokeWidth={7} strokeLinecap="round" /></g>;
const semCoroa = (i: number) => ({ ...MAGOS[i], cabeca: "nenhum" as const, cabeloTipo: "curto" as const });

// ---------------------------------------------------------------- P1 — QUADRO 0: as coroas voam
const X3 = [430, 960, 1490], COR3 = ["#6f93b8", "#e2705a", "#6fab69"];
const cena1 = (a: number) => {
  const u = k01(a, -0.32, C.p2 + 0.25), bate = pulso(a, [0, M.tres + 0.5], 6);
  return <V>
    <CampoBelem28 id="g1" a={a} />
    <g filter="url(#t2)">
      {X3.map((x, i) => <Ps key={i} id={`g1r${i}`} a={a} k={i + 2} x={x + (i - 1) * 8 * bate} y={1430 + (i === 1 ? -50 : 0)} s={2.72} {...semCoroa(i)} expr="espanto" vira={[0.4, 0, -0.4][i]} olho={[[4, -9], [0, -10], [-4, -9]][i] as [number, number]} incl={(i - 1) * -3 + 2 * s_(a * 6 + i)} maoE={[-86, -258 + 7 * s_(a * 15 + i)]} maoD={[86, -258 + 7 * s_(a * 15 + i + 2)]} />)}
      {X3.map((x, i) => { const y = 545 - (i === 1 ? 50 : 0) - 96 * 4 * u * (1 - u); return <g key={i} transform={`translate(${x + (i === 1 ? 150 : (i - 1) * 190) * u + 20 * s_(a * 3 + i)} ${y})`}><Coroa28 s={1.32} rot={(i - 1) * 26 + 34 * s_(a * 3.4 + i * 1.3)} cor={COR3[i]} /></g>; })}
      <Ov id="g1o" a={a} k={1} x={700} y={1270} s={1.95} expr="surpresa" vira={0.2} olho={[6, -20]} pulo={14 * abs(s_(a * 7))} maoE={[-72, -190 + 8 * s_(a * 14)]} maoD={[82, -206 + 8 * s_(a * 14 + 1)]} />
    </g>
    <Placa x={960} y={150} w={1420} rot={-1.2 + 0.3 * s_(a * 2)} linhas={[["TRÊS *REIS* MAGOS?", 176]]} s={0.98 + 0.05 * pulso(a, [M.tres, M.tres + 0.55], 6)} />
  </V>;
};
// ---------------------------------------------------------------- P2 — nem três, nem reis: aparecem mais magos e as coroas caem na ovelha
const cena2 = (a: number) => {
  const n = (t: number) => salta(a, t, 0.32, 1.4), cai = Easing.in(Easing.quad)(k01(a, M.reis - 0.34, M.reis + 0.06)), pe = a > M.reis + 0.06, ps = pulso(a, [M.reis + 0.06], 6);
  const extra: [number, number, number, number, number][] = [[210, 1130, 2.0, 3, M.eram - 0.1], [1720, 1130, 2.0, 4, M.eram + 0.08], [610, 1080, 1.8, 1, M.eram + 0.26], [1330, 1080, 1.8, 0, M.eram + 0.42]];
  return <V>
    <CampoBelem28 id="g2" a={a} />
    <g filter="url(#t2)">
      {extra.map(([x, y, s, i, t], q) => n(t) > 0 && <g key={q} transform={`translate(0 ${(1 - n(t)) * 700})`}><Ps id={`g2e${q}`} a={a} k={q + 5} x={x} y={y} s={s} {...MAGOS[i]} expr="sorri" maoE={[-44, -130]} maoD={[80, -236 + 10 * s_(a * 12 + q)]} vira={x < 960 ? 0.4 : -0.4} /></g>)}
      {[470, 1450].map((x, i) => <Ps key={x} id={`g2r${i}`} a={a} k={i + 2} x={x} y={1360} s={2.5} {...MAGOS[i ? 2 : 0]} expr={pe ? "sorri" : "calmo"} vira={i ? -0.6 : 0.6} olho={[i ? -8 : 8, 4]} maoE={[-52, -140]} maoD={[52, -140]} />)}
      <Ov id="g2o" a={a} k={1} x={960} y={1270} s={2.75} ss={amassa(a, [M.reis + 0.08], 0.16, 0.4)} expr={pe ? "surpresa" : "doce"} olho={[0, pe ? -18 : 0]} maoE={pe ? [-86, -196] : [-58, -96]} maoD={pe ? [86, -196] : [70, -150 + 8 * s_(a * 13)]} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${960 + (i - 1) * 12} ${lerp(-260 - i * 210, 486 - i * 104, k01(cai, i * 0.08, 0.84 + i * 0.08)) + 8 * ps}) rotate(${(i - 1) * 7 + (pe ? 5 * s_(a * 9 + i) : 0)})`}><Coroa28 s={1.35} cor={COR3[i]} /></g>)}
    </g>
    {pe && <Impacto a={a} de={M.reis + 0.06} x={960} y={420} r={300} n={12} />}
    {a < M.nem - 0.08 ? <Placa x={960} y={164} w={960} rot={1.2} linhas={[["*NÃO* DIZ TRÊS", 168]]} s={salta(a, M.eram - 0.3, 0.24)} /> : <Placa x={1480} y={164} w={760} rot={1.6} linhas={[["NEM *REIS*", 176]]} s={salta(a, M.reis - 0.2, 0.24)} />}
  </V>;
};
// ---------------------------------------------------------------- P3 — Mateus 2:1
const cena3 = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p3 - 0.08, C.p3 + 0.32)), m1 = suave(a, M.mat, M.mat + 0.5), m2 = suave(a, M.um - 0.25, M.um + 0.2), lu = suave(a, M.mat - 0.1, M.um + 0.1);
  return <V>
    <FundoRaios a={a} cx={1200} cy={540} /><ellipse cx={1200} cy={560} rx={900} ry={620} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <g transform={`translate(1220 ${lerp(1500, 548, ent)})`}><Folha26 titulo="MATEUS 2:1" linhas={[{ txt: "*UNS MAGOS*", tam: 170, m: m1 }, { txt: "VIERAM DO", tam: 112 }, { txt: "*ORIENTE*", tam: 150, m: m2 }]} h={880} w={1100} rot={1} /></g>
    <g filter="url(#t2)"><Ov id="g3o" a={a} k={2} x={330} y={1240} s={2.95} expr={a > M.um ? "surpresa" : "doce"} vira={0.5} olho={[18, lerp(-10, 6, lu)]} incl={3 + 2 * s_(a * 2.6)} maoE={[-62, -84]} maoD={[108, lerp(-190, -160, lu)]} />
      <g transform={`translate(${330 + 108 * 2.95 + 200} ${1240 + lerp(-190, -160, lu) * 2.95 - 150}) scale(-1 1)`}><Lupa26 s={0.8} rot={-4 + 6 * lu} /></g></g>
  </V>;
};
// ---------------------------------------------------------------- P4/P5 — o presépio da sala
const sala = (a: number, id: string, soFundo = false) => <V>
  <SalaVo28 a={a} id={`${id}s`} />
  <g transform="translate(780 744)" filter="url(#t2)"><Presepio28 id={`${id}p`} a={a} s={1.0} /></g>
  {!soFundo && <g filter="url(#t2)"><Vo id={`${id}v`} a={a} k={3} x={1560} y={1390} s={2.7} esp expr="sorri" vira={0.4} incl={3 * s_(a * 2.4)} maoE={[-34, -150]} maoD={[96, -206 + 10 * s_(a * 4)]} />
    <Ov id={`${id}o`} a={a} k={1} x={210} y={1240} s={2.3} expr="feliz" vira={0.6} olho={[22, -10]} incl={4 * s_(a * 3)} maoE={[-50, -90]} maoD={[96, -190 + 10 * s_(a * 6)]} /></g>}
</V>;
const cena4 = (a: number) => sala(a, "g4");
const cena5 = (a: number) => { const g = salta(a, M.pres - 0.05, 0.3); return <V>
  <g transform="translate(-540 -560) scale(1.9)"><SalaVo28 a={a} id="g5s" arvore={false} /></g>
  <g transform="translate(990 950)" filter="url(#t2)"><Presepio28 id="g5p" a={a} s={1.52} /></g>
  <g filter="url(#t2)"><Ov id="g5o" a={a} k={2} x={1700} y={1290} s={2.6} expr={g > 0 ? "ri" : "feliz"} esp vira={0.5} olho={[20, -6]} incl={3 * s_(a * 3)} maoE={[-40, -110]} maoD={[92, -176 + 10 * s_(a * 9)]} /></g>
  <Brilhos a={a} pts={[[560, 330, 30], [1440, 360, 28], [990, 60, 34]]} />
</V>; };
// ---------------------------------------------------------------- P6 — ESQUECE!: a sala era uma folha, que a ovelha arranca
const cena6 = (a: number) => {
  const q = Easing.in(Easing.quad)(k01(a, HIT - 0.06, HIT + 0.42));
  return <V>
    <FundoRaios a={a} cx={960} cy={540} /><g transform="translate(700 980)" filter="url(#t2)"><BibliaGrande abre={1} a={a} /></g>
    <g transform={`translate(${-1500 * q} ${620 * q * q - 120 * q}) rotate(${-34 * q} 200 200)`}><rect x={-60} y={-60} width={2040} height={1200} fill="#fffaf0" /><g transform="translate(40 24) scale(0.958)"><clipPath id="g6d"><rect width={1920} height={1080} /></clipPath><g clipPath="url(#g6d)">{sala(a, "g6", true)}</g></g><rect x={40} y={24} width={1840} height={1034} fill="none" stroke={L} strokeWidth={7} /><path d="M1980 -60 L1980 1140" stroke={L} strokeWidth={9} /></g>
    {a >= HIT && <Impacto a={a} de={HIT} x={960} y={330} r={340} n={14} />}
    <g filter="url(#t2)"><Ov id="g6o" a={a} k={1} x={1640} y={1240} s={2.85} expr="firme" vira={-0.4} olho={[-12, 0]} incl={lerp(6, -12, q)} maoE={[lerp(-86, -104, q), lerp(-210, -120, q)]} maoD={[64, -110]} /></g>
    <Placa x={900} y={300} w={1260} rot={-2.4} linhas={[["*ESQUECE!*", 290]]} s={salta(a, HIT - 0.12, 0.2)} />
  </V>;
};
// ---------------------------------------------------------------- P7 — três cartões riscados
const Cartao28: React.FC<{ n: number; risco: number }> = ({ n, risco }) => <g><path d="M-210 -300 L206 -306 L212 296 L-204 302 Z" fill={["#f6d27a", "#eaa48c", "#a9d6ea"][n]} {...J27} strokeWidth={7} /><path d="M-172 -196 L170 -200 L174 258 L-168 262 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-214} fontFamily={FONTE.titulo} fontSize={104} fill={COR.tinta} textAnchor="middle">{n + 1}</text>
  {n === 0 && <g>{[-92, 0, 92].map((x, i) => <g key={x} transform={`translate(${x} ${70 - (i === 1 ? 56 : 0)})`}><Coroa28 s={0.72} cor={COR3[i]} /></g>)}<g transform="translate(-70 190) scale(0.62)"><Presente28 tipo={0} /></g><g transform="translate(12 190) scale(0.62)"><Presente28 tipo={1} /></g><g transform="translate(90 190) scale(0.62)"><Presente28 tipo={2} /></g></g>}
  {n === 1 && <g transform="translate(0 200) scale(0.42)"><path d="M-290 0 L-290 -330 L290 -330 L290 0 Z" fill="#e6c08a" {...J27} strokeWidth={9} />{[-190, -95, 0, 95, 190].map((x) => <path key={x} d={`M${x} -326 L${x} 0`} stroke={L} strokeWidth={5} opacity={0.4} />)}<path d="M-370 -318 L0 -560 L370 -318 L340 -286 L0 -512 L-340 -286 Z" fill="#c25a41" {...J27} strokeWidth={10} /><path d="M-110 0 L-110 -210 L110 -210 L110 0 Z" fill="#8a5631" {...J27} strokeWidth={9} /><path d="M-110 0 L110 -210 M110 0 L-110 -210" stroke={L} strokeWidth={8} /></g>}
  {n === 2 && <g transform="translate(0 40)"><path d="M-126 -160 L126 -160 L126 170 L-126 170 Z" fill="#fffdf6" {...J27} strokeWidth={6} /><path d="M-126 -160 L126 -160 L126 -92 L-126 -92 Z" fill="#d8392b" {...J27} strokeWidth={6} /><text y={-104} fontFamily={FONTE.titulo} fontSize={58} fill="#fffaf0" textAnchor="middle">DEZ</text><text y={112} fontFamily={FONTE.titulo} fontSize={210} fill={COR.tinta} textAnchor="middle">25</text></g>}
  {risco > 0 && <g fill="none" strokeLinecap="round">{[["M-150 -170 L150 232", k01(risco, 0, 0.5)], ["M150 -174 L-150 236", k01(risco, 0.5, 1)]].map(([d, q], i) => (q as number) > 0 && <g key={i}><path d={d as string} stroke={L} strokeWidth={50} pathLength={1} strokeDasharray={`${q} 2`} /><path d={d as string} stroke="#d8392b" strokeWidth={36} pathLength={1} strokeDasharray={`${q} 2`} /></g>)}</g>}
</g>;
const cena7 = (a: number) => { const ov = suave(a, M.bib - 0.1, M.bib + 0.9); return <V>
  <FundoRaios a={a} cx={960} cy={520} />
  <g filter="url(#t2)">{[0, 1, 2].map((n) => { const e = salta(a, C.p7 + 0.1 + n * 0.34, 0.34, 1.3), r = k01(a, M.bib - 0.12 + n * 0.32, M.bib + 0.14 + n * 0.32); return <g key={n} transform={`translate(${420 + n * 540} ${lerp(-500, 440, e)}) rotate(${(n - 1) * 2 + 2.4 * s_(a * 2.4 + n)}) scale(${1.12 + 0.06 * pulso(a, [M.bib + 0.14 + n * 0.32], 7)})`}><path d="M-100 -300 L-100 -900 M100 -300 L100 -900" stroke="#b9793f" strokeWidth={12} /><Cartao28 n={n} risco={r} /></g>; })}
    <Ov id="g7o" a={a} k={1} x={lerp(420, 1500, ov)} y={1290} s={2.1} expr={a > M.bib ? "firme" : "surpresa"} olho={[0, -18]} pulo={24 * abs(s_(a * 8)) * (ov > 0.02 && ov < 0.98 ? 1 : 0.3)} maoE={[-58, -100]} maoD={[80, -218]} objD={<g transform="rotate(18)"><path d="M0 40 L0 -120" stroke={L} strokeWidth={20} strokeLinecap="round" /><path d="M0 40 L0 -120" stroke="#d9a566" strokeWidth={12} strokeLinecap="round" /><path d="M-15 -116 L15 -116 L9 -168 Q0 -186 -9 -168 Z" fill="#d8392b" {...J27} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — a vó vai brigar
const Colher: React.FC = () => <g><path d="M0 40 L0 -150" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M0 40 L0 -150" stroke="#c98a4f" strokeWidth={15} strokeLinecap="round" /><ellipse cy={-190} rx={36} ry={50} fill="#c98a4f" {...J27} strokeWidth={5} /><ellipse cx={-4} cy={-192} rx={20} ry={32} fill="#a86b3c" /></g>;
const cena8 = (a: number) => { const br = a > M.avo - 0.1, bt = s_(a * 13), p = pulso(a, [M.avo, M.brig], 5); return <V>
  <g transform="translate(-220 -120) scale(1.2)"><SalaVo28 a={a} id="g8s" /></g>
  <g filter="url(#t2)">
    <Vo id="g8v" a={a} k={3} x={1180} y={1500 - 30 * p} s={3.35} esp expr={br ? "firme" : "calmo"} vira={0.45} olho={[8, 4]} incl={br ? 6 + 2 * bt : 0} maoE={[-52, -128]} maoD={br ? [104, -240 + 16 * bt] : [60, -130]} objD={br ? <g transform={`rotate(${-16 + 16 * bt}) scale(0.74)`}><Colher /></g> : undefined} />
    <g transform={`translate(${430 + (br ? 5 * s_(a * 40) : 0)} 0)`}><Ov id="g8o" a={a} k={1} x={0} y={1260} s={2.5} expr={br ? "medo" : "doce"} vira={0.5} olho={[20, -14]} maoE={br ? [-34, -176] : [-52, -92]} maoD={br ? [52, -182] : [62, -96]} /></g>
  </g>
  <Placa x={520} y={190} w={800} rot={-2} linhas={[["*VÓ*, CALMA!", 150]]} s={salta(a, M.brig - 0.05, 0.24)} />
</V>; };
// ---------------------------------------------------------------- P9 — a quarta tá na Bíblia
const cena9 = (a: number) => { const ab = suave(a, C.p9 + 0.1, M.qta + 0.35), g = suave(a, M.bib4 - 0.5, M.bib4 + 0.2); return <V>
  <FundoRaios a={a} cx={960} cy={620} /><ellipse cx={960} cy={560} rx={760 * g + 200} ry={520 * g + 100} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
  <g transform="translate(960 830) scale(1.25)" filter="url(#t2)"><BibliaGrande abre={ab} a={a} /></g>
  <g filter="url(#t2)"><Ov id="g9o" a={a} k={1} x={300} y={1240} s={2.7} expr={g > 0.4 ? "surpresa" : "doce"} vira={0.6} olho={[22, 2]} incl={5} maoE={[-46, -96]} maoD={[98, -168]} />
    {g > 0 && <g transform={`translate(960 ${lerp(620, 380, g)}) scale(${g})`}><path d="M-210 -170 L206 -176 L212 166 L-204 172 Z" fill="#fffaf0" {...J27} strokeWidth={7} /><text y={108} fontFamily={FONTE.titulo} fontSize={320} fill="#c8392b" textAnchor="middle">4</text></g>}</g>
  <Brilhos a={a} pts={[[640, 300, 34], [1300, 280, 36], [1420, 560, 28]]} />
</V>; };
// ---------------------------------------------------------------- P10 — e falta no seu presépio
const cena10 = (a: number) => { const v = suave(a, M.falta - 0.05, M.falta + 0.4), ap = a > M.vai - 0.1; return <V>
  <g transform="translate(-540 -560) scale(1.9)"><SalaVo28 a={a} id="gas" arvore={false} /></g>
  <g transform="translate(1040 950)" filter="url(#t2)"><Presepio28 id="gap" a={a} s={1.55} tira={["reis"]} vazio={v * (0.82 + 0.18 * s_(a * 6))} /></g>
  <g filter="url(#t2)"><Ov id="gao" a={a} k={1} x={290} y={1250} s={2.75} expr={ap ? "fala" : "surpresa"} vira={ap ? 0 : 0.6} olho={ap ? [0, 0] : [22, -2]} incl={ap ? 0 : 7} pulo={ap ? 10 * abs(s_(a * 7)) : 0} maoE={ap ? [-58, -96] : [-46, -92]} maoD={ap ? [40, -150 + 10 * s_(a * 12)] : [104, -170]} /></g>
  <Placa x={1210} y={196} w={1040} rot={1.4} linhas={[["*FALTA* UM AQUI", 150]]} s={salta(a, M.falta, 0.26)} />
</V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.0, 1.035, 960, 540, 960, 520), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.04, 960, 540, 960, 540), tremor: (a) => tremor(a, [M.reis + 0.08], 9, 0.26), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 820, 560), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: cena5 },
  { de: C.p6, cam: (a) => camEntre(a, HIT, HIT + 0.8, [1.0, 960, 540], [1.04, 960, 520]), tremor: (a) => tremor(a, [HIT + 0.06], 14, 0.34), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.04), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1000, 520), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 960, 560), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.07, 960, 540, 760, 620), cena: cena10 },
];
export const APOIO_1: Ap[] = [
  { t: M.voce + 0.25, txt: "IGUALZINHO AO DA *SUA SALA*?", ate: M.esq - 0.1 }, { t: M.qta - 0.05, txt: "A QUARTA TÁ NA *BÍBLIA*", ate: M.falta - 0.2 },
];
export const SFX_1: Sfx[] = [
  { t: 0.02, sfx: "whoosh", forca: 0.5 }, { t: 0.12, sfx: "tilintar", forca: 0.45 }, { t: M.eram - 0.08, sfx: "pop", forca: 0.4 }, { t: M.eram + 0.12, sfx: "pop", forca: 0.4 }, { t: M.eram + 0.3, sfx: "pop", forca: 0.35 }, { t: M.reis + 0.06, sfx: "tilintar", forca: 0.55 }, { t: M.reis + 0.1, sfx: "boing", forca: 0.4 },
  { t: C.p3, sfx: "pagina", forca: 0.45 }, { t: M.mat + 0.1, sfx: "marca_texto", forca: 0.4 }, { t: C.p4 + 0.05, sfx: "sinos_alegria", forca: 0.3 }, { t: C.p5, sfx: "whoosh", forca: 0.35 }, { t: HIT - 0.04, sfx: "papel_arranca", forca: 0.6 }, { t: HIT + 0.1, sfx: "baque", forca: 0.55 },
  ...[0, 1, 2].map((n) => ({ t: C.p7 + 0.3 + n * 0.34, sfx: "pop", forca: 0.35 })), ...[0, 1, 2].map((n) => ({ t: M.bib - 0.08 + n * 0.32, sfx: "marca_texto", forca: 0.42 })),
  { t: M.avo, sfx: "tum", forca: 0.5 }, { t: M.brig, sfx: "boing", forca: 0.4 }, { t: C.p9 + 0.15, sfx: "livro_abre", forca: 0.45 }, { t: M.bib4 - 0.3, sfx: "coral_brilho", forca: 0.4 }, { t: M.falta, sfx: "pop", forca: 0.45 }, { t: M.vai, sfx: "ding", forca: 0.35 },
];
void Poeira;
