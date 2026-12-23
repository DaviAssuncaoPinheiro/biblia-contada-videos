// Ep. 28 — PARTE 6, item 4 "FALTA NO PRESÉPIO": o lugar vazio na sala da vó · o presépio vira real · o anjo e os pastores · falta você · a casa bagunçada.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { ANJO2, PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bebe28, Boi28, CampoBelem28, CasaBelem28, JOSE28, Manjedoura28, MARIA2, PASTORES28, Placa, Presepio28, Ref26, SalaVo28, Vo } from "./kit28";
import { Conta, Foto, Hoje28, LugarVazio, MochilaAberta, Remedio, Remendos } from "./elenco6";

const s_ = Math.sin, abs = Math.abs, L = "#3b2416";
const M = {
  quarta: w("I4", "quarta"), A: w("I4", "A", 2), falta: w("I4", "falta"), presepio: w("I4", "presépio"),
  maria: w("I4b", "Maria"), jose: w("I4b", "José"), menino: w("I4b", "menino"), agora: w("I4b", "Agora"), anjo: w("I4b", "anjo"), pastores: w("I4b", "pastores"), hoje: w("I4b", "hoje"), voces: w("I4b", "vocês"), salvador: w("I4b", "Salvador"),
  pra: w("I4c", "Pra"), voces2: w("I4c", "vocês"), pastor: w("I4c", "pastor"), simples: w("I4c", "simples"), trab: w("I4c", "trabalhava"), dormiam: w("I4c", "dormiam"), foram: w("I4c", "Foram"), primeiros: w("I4c", "primeiros"), saber: w("I4c", "saber"),
  entao: w("I4d", "Então"), faltaV: w("I4d", "falta"), voce: w("I4d", "você"), ajoel: w("I4d", "Ajoelhado"), lado: w("I4d", "lado"), manj: w("I4d", "manjedoura"), com: w("I4d", "com"), vida: w("I4d", "vida"), jeito: w("I4d", "jeito"), hojeD: w("I4d", "hoje"),
  ele: w("I4e", "Ele"), arrum: w("I4e", "arrumada"), ele2: w("I4e", "Ele", 2), porque2: w("I4e", "porque", 2), casa2: w("I4e", "casa", 2), precisava: w("I4e", "precisava"),
};
const C = {
  p2: D(M.A - 0.06), p3: D(M.maria - 0.08), p4: D(M.agora - 0.06), p5: D(M.hoje - 0.1), p6: D(M.pra - 0.06), p7: D(M.pastor - 0.1), p8: D(M.trab - 0.08),
  p9: D(M.foram - 0.06), p10: D(M.primeiros + 0.42), p11: D(M.entao - 0.06), p12: D(M.ajoel - 0.06), p13: D(M.com - 0.06), p14: D(M.ele - 0.06), p15: D(M.ele2 - 0.06),
};

/** manjedoura com o bebê; origem = chão */
const Berco: React.FC<{ a: number; x: number; y: number; s: number; luz?: number }> = ({ a, x, y, s, luz = 0.85 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <Manjedoura28 /><g transform="translate(0 -318)"><Bebe28 a={a} luz={luz} /></g>
</g>;

// ---------------------------------------------------------------- P1 — "E a quarta.": a vó e a ovelha olham o presépio sem reis e sem estábulo
const c1 = (a: number) => {
  const chega = suave(a, INI.i4 + 0.1, M.quarta + 0.5);
  return <V>
    <SalaVo28 a={a} id="p6s1" arvore={false} />
    <g filter="url(#t2)">
      <g transform="translate(900 752)"><Presepio28 id="p6pr1" a={a} s={1.12} tira={["reis", "estabulo"]} vazio={0.8 + 0.2 * s_(a * 7)} /></g>
      <Vo id="p6vo1" a={a} x={lerp(1900, 1650, chega)} y={1260} s={2.3} vira={-0.8} incl={-9 * chega} expr={a > M.quarta + 0.3 ? "espanto" : "calmo"} maoE={[-80, -190]} />
      <Ov id="p6o1" a={a} k={1} x={lerp(60, 250, chega)} y={1130} s={2.25} vira={0.8} olho={[20, -2]} incl={9 * chega} expr={a > M.quarta + 0.3 ? "surpresa" : "firme"} maoD={[80, -118]} />
    </g>
    <Impacto a={a} de={M.quarta + 0.05} x={620} y={610} r={130} />
  </V>;
};
// ---------------------------------------------------------------- P2 — "A que tá na Bíblia e falta no seu presépio.": close no contorno vazio
const c2 = (a: number) => {
  const f = salta(a, M.falta - 0.05, 0.3, 2.4);
  return <V>
    <SalaVo28 a={a} id="p6s2" arvore={false} aparador={false} />
    <g filter="url(#t2)">
      <path d="M-100 850 L2020 850 L2020 1200 L-100 1200 Z" fill="#cf9356" stroke={L} strokeWidth={6} />
      <g transform="translate(1460 850)"><Presepio28 id="p6pr2" a={a} s={2} tira={["reis", "estabulo", "pastor", "estrela"]} vazio={1} /></g>
      {f > 0 && <circle cx={960} cy={610} r={160 + 40 * s_(a * 8)} fill="none" stroke="#e8ad35" strokeWidth={10} opacity={0.8 * f} strokeDasharray="4 30" strokeLinecap="round" />}
      <Ov id="p6o2" a={a} k={1} x={340} y={1220} s={2.75} vira={0.85} olho={[20, 0]} incl={8 + 3 * s_(a * 3)} expr={a > M.falta ? "surpresa" : "firme"} maoD={[lerp(70, 118, suave(a, M.falta, M.falta + 0.35)), -125]} />
      <Vo id="p6vo2" a={a} x={1835} y={1540} s={2.7} vira={-0.9} incl={-11} expr={a > M.falta ? "espanto" : "calmo"} />
    </g>
    <Brilhos a={a} pts={[[760, 300, 30], [1150, 340, 24], [960, 200, 20]]} />
  </V>;
};
// ---------------------------------------------------------------- P3 — "Tem Maria, tem José, tem o menino.": a câmera entra no presépio e ele vira real
const c3 = (a: number) => {
  const vira = suave(a, C.p3 + 0.1, C.p3 + 0.55), m = salta(a, M.maria - 0.05, 0.35), j = salta(a, M.jose - 0.05, 0.35), men = suave(a, M.menino - 0.1, M.menino + 0.4);
  return <V>
    <CasaBelem28 id="p6c3" a={a} />
    <g filter="url(#t2)">
      <Ps id="p6j3" a={a} k={3} x={540} y={1150 - 34 * s_(Math.PI * k01(a, M.jose, M.jose + 0.35))} s={2.25} {...JOSE28} expr={j > 0 ? "sorri" : "calmo"} vira={0.6} incl={6} maoD={[60, -190]} />
      <Ps id="p6m3" a={a} k={2} x={980} y={1180 - 34 * s_(Math.PI * k01(a, M.maria, M.maria + 0.35))} s={2.35} {...MARIA2} expr={m > 0 ? "sorri" : "olhos-fechados"} vira={0.6} incl={9} maoE={[-12, -186]} maoD={[14, -188]} />
      <Berco a={a} x={1470} y={1100} s={1.15} luz={0.5 + 0.45 * men} />
      <Ov id="p6o3" a={a} k={1} sentada x={220} y={1050} s={1.65} vira={0.8} olho={[18, 0]} expr={men > 0.5 ? "doce" : "feliz"} />
    </g>
    <Brilhos a={a} pts={[[1180, 480, 34 * men], [1760, 560, 30 * men], [1520, 360, 24 * men]]} />
    {[[980, 420, M.maria], [540, 440, M.jose]].map(([x, y, t]) => <Impacto key={x} a={a} de={t} x={x} y={y} r={190} />)}
    {vira < 1 && <g opacity={1 - vira} transform={`translate(960 700) scale(${1 + 0.9 * vira}) translate(-960 -700)`}>
      <SalaVo28 a={a} id="p6s3" arvore={false} aparador={false} />
      <path d="M-100 850 L2020 850 L2020 1200 L-100 1200 Z" fill="#cf9356" stroke={L} strokeWidth={6} />
      <g filter="url(#t2)" transform="translate(960 850)"><Presepio28 id="p6pr3" a={a} s={2.3} tira={["reis", "estabulo", "pastor", "estrela", "bichos"]} vazio={0.4} /></g>
    </g>}
  </V>;
};
// ---------------------------------------------------------------- pastores
type PP = { n: 0 | 1 | 2; a: number; id: string; x: number; y: number; s: number; maoE?: [number, number]; maoD?: [number, number]; expr?: "calmo" | "sorri" | "espanto" | "triste" | "olhos-fechados"; vira?: number; incl?: number; rot?: number; cajado?: boolean; frente?: React.ReactNode };
const Pastor: React.FC<PP> = ({ n, s, frente, ...p }) => <Ps {...PASTORES28[n]} {...p} k={n + 3} s={n === 2 ? s * 0.76 : s} frente={<g><Remendos n={n} />{frente}</g>} />;
// ---------------------------------------------------------------- P4 — "Agora escuta o que o anjo falou pros pastores:": o anjo desce no amanhecer
const c4 = (a: number) => {
  const desce = suave(a, C.p4, M.anjo + 0.3), sust = a > M.anjo - 0.05;
  const pulo = (i: number) => 40 * s_(Math.PI * k01(a, M.anjo + i * 0.07, M.anjo + 0.35 + i * 0.07));
  return <V>
    <CampoBelem28 id="p6c4" a={a} luz={0.9 * desce} />
    <ellipse cx={1500} cy={440} rx={430} ry={520} fill="#fff6cf" opacity={0.9 * desce} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p6an4" a={a} k={7} x={1520} y={lerp(420, 930, desce) + 14 * s_(a * 2.6)} s={2.15} {...ANJO2} expr="sorri" vira={-0.6} maoE={[-108, -200 - 20 * s_(a * 2)]} maoD={[90, -250]} />
      <Pastor n={0} a={a} id="p6p40" x={590} y={1100 - pulo(0)} s={2.05} expr={sust ? "espanto" : "calmo"} vira={0.8} cajado maoD={[74, -170]} maoE={sust ? [-90, -240] : [-60, -130]} />
      <Pastor n={1} a={a} id="p6p41" x={880} y={1110 - pulo(1)} s={2.1} expr={sust ? "espanto" : "calmo"} vira={0.8} maoE={sust ? [-60, -200] : [-66, -128]} maoD={sust ? [60, -200] : [66, -128]} />
      <Pastor n={2} a={a} id="p6p42" x={1150} y={1120 - pulo(2)} s={2.15} expr={sust ? "espanto" : "sorri"} vira={0.6} incl={-6} />
      <Ov id="p6o4" a={a} k={1} x={265} y={1090 - pulo(3)} s={1.9} vira={0.8} olho={[18, -10]} expr={sust ? "surpresa" : "feliz"} />
    </g>
    <Ref26 x={1060} y={175} txt="LC 2:11" s={1.25 * salta(a, M.pastores - 0.05, 0.28)} rot={3} />
    <Brilhos a={a} pts={[[1210, 300, 30 * desce], [1830, 260, 36 * desce], [1800, 640, 24 * desce]]} />
  </V>;
};
// ---------------------------------------------------------------- P5 — "hoje nasceu, pra vocês, o Salvador.": o anjo aponta e a luz cai neles
const c5 = (a: number) => {
  const ap = suave(a, M.voces - 0.25, M.voces), luz = suave(a, M.voces - 0.08, M.voces + 0.2);
  return <V>
    <CampoBelem28 id="p6c5" a={a} luz={0.7} />
    <ellipse cx={1530} cy={480} rx={420} ry={540} fill="#fff6cf" opacity={0.9} filter="url(#bri2)" />
    {luz > 0 && <path d="M1270 470 L180 1180 L1060 1180 Z" fill="#fff1a8" opacity={0.6 * luz} />}
    <g filter="url(#t2)">
      <Ps id="p6an5" a={a} k={7} x={1560} y={1010 + 12 * s_(a * 2.6)} s={2.5} esp {...ANJO2} expr={a < M.salvador + 0.5 ? "fala" : "sorri"} boca={abs(s_(a * 13))} vira={0.6} maoD={[lerp(70, 128, ap), lerp(-200, -208, ap)]} dedoD={ap > 0.5} maoE={[lerp(-80, -50, ap), lerp(-200, -150, ap)]} />
      <Pastor n={0} a={a} id="p6p50" x={350} y={1210} s={2.4} expr={luz > 0.5 ? "sorri" : "espanto"} vira={0.7} maoD={luz > 0.5 ? [14, -186] : [66, -128]} />
      <Pastor n={1} a={a} id="p6p51" x={750} y={1240} s={2.45} expr="espanto" vira={0.7} maoE={luz > 0.5 ? [-10, -190] : [-60, -200]} maoD={luz > 0.5 ? [12, -188] : [60, -200]} />
      <Ov id="p6o5" a={a} k={1} x={1080} y={1130 - 34 * s_(Math.PI * k01(a, M.voces, M.voces + 0.35))} s={1.65} vira={0.7} olho={[18, -12]} expr={luz > 0.5 ? "ri" : "surpresa"} />
    </g>
    <Brilhos a={a} pts={[[180, 420, 30 * luz], [960, 520, 34 * luz], [560, 300, 22 * luz]]} />
  </V>;
};
// ---------------------------------------------------------------- P6 — "Pra vocês!": close nos três, na luz, apontando pra si
const c6 = (a: number) => {
  const s = salta(a, M.voces2 - 0.06, 0.28, 2.4);
  return <V>
    <CampoBelem28 id="p6c6" a={a} luz={1} />
    <path d="M760 -100 L1160 -100 L2000 1180 L-80 1180 Z" fill="#fff1a8" opacity={0.55} />
    <g filter="url(#t2)">
      <Pastor n={0} a={a} id="p6p60" x={430} y={1400} s={3} expr={s > 0 ? "espanto" : "calmo"} vira={0.25} maoD={[12, -182]} maoE={[-66, -140]} />
      <Pastor n={1} a={a} id="p6p61" x={1500} y={1400} s={3} expr={s > 0 ? "sorri" : "espanto"} vira={-0.25} maoE={[-12, -182]} maoD={[66, -140]} />
      <Pastor n={2} a={a} id="p6p62" x={960} y={1220 - 40 * s_(Math.PI * k01(a, M.voces2, M.voces2 + 0.35))} s={3.1} expr="espanto" vira={0} maoD={[16, -176]} />
      <Ov id="p6o6" a={a} k={1} x={1800} y={1110} s={1.6} vira={-0.6} olho={[-18, -6]} expr="ri" />
    </g>
    <Placa x={1330} y={170} w={620} linhas={[["PRA *VOCÊS!*", 100]]} s={s} />
    <Impacto a={a} de={M.voces2} x={1330} y={170} r={340} n={12} />
  </V>;
};
// ---------------------------------------------------------------- P7 — "E pastor era gente simples": roupa remendada, mãos calejadas
const Calos: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 6} ${y - 3} q5 -5 10 0 M${x - 4} ${y + 5} q5 -4 9 0`} fill="none" stroke="#8a4a30" strokeWidth={2.4} strokeLinecap="round" />;
const c7 = (a: number) => {
  const m = suave(a, C.p7 + 0.15, M.simples - 0.1);
  const hE: [number, number] = [lerp(-66, -82, m), lerp(-130, -184, m)], hD: [number, number] = [lerp(66, 82, m), lerp(-130, -184, m)];
  return <V>
    <CampoBelem28 id="p6c7" a={a} />
    <g filter="url(#t2)">
      <Pastor n={0} a={a} id="p6p70" x={880} y={1420} s={3.5} expr={a > M.simples ? "sorri" : "calmo"} vira={0.1} incl={3 * s_(a * 2)} maoE={hE} maoD={hD} frente={<g><Calos x={hE[0] - 9} y={hE[1]} /><Calos x={hD[0] + 9} y={hD[1]} /></g>} />
      <Ov id="p6o7" a={a} k={1} x={1590} y={1130} s={2.3} vira={-0.75} olho={[-18, 2]} incl={-7} expr={a > M.simples ? "doce" : "feliz"} maoE={[-118, -130]} />
    </g>
    <Brilhos a={a} pts={[[500, 720, 26 * m], [1260, 720, 26 * m]]} />
  </V>;
};
// ---------------------------------------------------------------- P8 — "que trabalhava enquanto os outros dormiam.": pastor com o cordeiro; a casa dorme de janela aberta
const c8 = (a: number) => {
  const anda = suave(a, C.p8, C.p9), dorme = salta(a, M.dormiam - 0.75, 0.35);
  return <V>
    <CampoBelem28 id="p6c8" a={a} />
    <g filter="url(#t2)">
      {dorme > 0 && <g transform={`translate(1460 520) scale(${dorme})`}>
        <path d="M-360 -250 L360 -250 L360 250 L-360 250 Z" fill="#e8cf9c" stroke={L} strokeWidth={8} /><path d="M-400 -250 L400 -250 L370 -310 L-370 -310 Z" fill="#a8713f" stroke={L} strokeWidth={8} strokeLinejoin="round" />
        <rect x={-290} y={-180} width={580} height={360} rx={20} fill="#8aa9c4" stroke={L} strokeWidth={20} />
        <rect x={-250} y={70} width={500} height={70} fill="#a86b3c" stroke={L} strokeWidth={5} /><ellipse cx={-160} cy={40} rx={80} ry={36} fill="#fffaf0" stroke={L} strokeWidth={5} />
        <circle cx={-150} cy={0} r={55} fill="#ecbd96" stroke={L} strokeWidth={5} /><path d="M-206 -6 C-206 -80 -96 -80 -94 -10 C-130 -44 -170 -44 -206 -6 Z" fill="#4a2f1e" stroke={L} strokeWidth={5} /><path d="M-176 4 q10 9 20 0 M-136 4 q10 9 20 0" fill="none" stroke={L} strokeWidth={5} /><ellipse cx={-146} cy={28} rx={8} ry={6 + 3 * s_(a * 4)} fill="#7a2f24" />
        <path d={`M-120 40 C-40 ${-30 - 8 * s_(a * 3)} 150 0 260 60 L260 140 L-120 140 Z`} fill="#d8825f" stroke={L} strokeWidth={5} />
        {[0, 1, 2].map((i) => { const u = (a * 0.6 + i / 3) % 1; return <text key={i} x={-60 + 130 * u} y={-20 - 130 * u} fontFamily="Londrina Solid" fontWeight={900} fontSize={60 + 40 * u} fill="#fffaf0" stroke={L} strokeWidth={8} paintOrder="stroke" opacity={1 - u * 0.6}>Z</text>; })}
      </g>}
      <g transform={`translate(${lerp(330, 620, anda)} ${1150 - 14 * abs(s_(a * 7))})`}>
        <Pastor n={1} a={a} id="p6p80" x={0} y={0} s={2.35} expr="calmo" vira={0.5} rot={3} cajado maoD={[82, -175]} maoE={[-36, -124]} />
        <Ov id="p6cord" a={a} k={4} sentada x={-78} y={-205} s={1.15} expr="doce" vira={0.3} />
        <circle cx={-66} cy={-262} r={28} fill={PELE.escura} stroke={L} strokeWidth={8} />
      </g>
      <Ov id="p6o8" a={a} k={1} x={lerp(720, 1010, anda)} y={1110 - 30 * abs(s_(a * 7 + 1))} s={1.7} vira={0.7} olho={[18, -6]} expr="firme" passo={s_(a * 9)} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P9 — "Foram os primeiros": correm pelo campo, o menino na frente
const c9 = (a: number) => {
  const k = k01(a, C.p9 - 0.05, C.p10), bob = (f: number) => 40 * abs(s_(a * 11 + f));
  return <V>
    <CampoBelem28 id="p6c9" a={a} />
    <g stroke="#fffaf0" strokeWidth={10} strokeLinecap="round" opacity={0.8}>{[560, 690, 830, 940].map((y, i) => { const x = 1900 - ((a * 1500 + i * 530) % 2200); return <path key={y} d={`M${x} ${y} l${170 + i * 20} 0`} />; })}</g>
    <g filter="url(#t2)">
      <Pastor n={0} a={a} id="p6p90" x={lerp(100, 420, k)} y={1100 - bob(0)} s={2} expr="sorri" vira={0.8} rot={9} cajado maoD={[90, -190]} />
      <Pastor n={1} a={a} id="p6p91" x={lerp(470, 850, k)} y={1120 - bob(1.6)} s={2.05} expr="sorri" vira={0.8} rot={11} maoE={[-96, -200 + 40 * s_(a * 11)]} maoD={[96, -200 - 40 * s_(a * 11)]} />
      <Pastor n={2} a={a} id="p6p92" x={lerp(960, 1420, k)} y={1100 - bob(3.1)} s={2.45} expr="sorri" vira={0.7} rot={12} maoE={[-90, -230]} maoD={[104, -220]} />
      <Ov id="p6o9" a={a} k={1} x={lerp(1350, 1780, k)} y={1080 - bob(4.4)} s={1.6} vira={0.6} rot={8} expr="ri" passo={s_(a * 14)} />
    </g>
    {[0, 0.35, 0.7].map((d) => <Poeira key={d} a={a} de={C.p9 + d} x={lerp(100, 900, d)} y={1070} s={1.4} />)}
  </V>;
};
// ---------------------------------------------------------------- P10 — "a saber.": chegam à porta, com vergonha da roupa; Maria chama
const c10 = (a: number) => {
  const chama = a > M.saber - 0.1 ? s_((a - M.saber) * 13) : 0;
  return <V>
    <CasaBelem28 id="p6c10" a={a} />
    <g filter="url(#t2)">
      <Pastor n={0} a={a} id="p6pa0" x={190} y={1120} s={2} expr="triste" vira={0.6} incl={9} maoE={[-14, -170]} maoD={[14, -170]} />
      <Pastor n={1} a={a} id="p6pa1" x={500} y={1140} s={2.05} expr="triste" vira={0.6} incl={11} maoE={[-12, -150]} maoD={[14, -150]} />
      <Pastor n={2} a={a} id="p6pa2" x={780} y={1130} s={2.2} expr="espanto" vira={0.7} incl={-4} maoE={[-14, -160]} maoD={[14, -160]} />
      <Ps id="p6m10" a={a} k={2} x={1250} y={1170} s={2.2} {...MARIA2} expr="sorri" vira={-0.7} incl={-5} maoE={[-118 - 22 * chama, -212 + 20 * chama]} maoD={[44, -150]} />
      <Berco a={a} x={1660} y={1110} s={0.85} />
      <Ov id="p6o10" a={a} k={1} x={970} y={1100} s={1.35} vira={0.3} olho={[-16, 0]} expr="doce" maoE={[-118, -130]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P11 — "Então falta você.": alguém de hoje, do lado de fora, olhando o lugar vazio
const c11 = (a: number) => {
  const t = salta(a, M.faltaV - 0.06, 0.3, 2), eu = a > M.voce - 0.05;
  return <V>
    <CasaBelem28 id="p6c11" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1100 1090)"><LugarVazio a={a} s={1.65} /></g>
      <Berco a={a} x={1590} y={1100} s={0.95} />
      <Hoje28 id="p6h11" a={a} x={300} y={1180} s={2.45} expr={eu ? "espanto" : "triste"} vira={0.75} incl={eu ? -3 : 5} maoE={eu ? [-8, -188] : [-66, -128]} maoD={[66, -128]} />
      <Ov id="p6o11" a={a} k={1} x={690} y={1125} s={1.8} vira={-0.55} olho={[-18, -8]} expr={eu ? "doce" : "feliz"} maoE={[lerp(-70, -109, suave(a, M.voce - 0.2, M.voce + 0.3)), lerp(-62, -144, suave(a, M.voce - 0.2, M.voce + 0.3))]} />
    </g>
    <Placa x={1360} y={165} w={640} linhas={[["FALTA *VOCÊ*", 100]]} s={t} />
  </V>;
};
// ---------------------------------------------------------------- P12 — "Ajoelhado, do lado da manjedoura,": a ovelha leva pela mão; ela ajoelha no contorno
const c12 = (a: number) => {
  const anda = suave(a, C.p12 - 0.2, M.ajoel + 0.62), ajo = a >= M.ajoel + 0.66, acende = suave(a, M.ajoel + 0.66, M.lado + 0.3), some = suave(a, M.manj, M.manj + 0.5);
  const sai = suave(a, M.ajoel + 0.66, M.manj + 0.1);
  const hx = lerp(470, 920, anda), passo = ajo ? 0 : 16 * abs(s_(a * 9));
  const ox = lerp(hx + 385, 470, sai);
  const ovelha = <Ov id="p6o12" a={a} k={1} sentada={sai >= 1} x={ox} y={(sai >= 1 ? 970 : 995) - (sai < 1 ? 14 * abs(s_(a * 9)) : 0)} s={1.85} vira={ajo ? lerp(-0.7, 0.8, sai) : -0.6} olho={[ajo ? 16 : -16, 0]} expr={ajo ? (sai >= 1 ? "reza" : "doce") : "feliz"} maoE={sai <= 0 ? [(hx + 178 - ox) / 1.85, (985 - passo - 128 * 2.3 - 995 + 14 * abs(s_(a * 9))) / 1.85] : undefined} />;
  return <V>
    <CasaBelem28 id="p6c12" a={a} />
    <g filter="url(#t2)">
      {some < 1 && <g transform="translate(920 980)" opacity={1 - some}><LugarVazio a={a} s={2.25} acende={acende} /></g>}
      <Berco a={a} x={1570} y={1000} s={0.98} luz={0.85 + 0.15 * acende} />
      {ajo && ovelha}
      <Hoje28 id="p6h12" a={a} x={hx} y={985 - passo} s={2.3} joelhos={ajo} expr={a > M.manj ? "olhos-fechados" : "calmo"} vira={0.7} incl={ajo ? 9 * suave(a, M.ajoel + 0.66, M.lado) : 0} maoE={ajo ? [-6, -188] : [-60, -130]} maoD={ajo ? [20, -190] : [66, -128]} />
      {!ajo && ovelha}
    </g>
    <Poeira a={a} de={M.ajoel + 0.66} x={920} y={975} s={1.3} />
    <Brilhos a={a} pts={[[640, 420, 34 * acende], [1200, 380, 30 * acende], [700, 800, 22 * acende], [1180, 700, 24 * acende]]} />
  </V>;
};
// ---------------------------------------------------------------- P13 — "com a vida do jeito que ela tá hoje.": a mochila aberta: conta, remédio, foto
const c13 = (a: number) => {
  const c = salta(a, M.vida - 0.08, 0.32, 2), r = salta(a, M.jeito - 0.05, 0.32, 2), f = salta(a, M.hojeD - 0.3, 0.32, 2);
  return <V>
    <CasaBelem28 id="p6c13" a={a} />
    <g filter="url(#t2)">
      <Berco a={a} x={1660} y={830} s={0.85} luz={0.9} />
      <Hoje28 id="p6h13" a={a} x={630} y={1050} s={2.7} joelhos mochila={false} expr={a > M.jeito ? "chora" : "olhos-fechados"} lagrima={0.7 * suave(a, M.jeito, M.hojeD)} vira={0.55} incl={8} maoE={[-6, -184]} maoD={[24, -186]} />
      <g transform="translate(1180 915) scale(1.2)"><MochilaAberta /></g>
      {c > 0 && <g transform={`translate(${lerp(1180, 1010, c)} ${lerp(820, 650, c)}) rotate(-12) scale(${c})`}><Conta /></g>}
      {r > 0 && <g transform={`translate(${lerp(1180, 1470, r)} ${lerp(820, 915, r)}) scale(${1.15 * r})`}><Remedio /></g>}
      {f > 0 && <g transform={`translate(${lerp(1180, 1290, f)} ${lerp(820, 590, f)}) rotate(8) scale(${f})`}><Foto /></g>}
      <Ov id="p6o13" a={a} k={1} sentada x={245} y={1000} s={1.6} vira={0.8} olho={[18, 0]} expr="doce" />
    </g>
  </V>;
};
// ---------------------------------------------------------------- casa bagunçada de hoje (de dia)
const Prato: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={72} ry={17} fill="#fffaf0" stroke={L} strokeWidth={4.5} /><ellipse rx={40} ry={8} fill="#e8d8b0" stroke={L} strokeWidth={2.4} /></g>;
const Casa: React.FC<{ a: number; id: string; porta: number }> = ({ a, id, porta }) => <g>
  <rect x={-100} y={-100} width={2120} height={1000} fill="#cfd8d4" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${40 + i * 200} -100 L${40 + i * 200} 860`} stroke="#c2cdc8" strokeWidth={40} />)}
  <path d="M-100 850 L2020 850 L2020 1200 L-100 1200 Z" fill="#c9a070" stroke={L} strokeWidth={5} />{[930, 1020].map((y) => <path key={y} d={`M-100 ${y} L2020 ${y}`} stroke={L} strokeWidth={3} opacity={0.25} />)}
  <g filter="url(#t2)">
    {/* janela */}
    <rect x={640} y={250} width={300} height={260} rx={10} fill="#a9d6ea" stroke={L} strokeWidth={20} /><circle cx={860} cy={330} r={38} fill="#fbdc7c" stroke={L} strokeWidth={4} /><path d="M790 250 L790 510 M640 380 L940 380" stroke="#fffaf0" strokeWidth={10} /><path d="M610 230 Q700 330 620 540 L590 540 L590 230 Z" fill="#e2a05a" stroke={L} strokeWidth={5} />
    <g transform="translate(455 330) rotate(-14)"><rect x={-70} y={-56} width={140} height={112} fill="#a8683a" stroke={L} strokeWidth={5} /><rect x={-52} y={-38} width={104} height={76} fill="#fbeccb" stroke={L} strokeWidth={3} /><path d="M-40 30 L-10 -10 L12 14 L30 -4 L46 30 Z" fill="#8fb0a6" stroke={L} strokeWidth={3} /></g>
    {/* pia com louça */}
    <rect x={-40} y={640} width={460} height={260} fill="#b9793f" stroke={L} strokeWidth={6} /><rect x={-60} y={610} width={500} height={44} fill="#dcd4c4" stroke={L} strokeWidth={6} /><path d="M190 672 L190 900" stroke={L} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Prato key={i} x={110 + 10 * s_(i * 2.3) + 3 * s_(a * 3) * (i / 5)} y={594 - i * 26} r={5 * s_(i * 1.9)} />)}
    <path d="M230 608 L226 520 L316 520 L312 608 Z" fill="#8a8f96" stroke={L} strokeWidth={5} /><path d="M316 540 L380 524" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M360 606 l-6 -60 l46 0 l-6 60 Z" fill="#e2705a" stroke={L} strokeWidth={4} />
    {/* porta */}
    <g>
      <rect x={1440} y={220} width={400} height={650} fill={porta > 0 ? "#fff3c4" : "#8a5631"} stroke={L} strokeWidth={8} />
      {porta > 0 && <g><clipPath id={`${id}vao`}><rect x={1444} y={224} width={392} height={642} /></clipPath><g clipPath={`url(#${id}vao)`}><rect x={1440} y={220} width={400} height={650} fill="#ffe9a8" /><path d="M1440 790 L1840 790 L1840 880 L1440 880 Z" fill="#e2c48c" /><Raio a={a} /><Berco a={a} x={1650} y={850} s={0.62} luz={1} /></g></g>}
      <g transform={`translate(1840 0) scale(${1 - 0.86 * porta} 1) translate(-1840 0)`}><rect x={1444} y={224} width={392} height={642} fill="#a8683a" stroke={L} strokeWidth={6} /><rect x={1494} y={270} width={292} height={230} rx={10} fill="none" stroke={L} strokeWidth={5} opacity={0.5} /><rect x={1494} y={560} width={292} height={240} rx={10} fill="none" stroke={L} strokeWidth={5} opacity={0.5} /><circle cx={1490} cy={540} r={18} fill="#f2c94c" stroke={L} strokeWidth={5} /></g>
      <rect x={1440} y={220} width={400} height={650} fill="none" stroke={L} strokeWidth={24} /><rect x={1440} y={220} width={400} height={650} fill="none" stroke="#e8cf9c" strokeWidth={12} />
    </g>
    {/* sofá torto */}
    <g transform="translate(960 830) rotate(-4)">
      <path d="M-330 -210 Q-330 -260 -280 -260 L280 -260 Q330 -260 330 -210 L330 0 L-330 0 Z" fill="#7f9fc4" stroke={L} strokeWidth={6} /><rect x={-380} y={-140} width={90} height={160} rx={36} fill="#6b8bb0" stroke={L} strokeWidth={6} /><rect x={290} y={-140} width={90} height={160} rx={36} fill="#6b8bb0" stroke={L} strokeWidth={6} /><rect x={-300} y={-70} width={600} height={90} rx={20} fill="#8fb0d4" stroke={L} strokeWidth={6} /><path d="M0 -66 L0 16" stroke={L} strokeWidth={4} />{[-300, 300].map((x) => <path key={x} d={`M${x} 22 l0 30`} stroke={L} strokeWidth={22} strokeLinecap="round" />)}
      <g transform="translate(-210 -120) rotate(-24)"><rect x={-60} y={-50} width={120} height={100} rx={30} fill="#e2705a" stroke={L} strokeWidth={5} /></g>
      <path d="M180 -262 q60 -10 90 30 q-6 60 -20 90 q-26 -14 -30 -40 q-20 40 -44 30 q6 -40 -10 -70 Z" fill="#f2c94c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    </g>
    {/* brinquedos e roupas no chão */}
    <g transform="translate(560 960) rotate(-12)"><rect x={-45} y={-70} width={90} height={70} fill="#e2705a" stroke={L} strokeWidth={5} /><circle cx={-20} cy={-78} r={14} fill="#e2705a" stroke={L} strokeWidth={4} /><circle cx={20} cy={-78} r={14} fill="#e2705a" stroke={L} strokeWidth={4} /></g>
    <rect x={640} y={890} width={66} height={66} fill="#8fc0a9" stroke={L} strokeWidth={5} transform="rotate(18 673 923)" />
    <circle cx={1330} cy={915} r={56} fill="#f6d27a" stroke={L} strokeWidth={5} /><path d="M1280 890 Q1340 920 1378 882" fill="none" stroke="#d8553f" strokeWidth={14} />
    <path d="M1420 960 q40 -44 90 -20 q60 -16 90 24 q-30 30 -80 18 q-60 24 -100 -22 Z" fill="#b79ad0" stroke={L} strokeWidth={5} /><path d="M330 970 l60 -26 l34 20 l-18 22 l28 26 l-40 14 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
  </g>
</g>;
const Raio: React.FC<{ a: number }> = ({ a }) => <ellipse cx={1640} cy={560} rx={260} ry={400} fill="#fffbe6" opacity={0.8 + 0.15 * s_(a * 3)} filter="url(#bri2)" />;
// ---------------------------------------------------------------- P14 — "Ele não nasceu porque a casa tava arrumada.": flash da casa bagunçada
const c14 = (a: number) => {
  const flash = 1 - k01(a, C.p14, C.p14 + 0.3), cai = salta(a, M.arrum - 0.08, 0.4, 1.2);
  return <V>
    <Casa a={a} id="p6k14" porta={0} />
    <g filter="url(#t2)">
      <Hoje28 id="p6h14" a={a} x={900} y={1170} s={2.35} mochila={false} expr="triste" vira={-0.2} incl={-8} maoD={[46, -312]} maoE={[-70, -140]} />
      <Ov id="p6o14" a={a} k={1} x={1270} y={1100} s={1.65} vira={0.5} olho={[16, -6]} expr={cai > 0 ? "surpresa" : "firme"} maoD={[112, -128]} />
      {[0, 1, 2, 3].map((i) => <Prato key={i} x={1475 + (3 + i * 9) * s_(a * 6) * (1 - 0.3 * cai) + i * 3} y={866 - i * 30} r={i * 6 * s_(a * 6)} />)}
    </g>
    {flash > 0 && <rect x={-100} y={-100} width={2120} height={1300} fill="#fffbe6" opacity={flash} />}
  </V>;
};
// ---------------------------------------------------------------- P15 — "Ele nasceu porque a casa precisava dele.": a porta abre, a luz da manjedoura entra; a bagunça continua
const c15 = (a: number) => {
  const p = suave(a, M.ele2 + 0.05, M.porque2 + 0.25), luz = suave(a, M.porque2 - 0.2, M.casa2 + 0.3), t = salta(a, M.precisava - 0.05, 0.35, 1.8), ve = a > M.porque2;
  return <V>
    <Casa a={a} id="p6k15" porta={p} />
    {luz > 0 && <g><rect x={-100} y={-100} width={2120} height={1300} fill="#ffb84a" opacity={0.26 * luz} style={{ mixBlendMode: "multiply" }} /><path d="M1450 260 L1820 250 L1500 1180 L120 1180 Z" fill="#ffe89a" opacity={0.42 * luz} /><ellipse cx={1500} cy={640} rx={700} ry={520} fill="#fff1b8" opacity={0.45 * luz} filter="url(#bri2)" /></g>}
    <g filter="url(#t2)">
      {p > 0.5 && <g opacity={k01(p, 0.5, 0.9)}><Berco a={a} x={1650} y={850} s={0.62} luz={0.5} /></g>}
      <Hoje28 id="p6h15" a={a} x={lerp(900, 930, luz)} y={1170} s={2.35} mochila={false} cansada={1 - luz} expr={ve ? (a > M.precisava + 0.45 ? "sorri" : a > M.precisava ? "chora" : "espanto") : "triste"} lagrima={0.6 * suave(a, M.precisava, M.precisava + 0.6)} vira={lerp(-0.2, 0.85, luz)} incl={lerp(-8, 4, luz)} maoE={[lerp(-70, -10, luz), lerp(-140, -188, luz)]} maoD={[lerp(46, 14, luz), lerp(-312, -188, luz)]} />
      <Ov id="p6o15" a={a} k={1} x={1270} y={1100} s={1.65} vira={0.7} olho={[18, -4]} expr={a > M.precisava ? "feliz" : ve ? "doce" : "surpresa"} />
      {[0, 1, 2, 3].map((i) => <Prato key={i} x={1500 + i * 5} y={1010 - i * 28} r={3 * s_(i * 2)} />)}
    </g>
    <Placa x={1270} y={190} w={780} linhas={[["*PRECISAVA* DELE", 96]]} s={t} />
    <Brilhos a={a} pts={[[1330, 330, 32 * luz], [560, 420, 24 * luz], [1130, 560, 28 * luz], [300, 300, 20 * luz]]} />
  </V>;
};

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cena: c1, cam: push(1, 1.06, 900, 600) },
  { de: C.p2, cena: c2, cam: push(1, 1.08, 960, 560) },
  { de: C.p3, cena: c3, cam: push(1, 1.06, 1000, 600) },
  { de: C.p4, cena: c4, cam: push(1, 1.05, 1000, 560) },
  { de: C.p5, cena: c5, cam: push(1, 1.06, 850, 600) },
  { de: C.p6, cena: c6, cam: push(1.03, 1.08, 960, 500) },
  { de: C.p7, cena: c7, cam: push(1, 1.07, 920, 660) },
  { de: C.p8, cena: c8, cam: push(1, 1.05, 960, 600) },
  { de: C.p9, cena: c9, cam: push(1, 1.04, 960, 600) },
  { de: C.p10, cena: c10, cam: push(1, 1.05, 1000, 600) },
  { de: C.p11, cena: c11, cam: push(1, 1.05, 900, 600) },
  { de: C.p12, cena: c12, cam: push(1, 1.07, 1100, 640) },
  { de: C.p13, cena: c13, cam: push(1, 1.07, 1000, 640) },
  { de: C.p14, cena: c14, cam: push(1.05, 1, 960, 600) },
  { de: C.p15, cena: c15, cam: push(1, 1.07, 1200, 600) },
];
export const APOIO_6: Ap[] = [
  { t: M.quarta - 0.05, txt: "E A *QUARTA*..." },
  { t: M.falta - 0.05, txt: "NÃO TÁ NO *SEU* PRESÉPIO" },
  { t: M.maria - 0.05, txt: "MARIA, JOSÉ E O *MENINO*" },
  { t: M.agora - 0.05, txt: "OLHA O RECADO DO *ANJO*" },
  { t: M.hoje - 0.05, txt: "*HOJE* NASCEU O SALVADOR", ate: C.p6 },
  { t: M.pastor - 0.05, txt: "PASTOR ERA GENTE *SIMPLES*" },
  { t: M.trab - 0.05, txt: "TRABALHAVA ENQUANTO SE *DORMIA*" },
  { t: M.foram - 0.05, txt: "OS *PRIMEIROS* A SABER", ate: C.p11 },
  { t: M.ajoel - 0.05, txt: "*AJOELHADO* PERTO DELE" },
  { t: M.com - 0.05, txt: "COM A VIDA DO *JEITO* QUE TÁ" },
  { t: M.ele - 0.05, txt: "NÃO FOI PELA CASA *ARRUMADA*", ate: C.p15 },
];
export const SFX_6: Sfx[] = [
  { t: M.quarta, sfx: "pop", forca: 0.4 },
  { t: M.falta, sfx: "ding", forca: 0.4 },
  { t: C.p3 + 0.1, sfx: "luz_passa", forca: 0.45 },
  { t: M.anjo - 0.05, sfx: "coral_brilho", forca: 0.45 },
  { t: M.voces, sfx: "luz", forca: 0.5 },
  { t: M.voces2, sfx: "pop", forca: 0.45 },
  { t: C.p9, sfx: "poeira", forca: 0.4 },
  { t: M.voce, sfx: "coracao", forca: 0.55 },
  { t: M.ajoel + 0.66, sfx: "coral_brilho", forca: 0.4 },
  { t: M.vida, sfx: "pano", forca: 0.35 },
  { t: C.p14, sfx: "whoosh", forca: 0.4 },
  { t: M.ele2 + 0.05, sfx: "porta", forca: 0.5 },
  { t: M.precisava, sfx: "sino", forca: 0.4 },
];
