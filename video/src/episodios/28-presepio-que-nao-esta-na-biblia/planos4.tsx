// Ep. 28 — PARTE 4, item 2 "O ESTÁBULO": a tampa do presépio · Lucas 2:7 e o teatrinho que some · a casa cheia · a manjedoura · o Rei · a mesa simples de hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { PELE, Pao2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Malinha } from "../27-nao-vai-existir-no-ceu/elenco5";
import { Sentado } from "../27-nao-vai-existir-no-ceu/elenco6";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bebe28, Boi28, Burrinho28, CasaBelem28, Folha26, JOSE28, Lupa26, Manjedoura28, MARIA2, Presepio28, SalaVo28, Vo } from "./kit28";
import { Celular4, ColherPau, EstabuloCai, MesaSimples, Palco4, Paredes, PortaHosp, Telhado, Vela } from "./elenco4";

const s_ = Math.sin, L = "#3b2416";
const W = {
  o: w("I2", "o"), est: w("I2", "estábulo"),
  abre: w("I2b", "Abre"), lucas: w("I2b", "Lucas"), dois: w("I2b", "dois"), nao1: w("I2b", "Não", 1), est2: w("I2b", "estábulo"), nao2: w("I2b", "Não", 2), burr: w("I2b", "burrinho"), nao3: w("I2b", "Não", 3), dono: w("I2b", "dono"), bat: w("I2b", "batendo"), porta: w("I2b", "porta"),
  so: w("I2c", "Só"), lugar: w("I2c", "lugar"), eles: w("I2c", "eles"), maria: w("I2c", "Maria"), deitou: w("I2c", "deitou"), numa: w("I2c", "numa"), mj: w("I2c", "manjedoura"),
  mj2: w("I2d", "Manjedoura"), comida: w("I2d", "comida"), bicho: w("I2d", "bicho"), O: w("I2d", "O"), rei: w("I2d", "Rei"), chegou: w("I2d", "chegou"), e: w("I2d", "e", 2), sobrou: w("I2d", "sobrou"), esse: w("I2d", "esse"),
  entao: w("I2e", "Então"), natal: w("I2e", "Natal"), simples: w("I2e", "simples"), nao: w("I2e", "não"), verg: w("I2e", "vergonha"), prim: w("I2e", "primeiro") - 0.1, tambem: w("I2e", "também"), foi: w("I2e", "foi"),
};
const C = {
  p2: D(W.abre - 0.06), p3: D(W.nao1 - 0.06), p4: D(W.nao2 - 0.06), p5: D(W.nao3 - 0.06), p6: D(W.so - 0.06), p7: D(w("I2c", "e") - 0.06), p7b: D(W.numa - 0.06),
  p8: D(W.mj2 - 0.06), p9: D(W.O - 0.06), p10: D(W.e - 0.06), p11: D(W.entao - 0.06), p12: D(W.nao - 0.06), p13: D(W.prim - 0.06),
};

// ---------------------------------------------------------------- P1 — "Dois: o estábulo.": a ovelha levanta o telhado como tampa; a vó, de colher de pau, não gostou
const c1 = (a: number) => {
  const sobe = salta(a, W.est - 0.12, 0.34, 2), olha = a > W.est + 0.15;
  const ang = 9 * sobe + (sobe >= 1 ? 0.5 * s_(a * 7) : 0), r = (ang * Math.PI) / 180, S = 0.9, X = 1140, Y = 760;
  const hx = X + 333 - 666 * Math.cos(r), hy = Y - 318 * S - 666 * Math.sin(r);
  const ox = 550, oy = 1010, os = 2.5;
  const bate = a > W.est ? 10 * Math.abs(s_((a - W.est) * 9)) * Math.exp(-1.5 * (a - W.est)) : 0;
  return <V>
    <SalaVo28 a={a} id="p4s1" arvore={false} />
    <g filter="url(#t2)">
      <g transform={`translate(${X} ${Y}) scale(${S})`}><Paredes /></g>
      <g transform={`translate(${X} ${Y})`}><Presepio28 id="p4pr1" a={a} s={S} tira={["estabulo", "reis", "pastor", "estrela"]} /></g>
      <Vo id="p4vo1" a={a} x={1670} y={1230 + 5 * s_(a * 2)} s={2.45} expr="firme" vira={-0.7} incl={-4} maoE={[-96, -212 - bate]} maoD={[50, -128]} objE={<ColherPau s={0.9} rot={-18 - bate} />} />
      <g transform={`translate(${X} ${Y}) translate(333 ${-318 * S}) rotate(${ang}) translate(-333 ${318 * S}) scale(${S})`}><Telhado /></g>
      <Ov id="p4o1" a={a} k={1} x={ox} y={oy} s={os} expr={olha ? "surpresa" : "feliz"} vira={olha ? 0 : 0.6} olho={olha ? [0, 0] : [18, -4]} orelha={olha ? 0.6 : 0} incl={olha ? -3 : 3} maoE={[-64, -66]} maoD={[(hx + 14 - ox) / os, (hy + 8 - oy) / os]} />
    </g>
    <Impacto a={a} de={W.est} x={hx} y={hy - 30} r={80} />
  </V>;
};
// ---------------------------------------------------------------- P2 — "Abre Lucas dois.": a folha e a ovelha de lupa, procurando
const c2 = (a: number) => {
  const entra = salta(a, C.p2 + 0.02, 0.3, 1.3), lx = lerp(960, 1170, suave(a, W.lucas, W.dois + 0.55)), ly = 560 + 60 * s_((a - C.p2) * 4.6);
  const ox = 480, oy = 1130, os = 2.8, hx = lx - 176, hy = ly + 196;
  return <V>
    <SalaVo28 a={a} id="p4s2" aparador={false} arvore={false} />
    <rect x={-100} y={-100} width={2120} height={1300} fill="#fff6dc" opacity={0.35} />
    <g transform={`translate(1310 ${610 + 800 * (1 - entra)})`}>
      <Folha26 titulo="LUCAS 2:7" w={880} h={740} linhas={[{ txt: "" }]} rot={-1.5} />
      {[-90, -20, 50, 120, 190, 260].map((y, i) => <path key={y} d={`M-340 ${y} q34 -14 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 ${i % 2 ? "t68 0 t68 0" : "t34 0"}`} fill="none" stroke={L} strokeWidth={9} opacity={0.34} strokeLinecap="round" />)}
    </g>
    <g filter="url(#t2)">
      <g transform={`translate(${lx} ${ly})`}><Lupa26 rot={84}><path d="M-110 -30 q28 -14 55 0 t55 0 t55 0 t55 0 M-110 40 q28 -14 55 0 t55 0 t55 0 t55 0" fill="none" stroke={L} strokeWidth={14} opacity={0.45} strokeLinecap="round" /></Lupa26></g>
      <Ov id="p4o2" a={a} k={1} x={ox} y={oy} s={os} expr="firme" vira={0.7} olho={[18, -5]} incl={6 + 3 * s_(a * 4.6)} maoE={[-70, -70]} maoD={[(hx - ox) / os, (hy - oy) / os]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- o TEATRINHO (P3, P4, P5): uma peça some por frase
const PopSome: React.FC<{ a: number; de: number; x: number; y: number }> = ({ a, de, x, y }) => <><Poeira a={a} de={de} x={x} y={y} s={2.2} /><Impacto a={a} de={de} x={x} y={y - 260} r={130} n={10} /></>;
// P3 — "Não tem estábulo.": as tábuas desabam
const c3 = (a: number) => {
  const t0 = W.est2 - 0.08, k = k01(a, t0, t0 + 0.55), caiu = a > t0;
  return <V>
    <Palco4 a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1130 880) scale(1.12)"><EstabuloCai k={k} /></g>
      <g transform="translate(1110 884) scale(0.95)"><Burrinho28 a={a} expr={caiu ? "espanto" : "calmo"} /></g>
      <g transform="translate(1600 890) scale(0.85)"><PortaHosp cai={0} /></g>
      <Ov id="p4o3" a={a} k={1} x={470} y={1080 - (caiu ? 46 * s_(Math.PI * k01(a, t0, t0 + 0.35)) : 0)} s={2.45} expr={caiu ? "surpresa" : "feliz"} vira={0.65} olho={[18, -2]} orelha={caiu ? 0.3 : 0} maoE={caiu ? [-112, -170] : [-70, -62]} maoD={caiu ? [112, -170] : [70, -62]} />
    </g>
    <PopSome a={a} de={t0 + 0.02} x={1130} y={890} />
  </V>;
};
// P4 — "Não tem burrinho.": ele sai ofendido, de malinha
const c4 = (a: number) => {
  const sai = Easing.in(Easing.quad)(k01(a, C.p4 + 0.4, C.p5 + 0.35)), x = lerp(1040, 2000, sai), y = 940 - 20 * Math.abs(s_(a * 10)) * (sai > 0 ? 1 : 0), vr = a > W.burr - 0.05;
  return <V>
    <Palco4 a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1600 890) scale(0.85)"><PortaHosp cai={0} /></g>
      <g transform={`translate(${x} ${y}) rotate(${vr ? -7 : 0})`}>
        <Burrinho28 s={1.65} a={a} expr={vr ? "calmo" : "espanto"} />
        <g transform={`translate(240 -198) rotate(${8 * s_(a * 9)}) translate(0 88)`}><Malinha s={1.5} /></g>
        {vr && <path d="M160 -520 q-6 -30 18 -46 M206 -516 q4 -34 34 -40 M250 -494 q18 -24 46 -18" fill="none" stroke={L} strokeWidth={9} strokeLinecap="round" />}
      </g>
      <Ov id="p4o4" a={a} k={1} x={430} y={1080} s={2.45} expr="triste" vira={0.7} olho={[18, 0]} incl={5} maoE={[-70, -62]} maoD={[104, -196 + 30 * s_(a * 9)]} />
    </g>
    <Poeira a={a} de={C.p4 + 0.45} x={980} y={940} s={1.6} />
  </V>;
};
// P5 — "Não tem dono de hospedaria batendo a porta.": a ovelha bate, a porta tomba e não tem ninguém
const c5 = (a: number) => {
  const t1 = W.porta - 0.12, cai = k01(a, t1, t1 + 0.3), bate = a > W.dono - 0.1 && a < t1, toc = bate ? Math.abs(s_((a - W.dono + 0.1) * 9)) : 0, caiu = a > t1 + 0.3;
  const ox = 640, oy = 1080, os = 2.5, olha = a > t1 + 0.55;
  return <V>
    <Palco4 a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1210 880) scale(1.18)"><PortaHosp cai={cai} treme={a > W.bat - 0.05 && a < t1 ? 9 * s_(a * 52) : 0} /></g>
      <Ov id="p4o5" a={a} k={1} x={ox + (bate ? 18 * toc : 0)} y={oy} s={os} expr={olha ? "doce" : caiu ? "surpresa" : "firme"} vira={olha ? 0 : 0.7} olho={olha ? [0, 0] : [18, 2]} incl={olha ? 9 : 0} maoE={olha ? [-112, -166] : [-70, -62]} maoD={olha ? [112, -166] : [lerp(108, 130, toc), -150]} />
    </g>
    {[W.dono + 0.07, W.dono + 0.42, W.bat + 0.1].map((t) => <Impacto key={t} a={a} de={t} x={1010} y={700} r={60} />)}
    <Poeira a={a} de={t1 + 0.28} x={1210} y={880} s={2.8} />
  </V>;
};

// ---------------------------------------------------------------- P6 — "Só diz que não tinha lugar pra eles": a casa cheia de parentes dormindo; Maria e José procuram
type Par = Partial<Pessoa2Props> & { saia: string };
const PAR: Par[] = [
  { tunica: "#8fb0a6", saia: "#8fb0a6", cabeca: "turbante", cabecaCor: "#fdf0c4", barba: "longa", barbaCor: "#e3ddd0", cabelo: "#e3ddd0", pele: PELE.morena },
  { mulher: true, tunica: "#cf7f66", saia: "#cf7f66", cabeca: "veu", cabecaCor: "#f3e6c8", cabecaCor2: "#b8432e", pele: PELE.media },
  { tunica: "#e0a24e", saia: "#e0a24e", cabeloTipo: "cacheado", cabelo: "#2f2018", barba: "curta", barbaCor: "#2f2018", pele: PELE.escura },
  { mulher: true, tunica: "#9d82b5", saia: "#9d82b5", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#7d5f96", pele: PELE.clara },
  { tunica: "#a9b98a", saia: "#a9b98a", cabeloTipo: "curto", cabelo: "#4a2f1e", pele: PELE.media },
];
const Parente: React.FC<{ a: number; i: number; id: string; x: number; y: number; s: number; incl: number }> = ({ a, i, id, x, y, s, incl }) => <g>
  <Sentado id={id} a={a} k={i + 3} x={x} y={y + 3 * s_(a * 2 + i * 1.7)} s={s} {...PAR[i]} expr="olhos-fechados" incl={incl} maoE={[-22, -130]} maoD={[22, -130]} />
  {[0, 1].map((n) => { const u = (a * 0.6 + n * 0.5 + i * 0.23) % 1; return i % 2 === 0 && <text key={n} x={x + 80 + 50 * u} y={y - 300 * s - 80 * u} fontFamily="Londrina Solid" fontWeight={900} fontSize={40 + 36 * u} fill="#6b5a86" opacity={1 - u}>z</text>; })}
</g>;
const c6 = (a: number) => {
  const anda = suave(a, C.p6, W.eles), procura = s_((a - C.p6) * 3.4);
  return <V>
    <CasaBelem28 id="p4c6" a={a} />
    <g filter="url(#t2)">
      <Parente a={a} i={3} id="p4r3" x={840} y={830} s={1.45} incl={12} />
      <Parente a={a} i={4} id="p4r4" x={1070} y={840} s={1.35} incl={-14} />
      <Parente a={a} i={0} id="p4r0" x={240} y={1010} s={2} incl={13} />
      <Parente a={a} i={2} id="p4r2" x={640} y={1040} s={1.9} incl={-12} />
      <Ps id="p4ma6" a={a} k={2} x={lerp(1860, 1370, anda)} y={1060 - 10 * Math.abs(s_(a * 7)) * (1 - anda)} s={2.3} {...MARIA2} expr="triste" vira={-0.4 * procura} incl={3} maoE={[-20, -156]} maoD={[20, -156]} objD={<g transform="translate(-44 6)"><Bebe28 a={a} s={0.34} luz={0.5} /></g>} />
      <Ps id="p4jo6" a={a} k={5} x={lerp(2100, 1700, anda)} y={1060 - 10 * Math.abs(s_(a * 7 + 1)) * (1 - anda)} s={2.4} {...JOSE28} expr="calmo" vira={0.7 * procura} maoE={[-70, -140]} maoD={[60, -160]} />
      <Ov id="p4o6" a={a} k={1} x={440} y={1140} s={2.05} expr="triste" vira={0.6} olho={[18, -3]} incl={6 * procura} maoE={[-60, -80]} maoD={[60, -80]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P7 — "…e que Maria deitou o menino numa manjedoura.": o bebê desce para o cocho
const MX = 1370, MY = 1040, MS = 1.25, BY = MY - 318 * MS;
const c7 = (a: number) => {
  const k = suave(a, W.deitou - 0.05, W.numa - 0.05), bx = lerp(980, MX, k), by = lerp(690, BY, k) - 90 * s_(Math.PI * k);
  return <V>
    <CasaBelem28 id="p4c7" a={a} />
    <g filter="url(#t2)">
      <Parente a={a} i={1} id="p4r1" x={620} y={850} s={1.35} incl={12} />
      <Ov id="p4o7" a={a} k={1} x={290} y={1100} s={2.2} expr={a > W.deitou ? "doce" : "feliz"} vira={0.65} olho={[18, 0]} incl={8 * k} maoE={[-30, -100]} maoD={[30, -100]} />
      <Ps id="p4ma7" a={a} k={2} x={800 + 60 * k} y={1140 + 30 * k} s={2.6} {...MARIA2} expr="sorri" vira={0.55} incl={8 + 6 * k} olho={[14, 4]} maoE={[lerp(20, 80, k), lerp(-156, -140, k)]} maoD={[lerp(80, 120, k), lerp(-160, -150, k)]} />
      <g transform={`translate(${MX} ${MY})`}><Manjedoura28 s={MS} /></g>
      <g transform={`translate(${bx} ${by})`}><Bebe28 a={a} s={lerp(0.72, 1.05, k)} luz={0.45 + 0.4 * k} /></g>
    </g>
    <Brilhos a={a} pts={[[1100, 360, 30 * k], [1650, 420, 26 * k], [1430, 290, 34 * k]]} />
  </V>;
};
// P7b — "…numa manjedoura.": close no menino e na ovelha
const c7b = (a: number) => <V>
  <CasaBelem28 id="p4c7b" a={a} />
  <rect x={-100} y={-100} width={2120} height={1300} fill="#ffe9a8" opacity={0.18} />
  <g filter="url(#t2)">
    <g transform="translate(1190 1190)"><Manjedoura28 s={2.1} /></g>
    <g transform={`translate(1190 ${1190 - 318 * 2.1 + 4 * s_(a * 2.4)})`}><Bebe28 a={a} s={1.75} luz={0.6 + 0.3 * suave(a, W.mj, W.mj + 0.3)} /></g>
    <Ov id="p4o7b" a={a} k={1} x={360} y={1190} s={2.9} expr="doce" vira={0.7} olho={[18, 2]} incl={6 + 6 * suave(a, C.p7b, W.mj + 0.5)} maoE={[-30, -100]} maoD={[118, -112]} />
  </g>
  <Brilhos a={a} pts={[[780, 300, 30], [1600, 250, 36], [1780, 560, 24]]} />
</V>;
// ---------------------------------------------------------------- P8 — "Manjedoura é onde se põe a comida do bicho.": o boi vem comer, cheira e recua com respeito
const c8 = (a: number) => {
  const chega = suave(a, C.p8, W.comida + 0.1), cheira = a > W.comida + 0.15 && a < W.bicho + 0.15, recua = suave(a, W.bicho + 0.1, W.bicho + 0.55);
  const bx = lerp(360, 690, chega) - 200 * recua, inc = 7 * suave(a, W.comida - 0.15, W.comida + 0.15) * (1 - suave(a, W.bicho + 0.1, W.bicho + 0.35)) + 9 * suave(a, W.bicho + 0.45, W.bicho + 0.75);
  return <V>
    <CasaBelem28 id="p4c8" a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(1490 1050)`}><Manjedoura28 s={1.35} /></g>
      <g transform={`translate(1490 ${1050 - 318 * 1.35})`}><Bebe28 a={a} s={1.12} luz={0.65} acordado={a > W.bicho} /></g>
      <g transform={`translate(${bx} ${1040 - 12 * Math.abs(s_(a * 9)) * (chega < 1 ? 1 : 0)}) rotate(${inc} -110 0)`}><Boi28 s={1.6} a={a} /></g>
      <Ov id="p4o8" a={a} k={1} x={290} y={1180} s={1.95} expr={recua > 0.5 ? "doce" : a > W.comida ? "medo" : "surpresa"} vira={0.65} olho={[18, -2]} maoE={[-70, -62]} maoD={recua > 0.5 ? [-10, -100] : [96, -156]} />
    </g>
    {cheira && [0, 1, 2].map((i) => { const u = ((a - W.comida) * 2.4 + i / 3) % 1; return <path key={i} d={`M${bx + 405 + 40 * u} ${700 + i * 36} q18 -12 36 0 t36 0`} fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" opacity={1 - u} />; })}
  </V>;
};
// ---------------------------------------------------------------- P9 — "O Rei do mundo chegou…": GOLPE — a sombra de um trono e de uma coroa na parede
const Trono: React.FC = () => <g fill="#e8a92e" stroke="#b97a1c" strokeWidth={8} strokeLinejoin="round">
  <path d="M-230 90 L-230 -300 Q-230 -430 -110 -430 L0 -480 L110 -430 Q230 -430 230 -300 L230 90 Z" /><path d="M-160 -20 L-160 -300 Q-160 -370 0 -370 Q160 -370 160 -300 L160 -20 Z" fill="#c2453a" />
  <path d="M-330 -80 L-230 -80 L-230 250 L-300 250 Z M330 -80 L230 -80 L230 250 L300 250 Z M-260 60 L260 60 L260 130 L-260 130 Z" />{[-330, 330].map((x) => <circle key={x} cx={x} cy={-92} r={36} />)}
  <g transform="translate(0 -500)"><path d="M-150 0 L-180 -170 L-86 -90 L0 -210 L86 -90 L180 -170 L150 0 Z" />{[[-180, -170], [0, -210], [180, -170]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={24} />)}<circle cy={-44} r={26} fill="#c2453a" /></g>
</g>;
const c9 = (a: number) => {
  const k = salta(a, W.rei - 0.06, 0.4, 1.4), some = suave(a, W.chegou + 0.25, W.e - 0.05), op = 0.92 * k01(a, W.rei - 0.06, W.rei + 0.1) * (1 - some);
  return <V>
    <CasaBelem28 id="p4c9" a={a} />
    {op > 0 && <g opacity={op}><ellipse cx={1180} cy={420} rx={620} ry={460} fill="#ffe27a" opacity={0.8} filter="url(#bri2)" /><g transform={`translate(1180 690) scale(${0.83 * k})`}><Trono /></g></g>}
    <g filter="url(#t2)">
      <g transform="translate(1180 1080)"><Manjedoura28 s={1.3} /></g>
      <g transform={`translate(1180 ${1080 - 318 * 1.3})`}><Bebe28 a={a} s={1.08} luz={0.55} acordado /></g>
      <Ov id="p4o9" a={a} k={1} x={440} y={1120} s={2.4} expr={a > W.chegou ? "reza" : "surpresa"} vira={0.6} olho={[18, -8]} incl={a > W.chegou ? 9 : -7} maoE={a > W.chegou ? [-14, -100] : [-108, -150]} maoD={a > W.chegou ? [14, -100] : [108, -170]} />
    </g>
    {a > W.rei && op > 0.1 && <Brilhos a={a} pts={[[700, 340, 44], [1640, 330, 40], [1720, 640, 30], [760, 640, 26]]} />}
  </V>;
};
// ---------------------------------------------------------------- P10 — "…e o lugar que sobrou foi esse.": só o cocho e o menino
const c10 = (a: number) => {
  const deita = suave(a, C.p10 + 0.2, W.sobrou + 0.3);
  return <V>
    <CasaBelem28 id="p4c10" a={a} />
    <rect x={-100} y={-100} width={2120} height={1300} fill="#7a5a3a" opacity={0.14} />
    <ellipse cx={1100} cy={560} rx={560} ry={480} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform="translate(1100 1100)"><Manjedoura28 s={1.7} /></g>
      <g transform={`translate(1100 ${1100 - 318 * 1.7 + 5 * s_(a * 2.4)})`}><Bebe28 a={a} s={1.42} luz={0.5} acordado={a > W.sobrou && a < W.esse + 0.15} /></g>
      <Ov id="p4o10" a={a} k={1} x={400} y={1150} s={2.45} expr={a > W.esse ? "doce" : "triste"} vira={0.65} olho={[18, 2]} incl={11 * deita} maoE={[-14, -100]} maoD={[110, -118]} />
    </g>
  </V>;
};

// ---------------------------------------------------------------- HOJE (P11–P13): a mesa simples
const Sala: React.FC<{ a: number; luz?: number; nicho?: boolean }> = ({ a, luz = 0.8, nicho = true }) => <g>
  <rect x={-100} y={-100} width={2120} height={1300} fill="#f6e2bd" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 180} -100 L${i * 180} 850`} stroke="#efd5a4" strokeWidth={40} />)}
  <g filter="url(#t2)">
    <rect x={930} y={190} width={260} height={240} rx={10} fill="#bfe0ea" stroke={L} strokeWidth={20} /><circle cx={1110} cy={260} r={34} fill="#fbdc7c" /><path d="M1060 190 L1060 430 M930 310 L1190 310" stroke={L} strokeWidth={9} />
    {nicho && <path d="M1540 850 L1540 420 Q1540 260 1710 260 Q1880 260 1880 420 L1880 850 Z" fill="#e8c98e" stroke={L} strokeWidth={8} />}
  </g>
  <ellipse cx={1710} cy={620} rx={360} ry={420} fill="#fff1b8" opacity={luz} filter="url(#bri2)" />
  {nicho && <g filter="url(#t2)" transform="translate(1710 850)"><Manjedoura28 s={0.6} /><g transform="translate(0 -191)"><Bebe28 a={a} s={0.5} luz={0.5} /></g></g>}
  <path d="M-100 850 L2020 850 L2020 1200 L-100 1200 Z" fill="#d9a566" stroke={L} strokeWidth={5} /><path d="M-100 950 L2020 950" stroke={L} strokeWidth={3} opacity={0.25} />
</g>;
const MAE4: Partial<Pessoa2Props> = { mulher: true, tunica: "#e0a24e", faixa: null, cabeloTipo: "longo", cabelo: "#4a2f1e", pele: PELE.morena };
const FILHA4: Partial<Pessoa2Props> = { mulher: true, tunica: "#b79ad0", faixa: null, cabeloTipo: "longo", cabelo: "#2f2018", pele: PELE.media };
const FILHO4: Partial<Pessoa2Props> = { tunica: "#6f9fb5", faixa: null, cabeloTipo: "cacheado", cabelo: "#2f2018", pele: PELE.morena };
// P11 — "Então, se o seu Natal esse ano é simples,": a mãe tampa a mesinha da câmera
const c11 = (a: number) => {
  const tampa = salta(a, W.natal - 0.1, 0.34, 1.6), x = lerp(1380, 960, tampa), tr = a > W.simples ? 2.5 * s_(a * 30) : 0;
  return <V>
    <Sala a={a} luz={0.7} />
    <g filter="url(#t2)">
      <g transform="translate(1000 760)"><MesaSimples a={a} w={600} /></g>
      <Ps id="p4mae11" a={a} k={3} x={x + tr} y={1150} s={2.45} {...MAE4} expr="triste" vira={-0.45} incl={6} olho={[-10, 4]} maoE={[lerp(-60, -118, tampa), lerp(-128, -196, tampa)]} maoD={[lerp(60, 112, tampa), lerp(-128, -172, tampa)]} />
      <Ps id="p4fi11" a={a} k={5} x={330} y={1180} s={2.3} {...FILHA4} expr={a > W.natal ? "calmo" : "sorri"} vira={0.6} maoE={[-30, -150]} maoD={[112, -222]} objD={<g><Celular4 s={1.1} rot={-6} /><circle cy={-4} r={15} fill={PELE.media} stroke={L} strokeWidth={4} /></g>} />
      <Ov id="p4o11" a={a} k={1} x={1520} y={1130} s={1.9} expr={a > W.natal ? "surpresa" : "feliz"} vira={-0.65} olho={[-18, -2]} maoE={[-104, -150]} maoD={[60, -70]} />
    </g>
    {[0, 1, 2].map((i) => a > W.simples && <path key={i} d={`M${x - 190 - i * 8} ${430 + i * 70} l-44 ${-16 + i * 16}`} stroke={L} strokeWidth={8} strokeLinecap="round" />)}
  </V>;
};
// P12 — "não tenha vergonha.": a ovelha senta, serve o pão, todo mundo sorri
const c12 = (a: number) => {
  const serve = suave(a, C.p12 + 0.15, W.verg), rindo = a > W.verg;
  const px = lerp(860, 690, serve), py = 700 - 60 * s_(Math.PI * serve);
  return <V>
    <Sala a={a} luz={0.85} />
    <g filter="url(#t2)">
      <Ps id="p4mae12" a={a} k={3} x={560} y={1090} s={2.3} {...MAE4} expr={rindo ? "sorri" : "triste"} vira={0.45} olho={[12, 2]} maoE={[-40, -150]} maoD={[66, -150]} />
      <Ps id="p4fi12" a={a} k={5} x={1360} y={1090} s={2.15} {...FILHA4} expr={rindo ? "sorri" : "calmo"} vira={-0.45} maoE={[-60, -140]} maoD={[40, -150]} />
      <Ov id="p4o12" a={a} k={1} x={960} y={970 - (rindo ? 26 * Math.abs(s_((a - W.verg) * 9)) * Math.exp(-2 * (a - W.verg)) : 0)} s={2.2} expr={rindo ? "ri" : "feliz"} vira={-0.3 * serve} maoE={[(px - 960) / 2.2, (py - 970) / 2.2]} maoD={[80, -100]} />
      <g transform="translate(960 790)"><MesaSimples a={a} w={880} /></g>
      <g transform={`translate(${px - 8} ${py + 22}) scale(2.1)`}><Pao2 /></g>
    </g>
    {rindo && <Brilhos a={a} pts={[[360, 420, 26], [1180, 250, 32], [1500, 330, 22]]} />}
  </V>;
};
// P13 — "O primeiro também foi.": a mesma luz — a mesa de hoje ao lado da manjedoura
const c13 = (a: number) => {
  const olha = suave(a, C.p13 + 0.1, W.tambem);
  return <V>
    <Sala a={a} luz={0} nicho={false} />
    <ellipse cx={1500} cy={640} rx={420 + 560 * suave(a, W.tambem - 0.1, W.foi + 0.3)} ry={520} fill="#fff1b8" opacity={0.78} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p4fo13" a={a} k={7} x={200} y={1100} s={1.8} {...FILHO4} expr="sorri" vira={0.6} />
      <Ps id="p4mae13" a={a} k={3} x={430} y={1080} s={2.05} {...MAE4} expr="sorri" vira={0.55} olho={[14, 0]} maoE={[-50, -140]} maoD={[30, -150]} />
      <g transform="translate(430 800)"><MesaSimples a={a} w={600} /></g>
      <g transform="translate(1420 1120)"><Manjedoura28 s={1.25} /></g>
      <g transform={`translate(1420 ${1120 - 318 * 1.25 + 4 * s_(a * 2.4)})`}><Bebe28 a={a} s={1.05} luz={0.5} acordado={a > W.tambem} /></g>
      <Ov id="p4o13" a={a} k={1} x={880} y={1110} s={2.3} expr={a > W.tambem ? "doce" : "feliz"} vira={0.7 * olha} olho={[18 * olha, 0]} incl={8 * olha} maoE={[-30, -100]} maoD={[30, -100]} />
      <Vela a={a} x={1790} y={1050} s={1.2} />
    </g>
    <Brilhos a={a} pts={[[1180, 330, 30], [1700, 300, 36], [1840, 560, 22]]} />
  </V>;
};

const trem = (a: number): [number, number] => { const k = a > W.rei ? Math.exp(-7 * (a - W.rei)) : 0; return [8 * k * s_(a * 71), 7 * k * s_(a * 53)]; };
export const PLANOS_4: Plano[] = [
  { de: INI.i2, virada: true, cena: c1, cam: push(1.0, 1.06, 960, 540, 960, 560) },
  { de: C.p2, cena: c2, cam: push(1.0, 1.05, 960, 540, 1020, 540) },
  { de: C.p3, cena: c3, cam: push(1.0, 1.05, 960, 560) },
  { de: C.p4, cena: c4, cam: push(1.02, 1.05, 960, 580) },
  { de: C.p5, cena: c5, cam: push(1.0, 1.07, 960, 560, 1000, 580) },
  { de: C.p6, cena: c6, cam: push(1.07, 1.0, 1000, 620, 960, 540) },
  { de: C.p7, cena: c7, cam: push(1.0, 1.07, 960, 540, 1080, 600) },
  { de: C.p7b, cena: c7b, cam: push(1.0, 1.06, 960, 600) },
  { de: C.p8, cena: c8, cam: push(1.0, 1.05, 960, 580, 1020, 600) },
  { de: C.p9, cena: c9, cam: push(1.0, 1.06, 960, 560), tremor: trem },
  { de: C.p10, cena: c10, cam: push(1.0, 1.08, 960, 560, 1020, 620) },
  { de: C.p11, cena: c11, cam: push(1.0, 1.05, 960, 580) },
  { de: C.p12, cena: c12, cam: push(1.03, 1.08, 960, 600) },
  { de: C.p13, cena: c13, cam: push(1.08, 1.0, 1200, 640, 960, 540) },
];
export const APOIO_4: Ap[] = [
  { t: W.o - 0.05, txt: "SEGURA ESSE *TELHADO*", ate: C.p2 - 0.05 },
  { t: W.abre - 0.05, txt: "ABRE A *BÍBLIA*", ate: C.p3 - 0.05 },
  { t: W.nao1 - 0.05, txt: "NÃO TEM *ESTÁBULO*", ate: C.p4 - 0.05 },
  { t: W.nao2 - 0.05, txt: "NÃO TEM *BURRINHO*", ate: C.p5 - 0.05 },
  { t: W.nao3 - 0.05, txt: "NEM *DONO* DE HOSPEDARIA", ate: C.p6 - 0.05 },
  { t: w("I2c", "não") - 0.05, txt: "NÃO TINHA *LUGAR* PRA ELES", ate: C.p7 - 0.05 },
  { t: W.deitou - 0.05, txt: "DEITOU NUMA *MANJEDOURA*", ate: C.p8 - 0.05 },
  { t: W.comida - 0.05, txt: "A COMIDA DO *BICHO*", ate: C.p9 - 0.05 },
  { t: W.rei - 0.05, txt: "O *REI* DO MUNDO", ate: C.p10 - 0.05 },
  { t: W.sobrou - 0.05, txt: "O LUGAR QUE *SOBROU*", ate: C.p11 - 0.05 },
  { t: W.natal - 0.05, txt: "NATAL *SIMPLES* ESSE ANO?", ate: C.p12 - 0.05 },
  { t: W.verg - 0.05, txt: "SEM *VERGONHA*", ate: C.p13 - 0.05 },
  { t: W.prim - 0.05, txt: "O *PRIMEIRO* TAMBÉM FOI", ate: INI.i3 - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: W.est - 0.1, sfx: "pop", forca: 0.45 }, { t: W.est + 0.2, sfx: "boing", forca: 0.3 },
  { t: C.p2 + 0.02, sfx: "pagina", forca: 0.45 }, { t: W.lucas, sfx: "livro_abre", forca: 0.3 },
  { t: W.est2 - 0.06, sfx: "pop", forca: 0.5 }, { t: W.est2 + 0.3, sfx: "baque", forca: 0.4 },
  { t: C.p4 + 0.4, sfx: "pop", forca: 0.35 }, { t: W.burr + 0.3, sfx: "poeira", forca: 0.3 },
  { t: W.dono + 0.07, sfx: "porta", forca: 0.35 }, { t: W.porta + 0.16, sfx: "tum", forca: 0.55 },
  { t: C.p6 + 0.05, sfx: "passaros", forca: 0.3 }, { t: W.deitou + 0.2, sfx: "pano", forca: 0.3 }, { t: W.mj, sfx: "coral_brilho", forca: 0.3 },
  { t: W.comida + 0.2, sfx: "mastigar", forca: 0.3 }, { t: W.bicho + 0.15, sfx: "whoosh", forca: 0.3 },
  { t: W.rei - 0.05, sfx: "impacto_luz", forca: 0.6 }, { t: W.chegou + 0.3, sfx: "luz_passa", forca: 0.3 },
  { t: W.natal - 0.1, sfx: "pano", forca: 0.35 }, { t: W.verg, sfx: "risadinha", forca: 0.3 }, { t: W.tambem, sfx: "sino", forca: 0.3 },
];
