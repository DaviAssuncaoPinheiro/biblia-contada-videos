// Ep. 29 — PARTE 5: item 3, SEU JEITO (I3–I3g). A lista "do meu jeito", Naamã, o recado, o ensaio do milagre, os sete mergulhos e o presente na porta.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { CRIANCA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Sala7 } from "../27-nao-vai-existir-no-ceu/elenco7";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Agua29, Balao, Campo27, ELISEU29, J27, JESUS2, Jordao29, Manchas, NAAMA, NAAMA_RIO, Placa, Rafa, Ref26, Sofa29, Terra29 } from "./kit29";
import { BracoLepra, Carroca, Monte, Numero, Presente, Roupa, ToucaBanho, Turbantao } from "./elenco5";

const L = "#3b2416", s_ = Math.sin, abs = Math.abs;
const M = {
  faz: w("I3", "fazer"), jeito: w("I3", "jeito"),
  gen: w("I3b", "general"), rico: w("I3b", "rico"), resp: w("I3b", "respeitado"), tinha: w("I3b", "tinha"), lepra: w("I3b", "lepra"), ele: w("I3b", "Ele"), eli: w("I3b", "Eliseu"), prata: w("I3b", "prata"), ouro: w("I3b", "ouro"), dez: w("I3b", "dez"), festa: w("I3b", "festa"),
  nem: w("I3c", "nem"), saiu: w("I3c", "saiu"), mandou: w("I3c", "Mandou"), recado: w("I3c", "recado"), vai: w("I3c", "vai"), sete: w("I3c", "sete"), vezes: w("I3c", "vezes"), jordao: w("I3c", "Jordão"),
  fur: w("I3d", "furioso"), ele2: w("I3d", "Ele"), milagre: w("I3d", "milagre"), prof: w("I3d", "profeta"), sair: w("I3d", "sair"), orar: w("I3d", "orar"), passar: w("I3d", "passar"), mao: w("I3d", "mão"), ferida: w("I3d", "ferida"),
  quase: w("I3e", "quase"), casa: w("I3e", "casa"), por: w("I3e", "Por"), orgulho: w("I3e", "orgulho"), ate: w("I3e", "Até"), empr: w("I3e", "empregados"), perg: w("I3e", "perguntaram"), se: w("I3e", "se"), dificil: w("I3e", "difícil"), senhor: w("I3e", "senhor"),
  desceu: w("I3f", "desceu"), uma: w("I3f", "Uma"), duas: w("I3f", "Duas"), tres: w("I3f", "Três"), seis: w("I3f", "Seis"), setima: w("I3f", "sétima"), pele: w("I3f", "pele"), limpa: w("I3f", "limpa"), crianca: w("I3f", "criança"),
  resp2: w("I3g", "respondeu"), voce: w("I3g", "você"), so: w("I3g", "Só"), jeito2: w("I3g", "jeito"), ens: w("I3g", "ensaiou"),
};
const HIT = D(M.pele - 0.08), POP = D(M.quase - 0.42);
const C = {
  p1: INI.i3, p2: D(w("I3b", "Naamã") - 0.08), p3: D(M.tinha - 0.16), p4: D(M.ele - 0.06), p5: D(M.prata - 0.14), p6: D(w("I3c", "E") - 0.08), p7: D(M.mandou - 0.08), p8: D(M.vai - 0.08),
  p9: D(w("I3d", "Naamã") - 0.08), p10: D(M.ele2 - 0.08), p11: D(M.prof - 0.1), p12: D(M.passar - 0.14), p13: D(w("I3e", "E") - 0.06), p14: D(M.por - 0.08), p15: D(M.ate - 0.06), p16: D(M.se - 0.1),
  p17: D(w("I3f", "Aí") - 0.08), p18: D(M.uma - 0.12), p19: D(w("I3f", "E") - 0.08), p20: HIT, p21: D(M.crianca - 0.55), p22: D(w("I3g", "Talvez") - 0.1), p23: D(M.so - 0.08),
};

const EMPREGADO = { tunica: "#d9b98a", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#2f2018", barba: "curta" as const, barbaCor: "#2f2018" };
const EMPREGADA = { tunica: "#8fb0a6", faixa: "#8a5631", mulher: true, cabeca: "veu" as const, cabecaCor: "#e6c06a", cabecaCor2: "#c99f45" };
/** Naamã com as manchas (k) */
const Naama: React.FC<Omit<React.ComponentProps<typeof Ps>, "frente"> & { man?: number; extra?: React.ReactNode }> = ({ man = 1, extra, ...p }) => <Ps {...NAAMA} {...p} frente={<g><g transform={`rotate(${p.incl ?? 0} 0 -246)`}><Manchas k={man} /></g>{extra}</g>} />;

// ---------------------------------------------------------------- P1 — a lista DO MEU JEITO
const lista1 = (a: number) => {
  const u = suave(a, M.faz - 0.35, M.jeito - 0.2), chao = suave(a, M.jeito - 0.35, M.jeito + 0.15), trop = salta(a, M.jeito + 0.02, 0.3, 2), h = lerp(90, 430, u);
  return <V>
    <Campo27 id="p5a" />
    <g filter="url(#t2)">
      {chao > 0 && <g><path d={`M1080 920 L${lerp(1080, 250, chao)} 930 L${lerp(1090, 265, chao)} 984 L1400 968 Z`} fill="#fffaf0" {...J27} />{[0, 1, 2, 3, 4, 5, 6].map((i) => 1000 - i * 112 > lerp(1080, 250, chao) && <path key={i} d={`M${1000 - i * 112} 950 l70 2`} stroke={L} strokeWidth={8} opacity={0.4} strokeLinecap="round" />)}<circle cx={lerp(1080, 250, chao)} cy={956} r={30} fill="#f4e1b9" {...J27} /></g>}
      <Rafa id="p5r1" a={a} k={2} x={830} y={940} s={2.2} expr="sorri" olho={[14, 0]} incl={3} maoE={[-70, -130]} maoD={[108, -196]} />
      <Ps id="p5j1" a={a} k={0} x={1660} y={940} s={2.3} {...JESUS2} expr={a > M.jeito ? "sorri" : "calmo"} vira={-0.6} olho={[-12, 4]} maoE={[-118, -188]} maoD={[60, -124]} />
      <g transform="translate(1235 500)">
        <path d={`M-175 0 L175 0 L${170 + 6 * s_(a * 3)} ${h} Q0 ${h + 30} -170 ${h} Z`} fill="#fffaf0" {...J27} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => 200 + i * 42 < h - 20 && <g key={i}><rect x={-140} y={188 + i * 42} width={24} height={24} rx={5} fill="#cfe8b4" {...J27} strokeWidth={3} /><path d={`M-96 ${200 + i * 42} l${210 - (i % 3) * 50} 2`} stroke={L} strokeWidth={8} opacity={0.45} strokeLinecap="round" /></g>)}
        <text y={74} fontFamily={FONTE.titulo} fontSize={80} fill={COR.tinta} textAnchor="middle">{h > 80 ? "DO MEU" : ""}</text>
        {h > 165 && <text y={160} fontFamily={FONTE.titulo} fontSize={96} fill="#c8392b" textAnchor="middle">JEITO</text>}
        <rect x={-196} y={-30} width={392} height={44} rx={22} fill="#e8c999" {...J27} strokeWidth={5} />
      </g>
      <Ov id="p5o1" a={a} k={1} x={lerp(130, 390, suave(a, C.p1, M.jeito))} y={975} s={1.55} rot={24 * trop} expr={a > M.jeito ? "surpresa" : "doce"} olho={[20, a > M.jeito ? 14 : -8]} pulo={a > M.jeito ? 60 * s_(Math.PI * k01(a, M.jeito, M.jeito + 0.45)) : 14 * abs(s_(a * 7))} maoE={a > M.jeito ? [-100, -190] : [-62, -96]} maoD={a > M.jeito ? [110, -170] : [66, -100]} />
    </g>
    {a > M.jeito && <Impacto a={a} de={M.jeito + 0.03} x={430} y={900} r={200} n={10} />}
  </V>;
};
// ---------------------------------------------------------------- P2 — general, rico, respeitado
const cena2 = (a: number) => {
  const ent = Easing.out(Easing.cubic)(k01(a, C.p2, C.p2 + 0.6)), rev = suave(a, M.resp - 0.2, M.resp + 0.15), p = pulso(a, [M.gen, M.rico, M.resp], 6);
  return <V>
    <Terra29 id="p5b" a={a} estrada />
    <g filter="url(#t2)">
      {[{ x: 520, esp: false, pre: EMPREGADO }, { x: 1590, esp: true, pre: EMPREGADA }].map((q, i) => <Ps key={i} id={`p5s${i}`} a={a} k={i} x={q.x} y={1090} s={1.7} {...q.pre} esp={q.esp} rot={16 * rev} expr={rev > 0.5 ? "olhos-fechados" : "sorri"} vira={0.6} maoE={[-20, -150]} maoD={[20, -150]} />)}
      <g transform={`translate(${lerp(-200, 0, ent)} ${-12 * abs(s_(a * 6)) * (1 - ent)})`}>
        <Naama id="p5n2" a={a} k={2} x={1030} y={1230 + 6 * p} s={2.7 + 0.08 * p} expr="firme" incl={-6} maoE={[-86, -128]} maoD={[30, -170]} man={0}
          extra={<g>{[[-30, -200], [-12, -190], [-32, -180]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${salta(a, M.gen + i * 0.14, 0.2)})`}><path d="M-6 -12 L6 -12 L3 0 L-3 0 Z" fill="#d8392b" stroke={L} strokeWidth={2} /><circle cy={5} r={8} fill="#f6c945" stroke={L} strokeWidth={2.4} /></g>)}</g>} />
      </g>
      <Ov id="p5o2" a={a} k={1} x={250} y={1180} s={1.75} expr="surpresa" vira={0.6} olho={[20, -14]} maoE={[-60, -100]} maoD={[92, -200]} />
      <g transform={`translate(${250 + 92 * 1.75} ${1180 - 200 * 1.75}) rotate(${6 * s_(a * 5)})`}><path d="M0 40 L0 -190" stroke={L} strokeWidth={14} strokeLinecap="round" /><path d="M0 -190 Q60 -210 140 -180 L120 -140 L140 -100 Q60 -126 0 -106 Z" fill="#b8432e" {...J27} /><circle cx={58} cy={-148} r={20} fill="#f6c945" {...J27} /></g>
    </g>
    <Brilhos a={a} pts={[[800, 330, 30], [1280, 300, 38], [1330, 640, 26]]} />
    {a > M.rico - 0.05 && [0, 1, 2, 3, 4].map((i) => { const t = k01(a, M.rico + i * 0.08, M.rico + 0.8 + i * 0.08); return t > 0 && t < 1 ? <circle key={i} cx={780 + i * 130} cy={lerp(-60, 1100, t * t)} r={28} fill="#f6c945" stroke={L} strokeWidth={5} /> : null; })}
    <Placa x={1430} y={150} w={620} rot={2} linhas={[["*GENERAL*", 120]]} s={salta(a, M.gen - 0.05, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P3 — tinha lepra
const cena3 = (a: number) => {
  const sobe = suave(a, C.p3 + 0.1, M.tinha + 0.2), man = k01(a, M.lepra - 0.08, M.lepra + 0.3), mx = lerp(80, 150, sobe), my = lerp(-130, -212, sobe);
  return <V>
    <Terra29 id="p5c" a={a} />
    <g filter="url(#t2)">
      <Naama id="p5n3" a={a} k={2} x={1040} y={1480} s={3.4} expr={man > 0 ? "triste" : "firme"} incl={5 * sobe} olho={[14, 10]} maoE={[-64, -130]} maoD={[mx, my]} man={man} extra={sobe > 0.4 && <BracoLepra de={[84, lerp(-190, -214, sobe)]} ate={[mx + 6, my]} k={man} />} />
      <Ov id="p5o3" a={a} k={1} x={380} y={1230} s={2.5} expr={man > 0.2 ? "triste" : "doce"} vira={0.6} olho={[22, -6]} incl={man > 0.2 ? 10 : 0} maoE={[-20, -128]} maoD={man > 0.2 ? [24, -130] : [66, -100]} />
    </g>
    {a > M.lepra - 0.08 && <Impacto a={a} de={M.lepra - 0.06} x={1500} y={760} r={230} n={10} />}
    <Placa x={1480} y={160} w={640} rot={2} linhas={[["*LEPRA*", 150]]} s={salta(a, M.lepra - 0.05, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P4 — foi atrás do profeta: a carroça pega estrada
const cena4 = (a: number) => {
  const x = lerp(520, 1120, k01(a, C.p4, C.p5));
  return <V>
    <Terra29 id="p5d" a={a} estrada />
    <g filter="url(#t2)">
      <g transform={`translate(${x} ${1010 - 6 * abs(s_(a * 9))})`}><Carroca giro={(x * 0.8) % 360}>
        <g transform="translate(-130 0)"><Monte s={0.85} /></g><g transform="translate(40 0)"><Monte ouro s={0.95} /></g>
        <path d="M110 -250 L260 -250 M120 -250 L120 0 M250 -250 L250 0" stroke={L} strokeWidth={9} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${146 + i * 40} -248) scale(0.7)`}><Roupa i={i} a={a * 2} /></g>)}
      </Carroca></g>
      <Naama id="p5n4" a={a} k={2} x={x + 590} y={1060 - 14 * abs(s_(a * 7))} s={1.9} expr="firme" vira={0.6} olho={[14, 0]} maoE={[-100, -140]} maoD={[84, -150]} />
      <Ov id="p5o4" a={a} k={1} x={x - 420} y={1060} s={1.8} expr="feliz" vira={0.6} olho={[20, 0]} passo={a * 2.2} pulo={18 * abs(s_(a * 7))} maoE={[-58, -96]} maoD={[96, -130]} />
    </g>
    <Placa x={1400} y={150} w={700} rot={-2} linhas={[["ATÉ *ELISEU*", 110]]} s={salta(a, M.eli - 0.08, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P5 — prata, ouro, dez roupas de festa
const cena5 = (a: number) => <V>
  <Terra29 id="p5e" a={a} />
  <g filter="url(#t2)">
    <path d="M240 90 L240 900 M1800 90 L1800 900" stroke={L} strokeWidth={30} /><path d="M240 90 L240 900 M1800 90 L1800 900" stroke="#a8683a" strokeWidth={18} />
    <path d="M240 300 Q1020 370 1800 300" stroke={L} strokeWidth={8} fill="none" />
    {Array.from({ length: 10 }, (_, i) => { const x = 340 + i * 150, u = (x - 240) / 1560; return <g key={i} transform={`translate(${x} ${300 + 140 * u * (1 - u)})`}><Roupa i={i} a={a} s={1.35 * salta(a, M.dez - 0.15 + i * 0.075, 0.22)} /></g>; })}
    <g transform="translate(1040 1120) scale(1.35)"><Carroca>
      <g transform="translate(-125 0)"><Monte s={1.25 * salta(a, M.prata - 0.08, 0.26)} /></g><g transform="translate(130 0)"><Monte ouro s={1.25 * salta(a, M.ouro - 0.08, 0.26)} /></g>
    </Carroca></g>
    <Ov id="p5o5" a={a} k={1} x={330} y={1150} s={2.15} expr={a > M.dez ? "ri" : "surpresa"} vira={0.6} olho={[20, -10]} pulo={a > M.dez ? 26 * abs(s_(a * 8)) : 0} maoE={a > M.dez ? [-80, -190] : [-58, -96]} maoD={[100, -180]} />
  </g>
  <Brilhos a={a} pts={[[760, 610, 30], [1290, 600, 34], [1040, 520, 22]]} />
</V>;
// ---------------------------------------------------------------- casa do profeta
const Casa: React.FC<{ a: number; abre: number; espia?: boolean }> = ({ a, abre, espia }) => <g>
  <path d="M1110 900 L1110 330 L1880 330 L1880 900 Z" fill="#f4dfb4" {...J27} strokeWidth={7} /><path d="M1080 340 L1910 340 L1910 280 L1080 280 Z" fill="#c9a06a" {...J27} strokeWidth={7} />{[1180, 1290, 1700, 1810].map((x) => <circle key={x} cx={x} cy={372} r={14} fill="#a8683a" {...J27} />)}
  <path d="M1250 900 L1250 560 Q1250 450 1360 450 Q1470 450 1470 560 L1470 900 Z" fill="#6b4329" {...J27} strokeWidth={7} />
  <g transform={`translate(1250 0) scale(${1 - 0.8 * abre} 1)`}><path d="M0 900 L0 560 Q0 450 110 450 Q220 450 220 560 L220 900 Z" fill="#a8683a" {...J27} strokeWidth={6} />{[55, 110, 165].map((x) => <path key={x} d={`M${x} 480 L${x} 896`} stroke={L} strokeWidth={4} opacity={0.5} />)}<circle cx={180} cy={690} r={17} fill="#e0a53a" {...J27} /></g>
  <rect x={1570} y={480} width={220} height={200} rx={20} fill="#fff1b8" {...J27} strokeWidth={7} />
  {espia && <g><clipPath id="p5jan"><rect x={1574} y={484} width={212} height={192} rx={16} /></clipPath><g clipPath="url(#p5jan)"><Ps id="p5eli" a={a} k={3} x={1690} y={1010} s={1.45} {...ELISEU29} expr="sorri" vira={-0.3} maoE={[-20, -200 + 6 * s_(a * 3)]} maoD={[60, -130]} /></g><path d="M1545 686 L1815 686 L1815 712 L1545 712 Z" fill="#c9a06a" {...J27} /></g>}
  <g transform="translate(1840 900)"><path d="M-40 -90 L40 -90 L28 0 L-28 0 Z" fill="#c25a41" {...J27} />{[-30, 0, 30].map((x, i) => <path key={x} d={`M0 -90 q${x} -40 ${x * 1.6 + 4 * s_(a * 2 + i)} -80`} stroke="#6b9150" strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>
</g>;
const cena6 = (a: number) => {
  const abre = suave(a, M.saiu - 0.05, M.saiu + 0.35), sai = suave(a, M.saiu + 0.15, M.saiu + 0.8), toc = a < M.saiu ? abs(s_(a * 9)) : 0;
  return <V>
    <Terra29 id="p5f" a={a} />
    <g filter="url(#t2)">
      <Casa a={a} abre={abre} espia />
      {abre > 0.3 && <Ps id="p5m6" a={a} k={2} x={lerp(1360, 1130, sai)} y={lerp(890, 990, sai) - 12 * abs(s_(a * 9)) * (1 - sai)} s={1.35} {...CRIANCA2} expr="sorri" vira={-0.6} maoE={[-70, -170]} maoD={[40, -120]} objE={<path d="M-30 -30 L26 -36 L30 14 L-26 20 Z" fill="#fffaf0" {...J27} />} />}
      <Naama id="p5n6" a={a} k={2} x={680} y={1190} s={2.3} expr={a > M.saiu + 0.4 ? "espanto" : "firme"} vira={0.6} olho={[16, 0]} incl={a > M.saiu + 0.4 ? 8 : -5} maoE={[-84, -128]} maoD={[92, -150 - 30 * toc]} />
      <Ov id="p5o6" a={a} k={1} x={230} y={1160} s={1.9} expr={abre > 0.5 ? "surpresa" : "doce"} vira={0.6} olho={[22, -8]} incl={4 * s_(a * 3)} maoE={[-58, -96]} maoD={[70, -110]} />
    </g>
  </V>;
};
const cena7 = (a: number) => {
  const k = salta(a, M.recado - 0.3, 0.3);
  return <V>
    <g transform="translate(-700 -330) scale(1.45)"><Terra29 id="p5g" a={a} /><g filter="url(#t2)"><Casa a={a} abre={1} espia /></g></g>
    <g filter="url(#t2)">
      <Naama id="p5n7" a={a} k={2} x={560} y={1330} s={2.8} expr="espanto" vira={0.6} olho={[18, 6]} maoE={[-80, -130]} maoD={[a > M.recado ? 110 : 80, a > M.recado ? -170 : -130]} />
      <Ps id="p5m7" a={a} k={1} x={1340} y={1240} s={2.6} {...CRIANCA2} expr="sorri" vira={-0.6} olho={[-14, -6]} incl={-6 + 3 * s_(a * 4)} maoE={[-120, -172]} maoD={[60, -120]} />
      <g transform={`translate(1010 790) rotate(${-8 + 4 * s_(a * 5)}) scale(${1 + 0.6 * k})`}><path d="M-70 -46 L68 -52 L72 44 L-66 50 Z" fill="#fffaf0" {...J27} />{[-22, 0, 22].map((y) => <path key={y} d={`M-48 ${y} l96 -3`} stroke={L} strokeWidth={6} opacity={0.45} strokeLinecap="round" />)}</g>
      <Ov id="p5o7" a={a} k={1} x={1750} y={1180} s={1.7} expr="feliz" vira={-0.7} olho={[-20, -6]} pulo={18 * abs(s_(a * 7))} maoE={[-80, -170]} maoD={[60, -100]} />
    </g>
    <Placa x={1370} y={160} w={700} rot={2} linhas={[["SÓ UM *RECADO*", 110]]} s={salta(a, M.recado - 0.06, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P8 — o recado: sete vezes
const cena8 = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p8, C.p8 + 0.35)), passo = (M.jordao - M.sete) / 7;
  return <V>
    <Terra29 id="p5h" a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(1210 ${lerp(1500, 580, ent)}) rotate(${-2 + 0.8 * s_(a * 3)})`}>
        <path d="M-520 -380 L516 -392 L528 372 L-510 384 Z" fill="#fffaf0" {...J27} strokeWidth={8} /><path d="M-500 -360 L496 -370 L506 352 L-490 362 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.3} />
        <text y={-210} fontFamily={FONTE.titulo} fontSize={130} fill={COR.tinta} textAnchor="middle">SE LAVA</text>
        <text y={-50} fontFamily={FONTE.titulo} fontSize={170} fill="#c8392b" textAnchor="middle">7 VEZES</text>
        {Array.from({ length: 7 }, (_, i) => { const s = salta(a, M.sete + i * passo * 0.8, 0.18); return s > 0 ? <g key={i} transform={`translate(${-330 + i * 110} 80) scale(${s})`}><path d="M-14 -56 L10 58" stroke="#4b8fb8" strokeWidth={24} strokeLinecap="round" /></g> : null; })}
        <text y={270} fontFamily={FONTE.titulo} fontSize={120} fill="#2f7696" textAnchor="middle" opacity={k01(a, M.jordao - 0.3, M.jordao - 0.1)}>NO RIO JORDÃO</text>
      </g>
      <Ov id="p5o8" a={a} k={1} x={380} y={1230} s={2.5} expr={a > M.sete + 0.5 ? "surpresa" : "fala"} vira={0.6} olho={[22, -10]} incl={3 * s_(a * 5)} maoE={[-58, -96]} maoD={[114, -170 + 8 * s_(a * 8)]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P9 — furioso
const Fumaca: React.FC<{ a: number; x: number; y: number; l: number }> = ({ a, x, y, l }) => <g>{[0, 1, 2].map((i) => { const t = (a * 1.6 + i / 3) % 1; return <g key={i} transform={`translate(${x + l * 230 * t} ${y - 260 * t * t - 20}) scale(${0.5 + t})`} opacity={1 - t * 0.8}><path d="M-40 10 C-70 -20 -30 -55 -5 -38 C10 -70 62 -50 46 -18 C76 0 46 40 16 24 C-5 46 -40 36 -40 10 Z" fill="#fffaf0" {...J27} /></g>; })}</g>;
const cena9 = (a: number) => {
  const v = suave(a, C.p9 + 0.1, M.fur), tr = a > M.fur ? 6 * s_(a * 40) * Math.exp(-(a - M.fur)) : 0;
  return <V>
    <Terra29 id="p5i" a={a} />
    <g filter="url(#t2)">
      <g transform={`translate(${tr} 0)`}><Naama id="p5n9" a={a} k={0} x={1100} y={1500} s={3.5} expr="firme" maoE={[-70, -200]} maoD={[70, -200]} man={1} extra={<ellipse cx={0} cy={-298} rx={50} ry={48} fill="#e2453a" opacity={0.36 * v} />} /></g>
      <Ov id="p5o9" a={a} k={1} x={330} y={1240} s={2.4} expr="medo" vira={0.6} olho={[22, -14]} incl={-10 * v} maoE={[-30, -160]} maoD={[34, -160]} />
    </g>
    {a > M.fur - 0.25 && <><Fumaca a={a} x={915} y={470} l={-1} /><Fumaca a={a + 0.17} x={1285} y={470} l={1} /></>}
    <Placa x={1520} y={130} w={620} rot={3} linhas={[["*FURIOSO!*", 100]]} s={salta(a, M.fur - 0.04, 0.22)} />
  </V>;
};
// ---------------------------------------------------------------- P10-P12 — o milagre ensaiado (balão de pensamento)
const NUVEM = "M560 250 C560 140 700 90 800 130 C860 40 1060 30 1140 100 C1240 30 1440 40 1500 130 C1620 90 1800 150 1780 270 C1900 320 1900 490 1800 540 C1880 640 1790 770 1660 750 C1640 860 1470 900 1380 830 C1300 910 1100 910 1030 840 C940 900 770 870 750 780 C620 800 530 690 600 600 C490 540 490 390 590 350 C560 330 555 290 560 250 Z";
const ensaio = (a: number) => {
  const nasce = Easing.out(Easing.back(1.3))(k01(a, C.p10 + 0.05, C.p10 + 0.5)), estoura = a >= POP;
  const sai = suave(a, M.prof, M.sair + 0.2), ora = suave(a, M.orar - 0.15, M.orar + 0.2), mao = suave(a, M.passar - 0.1, M.mao), cura = k01(a, M.mao, M.ferida + 0.2);
  return <V>
    <Terra29 id="p5k" a={a} />
    <g filter="url(#t2)">
      <Naama id="p5n10" a={a} k={2} x={310} y={1250} s={2.3} expr={estoura ? "espanto" : "olhos-fechados"} incl={estoura ? 0 : -7 + 2 * s_(a * 2)} maoE={[-70, -130]} maoD={[40, -180]} />
      {!estoura && <>{[[520, 660, 22], [590, 590, 34]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * Math.min(1, nasce)} fill="#fffdf6" {...J27} strokeWidth={6} />)}
        <g transform={`translate(1200 470) scale(${nasce * (1 + 0.008 * s_(a * 3))}) translate(-1200 -470)`}>
          <clipPath id="p5nuv"><path d={NUVEM} /></clipPath>
          <g clipPath="url(#p5nuv)">
            <rect x={450} y={0} width={1500} height={950} fill="#bfe0ee" /><circle cx={1180} cy={170} r={110} fill="#fbe2a0" {...J27} />
            <path d="M1100 210 L900 900 L1520 900 L1260 210 Z" fill="#fff6c8" opacity={0.75 * suave(a, C.p10 + 0.6, C.p10 + 1.2)} />
            <path d="M450 760 Q1200 690 1950 760 L1950 950 L450 950 Z" fill="#ecd6a2" {...J27} />
            {[[650, 0], [770, 1], [1660, 2]].map(([x, i]) => <Ov key={i} id={`p5coro${i}`} a={a} k={i} x={x} y={800} s={0.95} expr="reza" pulo={14 * abs(s_(a * 4 + i))} maoE={[-8, -128]} maoD={[10, -128]} />)}
            {a > C.p11 - 0.2 && [0, 1, 2, 3, 4].map((i) => { const t = (a * 0.6 + i * 0.2) % 1; return <g key={i} transform={`translate(${620 + i * 270 + 20 * s_(a * 2 + i)} ${520 - 300 * t})`} opacity={1 - t}><ellipse rx={18} ry={13} fill={L} /><path d="M16 0 L16 -56 q20 4 26 22" stroke={L} strokeWidth={7} fill="none" /></g>; })}
            {/* o Naamã do ensaio */}
            <Naama id="p5n10b" a={a} k={1} x={940} y={880} s={1.55} expr={cura > 0.6 ? "sorri" : "olhos-fechados"} vira={0.6} maoE={[-60, -130]} maoD={[118, -200]} man={0} extra={<BracoLepra de={[70, -212]} ate={[122, -200]} k={1 - cura} />} />
            <g opacity={k01(a, C.p10 + 0.9, C.p10 + 1.2)}>
              <Ps id="p5eli2" a={a} k={3} x={lerp(1620, mao > 0 ? lerp(1420, 1340, mao) : 1420, sai)} y={880 - 10 * abs(s_(a * 8)) * (sai < 1 ? 1 : 0)} s={1.75} {...ELISEU29} manto={{ tipo: "capa", cor: "#b8432e", cor2: "#9a3626" }} expr={ora > 0.5 && mao < 0.1 ? "clama" : "sorri"} vira={-0.6} olho={[-10, ora > 0.5 && mao < 0.1 ? -12 : 0]}
                maoE={mao > 0 ? [lerp(-90, -108, mao), lerp(-300, -196, mao) + (mao >= 1 ? 10 * s_(a * 9) : 0)] : [lerp(-60, -90, ora), lerp(-130, -300, ora)]} maoD={[lerp(60, 90, ora * (1 - mao)), lerp(-130, -300, ora * (1 - mao))]} />
            </g>
          </g>
          <path d={NUVEM} fill="none" {...J27} strokeWidth={11} />
        </g></>}
      {estoura && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = k01(a, POP, POP + 0.4), g = (i / 8) * Math.PI * 2; return <circle key={i} cx={1200 + Math.cos(g) * (300 + 420 * t)} cy={470 + Math.sin(g) * (200 + 300 * t)} r={90 * (1 - t)} fill="#fffdf6" {...J27} />; })}
      <Ov id="p5o10" a={a} k={1} x={1740} y={1150} s={1.6} expr={estoura ? "surpresa" : "doce"} vira={-0.6} olho={[-20, -14]} incl={estoura ? 14 : 3 * s_(a * 3)} maoE={[-66, -120]} maoD={[50, -100]} />
    </g>
    {a > M.mao && !estoura && <Brilhos a={a} pts={[[1150, 540, 34], [1240, 660, 24], [1090, 640, 20]]} />}
    {estoura && <Impacto a={a} de={POP} x={1200} y={470} r={480} n={16} />}
  </V>;
};
// ---------------------------------------------------------------- P13 — quase voltou pra casa
const cartaVolta = (a: number, x: number, esp: boolean) => <g transform={`translate(${x} 0)`}><g transform={`translate(0 1000) scale(${esp ? -1 : 1} 1)`}><Carroca giro={(x * 0.8) % 360}><g transform="translate(-120 0)"><Monte s={0.9} /></g><g transform="translate(100 0)"><Monte ouro s={1} /></g></Carroca></g></g>;
const cena13 = (a: number) => {
  const vira = a > C.p13 + 0.45, ida = k01(a, C.p13 + 0.45, C.p14), x = vira ? lerp(1100, 650, ida) : 1100;
  return <V>
    <Terra29 id="p5l" a={a} estrada />
    <g filter="url(#t2)">
      <Casa a={a} abre={0} />
      <g transform={`translate(${x} 0) scale(${vira ? 1 : lerp(1, 0.1, suave(a, C.p13 + 0.2, C.p13 + 0.45))} 1) translate(${-x} 0)`}>{cartaVolta(a, x, vira)}</g>
      <Naama id="p5n13" a={a} k={2} x={x - (vira ? 420 : -420)} y={1080 - 12 * abs(s_(a * 8)) * (vira ? 1 : 0)} s={2} expr="firme" vira={vira ? -0.7 : 0} incl={vira ? 7 : 0} maoE={[-100, -150]} maoD={[50, -130]} />
      <Ov id="p5o13" a={a} k={1} x={x + (vira ? 410 : -420)} y={1080} s={1.8} expr="triste" vira={-0.6} olho={[-20, 0]} passo={a * 2} maoE={[-118, -150]} maoD={[60, -100]} />
    </g>
    {vira && <Poeira a={a} de={C.p13 + 0.45} x={1200} y={1010} />}
  </V>;
};
// ---------------------------------------------------------------- P14 — por orgulho: o turbante cresce
const cena14 = (a: number) => {
  const c = suave(a, M.por, M.orgulho + 0.35), tomba = c * (8 * s_(a * 9)) * k01(a, M.orgulho + 0.2, M.orgulho + 0.5);
  return <V>
    <Terra29 id="p5m" a={a} />
    <g filter="url(#t2)">
      <Naama id="p5n14" a={a} k={0} x={1150} y={1460} s={2.9} expr="olhos-fechados" incl={-8} maoE={[-30, -170]} maoD={[30, -156]} man={1} extra={<g transform="rotate(-8 0 -246)"><Turbantao k={1.35 * c} tomba={tomba} /></g>} />
      <Ov id="p5o14" a={a} k={1} x={360} y={1220} s={2.3} expr={c > 0.6 ? "medo" : "surpresa"} vira={0.6} olho={[22, -18]} maoE={[-50, -150]} maoD={[100, -210]} />
    </g>
    <Placa x={430} y={420} w={640} rot={-3} linhas={[["*ORGULHO*", 110]]} s={salta(a, M.orgulho - 0.05, 0.22)} />
  </V>;
};
// ---------------------------------------------------------------- P15 — os empregados, com jeitinho
const cena15 = (a: number) => {
  const chega = Easing.out(Easing.cubic)(k01(a, C.p15, M.empr + 0.35)), para = a > M.perg;
  return <V>
    <Terra29 id="p5n" a={a} estrada />
    <g filter="url(#t2)">
      <g transform="translate(330 -30) scale(0.95)">{cartaVolta(a, 0, true)}</g>
      <Naama id="p5n15" a={a} k={2} x={900} y={1180} s={2.3} expr={para ? "calmo" : "firme"} vira={para ? 0.7 : -0.5} olho={para ? [16, 4] : [-10, 0]} incl={para ? 4 : -6} maoE={[-80, -130]} maoD={[80, -130]} />
      <Ps id="p5e15a" a={a} k={1} x={lerp(2000, 1370, chega)} y={1150 - 10 * abs(s_(a * 9)) * (1 - chega)} s={2.05} {...EMPREGADO} expr={a > M.perg ? "fala" : "sorri"} boca={abs(s_(a * 14))} vira={-0.7} olho={[-14, 0]} incl={-8} maoE={[-84, -176]} maoD={[10, -160]} />
      <Ps id="p5e15b" a={a} k={3} x={lerp(2250, 1680, chega)} y={1180 - 10 * abs(s_(a * 9 + 1)) * (1 - chega)} s={1.9} {...EMPREGADA} expr="sorri" vira={-0.7} olho={[-14, 0]} incl={-6} maoE={[-16, -166]} maoD={[14, -166]} />
      <Ov id="p5o15" a={a} k={1} x={240} y={1170} s={1.9} expr={para ? "feliz" : "doce"} vira={0.6} olho={[22, -6]} maoE={[-58, -96]} maoD={[96, -150]} />
    </g>
  </V>;
};
const cena16 = (a: number) => {
  const d = salta(a, M.dificil - 0.45, 0.3);
  return <V>
    <Terra29 id="p5p" a={a} />
    <g filter="url(#t2)">
      <Naama id="p5n16" a={a} k={2} x={460} y={1360} s={2.6} expr={a > M.senhor ? "espanto" : "calmo"} vira={0.6} olho={a > M.senhor ? [16, 4] : [10, -10]} incl={5 + 3 * suave(a, M.senhor, M.senhor + 0.5)} maoE={[-80, -130]} maoD={[30, -212]} />
      <Ps id="p5e16" a={a} k={1} x={1510} y={1330} s={2.5} {...EMPREGADO} expr="fala" boca={abs(s_(a * 13))} vira={-0.7} olho={[-14, 0]} incl={-7 + 2 * s_(a * 4)} maoE={[-90, -188 + 8 * s_(a * 5)]} maoD={[60, -150]} />
      <Ov id="p5o16" a={a} k={1} x={1010} y={1170} s={1.7} expr={a > M.senhor ? "surpresa" : "doce"} vira={a > M.senhor ? -0.7 : 0.6} olho={[a > M.senhor ? -20 : 20, -12]} maoE={[-30, -150]} maoD={[34, -150]} />
    </g>
    <Balao x={1300} y={190} w={760} h={250} txt={["SE FOSSE", "*DIFÍCIL*, FAZIA?"]} tam={88} ponta={[1480, 420]} s={d} />
  </V>;
};
// ---------------------------------------------------------------- P17-P20 — o Jordão
const OvRio: React.FC<{ a: number; n?: string; sn?: number; expr: "feliz" | "surpresa" | "medo" | "doce" | "ri"; x?: number; y?: number; s?: number; rot?: number; pulo?: number }> = ({ a, n, sn = 1, expr, x = 390, y = 1140, s = 2.2, rot = 0, pulo = 0 }) => <g>
  <g transform={`translate(${x} ${y})`}><path d="M-200 20 Q-170 -44 0 -40 Q180 -40 210 30 L190 90 L-190 90 Z" fill="#c3ae88" {...J27} strokeWidth={6} /></g>
  <g transform={`translate(${x} ${y - 30}) rotate(${rot})`}><Ov id="p5orio" a={a} k={1} x={0} y={0} s={s} expr={expr} vira={0.6} olho={[20, -4]} pulo={pulo} maoE={n ? [-22, -112] : [-70, -150]} maoD={n ? [86, -118] : [96, -170]} /><g transform={`translate(0 ${-pulo * s}) scale(${s})`}><ToucaBanho /></g>
    {n && <g transform={`translate(${60 * s} ${-78 * s})`}><Numero n={n} s={0.86 * sn} rot={-5} /></g>}</g>
</g>;
const Pingos: React.FC<{ a: number; de: number; x: number; y: number; r?: number }> = ({ a, de, x, y, r = 300 }) => { const t = k01(a, de, de + 0.55); return t <= 0 || t >= 1 ? null : <g>{Array.from({ length: 11 }, (_, i) => { const g = Math.PI * (1.08 + (i / 10) * 0.84); return <ellipse key={i} cx={x + Math.cos(g) * r * (0.4 + t)} cy={y + Math.sin(g) * r * 1.3 * t + 260 * t * t} rx={16 * (1 - t * 0.5)} ry={26 * (1 - t * 0.5)} fill="#bfe6f2" stroke={L} strokeWidth={3.4} />; })}</g>; };
const cena17 = (a: number) => {
  const d = suave(a, C.p17, M.desceu + 0.6);
  return <V>
    <Jordao29 id="p5q" a={a} />
    <g filter="url(#t2)"><Ps id="p5n17" a={a} k={2} {...NAAMA_RIO} x={lerp(1420, 1180, d)} y={lerp(880, 1180, d) - 10 * abs(s_(a * 8)) * (1 - d)} s={lerp(1.9, 2.6, d)} expr={d > 0.8 ? "firme" : "calmo"} vira={-0.4} maoE={[-96, -170]} maoD={[96, -170]} frente={<Manchas />} />
      <Agua29 a={a} y={820} aneis={[lerp(1420, 1180, d)]} />
      <OvRio a={a} expr="feliz" pulo={12 * abs(s_(a * 6))} /></g>
  </V>;
};
const MERG = [M.uma, M.duas, M.tres, M.seis];
const cena18 = (a: number) => {
  const dentro = Math.max(...MERG.map((t) => suave(a, t - 0.12, t + 0.14) * (1 - suave(a, t + 0.24, t + 0.52))));
  const idx = MERG.filter((t) => a >= t - 0.02).length, n = ["0", "1", "2", "3", "6"][idx];
  return <V>
    <Jordao29 id="p5r" a={a} />
    <g filter="url(#t2)"><Ps id="p5n18" a={a} k={2} {...NAAMA_RIO} x={1220} y={1180 + 520 * dentro} s={2.7} expr={dentro > 0.2 ? "olhos-fechados" : idx >= 4 ? "triste" : "firme"} maoE={[-90, -180]} maoD={[90, -180]} frente={<Manchas />} />
      <Agua29 a={a} y={780} aneis={[1220]} />
      <OvRio a={a} n={n} sn={1 + 0.18 * pulso(a, MERG, 7)} expr={idx >= 4 ? "medo" : "feliz"} /></g>
    {MERG.map((t) => <Pingos key={t} a={a} de={t} x={1220} y={780} />)}
  </V>;
};
const cena19 = (a: number) => <V>
  <Jordao29 id="p5s" a={a} />
  <g filter="url(#t2)"><Agua29 a={a} y={780} aneis={[1220]} />
    <OvRio a={a} n={a > M.setima - 0.05 ? "7" : "6"} sn={1 + 0.2 * pulso(a, [M.setima], 5)} expr={a > M.setima ? "medo" : "surpresa"} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const t = (a * 1.3 + i * 0.17) % 1; return <circle key={i} cx={1150 + i * 30 + 12 * s_(a * 6 + i)} cy={880 - 100 * t} r={10 + (i % 3) * 7} fill="#e6f6fa" stroke={L} strokeWidth={3.4} opacity={1 - t * 0.5} />; })}
  </g>
</V>;
const cena20 = (a: number) => {
  const sobe = Easing.out(Easing.back(1.2))(k01(a, HIT, HIT + 0.42)), olha = a > M.limpa - 0.1;
  return <V>
    <Jordao29 id="p5t" a={a} />
    <ellipse cx={1220} cy={520} rx={620} ry={600} fill="#fff6c8" opacity={0.85 * k01(a, HIT, HIT + 0.3)} filter="url(#bri2)" />
    <g transform="translate(1220 500)" opacity={k01(a, HIT, HIT + 0.3)}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * 25.7 + a * 8})`} d="M-18 -300 L0 -700 L18 -300 Z" fill="#fffbe6" opacity={0.75} />)}</g>
    <g filter="url(#t2)"><Ps id="p5n20" a={a} k={0} {...NAAMA_RIO} x={1220} y={lerp(1740, 1260, sobe)} s={3} expr={olha ? "chora" : "espanto"} lagrima={olha ? 1 : 0} incl={olha ? 4 * s_(a * 3) : 0} olho={olha ? [0, 12] : [0, 0]} maoE={olha ? [-58, -196] : [-108, -270]} maoD={olha ? [58, -196] : [108, -270]} />
      <Agua29 a={a} y={820} aneis={[1220]} />
      <OvRio a={a} expr="ri" pulo={40 * abs(s_((a - HIT) * 7)) * (1 - k01(a, HIT + 0.9, HIT + 1.4))} /></g>
    <Pingos a={a} de={HIT} x={1220} y={820} r={420} />
    <Brilhos a={a} pts={[[960, 300, 40], [1490, 280, 46], [1550, 620, 30], [880, 640, 26]]} />
    <Ref26 x={1620} y={130} txt="2RS 5:14" s={1.15 * salta(a, M.limpa, 0.28)} rot={3} />
  </V>;
};
const cena21 = (a: number) => {
  const joga = pulso(a, [C.p21 + 0.15, C.p21 + 0.7], 3), t = k01(a, C.p21 + 0.15, C.p21 + 0.55);
  return <V>
    <Jordao29 id="p5u" a={a} />
    <ellipse cx={1250} cy={480} rx={520} ry={500} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ps id="p5n21" a={a} k={0} {...NAAMA_RIO} x={1270} y={1330} s={3.1} expr="sorri" lagrima={1} incl={-5 + 6 * joga} vira={-0.6} maoE={[-96 - 16 * joga, -180 - 60 * joga]} maoD={[30, -180]} />
      <Agua29 a={a} y={860} aneis={[1270]} />
      <OvRio a={a} expr="ri" x={470} y={1120} s={2.4} rot={-10 * joga} />
      {[C.p21 + 0.15, C.p21 + 0.7].map((de) => <g key={de}>{Array.from({ length: 12 }, (_, i) => { const u = k01(a, de + i * 0.018, de + 0.42 + i * 0.018); return u > 0 && u < 1 ? <ellipse key={i} cx={lerp(960, 520 + (i % 4) * 36, u)} cy={lerp(720, 600 + (i % 3) * 70, u) - 220 * s_(u * Math.PI)} rx={20} ry={28} fill="#bfe6f2" stroke={L} strokeWidth={3.4} /> : null; })}</g>)}
    </g>
    {t >= 1 && <Impacto a={a} de={C.p21 + 0.55} x={540} y={640} r={230} n={10} />}
  </V>;
};
// ---------------------------------------------------------------- P22/P23 — o presente já chegou
const sala = (a: number, id: string, viu: number) => {
  const larga = suave(a, M.jeito2 - 0.15, M.jeito2 + 0.3), q = Easing.in(Easing.quad)(k01(a, M.jeito2, M.jeito2 + 0.6)), cheg = salta(a, M.resp2 - 0.2, 0.35), ap = a > C.p22 + 0.5;
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <path d="M1365 850 L1365 160 L1755 160 L1755 850 Z" fill="#c9a06a" {...J27} strokeWidth={7} />
      <path d="M1400 850 L1400 330 Q1400 200 1560 200 Q1720 200 1720 330 L1720 850 Z" fill="#fff1b8" {...J27} strokeWidth={9} /><path d="M1720 850 L1720 320 L1830 270 L1830 900 Z" fill="#a8683a" {...J27} strokeWidth={7} /><circle cx={1750} cy={580} r={14} fill="#f6c945" {...J27} />
      <ellipse cx={1560} cy={810} rx={150} ry={40} fill="#fffbe6" opacity={0.9} />
      <g transform="translate(1560 850)"><Presente s={1.35 * cheg} /></g>
      <g transform="translate(790 1140) scale(1.75)"><Sofa29 parte="tras" /><Rafa id={id} a={a} k={2} x={0} y={-24} s={1} expr={viu > 0.5 ? (a > M.ens - 0.2 ? "sorri" : "espanto") : "triste"} vira={viu > 0.5 ? 0.8 : 0} olho={viu > 0.5 ? [18, 0] : [0, 14]} incl={viu > 0.5 ? 6 : -3} maoE={viu > 0.5 ? [-70, -140] : [-44, -150]} maoD={viu > 0.5 ? [lerp(44, 90, larga), lerp(-150, -120, larga)] : [44, -150]} /><Sofa29 parte="frente" pernas="#4f6f95" /></g>
      <g transform={`translate(${790 + 130 * q} ${1140 - 185 * 1.75 + 330 * q}) rotate(${70 * q})`}><path d="M-88 -92 L86 -96 L92 118 Q0 140 -84 122 Z" fill="#fffaf0" {...J27} strokeWidth={5} /><text y={-40} fontFamily={FONTE.titulo} fontSize={38} fill={COR.tinta} textAnchor="middle">DO MEU</text><text y={4} fontFamily={FONTE.titulo} fontSize={44} fill="#c8392b" textAnchor="middle">JEITO</text>{[36, 62, 88].map((y) => <path key={y} d={`M-56 ${y} l112 -3`} stroke={L} strokeWidth={6} opacity={0.45} strokeLinecap="round" />)}</g>
      <Ov id={`${id}o`} a={a} k={1} x={310} y={1180} s={2} expr={viu > 0.5 ? "ri" : ap ? "surpresa" : "doce"} vira={0.6} olho={[22, -12]} pulo={ap ? 22 * abs(s_(a * 7)) : 0} maoE={[-58, -96]} maoD={ap ? [128, -196 + 8 * s_(a * 10)] : [66, -100]} />
    </g>
    <Brilhos a={a} pts={[[1450, 620, 28], [1680, 660, 34], [1580, 420, 20]]} />
  </V>;
};
const cena22 = (a: number) => sala(a, "p5r22", 0);
const cena23 = (a: number) => sala(a, "p5r23", k01(a, M.so + 0.1, M.so + 0.3));

export const PLANOS_5: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.04, 960, 540, 1000, 560), cena: lista1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 1010, 520), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.03), cena: cena4 },
  { de: C.p5, cam: push(1.05, 1.0), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1020, 600), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.08, 960, 540, 1080, 520), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.03), cena: ensaio },
  { de: C.p11, cam: push(1.07, 1.11, 1040, 510, 1060, 500), cena: ensaio },
  { de: C.p12, cam: push(1.03, 1.07, 990, 540, 1010, 540), cena: ensaio },
  { de: C.p13, cam: push(1.0, 1.04), cena: cena13 },
  { de: C.p14, cam: push(1.0, 1.06, 960, 540, 1020, 500), cena: cena14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 1040, 580), cena: cena15 },
  { de: C.p16, cam: push(1.0, 1.04), cena: cena16 },
  { de: C.p17, cam: push(1.0, 1.04, 960, 540, 1000, 600), cena: cena17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 1000, 600), cena: cena18 },
  { de: C.p19, cam: push(1.0, 1.14, 960, 540, 930, 640), cena: cena19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1080, 520), tremor: (a) => tremor(a, [HIT + 0.05], 12, 0.3), cena: cena20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: cena21 },
  { de: C.p22, cam: push(1.0, 1.05, 960, 540, 1080, 560), cena: cena22 },
  { de: C.p23, cam: push(1.03, 1.08, 960, 560, 1100, 600), cena: cena23 },
];
export const APOIO_5: Ap[] = [
  { t: M.faz - 0.05, txt: "A LISTA JÁ VAI *PRONTA*", ate: C.p2 - 0.1 },
  { t: M.rico - 0.05, txt: "RICO E *RESPEITADO*", ate: C.p3 - 0.1 },
  { t: M.dez - 0.05, txt: "E *DEZ* ROUPAS DE FESTA", ate: C.p6 - 0.1 },
  { t: M.nem - 0.05, txt: "O PROFETA *NEM SAIU*", ate: C.p7 - 0.1 },
  { t: M.milagre - 0.05, txt: "O MILAGRE JÁ *ENSAIADO*", ate: POP - 0.1 },
  { t: M.casa - 0.05, txt: "QUASE VOLTOU *DOENTE*", ate: C.p14 - 0.1 },
  { t: M.empr - 0.05, txt: "OS EMPREGADOS *PERGUNTAM*", ate: C.p16 - 0.1 },
  { t: M.desceu - 0.05, txt: "AÍ ELE *DESCEU*", ate: C.p18 - 0.1 },
  { t: M.setima - 0.05, txt: "NA *SÉTIMA*…", ate: HIT - 0.1 },
  { t: M.crianca - 0.3, txt: "PELE DE *CRIANÇA*", ate: C.p22 - 0.1 },
  { t: M.resp2 - 0.05, txt: "TALVEZ ELE *JÁ RESPONDEU*", ate: C.p23 - 0.1 },
  { t: M.jeito2 - 0.05, txt: "SÓ NÃO FOI DO *SEU JEITO*" },
];
export const SFX_5: Sfx[] = [
  { t: M.faz - 0.3, sfx: "papel_arranca", forca: 0.35 }, { t: M.jeito + 0.02, sfx: "boing", forca: 0.5 },
  { t: M.gen, sfx: "tilintar", forca: 0.35 }, { t: M.rico, sfx: "tilintar", forca: 0.4 }, { t: M.lepra - 0.06, sfx: "tum", forca: 0.4 }, { t: C.p4, sfx: "vento_seco", forca: 0.3 },
  { t: M.prata - 0.08, sfx: "pop", forca: 0.35 }, { t: M.ouro - 0.08, sfx: "tilintar", forca: 0.4 }, { t: M.dez - 0.1, sfx: "pano", forca: 0.4 }, { t: M.saiu - 0.05, sfx: "porta", forca: 0.45 }, { t: M.recado - 0.2, sfx: "pagina", forca: 0.4 },
  ...[0, 2, 4, 6].map((i) => ({ t: M.sete + i * ((M.jordao - M.sete) / 7) * 0.8, sfx: "caneta", forca: 0.3 })),
  { t: M.fur - 0.05, sfx: "whoosh", forca: 0.45 }, { t: C.p10 + 0.05, sfx: "pop", forca: 0.4 }, { t: M.orar, sfx: "coral_brilho", forca: 0.35 }, { t: M.mao, sfx: "luz", forca: 0.35 }, { t: POP, sfx: "pop", forca: 0.6 },
  { t: C.p13 + 0.45, sfx: "poeira", forca: 0.4 }, { t: M.orgulho - 0.05, sfx: "boing", forca: 0.45 }, { t: M.dificil - 0.45, sfx: "pop", forca: 0.4 },
  ...MERG.map((t) => ({ t, sfx: "gota", forca: 0.5 })), { t: M.setima, sfx: "gota", forca: 0.35 },
  { t: HIT, sfx: "impacto_luz", forca: 0.6 }, { t: HIT + 0.15, sfx: "coral_brilho", forca: 0.5 }, { t: C.p21 + 0.15, sfx: "gota", forca: 0.45 }, { t: C.p21 + 0.6, sfx: "risadinha", forca: 0.4 },
  { t: M.resp2 - 0.15, sfx: "ding", forca: 0.4 }, { t: M.jeito2 + 0.05, sfx: "papel_arranca", forca: 0.3 },
];
