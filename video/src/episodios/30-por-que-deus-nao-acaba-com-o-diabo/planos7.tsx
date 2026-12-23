// Ep. 30 — PARTE 7: final (F1, F2). Data, sentença, golpe; a luz na porta e o abraço; o celular "FILHO". O último quadro emenda no quadro 0 (planos1).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { c01, D, DURACAO, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Calendario30, CasaEstrada30, Campo27, Diabo26, FILHO30, FundoRaios, J27, LuzMao30, MaoDeus30, MAE30, Placa } from "./kit30";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  deus: w("F1", "Deus"), atr: w("F1", "atrasado"), o: w("F1", "O"), diabo: w("F1", "diabo"), data: w("F1", "data"),
  tem2: w("F1", "tem", 2), sent: w("F1", "sentença"), e: w("F1", "e"), caiu: w("F1", "caiu"), golpe: w("F1", "golpe"),
  e2: w("F1", "e", 2), porta: w("F1", "porta"), casa: w("F1", "casa"), olh: w("F1", "olhando"),
  manda: w("F2", "Manda"), voce: w("F2", "você"), esp: w("F2", "esperando"), volt: w("F2", "voltar"), nao: w("F2", "Não"), escr: w("F2", "escrever"), so: w("F2", "Só"), manda2: w("F2", "manda", 2),
};
const C = { p1: D(M.tem2 - 0.06), p2: D(M.e - 0.06), p3: D(M.e2 - 0.06), p4: D(M.manda - 0.06), p5: D(M.esp - 0.06), p6: D(M.nao - 0.06), p7: D(M.manda2 + 0.08) };
const PUXA = M.caiu - 0.04, ABRACO = M.olh + 0.12, CARIMBA = M.sent + 0.04, ENVIA = M.voce;
/** fim do vídeo: no quadro seguinte ao último, o relógio do loop vale 0 (= quadro 0 do gancho) */
const FIM = Math.ceil(DURACAO * 30) / 30;

// ---------------------------------------------------------------- F1a — tem data: a ovelha risca mais um dia
const cenaData = (a: number) => {
  const n = 17 + suave(a, INI.final + 0.5, INI.final + 0.9) + suave(a, M.atr + 0.2, M.atr + 0.55) + suave(a, M.diabo, M.diabo + 0.35) + suave(a, M.data + 0.1, M.data + 0.45);
  const entra = Easing.out(Easing.back(1.2))(k01(a, M.o - 0.1, M.o + 0.3)), susto = a > M.data - 0.05;
  const mao: [number, number] = [128 + 8 * s_(a * 11), -168 + 10 * s_(a * 13)];
  return <V>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#fbe6b8" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 930`} stroke="#f3d596" strokeWidth={34} />)}
    <rect x={-200} y={930} width={2400} height={400} fill="#d9a566" /><path d="M-200 930 L2200 930" stroke={L} strokeWidth={6} />
    <g filter="url(#t2)">
      <g transform={`translate(1050 ${520 + 3 * s_(a * 2)}) rotate(-1.5)`}><Calendario30 riscados={n} a={a} s={1.5} titulo={a >= M.data - 0.05 ? "DATA MARCADA" : ""} /></g>
      <Diabo26 x={lerp(2250, 1640, entra) + (susto ? 5 * s_(a * 40) : 0)} y={1130} s={2} expr={susto ? "susto" : "sonso"} olho={[-18, 0]} maoE={susto ? [-60, -130] : [-136, -130]} maoD={susto ? [60, -130] : [120, -90]} fase={a * (susto ? 14 : 5)} suor={susto} />
      <Ov id="p7a" a={a} k={1} x={390} y={1240} s={2.6} expr={a > M.data ? "ri" : "doce"} vira={0.6} olho={[22, -6]} maoE={[-62, -84]} maoD={mao}
        objD={<g transform="rotate(62)"><path d="M-9 -52 L9 -52 L9 14 L0 34 L-9 14 Z" fill="#d8392b" {...J27} strokeWidth={4} /><path d="M-9 -52 L-9 -66 L9 -66 L9 -52 Z" fill="#f2c94c" {...J27} strokeWidth={4} /></g>} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- F1b — tem sentença: o carimbo desce
const cenaSent = (a: number) => {
  const d = Easing.in(Easing.quad)(k01(a, CARIMBA - 0.22, CARIMBA)), sobe = suave(a, CARIMBA + 0.16, CARIMBA + 0.45), bate = a >= CARIMBA, p = pulso(a, [CARIMBA], 8);
  return <V>
    <FundoRaios a={a} cx={1020} cy={500} />
    <g filter="url(#t2)">
      <g transform={`translate(1020 ${510 + 14 * p}) rotate(-2)`}>
        <path d="M-340 -400 L336 -406 L344 396 L-334 402 Z" fill="#fffaf0" {...J27} strokeWidth={8} />
        {[-300, -230, -160, 180, 250, 320].map((y, i) => <path key={y} d={`M-270 ${y} L${i % 3 === 2 ? 90 : 270} ${y}`} stroke="#c9b78f" strokeWidth={16} strokeLinecap="round" />)}
        {bate && <g transform="rotate(-9)"><rect x={-300} y={-100} width={600} height={196} rx={22} fill="none" stroke="#c8392b" strokeWidth={16} /><text y={44} fontFamily={FONTE.titulo} fontSize={132} fill="#c8392b" textAnchor="middle">SENTENÇA</text></g>}
      </g>
      <g transform={`translate(${1020 + 560 * sobe} ${lerp(lerp(-460, 500, d), -200, sobe)}) rotate(${-9 + 18 * sobe})`}>
        <path d="M-250 -10 L250 -10 L250 60 L-250 60 Z" fill="#8a5631" {...J27} strokeWidth={8} /><path d="M-190 -90 L190 -90 L220 -10 L-220 -10 Z" fill="#b9793f" {...J27} strokeWidth={8} /><path d="M-44 -90 L-30 -200 L30 -200 L44 -90 Z" fill="#c98f5a" {...J27} strokeWidth={8} /><circle cy={-236} r={66} fill="#b9793f" {...J27} strokeWidth={8} />
      </g>
      <Diabo26 x={1640} y={1150} s={2.05} ss={bate ? [1.06, 0.93] : [1, 1]} expr={bate ? "medo" : "ri"} olho={[-16, 4]} maoE={bate ? [-90, -50] : [-130, -190]} maoD={bate ? [90, -50] : [130, -200]} fase={a * 6} suor={bate} />
      <g transform={`translate(1640 ${1150 - 262 * 2.05 * (bate ? 0.93 : 1)}) rotate(${bate ? 46 : 8})`}><path d="M-58 8 L4 -150 L56 4 Q0 26 -58 8 Z" fill="#7fc0d9" {...J27} strokeWidth={7} /><path d="M-30 -62 L28 -48 M-12 -108 L14 -102" stroke="#f2c94c" strokeWidth={14} /><circle cx={bate ? 22 : 4} cy={-156} r={20} fill="#e2705a" {...J27} strokeWidth={6} /></g>
      <Ov id="p7b" a={a} k={1} x={370} y={1250} s={2.55} expr={bate ? "ri" : "firme"} vira={0.6} olho={[22, -8]} pulo={bate ? 18 * abs(s_((a - CARIMBA) * 10)) : 0} maoE={bate ? [-90, -190] : [-70, -62]} maoD={bate ? [96, -196] : [80, -120]} />
    </g>
    {bate && <Impacto a={a} de={CARIMBA} x={1020} y={510} r={470} n={12} />}
  </V>;
};
// ---------------------------------------------------------------- F1c — caiu no próprio golpe: a rede sobe com ele dentro
const cenaRede = (a: number) => {
  const sobe = Easing.out(Easing.back(1.6))(k01(a, PUXA, PUXA + 0.34)), preso = a >= PUXA + 0.08;
  const bal = preso ? 9 * Math.exp(-1.6 * (a - PUXA)) * s_((a - PUXA) * 7.5) : 0;
  const y0 = lerp(1040, 850, sobe), topo = y0 - 590;
  const malha = <g fill="none" strokeLinecap="round">{[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <g key={i}><path d={`M${i * 90 - 300} -620 L${i * 90 + 340} 20`} stroke={L} strokeWidth={13} /><path d={`M${i * 90 - 300} -620 L${i * 90 + 340} 20`} stroke="#d9b36c" strokeWidth={6} /><path d={`M${i * 90 + 300} -620 L${i * 90 - 340} 20`} stroke={L} strokeWidth={13} /><path d={`M${i * 90 + 300} -620 L${i * 90 - 340} 20`} stroke="#d9b36c" strokeWidth={6} /></g>)}</g>;
  const saco = "M0 -590 C90 -470 290 -360 272 -170 C258 -20 130 36 0 36 C-130 36 -258 -20 -272 -170 C-290 -360 -90 -470 0 -590 Z";
  return <V>
    <Campo27 id="p7c" />
    <g filter="url(#t2)">
      <path d="M2000 40 C1700 90 1420 40 1060 120 L1056 160 C1420 110 1700 180 2000 150 Z" fill="#a8703f" {...J27} strokeWidth={7} />
      {[[1500, 60], [1700, 90], [1850, 40]].map(([x, y]) => <path key={x} d={`M${x} ${y} q40 -70 100 -40 q-30 70 -100 40 Z`} fill="#8fb566" {...J27} />)}
      {!preso && <g><ellipse cx={1150} cy={1040} rx={300} ry={70} fill="none" stroke={L} strokeWidth={24} /><ellipse cx={1150} cy={1040} rx={300} ry={70} fill="none" stroke="#d9b36c" strokeWidth={13} strokeDasharray="34 8" /></g>}
      <g transform={`rotate(${bal} 1150 130)`}>
        <path d={`M1150 128 L1150 ${preso ? topo + 6 : 1000}`} stroke={L} strokeWidth={22} opacity={preso ? 1 : 0} /><path d={`M1150 128 L1150 ${preso ? topo + 6 : 1000}`} stroke="#d9b36c" strokeWidth={11} opacity={preso ? 1 : 0} />
        <g transform={`translate(1150 ${y0})`}>
          <Diabo26 x={0} y={preso ? -20 : 0} s={1.7} ss={preso ? [1.04, 0.95] : [1, 1]} rot={preso ? -8 : 0} expr={preso ? (a > M.golpe ? "tonto" : "susto") : "ri"} maoE={preso ? [-110, -200] : [-130, -150]} maoD={preso ? [116, -90] : [130, -170]} fase={a * 9} />
          {preso && <g><clipPath id="p7rede"><path d={saco} /></clipPath><g clipPath="url(#p7rede)" opacity={0.95}>{malha}</g><path d={saco} fill="none" stroke={L} strokeWidth={22} /><path d={saco} fill="none" stroke="#d9b36c" strokeWidth={11} /><ellipse cy={-562} rx={46} ry={22} fill="#c25a41" {...J27} strokeWidth={6} /></g>}
        </g>
      </g>
      <Ov id="p7c2" a={a} k={1} x={380} y={1250} s={2.55} expr={preso ? "ri" : "surpresa"} vira={0.6} olho={[24, -6]} pulo={preso ? 22 * abs(s_((a - PUXA) * 9)) : 0} maoE={preso ? [-80, -196] : [-56, -96]} maoD={preso ? [128, -190] : [60, -150]} />
    </g>
    {preso && a < PUXA + 1 && <Poeira a={a} de={PUXA} x={1150} y={1040} />}
    {a >= M.golpe && <Impacto a={a} de={M.golpe} x={1150} y={560} r={470} n={14} />}
  </V>;
};
// ---------------------------------------------------------------- F1d — a luz na porta, olhando a estrada; o filho volta; abraço
const Presenca: React.FC<{ a: number; forte: number }> = ({ a, forte }) => <g>
  <ellipse cy={-330} rx={270 + 14 * s_(a * 2.4) + 60 * forte} ry={430} fill="#ffe58a" opacity={0.75} filter="url(#bri2)" />
  {Array.from({ length: 11 }, (_, i) => { const g = (i / 11) * Math.PI * 2 + a * 0.18; return <path key={i} d={`M0 -400 L${430 * Math.cos(g - 0.07)} ${-400 + 430 * s_(g - 0.07)} L${430 * Math.cos(g + 0.07)} ${-400 + 430 * s_(g + 0.07)} Z`} fill="#fff3b0" opacity={0.42} />; })}
  <path d="M0 -430 C70 -430 104 -370 108 -280 C112 -190 140 -90 150 -6 Q0 34 -150 -6 C-140 -90 -112 -190 -108 -280 C-104 -370 -70 -430 0 -430 Z" fill="#fffbe2" stroke="#f2b632" strokeWidth={8} />
  <circle cy={-500} r={78} fill="#fffbe2" stroke="#f2b632" strokeWidth={8} />
  <ellipse cy={-270} rx={62} ry={220} fill="#ffffff" opacity={0.9} filter="url(#bri2)" /><circle cy={-500} r={44} fill="#ffffff" filter="url(#bri2)" />
</g>;
const cenaCasa = (a: number) => {
  // o filho vem do horizonte pela estrada, crescendo; a mãe corre ao encontro
  const kf = Easing.in(Easing.quad)(k01(a, C.p3 + 0.2, ABRACO)), u = 1 - kf;
  const fx = u * u * 1430 + 2 * u * kf * 1540 + kf * kf * 1285, fy = u * u * 612 + 2 * u * kf * 800 + kf * kf * 1075, fs = lerp(0.3, 2.2, kf);
  const km = suave(a, M.casa - 0.1, ABRACO), mx = lerp(280, 955, km), my = lerp(945, 1080, km), ms = lerp(1.5, 2.2, km);
  const junto = a >= ABRACO, ap = suave(a, ABRACO, ABRACO + 0.35), pf = junto ? 0 : abs(s_(a * 11)) * 16 * fs, pm = junto || km <= 0 ? 0 : abs(s_(a * 12)) * 26;
  return <V>
    <CasaEstrada30 id="p7d" a={a} />
    <g filter="url(#t2)">
      <g transform="translate(652 935)"><Presenca a={a} forte={ap} /></g>
      <Ov id="p7d2" a={a} k={1} x={1700} y={1130} s={1.75} expr={junto ? "ri" : km > 0 ? "surpresa" : "doce"} vira={-0.7} olho={[-24, -6]} pulo={junto ? 30 * abs(s_((a - ABRACO) * 7)) : 0} maoE={junto ? [-90, -196] : km > 0 ? [-96, -180] : [-70, -62]} maoD={junto ? [80, -190] : [70, -62]} />
      <Ps id="p7filho" a={a} k={3} {...FILHO30} x={fx} y={fy - pf} s={fs} rot={junto ? -5 * ap : 3 * s_(a * 11)} expr={junto ? "olhos-fechados" : "sorri"} vira={-0.6} incl={junto ? -10 * ap : 0}
        maoE={junto ? [lerp(-90, -108, ap), lerp(-170, -196, ap)] : [-84, -170 + 34 * s_(a * 11)]} maoD={junto ? [46, -130] : [84, -170 - 34 * s_(a * 11)]} lagrima={junto ? k01(a, ABRACO + 0.3, ABRACO + 1) : 0} />
      <Ps id="p7mae" a={a} k={2} {...MAE30} x={mx} y={my - pm} s={ms} rot={junto ? 5 * ap : km > 0 ? 7 : 0} expr={junto ? "olhos-fechados" : km > 0 ? "clama" : "espanto"} vira={0.7} incl={junto ? 11 * ap : 0}
        maoE={junto ? [lerp(-80, 30, ap), lerp(-200, -150, ap)] : km > 0 ? [-20, -220 + 14 * s_(a * 12)] : [-10, -190]} maoD={junto ? [lerp(100, 120, ap), lerp(-230, -186, ap)] : km > 0 ? [110, -214] : [10, -190]} lagrima={k01(a, M.casa, ABRACO)} />
      {junto && <g opacity={c01(ap * 2)}>{/* o braço do filho por cima, envolvendo a mãe */}
        <path d={`M${fx - 80} ${fy - 470} Q${fx - 190} ${fy - 250} ${lerp(fx - 150, mx - 50, ap)} ${fy - 320}`} fill="none" stroke={L} strokeWidth={80} strokeLinecap="round" /><path d={`M${fx - 80} ${fy - 470} Q${fx - 190} ${fy - 250} ${lerp(fx - 150, mx - 50, ap)} ${fy - 320}`} fill="none" stroke={FILHO30.tunica} strokeWidth={62} strokeLinecap="round" />
        <circle cx={lerp(fx - 150, mx - 50, ap) - 22} cy={fy - 330} r={29} fill={FILHO30.pele} stroke={L} strokeWidth={9} />
      </g>}
    </g>
    {junto && <>
      <Brilhos a={a} pts={[[880, 300, 30], [1420, 360, 36], [1380, 820, 28], [860, 760, 24]]} />
      {[0, 1, 2].map((i) => { const k = k01(a, ABRACO + 0.05 + i * 0.22, ABRACO + 1.25 + i * 0.22); return k > 0 && <g key={i} transform={`translate(${1120 + [-20, 130, -140][i]} ${400 - 200 * k - i * 14}) scale(${salta(a, ABRACO + 0.05 + i * 0.22, 0.3) * (1.5 - i * 0.2)})`} opacity={1 - c01((k - 0.75) * 4)}><path d="M0 34 C-44 4 -46 -34 -22 -38 C-8 -40 0 -28 0 -20 C0 -28 8 -40 22 -38 C46 -34 44 4 0 34 Z" fill="#e2705a" {...J27} strokeWidth={6} /></g>; })}
    </>}
  </V>;
};
// ---------------------------------------------------------------- F2 — o celular: conversa "FILHO", só o vídeo
const Miniatura: React.FC<{ a: number }> = ({ a }) => <g>
  <clipPath id="p7mini"><rect x={-190} y={-150} width={380} height={300} rx={18} /></clipPath>
  <g clipPath="url(#p7mini)"><rect x={-190} y={-150} width={380} height={300} fill="#a9d6ea" /><path d="M-200 60 Q-40 0 200 50 L200 160 L-200 160 Z" fill="#a9c77f" stroke={L} strokeWidth={4} /><Diabo26 x={30} y={140} s={0.5} expr="medo" olho={[0, -16]} maoE={[-84, -300]} maoD={[84, -300]} fase={a * 6} /><g transform="translate(30 -18)"><MaoDeus30 a={a} s={0.24} /></g></g>
  <rect x={-190} y={-150} width={380} height={300} rx={18} fill="none" stroke={L} strokeWidth={5} />
  <circle r={56} fill="#fffaf0" opacity={0.92} stroke={L} strokeWidth={5} /><path d="M-16 -28 L30 0 L-16 28 Z" fill={L} />
</g>;
const Risco: React.FC<{ cor: string; x: number }> = ({ cor, x }) => <g transform={`translate(${x} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-22 0 L-6 16 L28 -22" stroke={L} strokeWidth={17} /><path d="M-22 0 L-6 16 L28 -22" stroke={cor} strokeWidth={9} /></g>;
const cenaCel = (a: number) => {
  const ent = Easing.out(Easing.back(1.1))(k01(a, C.p4 - 0.02, C.p4 + 0.34)), env = a >= ENVIA, v = Easing.out(Easing.back(1.4))(k01(a, ENVIA, ENVIA + 0.32));
  const azul = a >= M.volt - 0.05, dig = a >= M.nao + 0.15, aperta = suave(a, ENVIA - 0.45, ENVIA - 0.02) * (1 - suave(a, ENVIA + 0.25, ENVIA + 0.6)), pa = pulso(a, [ENVIA], 9), pz = pulso(a, [M.volt - 0.05], 7);
  const mE: [number, number] = [lerp(-100, -137, aperta), lerp(-112, -150, aperta)];
  return <V>
    <Campo27 id="p7e" />
    <g filter="url(#t2)">
      <g transform={`translate(0 ${lerp(1000, 0, ent)})`}>
        <path d="M720 100 Q720 30 790 30 L1240 30 Q1310 30 1310 100 L1310 850 Q1310 920 1240 920 L790 920 Q720 920 720 850 Z" fill="#4a3b52" {...J27} strokeWidth={9} />
        <rect x={744} y={58} width={542} height={836} rx={38} fill="#f6ecd2" stroke={L} strokeWidth={5} />
        {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={800 + (i % 4) * 140 + (Math.floor(i / 4) % 2) * 60} cy={290 + Math.floor(i / 4) * 90} r={7} fill="#e6d3a6" />)}
        <path d="M744 96 Q744 58 782 58 L1248 58 Q1286 58 1286 96 L1286 222 L744 222 Z" fill="#3f7d6b" {...J27} />
        <circle cx={830} cy={142} r={58} fill="#fbe6b8" {...J27} /><clipPath id="p7av"><circle cx={830} cy={142} r={55} /></clipPath><g clipPath="url(#p7av)"><Ps id="p7avf" a={a} {...FILHO30} x={830} y={357} s={0.72} expr="sorri" /></g>
        <text x={915} y={dig ? 132 : 166} fontFamily={FONTE.titulo} fontSize={74} fill="#fffaf0">FILHO</text>
        {dig && <text x={915} y={202} fontFamily={FONTE.titulo} fontSize={60} fill="#c9f2b6">{"digitando" + ".".repeat(1 + (Math.floor((a - M.nao) * 5) % 3))}</text>}
        {/* barra de baixo: campo vazio (não precisa escrever nada) */}
        <path d="M770 786 L1140 786 Q1172 786 1172 825 Q1172 864 1140 864 L770 864 Q754 864 754 825 Q754 786 770 786 Z" fill="#fffaf0" {...J27} />
        <g transform={`translate(1228 825) scale(${1 - 0.18 * pa})`}><circle r={52} fill="#4fae7c" {...J27} strokeWidth={6} /><path d="M-20 -24 L30 0 L-20 24 L-10 0 Z" fill="#fffaf0" {...J27} strokeWidth={4} /></g>
        <g transform={`translate(${lerp(1015, 1035, v)} ${lerp(590, 450, v)}) scale(${1 + 0.05 * pa})`}>
          <path d={env ? "M-214 -176 L206 -176 L236 -196 L218 -150 L218 250 L-214 250 Z" : "M-214 -176 L214 -176 L214 176 L-214 176 Z"} fill={env ? "#d4f2bd" : "#fffaf0"} {...J27} strokeWidth={6} />
          <Miniatura a={a} />
          {env && <g transform={`translate(128 206) scale(${1.25 + 0.5 * pz})`}>{a < ENVIA + 0.45 ? <Risco cor="#9aa3aa" x={8} /> : <g><Risco cor={azul ? "#34aee8" : "#9aa3aa"} x={-12} /><Risco cor={azul ? "#34aee8" : "#9aa3aa"} x={24} /></g>}</g>}
        </g>
        {dig && <g transform={`translate(880 738) scale(${salta(a, M.nao + 0.15, 0.3)})`}><path d="M-100 -36 L90 -36 Q110 -36 110 -14 L110 14 Q110 36 90 36 L-96 36 L-124 48 L-108 18 L-108 -14 Q-108 -36 -100 -36 Z" fill="#fffaf0" {...J27} />{[-46, 0, 46].map((x, i) => <circle key={x} cx={x} cy={-12 * Math.max(0, s_(a * 9 - i * 1.1))} r={13} fill="#8a7a9c" stroke={L} strokeWidth={3} />)}</g>}
      </g>
      <Ov id="p7e2" a={a} k={1} x={1565} y={1180} s={2.4} expr={dig ? "ri" : azul ? "surpresa" : env ? "doce" : "firme"} vira={-0.6} olho={[-24, dig ? -10 : -4]} pulo={dig ? 16 * abs(s_((a - M.nao) * 8)) : 0} maoE={dig ? [-104, -196] : mE} maoD={dig ? [92, -200] : [70, -62]} />
    </g>
    {dig && <Brilhos a={a} pts={[[560, 420, 30], [1520, 260, 34], [600, 760, 24]]} />}
    {a >= M.so - 0.06 && <Placa x={420} y={176} w={540} rot={-3} linhas={[["SÓ *MANDA*", 92]]} s={salta(a, M.so - 0.06, 0.24)} />}
  </V>;
};
// ---------------------------------------------------------------- LOOP — o diabinho passa correndo e a mão começa a descer (= quadro 0)
const cenaLoop = (a: number) => {
  const t = a - FIM; // termina em 0
  const q = Easing.out(Easing.quad)(k01(t, -0.2, D(w("H1", "por") - 0.1))), y = lerp(240, 500, q) - 620 * (1 - suave(t, C.p7 - FIM, -0.08));
  const ch = Easing.out(Easing.quad)(k01(t, C.p7 - FIM - 0.05, -0.12)), corre = 1 - ch, som = k01(t, C.p7 - FIM + 0.08, 0);
  const arm = (lado: number): [number, number] => [lado * lerp(150, 84, ch), lerp(-130 + lado * 70 * s_(a * 30), -300 + 10 * s_(t * 17 + (lado > 0 ? 2 : 0)), ch)];
  return <V>
    <Campo27 id="p7z" />
    <g filter="url(#t2)">
      <g transform={`translate(1160 ${y})`}><LuzMao30 a={t} s={1.1} /></g>
      <ellipse cx={1160} cy={1060} rx={lerp(20, lerp(260, 430, q), som)} ry={lerp(6, 50, som)} fill="#3b2416" opacity={(0.16 + 0.12 * q) * c01(som * 2)} />
      <Diabo26 x={lerp(2250, 1160, ch) + 6 * s_(t * 44)} y={1150 - 60 * corre * abs(s_(t * 18))} s={2.15} rot={-14 * corre} ss={[1 + 0.1 * q, 1 - 0.12 * q]} expr="medo" olho={[-18 * corre, -16 * ch]} maoE={arm(-1)} maoD={arm(1)} fase={t * 9 + 20 * corre} suor />
      <g transform={`translate(1160 ${y})`}><MaoDeus30 a={t} s={1.1} semLuz /></g>
      <Ov id="p7z2" a={a} k={1} x={400} y={1330} s={2.9} expr="surpresa" vira={0.5} olho={[20, -14]} pulo={16 * abs(s_(t * 7))} maoE={[-76, -190 + 8 * s_(t * 14)]} maoD={[84, -204 + 8 * s_(t * 14 + 1)]} />
    </g>
    <Placa x={420} y={176} w={540} rot={-3} linhas={[["SÓ *MANDA*", 92]]} />
  </V>;
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: cenaData },
  { de: C.p1, cam: push(1.02, 1.07, 960, 540, 1040, 540), cena: cenaSent },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1060, 560), tremor: (a) => tremor(a, [M.golpe], 12, 0.3), cena: cenaRede },
  { de: C.p3, cam: push(1.0, 1.12, 960, 540, 1050, 600), cena: cenaCasa },
  { de: C.p4, cam: push(1.0, 1.04, 960, 540, 1060, 530), cena: cenaCel },
  { de: C.p5, cam: push(1.08, 1.11, 1090, 480, 1090, 478), cena: cenaCel },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1040, 520), cena: cenaCel },
  { de: C.p7, cena: cenaLoop },
];
export const APOIO_7: Ap[] = [
  { t: M.deus - 0.05, txt: "DEUS *NÃO* TÁ ATRASADO", ate: M.o - 0.1 },
  { t: C.p3 + 0.05, txt: "DE OLHO NA *ESTRADA*", ate: M.olh - 0.1 },
  { t: M.manda - 0.05, txt: "MANDA PRA *QUEM VOCÊ ESPERA*", ate: M.nao - 0.15 },
  { t: M.nao - 0.05, txt: "NÃO PRECISA *ESCREVER NADA*", ate: M.so - 0.15 },
];
export const SFX_7: Sfx[] = [
  { t: M.atr + 0.2, sfx: "caneta", forca: 0.4 }, { t: M.diabo, sfx: "caneta", forca: 0.35 }, { t: M.data, sfx: "boing", forca: 0.4 },
  { t: CARIMBA, sfx: "carimbo", forca: 0.6 }, { t: PUXA, sfx: "whoosh", forca: 0.5 }, { t: M.golpe, sfx: "baque", forca: 0.55 },
  { t: C.p3, sfx: "luz", forca: 0.45 }, { t: M.porta, sfx: "passaros", forca: 0.3 }, { t: ABRACO, sfx: "abraco", forca: 0.55 }, { t: ABRACO + 0.1, sfx: "coral_brilho", forca: 0.55 },
  { t: C.p4, sfx: "whoosh", forca: 0.35 }, { t: ENVIA, sfx: "pop", forca: 0.55 }, { t: M.volt - 0.05, sfx: "ding", forca: 0.45 }, { t: M.nao + 0.15, sfx: "pop", forca: 0.35 }, { t: M.so - 0.05, sfx: "tum", forca: 0.4 }, { t: C.p7, sfx: "risadinha", forca: 0.35 }, { t: C.p7 + 0.1, sfx: "whoosh", forca: 0.4 },
];
