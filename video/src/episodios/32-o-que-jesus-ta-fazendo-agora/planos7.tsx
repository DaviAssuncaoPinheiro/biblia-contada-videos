// Ep. 32 — PARTE 7 (final): F1 = quatro planos, um por frase (mãos juntas · a plaquinha na porta · a mão dele embaixo da sua · ele ocupado com você);
// F2 = Rafa pensa na mãe, a mensagem "ELE TÁ ORANDO POR VOCÊ", e nos últimos 0,5 s a tela vira o quadro 0 (loop).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Pessoa2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre } from "../04-como-vai-ser-o-ceu/kit";
import { Sala7 } from "../31-os-livros-que-deus-tem/elenco7";
import { D, DURACAO, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Fone7, MaoPalma7, MaoPolegar7, MaosJuntas7, PalmaAberta7, Pano7, PortaLugar7, TXT7, Trouxa7 } from "./elenco7";
import { Campo27, Ceu32, ChaoNuvem, J27, JESUS2, MAE30, PlacaNome32, Rafa } from "./kit32";
import { cena1 } from "./planos1";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  arr: w("F1", "Arrumando"), lugar: w("F1", "lugar"), seg: w("F1", "Segurando"), voce: w("F1", "você", 2), jesus: w("F1", "Jesus"), longe: w("F1", "longe"), ele: w("F1", "Ele"), ocup: w("F1", "ocupado"), vc: w("F1", "você", 3),
  manda: w("F2", "Manda"), acha: w("F2", "acha"), deus: w("F2", "Deus"), e: w("F2", "E"), ele2: w("F2", "ele"), por: w("F2", "por"),
};
const C = { porta: D(M.arr - 0.06), mao: D(M.seg - 0.06), longe: D(M.jesus - 0.06), perto: D(M.ele - 0.06), rafa: D(w("F2", "Manda") - 0.06), fone: D(M.e - 0.06), fim: D(DURACAO - 0.46) };

// ---------------------------------------------------------------- F1a — orando por você: as mãos dele, juntas, em luz
const orando = (a: number) => <V>
  <Ceu32 a={a} y={960} quente />
  <ellipse cx={1250} cy={440} rx={460 + 24 * s_(a * 4)} ry={500 + 24 * s_(a * 4)} fill="#fffdf0" filter="url(#bri2)" />
  {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(1250 420) rotate(${i * (360 / 14) + a * 9})`} d="M400 -16 L760 -34 L760 34 L400 16 Z" fill="#fff6d0" opacity={0.85} />)}
  <g filter="url(#t2)">
    <g transform={`translate(1250 ${610 - 26 * suave(a, INI.final, INI.final + 1.4)}) scale(1.62)`}><MaosJuntas7 /></g>
    <Ov id="p7o1" a={a} k={1} x={380} y={1270} s={2.65} expr={a > INI.final + 0.8 ? "doce" : "reza"} vira={0.6} olho={[22, -14]} incl={4 + 2 * s_(a * 3)} maoE={[-12, -112]} maoD={[14, -112]} />
  </g>
  {Array.from({ length: 9 }, (_, i) => { const u = (a * 0.55 + i * 0.113) % 1; return <circle key={i} cx={1250 + (i % 2 ? 1 : -1) * (80 + (i * 47) % 260) + 20 * s_(a * 2 + i)} cy={620 - 520 * u} r={7 + (i % 3) * 4} fill="#fffef6" stroke="#e8b84a" strokeWidth={3} opacity={Math.min(1, 3 * (1 - u)) * Math.min(1, 5 * u)} />; })}
  <Brilhos a={a} pts={[[880, 230, 40], [1700, 300, 34], [1640, 800, 28], [780, 660, 26]]} />
</V>;
// ---------------------------------------------------------------- F1b — arrumando o seu lugar: a plaquinha já está na porta
const porta = (a: number) => {
  const d = a - C.porta, torta = -9 * Math.exp(-2.6 * d) * Math.cos(d * 7), arr = suave(a, C.porta, M.lugar - 0.1), rot = lerp(-8, 0, arr) + torta * 0.3;
  const esf = s_(a * 13), hx = 596 + 30 * esf, hy = 600 + 12 * Math.cos(a * 13);
  return <V>
    <Ceu32 a={a} y={940} quente />
    <g filter="url(#t2)">
      <g transform="translate(860 1010)"><PortaLugar7 a={a} /></g>
      <g transform={`translate(860 500) rotate(${rot}) translate(0 -40)`}><PlacaNome32 s={1.18} /></g>
      <Ps id="p7j2" a={a} k={2} x={1480} y={1430} s={3.1} {...JESUS2} expr={a > M.lugar - 0.1 ? "sorri" : "calmo"} vira={-0.55} incl={-5 + s_(a * 2)} maoE={[(1180 - 1480) / 3.1, (lerp(560, 500, arr) - 1430) / 3.1]} maoD={[68, -132]} />
      <Ov id="p7o2" a={a} k={1} x={330} y={1190} s={2.7} expr={a > M.lugar ? "ri" : "firme"} vira={0.55} olho={[20, -10]} incl={3 * esf} maoE={[-74, -70]} maoD={[(hx - 330) / 2.7, (hy - 1190) / 2.7]} objD={<Pano7 />} />
    </g>
    <Brilhos a={a} pts={a > M.lugar - 0.1 ? [[540, 330, 38], [1190, 360, 30], [640, 660, 24]] : [[640, 660, 22]]} />
  </V>;
};
// ---------------------------------------------------------------- F1c — segurando o que você não consegue: a mão dele por baixo da sua
const maos = (a: number) => {
  const peg = D(M.voce - 0.05), sobe = Easing.in(Easing.quad)(k01(a, C.mao + 0.25, peg)), alivio = salta(a, peg, 0.45, 2.2);
  const pesa = 70 * suave(a, C.mao, peg - 0.05), treme = a < peg ? 7 * s_(a * 47) : 0;
  const by = 600 + pesa - 86 * alivio + treme, jy = lerp(1320, 788 + pesa - 86 * alivio, sobe), jx = lerp(1700, 1330, sobe), ang = 12 * (pesa / 70) * (1 - Math.min(1, alivio));
  return <V>
    <Ceu32 a={a} y={1000} />
    <ellipse cx={960} cy={560} rx={560} ry={440} fill="#fff6d0" opacity={0.35 + 0.55 * k01(a, peg, peg + 0.3)} filter="url(#bri2)" />
    <g filter="url(#t2)">
      {/* braço dele, vindo da direita */}
      <path d={`M${jx - 20} ${jy - 88} C${jx + 260} ${jy - 70} ${jx + 520} ${jy + 20} 2180 ${jy + 90} L2180 ${jy + 480} C${jx + 480} ${jy + 250} ${jx + 230} ${jy + 130} ${jx - 20} ${jy + 96} Z`} fill="#fffaf0" {...J27} strokeWidth={8} />
      <path d={`M${jx + 40} ${jy - 82} L${jx + 110} ${jy - 74} L${jx + 100} ${jy + 116} L${jx + 30} ${jy + 100} Z`} fill="#c2513a" {...J27} strokeWidth={6} />
      <g transform={`translate(${jx} ${jy}) scale(-2.7 2.7)`}><MaoPalma7 /></g>
      {/* braço dela (a manga verde de bolinhas) */}
      <path d={`M-200 40 C150 130 420 ${by - 260} 690 ${by - 90} L660 ${by + 90} C420 ${by - 40} 150 420 -200 400 Z`} fill="#6fab8a" {...J27} strokeWidth={8} />
      {[[60, 225], [210, 262], [330, 330], [130, 320], [450, 395]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + (by - 600) * (x / 700)})`}><circle r={17} fill="#fffaf0" /><circle r={6} fill="#edbd4f" /></g>)}
      <g transform={`translate(668 ${by}) scale(2)`}><MaoPalma7 pele="#ecbd96" /></g>
      <g transform={`translate(912 ${by - 70}) rotate(${-ang + (a < peg ? 1.6 * s_(a * 31) : 0)}) scale(1.15)`}><Trouxa7 /></g>
      <g transform={`translate(668 ${by}) scale(2)`}><MaoPolegar7 pele="#ecbd96" /></g>
      {a < peg && [[640, -250], [1180, -200]].map(([x, y], i) => <path key={i} d={`M${x} ${by + y} q${i ? 34 : -34} 20 ${i ? 20 : -20} 62 M${x + (i ? 44 : -44)} ${by + y - 14} q${i ? 34 : -34} 20 ${i ? 20 : -20} 62`} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" />)}
      <Ov id="p7o3" a={a} k={1} x={310} y={1300} s={2.35} expr={a > peg ? "doce" : "medo"} vira={0.6} olho={[20, -22]} incl={a > peg ? 5 : -4 + 2 * s_(a * 20)} maoE={a > peg ? [-30, -120] : [-72, -170]} maoD={a > peg ? [30, -120] : [96, -190]} />
    </g>
    <Brilhos a={a} pts={a > peg ? [[560, 300, 36], [1320, 260, 42], [1480, 560, 28]] : []} />
  </V>;
};
// ---------------------------------------------------------------- F1d — Jesus não tá longe: ele vem chegando
const vindo = (a: number) => {
  const k = k01(a, C.longe - 0.1, C.perto), q = Easing.inOut(Easing.quad)(k), s = lerp(0.85, 2.75, q), x = lerp(1120, 1350, q), y = lerp(690, 1190, q) - 9 * s * abs(s_(a * 7.5)), viu = a > C.longe + 0.45;
  return <V>
    <Campo27 id="p7d" />
    <path d="M1060 660 C1180 660 1120 760 1260 830 C1440 930 1180 1000 1120 1300 L1680 1300 C1620 1050 1640 900 1440 800 C1300 730 1280 660 1140 655 Z" fill="#ecd39c" {...J27} strokeWidth={5} />
    <ellipse cx={x} cy={y - 200 * s} rx={150 * s} ry={230 * s} fill="#fff6c8" opacity={0.75} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p7j4" a={a} k={2} x={x} y={y} s={s} {...JESUS2} expr="sorri" vira={-0.3} incl={2.5 * s_(a * 7.5)} maoE={[-84, -156 + 10 * s_(a * 7.5)]} maoD={[76, -140 - 10 * s_(a * 7.5)]} />
      <Ov id="p7o4" a={a} k={1} x={440} y={1270} s={2.65} expr={viu ? "ri" : "surpresa"} vira={viu ? 0.65 : 0} olho={viu ? [22, -8] : [0, 0]} pulo={viu ? 22 * abs(s_((a - C.longe) * 8)) : 0} maoE={[-70, -90]} maoD={viu ? [112, -176 + 12 * s_(a * 14)] : [60, -80]} />
    </g>
    <Brilhos a={a} pts={[[780, 300, 30], [1760, 420, 34]]} />
  </V>;
};
// ---------------------------------------------------------------- F1e — ele tá ocupado com você: ajoelhado na sua altura, olhando pra você
const DESCE = 84;
const perto = (a: number) => {
  const chega = Easing.out(Easing.back(1.3))(k01(a, C.perto, C.perto + 0.4)), mao = Easing.out(Easing.back(1.4))(k01(a, M.ocup - 0.15, M.ocup + 0.25));
  const jx = 1330, jy = 1230, js = 3.6, desce = lerp(40, DESCE, chega);
  const px = lerp(1150, 900, mao), py = lerp(1010, 850, mao), maoE: [number, number] = [(px + 40 - jx) / js, (py - jy) / js - desce];
  const ox = 480, oy = 1290, os = 2.85, hx = px - 34, hy = py - 14, toca = suave(a, M.ocup, M.ocup + 0.35);
  return <V>
    <Campo27 id="p7e" />
    <ellipse cx={1330} cy={520} rx={520} ry={520} fill="#fff6c8" opacity={0.8} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(${jx} ${jy}) scale(${js})`}>
        <clipPath id="p7joelho"><rect x={-300} y={-700} width={600} height={700 - 62 - desce} /></clipPath>
        <g transform={`translate(0 ${desce})`}><g clipPath="url(#p7joelho)"><Pessoa2 id="p7j5" {...JESUS2} expr={a > M.vc - 0.1 ? "sorri" : "calmo"} vira={-0.12} incl={-7 + 1.4 * s_(a * 2.4)} maoE={maoE} maoD={[40, -168]} /></g></g>
      </g>
      {/* o joelho no chão e a barra da túnica */}
      <g transform={`translate(${jx} ${jy - 62 * js}) scale(${js / 3.6})`}><path d="M-190 -8 C-262 -2 -300 70 -270 130 C-200 176 -60 150 0 170 C110 196 260 190 300 130 C304 60 244 14 190 -8 Z" fill="#fffaf0" {...J27} strokeWidth={14} /><path d="M-190 6 C-240 40 -236 100 -200 134 M-40 40 C10 80 90 100 190 96 M60 14 C100 50 170 60 236 50" fill="none" stroke={L} strokeWidth={8} opacity={0.35} strokeLinecap="round" /></g>
      <g transform={`translate(${px} ${py}) rotate(-62) scale(1.15)`}><PalmaAberta7 /></g>
      <Ov id="p7o5" a={a} k={1} x={ox} y={oy} s={os} expr={a > M.vc - 0.1 ? "ri" : "doce"} vira={0.3} olho={[8, -6]} incl={5 + 2 * s_(a * 2.8)} maoE={[-30, -120]} maoD={[lerp(60, (hx - ox) / os, toca), lerp(-80, (hy - oy) / os, toca)]} />
    </g>
    <Brilhos a={a} pts={[[330, 260, 36], [800, 340, 28], [1780, 300, 38], [1800, 800, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- F2a — manda pra quem acha que Deus esqueceu
const rafa = (a: number) => {
  const b = salta(a, M.acha - 0.25, 0.32), luz = salta(a, M.deus - 0.1, 0.4, 1.2);
  return <V>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <Rafa id="p7raf" a={a} k={2} x={640} y={1420} s={3.05} expr={a > M.deus ? "sorri" : "calmo"} vira={a > M.acha ? 0.6 : 0.1} incl={a > M.acha ? 6 : 2 * s_(a * 3)} maoE={[-32, -146]} maoD={[36, -146 + 2 * s_(a * 9)]} frente={<g transform="translate(2 -152) rotate(-5)"><rect x={-30} y={-44} width={60} height={88} rx={12} fill="#2f2a3a" stroke={L} strokeWidth={4} /><circle cy={-24} r={6} fill="#bfe3ef" /></g>} />
      {a > M.acha - 0.4 && <circle cx={880} cy={400} r={24} fill="#fffaf0" {...J27} />}{a > M.acha - 0.32 && <circle cx={945} cy={350} r={38} fill="#fffaf0" {...J27} />}
      {b > 0 && <g transform={`translate(1400 ${450 + 8 * s_(a * 3)}) scale(${b})`}>
        <path d="M-390 0 C-440 -200 -270 -370 -90 -330 C40 -440 300 -420 340 -260 C500 -210 500 90 340 150 C360 330 120 420 -30 330 C-190 430 -420 320 -350 160 C-430 130 -440 40 -390 0 Z" fill="#fffdf6" {...J27} strokeWidth={8} />
        <clipPath id="p7pens"><ellipse rx={346} ry={296} /></clipPath>
        <g clipPath="url(#p7pens)">
          <rect x={-360} y={-310} width={720} height={620} fill="#cfe4ea" /><rect x={-360} y={170} width={720} height={160} fill="#d9a566" /><path d="M-360 170 L360 170" stroke={L} strokeWidth={6} />
          <g transform="translate(-200 -100)"><rect x={-90} y={-110} width={180} height={200} rx={14} fill="#bfe3ef" {...J27} strokeWidth={9} /><circle cx={34} cy={-56} r={28} fill="#f7d86a" {...J27} /><path d="M0 -110 L0 90 M-90 -10 L90 -10" stroke={L} strokeWidth={7} /></g>
          {luz > 0 && <g transform={`translate(160 440) scale(${1.55 * (0.7 + 0.3 * luz)})`} opacity={Math.min(1, luz)}><ellipse cy={-250} rx={150} ry={210} fill="#fff1a8" filter="url(#bri2)" /><Pessoa2 id="p7pj" {...JESUS2} expr="olhos-fechados" vira={-0.3} incl={-5} maoE={[-13, -188]} maoD={[13, -188]} /></g>}
          <g transform="translate(-80 520) scale(1.65)"><Pessoa2 id="p7mae" {...MAE30} expr={a > M.deus + 0.35 ? "calmo" : "triste"} vira={-0.35} incl={-8 + 1.5 * s_(a * 2)} maoE={[-18, -144]} maoD={[18, -144]} /></g>
        </g>
        <ellipse rx={346} ry={296} fill="none" {...J27} strokeWidth={6} />
      </g>}
      <Ov id="p7o6" a={a} k={1} x={285} y={1270} s={2.2} expr={a > M.deus ? "doce" : "triste"} vira={0.65} olho={[22, -20]} incl={-4} maoE={[-70, -70]} maoD={[104, -184]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- F2b — escreve só isso: ELE TÁ ORANDO POR VOCÊ
const TD0 = M.e + 0.12, ENV = D(M.ele2), REP = D(M.por - 0.3), NT = TXT7.join("").length;
const fone = (a: number) => {
  const n = Math.max(0, Math.min(NT, Math.floor(((a - TD0) / (ENV - 0.3 - TD0)) * NT)));
  const env = salta(a, ENV, 0.26), ap = suave(a, ENV - 0.26, ENV), solta = suave(a, ENV + 0.12, ENV + 0.4), ent = Easing.out(Easing.back(1.05))(k01(a, C.fone - 0.05, C.fone + 0.36));
  const ox = 1610, oy = 1200, os = 2.8, bx = 920 + 264, by = 540 + 300;
  const hx = lerp(lerp(ox - 240, bx + 34, ap), ox - 270, solta), hy = lerp(lerp(770, by - 6, ap), 760, solta);
  const z = 1 + 0.015 * k01(a, C.fone, C.fim), feliz = a > REP;
  return <V><g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
    <Sala7 a={a} />
    <g filter="url(#t2)">
      <Rafa id="p7raf2" a={a} k={2} x={250} y={1300} s={2.5} expr={feliz ? "sorri" : "calmo"} vira={0.55} incl={5} maoE={[-32, -146]} maoD={[36, -146]} frente={<g transform="translate(2 -152) rotate(-5)"><rect x={-30} y={-44} width={60} height={88} rx={12} fill="#2f2a3a" stroke={L} strokeWidth={4} /><circle cy={-24} r={6} fill="#bfe3ef" /></g>} />
      <g transform={`translate(920 ${lerp(1700, 540, ent)})`}><Fone7 a={a} n={n} enviado={a > ENV ? env : 0} azul={a > ENV + 0.28} digitando={salta(a, ENV + 0.26, 0.18)} resposta={salta(a, REP, 0.24, 2.4)} aperto={ap * (1 - solta)} /></g>
      <Ov id="p7o7" a={a} k={1} x={ox} y={oy} s={os} expr={feliz ? "ri" : a > ENV ? "surpresa" : "firme"} vira={-0.65} olho={[-22, -4]} pulo={feliz ? 16 * abs(s_((a - REP) * 9)) : 0} maoE={[(hx - ox) / os, (hy - oy) / os]} maoD={feliz ? [96, -180] : [62, -80]} />
    </g>
  </g></V>;
};
// ---------------------------------------------------------------- F2c — o coração da mãe abre o quadro 0 (loop)
const fim = (a: number) => {
  const k = Easing.inOut(Easing.cubic)(k01(a, C.fim, C.fim + 0.36));
  // o quadro 0 nasce pequeno em cima do coração da resposta e cresce até tomar a tela
  const z = lerp(0.14, 1, k), cx = lerp(758, 960, k), cy = lerp(636, 540, k);
  return <>
    {k < 1 && fone(a)}
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", transform: k < 1 ? `translate(${cx - 960}px, ${cy - 540}px) scale(${z})` : undefined, borderRadius: 120 * (1 - k), boxShadow: k < 1 ? "0 0 0 22px #e0a53a, 0 0 110px 60px rgba(255,240,170,0.9)" : undefined }}>{cena1(a - DURACAO)}</div>
  </>;
};

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: orando },
  { de: C.porta, cam: push(1.0, 1.05, 960, 540, 940, 520), cena: porta },
  { de: C.mao, cam: (a) => camEntre(a, D(M.voce - 0.05), D(M.voce - 0.05) + 1.4, [1.0, 960, 540], [1.06, 980, 520]), cena: maos },
  { de: C.longe, cam: push(1.0, 1.04, 960, 540, 1080, 560), cena: vindo },
  { de: C.perto, cam: push(1.0, 1.06, 960, 540, 1000, 540), cena: perto },
  { de: C.rafa, cam: push(1.0, 1.04, 960, 540, 1080, 520), cena: rafa },
  { de: C.fone, cena: fone },
  { de: C.fim, cena: fim },
];
export const APOIO_7: Ap[] = [
  { t: INI.final + 0.05, txt: "ELE: *ORANDO* POR VOCÊ" }, { t: M.arr - 0.05, txt: "*ARRUMANDO* O SEU LUGAR" }, { t: M.seg - 0.05, txt: "O PESO QUE VOCÊ *NÃO AGUENTA*" },
  { t: M.jesus - 0.05, txt: "JESUS NÃO TÁ *LONGE*" }, { t: M.ele - 0.05, txt: "OCUPADO COM *VOCÊ*" }, { t: M.manda - 0.05, txt: "MANDA PRA QUEM *PRECISA*", ate: C.fone - 0.08 },
];
export const SFX_7: Sfx[] = [
  { t: INI.final + 0.1, sfx: "coral_brilho", forca: 0.45 }, { t: C.porta, sfx: "whoosh", forca: 0.3 }, { t: M.lugar - 0.1, sfx: "ding", forca: 0.35 }, { t: D(M.voce - 0.05), sfx: "luz", forca: 0.5 },
  { t: C.longe, sfx: "passaros", forca: 0.3 }, { t: M.ocup, sfx: "coracao", forca: 0.45 }, { t: M.acha - 0.25, sfx: "pop", forca: 0.4 }, { t: M.deus - 0.1, sfx: "luz", forca: 0.3 },
  { t: C.fone, sfx: "whoosh", forca: 0.35 }, { t: TD0, sfx: "caneta", forca: 0.3 }, { t: ENV, sfx: "pop", forca: 0.45 }, { t: REP, sfx: "ding", forca: 0.5 }, { t: C.fim, sfx: "whoosh", forca: 0.45 },
];
