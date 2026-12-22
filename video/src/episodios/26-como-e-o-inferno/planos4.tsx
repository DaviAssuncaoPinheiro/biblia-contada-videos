// Ep. 26 — PARTE 4: item 2 "PRA QUEM FOI FEITO" (I2–I2e). A encomenda não é pra você; o necessitado de Mateus 25 é Jesus.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { JESUS2, PEDRO2, PELE } from "../../estilo/v2/pessoa2";
import { Ceu2, Morro2, Nuvem2, Sol2, Tufos, Flores2, Arvore2, Pedra2, Passaros2 } from "../../estilo/v2/cenario2";
import { Jerusalem } from "../../curtos/04-salmo-91/elenco";
import { Brilhos, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, ChamaPapel, Celular7, Diabo26, FundoRaios, Placa, Ref26, Teatro26 } from "./kit26";
import { Caixa4, Cartaz4, Etiqueta4, Necessitado4, Padaria4, PaoGrande4, Passante4, Sentado4, Tinta4, Xis4 } from "./elenco4";

const s_ = Math.sin, L = "#3b2416";
const M = {
  dois: w("I2", "Dois"), quem: w("I2", "quem"), feito: w("I2", "feito"),
  jesus: w("I2b", "Jesus"), fogo: w("I2b", "fogo"), prep: w("I2b", "preparado"), diabo: w("I2b", "diabo"), anjos: w("I2b", "anjos"), dele: w("I2b", "dele"), nao: w("I2b", "Não"), voce: w("I2b", "você"),
  por: w("I2c", "por"), vai: w("I2c", "vai"), mateus: w("I2c", "Mateus"), jesus2: w("I2c", "Jesus"), ass: w("I2c", "assassino"), lad: w("I2c", "ladrão"), ele: w("I2c", "Ele"), tive: w("I2c", "tive"), voces: w("I2c", "vocês"),
  perg: w("I2d", "perguntam"), quando: w("I2d", "quando"), nem: w("I2d", "Nem"), perc: w("I2d", "percebido"),
  vira: w("I2e", "vira"), cara: w("I2e", "cara"), quemP: w("I2e", "quem"), eh: w("I2e", "é"), eleP: w("I2e", "ele"), vira2: w("I2e", "vira", 2),
};
const C = {
  p1: INI.i2, p2: D(T.I2b - 0.06), p3: D(M.prep - 0.06), p4: D(M.nao - 0.06), p5: D(M.por - 0.12), p6: D(T.I2c + 2.19), p7: D(M.jesus2 - 0.06),
  p8: D(M.ele - 0.06), p9: D(w("I2c", "e", 2) - 0.05), p10: D(T.I2d - 0.06), p11: D(M.nem - 0.06), p12: D(T.I2e - 0.06),
};

// ---------------------------------------------------------------- 1 — a ENCOMENDA cai no palco; a ovelha limpa a poeira da etiqueta
const cena1 = (a: number) => {
  const chao = C.p1 + 0.5, cai = Easing.in(Easing.quad)(k01(a, C.p1 + 0.16, chao)), [sx, sy] = amassa(a, [chao], 0.14, 0.4);
  const lim = suave(a, M.quem - 0.1, M.feito + 0.15), esf = a > M.quem - 0.1 && a < M.feito + 0.2 ? s_(a * 20) : 0;
  return <V>
    <Teatro26 a={a} abre={1} cena="ceu" id="p4t1">
      <g transform={`translate(1150 ${lerp(-200, 930, cai)}) scale(${sx} ${sy})`}>
        <Caixa4><g transform="translate(-20 -260)"><Etiqueta4 w={730} h={250} />
          <Tinta4 x={-305} y={42} txt="PARA: ____" tam={124} anchor="start" />
          <clipPath id="p4po"><rect x={lerp(-370, 370, lim)} y={-200} width={760} height={400} /></clipPath>
          <g clipPath="url(#p4po)"><path d="M-350 -108 Q-200 -140 -60 -104 Q90 -140 220 -108 Q340 -124 352 -60 Q372 40 340 104 Q200 138 60 108 Q-90 140 -230 112 Q-350 128 -356 50 Q-376 -50 -350 -108 Z" fill="#cbb89a" stroke="#9d8a6c" strokeWidth={5} />{[[-260, -40], [-120, 30], [30, -50], [160, 40], [270, -30], [-40, 70], [-200, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13 + (i % 3) * 7} fill="#b6a283" />)}</g>
        </g></Caixa4>
      </g>
      <Poeira a={a} de={chao} x={1150} y={920} s={2.4} />
      <g filter="url(#t2)"><Ov id="p4o1" a={a} k={1} x={470} y={1080} s={2.75} expr={a > M.feito ? "surpresa" : a > chao ? "doce" : "surpresa"} vira={0.6} olho={[18, a < chao ? -18 : -2]} incl={a > M.feito ? 8 : 3 * s_(a * 3)} maoE={[-66, -74]} maoD={a > M.quem - 0.3 ? [172 + 8 * esf, -140 - 30 * esf - 14 * lim] : [80, -70]} /></g>
      {lim > 0 && lim < 1 && [0, 1, 2, 3, 4].map((i) => { const q = (a * 2.4 + i * 0.2) % 1; return <circle key={i} cx={lerp(790, 1280, lim) - 60 * q + i * 8} cy={660 + (i % 3) * 30 - 130 * q} r={14 + 26 * q} fill="#e8dcc2" stroke={L} strokeWidth={3} opacity={0.85 * (1 - q)} />; })}
    </Teatro26>
  </V>;
};

// ---------------------------------------------------------------- 2 — Monte das Oliveiras: Jesus ensina, Jerusalém ao fundo
const Monte: React.FC<{ a: number }> = ({ a }) => <>
  <Ceu2 id="p4m" /><Sol2 x={1780} y={150} r={62} /><Nuvem2 x={1020 + a * 3 % 40} y={140} s={1} />
  <g transform="translate(560 500) scale(0.66)"><Jerusalem x={0} y={0} longe /></g>
  <Morro2 id="p4ma" d="M-200 720 Q500 610 1100 690 T2200 640 L2200 1300 L-200 1300 Z" cor="#a9c77f" />
  <g filter="url(#t2)"><Arvore2 x={130} y={800} s={1.25} cor="#a8bd93" seed={4} /><Arvore2 x={1850} y={790} s={1.5} cor="#98b085" seed={9} /><Arvore2 x={1110} y={720} s={0.75} cor="#a8bd93" seed={2} /></g>
  <Morro2 id="p4mb" d="M-200 900 Q600 830 1200 900 T2200 870 L2200 1300 L-200 1300 Z" cor="#c2d08e" />
  <Tufos pts={[[80, 1010], [760, 1000], [1180, 1040], [1850, 990]]} /><Flores2 pts={[[220, 1050], [1020, 1060], [1760, 1050]]} />
</>;
const cena2 = (a: number) => {
  const chama = salta(a, M.fogo - 0.08, 0.3), esp = a > M.fogo;
  return <V>
    <Monte a={a} />
    <g filter="url(#t2)">
      <Sentado4 {...PEDRO2} id="p4d2" a={a} k={4} x={640} y={930} s={1.85} expr={esp ? "espanto" : "calmo"} vira={0.7} incl={3 * s_(a * 2)} maoE={[-30, -140]} maoD={[30, -140]} />
      <Sentado4 id="p4d1" tunica="#cf7f66" mulher cabeca="veu" cabecaCor="#f3e6c8" a={a} k={5} x={285} y={1010} s={2.15} expr={esp ? "espanto" : "sorri"} vira={0.7} incl={4} maoE={[-20, -150]} maoD={[24, -150]} />
      <Pedra2 x={1500} y={1070} s={5} />
      <Sentado4 {...JESUS2} id="p4j1" a={a} k={2} x={1500} y={990} s={2.75} expr="fala" boca={boca(a, "I2b")} vira={-0.6} incl={-3 + 2 * s_(a * 2.4)} maoE={[lerp(-66, -138, suave(a, C.p2, M.fogo)), lerp(-140, -218, suave(a, C.p2, M.fogo))]} maoD={[60, -140]} />
      <Sentado4 id="p4d3" tunica="#7fa3c4" cabeloTipo="curto" cabelo="#3a2418" barba="curta" pele={PELE.morena} a={a} k={6} x={960} y={1080} s={2.05} expr={esp ? "espanto" : "calmo"} vira={0.75} incl={-2 + 2 * s_(a * 1.7)} maoE={[-40, -132]} maoD={[40, -132]} />
      {chama > 0 && <g transform={`translate(850 ${290 + 8 * s_(a * 3)}) scale(${chama})`}><circle r={150} fill="#fffaf0" stroke={L} strokeWidth={8} /><circle cx={130} cy={110} r={24} fill="#fffaf0" stroke={L} strokeWidth={6} /><g transform="translate(0 100)"><ChamaPapel a={a} s={0.9} palito={false} /></g></g>}
    </g>
    <Passaros2 pts={[[1000 + 40 * a % 200, 250, 1.4], [1080 + 40 * a % 200, 290, 1]]} />
    <Ref26 x={1210} y={150} txt="MT 25:41" s={salta(a, M.jesus + 0.1, 0.3) * 1.25} />
  </V>;
};
// ---------------------------------------------------------------- 3 — close na etiqueta: a tinta escreve o destinatário; o diabinho engole em seco
const cena3 = (a: number) => {
  const l1 = k01(a, C.p3 + 0.12, M.diabo + 0.35), l2 = k01(a, M.diabo + 0.45, M.dele + 0.25);
  const pena: [number, number] = l2 > 0 ? [lerp(-470, 470, l2), 130] : [lerp(-520, 540, l1), -64];
  const gole = k01(a, M.dele + 0.1, M.dele + 0.5);
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#d2a066" />
    <g filter="url(#t2)">
      <path d="M-200 130 L2200 100" stroke="#a9763f" strokeWidth={8} /><path d="M1010 -200 L1190 -200 L1176 190 L1140 160 L1100 196 L1060 164 L1022 190 Z" fill="#eed9a8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-200 1000 L2200 990 L2200 1300 L-200 1300 Z" fill="#e2b578" stroke={L} strokeWidth={5} />
      <g transform="translate(1210 560) rotate(-1.4)">
        <Etiqueta4 w={1260} h={640} />
        <Tinta4 x={-560} y={-206} txt="PARA:" tam={120} anchor="start" />
        <clipPath id="p4l1"><rect x={-600} y={-190} width={lerp(0, 1220, l1)} height={230} /></clipPath>
        <clipPath id="p4l2"><rect x={-600} y={50} width={lerp(0, 1220, l2)} height={220} /></clipPath>
        <g clipPath="url(#p4l1)"><Tinta4 x={0} y={0} txt="O DIABO" tam={232} cor="#c8392b" /></g>
        <g clipPath="url(#p4l2)"><Tinta4 x={0} y={196} txt="E OS ANJOS DELE" tam={138} /></g>
        {l2 < 1 && <g transform={`translate(${pena[0]} ${pena[1]}) rotate(${32 + 6 * s_(a * 22)})`}><path d="M0 0 L-12 -40 L12 -40 Z" fill="#f2c94c" stroke={L} strokeWidth={4} /><path d="M0 -38 C-50 -90 -54 -200 10 -250 C66 -190 50 -90 0 -38 Z" fill="#fffaf0" stroke={L} strokeWidth={5} /><path d="M0 -40 L8 -236" stroke="#d9a02e" strokeWidth={6} /></g>}
      </g>
      <g transform={`translate(${a > M.diabo ? 2.6 * s_(a * 34) : 0} 0)`}><Diabo26 x={300} y={1040} s={2.15} expr={a > M.diabo ? "medo" : "sonso"} fase={a * 4} olho={[10, -6]} boca={gole > 0 ? 0.05 : 0.45} maoE={[-70, -96]} maoD={[a > M.diabo ? 24 : 110, a > M.diabo ? -104 : -70]} suor={a > M.diabo} ss={[1 + 0.05 * s_(Math.PI * gole), 1 - 0.07 * s_(Math.PI * gole)]} /></g>
      {gole > 0 && gole < 1 && <ellipse cx={300} cy={lerp(790, 880, gole)} rx={30} ry={20} fill="#8d739b" stroke={L} strokeWidth={5} />}
    </g>
  </V>;
};
// ---------------------------------------------------------------- 4 — "Será que é pra mim?" → Jesus vira a etiqueta: só o diabinho. NÃO FOI FEITO PRA VOCÊ
const cena4 = (a: number) => {
  const desce = suave(a, C.p4, C.p4 + 0.3), vf = k01(a, M.nao + 0.08, M.nao + 0.42), verso = vf > 0.5, hit = M.voce - 0.14, alivio = a > hit;
  return <V>
    <Teatro26 a={a} abre={1} cena="ceu" id="p4t4">
      <g transform="translate(960 930) scale(0.72)"><Caixa4 /></g>
      {alivio && <ellipse cx={960} cy={620} rx={lerp(200, 1100, suave(a, hit, hit + 0.45))} ry={lerp(150, 700, suave(a, hit, hit + 0.45))} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />}
      <g filter="url(#t2)">
        <Ov id="p4o4" a={a} k={1} x={390} y={1050} s={2.8} expr={alivio ? "chora" : "medo"} lagrima={alivio ? suave(a, hit + 0.2, hit + 0.8) : 0} vira={0.6} olho={[16, 0]} orelha={alivio ? 0.1 : 0.8} incl={alivio ? 4 : -4 + 1.5 * s_(a * 30)} maoE={[-18, -104]} maoD={[22, -104]} />
        <Sentado4 {...JESUS2} id="p4j4" a={a} k={2} x={lerp(1760, 1520, desce)} y={lerp(960, 1040, desce)} s={2.75} expr="sorri" vira={-0.7} incl={-6} maoE={[-150, -170]} maoD={[60, -138]} />
        <g transform={`translate(960 520) rotate(${-4 + 2 * s_(a * 3)}) scale(${Math.max(0.04, Math.abs(Math.cos(vf * Math.PI)))} 1)`}>
          <path d="M-170 -150 L120 -150 L176 -40 L120 150 L-170 150 Z" fill={verso ? "#fffaf0" : "#e6bd82"} stroke={L} strokeWidth={8} strokeLinejoin="round" /><circle cx={118} cy={-40} r={17} fill="#d2a066" stroke={L} strokeWidth={5} />
          {verso ? <g><Diabo26 x={-34} y={134} s={0.72} expr="medo" fase={a * 3} maoE={[-90, -60]} maoD={[90, -60]} suor /></g>
            : <path d="M-120 -70 L60 -70 M-120 -10 L90 -10 M-120 50 L40 50" stroke={L} strokeWidth={10} strokeLinecap="round" opacity={0.5} />}
        </g>
      </g>
    </Teatro26>
    <Balao x={960} y={390} w={680} h={260} txt={["SERÁ QUE É", "PRA *MIM*?"]} tam={92} ponta={[636, 500]} s={a < M.nao + 0.45 ? salta(a, C.p4 + 0.02, 0.2) : 0} />
    <Placa x={960} y={880} w={1120} rot={-1.6} linhas={[["NÃO FOI FEITO", 126], ["*PRA VOCÊ*", 184]]} s={salta(a, hit, 0.24, 2)} />
    {alivio && <Brilhos a={a} pts={[[200, 420, 36], [1780, 300, 40], [760, 280, 26], [1180, 250, 30]]} />}
  </V>;
};
// ---------------------------------------------------------------- 5 — "então por que alguém vai?": coça a cabeça, "?" de papel desce
const cena5 = (a: number) => {
  const q = salta(a, M.vai - 0.5, 0.45, 1.8), coca = s_(a * 17);
  return <V>
    <FundoRaios a={a} cx={720} cy={620} cor="#dcebe4" cor2="#c4e0d6" /><ellipse cx={760} cy={640} rx={800} ry={560} fill="#fff1b8" opacity={0.65} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ov id="p4o5" a={a} k={1} x={700} y={1330} s={3.5} expr="surpresa" vira={0.35} olho={[15, -14]} incl={-6 + 2 * s_(a * 3)} orelha={0.35} maoE={[-50, -100]} maoD={[92 + 5 * coca, -232 + 9 * coca]} />
      <g transform={`translate(1360 ${lerp(-500, 560, q)}) rotate(${7 * s_(a * 3.4)} 0 -300)`}>
        <path d="M0 -900 L0 -250" stroke={L} strokeWidth={6} />
        <path d="M-170 -110 C-190 -290 190 -300 180 -90 C176 30 60 30 60 130 L-60 130 C-70 -20 60 -20 56 -100 C50 -170 -54 -170 -50 -90 Z" fill="#f2c94c" stroke={L} strokeWidth={10} strokeLinejoin="round" />
        <circle cy={232} r={66} fill="#f2c94c" stroke={L} strokeWidth={10} /><path d="M-120 -170 q50 -70 140 -52" fill="none" stroke="#fff3c0" strokeWidth={16} strokeLinecap="round" />
      </g>
    </g>
  </V>;
};
// ---------------------------------------------------------------- 6 — "Em Mateus 25, ...": o fichário abre na mesa
const cena6 = (a: number) => {
  const ab = Easing.out(Easing.back(1.3))(k01(a, M.mateus - 0.1, M.mateus + 0.35)), f = (i: number) => k01(a, M.mateus + 0.45 + i * 0.22, M.mateus + 0.7 + i * 0.22);
  return <V>
    <FundoRaios a={a} cx={900} cy={560} />
    <g filter="url(#t2)">
      <path d="M-200 860 L2120 850 L2120 1300 L-200 1300 Z" fill="#c98a4e" stroke={L} strokeWidth={6} />{[920, 1000].map((y) => <path key={y} d={`M-200 ${y} L2120 ${y - 8}`} stroke="#a36b36" strokeWidth={5} />)}
      <g transform="translate(900 600) rotate(-2)">
        <path d="M-560 -300 L-200 -304 L-160 -358 L120 -360 L160 -304 L560 -308 L566 300 L-556 308 Z" fill="#c9915a" stroke={L} strokeWidth={7} strokeLinejoin="round" />
        {[2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 14} ${-i * 16 - 30 * f(i) * (i ? 1 : 0.4)}) rotate(${i * 1.4})`}><path d="M-510 -262 L506 -268 L510 270 L-506 274 Z" fill={i ? "#f1e2bc" : "#fbf1d6"} stroke={L} strokeWidth={5} strokeLinejoin="round" /></g>)}
        <Tinta4 x={0} y={-90} txt="MATEUS 25" tam={176} cor="#c8392b" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-390 ${20 + i * 62} L${lerp(-390, 390 - i * 70, suave(a, M.mateus + 0.2 + i * 0.16, M.mateus + 0.6 + i * 0.16))} ${18 + i * 62}`} stroke={L} strokeWidth={10} opacity={0.35} strokeLinecap="round" />)}
        <g transform={`translate(-560 308) scale(1 ${Math.max(0.02, 1 - ab)})`}><path d="M0 0 L40 -590 L1100 -596 L1122 -8 Z" fill="#dca870" stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>
      </g>
      <Ps id="p4j6" a={a} k={2} x={1650} y={1330} s={2.9} {...JESUS2} expr="sorri" vira={-0.7} incl={-4} maoE={[lerp(-66, -126, ab), lerp(-128, -196, ab) + 5 * s_(a * 4)]} dedoD={false} maoD={[62, -140]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- 7 — dois cartazes de procurado: X em "assassino" e em "ladrão"
const cena7 = (a: number) => {
  const x1 = M.ass - 0.02, x2 = M.lad - 0.02;
  return <V>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#f3dfae" />
    <g filter="url(#t2)">{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-100 + i * 180} -100 L${-100 + i * 180} 930`} stroke="#e4c98c" strokeWidth={9} />)}<path d="M-200 930 L2120 924 L2120 1300 L-200 1300 Z" fill="#c98a4e" stroke={L} strokeWidth={6} /></g>
    {([["capuz", 850, -2.5, x1], ["touca", 1490, 2.5, x2]] as const).map(([t, x, r, hit], i) => {
      const e = salta(a, C.p7 + 0.04 + i * 0.16, 0.34), bate = pulso(a, [hit], 9);
      return <g key={t} transform={`translate(${x} ${lerp(-500, 590, e)}) rotate(${r + 5 * bate * s_(a * 40) + s_(a * 2 + i)}) scale(${1 - 0.04 * bate})`}>
        <Cartaz4 tipo={t} /><circle cy={-288} r={18} fill="#c8392b" stroke={L} strokeWidth={5} /><Xis4 k={k01(a, hit, hit + 0.14)} />
      </g>;
    })}
    <g filter="url(#t2)"><Ov id="p4o7" a={a} k={1} x={265} y={1120} s={2.15} expr={a > x1 ? "surpresa" : "fala"} boca={0} vira={0.7} olho={[18, -8]} incl={a > x2 ? 9 : 3 * s_(a * 3)} maoE={[-70, -62]} maoD={a > x2 ? [70, -150] : [70, -62]} /></g>
  </V>;
};
// ---------------------------------------------------------------- a calçada (a MESMA em 8, 9, 11 e 12)
const PX = 1370, PY = 1040, PS = 2.5;
const cena8 = (a: number) => <V>
  <Padaria4 a={a} id="p4c8" />
  <g filter="url(#t2)">
    <Passante4 a={a} id="p4pa" x={lerp(300, 1050, k01(a, C.p8, C.p9))} y={960} s={1.9} cor="#7fa3c4" />
    <Passante4 a={a} id="p4pb" x={lerp(2050, 1450, k01(a, C.p8, C.p9))} y={925} s={1.65} dir={-1} cor="#8f6bb0" mulher sacola="#a9c77f" />
    <Necessitado4 a={a} id="p4n8" x={PX} y={PY} s={PS} expr={a > M.tive - 0.1 ? "chora" : "triste"} mao={suave(a, C.p8 + 0.1, M.tive)} />
    <Passante4 a={a} id="p4pc" x={lerp(-260, 560, k01(a, C.p8, C.p9 + 0.2))} y={1190} s={2.3} cor="#5f8fb0" />
  </g>
  <Balao x={830} y={380} w={640} h={270} txt={["EU", "*TIVE FOME*"]} tam={108} ponta={[1184, 505]} s={salta(a, M.tive - 0.12, 0.24)} />
</V>;
const cena9 = (a: number) => {
  const px = lerp(-320, 2300, k01(a, C.p9 + 0.1, C.p9 + 1.0)), ronco = pulso(a, [M.voces + 0.5, M.voces + 1.05], 5);
  return <V>
    <g transform="translate(940 620) scale(1.42) translate(-1310 -720)">
      <Padaria4 a={a} id="p4c9" />
      <g filter="url(#t2)">
        <Passante4 a={a} id="p4pd" x={lerp(1900, 900, k01(a, C.p9, C.p10))} y={935} s={1.7} dir={-1} cor="#cf7f66" mulher />
        <g transform={`translate(${2.5 * ronco * s_(a * 50)} 0)`}><Necessitado4 a={a} id="p4n9" x={PX} y={PY} s={PS} expr="triste" vira={-0.3} incl={5 * suave(a, M.voces, M.voces + 0.8)} mao={1 - 0.45 * suave(a, M.voces + 0.4, C.p10)} /></g>
        {ronco > 0.05 && <path d="M1262 892 q-16 -10 -30 2 M1258 920 q-18 0 -28 14 M1490 892 q16 -10 30 2" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, ronco)} />}
      </g>
    </g>
    {/* passa alguém bem na frente, sem olhar: pernas e sacolas */}
    <g filter="url(#t2)" transform={`translate(${px} ${10 * Math.abs(s_(a * 11))})`}>
      {[-1, 1].map((l) => <g key={l} transform={`rotate(${l * 9 * s_(a * 11)} 0 560)`}><path d={`M${l * 50 - 36} 720 L${l * 50 + 36} 720 L${l * 50 + 28} 1110 L${l * 50 - 28} 1110 Z`} fill="#4f6d8c" stroke={L} strokeWidth={7} strokeLinejoin="round" /><path d={`M${l * 50 - 34} 1090 Q${l * 50 + 80} 1080 ${l * 50 + 80} 1130 L${l * 50 - 34} 1134 Z`} fill="#7a4a2e" stroke={L} strokeWidth={7} strokeLinejoin="round" /></g>)}
      <path d="M-130 -200 L130 -200 L170 780 Q0 820 -170 780 Z" fill="#5f8fb0" stroke={L} strokeWidth={8} strokeLinejoin="round" />
      <g transform={`translate(-150 650) rotate(${8 * s_(a * 11)})`}><path d="M-44 10 Q0 -90 44 10" fill="none" stroke={L} strokeWidth={10} /><path d="M-86 0 L86 0 L106 200 L-106 200 Z" fill="#d8b07a" stroke={L} strokeWidth={7} strokeLinejoin="round" /><g transform="translate(16 -6) rotate(-56)"><PaoGrande4 s={1.2} /></g></g>
    </g>
    <Ref26 x={1530} y={170} txt="MT 25:42" s={salta(a, M.voces - 0.05, 0.3) * 1.25} />
  </V>;
};
// ---------------------------------------------------------------- 10 — "quando, Senhor?": todo mundo de mãos abertas, sem entender
const cena10 = (a: number) => {
  const ab = salta(a, M.perg - 0.1, 0.34), olha = a > M.quando + 0.35;
  const mp = (l: number): [number, number] => [l * lerp(66, 108, ab), lerp(-128, -184, ab) + 6 * s_(a * 3 + l)];
  return <V>
    <FundoRaios a={a} cx={1660} cy={360} /><ellipse cx={1660} cy={440} rx={640} ry={600} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M-200 960 Q900 900 2200 950 L2200 1300 L-200 1300 Z" fill="#e8d09a" stroke={L} strokeWidth={5} />
      <Ps id="p4g1" a={a} k={3} x={215} y={1090} s={1.95} tunica="#4a5d7e" faixa="#2f3b52" cabeloTipo="curto" cabelo="#2f2018" barba="curta" pele={PELE.clara} expr="espanto" vira={olha ? -0.6 : 0.8} incl={4} maoE={mp(-1)} maoD={mp(1)} />
      <Ps id="p4g2" a={a} k={4} x={545} y={1120} s={2.05} mulher tunica="#9d4f6d" faixa="#f0c768" cabeca="veu" cabecaCor="#fbf2de" cabecaCor2="#c98f2c" expr="espanto" vira={olha ? -0.7 : 0.8} incl={-5} maoE={mp(-1)} maoD={mp(1)} />
      <Ps id="p4g3" a={a} k={5} x={830} y={1085} s={1.95} tunica="#7f9c6c" faixa="#edbd4f" cabeca="turbante" cabecaCor="#f3e6c8" barba="longa" barbaCor="#e3ddd0" pele={PELE.morena} expr={a > M.quando - 0.1 ? "clama" : "espanto"} boca={boca(a, "I2d")} vira={0.8} maoE={mp(-1)} maoD={mp(1)} />
      <Ov id="p4o10" a={a} k={1} x={1140} y={1140} s={2.25} expr="surpresa" vira={0.75} olho={[18, -12]} incl={8 * ab} maoE={[lerp(-70, -148, ab), lerp(-62, -122, ab)]} maoD={[lerp(70, 148, ab), lerp(-62, -122, ab)]} />
      <Ps id="p4j10" a={a} k={2} x={1650} y={1140} s={2.85} {...JESUS2} expr="calmo" vira={-0.7} incl={-4 + 1.5 * s_(a * 2)} maoE={[-92, -168]} maoD={[76, -140]} />
    </g>
    <Balao x={1040} y={318} w={880} h={188} txt={["*QUANDO*, SENHOR?"]} tam={100} ponta={[880, 448]} s={salta(a, M.quando - 0.14, 0.24)} />
    <Brilhos a={a} pts={[[1430, 130, 30], [1870, 640, 26], [1390, 520, 22]]} />
  </V>;
};
// ---------------------------------------------------------------- 11 — "nem tinham percebido": ela passa de pão e celular, bem na frente da mão
const cena11 = (a: number) => {
  const k = k01(a, C.p11, C.p12 + 0.1), x = lerp(250, 850, k), passo = s_(a * 11), mordida = pulso(a, [M.perc + 0.25], 6);
  return <V>
    <Padaria4 a={a} id="p4c11" />
    <g filter="url(#t2)">
      <Necessitado4 a={a} id="p4n11" x={PX} y={PY} s={PS} expr="triste" mao={1} />
      <Ov id="p4o11" a={a} k={1} x={x} y={1085} s={2.75} pulo={6 * Math.abs(passo)} passo={passo} expr="feliz" vira={-0.55} olho={[-18, 14]} incl={-8 + 2 * passo - 4 * mordida} maoE={[-96, -92]} maoD={[118, -118]}
        objE={<g transform="translate(-4 -18) rotate(-14)"><Celular7 s={0.56} /></g>} objD={<g transform="translate(8 -14)"><PaoGrande4 s={1.05} rot={-12} mordido /></g>} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- 12 — O MOMENTO: ela vira a cara; a luz cruza; é ELE, na mesma pose, com a mesma cuia
const cena12 = (a: number) => {
  const vira = suave(a, M.vira - 0.04, M.cara + 0.2), volta = suave(a, M.eleP + 0.15, M.vira2 + 0.1), da = suave(a, M.vira2 + 0.05, M.vira2 + 0.65);
  const t0 = M.eh - 0.08, sw = Easing.inOut(Easing.sin)(k01(a, t0, M.eleP + 0.28)), borda = lerp(820, 2020, sw), luz = suave(a, t0, M.eleP + 0.5);
  const foi = vira * (1 - volta), v = lerp(0.6, -0.95, vira) + volta * 1.65;
  const corte = `M-300 -300 L${borda + 130} -300 L${borda - 130} 1400 L-300 1400 Z`, resto = `M${borda + 130} -300 L2300 -300 L2300 1400 L${borda - 130} 1400 Z`;
  const olhaJ = a > M.eleP + 0.5;
  return <V>
    <Padaria4 a={a} id="p4c12" />
    <rect x={-200} y={-200} width={2320} height={1480} fill="#ffe7a6" opacity={0.22 * luz} style={{ mixBlendMode: "multiply" }} />
    <radialGradient id="p4halo"><stop offset="0" stopColor="#fff6c4" stopOpacity="1" /><stop offset="0.5" stopColor="#fff1b0" stopOpacity="0.8" /><stop offset="1" stopColor="#fff1b0" stopOpacity="0" /></radialGradient>
    <ellipse cx={PX - 20} cy={620} rx={620} ry={660} fill="url(#p4halo)" opacity={luz} />
    <clipPath id="p4jc"><path d={corte} /></clipPath><clipPath id="p4nc"><path d={resto} /></clipPath>
    <g filter="url(#t2)">
      <g clipPath="url(#p4nc)"><Necessitado4 a={a} id="p4n12" x={PX} y={PY} s={PS} expr="triste" mao={1} /></g>
      <g clipPath="url(#p4jc)"><Necessitado4 a={a} id="p4j12" x={PX} y={PY} s={PS} jesus expr="calmo" mao={1} /></g>
      <Ov id="p4o12" a={a} k={1} x={560} y={1060} s={2.75} expr={a < M.vira ? "feliz" : foi > 0.5 ? "reza" : olhaJ ? "chora" : "surpresa"} vira={v} olho={[foi > 0.5 ? -20 : 18, foi > 0.5 ? -8 : 0]} incl={-15 * foi + 6 * volta} rot={-4 * foi + 2 * da} lagrima={olhaJ ? suave(a, M.eleP + 0.5, M.vira2 + 0.7) : 0} orelha={0.45 * volta}
        maoE={[lerp(-70, -18, da), lerp(-62, -100, da)]} maoD={[lerp(lerp(112, 80, foi), 182, da), lerp(-104, -96, da)]}
        objD={<g transform="translate(10 -14)"><PaoGrande4 s={1.05} rot={-8} mordido /></g>} />
    </g>
    {sw > 0 && sw < 1 && <g opacity={s_(Math.PI * sw) * 0.5 + 0.45}><path d={`M${borda + 90} -200 L${borda + 190} -200 L${borda - 70} 1300 L${borda - 170} 1300 Z`} fill="#fff6c8" filter="url(#bri2)" /><path d={`M${borda + 118} -200 L${borda + 146} -200 L${borda - 114} 1300 L${borda - 142} 1300 Z`} fill="#fffdf0" /></g>}
    {a > M.eleP && <Brilhos a={a} pts={[[PX - 300, 340, 34], [PX + 330, 430, 40], [PX + 270, 800, 24], [PX - 190, 250, 22]]} />}
    <Ref26 x={1080} y={165} txt="MT 25:45" s={salta(a, M.vira2 + 0.2, 0.3) * 1.2} />
  </V>;
};

export const PLANOS_4: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 580), tremor: (a) => tremor(a, [C.p1 + 0.5], 10, 0.28), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 1080, 560), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: cena3 },
  { de: C.p4, cam: push(1.0, 1.04, 960, 540, 960, 580), cena: cena4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 900, 560), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.04), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1060, 600), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 980, 580), cena: cena9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1040, 540), cena: cena10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1020, 620), cena: cena11 },
  { de: C.p12, cam: push(1.0, 1.08, 960, 540, 1030, 600), cena: cena12 },
];
export const APOIO_4: Ap[] = [
  { t: M.fogo - 0.05, txt: "*FOGO ETERNO*", ate: C.p3 - 0.05 },
  { t: M.por - 0.05, txt: "ENTÃO POR QUE *ALGUÉM VAI?*", ate: C.p6 - 0.05 },
  { t: M.ass - 0.05, txt: "NEM *ASSASSINO*, NEM *LADRÃO*", ate: C.p8 - 0.05 },
  { t: M.voces - 0.05, txt: "VOCÊS *NÃO ME DERAM* DE COMER", ate: C.p10 - 0.05 },
  { t: M.nem - 0.05, txt: "NEM TINHAM *PERCEBIDO*", ate: C.p12 - 0.05 },
  { t: M.vira - 0.05, txt: "VOCÊ *VIRA A CARA*...", ate: M.eh - 0.15 },
];
export const SFX_4: Sfx[] = [
  { t: C.p1 + 0.15, sfx: "whoosh", forca: 0.35 }, { t: C.p1 + 0.5, sfx: "baque", forca: 0.5 }, { t: M.quem, sfx: "poeira", forca: 0.4 }, { t: M.fogo - 0.06, sfx: "pop", forca: 0.35 },
  { t: C.p3 + 0.15, sfx: "caneta", forca: 0.5 }, { t: M.diabo + 0.45, sfx: "caneta", forca: 0.45 }, { t: M.dele + 0.15, sfx: "gota", forca: 0.4 }, { t: M.nao + 0.08, sfx: "pagina", forca: 0.4 }, { t: M.voce - 0.12, sfx: "coral_brilho", forca: 0.5 },
  { t: M.vai - 0.45, sfx: "boing", forca: 0.3 }, { t: M.mateus - 0.1, sfx: "livro_abre", forca: 0.45 }, { t: C.p7 + 0.1, sfx: "pop", forca: 0.3 }, { t: M.ass, sfx: "carimbo", forca: 0.5 }, { t: M.lad, sfx: "carimbo", forca: 0.5 },
  { t: C.p8, sfx: "multidao", forca: 0.3 }, { t: C.p9 + 0.15, sfx: "pano", forca: 0.35 }, { t: M.quando - 0.1, sfx: "pop", forca: 0.35 }, { t: M.perc + 0.25, sfx: "mastigar", forca: 0.35 },
  { t: M.eh - 0.08, sfx: "luz_passa", forca: 0.55 }, { t: M.eleP, sfx: "coral_brilho", forca: 0.5 }, { t: M.vira2 + 0.1, sfx: "coracao", forca: 0.45 },
];
