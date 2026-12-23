// Ep. 29 — PARTE 7 (final, F1–F2): as quatro cenas de resgate, o abraço na porta aberta e a volta do humor; o último quadro emenda no quadro 0 (o sofá azul).
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Braco7, Coracao7, Sala7 } from "../27-nao-vai-existir-no-ceu/elenco7";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Agua29, Bia, Campo27, Celular29, FundoRaios, J27, JESUS2, Jordao29, NAAMA_RIO, Placa, PortaVelha, Rafa, Sofa29, Tio } from "./kit29";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  desc: w("F1", "desculpa"), pede: w("F1", "pede"), pedra: w("F1", "pedra"), emp: w("F1", "empurra"), org: w("F1", "orgulho"), larga: w("F1", "larga"),
  porta: w("F1", "porta"), abre: w("F1", "abre"), imp: w("F1", "impossível"), com: w("F1", "com"), ele: w("F1", "ele"),
  agora: w("F2", "Agora"), deve: w("F2", "devendo"), e: w("F2", "E"), quem: w("F2", "quem", 2), prim: w("F2", "primeiro"),
};
const C = { p2: D(M.pedra - 0.2), p3: D(M.org - 0.14), p4: D(M.porta - 0.14), p5: D(M.imp - 0.14), p6: D(M.agora - 0.06), p7: D(M.deve - 0.22), p8: D(M.e - 0.04), p9: D(M.prim - 0.06) };
const ENVIA = M.pede, VOA = M.larga - 0.08, AP = M.quem;

const luz = (x: number, y: number, rx: number, ry: number, op = 0.8) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6c8" opacity={op} filter="url(#bri2)" />;
const manda = (a: number) => <Placa x={1630} y={128} w={530} rot={2} linhas={[["MANDA *AGORA*", 70]]} s={1 + 0.05 * pulso(a, [M.agora, M.e], 5)} />;

// ---------------------------------------------------------------- P1 — BIA envia e a resposta chega
const c1 = (a: number) => {
  const env = a >= ENVIA, resp = a >= ENVIA + 0.3;
  return <V>
    <Sala7 a={a} />{luz(1320, 480, 520, 520, resp ? 0.9 : 0.5)}
    <g filter="url(#t2)">
      <g transform={`translate(1320 ${505 + 6 * s_(a * 3)}) scale(${1 + 0.07 * pulso(a, [ENVIA, ENVIA + 0.3], 8)})`}><Celular29 estado={resp ? "resposta" : env ? "enviado" : "digitando"} k={k01(a, M.desc - 0.2, ENVIA - 0.15)} s={1.45} rot={3} a={a} /></g>
      <Bia id="p7b1" a={a} k={3} x={745} y={1340} s={2.8} expr={resp ? "sorri" : env ? "espanto" : "firme"} vira={0.55} olho={[14, -4]} incl={resp ? 4 : 0} maoD={[118, -222 + 10 * pulso(a, [ENVIA - 0.06], 10)]} maoE={resp ? [-30, -196] : [-58, -120]} />
      <Ov id="p7o1" a={a} k={1} x={270} y={1240} s={2.3} expr={resp ? "ri" : "doce"} vira={0.5} olho={[20, -10]} pulo={resp ? 30 * abs(s_(a * 9)) : 0} maoE={resp ? [-84, -190] : [-56, -90]} maoD={resp ? [86, -196] : [60, -130]} />
    </g>
    {resp && [0, 1, 2, 3].map((i) => { const t = ENVIA + 0.3 + i * 0.07; return <Coracao7 key={i} x={[1640, 1730, 1010, 1660][i]} y={[360, 640, 230, 850][i] - 90 * (a - t)} s={salta(a, t, 0.22) * (1.8 - 0.2 * i)} />; })}
  </V>;
};

// ---------------------------------------------------------------- P2 — RAFA empurra a pedra e o sol entra
const c2 = (a: number) => {
  const k = suave(a, M.emp - 0.34, M.emp + 0.45), dx = 500 * k, esf = k > 0 && k < 1;
  return <V>
    <rect x={-300} y={-300} width={2520} height={1600} fill="#eac88c" />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-200 + i * 190} -300 L${-200 + i * 190} 940`} stroke="#e2bd7c" strokeWidth={34} />)}
    <clipPath id="p7porta"><path d="M780 940 L780 420 Q780 130 1090 130 Q1400 130 1400 420 L1400 940 Z" /></clipPath>
    <g clipPath="url(#p7porta)"><rect x={700} y={100} width={800} height={900} fill="#bfe3ee" /><circle cx={1100} cy={360} r={110} fill="#ffd65a" stroke={L} strokeWidth={5} />{luz(1100, 360, 260, 260, 0.9)}<path d="M700 760 Q900 660 1100 740 Q1280 670 1500 730 L1500 1000 L700 1000 Z" fill="#a9c77f" {...J27} /></g>
    <path d="M780 940 L780 420 Q780 130 1090 130 Q1400 130 1400 420 L1400 940" fill="none" stroke={L} strokeWidth={30} /><path d="M780 940 L780 420 Q780 130 1090 130 Q1400 130 1400 420 L1400 940" fill="none" stroke="#b9793f" strokeWidth={18} />
    <rect x={-300} y={940} width={2520} height={400} fill="#d9a566" /><path d="M-300 940 L2220 940" stroke={L} strokeWidth={6} />
    <path d="M790 940 L1390 940 L1900 1300 L300 1300 Z" fill="#fff6c8" opacity={0.85 * k} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(${1085 + dx} 575) rotate(${dx / 6.4})`}><circle r={365} fill="#c3ae88" {...J27} strokeWidth={9} /><circle r={305} fill="none" stroke={L} strokeWidth={4} opacity={0.25} /><path d="M-200 -140 q60 -46 130 -10 M80 130 q64 30 130 -16 M-100 190 q34 22 84 10 M130 -180 l32 48" stroke={L} strokeWidth={7} fill="none" opacity={0.5} strokeLinecap="round" /></g>
      <Rafa id="p7r2" a={a} k={2} x={430 + dx} y={1330 + (esf ? 7 * s_(a * 22) : 0)} s={2.75} rot={7} expr={k >= 1 ? "sorri" : "firme"} vira={0.7} maoD={[110, -238]} maoE={[78, -178]} />
      <Ov id="p7o2" a={a} k={1} x={150 + dx} y={1220} s={2} rot={12} expr={k >= 1 ? "ri" : "firme"} vira={0.7} passo={esf ? s_(a * 16) : 0} maoD={[114, -150]} maoE={[66, -96]} />
    </g>
    {k > 0.05 && <Poeira a={a} de={M.emp - 0.2} x={1090 + dx} y={940} />}
    {k > 0.7 && <Brilhos a={a} pts={[[900, 260, 34], [1010, 560, 26], [830, 720, 22]]} />}
  </V>;
};

// ---------------------------------------------------------------- P3 — Naamã joga o turbante fora e ri
const Turbantao: React.FC = () => <g><path d="M-92 14 C-150 -40 -96 -130 0 -132 C96 -130 150 -40 92 14 C40 -6 -40 -6 -92 14 Z" fill="#edbd4f" {...J27} strokeWidth={5} /><path d="M-112 -34 C-40 -80 50 -70 108 -18 M-96 -78 C-20 -104 50 -92 98 -68 M-60 -112 C0 -90 30 -60 40 -12" stroke={L} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" /><path d="M20 -128 C10 -200 60 -230 90 -214 C60 -206 52 -168 56 -128 Z" fill="#b8432e" {...J27} /><circle cy={-30} r={24} fill="#d8392b" {...J27} /><circle cx={-7} cy={-37} r={6} fill="#fffaf0" /></g>;
const c3 = (a: number) => {
  const v = k01(a, VOA, VOA + 0.55), fora = a >= VOA, ri = fora ? abs(s_(a * 13)) : 0, x0 = 1060, y0 = 1300 - 2.7 * 338;
  const tx = lerp(x0, 1640, v), ty = lerp(y0, 900, v) - 1500 * v * (1 - v);
  return <V>
    <Jordao29 id="p7j" a={a} />{luz(1060, 470, 420, 400, 0.6)}
    <g filter="url(#t2)">
      <Ps {...NAAMA_RIO} id="p7n" a={a} k={3} x={x0} y={1300 - 16 * ri} s={2.7} expr={fora ? "sorri" : "firme"} vira={fora ? 0 : -0.3} incl={fora ? 5 * s_(a * 9) : -3} maoE={fora ? [-100, -268] : [-70, -340]} maoD={fora ? [104, -262] : [70, -340]} />
      <g transform={`translate(${tx} ${ty + (fora ? 0 : -16 * ri)}) rotate(${560 * v}) scale(2.25)`}><Turbantao /></g>
      <Ov id="p7o3" a={a} k={1} x={360} y={1190 - 22 * ri} s={2.3} expr={fora ? "ri" : "surpresa"} vira={0.6} olho={[20, -14]} maoE={[-80, -190]} maoD={[86, -200]} />
    </g>
    <Agua29 a={a} y={900} aneis={v >= 1 ? [1060, 1640] : [1060]} />
    {v >= 1 && <><Impacto a={a} de={VOA + 0.55} x={1640} y={880} r={200} n={12} />{Array.from({ length: 10 }, (_, i) => { const u = k01(a, VOA + 0.55, VOA + 1.05), g = -2.7 + i * 0.25; return <circle key={i} cx={1640 + Math.cos(g) * 280 * u} cy={890 + Math.sin(g) * 300 * u + 260 * u * u} r={17 * (1 - u)} fill="#bfdcea" stroke={L} strokeWidth={3} />; })}</>}
  </V>;
};

// ---------------------------------------------------------------- P4 — a mão gira a maçaneta, a porta abre e Jesus está ali
const quarto = <><rect x={-300} y={-300} width={2520} height={1600} fill="#f6dfae" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-240 + i * 160} -300 L${-240 + i * 160} 960`} stroke="#efd294" strokeWidth={26} />)}<rect x={-300} y={1040} width={2520} height={400} fill="#d9a566" /><path d="M-300 1040 L2220 1040" stroke={L} strokeWidth={6} /></>;
const c4 = (a: number) => {
  const gira = suave(a, M.abre - 0.42, M.abre - 0.1), ab = suave(a, M.abre - 0.08, M.abre + 0.42), wd = 1 - 0.82 * ab;
  const folha = 1250 - 1.2 * (-200 + 400 * wd), mx = 1250 - 1.2 * (-200 + 346 * wd), br = suave(a, M.abre + 0.12, M.abre + 0.6);
  return <V>
    {quarto}{luz(1210, 560, 300 + 700 * ab, 420 + 420 * ab, 0.35 + 0.55 * ab)}
    <g filter="url(#t2)">
      <g transform="translate(1250 1040) scale(-1.2 1.2)"><PortaVelha dentro macaneta abre={ab} a={a} /></g>
      {ab < 0.05 && <g transform={`translate(${mx} 632)`}><circle r={46 + 6 * s_(a * 9)} fill="none" stroke="#fffaf0" strokeWidth={8} strokeDasharray="20 20" opacity={0.9} /></g>}
      {ab > 0 && <><clipPath id="p7vao"><rect x={600} y={-300} width={Math.max(0, folha - 600)} height={1700} /></clipPath><g clipPath="url(#p7vao)"><Ps {...JESUS2} id="p7j4" a={a} k={0} x={1225} y={1060} s={2.15} expr="sorri" vira={-0.4} maoE={[lerp(-60, -132, br), lerp(-130, -212, br)]} maoD={[lerp(60, 128, br), lerp(-130, -212, br)]} /></g></>}
      <Bia id="p7b4" a={a} k={3} x={720} y={1240} s={2.5} expr={ab > 0.5 ? "chora" : "firme"} lagrima={ab > 0.5 ? 0.5 : 0} vira={0.6} olho={[14, -4]} incl={gira * 3} maoD={[lerp(132, 16, br), lerp(-243 + 7 * s_(gira * Math.PI * 2), -190, br)]} maoE={[-52, -130]} />
      {ab < 0.05 && <path d={`M${mx - 58} 588 q30 -40 82 -26 m-4 -18 l8 20 l-22 6`} fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" opacity={gira} />}
      <Ov id="p7o4" a={a} k={1} x={360} y={1190} s={2.1} expr={ab > 0.3 ? "surpresa" : "reza"} vira={0.6} olho={[22, -8]} maoE={ab > 0.3 ? [-80, -190] : [-10, -122]} maoD={ab > 0.3 ? [82, -194] : [12, -122]} />
    </g>
    {ab > 0.3 && <Brilhos a={a} pts={[[1090, 170, 40], [1580, 330, 34], [960, 330, 28], [1620, 760, 30]]} />}
  </V>;
};

// ---------------------------------------------------------------- P5 — o impossível é com ele: o abraço
const c5 = (a: number) => {
  const ab = salta(a, C.p5, 0.45, 1.2), ap = 1 + 0.018 * s_(a * 4), pu = abs(s_(a * 7.5));
  return <V>
    <FundoRaios a={a} cx={1040} cy={480} />{luz(1040, 500, 820, 640, 0.92)}
    <g filter="url(#t2)">
      <g transform="translate(1040 1140) scale(-1.45 1.45)"><PortaVelha dentro macaneta abre={1} a={a} /></g>
      <Ps {...JESUS2} id="p7j5" a={a} k={0} x={lerp(1360, 1235, ab)} y={1290} s={3} ss={[ap, 1]} rot={-3 * ab} expr="olhos-fechados" vira={-0.55} incl={-5 * ab} maoE={[-80, -170]} maoD={[60, -150]} />
      <Bia id="p7b5" a={a} k={3} x={lerp(720, 875, ab)} y={1345} s={2.6} ss={[ap, 1]} rot={3 * ab} expr="olhos-fechados" lagrima={0.4} vira={0.55} incl={6 * ab} maoD={[lerp(70, 128, ab), lerp(-130, -168, ab)]} maoE={[-54, -142]} />
      <Braco7 de={[lerp(1270, 1170, ab), 735]} ate={[lerp(1010, 745, ab), 862]} l={-1} larg={2.5} />
      <Ov id="p7o5" a={a} k={1} x={350} y={1190} s={2.45} expr="ri" pulo={62 * pu} passo={s_(a * 15) * 0.5} vira={0.45} olho={[14, -8]} maoE={[-88, -198 - 8 * pu]} maoD={[90, -204 - 8 * pu]} />
    </g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const t = C.p5 + 0.2 + i * 0.16, u = k01(a, t, t + 1.8); return <Coracao7 key={i} x={[640, 1560, 560, 1700, 1040, 1440][i] + 20 * s_(a * 3 + i)} y={[560, 620, 330, 370, 250, 180][i] - 160 * u} s={salta(a, t, 0.25) * (1.8 - 0.25 * (i % 3))} />; })}
    <Brilhos a={a} pts={[[420, 210, 40], [1590, 190, 44], [1760, 760, 30], [180, 520, 28], [1330, 110, 30]]} />
  </V>;
};

// ---------------------------------------------------------------- P6 — a ovelha empurra o celular gigante pra câmera
const c6 = (a: number) => {
  const u = suave(a, C.p6, C.p7 - 0.15), s = lerp(1.25, 1.75, u), cx = lerp(1230, 1070, u), esq = cx - 156 * s, passo = u < 1 ? s_(a * 15) : 0;
  return <V>
    <Campo27 id="p7c" />{luz(cx, 520, 560, 560, 0.7)}
    <g filter="url(#t2)">
      <ellipse cx={cx} cy={555 + 290 * s} rx={220 * s} ry={24} fill={L} opacity={0.16} />
      <g transform={`translate(${cx} ${555 + 5 * abs(passo)})`}><Celular29 estado="digitando" k={k01(a, C.p6 + 0.1, C.p7 - 0.2)} s={s} rot={lerp(7, 2, u) + 1.5 * passo} a={a} />
        <g transform={`rotate(${lerp(7, 2, u) + 1.5 * passo}) scale(${s})`}><path d="M-118 -150 L56 -150 Q70 -150 70 -136 L70 -92 Q70 -78 56 -78 L-104 -78 L-124 -62 L-118 -88 Z" fill="#fffaf0" {...J27} strokeWidth={3} /><path d="M-96 -126 L40 -126 M-96 -104 L4 -104" stroke="#b9a98c" strokeWidth={10} strokeLinecap="round" /><rect x={-52} y={20} width={170} height={96} rx={20} fill="#e6f2d8" stroke={L} strokeWidth={3} strokeDasharray="12 9" />{[0, 1, 2].map((i) => <circle key={i} cx={-2 + i * 35} cy={68 - 10 * Math.max(0, s_(a * 8 - i * 0.9))} r={11} fill="#5f9a7c" />)}</g></g>
      <Ov id="p7o6" a={a} k={1} x={esq - 262} y={1220 + 8 * abs(passo)} s={2.5} rot={9} expr="firme" vira={0.6} olho={[20, -6]} passo={passo} maoD={[112, -168]} maoE={[64, -108]} />
    </g>
    {u < 1 && <Poeira a={a} de={C.p6 + 0.1} x={esq - 260} y={1060} />}
    {manda(a)}
  </V>;
};

// ---------------------------------------------------------------- P7/P8 — dois sofás, dois celulares: digita, apaga, olha de lado
const fone = (brilha: boolean) => <g transform="translate(0 -160)"><rect x={-30} y={-46} width={60} height={92} rx={12} fill="#2f2a3a" {...J27} /><rect x={-21} y={-35} width={42} height={68} rx={5} fill={brilha ? "#fff6c8" : "#cfe0ee"} /></g>;
const balao = (x: number, k: number, ap: number, cauda: number) => <g transform={`translate(${x} 178)`}><path d={`M-190 -85 Q-190 -115 -150 -115 L150 -115 Q190 -115 190 -85 L190 40 Q190 72 150 72 L${cauda + 34} 72 L${cauda * 1.5} 126 L${cauda - 26} 72 L-150 72 Q-190 72 -190 40 Z`} fill="#fffaf0" {...J27} strokeWidth={7} />
  {ap > 0 ? <g transform={`scale(${ap})`}><path d="M0 34 C-70 -14 -62 -74 -28 -74 C-8 -74 0 -58 0 -50 C0 -58 8 -74 28 -74 C62 -74 70 -14 0 34 Z" fill="#e2453a" {...J27} strokeWidth={6} /></g>
    : <>{[0, 1].map((i) => { const q = Math.max(0, Math.min(1, k * 2 - i)); return q > 0.04 ? <path key={i} d={`M-140 ${-62 + i * 54} l${280 * q * (i ? 0.7 : 1)} 0`} stroke="#5f9a7c" strokeWidth={24} strokeLinecap="round" /> : null; })}<path d={`M${-132 + 280 * (k > 0.5 ? (k * 2 - 1) * 0.7 : k * 2)} ${k > 0.5 ? -30 : -84} l0 44`} stroke={L} strokeWidth={7} strokeLinecap="round" /></>}</g>;
const dois = (a: number) => {
  const toc = a >= AP, ap = salta(a, AP, 0.25), t = ((a - C.p7) / 1.05) % 1, k = t < 0.55 ? t / 0.55 : Math.max(0, 1 - (t - 0.55) / 0.3), lado = k < 0.3, tre = toc ? 9 * s_(a * 70) * pulso(a, [AP], 4) : 0;
  const expr = toc ? "espanto" : "calmo", mE: [number, number] = [-40, -152 + (toc || lado ? 0 : 4 * s_(a * 24))], mD: [number, number] = [40, -152 + (toc || lado ? 0 : 4 * s_(a * 24 + 2))];
  const sofa = (x: number, cor: string, cor2: string, quem: React.ReactNode) => <g transform={`translate(${x} 1130) scale(1.6)`}><Sofa29 parte="tras" cor={cor} cor2={cor2} />{quem}<Sofa29 parte="frente" cor={cor} cor2={cor2} pernas="#4f6f95" /></g>;
  return <V>
    <clipPath id="p7esq"><rect x={-300} y={-300} width={1260} height={1700} /></clipPath><clipPath id="p7dir"><rect x={960} y={-300} width={1300} height={1700} /></clipPath>
    <rect x={-300} y={-300} width={1260} height={1600} fill="#fbe6b8" /><rect x={960} y={-300} width={1300} height={1600} fill="#d5e8d4" /><rect x={-300} y={950} width={2520} height={450} fill="#d9a566" /><path d="M-300 950 L2220 950" stroke={L} strokeWidth={6} />
    {toc && <>{luz(470, 640, 300, 280, 0.9 * pulso(a, [AP], 1.2))}{luz(1450, 640, 300, 280, 0.9 * pulso(a, [AP], 1.2))}</>}
    <g filter="url(#t2)">
      <g clipPath="url(#p7esq)">{sofa(470, "#5f9aa8", "#4b8391", <Rafa id="p7r7" a={a} k={2} x={tre / 1.6} y={-24} s={1.4} expr={expr} vira={lado && !toc ? 0.8 : 0} olho={lado && !toc ? [22, 0] : [0, 10]} maoE={mE} maoD={mD} frente={fone(toc)} />)}</g>
      <g clipPath="url(#p7dir)">{sofa(1450, "#c98a6a", "#ad6f52", <Tio id="p7t7" a={a} k={4} x={-tre / 1.6} y={-24} s={1.4} expr={expr} vira={lado && !toc ? -0.8 : 0} olho={lado && !toc ? [-22, 0] : [0, 10]} maoE={mE} maoD={mD} frente={fone(toc)} />)}</g>
      <path d="M960 -300 L960 1300" stroke={L} strokeWidth={16} /><path d="M960 -300 L960 1300" stroke="#fffaf0" strokeWidth={7} />
      {balao(540, k, ap, -20)}{balao(1180, k, ap, 90)}
      <Ov id="p7o7" a={a} k={1} x={960} y={1125} s={1.75} expr={toc ? "ri" : "surpresa"} vira={toc ? 0 : 0.75 * s_(a * 4.5)} olho={toc ? [0, 0] : [22 * s_(a * 4.5), -6]} pulo={toc ? 34 * abs(s_(a * 10)) : 0} maoE={toc ? [-86, -188] : [-60, -90]} maoD={toc ? [88, -192] : [60, -90]} />
    </g>
    {toc && <><Impacto a={a} de={AP} x={470} y={850} r={170} n={10} /><Impacto a={a} de={AP} x={1450} y={850} r={170} n={10} /></>}
    {manda(a)}
  </V>;
};

// ---------------------------------------------------------------- P9 — a ovelha se joga no sofá e olha pra cima (emenda no quadro 0)
const c9 = (a: number) => {
  const q = k01(a, C.p9, C.p9 + 0.22), bt = C.p9 + 0.22, p = pulso(a, [bt], 9);
  return <V>
    <Sala7 a={a} /><g><path d="M700 -100 L1340 -100 L1720 1200 L320 1200 Z" fill="#fff6c8" opacity={0.72} filter="url(#bri2)" /></g>
    <g filter="url(#t2)">
      <g transform={`translate(1040 ${1150 + 14 * p}) scale(2.2)`}><Sofa29 parte="tras" /><Sofa29 parte="frente" /></g>
      <Ov id="p7o9" a={a} k={5} x={lerp(420, 1040, q)} y={lerp(1150, 915, q) - 460 * 4 * q * (1 - q) * 0.6 + 26 * p} s={2.75} ss={[1 + 0.1 * p, 1 - 0.14 * p]} rot={-14 * (1 - q)} sentada={q >= 1} expr={q >= 1 ? "firme" : "ri"} olho={[0, -22]} vira={0.15} maoE={q >= 1 ? [36, -88] : [-84, -190]} maoD={q >= 1 ? [-36, -72] : [86, -196]} />
    </g>
    {a >= bt && <Poeira a={a} de={bt} x={1040} y={930} />}
  </V>;
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.05, 960, 540, 1040, 540), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1040, 520), cena: c3 },
  { de: C.p4, cam: (a) => camEntre(a, M.abre - 0.12, M.abre + 0.45, [1.32, 930, 640], [1.0, 960, 540]), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.08, 960, 540, 1020, 520), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.04), cena: dois },
  { de: C.p8, cam: push(1.05, 1.1, 960, 520, 960, 520), cena: dois },
  { de: C.p9, cena: c9 },
];
export const APOIO_7: Ap[] = [
  { t: M.desc - 0.05, txt: "A DESCULPA, *VOCÊ PEDE*", ate: C.p2 - 0.05 }, { t: M.pedra - 0.05, txt: "A PEDRA, *VOCÊ EMPURRA*", ate: C.p3 - 0.05 }, { t: M.org - 0.05, txt: "O ORGULHO, *VOCÊ LARGA*", ate: C.p4 - 0.05 },
  { t: M.porta - 0.05, txt: "A PORTA, *VOCÊ ABRE*", ate: C.p5 - 0.05 }, { t: M.imp - 0.05, txt: "O IMPOSSÍVEL É *COM ELE*", ate: C.p6 - 0.05 }, { t: M.e - 0.05, txt: "QUEM *RESPONDE* PRIMEIRO?", ate: C.p9 - 0.05 },
];
export const SFX_7: Sfx[] = [
  { t: ENVIA, sfx: "pop", forca: 0.45 }, { t: ENVIA + 0.3, sfx: "ding", forca: 0.45 }, { t: M.emp - 0.3, sfx: "poeira", forca: 0.45 }, { t: M.emp + 0.35, sfx: "luz", forca: 0.4 },
  { t: VOA, sfx: "whoosh", forca: 0.45 }, { t: VOA + 0.55, sfx: "gota", forca: 0.5 }, { t: VOA + 0.62, sfx: "risadinha", forca: 0.35 }, { t: M.abre - 0.4, sfx: "tilintar", forca: 0.35 }, { t: M.abre - 0.06, sfx: "porta", forca: 0.5 }, { t: M.abre + 0.25, sfx: "coral_brilho", forca: 0.6 },
  { t: C.p5 + 0.1, sfx: "abraco", forca: 0.45 }, { t: M.ele, sfx: "sinos_alegria", forca: 0.4 }, { t: C.p6, sfx: "whoosh", forca: 0.4 }, { t: AP, sfx: "ding", forca: 0.55 }, { t: AP + 0.12, sfx: "ding", forca: 0.45 }, { t: C.p9, sfx: "whoosh", forca: 0.35 }, { t: C.p9 + 0.22, sfx: "boing", forca: 0.45 },
];
