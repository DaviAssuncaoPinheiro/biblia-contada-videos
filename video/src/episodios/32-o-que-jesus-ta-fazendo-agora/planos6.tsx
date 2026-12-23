// Ep. 32 — PARTE 6, item 4 "DE PÉ" (I4–I4g): os pés na nuvem · BEM-VINDO · sentado à direita (Hb 10:12) · PRONTO · Estêvão e a gente com raiva ·
// o céu aberto e Jesus DE PÉ (At 7:56) · o trono vazio · o abraço · "perdoa eles" · Saulo → Paulo · a vó chegando.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Cruz31 } from "../31-os-livros-que-deus-tem/kit31";
import { boca, D, INI, k01, lerp, lerpP, Ov, Plano, Ps, Pt, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, Capas32, Ceu32, CeuAberto32, ChaoNuvem, ESTEVAO32, FundoRaios, IDOSA32, J27, JESUS2, PAULO30, Placa, PortaCeu, PortaRetrato30, Ref26, SAULO32, Trono32 } from "./kit32";
import { JesusTrono32 } from "./planos1";
import { Barra6, Braco6, Bravo6, Carimbo6, Carta6, CeuLuz6, Cidade6, Mala6, Mirante6, Patio6, Pe6, Selo6 } from "./elenco6";

const s_ = Math.sin, abs = Math.abs, L = J27.stroke as string;
const M = {
  apar: w("I4", "aparece"), pe: w("I4", "pé"),
  esp: w("I4b", "esperando"), chega: w("I4b", "chega"),
  biblia: w("I4c", "Bíblia"), sent: w("I4c", "sentado"), sent2: w("I4c", "Sentado", 2), cruz: w("I4c", "cruz"), pronto: w("I4c", "pronto"),
  mas: w("I4d", "Mas"), dif: w("I4d", "diferente"), est: w("I4d", "Estêvão"), meio: w("I4d", "meio"), raiva: w("I4d", "raiva"), so: w("I4d", "só"), falou: w("I4d", "falou"), jes: w("I4d", "Jesus"),
  cima: w("I4e", "cima"), falou2: w("I4e", "falou"), eu: w("I4e", "eu"), ceu: w("I4e", "céu"), dpe: w("I4e", "pé"), atos: w("I4e", "Atos"),
  de2: w("I4f", "De"), abib: w("I4f", "A"), expl: w("I4f", "explica"), mas2: w("I4f", "Mas"), lev: w("I4f", "levantou"), pra: w("I4f", "pra"), receb: w("I4f", "Estêvão"),
  est2: w("I4f2", "Estêvão"), perd: w("I4f2", "Que", 2), e2: w("I4f2", "E", 2), tinha: w("I4f2", "tinha"), olh: w("I4f2", "olhando"), saulo: w("I4f2", "Saulo"), que3: w("I4f2", "Que", 3), virou: w("I4f2", "virou"), paulo: w("I4f2", "Paulo"),
  alg: w("I4g", "alguém"), ama: w("I4g", "ama"), foi: w("I4g", "foi"), essa: w("I4g", "essa"), nao: w("I4g", "não"), vazio: w("I4g", "vazio"),
};
const C = {
  p1: INI.i4, p2: D(T.I4b - 0.08), p3: D(T.I4c - 0.08), p4: D(M.sent - 0.06), p5: D(M.sent2 - 0.08), p6: D(M.mas - 0.08), p7: D(M.est - 0.08), p8: D(M.meio - 0.15), p9: D(M.so - 0.06),
  p10: D(T.I4e - 0.08), p11: D(M.eu - 0.1), p12: D(M.atos - 0.08), p13: D(T.I4f - 0.08), p14: D(M.abib - 0.06), p15: D(M.mas2 - 0.06), p16: D(M.pra - 0.1),
  p17: D(M.est2 - 0.05), p18: D(M.e2 - 0.14), p19: D(M.olh - 0.35), p20: D(M.que3 - 0.05), p21: D(M.alg - 0.06), p22: D(M.essa - 0.06),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — trono de lado: os pés descem e tocam a nuvem
const c1 = (a: number) => {
  const desce = Easing.in(Easing.quad)(k01(a, M.apar, M.pe)), toca = a >= M.pe;
  const fy = lerp(650, 862, desce) - (a < M.apar ? 10 * s_(a * 4) : 0), fx = lerp(1180, 990, desce);
  return <V>
    <Ceu32 a={a} y={2000} quente /><Luz x={1350} y={350} rx={700} ry={600} />
    <g filter="url(#t2)">
      {/* trono de perfil: encosto, braço enrolado, assento e dois degraus de ouro */}
      <g transform="translate(-170 -50)">
      <path d="M1640 560 L1640 -80 Q1640 -160 1740 -160 Q1840 -160 1840 -40 L1830 560 Z" fill="#fffaf0" {...J27} strokeWidth={9} /><path d="M1682 500 L1682 -30 Q1684 -90 1740 -90 Q1796 -90 1796 -20 L1790 500 Z" fill="#f6d27a" {...J27} strokeWidth={6} /><circle cx={1736} cy={-168} r={40} fill="#f2c94c" {...J27} strokeWidth={6} />
      <path d="M1420 370 L1660 370 L1660 450 L1420 450 Q1360 444 1366 400 Q1376 366 1420 370 Z" fill="#f2c94c" {...J27} strokeWidth={8} /><circle cx={1416} cy={410} r={18} fill="#fbe7a0" {...J27} />
      <path d="M1440 450 L1490 450 L1500 640 L1450 640 Z" fill="#fffaf0" {...J27} strokeWidth={7} />
      <path d="M1370 630 L1920 630 L2000 690 L1370 690 Z" fill="#fbe7a0" {...J27} strokeWidth={8} />
      <path d="M1290 690 L2100 690 L2100 810 L1290 810 Z" fill="#f6dc8e" {...J27} strokeWidth={8} />
      <path d="M1220 810 L2100 810 L2100 1000 L1220 1000 Z" fill="#eccb72" {...J27} strokeWidth={8} />
      <path d="M1320 750 L2040 750 M1260 880 L2040 880" stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" />
      </g>
    </g>
    <ChaoNuvem y={905} a={a} />
    <g filter="url(#t2)">
      {/* pé de trás, ainda no degrau */}
      <g transform="translate(1360 625) scale(1.12)"><Pe6 /></g><g transform="translate(1380 475) scale(1.05)"><Barra6 a={a} /></g>
      {/* pé da frente, descendo */}
      <g transform={`translate(${fx} ${fy}) rotate(${lerp(-12, 0, desce)}) scale(1.4)`}><Pe6 /></g><g transform={`translate(${fx + 24} ${fy - 186}) scale(1.22)`}><Barra6 a={a} bal={10 * (1 - desce)} /></g>
      <Ov id="p6a" a={a} k={1} x={lerp(360, 430, suave(a, M.apar, M.pe))} y={1180} s={2.6} expr={toca ? "ri" : "surpresa"} vira={0.7} olho={[22, lerp(-8, 8, desce)]} incl={lerp(2, 11, desce)} pulo={toca ? 24 * abs(s_((a - M.pe) * 9)) * Math.exp(-2.5 * (a - M.pe)) : 0} maoE={toca ? [-60, -176] : [-40, -104]} maoD={toca ? [66, -184] : [118, -132]} />
    </g>
    {toca && <g fill="none" stroke="#e8ad35" strokeLinecap="round">{[0, 0.14, 0.28].map((d) => { const p = k01(a, M.pe + d, M.pe + d + 0.6); return p > 0 && p < 1 && <ellipse key={d} cx={fx - 40} cy={875} rx={120 + 420 * p} ry={28 + 80 * p} strokeWidth={14 * (1 - p)} />; })}</g>}
    <Poeira a={a} de={M.pe} x={fx - 40} y={880} s={1.7} />
    <Brilhos a={a} pts={toca ? [[730, 760, 36], [1300, 870, 28], [700, 880, 24], [800, 400, 30]] : [[900, 300, 24], [1200, 200, 30]]} />
  </V>;
};
// ---------------------------------------------------------------- P2 — a porta aberta: ele abre os braços; a ovelha segura BEM-VINDO
const c2 = (a: number) => { const q = Easing.out(Easing.back(1.3))(k01(a, M.esp - 0.1, M.esp + 0.45)), pula = a > M.chega - 0.05 ? 26 * abs(s_((a - M.chega) * 8)) * Math.exp(-2 * Math.max(0, a - M.chega)) : 0; return <V>
  <Ceu32 a={a} y={950} quente />
  <g filter="url(#t2)">
    <g transform="translate(1330 1010) scale(1.04)"><PortaCeu a={a} abre={Easing.out(Easing.cubic)(k01(a, C.p2 - 0.1, C.p2 + 0.8))} /></g>
    <Ps id="p6b" a={a} k={2} x={1330} y={1090} s={2.5} {...JESUS2} expr="sorri" vira={-0.4} incl={-3 + 1.5 * s_(a * 2)} maoE={lerpP([-30, -150], [-126, -214], q)} maoD={lerpP([30, -150], [126, -214], q)} />
    <Ov id="p6b2" a={a} k={1} x={450} y={1095} s={2.55} expr={a > M.chega ? "ri" : "feliz"} vira={0.45} olho={[16, -6]} pulo={pula / 2.55} incl={3 * s_(a * 2.4)} maoE={[-112, -96]} maoD={[112, -96]}
      objFrente={<g transform={`translate(0 -88) rotate(${2.5 * s_(a * 2.4)})`}><path d="M-112 -34 L112 -38 L116 36 L-108 40 Z" fill="#dcae74" {...J27} strokeWidth={4} /><path d="M-102 -26 L103 -29 L106 27 L-99 31 Z" fill="#fffaf0" {...J27} strokeWidth={2.4} /><text y={13} fontFamily={FONTE.titulo} fontSize={40} fill="#c8392b" textAnchor="middle">BEM-VINDO</text>{[-112, 114].map((x) => <circle key={x} cx={x} cy={0} r={13} fill="#8a5631" stroke={L} strokeWidth={4} />)}</g>} />
  </g>
  <Brilhos a={a} pts={[[820, 320, 34], [1850, 420, 32], [860, 760, 26], [1800, 840, 28]]} />
</V>; };
// ---------------------------------------------------------------- P3 — quase sempre: sentado (a ovelha senta junto, com chazinho). Hb 10:12
const c3 = (a: number) => <V>
  <Ceu32 a={a} y={950} />
  <g filter="url(#t2)">
    <g transform="translate(1300 1080) scale(1.28)"><JesusTrono32 id="p6c" a={a} expr="sorri" vira={-0.35} /></g>
    <g transform="translate(350 1010)">{[[-150, 20, 80], [0, 40, 104], [160, 22, 78]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffdf6" stroke={L} strokeWidth={5} />)}<rect x={-220} y={38} width={440} height={200} fill="#fffdf6" /></g>
    <Ov id="p6c2" a={a} k={1} x={350} y={990} s={2.3} sentada expr={a > M.biblia + 0.8 ? "doce" : "feliz"} vira={0.6} olho={[20, -10]} incl={4 * s_(a * 1.8)} maoE={[-20, -98]} maoD={[44, -84 - 8 * suave(a, M.biblia, M.biblia + 0.5)]}
      objD={<g transform="translate(-4 -18)"><path d="M-24 -14 L24 -14 Q24 22 0 22 Q-24 22 -24 -14 Z" fill="#7fa3c4" {...J27} strokeWidth={3.6} /><path d="M24 -8 q18 2 2 20" fill="none" {...J27} strokeWidth={3.6} /><path d={`M-8 -24 q-8 -10 0 -18 t0 -18 M10 -24 q-8 -10 0 -18`} fill="none" stroke={L} strokeWidth={2.6} opacity={0.5} strokeLinecap="round" transform={`translate(${3 * s_(a * 5)} 0)`} /></g>} />
  </g>
  <Ref26 x={780} y={340} txt="HB 10:12" s={1.3 * salta(a, M.biblia - 0.05, 0.3)} rot={-4} />
</V>;
// ---------------------------------------------------------------- P4 — sentado à DIREITA da glória
const c4 = (a: number) => <V>
  <Ceu32 a={a} y={950} quente />
  <g transform="translate(560 430)"><Luz x={0} y={0} rx={520} ry={520} o={1} cor="#fffdf0" />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + a * 7})`} d="M0 0 L-44 -620 L44 -620 Z" fill="#fffbe6" opacity={0.75} />)}<circle r={150 + 8 * s_(a * 3)} fill="#fffdf4" filter="url(#bri2)" /></g>
  <ChaoNuvem y={950} a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1370 1080) scale(1.26)"><JesusTrono32 id="p6d" a={a} expr="sorri" vira={-0.8} /></g>
    <Ov id="p6d2" a={a} k={1} x={390} y={1180} s={2.35} expr="doce" vira={0.6} olho={[18, -22]} incl={-6 + 2 * s_(a * 2)} maoE={[-14, -112]} maoD={[14, -112]} />
  </g>
  <Brilhos a={a} pts={[[300, 420, 34], [850, 260, 40], [760, 720, 26], [1830, 330, 30]]} />
</V>;
// ---------------------------------------------------------------- P5 — a cruz vazia, sol atrás; a ovelha carimba PRONTO
const c5 = (a: number) => { const H = M.pronto, ida = Easing.in(Easing.quad)(k01(a, H - 0.42, H)), volta = suave(a, H + 0.07, H + 0.3); const ox = lerp(330, 710, ida) - 420 * volta; return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe2ee" />
  <g transform="translate(820 420)"><Luz x={0} y={0} rx={520} ry={430} />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + a * 6})`} d="M0 0 L-30 -640 L30 -640 Z" fill="#ffe9a0" opacity={0.6} />)}<circle r={210} fill="#ffdf7a" stroke={L} strokeWidth={5} /></g>
  <Nuvem2 x={1280 + 16 * s_(a * 0.5)} y={200} s={0.9} />
  <Morro2 id="p6e1" longe d="M-200 800 Q300 620 800 730 Q1400 600 2120 760 L2120 1300 L-200 1300 Z" cor="#c9dcae" />
  <Morro2 id="p6e2" d="M-200 960 Q820 760 1900 940 L2120 960 L2120 1300 L-200 1300 Z" cor="#a9c77f" />
  <Flores2 pts={[[640, 900], [1030, 910], [1180, 980], [180, 1010]]} /><Tufos pts={[[720, 880], [960, 870], [1760, 1010]]} />
  <g filter="url(#t2)">
    <g transform="translate(820 880) scale(1.4)"><Cruz31 /></g>
    <Ps id="p6e" a={a} k={2} x={1520} y={1270} s={2.85} {...JESUS2} expr="sorri" vira={-0.6} incl={-4 + 1.5 * s_(a * 2)} maoE={[-122, -226 + 3 * s_(a * 3)]} maoD={[10, -172]} />
    {a >= H && <g transform={`translate(1060 750) rotate(-6) scale(${1 + 0.35 * (1 - k01(a, H, H + 0.1))})`}><Selo6 /></g>}
    <Ov id="p6e3" a={a} k={1} x={ox} y={1160} s={2.35} expr={a > H ? "ri" : "firme"} vira={0.6} olho={[20, -6]} ss={amassa(a, [H], 0.1, 0.3)} incl={lerp(0, 8, ida) - 8 * volta} maoE={[-70, -80]} maoD={a < H - 0.42 ? [108, -176] : a < H + 0.07 ? lerpP([108, -200], [132, -112], ida) : lerpP([132, -112], [96, -180], volta)} objD={<Carimbo6 />} />
  </g>
  <Impacto a={a} de={H} x={1060} y={750} r={360} n={14} />
</V>; };
// ---------------------------------------------------------------- P6 — um dia diferente: ele se debruça pra olhar
const c6 = (a: number) => { const at = suave(a, M.dif - 0.2, M.dif + 0.25); return <V>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe2ee" /><Luz x={1400} y={300} rx={760} ry={520} />
  <Nuvem2 x={420 + 24 * s_(a * 0.5)} y={360} s={1.0} /><Nuvem2 x={840} y={180} s={0.7} />
  <path d="M250 1300 L820 420 L1000 440 L760 1300 Z" fill="#fff6cf" opacity={0.45 + 0.35 * at} />
  <Cidade6 />
  <g filter="url(#t2)">
    <Ps id="p6f" a={a} k={2} x={1470} y={lerp(1190, 1170, at)} s={2.95} {...JESUS2} expr={a > M.dif ? "calmo" : "sorri"} vira={-0.85} rot={lerp(-3, -9, at)} incl={-8} maoE={[-118, -156]} maoD={[30, -150]} />
    <Ov id="p6f2" a={a} k={1} x={930} y={880} s={1.75} expr={a > M.dif ? "surpresa" : "feliz"} vira={-0.8} olho={[-22, 16]} rot={lerp(-6, -15, at)} incl={-8} maoE={[-116, -96]} maoD={[-20, -84]} />
  </g>
  <Mirante6 a={a} />
</V>; };
// ---------------------------------------------------------------- P7 — Estêvão sozinho; a ovelha encosta na perna
const c7 = (a: number) => { const ch = Easing.out(Easing.quad)(k01(a, M.est + 0.6, C.p8 + 0.2)); return <V>
  <Patio6 a={a} />
  <Luz x={980} y={420} rx={340} ry={520} o={0.55} />
  <g filter="url(#t2)">
    <Bravo6 id="p6g1" a={a} i={0} x={lerp(-260, 150, ch)} y={1110} s={2.1} vira={0.7} />
    <Bravo6 id="p6g2" a={a} i={1} x={lerp(2180, 1760, ch)} y={1110} s={2.1} vira={-0.7} />
    <Ps id="p6g" a={a} k={2} x={1000} y={1210} s={2.9} {...ESTEVAO32} expr="calmo" vira={lerp(-0.5, 0.5, suave(a, M.est + 0.2, M.est + 1.1))} maoE={[-70, -132]} maoD={[70, -132]} />
    <Ov id="p6g3" a={a} k={1} x={lerp(520, 690, suave(a, C.p7, C.p7 + 0.5))} y={1110} s={2.05} expr="firme" vira={0.5} olho={[18, -12]} rot={8 * suave(a, C.p7 + 0.35, C.p7 + 0.7)} maoE={[-60, -82]} maoD={[118, -110]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P8 — no meio de um monte de gente com raiva
const FUNDO: [number, number, number][] = [[250, 0, 1], [590, 2, 2], [1330, 3, 3], [1690, 1, 0]];
const FRENTE: [number, number, number][] = [[110, 1, 1], [430, 3, 0], [1500, 0, 2], [1820, 2, 3]];
const c8 = (a: number) => <V>
  <Patio6 a={a} />
  <Luz x={960} y={470} rx={260} ry={470} o={0.7} />
  <g filter="url(#t2)">
    {FUNDO.map(([x, , i], n) => <Bravo6 key={n} id={`p6h${n}`} a={a} i={i} x={x} y={990} s={1.85} vira={x < 960 ? 0.7 : -0.7} />)}
    <Ps id="p6h" a={a} k={2} x={960} y={1160} s={2.6} {...ESTEVAO32} expr="olhos-fechados" vira={0} incl={2 * s_(a * 1.6)} maoE={[-14, -184]} maoD={[14, -184]} />
    <Ov id="p6h9" a={a} k={1} x={750} y={1150} s={1.7} expr="firme" vira={0.4} olho={[14, -16]} rot={9} maoE={[-70, -96]} maoD={[120, -110]} />
    {FRENTE.map(([x, , i], n) => <Bravo6 key={n} id={`p6h${n + 4}`} a={a} i={i + (n % 2)} x={x} y={1290} s={2.3} vira={x < 960 ? 0.75 : -0.75} />)}
  </g>
</V>;
// ---------------------------------------------------------------- P9 — só porque ele falou de Jesus
const c9 = (a: number) => <V>
  <Patio6 a={a} />
  <Luz x={720} y={430} rx={420} ry={520} o={0.6} />
  <g filter="url(#t2)">
    <Bravo6 id="p6i1" a={a} i={2} x={1880} y={1130} s={2.2} vira={-0.8} />
    <Bravo6 id="p6i2" a={a} i={0} x={60} y={1130} s={2.2} vira={0.8} />
    <Ps id="p6i" a={a} k={2} x={730} y={1400} s={3.35} {...ESTEVAO32} expr={a > M.falou && a < M.jes + 0.5 ? "fala" : "sorri"} boca={boca(a, "I4d")} vira={0.35} incl={-3 + 2 * s_(a * 2)} maoE={[-24, -162]} maoD={[118, -196 + 5 * s_(a * 5)]} />
    <Ov id="p6i3" a={a} k={1} x={1470} y={1140} s={2.1} expr={a > M.jes ? "ri" : "doce"} vira={-0.6} olho={[-18, -16]} pulo={a > M.jes ? 22 * abs(s_((a - M.jes) * 8)) : 0} maoE={[-112, -176]} maoD={[50, -90]} />
  </g>
  <Balao x={1310} y={330} w={620} h={250} tam={172} txt={["*JESUS!*"]} ponta={[962, 500]} s={salta(a, M.falou - 0.1, 0.28)} />
</V>;
// ---------------------------------------------------------------- P10 — ele olhou pra cima: a luz no rosto
const c10 = (a: number) => { const u = suave(a, M.cima - 0.45, M.cima + 0.2); return <V>
  <Patio6 a={a} />
  <g filter="url(#t2)" opacity={0.55}><Bravo6 id="p6j1" a={a} i={1} x={120} y={1000} s={1.6} vira={0.7} /><Bravo6 id="p6j2" a={a} i={3} x={1830} y={1000} s={1.6} vira={-0.7} /></g>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd98a" opacity={0.3 * u} />
  <path d="M1720 -200 L2120 -200 L1020 760 L560 560 Z" fill="#fff6cf" opacity={0.5 * u} />
  <Luz x={840} y={420} rx={300} ry={320} o={0.8 * u} cor="#fffbe6" />
  <g filter="url(#t2)">
    <Ps id="p6j" a={a} k={2} x={790} y={1760 - 14 * u} s={4.1} {...ESTEVAO32} expr={a > M.cima + 0.25 ? (a > M.falou2 ? "fala" : "espanto") : "calmo"} boca={boca(a, "I4e")} vira={0.55 * u} incl={lerp(2, -10, u)} maoE={[-70, -128]} maoD={[70, -128]} />
    <Ov id="p6j3" a={a} k={1} x={1450} y={1190} s={2.45} expr={a > M.cima ? "surpresa" : "doce"} vira={lerp(-0.6, 0.5, u)} olho={[lerp(-20, 16, u), lerp(-4, -22, u)]} incl={lerp(0, -8, u)} maoE={[-20, -112]} maoD={[20, -112]} />
  </g>
  <Brilhos a={a} pts={u > 0.5 ? [[1270, 260, 40], [1620, 520, 28], [420, 380, 30]] : []} />
</V>; };
// ---------------------------------------------------------------- P11 — GOLPE: o céu aberto e Jesus DE PÉ
const HC = M.ceu - 0.04;
const c11 = (a: number) => { const k = a < HC ? 0.07 * suave(a, C.p11, HC) : lerp(0.07, 1, Easing.out(Easing.back(1.4))(k01(a, HC, HC + 0.5))); const q = suave(a, M.dpe - 0.3, M.dpe + 0.3); return <V>
  <Ceu32 a={a} y={1010} quente />
  <g transform="translate(1210 468)"><g filter="url(#t2)"><CeuAberto32 id="p6k0" a={a} k={Math.min(1, k)} s={1.75}><ellipse cy={20} rx={190} ry={250} fill="#ffe9a0" opacity={0.8} filter="url(#bri2)" />
    <Ps id="p6k" a={a} k={2} x={0} y={214} s={1.1} {...JESUS2} expr="sorri" vira={-0.35} incl={-3} maoE={lerpP([-70, -140], [-112, -196], q)} maoD={lerpP([70, -140], [112, -196], q)} />
  </CeuAberto32></g></g>
  <g filter="url(#t2)">
    <Ps id="p6k2" a={a} k={3} x={290} y={1390} s={2.45} {...ESTEVAO32} expr={a > HC ? "sorri" : "calmo"} vira={0.8} incl={-9} maoE={[-60, -150]} maoD={a > HC ? [120, -250] : [70, -132]} />
    <Ov id="p6k3" a={a} k={1} x={700} y={1160} s={1.75} expr={a > HC ? "surpresa" : "doce"} vira={0.7} olho={[22, -22]} incl={-9} pulo={a > HC ? 50 * abs(s_((a - HC) * 7)) * Math.exp(-2 * (a - HC)) : 0} maoE={a > HC ? [-90, -180] : [-20, -110]} maoD={a > HC ? [96, -188] : [20, -110]} />
  </g>
  {a >= HC && <Impacto a={a} de={HC} x={1210} y={468} r={620} n={16} />}
  <Placa x={440} y={385} w={600} rot={-4} linhas={[["DE *PÉ*", 190]]} s={salta(a, M.dpe - 0.08, 0.24)} />
  <Brilhos a={a} pts={a > HC ? [[560, 130, 34], [1850, 160, 40], [1820, 850, 30], [960, 920, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- P12 — Atos 7:56: o rosto dele, de pé
const c12 = (a: number) => <V>
  <Ceu32 a={a} y={1040} quente />
  <g transform="translate(1180 660)"><g filter="url(#t2)"><CeuAberto32 id="p6l0" a={a} s={2.45}><ellipse cy={-40} rx={170} ry={200} fill="#ffe9a0" opacity={0.85} filter="url(#bri2)" />
    <Ps id="p6l" a={a} k={2} x={0} y={268} s={1.08} {...JESUS2} expr="sorri" vira={-0.4} incl={-5 + 1.5 * s_(a * 1.8)} maoE={[-84, -176]} maoD={[84, -176]} />
  </CeuAberto32></g></g>
  <g filter="url(#t2)"><Ov id="p6l2" a={a} k={1} x={300} y={1230} s={2.35} expr="doce" vira={0.7} olho={[22, -18]} incl={-5 + 2 * s_(a * 2)} maoE={[-14, -112]} maoD={[14, -112]} /></g>
  <Ref26 x={430} y={400} txt="ATOS 7:56" s={1.35 * salta(a, M.atos - 0.02, 0.3)} rot={-4} />
</V>;
// ---------------------------------------------------------------- P13 — de pé: o trono fica vazio
const c13 = (a: number) => { const t = M.de2 + 0.02, u = Easing.out(Easing.back(1.3))(k01(a, t, t + 0.42)); return <V>
  <Ceu32 a={a} y={950} quente />
  <g filter="url(#t2)">
    <g transform="translate(1220 1070) scale(1.22)"><JesusTrono32 id="p6m" a={a} expr="sorri" sobe={a < t ? 0 : u} vira={-0.45} /></g>
    <Ov id="p6m2" a={a} k={1} x={lerp(720, 400, suave(a, t, t + 0.5))} y={1190} s={2.4} expr="surpresa" vira={0.7} olho={[22, -18]} pulo={a > t && a < t + 0.5 ? 34 * s_(Math.PI * (a - t) / 0.5) : 0} maoE={[-84, -170]} maoD={[90, -180]} />
  </g>
  <Brilhos a={a} pts={a > t ? [[760, 330, 38], [1720, 300, 36], [1760, 760, 28]] : []} />
</V>; };
// ---------------------------------------------------------------- P14 — a Bíblia não explica por quê
const c14 = (a: number) => { const k = suave(a, M.abib + 0.15, M.expl + 0.5); return <V>
  <Ceu32 a={a} y={960} />
  <g filter="url(#t2)">
    <Ps id="p6n" a={a} k={2} x={1540} y={1290} s={2.9} {...JESUS2} expr="sorri" vira={-0.55} incl={-5 + 2 * s_(a * 2)} maoE={[-112, -218]} maoD={[34, -160]} />
    <g transform={`translate(950 ${530 + 7 * s_(a * 2.2)}) rotate(-2)`}>
      <path d="M-300 -350 L296 -362 L308 352 L-290 366 Z" fill="#6b3f24" {...J27} strokeWidth={8} /><path d="M-276 -332 L274 -342 L284 334 L-268 346 Z" fill="#fbf1d6" {...J27} strokeWidth={5} />
      {[-270, -220, 220, 270].map((y, i) => <path key={y} d={`M-216 ${y} L${i % 2 ? 130 : 214} ${y - 4}`} stroke={L} strokeWidth={9} strokeLinecap="round" opacity={0.3} />)}
      <path d="M-104 -80 C-110 -190 -10 -210 50 -180 C130 -130 100 -36 30 -4 C0 14 -2 42 0 80" fill="none" stroke="#c8392b" strokeWidth={54} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 2`} />
      {k > 0.97 && <circle cy={162} r={34} fill="#c8392b" />}
    </g>
    <Ov id="p6n2" a={a} k={1} x={400} y={1150} s={2.35} expr={a > M.expl ? "surpresa" : "firme"} vira={0.6} olho={[22, -12]} incl={-4 + 9 * s_(a * 2.4)} maoE={[-56, -150]} maoD={[124, -150]}
      objD={<g transform={`rotate(${-14 + 8 * s_(a * 3)})`}><path d="M2 -4 L30 -34" stroke={L} strokeWidth={17} strokeLinecap="round" /><path d="M2 -4 L30 -34" stroke="#a86b3c" strokeWidth={8} strokeLinecap="round" /><circle cx={54} cy={-60} r={36} fill="#cfe8f2" opacity={0.75} /><circle cx={54} cy={-60} r={36} fill="none" stroke={L} strokeWidth={9} /><path d="M36 -72 q8 -14 24 -14" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P15 — ele levantou… e vem andando
const c15 = (a: number) => { const u = suave(a, C.p15, C.p16 + 0.2), ab = suave(a, M.lev - 0.2, M.lev + 0.6), pass = abs(s_(a * 5.4)); return <V>
  <CeuLuz6 a={a} cx={120} cy={560} y={950} />
  <g filter="url(#t2)">
    <g transform="translate(1660 1000) scale(0.92)"><Trono32 parte="fundo" a={a} /><Trono32 parte="frente" /></g>
    <g transform="translate(190 900)"><Luz x={0} y={-160} rx={150} ry={210} o={1} cor="#fffdf0" /><Ps id="p6o2" a={a} k={4} x={lerp(-60, 60, u)} y={0 - 8 * pass} s={1.15} {...ESTEVAO32} expr="sorri" vira={0.8} maoE={[-90, -180]} maoD={[104, -200]} /></g>
    <Ps id="p6o" a={a} k={2} x={lerp(1420, 1100, u)} y={lerp(1140, 1240, u) - 12 * pass * (1 - ab * 0.5)} s={lerp(2.35, 2.95, u)} {...JESUS2} expr="sorri" vira={-0.75} incl={-3} maoE={lerpP([-60, -128], [-126, -208], ab)} maoD={lerpP([60, -128], [120, -210], ab)} />
    <Ov id="p6o3" a={a} k={1} x={lerp(760, 520, u)} y={1150 - 16 * abs(s_(a * 7))} s={1.95} expr="ri" vira={lerp(0.6, -0.7, ab)} olho={[lerp(20, -20, ab), -10]} maoE={[-118, -150]} maoD={[60, -80]} />
  </g>
  <Brilhos a={a} pts={[[420, 420, 30], [340, 760, 26], [800, 250, 34], [1850, 200, 28]]} />
</V>; };
// ---------------------------------------------------------------- P16 — pra receber Estêvão: o abraço
const AB = M.receb - 0.06;
const c16 = (a: number) => {
  const corre = Easing.out(Easing.quad)(k01(a, C.p16 - 0.15, AB)), h = Easing.out(Easing.cubic)(k01(a, AB - 0.12, AB + 0.3)), aperta = 1 + 0.012 * s_(Math.max(0, a - AB) * 3);
  const ex = lerp(200, 780, corre), ey = lerp(1340, 1470, corre) - (a < AB ? 70 * abs(s_(corre * Math.PI * 3)) : 0), es = lerp(2.4, 2.6, corre);
  const jE: Pt = lerpP([-124, -232], [-112, -140], h), jD: Pt = lerpP([124, -232], [-91, -96], h);
  return <V>
    <CeuLuz6 a={a} cx={1080} cy={470} y={950} />
    <g transform="translate(1080 470)" opacity={0.7}>{a >= AB && <g transform={`scale(${salta(a, AB, 0.6, 1.2)})`}>{Array.from({ length: 18 }, (_, i) => <path key={i} transform={`rotate(${i * 20 - a * 6})`} d="M0 0 L-34 -900 L34 -900 Z" fill="#fffbe6" />)}</g>}</g>
    <g filter="url(#t2)">
      <Ps id="p6p" a={a} k={2} x={1190} y={1280} s={3.2 * aperta} {...JESUS2} expr={h > 0.6 ? "olhos-fechados" : "sorri"} vira={lerp(-0.7, -0.35, h)} incl={lerp(-3, -11, h)} maoE={jE} maoD={jD} />
      <Ps id="p6p2" a={a} k={3} x={ex} y={ey} s={es} rot={lerp(7, 9, h)} {...ESTEVAO32} expr={a < AB + 0.15 ? "sorri" : "olhos-fechados"} vira={lerp(0.8, 0.3, h)} incl={lerp(0, 9, h)} maoE={lerpP([-30, -270], [-40, -150], h)} maoD={lerpP([124, -250], [104, -214], h)} />
      {h > 0.55 && <g transform={`translate(1190 1280) scale(${3.2 * aperta})`}><Braco6 l={1} mao={jD} /></g>}
      {h > 0.55 && <g transform="translate(742 908) rotate(62)"><ellipse rx={44} ry={36} fill="#ecbd96" stroke={L} strokeWidth={12} /><path d="M-6 -12 l34 2 M-8 6 l36 4" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g>}
      <Ov id="p6p3" a={a} k={1} x={360} y={1170} s={2.1} expr={a > AB + 0.25 ? "doce" : "ri"} vira={0.6} olho={[20, -14]} pulo={a < AB + 0.6 ? 36 * abs(s_((a - C.p16) * 7)) : 0} incl={lerp(0, 9, suave(a, AB + 0.3, AB + 0.9))} maoE={a > AB + 0.25 ? [26, -118] : [-100, -186]} maoD={a > AB + 0.25 ? [-26, -104] : [100, -186]} />
    </g>
    {a >= AB && <g>{Array.from({ length: 12 }, (_, i) => { const p = ((a - AB) * 0.22 + i / 12) % 1; return <circle key={i} cx={300 + ((i * 397) % 1500) + 24 * s_(a * 2 + i)} cy={900 - 760 * p} r={7 + (i % 3) * 4} fill="#fffdf0" stroke="#e8ad35" strokeWidth={3} opacity={Math.sin(Math.PI * p)} />; })}</g>}
    <Brilhos a={a} pts={[[640, 260, 40], [1640, 300, 46], [1760, 760, 30], [220, 460, 28], [1500, 120, 26]]} />
  </V>;
};
// ---------------------------------------------------------------- P17 — a última coisa que ele pediu
const c17 = (a: number) => { const ab = suave(a, C.p17, C.p17 + 0.8), ouve = suave(a, M.perd, M.perd + 0.5); return <V>
  <Patio6 a={a} />
  <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd98a" opacity={0.28} />
  <path d="M1500 -200 L1900 -200 L900 900 L400 700 Z" fill="#fff6cf" opacity={0.45} />
  <g filter="url(#t2)">
    <g transform="translate(1500 335)"><CeuAberto32 id="p6q0" a={a} s={0.84}><Ps id="p6q2" a={a} k={4} x={0} y={520} s={1.95} {...JESUS2} expr={a > M.perd + 0.3 ? "sorri" : "calmo"} vira={-0.7} incl={lerp(0, -9, ouve)} maoE={[-20, -158]} maoD={[30, -150]} /></CeuAberto32></g>
    <Ps id="p6q" a={a} k={2} x={610} y={1420} s={3.25} {...ESTEVAO32} expr={a > M.perd && a < M.perd + 1.6 ? "fala" : "olhos-fechados"} boca={boca(a, "I4f2")} vira={0.2} incl={-5 + 1.5 * s_(a * 1.7)} maoE={lerpP([-60, -128], [-110, -188], ab)} maoD={lerpP([60, -128], [104, -188], ab)} />
    <Ov id="p6q3" a={a} k={1} x={220} y={1170} s={1.95} expr="reza" vira={0.6} incl={6 + 2 * s_(a * 1.8)} maoE={[-10, -102]} maoD={[10, -102]} />
  </g>
  <Balao x={1270} y={730} w={600} h={330} tam={138} txt={["*PERDOA*", "ELES"]} ponta={[815, 560]} s={salta(a, M.perd - 0.06, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P18 — no meio deles, um rapaz
const c18 = (a: number) => <V>
  <Patio6 a={a} />
  <Luz x={1180} y={560} rx={230} ry={400} o={0.8 * suave(a, M.tinha - 0.2, M.tinha + 0.4)} />
  <g filter="url(#t2)">
    <g transform="translate(1180 900)"><Ps id="p6r" a={a} k={2} x={0} y={0} s={1.85} {...SAULO32} expr="firme" vira={-0.5} maoE={[-30, -150]} maoD={[30, -156]} /><g transform="translate(150 8) scale(0.95)"><Capas32 /></g></g>
    <Bravo6 id="p6r1" a={a} i={0} x={880} y={915} s={1.65} vira={-0.6} solta={suave(a, M.e2, M.e2 + 0.5)} />
    <Bravo6 id="p6r2" a={a} i={1} x={1520} y={915} s={1.65} vira={-0.7} />
    <Bravo6 id="p6r3" a={a} i={2} x={120} y={1270} s={2.35} vira={-0.3} />
    <Bravo6 id="p6r4" a={a} i={3} x={1830} y={1270} s={2.35} vira={-0.7} />
    <Ov id="p6r5" a={a} k={1} x={620} y={1150} s={1.95} expr={a > M.tinha ? "surpresa" : "firme"} vira={0.7} olho={[22, -10]} incl={4} maoE={[-60, -84]} maoD={a > M.tinha - 0.1 ? [170, -150] : [60, -90]} />
  </g>
</V>;
// ---------------------------------------------------------------- P19 — olhando tudo: Saulo
const c19 = (a: number) => <V>
  <Patio6 a={a} />
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe2ee" opacity={0.25} />
  <Luz x={1260} y={460} rx={380} ry={500} o={0.6} />
  <g filter="url(#t2)">
    <Ps id="p6s" a={a} k={2} x={1270} y={1610} s={3.7} {...SAULO32} expr={a > M.saulo - 0.3 ? "calmo" : "firme"} vira={lerp(0.2, -0.75, suave(a, C.p19, C.p19 + 0.6))} incl={lerp(0, -5, suave(a, M.saulo - 0.3, M.saulo + 0.2))} maoE={[-22, -152]} maoD={[26, -160]} />
    <g transform="translate(1760 1010) scale(1.5)"><Capas32 /></g>
    <Ov id="p6s2" a={a} k={1} x={430} y={1210} s={2.2} expr={a > M.saulo ? "surpresa" : "firme"} vira={0.7} olho={[22, -14]} incl={-3 + 2 * s_(a * 2)} maoE={[-58, -84]} maoD={[108, -168]} />
  </g>
  <Placa x={520} y={420} w={620} rot={-3} linhas={[["*SAULO*", 190]]} s={salta(a, M.saulo - 0.05, 0.24)} />
</V>;
// ---------------------------------------------------------------- P20 — virou… PAULO
const c20 = (a: number) => {
  const HP = M.paulo, g = k01(a, M.virou - 0.05, HP), giro = g > 0 && g < 1 ? Math.cos(g * g * Math.PI * 6) : 1, novo = g > 0.7, fl = Math.max(0, 1 - abs(a - HP + 0.06) / 0.3);
  return <V>
    <Patio6 a={a} />
    <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd98a" opacity={0.45 * suave(a, M.virou - 0.2, HP)} />
    <g transform="translate(1270 520)" opacity={suave(a, M.virou - 0.3, M.virou + 0.2)}><Luz x={0} y={0} rx={520} ry={520} />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5 + a * (novo ? 14 : 90)})`} d="M0 0 L-44 -900 L44 -900 Z" fill="#fff6cf" opacity={0.7} />)}</g>
    <g filter="url(#t2)">
      {novo
        ? <Ps id="p6t" a={a} k={2} x={1270} y={1480} s={3.3} ss={[Math.max(0.08, abs(giro)), 1]} {...PAULO30} expr="sorri" vira={-0.4} incl={-3 + 1.5 * s_(a * 2)} maoE={[-96, -200]} maoD={[92, -186]} objD={<Carta6 />} />
        : <Ps id="p6t0" a={a} k={2} x={1270} y={1480} s={3.3} ss={[Math.max(0.08, abs(giro)), 1]} {...SAULO32} expr={g > 0 ? "espanto" : "calmo"} vira={-0.5} maoE={[-70, -140]} maoD={[70, -140]} />}
      <Ov id="p6t2" a={a} k={1} x={440} y={1200} s={2.2} expr={a > HP - 0.15 ? "surpresa" : "firme"} vira={0.7} olho={[22, -14]} incl={a > HP ? -8 : 0} pulo={a > HP ? 34 * abs(s_((a - HP) * 8)) * Math.exp(-2.5 * (a - HP)) : 0} maoE={a > HP ? [-92, -176] : [-58, -84]} maoD={a > HP ? [96, -184] : [58, -90]} />
    </g>
    <Luz x={1270} y={620} rx={420} ry={520} o={0.9 * fl} cor="#fffdf0" />
    <Impacto a={a} de={HP} x={1270} y={560} r={430} n={14} />
    <Placa x={520} y={420} w={640} rot={-3} linhas={[["*PAULO*", 190]]} s={salta(a, HP - 0.04, 0.24)} />
    <Brilhos a={a} pts={a > HP ? [[860, 230, 38], [1700, 280, 42], [1760, 780, 30]] : []} />
  </V>;
};
// ---------------------------------------------------------------- P21 — alguém que você ama: a foto da vó
const Sala: React.FC<{ a: number }> = ({ a }) => <g><rect x={-200} y={-200} width={2320} height={1480} fill="#f8e2b6" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke="#f3d79c" strokeWidth={34} />)}
  <g filter="url(#t2)"><rect x={1420} y={150} width={400} height={480} fill="#bfe2ee" {...J27} strokeWidth={10} /><clipPath id="p6jan"><rect x={1425} y={155} width={390} height={470} /></clipPath><g clipPath="url(#p6jan)"><Sol2 x={1700} y={270} r={56} /><Nuvem2 x={1520 + 30 * s_(a * 0.7)} y={430} s={0.9} /></g><path d="M1620 150 L1620 630 M1420 390 L1820 390" stroke={L} strokeWidth={9} /><path d="M1390 630 L1850 630 L1860 668 L1380 668 Z" fill="#fffaf0" {...J27} strokeWidth={6} /><path d="M1390 130 Q1500 400 1380 680 L1330 680 L1330 130 Z M1850 130 Q1740 400 1860 680 L1910 680 L1910 130 Z" fill="#e2705a" {...J27} strokeWidth={6} /></g>
  <path d="M1420 660 L700 1100 L1300 1100 L1840 660 Z" fill="#fff6cf" opacity={0.45} /><rect x={-200} y={960} width={2320} height={320} fill="#d9a566" /><path d="M-200 960 L2120 960" stroke={L} strokeWidth={6} /></g>;
const c21 = (a: number) => { const s = suave(a, M.ama - 0.2, M.ama + 0.3); return <V>
  <Sala a={a} />
  <g filter="url(#t2)">
    <Bia id="p6u" a={a} k={2} x={1010} y={1295} s={3} expr={a > M.foi ? "sorri" : a > M.ama ? "olhos-fechados" : "calmo"} vira={-0.15} incl={lerp(3, -7, s) + s_(a * 1.6)} maoE={[-52, -176]} maoD={[52, -176]} />
    <g transform={`translate(1010 ${771 + 4 * s_(a * 1.8)}) rotate(-2)`}><PortaRetrato30 id="p6u0" s={0.98}>
      <rect x={-130} y={-160} width={260} height={320} fill="#cfe8ef" /><ellipse cy={-30} rx={110} ry={120} fill="#fff6d6" />
      <Ps id="p6u1" a={a} k={5} x={0} y={285} s={0.95} {...IDOSA32} expr="sorri" vira={0} maoE={[-60, -120]} maoD={[60, -120]} />
    </PortaRetrato30></g>
    {[-1, 1].map((l) => <circle key={l} cx={1010 + l * 152} cy={777} r={34} fill="#ecbd96" stroke={L} strokeWidth={10} />)}
    <Ov id="p6u2" a={a} k={1} x={420} y={1180} s={2.3} expr="doce" vira={0.7} olho={[22, -12]} incl={8 * suave(a, C.p21 + 0.3, C.p21 + 1) + 1.5 * s_(a * 1.8)} maoE={[-30, -96]} maoD={[112, -150]}
      objD={<g transform="rotate(12)"><path d="M0 8 Q-6 -30 0 -62" stroke="#6b9a5f" strokeWidth={8} fill="none" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={17 * Math.cos(r / 57.3)} cy={-72 + 17 * Math.sin(r / 57.3)} r={13} fill="#e2a0b8" stroke={L} strokeWidth={3} />)}<circle cy={-72} r={10} fill="#f2c94c" stroke={L} strokeWidth={3} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P22 — não chegou num lugar vazio: ele recebe, a ovelha leva a malinha
const c22 = (a: number) => {
  const t1 = M.nao + 0.55, anda = Easing.out(Easing.sin)(k01(a, C.p22 - 0.2, t1)), passo = a < t1 ? abs(s_(a * 7)) * (1 - anda * 0.6) : 0, dar = suave(a, t1 - 0.45, t1 + 0.15);
  return <V>
    <Ceu32 a={a} y={950} quente />
    <g filter="url(#t2)">
      <g transform="translate(600 1000) scale(0.98)"><PortaCeu a={a} /></g>
    </g>
    <Luz x={1180} y={600} rx={560} ry={480} o={0.55} />
    <g filter="url(#t2)">
      <Ps id="p6v" a={a} k={2} x={1420} y={1190} s={2.95} {...JESUS2} expr="sorri" vira={-0.6} incl={lerp(-2, -8, dar) + s_(a * 1.5)} maoE={lerpP([-124, -216], [-86, -172], dar)} maoD={lerpP([124, -216], [-6, -150], dar)} />
      <Ps id="p6v2" a={a} k={3} x={lerp(690, 1000, anda)} y={lerp(1070, 1140, anda) - 14 * passo} s={lerp(2.0, 2.45, anda)} {...IDOSA32} expr="sorri" vira={0.75} incl={3 * dar + s_(a * 1.7)} maoE={[-40, -160]} maoD={lerpP([70, -140], [88, -184], dar)} />
      {dar > 0.6 && <g transform="translate(1420 1190) scale(2.95)"><Braco6 l={-1} mao={[-86, -172]} /></g>}
      <Ov id="p6v3" a={a} k={1} x={lerp(230, 500, anda)} y={1085 - 22 * passo} s={2.0} expr={a > t1 ? "ri" : "feliz"} vira={0.7} olho={[20, -14]} incl={2 * s_(a * 2)} maoE={[-118, -96]} maoD={[86, -150]} objE={<g transform="rotate(4)"><Mala6 /></g>} />
    </g>
    <Brilhos a={a} pts={[[1010, 200, 38], [1820, 320, 34], [1800, 820, 28], [170, 420, 30], [1180, 900, 22]]} />
  </V>;
};

export const PLANOS_6: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.06, 960, 540, 1040, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1060, 540), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.04, 960, 540, 1040, 560), cena: c3 },
  { de: C.p4, cam: push(1.05, 1.0, 1100, 560, 960, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1100, 600), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 990, 500), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.07, 960, 540, 960, 580), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 930, 500), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 900, 500), cena: c10 },
  { de: C.p11, cam: (a) => camEntre(a, HC, HC + 1.6, [1.0, 960, 540], [1.05, 1020, 520]), tremor: (a) => tremor(a, [HC + 0.02], 12, 0.35), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04, 960, 540, 1100, 520), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 950, 540), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.1, 960, 540, 1090, 580), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 900, 540), cena: c17 },
  { de: C.p18, cam: (a) => camEntre(a, C.p18 + 0.2, C.p19, [1.0, 960, 540], [1.3, 1150, 600]), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.07, 960, 540, 1010, 580), cena: c21 },
  { de: C.p22, cam: (a) => camEntre(a, C.p22, M.vazio + 0.2, [1.0, 960, 540], [1.06, 1100, 540]), cena: c22 },
];
export const APOIO_6: Ap[] = [
  { t: w("I4", "quarta") - 0.05, txt: "A *QUARTA* COISA", ate: C.p2 - 0.06 },
  { t: M.sent - 0.02, txt: "À *DIREITA* DE DEUS", ate: C.p5 - 0.06 },
  { t: M.mas - 0.05, txt: "UM DIA *DIFERENTE*", ate: C.p7 - 0.06 },
  { t: M.est - 0.05, txt: "ESTÊVÃO FICOU *SOZINHO*", ate: C.p8 - 0.04 },
  { t: M.raiva - 0.3, txt: "NO MEIO DA *RAIVA*", ate: C.p9 - 0.06 },
  { t: T.I4e - 0.02, txt: "ELE OLHOU PRA *CIMA*", ate: C.p11 - 0.06 },
  { t: M.expl - 0.3, txt: "A BÍBLIA NÃO DIZ *POR QUÊ*", ate: C.p15 - 0.06 },
  { t: M.mas2 - 0.02, txt: "MUITA GENTE *ACREDITA*", ate: C.p16 - 0.06 },
  { t: M.tinha - 0.05, txt: "UM RAPAZ *OLHANDO TUDO*", ate: C.p19 + 0.5 },
  { t: M.alg - 0.05, txt: "ALGUÉM QUE VOCÊ *AMA*", ate: C.p22 - 0.06 },
  { t: M.nao - 0.05, txt: "NÃO É UM LUGAR *VAZIO*", ate: INI.final - 0.1 },
];
export const SFX_6: Sfx[] = [
  { t: M.pe, sfx: "luz", forca: 0.5 }, { t: M.pe + 0.02, sfx: "poeira", forca: 0.35 }, { t: C.p2, sfx: "porta", forca: 0.35 }, { t: M.esp, sfx: "coral_brilho", forca: 0.35 }, { t: M.biblia, sfx: "pop", forca: 0.35 },
  { t: M.pronto - 0.4, sfx: "whoosh", forca: 0.35 }, { t: M.pronto, sfx: "carimbo", forca: 0.6 }, { t: M.dif, sfx: "ding", forca: 0.35 }, { t: C.p8, sfx: "multidao", forca: 0.4 }, { t: M.falou - 0.1, sfx: "pop", forca: 0.4 },
  { t: M.cima, sfx: "luz", forca: 0.4 }, { t: HC, sfx: "impacto_luz", forca: 0.6 }, { t: HC + 0.1, sfx: "coral_brilho", forca: 0.55 }, { t: M.atos, sfx: "pop", forca: 0.3 }, { t: M.de2 + 0.02, sfx: "whoosh", forca: 0.4 },
  { t: C.p14 + 0.2, sfx: "caneta", forca: 0.35 }, { t: M.lev, sfx: "luz_passa", forca: 0.4 }, { t: AB, sfx: "abraco", forca: 0.55 }, { t: AB + 0.05, sfx: "coral_brilho", forca: 0.5 }, { t: M.perd - 0.06, sfx: "pop", forca: 0.3 },
  { t: M.saulo, sfx: "tum", forca: 0.4 }, { t: M.virou, sfx: "whoosh", forca: 0.45 }, { t: M.paulo, sfx: "impacto_luz", forca: 0.5 }, { t: M.ama, sfx: "coracao", forca: 0.35 }, { t: C.p22, sfx: "luz", forca: 0.4 }, { t: M.nao + 0.5, sfx: "sino", forca: 0.3 },
];
