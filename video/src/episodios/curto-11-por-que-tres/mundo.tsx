// As 17 cenas do teatro de papel, em fila na profundidade. A câmera atravessa todas sem corte e PARA só no segundo dia.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Ov } from "../14-trombetas-nao-sao-o-fim/comum";
import { cenaCta } from "./cta11";
import { c01, J, k01, L, lerp, pulo, s_, salta, suave, T, w } from "./comum";
import { Cena, Parede, arco, bola, silhueta } from "./motor";
import { ABRAAO2, anda, Banquinho, Bandeiras, C, Chao, CidadeP, Coluna, ESTER2, ISAQUE, JESUS2, JONAS, JOSEPAI, MARIA2, MENINO, MESTRE, NuvemP, P, PredioP, pulaEm, RamoP, REI2, SolP } from "./pecas";

export const K = {
  perdeu: w("H1", "perdeu"), duas: w("H1", "duas"), h2: T.H2, foram: w("H2", "foram"), tres: w("H2", "três"), diasH: w("H2", "dias"), h3: T.H3, voce: w("H3", "você"), num: w("H3", "num"),
  doze: w("A1", "doze"), pasc: w("A1", "Páscoa"), jeru: w("A1", "Jerusalém"), volta: w("A1", "volta"), cade: w("A1", "cadê"), a2: T.A2, achou: w("A2", "achou"), templo: w("A2", "templo"),
  b1: T.B1, cidade: w("B1", "mesma"), festa: w("B1", "mesma", 2), perde: w("B1", "perde"), novo: w("B1", "novo"), dessa: w("B1", "Dessa"), cruz: w("B1", "cruz"), b2: T.B2, terc: w("B2", "terceiro"), tum: w("B2", "túmulo"), vazio: w("B2", "vazio"),
  c0: T.C0, olha: w("C0", "Olha"), c1: T.C1, c13: w("C1", "três"), perder: w("C1", "perder"), c1t: w("C1", "terceiro"), devolveu: w("C1", "devolveu"),
  j1: T.J1, j3: w("J1", "três"), jd: w("J1", "dentro"), peixe: w("J1", "peixe"), saiu: w("J1", "saiu"), vivo: w("J1", "vivo"),
  s1: T.S1, morrer: w("S1", "morrer"), rei: w("S1", "rei"), s3: w("S1", "Três"), sd: w("S1", "dias"), est: w("S1", "estendeu"), cetro: w("S1", "cetro"),
  d1: T.D1, dtres: w("D1", "três"), biblia: w("D1", "Bíblia"), expl: w("D1", "explica"), des: w("D1", "desenho"), dt: w("D1", "terceiro"), vira: w("D1", "vira"),
  e1: T.E1, nin: w("E1", "ninguém"), conta: w("E1", "conta"), seg: w("E1", "segundo"), prim: w("E2", "primeiro"), doi: w("E2", "dói"), ter: w("E2", "terceiro"), resp: w("E2", "responde"), seg2: w("E2", "segundo"), nada: w("E2", "nada"),
  e3: T.E3, voce2: w("E3", "você"), hoje: w("E3", "hoje"), e4: T.E4, fim: w("E4", "fim"), meio: w("E4", "meio"), p1: w("P1", "eu"), cta: T.C2,
};
const lado = (l: number) => l;
/** papel picado caindo a partir de t */
const Confete: React.FC<{ a: number; t: number }> = ({ a, t }) => <g>{Array.from({ length: 34 }, (_, i) => { const u = a - t - (i % 7) * 0.09, x = -120 + ((i * 397) % 1320), y = -60 + 620 * u + 40 * s_(i); return u > 0 && y < 1500 ? <rect key={i} x={-17} y={-10} width={34} height={20} fill={["#ffc928", "#ff6250", "#2f62d9", "#fff", "#5dbb5a"][i % 5]} stroke={L} strokeWidth={3} transform={`translate(${x + 40 * s_(a * 3 + i)} ${y}) rotate(${a * 260 + i * 50}) scale(1 ${Math.cos(a * 7 + i)})`} /> : null; })}</g>;
/** o sol cruza o céu n vezes: dias passando */
const SolPassa: React.FC<{ a: number; t: number; dur: number; n: number; y: number }> = ({ a, t, dur, n, y }) => { const u = (a - t) / dur, k = Math.floor(u), f = u - k; return u < 0 || k >= n ? null : <SolP x={lerp(-160, 1240, f)} y={y - 260 * 4 * f * (1 - f)} r={96} a={a * 3} />; };

// ---------------------------------------------------------------- 0. gancho: os dois Jesus são RECORTADOS do papel e sobra o buraco
const BX = 10, AX = 1078, PE = 1636;
const arranca = (a: number, t: number, l: number) => { const u = c01((a - t) / 0.62), e = u * u; return { x: l * 420 * e, y: -1700 * e, rot: l * 70 * e, k: 1 + 1.1 * e, on: u < 1 }; };
const Gancho: Cena = {
  nome: "gancho", cor: C.amarelo, ini: 0, fim: 6.15, anda: 215, fio: [[60, 1480], [330, 1500], [BX, 1500]],
  camadas: [
    { dz: 620, liso: true, el: (a) => <Parede id="g" cor={C.amarelo} furo={`${silhueta(BX, PE, 2.12)} ${silhueta(AX, PE, 2.74)}`}>
      {Array.from({ length: 18 }, (_, i) => <path key={i} d="M0 0 L-150 -3000 L150 -3000 Z" fill="#ffd451" transform={`translate(540 900) rotate(${i * 20 + a * 4})`} />)}
      <path d="M-2600 1290 H3700 V4400 H-2600 Z" fill="#ff9a3d" /></Parede> },
    { dz: 60, el: (a) => { const m = arranca(a, K.perdeu, -1); return m.on && <g transform={`translate(${190 + m.x} ${1400 + m.y}) rotate(${m.rot}) scale(${m.k})`}><P id="gm" a={a} {...MENINO} x={0} y={0} s={1.38} expr={a < K.perdeu ? "sorri" : "espanto"} maoE={[-90, -190]} maoD={[104, -186]} /></g>; } },
    { dz: 50, el: (a) => { const m = arranca(a, K.duas, 1); return m.on && <g transform={`translate(${893 + m.x} ${1400 + m.y}) rotate(${m.rot}) scale(${m.k})`}><P id="gj" a={a} {...JESUS2} aureola={false} x={0} y={0} s={1.78} expr={a < K.duas ? "sorri" : "espanto"} maoE={[-104, -186]} maoD={[92, -190]} /></g>; } },
    { dz: 40, lado: lado(1), el: (a) => { const t = a < K.perdeu ? 0 : a < K.duas ? -1 : a < K.h2 ? 1 : 0, sus = Math.max(Math.exp(-5 * Math.max(0, a - K.perdeu)) * +(a > K.perdeu), Math.exp(-5 * Math.max(0, a - K.duas)) * +(a > K.duas)); const abr = a < K.h2; return <P id="gM" a={a} {...MARIA2} x={540} y={1410} s={2.12} rot={t * 5 * (0.4 + 0.6 * sus)} vira={t * 0.9} expr={a < 0.3 ? "espanto" : a < K.h2 ? "clama" : "triste"} maoE={abr ? [-122, -220 - 40 * sus] : [-20, -190]} maoD={abr ? [122, -220 - 40 * sus] : [20, -190]} />; } },
    { dz: -90, lado: lado(-1), ate: K.foram - 0.12, el: (a) => <Ov id="go" a={a} x={lerp(352, 300, suave(a, K.foram - 0.2, K.foram + 0.2))} y={1455} s={0.92} expr={a < K.h2 ? "surpresa" : a < K.h3 ? "triste" : "feliz"} olho={[a < K.duas ? 8 : 20, -26]} maoE={[-60, -130]} maoD={[64, -120]} pulo={pulaEm(a, [K.perdeu, K.duas, K.h3, K.voce], 40)} /> },
    { dz: -190, el: (a) => a < K.foram - 0.1 ? null : <g>{[K.foram, K.tres, K.diasH].map((t, i) => { const e = salta(a, t - 0.05, 0.24, 2), sai = suave(a, 5.9, 6.2), sob = a > K.h3 ? (Math.floor((a - K.h3) / 0.42) % 3 === i ? 1.22 : 0.92) : 1; return <g key={i} transform={`translate(${540 + (i - 1) * 232} ${1180 + 900 * sai + 8 * s_(a * 4 + i)}) scale(${e * sob})`}><circle r={104} fill="#fff" /><circle r={90} fill={["#ffc928", "#19b3c2", "#ff6250"][i]} {...J} strokeWidth={7} /><text y={56} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={158} fill="#fff" stroke={L} strokeWidth={10} paintOrder="stroke">{i + 1}</text></g>; })}</g> },
    { dz: -200, de: K.foram - 0.12, el: (a) => { const ps: [number, number][] = [[K.foram - 0.12, 0], [K.tres - 0.1, 1], [K.diasH - 0.1, 2], [K.h3 + 0.02, 0], [K.voce, 1], [K.num, 2], [K.num + 0.44, 1]]; let j = 0; ps.forEach((p, k) => { if (a >= p[0]) j = k; }); const u = c01((a - ps[j][0]) / 0.26), de = j ? ps[j - 1][1] : -0.55, x = lerp(de, ps[j][1], u), sai = suave(a, 5.98, 6.25); return <Ov id="go2" a={a} x={540 + (x - 1) * 232} y={1088 - 34 * 4 * u * (1 - u) + 1000 * sai} s={0.6} expr={a > K.voce ? "ri" : a > K.h3 ? "fala" : "feliz"} boca={0.5 + 0.5 * s_(a * 15)} olho={[0, 6]} maoE={[-84, -170 + 18 * s_(a * 9)]} maoD={[84, -170 - 18 * s_(a * 9)]} />; } },
  ],
};
// ---------------------------------------------------------------- 1. a festa em Jerusalém, ele com 12 anos
const cidadeParede = (id: string, cor: string, chao: string, furo: string, porta?: boolean) => (a: number) => <Parede id={id} cor={cor} furo={furo}><SolP x={-150} y={260} r={130} a={a} /><NuvemP x={240 + a * 6} y={150} s={1.5} /><NuvemP x={1120 - a * 6} y={60} s={1.8} /><CidadeP />{porta && <path d={arco(540, 1180, 470, 680)} fill="#a5642f" {...J} strokeWidth={8} />}<path d="M-2600 1180 H3700 V4400 H-2600 Z" fill={chao} /></Parede>;
const Festa: Cena = {
  nome: "festa", cor: C.turq, ini: 6.95, fim: 10.95, ox: BX - 540, fio: [[300, 1420], [470, 1330], [540, 1180]],
  camadas: [
    { dz: 640, liso: true, el: cidadeParede("f1", C.turq, "#ffdf9a", arco(540, 1180, 470, 680)) },
    { dz: 420, de: 5.85, el: (a) => <Bandeiras a={a} y={420} x0={-420} x1={1500} /> },
    { dz: 300, de: 5.85, el: (a) => <g>{[[-150, MESTRE], [1240, { ...ESTER2, cabeca: "veu" as const, cabecaCor: "#ffc928" }]].map(([x, p], i) => { const m = anda(a, i * 2, 7); return <P key={i} id={`fz${i}`} a={a} {...(p as object)} x={x as number} y={1270 + m.dy} rot={m.rot} s={1.5} expr="sorri" />; })}</g> },
    { dz: 30, de: 5.85, lado: -1, el: (a) => <P id="fM" a={a} {...MARIA2} x={210} y={1400} s={1.85} expr="sorri" vira={0.5} maoD={[96, -200]} rot={2 * s_(a * 5)} /> },
    { dz: 40, de: 5.85, lado: 1, el: (a) => <P id="fJ" a={a} {...JOSEPAI} x={900} y={1400} s={1.95} expr="sorri" vira={-0.4} maoE={[-98, -196]} rot={2 * s_(a * 5 + 1)} /> },
    { dz: -20, de: 5.85, lado: 1, el: (a) => <P id="fm" a={a} {...MENINO} x={545} y={1425 - pulaEm(a, [K.doze, K.pasc], 60)} s={1.5} expr="sorri" maoE={[-100, -180]} maoD={a > K.pasc - 0.1 ? [96, -300] : [100, -180]} /> },
    { dz: -70, de: 5.85, lado: -1, el: (a) => <Ov id="fo" a={a} x={360} y={1450} s={0.9} expr="ri" olho={[20, -14]} maoE={[-86, -190 + 16 * s_(a * 12)]} maoD={[86, -190 - 16 * s_(a * 12)]} pulo={18 * Math.abs(s_(a * 7))} /> },
    { dz: 120, de: K.pasc - 0.1, el: (a) => <Confete a={a} t={K.pasc - 0.1} /> },
  ],
};
// ---------------------------------------------------------------- 2. a estrada: na volta, o lugar dele está vazio
const Estrada: Cena = {
  nome: "estrada", cor: C.verde, ini: 11.4, fim: 13.45, ox: BX - 540, anda: 190, fio: [[340, 1400], [600, 1290], [540, 1090]],
  camadas: [
    { dz: 700, liso: true, el: (a) => <Parede id="es" cor={C.ceu} furo={arco(540, 1080, 400, 620)}><SolP x={1180} y={210} r={130} a={a} /><NuvemP x={60 + a * 8} y={220} s={1.7} />
      <path d="M150 1090 L150 560 L70 560 L540 270 L1010 560 L930 560 L930 1090 Z" fill="#fff3d6" {...J} strokeWidth={7} /><path d="M70 560 L540 270 L1010 560 Z" fill="#ffc928" {...J} strokeWidth={7} />{[215, 290, 790, 865].map((x) => <rect key={x} x={x - 24} y={580} width={48} height={500} fill="#fff" {...J} />)}<path d="M-2600 1080 H3700 V4400 H-2600 Z" fill="#8fd16a" /></Parede> },
    { dz: 380, el: () => <Chao y={1200} cor="#5dbb5a" seed={2} risco="#3f9d58" /> },
    { dz: 90, el: () => <g><Chao y={1330} cor="#ffdf9a" seed={5} risco="#e8b75c" /></g> },
    { dz: 40, lado: 1, el: (a) => { const m = a < K.cade ? anda(a, 0) : { rot: 0, dy: 0 }; return <P id="eJ" a={a} {...JOSEPAI} x={890} y={1380 + m.dy} s={1.85} rot={m.rot} expr={a < K.cade ? "sorri" : "espanto"} vira={a < K.cade ? 0.2 : -0.7} cajado maoD={[84, -150]} maoE={a < K.cade ? [-66, -128] : [-90, -250]} />; } },
    { dz: 0, lado: -1, el: (a) => { const m = a < K.cade - 0.1 ? anda(a, 1.5) : { rot: 4 * s_((a - K.cade) * 9), dy: 0 }; return <P id="eM" a={a} {...MARIA2} x={225} y={1400 + m.dy} s={2} rot={m.rot} expr={a < K.cade - 0.1 ? "sorri" : "clama"} vira={a < K.cade - 0.1 ? 0.2 : 0.8} maoE={a < K.cade ? [-66, -130] : [-116, -230]} maoD={a < K.cade ? [92, -180] : [116, -250]} />; } },
    { dz: 20, de: K.cade - 0.15, lado: 1, el: (a) => { const e = salta(a, K.cade - 0.12, 0.24); return <g transform={`translate(560 1400) scale(${e}) translate(-560 -1400)`}><path d={silhueta(560, 1390, 1.36)} fill="#ffffff" fillOpacity={0.85} stroke="#ff6250" strokeWidth={14} strokeDasharray="34 22" strokeDashoffset={-a * 90} strokeLinecap="round" /><text x={560} y={1200} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={250} fill="#ff6250">?</text></g>; } },
    { dz: -60, lado: -1, el: (a) => <Ov id="eo" a={a} x={395} y={1455} s={0.95} expr={a < K.cade ? "feliz" : "surpresa"} olho={[a < K.cade ? 6 : 26 * s_(a * 7), -20]} maoD={a < K.cade ? [66, -80] : [52, -176]} passo={a < K.cade ? s_(a * 14) : 0} pulo={pulo(a, K.cade, 60)} /> },
  ],
};
// ---------------------------------------------------------------- 3. três dias depois: no templo
const Templo: Cena = {
  nome: "templo", cor: C.roxo, ini: 14.0, fim: 16.35, ox: BX - 540, anda: 200, fio: [[240, 1420], [520, 1310], [540, 1090]],
  camadas: [
    { dz: 640, liso: true, el: () => <Parede id="tp" cor={C.roxo} furo={arco(540, 1100, 440, 760)} luz={0.3}><path d="M-2600 -400 H3700 V-150 H-2600 Z" fill="#ffc928" />{[-560, 0, 1080, 1640].map((x) => <path key={x} d={arco(x, 1100, 300, 640)} fill="#a67be6" {...J} strokeWidth={6} />)}<path d="M-2600 1100 H3700 V4400 H-2600 Z" fill="#ffe2a0" /></Parede> },
    { dz: 430, el: () => <g><Coluna x={60} y={1230} h={1050} /><Coluna x={1020} y={1230} h={1050} /></g> },
    { dz: 190, lado: 1, el: (a) => <P id="t1" a={a} {...MESTRE} x={905} y={1310} s={1.5} expr="espanto" vira={-0.6} maoE={[-70, -220 + 10 * s_(a * 6)]} /> },
    { dz: 180, lado: -1, el: (a) => <P id="t2" a={a} {...MESTRE} tunica="#3aa6b8" barbaCor="#6b4a2e" x={150} y={1310} s={1.5} expr="espanto" vira={0.6} maoD={[70, -230 + 10 * s_(a * 6 + 1)]} /> },
    { dz: 90, el: () => <Chao y={1345} cor="#ffd27a" seed={1} amp={6} /> },
    { dz: 30, lado: 1, el: (a) => <P id="tm" a={a} {...MENINO} x={600} y={1385 - pulo(a, K.achou, 50)} s={1.62} expr="sorri" vira={a > K.achou ? -0.6 : 0} maoE={a > K.achou ? [-108, -230] : [-70, -170]} maoD={a > K.achou ? [92, -200] : [90, -300]} dedoD={a < K.achou} /> },
    { dz: -40, lado: -1, el: (a) => <P id="tM" a={a} {...MARIA2} x={lerp(-330, 295, suave(a, 14.45, K.achou + 0.1))} y={1420 - 12 * Math.abs(s_(a * 9)) * +(a < K.achou)} s={1.92} expr={a < K.achou - 0.1 ? "espanto" : "sorri"} vira={0.8} maoD={[112, -226]} maoE={[-40, -200]} /> },
    { dz: -60, lado: 1, el: (a) => <Ov id="to" a={a} x={800} y={1450} s={0.95} expr={a < K.achou ? "feliz" : "ri"} olho={[-22, -20]} maoE={[-88, -180 + 14 * s_(a * 12)]} maoD={[70, -130]} pulo={pulaEm(a, [K.achou, K.achou + 0.42, K.templo], 50)} /> },
  ],
};
// ---------------------------------------------------------------- 4. mesma cidade, mesma festa: o adulto também é recortado
const Festa2: Cena = {
  nome: "festa2", cor: C.coral, ini: 16.95, fim: 21.95, ox: BX - 540, fio: [[300, 1420], [460, 1340], [540, 1230]],
  camadas: [
    { dz: 640, liso: true, el: cidadeParede("f2", C.coral, "#ffdf9a", silhueta(540, 1290, 2.3), true) },
    { dz: 420, el: (a) => <Bandeiras a={a} y={420} x0={-420} x1={1500} /> },
    { dz: 300, el: (a) => <g>{[[-130, MESTRE], [1230, { ...ESTER2, cabeca: "veu" as const, cabecaCor: "#ffc928" }]].map(([x, p], i) => { const m = anda(a, i * 2, 7); return <P key={i} id={`gz${i}`} a={a} {...(p as object)} x={x as number} y={1270 + m.dy} rot={m.rot} s={1.5} expr={a > K.perde ? "espanto" : "sorri"} />; })}</g> },
    { dz: 260, el: (a) => { const m = arranca(a, K.perde - 0.02, 1); return m.on && <g transform={`translate(${540 + m.x * 0.6} ${1325 + m.y}) rotate(${m.rot}) scale(${m.k})`}><P id="g2j" a={a} {...JESUS2} aureola={false} x={0} y={0} s={1.92} expr="sorri" maoE={a > K.festa ? [-104, -196] : [-66, -128]} maoD={a > K.cidade ? [108, -232] : [66, -128]} /></g>; } },
    { dz: 0, lado: -1, el: (a) => <P id="g2M" a={a} {...MARIA2} x={200} y={1410} s={1.85} expr={a < K.perde ? "sorri" : "clama"} vira={0.7} maoD={a < K.perde ? [96, -200] : [124, -240]} maoE={a < K.perde ? [-66, -130] : [-30, -206]} rot={a > K.perde ? 5 : 0} /> },
    { dz: -60, lado: 1, el: (a) => <Ov id="g2o" a={a} x={800} y={1440} s={1.12} expr={a < K.perde ? "feliz" : "surpresa"} olho={[-20, a > K.perde && a < K.perde + 0.7 ? -40 : -20]} maoE={a < K.festa ? [-92, -196] : [-70, -150]} maoD={[76, -150 + 12 * s_(a * 10)]} orelha={a > K.perde ? 0.8 : 0} pulo={pulaEm(a, [K.cidade, K.festa, K.perde], 44)} /> },
    { dz: 120, de: K.festa - 0.1, ate: K.perde + 0.2, el: (a) => <Confete a={a} t={K.festa - 0.1} /> },
  ],
};
// ---------------------------------------------------------------- 5. a cruz, de dia, vazia e longe
const Cruz: Cena = {
  nome: "cruz", cor: C.laranja, ini: 22.6, fim: 23.85, ox: BX - 540, anda: 150, fio: [[300, 1430], [520, 1370], [540, 1290]],
  camadas: [
    { dz: 700, liso: true, el: (a) => <Parede id="cz" cor="#ffb45c" furo={arco(540, 1290, 330, 380)}><SolP x={540} y={470} r={250} a={a} /><path d="M-2600 1500 L-900 1180 C-300 900 200 760 540 750 C880 760 1400 900 2000 1180 L3700 1500 V4400 H-2600 Z" fill="#7fae5b" stroke="#fff" strokeWidth={14} />
      <path d="M516 770 L516 330 L564 330 L564 770 Z M390 440 L690 440 L690 488 L390 488 Z" fill="#8d5a34" stroke="#fff" strokeWidth={26} strokeLinejoin="round" /><path d="M516 770 L516 488 L390 488 L390 440 L516 440 L516 330 L564 330 L564 440 L690 440 L690 488 L564 488 L564 770 Z" fill="#8d5a34" {...J} strokeWidth={6} /></Parede> },
    { dz: 120, el: () => <Chao y={1330} cor="#5f9a4a" seed={3} risco="#467a37" /> },
    { dz: 0, lado: -1, el: (a) => <P id="cM" a={a} {...MARIA2} x={235} y={1400} s={1.9} expr="chora" vira={0.6} lagrima={k01(a, 22.6, 23.4)} maoE={[-14, -196]} maoD={[14, -196]} rot={3} /> },
    { dz: -70, lado: 1, el: (a) => <Ov id="co" a={a} x={800} y={1430} s={1.15} expr="triste" olho={[-22, -30]} orelha={1} maoE={[-14, -100]} maoD={[14, -100]} rot={-3} /> },
  ],
};
// ---------------------------------------------------------------- 6. o túmulo vazio
const Tum: Cena = {
  nome: "tumulo", cor: "#ffe9a8", ini: 24.4, fim: 26.85, ox: BX - 540, anda: 210, fio: [[300, 1400], [470, 1330], [540, 1150]],
  camadas: [
    { dz: 640, liso: true, el: (a) => { const k = suave(a, K.tum - 0.1, K.tum + 0.55); return <g><path d={arco(540, 1160, 520, 760)} fill="#fff6b8" opacity={k} />{k > 0 && Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-46 -900 L46 -900 Z" fill="#ffd94d" opacity={0.75 * k} transform={`translate(540 860) rotate(${i * 25.7 + a * 16})`} />)}
      <Parede id="tu" cor={C.ceu} furo={arco(540, 1160, 520, 760)}><path d="M-900 1160 C-820 500 -300 60 300 20 C1000 -20 1700 300 1980 1160 Z" fill="#d7c3a0" stroke="#fff" strokeWidth={14} /><path d="M-300 700 q80 -90 180 -30 M1100 480 q110 10 150 110 M1300 860 q60 -50 140 -10 M60 260 q90 -60 190 -40" stroke="#a48c62" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M-2600 1160 H3700 V4400 H-2600 Z" fill="#8fd16a" /></Parede></g>; } },
    { dz: 560, el: (a) => { const k = suave(a, K.tum - 0.1, K.tum + 0.5); return <g transform={`translate(${540 + 640 * k} 830) rotate(${130 * k})`}><circle r={372} fill="#bda67c" {...J} strokeWidth={8} /><circle r={300} fill="none" stroke="#9a8259" strokeWidth={12} strokeDasharray="70 40" /><path d="M-120 -90 q60 -50 130 -10 M40 110 q60 30 120 -20" stroke="#8b7550" strokeWidth={14} fill="none" strokeLinecap="round" /></g>; } },
    { dz: 300, lado: 1, el: (a) => <RamoP x={1130} y={1330} s={1.3} esp a={a} /> }, { dz: 290, lado: -1, el: (a) => <RamoP x={-40} y={1330} s={1.3} a={a} /> },
    { dz: 100, el: () => <Chao y={1350} cor="#5dbb5a" seed={4} risco="#3f9d58" /> },
    { dz: -40, lado: -1, el: (a) => <Ov id="uo" a={a} x={330} y={1420} s={1.42} expr={a < K.tum ? "feliz" : a < K.vazio ? "surpresa" : "ri"} olho={[24, -26]} vira={0.6} maoE={a > K.vazio ? [-96, -200] : [-66, -110]} maoD={a > K.tum ? [104, -196] : [66, -90]} pulo={pulaEm(a, [K.tum + 0.1, K.vazio, K.vazio + 0.42], 80)} /> },
  ],
};
// ---------------------------------------------------------------- 7. "não foi só com ela": a ovelha corre no fio e chama
const Luz: Cena = {
  nome: "luz", cor: "#ffe9a8", ini: 27.15, fim: 28.7, ox: BX - 540, anda: 260, fio: [[120, 1420], [760, 1300], [540, 1120]],
  camadas: [
    { dz: 800, liso: true, el: (a) => <Parede id="lz" cor="#ffd94d" furo={bola(540, 900, 290)}>{Array.from({ length: 22 }, (_, i) => <path key={i} d="M0 0 L-170 -3200 L170 -3200 Z" fill="#fff0a8" transform={`translate(540 900) rotate(${i * 16.36 + a * 22})`} />)}</Parede> },
    ...[[560, -60, 700, C.coral, -16], [520, 1150, 560, C.turq, 14], [330, -120, 1180, C.azul, 12], [300, 1210, 1080, C.verde, -14]].map(([dz, x, y, cor, r], i) => ({ dz: dz as number, lado: (x as number) < 540 ? -1 : 1, el: (a: number) => <g transform={`translate(${x} ${y}) rotate(${(r as number) + 5 * s_(a * 3 + i)})`}><rect x={-170} y={-220} width={340} height={440} rx={14} fill="#fffaf0" {...J} strokeWidth={6} /><rect x={-140} y={-190} width={280} height={170} fill={cor as string} {...J} /><path d="M-130 30 h260 M-130 80 h260 M-130 130 h180" stroke="#cbb98e" strokeWidth={14} strokeLinecap="round" /></g> })),
    { dz: 60, lado: -1, el: (a) => <Ov id="lo" a={a} x={lerp(330, 500, suave(a, 27, 28.6))} y={1390} s={1.9} expr={a > K.olha - 0.1 ? "ri" : "feliz"} olho={[a > K.olha - 0.1 ? 0 : 20, -6]} maoE={[-90, -120]} maoD={a > K.olha - 0.15 ? [118, -230 + 24 * s_(a * 16)] : [80, -120]} passo={s_(a * 15)} pulo={26 * Math.abs(s_(a * 7.5))} rot={4 * s_(a * 7.5)} /> },
  ],
};
// ---------------------------------------------------------------- 8. Abraão: três montes
const Monte: React.FC<{ x: number; y: number; w: number; h: number; cor: string; n: string; on: number }> = ({ x, y, w: wd, h, cor, n, on }) => <g><path d={`M${x - wd / 2} ${y} Q${x - wd * 0.2} ${y - h * 0.5} ${x} ${y - h} Q${x + wd * 0.2} ${y - h * 0.5} ${x + wd / 2} ${y} V3600 H${x - wd / 2} Z`} fill={cor} {...J} strokeWidth={6} /><path d={`M${x - wd * 0.1} ${y - h * 0.76} L${x} ${y - h} L${x + wd * 0.1} ${y - h * 0.76} l${-wd * 0.05} 26 l${-wd * 0.05} -26 l${-wd * 0.05} 26 Z`} fill="#fff" {...J} />{on > 0 && <g transform={`translate(${x} ${y - h - 90}) scale(${on})`}><circle r={74} fill="#fff" /><circle r={62} fill="#ffc928" {...J} /><text y={38} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={106} fill={L}>{n}</text></g>}</g>;
const Abraao: Cena = {
  nome: "abraao", cor: C.ceu, ini: 29.3, fim: 34.2, ox: BX - 540, anda: 240, fio: [[260, 1420], [600, 1330], [540, 1090]],
  camadas: [
    { dz: 760, liso: true, el: (a) => <Parede id="ab" cor={C.ceu} furo={bola(540, 860, 235)} luz={0.35}><NuvemP x={-60 + a * 10} y={120} s={2} /><NuvemP x={1160 - a * 9} y={300} s={1.6} /><path d="M-2600 1500 L-500 1100 L540 420 L1580 1100 L3700 1500 V4400 H-2600 Z" fill="#ffcf73" stroke="#fff" strokeWidth={14} /></Parede> },
    { dz: 740, el: (a) => <SolPassa a={a} t={K.c13 - 0.15} dur={0.82} n={3} y={700} /> },
    { dz: 560, lado: -1, el: (a) => <Monte x={60} y={1260} w={980} h={470} cor="#6cc06a" n="1" on={0} /> },
    { dz: 480, lado: 1, el: (a) => <Monte x={1010} y={1290} w={960} h={420} cor="#45a7a0" n="2" on={0} /> },
    { dz: 130, el: () => <Chao y={1330} cor="#ffdf9a" seed={6} risco="#e8b75c" /> },
    { dz: 20, lado: -1, el: (a) => { const and = a < K.perder - 0.2, m = and ? anda(a, 0) : { rot: 0, dy: 0 }, ok = a > K.devolveu - 0.05; return <P id="aA" a={a} {...ABRAAO2} x={lerp(170, 285, suave(a, 29.3, 33.6))} y={1400 + m.dy} s={1.9} rot={m.rot} expr={ok ? "sorri" : a > K.c1t ? "espanto" : and ? "calmo" : "triste"} vira={0.6} cajado={!ok} maoD={ok ? [124, -196] : [76, -140]} maoE={ok ? [96, -170] : a > K.c1t ? [-84, -260] : [-66, -128]} lagrima={!and && !ok ? 0.6 : 0} />; } },
    { dz: 0, lado: 1, el: (a) => { const and = a < K.perder - 0.2, m = and ? anda(a, 1.4) : { rot: 0, dy: 0 }, ok = a > K.devolveu - 0.05; return <P id="aI" a={a} {...ISAQUE} x={lerp(700, 525, suave(a, K.c1t, K.devolveu))} y={1410 + m.dy - pulo(a, K.devolveu, 50)} s={1.42} rot={m.rot} expr={ok || and ? "sorri" : "calmo"} vira={and ? 0.3 : -0.6} maoE={ok ? [-116, -230] : [-70, -140]} maoD={ok ? [90, -240] : [70, -140]} />; } },
    { dz: 330, de: K.c1t - 0.1, lado: 1, el: (a) => <g transform={`translate(930 1215) scale(${salta(a, K.c1t - 0.1, 0.3)})`}><path d="M-190 0 C-230 -110 -170 -190 -90 -170 C-60 -250 60 -250 90 -170 C180 -190 230 -100 190 0 Z" fill="#3f9d58" {...J} strokeWidth={6} /><g transform={`translate(0 ${-150 + 6 * s_(a * 7)}) rotate(${5 * s_(a * 6)}) scale(1.35)`}>{[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M26 -34 C70 -70 108 -34 84 4 C74 20 56 12 60 -2" fill="none" stroke={L} strokeWidth={24} strokeLinecap="round" /><path d="M26 -34 C70 -70 108 -34 84 4 C74 20 56 12 60 -2" fill="none" stroke="#c98a4e" strokeWidth={14} strokeLinecap="round" /></g>)}<path d="M-46 -30 C-40 -76 40 -76 46 -30 C44 18 24 52 0 54 C-24 52 -44 18 -46 -30 Z" fill="#f1e3cd" {...J} /><circle cx={-18} cy={-12} r={7} fill={L} /><circle cx={18} cy={-12} r={7} fill={L} /><path d="M-9 26 q9 8 18 0" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g></g> },
    { dz: -50, lado: 1, el: (a) => <Ov id="ao" a={a} x={770} y={1450} s={0.95} expr={a > K.devolveu ? "ri" : a > K.perder ? "triste" : "feliz"} olho={[-22, -20]} maoE={a > K.devolveu ? [-92, -200] : [-60, -100]} maoD={a > K.devolveu ? [92, -200] : [60, -100]} passo={a < K.perder - 0.2 ? s_(a * 13) : 0} pulo={pulaEm(a, [K.c1t, K.devolveu, K.devolveu + 0.42], 54)} /> },
  ],
};
// ---------------------------------------------------------------- 9–11. Jonas: a câmera entra na boca do peixe, fica com ele lá dentro e sai na praia
const Onda: React.FC<{ y: number; cor: string; a: number; v: number; amp?: number }> = ({ y, cor, a, v, amp = 34 }) => { let d = "M-1800 3600"; for (let i = 0; i <= 90; i++) { const x = -1800 + i * 54; d += ` L${x} ${(y + amp * s_(x / 92 + a * v) + amp * 0.4 * s_(x / 41 - a * v * 1.4)).toFixed(1)}`; } return <path d={`${d} L3060 3600 Z`} fill={cor} stroke="#fff" strokeWidth={14} strokeLinejoin="round" />; };
const BOCA = "M230 900 C250 700 400 620 540 620 C680 620 830 700 850 900 C860 1080 720 1190 540 1190 C360 1190 220 1080 230 900 Z";
const DENTES = <g>{[330, 400, 470, 540, 610, 680, 750].map((x, i) => { const y = [745, 684, 646, 632, 646, 684, 745][i]; return <path key={x} d={`M${x - 34} ${y + [16, 10, 4, 0, -2, -8, -14][i]} L${x + 34} ${y + [-14, -8, -2, 0, 4, 10, 16][i]} L${x} ${y + 84} Z`} fill="#fff" {...J} strokeWidth={5} />; })}</g>;
const Peixe: Cena = {
  nome: "peixe", cor: "#2aa7d6", ini: 34.75, fim: 35.6, ox: BX - 540, anda: 170, fio: [[200, 1420], [430, 1300], [540, 1150]],
  camadas: [
    { dz: 640, liso: true, el: (a) => <g><Parede id="px" cor={C.ceu} furo={BOCA} corLuz="#d94a55" luz={0.55}><SolP x={-160} y={120} r={120} a={a} /><NuvemP x={1200} y={120} s={1.8} />
      <path d="M-420 1700 C-460 700 -80 180 540 170 C1160 180 1540 700 1500 1700 Z" fill="#2f62d9" stroke="#fff" strokeWidth={16} /><path d="M-90 1700 C-120 1160 160 1180 540 1230 C920 1180 1200 1160 1170 1700 Z" fill="#dff1ff" {...J} strokeWidth={6} />{[60, 1020].map((x) => <g key={x}><circle cx={x} cy={610} r={104} fill="#fff" {...J} strokeWidth={7} /><circle cx={x + (x < 540 ? 26 : -26)} cy={630} r={50} fill={L} /><circle cx={x + (x < 540 ? 8 : -44)} cy={606} r={18} fill="#fff" /></g>)}
      <path d="M430 260 q110 -60 220 0" stroke="#1f47ab" strokeWidth={16} fill="none" strokeLinecap="round" />{[90, 990].map((x) => <ellipse key={x} cx={x} cy={800} rx={74} ry={44} fill="#ff9fb0" opacity={0.75} />)}</Parede>{DENTES}{[-1, 1].map((l) => <path key={l} transform={`translate(${540 + l * 900} 1180) scale(${l} 1) rotate(${14 * s_(a * 6)})`} d="M0 0 C120 -190 330 -210 400 -90 C330 -60 250 60 40 120 Z" fill="#2453c4" {...J} strokeWidth={7} />)}<g transform="translate(540 170)">{[-1, 0, 1].map((l) => <path key={l} d={`M0 0 Q${l * 40} ${-190 - 20 * s_(a * 9 + l)} ${l * 150} ${-150 + 30 * s_(a * 9 + l)}`} fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" />)}</g></g> },
    { dz: 420, el: (a) => <Onda y={1240} cor="#1c93c7" a={a} v={3} /> },
    { dz: 120, el: (a) => <Onda y={1330} cor="#36b6e0" a={a} v={-3.6} /> },
    { dz: 60, lado: -1, el: (a) => <g transform={`rotate(${6 * s_(a * 4)} 240 1330)`}><Ov id="po" a={a} x={240} y={1330} s={1.25} expr="surpresa" olho={[24, -26]} vira={0.6} maoE={[-70, -140]} maoD={[92, -190]} /><path d="M70 1230 L410 1230 C400 1330 360 1390 320 1400 L160 1400 C120 1390 80 1330 70 1230 Z" fill="#ff9a3d" {...J} strokeWidth={6} /></g> },
    { dz: -160, el: (a) => <Onda y={1520} cor="#6fd3ef" a={a} v={4} amp={26} /> },
  ],
};
const Dentro: Cena = {
  nome: "dentro", cor: "#ff8f9b", ini: 36.05, fim: 37.12, ox: BX - 540, anda: 150, fio: [[200, 1420], [460, 1330], [540, 1130]],
  camadas: [
    { dz: 640, liso: true, el: () => <g><Parede id="dt" cor="#ff7f8e" furo={BOCA} luz={0.4}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 - 420 - i * 200} 1400 C${540 - 520 - i * 220} ${600 - i * 160} ${540 - 260 - i * 80} ${330 - i * 210} 540 ${320 - i * 220} C${540 + 260 + i * 80} ${330 - i * 210} ${540 + 520 + i * 220} ${600 - i * 160} ${540 + 420 + i * 200} 1400`} fill="none" stroke="#ffb3bb" strokeWidth={46} strokeLinecap="round" />)}<path d="M-2600 1260 H3700 V4400 H-2600 Z" fill="#e85e70" /></Parede>{DENTES}</g> },
    { dz: 110, el: () => <Chao y={1340} cor="#f2748a" seed={2} risco="#d9506a" /> },
    { dz: 0, lado: -1, el: (a) => <P id="dJ" a={a} {...JONAS} x={265} y={1410} s={1.95} expr="clama" vira={0.3} maoE={[-14, -200]} maoD={[14, -200]} rot={2 * s_(a * 5)} /> },
    { dz: -40, lado: 1, el: (a) => <Ov id="do" a={a} x={820} y={1420} s={1.4} expr="surpresa" olho={[-22, -26 * s_(a * 5)]} maoE={[-70, -150]} maoD={[70, -150]} /> },
  ],
};
const Praia: Cena = {
  nome: "praia", cor: C.amarelo, ini: 37.5, fim: 38.4, ox: BX - 540, anda: 190, fio: [[260, 1420], [560, 1330], [540, 1080]],
  camadas: [
    { dz: 700, liso: true, el: (a) => <Parede id="pr" cor={C.amarelo} furo={arco(540, 1100, 420, 640)}><SolP x={1180} y={180} r={150} a={a} /><path d="M-2600 1100 H3700 V4400 H-2600 Z" fill="#36b6e0" /><path d="M250 1110 L250 420 L330 420 L330 340 L430 340 L430 420 L490 420 L490 340 L590 340 L590 420 L650 420 L650 340 L750 340 L750 420 L830 420 L830 1110 Z" fill="#ffe9bd" {...J} strokeWidth={7} /></Parede> },
    { dz: 400, el: (a) => <Onda y={1220} cor="#6fd3ef" a={a} v={3} /> },
    { dz: 280, lado: 1, el: (a) => <RamoP x={1150} y={1340} s={1.5} esp a={a} /> }, { dz: 270, lado: -1, el: (a) => <RamoP x={-60} y={1340} s={1.5} a={a} /> },
    { dz: 120, el: () => <Chao y={1330} cor="#ffe2a0" seed={7} risco="#eebf62" /> },
    { dz: 10, lado: -1, el: (a) => { const u = c01((a - K.saiu + 0.05) / 0.55); const k = lerp(0.7, 1, u); return <g transform={`translate(${lerp(520, 295, u)} ${1400 - 340 * 4 * u * (1 - u) - pulo(a, K.vivo + 0.15, 70)}) scale(${k}) translate(0 -350) rotate(${-360 * u}) translate(0 350)`}><P id="rJ" a={a} {...JONAS} x={0} y={0} s={1.9} expr="sorri" maoE={[-112, -296]} maoD={[112, -296]} /></g>; } },
    { dz: -60, lado: 1, el: (a) => <Ov id="ro" a={a} x={800} y={1425} s={1.35} expr="ri" olho={[-24, -14]} maoE={[-96, -200]} maoD={[96, -200]} pulo={pulaEm(a, [K.saiu, K.vivo, K.vivo + 0.4], 80)} /> },
  ],
};
// ---------------------------------------------------------------- 12. Ester: o cetro vem na direção de quem assiste
const Ester: Cena = {
  nome: "ester", cor: "#d92f45", ini: 38.95, fim: 44.05, ox: BX - 540, anda: 230, fio: [[180, 1420], [430, 1330], [540, 1180]],
  camadas: [
    { dz: 740, liso: true, el: (a) => <Parede id="et" cor="#d92f45" furo={arco(540, 1160, 420, 760)} luz={0.4}>{[-500, 1580, -1000, 2080].map((x) => <path key={x} d={arco(x, 1160, 320, 700)} fill="#b51f35" {...J} strokeWidth={6} />)}<path d="M-2600 -400 H3700 V-150 H-2600 Z" fill="#ffc928" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-1100 + i * 150} -150 q75 110 150 0 Z`} fill="#8b5bd0" {...J} />)}<path d="M-2600 1160 H3700 V4400 H-2600 Z" fill="#ffd27a" />{a > 0 && null}</Parede> },
    { dz: 720, el: (a) => <SolPassa a={a} t={K.s3 - 0.1} dur={0.6} n={3} y={640} /> },
    { dz: 470, el: () => <g><Coluna x={-20} y={1240} h={1080} /><Coluna x={1100} y={1240} h={1080} /></g> },
    { dz: 230, lado: 1, el: (a) => { const v = suave(a, K.est - 0.15, K.est + 0.1); return <g><path d="M610 1310 L610 640 Q620 470 800 450 Q980 470 990 640 L990 1310 Z" fill="#ffc928" {...J} strokeWidth={8} /><path d="M660 1290 L660 660 Q672 520 800 506 Q928 520 940 660 L940 1290 Z" fill="#8b5bd0" {...J} strokeWidth={5} /><P id="eR" a={a} {...REI2} x={800} y={1330} s={1.72} expr={a > K.est ? "sorri" : "firme"} vira={-0.5} maoE={v > 0 ? [lerp(-66, -104, v), lerp(-128, -196, v)] : [-66, -128]} /></g>; } },
    { dz: 130, el: () => <g><Chao y={1360} cor="#ffe2a0" seed={3} amp={6} /></g> },
    { dz: 80, de: K.morrer - 0.15, ate: K.est + 0.15, el: (a) => { const e = salta(a, K.morrer - 0.12, 0.22, 1.4), ab = suave(a, K.est - 0.25, K.est + 0.1); return <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * 150} 1420) rotate(${l * lerp(lerp(60, -16, e), 70, ab)})`}><path d="M0 0 V-720" stroke={L} strokeWidth={30} strokeLinecap="round" /><path d="M0 0 V-720" stroke="#b9713a" strokeWidth={19} strokeLinecap="round" /><path d="M0 -860 L36 -760 L0 -716 L-36 -760 Z" fill="#dfe6ee" {...J} strokeWidth={6} /></g>)}</g>; } },
    { dz: 60, lado: 1, de: K.est - 0.2, el: (a) => { const v = suave(a, K.est - 0.15, K.cetro + 0.1), zz = lerp(0.9, 1.2, v); return <g transform={`translate(${lerp(650, 640, v)} ${lerp(1040, 1225, v)}) rotate(${lerp(-4, -18, v)}) scale(${zz})`}><path d="M0 40 L0 -330" stroke={L} strokeWidth={34} strokeLinecap="round" /><path d="M0 40 L0 -330" stroke="#ffc928" strokeWidth={22} strokeLinecap="round" /><circle cy={-360} r={52} fill="#19b3c2" {...J} strokeWidth={7} /><path d="M-46 -386 L-62 -450 L-24 -420 L0 -468 L24 -420 L62 -450 L46 -386 Z" fill="#ffc928" {...J} strokeWidth={6} /><circle cx={-16} cy={-374} r={11} fill="#fff" /></g>; } },
    { dz: 0, lado: -1, el: (a) => { const ch = a > K.s3 - 0.1 && a < K.est - 0.1; return <P id="eE" a={a} {...ESTER2} x={lerp(120, 255, suave(a, 38.9, 40.8))} y={1410} s={1.92} expr={a > K.est ? "sorri" : ch ? "olhos-fechados" : a > K.morrer - 0.1 ? "espanto" : "firme"} vira={0.6} maoE={ch ? [-12, -196] : [-60, -150]} maoD={ch ? [12, -196] : a > K.est + 0.2 ? [118, -230] : [66, -140]} />; } },
    { dz: -50, lado: 1, el: (a) => <Ov id="eov" a={a} x={775} y={1450} s={0.95} expr={a > K.est ? "ri" : a > K.s3 - 0.1 ? "reza" : a > K.morrer ? "surpresa" : "feliz"} olho={[-22, -24]} maoE={a > K.est ? [-92, -200] : a > K.s3 - 0.1 ? [-10, -100] : [-60, -140]} maoD={a > K.est ? [92, -200] : a > K.s3 - 0.1 ? [10, -100] : [60, -140]} pulo={pulaEm(a, [K.morrer, K.est + 0.1, K.cetro + 0.1], 54)} /> },
  ],
};
// ---------------------------------------------------------------- 13. por que três?
const Icone: React.FC<{ n: number }> = ({ n }) => <g>{[
  <g key={0}><path d="M-52 46 L-52 -16 L-70 -16 L0 -62 L70 -16 L52 -16 L52 46 Z" fill="#fff3d6" {...J} /><path d={arco(0, 46, 38, 56)} fill="#8b5bd0" {...J} /></g>,
  <g key={1}><path d="M-70 48 Q-60 -56 0 -58 Q60 -56 70 48 Z" fill="#d7c3a0" {...J} /><path d={arco(0, 48, 54, 74)} fill="#ffe36b" {...J} /></g>,
  <g key={2}><path d="M-74 48 L-18 -52 L10 -8 L30 -34 L74 48 Z" fill="#6cc06a" {...J} /><path d="M-33 -26 L-18 -52 L-3 -28 L-16 -18 Z" fill="#fff" {...J} strokeWidth={3} /></g>,
  <g key={3}><path d="M-66 0 C-40 -48 26 -48 46 -4 L74 -32 L74 34 L46 8 C26 50 -40 48 -66 0 Z" fill="#2f62d9" {...J} /><circle cx={-32} cy={-8} r={9} fill="#fff" /></g>,
  <g key={4}><path d="M-60 40 L-70 -38 L-32 -6 L0 -54 L32 -6 L70 -38 L60 40 Z" fill="#ffc928" {...J} /></g>][n]}</g>;
const Porque: Cena = {
  nome: "porque", cor: C.azul, ini: 44.75, fim: 50.95, ox: BX - 540, anda: 200, fio: [[140, 1440], [420, 1360], [540, 1180]],
  camadas: [
    { dz: 760, liso: true, el: (a) => <Parede id="pq" cor={C.azul} furo={bola(540, 940, 60 + 260 * suave(a, 50.2, 51))}>{Array.from({ length: 18 }, (_, i) => <path key={i} d="M0 0 L-140 -3200 L140 -3200 Z" fill="#4577ea" transform={`translate(540 900) rotate(${i * 20 - a * 7})`} />)}</Parede> },
    { dz: 260, ate: K.des - 0.02, el: (a) => { const e = salta(a, K.dtres - 0.12, 0.3, 2), v = a > K.des - 0.3 ? 1 + 3 * suave(a, K.des - 0.3, K.des) : 1; return e > 0 && <g transform={`translate(540 800) rotate(${5 * s_(a * 2.4)}) scale(${e * v})`}><text y={300} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={820} fill="#ffc928" stroke={L} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">3</text></g>; } },
    { dz: 40, ate: K.des - 0.02, el: (a) => { const e = 1 - suave(a, K.des - 0.35, K.des); return <g transform={`translate(0 ${900 * (1 - e)})`}><g transform={`translate(700 1370) scale(${salta(a, K.biblia - 0.2, 0.26)})`}><path d="M0 -20 C-90 -70 -200 -70 -260 -40 L-260 -250 C-200 -280 -90 -280 0 -230 C90 -280 200 -280 260 -250 L260 -40 C200 -70 90 -70 0 -20 Z" fill="#fffaf0" {...J} strokeWidth={7} /><path d="M0 -230 L0 -20 M-216 -210 q90 -20 170 20 M-216 -160 q90 -20 170 20 M-216 -110 q90 -20 170 20 M216 -210 q-90 -20 -170 20 M216 -160 q-90 -20 -170 20 M216 -110 q-90 -20 -170 20" stroke="#b9a06c" strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>; } },
    { dz: 0, el: (a) => { const d = a > K.des - 0.1, sh = a > K.biblia && a < K.des - 0.1; return <Ov id="qo" a={a} x={lerp(290, 540, suave(a, K.des - 0.2, K.des + 0.3))} y={1420} s={lerp(1.7, 1.02, suave(a, K.des - 0.2, K.des + 0.3))} expr={a > K.vira - 0.1 ? "ri" : d ? "fala" : sh ? "surpresa" : "feliz"} boca={0.5 + 0.5 * s_(a * 15)} olho={[d ? 0 : 20, -28]} maoE={d ? [-96, -200] : sh ? [-104, -160] : [-60, -90]} maoD={d ? [96, -200] : sh ? [104, -160] : [56, -170]} incl={sh ? 6 * s_(a * 6) : 0} pulo={pulaEm(a, [K.dtres, K.expl, K.vira], 60)} />; } },
    { dz: 200, de: K.des - 0.12, el: (a) => <g>{[0, 1, 2, 3, 4].map((n) => { const t = K.des - 0.1 + n * 0.17, e = salta(a, t, 0.24), y = 505 + n * 146, x = 540 + (n % 2 ? 150 : -150), v = suave(a, K.vira - 0.12 + n * 0.05, K.vira + 0.12 + n * 0.05); return e > 0 && <g key={n} transform={`translate(${x} ${y}) scale(${e * 1.04})`}><circle cx={n % 2 ? 0 : 0} r={96} fill={v > 0.5 ? "#ffe36b" : "#9fc0ff"} stroke="#fff" strokeWidth={12} transform={`scale(${Math.max(0.05, Math.abs(1 - 2 * v))} 1)`} />{Math.abs(1 - 2 * v) > 0.4 && <Icone n={n} />}<g transform={`translate(${n % 2 ? -330 : 330} 0)`}><path d="M-120 0 H120" stroke="#ffc928" strokeWidth={12} />{[0, 1, 2].map((i) => { const on = i < 2 ? a > t + 0.12 + i * 0.1 : a > K.dt - 0.05, b = i === 2 && on ? Math.exp(-5 * (a - K.dt)) : 0; return <circle key={i} cx={(i - 1) * 92} r={34 * (1 + 0.5 * b)} fill={on ? (i === 2 ? "#ff6250" : "#ffc928") : "#cfd8ee"} stroke="#fff" strokeWidth={9} />; })}</g></g>; })}</g> },
  ],
};
// ---------------------------------------------------------------- 14. três portas: a do meio é a que ninguém conta
const Folha: React.FC<{ x: number; cor: string; n: string; abre: number; op?: number; dentro?: React.ReactNode; id: string; s?: number }> = ({ x, cor, n, abre, dentro, id, s = 1 }) => <g transform={`translate(${x} 1200) scale(${s})`}>{dentro && <g><clipPath id={id}><path d={arco(0, 0, 300, 640)} /></clipPath><g clipPath={`url(#${id})`}>{dentro}</g><path d={arco(0, 0, 300, 640)} fill="none" stroke="#fff" strokeWidth={18} /></g>}<g transform={`translate(-150 0) scale(${Math.max(0.04, 1 - abre)} 1) translate(150 0)`}><path d={arco(0, 0, 300, 640)} fill={cor} {...J} strokeWidth={8} /><path d={arco(0, -40, 220, 540)} fill="none" stroke={L} strokeOpacity={0.3} strokeWidth={8} /><circle cx={100} cy={-280} r={17} fill="#ffc928" {...J} />{abre < 0.5 && <text y={-330} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={230} fill="#fff" stroke={L} strokeWidth={14} paintOrder="stroke">{n}</text>}</g></g>;
const FURO2 = arco(540, 1200, 300, 640);
const Portas: Cena = {
  nome: "portas", cor: C.creme, ini: 51.55, fim: 58.35, ox: BX - 540, anda: 110, fio: [[200, 1430], [470, 1330], [540, 1190]],
  camadas: [
    { dz: 250, liso: true, el: (a) => { const f = suave(a, K.seg - 0.1, K.seg + 0.2) * (1 - suave(a, K.prim - 0.3, K.prim)); return <g>
      <Parede id="po" cor="#ffcf73" furo={FURO2}><path d="M-2600 1200 H3700 V4400 H-2600 Z" fill="#ff9a3d" />{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-1500 + i * 170} -2800 V1200`} stroke="#ffdb95" strokeWidth={44} />)}
        <g opacity={1 - 0.55 * f}><Folha id="pa1" x={90} cor={C.coral} n="1" abre={suave(a, K.prim - 0.1, K.prim + 0.25)} dentro={<g><rect x={-200} y={-700} width={400} height={760} fill="#7fb4e8" /><P id="pM" a={a} {...MARIA2} x={0} y={10} s={1.32} expr="chora" lagrima={0.7} maoE={[-14, -196]} maoD={[14, -196]} /></g>} /></g>
        <g opacity={1 - 0.55 * f}><Folha id="pa3" x={990} cor={C.turq} n="3" abre={suave(a, K.ter - 0.1, K.ter + 0.25)} dentro={<g><rect x={-200} y={-700} width={400} height={760} fill="#ffe36b" /><g transform="translate(0 -330)">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 0 L-40 -520 L40 -520 Z" fill="#fff8d0" transform={`rotate(${i * 30 + a * 20})`} />)}</g><P id="pJ" a={a} {...JESUS2} x={0} y={10} s={1.36} expr="sorri" maoE={[-92, -210]} maoD={[92, -210]} /></g>} /></g></Parede>
      <Folha id="pa2" x={540} cor="#b9b4ad" n="2" s={1 + 0.09 * f * (1 + 0.5 * s_(a * 10)) + 0.05 * Math.exp(-3 * Math.max(0, a - K.conta)) * s_(a * 30) * +(a > K.conta && a < K.seg)} abre={suave(a, K.seg2 - 0.15, K.seg2 + 0.25)} /></g>; } },
    { dz: 90, el: () => <Chao y={1390} cor="#ffb35c" seed={8} amp={6} /> },
    { dz: -20, lado: 1, el: (a) => <Ov id="pov" a={a} x={lerp(lerp(lerp(215, 850, suave(a, K.nin - 0.1, K.nin + 0.32)), 700, suave(a, K.conta + 0.2, K.seg)), 640, suave(a, K.resp, K.seg2))} y={1430 - 170 * 4 * c01((a - K.nin + 0.1) / 0.42) * (1 - c01((a - K.nin + 0.1) / 0.42))} s={1.12} expr={a < K.seg ? "feliz" : a < K.prim ? "surpresa" : a < K.ter ? "triste" : a < K.seg2 - 0.2 ? "ri" : "surpresa"} vira={a > K.ter - 0.1 && a < K.seg2 - 0.2 ? 0.8 : -0.6} olho={[a > K.ter - 0.1 && a < K.seg2 - 0.2 ? 24 : -24, -26]} maoE={a > K.seg - 0.15 && a < K.prim ? [-112, -190] : [-62, -110]} maoD={a > K.ter && a < K.seg2 - 0.2 ? [104, -190] : [62, -110]} pulo={pulaEm(a, [K.seg, K.ter], 50)} /> },
  ],
};
// ---------------------------------------------------------------- 15. o segundo dia: quarto quase vazio, a câmera PARA. A saída é a parede do fundo.
const Quarto: Cena = {
  nome: "quarto", cor: "#eceff2", ini: 59.25, fim: 66.2, ox: BX - 540, anda: 0, parado: true, fio: [[60, 1500], [300, 1390], [540, 1150]],
  camadas: [
    { dz: 640, liso: true, el: (a) => { const fr = suave(a, K.e4 + 0.1, K.fim + 0.1), ab = suave(a, K.meio - 0.35, K.meio + 0.25); return <g>
      <path d={arco(540, 1130, 520, 860)} fill="#ffe36b" />{ab > 0 && Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-60 -900 L60 -900 Z" fill="#fff8d0" transform={`translate(540 760) rotate(${i * 25.7 + a * 18})`} />)}
      <Parede id="qt" cor="#eceff2" furo={fr > 0 ? arco(540, 1130, 520, 860) : undefined}><path d="M-2600 1130 H3700 V4400 H-2600 Z" fill="#d9dee4" /><path d="M-2600 1130 H3700" stroke="#c3cad2" strokeWidth={8} /></Parede>
      {ab < 1 && [-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * 260} 0) scale(${Math.max(0.03, 1 - ab)} 1) translate(${-540 - l * 260} 0)`}><clipPath id={`qf${l}`}><rect x={l < 0 ? 280 : 540 + 9 * fr} y={200} width={260 - 9 * fr} height={940} /></clipPath><g clipPath={`url(#qf${l})`}><path d={arco(540, 1130, 520, 860)} fill="#eceff2" stroke={fr > 0 ? "#fff" : "none"} strokeWidth={14} />{fr > 0 && <path d={arco(540, 1130, 516, 856)} fill="none" stroke="#c3cad2" strokeWidth={6} opacity={fr} />}</g></g>)}
      {fr > 0 && ab < 0.9 && <path d="M540 290 L540 1130" stroke="#ffd94d" strokeWidth={9 + 26 * fr} opacity={fr * (1 - ab)} filter="url(#bri2)" />}
      <g transform="translate(120 560)" opacity={1}><circle r={112} fill="#fff" stroke="#b7bfc8" strokeWidth={14} />{[0, 90, 180, 270].map((g) => <path key={g} d="M0 -84 L0 -66" stroke="#b7bfc8" strokeWidth={10} strokeLinecap="round" transform={`rotate(${g})`} />)}<path d="M0 0 L0 -50" stroke="#8d97a2" strokeWidth={12} strokeLinecap="round" transform="rotate(60)" /><path d="M0 0 L0 -74" stroke="#8d97a2" strokeWidth={8} strokeLinecap="round" transform={`rotate(${Math.floor(a * 2) * 6})`} /></g></g>; } },
    { dz: 60, lado: 1, el: (a) => { const c = salta(a, K.voce2 - 0.25, 0.3, 1.6); return <g><Banquinho x={760} y={1400} s={1.05} cor="#b9c1ca" />{a > K.voce2 - 0.25 && <g transform={`translate(760 ${900 + 10 * s_(a * 5)}) scale(${c * (1 - suave(a, K.e4 + 0.6, K.e4 + 0.8))})`}><path d="M0 170 L-54 78 C-150 40 -140 -120 0 -120 C140 -120 150 40 54 78 Z" fill="#ff6250" {...J} strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={98} fill="#fff">VOCÊ</text></g>}</g>; } },
    { dz: 40, lado: -1, el: (a) => { const ch = a > K.e3 - 0.1 && a < K.e4 + 0.2, lev = a > K.fim; return <g><Banquinho x={300} y={1410} s={1.05} cor="#b9c1ca" /><Ov id="qov" a={a} x={300} y={lev ? 1424 : 1235} s={1.3} sentada={!lev} expr={a < K.e3 - 0.3 ? "triste" : a > K.meio - 0.2 ? "ri" : a > K.fim ? "surpresa" : "doce"} orelha={a < K.e3 - 0.3 ? 0.7 : 0} vira={ch ? 0 : lev ? 0.6 : 0} olho={[a < K.nada ? 0 : a < K.e3 - 0.1 ? -18 : lev ? 22 : 4, a < K.e3 - 0.1 ? 10 : lev ? -26 : 0]} maoE={[-52, -84]} maoD={ch ? [104, -100 - 14 * Math.abs(s_(a * 8))] : a > K.meio - 0.2 ? [104, -196] : [52, -84]} pulo={pulaEm(a, [K.fim, K.meio], 50)} /></g>; } },
  ],
};
// ---------------------------------------------------------------- 16. CTA (molde aprovado), já do outro lado da porta
const Cta: Cena = { nome: "cta", cor: "#ffe36b", ini: 67.0, fim: 80, ox: BX - 540, anda: 0, camadas: [{ dz: 0, liso: true, el: (a) => <g><rect x={-1600} y={-1600} width={4300} height={5200} fill="#ffe36b" /><svg x={0} y={0} width={1080} height={1920} viewBox="0 0 1080 1920" overflow="visible">{cenaCta(a)}</svg></g> }] };
export const CENAS: Cena[] = [Gancho, Festa, Estrada, Templo, Festa2, Cruz, Tum, Luz, Abraao, Peixe, Dentro, Praia, Ester, Porque, Portas, Quarto, Cta];
void PredioP;
